/* English Proofreading Trainer — app logic (vanilla JS, no build step) */

const LEVEL_META = {
  1: {
    name: "Level 1",
    tagline: "Spot the wrong word",
    instructions: "There is ONE wrong word in each line. Click the wrong word to reveal the correct word.",
    color: "green"
  },
  2: {
    name: "Level 2",
    tagline: "Find wrong · extra · missing",
    instructions: "Each line has ONE error. Click a word to mark it as a WRONG word or an EXTRA word, or click a “+” gap to type a MISSING word.",
    color: "amber"
  },
  3: {
    name: "Level 3",
    tagline: "Error hunt + no-mistake lines",
    instructions: "Each line has ONE error (wrong / extra / missing) or NO error. Find the error, or tick “No mistake” when the line is correct.",
    color: "rose"
  }
};

const TYPE_NAMES = { wrong: "wrong word", extra: "extra word", missing: "missing word" };

const EXERCISES = parseContent(
  (typeof LEVEL_1 !== "undefined" ? LEVEL_1 : [])
    .concat(typeof LEVEL_2 !== "undefined" ? LEVEL_2 : [])
    .concat(typeof LEVEL_3 !== "undefined" ? LEVEL_3 : [])
);

const App = {
  ex: null,
  solved: new Set(),
  mistakes: 0,
  hints: 0,
  hintLevel: {},
  revealed: false,
  shownSummary: false
};

/* ------------------------------------------------------------- helpers -- */

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function taskId(lineIdx, err) {
  return lineIdx + ":" + err.type + ":" + err.index;
}

function getError(lineIdx) {
  const errors = App.ex.lines[lineIdx].errors;
  return errors.length ? errors[0] : null;
}

function lineSolved(lineIdx) {
  const line = App.ex.lines[lineIdx];
  if (!line.errors.length) return App.solved.has(lineIdx + ":none");
  return line.errors.every(function (e) { return App.solved.has(taskId(lineIdx, e)); });
}

function totalTasks(ex) {
  let n = 0;
  ex.lines.forEach(function (line) {
    n += line.errors.length ? line.errors.length : 1;
  });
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

function normalize(s) {
  return String(s).trim().toLowerCase().replace(/\s+/g, " ");
}

function assembleCorrect(line) {
  const out = [];
  const insertAt = {};
  const removeAt = new Set();
  const replaceAt = {};
  line.errors.forEach(function (e) {
    if (e.type === "missing") (insertAt[e.index] = insertAt[e.index] || []).push(e.word);
    else if (e.type === "extra") removeAt.add(e.index);
    else if (e.type === "wrong") replaceAt[e.index] = e.correct;
  });
  for (let i = 0; i < line.words.length; i++) {
    if (insertAt[i]) out.push.apply(out, insertAt[i]);
    if (removeAt.has(i)) continue;
    out.push(replaceAt[i] !== undefined ? replaceAt[i] : line.words[i]);
  }
  if (insertAt[line.words.length]) out.push.apply(out, insertAt[line.words.length]);
  return out.join(" ");
}

/* Daily rotation: a deterministic index that changes every day. */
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

/* ------------------------------------------------------------- rendering -- */

const appEl = document.getElementById("app");
const popover = document.getElementById("popover");
const toastEl = document.getElementById("toast");
const modalEl = document.getElementById("modal");

function renderHome() {
  App.ex = null;
  appEl.innerHTML =
    '<section class="hero">' +
    '  <div class="hero-badge">Hong Kong · Forms 3–5 · English</div>' +
    '  <h1>Proofreading Trainer</h1>' +
    '  <p class="hero-sub">Practise finding mistakes in a passage — just like the proofreading questions in ' +
    "HKCEE, HKDSE and HKAL papers. A new exercise is featured every day.</p>" +
    "</section>" +
    '<div class="levels">' +
    levelCardHTML() +
    "</div>" +
    '<p class="source-note">Passages are original teaching materials modelled on the style and difficulty of ' +
    "HKCEE (Paper 1B), HKDSE and HKAL proofreading items.</p>";

  appEl.querySelectorAll("[data-start]").forEach(function (btn) {
    btn.addEventListener("click", function () { startExercise(btn.getAttribute("data-start")); });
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
      '  <p class="level-desc">' + meta.instructions + "</p>" +
      '  <div class="today-wrap">' +
      '    <div class="today-label">📅 Today — ' + esc(todayLabel()) + "</div>" +
      exBtnHTML(today, "today") +
      "  </div>" +
      '  <details class="more">' +
      '    <summary>All ' + exs.length + " exercises</summary>" +
      '    <div class="ex-list">' + rest.map(function (e) { return exBtnHTML(e); }).join("") + "</div>" +
      "  </details>" +
      "</div>"
    );
  }).join("");
}

