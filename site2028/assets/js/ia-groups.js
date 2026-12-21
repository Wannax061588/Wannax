/* Groups every More-panel feature by what the student is trying to do.
   The old button, its id, and its onclick stay put. This only decides
   which landing page lists it. */
(function () {
  var GROUPS = [
    { id: "learn", name: "Learn", blurb: "Subjects, lectures, case briefs, and the reading around them." },
    { id: "practice", name: "Practice", blurb: "Lecture tests, the question bank, simulators, essays, and performance tasks." },
    { id: "review", name: "Review", blurb: "Flashcards, the memory book, audio recaps, and the things you got wrong." },
    { id: "plan", name: "Plan & Track", blurb: "Readiness, the study planner, streaks, and analytics." },
    { id: "ny", name: "New York", blurb: "New York law-component prep. Separate from the NextGen multistate exam: NYLE, CPLR, New York distinctions, and the MPRE score New York requires." },
    { id: "tools", name: "Tools", blurb: "Search, notes, themes, offline study, export, and the full original list of every section." }
  ];

  function classify(id, label, task) {
    var blob = ((id || "") + " " + (label || "")).toLowerCase();
    if (/nyle|cplr|nylaw|ny-only|ny practice|ny law|ny difference|ny requirement|ny admission|ny statute|ny distinction|ny rules vs|new york law module|desk-nylaw|nydiff|nyadmit|nyethics|ny18|ny27/.test(blob)) return "ny";
    if (/\bmpre\b/.test(blob)) return "ny";
    if (/sticky note|my notebook|highlights —|offline mode|desk-offline|progress sync|keyboard shortcut|settings, backup|access & layout|preferences —|theme slider|theme color|theme studio|data center|resource search|find anything|support —|community —|content freshness|simplify the app|automatic everything|accuracy & verification|quality & trust|accuracy audit|trust & maintenance|accessibility, offline|content & quality|video verification|speed — load/.test(blob)) return "tools";
    var base = { Study: "learn", Test: "practice", Review: "review", Plan: "plan", Reference: "tools" }[task] || "learn";
    if (base === "learn" && /flash|leitner|memory book|mnemonic|recap|spaced repetition/.test(blob)) return "review";
    if (base === "learn" && /essay library|hearsay trainer|rule trainers|quiz from/.test(blob)) return "practice";
    if (base === "tools" && /one-sheet|flowchart|glossary|rule card|statute quick|bluebook|most-tested|80\/20|frequency|compendium|black-letter|plain-english glossary|printable pocket|latin, glossary/.test(blob)) return "learn";
    if (base === "plan" && /answer depth|review depth|review lab/.test(blob)) return "review";
    if (base === "plan" && /youtube channel|cases for every lecture|100 cases per subject/.test(blob)) return "learn";
    if (base === "reference") return "tools";
    return base;
  }

  window.BF_IA_GROUPS = GROUPS;
  window.bfIaClassify = classify;
})();
