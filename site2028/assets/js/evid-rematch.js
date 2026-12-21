/* BarForge Evidence — SUBSTANCE video rematch (2026-11-13).
   Every Evidence video assignment (main lecture + Additional Lectures)
   was audited against the chapter's actual lecture materials — its
   title, summary, Resources, exam note and NY note — and against what
   each @OwlOrder Evidence lecture actually teaches, per the channel
   catalogue in ~/workspace/owlorder_videos.txt (all 20 Evidence
   lectures, Lectures 1–20).

   What the audit found in the old assignments: the mains ran BY NUMBER,
   not by substance, and several lectures were duplicated across
   chapters while the lecture that actually teaches a chapter sat on
   the wrong one:
   - ch. 2 (Character, Habit & Policy Exclusions) carried IDuFd3AoQvs,
     "Masterclass: Foundations" — a foundations survey — while
     QDTRLAnzXy0, "Character, Acts & Habit," the lecture that teaches
     ch. 2's doctrine, sat as ch. 3's main.
   - ch. 3 (Witness Competency, Impeachment & Prior Convictions)
     therefore had no impeachment lecture as its main; jr-7PLRIWvw,
     "Impeachment & Credibility," was parked on ch. 18.
   - ch. 5 (Hearsay Exceptions survey, Crawford & CPLR 4519) carried
     E8LzZ_zV1lY, "FRE 801(d) Masterclass" — the exemptions lecture,
     which is ch. 4's second half (801(d)(1) and 801(d)(2) are in
     ch. 4's title) — while lIEtcJaC02g, "Advanced Hearsay," the
     survey of the exceptions themselves, was only an extra.
   - Duplicated extras removed: tZOhMEVvBzA appeared on chs. 1 and 9;
     lIEtcJaC02g on chs. 4, 5, 11 and 12; IDuFd3AoQvs on chs. 1, 2
     and 7; QDTRLAnzXy0 on chs. 2, 3, 14 and 18.
   - mlVfvUuvfeQ, "Core Doctrines," is a general review lecture; it
     belongs on the ch. 19 synthesis capstone, not on ch. 1.
   - lnfWJiftLmE, "Master Formula: Mixed Evidence Problems," is a
     mixed-problem drill; it belongs on the ch. 20 final simulation,
     not only on ch. 19.

   Substance-matched mains now: ch. 1 keeps Lecture 1 (relevance);
   ch. 2 takes "Character, Acts & Habit"; ch. 3 takes "Impeachment &
   Credibility" with "Witness Testimony Masterclass" as its extra;
   ch. 4 keeps "Hearsay Architecture" and gains the 801(d) lecture as
   the extra for its exemptions half; ch. 5 takes "Advanced Hearsay"
   with the 803, 804 and Confrontation lectures as extras; ch. 6 keeps
   "Evidentiary Privileges"; ch. 7 keeps "Article X Masterclass" (the
   original-writing half) with "Foundations" (authentication) as
   extra; ch. 8 keeps "Confrontation Clause"; ch. 9 keeps
   "Architecture of Proof" (burdens, presumptions, judicial notice);
   chs. 11–13 keep the 803, Records and 804 lectures; ch. 19 keeps
   "Masterclass: Trial Practice"; ch. 20 keeps "Preservation" — the
   objections-and-the-record lecture, which is the substance of an
   objections drill — and gains "Master Formula" as its extra.
   Chapters 10, 14, 15, 16, 17 and 18 are taught by no channel lecture
   (privileges II, the 404(b)/412–415 deep dive, Daubert gatekeeping,
   demonstrative evidence, and both New York chapters); they receive
   complete created lectures in evid-whole-lectures.js. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "evidence") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["IyzG-F4n6Ps", "Evidence Lecture 1 · Relevance & FRE 401–403 (@OwlOrder)"],
    2: ["QDTRLAnzXy0", "Character, Acts & Habit (@OwlOrder)"],
    3: ["jr-7PLRIWvw", "Impeachment & Credibility (@OwlOrder)"],
    4: ["xYSkDkb--Yc", "Hearsay Architecture (@OwlOrder)"],
    5: ["lIEtcJaC02g", "Advanced Hearsay (@OwlOrder)"],
    6: ["TbZKvdvFIDo", "Evidentiary Privileges (@OwlOrder)"],
    7: ["l7c0oO0fIAM", "Article X Masterclass — Original Writing Rule (@OwlOrder)"],
    8: ["bn_-Cnv5QC0", "Confrontation Clause (@OwlOrder)"],
    9: ["tZOhMEVvBzA", "Architecture of Proof (@OwlOrder)"],
    10: null,
    11: ["--G3MDb50gw", "Hearsay Exceptions: FRE 803 (@OwlOrder)"],
    12: ["FZX1TCQpnTg", "Records & Residual Hearsay (@OwlOrder)"],
    13: ["WaHqNwTq4Kw", "FRE 804 Masterclass (@OwlOrder)"],
    14: null,
    15: null,
    16: null,
    17: null,
    18: null,
    19: ["dHZztUxI_xM", "Masterclass: Trial Practice (@OwlOrder)"],
    20: ["Oxv4-Q9CAek", "Preservation: Objections, Rulings & the Record (@OwlOrder)"]
  };

  var SET_EXTRA = {
    1: [
      { id: "IDuFd3AoQvs", title: "Masterclass: Foundations (@OwlOrder)" }
    ],
    2: [
      { id: "1jT9fF1qDfM", title: "Policy Exclusions in Evidence (@OwlOrder)" }
    ],
    3: [
      { id: "Zn-pP0bpnac", title: "Witness Testimony Masterclass (@OwlOrder)" }
    ],
    4: [
      { id: "E8LzZ_zV1lY", title: "FRE 801(d) Masterclass (@OwlOrder)" }
    ],
    5: [
      { id: "--G3MDb50gw", title: "Hearsay Exceptions: FRE 803 (@OwlOrder)" },
      { id: "WaHqNwTq4Kw", title: "FRE 804 Masterclass (@OwlOrder)" },
      { id: "bn_-Cnv5QC0", title: "Confrontation Clause (@OwlOrder)" }
    ],
    7: [
      { id: "IDuFd3AoQvs", title: "Masterclass: Foundations (@OwlOrder)" }
    ],
    10: [
      { id: "TbZKvdvFIDo", title: "Evidentiary Privileges (@OwlOrder)" }
    ],
    13: [
      { id: "FZX1TCQpnTg", title: "Records & Residual Hearsay (@OwlOrder)" }
    ],
    14: [
      { id: "QDTRLAnzXy0", title: "Character, Acts & Habit (@OwlOrder)" }
    ],
    18: [
      { id: "jr-7PLRIWvw", title: "Impeachment & Credibility (@OwlOrder)" },
      { id: "QDTRLAnzXy0", title: "Character, Acts & Habit (@OwlOrder)" }
    ],
    19: [
      { id: "mlVfvUuvfeQ", title: "Core Doctrines (@OwlOrder)" }
    ],
    20: [
      { id: "lnfWJiftLmE", title: "Master Formula: Mixed Evidence Problems (@OwlOrder)" }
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
