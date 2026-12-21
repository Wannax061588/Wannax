/* NextGen UBE score scale for every readiness and mock estimate.
   Official scores are reported from 500 to 750.
   New York has not announced a NextGen passing score (NCBE adoption
   table: TBA). STUDY_TARGET is the only number that may be compared
   against an estimate. Leave it null. If it is set, every label must
   call it a study target, never an official passing score.
   WEIGHTS are NCBE's published exam weights (multiple-choice,
   integrated question sets, performance tasks). Case-briefing readiness
   on the dashboard does not combine those components. */
window.BF_NEXTGEN = {
  SCALE_MIN: 500,
  SCALE_MAX: 750,
  NY_PASSING: null,
  STUDY_TARGET: null,
  WEIGHTS: { mcq: 0.49, integrated: 0.21, performance: 0.30 }
};

window.bfScaleFromPercent = function (pct) {
  var cfg = window.BF_NEXTGEN;
  var p = Math.max(0, Math.min(100, Number(pct) || 0));
  return Math.round(cfg.SCALE_MIN + (p / 100) * (cfg.SCALE_MAX - cfg.SCALE_MIN));
};

window.bfNyPassingText = function () {
  return "New York\u2019s NextGen passing score is TBA";
};

/* scaled may be null. Returns a sentence that never treats a number as NY's cut. */
window.BF_PACE_SECONDS = 108;

window.bfClock = function (totalSeconds) {
  var s = Math.max(0, Math.floor(totalSeconds));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
};

window.bfTestBudget = function (count) {
  return Math.round((count || 0) * window.BF_PACE_SECONDS);
};

window.bfPaceStatus = function (elapsed, questionIndex) {
  var expected = Math.floor((elapsed || 0) / window.BF_PACE_SECONDS);
  var behind = (questionIndex || 0) > expected;
  return behind ? "Behind" : "On pace";
};

window.bfQuestionMarks = function (q) {
  var badge = (q && q.badge) || "";
  var official = !!(q && (q.source === "official" || q.official || /official|released|bole|ncbe/i.test(badge)));
  var two = !!(q && (q.type === "multi2of6" || (q.correctIndices && q.correctIndices.length === 2)));
  return {
    source: official ? "official" : "practice",
    sourceLabel: official ? "Official release" : "BarForge practice",
    type: two ? "two" : "one",
    typeLabel: two ? "Select two" : "Select one"
  };
};

window.bfMarkHtml = function (kind, label) {
  return '<span class="q-mark ' + kind + '"><i aria-hidden="true"></i>' + label + '</span>';
};

window.bfQuestionMarksHtml = function (q) {
  var m = window.bfQuestionMarks(q);
  return window.bfMarkHtml(m.source, m.sourceLabel) + window.bfMarkHtml(m.type, m.typeLabel);
};

window.bfQuestionLegendHtml = function () {
  return '<div class="q-legend" aria-label="Question labels">'
    + '<span class="q-legend-title">Labels</span>'
    + window.bfMarkHtml("practice", "BarForge practice")
    + window.bfMarkHtml("official", "Official release")
    + window.bfMarkHtml("one", "Select one")
    + window.bfMarkHtml("two", "Select two")
    + '</div>';
};

window.bfGradeQuestion = function (q, selected) {
  var corr = (q.correctIndices || []).slice().sort(function (a, b) { return a - b; });
  var sel = (selected || []).slice().sort(function (a, b) { return a - b; });
  var hit = 0;
  for (var i = 0; i < sel.length; i++) if (corr.indexOf(sel[i]) !== -1) hit++;
  if (q.type === "multi2of6" || corr.length === 2) {
    if (hit === 2 && sel.length === 2) return 1;
    if (hit === 1 && sel.length === 2) return 0.5;
    return 0;
  }
  return sel.length === 1 && hit === 1 ? 1 : 0;
};

window.bfStudyTargetNote = function (scaled) {
  var t = window.BF_NEXTGEN.STUDY_TARGET;
  if (t == null || scaled == null || scaled !== scaled) {
    return "New York has not announced a NextGen passing score (TBA). This figure is a study estimate on the 500\u2013750 scale, not an official score.";
  }
  var rel = scaled >= t ? "at or above" : "below";
  return rel + " the study target of " + t + " on the 500\u2013750 scale. That target is a BarForge study setting, not New York\u2019s passing score (still TBA).";
};
