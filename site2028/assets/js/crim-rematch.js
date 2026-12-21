/* BarForge Criminal Law and Procedure — SUBSTANCE video rematch (2026-11-13).
   Every Criminal Law video assignment (main lecture + Additional Lectures)
   was audited against the chapter's actual lecture materials — its summary,
   Resources, case brief, exam note and NY note — and against what each
   @OwlOrder Criminal Law lecture actually teaches, per the channel
   catalogue in ~/workspace/owlorder_videos.txt (all 20 Criminal Law
   lectures, Lectures 1–20).

   What the audit found in the old assignments: chapters 3–5 carried the
   channel's lectures BY NUMBER, not by substance:
   - ch. 3 (Inchoate Crimes & Accomplice Liability) carried 6QoD-uK9z7M,
     "Homicide II: Degrees & Doctrines" — homicide doctrine, not inchoate.
   - ch. 4 (Fourth Amendment Searches & Katz) carried _BaLA0-lK_E,
     "Homicide Legal Structures" — homicide again, not search law.
   - ch. 5 (Miranda & Sixth Amendment Counsel) carried YKrJ_cRB538,
     "Criminal Attempt" — attempt doctrine, not interrogation law.
   - ch. 11 (Electronic Surveillance & Carpenter) carried B_yImlulngg,
     "Warrants Demystified" — general warrant doctrine, not digital
     privacy; the warrants lecture belongs on ch. 4.
   - ch. 12 (Confessions Deep Dive) carried aMPNWGw036w, "Miranda &
     Interrogation" — Miranda basics are ch. 5's doctrine; ch. 12 goes
     underneath Miranda (voluntariness, deliberate elicitation), which no
     channel lecture teaches.
   - ch. 19 (NY Criminal Procedure) carried cZQBIu3kmCA, "Criminal
     Procedure Masterclass" — a general survey that teaches no New York
     practice; it is rehomed to ch. 14 as a survey extra.

   Substance-matched mains now: ch. 2 keeps Homicide: Murder & Malice and
   gains both remaining homicide lectures as extras (Homicide II, Homicide
   Legal Structures); ch. 3 ← Inchoate Crimes Masterclass (+ Criminal
   Attempt, Accomplice Liability); ch. 4 ← Fourth Amendment (+ Warrants
   Demystified); ch. 5 ← Miranda & Interrogation; ch. 10 keeps Warrant
   Exceptions I and gains Warrant Exceptions II (previously unlinked);
   ch. 14 keeps From Accusation to Trial (+ Criminal Procedure
   Masterclass as survey extra); ch. 20 keeps Common Law Larceny
   (+ Theft Offenses). Chs. 1, 6, 7, 8, 16 already matched and are
   confirmed, not changed in substance.

   No channel lecture teaches the doctrine of chs. 9 (Terry Stops &
   Arrests), 11 (Carpenter & Digital Privacy), 12 (Confessions Deep
   Dive), 13 (Pretrial Identification), 15 (Double Jeopardy), 17 (Plea
   Bargaining), 18 (Sentencing & Apprendi), or 19 (NY Criminal
   Procedure). Those eight chapters get complete created lectures in
   crim-whole-lectures.js (full script + narrated video), so their mains
   are set to null here. All 20 channel Criminal Law lectures end up
   placed, each on a chapter whose doctrine it teaches.
   This script only reassigns videos; no content is changed. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "crim") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["zSJ--pykI3I", "Criminal Law Lecture 1 · Criminal Liability Explained (@OwlOrder)"],
    2: ["qSW2lAReGyo", "Homicide: Murder & Malice (@OwlOrder)"],
    3: ["YuuBJA1x8Bw", "Inchoate Crimes Masterclass (@OwlOrder)"],
    4: ["6SnvFNAMYbw", "Fourth Amendment (@OwlOrder)"],
    5: ["aMPNWGw036w", "Miranda & Interrogation (@OwlOrder)"],
    6: ["Dfe3vCq5ZA4", "Justifications & Excuses (@OwlOrder)"],
    7: ["GUFA9TRHh_0", "Mental Condition Defenses (@OwlOrder)"],
    8: ["SIoWmtPTv9s", "Suppression & Remedies (@OwlOrder)"],
    9: null,
    10: ["K2DKGIoVs_U", "Warrant Exceptions I (@OwlOrder)"],
    11: null,
    12: null,
    13: null,
    14: ["bp1BR2RjidY", "From Accusation to Trial (@OwlOrder)"],
    15: null,
    16: ["_DsGI8KtRRI", "Trial, Proof & Rights (@OwlOrder)"],
    17: null,
    18: null,
    19: null,
    20: ["ydTiCByrDps", "Common Law Larceny (@OwlOrder)"]
  };

  var SET_EXTRA = {
    2: [
      { id: "6QoD-uK9z7M", title: "Homicide II: Degrees & Doctrines (@OwlOrder)" },
      { id: "_BaLA0-lK_E", title: "Homicide Legal Structures (@OwlOrder)" }
    ],
    3: [
      { id: "YKrJ_cRB538", title: "Criminal Attempt (@OwlOrder)" },
      { id: "DPu-N6-zNt4", title: "Accomplice Liability (@OwlOrder)" }
    ],
    4: [
      { id: "B_yImlulngg", title: "Warrants Demystified (@OwlOrder)" }
    ],
    10: [
      { id: "EsQqXIsMj_c", title: "Warrant Exceptions II (@OwlOrder)" }
    ],
    14: [
      { id: "cZQBIu3kmCA", title: "Criminal Procedure Masterclass (@OwlOrder)" }
    ],
    20: [
      { id: "y19plz9tBRE", title: "Theft Offenses (@OwlOrder)" }
    ]
  };

  subj.chapters.forEach(function (ch) {
    if (!(ch.num in MAIN)) return;
    var m = MAIN[ch.num];
    if (m === null) {
      ch.videoId = null;
      ch.videoTitle = ch.title + " — Complete Lecture (created for BarForge; see Lectures tab)";
      ch.extraVideos = [];
    } else {
      ch.videoId = m[0];
      ch.videoTitle = m[1];
      if (SET_EXTRA[ch.num]) ch.extraVideos = SET_EXTRA[ch.num].slice();
    }
  });
})();