function startExercise(id) {
  const found = EXERCISES.find(function (e) { return e.id === id; });
  if (!found) return;
  App.ex = found;
  App.solved = new Set();
  App.mistakes = 0;
  App.hints = 0;
  App.hintLevel = {};
  App.revealed = false;
  App.shownSummary = false;
  hidePopover();
  renderExercise();
  window.scrollTo(0, 0);
}

function renderExercise() {
  const ex = App.ex;
  const meta = LEVEL_META[ex.level];
  const counts = typeCounts(ex);
  const solvedCount = Math.min(App.solved.size, totalTasks(ex));
  const total = totalTasks(ex);

  const hintParts = [];
  if (counts.wrong) hintParts.push("<b>" + counts.wrong + "</b> wrong word" + (counts.wrong > 1 ? "s" : ""));
  if (counts.extra) hintParts.push("<b>" + counts.extra + "</b> extra word" + (counts.extra > 1 ? "s" : ""));
  if (counts.missing) hintParts.push("<b>" + counts.missing + "</b> missing word" + (counts.missing > 1 ? "s" : ""));
  if (counts.none) hintParts.push("<b>" + counts.none + "</b> line" + (counts.none > 1 ? "s" : "") + " with no mistake");
  const hint = hintParts.length ? '<p class="counts">This passage contains ' + hintParts.join(", ") + ".</p>" : "";

  appEl.innerHTML =
    '<header class="topbar">' +
    '  <button class="back" id="btn-back">← Menu</button>' +
    '  <div class="topbar-title">' +
    '    <span class="level-pill level-' + meta.color + '">' + meta.name + "</span>" +
    '    <h1>' + esc(ex.title) + "</h1>" +
    "  </div>" +
    '  <div class="topbar-actions">' +
    '    <button class="ghost" id="btn-reveal">Reveal answers</button>' +
    '    <button class="ghost" id="btn-restart">Restart</button>' +
    "  </div>" +
    "</header>" +
    '<div class="toolbar">' +
    '  <div class="progress"><div class="progress-fill" style="width:' + Math.round(solvedCount / total * 100) + '%"></div></div>' +
    '  <div class="toolbar-meta">' +
    '    <span class="progress-label">' + solvedCount + " / " + total + " found</span>" +
    '    <span class="mistakes">Mistakes: <b>' + App.mistakes + '</b> · Hints: <b>' + App.hints + "</b></span>" +
    "  </div>" +
    "</div>" +
    '<div class="instruct panel">' +
    "  <p>" + meta.instructions + "</p>" + hint +
    '  <p class="hint-note">Stuck? Use the 💡 Hint button on a line — it guides you without giving the answer away.</p>' +
    "</div>" +
    '<div class="passage" id="passage">' +
    ex.lines.map(function (line, li) { return lineHTML(line, li); }).join("") +
    "</div>" +
    '<p class="source-note small">' + esc(ex.source) + "</p>";

  document.getElementById("btn-back").addEventListener("click", renderHome);
  document.getElementById("btn-restart").addEventListener("click", function () { startExercise(ex.id); });
  document.getElementById("btn-reveal").addEventListener("click", revealAnswers);
  document.getElementById("passage").addEventListener("click", onPassageClick);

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
    explain = '<div class="explain">💡 This line is correct — no change is needed.</div>';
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
  return '<span class="word clickable" data-line="' + li + '" data-word="' + i + '">' + esc(word) + "</span>";
}

function gapHTML(li, gi) {
  if (App.solved.has(li + ":missing:" + gi)) {
    const err = getError(li);
    return '<span class="inserted">+' + esc(err.word) + "</span>";
  }
  if (App.ex.level === 1) return "";
  return '<span class="gap" data-line="' + li + '" data-gap="' + gi + '" title="Missing word">+</span>';
}

