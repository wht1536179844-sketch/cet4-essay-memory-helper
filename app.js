(function () {
  "use strict";

  const DATA = window.ESSAY_DATA;
  const STORAGE_KEY = "cet4_essay_helper_v1";

  const defaultState = {
    view: "day1",
    selectedSentenceByDay: { day1: 1, day2: 5, day3: 10, day4: 13 },
    activeStep: 1,
    step3Mode: "puzzle", // "puzzle" | "cloze"
    clozeLevel: 0.3,
    readCounts: {},
    masteredSentences: [],
    masteredWords: [],
    weakWords: [],
    checklists: {},
    selectedPhrases: ["solve problems", "face the future"],
    accent: "en-US",
    rate: 0.78,
    day5Tab: "chain",
    sampleIndex: 0,
    hideBlanks: false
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
      return {
        ...structuredClone(defaultState),
        ...parsed,
        selectedSentenceByDay: {
          ...defaultState.selectedSentenceByDay,
          ...(parsed.selectedSentenceByDay || {})
        }
      };
    } catch (e) {
      return structuredClone(defaultState);
    }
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
    return DATA.sentences.find((s) => s.id === id);
  }

  // 根据第13句的6选2短语动态返回练手句与意群
  function getEffectiveSentence(s) {
    if (s.id !== 13) return s;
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
  function updateHeaderStats() {
    const countEl = document.getElementById("masteredCount");
    const barEl = document.getElementById("overallProgressBar");
    const rescueBadge = document.getElementById("rescueBadge");
    const count = state.masteredSentences.length;
    if (countEl) countEl.textContent = String(count);
    if (barEl) barEl.style.width = `${Math.round((count / 14) * 100)}%`;

    const unmasteredCount = 14 - count;
    const weakCount = state.weakWords.length;
    if (rescueBadge) {
      rescueBadge.textContent = weakCount > 0 || unmasteredCount < 14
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

    if (state.view === "day5") {
      main.innerHTML = renderDay5View();
      bindDay5Events();
      return;
    }

    if (state.view === "rescue") {
      main.innerHTML = renderRescueView();
      bindRescueEvents();
      return;
    }

    const dayObj = DATA.days.find((d) => d.id === state.view) || DATA.days[0];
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
    const selectedId = state.selectedSentenceByDay[dayObj.id] || dayObj.sentenceIds[0];
    const rawSentence = getSentenceById(selectedId) || getSentenceById(dayObj.sentenceIds[0]);
    const sentence = getEffectiveSentence(rawSentence);
    const isMastered = state.masteredSentences.includes(sentence.id);
    const dayMasteredCount = dayObj.sentenceIds.filter((id) => state.masteredSentences.includes(id)).length;
    const allDayDone = dayMasteredCount === dayObj.sentenceIds.length;

    const pillsHtml = dayObj.sentenceIds.map((id) => {
      const s = getSentenceById(id);
      const done = state.masteredSentences.includes(id);
      return `
        <button type="button" class="sentence-pill ${id === sentence.id ? "active" : ""} ${done ? "mastered" : ""}" data-select-sentence="${id}">
          <span class="status-dot">${done ? "✅" : "○"}</span>
          <span>第 ${id} 句 · ${escapeHtml(s.tag.split("·")[0].trim())}</span>
        </button>
      `;
    }).join("");

    const phrasePickerHtml = sentence.id === 13 ? `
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

    const checklistArr = state.checklists[dayObj.id] || [];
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
      const count = state.readCounts[sentence.id] || 0;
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
    const selectedId = state.selectedSentenceByDay[dayObj.id] || dayObj.sentenceIds[0];
    const sentence = getEffectiveSentence(getSentenceById(selectedId));

    document.querySelectorAll("[data-select-sentence]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        state.selectedSentenceByDay[dayObj.id] = Number(btn.dataset.selectSentence);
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
      const idx = state.masteredSentences.indexOf(sentence.id);
      if (idx === -1) state.masteredSentences.push(sentence.id);
      else state.masteredSentences.splice(idx, 1);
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
      state.readCounts[sentence.id] = (state.readCounts[sentence.id] || 0) + 1;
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
      if (res.accuracy >= 90 && !state.masteredSentences.includes(sentence.id)) {
        state.masteredSentences.push(sentence.id);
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
        if (!state.checklists[dayObj.id]) state.checklists[dayObj.id] = [];
        state.checklists[dayObj.id][idx] = cb.checked;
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

  function renderDay5View() {
    const day5 = DATA.days[4];
    const checklistArr = state.checklists.day5 || [];

    let bodyHtml = "";
    if (state.day5Tab === "chain") {
      bodyHtml = `
        <div class="timer-bar">
          <span>⏱️ 10 分钟盲默倒计时：</span>
          <span class="timer-display" id="day5TimerDisplay">${formatTimer(day5Timer.remaining)}</span>
          <button type="button" class="btn btn-indigo btn-sm" id="toggleTimerBtn">${day5Timer.running ? "暂停" : "开始计时"}</button>
          <button type="button" class="btn btn-soft btn-sm" id="resetTimerBtn">重置 10:00</button>
        </div>
        ${DATA.day5Chain.map((p) => `
          <div class="chain-para">
            <strong style="display:block;margin-bottom:6px;color:var(--primary);">${escapeHtml(p.title)}</strong>
            ${p.items.map((item) => {
              const s = getEffectiveSentence(getSentenceById(item.id));
              const rev = day5Revealed[item.id];
              return `
                <div class="chain-sentence-row">
                  <div style="flex:1;min-width:220px;">
                    <span>(${item.id}) ${escapeHtml(item.zh)}</span>
                    ${rev === "hint" ? `<div class="hint-box" style="margin:6px 0 0;">${escapeHtml(buildFirstLetterHint(s.practiceSentence))}</div>` : ""}
                    ${rev === "full" ? `<div style="margin-top:4px;font-weight:600;color:var(--indigo);">${renderClickableWords(s.practiceSentence)}</div>` : ""}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="chip-btn" data-chain-reveal="${item.id}" data-mode="hint">首字母</button>
                    <button type="button" class="chip-btn" data-chain-reveal="${item.id}" data-mode="full">看英文</button>
                    ${hasSpeech ? `<button type="button" class="chip-btn" data-chain-speak="${item.id}">🔊</button>` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `).join("")}

        <div style="margin-top:16px;">
          <label style="display:block;font-weight:600;margin-bottom:6px;">✍️ 整篇盲默区（可直接默写 14 句并核对）：</label>
          <textarea class="textarea-input" id="day5FullInput" style="min-height:150px;" placeholder="看着上面的中文逻辑链，一口气把 14 句默写在这里...">${escapeHtml(day5FullInput)}</textarea>
          <div class="step-action-row">
            <button type="button" class="btn btn-primary" id="checkDay5FullBtn">对照 14 句标准模板</button>
          </div>
          ${day5FullResult ? renderDiffResult(day5FullResult) : ""}
        </div>
      `;
    } else if (state.day5Tab === "samples") {
      const sample = DATA.sampleEssays[state.sampleIndex] || DATA.sampleEssays[0];
      bodyHtml = `
        <div class="step-action-row" style="margin-top:0;margin-bottom:14px;">
          ${DATA.sampleEssays.map((es, i) => `
            <button type="button" class="chip-btn ${i === state.sampleIndex ? "active" : ""}" data-sample-idx="${i}">
              ${escapeHtml(es.title.split("：")[0])}
            </button>
          `).join("")}
          <button type="button" class="btn btn-amber btn-sm" id="toggleBlanksBtn">
            ${state.hideBlanks ? "👀 显示蓝字填空" : "🙈 隐藏蓝字自测"}
          </button>
        </div>
        <div style="padding:10px 14px;background:var(--indigo-soft);border-radius:8px;margin-bottom:14px;">
          <strong>真题题目：</strong>${escapeHtml(sample.prompt)}
          <div style="font-size:13px;color:var(--text-muted);">黑色字 = 你背好的 14 句万能模板；蓝色下划线 = 考场只需自己填的少量内容</div>
        </div>
        <div class="essay-body">
          ${sample.paragraphs.map((para) => `
            <p>${para.map((seg) => {
              if (!seg.blank) return renderClickableWords(seg.t);
              if (state.hideBlanks) {
                return `<span class="essay-blank hidden-blank" data-raw-blank="${escapeHtml(seg.t)}" title="点击揭晓">${escapeHtml(seg.t)}</span>`;
              }
              return `<span class="essay-blank">${renderClickableWords(seg.t)}</span>`;
            }).join("")}</p>
          `).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">
          输入任意四级真题的 6 个核心短语，立刻生成完整 4 段满分结构范文，体会“背 14 句就能套万物”的感觉：
        </p>
        <div class="workshop-grid">
          <div class="field-group">
            <label>1. 开头主题（如 using AI tools to assist learning）</label>
            <input type="text" class="text-input" id="wsTopic" value="using AI tools to assist learning" style="width:100%;" />
          </div>
          <div class="field-group">
            <label>2. 正面好处短语（it will ...）</label>
            <input type="text" class="text-input" id="wsBenefit" value="help students learn more efficiently and enjoy a more convenient study experience" style="width:100%;" />
          </div>
          <div class="field-group">
            <label>3. 反面问题短语（it may ...）</label>
            <input type="text" class="text-input" id="wsProblem" value="cause over-reliance problems in our daily life and even bring pressure to independent thinking" style="width:100%;" />
          </div>
          <div class="field-group">
            <label>4. 措施对象（默认 the relevant authorities）</label>
            <input type="text" class="text-input" id="wsAuthority" value="the school authorities" style="width:100%;" />
          </div>
          <div class="field-group">
            <label>5. 号召大众做什么（encourage more people to ...）</label>
            <input type="text" class="text-input" id="wsAction" value="use these tools wisely" style="width:100%;" />
          </div>
          <div class="field-group">
            <label>6. 结尾指代对象（the positive role of ...）</label>
            <input type="text" class="text-input" id="wsObject" value="modern technology" style="width:100%;" />
          </div>
        </div>
        <div class="step-action-row">
          <button type="button" class="btn btn-primary" id="generateEssayBtn">✨ 生成完整 4 段范文</button>
          <button type="button" class="btn btn-soft" id="copyEssayBtn">📋 一键复制</button>
        </div>
        <div class="card" style="margin-top:14px;background:#FCFBF9;">
          <div class="essay-body" id="wsOutput"></div>
        </div>
      `;
    }

    return `
      <section class="card day-header-card">
        <h2 class="day-title">${escapeHtml(day5.title)}</h2>
        <div class="review-tip-box">💡 ${escapeHtml(day5.reviewTip)}</div>
      </section>

      <section class="card">
        <div class="submode-switch">
          <button type="button" class="chip-btn ${state.day5Tab === "chain" ? "active" : ""}" data-d5-tab="chain">🧠 10 分钟中文逻辑链盲默</button>
          <button type="button" class="chip-btn ${state.day5Tab === "samples" ? "active" : ""}" data-d5-tab="samples">📘 3 篇真题蓝字对照</button>
          <button type="button" class="chip-btn ${state.day5Tab === "workshop" ? "active" : ""}" data-d5-tab="workshop">🛠️ 考场万能套题器</button>
        </div>
        ${bodyHtml}
      </section>

      <section class="card checklist-card">
        <h3 style="margin:0 0 6px;font-size:16px;">📋 Day 5 收官打卡</h3>
        <div class="checklist-items">
          ${day5.checklist.map((item, idx) => `
            <label class="check-item">
              <input type="checkbox" data-d5-check="${idx}" ${checklistArr[idx] ? "checked" : ""} />
              <span>${escapeHtml(item)}</span>
            </label>
          `).join("")}
        </div>
      </section>
    `;
  }

  function bindDay5Events() {
    document.querySelectorAll("[data-d5-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.day5Tab = btn.dataset.d5Tab;
        saveState();
        render();
      });
    });

    // 倒计时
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

    document.querySelectorAll("[data-chain-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.chainReveal);
        const mode = btn.dataset.mode;
        day5Revealed[id] = day5Revealed[id] === mode ? null : mode;
        render();
      });
    });
    document.querySelectorAll("[data-chain-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = getEffectiveSentence(getSentenceById(Number(btn.dataset.chainSpeak)));
        speakText(s.practiceSentence);
      });
    });

    document.getElementById("checkDay5FullBtn")?.addEventListener("click", () => {
      const val = document.getElementById("day5FullInput")?.value || "";
      day5FullInput = val;
      const fullTemplate = DATA.sentences.map((s) => getEffectiveSentence(s).practiceSentence).join(" ");
      day5FullResult = compareSentence(fullTemplate, val);
      render();
    });

    // 范文对照
    document.querySelectorAll("[data-sample-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sampleIndex = Number(btn.dataset.sampleIdx);
        saveState();
        render();
      });
    });
    document.getElementById("toggleBlanksBtn")?.addEventListener("click", () => {
      state.hideBlanks = !state.hideBlanks;
      saveState();
      render();
    });
    document.querySelectorAll(".essay-blank.hidden-blank").forEach((el) => {
      el.addEventListener("click", () => {
        el.classList.remove("hidden-blank");
        const raw = el.dataset.rawBlank || el.textContent;
        el.innerHTML = renderClickableWords(raw);
      });
    });

    // 套题器
    const renderWorkshopEssay = () => {
      const out = document.getElementById("wsOutput");
      if (!out) return;
      const topic = document.getElementById("wsTopic")?.value.trim() || "this issue";
      const benefit = document.getElementById("wsBenefit")?.value.trim() || "help people enjoy a more convenient life";
      const problem = document.getElementById("wsProblem")?.value.trim() || "cause some problems in our daily life";
      const authority = document.getElementById("wsAuthority")?.value.trim() || "the relevant authorities";
      const action = document.getElementById("wsAction")?.value.trim() || "participate actively";
      const obj = document.getElementById("wsObject")?.value.trim() || "this practice";
      const [pA, pB] = state.selectedPhrases;

      out.innerHTML = `
        <p>${renderClickableWords("With the rapid development of society,")} <span class="essay-blank">${renderClickableWords(topic)}</span> ${renderClickableWords("has become increasingly important for people. It's quite natural for us to ponder the pros and cons of this practice. The following reasons can account for my perspective on this matter.")}</p>
        <p>${renderClickableWords("First of all, there is no doubt that this practice is beneficial. Based on big data, most people think it has many advantages. For example, it will")} <span class="essay-blank">${renderClickableWords(benefit)}</span>${renderClickableWords(", making our life better and more meaningful. On the other hand, some people hold the opposite view. They insist that this practice will have negative impacts in the long run. For example, it may")} <span class="essay-blank">${renderClickableWords(problem)}</span>.</p>
        <p>${renderClickableWords("In addition, we should take proactive and effective measures in response to this issue. On one hand,")} <span class="essay-blank">${renderClickableWords(authority)}</span> ${renderClickableWords("should enhance their management practices and provide better support—for example, by establishing clear rules and offering necessary guidance. On the other hand, we can also encourage more people to")} <span class="essay-blank">${renderClickableWords(action)}</span>${renderClickableWords(", thereby fully leveraging the positive role of")} <span class="essay-blank">${renderClickableWords(obj)}</span>.</p>
        <p>${renderClickableWords("Last but not least,")} <span class="essay-blank">${renderClickableWords(obj)}</span> ${renderClickableWords("is just like a window opening a new world for us, through which we can better")} <span class="essay-blank">${renderClickableWords(pA + " and " + pB)}</span>${renderClickableWords(". Of course, everything has two sides, so we should treat this issue in a rational and dialectical way.")}</p>
      `;
    };
    if (state.day5Tab === "workshop") {
      renderWorkshopEssay();
      document.getElementById("generateEssayBtn")?.addEventListener("click", renderWorkshopEssay);
      document.getElementById("copyEssayBtn")?.addEventListener("click", () => {
        const text = document.getElementById("wsOutput")?.innerText || "";
        navigator.clipboard?.writeText(text);
        const btn = document.getElementById("copyEssayBtn");
        if (btn) btn.textContent = "✅ 已复制到剪贴板";
      });
    }

    document.querySelectorAll("[data-d5-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.d5Check);
        if (!state.checklists.day5) state.checklists.day5 = [];
        state.checklists.day5[idx] = cb.checked;
        saveState();
      });
    });
  }

  // ================= 错词急救模式 =================
  function findWordMeta(wordStr) {
    for (const s of DATA.sentences) {
      const found = s.words.find((w) => w.word === wordStr);
      if (found) return found;
    }
    return { word: wordStr, syllables: wordStr, tip: "重点拼写词" };
  }

  function renderRescueView() {
    const unmastered = DATA.sentences.filter((s) => !state.masteredSentences.includes(s.id));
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
        <h3 style="margin-top:0;">2️⃣ 待稳固句子（当前 ${unmastered.length} / 14 句）</h3>
        ${unmastered.length === 0
          ? `<p class="feedback-banner feedback-ok">🏆 全部 14 句都已经标为「已稳稳拿下」了！去 Day 5 练一遍蓝字套题吧！</p>`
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
        state.selectedSentenceByDay[day] = sid;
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
  function initGlobalEvents() {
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
