/* BarForge Torts — SUBSTANCE video rematch (2026-11-13).
   Mirrors the Civil Procedure and Contracts substance passes. Every Torts
   video assignment (main lecture + Additional Lectures) was audited
   against the chapter's actual lecture materials — its summary, Resources,
   case brief, exam note and NY note — and against what each @OwlOrder
   video actually teaches, per the channel catalogue in
   ~/workspace/owlorder_videos.txt (all 42 Torts videos: 20 "Lecture N",
   14 "Additional Lecture N", 8 "Restatement Lecture N"). YouTube refused
   transcript downloads for this pass (rate limit, as on the Contracts
   pass), so the check was run catalogue-against-materials: each video's
   catalogue title states the doctrine it teaches, and it is placed only
   on chapters whose materials teach that same doctrine.

   What the audit found in the old assignments: the Torts "Lecture N"
   mains for chapters 3–8 had been rotated off their doctrine by NUMBER,
   and the stored videoTitle strings claimed on-topic titles the videos
   do not have. Concretely:
   - ch. 3 (Standard of Care) carried cRd-uGvtM90, "Lecture 3: Mastering
     Intentional Torts" — an intentional-torts survey, not standard of
     care. The standard-of-care lecture is cVad3EQzcM0 (Restatement 3).
   - ch. 4 (Actual Causation) carried 6jDJsdhufpk, "Lecture 4:
     Affirmative Defenses in Torts" — defenses, not causation. The
     causation lecture is W1ENqUvTIVA (Lecture 9: Causation in Tort Law).
   - ch. 5 (Proximate Cause) carried yBIWZST7AIo, "Lecture 5: Property
     Torts Explained" — property torts, not proximate cause. The
     proximate-cause lecture is USFBxVL1cvw (Additional 6).
   - ch. 6 (Strict Products Liability) carried zeHBWdy_lyI, "Lecture 6:
     Nuisance in Tort Law" — nuisance, not products. The products
     lectures are NwCKB0TKEsE (Additional 8) and nI1voVO6qwA (Lecture 13).
   - ch. 7 (Defamation) carried _d1UVybqMBc, "Lecture 7: Duty & Land
     Entrants" — duty, not defamation. The defamation lecture is
     nzoPPyMOB0E (Lecture 11: Defamation & Privacy Torts).
   - ch. 8 (Privacy / Economic Torts / Vicarious Liability) carried
     xK2Viw_a-y4, "Lecture 8: Breach of Duty in Negligence" — breach,
     which is ch. 3's doctrine. Ch. 8's anchor lecture is o5y4K2676m0
     (Lecture 14: Vicarious Liability).
   - ch. 17 (Landowner Liability) carried N7nmuxo02AE, a general duty
     lecture, while the land-entrants lecture _d1UVybqMBc (Lecture 7:
     Duty & Land Entrants) sat misfiled as an extra elsewhere; it is
     now ch. 17's main and stays on as ch. 3's extra (landowners).
   Chapters 1, 2, 9–16 and 18–20 kept mains whose substance already
   teaches the chapter's doctrine; their stored titles are corrected to
   the catalogue titles so the button labels tell the truth.
   Two chapters' headline doctrines are taught by NO @OwlOrder video —
   ch. 13 (animals & abnormally dangerous activities) and ch. 18
   (medical malpractice & informed consent) — so each also receives a
   complete BarForge lecture in torts-whole-lectures.js; the partially
   matching videos (strict liability for ch. 13, res ipsa for ch. 18)
   stay on as supporting lectures. Civil Procedure, Contracts and all
   other subjects are untouched. */
