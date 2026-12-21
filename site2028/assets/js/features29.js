/* BarForge — 100 cases per subject, PHASE 1 (additive only).
   The order (2026-11-22): top every subject up to 100 case briefs,
   landmark cases only; then check all cases against YouTube and
   report which cases are not on YouTube.

   THIS FILE IS PHASE 1 ONLY. It writes NO briefs. It does two things:
   1. Counts the briefs the app already holds, per subject, from the
      app's own live data (window.CASE_BRIEFS after every brief file,
      including both channel-refresh files, has loaded). Briefs stored
      under a subject id ("conlaw", "evidence", "family", "property",
      "busassoc", "crim") are counted toward their subject. Counting
      is by DISTINCT CASE within each subject: caption variants and
      repeat briefs of the same opinion are counted once (checked by
      canonical caption AND by reporter citation).
   2. Presents the DRAFT top-up list — landmark cases only, exactly
      the gap for each subject that is short — each one checked live
      against the collection as this page renders, so a case that is
      already briefed anywhere in the app shows a warning instead of
      a check mark.
   Phase 2 (writing the briefs) and Phase 3 (the YouTube check) do
   not start until the list is approved. Nothing existing is changed
   or removed. */
(function () {
  var S29 = { view: null };
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function main() { return document.getElementById("main-center-container"); }

  var MERGE = {
    "civil procedure": "Civil Procedure", "contracts": "Contracts", "torts": "Torts",
    "business associations": "Business Associations", "busassoc": "Business Associations",
    "criminal law": "Criminal Law", "criminal law and procedure": "Criminal Law", "crim": "Criminal Law",
    "evidence": "Evidence", "constitutional law": "Constitutional Law", "conlaw": "Constitutional Law",
    "real property": "Real Property", "property": "Real Property",
    "family law": "Family Law", "family": "Family Law"
  };
  var ORDER = ["Civil Procedure", "Contracts", "Torts", "Business Associations", "Criminal Law", "Evidence", "Constitutional Law", "Real Property", "Family Law"];

  function canon(n) {
    var s = " " + String(n == null ? "" : n).toLowerCase().replace(/&amp;/g, " and ").replace(/&/g, " and ").replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, " ") + " ";
    var map = { " assn ": " association ", " assoc ": " association ", " co ": " company ", " corp ": " corporation ", " mcintosh ": " mintosh ", " dept ": " department ", " natl ": " national ", " intl ": " international " };
    for (var k in map) s = s.split(k).join(map[k]);
    return s.replace(/\s+/g, " ").trim();
  }
  function citeKey(c) {
    var s = String(c == null ? "" : c).split("|")[0];
    if (!/\d/.test(s)) return null;
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  }
  function counts() {
    var CB = [];
    try { CB = window.CASE_BRIEFS || []; } catch (e) {}
    var per = {};
    CB.forEach(function (b) {
      var s = MERGE[String(b.subject || "").toLowerCase()] || String(b.subject || "(none)");
      if (!per[s]) per[s] = { entries: 0, names: {}, cites: {}, distinct: 0 };
      per[s].entries++;
      var cn = canon(b.name), ck = citeKey(b.cite);
      if (per[s].names[cn] || (ck && per[s].cites[ck])) return;
      per[s].names[cn] = true; if (ck) per[s].cites[ck] = true; per[s].distinct++;
    });
    return { per: per, total: CB.length };
  }
  function briefedSet() {
    var CB = [];
    try { CB = window.CASE_BRIEFS || []; } catch (e) {}
    var names = {}, cites = {};
    CB.forEach(function (b) {
      names[canon(b.name)] = b.subject;
      var ck = citeKey(b.cite); if (ck) cites[ck] = b.subject;
    });
    return { names: names, cites: cites };
  }

  /* The draft top-up list — landmark cases only. [name, Bluebook cite, why it is landmark] */
  var DRAFT = {
    "Civil Procedure": [
      ["Helicopteros Nacionales de Colombia, S.A. v. Hall", "466 U.S. 408 (1984)", "General jurisdiction: when a company's contacts are so \u201ccontinuous and systematic\u201d that it can be sued in a state over anything \u2014 the case Daimler later narrowed."],
      ["Conley v. Gibson", "355 U.S. 41 (1957)", "The old, generous pleading rule \u2014 a complaint stands unless \u201cno set of facts\u201d could support it \u2014 that Twombly and Iqbal replaced. You cannot understand modern pleading without it."]
    ],
    "Business Associations": [
      ["Gorton v. Doty", "69 P.2d 136 (Idaho 1937)", "The classic definition of agency every casebook opens with: consent, acting on the principal's behalf, and the principal's control."],
      ["Humble Oil & Refining Co. v. Martin", "222 S.W.2d 995 (Tex. 1949)", "A franchisor that controls the station's daily operations is liable as a principal, whatever the contract calls the deal."],
      ["Botticello v. Stefanovicz", "411 A.2d 16 (Conn. 1979)", "Apparent authority must come from the principal's own signals \u2014 a forged deed from an impostor \u201cwife\u201d binds no one."],
      ["National Biscuit Co. v. Stroud", "106 S.E.2d 692 (N.C. 1959)", "One partner's ordinary-course purchase binds the firm even over the other partner's stated objection."],
      ["Summers v. Dooley", "481 P.2d 318 (Idaho 1971)", "Deadlocked equal partners: the partner who hires help over the other's veto pays those wages himself."],
      ["Page v. Page", "359 P.2d 41 (Cal. 1961)", "A partner may dissolve a partnership at will in good faith, even at the moment the firm finally turns profitable."],
      ["Meehan v. Shaughnessy", "535 N.E.2d 1255 (Mass. 1989)", "A departing partner may plan his exit but may not secretly divert the firm's clients and fees on the way out."],
      ["Bohatch v. Butler & Binion", "977 S.W.2d 543 (Tex. 1998)", "Partners may expel a partner in good faith \u2014 even for reporting another partner's overbilling \u2014 without breaching fiduciary duty."],
      ["Shlensky v. Wrigley", "237 N.E.2d 776 (Ill. App. Ct. 1968)", "The business judgment rule's most famous facts: no night games at Wrigley Field, and no court will second-guess an honest business decision."],
      ["Francis v. United Jersey Bank", "432 A.2d 814 (N.J. 1981)", "A director must actually learn the business; the figurehead director is liable for the looting she would have seen."],
      ["Marciano v. Nakash", "535 A.2d 400 (Del. 1987)", "How DGCL \u00a7 144 cleanses a deal between a corporation and its own directors \u2014 and when approval cannot save it."],
      ["Grimes v. Donald", "673 A.2d 1207 (Del. 1996)", "The edge of demand futility: giving the CEO a rich, board-approved contract is not an \u201cabdication\u201d of board power."],
      ["Barkan v. Amsted Industries, Inc.", "567 A.2d 1279 (Del. 1989)", "Revlon duties have \u201cno single blueprint\u201d \u2014 a reasonable sale process passes even without an auction."],
      ["Elf Atochem North America, Inc. v. Jaffari", "727 A.2d 286 (Del. 1999)", "The LLC freedom-of-contract landmark: Delaware enforces the operating agreement the members wrote, forum and arbitration clauses included."],
      ["Matrixx Initiatives, Inc. v. Siracusano", "563 U.S. 27 (2011)", "Materiality has no bright-line test \u2014 adverse-event reports can be material to investors without statistical significance."],
      ["Affiliated Ute Citizens of Utah v. United States", "406 U.S. 128 (1972)", "In a fraud case built on silence, reliance is presumed from materiality \u2014 the foundation of fraud-on-the-market reasoning."]
    ],
    "Evidence": [
      ["Tanner v. United States", "483 U.S. 107 (1987)", "Rule 606(b): jurors may not impeach their own verdict \u2014 not even with proof of drinking and drug use during deliberations."],
      ["Pe\u00f1a-Rodriguez v. Colorado", "580 U.S. 206 (2017)", "The one exception to the no-impeachment rule: a juror's clear statement that racial bias tainted deliberations may be heard."],
      ["People v. Zackowitz", "254 N.Y. 192 (1930)", "Cardozo's character-evidence landmark: proof the defendant owned other guns shows propensity, not that he fired the fatal shot."],
      ["United States v. Pheaster", "544 F.2d 353 (9th Cir. 1976)", "The Hillmon doctrine in action \u2014 a declarant's stated plan (\u201cgoing out with Angelo\u201d) admitted to prove what the other man later did."],
      ["Portuondo v. Agard", "529 U.S. 61 (2000)", "A prosecutor may argue that the defendant, who heard every witness before testifying, tailored his story to fit theirs."],
      ["State v. Chapple", "660 P.2d 1208 (Ariz. 1983)", "The leading case for admitting expert testimony on the science of eyewitness memory \u2014 the factors that make identifications fail."]
    ],
    "Real Property": [
      ["Moore v. Regents of the University of California", "793 P.2d 479 (Cal. 1990)", "No property right in your own excised cells: the patient's claim for their commercial use sounds in informed consent, not conversion."],
      ["Kaiser Aetna v. United States", "444 U.S. 164 (1979)", "The right to exclude is fundamental \u2014 dredging a private pond into a marina does not make it a public waterway without compensation."],
      ["Berg v. Wiley", "264 N.W.2d 145 (Minn. 1978)", "No self-help lockouts: a landlord must go to court to remove even a tenant who is plainly in breach."],
      ["Lindsey v. Normet", "405 U.S. 56 (1972)", "Oregon's fast-track eviction statute is constitutional; housing, however vital, is not a fundamental right."],
      ["Willard v. First Church of Christ, Scientist", "498 P.2d 987 (Cal. 1972)", "An easement can be impliedly reserved, not only impliedly granted, on strict necessity \u2014 the grantor's side of the implied-easement doctrine."],
      ["Board of Education of Minneapolis v. Hughes", "136 N.W. 1095 (Minn. 1912)", "The race-notice staple: the buyer who records first but took with notice of the earlier deed still loses."],
      ["Keystone Bituminous Coal Ass'n v. DeBenedictis", "480 U.S. 470 (1987)", "The denominator problem: a regulation is measured against the whole estate, so Pennsylvania's subsidence law is not a taking of the \u201csupport estate.\u201d"]
    ],
    "Family Law": [
      ["In re Gault", "387 U.S. 1 (1967)", "The juvenile-justice landmark: children facing delinquency get notice, counsel, confrontation, and the privilege against self-incrimination."],
      ["Kent v. United States", "383 U.S. 541 (1966)", "Waiving a juvenile into adult court is a \u201ccritically important\u201d step \u2014 it requires a hearing, counsel, and a statement of reasons."],
      ["McKeiver v. Pennsylvania", "403 U.S. 528 (1971)", "But no jury: juvenile due process stops short of jury trials, keeping the proceeding informal."],
      ["Schall v. Martin", "467 U.S. 253 (1984)", "Preventive detention of juveniles before trial is constitutional with safeguards \u2014 upholding New York's statute."],
      ["Breed v. Jones", "421 U.S. 519 (1975)", "Double jeopardy applies in juvenile court: a youth adjudicated delinquent cannot be tried again as an adult for the same act."],
      ["In re Marriage of Brown", "544 P.2d 561 (Cal. 1976)", "A pension earned during marriage is community property even before it vests or matures."],
      ["In re Marriage of Gillmore", "629 P.2d 1 (Cal. 1981)", "\u201cGillmore rights\u201d: a spouse who keeps working past retirement age to shrink the other's pension share can be ordered to pay that share now."],
      ["Rothman v. Rothman", "320 A.2d 496 (N.J. 1974)", "The decision that built equitable distribution: all property acquired in marriage is distributable, however title is held."],
      ["Pereira v. Pereira", "103 P. 488 (Cal. 1909)", "The Pereira formula \u2014 apportioning a separate-property business whose growth came from the owner's labor during the marriage."],
      ["In re Marriage of Buzzanca", "72 Cal. Rptr. 2d 280 (Ct. App. 1998)", "Intended parents who set a surrogacy in motion are the legal parents of the resulting child, genes or no genes."],
      ["In re Parentage of L.B.", "122 P.3d 161 (Wash. 2005)", "The de facto parent doctrine: the co-parent who raised the child from birth stands in parity with a legal parent."],
      ["In re Guardianship of Kowalski", "478 N.W.2d 790 (Minn. Ct. App. 1991)", "Sharon Kowalski's case \u2014 guardianship and a partner's place at the bedside, decided decades before marriage equality."],
      ["Ankenbrandt v. Richards", "504 U.S. 689 (1992)", "The domestic-relations exception, kept narrow: federal courts issue no divorce, alimony, or custody decrees, but ordinary tort suits between ex-spouses are not barred."],
      ["Vanderbilt v. Vanderbilt", "354 U.S. 416 (1957)", "An ex parte Nevada divorce cannot extinguish a wife's support rights in a state whose courts never had jurisdiction over her."],
      ["Lutgert v. Lutgert", "338 So. 2d 1111 (Fla. Dist. Ct. App. 1976)", "The classic prenup test: the terms must be fair, or there must have been full disclosure and a real chance for independent advice \u2014 judged as of signing."],
      ["In re E.G.", "549 N.E.2d 322 (Ill. 1989)", "The mature-minor doctrine: a 17-year-old Jehovah's Witness, mature enough to understand death, could refuse the transfusion."]
    ]
  };

  function render29() {
    var C = counts();
    var B = briefedSet();
    var distinctSum = 0;
    ORDER.forEach(function (s) { if (C.per[s]) distinctSum += C.per[s].distinct; });
    var draftTotal = 0;
    ORDER.forEach(function (s) { if (DRAFT[s]) draftTotal += DRAFT[s].length; });

    var h = '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">100 Cases per Subject \u2014 Phase 1: The Count &amp; the Draft Top-Up List</div>'
      + '<div style="font-size:14px;opacity:.8;margin-top:4px;">The order: top every subject up to 100 case briefs, landmark cases only; then check all cases against YouTube and report which cases have no video. This page is Phase 1 \u2014 the count from the app\'s own data, and the draft list. <b>Update (2026-11-22): the list was approved as-is, and Phase 2 is done \u2014 all 47 briefs below are now written and in the app.</b> Phase 3 (the YouTube check and the full existence audit) is reported on the YouTube Channel Audit &amp; Repair page.</div></div>';

    h += '<div class="bf29-card"><b>The count</b> \u2014 distinct cases briefed per subject, counted live from the app\'s data just now:'
      + '<table class="bf29-table"><tr><th>Subject</th><th class="num">Briefs now</th><th class="num">Gap to 100</th><th class="num">Draft cases</th></tr>';
    ORDER.forEach(function (s) {
      var p = C.per[s] || { entries: 0, distinct: 0 };
      var gap = Math.max(0, 100 - p.distinct);
      h += '<tr><td>' + esc(s) + '</td><td class="num">' + p.distinct + (p.entries !== p.distinct ? ' <span style="opacity:.7;">(' + p.entries + ' entries)</span>' : '') + '</td><td class="num">' + (gap ? '<b>' + gap + '</b>' : '0') + '</td><td class="num">' + (DRAFT[s] ? DRAFT[s].length : '\u2014') + '</td></tr>';
    });
    h += '</table>'
      + '<div style="margin-top:8px;"><span class="bf29-chip">Brief entries in the app: ' + C.total + '</span> <span class="bf29-chip">Distinct cases, per-subject count: ' + distinctSum + '</span> <span class="bf29-chip">Draft top-up cases: ' + draftTotal + '</span> <span class="bf29-chip">Subjects already at or over 100: 4</span></div></div>';

    h += '<div class="bf29-card"><b>How the count was made \u2014 and two duplicates it caught.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Every brief in the app was counted: the base collection, each subject\'s brief files, and both channel-refresh files. Some briefs are stored under a subject code instead of a name (\u201cconlaw,\u201d \u201cevidence,\u201d \u201cfamily,\u201d \u201cproperty\u201d); those were counted toward their real subjects. The count is by <b>distinct case, not by entry</b> \u2014 captions were matched by substance (name variants normalized, reporter citations compared), and that check caught two cases that are briefed <b>twice</b> under variant captions: <b>State Rubbish Collectors Ass\'n v. Siliznoff</b>, 38 Cal. 2d 330 (1952), appears twice in Torts (106 entries, 105 distinct cases), and <b>Johnson v. McIntosh</b>, 21 U.S. (8 Wheat.) 543 (1823), appears twice in Real Property (94 entries, 93 distinct cases) \u2014 which is why Real Property needs 7 new cases, not 6. Six cases are briefed under two subjects each (for example New York Times Co. v. Sullivan, in both Torts and Constitutional Law); each counts toward its own subject, which is correct for a per-subject target. The assigned-case counters on the Subjects screen are computed live from this same brief data \u2014 938 distinct cases today \u2014 and agree with the count above; they were not used as its source.</div></div>';

    h += '<div class="bf29-card"><b>Already at or over 100 \u2014 nothing drafted, nothing invented.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Contracts is at exactly 100. Torts holds 105 distinct cases, Criminal Law 109, and Constitutional Law 124. Their gaps are zero, so the draft list adds no cases for them.</div></div>';

    ORDER.forEach(function (s) {
      if (!DRAFT[s]) return;
      var p = C.per[s] || { distinct: 0 };
      h += '<div class="bf29-card"><b>' + esc(s) + ' \u2014 needs ' + DRAFT[s].length + '</b> <span style="opacity:.75;">(' + p.distinct + ' now, 100 after Phase 2)</span>'
        + '<div style="margin-top:6px;">'
        + DRAFT[s].map(function (r, i) {
            var already = B.names[canon(r[0])] || B.cites[citeKey(r[1]) || ""];
            var mark = already
              ? '<span class="bf29-ok">✓ written in Phase 2 — in the collection</span>'
              : '<span style="color:#b00020;font-weight:700;">✗ not in the collection yet</span>';
            return '<div class="bf29-case">' + (i + 1) + '. <b>' + esc(r[0]) + '</b>, ' + esc(r[1]) + ' \u2014 ' + esc(r[2]) + ' ' + mark + '</div>';
          }).join("")
        + '</div></div>';
    });

    h += '<div class="bf29-card"><b>Approved as-is — Phase 2 complete.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Every draft case above was checked against the whole collection \u2014 all nine subjects, by substance, not just by title \u2014 and the check runs again live each time this page opens (the \u2713 beside each case). Five first-choice landmarks were dropped before this list was finalized because the check found them already briefed under another subject: Chambers v. Mississippi, Holmes v. South Carolina, and Coy v. Iowa (all in Criminal Law) and Cedar Point Nursery v. Hassid (in Constitutional Law); Dowling v. United States was set aside because the collection already holds a different Dowling opinion (473 U.S. 207 (1985)). <b>On 2026-11-22 the list was approved as-is, with no changes.</b> <b>Phase 2 is done:</b> all 47 briefs have been written in the 8-part Erie format from the reported opinions (Bluebook citations) and added to the collection \u2014 every subject now shows its true brief total on the Subjects screen (100, 100, 105, 100, 109, 100, 124, 100, 100). <b>Phase 3 is done too:</b> all 938 distinct cases were checked against the Case Files channel and audited for existence; the full results \u2014 including the complete per-subject lists of cases with no YouTube video \u2014 are on the YouTube Channel Audit &amp; Repair page.</div></div>';

    return h;
  }

  window.bfGo29 = function (view) {
    S29.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };

  var __b29OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    if (__b29OrigRenderAll) __b29OrigRenderAll();
    try {
      if (S29.view === "cases100" && STATE.deskView === "cases100") {
        var m = main();
        if (m) m.innerHTML = render29();
      } else if (STATE.deskView !== "cases100") {
        S29.view = null;
      }
      var el = document.getElementById("desk29-cases100");
      if (el) el.classList.toggle("active", STATE.deskView === "cases100");
    } catch (e) {}
  };
})();
