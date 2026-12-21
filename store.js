/* store.js — localStorage persistence: progress, XP, streak, badges, custom exercises. */
const STORE_KEY = "proofreading-trainer-v1";

const BADGES = [
  { id: "first", icon: "🎓", en: "First Steps", zh: "初試啼聲", cond: function (s) { return s.done >= 1; } },
  { id: "star", icon: "⭐", en: "Perfect Score", zh: "滿分達人", cond: function (s) { return s.anyStar; } },
  { id: "ten", icon: "📚", en: "Bookworm", zh: "書蟲", cond: function (s) { return s.done >= 10; } },
  { id: "streak3", icon: "🔥", en: "3-Day Streak", zh: "三日連擊", cond: function (s) { return s.streak.count >= 3; } },
  { id: "streak7", icon: "🏆", en: "7-Day Streak", zh: "七日連擊", cond: function (s) { return s.streak.count >= 7; } },
  { id: "clear", icon: "🎖️", en: "Level Cleared", zh: "闖關成功", cond: function (s) { return s.levelsCleared >= 1; } },
  { id: "xp500", icon: "💎", en: "XP 500", zh: "經驗值 500", cond: function (s) { return s.xp >= 500; } },
  { id: "xp2000", icon: "👑", en: "XP 2000", zh: "經驗值 2000", cond: function (s) { return s.xp >= 2000; } }
];

function defaultState() {
  return {
    xp: 0,
    streak: { last: "", count: 0 },
    done: 0,
    anyStar: false,
    levelsCleared: 0,
    exercises: {},   // id -> { bestStars, attempts, timeSec, done }
    tags: {},        // tag -> mistake count
    badges: [],
    custom: [],      // custom exercises in marker format (raw)
    settings: { lang: "en", timer: false, hintBudget: 5 }
  };
}

const Store = (function () {
  let state;

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      // merge with defaults so new fields are added safely
      const merged = Object.assign({}, base, parsed);
      merged.settings = Object.assign({}, base.settings, parsed.settings || {});
      merged.streak = Object.assign({}, base.streak, parsed.streak || {});
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  state = load();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function updateStreak() {
    const k = todayKey();
    if (state.streak.last === k) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yk = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
    state.streak.count = (state.streak.last === yk) ? state.streak.count + 1 : 1;
    state.streak.last = k;
  }

  function earnBadges() {
    BADGES.forEach(function (b) {
      if (state.badges.indexOf(b.id) === -1 && b.cond(state)) state.badges.push(b.id);
    });
  }

  return {
    get: function () { return state; },
    save: save,

    recordResult: function (id, result) {
      // result: { stars, mistakes, hints, timeSec, tagMistakes: {tag:count} }
      updateStreak();
      state.done += 1;
      if (result.stars >= 3) state.anyStar = true;
      const prev = state.exercises[id] || { bestStars: -1, attempts: 0 };
      const rec = {
        bestStars: Math.max(prev.bestStars || 0, result.stars),
        attempts: (prev.attempts || 0) + 1,
        timeSec: (result.timeSec != null && (prev.timeSec == null || result.timeSec < prev.timeSec)) ? result.timeSec : (prev.timeSec != null ? prev.timeSec : result.timeSec),
        lastStars: result.stars
      };
      state.exercises[id] = rec;
      Object.keys(result.tagMistakes || {}).forEach(function (tg) {
        state.tags[tg] = (state.tags[tg] || 0) + result.tagMistakes[tg];
      });
      // XP: base 20 + stars*10
      state.xp += 20 + result.stars * 10;
      // levels cleared
      const customLevels = {};
      CONTENT_ALL().forEach(function (e) { customLevels[e.level] = (customLevels[e.level] || 0) + 1; });
      state.levelsCleared = 0;
      [1, 2, 3].forEach(function (lv) {
        const total = CONTENT_ALL().filter(function (e) { return e.level === lv; }).length;
        if (total > 0) {
          let clear = 0;
          CONTENT_ALL().filter(function (e) { return e.level === lv; }).forEach(function (e) {
            if ((state.exercises[e.id] || {}).bestStars >= 3) clear++;
          });
          if (clear >= total) state.levelsCleared++;
        }
      });
      earnBadges();
      save();
    },

    reset: function () {
      state = defaultState();
      save();
    },

    addCustom: function (raw) { state.custom.push(raw); save(); },
    removeCustom: function (id) { state.custom = state.custom.filter(function (c) { return c.id !== id; }); save(); },

    setSetting: function (k, v) { state.settings[k] = v; save(); }
  };
})();

/* Provided by app.js after content is loaded — used for level-clear computation. */
function CONTENT_ALL() {
  return (typeof EXERCISES !== "undefined") ? EXERCISES : [];
}
