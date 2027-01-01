(function () {
  'use strict';

  const SID = 'hsys';
  const STATS_KEY = 'onthi.v1.hsysMcqStats';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const EXAM_TARGET = {
    total: 40,
    easy: 12,
    medium: 18,
    hard: 10,
    minPerChapter: 2,
    durationSec: 35 * 60
  };
  const MAX_HISTORY = 20;
  const DIFF_KEYS = ['easy', 'medium', 'hard'];
  const DIFF_META = {
    easy: { label: 'Dễ', short: 'Dễ', cls: 'hmq-diff-easy' },
    medium: { label: 'Trung bình', short: 'TB', cls: 'hmq-diff-medium' },
    hard: { label: 'Khó', short: 'Khó', cls: 'hmq-diff-hard' }
  };

  /* ============================== 1. SAFE HELPERS ============================== */
  function escSafe(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function normText(s) {
    return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function fmtShortDate(ts) {
    if (!ts) return '';
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function getBank(bank) {
    if (bank && Array.isArray(bank.questions)) return bank;
    if (typeof window !== 'undefined' && window.HSYS_MCQ_BANK && Array.isArray(window.HSYS_MCQ_BANK.questions)) {
      return window.HSYS_MCQ_BANK;
    }
    return { chapters: [], questions: [] };
  }

  /* ============================== 2. PURE PRNG & QUIZ ENGINE ============================== */
  function hashSeedString(str) {
    let h = 2166136261 >>> 0;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createRng(seed) {
    if (seed === undefined || seed === null || seed === '') {
      return function () { return Math.random(); };
    }
    let a = (typeof seed === 'number' && Number.isFinite(seed))
      ? (seed >>> 0)
      : hashSeedString(seed);
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleArray(arr, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const out = Array.isArray(arr) ? arr.slice() : [];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function shuffleQuestionOptions(q, rng) {
    const opts = Array.isArray(q && q.options) ? q.options : [];
    const origAns = Number(q && q.answer);
    const tagged = opts.map(function (text, origIdx) {
      return { text: text, origIdx: origIdx };
    });
    const shuffled = shuffleArray(tagged, rng);
    const newAns = shuffled.findIndex(function (item) { return item.origIdx === origAns; });
    if (newAns < 0) {
      throw new Error('Invalid answer index (' + (q && q.answer) + ') for question ' + (q && q.id));
    }
    return Object.assign({}, q, {
      options: shuffled.map(function (item) { return item.text; }),
      answer: newAns
    });
  }

  function pickChapterQuestions(chIdx, count, rng, bank) {
    const rand = typeof rng === 'function' ? rng : createRng();
    const b = getBank(bank);
    const targetCh = Number(chIdx);
    const pool = (b.questions || []).filter(function (q) {
      return q && Number(q.chapterIdx) === targetCh;
    });
    const shuffled = shuffleArray(pool, rand);
    const takeAll = count === 'all' || count === undefined || count === null || Number(count) >= shuffled.length;
    const sliceCount = takeAll ? shuffled.length : Math.max(1, Math.floor(Number(count) || 15));
    return shuffled.slice(0, sliceCount).map(function (q) {
      return shuffleQuestionOptions(q, rand);
    });
  }

  /**
   * Stratified random draw for Mode 2:
   * - Exact target: 40 questions (12 easy + 18 medium + 10 hard)
   * - Covers ALL chapters in bank with at least 2 questions per chapter (when chapter has >= 2)
   * - Zero duplicate question IDs, deterministic for a given rng seed
   */
  function pickMixedExam40(rng, bank) {
    const rand = typeof rng === 'function' ? rng : createRng();
    const b = getBank(bank);
    const allQuestions = (b.questions || []).filter(Boolean);
    if (!allQuestions.length) return [];

    const totalTarget = Math.min(EXAM_TARGET.total, allQuestions.length);
    const need = {
      easy: EXAM_TARGET.easy,
      medium: EXAM_TARGET.medium,
      hard: EXAM_TARGET.hard
    };

    // Group questions by chapterIdx
    const chMap = new Map();
    if (Array.isArray(b.chapters)) {
      b.chapters.forEach(function (ch) {
        if (ch && ch.idx !== undefined) chMap.set(Number(ch.idx), []);
      });
    }
    allQuestions.forEach(function (q) {
      const ci = Number(q.chapterIdx);
      if (!chMap.has(ci)) chMap.set(ci, []);
      chMap.get(ci).push(q);
    });

    const chIndices = Array.from(chMap.keys()).sort(function (a, bIdx) { return a - bIdx; });
    const chPool = new Map();
    const chCount = new Map();
    const minReq = new Map();

    chIndices.forEach(function (ci) {
      chPool.set(ci, shuffleArray(chMap.get(ci), rand));
      chCount.set(ci, 0);
      minReq.set(ci, Math.min(EXAM_TARGET.minPerChapter, chMap.get(ci).length));
    });

    // Guard totalTarget if minimum quotas exceed target (should never happen for 11 chapters * 2 = 22 <= 40)
    const totalMin = chIndices.reduce(function (acc, ci) { return acc + minReq.get(ci); }, 0);
    if (totalMin > totalTarget) {
      chIndices.forEach(function (ci) { minReq.set(ci, Math.min(minReq.get(ci), 1)); });
    }

    const selected = [];
    const selectedIds = new Set();
    const cur = { easy: 0, medium: 0, hard: 0 };

    function diffOf(q) {
      const d = q && q.difficulty;
      return (d === 'easy' || d === 'medium' || d === 'hard') ? d : 'medium';
    }

    function addQuestion(q) {
      if (!q || selectedIds.has(q.id)) return false;
      selected.push(q);
      selectedIds.add(q.id);
      const d = diffOf(q);
      cur[d]++;
      const ci = Number(q.chapterIdx);
      chCount.set(ci, (chCount.get(ci) || 0) + 1);
      return true;
    }

    function removeAt(selIdx) {
      const q = selected[selIdx];
      selected.splice(selIdx, 1);
      selectedIds.delete(q.id);
      const d = diffOf(q);
      cur[d]--;
      const ci = Number(q.chapterIdx);
      chCount.set(ci, (chCount.get(ci) || 0) - 1);
      return q;
    }

    function pickWeighted(items, weightFn) {
      if (!items.length) return null;
      let totalW = 0;
      const weights = items.map(function (it) {
        const w = Math.max(0, Number(weightFn(it)) || 0);
        totalW += w;
        return w;
      });
      if (totalW <= 0) return items[Math.floor(rand() * items.length)];
      let r = rand() * totalW;
      for (let i = 0; i < items.length; i++) {
        r -= weights[i];
        if (r <= 0) return items[i];
      }
      return items[items.length - 1];
    }

    // Phase 1: guarantee minReq (2) distinct questions per chapter
    const shuffledChOrder = shuffleArray(chIndices, rand);
    for (let round = 0; round < EXAM_TARGET.minPerChapter; round++) {
      const order = shuffleArray(shuffledChOrder, rand);
      for (let i = 0; i < order.length; i++) {
        if (selected.length >= totalTarget) break;
        const ci = order[i];
        if ((chCount.get(ci) || 0) >= minReq.get(ci)) continue;
        const avail = chPool.get(ci).filter(function (q) { return !selectedIds.has(q.id); });
        if (!avail.length) continue;
        const deficitAvail = avail.filter(function (q) { return cur[diffOf(q)] < need[diffOf(q)]; });
        const poolToPick = deficitAvail.length ? deficitAvail : avail;
        const chosen = pickWeighted(poolToPick, function (q) {
          const d = diffOf(q);
          const def = Math.max(0, need[d] - cur[d]);
          return def > 0 ? def * 2 : 1;
        });
        addQuestion(chosen);
      }
    }

    // Phase 2: fill remaining slots prioritizing difficulty deficits and balanced chapters
    while (selected.length < totalTarget) {
      const remaining = allQuestions.filter(function (q) { return !selectedIds.has(q.id); });
      if (!remaining.length) break;
      const deficitRem = remaining.filter(function (q) { return cur[diffOf(q)] < need[diffOf(q)]; });
      const poolToPick = deficitRem.length ? deficitRem : remaining;
      const chosen = pickWeighted(poolToPick, function (q) {
        const d = diffOf(q);
        const def = Math.max(0, need[d] - cur[d]);
        const cnt = chCount.get(Number(q.chapterIdx)) || 0;
        const chBalance = 1 / (cnt + 1);
        return (def > 0 ? def + 1 : 0.25) * chBalance;
      });
      addQuestion(chosen);
    }

    // Phase 3: rebalance exact difficulty mix (12 easy / 18 medium / 10 hard) while preserving minReq
    if (totalTarget === EXAM_TARGET.total) {
      for (let step = 0; step < 200; step++) {
        const surplusDiffs = DIFF_KEYS.filter(function (d) { return cur[d] > need[d]; });
        const deficitDiffs = DIFF_KEYS.filter(function (d) { return cur[d] < need[d]; });
        if (!surplusDiffs.length || !deficitDiffs.length) break;

        let swapped = false;

        // 3a: same-chapter swap (preserves exact chapter counts)
        const sOrder = shuffleArray(surplusDiffs, rand);
        const dOrder = shuffleArray(deficitDiffs, rand);
        for (let si = 0; si < sOrder.length && !swapped; si++) {
          const sDiff = sOrder[si];
          const candSelIdx = shuffleArray(
            selected.map(function (_, idx) { return idx; }).filter(function (idx) {
              return diffOf(selected[idx]) === sDiff;
            }),
            rand
          );
          for (let ci = 0; ci < candSelIdx.length && !swapped; ci++) {
            const selIdx = candSelIdx[ci];
            const ch = Number(selected[selIdx].chapterIdx);
            const replPool = shuffleArray(
              (chPool.get(ch) || []).filter(function (q) {
                return !selectedIds.has(q.id) && dOrder.indexOf(diffOf(q)) >= 0;
              }),
              rand
            );
            if (replPool.length) {
              removeAt(selIdx);
              addQuestion(replPool[0]);
              swapped = true;
            }
          }
        }

        // 3b: cross-chapter swap from a chapter with count > minReq
        if (!swapped) {
          for (let si = 0; si < sOrder.length && !swapped; si++) {
            const sDiff = sOrder[si];
            const candSelIdx = shuffleArray(
              selected.map(function (_, idx) { return idx; }).filter(function (idx) {
                const q = selected[idx];
                const ch = Number(q.chapterIdx);
                return diffOf(q) === sDiff && (chCount.get(ch) || 0) > (minReq.get(ch) || 0);
              }),
              rand
            );
            if (!candSelIdx.length) continue;
            const replPool = shuffleArray(
              allQuestions.filter(function (q) {
                return !selectedIds.has(q.id) && dOrder.indexOf(diffOf(q)) >= 0;
              }),
              rand
            );
            if (replPool.length) {
              removeAt(candSelIdx[0]);
              addQuestion(replPool[0]);
              swapped = true;
            }
          }
        }

        // 3c: 2-step bridge swap via a neutral difficulty if needed
        if (!swapped) {
          const midDiffs = DIFF_KEYS.filter(function (d) { return cur[d] === need[d]; });
          for (let mi = 0; mi < midDiffs.length && !swapped; mi++) {
            const mDiff = midDiffs[mi];
            // Find selected surplus q that can be replaced by mDiff in same chapter
            const sIdx = selected.findIndex(function (q) {
              if (sOrder.indexOf(diffOf(q)) < 0) return false;
              const ch = Number(q.chapterIdx);
              return (chPool.get(ch) || []).some(function (u) {
                return !selectedIds.has(u.id) && diffOf(u) === mDiff;
              });
            });
            // Find selected mDiff q in chapter > minReq (or same chapter as a deficit)
            const mIdx = selected.findIndex(function (q) {
              if (diffOf(q) !== mDiff) return false;
              const ch = Number(q.chapterIdx);
              if ((chCount.get(ch) || 0) > (minReq.get(ch) || 0)) return true;
              return (chPool.get(ch) || []).some(function (u) {
                return !selectedIds.has(u.id) && dOrder.indexOf(diffOf(u)) >= 0;
              });
            });
            if (sIdx >= 0 && mIdx >= 0 && sIdx !== mIdx) {
              const sCh = Number(selected[sIdx].chapterIdx);
              const uMid = (chPool.get(sCh) || []).find(function (u) {
                return !selectedIds.has(u.id) && diffOf(u) === mDiff;
              });
              const mCh = Number(selected[mIdx].chapterIdx);
              const uDef = ((chCount.get(mCh) || 0) > (minReq.get(mCh) || 0)
                ? allQuestions
                : (chPool.get(mCh) || [])
              ).find(function (u) {
                return !selectedIds.has(u.id) && u.id !== (uMid && uMid.id) && dOrder.indexOf(diffOf(u)) >= 0;
              });
              if (uMid && uDef) {
                const high = Math.max(sIdx, mIdx);
                const low = Math.min(sIdx, mIdx);
                removeAt(high);
                removeAt(low);
                addQuestion(uMid);
                addQuestion(uDef);
                swapped = true;
              }
            }
          }
        }

        if (!swapped) break;
      }
    }

    // Final shuffle of question order + shuffle options of each question
    return shuffleArray(selected, rand).map(function (q) {
      return shuffleQuestionOptions(q, rand);
    });
  }

  function getAnswerFromSession(answers, q, idx) {
    if (!answers) return null;
    let v;
    if (Array.isArray(answers)) {
      v = answers[idx];
    } else if (typeof answers === 'object') {
      if (q && q.id !== undefined && Object.prototype.hasOwnProperty.call(answers, q.id)) {
        v = answers[q.id];
      } else if (Object.prototype.hasOwnProperty.call(answers, idx)) {
        v = answers[idx];
      } else if (Object.prototype.hasOwnProperty.call(answers, String(idx))) {
        v = answers[String(idx)];
      }
    }
    if (v === undefined || v === null || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function gradeExamSession(session) {
    const qs = (session && Array.isArray(session.questions)) ? session.questions : [];
    const answers = (session && session.answers) || {};
    const bankChapters = (session && Array.isArray(session.chapters) && session.chapters.length)
      ? session.chapters
      : (getBank().chapters || []);

    const total = qs.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const byDiff = {
      easy: { total: 0, correct: 0, wrong: 0, blank: 0, pct: 0 },
      medium: { total: 0, correct: 0, wrong: 0, blank: 0, pct: 0 },
      hard: { total: 0, correct: 0, wrong: 0, blank: 0, pct: 0 }
    };

    const chStatsMap = new Map();
    bankChapters.forEach(function (ch) {
      if (!ch || ch.idx === undefined) return;
      const ci = Number(ch.idx);
      chStatsMap.set(ci, {
        idx: ci,
        name: ch.name || ('Chương ' + (ci + 1)),
        short: ch.short || ch.name || ('Ch. ' + (ci + 1)),
        total: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        pct: 0
      });
    });

    qs.forEach(function (q, i) {
      const pick = getAnswerFromSession(answers, q, i);
      const d = (q && (q.difficulty === 'easy' || q.difficulty === 'medium' || q.difficulty === 'hard'))
        ? q.difficulty
        : 'medium';
      const ci = Number(q && q.chapterIdx);
      if (!chStatsMap.has(ci)) {
        chStatsMap.set(ci, {
          idx: ci,
          name: 'Chương ' + (ci + 1),
          short: 'Chương ' + (ci + 1),
          total: 0,
          correct: 0,
          wrong: 0,
          blank: 0,
          pct: 0
        });
      }
      const chEntry = chStatsMap.get(ci);
      byDiff[d].total++;
      chEntry.total++;

      if (pick === null) {
        blank++;
        byDiff[d].blank++;
        chEntry.blank++;
      } else {
        answered++;
        if (pick === Number(q.answer)) {
          correct++;
          byDiff[d].correct++;
          chEntry.correct++;
        } else {
          wrong++;
          byDiff[d].wrong++;
          chEntry.wrong++;
        }
      }
    });

    DIFF_KEYS.forEach(function (d) {
      byDiff[d].pct = byDiff[d].total ? Math.round((byDiff[d].correct / byDiff[d].total) * 100) : 0;
    });

    const byChapter = Array.from(chStatsMap.values())
      .sort(function (a, b) { return a.idx - b.idx; })
      .map(function (c) {
        c.pct = c.total ? Math.round((c.correct / c.total) * 100) : 0;
        return c;
      });

    const score10 = total ? Math.round((correct / total) * 1000) / 100 : 0;

    return {
      total: total,
      answered: answered,
      correct: correct,
      wrong: wrong,
      blank: blank,
      score10: score10,
      byDiff: byDiff,
      byChapter: byChapter
    };
  }

  /* ============================== 3. LOCALSTORAGE STATS ============================== */
  let MEM_STATS = null;

  function emptyStats() {
    return { mastered: {}, wrong: {}, examHistory: [] };
  }

  let STORAGE_FAILED = false;

  function sanitizeHistory(arr) {
    if (!Array.isArray(arr)) return [];
    const out = [];
    for (let i = 0; i < arr.length && out.length < MAX_HISTORY; i++) {
      const h = arr[i];
      if (!h || typeof h !== 'object') continue;
      const score10 = Number(h.score10);
      const correct = Number(h.correct);
      const total = Number(h.total);
      if (!Number.isFinite(score10) || !Number.isFinite(correct) || !Number.isFinite(total) || total <= 0) continue;
      out.push({
        at: Number.isFinite(Number(h.at)) ? Number(h.at) : Date.now(),
        score10: Math.round(score10 * 100) / 100,
        correct: Math.max(0, Math.floor(correct)),
        total: Math.max(1, Math.floor(total)),
        elapsedSec: Math.max(0, Math.floor(Number(h.elapsedSec) || 0)),
        byDiff: (h.byDiff && typeof h.byDiff === 'object') ? h.byDiff : undefined
      });
    }
    return out;
  }

  function loadStats() {
    if (STORAGE_FAILED && MEM_STATS) return MEM_STATS;
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        const raw = localStorage.getItem(STATS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            MEM_STATS = {
              mastered: (parsed.mastered && typeof parsed.mastered === 'object' && !Array.isArray(parsed.mastered)) ? parsed.mastered : {},
              wrong: (parsed.wrong && typeof parsed.wrong === 'object' && !Array.isArray(parsed.wrong)) ? parsed.wrong : {},
              examHistory: sanitizeHistory(parsed.examHistory)
            };
            return MEM_STATS;
          }
        }
      }
    } catch (e) { /* fallback */ }
    if (!MEM_STATS) MEM_STATS = emptyStats();
    return MEM_STATS;
  }

  function saveStats(stats) {
    const clean = {
      mastered: stats.mastered || {},
      wrong: stats.wrong || {},
      examHistory: sanitizeHistory(stats.examHistory)
    };
    MEM_STATS = clean;
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        localStorage.setItem(STATS_KEY, JSON.stringify(clean));
        STORAGE_FAILED = false;
      }
    } catch (e) {
      STORAGE_FAILED = true;
    }
  }

  function recordQuestionOutcome(qid, isCorrect) {
    if (!qid) return;
    const stats = loadStats();
    const now = Date.now();
    if (isCorrect) {
      stats.mastered[qid] = now;
      if (stats.wrong[qid]) delete stats.wrong[qid];
    } else {
      if (stats.mastered[qid]) delete stats.mastered[qid];
      const prev = stats.wrong[qid];
      stats.wrong[qid] = {
        count: (prev && Number(prev.count) ? Number(prev.count) : 0) + 1,
        lastAt: now
      };
    }
    saveStats(stats);
  }

  function recordExamHistory(result, elapsedSec) {
    const stats = loadStats();
    stats.examHistory.unshift({
      at: Date.now(),
      score10: result.score10,
      correct: result.correct,
      total: result.total,
      elapsedSec: Math.max(0, Math.floor(Number(elapsedSec) || 0)),
      byDiff: {
        easy: { correct: result.byDiff.easy.correct, total: result.byDiff.easy.total },
        medium: { correct: result.byDiff.medium.correct, total: result.byDiff.medium.total },
        hard: { correct: result.byDiff.hard.correct, total: result.byDiff.hard.total }
      }
    });
    stats.examHistory = stats.examHistory.slice(0, MAX_HISTORY);
    saveStats(stats);
  }

  /* ============================== 4. RUNTIME STATE & TIMER ============================== */
  const STATE = {
    chSession: null,   // { mode: 'ch'|'retry-wrong', chIdx, limit, questions, answers, startedAt, title }
    examSession: null  // { questions, answers, submitted, result, filter, timerOn, paused, remainingSec, elapsedSec, startedAt, submittedAt }
  };

  let mcqTimer = null;

  function syncExamClock(s, nowMs) {
    if (!s || s.submitted) return;
    const now = nowMs != null ? nowMs : Date.now();
    if (s.activeSince != null) {
      const deltaSec = Math.max(0, (now - s.activeSince) / 1000);
      s.elapsedSec = (s.elapsedSec || 0) + deltaSec;
      if (s.timerOn && !s.paused) {
        s.remainingSec = Math.max(0, s.remainingSec - deltaSec);
      }
      s.activeSince = now;
    } else if (!s.paused) {
      s.activeSince = now;
    }
  }

  function stopMcqTimer() {
    if (mcqTimer) {
      clearInterval(mcqTimer);
      mcqTimer = null;
    }
    const s = STATE.examSession;
    if (s && !s.submitted && s.activeSince != null) {
      syncExamClock(s);
      if (s.timerOn || s.paused) s.activeSince = null;
    }
  }

  function updateTimerDisplay() {
    const s = STATE.examSession;
    if (!s || typeof document === 'undefined') return;
    const dispSec = Math.ceil(s.remainingSec);
    const box = document.getElementById('hmq-timer-box');
    const val = document.getElementById('hmq-timer-val');
    if (val) val.textContent = fmtClock(dispSec);
    if (box) {
      box.classList.toggle('is-warn', dispSec <= 300 && dispSec > 60);
      box.classList.toggle('is-danger', dispSec <= 60);
    }
  }

  function startMcqTimer() {
    stopMcqTimer();
    const s = STATE.examSession;
    if (!s || s.submitted || !s.timerOn || s.paused) return;
    s.activeSince = Date.now();
    mcqTimer = setInterval(function () {
      const cur = STATE.examSession;
      if (!cur || cur.submitted || !cur.timerOn || cur.paused) {
        stopMcqTimer();
        return;
      }
      if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== SID || ROUTE.tab !== 'mcq' || ROUTE.a !== 'exam40') {
        stopMcqTimer();
        return;
      }
      syncExamClock(cur);
      updateTimerDisplay();
      if (cur.remainingSec <= 0) {
        cur.remainingSec = 0;
        stopMcqTimer();
        submitExam40(true);
      }
    }, 500);
  }

  /* ============================== 5. SESSION BUILDERS ============================== */
  function startChapterSession(chIdx, limit) {
    const bank = getBank();
    const ch = (bank.chapters || []).find(function (c) { return Number(c.idx) === Number(chIdx); });
    const useLimit = limit === 'all' ? 'all' : (Number(limit) || 15);
    const qs = pickChapterQuestions(chIdx, useLimit, createRng(), bank);
    STATE.chSession = {
      mode: 'ch',
      chIdx: Number(chIdx),
      limit: useLimit,
      title: ch ? ch.name : ('Chương ' + (Number(chIdx) + 1)),
      questions: qs,
      answers: {},
      startedAt: Date.now()
    };
  }

  function startRetryWrongSession(sourceQuestions, title) {
    const rng = createRng();
    const qs = shuffleArray(sourceQuestions || [], rng).map(function (q) {
      return shuffleQuestionOptions(q, rng);
    });
    STATE.chSession = {
      mode: 'retry-wrong',
      chIdx: null,
      limit: 'all',
      title: title || 'Làm lại các câu sai',
      questions: qs,
      answers: {},
      startedAt: Date.now()
    };
  }

  function startExam40Session() {
    const bank = getBank();
    const qs = pickMixedExam40(createRng(), bank);
    stopMcqTimer();
    const now = Date.now();
    STATE.examSession = {
      questions: qs,
      chapters: (bank.chapters || []).slice(),
      answers: {},
      submitted: false,
      result: null,
      filter: 'all',
      timerOn: true,
      paused: false,
      remainingSec: EXAM_TARGET.durationSec,
      elapsedSec: 0,
      activeSince: now,
      startedAt: now,
      submittedAt: null
    };
  }

  function submitExam40(isAuto) {
    const s = STATE.examSession;
    if (!s || s.submitted) return;
    syncExamClock(s);
    stopMcqTimer();
    const result = gradeExamSession(s);
    s.submitted = true;
    s.paused = false;
    s.activeSince = null;
    s.result = result;
    s.filter = 'all';
    s.submittedAt = Date.now();
    s.elapsedSec = Math.max(0, Math.round(s.elapsedSec || ((s.submittedAt - (s.startedAt || s.submittedAt)) / 1000)));

    // Update persistent mastery stats for answered questions
    s.questions.forEach(function (q, i) {
      const pick = getAnswerFromSession(s.answers, q, i);
      if (pick !== null) {
        recordQuestionOutcome(q.id, pick === Number(q.answer));
      }
    });
    recordExamHistory(result, s.elapsedSec);

    if (typeof toast === 'function') {
      toast(
        isAuto
          ? '⏰ Đã hết 35 phút — hệ thống tự động nộp bài! Điểm: ' + result.score10 + '/10'
          : 'Đã nộp bài! Điểm của bạn: ' + result.score10 + '/10 (' + result.correct + '/' + result.total + ')',
        isAuto ? 'warn' : 'ok'
      );
    }
    if (typeof render === 'function') render();
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ============================== 6. RENDER HELPERS ============================== */
  function getLessonTitle(lid) {
    if (!lid || typeof SUBJ !== 'function') return '';
    try {
      const ix = SUBJ(SID);
      const l = ix && ix.lessonMap && ix.lessonMap[lid];
      return l ? l.title : '';
    } catch (e) {
      return '';
    }
  }

  function getChapterMap(bank) {
    const map = new Map();
    ((bank && bank.chapters) || []).forEach(function (c) {
      if (c && c.idx !== undefined) map.set(Number(c.idx), c);
    });
    return map;
  }

  function renderDiffBadge(diff) {
    const m = DIFF_META[diff] || DIFF_META.medium;
    return `<span class="hmq-chip ${m.cls}">${escSafe(m.label)}</span>`;
  }

  function renderOptionButton(q, qIdx, optIdx, userPick, locked, showCorrect, actName) {
    const isPicked = userPick === optIdx;
    const isRight = Number(q.answer) === optIdx;
    const cls = ['hmq-opt'];
    let mark = '';
    if (showCorrect) {
      if (isRight) {
        cls.push('is-correct');
        mark = '<span class="hmq-opt-mark">✓</span>';
      } else if (isPicked) {
        cls.push('is-wrong');
        mark = '<span class="hmq-opt-mark">✗</span>';
      } else {
        cls.push('is-dim');
      }
    } else if (isPicked) {
      cls.push('is-selected');
    }
    return `<button type="button" class="${cls.join(' ')}" ${locked ? 'disabled' : ''} data-hmq-act="${actName}" data-qi="${qIdx}" data-oi="${optIdx}">`
      + `<span class="hmq-opt-letter">${LETTERS[optIdx] || optIdx}.</span>`
      + `<span class="hmq-opt-body">${escSafe(q.options[optIdx])}</span>`
      + mark
      + `</button>`;
  }

  function renderExplanation(q, userPick) {
    const isOk = userPick !== null && userPick === Number(q.answer);
    const correctLetter = LETTERS[Number(q.answer)] || '?';
    const lead = userPick === null
      ? `Chưa chọn đáp án — đáp án đúng là <b>${correctLetter}</b>.`
      : (isOk
        ? `Chính xác!`
        : `Chưa đúng — bạn chọn <b>${LETTERS[userPick] || '?'}</b>, đáp án đúng là <b>${correctLetter}</b>.`);
    return `<div class="hmq-why ${isOk ? 'is-ok' : 'is-warn'}"><b>💡 Giải thích:</b> ${lead} ${escSafe(q.why || '')}</div>`;
  }

  function renderQuestionCard(q, qIdx, opts) {
    const chMap = opts.chMap || new Map();
    const ch = chMap.get(Number(q.chapterIdx));
    const userPick = opts.userPick;
    const locked = !!opts.locked;
    const showCorrect = !!opts.showCorrect;
    const actName = opts.actName;
    const isRight = userPick !== null && userPick === Number(q.answer);
    const cardState = showCorrect ? (isRight ? 'is-correct' : 'is-wrong') : '';
    const lessonTitle = getLessonTitle(q.lessonId);

    const optionsHtml = (q.options || []).map(function (_, oi) {
      return renderOptionButton(q, qIdx, oi, userPick, locked, showCorrect, actName);
    }).join('');

    return `<article id="hmq-q-${qIdx}" class="hmq-q-card ${cardState}">`
      + `<div class="hmq-q-head">`
      + `<span class="hmq-q-num">Câu ${qIdx + 1}</span>`
      + renderDiffBadge(q.difficulty)
      + (ch && opts.showChapterChip ? `<span class="hmq-chip hmq-chip-teal">${escSafe(ch.short || ch.name)}</span>` : '')
      + (lessonTitle ? `<span class="hmq-chip hmq-chip-slate" title="${escSafe(lessonTitle)}">${escSafe(lessonTitle.length > 42 ? lessonTitle.slice(0, 41) + '…' : lessonTitle)}</span>` : '')
      + `</div>`
      + `<div class="hmq-q-text">${escSafe(q.q)}</div>`
      + `<div class="hmq-opts">${optionsHtml}</div>`
      + (showCorrect ? renderExplanation(q, userPick) : '')
      + `</article>`;
  }

  function renderBankEmpty() {
    return `<div class="hmq-empty">`
      + `<div class="text-lg font-bold mb-1">Chưa nạp ngân hàng câu hỏi HSYS</div>`
      + `<p class="text-sm">Biến <code>window.HSYS_MCQ_BANK</code> chưa có dữ liệu. Hãy chạy <code>app/build.ps1</code> sau khi tạo <code>app/hsys-mcq-data.js</code>.</p>`
      + `</div>`;
  }

  /* ============================== 7. VIEWS ============================== */
  function viewHub() {
    const bank = getBank();
    if (!bank.questions || !bank.questions.length) return renderBankEmpty();

    const stats = loadStats();
    const chList = bank.chapters || [];
    const byCh = new Map();
    bank.questions.forEach(function (q) {
      const ci = Number(q.chapterIdx);
      if (!byCh.has(ci)) byCh.set(ci, []);
      byCh.get(ci).push(q);
    });

    const hist = stats.examHistory || [];
    const latest = hist[0] || null;
    const best = hist.length
      ? hist.reduce(function (m, h) { return Math.max(m, Number(h.score10) || 0); }, 0)
      : null;

    const validQIds = new Set((bank.questions || []).map(function (q) { return q.id; }));
    const totalWrongIds = Object.keys(stats.wrong || {}).filter(function (id) { return validQIds.has(id); });
    const totalMasteredIds = Object.keys(stats.mastered || {}).filter(function (id) { return validQIds.has(id); });
    const inProgress = STATE.examSession && !STATE.examSession.submitted;
    const inProgAnswered = inProgress
      ? STATE.examSession.questions.filter(function (q, i) { return getAnswerFromSession(STATE.examSession.answers, q, i) !== null; }).length
      : 0;

    function renderChapterGroup(part, label) {
      const items = chList.filter(function (c) { return c.part === part; });
      if (!items.length) return '';
      const cards = items.map(function (c) {
        const qs = byCh.get(Number(c.idx)) || [];
        const cnt = qs.length;
        const dCount = { easy: 0, medium: 0, hard: 0 };
        let mCnt = 0;
        let wCnt = 0;
        qs.forEach(function (q) {
          if (q.difficulty === 'easy' || q.difficulty === 'medium' || q.difficulty === 'hard') dCount[q.difficulty]++;
          if (stats.mastered && stats.mastered[q.id]) mCnt++;
          if (stats.wrong && stats.wrong[q.id]) wCnt++;
        });
        const mPct = cnt ? Math.round((mCnt / cnt) * 100) : 0;
        const wPct = cnt ? Math.round((wCnt / cnt) * 100) : 0;
        const lim15Label = cnt > 15 ? '🔀 Trộn 15 câu' : '🔀 Trộn ' + cnt + ' câu';

        return `<div class="hmq-ch-card">`
          + `<div>`
          + `<div class="hmq-ch-title">${escSafe(c.name)}</div>`
          + `<div class="hmq-ch-meta">`
          + `<span class="hmq-chip hmq-chip-slate">${cnt} câu</span>`
          + `<span class="hmq-chip hmq-diff-easy">Dễ: ${dCount.easy}</span>`
          + `<span class="hmq-chip hmq-diff-medium">TB: ${dCount.medium}</span>`
          + `<span class="hmq-chip hmq-diff-hard">Khó: ${dCount.hard}</span>`
          + `</div>`
          + `</div>`
          + `<div class="hmq-progress-wrap">`
          + `<div class="hmq-progress-text">`
          + `<span>Đã nắm: <b>${mCnt}/${cnt}</b> (${mPct}%)</span>`
          + (wCnt ? `<span class="hmq-err-count">Sai: ${wCnt}</span>` : `<span>${cnt ? 'Chưa có câu sai' : ''}</span>`)
          + `</div>`
          + `<div class="hmq-progress-track">`
          + `<div class="hmq-bar-ok" style="width:${Math.min(100, mPct)}%"></div>`
          + `<div class="hmq-bar-err" style="width:${Math.min(Math.max(0, 100 - mPct), wPct)}%"></div>`
          + `</div>`
          + `</div>`
          + `<div class="hmq-ch-actions">`
          + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="start-ch" data-ch="${c.idx}" data-limit="15">${lim15Label}</button>`
          + (cnt > 15 ? `<button type="button" class="hmq-btn hmq-btn-outline hmq-btn-sm" data-hmq-act="start-ch" data-ch="${c.idx}" data-limit="all">📋 Tất cả ${cnt} câu</button>` : '')
          + `</div>`
          + `</div>`;
      }).join('');
      return `<div class="hmq-group-label">${escSafe(label)}</div><div class="hmq-ch-grid">${cards}</div>`;
    }

    const baseSection = renderChapterGroup('base', 'Phần Nền tảng (5 chương)');
    const essaySection = renderChapterGroup('essay', 'Phần Tiểu luận (6 chương)');
    const otherCards = chList.filter(function (c) { return c.part !== 'base' && c.part !== 'essay'; }).length
      ? renderChapterGroup(undefined, 'Chương khác')
      : '';

    return `<div class="hmq-wrap">`
      + `<section class="hmq-hero">`
      + `<div class="hmq-hero-top">`
      + `<div>`
      + `<div class="hmq-hero-title">🎯 Kiểm tra trộn 40 câu ngẫu nhiên</div>`
      + `<p class="hmq-hero-sub">Mô phỏng đề thi trắc nghiệm tổng hợp phủ đủ ${chList.length} chương Hóa sinh Y sinh, tự động trộn thứ tự câu hỏi và đáp án A/B/C/D mỗi lần tạo đề.</p>`
      + `<div class="hmq-hero-badges">`
      + `<span class="hmq-chip hmq-diff-easy">12 Dễ</span>`
      + `<span class="hmq-chip hmq-diff-medium">18 TB</span>`
      + `<span class="hmq-chip hmq-diff-hard">10 Khó</span>`
      + `<span class="hmq-chip hmq-chip-teal">Phủ đủ ${chList.length} chương (≥2 câu/chương)</span>`
      + `<span class="hmq-chip hmq-chip-indigo">⏱ 35 phút</span>`
      + `</div>`
      + `</div>`
      + `</div>`
      + (hist.length
        ? `<div class="hmq-hero-stats">`
          + `<div class="hmq-hero-stat">Lần gần nhất: <strong>${escSafe(String(latest.score10))}/10</strong> (${escSafe(String(latest.correct))}/${escSafe(String(latest.total))}) · ${escSafe(fmtShortDate(latest.at))}</div>`
          + `<div class="hmq-hero-stat">Điểm cao nhất: <strong>${escSafe(String(best))}/10</strong></div>`
          + `<div class="hmq-hero-stat">Số lần thi thử: <strong>${escSafe(String(hist.length))}</strong></div>`
          + `</div>`
        : '')
      + `<div class="hmq-hero-actions">`
      + `<button type="button" class="hmq-btn hmq-btn-primary" data-hmq-act="start-exam40">🚀 Làm đề 40 câu ngay</button>`
      + (inProgress ? `<a class="hmq-btn hmq-btn-indigo" href="#/s/hsys/mcq/exam40">▶ Tiếp tục đề đang làm (${inProgAnswered}/${STATE.examSession.questions.length})</a>` : '')
      + (totalWrongIds.length ? `<button type="button" class="hmq-btn hmq-btn-outline" data-hmq-act="retry-wrong-bank">🎯 Ôn lại ${totalWrongIds.length} câu từng sai</button>` : '')
      + `<span class="text-xs" style="color:#64748b;margin-left:auto">Đã nắm vững: <b>${totalMasteredIds.length}/${bank.questions.length}</b> câu</span>`
      + `</div>`
      + `</section>`
      + `<section>`
      + `<div class="hmq-section-head">`
      + `<h2 class="hmq-section-title">📚 Trộn câu sau mỗi bài lớn (${chList.length} chương)</h2>`
      + `<span class="text-xs" style="color:#64748b">Tổng ngân hàng: <b>${bank.questions.length}</b> câu · Chấm ngay &amp; lưu tiến độ</span>`
      + `</div>`
      + baseSection
      + essaySection
      + otherCards
      + `</section>`
      + `</div>`;
  }

  function renderChProgressChip(s) {
    let answered = 0;
    let ok = 0;
    let wrong = 0;
    s.questions.forEach(function (q, i) {
      const p = getAnswerFromSession(s.answers, q, i);
      if (p !== null) {
        answered++;
        if (p === Number(q.answer)) ok++;
        else wrong++;
      }
    });
    return { answered: answered, ok: ok, wrong: wrong, total: s.questions.length };
  }

  function viewChapterMode(chIdx, isRetryWrong) {
    const bank = getBank();
    if (!bank.questions || !bank.questions.length) return renderBankEmpty();

    if (!isRetryWrong) {
      const chExists = (bank.questions || []).some(function (q) { return Number(q.chapterIdx) === Number(chIdx); });
      if (!chExists) {
        return `<div class="hmq-empty">`
          + `<div class="text-lg font-bold mb-1">Không tìm thấy chương này</div>`
          + `<p class="text-sm mb-3">Mã chương không hợp lệ hoặc chưa có câu hỏi.</p>`
          + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-primary">← Về trang Trắc nghiệm</a>`
          + `</div>`;
      }
      if (!STATE.chSession || STATE.chSession.mode !== 'ch' || Number(STATE.chSession.chIdx) !== Number(chIdx)) {
        startChapterSession(chIdx, 15);
      }
    } else if (!STATE.chSession || STATE.chSession.mode !== 'retry-wrong') {
      const stats = loadStats();
      const wrongSet = new Set(Object.keys(stats.wrong || {}));
      const wrongQs = bank.questions.filter(function (q) { return wrongSet.has(q.id); });
      if (!wrongQs.length) {
        return `<div class="hmq-empty">`
          + `<div class="text-lg font-bold mb-1">Không có câu sai nào để làm lại</div>`
          + `<p class="text-sm mb-3">Bạn đã làm đúng hết hoặc chưa có câu nào lưu trong danh sách sai.</p>`
          + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-primary">← Về trang Trắc nghiệm</a>`
          + `</div>`;
      }
      startRetryWrongSession(wrongQs, 'Ôn lại các câu từng sai (' + wrongQs.length + ' câu)');
    }

    const s = STATE.chSession;
    const chMap = getChapterMap(bank);
    const chTotal = (!isRetryWrong)
      ? bank.questions.filter(function (q) { return Number(q.chapterIdx) === Number(chIdx); }).length
      : s.questions.length;
    const prog = renderChProgressChip(s);
    const toggleLabel = s.limit === 'all' ? '🔁 Đổi sang 15 câu' : '🔁 Đổi sang Tất cả (' + chTotal + ')';

    const doneBanner = (prog.total > 0 && prog.answered === prog.total)
      ? `<div class="hmq-done-banner">`
        + `<div>`
        + `<div class="font-bold text-base">🎉 Hoàn thành bộ ${prog.total} câu — Đúng ${prog.ok}/${prog.total} (${Math.round((prog.ok / prog.total) * 100)}%)</div>`
        + `<div class="text-xs mt-0.5 hmq-subtext">${prog.wrong ? 'Còn ' + prog.wrong + ' câu chưa đúng — nên bấm Làm lại các câu sai để nhớ sâu hơn!' : 'Xuất sắc! Bạn trả lời đúng 100% bộ câu hỏi này.'}</div>`
        + `</div>`
        + `<div class="flex flex-wrap gap-2">`
        + (prog.wrong ? `<button type="button" class="hmq-btn hmq-btn-rose hmq-btn-sm" data-hmq-act="retry-wrong-session">🎯 Làm lại ${prog.wrong} câu sai</button>` : '')
        + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="reshuffle-ch">🔀 Trộn bộ mới</button>`
        + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-outline hmq-btn-sm">← Chọn chương</a>`
        + `</div>`
        + `</div>`
      : '';

    const cards = s.questions.map(function (q, i) {
      const p = getAnswerFromSession(s.answers, q, i);
      const answered = p !== null;
      return renderQuestionCard(q, i, {
        chMap: chMap,
        userPick: p,
        locked: answered,
        showCorrect: answered,
        showChapterChip: isRetryWrong,
        actName: 'ch-pick'
      });
    }).join('');

    return `<div class="hmq-wrap">`
      + `<div class="hmq-sticky-bar">`
      + `<div class="hmq-bar-row">`
      + `<div class="hmq-bar-left">`
      + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-ghost hmq-btn-sm">← Chọn chương</a>`
      + `<span class="font-bold text-sm">${escSafe(s.title)}</span>`
      + `</div>`
      + `<div class="hmq-bar-right">`
      + `<span id="hmq-ch-progress" class="hmq-chip hmq-chip-slate">${prog.answered}/${prog.total} · Đúng ${prog.ok} · Sai ${prog.wrong}</span>`
      + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="reshuffle-ch">🔀 Trộn bộ mới</button>`
      + (!isRetryWrong && chTotal > 15 ? `<button type="button" class="hmq-btn hmq-btn-outline hmq-btn-sm" data-hmq-act="toggle-ch-limit">${toggleLabel}</button>` : '')
      + `<button type="button" id="hmq-ch-retry-btn" class="hmq-btn hmq-btn-rose hmq-btn-sm" style="${prog.wrong ? '' : 'display:none'}" data-hmq-act="retry-wrong-session">🎯 Làm lại câu sai (${prog.wrong})</button>`
      + `</div>`
      + `</div>`
      + `</div>`
      + doneBanner
      + `<div class="hmq-q-list">${cards}</div>`
      + `<div id="hmq-ch-bottom-slot">${prog.answered === prog.total ? doneBanner : ''}</div>`
      + `</div>`;
  }

  function renderJumpGrid(s) {
    return s.questions.map(function (q, i) {
      const p = getAnswerFromSession(s.answers, q, i);
      let cls = 'hmq-jump-btn';
      if (s.submitted) {
        if (p === null) cls += ' is-blank';
        else if (p === Number(q.answer)) cls += ' is-correct';
        else cls += ' is-wrong';
      } else if (p !== null) {
        cls += ' is-answered';
      }
      return `<button type="button" class="${cls}" data-hmq-act="jump-q" data-qi="${i}" data-hmq-jump="${i}" title="Câu ${i + 1}">${i + 1}</button>`;
    }).join('');
  }

  function viewExam40() {
    const bank = getBank();
    if (!bank.questions || !bank.questions.length) return renderBankEmpty();

    if (!STATE.examSession) startExam40Session();
    const s = STATE.examSession;
    const chMap = getChapterMap(bank);
    const total = s.questions.length;
    const answered = s.questions.filter(function (q, i) { return getAnswerFromSession(s.answers, q, i) !== null; }).length;

    if (!s.submitted) {
      const timerCls = s.remainingSec <= 60 ? 'is-danger' : (s.remainingSec <= 300 ? 'is-warn' : '');
      const cards = s.questions.map(function (q, i) {
        return renderQuestionCard(q, i, {
          chMap: chMap,
          userPick: getAnswerFromSession(s.answers, q, i),
          locked: false,
          showCorrect: false,
          showChapterChip: true,
          actName: 'exam-pick'
        });
      }).join('');

      return `<div class="hmq-wrap">`
        + `<div class="hmq-sticky-bar">`
        + `<div class="hmq-bar-row">`
        + `<div class="hmq-bar-left">`
        + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-ghost hmq-btn-sm">← Trắc nghiệm</a>`
        + (s.timerOn
          ? `<span id="hmq-timer-box" class="hmq-timer ${timerCls}">⏱ <span id="hmq-timer-val">${fmtClock(s.remainingSec)}</span></span>`
            + `<button type="button" class="hmq-btn hmq-btn-outline hmq-btn-sm" data-hmq-act="toggle-pause">${s.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>`
          : '')
        + `<label class="hmq-timer-toggle"><input type="checkbox" data-hmq-act="toggle-timer" ${s.timerOn ? 'checked' : ''}> Đồng hồ 35p</label>`
        + `</div>`
        + `<div class="hmq-bar-right">`
        + `<button type="button" class="hmq-btn hmq-btn-outline hmq-btn-sm" data-hmq-act="new-exam40">🎲 Đề mới</button>`
        + `<button type="button" id="hmq-submit-btn" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="submit-exam40">📤 Nộp bài (${answered}/${total})</button>`
        + `</div>`
        + `</div>`
        + `<div class="hmq-jump-grid">${renderJumpGrid(s)}</div>`
        + `</div>`
        + (s.timerOn && s.paused
          ? `<div class="hmq-pause-notice"><span>⏸ Đồng hồ đang tạm dừng. Bạn vẫn có thể xem lại hoặc bấm Tiếp tục.</span><button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="toggle-pause">▶ Tiếp tục</button></div>`
          : '')
        + `<div class="hmq-q-list">${cards}</div>`
        + `<div class="flex justify-end">`
        + `<button type="button" id="hmq-submit-btn-bottom" class="hmq-btn hmq-btn-primary" data-hmq-act="submit-exam40">📤 Nộp bài (${answered}/${total})</button>`
        + `</div>`
        + `</div>`;
    }

    // Submitted review mode
    const res = s.result || gradeExamSession(s);
    const scoreColor = res.score10 >= 8 ? '#059669' : (res.score10 >= 6 ? '#0d9488' : (res.score10 >= 5 ? '#d97706' : '#e11d48'));
    const missedCount = res.wrong + res.blank;

    const diffCards = DIFF_KEYS.map(function (dk) {
      const d = res.byDiff[dk];
      const meta = DIFF_META[dk];
      const barCls = dk === 'easy' ? 'hmq-bar-ok' : (dk === 'medium' ? 'hmq-bar-teal' : 'hmq-bar-err');
      return `<div class="hmq-diff-box">`
        + `<div class="flex items-center justify-between gap-2 mb-1.5">`
        + `<span class="hmq-chip ${meta.cls}">${meta.label}</span>`
        + `<span class="font-bold text-sm">${d.correct}/${d.total} (${d.pct}%)</span>`
        + `</div>`
        + `<div class="hmq-progress-track"><div class="${barCls}" style="width:${d.pct}%"></div></div>`
        + `<div class="text-xs mt-1" style="color:#64748b">Sai: ${d.wrong} · Bỏ trống: ${d.blank}</div>`
        + `</div>`;
    }).join('');

    const chCards = res.byChapter.map(function (c) {
      const isWeak = c.total > 0 && c.pct < 60;
      return `<div class="hmq-bd-card ${isWeak ? 'is-weak' : ''}">`
        + `<div class="flex items-start justify-between gap-2">`
        + `<div class="font-semibold text-sm leading-snug">${escSafe(c.short || c.name)}</div>`
        + `<span class="hmq-chip ${isWeak ? 'hmq-diff-hard' : 'hmq-diff-easy'}">${c.correct}/${c.total} (${c.pct}%)</span>`
        + `</div>`
        + `<div class="hmq-progress-track"><div class="${isWeak ? 'hmq-bar-err' : 'hmq-bar-ok'}" style="width:${c.pct}%"></div></div>`
        + (isWeak
          ? `<div class="flex items-center justify-between gap-2 mt-0.5">`
            + `<span class="text-xs font-semibold hmq-weak-note">⚠ Dưới 60% — cần ôn lại</span>`
            + `<button type="button" class="hmq-btn hmq-btn-rose hmq-btn-sm" data-hmq-act="start-ch" data-ch="${c.idx}" data-limit="15">🔀 Ôn chương này</button>`
            + `</div>`
          : `<div class="text-xs hmq-subtext">${escSafe(c.name)}</div>`)
        + `</div>`;
    }).join('');

    const filter = s.filter || 'all';
    const filteredCards = s.questions.map(function (q, i) {
      const p = getAnswerFromSession(s.answers, q, i);
      const isCorrect = p !== null && p === Number(q.answer);
      if (filter === 'wrong' && isCorrect) return '';
      if (filter === 'correct' && !isCorrect) return '';
      return renderQuestionCard(q, i, {
        chMap: chMap,
        userPick: p,
        locked: true,
        showCorrect: true,
        showChapterChip: true,
        actName: 'exam-pick'
      });
    }).join('');

    return `<div class="hmq-wrap">`
      + `<div class="hmq-sticky-bar">`
      + `<div class="hmq-bar-row">`
      + `<div class="hmq-bar-left">`
      + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-ghost hmq-btn-sm">← Về trang Trắc nghiệm</a>`
      + `<span class="font-bold text-sm">Kết quả: ${res.score10}/10 (${res.correct}/${res.total})</span>`
      + `</div>`
      + `<div class="hmq-bar-right">`
      + (missedCount > 0 ? `<button type="button" class="hmq-btn hmq-btn-rose hmq-btn-sm" data-hmq-act="retry-wrong-exam">↻ Làm lại các câu sai (${missedCount})</button>` : '')
      + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="new-exam40">🎲 Tạo đề 40 câu mới</button>`
      + `</div>`
      + `</div>`
      + `<div class="hmq-jump-grid">${renderJumpGrid(s)}</div>`
      + `</div>`
      + `<section class="hmq-result-banner">`
      + `<div class="flex flex-wrap items-center justify-between gap-4">`
      + `<div class="flex items-center gap-4">`
      + `<div class="hmq-score-big" style="color:${scoreColor}">${res.score10}<span class="text-lg font-bold" style="color:#64748b">/10</span></div>`
      + `<div>`
      + `<div class="font-bold text-base">Đúng ${res.correct}/${res.total} câu</div>`
      + `<div class="text-sm mt-0.5 hmq-subtext">Sai: <b>${res.wrong}</b> · Bỏ trống: <b>${res.blank}</b> · Thời gian làm: <b>${fmtClock(s.elapsedSec)}</b></div>`
      + `</div>`
      + `</div>`
      + `<div class="flex flex-wrap gap-2">`
      + (missedCount > 0 ? `<button type="button" class="hmq-btn hmq-btn-rose" data-hmq-act="retry-wrong-exam">↻ Làm lại các câu sai</button>` : '')
      + `<button type="button" class="hmq-btn hmq-btn-primary" data-hmq-act="new-exam40">🎲 Tạo đề 40 câu mới</button>`
      + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-outline">← Về trang Trắc nghiệm</a>`
      + `</div>`
      + `</div>`
      + `<div class="hmq-diff-grid">${diffCards}</div>`
      + `</section>`
      + `<section>`
      + `<div class="hmq-section-head">`
      + `<h2 class="hmq-section-title">📊 Phân tích theo ${res.byChapter.length} chương</h2>`
      + `<span class="text-xs" style="color:#64748b">Các chương &lt; 60% được đánh dấu đỏ để ưu tiên ôn lại</span>`
      + `</div>`
      + `<div class="hmq-ch-breakdown">${chCards}</div>`
      + `</section>`
      + `<section>`
      + `<div class="hmq-section-head">`
      + `<h2 class="hmq-section-title">🔎 Chi tiết đáp án &amp; giải thích</h2>`
      + `<div class="hmq-filters">`
      + `<button type="button" class="hmq-filter-pill ${filter === 'all' ? 'is-active' : ''}" data-hmq-act="exam-filter" data-filter="all">Tất cả (${res.total})</button>`
      + `<button type="button" class="hmq-filter-pill ${filter === 'wrong' ? 'is-active' : ''}" data-hmq-act="exam-filter" data-filter="wrong">Chỉ câu sai (${missedCount})</button>`
      + `<button type="button" class="hmq-filter-pill ${filter === 'correct' ? 'is-active' : ''}" data-hmq-act="exam-filter" data-filter="correct">Chỉ câu đúng (${res.correct})</button>`
      + `</div>`
      + `</div>`
      + `<div class="hmq-q-list">${filteredCards || `<div class="hmq-empty">Không có câu nào trong bộ lọc này.</div>`}</div>`
      + `</section>`
      + `</div>`;
  }

  function viewHsysMcq(subRoute) {
    if (!subRoute) return viewHub();
    if (subRoute === 'exam40') return viewExam40();
    if (subRoute === 'retry-wrong') return viewChapterMode(null, true);
    const m = /^ch-(\d+)$/.exec(String(subRoute));
    if (m) return viewChapterMode(Number(m[1]), false);
    return viewHub();
  }

  /* ============================== 8. DOM INJECTIONS (LEARN TAB) ============================== */
  function matchChapterByHeaderText(text, chapters) {
    const t = normText(text);
    if (!t) return null;
    for (let i = 0; i < chapters.length; i++) {
      if (normText(chapters[i].name) === t) return chapters[i];
    }
    for (let i = 0; i < chapters.length; i++) {
      const n = normText(chapters[i].name);
      const s = normText(chapters[i].short);
      if ((n && (t.indexOf(n) >= 0 || n.indexOf(t) >= 0)) || (s && t.indexOf(s) >= 0)) {
        return chapters[i];
      }
    }
    return null;
  }

  function injectChapterMcqLinks() {
    if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== SID || ROUTE.tab !== 'learn' || ROUTE.a) return;
    const bank = getBank();
    const chapters = bank.chapters || [];
    if (!chapters.length) return;
    const container = document.getElementById('lesson-list-body') || document.getElementById('lesson-list');
    if (!container) return;

    const countByCh = new Map();
    (bank.questions || []).forEach(function (q) {
      const ci = Number(q.chapterIdx);
      countByCh.set(ci, (countByCh.get(ci) || 0) + 1);
    });

    const sections = container.querySelectorAll('section');
    sections.forEach(function (sec) {
      if (sec.querySelector('[data-hmq-ch-link]')) return;
      const h2 = sec.querySelector('h2');
      if (!h2) return;
      const ch = matchChapterByHeaderText(h2.textContent, chapters);
      if (!ch) return;
      const cnt = countByCh.get(Number(ch.idx)) || 0;
      if (!cnt) return;

      const row = document.createElement('div');
      row.className = 'hmq-ch-header-row';
      const link = document.createElement('a');
      link.className = 'hmq-ch-inline-btn';
      link.setAttribute('href', '#/s/hsys/mcq/ch-' + ch.idx);
      link.setAttribute('data-hmq-ch-link', String(ch.idx));
      link.textContent = '🔀 Trắc nghiệm chương (' + cnt + ')';

      h2.parentNode.insertBefore(row, h2);
      row.appendChild(h2);
      row.appendChild(link);
    });
  }

  function injectLessonMcqCta(lid) {
    if (typeof ROUTE === 'undefined' || ROUTE.view !== 'subject' || ROUTE.sid !== SID || ROUTE.tab !== 'learn' || !lid) return;
    const bank = getBank();
    const chapters = bank.chapters || [];
    if (!chapters.length) return;
    const mainWrap = document.querySelector('#main > div');
    if (!mainWrap || mainWrap.querySelector('[data-hmq-lesson-cta]')) return;

    let ch = chapters.find(function (c) {
      return Array.isArray(c.lessonIds) && c.lessonIds.indexOf(lid) >= 0;
    });
    if (!ch && typeof SUBJ === 'function') {
      try {
        const l = SUBJ(SID).lessonMap[lid];
        if (l && l.chapter) ch = matchChapterByHeaderText(l.chapter, chapters);
      } catch (e) { /* ignore */ }
    }
    if (!ch) return;

    const cnt = (bank.questions || []).filter(function (q) { return Number(q.chapterIdx) === Number(ch.idx); }).length;
    if (!cnt) return;

    const cta = document.createElement('div');
    cta.className = 'hmq-lesson-cta';
    cta.setAttribute('data-hmq-lesson-cta', String(ch.idx));
    cta.innerHTML = `<div>`
      + `<div class="hmq-lesson-cta-text">Vừa học xong bài trong chương ${escSafe(ch.short || ch.name)}? Làm bộ trắc nghiệm trộn của chương này!</div>`
      + `<div class="hmq-lesson-cta-sub">${escSafe(ch.name)} · Ngân hàng ${cnt} câu hỏi (chấm ngay &amp; lưu tiến độ).</div>`
      + `</div>`
      + `<div class="hmq-lesson-cta-btns">`
      + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="start-ch" data-ch="${ch.idx}" data-limit="15">${cnt > 15 ? '🔀 Trộn 15 câu' : '🔀 Trộn ' + cnt + ' câu'}</button>`
      + (cnt > 15 ? `<button type="button" class="hmq-btn hmq-btn-outline hmq-btn-sm" data-hmq-act="start-ch" data-ch="${ch.idx}" data-limit="all">📋 Tất cả ${cnt} câu</button>` : '')
      + `</div>`;
    mainWrap.appendChild(cta);
  }

  /* ============================== 9. IN-PLACE UPDATE HELPERS ============================== */
  function updateMode1QuestionInPlace(qIdx) {
    const s = STATE.chSession;
    if (!s) return;
    const bank = getBank();
    const chMap = getChapterMap(bank);
    const q = s.questions[qIdx];
    const p = getAnswerFromSession(s.answers, q, qIdx);
    const oldCard = document.getElementById('hmq-q-' + qIdx);
    if (oldCard) {
      const tmp = document.createElement('div');
      tmp.innerHTML = renderQuestionCard(q, qIdx, {
        chMap: chMap,
        userPick: p,
        locked: true,
        showCorrect: true,
        showChapterChip: s.mode === 'retry-wrong',
        actName: 'ch-pick'
      });
      const nextCard = tmp.firstElementChild;
      if (nextCard) {
        oldCard.replaceWith(nextCard);
        if (typeof renderMath === 'function') renderMath(nextCard);
      }
    }

    const prog = renderChProgressChip(s);
    const chip = document.getElementById('hmq-ch-progress');
    if (chip) chip.textContent = prog.answered + '/' + prog.total + ' · Đúng ' + prog.ok + ' · Sai ' + prog.wrong;
    const retryBtn = document.getElementById('hmq-ch-retry-btn');
    if (retryBtn) {
      retryBtn.style.display = prog.wrong ? '' : 'none';
      retryBtn.textContent = '🎯 Làm lại câu sai (' + prog.wrong + ')';
    }
    if (prog.total > 0 && prog.answered === prog.total) {
      const bottom = document.getElementById('hmq-ch-bottom-slot');
      if (bottom && !bottom.innerHTML) {
        bottom.innerHTML = `<div class="hmq-done-banner">`
          + `<div>`
          + `<div class="font-bold text-base">🎉 Hoàn thành bộ ${prog.total} câu — Đúng ${prog.ok}/${prog.total} (${Math.round((prog.ok / prog.total) * 100)}%)</div>`
          + `<div class="text-xs mt-0.5 hmq-subtext">${prog.wrong ? 'Còn ' + prog.wrong + ' câu chưa đúng — bấm Làm lại các câu sai để nhớ sâu hơn!' : 'Xuất sắc! Bạn trả lời đúng 100% bộ câu hỏi này.'}</div>`
          + `</div>`
          + `<div class="flex flex-wrap gap-2">`
          + (prog.wrong ? `<button type="button" class="hmq-btn hmq-btn-rose hmq-btn-sm" data-hmq-act="retry-wrong-session">🎯 Làm lại ${prog.wrong} câu sai</button>` : '')
          + `<button type="button" class="hmq-btn hmq-btn-primary hmq-btn-sm" data-hmq-act="reshuffle-ch">🔀 Trộn bộ mới</button>`
          + `<a href="#/s/hsys/mcq" class="hmq-btn hmq-btn-outline hmq-btn-sm">← Chọn chương</a>`
          + `</div>`
          + `</div>`;
      }
    }
  }

  function updateExam40SelectionInPlace(qIdx, optIdx) {
    const s = STATE.examSession;
    if (!s || s.submitted) return;
    s.answers[qIdx] = optIdx;
    const card = document.getElementById('hmq-q-' + qIdx);
    if (card) {
      card.querySelectorAll('.hmq-opt').forEach(function (btn) {
        btn.classList.toggle('is-selected', Number(btn.dataset.oi) === optIdx);
      });
    }
    const jump = document.querySelector('[data-hmq-jump="' + qIdx + '"]');
    if (jump) jump.classList.add('is-answered');
    const answered = s.questions.filter(function (q, i) { return getAnswerFromSession(s.answers, q, i) !== null; }).length;
    const label = '📤 Nộp bài (' + answered + '/' + s.questions.length + ')';
    const b1 = document.getElementById('hmq-submit-btn');
    const b2 = document.getElementById('hmq-submit-btn-bottom');
    if (b1) b1.textContent = label;
    if (b2) b2.textContent = label;
  }

  /* ============================== 10. EVENT DELEGATION ============================== */
  function handleActionClick(ev) {
    const target = ev.target && ev.target.closest ? ev.target.closest('[data-hmq-act]') : null;
    if (!target) return;
    const act = target.dataset.hmqAct;
    if (!act) return;

    if (act === 'toggle-timer') {
      const s = STATE.examSession;
      if (!s || s.submitted) return;
      syncExamClock(s);
      s.timerOn = !!target.checked;
      if (s.timerOn && !s.paused) {
        startMcqTimer();
      } else {
        stopMcqTimer();
        s.activeSince = s.paused ? null : Date.now();
      }
      if (typeof render === 'function') render();
      return;
    }

    if (act === 'toggle-pause') {
      const s = STATE.examSession;
      if (!s || s.submitted || !s.timerOn) return;
      syncExamClock(s);
      s.paused = !s.paused;
      if (s.paused) {
        stopMcqTimer();
        s.activeSince = null;
      } else {
        startMcqTimer();
      }
      if (typeof render === 'function') render();
      return;
    }

    if (act === 'start-ch') {
      ev.preventDefault();
      const chIdx = Number(target.dataset.ch);
      const limit = target.dataset.limit === 'all' ? 'all' : (Number(target.dataset.limit) || 15);
      startChapterSession(chIdx, limit);
      const hash = '#/s/hsys/mcq/ch-' + chIdx;
      if (typeof go === 'function') go(hash);
      else if (typeof location !== 'undefined') location.hash = hash;
      return;
    }

    if (act === 'reshuffle-ch') {
      ev.preventDefault();
      const s = STATE.chSession;
      if (!s) return;
      if (s.mode === 'retry-wrong') {
        startRetryWrongSession(s.questions, s.title);
      } else {
        startChapterSession(s.chIdx, s.limit);
      }
      if (typeof render === 'function') render();
      if (typeof toast === 'function') toast('🔀 Đã trộn bộ câu hỏi mới!');
      return;
    }

    if (act === 'toggle-ch-limit') {
      ev.preventDefault();
      const s = STATE.chSession;
      if (!s || s.mode !== 'ch') return;
      const nextLimit = s.limit === 'all' ? 15 : 'all';
      startChapterSession(s.chIdx, nextLimit);
      if (typeof render === 'function') render();
      return;
    }

    if (act === 'ch-pick') {
      ev.preventDefault();
      const s = STATE.chSession;
      if (!s) return;
      const qi = Number(target.dataset.qi);
      const oi = Number(target.dataset.oi);
      const q = s.questions[qi];
      if (!q || getAnswerFromSession(s.answers, q, qi) !== null) return;
      s.answers[qi] = oi;
      recordQuestionOutcome(q.id, oi === Number(q.answer));
      updateMode1QuestionInPlace(qi);
      return;
    }

    if (act === 'retry-wrong-session') {
      ev.preventDefault();
      const s = STATE.chSession;
      if (!s) return;
      const wrongQs = s.questions.filter(function (q, i) {
        const p = getAnswerFromSession(s.answers, q, i);
        return p !== null && p !== Number(q.answer);
      });
      if (!wrongQs.length) return;
      const baseTitle = String(s.title || '').replace(/^(?:Làm lại \d+ câu sai · )+/, '');
      startRetryWrongSession(wrongQs, 'Làm lại ' + wrongQs.length + ' câu sai · ' + baseTitle);
      const hash = '#/s/hsys/mcq/retry-wrong';
      if (typeof go === 'function') go(hash);
      else if (typeof render === 'function') render();
      if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (act === 'retry-wrong-bank') {
      ev.preventDefault();
      const bank = getBank();
      const stats = loadStats();
      const wrongSet = new Set(Object.keys(stats.wrong || {}));
      const wrongQs = (bank.questions || []).filter(function (q) { return wrongSet.has(q.id); });
      if (!wrongQs.length) {
        if (typeof toast === 'function') toast('Không có câu sai nào để ôn lại.', 'warn');
        return;
      }
      startRetryWrongSession(wrongQs, 'Ôn lại ' + wrongQs.length + ' câu từng làm sai');
      const hash = '#/s/hsys/mcq/retry-wrong';
      if (typeof go === 'function') go(hash);
      else if (typeof render === 'function') render();
      return;
    }

    if (act === 'start-exam40' || act === 'new-exam40') {
      ev.preventDefault();
      if (STATE.examSession && !STATE.examSession.submitted) {
        const totalQ = STATE.examSession.questions.length;
        const ans = STATE.examSession.questions.filter(function (q, i) { return getAnswerFromSession(STATE.examSession.answers, q, i) !== null; }).length;
        if (ans > 0 && typeof window !== 'undefined' && window.confirm && !window.confirm('Tạo đề 40 câu mới sẽ xoá bài làm hiện tại (' + ans + '/' + totalQ + ' câu). Bạn chắc chắn muốn tạo mới?')) {
          return;
        }
      }
      startExam40Session();
      const hash = '#/s/hsys/mcq/exam40';
      if (typeof go === 'function') go(hash);
      else if (typeof render === 'function') render();
      if (typeof toast === 'function') toast('🎲 Đã tạo đề 40 câu mới (12 Dễ · 18 TB · 10 Khó)!');
      return;
    }

    if (act === 'exam-pick') {
      ev.preventDefault();
      const s = STATE.examSession;
      if (!s || s.submitted) return;
      const qi = Number(target.dataset.qi);
      const oi = Number(target.dataset.oi);
      updateExam40SelectionInPlace(qi, oi);
      return;
    }

    if (act === 'jump-q') {
      ev.preventDefault();
      const qi = Number(target.dataset.qi);
      let el = document.getElementById('hmq-q-' + qi);
      if (!el && STATE.examSession && STATE.examSession.submitted && STATE.examSession.filter !== 'all') {
        STATE.examSession.filter = 'all';
        if (typeof render === 'function') render();
        el = document.getElementById('hmq-q-' + qi);
      }
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (act === 'submit-exam40') {
      ev.preventDefault();
      const s = STATE.examSession;
      if (!s || s.submitted) return;
      const answered = s.questions.filter(function (q, i) { return getAnswerFromSession(s.answers, q, i) !== null; }).length;
      const unanswered = s.questions.length - answered;
      if (unanswered > 0 && typeof window !== 'undefined' && window.confirm) {
        if (!window.confirm('Còn ' + unanswered + ' câu chưa trả lời. Bạn vẫn muốn nộp bài ngay?')) {
          return;
        }
      }
      submitExam40(false);
      return;
    }

    if (act === 'exam-filter') {
      ev.preventDefault();
      const s = STATE.examSession;
      if (!s || !s.submitted) return;
      const f = target.dataset.filter;
      if (f === 'all' || f === 'wrong' || f === 'correct') {
        s.filter = f;
        if (typeof render === 'function') render();
      }
      return;
    }

    if (act === 'retry-wrong-exam') {
      ev.preventDefault();
      const s = STATE.examSession;
      if (!s || !s.submitted) return;
      const wrongQs = s.questions.filter(function (q, i) {
        const p = getAnswerFromSession(s.answers, q, i);
        return p === null || p !== Number(q.answer);
      });
      if (!wrongQs.length) return;
      startRetryWrongSession(wrongQs, 'Làm lại ' + wrongQs.length + ' câu sai/bỏ trống từ đề 40 câu');
      const hash = '#/s/hsys/mcq/retry-wrong';
      if (typeof go === 'function') go(hash);
      else if (typeof render === 'function') render();
      return;
    }
  }

  /* ============================== 11. HOST HOOKS ============================== */
  function attachHooks() {
    // 1. Insert ['mcq', 'Trắc nghiệm', '📝'] right after 'learn' strictly for sid === 'hsys'
    if (typeof subjTabList === 'function' && !subjTabList.__hsysMcqWrapped) {
      const origSubjTabList = subjTabList;
      const wrappedSubjTabList = function (sid) {
        const list = origSubjTabList.apply(this, arguments);
        if (sid !== SID || !Array.isArray(list)) return list;
        if (list.some(function (item) { return item && item[0] === 'mcq'; })) return list;
        const copy = list.slice();
        const learnIdx = copy.findIndex(function (item) { return item && item[0] === 'learn'; });
        const tabItem = ['mcq', 'Trắc nghiệm', '📝'];
        if (learnIdx >= 0) copy.splice(learnIdx + 1, 0, tabItem);
        else copy.push(tabItem);
        return copy;
      };
      wrappedSubjTabList.__hsysMcqWrapped = true;
      subjTabList = wrappedSubjTabList;
    }

    // 2. Intercept #/s/hsys/mcq/* inside render()
    if (typeof render === 'function' && !render.__hsysMcqWrapped) {
      const origRender = render;
      const wrappedRender = function () {
        stopMcqTimer();
        if (typeof parseRoute === 'function') {
          const nextRoute = parseRoute();
          if (nextRoute && nextRoute.view === 'subject' && nextRoute.sid === SID && nextRoute.tab === 'mcq') {
            ROUTE = nextRoute;
            if (typeof stopTimer === 'function') stopTimer();
            if (typeof closeDrawer === 'function') closeDrawer();
            if (typeof renderSidebar === 'function') renderSidebar();
            const main = typeof $ === 'function' ? $('#main') : document.getElementById('main');
            if (main) {
              let html = '';
              try {
                const tabs = typeof subjectTabs === 'function' ? subjectTabs(SID, 'mcq') : '';
                html = tabs + viewHsysMcq(ROUTE.a);
              } catch (e) {
                console.error('HSYS MCQ render error:', e);
                html = `<div class="hmq-empty"><b>Lỗi hiển thị Trắc nghiệm HSYS</b><p class="text-sm mt-1">${escSafe(e && e.message)}</p></div>`;
              }
              main.innerHTML = `<div class="fade-in">${html}</div>`;
              if (typeof afterRender === 'function') afterRender();
              if (typeof renderMath === 'function') renderMath(main);
            }
            const titleEl = typeof $ === 'function' ? $('#topbar-title') : document.getElementById('topbar-title');
            if (titleEl && typeof SUBJ === 'function') {
              try { titleEl.textContent = SUBJ(SID).subject.name; } catch (e) { /* ignore */ }
            }
            return;
          }
        }
        return origRender.apply(this, arguments);
      };
      wrappedRender.__hsysMcqWrapped = true;
      render = wrappedRender;
    }

    // 3. Inject chapter MCQ buttons in renderLessonListBody()
    if (typeof renderLessonListBody === 'function' && !renderLessonListBody.__hsysMcqWrapped) {
      const origRenderLessonListBody = renderLessonListBody;
      const wrappedRenderLessonListBody = function () {
        const res = origRenderLessonListBody.apply(this, arguments);
        try { injectChapterMcqLinks(); } catch (err) { console.error('HSYS MCQ list inject error:', err); }
        return res;
      };
      wrappedRenderLessonListBody.__hsysMcqWrapped = true;
      renderLessonListBody = wrappedRenderLessonListBody;
    }

    // 4. afterRender(): list links, lesson CTA, exam40 countdown timer
    if (typeof afterRender === 'function' && !afterRender.__hsysMcqWrapped) {
      const origAfterRender = afterRender;
      const wrappedAfterRender = function () {
        const res = origAfterRender.apply(this, arguments);
        try {
          if (typeof ROUTE !== 'undefined' && ROUTE.view === 'subject' && ROUTE.sid === SID) {
            if (ROUTE.tab === 'learn' && !ROUTE.a) injectChapterMcqLinks();
            if (ROUTE.tab === 'learn' && ROUTE.a) injectLessonMcqCta(ROUTE.a);
            if (ROUTE.tab === 'mcq' && ROUTE.a === 'exam40' && STATE.examSession && !STATE.examSession.submitted && STATE.examSession.timerOn && !STATE.examSession.paused) {
              startMcqTimer();
            }
          }
        } catch (err) {
          console.error('HSYS MCQ afterRender error:', err);
        }
        return res;
      };
      wrappedAfterRender.__hsysMcqWrapped = true;
      afterRender = wrappedAfterRender;
    }
  }

  /* ============================== 12. EXPORTS & BOOTSTRAP ============================== */
  const API = {
    SID: SID,
    STATS_KEY: STATS_KEY,
    EXAM_TARGET: EXAM_TARGET,
    createRng: createRng,
    shuffleArray: shuffleArray,
    shuffleQuestionOptions: shuffleQuestionOptions,
    pickChapterQuestions: pickChapterQuestions,
    pickMixedExam40: pickMixedExam40,
    gradeExamSession: gradeExamSession
  };

  if (typeof window !== 'undefined') window.HSYS_MCQ_APP = API;
  globalThis.__HSYS_MCQ_APP = API;

  if (typeof document !== 'undefined' && document.getElementById('main') && !window.__HSYS_MCQ_MOUNTED) {
    window.__HSYS_MCQ_MOUNTED = true;
    attachHooks();
    document.addEventListener('click', handleActionClick);
    try {
      if (typeof render === 'function') render();
    } catch (err) {
      console.error('HSYS MCQ bootstrap error:', err);
    }
  }
})();
