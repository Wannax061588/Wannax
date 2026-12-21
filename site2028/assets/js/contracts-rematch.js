/* BarForge Contracts — SUBSTANCE video rematch (2026-11-13).
   Mirrors the Civil Procedure substance pass of the same date. Every
   Contracts video assignment (main lecture + Additional Lectures) was
   audited against the chapter's actual lecture materials — its summary,
   Resources, case brief, exam note and NY note — and against what each
   @OwlOrder video actually teaches, per the channel catalogue in
   ~/workspace/owlorder_videos.txt (all 52 Contracts videos).

   What the audit found in the old assignments: the Contracts "Lecture N"
   series had been placed on Chapter N by NUMBER, and the stored
   videoTitle strings claimed on-topic titles the videos do not have.
   Concretely, the old mains were rotated off their doctrine:
   - ch. 4 (Consideration) carried aSCT333Z0rg, the Statute of Frauds
     lecture — that is ch. 5's doctrine; ch. 4's real match is
     hNSBKFMa66Q (Consideration, Promissory Estoppel & Quasi-Contract),
     which had been parked on ch. 7.
   - ch. 5 (Statute of Frauds) carried CBd1IOFeXpk, the Parol Evidence
     lecture — ch. 7's doctrine.
   - ch. 6 (Formation Defenses) carried C8zaZEPZmcs (Termination &
     Revocation of Contracts — discharge doctrine, now an Additional
     Lecture on ch. 18, where discharge lives); ch. 6's real match is
     _0CpFlnTF8Q (Defenses I: Mistake, Fraud & Misrepresentation),
     which had been parked on ch. 8.
   - ch. 8 (Conditions & Substantial Performance) regains 362Z5tNeU_o
     (Conditions, Substantial Performance & Excuse) from ch. 9.
   - ch. 9 (Anticipatory Repudiation) is led by B-yz4q4JMPY (Breach &
     Repudiation); ch. 10 (Impracticability) by D6BzHWmHHZ8
     (Impossibility, Impracticability & Discharge); ch. 3 (Acceptance &
     2-207) by xkJ8kc1ggI4 (UCC Article 2 I: Formation & Battle of the
     Forms), which had been parked on ch. 10.
   - ch. 11 (Remedies) carried 1uiKUVNmMGQ (Warranties & Risk of Loss) —
     that is ch. 15's doctrine and it now leads ch. 15; ch. 11 is led by
     KMVWHvI2ehs (Remedies for Breach). Ch. 12 (Third-Party Rights)
     carried p_GsPGNaVV4 (UCC Remedies & Restitution) — ch. 17's
     doctrine; ch. 12 is led by G8fGgj_nxcw (Third-Party Rights
     Bootcamp). Ch. 13's stored main L__15hLGndU is the Interpretation
     lecture — ch. 7's doctrine, where it now sits as an Additional
     Lecture; the synthesis chapter is led by 4rkAOwbjoXM (The Lifecycle
     of a Deal), the one survey whose substance is the whole deal.
   Additional-Lecture removals (video does not teach the chapter's
   doctrine): 9Y9ThuM06cQ leaves ch. 2 (its capacity half belongs to
   ch. 6, where it now sits); C8zaZEPZmcs leaves ch. 2 (discharge, not
   termination of the power of acceptance); B8ZqlvrRNQs leaves ch. 6
   (its home is ch. 10); 1uiKUVNmMGQ leaves ch. 16 (warranties are not
   rejection / cure / revocation); xkJ8kc1ggI4 leaves ch. 14 (battle of
   the forms is ch. 3); hQ_e9rqG9H8 leaves ch. 12 (joint-and-several
   promisors is not the beneficiaries / assignment doctrine);
   B-yz4q4JMPY and d6e0cRYRJLI leave ch. 19 (general breach lectures do
   not teach 2-306 or 2-609); 4rkAOwbjoXM leaves ch. 20 (it now leads
   ch. 13). Ch. 14's stored main f0CHB9MkyCU (Standard Form Contracts
   and UCC 2-207) is removed: 2-207 is ch. 3's doctrine and the video
   already sits there as an Additional Lecture.
   No channel video teaches ch. 14's doctrine (firm offers 2-205,
   entrusting 2-403, gap-fillers), ch. 19's doctrine (requirements and
   output contracts 2-306, insecurity 2-609, retraction), or ch. 20's
   synthesis brief — those three chapters receive complete created
   lectures (script + narrated video) in contracts-whole-lectures.js,
   and this file clears their YouTube main so the created lecture leads.
   Civil Procedure and the other seven subjects are untouched. */
