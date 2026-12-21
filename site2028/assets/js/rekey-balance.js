/* BarForge — ANSWER-KEY REBALANCE (Giorgi's order, 2026-11-22).
   The hand-written bank had become guessable: in several subjects nearly
   every correct answer sat on the same letter (Business Associations
   122 of 124 on B; Evidence 95 of 100 on B; Constitutional Law, Real
   Property and Family Law 100 of 100 on A; Contracts and Torts roughly
   three in five on B), and Batch 1's 84 new Civil Procedure Lecture 1
   questions copied the same B skew.
   This file runs once, after every question pool has loaded, and
   re-keys EVERY question in all nine lecture banks (CIVPRO_Q,
   CONTRACTS_Q, TORTS_Q, BUSASSOC_Q, CRIM_Q, CONLAW_Q, EVID_Q, PROP_Q,
   FAM_Q):
   - each question's six options are shuffled under a fixed seed, with
     the correct option placed so that, bank by bank, the correct
     answers fall evenly across A-F (every block of six consecutive
     questions holds exactly one A, one B, one C, one D, one E and one
     F, in shuffled order - no dominant letter, no repeating pattern);
   - the correct-answer index is updated to the option's new position;
   - every letter reference inside the explanation ("Correct: B.",
     "A fails...", "B: ...", "D and F...", "C's reasoning") is remapped
     through the same shuffle, so the explanation still names the right
     options. Legal citations that merely contain a capital letter
     (Rule 4(k)(1)(A), Schedule B, the range "A-F") are left alone, and
     the article "A" is never mistaken for option A.
   No stem, option text, or explanation wording is changed - only the
   order of the options and the letters that point at them. The shuffle
   is deterministic: the same balanced layout on every load. */
