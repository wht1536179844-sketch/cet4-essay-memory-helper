(function () {
  "use strict";

  const DATA = window.ESSAY_DATA;
  const MODES = window.TEMPLATE_MODES;
  const APPLY_DATA = window.APPLY_DATA;
  const STORAGE_KEY = "cet4_essay_helper_v1";

  const defaultState = {
    view: "day1",
    templateMode: "simple", // "simple" | "standard"
    selectedSentenceByMode: {
      simple: { day1: 1, day2: 3, day3: 7, day4: 9 },
      standard: { day1: 1, day2: 5, day3: 10, day4: 13 }
    },
    activeStep: 1,
    step3Mode: "puzzle", // "puzzle" | "cloze"
    clozeLevel: 0.3,
    readCountsByMode: { simple: {}, standard: {} },
    masteredByMode: { simple: [], standard: [] },
    masteredWords: [],
    weakWords: [],
    checklistsByMode: { simple: {}, standard: {} },
    selectedPhrases: ["solve problems", "face the future"],
    accent: "en-US",
    rate: 0.78,
    day5Tab: "chain",
    sampleIndex: 0,
    hideBlanks: false,
    speedMaskMode: "show", // "show" | "first" | "hide"
    speedRevealed: {},
    applyTopicId: "cet2026_06_1",
    applyInputs: {},
    applyHideBlanks: false,
    applyHandwriting: true,
    dictateMode: "sentence", // "sentence" | "full"
    dictateOnlyMissed: false,
    dictateRoundsByMode: { simple: 0, standard: 0 }
  };

  let state = loadState();

  // 临时交互状态（不需要持久化）
  let speakingChunkIdx = -1;
  let speechQueueCancelled = false;
  let activePracticeWord = null;
  let wordFeedback = null;
  let puzzleState = { sentenceId: null, shuffled: [], chosen: [], message: "" };
  let clozeState = { sentenceId: null, level: 0.3, revealed: {} };
  let dictationState = { showHint: false, input: "", result: null };
  let day5Timer = { remaining: 600, running: false, intervalId: null };
  let day5Revealed = {}; // { [id]: "hint" | "full" }
  let day5FullInput = "";
  let day5FullResult = null;
  let rescueWordInput = {};
  let rescueWordFeedback = {};
  let wordModalState = { open: false, data: null, masked: false, spellInput: "", feedback: null };
  let dictateSessionByMode = {
    simple: { inputs: {}, results: {}, hints: {}, answers: {}, fullInput: "", fullResult: null, fullHint: false, fullAnswer: false, roundCounted: false },
    standard: { inputs: {}, results: {}, hints: {}, answers: {}, fullInput: "", fullResult: null, fullHint: false, fullAnswer: false, roundCounted: false }
  };

  function getDictateSession() {
    const k = getActiveModeKey();
    if (!dictateSessionByMode[k]) {
      dictateSessionByMode[k] = { inputs: {}, results: {}, hints: {}, answers: {}, fullInput: "", fullResult: null, fullHint: false, fullAnswer: false, roundCounted: false };
    }
    return dictateSessionByMode[k];
  }

  function getDictateRounds() {
    if (!state.dictateRoundsByMode) state.dictateRoundsByMode = { simple: 0, standard: 0 };
    const k = getActiveModeKey();
    return Number(state.dictateRoundsByMode[k] || 0);
  }

  function incrementDictateRounds() {
    if (!state.dictateRoundsByMode) state.dictateRoundsByMode = { simple: 0, standard: 0 };
    const k = getActiveModeKey();
    state.dictateRoundsByMode[k] = Number(state.dictateRoundsByMode[k] || 0) + 1;
  }

  function lookupWord(rawWord) {
    if (typeof window.lookupWordMemory === "function") {
      return window.lookupWordMemory(rawWord);
    }
    return null;
  }

  function renderClickableWords(text) {
    const str = String(text || "");
    const re = /[A-Za-z]+(?:'[A-Za-z]+)*(?:-[A-Za-z]+)*/g;
    let lastIdx = 0;
    let out = "";
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(str.slice(lastIdx, m.index));
      }
      const w = m[0];
      out += `<span class="clickable-word" data-word="${escapeHtml(w)}" title="点击查看「${escapeHtml(w)}」谐音/拆解秒记">${escapeHtml(w)}</span>`;
      lastIdx = re.lastIndex;
    }
    if (lastIdx < str.length) {
      out += escapeHtml(str.slice(lastIdx));
    }
    return out;
  }

  function extractUniqueSentenceWords(text) {
    const matches = String(text || "").match(/[A-Za-z]+(?:'[A-Za-z]+)*(?:-[A-Za-z]+)*/g) || [];
    const seen = new Set();
    const list = [];
    for (const w of matches) {
      const lower = w.toLowerCase();
      if (!seen.has(lower)) {
        seen.add(lower);
        list.push(w);
      }
    }
    return list;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const base = structuredClone(defaultState);
      const merged = {
        ...base,
        ...parsed,
        selectedSentenceByMode: {
          simple: { ...base.selectedSentenceByMode.simple, ...(parsed.selectedSentenceByMode?.simple || {}) },
          standard: {
            ...base.selectedSentenceByMode.standard,
            ...(parsed.selectedSentenceByDay || {}),
            ...(parsed.selectedSentenceByMode?.standard || {})
          }
        },
        readCountsByMode: {
          simple: { ...(parsed.readCountsByMode?.simple || {}) },
          standard: { ...(parsed.readCounts || {}), ...(parsed.readCountsByMode?.standard || {}) }
        },
        masteredByMode: {
          simple: Array.isArray(parsed.masteredByMode?.simple) ? parsed.masteredByMode.simple : [],
          standard: Array.isArray(parsed.masteredByMode?.standard)
            ? parsed.masteredByMode.standard
            : (Array.isArray(parsed.masteredSentences) ? parsed.masteredSentences : [])
        },
        checklistsByMode: {
          simple: { ...(parsed.checklistsByMode?.simple || {}) },
          standard: { ...(parsed.checklists || {}), ...(parsed.checklistsByMode?.standard || {}) }
        }
      };
      if (merged.view === "day5") merged.view = "speed";
      return merged;
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  function getActiveModeKey() {
    return state.templateMode === "standard" ? "standard" : "simple";
  }

  function getActiveModeData() {
    return MODES[getActiveModeKey()];
  }

  function getModeMastered() {
    const key = getActiveModeKey();
    if (!Array.isArray(state.masteredByMode[key])) state.masteredByMode[key] = [];
    return state.masteredByMode[key];
  }

  function getModeSelectedByDay() {
    const key = getActiveModeKey();
    return state.selectedSentenceByMode[key];
  }

  function getModeReadCounts() {
    const key = getActiveModeKey();
    return state.readCountsByMode[key];
  }

  function getModeChecklists() {
    const key = getActiveModeKey();
    return state.checklistsByMode[key];
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 忽略隐私模式配额错误
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSentenceById(id) {
    return getActiveModeData().sentences.find((s) => s.id === id);
  }

  // 根据原版第13句的6选2短语动态返回练手句与意群
  function getEffectiveSentence(s) {
    if (!s || getActiveModeKey() !== "standard" || s.id !== 13) return s;
    const [a, b] = state.selectedPhrases.length === 2
      ? state.selectedPhrases
      : ["solve problems", "face the future"];
    const practiceSentence = `Last but not least, this practice is just like a window opening a new world for us, through which we can better ${a} and ${b}.`;
    const chunks = [
      s.chunks[0],
      s.chunks[1],
      s.chunks[2],
      { en: `through which we can better ${a} and ${b}.`, zh: `通过它我们能更好 ${a} 和 ${b}` }
    ];
    return { ...s, practiceSentence, chunks };
  }

  // ================= 语音朗读 =================
  const hasSpeech = typeof window !== "undefined" && "speechSynthesis" in window;

  function stopSpeech() {
    speechQueueCancelled = true;
    speakingChunkIdx = -1;
    if (hasSpeech) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, onEnd) {
    if (!hasSpeech) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.accent;
    utter.rate = state.rate;
    utter.onend = () => {
      if (onEnd) onEnd();
    };
    utter.onerror = () => {
      if (onEnd) onEnd();
    };
    window.speechSynthesis.speak(utter);
  }

  function speakChunksSequentially(chunks) {
    if (!hasSpeech) return;
    stopSpeech();
    speechQueueCancelled = false;
    let idx = 0;

    function next() {
      if (speechQueueCancelled || idx >= chunks.length) {
        speakingChunkIdx = -1;
        updateChunkHighlight();
        return;
      }
      speakingChunkIdx = idx;
      updateChunkHighlight();
      const utter = new SpeechSynthesisUtterance(chunks[idx].en);
      utter.lang = state.accent;
      utter.rate = state.rate;
      utter.onend = () => {
        idx += 1;
        setTimeout(next, 260);
      };
      utter.onerror = () => {
        speakingChunkIdx = -1;
        updateChunkHighlight();
      };
      window.speechSynthesis.speak(utter);
    }

    next();
  }

  function updateChunkHighlight() {
    document.querySelectorAll(".chunk-card").forEach((el) => {
      const idx = Number(el.dataset.chunkIdx);
      el.classList.toggle("speaking", idx === speakingChunkIdx);
    });
  }

  // ================= 文本处理与智能比对 =================
  function normalizeWord(w) {
    return w.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, "");
  }

  function tokenizeWords(str) {
    return str
      .trim()
      .split(/\s+/)
      .map((raw) => ({ raw, norm: normalizeWord(raw) }))
      .filter((t) => t.norm.length > 0);
  }

  function expandContractions(tokens) {
    const out = [];
    for (const t of tokens) {
      if (t.norm === "it's" || t.norm === "its") {
        out.push({ raw: t.raw, norm: "it's" });
      } else {
        out.push(t);
      }
    }
    return out;
  }

  function compareSentence(targetText, userText) {
    const targetTokens = expandContractions(tokenizeWords(targetText));
    const userTokens = expandContractions(tokenizeWords(userText));
    const userNorms = userTokens.map((t) => t.norm);

    let matched = 0;
    let searchStart = 0;
    const tokenResults = targetTokens.map((t) => {
      // 允许在用户序列中向后小范围对齐，防止漏一个词导致后面全错
      let foundIdx = -1;
      const limit = Math.min(userNorms.length, searchStart + 4);
      for (let i = searchStart; i < limit; i++) {
        if (userNorms[i] === t.norm) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx !== -1) {
        matched += 1;
        searchStart = foundIdx + 1;
        return { word: t.raw, ok: true };
      }
      return { word: t.raw, ok: false };
    });

    const accuracy = targetTokens.length === 0
      ? 0
      : Math.round((matched / targetTokens.length) * 100);

    return { accuracy, tokenResults, matched, total: targetTokens.length };
  }

  function buildFirstLetterHint(text) {
    return text
      .split(/\s+/)
      .map((word) => {
        const m = word.match(/^([A-Za-z]+)(.*)$/);
        if (!m) return word;
        const letters = m[1];
        const punct = m[2] || "";
        if (letters.length <= 1) return word;
        return letters[0] + "_".repeat(Math.min(letters.length - 1, 7)) + punct;
      })
      .join(" ");
  }

  // ================= 拼图 & 挖空 =================
  function ensurePuzzle(sentence) {
    if (puzzleState.sentenceId === sentence.id && puzzleState.shuffled.length === sentence.chunks.length) {
      return;
    }
    const items = sentence.chunks.map((c, idx) => ({ idx, en: c.en, zh: c.zh }));
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // 尽量避免刚好与原顺序完全一致
    if (shuffled.length > 1 && shuffled.every((x, i) => x.idx === i)) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    puzzleState = { sentenceId: sentence.id, shuffled, chosen: [], message: "" };
  }

  function ensureCloze(sentence) {
    if (clozeState.sentenceId === sentence.id && clozeState.level === state.clozeLevel) {
      return;
    }
    clozeState = { sentenceId: sentence.id, level: state.clozeLevel, revealed: {} };
  }

  function buildClozeTokens(sentenceText, level) {
    const words = sentenceText.split(/\s+/);
    const keepHead = 1;
    // 确定哪些索引挖空（使用稳定伪随机，防止重渲染闪烁）
    return words.map((w, idx) => {
      if (idx < keepHead) return { word: w, blank: false, idx };
      const clean = normalizeWord(w);
      if (clean.length <= 2 && level < 0.85) return { word: w, blank: false, idx };
      const hash = ((idx * 37 + clean.length * 13) % 100) / 100;
      const blank = level >= 0.88 ? true : hash < level;
      return { word: w, blank, idx };
    });
  }

  // ================= 顶部状态与鼓励语 =================
  function updateModeUI() {
    const modeKey = getActiveModeKey();
    const modeData = getActiveModeData();
    document.getElementById("modeSimpleBtn")?.classList.toggle("active", modeKey === "simple");
    document.getElementById("modeStandardBtn")?.classList.toggle("active", modeKey === "standard");
    const hintEl = document.getElementById("modeHintText");
    if (hintEl) hintEl.textContent = modeData.shortDesc;

    const subMap = modeKey === "simple"
      ? { day1: "开头+利弊 (2句)", day2: "好处+坏处 (4句)", day3: "提措施建议 (2句)", day4: "万能结尾 (1句)" }
      : { day1: "开头+亮态度 (4句)", day2: "好处+坏处 (5句)", day3: "提措施建议 (3句)", day4: "万能结尾 (2句)" };

    Object.entries(subMap).forEach(([dayKey, text]) => {
      const el = document.querySelector(`[data-day-sub="${dayKey}"]`);
      if (el) el.textContent = text;
    });

    const countdownEl = document.getElementById("examCountdownBadge");
    if (countdownEl) {
      const now = new Date();
      const examDate = new Date("2026-12-12T09:00:00+08:00");
      const diffDays = Math.ceil((examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays > 0) {
        countdownEl.textContent = `⏰ 距四级考试仅剩 ${diffDays} 天`;
      } else if (diffDays === 0) {
        countdownEl.textContent = "🔥 就是今天 · 稳住必过";
      } else {
        countdownEl.textContent = "🎯 考前冲刺模式";
      }
    }
  }

  function updateHeaderStats() {
    updateModeUI();
    const modeData = getActiveModeData();
    const total = modeData.totalSentences;
    const mastered = getModeMastered();
    const countEl = document.getElementById("masteredCount");
    const totalEl = document.getElementById("totalSentenceCount");
    const barEl = document.getElementById("overallProgressBar");
    const rescueBadge = document.getElementById("rescueBadge");
    const count = mastered.length;
    if (countEl) countEl.textContent = String(count);
    if (totalEl) totalEl.textContent = String(total);
    if (barEl) barEl.style.width = `${Math.round((count / total) * 100)}%`;

    const unmasteredCount = total - count;
    const weakCount = state.weakWords.length;
    if (rescueBadge) {
      rescueBadge.textContent = weakCount > 0 || unmasteredCount < total
        ? `待稳固 ${unmasteredCount}句·${weakCount}词`
        : "考前3分钟";
    }

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === state.view);
    });

    if (!hasSpeech) {
      const sc = document.getElementById("speechControls");
      if (sc) sc.innerHTML = `<span class="speech-label">当前浏览器暂不支持语音合成，可照样使用节拍拆分与默写功能</span>`;
    } else {
      document.getElementById("accentUsBtn")?.classList.toggle("active", state.accent === "en-US");
      document.getElementById("accentGbBtn")?.classList.toggle("active", state.accent === "en-GB");
      document.getElementById("rateSlowBtn")?.classList.toggle("active", state.rate < 0.9);
      document.getElementById("rateNormalBtn")?.classList.toggle("active", state.rate >= 0.9);
    }
  }

  // ================= 渲染主入口 =================
  function render() {
    updateHeaderStats();
    const main = document.getElementById("mainContent");
    if (!main) return;

    if (state.view === "dictate") {
      main.innerHTML = renderDictateView();
      bindDictateEvents();
      return;
    }

    if (state.view === "speed") {
      main.innerHTML = renderSpeedView();
      bindSpeedEvents();
      return;
    }

    if (state.view === "apply") {
      main.innerHTML = renderApplyView();
      bindApplyEvents();
      return;
    }

    if (state.view === "rescue") {
      main.innerHTML = renderRescueView();
      bindRescueEvents();
      return;
    }

    const modeDays = getActiveModeData().days;
    const dayObj = modeDays.find((d) => d.id === state.view) || modeDays[0];
    main.innerHTML = renderDayView(dayObj);
    bindDayViewEvents(dayObj);
  }

  // ================= Day 1-4 视图 =================
  function formatEnglishWithSlots(text) {
    const str = String(text || "");
    const re = /\[([^\]]+)\]/g;
    let lastIdx = 0;
    let out = "";
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > lastIdx) {
        out += renderClickableWords(str.slice(lastIdx, m.index));
      }
      out += `<span class="slot-highlight">[${renderClickableWords(m[1])}]</span>`;
      lastIdx = re.lastIndex;
    }
    if (lastIdx < str.length) {
      out += renderClickableWords(str.slice(lastIdx));
    }
    return out;
  }

  function renderDayView(dayObj) {
    const selectedByDay = getModeSelectedByDay();
    const masteredList = getModeMastered();
    const checklists = getModeChecklists();
    const selectedId = selectedByDay[dayObj.id] || dayObj.sentenceIds[0];
    const rawSentence = getSentenceById(selectedId) || getSentenceById(dayObj.sentenceIds[0]);
    const sentence = getEffectiveSentence(rawSentence);
    const isMastered = masteredList.includes(sentence.id);
    const dayMasteredCount = dayObj.sentenceIds.filter((id) => masteredList.includes(id)).length;
    const allDayDone = dayMasteredCount === dayObj.sentenceIds.length;

    const pillsHtml = dayObj.sentenceIds.map((id) => {
      const s = getSentenceById(id);
      const done = masteredList.includes(id);
      return `
        <button type="button" class="sentence-pill ${id === sentence.id ? "active" : ""} ${done ? "mastered" : ""}" data-select-sentence="${id}">
          <span class="status-dot">${done ? "✅" : "○"}</span>
          <span>第 ${id} 句 · ${escapeHtml(s.tag.split("·")[0].trim())}</span>
        </button>
      `;
    }).join("");

    const phrasePickerHtml = (getActiveModeKey() === "standard" && sentence.id === 13) ? `
      <div class="phrase-picker">
        <strong>🎯 考场 6 选 2 万能短语（点选任意 2 个，自动套入下方第 13 句练习）：</strong>
        <div class="phrase-grid">
          ${DATA.phraseOptions.map((p) => {
            const active = state.selectedPhrases.includes(p.en);
            return `<button type="button" class="phrase-btn ${active ? "selected" : ""}" data-phrase="${escapeHtml(p.en)}">${escapeHtml(p.en)}（${escapeHtml(p.zh)}）</button>`;
          }).join("")}
        </div>
      </div>
    ` : "";

    const checklistArr = checklists[dayObj.id] || [];
    const checklistHtml = dayObj.checklist.map((item, idx) => `
      <label class="check-item">
        <input type="checkbox" data-check-idx="${idx}" ${checklistArr[idx] ? "checked" : ""} />
        <span>${escapeHtml(item)}</span>
      </label>
    `).join("");

    return `
      <section class="card day-header-card">
        <div class="day-header-top">
          <div>
            <h2 class="day-title">${escapeHtml(dayObj.title)}</h2>
            <span class="day-meta-pill">${escapeHtml(dayObj.duration)} · 本日已拿下 ${dayMasteredCount}/${dayObj.sentenceIds.length} 句</span>
          </div>
          ${allDayDone ? `<span class="token-ok">🎉 今天这几句已经全部过关啦！</span>` : ""}
        </div>
        <div class="review-tip-box">💡 ${escapeHtml(dayObj.reviewTip)}</div>
      </section>

      <div class="sentence-selector" aria-label="切换本天句子">
        ${pillsHtml}
      </div>

      <section class="card">
        <div class="sentence-card-head">
          <div>
            <span class="sentence-tag">第 ${sentence.id} 句 · ${escapeHtml(sentence.tag)}</span>
            ${sentence.note ? `<span class="sentence-note">${escapeHtml(sentence.note)}</span>` : ""}
            <span class="sentence-note" style="background:var(--indigo-soft);color:var(--indigo);">💡 点句中任意单词秒看谐音记忆法</span>
            <p class="sentence-en">${formatEnglishWithSlots(sentence.english)}</p>
            <p class="sentence-zh">${escapeHtml(sentence.chinese)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${hasSpeech ? `<button type="button" class="btn btn-soft btn-sm" id="speakWholeBtn">🔊 朗读整句</button>` : ""}
            <button type="button" class="btn ${isMastered ? "btn-calm" : "btn-soft"} btn-sm" id="toggleMasterSentenceBtn">
              ${isMastered ? "✅ 已稳稳拿下（点击取消）" : "标记为已拿下"}
            </button>
          </div>
        </div>

        ${phrasePickerHtml}

        <div class="step-tabs" role="tablist">
          <button type="button" class="step-tab ${state.activeStep === 1 ? "active" : ""}" data-step="1">① 节拍跟读</button>
          <button type="button" class="step-tab ${state.activeStep === 2 ? "active" : ""}" data-step="2">② 易错词扫雷</button>
          <button type="button" class="step-tab ${state.activeStep === 3 ? "active" : ""}" data-step="3">③ 拼图与挖空</button>
          <button type="button" class="step-tab ${state.activeStep === 4 ? "active" : ""}" data-step="4">④ 看中默写</button>
        </div>

        <div class="step-panel">
          ${renderStepContent(sentence)}
        </div>
      </section>

      <section class="card checklist-card">
        <h3 style="margin:0 0 6px;font-size:16px;">📋 今日 3 步闭环打卡</h3>
        <div class="checklist-items">${checklistHtml}</div>
      </section>
    `;
  }

  function renderStepContent(sentence) {
    if (state.activeStep === 1) {
      const count = getModeReadCounts()[sentence.id] || 0;
      return `
        <p style="margin:0;font-size:14px;color:var(--text-muted);">
          别一口气背整句！按蓝框意群一拍一拍念熟（点卡片空白处或「🔊 读整拍」听整拍；<strong>点具体单词直接弹谐音秒记卡</strong>）：
        </p>
        <div class="chunks-grid">
          ${sentence.chunks.map((c, idx) => `
            <div class="chunk-card ${idx === speakingChunkIdx ? "speaking" : ""}" role="button" tabindex="0" data-chunk-idx="${idx}">
              <span class="chunk-en">${renderClickableWords(c.en)}</span>
              <span class="chunk-zh">${escapeHtml(c.zh)}</span>
              <span class="chunk-play-badge">🔊 读整拍</span>
            </div>
          `).join("")}
        </div>
        <div class="step-action-row">
          ${hasSpeech ? `<button type="button" class="btn btn-indigo btn-sm" id="playChunksSeqBtn">🎵 按拍慢读整句</button>` : ""}
          <button type="button" class="btn btn-primary btn-sm" id="readCheckBtn">
            🗣️ 跟读打卡 (${Math.min(count, 3)} / 3 遍)
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-goto-step="2">下一步：扫清易错词 →</button>
        </div>
      `;
    }

    if (state.activeStep === 2) {
      const practiceHtml = activePracticeWord ? `
        <div class="word-practice-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>✏️ 拼写小练：提示（${escapeHtml(activePracticeWord.tip)}）</strong>
            ${hasSpeech ? `<button type="button" class="btn btn-soft btn-sm" id="speakActiveWordBtn">🔊 听发音</button>` : ""}
          </div>
          <div class="spelling-input-row">
            <input type="text" class="text-input" id="wordSpellInput" placeholder="输入英文单词（如 ${escapeHtml(activePracticeWord.word[0])}...）" autocomplete="off" />
            <button type="button" class="btn btn-primary btn-sm" id="checkWordSpellBtn">检查拼写</button>
          </div>
          ${wordFeedback ? `
            <div class="feedback-banner ${wordFeedback.ok ? "feedback-ok" : "feedback-gentle"}">
              ${wordFeedback.msg}
            </div>
          ` : ""}
        </div>
      ` : "";

      const allSentenceWords = extractUniqueSentenceWords(sentence.practiceSentence);
      return `
        <p style="margin:0;font-size:14px;color:var(--text-muted);">
          先看<strong>谐音梗</strong>和<strong>积木拆解</strong>记住拼写，点「💡 秒记卡片」可盲拼自测；拼错的词会自动收进「错词急救本」：
        </p>
        <div class="words-list">
          ${sentence.words.map((w) => {
            const done = state.masteredWords.includes(w.word);
            const meta = lookupWord(w.word);
            const isBeingPracticed = activePracticeWord && activePracticeWord.word === w.word;
            return `
              <div class="word-card ${done ? "word-mastered" : ""}">
                <div>
                  <div class="word-card-head">
                    <span class="word-card-title" data-open-word="${escapeHtml(w.word)}" title="点击打开秒记卡片">${isBeingPracticed ? "🙈 盲拼练习中…" : escapeHtml(w.word)}</span>
                    ${meta && meta.zh ? `<span class="word-card-zh">${escapeHtml(meta.zh)}</span>` : ""}
                  </div>
                  <div style="margin-top:4px;">
                    <span class="word-syllable">${isBeingPracticed ? "音节已隐藏" : escapeHtml(w.syllables)}</span>
                  </div>
                  ${meta && meta.homophone ? `<div class="word-card-homo">🔥 ${escapeHtml(isBeingPracticed ? meta.homophone.replace(new RegExp(w.word, "gi"), "***") : meta.homophone)}</div>` : ""}
                  <p class="word-tip">🧩 ${escapeHtml(w.tip)}${meta && meta.backup ? ` · 🆘 保命平替：${escapeHtml(meta.backup)}` : ""}</p>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-indigo btn-sm" data-open-word="${escapeHtml(w.word)}">💡 秒记卡片</button>
                  ${hasSpeech ? `<button type="button" class="btn btn-soft btn-sm" data-speak-word="${escapeHtml(w.word)}">🔊 读词</button>` : ""}
                  <button type="button" class="btn btn-amber btn-sm" data-practice-word="${escapeHtml(w.word)}">
                    ${done ? "✅ 再练一次" : "✏️ 拼写小练"}
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        ${practiceHtml}
        <div class="sentence-words-drawer">
          <div style="font-size:13px;font-weight:600;color:var(--text-muted);">
            📌 本句全部单词速查（点任意词直接弹谐音/拆解秒记）：
          </div>
          <div class="sentence-words-pills">
            ${allSentenceWords.map((w) => {
              const isWeak = state.weakWords.some((x) => x.toLowerCase() === w.toLowerCase());
              return `<button type="button" class="mini-word-pill ${isWeak ? "is-weak" : ""}" data-open-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`;
            }).join("")}
          </div>
        </div>
        <div class="step-action-row" style="margin-top:16px;">
          <button type="button" class="btn btn-soft btn-sm" data-goto-step="3">下一步：意群拼图与挖空 →</button>
        </div>
      `;
    }

    if (state.activeStep === 3) {
      if (state.step3Mode === "puzzle") {
        ensurePuzzle(sentence);
        const usedSet = new Set(puzzleState.chosen.map((c) => c.idx));
        const isDone = puzzleState.chosen.length === sentence.chunks.length;
        return `
          <div class="submode-switch">
            <button type="button" class="chip-btn active" data-step3-mode="puzzle">🧩 模式A：意群拼图（零打字）</button>
            <button type="button" class="chip-btn" data-step3-mode="cloze">🪄 模式B：阶梯挖空</button>
          </div>
          <p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">
            看着中文：<strong>${escapeHtml(sentence.chinese)}</strong>，按顺序点击下方积木拼出英文：
          </p>
          <div class="puzzle-answer-zone">
            ${puzzleState.chosen.length === 0
              ? `<span style="color:var(--text-muted);font-size:14px;">点击下面的意群积木，依次拼到这里…</span>`
              : puzzleState.chosen.map((c) => `<span class="puzzle-piece placed">${renderClickableWords(c.en)}</span>`).join("")}
          </div>
          <div class="puzzle-pool">
            ${puzzleState.shuffled.map((c) => `
              <button type="button" class="puzzle-piece ${usedSet.has(c.idx) ? "used" : ""}" data-puzzle-idx="${c.idx}">
                ${escapeHtml(c.en)}
              </button>
            `).join("")}
          </div>
          ${puzzleState.message ? `<div class="feedback-banner ${isDone ? "feedback-ok" : "feedback-gentle"}">${puzzleState.message}</div>` : ""}
          <div class="step-action-row">
            <button type="button" class="btn btn-soft btn-sm" id="resetPuzzleBtn">🔄 重新打乱</button>
            <button type="button" class="btn btn-soft btn-sm" data-goto-step="4">下一步：看中默写 →</button>
          </div>
        `;
      } else {
        ensureCloze(sentence);
        const tokens = buildClozeTokens(sentence.practiceSentence, state.clozeLevel);
        return `
          <div class="submode-switch">
            <button type="button" class="chip-btn" data-step3-mode="puzzle">🧩 模式A：意群拼图（零打字）</button>
            <button type="button" class="chip-btn active" data-step3-mode="cloze">🪄 模式B：阶梯挖空</button>
          </div>
          <div class="step-action-row" style="margin-top:0;margin-bottom:12px;">
            <span style="font-size:13px;color:var(--text-muted);">遮挡比例：</span>
            <button type="button" class="chip-btn ${state.clozeLevel === 0.3 ? "active" : ""}" data-cloze-level="0.3">30% 轻度</button>
            <button type="button" class="chip-btn ${state.clozeLevel === 0.6 ? "active" : ""}" data-cloze-level="0.6">60% 进阶</button>
            <button type="button" class="chip-btn ${state.clozeLevel === 0.9 ? "active" : ""}" data-cloze-level="0.9">90% 几乎全遮</button>
            <button type="button" class="btn btn-soft btn-sm" id="revealAllClozeBtn">全部揭晓</button>
          </div>
          <div class="cloze-sentence">
            ${tokens.map((t) => {
              if (!t.blank) return `<span>${renderClickableWords(t.word)}</span>`;
              const rev = !!clozeState.revealed[t.idx];
              return `<span class="cloze-blank ${rev ? "revealed" : ""}" data-cloze-idx="${t.idx}" data-cloze-word="${escapeHtml(t.word)}" title="${rev ? "再点一次查看谐音秒记" : "点击揭晓答案"}">${rev ? escapeHtml(t.word) : "____"}</span>`;
            }).join(" ")}
          </div>
          <p style="margin:10px 0 0;font-size:13px;color:var(--text-muted);">
            先自己念一遍空格里的词，再点击蓝色胶囊核对答案；<strong>揭晓后再点一次单词可看谐音秒记法</strong>。
          </p>
          <div class="step-action-row">
            <button type="button" class="btn btn-soft btn-sm" data-goto-step="4">下一步：看中默写 →</button>
          </div>
        `;
      }
    }

    // Step 4: 看中默写
    const hintText = buildFirstLetterHint(sentence.practiceSentence);
    return `
      <p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">
        看着中文尝试写出整句（通用槽位已帮你默认填好，不用纠结方括号）：
      </p>
      <p style="margin:0 0 10px;font-weight:600;color:var(--text);">${escapeHtml(sentence.chinese)}</p>
      <div class="step-action-row" style="margin-top:0;margin-bottom:10px;">
        <button type="button" class="btn btn-soft btn-sm" id="toggleHintBtn">
          ${dictationState.showHint ? "🙈 隐藏首字母提示" : "🪄 显示首字母拐杖"}
        </button>
        <button type="button" class="btn btn-soft btn-sm" id="fillDemoBtn">偷看标准练手句</button>
      </div>
      ${dictationState.showHint ? `<div class="hint-box">${escapeHtml(hintText)}</div>` : ""}
      <textarea class="textarea-input" id="dictationInput" placeholder="在这里输入英文句子...">${escapeHtml(dictationState.input)}</textarea>
      <div class="step-action-row">
        <button type="button" class="btn btn-primary" id="submitDictationBtn">检查默写结果</button>
        <button type="button" class="btn btn-soft btn-sm" id="clearDictationBtn">清空重写</button>
      </div>
      ${dictationState.result ? renderDiffResult(dictationState.result) : ""}
    `;
  }

  function renderDiffResult(res) {
    const okMsg = res.accuracy >= 90
      ? `🎉 太棒了！准确率 ${res.accuracy}%（${res.matched}/${res.total} 词），这句已经为你标为「已拿下」！`
      : `温柔提示：本次匹配 ${res.accuracy}%（${res.matched}/${res.total} 词）。💡 直接点击下方任意词（尤其是橙色错词），立刻查看谐音/拆解秒记法！`;
    return `
      <div class="diff-result">
        <div class="feedback-banner ${res.accuracy >= 90 ? "feedback-ok" : "feedback-gentle"}" style="margin-top:0;">
          ${okMsg}
        </div>
        <div class="diff-tokens">
          ${res.tokenResults.map((t) => `<span class="${t.ok ? "token-ok" : "token-miss"} clickable-word" data-word="${escapeHtml(t.word)}" title="点击查看「${escapeHtml(t.word)}」谐音秒记">${escapeHtml(t.word)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function bindDayViewEvents(dayObj) {
    const selectedByDay = getModeSelectedByDay();
    const masteredList = getModeMastered();
    const readCounts = getModeReadCounts();
    const checklists = getModeChecklists();
    const selectedId = selectedByDay[dayObj.id] || dayObj.sentenceIds[0];
    const sentence = getEffectiveSentence(getSentenceById(selectedId) || getSentenceById(dayObj.sentenceIds[0]));

    document.querySelectorAll("[data-select-sentence]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        selectedByDay[dayObj.id] = Number(btn.dataset.selectSentence);
        activePracticeWord = null;
        wordFeedback = null;
        dictationState = { showHint: false, input: "", result: null };
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        state.activeStep = Number(btn.dataset.step);
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-goto-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        state.activeStep = Number(btn.dataset.gotoStep);
        saveState();
        render();
      });
    });

    document.getElementById("speakWholeBtn")?.addEventListener("click", () => {
      speakText(sentence.practiceSentence);
    });

    document.getElementById("toggleMasterSentenceBtn")?.addEventListener("click", () => {
      const idx = masteredList.indexOf(sentence.id);
      if (idx === -1) masteredList.push(sentence.id);
      else masteredList.splice(idx, 1);
      saveState();
      render();
    });

    // 6选2短语
    document.querySelectorAll("[data-phrase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.phrase;
        const arr = [...state.selectedPhrases];
        const exist = arr.indexOf(val);
        if (exist !== -1) {
          if (arr.length > 1) arr.splice(exist, 1);
        } else {
          if (arr.length >= 2) arr.shift();
          arr.push(val);
        }
        state.selectedPhrases = arr;
        puzzleState.sentenceId = null;
        clozeState.sentenceId = null;
        saveState();
        render();
      });
    });

    // Step 1
    document.querySelectorAll(".chunk-card").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest(".clickable-word")) return;
        const idx = Number(el.dataset.chunkIdx);
        speakingChunkIdx = idx;
        updateChunkHighlight();
        speakText(sentence.chunks[idx].en, () => {
          speakingChunkIdx = -1;
          updateChunkHighlight();
        });
      });
    });
    document.getElementById("playChunksSeqBtn")?.addEventListener("click", () => {
      speakChunksSequentially(sentence.chunks);
    });
    document.getElementById("readCheckBtn")?.addEventListener("click", () => {
      readCounts[sentence.id] = (readCounts[sentence.id] || 0) + 1;
      saveState();
      render();
    });

    // Step 2
    document.querySelectorAll("[data-speak-word]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.speakWord));
    });
    document.querySelectorAll("[data-practice-word]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = sentence.words.find((item) => item.word === btn.dataset.practiceWord);
        activePracticeWord = w || null;
        wordFeedback = null;
        render();
        if (w) speakText(w.word);
        document.getElementById("wordSpellInput")?.focus();
      });
    });
    document.getElementById("speakActiveWordBtn")?.addEventListener("click", () => {
      if (activePracticeWord) speakText(activePracticeWord.word);
    });
    const checkWordFn = () => {
      if (!activePracticeWord) return;
      const inputEl = document.getElementById("wordSpellInput");
      const val = (inputEl?.value || "").trim().toLowerCase();
      const target = activePracticeWord.word.toLowerCase();
      if (!val) return;
      if (val === target) {
        if (!state.masteredWords.includes(activePracticeWord.word)) {
          state.masteredWords.push(activePracticeWord.word);
        }
        state.weakWords = state.weakWords.filter((x) => x !== activePracticeWord.word);
        wordFeedback = { ok: true, msg: `✅ 拼对啦！<b>${escapeHtml(activePracticeWord.word)}</b> 已标记掌握。` };
      } else {
        if (!state.weakWords.includes(activePracticeWord.word)) {
          state.weakWords.push(activePracticeWord.word);
        }
        wordFeedback = {
          ok: false,
          msg: `没关系～ 正确拼写是 <b>${escapeHtml(activePracticeWord.word)}</b>（${escapeHtml(activePracticeWord.syllables)}），已帮你加入「错词急救本」。`
        };
      }
      saveState();
      render();
    };
    document.getElementById("checkWordSpellBtn")?.addEventListener("click", checkWordFn);
    document.getElementById("wordSpellInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkWordFn();
    });

    // Step 3
    document.querySelectorAll("[data-step3-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.step3Mode = btn.dataset.step3Mode;
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-puzzle-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.puzzleIdx);
        const expectedIdx = puzzleState.chosen.length;
        if (idx === expectedIdx) {
          const piece = sentence.chunks[idx];
          puzzleState.chosen.push({ idx, en: piece.en });
          if (puzzleState.chosen.length === sentence.chunks.length) {
            puzzleState.message = "🎉 整句拼图完成！你已经记住它的语序了～";
            speakText(sentence.practiceSentence);
          } else {
            puzzleState.message = "";
          }
        } else {
          puzzleState.message = `再看一眼中文提示哦～ 下一拍应该是「${escapeHtml(sentence.chunks[expectedIdx].zh)}」`;
        }
        render();
      });
    });
    document.getElementById("resetPuzzleBtn")?.addEventListener("click", () => {
      puzzleState.sentenceId = null;
      render();
    });
    document.querySelectorAll("[data-cloze-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clozeLevel = Number(btn.dataset.clozeLevel);
        clozeState.sentenceId = null;
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-cloze-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        if (clozeState.revealed[el.dataset.clozeIdx]) {
          openWordModal(el.dataset.clozeWord || el.textContent);
          return;
        }
        clozeState.revealed[el.dataset.clozeIdx] = true;
        render();
      });
    });
    document.getElementById("revealAllClozeBtn")?.addEventListener("click", () => {
      const tokens = buildClozeTokens(sentence.practiceSentence, state.clozeLevel);
      tokens.forEach((t) => {
        if (t.blank) clozeState.revealed[t.idx] = true;
      });
      render();
    });

    // Step 4
    document.getElementById("toggleHintBtn")?.addEventListener("click", () => {
      dictationState.input = document.getElementById("dictationInput")?.value || "";
      dictationState.showHint = !dictationState.showHint;
      render();
    });
    document.getElementById("fillDemoBtn")?.addEventListener("click", () => {
      dictationState.input = sentence.practiceSentence;
      render();
    });
    document.getElementById("clearDictationBtn")?.addEventListener("click", () => {
      dictationState.input = "";
      dictationState.result = null;
      render();
    });
    document.getElementById("submitDictationBtn")?.addEventListener("click", () => {
      const val = document.getElementById("dictationInput")?.value || "";
      dictationState.input = val;
      const res = compareSentence(sentence.practiceSentence, val);
      dictationState.result = res;
      if (res.accuracy >= 90 && !masteredList.includes(sentence.id)) {
        masteredList.push(sentence.id);
      }
      // 把漏掉的易错词加入急救本
      const missedNorms = new Set(
        res.tokenResults.filter((t) => !t.ok).map((t) => normalizeWord(t.word))
      );
      sentence.words.forEach((w) => {
        const parts = w.word.toLowerCase().split(/\s+/);
        if (parts.some((p) => missedNorms.has(p)) && !state.weakWords.includes(w.word)) {
          state.weakWords.push(w.word);
        }
      });
      saveState();
      render();
    });

    // 今日闭环勾选
    document.querySelectorAll("[data-check-idx]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.checkIdx);
        if (!checklists[dayObj.id]) checklists[dayObj.id] = [];
        checklists[dayObj.id][idx] = cb.checked;
        saveState();
      });
    });
  }

  // ================= Day 5 总验收 & 套题工坊 =================
  function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // ================= 🔥 全篇速背视图 =================
  function renderSpeedView() {
    const modeData = getActiveModeData();
    const modeKey = getActiveModeKey();
    const masteredList = getModeMastered();
    const maskMode = state.speedMaskMode || "show";

    const chainHtml = modeData.day5Chain.map((p) => `
      <div class="chain-para">
        <strong style="display:block;margin-bottom:8px;color:var(--primary);">${escapeHtml(p.title)}</strong>
        ${p.items.map((item) => {
          const s = getEffectiveSentence(getSentenceById(item.id));
          if (!s) return "";
          const isMastered = masteredList.includes(s.id);
          const revealed = Boolean(state.speedRevealed[s.id]);
          let enBlock = "";
          if (maskMode === "show" || revealed) {
            enBlock = `<div class="speed-en">${renderClickableWords(s.practiceSentence)}</div>`;
          } else if (maskMode === "first") {
            enBlock = `<div class="hint-box speed-hint" data-speed-flip="${s.id}" title="点击揭晓完整英文">${escapeHtml(buildFirstLetterHint(s.practiceSentence))}</div>`;
          } else {
            enBlock = `<button type="button" class="speed-mask-box" data-speed-flip="${s.id}">🙈 已遮盖英文（点击翻看原句）</button>`;
          }
          return `
            <div class="speed-card ${isMastered ? "mastered" : ""}">
              <div class="speed-card-main">
                <div class="speed-zh"><strong>(${item.id})</strong> ${escapeHtml(item.zh)}</div>
                ${enBlock}
              </div>
              <div class="speed-card-actions">
                ${maskMode !== "show" ? `<button type="button" class="chip-btn" data-speed-flip="${s.id}">${revealed ? "遮住" : "翻看"}</button>` : ""}
                ${hasSpeech ? `<button type="button" class="chip-btn" data-speed-speak="${s.id}">🔊</button>` : ""}
                <button type="button" class="chip-btn ${isMastered ? "active" : ""}" data-speed-master="${s.id}">${isMastered ? "✅ 已拿稳" : "标为拿下"}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `).join("");

    return `
      <section class="card day-header-card">
        <div class="day-header-top">
          <div>
            <h2 class="day-title">🔥 全篇速背 · 一屏搞定 ${modeData.totalSentences} 句</h2>
            <span class="day-meta-pill">${modeKey === "simple" ? "保命极简版 · 约 150 词 · 10 分钟通背" : "原版高阶版 · 14 句"}</span>
          </div>
          ${hasSpeech ? `<button type="button" class="btn btn-indigo btn-sm" id="speakAllTemplateBtn">🔊 连读整篇模板</button>` : ""}
        </div>
        <div class="review-tip-box">
          💡 考前最高效背法：先点「只看首字母」看着中文剧情顺一遍，卡住就点单句翻看，最后在下面盲默通关！
        </div>
      </section>

      <section class="card">
        <div class="speed-toolbar">
          <div class="submode-switch" style="margin-bottom:0;">
            <button type="button" class="chip-btn ${maskMode === "show" ? "active" : ""}" data-speed-mask="show">👀 全部显示</button>
            <button type="button" class="chip-btn ${maskMode === "first" ? "active" : ""}" data-speed-mask="first">🪄 只看首字母</button>
            <button type="button" class="chip-btn ${maskMode === "hide" ? "active" : ""}" data-speed-mask="hide">🙈 全部遮盖自测</button>
          </div>
          <div class="timer-bar" style="margin-bottom:0;padding:8px 12px;">
            <span>⏱️ 10 分钟倒计时：</span>
            <span class="timer-display" id="day5TimerDisplay">${formatTimer(day5Timer.remaining)}</span>
            <button type="button" class="btn btn-indigo btn-sm" id="toggleTimerBtn">${day5Timer.running ? "暂停" : "开始"}</button>
            <button type="button" class="btn btn-soft btn-sm" id="resetTimerBtn">重置</button>
          </div>
        </div>

        ${chainHtml}

        <div style="margin-top:16px;">
          <label style="display:block;font-weight:600;margin-bottom:6px;">✍️ 整篇盲默验收区（对照当前 ${modeData.totalSentences} 句模板）：</label>
          <textarea class="textarea-input" id="day5FullInput" style="min-height:140px;" placeholder="看着上面的中文逻辑链，一口气把 ${modeData.totalSentences} 句默写在这里...">${escapeHtml(day5FullInput)}</textarea>
          <div class="step-action-row">
            <button type="button" class="btn btn-primary" id="checkDay5FullBtn">对照 ${modeData.totalSentences} 句标准模板</button>
            <button type="button" class="btn btn-soft btn-sm" id="clearDay5FullBtn">清空</button>
          </div>
          ${day5FullResult ? renderDiffResult(day5FullResult) : ""}
        </div>
      </section>
    `;
  }

  function bindSpeedEvents() {
    document.querySelectorAll("[data-speed-mask]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.speedMaskMode = btn.dataset.speedMask;
        state.speedRevealed = {};
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-speed-flip]").forEach((el) => {
      el.addEventListener("click", () => {
        const sid = Number(el.dataset.speedFlip);
        state.speedRevealed[sid] = !state.speedRevealed[sid];
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-speed-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = getEffectiveSentence(getSentenceById(Number(btn.dataset.speedSpeak)));
        if (s) speakText(s.practiceSentence);
      });
    });

    document.querySelectorAll("[data-speed-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.dataset.speedMaster);
        const list = getModeMastered();
        const idx = list.indexOf(sid);
        if (idx === -1) list.push(sid);
        else list.splice(idx, 1);
        saveState();
        render();
      });
    });

    document.getElementById("speakAllTemplateBtn")?.addEventListener("click", () => {
      const fullText = getActiveModeData().sentences.map((s) => getEffectiveSentence(s).practiceSentence).join(" ");
      speakText(fullText);
    });

    document.getElementById("toggleTimerBtn")?.addEventListener("click", () => {
      if (day5Timer.running) {
        clearInterval(day5Timer.intervalId);
        day5Timer.running = false;
      } else {
        day5Timer.running = true;
        day5Timer.intervalId = setInterval(() => {
          if (day5Timer.remaining > 0) {
            day5Timer.remaining -= 1;
            const el = document.getElementById("day5TimerDisplay");
            if (el) el.textContent = formatTimer(day5Timer.remaining);
          } else {
            clearInterval(day5Timer.intervalId);
            day5Timer.running = false;
          }
        }, 1000);
      }
      render();
    });

    document.getElementById("resetTimerBtn")?.addEventListener("click", () => {
      clearInterval(day5Timer.intervalId);
      day5Timer.running = false;
      day5Timer.remaining = 600;
      render();
    });

    document.getElementById("checkDay5FullBtn")?.addEventListener("click", () => {
      const val = document.getElementById("day5FullInput")?.value || "";
      day5FullInput = val;
      const fullTemplate = getActiveModeData().sentences.map((s) => getEffectiveSentence(s).practiceSentence).join(" ");
      day5FullResult = compareSentence(fullTemplate, val);
      render();
    });

    document.getElementById("clearDay5FullBtn")?.addEventListener("click", () => {
      day5FullInput = "";
      day5FullResult = null;
      render();
    });
  }

  // ================= ✍️ 中文默写视图 =================
  function countWordsSimple(text) {
    const m = String(text || "").trim().match(/[A-Za-z0-9'-]+/g);
    return m ? m.length : 0;
  }

  function checkRoundAndSyncMastered(sentences, sess) {
    const masteredList = getModeMastered();
    sentences.forEach((s) => {
      const res = sess.results[s.id];
      if (res && res.accuracy >= 90 && !masteredList.includes(s.id)) {
        masteredList.push(s.id);
      }
    });
    const allPassed = sentences.length > 0 && sentences.every((s) => (sess.results[s.id]?.accuracy || 0) >= 90);
    if (allPassed && !sess.roundCounted) {
      incrementDictateRounds();
      sess.roundCounted = true;
    }
  }

  function renderDictateView() {
    const modeData = getActiveModeData();
    const modeKey = getActiveModeKey();
    const sentences = modeData.sentences.map((s) => getEffectiveSentence(s));
    const sess = getDictateSession();
    const dMode = state.dictateMode === "full" ? "full" : "sentence";
    const passedCount = sentences.filter((s) => (sess.results[s.id]?.accuracy || 0) >= 90).length;
    const rounds = getDictateRounds();

    let bodyHtml = "";
    if (dMode === "sentence") {
      const onlyMissed = Boolean(state.dictateOnlyMissed);
      const visibleParaBlocks = modeData.day5Chain.map((p) => {
        const items = p.items.filter((item) => {
          if (!onlyMissed) return true;
          return (sess.results[item.id]?.accuracy || 0) < 90;
        });
        if (items.length === 0) return "";
        const itemsHtml = items.map((item) => {
          const s = getEffectiveSentence(getSentenceById(item.id));
          if (!s) return "";
          const res = sess.results[s.id];
          const passed = res && res.accuracy >= 90;
          const badgeHtml = res
            ? `<span class="dictate-status-badge ${passed ? "passed" : "retry"}">${passed ? `✅ 已过关 ${res.accuracy}%` : `差一点 ${res.accuracy}%`}</span>`
            : `<span class="dictate-status-badge pending">待默写</span>`;
          const val = sess.inputs[s.id] || "";
          const showHint = Boolean(sess.hints[s.id]);
          const showAnswer = Boolean(sess.answers[s.id]);
          return `
            <div class="dictate-item ${passed ? "passed" : ""}">
              <div class="dictate-item-head">
                <span class="dictate-num">第 ${s.id} 句</span>
                ${badgeHtml}
              </div>
              <div class="dictate-zh">${escapeHtml(s.chinese)}</div>
              ${showHint ? `<div class="hint-box" style="margin-bottom:8px;">${escapeHtml(buildFirstLetterHint(s.practiceSentence))}</div>` : ""}
              ${showAnswer ? `<div class="dictate-answer-box">${renderClickableWords(s.practiceSentence)}</div>` : ""}
              <textarea class="textarea-input dictate-textarea" data-dictate-input="${s.id}" rows="2" placeholder="看着中文默写英文句子...（Ctrl+Enter 快速批改）">${escapeHtml(val)}</textarea>
              <div class="step-action-row" style="margin-top:8px;">
                <button type="button" class="btn btn-primary btn-sm" data-dictate-check="${s.id}">检查本句</button>
                <button type="button" class="btn btn-soft btn-sm" data-dictate-hint="${s.id}">${showHint ? "🙈 隐藏首字母" : "🪄 首字母提示"}</button>
                <button type="button" class="btn btn-soft btn-sm" data-dictate-answer="${s.id}">${showAnswer ? "🙈 隐藏答案" : "👀 看答案"}</button>
                ${hasSpeech ? `<button type="button" class="btn btn-soft btn-sm" data-dictate-speak="${s.id}">🔊 听读音</button>` : ""}
              </div>
              ${res ? renderDiffResult(res) : ""}
            </div>
          `;
        }).join("");

        return `
          <div class="chain-para">
            <strong style="display:block;margin-bottom:10px;color:var(--primary);">${escapeHtml(p.title)}</strong>
            ${itemsHtml}
          </div>
        `;
      }).join("");

      const allCleared = onlyMissed && passedCount === sentences.length && sentences.length > 0;
      bodyHtml = `
        <section class="card">
          <div class="dictate-toolbar">
            <button type="button" class="btn btn-primary btn-sm" id="dictateCheckAllBtn">✅ 一键全部批改</button>
            <button type="button" class="chip-btn ${onlyMissed ? "active" : ""}" id="dictateToggleMissedBtn">🎯 只练没过关的 (${sentences.length - passedCount})</button>
            <button type="button" class="btn btn-soft btn-sm" id="dictateNewRoundBtn">🔄 清空开启新一轮</button>
          </div>
          ${allCleared ? `
            <div class="feedback-banner feedback-ok" style="margin-top:12px;">
              🎉 本轮全部 ${sentences.length} 句已过关！点击「🔄 清空开启新一轮」再盲默巩固一遍，考场稳稳默出来。
            </div>
          ` : visibleParaBlocks}
        </section>
      `;
    } else {
      const fullTemplate = sentences.map((s) => s.practiceSentence).join(" ");
      const wc = countWordsSimple(sess.fullInput);
      const outlineHtml = modeData.day5Chain.map((p) => `
        <div class="dictate-outline-para">
          <div class="dictate-outline-title">${escapeHtml(p.title)}</div>
          ${p.items.map((item) => {
            const s = getEffectiveSentence(getSentenceById(item.id));
            return s ? `<div class="dictate-outline-line"><strong>(${s.id})</strong> ${escapeHtml(s.chinese)}</div>` : "";
          }).join("")}
        </div>
      `).join("");

      bodyHtml = `
        <section class="card">
          <div class="dictate-outline-card">
            <div style="font-weight:700;margin-bottom:8px;color:var(--text);">📋 纯中文提纲（按 4 段考场顺序）</div>
            ${outlineHtml}
          </div>

          <div class="step-action-row" style="margin-top:12px;margin-bottom:10px;">
            <button type="button" class="btn btn-soft btn-sm" id="dictateFullHintBtn">${sess.fullHint ? "🙈 隐藏首字母全文" : "🪄 首字母全文拐杖"}</button>
            <button type="button" class="btn btn-soft btn-sm" id="dictateFullAnswerBtn">${sess.fullAnswer ? "🙈 隐藏英文范文" : "👀 对照完整英文范文"}</button>
          </div>

          ${sess.fullHint ? `<div class="hint-box" style="margin-bottom:10px;">${escapeHtml(buildFirstLetterHint(fullTemplate))}</div>` : ""}
          ${sess.fullAnswer ? `<div class="dictate-answer-box" style="margin-bottom:10px;">${renderClickableWords(fullTemplate)}</div>` : ""}

          <div class="dictate-full-meta">
            <label for="dictateFullInput" style="font-weight:700;">✍️ 整篇考场盲默区：</label>
            <span class="word-count-badge ${wc >= 120 ? "wc-good" : wc >= 80 ? "wc-warn" : "wc-low"}" id="dictateWordCount">当前已写：${wc} 词</span>
          </div>
          <textarea class="textarea-input" id="dictateFullInput" style="min-height:190px;margin-top:8px;" placeholder="看着上方纯中文提纲，一口气把整篇作文默写在这里...">${escapeHtml(sess.fullInput)}</textarea>

          <div class="step-action-row">
            <button type="button" class="btn btn-primary" id="dictateFullCheckBtn">✅ 检查整篇默写</button>
            <button type="button" class="btn btn-soft btn-sm" id="dictateFullClearBtn">🔄 清空重写</button>
          </div>
          ${sess.fullResult ? renderDiffResult(sess.fullResult) : ""}
        </section>
      `;
    }

    return `
      <section class="card day-header-card">
        <div class="day-header-top">
          <div>
            <h2 class="day-title">✍️ 中文默写 · 考前盲默刷题</h2>
            <span class="day-meta-pill">${modeKey === "simple" ? "保命极简版 · 9 句冲刺" : "原版高阶版 · 14 句冲刺"}</span>
          </div>
          <div class="dictate-stats-pills">
            <span class="dictate-stat-pill">本轮过关：<strong>${passedCount} / ${sentences.length}</strong> 句</span>
            <span class="dictate-stat-pill">已完成整轮：<strong>${rounds}</strong> 轮</span>
          </div>
        </div>
        <div class="submode-switch" style="margin-top:12px;margin-bottom:0;">
          <button type="button" class="chip-btn ${dMode === "sentence" ? "active" : ""}" data-dictate-mode="sentence">📝 逐句看中默写</button>
          <button type="button" class="chip-btn ${dMode === "full" ? "active" : ""}" data-dictate-mode="full">📄 整篇考场盲默</button>
        </div>
      </section>
      ${bodyHtml}
    `;
  }

  function bindDictateEvents() {
    const modeData = getActiveModeData();
    const sentences = modeData.sentences.map((s) => getEffectiveSentence(s));
    const sess = getDictateSession();

    document.querySelectorAll("[data-dictate-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dictateMode = btn.dataset.dictateMode;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-dictate-input]").forEach((ta) => {
      const id = Number(ta.dataset.dictateInput);
      ta.addEventListener("input", () => {
        sess.inputs[id] = ta.value;
      });
      ta.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          const s = sentences.find((x) => x.id === id);
          if (!s) return;
          sess.inputs[id] = ta.value;
          sess.results[id] = compareSentence(s.practiceSentence, ta.value);
          checkRoundAndSyncMastered(sentences, sess);
          saveState();
          render();
        }
      });
    });

    document.querySelectorAll("[data-dictate-check]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.dictateCheck);
        const s = sentences.find((x) => x.id === id);
        if (!s) return;
        const ta = document.querySelector(`[data-dictate-input="${id}"]`);
        const val = ta ? ta.value : (sess.inputs[id] || "");
        sess.inputs[id] = val;
        sess.results[id] = compareSentence(s.practiceSentence, val);
        checkRoundAndSyncMastered(sentences, sess);
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-dictate-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.dictateHint);
        sess.hints[id] = !sess.hints[id];
        render();
      });
    });

    document.querySelectorAll("[data-dictate-answer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.dictateAnswer);
        sess.answers[id] = !sess.answers[id];
        render();
      });
    });

    document.querySelectorAll("[data-dictate-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.dictateSpeak);
        const s = sentences.find((x) => x.id === id);
        if (s) speakText(s.practiceSentence);
      });
    });

    document.getElementById("dictateCheckAllBtn")?.addEventListener("click", () => {
      sentences.forEach((s) => {
        const ta = document.querySelector(`[data-dictate-input="${s.id}"]`);
        const val = ta ? ta.value : (sess.inputs[s.id] || "");
        sess.inputs[s.id] = val;
        sess.results[s.id] = compareSentence(s.practiceSentence, val);
      });
      checkRoundAndSyncMastered(sentences, sess);
      saveState();
      render();
    });

    document.getElementById("dictateToggleMissedBtn")?.addEventListener("click", () => {
      state.dictateOnlyMissed = !state.dictateOnlyMissed;
      saveState();
      render();
    });

    document.getElementById("dictateNewRoundBtn")?.addEventListener("click", () => {
      sess.inputs = {};
      sess.results = {};
      sess.hints = {};
      sess.answers = {};
      sess.roundCounted = false;
      state.dictateOnlyMissed = false;
      saveState();
      render();
    });

    const fullTa = document.getElementById("dictateFullInput");
    if (fullTa) {
      fullTa.addEventListener("input", () => {
        sess.fullInput = fullTa.value;
        const wc = countWordsSimple(fullTa.value);
        const wcEl = document.getElementById("dictateWordCount");
        if (wcEl) {
          wcEl.textContent = `当前已写：${wc} 词`;
          wcEl.className = `word-count-badge ${wc >= 120 ? "wc-good" : wc >= 80 ? "wc-warn" : "wc-low"}`;
        }
      });
    }

    document.getElementById("dictateFullHintBtn")?.addEventListener("click", () => {
      sess.fullHint = !sess.fullHint;
      render();
    });

    document.getElementById("dictateFullAnswerBtn")?.addEventListener("click", () => {
      sess.fullAnswer = !sess.fullAnswer;
      render();
    });

    document.getElementById("dictateFullCheckBtn")?.addEventListener("click", () => {
      const val = document.getElementById("dictateFullInput")?.value || sess.fullInput || "";
      sess.fullInput = val;
      const fullTemplate = sentences.map((s) => s.practiceSentence).join(" ");
      sess.fullResult = compareSentence(fullTemplate, val);
      if (sess.fullResult.accuracy >= 90 && !sess.roundCounted) {
        incrementDictateRounds();
        sess.roundCounted = true;
      }
      saveState();
      render();
    });

    document.getElementById("dictateFullClearBtn")?.addEventListener("click", () => {
      sess.fullInput = "";
      sess.fullResult = null;
      sess.roundCounted = false;
      render();
    });
  }

  // ================= 🎯 套题实战视图 =================
  function getActiveApplyTopic() {
    return APPLY_DATA.topics.find((t) => t.id === state.applyTopicId) || APPLY_DATA.topics[0];
  }

  function getApplySlotValues(topic) {
    const saved = state.applyInputs[topic.id] || {};
    return {
      topic: saved.topic ?? topic.slots.topic,
      benefit: saved.benefit ?? topic.slots.benefit,
      problem: saved.problem ?? topic.slots.problem,
      authority: saved.authority ?? topic.slots.authority,
      action: saved.action ?? topic.slots.action
    };
  }

  function buildAppliedEssayParagraphs(topic, vals, modeKey) {
    const t = vals.topic.trim() || topic.slots.topic;
    const b = vals.benefit.trim() || topic.slots.benefit;
    const p = vals.problem.trim() || topic.slots.problem;
    const a = vals.authority.trim() || topic.slots.authority;
    const act = vals.action.trim() || topic.slots.action;
    const obj = topic.slots.stdObject || "this practice";
    const closing = topic.slots.stdClosing || "solve problems and face the future";

    if (modeKey === "simple") {
      return [
        [
          { t: "With the rapid development of society, the issue of " },
          { t: t, blank: true },
          { t: " has become increasingly important. It is natural for us to think about its advantages and disadvantages." }
        ],
        [
          { t: "On the one hand, there is no doubt that it brings many benefits. For example, it helps people " },
          { t: b, blank: true },
          { t: " and live a better life. On the other hand, some people hold the opposite view and worry about its bad effects. For example, it may " },
          { t: p, blank: true },
          { t: " in our daily life." }
        ],
        [
          { t: "Therefore, we should take active measures to deal with this issue. " },
          { t: a, blank: true },
          { t: " should make clear rules, and we should also " },
          { t: act, blank: true },
          { t: "." }
        ],
        [
          { t: "In short, we should make good use of its advantages and avoid its disadvantages." }
        ]
      ];
    }

    return [
      [
        { t: "With the rapid development of society, " },
        { t: t, blank: true },
        { t: " has become increasingly important for people. It's quite natural for us to ponder the pros and cons of this practice. The following reasons can account for my perspective on this matter." }
      ],
      [
        { t: "First of all, there is no doubt that this practice is beneficial. Based on big data, most people think it has many advantages. For example, it will help people " },
        { t: b, blank: true },
        { t: ", making our life better and more meaningful. On the other hand, some people hold the opposite view. They insist that this practice will have negative impacts in the long run. For example, it may " },
        { t: p, blank: true },
        { t: "." }
      ],
      [
        { t: "In addition, we should take proactive and effective measures in response to this issue. On one hand, " },
        { t: a, blank: true },
        { t: " should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance. On the other hand, we can also encourage more people to " },
        { t: act, blank: true },
        { t: ", thereby fully leveraging the positive role of " },
        { t: obj, blank: true },
        { t: "." }
      ],
      [
        { t: "Last but not least, " },
        { t: obj, blank: true },
        { t: " is just like a window opening a new world for us, through which we can better " },
        { t: closing, blank: true },
        { t: ". Of course, everything has two sides, so we should treat this issue in a rational and dialectical way." }
      ]
    ];
  }

  function countEnglishWords(paragraphs) {
    const text = paragraphs.map((para) => para.map((seg) => seg.t).join("")).join(" ");
    const matches = text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    return matches ? matches.length : 0;
  }

  function renderApplyEssayPreview(topic) {
    const vals = getApplySlotValues(topic);
    const modeKey = getActiveModeKey();
    const paragraphs = buildAppliedEssayParagraphs(topic, vals, modeKey);
    const wordCount = countEnglishWords(paragraphs);
    const isGolden = wordCount >= 120 && wordCount <= 180;
    const badgeClass = isGolden ? "wc-good" : (wordCount > 180 ? "wc-warn" : "wc-low");
    const badgeMsg = isGolden
      ? `✅ ${wordCount} 词（四级 120–180 黄金字数区间）`
      : (wordCount > 180 ? `⚠️ ${wordCount} 词（偏长，考场注意书写速度）` : `📝 ${wordCount} 词（可稍微加长好处/坏处短语）`);

    const html = paragraphs.map((para) => `
      <p>${para.map((seg) => {
        if (!seg.blank) return renderClickableWords(seg.t);
        if (state.applyHideBlanks) {
          return `<span class="essay-blank hidden-blank" data-raw-blank="${escapeHtml(seg.t)}" title="点击揭晓">${escapeHtml(seg.t)}</span>`;
        }
        return `<span class="essay-blank">${renderClickableWords(seg.t)}</span>`;
      }).join("")}</p>
    `).join("");

    return { html, wordCount, badgeClass, badgeMsg, plainText: paragraphs.map((p) => p.map((s) => s.t).join("")).join("\n\n") };
  }

  function renderApplyView() {
    const topic = getActiveApplyTopic();
    const vals = getApplySlotValues(topic);
    const preview = renderApplyEssayPreview(topic);

    const slotMeta = [
      { key: "topic", label: "1. 主题词（抄题目里的动作/话题）", placeholder: "如 using AI tools to assist study" },
      { key: "benefit", label: "2. 好处短语（helps people ...）", placeholder: "如 save time and learn more efficiently" },
      { key: "problem", label: "3. 坏处短语（it may ...）", placeholder: "如 cause some problems" },
      { key: "authority", label: "4. 管理主体（谁来管）", placeholder: "如 Schools and teachers" },
      { key: "action", label: "5. 个人行动（we should also ...）", placeholder: "如 use it wisely" }
    ];

    return `
      <section class="card day-header-card">
        <h2 class="day-title">🎯 考场套题实战 · 10 秒拆题直接套</h2>
        <div class="apply-steps-grid">
          ${APPLY_DATA.stepsGuide.map((g) => `
            <div class="apply-step-box">
              <span class="apply-step-tag">${escapeHtml(g.step)}</span>
              <strong>${escapeHtml(g.title)}</strong>
              <p>${escapeHtml(g.desc)}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="card">
        <div class="topic-tabs">
          ${APPLY_DATA.topics.map((t) => `
            <button type="button" class="chip-btn ${t.id === topic.id ? "active" : ""}" data-apply-topic="${t.id}">
              ${escapeHtml(t.title)}
            </button>
          `).join("")}
        </div>

        <div class="prompt-banner">
          <div class="prompt-en"><strong>真题题目：</strong>${escapeHtml(topic.prompt)}</div>
          <div class="prompt-tip">💡 审题技巧：${escapeHtml(topic.examTip)}</div>
        </div>

        <div class="apply-slots-grid">
          ${slotMeta.map((m) => `
            <div class="field-group">
              <label>${escapeHtml(m.label)}</label>
              <input type="text" class="text-input" data-apply-input="${m.key}" value="${escapeHtml(vals[m.key])}" placeholder="${escapeHtml(m.placeholder)}" />
              <div class="slot-chips">
                ${(topic.options[m.key] || []).map((opt) => `
                  <button type="button" class="slot-chip" data-fill-slot="${m.key}" data-fill-val="${escapeHtml(opt.text)}">
                    + ${escapeHtml(opt.text)}（${escapeHtml(opt.zh)}）
                  </button>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <details class="phrase-bank-details">
          <summary>🧰 考场想不出短语？点开「万能急救积木库」（点一下直接填入上方对应空格）</summary>
          <div class="phrase-bank-grid">
            ${APPLY_DATA.phraseBank.map((group) => `
              <div class="phrase-bank-group">
                <strong>${escapeHtml(group.label)}</strong>
                <div class="slot-chips">
                  ${group.items.map((item) => `
                    <button type="button" class="slot-chip" data-fill-slot="${group.slot}" data-fill-val="${escapeHtml(item.text)}">
                      ${escapeHtml(item.text)}（${escapeHtml(item.zh)}）
                    </button>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </details>
      </section>

      <section class="card">
        <div class="apply-preview-head">
          <div>
            <h3 style="margin:0;font-size:17px;">📄 套题生成结果（黑色 = 你背的模板，蓝色 = 考场替换）</h3>
            <span class="word-count-badge ${preview.badgeClass}" id="applyWordCountBadge">${preview.badgeMsg}</span>
          </div>
          <div class="step-action-row" style="margin-top:0;">
            <button type="button" class="btn btn-indigo btn-sm" id="toggleHandwritingBtn">
              ${state.applyHandwriting !== false ? "🖨️ 切回印刷体" : "✍️ 手写答题卡"}
            </button>
            <button type="button" class="btn btn-amber btn-sm" id="toggleApplyBlanksBtn">
              ${state.applyHideBlanks ? "👀 显示蓝字" : "🙈 隐藏蓝字自测"}
            </button>
            ${hasSpeech ? `<button type="button" class="btn btn-soft btn-sm" id="speakApplyEssayBtn">🔊 听读整篇</button>` : ""}
            <button type="button" class="btn btn-soft btn-sm" id="copyApplyEssayBtn">📋 复制范文</button>
            <button type="button" class="btn btn-soft btn-sm" id="resetApplyTopicBtn">↺ 恢复默认</button>
          </div>
        </div>
        ${state.applyHandwriting !== false ? `<div class="handwriting-header">✍️ 四级答题卡手写范文示范（首行缩进 4 格 · 工整不连笔 · 蓝字为替换处）</div>` : ""}
        <div class="essay-body apply-essay-box ${state.applyHandwriting !== false ? "handwriting-sheet" : ""}" id="applyEssayOutput">
          ${preview.html}
        </div>
      </section>
    `;
  }

  function refreshApplyPreviewOnly() {
    const topic = getActiveApplyTopic();
    const preview = renderApplyEssayPreview(topic);
    const out = document.getElementById("applyEssayOutput");
    const badge = document.getElementById("applyWordCountBadge");
    if (out) out.innerHTML = preview.html;
    if (badge) {
      badge.className = `word-count-badge ${preview.badgeClass}`;
      badge.textContent = preview.badgeMsg;
    }
    document.querySelectorAll("#applyEssayOutput .essay-blank.hidden-blank").forEach((el) => {
      el.addEventListener("click", () => {
        el.classList.remove("hidden-blank");
        const raw = el.dataset.rawBlank || el.textContent;
        el.innerHTML = renderClickableWords(raw);
      });
    });
  }

  function bindApplyEvents() {
    const topic = getActiveApplyTopic();

    document.querySelectorAll("[data-apply-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        state.applyTopicId = btn.dataset.applyTopic;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-apply-input]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const key = inp.dataset.applyInput;
        if (!state.applyInputs[topic.id]) state.applyInputs[topic.id] = {};
        state.applyInputs[topic.id][key] = inp.value;
        saveState();
        refreshApplyPreviewOnly();
      });
    });

    document.querySelectorAll("[data-fill-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.fillSlot;
        const val = btn.dataset.fillVal;
        if (!state.applyInputs[topic.id]) state.applyInputs[topic.id] = {};
        state.applyInputs[topic.id][key] = val;
        const inp = document.querySelector(`[data-apply-input="${key}"]`);
        if (inp) inp.value = val;
        saveState();
        refreshApplyPreviewOnly();
      });
    });

    document.getElementById("toggleHandwritingBtn")?.addEventListener("click", () => {
      state.applyHandwriting = !(state.applyHandwriting !== false);
      saveState();
      render();
    });

    document.getElementById("toggleApplyBlanksBtn")?.addEventListener("click", () => {
      state.applyHideBlanks = !state.applyHideBlanks;
      saveState();
      render();
    });

    document.querySelectorAll("#applyEssayOutput .essay-blank.hidden-blank").forEach((el) => {
      el.addEventListener("click", () => {
        el.classList.remove("hidden-blank");
        const raw = el.dataset.rawBlank || el.textContent;
        el.innerHTML = renderClickableWords(raw);
      });
    });

    document.getElementById("speakApplyEssayBtn")?.addEventListener("click", () => {
      const preview = renderApplyEssayPreview(topic);
      speakText(preview.plainText);
    });

    document.getElementById("copyApplyEssayBtn")?.addEventListener("click", () => {
      const preview = renderApplyEssayPreview(topic);
      navigator.clipboard?.writeText(preview.plainText);
      const btn = document.getElementById("copyApplyEssayBtn");
      if (btn) btn.textContent = "✅ 已复制";
    });

    document.getElementById("resetApplyTopicBtn")?.addEventListener("click", () => {
      delete state.applyInputs[topic.id];
      saveState();
      render();
    });
  }

  // ================= 错词急救模式 =================
  function findWordMeta(wordStr) {
    for (const s of getActiveModeData().sentences) {
      const found = s.words.find((w) => w.word === wordStr);
      if (found) return found;
    }
    return { word: wordStr, syllables: wordStr, tip: "重点拼写词" };
  }

  function renderRescueView() {
    const modeData = getActiveModeData();
    const masteredList = getModeMastered();
    const unmastered = modeData.sentences.filter((s) => !masteredList.includes(s.id));
    const weakList = state.weakWords.map(findWordMeta);

    return `
      <section class="card day-header-card">
        <h2 class="day-title">🚑 考前 3 分钟 · 薄弱点急救站</h2>
        <div class="review-tip-box">
          只刷你还没稳固的句子和曾经拼错过的单词，答对一个就消掉一个，不浪费一秒钟！
        </div>
      </section>

      <section class="card">
        <h3 style="margin-top:0;">1️⃣ 错词急救本（当前 ${weakList.length} 个）</h3>
        ${weakList.length === 0
          ? `<p class="feedback-banner feedback-ok">🎉 目前没有遗留错词！去 Day 1–4 的「易错词扫雷」或「看中默写」测试一下，有错会自动收集到这里。</p>`
          : `<div class="words-list">
              ${weakList.map((w) => {
                const meta = lookupWord(w.word);
                const firstChar = w.word[0] || "";
                const maskHint = `${firstChar}${"_".repeat(Math.max(1, w.word.length - 1))}（共 ${w.word.length} 字母）`;
                const safeHomo = meta && meta.homophone
                  ? meta.homophone.replace(new RegExp(w.word, "gi"), "***")
                  : "";
                return `
                <div class="word-card">
                  <div>
                    <div class="word-card-head">
                      <span class="word-syllable">${escapeHtml(maskHint)}</span>
                      ${meta && meta.zh ? `<span class="word-card-zh">${escapeHtml(meta.zh)}</span>` : ""}
                    </div>
                    ${safeHomo ? `<div class="word-card-homo">🔥 ${escapeHtml(safeHomo)}</div>` : ""}
                    <p class="word-tip">🧩 ${escapeHtml(w.tip)}</p>
                  </div>
                  <div class="spelling-input-row" style="margin-top:4px;">
                    <input type="text" class="text-input" style="min-width:120px;padding:6px 10px;" data-rescue-input="${escapeHtml(w.word)}" value="${escapeHtml(rescueWordInput[w.word] || "")}" placeholder="拼写并回车" />
                    <button type="button" class="btn btn-primary btn-sm" data-rescue-check="${escapeHtml(w.word)}">过关</button>
                    <button type="button" class="btn btn-indigo btn-sm" data-open-word="${escapeHtml(w.word)}">💡 偷看秒记</button>
                  </div>
                  ${rescueWordFeedback[w.word] ? `<div style="font-size:13px;color:var(--warn-text);">${rescueWordFeedback[w.word]}</div>` : ""}
                </div>
              `;
              }).join("")}
            </div>`}
      </section>

      <section class="card">
        <h3 style="margin-top:0;">2️⃣ 待稳固句子（当前 ${unmastered.length} / ${modeData.totalSentences} 句）</h3>
        ${unmastered.length === 0
          ? `<p class="feedback-banner feedback-ok">🏆 全部 ${modeData.totalSentences} 句都已经标为「已稳稳拿下」了！去「🎯 套题实战」练一遍真题吧！</p>`
          : unmastered.map((s) => `
              <div class="chain-sentence-row">
                <div>
                  <strong>第 ${s.id} 句（Day ${s.day}）</strong>：${escapeHtml(s.chinese)}
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-jump-sentence="${s.id}" data-jump-day="day${s.day}">去攻克这句 →</button>
              </div>
            `).join("")}
      </section>
    `;
  }

  function bindRescueEvents() {
    document.querySelectorAll("[data-jump-sentence]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const day = btn.dataset.jumpDay;
        const sid = Number(btn.dataset.jumpSentence);
        state.view = day;
        getModeSelectedByDay()[day] = sid;
        state.activeStep = 1;
        saveState();
        render();
      });
    });

    document.querySelectorAll("[data-rescue-input]").forEach((inp) => {
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const target = inp.dataset.rescueInput;
          document.querySelector(`[data-rescue-check="${CSS.escape(target)}"]`)?.click();
        }
      });
    });

    document.querySelectorAll("[data-rescue-check]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.rescueCheck;
        const input = document.querySelector(`[data-rescue-input="${CSS.escape(target)}"]`);
        const val = (input?.value || "").trim().toLowerCase();
        rescueWordInput[target] = val;
        if (val === target.toLowerCase()) {
          state.weakWords = state.weakWords.filter((w) => w !== target);
          if (!state.masteredWords.includes(target)) state.masteredWords.push(target);
          delete rescueWordFeedback[target];
          saveState();
          render();
        } else {
          rescueWordFeedback[target] = `正确拼写是：${target}`;
          render();
        }
      });
    });
  }

  // ================= 单词秒记急救卡弹窗 =================
  function renderWordModal() {
    const modal = document.getElementById("wordMemoryModal");
    if (!modal) return;
    if (!wordModalState.open || !wordModalState.data) {
      modal.classList.add("hidden");
      return;
    }

    const d = wordModalState.data;
    modal.classList.remove("hidden");

    const titleEl = document.getElementById("wmWordTitle");
    const sylEl = document.getElementById("wmSyllables");
    if (titleEl) {
      titleEl.textContent = d.word;
      titleEl.classList.toggle("word-masked", wordModalState.masked);
    }
    if (sylEl) {
      const parts = String(d.syllables || d.word).split(/\s*·\s*/).filter(Boolean);
      sylEl.innerHTML = parts.map((p) => `<span class="syllable-chip">${escapeHtml(p)}</span>`).join("");
      sylEl.classList.toggle("word-masked", wordModalState.masked);
    }

    const phoneticEl = document.getElementById("wmPhonetic");
    if (phoneticEl) phoneticEl.textContent = d.phonetic || "";
    const zhEl = document.getElementById("wmZh");
    if (zhEl) zhEl.textContent = d.zh || "";
    const homoEl = document.getElementById("wmHomophone");
    if (homoEl) homoEl.textContent = d.homophone || "";
    const breakEl = document.getElementById("wmBreakdown");
    if (breakEl) breakEl.textContent = d.breakdown || "";
    const trapEl = document.getElementById("wmTrap");
    if (trapEl) trapEl.textContent = d.trap || "";

    const backupWrap = document.getElementById("wmBackupWrap");
    const backupEl = document.getElementById("wmBackup");
    if (backupWrap && backupEl) {
      if (d.backup) {
        backupWrap.style.display = "block";
        backupEl.textContent = d.backup;
      } else {
        backupWrap.style.display = "none";
      }
    }

    const weakBtn = document.getElementById("wmToggleWeakBtn");
    if (weakBtn) {
      const isWeak = state.weakWords.some((x) => x.toLowerCase() === d.word.toLowerCase());
      weakBtn.textContent = isWeak ? "✅ 已在急救本（点击移出）" : "⭐ 加入错词急救本";
    }

    const maskBtn = document.getElementById("wmToggleMaskBtn");
    if (maskBtn) {
      maskBtn.textContent = wordModalState.masked ? "👀 取消遮挡看原词" : "🙈 遮住原词盲拼";
    }

    const spellInput = document.getElementById("wmSpellInput");
    if (spellInput) {
      spellInput.value = wordModalState.spellInput;
    }

    const fbEl = document.getElementById("wmSpellFeedback");
    if (fbEl) {
      fbEl.innerHTML = wordModalState.feedback
        ? `<div class="feedback-banner ${wordModalState.feedback.ok ? "feedback-ok" : "feedback-gentle"}">${wordModalState.feedback.msg}</div>`
        : "";
    }
  }

  function openWordModal(rawWord) {
    const info = lookupWord(rawWord);
    if (!info) return;
    wordModalState = {
      open: true,
      data: info,
      masked: false,
      spellInput: "",
      feedback: null
    };
    renderWordModal();
    if (hasSpeech) {
      speakText(info.word);
    }
  }

  function closeWordModal() {
    wordModalState.open = false;
    renderWordModal();
  }

  function initWordModalEvents() {
    const modal = document.getElementById("wordMemoryModal");
    if (!modal) return;

    document.getElementById("closeWordModalBtn")?.addEventListener("click", closeWordModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeWordModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && wordModalState.open) closeWordModal();
    });

    const speakWithRate = (r) => {
      if (!hasSpeech || !wordModalState.data) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(wordModalState.data.word);
      utter.lang = state.accent;
      utter.rate = r;
      window.speechSynthesis.speak(utter);
    };
    document.getElementById("wmSpeakSlowBtn")?.addEventListener("click", () => speakWithRate(0.68));
    document.getElementById("wmSpeakNormalBtn")?.addEventListener("click", () => speakWithRate(1.0));

    document.getElementById("wmToggleWeakBtn")?.addEventListener("click", () => {
      if (!wordModalState.data) return;
      const target = wordModalState.data.word;
      const idx = state.weakWords.findIndex((x) => x.toLowerCase() === target.toLowerCase());
      if (idx === -1) state.weakWords.push(target);
      else state.weakWords.splice(idx, 1);
      saveState();
      updateHeaderStats();
      renderWordModal();
      if (state.view === "rescue") render();
    });

    document.getElementById("wmToggleMaskBtn")?.addEventListener("click", () => {
      wordModalState.masked = !wordModalState.masked;
      wordModalState.spellInput = document.getElementById("wmSpellInput")?.value || "";
      renderWordModal();
      if (wordModalState.masked) {
        document.getElementById("wmSpellInput")?.focus();
      }
    });

    const checkWmSpell = () => {
      if (!wordModalState.data) return;
      const inputEl = document.getElementById("wmSpellInput");
      const val = (inputEl?.value || "").trim().toLowerCase();
      wordModalState.spellInput = inputEl?.value || "";
      if (!val) return;
      const target = wordModalState.data.word.toLowerCase();
      if (val === target) {
        if (!state.masteredWords.includes(wordModalState.data.word)) {
          state.masteredWords.push(wordModalState.data.word);
        }
        state.weakWords = state.weakWords.filter((x) => x.toLowerCase() !== target);
        wordModalState.masked = false;
        wordModalState.feedback = {
          ok: true,
          msg: `🎉 一遍过！<b>${escapeHtml(wordModalState.data.word)}</b> 已经刻进肌肉记忆啦！`
        };
      } else {
        if (!state.weakWords.some((x) => x.toLowerCase() === target)) {
          state.weakWords.push(wordModalState.data.word);
        }
        wordModalState.feedback = {
          ok: false,
          msg: `差点就对了～ 正确拼写是 <b>${escapeHtml(wordModalState.data.word)}</b>（${escapeHtml(wordModalState.data.syllables)}），已帮你收进「🚑 错词急救本」。`
        };
      }
      saveState();
      updateHeaderStats();
      renderWordModal();
    };
    document.getElementById("wmCheckSpellBtn")?.addEventListener("click", checkWmSpell);
    document.getElementById("wmSpellInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkWmSpell();
    });

    // 全局点击任意可点单词或 [data-open-word] 打开秒记卡
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-word]");
      if (openBtn) {
        e.stopPropagation();
        openWordModal(openBtn.dataset.openWord);
        return;
      }
      const wordSpan = e.target.closest(".clickable-word");
      if (wordSpan && wordSpan.dataset.word) {
        e.stopPropagation();
        openWordModal(wordSpan.dataset.word);
      }
    });

    // 顶部快捷查词框
    const doQuickLookup = () => {
      const inp = document.getElementById("quickWordInput");
      const val = (inp?.value || "").trim();
      if (!val) return;
      openWordModal(val);
    };
    document.getElementById("quickWordBtn")?.addEventListener("click", doQuickLookup);
    document.getElementById("quickWordInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doQuickLookup();
    });
  }

  // ================= 全局事件 & 深呼吸弹窗 =================
  function switchTemplateMode(newMode) {
    if (state.templateMode === newMode) return;
    stopSpeech();
    state.templateMode = newMode;
    puzzleState = { sentenceId: null, shuffled: [], chosen: [], message: "" };
    clozeState = { sentenceId: null, level: state.clozeLevel, revealed: {} };
    dictationState = { showHint: false, input: "", result: null };
    day5FullResult = null;
    state.speedRevealed = {};
    saveState();
    render();
  }

  function initGlobalEvents() {
    document.getElementById("modeSimpleBtn")?.addEventListener("click", () => switchTemplateMode("simple"));
    document.getElementById("modeStandardBtn")?.addEventListener("click", () => switchTemplateMode("standard"));

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        stopSpeech();
        state.view = tab.dataset.view;
        saveState();
        render();
      });
    });

    let encourageIdx = 0;
    document.getElementById("nextEncourageBtn")?.addEventListener("click", () => {
      encourageIdx = (encourageIdx + 1) % DATA.encouragements.length;
      const el = document.getElementById("encouragementText");
      if (el) el.textContent = DATA.encouragements[encourageIdx];
    });

    // 语音控制
    document.getElementById("accentUsBtn")?.addEventListener("click", () => {
      state.accent = "en-US";
      saveState();
      updateHeaderStats();
    });
    document.getElementById("accentGbBtn")?.addEventListener("click", () => {
      state.accent = "en-GB";
      saveState();
      updateHeaderStats();
    });
    document.getElementById("rateSlowBtn")?.addEventListener("click", () => {
      state.rate = 0.78;
      saveState();
      updateHeaderStats();
    });
    document.getElementById("rateNormalBtn")?.addEventListener("click", () => {
      state.rate = 1.0;
      saveState();
      updateHeaderStats();
    });

    // 重置进度
    document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
      if (window.confirm("确定要清空所有背诵与打卡进度吗？")) {
        localStorage.removeItem(STORAGE_KEY);
        state = structuredClone(defaultState);
        render();
      }
    });

    // 深呼吸弹窗
    const modal = document.getElementById("breathModal");
    const circle = document.getElementById("breathCircle");
    const phaseEl = document.getElementById("breathPhase");
    const timerEl = document.getElementById("breathTimer");
    let breathInterval = null;

    function stopBreath() {
      if (breathInterval) clearInterval(breathInterval);
      breathInterval = null;
      circle?.classList.remove("inhale", "hold", "exhale");
      if (phaseEl) phaseEl.textContent = "准备开始";
      if (timerEl) timerEl.textContent = "10s";
    }

    document.getElementById("openBreathBtn")?.addEventListener("click", () => {
      modal?.classList.remove("hidden");
    });
    document.getElementById("closeBreathBtn")?.addEventListener("click", () => {
      stopBreath();
      modal?.classList.add("hidden");
    });
    document.getElementById("startBreathBtn")?.addEventListener("click", () => {
      stopBreath();
      let sec = 10;
      const step = () => {
        if (sec <= 0) {
          stopBreath();
          if (phaseEl) phaseEl.textContent = "放松完成 💚";
          if (timerEl) timerEl.textContent = "0s";
          return;
        }
        if (timerEl) timerEl.textContent = `${sec}s`;
        circle?.classList.remove("inhale", "hold", "exhale");
        if (sec > 6) {
          if (phaseEl) phaseEl.textContent = "慢慢吸气…";
          circle?.classList.add("inhale");
        } else if (sec > 4) {
          if (phaseEl) phaseEl.textContent = "轻轻屏息…";
          circle?.classList.add("hold");
        } else {
          if (phaseEl) phaseEl.textContent = "缓缓呼气…";
          circle?.classList.add("exhale");
        }
        sec -= 1;
      };
      step();
      breathInterval = setInterval(step, 1000);
    });
  }

  initGlobalEvents();
  initWordModalEvents();
  render();
})();