function noneButtonHTML(li) {
  if (App.solved.has(li + ":none")) {
    return '<span class="none-ok" title="No mistake">✓</span>';
  }
  return '<button class="none-btn" data-line="' + li + '">✓ No mistake</button>';
}

/* ------------------------------------------------------------- hints ----- */

function hintList(li) {
  const line = App.ex.lines[li];
  const err = getError(li);

  if (!err) {
    return [
      "Read every word carefully — not every line contains an error.",
      "Check spelling, subject–verb agreement, articles and prepositions one by one."
    ];
  }

  const hints = [];
  const ratio = err.index / (line.words.length || 1);
  const loc = ratio < 0.34 ? "first part" : ratio < 0.67 ? "middle part" : "last part";
  hints.push("🔍 The mistake is in the " + loc + " of the line.");

  if (App.ex.level !== 1) {
    hints.push("🔎 This line has a " + TYPE_NAMES[err.type] + ".");
  }
  hints.push("💡 Think about: " + err.tag + ".");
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
    out += '<button class="hint-btn" data-line="' + li + '">💡 Hint</button>';
  } else {
    out += '<span class="hint-done">No more hints</span>';
  }
  return out;
}

function revealHint(li) {
  const list = hintList(li);
  const shown = App.hintLevel[li] || 0;
  if (shown >= list.length) return;
  App.hintLevel[li] = shown + 1;
  App.hints++;
  renderExercise();
}

/* ------------------------------------------------------------- actions --- */

function onPassageClick(e) {
  const wordEl = e.target.closest(".word");
  const gapEl = e.target.closest(".gap");
  const noneEl = e.target.closest(".none-btn");
  const hintEl = e.target.closest(".hint-btn");

  if (wordEl) {
    const li = +wordEl.getAttribute("data-line");
    const wi = +wordEl.getAttribute("data-word");
    if (lineSolved(li)) return;
    if (App.ex.level === 1) evaluateWrong(li, wi);
    else openWordPopover(wordEl, li, wi);
  } else if (gapEl) {
    const li = +gapEl.getAttribute("data-line");
    const gi = +gapEl.getAttribute("data-gap");
    if (lineSolved(li)) return;
    openGapPopover(gapEl, li, gi);
  } else if (noneEl) {
    const li = +noneEl.getAttribute("data-line");
    evaluateNone(li);
  } else if (hintEl) {
    const li = +hintEl.getAttribute("data-line");
    revealHint(li);
  }
}

function evaluateWrong(li, wi) {
  const err = getError(li);
  const id = li + ":wrong:" + wi;
  if (App.solved.has(id)) return;
  if (err && err.type === "wrong" && err.index === wi) {
    App.solved.add(id);
    hidePopover();
    toast("Correct!", "good");
  } else {
    App.mistakes++;
    toast(err && err.type === "wrong" ? "That is not the wrong word — try again." : "There is no wrong word here.", "bad");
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
    toast("Correct!", "good");
  } else {
    App.mistakes++;
    toast(err && err.type === "extra" ? "That word should not be removed — try again." : "There is no extra word here.", "bad");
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
    toast("Correct!", "good");
  } else {
    App.mistakes++;
    if (err && err.type === "missing" && err.index === gi) {
      toast("Wrong spelling — try again.", "bad");
    } else {
      toast("There is no missing word here.", "bad");
    }
  }
  renderExercise();
}

function evaluateNone(li) {
  const err = getError(li);
  const id = li + ":none";
  if (App.solved.has(id)) return;
  if (!err) {
    App.solved.add(id);
    toast("Correct — this line has no mistake.", "good");
  } else {
    App.mistakes++;
    toast("This line actually has an error. Look again!", "bad");
  }
  renderExercise();
}

function revealAnswers() {
  App.revealed = true;
  App.ex.lines.forEach(function (line, li) {
    if (!line.errors.length) {
      App.solved.add(li + ":none");
    } else {
      line.errors.forEach(function (e) { App.solved.add(taskId(li, e)); });
    }
  });
  hidePopover();
  renderExercise();
}

/* ------------------------------------------------------------- popover ---- */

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

function hidePopover() {
  popover.style.display = "none";
  popover.innerHTML = "";
}

