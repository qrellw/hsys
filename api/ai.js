'use strict';

const FIXED_MODEL = 'deepseek-flash';
const DEEPSEEK_ENDPOINT = 'https://api.deepseek.com/v1/chat/completions';
const KEY_COOLDOWN_MS = 60000;
const ATTEMPT_TIMEOUT_MS = 30000;
const MAX_INPUT_CHARS = 25000;
const MAX_SYSTEM_CHARS = 20000;
const MAX_MESSAGES = 20;
const MAX_TOTAL_MSG_CHARS = 40000;

const POOL = {
  rrIndex: Math.floor(Math.random() * 1000),
  cooldownUntil: Object.create(null),
  badKeys: Object.create(null),
};

function parseKeyList(raw) {
  if (!raw) return [];
  const items = String(raw).split(/[\r\n,\s]+/);
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const k = item.trim();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(k);
  }
  return out;
}

function getServerKeys() {
  return parseKeyList(process.env.DEEPSEEK_API_KEY || process.env.DEEPSEEK_KEYS || '');
}

function isOriginAllowed(req) {
  const origin = req.headers && req.headers.origin;
  if (!origin) return true;
  let originHost = '';
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch (e) {
    return false;
  }

  const hostHeader = String((req.headers['x-forwarded-host'] || req.headers.host || '')).split(',')[0].trim().toLowerCase();
  if (hostHeader && originHost === hostHeader) return true;

  const extra = parseKeyList(process.env.ALLOWED_ORIGINS || '').map((o) => {
    try { return new URL(o).host.toLowerCase(); } catch (e) { return o.toLowerCase(); }
  });
  return extra.includes(originHost);
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  const valid = [];
  for (const m of rawMessages) {
    if (!m || typeof m !== 'object') continue;
    const role = m.role === 'assistant' ? 'assistant' : (m.role === 'user' ? 'user' : '');
    const content = typeof m.content === 'string' ? m.content.trim() : '';
    if (!role || !content) continue;
    valid.push({ role, content: content.slice(0, MAX_INPUT_CHARS) });
  }
  const sliced = valid.slice(-MAX_MESSAGES);
  const out = [];
  let total = 0;
  for (let i = sliced.length - 1; i >= 0; i--) {
    const item = sliced[i];
    if (total + item.content.length > MAX_TOTAL_MSG_CHARS) {
      if (out.length === 0) {
        out.unshift({ role: item.role, content: item.content.slice(-MAX_TOTAL_MSG_CHARS) });
      }
      break;
    }
    total += item.content.length;
    out.unshift(item);
  }
  return out;
}

function shouldUseJsonMode(body) {
  if (body.json_mode === true) return true;
  const rf = body.response_format;
  if (rf && typeof rf === 'object' && !Array.isArray(rf)) {
    if (rf.type === 'json_object') return true;
    if (rf.mime_type === 'application/json') return true;
  }
  return false;
}

function sanitizeDeepSeekError(status, bodyText) {
  let msg = '';
  try {
    const parsed = JSON.parse(bodyText);
    if (parsed && parsed.error && parsed.error.message) msg = String(parsed.error.message);
  } catch (e) { /* ignore */ }
  if (status === 401 || status === 403) return 'API key DeepSeek không hợp lệ hoặc bị từ chối (' + status + ').';
  if (status === 402) return 'Tài khoản DeepSeek hết số dư (402).';
  if (status === 429) return 'Vượt quá giới hạn lượt gọi DeepSeek (429).';
  return msg ? `Lỗi DeepSeek API (${status}): ${msg}` : `Lỗi DeepSeek API (HTTP ${status}).`;
}

