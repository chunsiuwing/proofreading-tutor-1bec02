/* English Proofreading Trainer — app logic (vanilla JS, no build step). */

/* ------------------------------------------------------------------ content -- */
const EXERCISES = parseContent(
  (typeof LEVEL_1 !== "undefined" ? LEVEL_1 : [])
    .concat(typeof LEVEL_2 !== "undefined" ? LEVEL_2 : [])
    .concat(typeof LEVEL_3 !== "undefined" ? LEVEL_3 : [])
);

function customParsed() { return parseContent(Store.get().custom); }
function allParsed() { return EXERCISES.concat(customParsed()); }

const LEVEL_META = {
  1: { name: "Level 1", tagline: "Spot the wrong word", color: "green", instr: function () { return t("level1_instr"); } },
  2: { name: "Level 2", tagline: "Find wrong · extra · missing", color: "amber", instr: function () { return t("level2_instr"); } },
  3: { name: "Level 3", tagline: "Error hunt + no-mistake lines", color: "rose", instr: function () { return t("level3_instr"); } }
};

const TYPE_NAMES = { wrong: "type_wrong", extra: "type_extra", missing: "type_missing" };

/* ------------------------------------------------------------------ state --- */
const App = {
  ex: null,
  solved: new Set(),
  mistakes: 0,
  hints: 0,
  hintsLeft: 5,
  hintLevel: {},
  lineMistakes: {},
  mistakesByTag: {},
  revealed: false,
  shownSummary: false,
  startTime: 0,
  timerOn: false,
  earnedXp: 0
};

/* ------------------------------------------------------------------ helpers -- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function taskId(li, err) { return li + ":" + err.type + ":" + err.index; }
function getError(li) {
  const errors = App.ex.lines[li].errors;
  return errors.length ? errors[0] : null;
}
function lineSolved(li) {
  const line = App.ex.lines[li];
  if (!line.errors.length) return App.solved.has(li + ":none");
  return line.errors.every(function (e) { return App.solved.has(taskId(li, e)); });
}
function totalTasks(ex) {
  let n = 0;
  ex.lines.forEach(function (line) { n += line.errors.length ? line.errors.length : 1; });
  return n;
}
function typeCounts(ex) {
  const c = { wrong: 0, extra: 0, missing: 0, none: 0 };
  ex.lines.forEach(function (line) {
    if (!line.errors.length) c.none++;
    else line.errors.forEach(function (e) { c[e.type]++; });
  });
  return c;
}
function normalize(s) { return String(s).trim().toLowerCase().replace(/\s+/g, " "); }
function assembleCorrect(line) {
  const out = [], ins = {}, rm = new Set(), rp = {};
  line.errors.forEach(function (e) {
    if (e.type === "missing") (ins[e.index] = ins[e.index] || []).push(e.word);
    else if (e.type === "extra") rm.add(e.index);
    else if (e.type === "wrong") rp[e.index] = e.correct;
  });
  for (let i = 0; i < line.words.length; i++) {
    if (ins[i]) out.push.apply(out, ins[i]);
    if (rm.has(i)) continue;
    out.push(rp[i] !== undefined ? rp[i] : line.words[i]);
  }
  if (ins[line.words.length]) out.push.apply(out, ins[line.words.length]);
  return out.join(" ");
}
function todayIndex(n) {
  const d = new Date();
  const key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  return ((key % n) + n) % n;
}
function todayLabel() {
  const d = new Date();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return days[d.getDay()] + ", " + d.getDate() + " " + months[d.getMonth()];
}
function stars(m) { if (m === 0) return 3; if (m <= 2) return 2; if (m <= 4) return 1; return 0; }
function fmtTime(ms) { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

/* ------------------------------------------------------------------ dom ----- */
const appEl = document.getElementById("app");
const navEl = document.getElementById("nav");
const popover = document.getElementById("popover");
const toastEl = document.getElementById("toast");
const modalEl = document.getElementById("modal");

let currentView = "home";

