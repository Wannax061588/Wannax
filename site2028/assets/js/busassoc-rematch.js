/* BarForge Business Associations — SUBSTANCE video rematch (2026-11-13).
   Every Business Associations video assignment (main lecture + Additional
   Lectures) was audited against the chapter's actual lecture materials —
   its summary, Resources, case brief, exam note and NY note — and against
   what each @OwlOrder video actually teaches, per the channel catalogue in
   ~/workspace/owlorder_videos.txt (all 27 Business Associations videos).

   What the audit found in the old assignments: chapters 2–5 carried the
   channel's agency lectures by NUMBER, not by substance. All four are
   agency doctrine and all four belong on ch. 1 (Agency Authority):
   - ch. 2 (General Partnerships / RUPA) carried WbZwsVosSDc, "Actual
     Authority in Agency Law" — agency, not partnership law.
   - ch. 3 (Corporate Formation & Piercing) carried GeqXgtEKvRw, "Apparent
     Authority & Ratification" — agency, not formation.
   - ch. 4 (Fiduciary Duties & Derivative Suits) carried Ps7iSG1d4KQ,
     "Agent & Principal Liability" — agency, not fiduciary doctrine.
   - ch. 5 (Close Corporations & LLC Operating Agreements) carried
     10r6LyyBN0s, "Vicarious Liability in Agency" — respondeat superior,
     which is ch. 1's doctrine.
   All four are rehomed to ch. 1 below (one already sat there as an extra).

   Substance-matched mains now: ch. 2 ← Partnership Formation; ch. 3 ←
   Corporate Formation (+ Incorporation & Internal Affairs as an extra);
   ch. 4 ← Duty of Loyalty Masterclass (+ Business Judgment Rule and
   Corporate Decision-Making as extras); ch. 5 ← LLC Formation & Operating
   Agreements (+ LLC Management & Member Rights); ch. 6 ← LPs & LLPs
   Explained; ch. 7 ← Agency and Business Forms; ch. 9 ← Shareholder
   Voting and the Proxy Machine (+ Judicial Protection of Shareholder
   Voting, Corporate Structure); ch. 12 ← Shareholder Litigation;
   ch. 14 ← Federal Securities Regulation and Exemptions; ch. 16 ← LLC
   Duties & Liability; ch. 18 ← Corporate Foundations and Agency Costs
   (+ Introduction to Corporate Law, Review).

   No channel video teaches the doctrine of chs. 8 (Partnership
   Dissolution & Buyout), 10 (Dividends & Repurchases), 11 (Mergers &
   Appraisal), 13 (Revlon / Unocal / Entire Fairness), 15 (Corporate
   Dissolution), 17 (Inspection Rights § 220 / BCL § 624), or 19 (Benefit
   & Nonprofit Corporations). Those seven chapters get complete created
   lectures in busassoc-whole-lectures.js (full script + narrated video),
   so their mains are set to null here, exactly as in the Contracts pass.
   This script only reassigns videos; no content is changed. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "busassoc") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["U7ibDn77VVc", "Agency Relationships Explained (@OwlOrder)"],
    2: ["196kg3ceqNM", "Partnership Formation (@OwlOrder)"],
    3: ["3zpfmFAn8bA", "Corporate Formation (@OwlOrder)"],
    4: ["QU7QdufGR7M", "Duty of Loyalty Masterclass (@OwlOrder)"],
    5: ["SuckWLUbuHw", "LLC Formation & Operating Agreements (@OwlOrder)"],
    6: ["aJTs9WFosWQ", "LPs & LLPs Explained (@OwlOrder)"],
    7: ["MSgYX-Ez6DM", "Agency and Business Forms (@OwlOrder)"],
    8: null,
    9: ["LsZKNsZ3BQ8", "Shareholder Voting and the Proxy Machine (@OwlOrder)"],
    10: null,
    11: null,
    12: ["dspk32zSLEo", "Shareholder Litigation (@OwlOrder)"],
    13: null,
    14: ["8RFje60tYI8", "Federal Securities Regulation and Exemptions (@OwlOrder)"],
    15: null,
    16: ["N2DsZRhBHjE", "LLC Duties & Liability (@OwlOrder)"],
    17: null,
    18: ["RWarc3iIZB8", "Corporate Foundations and Agency Costs (@OwlOrder)"],
    19: null
  };

  var SET_EXTRA = {
    1: [
      { id: "WbZwsVosSDc", title: "Actual Authority in Agency Law (@OwlOrder)" },
      { id: "GeqXgtEKvRw", title: "Apparent Authority & Ratification (@OwlOrder)" },
      { id: "Ps7iSG1d4KQ", title: "Agent & Principal Liability (@OwlOrder)" },
      { id: "10r6LyyBN0s", title: "Vicarious Liability in Agency — Respondeat Superior (@OwlOrder)" }
    ],
    2: [
      { id: "V7L0Q3a5euA", title: "Partnership Authority & Management (@OwlOrder)" },
      { id: "zTQ0XBhza6g", title: "Partnership Liability (@OwlOrder)" },
      { id: "fxpRoKXP2OQ", title: "Partnership Fiduciary Duties (@OwlOrder)" }
    ],
    3: [
      { id: "vdugOklQ74c", title: "Incorporation and the Internal Affairs Doctrine (@OwlOrder)" }
    ],
    4: [
      { id: "TRHbPAJ0OR8", title: "Business Judgment Rule (@OwlOrder)" },
      { id: "5Ri0DW5Z5wo", title: "Corporate Decision-Making (@OwlOrder)" }
    ],
    5: [
      { id: "aiv91GBG0gI", title: "LLC Management & Member Rights (@OwlOrder)" }
    ],
    9: [
      { id: "us2-b1eht8E", title: "Judicial Protection of Shareholder Voting (@OwlOrder)" },
      { id: "59e_7qCJg1c", title: "Corporate Structure (@OwlOrder)" }
    ],
    18: [
      { id: "_UvD7EyUdkM", title: "Introduction to Corporate Law (@OwlOrder)" },
      { id: "Rak9EDMnCdU", title: "Business Associations Review (@OwlOrder)" }
    ]
  };

  subj.chapters.forEach(function (ch) {
    if (!(ch.num in MAIN)) return;
    var m = MAIN[ch.num];
    if (m === null) {
      ch.videoId = null;
      ch.videoTitle = ch.title + " — Complete Lecture (created for BarForge; see Lectures tab)";
    } else {
      ch.videoId = m[0];
      ch.videoTitle = m[1];
    }
    var extras = (SET_EXTRA[ch.num] || []).slice();
    extras = extras.filter(function (v) { return v.id !== ch.videoId; });
    ch.extraVideos = extras;
  });
})();
