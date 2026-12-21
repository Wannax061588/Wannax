/* BarForge Real Property — SUBSTANCE video rematch (2026-11-13).
   Every Real Property video assignment (main lecture + Additional
   Lectures) was audited against the chapter's actual lecture materials —
   its title, summary, Resources, exam note and NY note — and against what
   each @OwlOrder Real Property lecture actually teaches, per the channel
   catalogue in ~/workspace/owlorder_videos.txt (both Real Property
   series: Lectures 1–14 and Lectures 1–20, plus the Fair Housing
   lecture, Lecture 19 of the second series). NOTE ON METHOD: YouTube
   refused transcript downloads for this channel during this pass (the
   same block recorded for Evidence and Constitutional Law), so each
   placement was fixed by reading the chapter's full lecture materials
   against the lecture's own catalogue subject and the doctrine its
   series position covers — and every placement below is a doctrine
   match, not a number match.

   What the audit found in the old assignments: chapters 1–5 of app.js
   carried videos BY NUMBER from mixed series, and the Additional
   Lectures were stacked by title keywords:
   - ch. 3 (Landlord-Tenant: habitability, constructive eviction,
     mitigation) carried O-zS6nGU-_8, "Future Interests & RAP" — an
     estates lecture — while both landlord-tenant lectures sat as
     extras. J3IAF2xOlnI, "Landlord-Tenant Law," now mains ch. 3;
     -XLDhIasuRY, the second series' landlord-tenant lecture, mains
     the ch. 9 assignments/subleases deep dive, its own subject.
   - ch. 4 (Easements, Real Covenants, Equitable Servitudes) carried
     DNLjHTG6FMs, "Co-Ownership" — a concurrent-estates lecture.
     PSQpD1vII54, "Easements and Promises," teaches exactly ch. 4's
     two halves (easements + running promises) and now mains it;
     DNLjHTG6FMs moves to ch. 2, whose concurrent-estates half it is.
   - ch. 5 (Land Sale Contracts, Deeds, Recording, Takings survey)
     carried kZiQJ3JAdMQ, "Lease Formation." TTOeOHA-8-E, "Land Sale
     Contracts," now mains it; lease formation moves to ch. 3, where
     lease formation belongs.
   - Duplicated mains parked as extras were removed: pd6WZkBYevI
     (ch. 2's main) off ch. 1; xKgyWM5IRlE (ch. 17's main) off chs. 1
     and 11; fMaoQevT8wM (ch. 10's main) off ch. 4; Mk9p2l89kas
     (ch. 13's main) and VQQtaamF5bU (ch. 14's main) off ch. 5;
     4ifw9iES-fI (ch. 11's main) off ch. 15; J3IAF2xOlnI and
     kZiQJ3JAdMQ off ch. 9 (now ch. 3's main and extra).
   - hULO-O1SrWU, "Freehold Estates," sat on ch. 1; freehold estates
     are ch. 2's first half, so it moves there as an extra.
   - O-zS6nGU-_8, "Future Interests & RAP," is the only channel
     lecture that teaches the Rule Against Perpetuities; it mains
     ch. 8 (RAP) and stays as ch. 7's extra for its future-interests
     half.
   - PKHj5byeheM, "Fair Housing" (Lecture 19), was linked to NO
     chapter; fair-housing duties inside common-interest communities
     are ch. 16's doctrine in practice, so it joins ch. 16 as an extra.
   - QN7kbKOSUxA, "Property Law in Review," was duplicated on chs. 19
     and 20; a review lecture belongs on the ch. 20 timed simulation,
     so it stays there only.
   One chapter is taught by no channel lecture — ch. 18 (Personal
   Property: gifts, bailments, finders) — so it receives a complete
   created lecture in property-whole-lectures.js instead of a
   mismatched video. */