/* ------------------------------------------------------------------ nav ----- */
function renderNav() {
  navEl.innerHTML =
    '<div class="nav-inner">' +
    '  <a class="brand" href="#" data-nav="home">✍️ Proofreading</a>' +
    '  <div class="nav-links">' +
    '    <button data-nav="home">' + t("nav_home") + "</button>" +
    '    <button data-nav="progress">' + t("nav_progress") + "</button>" +
    '    <button data-nav="rules">' + t("nav_rules") + "</button>" +
    '    <button data-nav="author">' + t("nav_author") + "</button>" +
    "  </div>" +
    '  <div class="nav-controls">' +
    '    <button id="lang-toggle" title="Language">' + (LANG === "zh" ? "EN" : "中文") + "</button>" +
    '    <button id="timer-toggle">⏱ ' + (Store.get().settings.timer ? t("timer_on") : t("timer_off")) + "</button>" +
    "  </div>" +
    "</div>";

  navEl.querySelectorAll("[data-nav]").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); go(b.getAttribute("data-nav")); });
  });
  navEl.querySelector("#lang-toggle").addEventListener("click", function () {
    const next = LANG === "zh" ? "en" : "zh";
    setLang(next);
    Store.setSetting("lang", next);
    renderNav();
    go(currentView);
  });
  navEl.querySelector("#timer-toggle").addEventListener("click", function () {
    const v = !Store.get().settings.timer;
    Store.setSetting("timer", v);
    renderNav();
  });
}

function go(view) {
  currentView = view;
  hidePopover();
  if (view === "home") renderHome();
  else if (view === "progress") renderProgress();
  else if (view === "rules") renderRules();
  else if (view === "author") renderAuthor();
  window.scrollTo(0, 0);
}

/* ------------------------------------------------------------------ home ---- */
function renderHome() {
  App.ex = null;
  const recs = recommended();
  appEl.innerHTML =
    '<section class="hero">' +
    '  <div class="hero-badge">Hong Kong · Forms 3–5 · English</div>' +
    '  <h1>Proofreading Trainer</h1>' +
    '  <p class="hero-sub">' + t("hero_sub") + "</p>" +
    "</section>" +
    (recs.length ? recommendHTML(recs) : "") +
    '<div class="levels">' + levelCardHTML() + "</div>" +
    customSectionHTML() +
    '<p class="source-note">Passages are original teaching materials modelled on the style and difficulty of HKCEE (Paper 1B), HKDSE and HKAL proofreading items.</p>';

  appEl.querySelectorAll("[data-start]").forEach(function (btn) {
    btn.addEventListener("click", function () { startExercise(btn.getAttribute("data-start")); });
  });
  appEl.querySelectorAll("[data-delcustom]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      Store.removeCustom(btn.getAttribute("data-delcustom"));
      renderHome();
    });
  });
}

function exBtnHTML(e, extraClass) {
  return (
    '<button class="ex-btn' + (extraClass ? " " + extraClass : "") + '" data-start="' + e.id + '">' +
    '  <span class="ex-title">' + esc(e.title) + "</span>" +
    '  <span class="ex-theme">' + esc(e.theme) + "</span>" +
    "</button>"
  );
}

function levelCardHTML() {
  return [1, 2, 3].map(function (lv) {
    const meta = LEVEL_META[lv];
    const exs = EXERCISES.filter(function (e) { return e.level === lv; });
    if (!exs.length) return "";
    const ti = todayIndex(exs.length);
    const today = exs[ti];
    const rest = exs.filter(function (_, i) { return i !== ti; });

    return (
      '<div class="level-card level-' + meta.color + '">' +
      '  <div class="level-head">' +
      '    <span class="level-num">' + lv + "</span>" +
      '    <div><h2>' + meta.name + '</h2><p class="level-tagline">' + meta.tagline + "</p></div>" +
      "  </div>" +
      '  <p class="level-desc">' + meta.instr() + "</p>" +
      '  <div class="today-wrap">' +
      '    <div class="today-label">📅 ' + t("today") + " — " + esc(todayLabel()) + "</div>" +
      exBtnHTML(today, "today") +
      "  </div>" +
      '  <details class="more">' +
      '    <summary>' + t("all_exercises") + " (" + exs.length + ")</summary>" +
      '    <div class="ex-list">' + rest.map(function (e) { return exBtnHTML(e); }).join("") + "</div>" +
      "  </details>" +
      "</div>"
    );
  }).join("");
}

function customSectionHTML() {
  const custom = customParsed();
  if (!custom.length) return "";
  return (
    '<div class="custom-section">' +
    '  <h3>📝 ' + t("author_custom") + "</h3>" +
    '  <div class="ex-list">' +
    custom.map(function (e) {
      return (
        '<div class="custom-row" data-start="' + e.id + '">' +
        '  <span class="ex-title">' + esc(e.title) + "</span>" +
        '  <span class="custom-badge">' + t("custom_badge") + " · L" + e.level + "</span>" +
        '  <button class="mini-del" data-delcustom="' + e.id + '">' + t("author_delete") + "</button>" +
        "</div>"
      );
    }).join("") +
    "  </div>" +
    "</div>"
  );
}

