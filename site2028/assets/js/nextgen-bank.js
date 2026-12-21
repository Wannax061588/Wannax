/* Serves a finished NextGen bank when one has been authored for that
   lecture (exactly 100 questions). Other lectures keep their current banks. */
(function () {
  var prev = window.getLectureQuestionBank;
  window.getLectureQuestionBank = function (subjectId, chapterNum, chapterTitle) {
    var book = window.BF_BANKS && window.BF_BANKS[subjectId];
    var bank = book && book[chapterNum];
    if (bank && bank.length === 100) return bank;
    if (typeof prev === "function") return prev(subjectId, chapterNum, chapterTitle);
    return [];
  };
  var CUMULATIVE = {
    civpro: "buildCivProCumulativeBank",
    contracts: "buildContractsCumulativeBank",
    torts: "buildTortsCumulativeBank",
    crim: "buildCrimCumulativeBank",
    evidence: "buildEvidCumulativeBank",
    conlaw: "buildConLawCumulativeBank",
    busassoc: "buildBusAssocCumulativeBank",
    property: "buildPropCumulativeBank",
    family: "buildFamCumulativeBank"
  };
  window.bfCumulativeQuestionBank = function (subjectId, chapterNum) {
    var name = CUMULATIVE[subjectId];
    var fn = name && window[name];
    if (typeof fn !== "function") return [];
    try { return fn(chapterNum) || []; } catch (e) { return []; }
  };
})();