function pickCandidateSlots(keys) {
  const n = keys.length;
  if (!n) return { slots: [], allBad: true };
  const now = Date.now();
  const start = ((POOL.rrIndex % n) + n) % n;

  const healthy = [];
  const cooldown = [];
  const bad = [];

  for (let offset = 0; offset < n; offset++) {
    const slot = (start + offset) % n;
    const key = keys[slot];
    if (POOL.badKeys[key]) {
      bad.push(slot);
    } else if ((POOL.cooldownUntil[key] || 0) > now) {
      cooldown.push(slot);
    } else {
      healthy.push(slot);
    }
  }

  cooldown.sort((a, b) => (POOL.cooldownUntil[keys[a]] || 0) - (POOL.cooldownUntil[keys[b]] || 0));
  const ordered = healthy.concat(cooldown);
  if (healthy.length) {
    POOL.rrIndex = (start + 1) % n;
  }

  if (!ordered.length) {
    return { slots: bad, allBad: true };
  }
  return { slots: ordered, allBad: false };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    if (!isOriginAllowed(req)) return res.status(403).json({ error: 'Origin không được phép.' });
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Chỉ hỗ trợ phương thức POST.' });
  }

  if (!isOriginAllowed(req)) {
    return res.status(403).json({ error: 'Origin không được phép truy cập endpoint này.' });
  }

  const keys = getServerKeys();
  if (!keys.length) {
    return res.status(500).json({ error: 'Server chưa cấu hình biến môi trường DEEPSEEK_API_KEY trên Vercel.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ error: 'Body không phải JSON hợp lệ.' });
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'Thiếu dữ liệu JSON đầu vào.' });
  }

  const systemInstruction = typeof body.system_instruction === 'string'
    ? body.system_instruction.slice(0, MAX_SYSTEM_CHARS).trim()
    : '';

  let userMessages = sanitizeMessages(body.messages);
  if (!userMessages.length) {
    const rawInput = typeof body.input === 'string' && body.input.trim()
      ? body.input.trim()
      : (typeof body.fallback_input === 'string' ? body.fallback_input.trim() : '');
    if (!rawInput) {
      return res.status(400).json({ error: 'Thiếu trường "input" hoặc "messages".' });
    }
    if (rawInput.length > MAX_INPUT_CHARS) {
      return res.status(400).json({ error: `Nội dung input vượt quá ${MAX_INPUT_CHARS} ký tự.` });
    }
    userMessages = [{ role: 'user', content: rawInput }];
  }

  const apiMessages = [];
  if (systemInstruction) {
    apiMessages.push({ role: 'system', content: systemInstruction });
  }
  for (const m of userMessages) {
    apiMessages.push(m);
  }

  const useJsonMode = shouldUseJsonMode(body);
  const payload = {
    model: FIXED_MODEL,
    messages: apiMessages,
    thinking: { type: 'disabled' },
  };
  if (useJsonMode) {
    payload.response_format = { type: 'json_object' };
  }

  const { slots: candidates } = pickCandidateSlots(keys);
  let lastStatus = 502;
  let lastErrorMsg = 'Không rõ nguyên nhân.';
  let triedCount = 0;

  for (let i = 0; i < candidates.length; i++) {
    const slot = candidates[i];
    const apiKey = keys[slot];
    triedCount++;

    let upstream;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
    try {
      upstream = await fetch(DEEPSEEK_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } catch (netErr) {
      const isAbort = netErr && (netErr.name === 'AbortError' || /abort/i.test(String(netErr.message || '')));
      POOL.cooldownUntil[apiKey] = Date.now() + KEY_COOLDOWN_MS;
      lastStatus = isAbort ? 504 : 502;
      lastErrorMsg = isAbort
        ? 'DeepSeek API phản hồi quá lâu (timeout).'
        : 'Lỗi kết nối từ server tới DeepSeek API.';
      continue;
    } finally {
      clearTimeout(timeoutId);
    }

    const rawText = await upstream.text();
    if (!upstream.ok) {
      const msg = sanitizeDeepSeekError(upstream.status, rawText);
      if (upstream.status === 402 || upstream.status === 401 || upstream.status === 403) {
        POOL.badKeys[apiKey] = msg;
        lastStatus = upstream.status;
        lastErrorMsg = msg;
        continue;
      }
      if (upstream.status === 429 || upstream.status >= 500) {
        POOL.cooldownUntil[apiKey] = Date.now() + KEY_COOLDOWN_MS;
        lastStatus = upstream.status;
        lastErrorMsg = msg;
        continue;
      }
      return res.status(upstream.status).json({ error: msg });
    }

    let data;
    try {
      data = JSON.parse(rawText);
    } catch (e) {
      lastStatus = 502;
      lastErrorMsg = 'Phản hồi từ DeepSeek API không phải JSON hợp lệ.';
      continue;
    }

    const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
    const text = choice && choice.message && typeof choice.message.content === 'string'
      ? choice.message.content.trim()
      : '';
    if (!text) {
      lastStatus = 502;
      lastErrorMsg = 'DeepSeek API không trả về nội dung văn bản.';
      continue;
    }

    return res.status(200).json({
      id: data.id || null,
      text,
      model: data.model || FIXED_MODEL,
      thinking: 'disabled',
      keySlot: slot,
      totalKeys: keys.length,
    });
  }

  return res.status(lastStatus).json({
    error: keys.length > 1
      ? `Đã thử ${triedCount}/${keys.length} key DeepSeek nhưng đều thất bại: ${lastErrorMsg}`
      : lastErrorMsg,
  });
};