function recommended() {
  const weak = Object.keys(Store.get().tags).filter(function (tg) { return Store.get().tags[tg] > 0; });
  if (!weak.length) return [];
  return EXERCISES.map(function (ex) {
    let score = 0;
    ex.lines.forEach(function (line) {
      line.errors.forEach(function (e) { if (Store.get().tags[e.tag] > 0) score += Store.get().tags[e.tag]; });
    });
    return { ex: ex, score: score };
  }).filter(function (r) { return r.score > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .slice(0, 3)
    .map(function (r) { return r.ex; });
}

function recommendHTML(recs) {
  return (
    '<div class="recommend panel">' +
    '  <h3>🎯 ' + t("recommended") + '</h3><p class="rec-sub">' + t("recommended_sub") + "</p>" +
    '  <div class="ex-list">' + recs.map(function (e) { return exBtnHTML(e); }).join("") + "</div>" +
    "</div>"
  );
}

/* ------------------------------------------------------------------ exercise -- */
function startExercise(id) {
  const found = allParsed().find(function (e) { return e.id === id; });
  if (!found) return;
  App.ex = found;
  App.solved = new Set();
  App.mistakes = 0;
  App.hints = 0;
  App.hintsLeft = Store.get().settings.hintBudget;
  App.hintLevel = {};
  App.lineMistakes = {};
  App.mistakesByTag = {};
  App.revealed = false;
  App.shownSummary = false;
  App.earnedXp = 0;
  App.timerOn = Store.get().settings.timer;
  hidePopover();
  if (App.timerOn) { App.startTime = Date.now(); startTimer(); }
  else stopTimer();
  renderExercise();
  window.scrollTo(0, 0);
}

function renderExercise() {
  const ex = App.ex;
  const meta = LEVEL_META[ex.level];
  const counts = typeCounts(ex);
  const solvedCount = Math.min(App.solved.size, totalTasks(ex));
  const total = totalTasks(ex);

  const parts = [];
  if (counts.wrong) parts.push("<b>" + counts.wrong + "</b> " + t("wrong_word"));
  if (counts.extra) parts.push("<b>" + counts.extra + "</b> " + t("extra_word"));
  if (counts.missing) parts.push("<b>" + counts.missing + "</b> " + t("missing_word"));
  if (counts.none) parts.push("<b>" + counts.none + "</b> " + t("no_mistake_line"));
  const hint = parts.length ? '<p class="counts">' + t("contains") + " " + parts.join(", ") + ".</p>" : "";

  const timerHtml = App.timerOn
    ? '<span class="timer" id="timer">' + fmtTime(Date.now() - App.startTime) + "</span>"
    : "";

  appEl.innerHTML =
    '<header class="topbar">' +
    '  <button class="back" id="btn-back">← ' + t("back") + "</button>" +
    '  <div class="topbar-title">' +
    '    <span class="level-pill level-' + meta.color + '">' + meta.name + "</span>" +
    '    <h1>' + esc(ex.title) + "</h1>" +
    "  </div>" +
    '  <div class="topbar-actions">' +
    '    <button class="ghost" id="btn-reveal">' + t("reveal") + "</button>" +
    '    <button class="ghost" id="btn-restart">' + t("restart") + "</button>" +
    "  </div>" +
    "</header>" +
    '<div class="toolbar">' +
    '  <div class="progress"><div class="progress-fill" style="width:' + Math.round(solvedCount / total * 100) + '%"></div></div>' +
    '  <div class="toolbar-meta">' +
    '    <span class="progress-label">' + solvedCount + " / " + total + " · " + t("mistakes") + ": <b>" + App.mistakes + '</b> · ' + t("hints") + ": <b>" + App.hintsLeft + "</b>" + (App.timerOn ? " · " + timerHtml : "") + "</span>" +
    "  </div>" +
    "</div>" +
    '<div class="instruct panel">' +
    "  <p>" + meta.instr() + "</p>" + hint +
    '  <p class="hint-note">' + t("hint_note") + "</p>" +
    "</div>" +
    '<div class="passage" id="passage">' +
    ex.lines.map(function (line, li) { return lineHTML(line, li); }).join("") +
    "</div>" +
    '<p class="source-note small">' + esc(ex.source) + "</p>";

  document.getElementById("btn-back").addEventListener("click", function () { go("home"); });
  document.getElementById("btn-restart").addEventListener("click", function () { startExercise(ex.id); });
  document.getElementById("btn-reveal").addEventListener("click", revealAnswers);
  document.getElementById("passage").addEventListener("click", onPassageClick);
  document.getElementById("passage").addEventListener("keydown", onPassageKey);

  checkComplete();
}

function lineHTML(line, li) {
  const ex = App.ex;
  const words = line.words;
  const err = getError(li);
  const solved = lineSolved(li);

  let body = "";
  for (let i = 0; i < words.length; i++) {
    if (i > 0) body += gapHTML(li, i);
    body += wordHTML(li, i);
  }
  if (ex.level === 3) body += noneButtonHTML(li);
  body += hintHTML(li, solved);

  let explain = "";
  if (err && App.solved.has(taskId(li, err))) {
    explain = '<div class="explain">💡 ' + esc(err.explain) + "</div>";
  } else if (!err && App.solved.has(li + ":none")) {
    explain = '<div class="explain">💡 ' + t("no_mistake_here") + "</div>";
  }

  return (
    '<div class="line' + (solved ? " line-solved" : "") + '" data-line="' + li + '">' +
    '  <span class="line-no">' + (li + 1) + "</span>" +
    '  <div class="line-body">' + body + explain + "</div>" +
    "</div>"
  );
}

function wordHTML(li, i) {
  const word = App.ex.lines[li].words[i];
  const err = getError(li);
  if (App.solved.has(li + ":wrong:" + i)) {
    return '<span class="word solved-wrong"><s>' + esc(word) + '</s><b class="corr">' + esc(err.correct) + "</b></span>";
  }
  if (App.solved.has(li + ":extra:" + i)) {
    return '<span class="word solved-extra"><s>' + esc(word) + "</s></span>";
  }
  return '<span class="word clickable" tabindex="0" role="button" data-line="' + li + '" data-word="' + i + '">' + esc(word) + "</span>";
}

function gapHTML(li, gi) {
  if (App.solved.has(li + ":missing:" + gi)) {
    const err = getError(li);
    return '<span class="inserted">+' + esc(err.word) + "</span>";
  }
  if (App.ex.level === 1) return "";
  return '<span class="gap" tabindex="0" role="button" data-line="' + li + '" data-gap="' + gi + '" title="' + t("type_missing") + '">+</span>';
}

function noneButtonHTML(li) {
  if (App.solved.has(li + ":none")) {
    return '<span class="none-ok" title="' + t("no_mistake_line") + '">✓</span>';
  }
  return '<button class="none-btn" data-line="' + li + '">✓ ' + t("no_mistake_line") + "</button>";
}

/* ------------------------------------------------------------------ hints --- */
function hintList(li) {
  const line = App.ex.lines[li];
  const err = getError(li);
  if (!err) {
    return [t("hint_nomistake_1"), t("hint_nomistake_2")];
  }
  const hints = [];
  const ratio = err.index / (line.words.length || 1);
  const loc = ratio < 0.34 ? t("hint_loc_first") : ratio < 0.67 ? t("hint_loc_mid") : t("hint_loc_last");
  hints.push("🔍 " + t("hint_loc_a") + " " + loc + " " + t("hint_loc_b"));
  if (App.ex.level !== 1) hints.push("🔎 " + t("hint_type") + " " + t(TYPE_NAMES[err.type]) + ".");
  hints.push("💡 " + t("hint_think") + " " + (LANG === "zh" ? tagZh(err.tag) : err.tag) + ".");
  return hints;
}

function hintHTML(li, solved) {
  if (solved) return "";
  const shown = App.hintLevel[li] || 0;
  const list = hintList(li);
  let out = "";
  if (shown > 0) {
    out = '<div class="hints">' + list.slice(0, shown).map(function (h) {
      return '<div class="hint">' + h + "</div>";
    }).join("") + "</div>";
  }
  if (shown < list.length) {
    out += '<button class="hint-btn" data-line="' + li + '">💡 ' + t("hints") + "</button>";
  } else {
    out += '<span class="hint-done">' + t("no_more_hints") + "</span>";
  }
  return out;
}

function revealHint(li) {
  const list = hintList(li);
  const shown = App.hintLevel[li] || 0;
  if (shown >= list.length) return;
  if (App.hintsLeft <= 0) { toast(t("no_more_hints"), "bad"); return; }
  App.hintLevel[li] = shown + 1;
  App.hints++;
  App.hintsLeft--;
  renderExercise();
}

/* ------------------------------------------------------------------ mistakes -- */
function recordMistake(li) {
  App.mistakes++;
  const err = getError(li);
  if (err) App.mistakesByTag[err.tag] = (App.mistakesByTag[err.tag] || 0) + 1;
  App.lineMistakes[li] = (App.lineMistakes[li] || 0) + 1;
}

/* ------------------------------------------------------------------ actions -- */
function onPassageClick(e) {
  const tgt = e.target.closest(".word, .gap, .none-btn, .hint-btn");
  if (tgt) handleElement(tgt);
}

function onPassageKey(e) {
  if (e.key === "Enter" || e.key === " ") {
    const tgt = e.target.closest(".word, .gap, .none-btn, .hint-btn");
    if (tgt) { e.preventDefault(); handleElement(tgt); }
  } else if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    moveFocus(e.key);
  }
}

function handleElement(tgt) {
  if (tgt.classList.contains("word")) {
    const li = +tgt.getAttribute("data-line");
    const wi = +tgt.getAttribute("data-word");
    if (lineSolved(li)) return;
    if (App.ex.level === 1) evaluateWrong(li, wi);
    else openWordPopover(tgt, li, wi);
  } else if (tgt.classList.contains("gap")) {
    const li = +tgt.getAttribute("data-line");
    const gi = +tgt.getAttribute("data-gap");
    if (lineSolved(li)) return;
    openGapPopover(tgt, li, gi);
  } else if (tgt.classList.contains("none-btn")) {
    evaluateNone(+tgt.getAttribute("data-line"));
  } else if (tgt.classList.contains("hint-btn")) {
    revealHint(+tgt.getAttribute("data-line"));
  }
}

function moveFocus(dir) {
  const focusables = Array.from(document.querySelectorAll("#passage .word.clickable, #passage .gap, #passage .none-btn, #passage .hint-btn"));
  if (!focusables.length) return;
  const idx = focusables.indexOf(document.activeElement);
  let next = idx;
  if (dir === "ArrowRight" || dir === "ArrowDown") next = (idx + 1) % focusables.length;
  else next = (idx - 1 + focusables.length) % focusables.length;
  focusables[next].focus();
}

function evaluateWrong(li, wi) {
  const err = getError(li);
  const id = li + ":wrong:" + wi;
  if (App.solved.has(id)) return;
  if (err && err.type === "wrong" && err.index === wi) {
    App.solved.add(id);
    hidePopover();
    toast(t("correct"), "good");
  } else {
    recordMistake(li);
    toast(App.lineMistakes[li] >= 2 ? t("use_hint") : (err && err.type === "wrong" ? t("wrong_word_msg") : t("no_wrong_here")), "bad");
  }
  renderExercise();
}

function evaluateExtra(li, wi) {
  const err = getError(li);
  const id = li + ":extra:" + wi;
  if (App.solved.has(id)) return;
  if (err && err.type === "extra" && err.index === wi) {
    App.solved.add(id);
    hidePopover();
    toast(t("correct"), "good");
  } else {
    recordMistake(li);
    toast(App.lineMistakes[li] >= 2 ? t("use_hint") : (err && err.type === "extra" ? t("wrong_extra_msg") : t("no_extra_here")), "bad");
  }
  renderExercise();
}

function evaluateMissing(li, gi, value) {
  const err = getError(li);
  const id = li + ":missing:" + gi;
  if (App.solved.has(id)) return;
  if (err && err.type === "missing" && err.index === gi && normalize(value) === normalize(err.word)) {
    App.solved.add(id);
    hidePopover();
    toast(t("correct"), "good");
  } else {
    recordMistake(li);
    hidePopover();
    toast(err && err.type === "missing" && err.index === gi ? t("wrong_spelling") : t("no_missing_here"), "bad");
  }
  renderExercise();
}

function evaluateNone(li) {
  const err = getError(li);
  const id = li + ":none";
  if (App.solved.has(id)) return;
  if (!err) {
    App.solved.add(id);
    toast(t("no_mistake_here"), "good");
  } else {
    recordMistake(li);
    toast(t("has_error"), "bad");
  }
  renderExercise();
}

function revealAnswers() {
  App.revealed = true;
  App.ex.lines.forEach(function (line, li) {
    if (!line.errors.length) App.solved.add(li + ":none");
    else line.errors.forEach(function (e) { App.solved.add(taskId(li, e)); });
  });
  hidePopover();
  renderExercise();
}

/* ------------------------------------------------------------------ timer ---- */
let timerInterval = null;
function startTimer() { stopTimer(); timerInterval = setInterval(tick, 1000); }
function stopTimer() { if (timerInterval) clearInterval(timerInterval); timerInterval = null; }
function tick() {
  const el = document.getElementById("timer");
  if (el) el.textContent = fmtTime(Date.now() - App.startTime);
}

/* ------------------------------------------------------------------ popover -- */
function showPopover(anchor, contentHTML) {
  popover.innerHTML = contentHTML;
  popover.style.display = "block";
  const r = anchor.getBoundingClientRect();
  const popW = popover.offsetWidth;
  const popH = popover.offsetHeight;
  let left = r.left + r.width / 2 - popW / 2;
  let top = r.bottom + 8;
  left = Math.max(8, Math.min(left, window.innerWidth - popW - 8));
  if (top + popH > window.innerHeight - 8) top = r.top - popH - 8;
  if (top < 8) top = 8;
  popover.style.left = left + "px";
  popover.style.top = top + "px";
}
function hidePopover() { popover.style.display = "none"; popover.innerHTML = ""; }

function openWordPopover(anchor, li, wi) {
  if (App.solved.has(li + ":wrong:" + wi) || App.solved.has(li + ":extra:" + wi)) return;
  showPopover(anchor,
    '<div class="pop-title">' + t("type_wrong") + " / " + t("type_extra") + "?</div>" +
    '<button class="pop-btn wrong" data-pop="wrong">✏️ ' + t("type_wrong") + "</button>" +
    '<button class="pop-btn extra" data-pop="extra">✗ ' + t("type_extra") + "</button>" +
    '<button class="pop-btn cancel" data-pop="cancel">✕</button>'
  );
  popover.querySelector('[data-pop="wrong"]').onclick = function () { evaluateWrong(li, wi); };
  popover.querySelector('[data-pop="extra"]').onclick = function () { evaluateExtra(li, wi); };
  popover.querySelector('[data-pop="cancel"]').onclick = hidePopover;
}

function openGapPopover(anchor, li, gi) {
  if (App.solved.has(li + ":missing:" + gi)) return;
  showPopover(anchor,
    '<div class="pop-title">' + t("type_missing") + "</div>" +
    '<input id="gap-input" type="text" placeholder="' + t("type_missing") + '…" autocomplete="off" spellcheck="false">' +
    '<div class="pop-actions">' +
    '  <button class="pop-btn" data-pop="submit">OK</button>' +
    '  <button class="pop-btn cancel" data-pop="cancel">✕</button>' +
    "</div>"
  );
  const input = popover.querySelector("#gap-input");
  input.focus();
  const submit = function () { evaluateMissing(li, gi, input.value); };
  popover.querySelector('[data-pop="submit"]').onclick = submit;
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
  popover.querySelector('[data-pop="cancel"]').onclick = hidePopover;
}

/* ------------------------------------------------------------------ toast ---- */
let toastTimer = null;
function toast(msg, kind) {
  toastEl.textContent = msg;
  toastEl.className = "toast show " + kind;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2000);
}

