/* ============================================================
   Corporate Finance Study Hub — Main SPA Engine
   Routing, KaTeX rendering, Search, Cloze Mode, Progress, Quiz
   ============================================================ */
(function () {
  const STORAGE_KEY = "cf_study_hub_v1";

  const defaultState = {
    theme: "light",
    cloze: false,
    completedLectures: [],
    sprintChecked: [],
    quizAnswers: {},   // qid -> chosen index
    mistakes: [],      // array of qid
    fcIndex: 0,
    donePastExams: [], // array of past exam ids
    mockAnswers: {}    // mock exam objective answers
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? Object.assign({}, defaultState, JSON.parse(raw)) : Object.assign({}, defaultState);
    } catch {
      return Object.assign({}, defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  const allLectures = [
    ...(window.CF_DATA.coreLectures || []),
    ...(window.CF_DATA.reviewLectures || [])
  ];

  const orderedForReading = [
    ...(window.CF_DATA.coreLectures || []),
    ...(window.CF_DATA.reviewLectures || [])
  ];

  function getLectureById(id) {
    return allLectures.find((l) => l.id === id);
  }

  /* ---------- KaTeX Auto-Render Helper ---------- */
  function renderMath(el) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el || document.body, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          ignoredClasses: ["cur", "nomath"],
          throwOnError: false
        });
      } catch {}
    } else {
      setTimeout(() => renderMath(el), 180);
    }
  }

  /* ---------- Theme & Cloze Mode ---------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("toggle-theme");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applyCloze() {
    document.body.classList.toggle("cloze-on", !!state.cloze);
    const btn = document.getElementById("toggle-cloze");
    if (btn) {
      btn.classList.toggle("active", !!state.cloze);
      btn.innerHTML = `<span>👁️</span> <span class="btn-text">背诵遮罩: ${state.cloze ? "开(点击公式显答案)" : "关"}</span>`;
    }
  }

  /* ---------- Sidebar Rendering & Progress ---------- */
  function renderSidebar() {
    const coreList = document.getElementById("nav-core-list");
    const reviewList = document.getElementById("nav-review-list");
    const doneSet = new Set(state.completedLectures);

    const makeItem = (lec) => {
      const done = doneSet.has(lec.id);
      return `
        <a href="#lecture/${lec.id}" class="nav-item" data-nav="lecture/${lec.id}">
          <span class="nav-icon" style="font-family:var(--font-mono);font-size:12px;font-weight:700;">${lec.num}</span>
          <span class="nav-label">${lec.shortTitle}</span>
          <span class="nav-check ${done ? "done" : ""}">${done ? "✓" : ""}</span>
        </a>
      `;
    };

    coreList.innerHTML = (window.CF_DATA.coreLectures || []).map(makeItem).join("");
    reviewList.innerHTML = (window.CF_DATA.reviewLectures || []).map(makeItem).join("");

    // Progress bar (14 lecture modules total: 8 core + 6 review)
    const total = allLectures.length;
    const completed = state.completedLectures.filter((id) => getLectureById(id)).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    document.getElementById("overall-progress-pct").textContent = `${pct}%`;
    document.getElementById("overall-progress-fill").style.width = `${pct}%`;
    document.getElementById("overall-progress-count").textContent = `已掌握 ${completed} / ${total} 模块`;

    // Quiz accuracy
    const bank = window.CF_DATA.quizBank || [];
    const answeredIds = Object.keys(state.quizAnswers);
    if (answeredIds.length > 0) {
      let correct = 0;
      answeredIds.forEach((qid) => {
        const q = bank.find((x) => x.id === qid);
        if (q && state.quizAnswers[qid] === q.answer) correct++;
      });
      const acc = Math.round((correct / answeredIds.length) * 100);
      document.getElementById("quiz-accuracy-badge").textContent = `刷题 ${acc}% (${answeredIds.length}/${bank.length})`;
    } else {
      document.getElementById("quiz-accuracy-badge").textContent = `题库 ${bank.length} 题`;
    }

    const mp = document.getElementById("mistake-count-pill");
    if (mp) {
      mp.textContent = state.mistakes.length > 0 ? `错题 ${state.mistakes.length}` : `${bank.length}题`;
    }
  }

  function highlightActiveNav(route) {
    document.querySelectorAll(".sidebar-nav .nav-item").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-nav") === route);
    });
  }

  /* ---------- View: Home ---------- */
  function renderHome(container) {
    const doneSet = new Set(state.completedLectures);
    const checkedSet = new Set(state.sprintChecked);

    container.innerHTML = `
      <section class="hero-banner">
        <div class="hero-kicker">2026–2027 秋季学期 · 公司金融从零精学与期末冲刺</div>
        <h1 class="hero-title">第7–13讲零基础通关 · 全课程1–13讲考前总复习</h1>
        <p class="hero-desc">专为“从第7讲开始零基础系统学 + 考前几天全课程高效复习”打造：逐讲通俗拆解核心理论，补全课件所有课堂留白压轴题答案（Airbus 欧/美式放弃期权、FR II 扩张期权、两期二叉树、海光换股等），配备 5 个交互实验室、必背公式遮罩表、20张闪卡与 45 道全真题库。</p>
        <div class="hero-actions">
          <a href="#lecture/l7a" class="btn btn-white">🚀 从第7讲零基础开学</a>
          <a href="#past-exams" class="btn btn-ghost-light">📜 2019–2024 历年期末真题</a>
          <a href="#mock-exam" class="btn btn-ghost-light">🏆 2026 高仿模拟考(100分)</a>
          <a href="#formulas" class="btn btn-ghost-light">∑ 全课程公式盲背</a>
          <a href="#quiz" class="btn btn-ghost-light">🎯 45题刷题库</a>
        </div>
      </section>

      <div class="section-heading">
        <span>🗓️ 考前 3 天高效冲刺打卡计划</span>
        <small>点击勾选，进度自动保存在本地浏览器</small>
      </div>
      <div class="sprint-grid">
        ${(window.CF_DATA.sprintPlan || []).map((day) => `
          <div class="card sprint-day">
            <h4><span>${day.day}</span></h4>
            <div style="margin-bottom:10px;"><span class="badge badge-navy">${day.badge}</span></div>
            ${day.tasks.map((t) => {
              const checked = checkedSet.has(t.id);
              return `
                <label class="check-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-sprint="${t.id}" ${checked ? "checked" : ""} />
                  <span>${t.text}</span>
                </label>
              `;
            }).join("")}
          </div>
        `).join("")}
      </div>

      <div class="section-heading">
        <span>🔥 核心精学区：第7–13讲（从零开始，逐章吃透）</span>
        <small>包含完整公式推导、留白题精解与可视化实验室</small>
      </div>
      <div class="grid-2">
        ${(window.CF_DATA.coreLectures || []).map((lec) => `
          <a href="#lecture/${lec.id}" class="lecture-card">
            <div class="lecture-card-top">
              <span class="badge badge-crimson">第 ${lec.num} 讲 · ${lec.priority}</span>
              ${doneSet.has(lec.id) ? '<span class="badge badge-emerald">✓ 已掌握</span>' : '<span class="badge badge-amber">待学习</span>'}
            </div>
            <h3>${lec.shortTitle}</h3>
            <p>${lec.summary}</p>
            <div class="lecture-card-tags">
              ${lec.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
              ${lec.labId ? '<span class="mini-tag" style="color:var(--accent);font-weight:600;">🧪 含交互实验室</span>' : ""}
            </div>
          </a>
        `).join("")}
      </div>

      <div class="section-heading">
        <span>📚 全面复习区：第1–6讲（含2a货币政策）考前浓缩</span>
        <small>高频模型、易错点与核心计算一网打尽</small>
      </div>
      <div class="grid-3">
        ${(window.CF_DATA.reviewLectures || []).map((lec) => `
          <a href="#lecture/${lec.id}" class="lecture-card">
            <div class="lecture-card-top">
              <span class="badge badge-navy">第 ${lec.num} 讲</span>
              ${doneSet.has(lec.id) ? '<span class="badge badge-emerald">✓ 已复习</span>' : '<span class="mini-tag">未打卡</span>'}
            </div>
            <h3>${lec.shortTitle}</h3>
            <p>${lec.summary}</p>
            <div class="lecture-card-tags">
              ${lec.tags.slice(0, 3).map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
          </a>
        `).join("")}
      </div>
    `;

    container.querySelectorAll('input[data-sprint]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-sprint");
        if (cb.checked) {
          if (!state.sprintChecked.includes(id)) state.sprintChecked.push(id);
        } else {
          state.sprintChecked = state.sprintChecked.filter((x) => x !== id);
        }
        cb.closest(".check-item").classList.toggle("checked", cb.checked);
        saveState();
      });
    });
  }

  /* ---------- View: Lecture Detail ---------- */
  function renderLecture(container, lecId) {
    const lec = getLectureById(lecId);
    if (!lec) { renderHome(container); return; }

    const isDone = state.completedLectures.includes(lec.id);
    const idx = orderedForReading.findIndex((x) => x.id === lec.id);
    const prev = idx > 0 ? orderedForReading[idx - 1] : null;
    const next = idx < orderedForReading.length - 1 ? orderedForReading[idx + 1] : null;

    container.innerHTML = `
      <div class="lesson-header">
        <div class="lesson-meta-row">
          <span class="badge badge-crimson">第 ${lec.num} 讲</span>
          <span class="badge badge-navy">${lec.priority}</span>
          <span style="font-size:12.5px;color:var(--text-muted);">${lec.teacher}</span>
        </div>
        <h1 class="lesson-title">${lec.title}</h1>
        <p class="lesson-subtitle">${lec.summary}</p>
        <div class="lesson-header-actions">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${lec.tags.map((t) => `<span class="mini-tag"># ${t}</span>`).join("")}
          </div>
          <button id="mark-done-btn" class="btn ${isDone ? "btn-outline" : "btn-primary"} btn-sm">
            ${isDone ? "✅ 已标记掌握（点击取消）" : "☑️ 学完打卡：标记为已掌握"}
          </button>
        </div>
      </div>

      <div class="toc-pills">
        ${lec.sections.map((s) => `<a href="javascript:void(0)" class="toc-pill" data-scroll="${s.id}">${s.title}</a>`).join("")}
        ${lec.labId ? `<a href="javascript:void(0)" class="toc-pill" data-scroll="lesson-lab-anchor">🧪 交互式计算实验室</a>` : ""}
        ${lec.quickChecks && lec.quickChecks.length ? `<a href="javascript:void(0)" class="toc-pill" data-scroll="lesson-qc-anchor">⚡ 随堂即测</a>` : ""}
      </div>

      <div class="callout callout-intuition">
        <div class="callout-title">🧭 零基础直觉导读（先看懂大白话，再看公式）</div>
        ${lec.intuition}
      </div>

      ${lec.sections.map((sec) => `
        <section class="lesson-section" id="${sec.id}">
          <h2>${sec.title}</h2>
          ${sec.content}
          ${(sec.examples || []).map((ex, ei) => `
            <div class="example-card">
              <div class="example-head" data-toggle-ex="${sec.id}-ex-${ei}">
                <span class="example-head-title">📝 ${ex.title}</span>
                <span class="badge badge-crimson">展开/收起分步解答</span>
              </div>
              <div class="example-body">
                <p style="margin-top:0;"><strong>【题目】</strong>${ex.problem}</p>
                <div class="example-solution" id="${sec.id}-ex-${ei}">
                  <p style="margin-top:0;color:var(--emerald);font-weight:700;">【分步精解】</p>
                  ${ex.solution}
                </div>
              </div>
            </div>
          `).join("")}
        </section>
      `).join("")}

      ${lec.labId ? `<div id="lesson-lab-anchor"></div><div id="lesson-lab-mount"></div>` : ""}

      ${lec.quickChecks && lec.quickChecks.length ? `
        <section class="lesson-section" id="lesson-qc-anchor">
          <h2>⚡ 随堂即时自测（检验刚刚有没有真正听懂）</h2>
          ${lec.quickChecks.map((qc, qi) => `
            <div class="mini-check" data-qc="${qi}">
              <div class="mini-check-q">${qi + 1}. ${qc.q}</div>
              <div class="mini-check-opts">
                ${qc.options.map((opt, oi) => `
                  <button class="mini-opt" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>
                `).join("")}
              </div>
              <div class="mini-check-exp hidden" id="qc-exp-${qi}"></div>
            </div>
          `).join("")}
        </section>
      ` : ""}

      <div class="lesson-pager">
        ${prev ? `<a href="#lecture/${prev.id}" class="pager-card"><div class="pager-dir">← 上一模块</div><div class="pager-title">第 ${prev.num} 讲 · ${prev.shortTitle}</div></a>` : "<div></div>"}
        ${next ? `<a href="#lecture/${next.id}" class="pager-card next"><div class="pager-dir">下一模块 →</div><div class="pager-title">第 ${next.num} 讲 · ${next.shortTitle}</div></a>` : "<div></div>"}
      </div>
    `;

    // Bind scroll pills
    container.querySelectorAll("[data-scroll]").forEach((pill) => {
      pill.addEventListener("click", () => {
        const target = document.getElementById(pill.getAttribute("data-scroll"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Bind mark done
    container.querySelector("#mark-done-btn").addEventListener("click", () => {
      if (state.completedLectures.includes(lec.id)) {
        state.completedLectures = state.completedLectures.filter((x) => x !== lec.id);
      } else {
        state.completedLectures.push(lec.id);
      }
      saveState();
      renderSidebar();
      highlightActiveNav(`lecture/${lec.id}`);
      renderLecture(container, lec.id);
    });

    // Bind example accordion
    container.querySelectorAll("[data-toggle-ex]").forEach((head) => {
      head.addEventListener("click", () => {
        const target = document.getElementById(head.getAttribute("data-toggle-ex"));
        if (target) target.classList.toggle("hidden");
      });
    });

    // Bind quick checks
    container.querySelectorAll(".mini-check").forEach((box) => {
      const qi = Number(box.getAttribute("data-qc"));
      const qc = lec.quickChecks[qi];
      box.querySelectorAll(".mini-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.getAttribute("data-oi"));
          box.querySelectorAll(".mini-opt").forEach((b, idx2) => {
            b.classList.remove("correct", "wrong");
            if (idx2 === qc.answer) b.classList.add("correct");
            else if (idx2 === oi && oi !== qc.answer) b.classList.add("wrong");
          });
          const expEl = box.querySelector(`#qc-exp-${qi}`);
          expEl.classList.remove("hidden");
          expEl.innerHTML = `<strong>${oi === qc.answer ? "✅ 回答正确！" : "❌ 再看看解析："}</strong>${qc.explanation}`;
          renderMath(expEl);
        });
      });
    });

    // Mount interactive lab if present
    if (lec.labId) {
      window.CF_LABS.mount(lec.labId, container.querySelector("#lesson-lab-mount"));
    }

    renderMath(container);
  }

  /* ---------- View: Formula Cheat Sheet ---------- */
  function renderFormulas(container) {
    const formulas = window.CF_DATA.formulas || [];
    const groups = ["全部", ...Array.from(new Set(formulas.map((f) => f.group)))];
    let activeGroup = "全部";

    function draw() {
      const list = activeGroup === "全部" ? formulas : formulas.filter((f) => f.group === activeGroup);
      container.innerHTML = `
        <div class="lesson-header">
          <div class="lesson-meta-row">
            <span class="badge badge-crimson">全课程 1–13 讲</span>
            <span class="badge badge-emerald">支持背诵遮罩盲默</span>
          </div>
          <h1 class="lesson-title">∑ 公司金融期末必背公式总表</h1>
          <p class="lesson-subtitle">点击顶部「背诵遮罩」按钮可一键模糊所有公式，先在心里默写，再点击公式卡片核对答案！</p>
          <div class="lesson-header-actions">
            <div class="filter-bar" style="margin:0;">
              ${groups.map((g) => `<button class="filter-pill ${g === activeGroup ? "active" : ""}" data-fg="${g}">${g}</button>`).join("")}
            </div>
            <button id="formula-cloze-btn" class="btn btn-primary btn-sm">${state.cloze ? "🔓 关闭盲背遮罩" : "🙈 开启公式盲背模式"}</button>
          </div>
        </div>

        <div class="grid-2">
          ${list.map((f) => `
            <div class="formula-box" style="margin:0;background:var(--bg-elevated);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                <span class="formula-label" style="margin:0;">${f.name}</span>
                <span class="mini-tag">${f.group}</span>
              </div>
              <div class="formula-math cloze-target">${f.math}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;

      container.querySelectorAll("[data-fg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGroup = btn.getAttribute("data-fg");
          draw();
        });
      });

      container.querySelector("#formula-cloze-btn").addEventListener("click", () => {
        state.cloze = !state.cloze;
        saveState();
        applyCloze();
        draw();
      });

      renderMath(container);
    }
    draw();
  }

  /* ---------- View: Flashcards ---------- */
  function renderFlashcards(container) {
    const cards = window.CF_DATA.flashcards || [];
    let idx = Math.min(state.fcIndex || 0, cards.length - 1);
    let flipped = false;

    function draw() {
      const c = cards[idx];
      container.innerHTML = `
        <div class="lesson-header">
          <div class="lesson-meta-row">
            <span class="badge badge-crimson">考前论述 & 易错避坑</span>
            <span class="badge badge-navy">第 ${idx + 1} / ${cards.length} 张</span>
          </div>
          <h1 class="lesson-title">⚡ 高频考点与易错雷区闪卡</h1>
          <p class="lesson-subtitle">点击卡片翻转查看标准答题要点，专治简答题、论述题和概念陷阱！</p>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${flipped ? "flipped" : ""}" id="fc-card">
            <div class="flashcard-face flashcard-front">
              <div>
                <span class="badge badge-crimson">${c.tag}</span>
                <div class="flashcard-q">${c.q}</div>
              </div>
              <div style="font-size:12.5px;color:var(--text-muted);display:flex;justify-content:space-between;">
                <span>先在脑中组织 2–3 条采分点…</span>
                <span>👆 点击卡片翻转看答案</span>
              </div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div>
                <span class="badge badge-emerald">标准解答 · ${c.tag}</span>
                <div class="flashcard-a" style="margin-top:12px;">${c.a}</div>
              </div>
              <div style="font-size:12.5px;color:var(--text-muted);text-align:right;">👆 再次点击翻回问题</div>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px;margin-top:18px;flex-wrap:wrap;">
          <button class="btn btn-outline" id="fc-prev" ${idx === 0 ? "disabled" : ""}>← 上一张</button>
          <button class="btn btn-primary" id="fc-flip">🔄 翻转卡片</button>
          <button class="btn btn-outline" id="fc-next" ${idx === cards.length - 1 ? "disabled" : ""}>下一张 →</button>
          <button class="btn btn-outline" id="fc-rand">🎲 随机抽一张</button>
        </div>
      `;

      const flipAction = () => {
        flipped = !flipped;
        container.querySelector("#fc-card").classList.toggle("flipped", flipped);
      };
      container.querySelector("#fc-card").addEventListener("click", flipAction);
      container.querySelector("#fc-flip").addEventListener("click", flipAction);
      container.querySelector("#fc-prev").addEventListener("click", () => {
        if (idx > 0) { idx--; flipped = false; state.fcIndex = idx; saveState(); draw(); }
      });
      container.querySelector("#fc-next").addEventListener("click", () => {
        if (idx < cards.length - 1) { idx++; flipped = false; state.fcIndex = idx; saveState(); draw(); }
      });
      container.querySelector("#fc-rand").addEventListener("click", () => {
        idx = Math.floor(Math.random() * cards.length);
        flipped = false; state.fcIndex = idx; saveState(); draw();
      });

      renderMath(container);
    }
    draw();
  }

  /* ---------- View: Quiz & Mistake Book ---------- */
  function renderQuiz(container) {
    const bank = window.CF_DATA.quizBank || [];
    const groups = ["全部题目", "只看错题本", "L7 资本结构", "L8 分红政策", "L9 上市与增发", "L10 公司治理", "L11 兼并收购", "L12-L13 期权与实物期权", "L1-L4 基础与估值", "L5-L6 CAPM与有效市场"];
    let activeGroup = "全部题目";

    function draw() {
      let list = bank;
      if (activeGroup === "只看错题本") {
        const mSet = new Set(state.mistakes);
        list = bank.filter((q) => mSet.has(q.id));
      } else if (activeGroup !== "全部题目") {
        list = bank.filter((q) => q.group === activeGroup);
      }

      const answeredCount = Object.keys(state.quizAnswers).length;
      const correctCount = Object.keys(state.quizAnswers).filter((id) => {
        const q = bank.find((x) => x.id === id);
        return q && state.quizAnswers[id] === q.answer;
      }).length;

      container.innerHTML = `
        <div class="lesson-header">
          <div class="lesson-meta-row">
            <span class="badge badge-crimson">全课程 45 道精选真题/例题</span>
            <span class="badge badge-emerald" id="quiz-stat-answered">已答 ${answeredCount}/${bank.length} · 正确 ${correctCount}</span>
            <span class="badge badge-amber" id="quiz-stat-mistakes">错题本 ${state.mistakes.length} 题</span>
          </div>
          <h1 class="lesson-title">🎯 期末全真刷题中心与错题本</h1>
          <p class="lesson-subtitle">紧扣课件例题、课堂原题与空白答案题编写。答错自动收入错题本，答对自动移出！</p>
          <div class="lesson-header-actions">
            <div class="filter-bar" style="margin:0;">
              ${groups.map((g) => `<button class="filter-pill ${g === activeGroup ? "active" : ""}" data-qg="${g}">${g}${g === "只看错题本" ? ` (${state.mistakes.length})` : ""}</button>`).join("")}
            </div>
            <button class="btn btn-outline btn-sm" id="quiz-reset-btn">🔄 重置全部作答记录</button>
          </div>
        </div>

        ${list.length === 0 ? `
          <div class="card" style="text-align:center;padding:42px 20px;">
            <div style="font-size:32px;margin-bottom:8px;">🎉</div>
            <h3>错题本已清零！</h3>
            <p style="color:var(--text-secondary);">目前没有待消灭的错题，继续去刷其他章节吧！</p>
          </div>
        ` : list.map((q, idx) => {
          const chosen = state.quizAnswers[q.id];
          const hasAns = chosen !== undefined;
          return `
            <div class="quiz-card" data-qid="${q.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="badge badge-navy">${q.group} · ${q.type}题</span>
                <span class="mini-tag">#${idx + 1}</span>
              </div>
              <div class="quiz-q-title">${q.q}</div>
              <div class="mini-check-opts">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (hasAns) {
                    if (oi === q.answer) cls = "correct";
                    else if (oi === chosen && chosen !== q.answer) cls = "wrong";
                  }
                  return `<button class="mini-opt ${cls}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`;
                }).join("")}
              </div>
              <div class="mini-check-exp ${hasAns ? "" : "hidden"}">
                <strong>${hasAns ? (chosen === q.answer ? "✅ 回答正确！" : `❌ 选错了（正确答案：${String.fromCharCode(65 + q.answer)}）`) : ""}</strong>
                <div style="margin-top:4px;">${q.exp}</div>
              </div>
            </div>
          `;
        }).join("")}
      `;

      container.querySelectorAll("[data-qg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGroup = btn.getAttribute("data-qg");
          draw();
        });
      });

      container.querySelector("#quiz-reset-btn").addEventListener("click", () => {
        state.quizAnswers = {};
        state.mistakes = [];
        saveState();
        renderSidebar();
        draw();
      });

      container.querySelectorAll(".quiz-card").forEach((card) => {
        const qid = card.getAttribute("data-qid");
        const q = bank.find((x) => x.id === qid);
        card.querySelectorAll(".mini-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const oi = Number(btn.getAttribute("data-oi"));
            state.quizAnswers[qid] = oi;
            if (oi !== q.answer) {
              if (!state.mistakes.includes(qid)) state.mistakes.push(qid);
            } else {
              state.mistakes = state.mistakes.filter((x) => x !== qid);
            }
            saveState();
            renderSidebar();
            // Live-update quiz header stats & mistake pill
            const ansNow = Object.keys(state.quizAnswers).length;
            const corNow = Object.keys(state.quizAnswers).filter((id) => {
              const qq = bank.find((x) => x.id === id);
              return qq && state.quizAnswers[id] === qq.answer;
            }).length;
            const statA = container.querySelector("#quiz-stat-answered");
            const statM = container.querySelector("#quiz-stat-mistakes");
            if (statA) statA.textContent = `已答 ${ansNow}/${bank.length} · 正确 ${corNow}`;
            if (statM) statM.textContent = `错题本 ${state.mistakes.length} 题`;
            const mistakeTab = container.querySelector('[data-qg="只看错题本"]');
            if (mistakeTab) mistakeTab.textContent = `只看错题本 (${state.mistakes.length})`;
            // Update this card in-place smoothly
            card.querySelectorAll(".mini-opt").forEach((b, bi) => {
              b.classList.remove("correct", "wrong");
              if (bi === q.answer) b.classList.add("correct");
              else if (bi === oi && oi !== q.answer) b.classList.add("wrong");
            });
            const expEl = card.querySelector(".mini-check-exp");
            expEl.classList.remove("hidden");
            expEl.innerHTML = `<strong>${oi === q.answer ? "✅ 回答正确！" : `❌ 选错了（正确答案：${String.fromCharCode(65 + q.answer)}）`}</strong><div style="margin-top:4px;">${q.exp}</div>`;
            renderMath(expEl);
          });
        });
      });

      renderMath(container);
    }
    draw();
  }

  /* ---------- View: Past Final Exams (2019–2024) ---------- */
  function renderPastExams(container) {
    const insights = window.CF_DATA.examInsights || { format: "", patterns: [] };
    const exams = window.CF_DATA.pastExams || [];
    const years = ["全部年份", ...Array.from(new Set(exams.map((e) => e.year)))];
    let activeYear = "全部年份";
    let showAllSol = false;

    function draw() {
      const doneSet = new Set(state.donePastExams || []);
      const list = activeYear === "全部年份" ? exams : exams.filter((e) => e.year === activeYear);

      container.innerHTML = `
        <div class="lesson-header">
          <div class="lesson-meta-row">
            <span class="badge badge-crimson">北大光华 2019–2024 真题精析</span>
            <span class="badge badge-emerald">已做透 ${doneSet.size} / ${exams.length} 大题</span>
          </div>
          <h1 class="lesson-title">📜 历年期末真题精解库（学以致用）</h1>
          <p class="lesson-subtitle">考试形式参考：<strong>${insights.format}</strong>。往年期末极少考冷僻题，85%+ 分值高度集中在第 7–13 讲的八大母题上，吃透这些真题基本稳拿高分！</p>
          <div class="lesson-header-actions">
            <div class="filter-bar" style="margin:0;">
              ${years.map((y) => `<button class="filter-pill ${y === activeYear ? "active" : ""}" data-ey="${y}">${y}</button>`).join("")}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" id="pe-toggle-all">${showAllSol ? "🙈 全部收起答案" : "👁️ 全部展开答案"}</button>
              <a href="#mock-exam" class="btn btn-primary btn-sm">🏆 去做 2026 高仿模拟卷 →</a>
            </div>
          </div>
        </div>

        <div class="card" style="margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <strong style="font-family:var(--font-serif);font-size:17px;">🔥 近 6 年真题命题规律：8 大必考母题地图</strong>
            <span class="mini-tag">建议抄进你的双面 A4 Cheat Sheet</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            ${insights.patterns.map((p) => `
              <div style="padding:11px 14px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border);">
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;margin-bottom:4px;flex-wrap:wrap;">
                  <strong style="font-size:13.5px;color:var(--accent);">${p.title}</strong>
                  <span class="mini-tag">${p.freq}</span>
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.55;">${p.note}</div>
              </div>
            `).join("")}
          </div>
        </div>

        ${list.map((item) => {
          const isDone = doneSet.has(item.id);
          return `
            <div class="example-card" style="margin-bottom:18px;">
              <div class="example-head" data-pe-toggle="${item.id}">
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                  <span class="badge badge-crimson">${item.year} · ${item.qno}</span>
                  <span class="badge badge-navy">${item.score}</span>
                  <span class="example-head-title">${item.title}</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <a href="#lecture/${item.lectureId}" class="mini-tag" style="color:var(--navy);font-weight:600;" onclick="event.stopPropagation()">复习 ${item.lectureTag}</a>
                  <button class="btn ${isDone ? "btn-outline" : "btn-primary"} btn-sm" data-pe-done="${item.id}" onclick="event.stopPropagation()">${isDone ? "✅ 已做透" : "☑️ 标为已做透"}</button>
                </div>
              </div>
              <div class="example-body">
                <div style="margin-bottom:10px;">${item.prompt}</div>
                <button class="btn btn-outline btn-sm" data-pe-btn="${item.id}">${showAllSol ? "收起详细解析 ▲" : "查看分步参考答案 ▼"}</button>
                <div class="example-solution ${showAllSol ? "" : "hidden"}" id="sol-${item.id}">
                  <p style="margin-top:0;color:var(--emerald);font-weight:700;">【分步参考解答与得分点】</p>
                  ${item.solution}
                </div>
              </div>
            </div>
          `;
        }).join("")}
      `;

      container.querySelectorAll("[data-ey]").forEach((btn) => {
        btn.addEventListener("click", () => { activeYear = btn.getAttribute("data-ey"); draw(); });
      });

      container.querySelector("#pe-toggle-all").addEventListener("click", () => {
        showAllSol = !showAllSol;
        draw();
      });

      const toggleOne = (id) => {
        const el = container.querySelector(`#sol-${id}`);
        const btn = container.querySelector(`[data-pe-btn="${id}"]`);
        if (!el) return;
        const hidden = el.classList.toggle("hidden");
        if (btn) btn.textContent = hidden ? "查看分步参考答案 ▼" : "收起详细解析 ▲";
        if (!hidden) renderMath(el);
      };

      container.querySelectorAll("[data-pe-toggle]").forEach((h) => {
        h.addEventListener("click", () => toggleOne(h.getAttribute("data-pe-toggle")));
      });
      container.querySelectorAll("[data-pe-btn]").forEach((b) => {
        b.addEventListener("click", () => toggleOne(b.getAttribute("data-pe-btn")));
      });

      container.querySelectorAll("[data-pe-done]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-pe-done");
          state.donePastExams = state.donePastExams || [];
          if (state.donePastExams.includes(id)) state.donePastExams = state.donePastExams.filter((x) => x !== id);
          else state.donePastExams.push(id);
          saveState();
          draw();
        });
      });

      renderMath(container);
    }
    draw();
  }

  /* ---------- View: 2026 Realistic Mock Final Exam (100 pts) ---------- */
  let mockTimerInterval = null;
  function renderMockExam(container) {
    if (mockTimerInterval) { clearInterval(mockTimerInterval); mockTimerInterval = null; }
    const mock = window.CF_DATA.mockExam;
    let remainingSec = (mock.durationMinutes || 120) * 60;
    let timerRunning = false;

    const fmtTime = (s) => {
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    };

    const calcObjScore = () => {
      const ans = state.mockAnswers || {};
      let pts = 0;
      mock.tfQuestions.forEach((q) => { if (ans[q.id] === q.answer) pts += 2; });
      mock.mcQuestions.forEach((q) => { if (ans[q.id] === q.answer) pts += 2; });
      return pts;
    };

    container.innerHTML = `
      <div class="lesson-header">
        <div class="lesson-meta-row">
          <span class="badge badge-crimson">100分全真模拟 · 限时 120 分钟</span>
          <span class="badge badge-emerald" id="mock-obj-score">客观题当前得分：${calcObjScore()} / 20 分</span>
        </div>
        <h1 class="lesson-title">🏆 ${mock.title}</h1>
        <p class="lesson-subtitle">${mock.subtitle}</p>
        <div class="lesson-header-actions">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-family:var(--font-mono);font-size:20px;font-weight:700;color:var(--accent);" id="mock-clock">⏱️ ${fmtTime(remainingSec)}</span>
            <button class="btn btn-primary btn-sm" id="mock-timer-btn">▶ 开始2小时模拟计时</button>
            <button class="btn btn-outline btn-sm" id="mock-reset-btn">🔄 重置答卷</button>
          </div>
          <a href="#past-exams" class="btn btn-outline btn-sm">← 返回历年真题库</a>
        </div>
      </div>

      <section class="lesson-section">
        <h2>一、判断题（共 5 题，每题 2 分，共 10 分）</h2>
        ${mock.tfQuestions.map((q, i) => {
          const chosen = (state.mockAnswers || {})[q.id];
          const has = chosen !== undefined;
          return `
            <div class="mini-check" data-mtf="${q.id}">
              <div class="mini-check-q">${i + 1}. ${q.q}</div>
              <div style="display:flex;gap:10px;">
                <button class="mini-opt ${has ? (q.answer === true ? "correct" : (chosen === true ? "wrong" : "")) : ""}" data-val="true" style="flex:1;text-align:center;font-weight:600;">✓ 正确 (T)</button>
                <button class="mini-opt ${has ? (q.answer === false ? "correct" : (chosen === false ? "wrong" : "")) : ""}" data-val="false" style="flex:1;text-align:center;font-weight:600;">✕ 错误 (F)</button>
              </div>
              <div class="mini-check-exp ${has ? "" : "hidden"}">${has ? `<strong>${chosen === q.answer ? "✅ +2分！" : "❌ 0分："}</strong>${q.exp}` : ""}</div>
            </div>
          `;
        }).join("")}
      </section>

      <section class="lesson-section">
        <h2>二、单项选择题（共 5 题，每题 2 分，共 10 分）</h2>
        ${mock.mcQuestions.map((q, i) => {
          const chosen = (state.mockAnswers || {})[q.id];
          const has = chosen !== undefined;
          return `
            <div class="mini-check" data-mmc="${q.id}">
              <div class="mini-check-q">${i + 1}. ${q.q}</div>
              <div class="mini-check-opts">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (has) {
                    if (oi === q.answer) cls = "correct";
                    else if (oi === chosen && chosen !== q.answer) cls = "wrong";
                  }
                  return `<button class="mini-opt ${cls}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${opt}</button>`;
                }).join("")}
              </div>
              <div class="mini-check-exp ${has ? "" : "hidden"}">${has ? `<strong>${chosen === q.answer ? "✅ +2分！" : "❌ 0分："}</strong>${q.exp}` : ""}</div>
            </div>
          `;
        }).join("")}
      </section>

      <section class="lesson-section">
        <h2>三、核心计算与综合大题（共 8 题，共 70 分 · 支持填数即时核验）</h2>
        <p style="color:var(--text-secondary);margin-top:0;">拿一张草稿纸和科学计算器像真考一样亲手算一遍！填好关键数值点「核对数值」，再展开分步得分点对照。</p>
        ${mock.calcQuestions.map((q) => `
          <div class="example-card" style="margin:18px 0;">
            <div class="example-head" data-mc-toggle="${q.id}">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                <span class="badge badge-crimson">${q.score}分</span>
                <span class="badge badge-navy">${q.ref}</span>
                <span class="example-head-title">${q.title}</span>
              </div>
            </div>
            <div class="example-body">
              <p style="margin-top:0;">${q.prompt}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;">
                <input type="number" step="0.01" id="inp-${q.id}" placeholder="${q.checkLabel}" style="flex:1;min-width:220px;height:36px;padding:0 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text);font-family:var(--font-mono);font-size:13.5px;" />
                <button class="btn btn-primary btn-sm" data-check-calc="${q.id}">🎯 核对数值</button>
                <button class="btn btn-outline btn-sm" data-mc-btn="${q.id}">展开分步解答 ▼</button>
              </div>
              <div id="fb-${q.id}" style="margin-top:8px;font-size:13.5px;font-weight:600;"></div>
              <div class="example-solution hidden" id="msol-${q.id}">
                <p style="margin-top:0;color:var(--emerald);font-weight:700;">【完整分步解答】</p>
                ${q.solution}
              </div>
            </div>
          </div>
        `).join("")}
      </section>

      <section class="lesson-section">
        <h2>四、简答与热点案例分析题（共 2 题，每题 5 分，共 10 分）</h2>
        ${mock.essayQuestions.map((eq) => `
          <div class="example-card">
            <div class="example-head" data-me-toggle="${eq.id}">
              <span class="example-head-title">✍️ ${eq.q}</span>
            </div>
            <div class="example-body">
              <textarea rows="3" placeholder="先在这里敲出你的 3 条核心采分点，再点击下方核对参考要点..." style="width:100%;padding:10px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text);font-family:var(--font-sans);font-size:13.5px;resize:vertical;"></textarea>
              <div style="margin-top:8px;">
                <button class="btn btn-outline btn-sm" data-me-btn="${eq.id}">核对标准采分点 ▼</button>
              </div>
              <div class="example-solution hidden" id="esol-${eq.id}">
                <p style="margin-top:0;color:var(--emerald);font-weight:700;">【标准参考采分点】</p>
                ${eq.keyPoints}
              </div>
            </div>
          </div>
        `).join("")}
      </section>
    `;

    // Timer button
    const clockEl = container.querySelector("#mock-clock");
    const timerBtn = container.querySelector("#mock-timer-btn");
    timerBtn.addEventListener("click", () => {
      if (timerRunning) {
        clearInterval(mockTimerInterval); mockTimerInterval = null; timerRunning = false;
        timerBtn.textContent = "▶ 继续计时";
      } else {
        timerRunning = true; timerBtn.textContent = "⏸ 暂停计时";
        mockTimerInterval = setInterval(() => {
          if (remainingSec > 0) { remainingSec--; clockEl.textContent = `⏱️ ${fmtTime(remainingSec)}`; }
          else { clearInterval(mockTimerInterval); timerBtn.textContent = "⏰ 时间到"; }
        }, 1000);
      }
    });

    container.querySelector("#mock-reset-btn").addEventListener("click", () => {
      state.mockAnswers = {};
      saveState();
      renderMockExam(container);
    });

    const updateObjBadge = () => {
      const el = container.querySelector("#mock-obj-score");
      if (el) el.textContent = `客观题当前得分：${calcObjScore()} / 20 分`;
    };

    // Bind True/False
    container.querySelectorAll("[data-mtf]").forEach((box) => {
      const qid = box.getAttribute("data-mtf");
      const q = mock.tfQuestions.find((x) => x.id === qid);
      box.querySelectorAll(".mini-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-val") === "true";
          state.mockAnswers = state.mockAnswers || {};
          state.mockAnswers[qid] = val;
          saveState();
          updateObjBadge();
          box.querySelectorAll(".mini-opt").forEach((b) => {
            const bVal = b.getAttribute("data-val") === "true";
            b.classList.remove("correct", "wrong");
            if (bVal === q.answer) b.classList.add("correct");
            else if (bVal === val && val !== q.answer) b.classList.add("wrong");
          });
          const exp = box.querySelector(".mini-check-exp");
          exp.classList.remove("hidden");
          exp.innerHTML = `<strong>${val === q.answer ? "✅ +2分！" : "❌ 0分："}</strong>${q.exp}`;
        });
      });
    });

    // Bind Multiple Choice
    container.querySelectorAll("[data-mmc]").forEach((box) => {
      const qid = box.getAttribute("data-mmc");
      const q = mock.mcQuestions.find((x) => x.id === qid);
      box.querySelectorAll(".mini-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.getAttribute("data-oi"));
          state.mockAnswers = state.mockAnswers || {};
          state.mockAnswers[qid] = oi;
          saveState();
          updateObjBadge();
          box.querySelectorAll(".mini-opt").forEach((b, bi) => {
            b.classList.remove("correct", "wrong");
            if (bi === q.answer) b.classList.add("correct");
            else if (bi === oi && oi !== q.answer) b.classList.add("wrong");
          });
          const exp = box.querySelector(".mini-check-exp");
          exp.classList.remove("hidden");
          exp.innerHTML = `<strong>${oi === q.answer ? "✅ +2分！" : "❌ 0分："}</strong>${q.exp}`;
        });
      });
    });

    // Bind Calc checks & solution toggles
    container.querySelectorAll("[data-check-calc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-check-calc");
        const q = mock.calcQuestions.find((x) => x.id === qid);
        const raw = container.querySelector(`#inp-${qid}`).value;
        const fb = container.querySelector(`#fb-${qid}`);
        if (raw === "") { fb.style.color = "var(--amber)"; fb.textContent = "请先输入你算出的数字再核对！"; return; }
        const num = Number(raw);
        if (Math.abs(num - q.expected) <= q.tol) {
          fb.style.color = "var(--emerald)";
          fb.textContent = `🎉 精准命中（标准参考值 ${q.expected}）！可以展开下方核对完整步骤。`;
        } else {
          fb.style.color = "var(--accent)";
          fb.textContent = `❌ 数值有偏差（你填了 ${num}，参考值约 ${q.expected}），点右侧展开分步解答检查哪一步算偏了！`;
        }
      });
    });

    const toggleSol = (solId, btnSel, showTxt, hideTxt) => {
      const el = container.querySelector(solId);
      const b = container.querySelector(btnSel);
      if (!el) return;
      const hidden = el.classList.toggle("hidden");
      if (b) b.textContent = hidden ? showTxt : hideTxt;
      if (!hidden) renderMath(el);
    };
    container.querySelectorAll("[data-mc-btn]").forEach((b) => {
      const id = b.getAttribute("data-mc-btn");
      b.addEventListener("click", () => toggleSol(`#msol-${id}`, `[data-mc-btn="${id}"]`, "展开分步解答 ▼", "收起解答 ▲"));
    });
    container.querySelectorAll("[data-mc-toggle]").forEach((h) => {
      const id = h.getAttribute("data-mc-toggle");
      h.addEventListener("click", () => toggleSol(`#msol-${id}`, `[data-mc-btn="${id}"]`, "展开分步解答 ▼", "收起解答 ▲"));
    });
    container.querySelectorAll("[data-me-btn]").forEach((b) => {
      const id = b.getAttribute("data-me-btn");
      b.addEventListener("click", () => toggleSol(`#esol-${id}`, `[data-me-btn="${id}"]`, "核对标准采分点 ▼", "收起采分点 ▲"));
    });

    renderMath(container);
  }

  /* ---------- View: All Interactive Labs ---------- */
  function renderLabsPage(container) {
    container.innerHTML = `
      <div class="lesson-header">
        <div class="lesson-meta-row">
          <span class="badge badge-crimson">交互式金融实验室合集</span>
          <span class="badge badge-emerald">调参数看曲线 · 课件原题一键加载</span>
        </div>
        <h1 class="lesson-title">🧪 交互式公司金融计算与可视化实验室</h1>
        <p class="lesson-subtitle">光看公式不够直观？拖动滑块、切换参数，亲眼观察 MM 曲线、最优杠杆点、VC 稀释、并购换股、期权二叉树与 Airbus 美式放弃期权如何瞬间反转 NPV！</p>
      </div>
      <div id="labs-all-mount"></div>
    `;
    window.CF_LABS.mountAll(container.querySelector("#labs-all-mount"));
  }

  /* ---------- Global Search ---------- */
  function setupSearch() {
    const input = document.getElementById("global-search");
    const box = document.getElementById("search-results");

    const index = [];
    allLectures.forEach((lec) => {
      index.push({
        tag: `第 ${lec.num} 讲`,
        title: lec.title,
        text: `${lec.title} ${lec.summary} ${lec.tags.join(" ")}`,
        href: `#lecture/${lec.id}`
      });
      lec.sections.forEach((s) => {
        const plain = s.content.replace(/<[^>]+>/g, " ");
        index.push({
          tag: `第 ${lec.num} 讲 · ${lec.shortTitle}`,
          title: s.title,
          text: `${s.title} ${plain}`,
          href: `#lecture/${lec.id}`
        });
      });
    });
    (window.CF_DATA.formulas || []).forEach((f) => {
      index.push({
        tag: `公式 · ${f.group}`,
        title: f.name,
        text: `${f.name} ${f.note}`,
        href: `#formulas`
      });
    });
    (window.CF_DATA.pastExams || []).forEach((pe) => {
      index.push({
        tag: `真题 · ${pe.year} ${pe.qno}`,
        title: pe.title,
        text: `${pe.year} ${pe.title} ${pe.lectureTag} ${pe.prompt.replace(/<[^>]+>/g, " ")}`,
        href: `#past-exams`
      });
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { box.classList.add("hidden"); return; }
      const hits = index.filter((item) => item.text.toLowerCase().includes(q)).slice(0, 9);
      if (hits.length === 0) {
        box.innerHTML = `<div class="search-result-item"><div class="search-result-title">未找到匹配「${q}」的内容</div></div>`;
      } else {
        box.innerHTML = hits.map((h) => `
          <a href="${h.href}" class="search-result-item">
            <div class="search-result-tag">${h.tag}</div>
            <div class="search-result-title">${h.title}</div>
          </a>
        `).join("");
      }
      box.classList.remove("hidden");
    });

    box.addEventListener("click", () => {
      box.classList.add("hidden");
      input.value = "";
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) box.classList.add("hidden");
    });
  }

  /* ---------- Router ---------- */
  function route() {
    const hash = (window.location.hash || "#home").replace(/^#/, "");
    const content = document.getElementById("app-content");

    if (hash.startsWith("lecture/")) {
      const id = hash.slice("lecture/".length);
      renderLecture(content, id);
      highlightActiveNav(`lecture/${id}`);
    } else if (hash === "formulas") {
      renderFormulas(content);
      highlightActiveNav("formulas");
    } else if (hash === "flashcards") {
      renderFlashcards(content);
      highlightActiveNav("flashcards");
    } else if (hash === "quiz") {
      renderQuiz(content);
      highlightActiveNav("quiz");
    } else if (hash === "past-exams") {
      renderPastExams(content);
      highlightActiveNav("past-exams");
    } else if (hash === "mock-exam") {
      renderMockExam(content);
      highlightActiveNav("mock-exam");
    } else if (hash === "labs") {
      renderLabsPage(content);
      highlightActiveNav("labs");
    } else {
      renderHome(content);
      highlightActiveNav("home");
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    closeMobileSidebar();
  }

  /* ---------- Mobile Drawer & Global Listeners ---------- */
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  document.getElementById("sidebar-open").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
  });
  document.getElementById("sidebar-close").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("toggle-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("toggle-cloze").addEventListener("click", () => {
    state.cloze = !state.cloze;
    saveState();
    applyCloze();
  });

  // Click any blurred cloze formula to reveal/hide individually
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".cloze-target");
    if (target && document.body.classList.contains("cloze-on")) {
      target.classList.toggle("revealed");
    }
  });

  window.addEventListener("hashchange", route);

  /* ---------- Boot ---------- */
  applyTheme();
  applyCloze();
  renderSidebar();
  setupSearch();
  route();
})();
