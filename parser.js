/*
 * parser.js — converts compact line strings into { words, errors } structures.
 * Shared by the browser (global functions) and Node (validate.js).
 *
 * Marker syntax (a balanced { } block, which may contain spaces):
 *   {wrong|correct|tag}   -> wrong word  (show "wrong", answer "correct")
 *   {extra|tag}           -> extra word  (show "extra", remove it)
 *   {+word|tag}           -> missing word (insert "word", not shown)
 *
 * The parser scans characters (not whitespace tokens), so tags and multi-word
 * phrases inside markers are kept together. Sentence-final punctuation after a
 * marker (".", ",") is handled, and a duplicate period inside the marker parts
 * is normalised away.
 */

function stripEndPunct(s) {
  return String(s).replace(/[.!?,;:]+$/, "");
}

function parseLine(line) {
  const s = String(line);
  const words = [];
  const errors = [];
  let buffer = "";

  function flush() {
    const toks = buffer.split(/\s+/).filter(Boolean);
    for (const t of toks) words.push(t);
    buffer = "";
  }

  function processMarker(inner, trail) {
    if (inner.charAt(0) === "+") {
      const rest = inner.slice(1);
      const bar = rest.indexOf("|");
      const word = bar === -1 ? rest : rest.slice(0, bar);
      const tag = bar === -1 ? "missing word" : rest.slice(bar + 1);
      errors.push({
        type: "missing", index: words.length, word, tag,
        explain: tag + " — “" + word + "” should be added."
      });
    } else {
      const parts = inner.split("|");
      if (parts.length >= 3) {
        const wrong = stripEndPunct(parts[0]);
        const correct = stripEndPunct(parts[1]);
        const tag = parts[2];
        errors.push({
          type: "wrong", index: words.length, correct: correct + trail, tag,
          explain: tag + " — “" + wrong + trail + "” should be “" + correct + trail + "”."
        });
        words.push(wrong + trail);
      } else {
        const word = stripEndPunct(parts[0]);
        const tag = parts.length > 1 ? parts[1] : "unnecessary word";
        errors.push({
          type: "extra", index: words.length, tag,
          explain: tag + " — “" + word + "” should be removed."
        });
        words.push(word);
        if (trail) words.push(trail);
      }
    }
  }

  let i = 0;
  while (i < s.length) {
    if (s[i] === "{") {
      flush();
      const close = s.indexOf("}", i);
      if (close === -1) { buffer += s[i]; i++; continue; }
      const inner = s.slice(i + 1, close);
      let j = close + 1;
      let trail = "";
      while (j < s.length && /[.,!?;:]/.test(s[j])) { trail += s[j]; j++; }
      processMarker(inner, trail);
      i = j;
    } else {
      buffer += s[i];
      i++;
    }
  }
  flush();

  return { words, errors };
}

function parseExercise(ex) {
  return Object.assign({}, ex, { lines: ex.lines.map(parseLine) });
}

function parseContent(content) {
  return content.map(parseExercise);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseLine, parseExercise, parseContent };
}
