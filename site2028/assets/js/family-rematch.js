/* BarForge Family Law — SUBSTANCE video rematch (2026-11-13).
   Every Family Law video assignment (main lecture + Additional
   Lectures) was audited against the chapter's actual lecture materials —
   its title, summary, Resources, exam note and NY note — and against
   what each @OwlOrder Family Law lecture actually teaches, per the
   channel catalogue in ~/workspace/owlorder_videos.txt (all 20 Family
   Law lectures, Lectures 1–20). NOTE ON METHOD: YouTube refused
   transcript downloads for this channel during this pass (the same
   block recorded for Evidence and Constitutional Law), so each
   placement was fixed by reading the chapter's full lecture materials
   against the lecture's own catalogue subject — a doctrine match,
   not a number match.

   What the audit found in the old assignments: chapters 1–5 of app.js
   carried the channel's lectures BY NUMBER, not by substance:
   - ch. 3 (Equitable Distribution: classification, valuation,
     distribution) carried lD5-I6FW8rw, "Divorce Process & Interim
     Relief" — a procedure lecture — while KtatjLNK8Uk, "Property
     Classification," sat on ch. 5. Classification now mains ch. 3,
     with BprOiHFRBqg, "Equitable Distribution," as its extra for the
     distribution half; BprOiHFRBqg keeps its own main on ch. 7, the
     property-division deep dive.
   - ch. 4 (Custody under the UCCJEA, Support under UIFSA, Parentage)
     carried G6Zk29HxG98, "Divorce Jurisdiction & Divisible Divorce."
     bA9w1UNhzfI, "Custody Jurisdiction (UCCJEA)," now mains ch. 4,
     with the UIFSA and Parentage lectures as extras — the chapter's
     title names all three doctrines. The divisible-divorce lecture
     moves to ch. 6, the divorce chapter it belongs to.
   - ch. 5 (Modification, Relocation, Adoption, Protection survey)
     carried the Property Classification lecture. mU6FU7lFQD4,
     "Relocation & Custody Modification," now mains ch. 5, with the
     support-modification and adoption lectures as extras for the
     survey's other pillars.
   - ch. 6 (Divorce Grounds & Procedure) had NO main at all, although
     the channel's two divorce lectures sat on it as extras:
     lD5-I6FW8rw, "Divorce Process & Interim Relief," now mains it,
     with G6Zk29HxG98 as its extra.
   - ch. 19 (Synthesis Capstone) had no main; 8ot5M2zOa5o, "Family
     Law Exam Method" — the channel's cross-doctrine method lecture —
     sat on ch. 20, whose chapter is a timed simulation drill. The
     method lecture now mains the synthesis capstone it teaches, and
     ch. 20 receives a complete created lecture built as a timed
     simulation in family-whole-lectures.js.
   - Extras pruned to substance: the Child Support Modification
     lecture off ch. 9 (guidelines calculation is ch. 9's doctrine;
     modification is ch. 5's), the generic Child Custody lecture off
     ch. 4 (kept on ch. 10, the custody deep dive), and the
     ch. 2/ch. 7 mains off chs. 1 and 3 where they were duplicated.
   Four chapters are taught by no channel lecture as their own
   subject — ch. 13 (Family Offenses & Orders of Protection),
   ch. 15 (Nonmarital Families), ch. 16 (Premarital & Separation
   Agreements Deep Dive: drafting, challenges, merger — the survey
   lecture mains ch. 2), and ch. 18 (Matrimonial Procedure &
   Temporary Relief in depth; the process lecture mains ch. 6) —
   plus ch. 20 (Final Timed Simulation). Each receives a complete
   created lecture in family-whole-lectures.js, with the nearest
   channel lecture kept as an extra where one exists. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "family") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["YEkbeyeCz6Y", "Mechanics of Marriage (@OwlOrder)"],
    2: ["-PjT76rsyQw", "Premarital & Marital Agreements (@OwlOrder)"],
    3: ["KtatjLNK8Uk", "Property Classification (@OwlOrder)"],
    4: ["bA9w1UNhzfI", "Custody Jurisdiction (UCCJEA) (@OwlOrder)"],
    5: ["mU6FU7lFQD4", "Relocation & Custody Modification (@OwlOrder)"],
    6: ["lD5-I6FW8rw", "Divorce Process & Interim Relief (@OwlOrder)"],
    7: ["BprOiHFRBqg", "Equitable Distribution (@OwlOrder)"],
    8: ["ccVlQo29GOM", "Spousal Maintenance (@OwlOrder)"],
    9: ["8VnnxE4lIrc", "Child Support Guidelines (@OwlOrder)"],
    10: ["xLe5w9JbI6g", "Custody: Best Interests & Emergency Orders (@OwlOrder)"],
    11: ["AXvIftFoqE4", "Parentage (@OwlOrder)"],
    12: ["yk6XZe-zp0s", "Adoption (@OwlOrder)"],
    13: null,
    14: ["-uwA4nDtyuY", "Termination of Parental Rights & ICWA (@OwlOrder)"],
    15: null,
    16: null,
    17: ["lUAIQt-Zg28", "Interstate Enforcement (UIFSA) (@OwlOrder)"],
    18: null,
    19: ["8ot5M2zOa5o", "Family Law Exam Method (@OwlOrder)"],
    20: null
  };

  var SET_EXTRA = {
    1: [
      { id: "F0w-HJ4dOAY", title: "Child Custody (@OwlOrder)" }
    ],
    2: [
      { id: "YEkbeyeCz6Y", title: "Mechanics of Marriage (@OwlOrder)" }
    ],
    3: [
      { id: "BprOiHFRBqg", title: "Equitable Distribution (@OwlOrder)" }
    ],
    4: [
      { id: "lUAIQt-Zg28", title: "Interstate Enforcement (UIFSA) (@OwlOrder)" },
      { id: "AXvIftFoqE4", title: "Parentage (@OwlOrder)" }
    ],
    5: [
      { id: "lNb6YMZvwjU", title: "Child Support Modification & Enforcement (@OwlOrder)" },
      { id: "yk6XZe-zp0s", title: "Adoption (@OwlOrder)" }
    ],
    6: [
      { id: "G6Zk29HxG98", title: "Divorce Jurisdiction & Divisible Divorce (@OwlOrder)" }
    ],
    7: [
      { id: "KtatjLNK8Uk", title: "Property Classification (@OwlOrder)" }
    ],
    10: [
      { id: "F0w-HJ4dOAY", title: "Child Custody (@OwlOrder)" }
    ],
    11: [
      { id: "HNLD2dEiLA4", title: "Assisted Reproduction (@OwlOrder)" },
      { id: "vSOwBiKVeuA", title: "Nonparent Rights (@OwlOrder)" }
    ],
    12: [
      { id: "-uwA4nDtyuY", title: "Termination of Parental Rights & ICWA (@OwlOrder)" }
    ],
    16: [
      { id: "-PjT76rsyQw", title: "Premarital & Marital Agreements (@OwlOrder)" }
    ],
    17: [
      { id: "bA9w1UNhzfI", title: "Custody Jurisdiction (UCCJEA) (@OwlOrder)" }
    ],
    18: [
      { id: "lD5-I6FW8rw", title: "Divorce Process & Interim Relief (@OwlOrder)" }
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