(function () {
  function apply() {
    if (typeof SUBJECTS_DATA === "undefined") return;
    var subj = null;
    for (var i = 0; i < SUBJECTS_DATA.length; i++) {
      if (SUBJECTS_DATA[i].id === "torts") { subj = SUBJECTS_DATA[i]; break; }
    }
    if (!subj) return;

    /* The catalogue: every @OwlOrder Torts video, ID -> true title.
       Used to retitle every button so no label claims doctrine the
       video does not teach. */
    var CATALOGUE = {
      "qLWB7d8b5Ms": "Torts: Lecture 1: Intentional Torts Explained (@OwlOrder)",
      "d5ygGz-3REg": "Torts: Lecture 2: Intentional Torts Part 2 (@OwlOrder)",
      "cRd-uGvtM90": "Torts: Lecture 3: Mastering Intentional Torts (@OwlOrder)",
      "6jDJsdhufpk": "Torts: Lecture 4: Affirmative Defenses in Torts (@OwlOrder)",
      "yBIWZST7AIo": "Torts: Lecture 5: Property Torts Explained (@OwlOrder)",
      "zeHBWdy_lyI": "Torts: Lecture 6: Nuisance in Tort Law (@OwlOrder)",
      "_d1UVybqMBc": "Torts: Lecture 7: Duty & Land Entrants in Negligence (@OwlOrder)",
      "xK2Viw_a-y4": "Torts: Lecture 8: Breach of Duty in Negligence (@OwlOrder)",
      "W1ENqUvTIVA": "Torts: Lecture 9: Causation in Tort Law (@OwlOrder)",
      "Pt8XNnk101Q": "Torts: Lecture 10: Tort Damages & Remedies (@OwlOrder)",
      "nzoPPyMOB0E": "Torts: Lecture 11: Defamation & Privacy Torts (@OwlOrder)",
      "JVeXkSj9V_I": "Torts: Lecture 12: Fraud & Misrepresentation (@OwlOrder)",
      "nI1voVO6qwA": "Torts: Lecture 13: Strict & Products Liability (@OwlOrder)",
      "o5y4K2676m0": "Torts: Lecture 14: Vicarious Liability (@OwlOrder)",
      "LBD2xr1OrZ8": "Torts: Lecture 15: Trial Advocate's War Room: Torts (@OwlOrder)",
      "cl-9o5vKl8g": "Torts: Lecture 16: Negligence Defenses: Comparative Fault & Assumption of Risk (@OwlOrder)",
      "NgPWFopoKj4": "Torts: Lecture 17: Joint Tortfeasors: Contribution, Indemnity & Release (@OwlOrder)",
      "ERa3WbGlEm8": "Torts: Lecture 18: Negligence Per Se & Res Ipsa Loquitur (@OwlOrder)",
      "fiC7D_XaSaA": "Torts: Lecture 19: Survival, Wrongful Death & Immunities (@OwlOrder)",
      "WAfq27iDkH0": "Torts: Lecture 20: Economic Torts: Interference & Malicious Prosecution (@OwlOrder)",
      "yZlj9TamIo0": "Torts: Additional Lecture 1: Intentional Torts: Battery and Assault (@OwlOrder)",
      "leHvS3_wURg": "Torts: Additional Lecture 2: Property Torts: Trespass and Conversion (@OwlOrder)",
      "bB2dfEzWoEU": "Torts: Additional Lecture 3: Tort Defenses and the Negligence Standard (@OwlOrder)",
      "6fcRnNLBx6o": "Torts: Additional Lecture 4: Negligence Per Se and Res Ipsa Loquitur (@OwlOrder)",
      "xGAfA2gVCgU": "Torts: Additional Lecture 5: Causation in Fact (@OwlOrder)",
      "USFBxVL1cvw": "Torts: Additional Lecture 6: Proximate Cause (@OwlOrder)",
      "N7nmuxo02AE": "Torts: Additional Lecture 7: The Element of Duty in Tort Law (@OwlOrder)",
      "NwCKB0TKEsE": "Torts: Additional Lecture 8: Products Liability (@OwlOrder)",
      "CEz4c243nw8": "Torts: Additional Lecture 9: Personal Injury and Wrongful Death Damages (@OwlOrder)",
      "VIWihJdQ7wo": "Torts: Additional Lecture 10: Survival Actions and Wrongful Death (@OwlOrder)",
      "xJfycSIPR-Q": "Torts: Additional Lecture 11: Contribution and Indemnity Among Joint Tortfeasors (@OwlOrder)",
      "QLZjdRxYqEQ": "Torts: Additional Lecture 12: Assumption of Risk (@OwlOrder)",
      "KCgV3EyUuV4": "Torts: Additional Lecture 13: Comparative Negligence and Loss Allocation (@OwlOrder)",
      "CwdeDFtiReM": "Torts: Additional Lecture 14: Torts Exam Technique: Issue-Spotting and Analysis (@OwlOrder)",
      "W4FEMvV4y0M": "Torts: Restatement Lecture 1: Introduction to the Restatement of Torts (@OwlOrder)",
      "hR7cFbIfuKo": "Torts: Restatement Lecture 2: Intentional Harm: Trespass and Conversion (@OwlOrder)",
      "cVad3EQzcM0": "Torts: Restatement Lecture 3: Negligence: The Standard of Care (@OwlOrder)",
      "EbYN7b7kYNY": "Torts: Restatement Lecture 4: Causation and Liability (@OwlOrder)",
      "Co80EryXHqc": "Torts: Restatement Lecture 5: Legal Duty (@OwlOrder)",
      "VhvZHQzkvxg": "Torts: Restatement Lecture 6: Liability for Emotional Harm (@OwlOrder)",
      "HSjYrfXpnAo": "Torts: Restatement Lecture 7: Nuisance and Apportionment of Liability (@OwlOrder)",
      "V7AXA-UPa4k": "Torts: Restatement Lecture 8: The Restatement of Torts in Review (@OwlOrder)"
    };

    /* The substance-checked MAIN lecture for each chapter. */
    var MAIN = {
      1: "qLWB7d8b5Ms",
      2: "d5ygGz-3REg",
      3: "cVad3EQzcM0",
      4: "W1ENqUvTIVA",
      5: "USFBxVL1cvw",
      6: "NwCKB0TKEsE",
      7: "nzoPPyMOB0E",
      8: "o5y4K2676m0",
      9: "VhvZHQzkvxg",
      10: "VIWihJdQ7wo",
      11: "NgPWFopoKj4",
      12: "cl-9o5vKl8g",
      13: "nI1voVO6qwA",
      14: "HSjYrfXpnAo",
      15: "JVeXkSj9V_I",
      16: "WAfq27iDkH0",
      17: "_d1UVybqMBc",
      18: "ERa3WbGlEm8",
      19: "Pt8XNnk101Q",
      20: "V7AXA-UPa4k"
    };

    /* Additional Lectures that FAIL the substance check for the chapter
       they were listed on. Removed from that chapter only; each video
       remains wherever its substance belongs. */
    var REMOVE_EXTRA = {
      1: ["_d1UVybqMBc"],
      2: ["6jDJsdhufpk", "bB2dfEzWoEU"]
    };

    /* Additional Lectures ADDED where the video's substance teaches the
       chapter's doctrine but the title pass had placed it elsewhere. */
    var ADD_EXTRA = {
      3: ["_d1UVybqMBc", "xK2Viw_a-y4"],
      12: ["6jDJsdhufpk"],
      16: ["cRd-uGvtM90"],
      17: ["N7nmuxo02AE"],
      20: ["CwdeDFtiReM"]
    };

    subj.chapters.forEach(function (ch) {
      var mainId = MAIN[ch.num];
      if (mainId) {
        ch.videoId = mainId;
        ch.videoTitle = CATALOGUE[mainId];
      }
      var extras = (ch.extraVideos || []).slice();
      /* A chapter's main lecture is never repeated as its own extra. */
      extras = extras.filter(function (v) { return !ch.videoId || v.id !== ch.videoId; });
      var rem = REMOVE_EXTRA[ch.num] || [];
      extras = extras.filter(function (v) { return rem.indexOf(v.id) === -1; });
      var seen = {};
      extras.forEach(function (v) { seen[v.id] = true; });
      (ADD_EXTRA[ch.num] || []).forEach(function (id) {
        if (!seen[id] && id !== ch.videoId) {
          extras.push({ id: id, title: CATALOGUE[id] });
          seen[id] = true;
        }
      });
      /* Retitle every extra from the catalogue so labels are truthful. */
      extras.forEach(function (v) { if (CATALOGUE[v.id]) v.title = CATALOGUE[v.id]; });
      ch.extraVideos = extras;
    });
  }
  apply();
})();