(function () {
  "use strict";
  var LETTERS = "ABCDEF";
  var BANKS = ["CIVPRO_Q", "CONTRACTS_Q", "TORTS_Q", "BUSASSOC_Q", "CRIM_Q", "CONLAW_Q", "EVID_Q", "PROP_Q", "FAM_Q"];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function shuffleArr(arr, rnd) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  /* Words that, right after a standalone capital letter, mark the letter
     as an option reference ("B states...", "C ignores..."). Seeded with
     the bank's own house-style verbs; extended at runtime from the words
     that actually follow B-F references in the bank itself. */
  var VERBS = {};
  ("fails is states invents overstates ignores misstates confuses applies treats skips inverts assumes describes omits claims would correctly wrongly says argues reads turns rests makes offers adds imports denies names repeats converts reverses misses contradicts substitutes reaches collapses stops demands conflates misreads misapplies mislabels misclassifies absolutizes overreads understates mistakes forgets overlooks disregards exaggerates misunderstands mischaracterizes proves shows gets has does goes comes puts sets seeks wants needs lacks loses wins holds finds notes points focuses relies survives works helps hurts controls governs decides answers creates requires allows permits bars blocks defeats undermines supports tracks follows mirrors echoes tracks captures fits breaks splits merges waives forfeits surrenders concedes admits acknowledges recognizes rejects accepts adopts borrows lifts drops keeps takes gives leaves lets uses cites quotes invokes leans sounds runs looks seems stands falls counts matters helps".split(" ")).forEach(function (w) { VERBS[w] = 1; });
  /* Words that, right after a standalone "A", mark it as the article. */
  var NOUNS = {};
  ("defendant plaintiff single corporation contract party claim state common private substantial court valid new judgment person tax federal later general premature possible majority minority reasonable proper similar specific particular separate second first third final total full complete clear strong weak public local foreign domestic commercial civil criminal joint several sole principal prior subsequent former latter governing controlling applicable constitutional statutory federal state member shareholder director officer partner agent employee landlord tenant buyer seller owner driver witness victim officer court jury trial hearing motion appeal verdict sentence statute rule standard test factor element requirement condition defense theory argument position reading view result outcome problem question issue case claim defense notice filing service process period year day time place home land parcel lot building room office store".split(" ")).forEach(function (w) { NOUNS[w] = 1; });
  var GUARD_BEFORE = { Schedule: 1, Exhibit: 1, Section: 1, Chapter: 1, Part: 1, Type: 1, Grade: 1, Plan: 1, Form: 1, Class: 1, Appendix: 1, Volume: 1, Book: 1, Series: 1, Level: 1, Category: 1, Tier: 1, Group: 1, Phase: 1, Step: 1, Stage: 1 };

  function wordBefore(text, i) {
    var m = /([A-Za-z]+) $/.exec(text.slice(Math.max(0, i - 24), i));
    return m ? m[1] : "";
  }
  function wordAfter(text, i) {
    var m = /^ ([A-Za-z]+)/.exec(text.slice(i + 1, i + 26));
    return m ? m[1] : "";
  }

  /* Decide whether the standalone letter at text[i] is an option
     reference that must be remapped through perm. */
  function isRef(text, i, L) {
    var prev = i > 0 ? text.charAt(i - 1) : "";
    var next = i + 1 < text.length ? text.charAt(i + 1) : "";
    /* the range "A-F" / "A–F" names all options at once - not a pointer */
    if ((next === "-" || next === "\u2013") && /[A-F]/.test(text.charAt(i + 2))) return false;
    if ((prev === "-" || prev === "\u2013") && /[A-F]/.test(text.charAt(i - 2))) return false;
    /* legal-citation parentheses: Rule 4(k)(1)(A), § 1332(a) style */
    if (prev === "(" && next === ")") {
      var pre = text.slice(Math.max(0, i - 12), i - 1);
      if (/[\d\u00A7\)]$/.test(pre) || /(Rule|U\.S\.C|CPLR|FRCP|Fed\.|Stat\.|Code|Art\.|Amend\.)\s*\S*$/.test(pre)) return false;
      return true;
    }
    /* "Schedule B", "Exhibit A", "Type C" and the like are terms, not options */
    if (GUARD_BEFORE[wordBefore(text, i)]) return false;
    if (L !== "A") return true;
    /* L === "A": the article is the only impostor. Remap only in
       reference-shaped contexts. */
    var before9 = text.slice(Math.max(0, i - 9), i);
    if (/Correct: $/.test(before9) || /[Oo]ption $/.test(before9) || /[Aa]nswer $/.test(before9) || /[Cc]hoice $/.test(before9)) return true;
    if (next === ":") return true;                       /* "A: ..." clause style */
    if (text.slice(i + 1, i + 3) === "'s" || text.slice(i + 1, i + 3) === "\u2019s") return true;
    if (/^ and [A-F]\b/.test(text.slice(i + 1, i + 8))) return true;   /* "A and C ..." */
    if (/[A-F] and $/.test(text.slice(Math.max(0, i - 6), i))) return true; /* "... C and A" */
    if (/[A-F], $/.test(text.slice(Math.max(0, i - 4), i))) return true;    /* "C, A, ..." */
    if (/[A-F], and $/.test(text.slice(Math.max(0, i - 8), i))) return true;
    if (/^, [A-F]\b/.test(text.slice(i + 1, i + 5)) || /^, and [A-F]\b/.test(text.slice(i + 1, i + 9))) return true;
    if (/(chose|choose|chooses|picked|pick|select|selected|selects|prefer|prefers|credit|credits) $/.test(text.slice(Math.max(0, i - 10), i))) return true;
    if (next === " " ) {
      var w = wordAfter(text, i);
      if (!w) return false;
      if (/^[A-Z]/.test(w)) return false;                /* "A New York..." - article */
      var lw = w.toLowerCase();
      if (NOUNS[lw]) return false;                       /* "A defendant..." - article */
      if (VERBS[lw]) return true;                        /* "A fails..." - option A */
      if (text.charAt(i + 2 + w.length) === " " || text.charAt(i + 2 + w.length) === "," || text.charAt(i + 2 + w.length) === ".") {
        /* unknown following word: default to article (safer for prose) */
        return false;
      }
    }
    if (next === " " && text.charAt(i + 2) === "\u2014") return true; /* "A — ..." */
    return false;
  }

  function remapExplanation(text, perm) {
    if (!text) return text;
    var out = "", last = 0, m;
    var re = /\b([A-F])\b/g;
    while ((m = re.exec(text))) {
      var L = m[1], i = m.index;
      if (!isRef(text, i, L)) continue;
      out += text.slice(last, i) + "\uE000" + perm[LETTERS.indexOf(L)] + "\uE001";
      last = i + 1;
    }
    out += text.slice(last);
    return out.replace(/\uE000([0-5])\uE001/g, function (_, d) { return LETTERS[Number(d)]; });
  }

  /* First pass: learn the bank's own reference verbs from B-F usage. */
  function learnVerbs() {
    var counts = {};
    BANKS.forEach(function (b) {
      var Q = window[b]; if (!Q) return;
      Object.keys(Q).forEach(function (ch) {
        (Q[ch] || []).forEach(function (q) {
          var t = q[3] || "", m, re = /\b([B-F])\b/g;
          while ((m = re.exec(t))) {
            var w = wordAfter(t, m.index);
            if (w && /^[a-z]+$/.test(w)) counts[w] = (counts[w] || 0) + 1;
          }
        });
      });
    });
    Object.keys(counts).forEach(function (w) { if (counts[w] >= 3 && !NOUNS[w]) VERBS[w] = 1; });
  }

  function rekeyBank(name) {
    var Q = window[name]; if (!Q) return 0;
    var rnd = mulberry32(hashStr("barforge-rekey-2026-11-22:" + name));
    var chs = Object.keys(Q).map(Number).sort(function (a, b) { return a - b; });
    var flat = [];
    chs.forEach(function (ch) { (Q[ch] || []).forEach(function (q) { flat.push(q); }); });
    /* target letters: shuffled blocks of six - exactly one of each
       letter per block, order shuffled, so no pattern repeats */
    var targets = [];
    while (targets.length < flat.length) {
      var block = shuffleArr([0, 1, 2, 3, 4, 5], rnd);
      for (var k = 0; k < 6 && targets.length < flat.length; k++) targets.push(block[k]);
    }
    flat.forEach(function (q, idx) {
      if (!q || !q[1] || q[1].length !== 6 || typeof q[2] !== "number") return;
      var target = targets[idx];
      var oldCorrect = q[2];
      var distractors = [];
      for (var j = 0; j < 6; j++) if (j !== oldCorrect) distractors.push(j);
      shuffleArr(distractors, rnd);
      var newOpts = new Array(6), perm = new Array(6), di = 0;
      for (var slot = 0; slot < 6; slot++) {
        var oldIdx = (slot === target) ? oldCorrect : distractors[di++];
        newOpts[slot] = q[1][oldIdx];
        perm[oldIdx] = slot;
      }
      q[1] = newOpts;
      q[3] = remapExplanation(q[3] || "", perm);
      q[2] = target;
    });
    return flat.length;
  }

  /* One pre-existing defect in the original bank, repaired before the
     shuffle so the shuffle carries the repair through: Civil Procedure
     ch. 14, question 4 (issue preclusion / strict liability). Its
     explanation argues - correctly - for the indexed correct option,
     but its two letter labels for options E and F were interchanged
     ("Correct: E" where the reasoning is option F's, and "F's insurer
     add-on" where the insurer text is option E's). Swap those two
     labels back so the explanation names the options it describes. */
  function preFix() {
    var Q = window.CIVPRO_Q; if (!Q || !Q[14] || !Q[14][3]) return;
    var q = Q[14][3];
    if (String(q[0]).indexOf("estopped from denying") === -1) return;
    q[3] = String(q[3] || "")
      .replace(/\bE\b/g, "\uE002").replace(/\bF\b/g, "\uE003")
      .replace(/\uE002/g, "F").replace(/\uE003/g, "E");
  }

  learnVerbs();
  preFix();
  BANKS.forEach(rekeyBank);
})();