(function () {
  function apply() {
    if (typeof SUBJECTS_DATA === "undefined") return;
    var subj = null;
    for (var i = 0; i < SUBJECTS_DATA.length; i++) if (SUBJECTS_DATA[i].id === "contracts") subj = SUBJECTS_DATA[i];
    if (!subj) return;

    /* Main lecture per chapter: the @OwlOrder video whose substance IS
       the chapter's doctrine. null = no matching channel video; the
       created whole lecture (contracts-whole-lectures.js) leads. */
    var MAIN = {
      1: ["hb9MbFuhdCs", "Contracts: Lecture 1: The Legal Blueprint (@OwlOrder)"],
      2: ["QsRyc1fn0Hw", "Contracts: Lecture 2: Contract Formation Explained (@OwlOrder)"],
      3: ["xkJ8kc1ggI4", "Contracts: Lecture 17: UCC Article 2 I: Formation & Battle of the Forms (@OwlOrder)"],
      4: ["hNSBKFMa66Q", "Contracts: Lecture 13: Consideration, Promissory Estoppel & Quasi-Contract (@OwlOrder)"],
      5: ["aSCT333Z0rg", "Contracts: Lecture 4: Statute of Frauds: Bar Exam Prep (@OwlOrder)"],
      6: ["_0CpFlnTF8Q", "Contracts: Lecture 14: Defenses I: Mistake, Fraud & Misrepresentation (@OwlOrder)"],
      7: ["CBd1IOFeXpk", "Contracts: Lecture 5: Parol Evidence Rule Blueprint (@OwlOrder)"],
      8: ["362Z5tNeU_o", "Contracts: Lecture 16: Conditions, Substantial Performance & Excuse (@OwlOrder)"],
      9: ["B-yz4q4JMPY", "Contracts: Lecture 7: Breach & Repudiation in Contract Law (@OwlOrder)"],
      10: ["D6BzHWmHHZ8", "Contracts: Lecture 8: Impossibility, Impracticability & Discharge (@OwlOrder)"],
      11: ["KMVWHvI2ehs", "Contracts: Restatement Lecture 15: Remedies for Breach (@OwlOrder)"],
      12: ["G8fGgj_nxcw", "Contracts: Lecture 10: Third-Party Rights Bootcamp (@OwlOrder)"],
      13: ["4rkAOwbjoXM", "Contracts: Additional Lecture 17: The Lifecycle of a Deal (@OwlOrder)"],
      14: null,
      15: ["1uiKUVNmMGQ", "Contracts: Lecture 18: UCC Article 2 II: Warranties & Risk of Loss (@OwlOrder)"],
      16: ["CvflN8Us1xc", "Contracts: Lecture 6: Contract Performance Explained (@OwlOrder)"],
      17: ["4hPkK7as2bo", "Contracts: Lecture 9: Contract Remedies & UCC Explained (@OwlOrder)"],
      18: ["pbD0wbQyKzA", "Contracts: Restatement Lecture 11: Discharge By Assent (@OwlOrder)"],
      19: null,
      20: null
    };

    /* Additional Lectures that FAIL the substance check for the chapter
       they were listed on (see header). Removed from that chapter only;
       each video remains wherever its substance belongs. */
    var REMOVE_EXTRA = {
      2: ["9Y9ThuM06cQ", "C8zaZEPZmcs"],
      6: ["B8ZqlvrRNQs"],
      14: ["xkJ8kc1ggI4"],
      12: ["hQ_e9rqG9H8"],
      16: ["1uiKUVNmMGQ"],
      19: ["B-yz4q4JMPY", "d6e0cRYRJLI"],
      20: ["4rkAOwbjoXM"]
    };

    /* Additional Lectures ADDED where the video's substance teaches the
       chapter's doctrine but the title pass had placed it elsewhere. */
    var ADD_EXTRA = {
      6: [{ id: "9Y9ThuM06cQ", title: "Assent & Capacity in Contract Law (@OwlOrder)" }],
      18: [{ id: "C8zaZEPZmcs", title: "Termination & Revocation of Contracts (@OwlOrder)" }]
    };

    subj.chapters.forEach(function (ch) {
      var m = MAIN[ch.num];
      if (m === null) {
        ch.videoId = null;
        ch.videoTitle = ch.title + " — Complete Lecture (created for BarForge; see Lectures tab)";
      } else if (m) {
        ch.videoId = m[0];
        ch.videoTitle = m[1];
      }
      var extras = (ch.extraVideos || []).slice();
      /* A chapter's main lecture is never repeated as its own extra. */
      extras = extras.filter(function (v) { return !ch.videoId || v.id !== ch.videoId; });
      var rem = REMOVE_EXTRA[ch.num] || [];
      extras = extras.filter(function (v) { return rem.indexOf(v.id) === -1; });
      var seen = {};
      extras.forEach(function (v) { seen[v.id] = true; });
      (ADD_EXTRA[ch.num] || []).forEach(function (v) {
        if (!seen[v.id] && v.id !== ch.videoId) { extras.push(v); seen[v.id] = true; }
      });
      ch.extraVideos = extras;
    });
  }
  apply();
})();
