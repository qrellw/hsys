(function () {
  'use strict';

  /* ============================== 1. CẤU HÌNH & CHẾ ĐỘ VERCEL PROXY ============================== */
  const KEY_AI_CONFIG = 'onthi.v1.aiConfig';
  const KEY_AI_QUIZ_CACHE = 'onthi.v1.aiQuizCache';
  const KEY_SIDEBAR_COLLAPSED = 'onthi.v1.sidebarCollapsed';
  const MODEL_CHAIN = [
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemini-3-flash-preview',
    'gemini-3.8-flash',
    'gemini-3.6-flash',
    'gemini-4-hydrogen',
  ];
  const PRIMARY_MODEL = MODEL_CHAIN[0];
  let ACTIVE_MODEL = PRIMARY_MODEL;
  const PROXY_ENDPOINT = '/api/gemini';
  const INTERACTIONS_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';
  const KEY_COOLDOWN_MS = 60000;
  const MODEL_COOLDOWN_MS = 120000;
  const MODEL_NOT_FOUND_COOLDOWN_MS = 600000;
  const ATTEMPT_TIMEOUT_MS = 25000;
  const IS_HTTP_ORIGIN = /^https?:$/i.test(window.location.protocol);

  const QUICK_PROMPTS = [
    { label: 'Giải thích dễ hiểu hơn', prompt: 'Hãy giải thích nội dung hiện tại thật dễ hiểu, đi từ bản chất rồi mới tới chi tiết, dùng ví dụ gần gũi.' },
    { label: 'Tóm tắt 3 ý chính', prompt: 'Hãy tóm tắt đúng 3 ý cốt lõi quan trọng nhất cần nhớ để đi thi từ nội dung hiện tại.' },
    { label: 'Cho ví dụ lâm sàng', prompt: 'Hãy cho 1–2 ví dụ lâm sàng / tình huống thực tế ngắn gọn minh họa cho kiến thức này và giải thích cơ chế.' },
    { label: 'Dễ nhầm chỗ nào?', prompt: 'Trong phần này sinh viên hay nhầm lẫn hoặc mất điểm ở những bẫy nào khi làm bài thi? Liệt kê rõ cách phân biệt.' },
  ];

  // Trạng thái xoay vòng & cooldown key/model (cho chế độ tự nhập key offline file://)
  const KEY_POOL_STATE = {
    rrIndex: 0,
    cooldownUntil: {},
    modelCooldownUntil: {},
    badKeys: {},
  };

  // Lưu cache UI trong phiên (không lưu lịch sử chat vào localStorage)
  const AI_QUIZ_ANSWERS = {}; // { cacheKey: { [qIdx]: pickedOptIdx } }
  const AI_QUIZ_OPEN = {};    // { cacheKey: boolean }
  const AI_QUIZ_LOADING = {}; // { cacheKey: boolean }

  const AI_CHAT = {
    open: false,
    sending: false,
    messages: [], // [{ id, role: 'user'|'assistant'|'error', text }]
    previousInteractionId: null,
    lastContextKey: '',
    lastKeySlot: null,
    lastUsedKey: null,
    lastModel: null,
    focusedSection: null, // { sid, lid, secIdx, title, text } | null
    draft: '',
  };

  function parseKeyList(raw) {
    const items = Array.isArray(raw)
      ? raw
      : String(raw == null ? '' : raw).split(/[\r\n,\s]+/);
    const seen = new Set();
    const out = [];
    items.forEach((item) => {
      const k = String(item || '').trim();
      if (!k || seen.has(k)) return;
      seen.add(k);
      out.push(k);
    });
    return out;
  }

  function resetPoolState() {
    KEY_POOL_STATE.rrIndex = 0;
    KEY_POOL_STATE.cooldownUntil = {};
    KEY_POOL_STATE.modelCooldownUntil = {};
    KEY_POOL_STATE.badKeys = {};
  }

  function loadAiConfig() {
    let raw = null;
    try {
      const s = localStorage.getItem(KEY_AI_CONFIG);
      if (s) raw = JSON.parse(s);
    } catch (e) { /* ignore */ }

    let apiKeys = [];
    if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.apiKeys)) {
        apiKeys = parseKeyList(raw.apiKeys);
      } else if (typeof raw.apiKey === 'string' && raw.apiKey.trim()) {
        apiKeys = parseKeyList([raw.apiKey]);
      }
    }

    return {
      apiKeys,
      model: PRIMARY_MODEL,
    };
  }

  function saveAiConfig(keys) {
    const cleanKeys = parseKeyList(keys);
    try {
      if (!cleanKeys.length) {
        localStorage.removeItem(KEY_AI_CONFIG);
      } else {
        localStorage.setItem(KEY_AI_CONFIG, JSON.stringify({
          apiKeys: cleanKeys,
          model: PRIMARY_MODEL,
        }));
      }
      resetPoolState();
      return true;
    } catch (e) {
      toast('Không lưu được cài đặt AI vào localStorage.', 'warn');
      return false;
    }
  }

  function isUsingServerProxy() {
    return IS_HTTP_ORIGIN && loadAiConfig().apiKeys.length === 0;
  }

  function isAiReady() {
    return isUsingServerProxy() || loadAiConfig().apiKeys.length > 0;
  }

  function loadQuizCache() {
    try {
      const s = localStorage.getItem(KEY_AI_QUIZ_CACHE);
      return s ? (JSON.parse(s) || {}) : {};
    } catch (e) {
      return {};
    }
  }

  function saveQuizCache(cache) {
    try {
      localStorage.setItem(KEY_AI_QUIZ_CACHE, JSON.stringify(cache));
      return true;
    } catch (e) {
      toast('Bộ nhớ trình duyệt đầy, không lưu cache trắc nghiệm được.', 'warn');
      return false;
    }
  }

  function quizCacheKey(sid, lid, secIdx) {
    return `${sid}|${lid}|sec-${secIdx}`;
  }

  function isSidebarCollapsed() {
    try {
      return localStorage.getItem(KEY_SIDEBAR_COLLAPSED) === '1';
    } catch (e) {
      return false;
    }
  }

  function applySidebarCollapsed(collapsed) {
    document.documentElement.classList.toggle('ai-sidebar-collapsed', !!collapsed);
    try {
      localStorage.setItem(KEY_SIDEBAR_COLLAPSED, collapsed ? '1' : '0');
    } catch (e) { /* ignore */ }
    renderSidebarToggleButton();
  }

  function renderSidebarToggleButton() {
    let btnEl = document.getElementById('ai-sidebar-toggle');
    if (!btnEl) {
      btnEl = document.createElement('button');
      btnEl.id = 'ai-sidebar-toggle';
      btnEl.type = 'button';
      btnEl.dataset.act = 'ai-toggle-sidebar';
      btnEl.className = 'ai-sidebar-edge-toggle no-print';
      document.body.appendChild(btnEl);
    }
    const collapsed = document.documentElement.classList.contains('ai-sidebar-collapsed');
    btnEl.setAttribute('aria-label', collapsed ? 'Mở thanh bên' : 'Thu gọn thanh bên');
    btnEl.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    btnEl.title = collapsed ? 'Mở thanh bên (Ctrl+B)' : 'Thu gọn thanh bên (Ctrl+B)';
    btnEl.innerHTML = collapsed
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  }

  function toggleSidebarCollapsed() {
    const next = !document.documentElement.classList.contains('ai-sidebar-collapsed');
    applySidebarCollapsed(next);
  }

  /* ============================== 2. GEMINI CLIENT (PROXY VERCEL + BYOK) ============================== */
  const QUIZ_JSON_SCHEMA = {
    type: 'object',
    properties: {
      questions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: { type: 'string' },
            options: {
              type: 'array',
              items: { type: 'string' },
            },
            correctIndex: { type: 'integer' },
            explanation: { type: 'string' },
          },
          required: ['question', 'options', 'correctIndex', 'explanation'],
        },
      },
    },
    required: ['questions'],
  };

  function extractInteractionText(data) {
    if (!data || typeof data !== 'object') return '';
    if (typeof data.output_text === 'string' && data.output_text.trim()) {
      return data.output_text.trim();
    }
    const texts = [];
    if (Array.isArray(data.steps)) {
      data.steps.forEach((step) => {
        if (!step || typeof step !== 'object') return;
        if (step.type === 'model_output' && Array.isArray(step.content)) {
          step.content.forEach((part) => {
            if (part && part.type === 'text' && typeof part.text === 'string') {
              texts.push(part.text);
            }
          });
        } else if (step.type === 'text' && typeof step.text === 'string') {
          texts.push(step.text);
        }
      });
    }
    if (!texts.length && Array.isArray(data.outputs)) {
      data.outputs.forEach((out) => {
        if (out && out.type === 'text' && typeof out.text === 'string') {
          texts.push(out.text);
        }
      });
    }
    return texts.join('\n').trim();
  }

  function formatApiError(status, bodyText, modelName) {
    let msg = '';
    try {
      const parsed = JSON.parse(bodyText);
      if (parsed && parsed.error && parsed.error.message) msg = parsed.error.message;
      else if (parsed && typeof parsed.error === 'string') msg = parsed.error;
    } catch (e) { /* ignore */ }
    if (status === 400 && /API key|API_KEY/i.test(msg)) return 'API key không hợp lệ: ' + msg;
    if (status === 401 || status === 403) return 'Không có quyền truy cập hoặc key bị từ chối (' + (msg || status) + ').';
    if (status === 404) return `Không tìm thấy model ${modelName || PRIMARY_MODEL} hoặc endpoint.`;
    if (status === 429) return 'Vượt quá giới hạn lượt gọi (429).';
    return msg ? `Lỗi Gemini API (${status}): ${msg}` : `Lỗi Gemini API (HTTP ${status}).`;
  }

  function isInvalidKeyError(status, message) {
    if (status === 401 || status === 403) return true;
    if (status === 400 && /API key|API_KEY|invalid.*key|unregistered|permission/i.test(message || '')) return true;
    return false;
  }

  function pickModelOrder(preferredModel = null) {
    const now = Date.now();
    const healthy = [];
    const cooldown = [];

    MODEL_CHAIN.forEach((m) => {
      if ((KEY_POOL_STATE.modelCooldownUntil[m] || 0) > now) {
        cooldown.push(m);
      } else {
        healthy.push(m);
      }
    });

    cooldown.sort((a, b) => (KEY_POOL_STATE.modelCooldownUntil[a] || 0) - (KEY_POOL_STATE.modelCooldownUntil[b] || 0));
    const ordered = [...healthy, ...cooldown];

    if (preferredModel && MODEL_CHAIN.includes(preferredModel) && (KEY_POOL_STATE.modelCooldownUntil[preferredModel] || 0) <= now) {
      const idx = ordered.indexOf(preferredModel);
      if (idx > 0) {
        ordered.splice(idx, 1);
        ordered.unshift(preferredModel);
      }
    }

    return ordered;
  }

  function pickKeyOrder(keys, model, preferredKey = null) {
    const n = keys.length;
    if (!n) return { items: [], allBad: true };
    const now = Date.now();
    const startIdx = ((KEY_POOL_STATE.rrIndex % n) + n) % n;
    const rotated = [];
    for (let offset = 0; offset < n; offset++) {
      const idx = (startIdx + offset) % n;
      rotated.push({ key: keys[idx], keyNum: idx + 1 });
    }

    const healthy = [];
    const cooldown = [];
    const bad = [];

    rotated.forEach((item) => {
      const cdKey = `${item.key}|${model}`;
      if (KEY_POOL_STATE.badKeys[item.key]) {
        bad.push(item);
      } else if ((KEY_POOL_STATE.cooldownUntil[cdKey] || 0) > now) {
        cooldown.push(item);
      } else {
        healthy.push(item);
      }
    });

    cooldown.sort((a, b) => (KEY_POOL_STATE.cooldownUntil[`${a.key}|${model}`] || 0) - (KEY_POOL_STATE.cooldownUntil[`${b.key}|${model}`] || 0));

    let ordered = [...healthy, ...cooldown];
    if (preferredKey) {
      const prefIdx = ordered.findIndex((item) => item.key === preferredKey);
      const prefCdKey = `${preferredKey}|${model}`;
      if (prefIdx > 0 && !KEY_POOL_STATE.badKeys[preferredKey] && (KEY_POOL_STATE.cooldownUntil[prefCdKey] || 0) <= now) {
        const [prefItem] = ordered.splice(prefIdx, 1);
        ordered.unshift(prefItem);
      }
    } else if (healthy.length) {
      KEY_POOL_STATE.rrIndex = (startIdx + 1) % n;
    }

    if (!ordered.length) return { items: bad, allBad: true };
    return { items: ordered, allBad: false };
  }

  async function callViaServerProxy({
    input,
    systemInstruction,
    previousInteractionId,
    responseFormat,
    preferredKeySlot,
    preferredModel,
    onKeySwitchFallbackInput,
  }) {
    const payload = {
      input,
    };
    if (systemInstruction) payload.system_instruction = systemInstruction;
    if (previousInteractionId) {
      payload.previous_interaction_id = previousInteractionId;
      if (typeof onKeySwitchFallbackInput === 'function') {
        payload.fallback_input = onKeySwitchFallbackInput();
      }
    }
    if (Number.isInteger(preferredKeySlot)) payload.preferred_key_slot = preferredKeySlot;
    if (preferredModel) payload.preferred_model = preferredModel;
    if (responseFormat) payload.response_format = responseFormat;

    let res;
    try {
      res = await fetch(PROXY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (netErr) {
      throw new Error('Không kết nối được tới máy chủ Vercel (/api/gemini).');
    }

    const rawText = await res.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch (e) { /* ignore */ }

    if (!res.ok) {
      const msg = (data && typeof data.error === 'string') ? data.error : formatApiError(res.status, rawText, preferredModel || PRIMARY_MODEL);
      const err = new Error(msg);
      err.status = res.status;
      err.rawBody = rawText;
      throw err;
    }

    if (!data || !data.text) {
      throw new Error('Server proxy không trả về nội dung văn bản.');
    }

    const usedModel = data.model ? String(data.model) : PRIMARY_MODEL;
    ACTIVE_MODEL = usedModel;

    return {
      id: data.id || null,
      text: data.text,
      raw: data,
      model: usedModel,
      rerouted: !!data.rerouted,
      keySlot: typeof data.keySlot === 'number' ? data.keySlot : null,
      keyIndex: typeof data.keySlot === 'number' ? data.keySlot + 1 : 1,
      totalKeys: data.totalKeys || null,
      viaProxy: true,
    };
  }

  async function callDirectByok({
    keys,
    input,
    systemInstruction,
    previousInteractionId,
    responseFormat,
    preferredKey,
    preferredModel,
    onKeySwitchFallbackInput,
  }) {
    const candidateModels = pickModelOrder(preferredModel);
    const triedModels = new Set();
    let lastError = null;

    for (let mi = 0; mi < candidateModels.length; mi++) {
      const model = candidateModels[mi];
      triedModels.add(model);

      const { items: candidates, allBad } = pickKeyOrder(keys, model, preferredKey);
      let triedCount = 0;

      for (let i = 0; i < candidates.length; i++) {
        const { key: apiKey, keyNum } = candidates[i];
        triedCount++;

        const canReusePrev = !!previousInteractionId
          && (!preferredKey || apiKey === preferredKey)
          && (!preferredModel || model === preferredModel);
        const effectiveInput = (!canReusePrev && previousInteractionId && typeof onKeySwitchFallbackInput === 'function')
          ? onKeySwitchFallbackInput()
          : input;

        const body = {
          model,
          input: effectiveInput,
        };
        if (systemInstruction) body.system_instruction = systemInstruction;
        if (canReusePrev) body.previous_interaction_id = previousInteractionId;
        if (responseFormat) body.response_format = responseFormat;

        let res;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
        try {
          res = await fetch(INTERACTIONS_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
            },
            body: JSON.stringify(body),
            signal: controller.signal,
          });
        } catch (netErr) {
          const isAbort = netErr && (netErr.name === 'AbortError' || /abort/i.test(String(netErr.message || '')));
          if (isAbort) {
            KEY_POOL_STATE.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
            lastError = new Error(`Model ${model} phản hồi quá lâu (timeout).`);
            lastError.status = 504;
            break;
          }
          throw new Error('Không kết nối được tới máy chủ Google AI (kiểm tra mạng hoặc trình chặn quảng cáo).');
        } finally {
          clearTimeout(timeoutId);
        }

        const rawText = await res.text();
        if (!res.ok) {
          const msg = formatApiError(res.status, rawText, model);
          const err = new Error(msg);
          err.status = res.status;
          err.rawBody = rawText;

          if (res.status >= 500) {
            KEY_POOL_STATE.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
            lastError = err;
            break;
          }
          if (res.status === 404) {
            KEY_POOL_STATE.modelCooldownUntil[model] = Date.now() + MODEL_NOT_FOUND_COOLDOWN_MS;
            lastError = err;
            break;
          }
          if (res.status === 429) {
            KEY_POOL_STATE.cooldownUntil[`${apiKey}|${model}`] = Date.now() + KEY_COOLDOWN_MS;
            lastError = err;
            continue;
          }
          if (isInvalidKeyError(res.status, msg)) {
            KEY_POOL_STATE.badKeys[apiKey] = msg;
            lastError = err;
            continue;
          }
          throw err;
        }

        let data;
        try {
          data = JSON.parse(rawText);
        } catch (e) {
          KEY_POOL_STATE.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
          lastError = new Error('Phản hồi từ Gemini API không phải JSON hợp lệ.');
          break;
        }

        const text = extractInteractionText(data);
        if (!text) {
          KEY_POOL_STATE.modelCooldownUntil[model] = Date.now() + MODEL_COOLDOWN_MS;
          lastError = new Error('Gemini không trả về nội dung văn bản.');
          break;
        }

        ACTIVE_MODEL = model;
        return {
          id: data.id || null,
          text,
          raw: data,
          model,
          rerouted: model !== PRIMARY_MODEL,
          usedKey: apiKey,
          keyIndex: keyNum,
          totalKeys: keys.length,
          viaProxy: false,
        };
      }

      if (allBad && triedCount === candidates.length) {
        break;
      }
      if (keys.every((k) => !!KEY_POOL_STATE.badKeys[k])) {
        break;
      }
    }

    const reason = lastError ? lastError.message : 'Không rõ nguyên nhân.';
    const finalErr = new Error(`Đã thử ${triedModels.size}/${MODEL_CHAIN.length} model (${Array.from(triedModels).join(', ')}) với ${keys.length} key nhưng đều thất bại: ${reason}`);
    if (lastError && lastError.status) finalErr.status = lastError.status;
    throw finalErr;
  }

  async function callGeminiInteraction({
    input,
    systemInstruction,
    previousInteractionId,
    responseFormat,
    preferredKeySlot,
    preferredKey,
    preferredModel,
    keysOverride,
    onKeySwitchFallbackInput,
  }) {
    if (Array.isArray(keysOverride) && keysOverride.length > 0) {
      return callDirectByok({
        keys: parseKeyList(keysOverride),
        input,
        systemInstruction,
        previousInteractionId,
        responseFormat,
        preferredKey,
        preferredModel,
        onKeySwitchFallbackInput,
      });
    }

    const cfg = loadAiConfig();
    if (cfg.apiKeys.length > 0) {
      return callDirectByok({
        keys: cfg.apiKeys,
        input,
        systemInstruction,
        previousInteractionId,
        responseFormat,
        preferredKey,
        preferredModel,
        onKeySwitchFallbackInput,
      });
    }

    if (IS_HTTP_ORIGIN) {
      return callViaServerProxy({
        input,
        systemInstruction,
        previousInteractionId,
        responseFormat,
        preferredKeySlot,
        preferredModel,
        onKeySwitchFallbackInput,
      });
    }

    const err = new Error('Bạn đang mở file trực tiếp (file://) nên chưa có server proxy. Hãy dán API key cá nhân trong Cài đặt AI hoặc dùng bản deploy trên Vercel.');
    err.code = 'NO_KEY';
    throw err;
  }

  /* ============================== 3. MARKDOWN + KATEX AN TOÀN ============================== */
  function renderAiMarkdown(md) {
    let src = String(md || '').replace(/\r\n/g, '\n');
    const store = [];
    const hold = (val) => {
      const token = `@@AIHOLD_${store.length}@@`;
      store.push(val);
      return token;
    };

    src = src.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, (_, lang, code) => {
      return hold(`<pre><code>${esc(code.replace(/\n$/, ''))}</code></pre>`);
    });

    src = src.replace(/\$\$[\s\S]+?\$\$/g, (m) => hold(m));
    src = src.replace(/\\\[[\s\S]+?\\\]/g, (m) => hold(m));
    src = src.replace(/\\\([\s\S]+?\\\)/g, (m) => hold(m));
    src = src.replace(/(^|[^\\$])\$([^\n$]{1,200}?)\$/g, (m, pre, inner) => pre + hold('\\(' + inner + '\\)'));

    src = src.replace(/`([^`\n]+)`/g, (_, code) => hold(`<code>${esc(code)}</code>`));
    src = esc(src);

    const lines = src.split('\n');
    const out = [];
    let listType = null;
    const closeList = () => {
      if (listType) {
        out.push(`</${listType}>`);
        listType = null;
      }
    };

    const inlineFmt = (s) => s
      .replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        closeList();
        continue;
      }

      if (/^@@AIHOLD_\d+@@$/.test(trimmed)) {
        closeList();
        out.push(trimmed);
        continue;
      }

      const hMatch = /^(#{1,4})\s+(.*)$/.exec(trimmed);
      if (hMatch) {
        closeList();
        const lvl = Math.min(4, hMatch[1].length + 1);
        out.push(`<h${lvl}>${inlineFmt(hMatch[2])}</h${lvl}>`);
        continue;
      }

      const ulMatch = /^[-*•]\s+(.*)$/.exec(trimmed);
      if (ulMatch) {
        if (listType !== 'ul') {
          closeList();
          listType = 'ul';
          out.push('<ul>');
        }
        out.push(`<li>${inlineFmt(ulMatch[1])}</li>`);
        continue;
      }

      const olMatch = /^\d+[.)]\s+(.*)$/.exec(trimmed);
      if (olMatch) {
        if (listType !== 'ol') {
          closeList();
          listType = 'ol';
          out.push('<ol>');
        }
        out.push(`<li>${inlineFmt(olMatch[1])}</li>`);
        continue;
      }

      const bqMatch = /^&gt;\s?(.*)$/.exec(trimmed);
      if (bqMatch) {
        closeList();
        out.push(`<blockquote>${inlineFmt(bqMatch[1])}</blockquote>`);
        continue;
      }

      closeList();
      out.push(`<p>${inlineFmt(trimmed)}</p>`);
    }
    closeList();

    let html = out.join('');
    html = html.replace(/@@AIHOLD_(\d+)@@/g, (_, idx) => store[Number(idx)] || '');
    return html;
  }

  /* ============================== 4. TÍNH NĂNG 1: CÀI ĐẶT AI (VERCEL PROXY + BYOK) ============================== */
  function openAiSettingsModal() {
    const cfg = loadAiConfig();
    const usingProxy = isUsingServerProxy();
    const cache = loadQuizCache();
    const cacheCount = Object.keys(cache).length;

    const statusBanner = usingProxy
      ? `<div class="rounded-xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-3.5 text-sm text-emerald-950 dark:text-emerald-100">
          <div class="font-semibold mb-1">✅ Đang dùng Server Proxy (<code>/api/gemini</code>)</div>
          <p class="text-xs leading-relaxed opacity-90">API key được bảo vệ an toàn trên server Vercel (biến môi trường <code>GEMINI_KEYS</code>), tự xoay vòng &amp; đổi key khi gặp giới hạn — mở từ máy nào cũng dùng được ngay mà không lộ key.</p>
        </div>`
      : cfg.apiKeys.length
        ? `<div class="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900 p-3.5 text-sm text-indigo-950 dark:text-indigo-100">
            <div class="font-semibold mb-1">🔑 Đang dùng ${cfg.apiKeys.length} key cá nhân lưu trong trình duyệt</div>
            <p class="text-xs leading-relaxed opacity-90">Key lưu riêng trong <code>localStorage</code> trên máy này. ${IS_HTTP_ORIGIN ? 'Để quay lại dùng key chung trên server Vercel, hãy xóa ô bên dưới và bấm Lưu.' : ''}</p>
          </div>`
        : `<div class="rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-3.5 text-sm text-amber-950 dark:text-amber-100">
            <div class="font-semibold mb-1">⚠️ Đang mở file cục bộ (<code>file://</code>)</div>
            <p class="text-xs leading-relaxed opacity-90">Ở chế độ mở file trực tiếp chưa có server Vercel, bạn cần dán API key Google AI Studio bên dưới để dùng AI (hoặc truy cập bản đã deploy trên Vercel).</p>
          </div>`;

    const body = `
      <div class="space-y-4">
        ${statusBanner}

        <div>
          <div class="block text-sm font-medium mb-1">Model Gemini (tự động chuyển dự phòng)</div>
          <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm">
            <span class="font-mono font-semibold text-teal-700 dark:text-teal-300">${esc(ACTIVE_MODEL)}</span>
            <span class="${C.chip} bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200">🔀 Tự động reroute</span>
          </div>
          <div class="mt-1.5 text-[11px] font-mono ${C.muted} leading-relaxed break-words">Thứ tự dự phòng: ${esc(MODEL_CHAIN.join(' → '))}</div>
        </div>

        <details ${usingProxy ? '' : 'open'} class="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
          <summary class="text-sm font-medium flex items-center justify-between gap-2">
            <span><span class="chev">▸</span> 🔑 Key cá nhân tùy chọn (BYOK / dùng offline <code>file://</code>)</span>
            <span class="text-xs ${C.muted}"><b id="ai-cfg-key-count">${cfg.apiKeys.length}</b> key</span>
          </summary>
          <div class="mt-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs ${C.muted}">Để trống nếu muốn dùng Server Proxy trên Vercel. Mỗi dòng 1 key nếu dùng key riêng.</span>
              <div class="flex items-center gap-1.5">
                <button type="button" data-act="ai-toggle-key-vis" class="${btn('Outline')} !py-1 !px-2.5 text-xs">👁 Hiện / Ẩn</button>
                ${cfg.apiKeys.length ? `<button type="button" data-act="ai-clear-byok" class="${btn('Ghost')} !py-1 !px-2.5 text-xs">Xóa key riêng</button>` : ''}
              </div>
            </div>
            <textarea id="ai-cfg-keys" rows="4" autocomplete="off" spellcheck="false" placeholder="Để trống = dùng Server Proxy (/api/gemini)&#10;Hoặc dán API key cá nhân (mỗi dòng 1 key)..." class="${C.input} font-mono text-xs ai-keys-masked">${esc(cfg.apiKeys.join('\n'))}</textarea>
          </div>
        </details>

        <div id="ai-test-status" class="hidden text-sm rounded-xl p-3"></div>

        <div class="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs ${C.muted}">Cache trắc nghiệm nhanh: <b id="ai-cache-count">${cacheCount}</b> bộ đã lưu</div>
          <button type="button" data-act="ai-clear-quiz-cache" class="${btn('Danger')} !py-1.5 !px-3 text-xs" ${cacheCount ? '' : 'disabled'}>🗑 Xóa cache trắc nghiệm</button>
        </div>
      </div>`;

    const footer = `
      <button type="button" data-act="close-modal" class="${btn('Ghost')}">Đóng</button>
      <button type="button" data-act="ai-test-key" id="ai-test-btn" class="${btn('Outline')}">🔌 Kiểm tra kết nối</button>
      <button type="button" data-act="ai-save-settings" class="${btn('Primary')}">💾 Lưu cài đặt</button>`;

    openModal('🤖 Cài đặt AI (Gemini)', body, { wide: true, footer });

    const keysEl = $('#ai-cfg-keys');
    if (keysEl) {
      keysEl.addEventListener('input', () => {
        const cntEl = $('#ai-cfg-key-count');
        if (cntEl) cntEl.textContent = String(parseKeyList(keysEl.value).length);
      });
    }
  }

  async function testAiSettings() {
    const keysEl = $('#ai-cfg-keys');
    const statusEl = $('#ai-test-status');
    const btnEl = $('#ai-test-btn');
    if (!statusEl) return;

    const customKeys = keysEl ? parseKeyList(keysEl.value) : [];
    const willUseProxy = IS_HTTP_ORIGIN && customKeys.length === 0;

    if (!willUseProxy && !customKeys.length) {
      statusEl.className = 'text-sm rounded-xl p-3 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200';
      statusEl.textContent = 'Đang mở bằng file:// và chưa nhập API key cá nhân nào.';
      statusEl.classList.remove('hidden');
      return;
    }

    if (btnEl) btnEl.disabled = true;
    statusEl.className = 'text-sm rounded-xl p-3 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200';
    statusEl.textContent = willUseProxy
      ? `Đang kiểm tra kết nối qua Server Proxy (/api/gemini · ưu tiên ${PRIMARY_MODEL}, tự reroute)…`
      : `Đang kiểm tra kết nối trực tiếp (ưu tiên ${PRIMARY_MODEL}, ${customKeys.length} key cá nhân)…`;
    statusEl.classList.remove('hidden');

    try {
      const r = willUseProxy
        ? await callViaServerProxy({ input: 'Trả lời ngắn gọn đúng 1 câu bằng tiếng Việt: Kết nối thành công.' })
        : await callGeminiInteraction({
            input: 'Trả lời ngắn gọn đúng 1 câu bằng tiếng Việt: Kết nối thành công.',
            keysOverride: customKeys,
          });
      const sourceLabel = r.viaProxy
        ? `Server Key #${r.keyIndex}${r.totalKeys ? '/' + r.totalKeys : ''}`
        : `Key #${r.keyIndex}/${r.totalKeys}`;
      statusEl.className = 'text-sm rounded-xl p-3 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200';
      statusEl.textContent = `✅ Thành công (${sourceLabel} · ${r.model}): ${truncate(r.text, 120)}`;
    } catch (e) {
      statusEl.className = 'text-sm rounded-xl p-3 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200';
      statusEl.textContent = '❌ ' + e.message;
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  function injectSidebarAiButton() {
    const footerBox = $('#sidebar > div:last-child');
    if (!footerBox) return;
    if (footerBox.querySelector('[data-act="ai-settings"]')) return;

    const cfg = loadAiConfig();
    const proxy = isUsingServerProxy();
    const ok = isAiReady();
    const badgeText = proxy ? 'Server' : (cfg.apiKeys.length ? `${cfg.apiKeys.length} key` : '');

    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.act = 'ai-settings';
    b.className = 'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-slate-100 dark:hover:bg-slate-800';
    b.title = proxy
      ? `Đang dùng Server Proxy (/api/gemini) · model ${ACTIVE_MODEL} (tự động reroute)`
      : ok
        ? `Đang dùng ${cfg.apiKeys.length} API key cá nhân · model ${ACTIVE_MODEL} (tự động reroute)`
        : 'Chưa có API key (chế độ file://)';
    b.innerHTML = `<span>🤖</span><span class="flex-1 text-left truncate">Cài đặt AI (Gemini)</span>${badgeText ? `<span class="text-[11px] font-mono ${C.muted}">${badgeText}</span>` : ''}<span class="ai-dot ${ok ? 'bg-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900' : 'bg-slate-300 dark:bg-slate-600'}"></span>`;
    footerBox.appendChild(b);
  }

  /* ============================== 5. TÍNH NĂNG 2: TRẮC NGHIỆM NHANH SAU MỖI PHẦN ============================== */
  function parseQuizJson(rawText) {
    let cleaned = String(rawText || '').trim();
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (!m) throw new Error('AI không trả về đúng định dạng JSON trắc nghiệm.');
      parsed = JSON.parse(m[0]);
    }
    const arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.questions) ? parsed.questions : null);
    if (!arr || !arr.length) throw new Error('Dữ liệu trắc nghiệm trả về bị trống.');
    return arr.slice(0, 3).map((q, idx) => {
      const opts = Array.isArray(q.options) ? q.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
      if (!q.question || opts.length < 2) {
        throw new Error(`Câu hỏi #${idx + 1} từ AI thiếu nội dung hoặc phương án.`);
      }
      let ci = Number(q.correctIndex);
      if (!Number.isInteger(ci) || ci < 0 || ci >= opts.length) ci = 0;
      return {
        question: String(q.question).trim(),
        options: opts.slice(0, 4),
        correctIndex: ci,
        explanation: String(q.explanation || 'Xem lại nội dung phần này trong bài học.').trim(),
      };
    });
  }

  async function generateSectionQuiz(sid, lid, secIdx, forceRegen = false) {
    const ix = SUBJ(sid);
    const l = ix && ix.lessonMap[lid];
    const sec = l && (l.sections || [])[secIdx];
    if (!l || !sec) return;

    const key = quizCacheKey(sid, lid, secIdx);
    const cache = loadQuizCache();
    if (!forceRegen && cache[key] && Array.isArray(cache[key].questions) && cache[key].questions.length) {
      AI_QUIZ_OPEN[key] = true;
      renderSectionQuizBox(sid, lid, secIdx);
      return;
    }

    if (!isAiReady()) {
      toast('Chưa có API key Gemini. Vui lòng dán key trong Cài đặt AI.', 'warn');
      openAiSettingsModal();
      return;
    }

    AI_QUIZ_OPEN[key] = true;
    AI_QUIZ_LOADING[key] = true;
    renderSectionQuizBox(sid, lid, secIdx);

    const m = SECTION_KIND[sec.kind] || SECTION_KIND.extra;
    const secTitle = sec.title || m.label;
    const secText = htmlToText(sec.html).slice(0, 7500);
    const nonce = forceRegen ? `\nYêu cầu tạo BỘ CÂU HỎI MỚI hoàn toàn khác (lượt tạo ${Date.now().toString(36)}), khai thác góc hỏi hoặc bẫy khác trong đoạn kiến thức này.` : '';

    const prompt = [
      `Môn học: ${ix.subject.name}${ix.subject.code ? ' (' + ix.subject.code + ')' : ''}`,
      `Bài học: ${l.title}`,
      `Phần (${m.label}): ${secTitle}`,
      '',
      'NỘI DUNG PHẦN HỌC:',
      secText,
      '',
      'Hãy tạo đúng 3 câu hỏi trắc nghiệm khách quan (4 lựa chọn A, B, C, D, chỉ 1 đáp án đúng nhất) bằng tiếng Việt, bám sát CHÍNH XÁC nội dung phần học ở trên (có thể hỏi cơ chế, thông số, điều kiện, phân biệt hoặc bẫy hay nhầm).' + nonce,
      'Mỗi câu phải có giải thích ngắn gọn nhưng chặt chẽ vì sao đáp án đúng đúng và các đáp án nhiễu sai.',
      'Nếu dùng công thức toán/hóa, dùng ký hiệu \\(...\\) cho LaTeX.',
      'Trả về JSON đúng schema: {"questions":[{"question":"...","options":["...","...","...","..."],"correctIndex":0,"explanation":"..."}]}.',
    ].join('\n');

    try {
      let res;
      try {
        res = await callGeminiInteraction({
          input: prompt,
          systemInstruction: 'Bạn là giảng viên đại học ra đề trắc nghiệm Y sinh / Kỹ thuật chính xác tuyệt đối theo tài liệu cung cấp. Chỉ xuất JSON hợp lệ.',
          responseFormat: {
            type: 'text',
            mime_type: 'application/json',
            schema: QUIZ_JSON_SCHEMA,
          },
        });
      } catch (err) {
        if (err.status === 400 && !isInvalidKeyError(err.status, err.message)) {
          res = await callGeminiInteraction({
            input: prompt + '\nCHỈ TRẢ VỀ ĐÚNG JSON THUẦN, KHÔNG KÈM MARKDOWN HAY LỜI MỞ ĐẦU.',
            systemInstruction: 'Bạn là giảng viên đại học ra đề trắc nghiệm chính xác. Chỉ xuất JSON hợp lệ.',
          });
        } else {
          throw err;
        }
      }

      const questions = parseQuizJson(res.text);
      const nextCache = loadQuizCache();
      nextCache[key] = {
        createdAt: Date.now(),
        model: res.model || PRIMARY_MODEL,
        questions,
      };
      saveQuizCache(nextCache);
      delete AI_QUIZ_ANSWERS[key];
      AI_QUIZ_LOADING[key] = false;
      renderSectionQuizBox(sid, lid, secIdx);
      updateSectionQuizBadge(sid, lid, secIdx);
    } catch (e) {
      AI_QUIZ_LOADING[key] = false;
      renderSectionQuizBox(sid, lid, secIdx, e.message);
      toast(e.message, 'err');
    }
  }

  function updateSectionQuizBadge(sid, lid, secIdx) {
    const btnEl = document.querySelector(`[data-act="ai-quiz-toggle"][data-sid="${CSS.escape(sid)}"][data-lid="${CSS.escape(lid)}"][data-sec="${secIdx}"]`);
    if (!btnEl) return;
    const cached = !!loadQuizCache()[quizCacheKey(sid, lid, secIdx)];
    btnEl.innerHTML = cached
      ? '📝 Trắc nghiệm nhanh phần này <span class="text-[11px] px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">đã lưu</span>'
      : '📝 Trắc nghiệm nhanh phần này';
  }

  function renderSectionQuizBox(sid, lid, secIdx, errorMsg = '') {
    const box = document.getElementById(`ai-quiz-box-${secIdx}`);
    if (!box) return;
    const key = quizCacheKey(sid, lid, secIdx);

    if (!AI_QUIZ_OPEN[key]) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    box.classList.remove('hidden');

    if (AI_QUIZ_LOADING[key]) {
      box.innerHTML = `
        <div class="flex items-center gap-3 py-3 text-sm text-slate-600 dark:text-slate-300">
          <div class="ai-typing-dots text-teal-600 dark:text-teal-400"><span></span><span></span><span></span></div>
          <span>Đang gọi <b>${esc(ACTIVE_MODEL)}</b> tạo 3 câu trắc nghiệm bám sát phần này…</span>
        </div>`;
      return;
    }

    if (errorMsg) {
      box.innerHTML = `
        <div class="text-sm text-rose-700 dark:text-rose-300 flex flex-wrap items-center justify-between gap-2">
          <span>❌ ${esc(errorMsg)}</span>
          <div class="flex gap-2">
            <button type="button" data-act="ai-quiz-regen" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Outline')} !py-1 !px-2.5 text-xs">↻ Thử lại</button>
            <button type="button" data-act="ai-quiz-toggle" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Ghost')} !py-1 !px-2.5 text-xs">Đóng</button>
          </div>
        </div>`;
      return;
    }

    const entry = loadQuizCache()[key];
    if (!entry || !Array.isArray(entry.questions)) {
      box.classList.add('hidden');
      return;
    }

    const picks = AI_QUIZ_ANSWERS[key] || {};
    const total = entry.questions.length;
    let answeredCount = 0;
    let correctCount = 0;
    entry.questions.forEach((q, qi) => {
      if (picks[qi] != null) {
        answeredCount++;
        if (picks[qi] === q.correctIndex) correctCount++;
      }
    });

    const header = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200 dark:border-slate-700">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-semibold text-sm">📝 Trắc nghiệm nhanh (${total} câu)</span>
          <span class="${C.chip} bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300">${esc(entry.model || PRIMARY_MODEL)} · đã cache</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-act="ai-quiz-regen" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Outline')} !py-1 !px-2.5 text-xs">↻ Tạo bộ câu khác</button>
          <button type="button" data-act="ai-quiz-toggle" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Ghost')} !py-1 !px-2.5 text-xs">Ẩn</button>
        </div>
      </div>`;

    const qHtml = entry.questions.map((q, qi) => {
      const picked = picks[qi];
      const hasPicked = picked != null;
      const isRight = hasPicked && picked === q.correctIndex;
      return `
        <div class="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5">
          <div class="text-sm font-semibold mb-2.5 leading-snug">Câu ${qi + 1}: ${renderAiMarkdown(q.question).replace(/^<p>|<\/p>$/g, '')}</div>
          <div class="space-y-1.5">
            ${q.options.map((opt, oi) => {
              let cls = 'ai-quiz-opt';
              if (hasPicked) {
                if (oi === q.correctIndex) cls += ' is-correct';
                else if (oi === picked) cls += ' is-wrong';
                else cls += ' is-dim';
              }
              const tag = hasPicked && oi === q.correctIndex ? ' <span class="ml-auto font-semibold text-xs shrink-0">✓ Đúng</span>' : (hasPicked && oi === picked && oi !== q.correctIndex ? ' <span class="ml-auto font-semibold text-xs shrink-0">✗ Sai</span>' : '');
              return `<button type="button" data-act="ai-quiz-pick" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" data-qi="${qi}" data-oi="${oi}" class="${cls}" ${hasPicked ? 'disabled' : ''}><span class="font-bold shrink-0">${String.fromCharCode(65 + oi)}.</span><span class="flex-1">${renderAiMarkdown(opt).replace(/^<p>|<\/p>$/g, '')}</span>${tag}</button>`;
            }).join('')}
          </div>
          ${hasPicked ? `
            <div class="mt-2.5 rounded-lg p-2.5 text-xs leading-relaxed ${isRight ? 'bg-emerald-50/80 text-emerald-950 border border-emerald-200 dark:bg-emerald-950/35 dark:text-emerald-100 dark:border-emerald-900' : 'bg-amber-50/90 text-amber-950 border border-amber-200 dark:bg-amber-950/35 dark:text-amber-100 dark:border-amber-900'}">
              <div class="font-semibold mb-0.5">${isRight ? '✅ Chính xác!' : '💡 Giải thích đáp án:'}</div>
              <div class="ai-msg-prose">${renderAiMarkdown(q.explanation)}</div>
            </div>` : ''}
        </div>`;
    }).join('');

    const summary = answeredCount === total ? `
      <div class="mt-3 rounded-xl px-3.5 py-2.5 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>🎯 Kết quả: <b>${correctCount}/${total}</b> câu đúng</span>
        <div class="flex gap-2">
          <button type="button" data-act="ai-quiz-retry" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Outline')} !py-1 !px-2.5 text-xs">Làm lại bộ này</button>
          <button type="button" data-act="ai-quiz-regen" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${secIdx}" class="${btn('Primary')} !py-1 !px-2.5 text-xs">↻ Tạo bộ câu khác</button>
        </div>
      </div>` : '';

    box.innerHTML = `${header}<div class="space-y-3">${qHtml}</div>${summary}`;
    renderMath(box);
  }

  function injectLessonSectionButtons() {
    if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.tab !== 'learn' || !ROUTE.a) return;
    const sid = ROUTE.sid;
    const lid = ROUTE.a;
    const ix = SUBJ(sid);
    const l = ix && ix.lessonMap[lid];
    if (!l || !Array.isArray(l.sections)) return;

    const cache = loadQuizCache();
    l.sections.forEach((sec, k) => {
      const secEl = document.getElementById(`sec-${k}`);
      if (!secEl || secEl.querySelector('.ai-sec-actions')) return;

      const key = quizCacheKey(sid, lid, k);
      const cached = !!cache[key];
      const bar = document.createElement('div');
      bar.className = 'ai-sec-actions no-print';
      bar.innerHTML = `
        <button type="button" data-act="ai-quiz-toggle" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${k}" class="${btn('Outline')} !py-1.5 !px-3 text-xs">
          ${cached ? '📝 Trắc nghiệm nhanh phần này <span class="text-[11px] px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">đã lưu</span>' : '📝 Trắc nghiệm nhanh phần này'}
        </button>
        <button type="button" data-act="ai-explain-sec" data-sid="${esc(sid)}" data-lid="${esc(lid)}" data-sec="${k}" class="${btn('Ghost')} !py-1.5 !px-3 text-xs text-indigo-700 dark:text-indigo-300">
          ✨ AI giải thích dễ hiểu
        </button>`;

      const quizBox = document.createElement('div');
      quizBox.id = `ai-quiz-box-${k}`;
      quizBox.className = 'ai-quiz-box mt-3 hidden no-print';

      secEl.appendChild(bar);
      secEl.appendChild(quizBox);

      if (AI_QUIZ_OPEN[key]) {
        renderSectionQuizBox(sid, lid, k);
      }
    });
  }

  /* ============================== 6. TÍNH NĂNG 3: CHAT AI TẠM TRÊN TRANG ============================== */
  function getActiveStudyContext() {
    if (AI_CHAT.focusedSection) {
      const fs = AI_CHAT.focusedSection;
      return {
        key: `sec:${fs.sid}:${fs.lid}:${fs.secIdx}`,
        label: `📌 Phần: ${fs.title}`,
        canUnpin: true,
        text: `Môn: ${fs.subjectName}\nBài học: ${fs.lessonTitle}\nPhần đang tập trung: ${fs.title}\n\nNội dung phần:\n${fs.text.slice(0, 9500)}`,
      };
    }

    if (typeof ROUTE !== 'undefined' && ROUTE.view === 'subject') {
      const ix = SUBJ(ROUTE.sid);
      const s = ix && ix.subject;
      if (s) {
        if (ROUTE.tab === 'learn' && ROUTE.a && ix.lessonMap[ROUTE.a]) {
          const l = ix.lessonMap[ROUTE.a];
          const secTexts = (l.sections || []).map((sec, k) => {
            const m = SECTION_KIND[sec.kind] || SECTION_KIND.extra;
            return `### ${k + 1}. ${sec.title || m.label}\n${htmlToText(sec.html)}`;
          }).join('\n\n');
          return {
            key: `lesson:${ROUTE.sid}:${l.id}`,
            label: `📖 Bài: ${l.short || l.title}`,
            canUnpin: false,
            text: `Môn: ${s.name}${s.code ? ' (' + s.code + ')' : ''}\nChương: ${l.chapter || ''}\nBài học: ${l.title}\nTóm tắt: ${l.summary || ''}\n\n${secTexts}`.slice(0, 10500),
          };
        }
        if ((ROUTE.tab === 'exam' || ROUTE.tab === 'result') && ROUTE.a) {
          const e = getExam(ROUTE.sid, ROUTE.a);
          if (e) {
            const qs = (e.questions || []).slice(0, 5).map((q, i) => `Câu ${i + 1} (${q.points}đ): ${htmlToText(q.prompt)}`).join('\n\n');
            return {
              key: `exam:${ROUTE.sid}:${e.id}`,
              label: `✍️ Đề: ${e.title}`,
              canUnpin: false,
              text: `Môn: ${s.name}\nĐề thi: ${e.title}\n\n${qs}`.slice(0, 9500),
            };
          }
        }
        if (ROUTE.tab === 'plan') {
          return {
            key: `plan:${ROUTE.sid}`,
            label: `🗓️ Kế hoạch ôn: ${s.name}`,
            canUnpin: false,
            text: `Đang xem Kế hoạch ôn tập môn ${s.name} (${s.code || ''}). Hình thức thi: ${(s.examInfo && s.examInfo.format) || ''}. Ngày thi: ${(s.examInfo && s.examInfo.examDate) || 'chưa đặt'}.`,
          };
        }
        return {
          key: `subj:${ROUTE.sid}:${ROUTE.tab}`,
          label: `${s.icon || '📘'} Môn: ${s.name}`,
          canUnpin: false,
          text: `Đang xem môn ${s.name} (${s.code || ''}), tab ${ROUTE.tab}. Hình thức thi: ${(s.examInfo && s.examInfo.format) || ''}.`,
        };
      }
    }

    return {
      key: 'home',
      label: '🏠 Tổng quan ôn thi',
      canUnpin: false,
      text: 'Người dùng đang ở trang tổng quan ôn thi tự luận (y sinh / kỹ thuật).',
    };
  }

  function ensureChatMount() {
    let root = document.getElementById('ai-chat-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'ai-chat-root';
      root.className = 'no-print';
      document.body.appendChild(root);
    }
    return root;
  }

  function renderChatWidget() {
    const root = ensureChatMount();
    if (!AI_CHAT.open) {
      root.innerHTML = `
        <button type="button" data-act="ai-chat-toggle" class="ai-chat-fab ${btn('Indigo')} rounded-full !px-4 !py-3 text-sm font-semibold">
          <span>✨</span><span>Hỏi AI</span>
        </button>`;
      return;
    }

    const ready = isAiReady();
    const proxy = isUsingServerProxy();
    const ctx = getActiveStudyContext();
    const msgHtml = AI_CHAT.messages.length
      ? AI_CHAT.messages.map((m) => {
          if (m.role === 'user') {
            return `<div class="flex justify-end"><div class="max-w-[85%] rounded-2xl rounded-br-sm bg-indigo-600 text-white px-3.5 py-2 text-sm whitespace-pre-wrap leading-relaxed">${esc(m.text)}</div></div>`;
          }
          if (m.role === 'error') {
            return `<div class="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">❌ ${esc(m.text)}</div>`;
          }
          return `<div class="flex justify-start"><div class="max-w-[92%] rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-3.5 py-2.5 ai-msg-prose">${renderAiMarkdown(m.text)}</div></div>`;
        }).join('')
      : `<div class="text-center py-6 px-3 text-xs ${C.muted}">
          <div class="text-2xl mb-2">✨</div>
          <p class="font-medium text-slate-700 dark:text-slate-200 mb-1">Chat AI tạm theo ngữ cảnh bài học</p>
          <p>Lịch sử chỉ giữ trong phiên hiện tại (tải lại trang hoặc bấm 🗑 để xóa). ${proxy ? `Kết nối bảo mật qua Server Vercel · ưu tiên <code>${esc(ACTIVE_MODEL)}</code> (tự reroute khi quá tải).` : `Model <code>${esc(ACTIVE_MODEL)}</code> (tự reroute khi quá tải).`}</p>
          ${!ready ? `<button type="button" data-act="ai-settings" class="${btn('Primary')} !py-1.5 !px-3 text-xs mt-3">🤖 Cài đặt API key Gemini</button>` : ''}
        </div>`;

    const typingHtml = AI_CHAT.sending
      ? `<div class="flex justify-start"><div class="rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 text-indigo-600 dark:text-indigo-300"><div class="ai-typing-dots"><span></span><span></span><span></span></div></div></div>`
      : '';

    root.innerHTML = `
      <div class="ai-chat-panel fade-in" role="dialog" aria-label="Chat AI">
        <div class="px-4 py-3 bg-gradient-to-r from-indigo-600 to-teal-600 text-white flex items-center justify-between gap-2 shrink-0">
          <div class="min-w-0">
            <div class="font-semibold text-sm flex items-center gap-1.5">✨ Trợ lý AI <span class="text-[11px] font-normal px-1.5 py-0.5 rounded bg-white/20 truncate">${esc(ACTIVE_MODEL)}</span></div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-act="ai-settings" class="p-1.5 rounded-lg hover:bg-white/20 text-sm" title="Cài đặt AI (Gemini)">⚙</button>
            <button type="button" data-act="ai-chat-clear" class="p-1.5 rounded-lg hover:bg-white/20 text-sm" title="Xóa lịch sử chat tạm">🗑</button>
            <button type="button" data-act="ai-chat-toggle" class="p-1.5 rounded-lg hover:bg-white/20 text-sm" title="Thu gọn">✕</button>
          </div>
        </div>

        <div class="px-3.5 py-2 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs shrink-0">
          <span class="truncate text-slate-600 dark:text-slate-300 font-medium" title="${esc(ctx.label)}">${esc(ctx.label)}</span>
          ${ctx.canUnpin ? `<button type="button" data-act="ai-chat-unpin" class="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0" title="Chuyển về ngữ cảnh cả bài">Bỏ ghim phần ×</button>` : ''}
        </div>

        <div id="ai-chat-messages" class="flex-1 overflow-y-auto scrollbar-thin p-3.5 space-y-3">
          ${msgHtml}
          ${typingHtml}
        </div>

        <div class="px-3 pt-2 pb-1.5 border-t border-slate-200 dark:border-slate-800 flex gap-1.5 overflow-x-auto scrollbar-thin shrink-0">
          ${QUICK_PROMPTS.map((q, idx) => `<button type="button" data-act="ai-chat-quick" data-qi="${idx}" class="whitespace-nowrap px-2.5 py-1 rounded-full text-xs border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition" ${AI_CHAT.sending ? 'disabled' : ''}>${esc(q.label)}</button>`).join('')}
        </div>

        <div class="p-3 pt-1.5 flex items-end gap-2 shrink-0">
          <textarea id="ai-chat-input" rows="2" placeholder="Hỏi về bài học đang xem… (Enter gửi)" class="${C.input} text-sm resize-none py-2" ${AI_CHAT.sending ? 'disabled' : ''}>${esc(AI_CHAT.draft)}</textarea>
          <button type="button" data-act="ai-chat-send" class="${btn('Indigo')} shrink-0 h-10 px-3.5" ${AI_CHAT.sending ? 'disabled' : ''}>Gửi</button>
        </div>
      </div>`;

    const msgBox = document.getElementById('ai-chat-messages');
    if (msgBox) {
      renderMath(msgBox);
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    const inputEl = document.getElementById('ai-chat-input');
    if (inputEl) {
      inputEl.addEventListener('input', () => { AI_CHAT.draft = inputEl.value; });
      inputEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault();
          sendChatMessage();
        }
      });
    }
  }

  function buildFallbackInput(historyMessages, latestUserText) {
    const recent = historyMessages.filter((m) => m.role === 'user' || m.role === 'assistant').slice(-8);
    if (recent.length <= 1) return latestUserText;
    const transcript = recent.slice(0, -1).map((m) => `${m.role === 'user' ? 'Học viên' : 'Trợ lý'}: ${m.text}`).join('\n\n');
    return `Lịch sử trao đổi trước:\n${transcript}\n\nCâu hỏi tiếp theo của học viên:\n${latestUserText}`;
  }

  async function sendChatMessage(overrideText) {
    if (AI_CHAT.sending) return;
    const text = (overrideText != null ? String(overrideText) : (AI_CHAT.draft || '')).trim();
    if (!text) return;

    if (!isAiReady()) {
      toast('Chưa có API key Gemini. Vui lòng dán key trong Cài đặt AI.', 'warn');
      openAiSettingsModal();
      return;
    }

    if (overrideText == null) AI_CHAT.draft = '';
    AI_CHAT.open = true;
    AI_CHAT.messages.push({ id: 'u-' + Date.now(), role: 'user', text });
    AI_CHAT.sending = true;
    renderChatWidget();

    const ctx = getActiveStudyContext();
    const sameThread = !!AI_CHAT.previousInteractionId && AI_CHAT.lastContextKey === ctx.key;

    const systemInstruction = [
      'Bạn là trợ giảng đại học tận tâm, giải thích rõ ràng, chính xác bằng tiếng Việt.',
      'Ưu tiên bám sát tài liệu học tập bên dưới; nếu dùng công thức toán/hóa hãy bọc trong \\(...\\) hoặc $$...$$.',
      '',
      '--- NGỮ CẢNH HIỆN TẠI ---',
      ctx.text,
    ].join('\n');

    try {
      let res;
      try {
        res = await callGeminiInteraction({
          input: sameThread ? text : buildFallbackInput(AI_CHAT.messages, text),
          systemInstruction,
          previousInteractionId: sameThread ? AI_CHAT.previousInteractionId : undefined,
          preferredKeySlot: sameThread ? AI_CHAT.lastKeySlot : null,
          preferredKey: sameThread ? AI_CHAT.lastUsedKey : null,
          preferredModel: sameThread ? AI_CHAT.lastModel : null,
          onKeySwitchFallbackInput: () => buildFallbackInput(AI_CHAT.messages, text),
        });
      } catch (err) {
        if (sameThread && (err.status === 400 || err.status === 404)) {
          AI_CHAT.previousInteractionId = null;
          AI_CHAT.lastKeySlot = null;
          AI_CHAT.lastUsedKey = null;
          AI_CHAT.lastModel = null;
          res = await callGeminiInteraction({
            input: buildFallbackInput(AI_CHAT.messages, text),
            systemInstruction,
          });
        } else {
          throw err;
        }
      }

      AI_CHAT.previousInteractionId = res.id;
      AI_CHAT.lastContextKey = ctx.key;
      AI_CHAT.lastKeySlot = res.viaProxy ? res.keySlot : null;
      AI_CHAT.lastUsedKey = res.viaProxy ? null : res.usedKey;
      AI_CHAT.lastModel = res.model || PRIMARY_MODEL;
      AI_CHAT.messages.push({ id: 'a-' + Date.now(), role: 'assistant', text: res.text });
    } catch (e) {
      AI_CHAT.messages.push({ id: 'e-' + Date.now(), role: 'error', text: e.message });
    } finally {
      AI_CHAT.sending = false;
      renderChatWidget();
      const inputEl = document.getElementById('ai-chat-input');
      if (inputEl && AI_CHAT.open) inputEl.focus();
    }
  }

  function explainSectionInChat(sid, lid, secIdx) {
    const ix = SUBJ(sid);
    const l = ix && ix.lessonMap[lid];
    const sec = l && (l.sections || [])[secIdx];
    if (!l || !sec) return;
    const m = SECTION_KIND[sec.kind] || SECTION_KIND.extra;
    const title = sec.title || m.label;

    AI_CHAT.focusedSection = {
      sid,
      lid,
      secIdx,
      subjectName: ix.subject.name,
      lessonTitle: l.title,
      title,
      text: htmlToText(sec.html),
    };
    AI_CHAT.previousInteractionId = null;
    AI_CHAT.lastKeySlot = null;
    AI_CHAT.lastUsedKey = null;
    AI_CHAT.lastModel = null;
    AI_CHAT.open = true;

    const prompt = `Hãy giải thích phần "${title}" thật dễ hiểu, nêu bản chất, các điểm dễ nhầm và cách ghi nhớ nhanh để làm bài thi.`;
    sendChatMessage(prompt);
  }

  /* ============================== 7. GẮN HOOKS VÀO APP GỐC ============================== */
  if (typeof renderSidebar === 'function') {
    const origRenderSidebar = renderSidebar;
    renderSidebar = function () {
      origRenderSidebar();
      injectSidebarAiButton();
    };
  }

  if (typeof afterRender === 'function') {
    const origAfterRender = afterRender;
    afterRender = function () {
      origAfterRender();
      try { injectLessonSectionButtons(); } catch (e) { console.error('AI section buttons:', e); }
      if (AI_CHAT.open) {
        try { renderChatWidget(); } catch (e) { console.error('AI chat widget:', e); }
      }
    };
  }

  if (typeof ACTIONS === 'object' && ACTIONS) {
    Object.assign(ACTIONS, {
      'ai-toggle-sidebar': () => toggleSidebarCollapsed(),
      'ai-settings': () => {
        if (typeof closeDrawer === 'function') closeDrawer();
        openAiSettingsModal();
      },
      'ai-toggle-key-vis': () => {
        const el = $('#ai-cfg-keys');
        if (el) el.classList.toggle('ai-keys-masked');
      },
      'ai-clear-byok': () => {
        const keysEl = $('#ai-cfg-keys');
        if (keysEl) keysEl.value = '';
        const cntEl = $('#ai-cfg-key-count');
        if (cntEl) cntEl.textContent = '0';
        saveAiConfig([]);
        if (typeof renderSidebar === 'function') renderSidebar();
        else injectSidebarAiButton();
        renderChatWidget();
        openAiSettingsModal();
        toast('Đã xóa key riêng. ' + (IS_HTTP_ORIGIN ? 'Đang dùng lại Server Proxy (/api/gemini).' : ''));
      },
      'ai-test-key': () => testAiSettings(),
      'ai-save-settings': () => {
        const keysEl = $('#ai-cfg-keys');
        if (!keysEl) return;
        const parsed = parseKeyList(keysEl.value);
        saveAiConfig(parsed);
        closeModal();
        if (typeof renderSidebar === 'function') renderSidebar();
        else injectSidebarAiButton();
        renderChatWidget();
        toast(parsed.length
          ? `Đã lưu ${parsed.length} API key cá nhân (ưu tiên ${PRIMARY_MODEL}, tự reroute).`
          : (IS_HTTP_ORIGIN ? `Đã chuyển sang Server Proxy (/api/gemini · ưu tiên ${PRIMARY_MODEL}, tự reroute).` : 'Đã xóa danh sách API key.'));
      },
      'ai-clear-quiz-cache': () => {
        if (!confirm('Xóa toàn bộ bộ câu hỏi trắc nghiệm nhanh đã lưu cache trong trình duyệt?')) return;
        try { localStorage.removeItem(KEY_AI_QUIZ_CACHE); } catch (e) { /* ignore */ }
        Object.keys(AI_QUIZ_ANSWERS).forEach((k) => delete AI_QUIZ_ANSWERS[k]);
        Object.keys(AI_QUIZ_OPEN).forEach((k) => delete AI_QUIZ_OPEN[k]);
        const cntEl = $('#ai-cache-count');
        if (cntEl) cntEl.textContent = '0';
        const clrBtn = document.querySelector('[data-act="ai-clear-quiz-cache"]');
        if (clrBtn) clrBtn.disabled = true;
        if (typeof ROUTE !== 'undefined' && ROUTE.view === 'subject' && ROUTE.tab === 'learn' && ROUTE.a) {
          const l = SUBJ(ROUTE.sid) && SUBJ(ROUTE.sid).lessonMap[ROUTE.a];
          if (l && l.sections) {
            l.sections.forEach((_, idx) => {
              renderSectionQuizBox(ROUTE.sid, ROUTE.a, idx);
              updateSectionQuizBadge(ROUTE.sid, ROUTE.a, idx);
            });
          }
        }
        toast('Đã xóa cache trắc nghiệm nhanh.');
      },
      'ai-quiz-toggle': (el) => {
        const sid = el.dataset.sid;
        const lid = el.dataset.lid;
        const secIdx = Number(el.dataset.sec);
        const key = quizCacheKey(sid, lid, secIdx);
        if (AI_QUIZ_OPEN[key]) {
          AI_QUIZ_OPEN[key] = false;
          renderSectionQuizBox(sid, lid, secIdx);
          return;
        }
        generateSectionQuiz(sid, lid, secIdx, false);
      },
      'ai-quiz-regen': (el) => {
        generateSectionQuiz(el.dataset.sid, el.dataset.lid, Number(el.dataset.sec), true);
      },
      'ai-quiz-retry': (el) => {
        const key = quizCacheKey(el.dataset.sid, el.dataset.lid, Number(el.dataset.sec));
        delete AI_QUIZ_ANSWERS[key];
        renderSectionQuizBox(el.dataset.sid, el.dataset.lid, Number(el.dataset.sec));
      },
      'ai-quiz-pick': (el) => {
        const sid = el.dataset.sid;
        const lid = el.dataset.lid;
        const secIdx = Number(el.dataset.sec);
        const qi = Number(el.dataset.qi);
        const oi = Number(el.dataset.oi);
        const key = quizCacheKey(sid, lid, secIdx);
        AI_QUIZ_ANSWERS[key] = AI_QUIZ_ANSWERS[key] || {};
        if (AI_QUIZ_ANSWERS[key][qi] != null) return;
        AI_QUIZ_ANSWERS[key][qi] = oi;
        renderSectionQuizBox(sid, lid, secIdx);
      },
      'ai-explain-sec': (el) => {
        explainSectionInChat(el.dataset.sid, el.dataset.lid, Number(el.dataset.sec));
      },
      'ai-chat-toggle': () => {
        AI_CHAT.open = !AI_CHAT.open;
        renderChatWidget();
        if (AI_CHAT.open) {
          const inp = document.getElementById('ai-chat-input');
          if (inp) inp.focus();
        }
      },
      'ai-chat-clear': () => {
        AI_CHAT.messages = [];
        AI_CHAT.previousInteractionId = null;
        AI_CHAT.lastKeySlot = null;
        AI_CHAT.lastUsedKey = null;
        AI_CHAT.lastModel = null;
        renderChatWidget();
        toast('Đã xóa lịch sử chat tạm.');
      },
      'ai-chat-unpin': () => {
        AI_CHAT.focusedSection = null;
        AI_CHAT.previousInteractionId = null;
        AI_CHAT.lastKeySlot = null;
        AI_CHAT.lastUsedKey = null;
        AI_CHAT.lastModel = null;
        renderChatWidget();
      },
      'ai-chat-quick': (el) => {
        const q = QUICK_PROMPTS[Number(el.dataset.qi)];
        if (q) sendChatMessage(q.prompt);
      },
      'ai-chat-send': () => sendChatMessage(),
    });
  }

  document.addEventListener('keydown', (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && ev.key.toLowerCase() === 'b') {
      const tag = (ev.target && ev.target.tagName || '').toLowerCase();
      if (tag === 'textarea' || tag === 'input' || tag === 'select' || (ev.target && ev.target.isContentEditable)) return;
      if (window.innerWidth >= 1024) {
        ev.preventDefault();
        toggleSidebarCollapsed();
      }
    }
  });

  // Khởi tạo ngay trên trang đã render sẵn trước khi script này nạp
  applySidebarCollapsed(isSidebarCollapsed());
  injectSidebarAiButton();
  injectLessonSectionButtons();
  renderChatWidget();
})();
