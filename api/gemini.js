'use strict';

const DEFAULT_MODEL_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-4-hydrogen',
];
const INTERACTIONS_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const KEY_COOLDOWN_MS = 60000;
const MODEL_COOLDOWN_MS = 120000;
const MODEL_NOT_FOUND_COOLDOWN_MS = 600000;
const ATTEMPT_TIMEOUT_MS = 22000;
const TOTAL_BUDGET_MS = 48000;
const MAX_INPUT_CHARS = 25000;
const MAX_SYSTEM_CHARS = 20000;

const POOL = {
  rrIndex: Math.floor(Math.random() * 1000),
  cooldownUntil: Object.create(null), // `${apiKey}|${model}` -> timestamp
  modelCooldownUntil: Object.create(null), // model -> timestamp
  badKeys: Object.create(null), // apiKey -> reason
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
  return parseKeyList(process.env.GEMINI_KEYS || process.env.GEMINI_API_KEY || '');
}

function getServerModels() {
  const custom = parseKeyList(process.env.GEMINI_MODELS || '');
  return custom.length ? custom : DEFAULT_MODEL_CHAIN.slice();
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

function isInvalidKeyError(status, message) {
  if (status === 401 || status === 403) return true;
  if (status === 400 && /API key|API_KEY|invalid.*key|unregistered|permission/i.test(message || '')) return true;
  return false;
}

function extractInteractionText(data) {
  if (!data || typeof data !== 'object') return '';
  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const texts = [];
  if (Array.isArray(data.steps)) {
    for (const step of data.steps) {
      if (!step || typeof step !== 'object') continue;
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        for (const part of step.content) {
          if (part && part.type === 'text' && typeof part.text === 'string') {
            texts.push(part.text);
          }
        }
      } else if (step.type === 'text' && typeof step.text === 'string') {
        texts.push(step.text);
      }
    }
  }
  if (!texts.length && Array.isArray(data.outputs)) {
    for (const out of data.outputs) {
      if (out && out.type === 'text' && typeof out.text === 'string') {
        texts.push(out.text);
      }
    }
  }
  return texts.join('\n').trim();
}

function sanitizeGoogleError(status, bodyText, modelName) {
  let msg = '';
  try {
    const parsed = JSON.parse(bodyText);
    if (parsed && parsed.error && parsed.error.message) msg = String(parsed.error.message);
  } catch (e) { /* ignore */ }
  if (status === 400 && /API key|API_KEY/i.test(msg)) return 'API key trên server không hợp lệ.';
  if (status === 401 || status === 403) return 'Key bị từ chối quyền truy cập (' + status + ').';
  if (status === 404) return `Không tìm thấy model ${modelName || 'Gemini'} hoặc endpoint.`;
  if (status === 429) return 'Vượt quá giới hạn lượt gọi (429).';
  return msg ? `Lỗi Gemini API (${status}): ${msg}` : `Lỗi Gemini API (HTTP ${status}).`;
}

function pickCandidateModels(models, preferredModel) {
  const now = Date.now();
  const healthy = [];
  const cooldown = [];

  for (const model of models) {
    if ((POOL.modelCooldownUntil[model] || 0) > now) {
      cooldown.push(model);
    } else {
      healthy.push(model);
    }
  }

  cooldown.sort((a, b) => (POOL.modelCooldownUntil[a] || 0) - (POOL.modelCooldownUntil[b] || 0));
  const ordered = healthy.concat(cooldown);

  if (preferredModel && models.includes(preferredModel) && (POOL.modelCooldownUntil[preferredModel] || 0) <= now) {
    const idx = ordered.indexOf(preferredModel);
    if (idx > 0) {
      ordered.splice(idx, 1);
      ordered.unshift(preferredModel);
    }
  }

  return ordered;
}

function pickCandidateSlots(keys, model, preferredSlot) {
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
    const cdKey = `${key}|${model}`;
    if (POOL.badKeys[key]) {
      bad.push(slot);
    } else if ((POOL.cooldownUntil[cdKey] || 0) > now) {
      cooldown.push(slot);
    } else {
      healthy.push(slot);
    }
  }

  cooldown.sort((a, b) => (POOL.cooldownUntil[`${keys[a]}|${model}`] || 0) - (POOL.cooldownUntil[`${keys[b]}|${model}`] || 0));
  let ordered = healthy.concat(cooldown);

  const hasPref = Number.isInteger(preferredSlot) && preferredSlot >= 0 && preferredSlot < n;
  if (hasPref) {
    const prefKey = keys[preferredSlot];
    const prefCdKey = `${prefKey}|${model}`;
    if (!POOL.badKeys[prefKey] && (POOL.cooldownUntil[prefCdKey] || 0) <= now) {
      const idx = ordered.indexOf(preferredSlot);
      if (idx > 0) {
        ordered.splice(idx, 1);
        ordered.unshift(preferredSlot);
      }
    }
  } else if (healthy.length) {
    POOL.rrIndex = (start + 1) % n;
  }

  if (!ordered.length) {
    return { slots: bad, allBad: true };
  }
  return { slots: ordered, allBad: false };
}