/* ------------------------------------------------------------------ summary -- */
function checkComplete() {
  if (App.shownSummary) return;
  if (App.solved.size >= totalTasks(App.ex)) {
    App.shownSummary = true;
    stopTimer();
    const timeSec = App.timerOn ? Math.round((Date.now() - App.startTime) / 1000) : null;
    const n = App.revealed ? 0 : stars(App.mistakes);
    App.earnedXp = App.revealed ? 5 : 20 + n * 10;
    Store.recordResult(App.ex.id, { stars: n, mistakes: App.mistakes, hints: App.hints, timeSec: timeSec, tagMistakes: App.mistakesByTag });
    setTimeout(showSummary, 350);
  }
}

function showSummary() {
  const ex = App.ex;
  const meta = LEVEL_META[ex.level];
  const n = App.revealed ? 0 : stars(App.mistakes);
  const starStr = "★".repeat(n) + "☆".repeat(3 - n);

  const rows = ex.lines.map(function (line, li) {
    const correct = assembleCorrect(line);
    const err = getError(li);
    let fix;
    if (!err) fix = t("no_mistake_line");
    else if (err.type === "wrong") fix = esc(line.words[err.index]) + " → " + esc(err.correct);
    else if (err.type === "extra") fix = t("type_extra") + ": “" + esc(line.words[err.index]) + "”";
    else fix = t("type_missing") + ": “" + esc(err.word) + "”";
    return (
      '<div class="sum-line">' +
      '  <div class="sum-sentence">' + esc(correct) + "</div>" +
      '  <div class="sum-fix">' + fix + "</div>" +
      "</div>"
    );
  }).join("");

  const title = App.revealed ? t("revealed") : t("complete");
  const sub = App.revealed
    ? t("revealed")
    : t("found_all") + " " + totalTasks(ex) + " · " + t("mistakes") + ": " + App.mistakes + " · " + t("hints") + ": " + App.hints + " · XP +" + App.earnedXp;

  modalEl.innerHTML =
    '<div class="modal-card">' +
    '  <div class="modal-head level-' + meta.color + '">' +
    '    <div class="stars">' + starStr + "</div>" +
    "    <h2>" + title + "</h2>" +
    "    <p>" + sub + "</p>" +
    "  </div>" +
    '  <div class="modal-body">' + rows + "</div>" +
    '  <div class="modal-actions">' +
    '    <button class="primary" id="sum-restart">' + t("try_again") + "</button>" +
    '    <button class="ghost" id="sum-menu">' + t("back_menu") + "</button>" +
    "  </div>" +
    "</div>";

  modalEl.hidden = false;
  modalEl.querySelector("#sum-restart").onclick = function () { modalEl.hidden = true; startExercise(ex.id); };
  modalEl.querySelector("#sum-menu").onclick = function () { modalEl.hidden = true; go("home"); };
}

