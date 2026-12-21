/* rules.js — grammar rule cards (bilingual EN / 中文), keyed by the tag used in content. */

const RULES = {
  "subject–verb agreement": {
    zh: "主謂一致",
    en: "A singular subject takes a singular verb; a plural subject takes a plural verb.",
    zh2: "單數主語配單數動詞；複數主語配複數動詞。",
    ex: "He runs fast. → They run fast."
  },
  "verb tense": {
    zh: "動詞時態",
    en: "Use the correct tense to match the time expression (yesterday, last week, every day…).",
    zh2: "動詞時態要與時間詞一致（如 yesterday、last week、every day）。",
    ex: "Last Sunday I went to the beach."
  },
  "article": {
    zh: "冠詞",
    en: "Use a/an before a singular countable noun, the for a specific noun, and no article for general plurals.",
    zh2: "單數可數名詞前用 a／an；特指用 the；泛指複數不加冠詞。",
    ex: "a book · the book I bought · Books are useful."
  },
  "preposition": {
    zh: "介詞",
    en: "Some verbs and adjectives pair with a fixed preposition (good at, interested in, look forward to…).",
    zh2: "部分動詞／形容詞配固定介詞（good at、interested in、look forward to）。",
    ex: "She is good at maths."
  },
  "pronoun": {
    zh: "代詞",
    en: "Use a subject pronoun (I, he, we) before verbs and an object pronoun (me, him, us) after verbs and prepositions.",
    zh2: "動詞前用主格（I、he、we），動詞或介詞後用受格（me、him、us）。",
    ex: "She helped me."
  },
  "singular or plural": {
    zh: "單數與複數",
    en: "Words like many, two and one of need a plural noun; uncountable nouns stay singular.",
    zh2: "many、two、one of 等詞後接複數名詞；不可數名詞保持單數。",
    ex: "many cities · one of my hobbies"
  },
  "word form": {
    zh: "詞形",
    en: "Choose the right part of speech — noun, adjective or adverb (success / successful / successfully).",
    zh2: "選對詞性——名詞、形容詞或副詞（success／successful／successfully）。",
    ex: "a big success · a successful plan"
  },
  "gerund or infinitive": {
    zh: "動名詞與不定詞",
    en: "Some verbs take -ing (enjoy, finish, avoid); some take to + verb (want, decide); some take the base form (help, make, let).",
    zh2: "部分動詞後接 -ing（enjoy、finish、avoid）；部分接 to + 動詞（want、decide）；部分接原形（help、make、let）。",
    ex: "enjoy playing · want to play · help us play"
  },
  "modal verb": {
    zh: "情態動詞",
    en: "After can, could, should, must and may, use the base form of the verb.",
    zh2: "can、could、should、must、may 之後用動詞原形。",
    ex: "We should leave now."
  },
  "conjunction": {
    zh: "連接詞",
    en: "Choose the connector that fits the meaning (because, so, but, if, as…as, neither…nor).",
    zh2: "選用符合意思的連接詞（because、so、but、if、as…as、neither…nor）。",
    ex: "I stayed home because it rained."
  },
  "comparative or superlative": {
    zh: "比較級與最高級",
    en: "Use -er / more to compare two things, and -est / most for three or more.",
    zh2: "兩者比較用 -er／more；三者或以上用 -est／most。",
    ex: "taller than · the tallest of all"
  },
  "adverb or adjective": {
    zh: "副詞與形容詞",
    en: "Use an adjective after be, look, feel, taste; use an adverb to describe a verb.",
    zh2: "be、look、feel、taste 後用形容詞；修飾動詞用副詞。",
    ex: "It tastes good. → She sings well."
  },
  "relative pronoun": {
    zh: "關係代詞",
    en: "Use who for people, which for things and where for places.",
    zh2: "who 指人、which 指物、where 指地方。",
    ex: "the park where we play"
  },
  "unnecessary word": {
    zh: "多餘的字",
    en: "Remove a word that is redundant or repeats an idea.",
    zh2: "刪去重複或多餘的字。",
    ex: "repeat again → repeat"
  },
  "infinitive marker": {
    zh: "不定詞標記 to",
    en: "Add to before a verb after words like want, need, able and willing.",
    zh2: "want、need、able、willing 等詞後加 to + 動詞。",
    ex: "willing to help"
  },
  "missing word": {
    zh: "缺字",
    en: "A word (an article, a preposition or to) is missing to complete the structure.",
    zh2: "句子缺了一個字（冠詞、介詞或 to）。",
    ex: "…is the key to success."
  },
  "possessive": {
    zh: "所有格",
    en: "Use a possessive (my, your, its, their) before a noun to show ownership.",
    zh2: "名詞前用所有格（my、your、its、their）表示所屬。",
    ex: "improve your concentration"
  }
};

function tagZh(tag) {
  const r = RULES[tag];
  return r ? r.zh : tag;
}