function validateResponseFormat(rf) {
  if (rf == null) return null;
  if (typeof rf !== 'object' || Array.isArray(rf)) return 'INVALID';
  if (rf.type !== 'text' || rf.mime_type !== 'application/json') return 'INVALID';
  if (!rf.schema || typeof rf.schema !== 'object' || Array.isArray(rf.schema)) return 'INVALID';
  return {
    type: 'text',
    mime_type: 'application/json',
    schema: rf.schema,
  };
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
    return res.status(500).json({ error: 'Server chưa cấu hình biến môi trường GEMINI_KEYS.' });
  }

  const models = getServerModels();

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

  const input = typeof body.input === 'string' ? body.input.trim() : '';
  if (!input) {
    return res.status(400).json({ error: 'Thiếu trường "input".' });
  }
  if (input.length > MAX_INPUT_CHARS) {
    return res.status(400).json({ error: `Nội dung input vượt quá ${MAX_INPUT_CHARS} ký tự.` });
  }

  const systemInstruction = typeof body.system_instruction === 'string'
    ? body.system_instruction.slice(0, MAX_SYSTEM_CHARS)
    : '';

  const previousInteractionId = typeof body.previous_interaction_id === 'string' && body.previous_interaction_id.length <= 500
    ? body.previous_interaction_id.trim()
    : '';

  const fallbackInput = typeof body.fallback_input === 'string' && body.fallback_input.trim()
    ? body.fallback_input.trim().slice(0, MAX_INPUT_CHARS)
    : '';

  const preferredSlot = Number.isInteger(body.preferred_key_slot) ? body.preferred_key_slot : null;
  const preferredModelRaw = typeof body.preferred_model === 'string' ? body.preferred_model.trim() : '';
  const preferredModel = preferredModelRaw && preferredModelRaw.length <= 120 ? preferredModelRaw : '';

  const validatedRf = validateResponseFormat(body.response_format);
  if (validatedRf === 'INVALID') {
    return res.status(400).json({ error: 'response_format không hợp lệ.' });
  }

  const startedAt = Date.now();
  const candidateModels = pickCandidateModels(models, preferredModel);
  const triedModels = new Set();
  let lastStatus = 502;
  let lastErrorMsg = 'Không rõ nguyên nhân.';
  let stopAll = false;

  for (let mi = 0; mi < candidateModels.length && !stopAll; mi++) {
    if (Date.now() - startedAt > TOTAL_BUDGET_MS) {
      lastStatus = 504;
      lastErrorMsg = 'Hết thời gian chờ khi thử các model Gemini.';
      break;
    }

    const model = candidateModels[mi];
    triedModels.add(model);

    const { slots: candidateSlots, allBad } = pickCandidateSlots(keys, model, preferredSlot);
    let keysTriedThisModel = 0;

    for (let i = 0; i < candidateSlots.length; i++) {
      if (Date.now() - startedAt > TOTAL_BUDGET_MS) {
        lastStatus = 504;
        lastErrorMsg = 'Hết thời gian chờ khi thử các model Gemini.';
        stopAll = true;
        break;
      }

      const slot = candidateSlots[i];
      const apiKey = keys[slot];
      keysTriedThisModel++;

      const canReusePrev = !!previousInteractionId
        && (preferredSlot == null || slot === preferredSlot)
        && (!preferredModel || model === preferredModel);
      const effectiveInput = (!canReusePrev && previousInteractionId && fallbackInput)
        ? fallbackInput
        : input;

      const payload = {
        model,
        input: effectiveInput,
      };
      if (systemInstruction) payload.system_instruction = systemInstruction;
      if (canReusePrev) payload.previous_interaction_id = previousInteractionId;
      if (validatedRf) payload.response_format = validatedRf;

      let upstream;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
      try {
        upstream = await fetch(INTERACTIONS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
      } catch (netErr) {
        const isAbort = netErr && (netErr.name === 'AbortError' || /abort/i.test(String(netErr.message || '')));
        POOL.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
        lastStatus = isAbort ? 504 : 502;
        lastErrorMsg = isAbort
          ? `Model ${model} phản hồi quá lâu (timeout).`
          : 'Lỗi kết nối từ server tới Google AI.';
        break;
      } finally {
        clearTimeout(timeoutId);
      }

      const rawText = await upstream.text();
      if (!upstream.ok) {
        const msg = sanitizeGoogleError(upstream.status, rawText, model);
        if (upstream.status >= 500) {
          POOL.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
          lastStatus = upstream.status;
          lastErrorMsg = msg;
          break;
        }
        if (upstream.status === 404) {
          POOL.modelCooldownUntil[model] = Date.now() + MODEL_NOT_FOUND_COOLDOWN_MS;
          lastStatus = upstream.status;
          lastErrorMsg = msg;
          break;
        }
        if (upstream.status === 429) {
          POOL.cooldownUntil[`${apiKey}|${model}`] = Date.now() + KEY_COOLDOWN_MS;
          lastStatus = upstream.status;
          lastErrorMsg = msg;
          continue;
        }
        if (isInvalidKeyError(upstream.status, msg)) {
          POOL.badKeys[apiKey] = msg;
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
        POOL.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
        lastStatus = 502;
        lastErrorMsg = 'Phản hồi từ Google AI không phải JSON hợp lệ.';
        break;
      }

      const text = extractInteractionText(data);
      if (!text) {
        POOL.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
        lastStatus = 502;
        lastErrorMsg = 'Google AI không trả về nội dung văn bản.';
        break;
      }

      return res.status(200).json({
        id: data.id || null,
        text,
        model,
        primaryModel: models[0],
        rerouted: model !== models[0],
        keySlot: slot,
        totalKeys: keys.length,
      });
    }

    if (allBad && keysTriedThisModel === candidateSlots.length) {
      break;
    }
    if (keys.every((k) => !!POOL.badKeys[k])) {
      break;
    }
  }

  return res.status(lastStatus).json({
    error: `Đã thử ${triedModels.size}/${models.length} model (${Array.from(triedModels).join(', ')}) với ${keys.length} key trên server nhưng đều thất bại: ${lastErrorMsg}`,
  });
};