function openWordPopover(anchor, li, wi) {
  if (App.solved.has(li + ":wrong:" + wi) || App.solved.has(li + ":extra:" + wi)) return;
  showPopover(anchor,
    '<div class="pop-title">What is wrong with this word?</div>' +
    '<button class="pop-btn wrong" data-pop="wrong">✏️ Wrong word</button>' +
    '<button class="pop-btn extra" data-pop="extra">✗ Extra word</button>' +
    '<button class="pop-btn cancel" data-pop="cancel">Cancel</button>'
  );
  popover.querySelector('[data-pop="wrong"]').onclick = function () { evaluateWrong(li, wi); };
  popover.querySelector('[data-pop="extra"]').onclick = function () { evaluateExtra(li, wi); };
  popover.querySelector('[data-pop="cancel"]').onclick = hidePopover;
}

function openGapPopover(anchor, li, gi) {
  if (App.solved.has(li + ":missing:" + gi)) return;
  showPopover(anchor,
    '<div class="pop-title">Type the missing word</div>' +
    '<input id="gap-input" type="text" placeholder="missing word…" autocomplete="off" spellcheck="false">' +
    '<div class="pop-actions">' +
    '  <button class="pop-btn" data-pop="submit">Confirm</button>' +
    '  <button class="pop-btn cancel" data-pop="cancel">Cancel</button>' +
    "</div>"
  );
  const input = popover.querySelector("#gap-input");
  input.focus();
  const submit = function () { evaluateMissing(li, gi, input.value); };
  popover.querySelector('[data-pop="submit"]').onclick = submit;
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
  popover.querySelector('[data-pop="cancel"]').onclick = hidePopover;
}

/* ------------------------------------------------------------- toast ------ */

let toastTimer = null;
function toast(msg, kind) {
  toastEl.textContent = msg;
  toastEl.className = "toast show " + kind;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
}

/* ------------------------------------------------------------- summary ---- */

function stars(mistakes) {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  if (mistakes <= 4) return 1;
  return 0;
}

function checkComplete() {
  if (App.shownSummary) return;
  if (App.solved.size >= totalTasks(App.ex)) {
    App.shownSummary = true;
    setTimeout(showSummary, 350);
  }
}

function showSummary() {
  const ex = App.ex;
  const meta = LEVEL_META[ex.level];
  const n = stars(App.mistakes);
  const starStr = "★".repeat(n) + "☆".repeat(3 - n);

  const rows = ex.lines.map(function (line, li) {
    const correct = assembleCorrect(line);
    const err = getError(li);
    let fix;
    if (!err) fix = "No mistake";
    else if (err.type === "wrong") fix = esc(line.words[err.index]) + " → " + esc(err.correct);
    else if (err.type === "extra") fix = "Delete “" + esc(line.words[err.index]) + "”";
    else fix = "Add “" + esc(err.word) + "”";
    return (
      '<div class="sum-line">' +
      '  <div class="sum-sentence">' + esc(correct) + "</div>" +
      '  <div class="sum-fix">' + fix + "</div>" +
      "</div>"
    );
  }).join("");

  const title = App.revealed ? "Answers revealed" : "Exercise complete!";
  const subtitle = App.revealed
    ? "Review the corrected passage below."
    : "You found all " + totalTasks(ex) + " items with " + App.mistakes + " mistake" + (App.mistakes === 1 ? "" : "s") +
      " and " + App.hints + " hint" + (App.hints === 1 ? "" : "s") + " used.";

  modalEl.innerHTML =
    '<div class="modal-card">' +
    '  <div class="modal-head level-' + meta.color + '">' +
    '    <div class="stars">' + starStr + "</div>" +
    '    <h2>' + title + "</h2>" +
    "    <p>" + subtitle + "</p>" +
    "  </div>" +
    '  <div class="modal-body">' + rows + "</div>" +
    '  <div class="modal-actions">' +
    '    <button class="primary" id="sum-restart">Try again</button>' +
    '    <button class="ghost" id="sum-menu">Back to menu</button>' +
    "  </div>" +
    "</div>";

  modalEl.hidden = false;
  modalEl.querySelector("#sum-restart").onclick = function () { modalEl.hidden = true; startExercise(ex.id); };
  modalEl.querySelector("#sum-menu").onclick = function () { modalEl.hidden = true; renderHome(); };
}

/* ------------------------------------------------------------- init ------- */

document.addEventListener("click", function (e) {
  if (popover.style.display === "block" && !popover.contains(e.target) && !e.target.closest(".word") && !e.target.closest(".gap")) {
    hidePopover();
  }
});

renderHome();