/* ------------------------------------------------------------------ progress -- */
function renderProgress() {
  const s = Store.get();
  const done = Object.keys(s.exercises).length;
  const weak = Object.keys(s.tags).map(function (tg) { return { tag: tg, n: s.tags[tg] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);

  const badgeHtml = BADGES.map(function (b) {
    const got = s.badges.indexOf(b.id) !== -1;
    return '<div class="badge' + (got ? " got" : "") + '" title="' + (LANG === "zh" ? b.zh : b.en) + '">' +
      '<span class="badge-icon">' + b.icon + "</span>" +
      '<span class="badge-name">' + esc(LANG === "zh" ? b.zh : b.en) + "</span>" +
      "</div>";
  }).join("");

  const weakHtml = weak.length
    ? weak.map(function (w) {
        return '<div class="weak-row"><span class="weak-tag">' + esc(LANG === "zh" ? tagZh(w.tag) : w.tag) + '</span>' +
        '<div class="weak-bar"><div style="width:' + Math.min(100, w.n * 8) + '%"></div></div><span class="weak-n">' + w.n + "</span></div>";
      }).join("")
    : '<p class="muted">' + t("no_weak") + "</p>";

  appEl.innerHTML =
    '<div class="page">' +
    '  <h1>' + t("progress_title") + "</h1>" +
    '  <div class="stat-grid">' +
    '    <div class="stat"><div class="stat-num">🔥 ' + s.streak.count + "</div><div class=\"stat-label\">" + t("streak") + "</div></div>" +
    '    <div class="stat"><div class="stat-num">💎 ' + s.xp + "</div><div class=\"stat-label\">" + t("xp") + "</div></div>" +
    '    <div class="stat"><div class="stat-num">📚 ' + done + "</div><div class=\"stat-label\">" + t("total_done") + "</div></div>" +
    "  </div>" +
    '  <h2>' + t("badges") + "</h2>" +
    '  <div class="badge-grid">' + badgeHtml + "</div>" +
    '  <h2>' + t("weak_areas") + "</h2>" +
    '  <div class="weak-list">' + weakHtml + "</div>" +
    '  <div class="page-actions">' +
    '    <button class="primary" id="btn-csv">' + t("export_csv") + "</button>" +
    '    <button class="ghost" id="btn-reset">' + t("reset_progress") + "</button>" +
    "  </div>" +
    "</div>";

  document.getElementById("btn-csv").addEventListener("click", exportCsv);
  document.getElementById("btn-reset").addEventListener("click", function () {
    if (confirm("Reset all progress?")) { Store.reset(); renderProgress(); }
  });
}

function exportCsv() {
  const s = Store.get();
  const lines = ["type,key,value"];
  lines.push("summary,xp," + s.xp);
  lines.push("summary,streak," + s.streak.count);
  lines.push("summary,completed," + Object.keys(s.exercises).length);
  Object.keys(s.exercises).forEach(function (id) {
    const r = s.exercises[id];
    lines.push("exercise," + id + "," + r.bestStars + "," + r.attempts + "," + (r.timeSec || ""));
  });
  Object.keys(s.tags).forEach(function (tg) { lines.push("tag," + tg + "," + s.tags[tg]); });
  const csv = "\uFEFF" + lines.join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "proofreading-progress.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ------------------------------------------------------------------ rules ---- */
function renderRules() {
  const cards = Object.keys(RULES).map(function (tag) {
    const r = RULES[tag];
    return (
      '<details class="rule-card">' +
      '  <summary><b>' + esc(tag) + "</b><span>" + esc(r.zh) + "</span></summary>" +
      '  <p class="rule-en">' + esc(r.en) + "</p>" +
      '  <p class="rule-zh">' + esc(r.zh2) + "</p>" +
      '  <p class="rule-ex">' + esc(r.ex) + "</p>" +
      "</details>"
    );
  }).join("");

  appEl.innerHTML =
    '<div class="page">' +
    '  <h1>' + t("rules_title") + "</h1>" +
    '  <p class="muted">' + t("rules_sub") + "</p>" +
    '  <div class="rule-list">' + cards + "</div>" +
    "</div>";
}

/* ------------------------------------------------------------------ author -- */
function renderAuthor() {
  appEl.innerHTML =
    '<div class="page">' +
    '  <h1>' + t("author_title") + "</h1>" +
    '  <p class="muted">' + t("author_sub") + "</p>" +
    '  <pre class="author-help">' + esc(t("author_explain")) + "</pre>" +
    '  <div class="author-form">' +
    '    <label>' + t("author_level") + "</label>" +
    '    <select id="a-level"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select>' +
    '    <label>' + t("author_title_field") + '</label><input id="a-title" placeholder="My exercise">' +
    '    <label>' + t("author_theme") + '</label><input id="a-theme" placeholder="e.g. School life">' +
    '    <label>' + t("author_lines") + "</label>" +
    '    <textarea id="a-lines" rows="12" placeholder="One sentence per line. Example:&#10;Reading {help|helps|subject–verb agreement} me relax."></textarea>' +
    '    <button class="primary" id="btn-save">' + t("author_save") + "</button>" +
    "  </div>" +
    '  <h2>' + t("author_custom") + "</h2>" +
    '  <div id="custom-list"></div>' +
    "</div>";

  document.getElementById("btn-save").addEventListener("click", function () {
    const title = document.getElementById("a-title").value.trim() || "Untitled";
    const theme = document.getElementById("a-theme").value.trim() || "Custom";
    const level = +document.getElementById("a-level").value;
    const lines = document.getElementById("a-lines").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length < 1) { toast("Add at least one line", "bad"); return; }
    const id = "custom-" + Date.now();
    Store.addCustom({ id: id, level: level, title: title, theme: theme, source: "Custom exercise", lines: lines });
    toast(t("author_saved"), "good");
    renderAuthor();
  });

  renderCustomList();
}

function renderCustomList() {
  const custom = customParsed();
  const el = document.getElementById("custom-list");
  if (!el) return;
  if (!custom.length) { el.innerHTML = '<p class="muted">' + t("author_none") + "</p>"; return; }
  el.innerHTML = custom.map(function (e) {
    return (
      '<div class="custom-row">' +
      '  <span class="ex-title">' + esc(e.title) + '</span><span class="custom-badge">L' + e.level + "</span>" +
      '  <button class="ghost" data-playcustom="' + e.id + '">' + t("author_play") + "</button>" +
      '  <button class="ghost" data-delcustom="' + e.id + '">' + t("author_delete") + "</button>" +
      "</div>"
    );
  }).join("");
  el.querySelectorAll("[data-playcustom]").forEach(function (b) {
    b.addEventListener("click", function () { startExercise(b.getAttribute("data-playcustom")); });
  });
  el.querySelectorAll("[data-delcustom]").forEach(function (b) {
    b.addEventListener("click", function () {
      Store.removeCustom(b.getAttribute("data-delcustom"));
      renderAuthor();
    });
  });
}

/* ------------------------------------------------------------------ init ---- */
document.addEventListener("click", function (e) {
  if (popover.style.display === "block" && !popover.contains(e.target) && !e.target.closest(".word") && !e.target.closest(".gap")) {
    hidePopover();
  }
});

(function init() {
  LANG = Store.get().settings.lang || "en";
  setLang(LANG);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
  renderNav();
  go("home");
})();
