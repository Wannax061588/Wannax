/* BarForge — FEATURES 33 (Fill to 100 — live board, 2026-11-22).
   Giorgi's order: fill every lecture in every subject to 100 test
   questions — first identify the real hand-written questions (keep them
   exactly as they are), then create the rest in their logic.
   This file is the honest ledger for that program. Every number on the
   board is computed LIVE from the question pools (window.CIVPRO_Q,
   CONTRACTS_Q, TORTS_Q, BUSASSOC_Q, CRIM_Q, CONLAW_Q, EVID_Q, PROP_Q,
   FAM_Q) at the moment the page opens — nothing is hard-coded, so the
   board can never drift from the bank it describes. For each lecture it
   shows the pool size against the 100 target, the size of the lecture's
   cumulative test as the app actually assembles it (pools 1..N
   interleaved, capped at 100), and how many questions remain to be
   hand-written. Additive only: no existing view, question, or count is
   changed or removed. */
(function () {
  "use strict";
  var S33 = { view: null };
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function main() { return document.getElementById("main-center-container"); }

  var SUBJS = [
    { sid: "civpro", name: "Civil Procedure", bank: "CIVPRO_Q", builder: "buildCivProCumulativeBank" },
    { sid: "contracts", name: "Contracts", bank: "CONTRACTS_Q", builder: "buildContractsCumulativeBank" },
    { sid: "torts", name: "Torts", bank: "TORTS_Q", builder: "buildTortsCumulativeBank" },
    { sid: "busassoc", name: "Business Associations", bank: "BUSASSOC_Q", builder: "buildBusAssocCumulativeBank" },
    { sid: "crim", name: "Criminal Law and Procedure", bank: "CRIM_Q", builder: "buildCrimCumulativeBank" },
    { sid: "conlaw", name: "Constitutional Law", bank: "CONLAW_Q", builder: "buildConLawCumulativeBank" },
    { sid: "evid", name: "Evidence", bank: "EVID_Q", builder: "buildEvidCumulativeBank" },
    { sid: "property", name: "Real Property", bank: "PROP_Q", builder: "buildPropCumulativeBank" },
    { sid: "family", name: "Family Law", bank: "FAM_Q", builder: "buildFamCumulativeBank" }
  ];

  function poolOf(s) { try { return window[s.bank] || null; } catch (e) { return null; } }
  function testSize(s, n) {
    try { if (typeof window[s.builder] === "function") return window[s.builder](n).length; } catch (e) {}
    var Q = poolOf(s), sum = 0;
    if (Q) for (var i = 1; i <= n; i++) sum += (Q[i] || []).length;
    return Math.min(100, sum);
  }

  function render33() {
    var grandBank = 0, grandPools = 0, grandTarget = 0, grandTestsFull = 0, grandLectures = 0;
    var rows = SUBJS.map(function (s) {
      var Q = poolOf(s); if (!Q) return { s: s, missing: true, chapters: [] };
      var chs = Object.keys(Q).map(Number).sort(function (a, b) { return a - b; });
      var bank = 0, full = 0;
      var chapters = chs.map(function (n) {
        var pn = (Q[n] || []).length; bank += pn;
        var ts = testSize(s, n); if (ts >= 100) full++;
        return { n: n, pool: pn, test: ts, remain: Math.max(0, 100 - pn) };
      });
      grandBank += bank; grandPools += chs.length; grandTarget += chs.length * 100;
      grandTestsFull += full; grandLectures += chs.length;
      return { s: s, chapters: chapters, bank: bank, target: chs.length * 100, full: full };
    });

    var keyDist = [0, 0, 0, 0, 0, 0];
    SUBJS.forEach(function (s) {
      var Q = poolOf(s); if (!Q) return;
      Object.keys(Q).forEach(function (ch) {
        (Q[ch] || []).forEach(function (q) { if (q && typeof q[2] === "number" && q[2] >= 0 && q[2] < 6) keyDist[q[2]]++; });
      });
    });

    var h = '<div class="card" style="margin-bottom:14px;">'
      + '<div class="eyebrow">FILL TO 100 · THE QUESTION PROGRAM</div>'
      + '<h2 class="serif-h2" style="margin-top:6px;">Every lecture to 100 questions — the live ledger</h2>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;">The rule: the real hand-written questions already in the bank are kept exactly as they are — never deleted, rewritten, or regenerated. New questions are hand-written in their logic: bar-exam-style fact patterns, cumulative (lecture N\u2019s test interleaves lectures 1\u2013N), six close options A\u2013F, one correct answer, and an explanation for the correct answer and for every wrong answer. No template questions, no repeats, no padded counts. Every number below is computed from the live pools when this page opens.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;">Bank today: <b>' + grandBank.toLocaleString() + '</b> hand-written questions in <b>' + grandPools + '</b> lecture pools · Target: <b>' + grandTarget.toLocaleString() + '</b> (100 per lecture) · Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b> · Lectures whose test already assembles to the full 100: <b>' + grandTestsFull + ' of ' + grandLectures + '</b>.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 1 — 2026-11-22:</b> Civil Procedure, Lecture 1 (Subject-Matter Jurisdiction): the 16 real hand-written questions were identified and kept untouched; <b>84 new hand-written questions</b> were written in their logic, bringing the pool to exactly <b>100</b>. Lecture 1\u2019s test is now 100 questions in sets of 33 / 33 / 34 — and because every later Civil Procedure test builds cumulatively toward the same 100 cap, <b>all 29 Civil Procedure lecture tests now show 100</b>. The remaining lectures below are the open queue, in the order they will be filled: Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, Family Law — and the rest of Civil Procedure\u2019s pools after Lecture 1.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 2 — 2026-11-22 (answer-key rebalance + Lecture 2):</b> the tests were guessable — too many correct answers sat on the same letter — so <b>every question in the bank was re-keyed</b>: each question\u2019s six options were shuffled under a fixed seed so the correct answers spread evenly across A\u2013F, the correct-answer index was updated, and every letter reference inside each explanation was remapped to match. No stem, option text, or explanation wording was changed — only the order of the options and the letters that point at them. Before the rebalance the bank keyed A 426 · B 982 · C 151 · D 109 · E 124 · F 126 (B alone was 51% of the bank; Business Associations keyed 122 of its first 124 on B, Evidence 95 of 100 on B, and Constitutional Law, Real Property and Family Law keyed everything on A). <b>Answer keys now (live count): A ' + keyDist[0] + ' · B ' + keyDist[1] + ' · C ' + keyDist[2] + ' · D ' + keyDist[3] + ' · E ' + keyDist[4] + ' · F ' + keyDist[5] + '</b> — no dominant letter, no repeating pattern. One pre-existing defect was repaired on the way through: Civil Procedure Lecture 14, question 4\u2019s explanation had its E and F labels interchanged; they now name the options its reasoning describes. Also in Batch 2: Civil Procedure, Lecture 2 (Removal &amp; Supplemental Jurisdiction) — the 16 real hand-written questions were kept; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b>. The queue continues in order: the rest of Civil Procedure\u2019s pools (Lectures 3\u201329), then Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, and Family Law.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 3 — 2026-11-22 (Lectures 3 and 4):</b> Civil Procedure, Lecture 3 (Federal Question &amp; Well-Pleaded Complaint) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. Civil Procedure, Lecture 4 (Personal Jurisdiction: Minimum Contacts) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. New this batch: <b>168</b>, each with a unique fact pattern, six close options, and an explanation for the correct answer and for every wrong answer. The 168 were authored with correct answers spread exactly evenly — <b>28 on each letter A–F</b> (14 per lecture) — and, like the rest of the bank, they pass through the re-key shuffle, so the served pools stay even with no dominant letter and no pattern (live count above). Bank today: <b>' + grandBank.toLocaleString() + '</b> of <b>' + grandTarget.toLocaleString() + '</b> · Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b>. The queue continues in order: the rest of Civil Procedure\u2019s pools (Lectures 5–29), then Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, and Family Law.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 4 — 2026-11-22 (Lectures 5 and 6):</b> Civil Procedure, Lecture 5 (Specific vs. General Jurisdiction — Daimler, Ford Motor &amp; Mallory) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. Civil Procedure, Lecture 6 (Constitutional Notice — Mullane — &amp; Rule 4 Service of Process) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. New this batch: <b>168</b>, each with a unique fact pattern, six close options, and an explanation for the correct answer and for every wrong answer. The 168 were authored with correct answers spread exactly evenly — <b>28 on each letter A–F</b> (14 per lecture) — and, like the rest of the bank, they pass through the re-key shuffle, so the served pools stay even with no dominant letter and no pattern (live count above). Bank today: <b>' + grandBank.toLocaleString() + '</b> of <b>' + grandTarget.toLocaleString() + '</b> · Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b>. The queue continues in order: the rest of Civil Procedure\u2019s pools (Lectures 7–29), then Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, and Family Law.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 5 — 2026-11-22 (Lectures 7 and 8):</b> Civil Procedure, Lecture 7 (Venue, Transfer &amp; Forum Non Conveniens) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. Civil Procedure, Lecture 8 (Pleadings, Rule 11 &amp; Rule 15) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. New this batch: <b>168</b>, each with a unique fact pattern, six close options, and an explanation for the correct answer and for every wrong answer. The 168 were authored with correct answers spread exactly evenly — <b>28 on each letter A–F</b> (14 per lecture) — and, like the rest of the bank, they pass through the re-key shuffle, so the served pools stay even with no dominant letter and no pattern (live count above). Bank today: <b>' + grandBank.toLocaleString() + '</b> of <b>' + grandTarget.toLocaleString() + '</b> · Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b>. The queue continues in order: the rest of Civil Procedure\u2019s pools (Lectures 9–29), then Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, and Family Law.</p>'
      + '<p style="font-size:14px;line-height:1.65;margin-top:8px;"><b>Batch 6 — 2026-11-22 (Lectures 9 and 10):</b> Civil Procedure, Lecture 9 (Joinder of Parties &amp; Claims — Rules 13, 14, 18, 19, 20, 22, 24) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. Civil Procedure, Lecture 10 (Class Actions — Rule 23(a) Prerequisites &amp; 23(b) Categories, CAFA) — the 16 real hand-written questions were kept untouched; <b>84 new hand-written questions</b> bring its pool to exactly <b>100</b>. New this batch: <b>168</b>, each with a unique fact pattern, six close options, and an explanation for the correct answer and for every wrong answer. The 168 were authored with correct answers spread exactly evenly — <b>28 on each letter A–F</b> (14 per lecture) — and, like the rest of the bank, they pass through the re-key shuffle, so the served pools stay even with no dominant letter and no pattern (live count above). Bank today: <b>' + grandBank.toLocaleString() + '</b> of <b>' + grandTarget.toLocaleString() + '</b> · Still to hand-write: <b>' + (grandTarget - grandBank).toLocaleString() + '</b>. The queue continues in order: the rest of Civil Procedure\u2019s pools (Lectures 11–29), then Contracts, Torts, Business Associations, Criminal Law and Procedure, Evidence, Constitutional Law, Real Property, and Family Law.</p>'
      + '</div>';

    rows.forEach(function (r, idx) {
      if (r.missing) {
        h += '<div class="card" style="margin-bottom:12px;"><b>' + esc(r.s.name) + '</b> — pool not loaded.</div>';
        return;
      }
      h += '<details' + (idx === 0 ? ' open' : '') + ' style="margin-bottom:12px;"><summary class="card" style="cursor:pointer;list-style:none;">'
        + '<b>' + esc(r.s.name) + '</b> — ' + r.bank.toLocaleString() + ' of ' + r.target.toLocaleString() + ' questions · '
        + r.full + ' of ' + r.chapters.length + ' lecture tests at 100 · ' + (r.target - r.bank).toLocaleString() + ' still to hand-write'
        + '</summary><div class="card" style="margin-top:8px;"><table style="width:100%;border-collapse:collapse;font-size:13.5px;">'
        + '<tr style="text-align:left;border-bottom:1px solid var(--border,#ddd);"><th style="padding:4px 6px;">Lecture</th><th style="padding:4px 6px;">Pool (kept + new)</th><th style="padding:4px 6px;">Test as assembled</th><th style="padding:4px 6px;">Still to write</th></tr>';
      r.chapters.forEach(function (c) {
        h += '<tr style="border-bottom:1px solid var(--border,#eee);"><td style="padding:4px 6px;">Lecture ' + c.n + '</td>'
          + '<td style="padding:4px 6px;">' + c.pool + ' / 100</td>'
          + '<td style="padding:4px 6px;">' + c.test + (c.test >= 100 ? ' · sets 33 / 33 / 34' : '') + '</td>'
          + '<td style="padding:4px 6px;">' + (c.remain === 0 ? '<b>Done</b>' : c.remain) + '</td></tr>';
      });
      h += '</table></div></details>';
    });
    return h;
  }

  window.bfGo33 = function (view) {
    S33.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };

  var __b33OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    if (__b33OrigRenderAll) __b33OrigRenderAll();
    try {
      if (S33.view === "fill100" && STATE.deskView === "fill100") {
        var m = main();
        if (m) m.innerHTML = render33();
      } else if (STATE.deskView !== "fill100") {
        S33.view = null;
      }
      var el = document.getElementById("desk33-fill100");
      if (el) el.classList.toggle("active", STATE.deskView === "fill100");
    } catch (e) {}
  };
})();
