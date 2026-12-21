/* BarForge Constitutional Law — SUBSTANCE video rematch (2026-11-13).
   Every Constitutional Law video assignment (main lecture + Additional
   Lectures) was audited against the chapter's actual lecture materials —
   its title, summary, Resources, exam note and NY note — and against what
   each @OwlOrder Constitutional Law lecture actually teaches, per the
   channel catalogue in ~/workspace/owlorder_videos.txt (all 20
   Constitutional Law lectures, Lectures 1–20, plus the channel's takings
   lecture catalogued under Real Property).

   What the audit found in the old assignments: chapters 1–5 of app.js
   carried the channel's Lectures 1–5 BY NUMBER, not by substance, and
   chapters 6–20 sat on Script placeholders even though the channel
   teaches most of their doctrine:
   - ch. 2 (Congressional Powers) carried tS3texIdTT0, "The Gatekeeper's
     Gauntlet (Judicial Power)" — a standing/judicial-power lecture —
     while y3da9NOOpEE, "Congressional Power," the lecture that teaches
     ch. 2's doctrine, sat on ch. 3.
   - ch. 3 (Executive Power / Youngstown) carried that Congressional
     Power lecture, while 4sBSKKL3Zy0, "Separation of Powers" (the
     Youngstown framework lecture), sat on ch. 5.
   - ch. 4 (Equal Protection & Affirmative Action) carried
     iylLGT9iQQ0, "Federalism Masterclass" — federalism is ch. 7's
     doctrine — while lDfgjzyCKOs, "Equal Protection & Race," had no
     chapter at all.
   - ch. 5 (Substantive Due Process & First Amendment intro) carried
     the Separation of Powers lecture, while ty_MIQvl2Tg, "Substantive
     Due Process," had no chapter.
   - Lectures 6–20 (Presidential Power, Administrative Action, State
     Action & Incorporation, Procedural Due Process, Substantive Due
     Process, both Equal Protection lectures, both Fundamental Rights
     lectures, both speech lectures, both religion lectures, Limits,
     and Constitutional Remedies) were linked to NO chapter; they are
     now placed on the chapters whose doctrine they teach.
   Three chapters' headline doctrines are taught by no channel lecture —
   ch. 14 (Second Amendment), ch. 17 (Voting Rights), and ch. 20 (the
   final synthesis) — so each receives a complete created lecture in
   conlaw-whole-lectures.js instead of a mismatched video. Ch. 15
   (Takings) takes the channel's takings lecture xKgyWM5IRlE, "Zoning &
   Takings," catalogued under Real Property: its substance IS the
   Takings Clause doctrine (Penn Central, Loretto, Lucas) this chapter
   teaches. No video is used as a main or additional lecture on more
   than one chapter. Nothing else is changed. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "conlaw") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["IKfNN54DKzs", "Constitutional Architecture (@OwlOrder)"],
    2: ["y3da9NOOpEE", "Congressional Power (@OwlOrder)"],
    3: ["4sBSKKL3Zy0", "Separation of Powers (@OwlOrder)"],
    4: ["lDfgjzyCKOs", "Equal Protection & Race (@OwlOrder)"],
    5: ["ty_MIQvl2Tg", "Substantive Due Process (@OwlOrder)"],
    6: ["itRCkDlySI8", "Administrative Action (@OwlOrder)"],
    7: ["iylLGT9iQQ0", "Federalism Masterclass (@OwlOrder)"],
    8: ["Pvyg9mBpQJQ", "Limits — the Modern Boundaries of Federal Power (@OwlOrder)"],
    9: ["tiCTjdoSIbo", "State Action & Incorporation (@OwlOrder)"],
    10: ["n3zjKkcKqiU", "Equal Protection II (@OwlOrder)"],
    11: ["LWGEkdsFKjc", "First Amendment: Speech (@OwlOrder)"],
    12: ["TlGPms_OwAA", "First Amendment Matrix (@OwlOrder)"],
    13: ["UpxooE2QunQ", "The Establishment Clause (@OwlOrder)"],
    14: null,
    15: ["xKgyWM5IRlE", "Zoning & Takings (@OwlOrder)"],
    16: ["OT-638loNBA", "Procedural Due Process (@OwlOrder)"],
    17: null,
    18: ["WDFm1n39RFk", "Presidential Power (@OwlOrder)"],
    19: ["tS3texIdTT0", "The Gatekeeper's Gauntlet — Judicial Power (@OwlOrder)"],
    20: null
  };
  var SET_EXTRA = {
    4: [
      { id: "ZtLQhlhFh64", title: "Fundamental Rights I (@OwlOrder)" }
    ],
    10: [
      { id: "AQ4DLQ4T5F0", title: "Fundamental Rights II (@OwlOrder)" }
    ],
    13: [
      { id: "lhWaaIdij0E", title: "The Free Exercise Clause (@OwlOrder)" }
    ],
    20: [
      { id: "dCk5ASeNNvc", title: "Constitutional Remedies (@OwlOrder)" }
    ]
  };

  subj.chapters.forEach(function (ch) {
    if (!(ch.num in MAIN)) return;
    var m = MAIN[ch.num];
    if (m === null) {
      ch.videoId = null;
      ch.videoTitle = ch.title + " — Complete Lecture (created for BarForge; see Lectures tab)";
      ch.extraVideos = SET_EXTRA[ch.num] ? SET_EXTRA[ch.num].slice() : [];
    } else {
      ch.videoId = m[0];
      ch.videoTitle = m[1];
      ch.extraVideos = SET_EXTRA[ch.num] ? SET_EXTRA[ch.num].slice() : [];
    }
  });
})();