(function () {
  var subj = null;
  for (var i = 0; i < SUBJECTS_DATA.length; i++) {
    if (SUBJECTS_DATA[i].id === "property") { subj = SUBJECTS_DATA[i]; break; }
  }
  if (!subj) return;

  var MAIN = {
    1: ["0QwfF-oZnEw", "Architecture of Property (@OwlOrder)"],
    2: ["pd6WZkBYevI", "Present Estates (@OwlOrder)"],
    3: ["J3IAF2xOlnI", "Landlord-Tenant Law (@OwlOrder)"],
    4: ["PSQpD1vII54", "Easements and Promises (@OwlOrder)"],
    5: ["TTOeOHA-8-E", "Land Sale Contracts (@OwlOrder)"],
    6: ["i4U1Ejgv1I4", "Adverse Possession (@OwlOrder)"],
    7: ["wmUqrVbnkvw", "Future Interests (@OwlOrder)"],
    8: ["O-zS6nGU-_8", "Future Interests & RAP (@OwlOrder)"],
    9: ["-XLDhIasuRY", "Landlord-Tenant Law (@OwlOrder)"],
    10: ["fMaoQevT8wM", "Easements (@OwlOrder)"],
    11: ["4ifw9iES-fI", "Nuisance, Trespass & Natural Rights (@OwlOrder)"],
    12: ["2llL6571Uss", "Mortgages (@OwlOrder)"],
    13: ["Mk9p2l89kas", "Recording Acts (@OwlOrder)"],
    14: ["VQQtaamF5bU", "Real Estate Closings (@OwlOrder)"],
    15: ["BIBWUpcpclA", "Rights Incident to Land (@OwlOrder)"],
    16: ["E-WlnweiKDo", "Private Communities & HOAs (@OwlOrder)"],
    17: ["xKgyWM5IRlE", "Zoning & Takings (@OwlOrder)"],
    18: null,
    19: ["md180Fc4GoM", "Property Law Crash Course (@OwlOrder)"],
    20: ["yk_LD0oBp8Q", "Real Property Exam Method (@OwlOrder)"]
  };

  var SET_EXTRA = {
    1: [
      { id: "zLwmUox_Q_I", title: "Bundle of Sticks (@OwlOrder)" }
    ],
    2: [
      { id: "hULO-O1SrWU", title: "Freehold Estates (@OwlOrder)" },
      { id: "DNLjHTG6FMs", title: "Co-Ownership (@OwlOrder)" },
      { id: "LoRw3-Da7cs", title: "Concurrent Ownership (@OwlOrder)" },
      { id: "yOLdTjAmzbY", title: "Marital Estates (@OwlOrder)" }
    ],
    3: [
      { id: "kZiQJ3JAdMQ", title: "Lease Formation (@OwlOrder)" }
    ],
    4: [
      { id: "p_3lHLdghGc", title: "Real Covenants (@OwlOrder)" }
    ],
    5: [
      { id: "GMXkMoMUHTM", title: "Deeds (@OwlOrder)" },
      { id: "8sL3L3QxBO8", title: "Land Contracts, Mortgages & Deeds (@OwlOrder)" },
      { id: "DdtodPw46Cw", title: "Recording Acts and Bona Fide Purchasers (@OwlOrder)" }
    ],
    6: [
      { id: "NWn5KZ--bnI", title: "Adverse Possession (@OwlOrder)" }
    ],
    7: [
      { id: "O-zS6nGU-_8", title: "Future Interests & RAP (@OwlOrder)" }
    ],
    11: [
      { id: "k0VMnFPUQnk", title: "Zoning & Property Rights (@OwlOrder)" }
    ],
    12: [
      { id: "WEfXPMsMqWI", title: "Foreclosure (@OwlOrder)" }
    ],
    13: [
      { id: "DdtodPw46Cw", title: "Recording Acts and Bona Fide Purchasers (@OwlOrder)" }
    ],
    16: [
      { id: "PKHj5byeheM", title: "Fair Housing (@OwlOrder)" }
    ],
    20: [
      { id: "QN7kbKOSUxA", title: "Property Law in Review (@OwlOrder)" }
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
