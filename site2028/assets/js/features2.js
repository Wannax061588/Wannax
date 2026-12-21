/* ============================================================================
   BarForge Focus & Drills layer — the second improvement wave.
   Loads after features.js and wraps the same global hooks; it changes no
   existing content, questions, briefs, lectures, videos, or resources.

   11. Timed essay practice (MEE-style, timer, model answer, rubric self-score)
   12. Issue-spotting drills (fact pattern -> issue list -> answer key)
   13. Black-letter rule flashcards (one clean rule per card)
   14. Case brief audio (read-aloud Listen button on every collection brief)
   15. Streaks and badges (milestone badges beside the study streak)
   16. Pomodoro timer (floating focus/break widget)
   17. Custom quiz builder (subject, doctrine/chapter, difficulty, count)
   18. Adaptive difficulty (tiers move with the student's own accuracy)
   19. Hardest-question walkthroughs (10 notorious traps, text + audio)
   20. NY-only practice sets (New York law questions, separate pool)
   21. Printable rule sheets (one page per lecture, from the Resources tab)
   22. Plain-English glossary (searchable)
   23. Cross-lecture links ("This rule also appears in...")
   24. Question of the day (dashboard)
   25. Exam countdown (dashboard, days + hours to July 2028)
   26. Personal notes per lecture (Resources tab, saved in this browser)
   27. Progress export/import (carry progress between phone and computer)
   28. Rapid-fire drills (10-minute speed round)
   29. Trap analysis (the wrong answers that fool THIS student + classic traps)
   30. MPT task library (performance tasks with documents)
   ========================================================================== */
(function () {
  "use strict";

  // ---------- helpers ----------
  function b2Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");
  }
  function b2Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b2Set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function b2Main() { return document.getElementById("main-center-container"); }
  function b2Subject(sid) { return SUBJECTS_DATA.find(function (x) { return x.id === sid; }) || null; }
  function b2SubjectName(sid) { var s = b2Subject(sid); return s ? s.name : sid; }
  function b2ViewHead(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b2Esc(eyebrow) + '</div>' +
      '<h1 class="serif-h1">' + b2Esc(title) + '</h1>' +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + '</p>' : "") + '</div>';
  }
  var EXAM_TARGET = new Date(2028, 6, 25, 9, 0, 0); // July 2028 NextGen exam, morning of day one
  function b2Countdown() {
    var ms = EXAM_TARGET - new Date();
    if (ms < 0) ms = 0;
    return { days: Math.floor(ms / 86400000), hours: Math.floor((ms % 86400000) / 3600000), mins: Math.floor((ms % 3600000) / 60000) };
  }
  function b2Shuffle(arr, seedStr) {
    var a = arr.slice(), h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    for (var j = a.length - 1; j > 0; j--) {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      var k = Math.abs(h) % (j + 1);
      var t = a[j]; a[j] = a[k]; a[k] = t;
    }
    return a;
  }

  /* ==========================================================================
     OWN ANSWER TRACKING — a second scoreQuestion wrapper (runs after the
     features.js wrapper). Records every first-check with the option the
     student actually picked: trap analysis (29) and adaptive tiers (18)
     need the picked distractor, which the doctrine stats do not keep.
     ========================================================================== */
  var HIST_KEY = "bf2-qhist-v1";
  var BF2_HIST = b2Get(HIST_KEY, []);
  var __b2OrigScore = window.scoreQuestion;
  window.scoreQuestion = function (qId) {
    var wasChecked = Boolean(STATE.checkedQuestions[qId]);
    __b2OrigScore(qId);
    if (wasChecked || !STATE.checkedQuestions[qId]) return;
    try {
      var subj = getCurrentSubject();
      var ch = getCurrentChapter();
      var bank = getLectureQuestionBank(subj.id, ch.num, ch.title);
      var q = bank.find(function (item) { return item.id === qId; });
      if (!q) return;
      var picked = (STATE.selectedOptions[qId] || []).slice();
      var correct = picked.slice().sort().join(",") === q.correctIndices.slice().sort().join(",");
      BF2_HIST.unshift({
        qid: qId, sid: subj.id, sname: subj.name, chNum: ch.num, chTitle: ch.title,
        stem: q.stem, options: q.options.slice(), correct: q.correctIndices.slice(),
        picked: picked, ok: correct, explanation: q.explanation, ts: Date.now()
      });
      if (BF2_HIST.length > 600) BF2_HIST.length = 600;
      b2Set(HIST_KEY, BF2_HIST);
    } catch (e) {}
  };
  function b2SubjectAccuracy(sid) {
    var mine = BF2_HIST.filter(function (h) { return h.sid === sid; }).slice(0, 30);
    if (mine.length < 5) return null;
    var ok = mine.filter(function (h) { return h.ok; }).length;
    return Math.round((ok / mine.length) * 100);
  }
  // Difficulty tier for a subject: 0 Easy, 1 Standard, 2 Hard.
  function b2Tier(sid) {
    var acc = b2SubjectAccuracy(sid);
    if (acc === null) return 1;
    if (acc >= 75) return 2;
    if (acc < 50) return 0;
    return 1;
  }
  function b2TierName(t) { return ["Easy — foundations", "Standard — bar level", "Hard — the traps"][t]; }

  /* ==========================================================================
     24. QUESTION OF THE DAY — one question per calendar day, chosen
     deterministically so every student sees the same question on the same
     morning. Instant feedback; the explanation teaches the rule.
     ========================================================================== */
  var QOTD = [
    { s: "Civil Procedure", q: "A defendant is served with process while physically present in the forum state for a one-day business trip, in a suit unrelated to the trip. Jurisdiction is:", o: ["Never valid — presence must be continuous", "Valid: transient ('tag') jurisdiction over a personally served individual satisfies due process (Burnham)", "Valid only for suits arising from the trip", "Invalid after International Shoe in all cases"], a: 1, e: "Burnham v. Superior Court upheld tag jurisdiction for individuals personally served in the forum — fractured reasoning, one result. Corporations cannot be tagged." },
    { s: "Contracts", q: "An offeror mails a revocation on Monday; the offeree mails an acceptance on Tuesday before receiving the revocation on Wednesday. Under the mailbox rule:", o: ["No contract — the revocation was dispatched first", "A contract formed on Tuesday: acceptance is effective on dispatch, revocation only on receipt", "A contract formed on Wednesday when both letters arrived", "No contract unless the offer was firm"], a: 1, e: "Acceptance by mail is effective when dispatched; revocation is effective when received. The acceptance won the race the moment it was properly mailed." },
    { s: "Torts", q: "A defendant negligently starts a small fire; an unforeseeable wind carries it to destroy a distant warehouse. Under the majority/Wagon Mound approach, liability for the warehouse turns on:", o: ["Nothing — all consequences of negligence are recoverable", "Whether property damage by fire was a foreseeable kind of harm; the extent need not be foreseeable", "Whether the warehouse owner was a foreseeable plaintiff under Palsgraf only", "Strict liability for fire in all cases"], a: 1, e: "Foreseeability of the KIND of harm is required; the extent of harm need not be (Wagon Mound; Hughes v. Lord Advocate). Directness without foreseeability is the minority Polemis view." },
    { s: "Criminal Law", q: "Police stop a car for a broken taillight and, without suspicion, order the driver out. The order is:", o: ["Unlawful without reasonable suspicion for the order itself", "Lawful: officers may order the driver out of a lawfully stopped car as a matter of course (Mimms); passengers too (Wilson)", "Lawful only if the stop is at night", "Unlawful unless the driver consents"], a: 1, e: "Pennsylvania v. Mimms (driver) and Maryland v. Wilson (passengers): the exit order is a de minimis intrusion justified by officer safety, no extra suspicion needed." },
    { s: "Constitutional Law", q: "A state law requires all public-school teachers to be U.S. citizens. The classification is reviewed under:", o: ["Rational basis — employment is not fundamental", "Strict scrutiny: alienage classifications by a state are suspect (Graham), subject to the political-function exception (teaching may fall within it — Ambach)", "Intermediate scrutiny", "No review — states control their schools absolutely"], a: 1, e: "State alienage classifications get strict scrutiny (Graham v. Richardson), but the political-function exception covers jobs bound up with self-government — public-school teachers qualify (Ambach v. Norwick)." },
    { s: "Evidence", q: "A witness testifies she cannot remember the event, but identifies a memo she wrote that night as accurate when written. The memo may be:", o: ["Read to the jury as past recollection recorded, if she vouches it was accurate when made — but it is not received as an exhibit unless the adverse party offers it", "Admitted as an exhibit automatically", "Excluded — memory failure ends the inquiry", "Used only to refresh, and she must then testify from memory"], a: 0, e: "FRE 803(5): the witness must have once known, now lack sufficient recollection, and vouch the record was accurate when made. It is READ into evidence; only the opponent may make it an exhibit." },
    { s: "Real Property", q: "'To A and her heirs, but if the land is ever used for a tavern, to B and her heirs.' B holds:", o: ["A contingent remainder", "An executory interest", "A reversion", "A possibility of reverter"], a: 1, e: "A divesting interest in a third party (not the grantor) is an executory interest. Possibility of reverter stays with the grantor after a fee simple determinable — B is a stranger to the deed, so executory interest." },
    { s: "Business Associations", q: "A director learns her corporation is about to be offered a lucrative contract and quietly buys the supplier's shares first. Her core violation is:", o: ["None — directors may trade freely", "The duty of loyalty / corporate opportunity and insider dealing: she used corporate information and position for personal gain", "Only the business judgment rule", "A disclosure violation curable by later ratification in all cases"], a: 1, e: "Loyalty forbids secret profits from corporate information and usurping opportunities the corporation could pursue (Guthrie v. Harkness line; Broz factors for opportunity). Disclosure and disinterested approval are the cleansing path — taken before, not after." },
    { s: "Family Law (NY)", q: "In New York, a divorce ground that requires no proof of fault and no waiting-period separation is:", o: ["Cruel and inhuman treatment", "Irretrievable breakdown of the marriage for at least six months (DRL § 170(7))", "Constructive abandonment for one year", "Adultery"], a: 1, e: "DRL § 170(7), added in 2010, is New York's no-fault ground: one spouse states under oath the relationship has been irretrievably broken for at least six months; the economic and custodial issues must still be resolved before judgment." },
    { s: "Civil Procedure", q: "A federal court in a diversity case faces a state statute of limitations and a federal rule that arguably covers the same ground and conflicts. The first question under Hanna is:", o: ["Run the full Erie outcome-determinative balancing", "Is there a valid Federal Rule on point that conflicts? If so it governs if valid under the Rules Enabling Act", "Apply state law — limitations are always substantive", "Ask whether the state calls the rule procedural"], a: 1, e: "Hanna's two-step: a genuine conflict with a pertinent, valid Federal Rule ends the inquiry — the Rule applies. Erie balancing is only for the unguided middle ground (Byrd; Gasperini)." },
    { s: "Contracts", q: "A contractor's bid contains a $10,000 arithmetic error; the owner accepts knowing bids ranged $90k–$120k and this one read $65,000. The contractor may avoid the contract if:", o: ["Never — a bid is a bid", "The error was material, enforcement would be unconscionable, the contractor bore no risk of the mistake, and the owner knew or should have known (unilateral mistake doctrine)", "Only if the owner also made a mistake", "Only if no work has begun, whatever the equities"], a: 1, e: "Unilateral mistake avoids a contract when the non-mistaken party knew or had reason to know, enforcement would be unconscionable, and the mistaken party did not bear the risk. Snap-ups of obviously erroneous bids fail." },
    { s: "Torts", q: "A bystander watches her child, across the street, struck by a negligent driver. In a majority NIED jurisdiction she recovers for emotional distress if she:", o: ["Suffers any distress at all", "Was in the zone of danger", "Perceived the event contemporaneously, is a close relative, and suffers serious distress (Dillon/Thing factors)", "Shows the driver owed her a direct duty of care"], a: 2, e: "The bystander rule (Thing v. La Chusa states it strictly): close relative, present at the scene and contemporaneously aware the event is causing injury, and serious emotional distress beyond what a disinterested witness would suffer." },
    { s: "Criminal Procedure", q: "After being indicted and appointed counsel, a defendant is visited in jail by an undercover officer who asks about the charged murder. He talks. The statements are:", o: ["Admissible — no custody warnings needed for undercover officers", "Inadmissible: post-indictment, the Sixth Amendment bars deliberate elicitation by a government agent absent counsel or waiver (Massiah)", "Admissible if he was not threatened", "Inadmissible only if the officer asked direct questions"], a: 1, e: "Massiah v. United States: after indictment, deliberately eliciting statements through a covert agent violates the Sixth Amendment right to counsel. Passive listening posts differ (Kuhlmann v. Wilson); this officer asked." },
    { s: "Evidence", q: "A defendant's prior conviction for perjury, eight years old, is offered to impeach him if he testifies. Under FRE 609 it is:", o: ["Automatically excluded as too old", "Admissible: crimes involving dishonesty (crimen falsi, including perjury) are admissible without balancing if within ten years", "Admissible only if he opens the door", "Excluded because it is character evidence"], a: 1, e: "FRE 609(a)(2): a conviction whose elements required a dishonest act or false statement MUST be admitted if within the 10-year window — no 403 balancing for crimen falsi." },
    { s: "Constitutional Law", q: "A city bans all residential signs except those about elections, and limits election signs by size. Under Reed v. Town of Gilbert this ordinance is:", o: ["Reviewed as a valid time-place-manner rule", "Content-based on its face — it defines regulated speech by subject matter — and subject to strict scrutiny", "Unconstitutional only if enforced unevenly", "Valid under the government speech doctrine"], a: 1, e: "Reed: a law that on its face draws distinctions based on the message a speaker conveys is content-based and presumptively unconstitutional; strict scrutiny follows, and good motives do not cure it." },
    { s: "Real Property", q: "A tenant under a two-year written lease holds over three months with the landlord accepting rent checks, in a jurisdiction following the traditional rule. The tenancy is now:", o: ["A tenancy at sufferance only", "A periodic tenancy — traditionally year-to-year for a term-of-years holdover whose rent the landlord accepts (month-to-month under many modern statutes)", "A new two-year term", "Trespass, rent acceptance notwithstanding"], a: 1, e: "Holdover + landlord's election to accept rent creates a periodic tenancy measured traditionally by the original term's rent period (year-to-year for a multi-year lease); many states cap it at month-to-month by statute." },
    { s: "Civil Procedure", q: "A plaintiff files in federal court; the defendant answered but never raised lack of personal jurisdiction until the eve of trial. The defense is:", o: ["Preserved — jurisdictional defenses never die", "Waived: personal jurisdiction, venue, and service defenses are lost if not raised in the first Rule 12 motion or the answer (Rule 12(h)(1))", "Preserved if subject-matter jurisdiction is fine", "Waived only if the judge so orders"], a: 1, e: "Rule 12(h)(1) waives 12(b)(2)–(5) defenses omitted from the first defensive move. Subject-matter jurisdiction (12(b)(1)) is the opposite — raisable at any time (12(h)(3))." },
    { s: "Contracts", q: "A homeowner contracts for ' Peerless-brand pipe'; the seller ships an equivalent generic pipe of identical quality. Under UCC/ common-law substantial performance analysis for this services/materials contract:", o: ["Any deviation voids the contract", "Substantial performance suffices unless the deviation was wilful or the omitted term was expressly conditioned; the remedy is the cost/value difference (Jacob & Youngs)", "The buyer must pay nothing", "Perfect tender applies to all contracts"], a: 1, e: "Jacob & Youngs v. Kent: inadvertent substitution of an equivalent brand is substantial performance; damages are the (here trivial) difference in value. Perfect tender is a UCC goods rule (2-601), not the common-law services standard." },
    { s: "Torts", q: "A surgeon operates on the wrong knee despite the patient's consent to surgery on the other knee. The intentional tort is:", o: ["No tort — consent defeats it", "Battery: consent was to a different act; a substantial mistake about the nature/scope of the touching vitiates consent", "Only negligence as a matter of law", "Assault"], a: 1, e: "Consent is act-specific: a touching substantially different from the one consented to is unconsented, hence battery. A mere mistake about collateral consequences usually leaves consent intact — scope and nature are the line." },
    { s: "Criminal Law", q: "A statute makes it a crime to 'knowingly possess a machinegun,' defined elsewhere to include guns convertible to automatic fire. The defendant must know:", o: ["Only that he possessed an object", "The characteristics of the weapon that bring it within the statute — that it could fire automatically (Staples)", "That the law forbids possession", "Nothing — possession crimes are strict liability"], a: 1, e: "Staples v. United States: where a seemingly innocent item becomes criminal because of its characteristics, 'knowingly' extends to those characteristics; otherwise the statute would criminalize innocent conduct. Ignorance of the LAW itself remains no excuse (Cheek's tax-specific rule aside)." },
    { s: "Evidence", q: "An excited utterance by an unavailable declarant describes the crime to police at the scene, naming the defendant. It is offered at trial. Crawford analysis asks:", o: ["Only whether it fits FRE 803(2)", "Whether its primary purpose was to describe ongoing emergency (nontestimonial — Davis) or to establish past facts for prosecution (testimonial — Hammon); excited utterance alone decides nothing", "Whether the judge finds it reliable", "Whether the declarant is truly unavailable"], a: 1, e: "Davis/Hammon: primary purpose is the test. Statements to enable assistance during an ongoing emergency are nontestimonial; statements narrating past events to police are testimonial and need confrontation." },
    { s: "Constitutional Law", q: "A federal statute orders states to enact a regulatory program or have their own officers administer federal law. It is:", o: ["Valid under the Commerce Clause", "Invalid: the anti-commandeering doctrine bars Congress from compelling state legislatures or executives (New York v. United States; Printz)", "Valid if Congress pays for it", "Invalid only for police officers"], a: 1, e: "Congress may regulate private actors directly and may condition federal funds, but it may not commandeer state legislative or executive machinery. Funding conditions are Spending Clause law, a different doctrine." },
    { s: "Business Associations", q: "Shareholders challenge a board's rejection of a takeover bid after the board adopted a poison pill. Review is under:", o: ["Pure business judgment deference", "Unocal enhanced scrutiny: the board must show reasonable grounds for perceiving a threat and a response reasonable in relation to it", "Entire fairness in all takeover cases", "No judicial review of defensive measures"], a: 1, e: "Unocal v. Mesa Petroleum: defensive measures get intermediate, enhanced scrutiny because of the omnipresent specter of self-interest; proportionality (paramount/Unitrin range) is the second prong." },
    { s: "Real Property", q: "A landowner conveys 'to B and his heirs so long as the land is used as a park, then to C.' The estate in B is:", o: ["Fee simple absolute", "Fee simple subject to an executory limitation (C holds an executory interest)", "Fee simple determinable with a reversion", "Life estate"], a: 1, e: "'So long as' + a gift over to a third party = fee simple subject to executory limitation. A determinable fee has no gift over — the grantor keeps the possibility of reverter." },
    { s: "Criminal Procedure", q: "Police, without a warrant, use a drug dog to sniff the front porch of a home and the dog alerts. Under Florida v. Jardines this was:", o: ["Not a search — dog sniffs are sui generis (Place)", "A search: the porch is curtilage, and bringing a trained dog onto it to investigate is a physical intrusion for information-gathering (property-based approach)", "A search only if the dog enters the house", "Not a search if the porch is visible from the street"], a: 1, e: "Jardines revived the property/trespass test beside Katz: curtilage + physical intrusion by an instrument to gather information = search. Place governs contraband-only sniffs of luggage in public, not the home's curtilage." },
    { s: "Civil Procedure (NY)", q: "A New York plaintiff serves a summons with notice but no complaint. The defendant wants the complaint and must:", o: ["Wait indefinitely", "Serve a notice of appearance and demand for the complaint under CPLR 3012(b); the plaintiff then has 20 days to serve it", "Move to dismiss at once for facial insufficiency", "Answer within 10 days"], a: 1, e: "CPLR 3012(b): where service was by summons with notice, the defendant appears and demands the complaint; the plaintiff must serve it within 20 days of the demand, on pain of dismissal." },
    { s: "Contracts", q: "A seller of a business promises not to compete for two years within the county. A court finds the covenant reasonable in scope. It is:", o: ["Void — all noncompetes are per se illegal", "Enforceable if reasonable in duration, geography, and the legitimate interest protected (sale-of-business covenants get more latitude than employment ones)", "Enforceable only if the buyer paid separately for it", "Void if any part is overbroad in all jurisdictions"], a: 1, e: "Ancillary restraints are judged for reasonableness; covenants selling a business and its goodwill receive deferential review. Overbreadth leads some courts to blue-pencil, others to void — the reasonableness core is the tested rule." },
    { s: "Torts", q: "A store detective detains a suspected shoplifter for three hours in a back room over a $4 item, though the suspicion was reasonable at the start. The shopkeeper's privilege:", o: ["Covers any detention once suspicion is reasonable", "Requires reasonable grounds, a detention in a reasonable manner, for a reasonable time — three hours over $4 likely exceeds it, exposing the store to false-imprisonment liability", "Applies only to police", "Eliminates liability for defamation too"], a: 1, e: "The shopkeeper's privilege (statutory in most states) is a three-part reasonableness: grounds, manner, duration. Each element is independently tested — a lawful start does not launder an excessive detention." },
    { s: "Family Law", q: "Two parents with joint legal custody disagree about a child's surgery. In most jurisdictions the tie-breaking inquiry is:", o: ["The father's preference as a matter of law", "The child's best interests, often with the court deciding the specific issue or awarding one parent final decision-making on that subject", "The older child's school district rules", "Automatic referral to the child's pediatrician"], a: 1, e: "Joint legal custody does not create vetoes the court cannot break: judges resolve impasses under the best-interests standard, or allocate final say by subject (medical, education, religion) prospectively." },
    { s: "Evidence", q: "A plaintiff offers her doctor's statement 'the light was red,' quoted in a police report written by an officer who did not see the crash. To admit the statement, the proponent must clear:", o: ["One hearsay exception", "Two layers: the report itself (public/business records) and the quoted statement (its own exception — Berger/duplicative layers under FRE 805); the doctor's statement likely has none", "The best evidence rule only", "No layers — reports are self-proving"], a: 1, e: "FRE 805: hearsay within hearsay needs an exception for EACH layer. A record's admissibility never launders the statements quoted inside it." }
  ];
  var QOTD_STATE = { picked: null, checked: false };
  function b2QotdIndex() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    return doy % QOTD.length;
  }
  window.bf2QotdPick = function (i) {
    if (QOTD_STATE.checked) return;
    QOTD_STATE.picked = i;
    QOTD_STATE.checked = true;
    renderAll();
  };

  /* ==========================================================================
     15 + 5. DASHBOARD — exam countdown (days + hours, ticking), question of
     the day, and the badges strip, appended to the features.js dashboard.
     ========================================================================== */
  var BADGE_DEFS = [
    { icon: "◆", name: "First Brief", desc: "Complete your first assigned case", test: function (c) { return c.cases >= 1; } },
    { icon: "◆", name: "Ten Down", desc: "10 assigned cases complete", test: function (c) { return c.cases >= 10; } },
    { icon: "◆", name: "Quarter Century", desc: "25 assigned cases complete", test: function (c) { return c.cases >= 25; } },
    { icon: "◆", name: "Century Club", desc: "100 assigned cases complete", test: function (c) { return c.cases >= 100; } },
    { icon: "◆", name: "Halfway There", desc: "Half the case collection complete", test: function (c) { return c.cases >= Math.floor(bfCaseTotals().total / 2); } },
    { icon: "◆", name: "Full Collection", desc: "All assigned cases complete", test: function (c) { return c.cases >= bfCaseTotals().total; } },
    { icon: "◆", name: "Sharpshooter", desc: "Score 80%+ over your last 30 answers in any subject", test: function (c) { return c.bestAcc !== null && c.bestAcc >= 80; } },
    { icon: "◆", name: "On a Roll", desc: "Answer 25 questions in the app", test: function (c) { return c.answered >= 25; } },
    { icon: "◆", name: "Century of Answers", desc: "Answer 100 questions in the app", test: function (c) { return c.answered >= 100; } },
    { icon: "◆", name: "Creature of Habit", desc: "Build a 7-day study streak", test: function (c) { return c.streak >= 7; } },
    { icon: "◆", name: "Iron Streak", desc: "Build a 30-day study streak", test: function (c) { return c.streak >= 30; } }
  ];
  function b2BadgeContext() {
    var bestAcc = null;
    SUBJECTS_DATA.forEach(function (s) {
      var a = b2SubjectAccuracy(s.id);
      if (a !== null && (bestAcc === null || a > bestAcc)) bestAcc = a;
    });
    var streak = 0;
    try { streak = typeof computeStudyStreak === "function" ? computeStudyStreak() : 0; } catch (e) {}
    return { cases: STATE.completedCases.size, answered: BF2_HIST.length, bestAcc: bestAcc, streak: streak };
  }
  var __b2OrigDashboard = window.renderDashboardView;
  // Lerno declutter (2026): countdown, question of the day, badges, and
  // drill tiles no longer stack onto the front page \u2014 they remain their
  // own views in the More panel. This wrapper no longer appends anything.
  window.__bf2DashboardExtrasRetired = function () {
    var html = __b2OrigDashboard();
    var cd = b2Countdown();
    var qi = b2QotdIndex();
    var q = QOTD[qi];
    var opts = q.o.map(function (opt, oi) {
      var cls = "option-row";
      if (QOTD_STATE.checked) {
        if (oi === q.a) cls += " correct";
        else if (QOTD_STATE.picked === oi) cls += " incorrect";
      } else if (QOTD_STATE.picked === oi) cls += " selected";
      return '<div class="' + cls + (QOTD_STATE.checked ? ' locked' : '') + '" onclick="bf2QotdPick(' + oi + ')">' +
        '<strong style="min-width:20px;">' + String.fromCharCode(65 + oi) + '.</strong><span>' + b2Esc(opt) + '</span></div>';
    }).join("");
    var qotdFeedback = QOTD_STATE.checked ?
      '<div class="exam-note-box answer-feedback ' + (QOTD_STATE.picked === q.a ? "correct" : "incorrect") + '" style="margin-top:12px;">' +
      '<div class="exam-note-label">THE RULE</div><div style="font-size:13px;">' + b2Esc(q.e) + '</div></div>' : "";
    var ctx = b2BadgeContext();
    /* Live totals (2026-11-22): Halfway / Full Collection badge thresholds and labels follow bfCaseTotals(), never a hard-coded count. */
    (function () { var t = bfCaseTotals().total, h = Math.floor(t / 2); BADGE_DEFS.forEach(function (b) { if (b.name === "Halfway There") { b.desc = h + " assigned cases — half the collection"; b.test = function (c) { return c.cases >= h; }; } else if (b.name === "Full Collection") { b.desc = "All " + t + " assigned cases complete"; b.test = function (c) { return c.cases >= t; }; } }); })();
    var badges = BADGE_DEFS.map(function (b) {
      var earned = b.test(ctx);
      return '<div class="bf2-badge' + (earned ? " earned" : "") + '"><div class="bf2-badge-icon">' + b.icon + '</div>' +
        '<div class="bf2-badge-name">' + b2Esc(b.name) + '</div><div class="bf2-badge-desc">' + b2Esc(b.desc) + '</div>' +
        '<div class="bf2-badge-state">' + (earned ? "Earned" : "Locked") + '</div></div>';
    }).join("");
    var earnedCount = BADGE_DEFS.filter(function (b) { return b.test(ctx); }).length;
    html +=
      '<div class="card bf2-countdown-card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">' +
        '<div><div class="eyebrow">EXAM COUNTDOWN · NEW YORK NEXTGEN · JULY 2028</div>' +
        '<div style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">Study streak: <strong style="color:var(--text-primary);">' + ctx.streak + ' day' + (ctx.streak === 1 ? "" : "s") + '</strong> · ' + ctx.cases + ' of ' + bfCaseTotals().total + ' cases complete · ' + ctx.answered + ' questions answered</div></div>' +
        '<div class="bf2-countdown-nums"><div class="bf2-cd-cell"><span id="bf2-cd-days">' + cd.days + '</span><label>days</label></div>' +
        '<div class="bf2-cd-cell"><span id="bf2-cd-hours">' + cd.hours + '</span><label>hours</label></div>' +
        '<div class="bf2-cd-cell"><span id="bf2-cd-mins">' + cd.mins + '</span><label>minutes</label></div></div></div></div>' +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<div><div class="eyebrow">QUESTION OF THE DAY · ' + b2Esc(q.s.toUpperCase()) + '</div>' +
        '<h3 class="serif-h3" style="margin-top:3px;">One question, every morning</h3></div>' +
        '<span class="pill-badge gold">New daily</span></div>' +
        '<h3 class="serif-h3" style="font-size:16px; margin:12px 0; line-height:1.45;">' + b2Esc(q.q) + '</h3>' + opts + qotdFeedback + '</div>' +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
        '<div><div class="eyebrow">STREAKS &amp; BADGES</div><h3 class="serif-h3" style="margin-top:3px;">' + earnedCount + ' of ' + BADGE_DEFS.length + ' badges earned</h3></div>' +
        '<span class="pill-badge">Streak: ' + ctx.streak + ' days</span></div>' +
        '<div class="bf2-badge-grid" style="margin-top:12px;">' + badges + '</div></div>' +
      '<div class="card"><div class="eyebrow">FOCUS &amp; DRILLS</div><div class="bf-tool-grid" style="margin-top:10px;">' +
        '<div class="feature-tile" onclick="bfGo2(\'essays\')"><div class="feature-tile-title">Timed Essay Practice</div><div class="feature-tile-desc">MEE-style essays · 30-minute timer · model answer + rubric</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'spot\')"><div class="feature-tile-title">Issue-Spotting Drills</div><div class="feature-tile-desc">Fact patterns — list the issues, then grade yourself against the key</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'rulecards\')"><div class="feature-tile-title">Black-Letter Rule Cards</div><div class="feature-tile-desc">One clean rule per card, across all nine subjects</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'quiz\')"><div class="feature-tile-title">Custom Quiz Builder</div><div class="feature-tile-desc">Your subjects, your doctrines, adaptive difficulty</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'rapid\')"><div class="feature-tile-title">Rapid-Fire Drill</div><div class="feature-tile-desc">As many as you can in 10 minutes</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'hardest\')"><div class="feature-tile-title">Hardest Questions</div><div class="feature-tile-desc">Ten notorious traps with audio walkthroughs</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'nypractice\')"><div class="feature-tile-title">NY-Only Practice</div><div class="feature-tile-desc">New York law questions only — CPLR, CPL, Penal Law</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'traps\')"><div class="feature-tile-title">Trap Analysis</div><div class="feature-tile-desc">The wrong answers that fool you most — and the classics</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'mpt\')"><div class="feature-tile-title">MPT Task Library</div><div class="feature-tile-desc">Performance tasks with real documents</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'glossary\')"><div class="feature-tile-title">Plain-English Glossary</div><div class="feature-tile-desc">Every key term in simple words, searchable</div></div>' +
        '<div class="feature-tile" onclick="bf2OpenResources()"><div class="feature-tile-title">Printable Rule Sheets</div><div class="feature-tile-desc">One-page rule summary per lecture — print / PDF button at the foot of every Resources tab</div></div>' +
        '<div class="feature-tile" onclick="bf2OpenResources()"><div class="feature-tile-title">Cross-Lecture Links</div><div class="feature-tile-desc">"This rule also appears in…" — jump between related doctrines from any Resources tab</div></div>' +
        '<div class="feature-tile" onclick="bf2OpenResources()"><div class="feature-tile-title">My Lecture Notes</div><div class="feature-tile-desc">Your own notes on any lecture, saved in the app — at the foot of every Resources tab</div></div>' +
        '<div class="feature-tile" onclick="bfGo2(\'sync\')"><div class="feature-tile-title">Progress Sync</div><div class="feature-tile-desc">Export / import your progress between phone and computer</div></div>' +
      '</div></div>';
    return html;
  };
  // Keep the countdown honest while the dashboard sits open.
  setInterval(function () {
    var d = document.getElementById("bf2-cd-days");
    if (!d) return;
    var cd = b2Countdown();
    d.textContent = cd.days;
    var h = document.getElementById("bf2-cd-hours"); if (h) h.textContent = cd.hours;
    var m = document.getElementById("bf2-cd-mins"); if (m) m.textContent = cd.mins;
  }, 30000);

  /* ==========================================================================
     11. TIMED ESSAY PRACTICE — MEE-style essays, 30-minute timer, model
     answer and a rubric the student scores line by line (Covered / Partial /
     Missed), mirroring the simulator's side-by-side scoring.
     ========================================================================== */
  var ESSAYS = [
    { id: "ess-crim", subject: "Criminal Law & Procedure", title: "The Porch, the Phone, and the Confession",
      prompt: "Police suspected Dan of a string of garage burglaries. Without a warrant, an officer walked up Dan's driveway — past a 'No Trespassing' sign — and looked through a gap in the fence at tools laid out on Dan's back porch. Recognizing a stolen drill, officers arrested Dan at his front door as he stepped out to get the mail. At the station, after Miranda warnings and a signed waiver, Dan said, 'I probably should wait for a lawyer, right?' The detective answered, 'That's up to you,' and kept questioning. Dan confessed. His cell phone, seized from his pocket during the arrest, was searched without a warrant, revealing texts arranging the sales. Dan is charged with burglary. Discuss the admissibility of (1) the officer's observations from the driveway, (2) the confession, and (3) the phone's contents.",
      model: "1) The driveway observation. The Fourth Amendment protects the home and its curtilage. A fenced back porch, shielded from public view, is curtilage under the Dunn factors (proximity, enclosure, use, and steps taken to ensure privacy — including the 'No Trespassing' sign). The officer's physical intrusion into curtilage to gather information was a search (Jardines). The plain-view doctrine does not save it: plain view requires a lawful vantage point, and the officer had no right to be in the curtilage. The drill observation is suppressed, and the arrest it produced is tested for taint under Wong Sun, though Dan's arrest at his own threshold as he emerged voluntarily raises the separate question whether the arrest itself (on independent probable cause, if any) survives.\n\n2) The confession. Miranda warnings were given and the waiver issue turns on invocation. 'I probably should wait for a lawyer, right?' is an ambiguous reference to counsel under Davis v. United States: a reasonable officer could understand it as indecision rather than an unambiguous request, so questioning could continue, and the detective's neutral 'That's up to you' is at most a permissible clarification. The confession is therefore admissible under Miranda — assuming the waiver was knowing and voluntary and the interrogation involved no coercion. Had Dan said 'I want a lawyer,' Edwards would bar all further police-initiated questioning.\n\n3) The phone search. A cell phone seized during a lawful arrest is a container whose contents may not be searched incident to arrest without a warrant (Riley v. California). The digital contents — texts — require a warrant supported by probable cause; none existed. The texts are suppressed. Note the contrast: the physical seizure of the phone from Dan's person during the arrest was lawful; only the search of its data was not.",
      rubric: ["Curtilage identified and Dunn factors applied to the fenced porch", "Jardines property-intrusion search; plain view fails for want of a lawful vantage point", "Davis: ambiguous counsel reference is not an invocation; clarification permitted", "Contrast with an unambiguous invocation and the Edwards bar", "Riley: warrant required to search digital contents of a phone seized on arrest", "Seizure of the phone itself lawful — search/seizure distinction drawn"] },
    { id: "ess-contracts", subject: "Contracts", title: "The Winery's Grapes",
      prompt: "On March 1, Vintner and Grower signed a writing: Grower would sell Vintner 'all the Merlot grapes Grower produces this season at its Hillcrest vineyard, at $2,000 per ton, delivery September 15.' By August, drought had cut Hillcrest's expected yield in half, and market prices had tripled. On August 20, Grower told Vintner it would deliver only half the reduced crop unless Vintner agreed to $4,500 per ton. Vintner, whose harvest contracts with restaurants depended on the grapes and who could not find substitute Merlot in time, orally agreed. After delivery and payment at the higher price, Vintner sued to recover the excess, arguing duress. Grower counterclaimed that Vintner still owed for the final truckload, which Vintner rejected on September 15 because it arrived on September 16. Discuss the parties' rights.",
      model: "The contract is a requirements/output arrangement governed by the UCC (sale of goods). An output contract obligates the seller to deliver its actual output in good faith; a drastic reduction caused by drought is not itself a breach — output may fall, even sharply, so long as the reduction is in good faith and not disproportionately larger than contemplated (UCC 2-306). Grower's threat, however, was to withhold even the output it concededly had unless paid more. A modification under UCC 2-209 needs no consideration, but it must be obtained in good faith; a threat to breach made to extract a price increase the market alone does not justify — timed so the buyer cannot cover — is the paradigm of bad-faith modification and, in common-law terms, economic duress: an improper threat leaving no reasonable alternative. Vintner protested by paying under economic compulsion and suing promptly, so Vintner recovers the excess over $2,000 per ton. The oral form is no obstacle to this analysis: the modification is unenforceable for duress/bad faith, not merely for the Statute of Frauds (and note 2-205/2-209(3) issues would arise only if it were otherwise valid).\n\nThe rejected truckload: the September 15 delivery date was an express term; under the UCC's perfect tender rule (2-601), goods or tender failing in any respect permit rejection if timely and seasonably noticed — but the seller may cure (2-508) where time remains or where it had reasonable grounds to believe the tender would be acceptable. A one-day-late final load under an installment-like single contract turns on whether the contract is an installment contract (2-612: rejection only for substantial impairment of that installment). Given a single delivery obligation due September 15, late tender is nonconforming; Vintner's rejection on arrival was timely, and Grower, having created the schedule pressure itself, has no cure equity within a lapsed period. If instead characterized as an installment contract, Vintner must show the one-day delay substantially impaired the load's value (e.g., missed crush window) — a fact question. On balance the better reading favors Vintner: time was of the essence in a harvest contract, and Grower cannot profit from a deadline crisis it manufactured.",
      rubric: ["Output contract: good-faith production drop is not a breach (UCC 2-306)", "Modification without consideration still needs good faith (2-209); threat timed to prevent cover = bad faith / economic duress", "Recovery of the excess paid — payment under duress is recoverable", "Perfect tender (2-601) vs. cure (2-508) for the late truckload", "Installment-contract alternative (2-612 substantial impairment) identified and weighed", "Statute of Frauds flagged as not the operative problem"] },
    { id: "ess-torts", subject: "Torts", title: "The Parade Float",
      prompt: "City permitted a charity parade. FloatCo built a float on a flatbed truck driven by its employee, Ed. During the parade, a wheel chock left on the truck bed by Ed rolled off and struck spectator Sara, breaking her ankle. Sara was standing behind a police barricade that parade volunteer Vic had moved aside to let a friend pass. Separately, teenager Tom, watching from a rooftop with the building owner's permission, leaned on a parapet he knew had been condemned and marked 'unsafe' by the city inspector; it gave way and he fell, suffering serious injuries. Analyze Sara's claims against FloatCo and the City, and Tom's claim against the building owner.",
      model: "Sara v. FloatCo. Ed acted within the scope of his employment (driving the float on the employer's business), so FloatCo is vicariously liable under respondeat superior for Ed's negligence in leaving the chock unsecured. Sara was behind a barricade in the designated spectator zone — a foreseeable plaintiff within the zone of danger; duty and breach are straightforward. Her damages are not reduced by Vic's conduct unless Vic was her agent (he was not).\n\nSara v. City. A municipality that permits and polices a parade owes spectators reasonable care in crowd control; moving the barricade was Vic's act, and the analysis turns on whether Vic was a city volunteer acting as its agent for this purpose and whether the city negligently supervised the barricade line. Governmental immunity is the gatekeeper: crowd control at a permitted public event is typically a discretionary/planning function in some jurisdictions but operational in others; the strongest framing is operational negligence once the city undertook to barricade the route (and any statutory notice-of-claim requirement must be flagged).\n\nTom v. Owner. Tom was a licensee (permitted guest) as to the rooftop: the owner owes licensees a warning of known, concealed dangers. The parapet was known to the owner (condemned and marked), and Tom's own knowledge of the 'unsafe' marking triggers comparative fault and possibly implied assumption of risk as to a known, appreciated danger — which in comparative-fault jurisdictions merges into the fault allocation rather than barring recovery. His status could rise to invitee only if he was a public invitee/business visitor, which a social rooftop spectator is not. The condemnation also supports negligence per se theories via the building code if the statute protects this class against this harm. Tom likely recovers a fault-reduced judgment; assumption-like knowledge cuts his share but rarely ends the claim.",
      rubric: ["Respondeat superior: scope of employment applied to Ed", "Sara's foreseeability/zone of danger; barricade facts used", "City: agency of the volunteer + undertaking to barricade; immunity and notice-of-claim flagged", "Tom's status classified as licensee (not invitee), with the licensee duty stated", "Known-danger warning duty; Tom's knowledge → comparative fault / merged assumption of risk", "Building-code negligence per se considered (protected class and harm)"] },
    { id: "ess-civpro", subject: "Civil Procedure", title: "Suing Across the River",
      prompt: "Paula, a citizen of State A, was injured in a boating accident on a river forming the border between State A and State B. She sued BoatCo, incorporated in State B with its principal place of business there, in the federal court for the District of State A, invoking diversity and seeking $60,000 in damages plus an injunction requiring BoatCo to modify its boats. BoatCo moved to dismiss for lack of personal jurisdiction and improper venue, noting it sells boats nationwide through independent dealers, two of which are in State A, and that Paula bought her boat from a State A dealer. Paula's lawyer then sought leave to add a federal Coast Guard regulation claim arising from the same accident. Analyze jurisdiction, venue, and the amendment.",
      model: "Subject-matter jurisdiction: diversity requires complete diversity (State A plaintiff vs. State B corporation — satisfied, counting BoatCo's incorporation and PPB, 28 U.S.C. 1332(c)) and an amount in controversy EXCEEDING $75,000. Paula pleads $60,000; the injunction's value is measured — under the majority plaintiff's-viewpoint rule — by the value of the right protected or the cost of compliance, which may carry her over the threshold; if the injunction is worth more than $15,000, the amount is satisfied. Otherwise dismissal for want of jurisdiction follows, because the legal-certainty test (St. Paul Mercury) protects a good-faith pleading but cannot manufacture unpleaded value.\n\nPersonal jurisdiction: no general jurisdiction — BoatCo is at home only in State B (Daimler). Specific jurisdiction turns on purposeful availment plus relatedness: Paula's claim arises from a boat sold into State A through BoatCo's chosen dealer channel. The stream-of-commerce theories collide here (Asahi; J. McIntyre); the safer doctrinal path is that BoatCo purposefully served the State A market through dealers and this claim arises from that very distribution, satisfying the relatedness prong, with fairness factors (Burger King) unlikely to defeat jurisdiction given BoatCo's nationwide sales. If the court instead credits the independent-dealer break in the chain, dismissal follows — the answer should land on jurisdiction existing via purposeful direction at the forum market through its distribution network, the position most consistent with Ford Motor Co. v. Montana's 'relate to' flexibility.\n\nVenue: under 1391(b)(1), venue lies where a defendant resides — BoatCo resides, for venue, in any district where it is subject to personal jurisdiction (1391(c)(2)/(d)); if personal jurisdiction exists in the District of State A, venue is proper there. Alternatively 1391(b)(2) fits: a substantial part of the events (the purchase, arguably not the accident on a border river) is contestable — the residency basis is the cleaner ground.\n\nAmendment: leave to amend is freely given when justice so requires (Rule 15(a)(2)); the Coast Guard claim arises from the same occurrence, and because it now supplies a federal question, supplemental jurisdiction (1367) and relation back (15(c)) comfortably support it — relation back matters if the limitations period has run on the new claim. Bad faith, undue delay, and futility are absent on these facts; leave should be granted.",
      rubric: ["Complete diversity incl. corporate citizenship; amount-in-controversy problem spotted ($60,000 < $75,000)", "Injunction value measured (plaintiff's viewpoint/cost of compliance) to test the threshold", "No general jurisdiction (Daimler 'at home'); specific jurisdiction analyzed via purposeful availment + relatedness (Ford)", "Stream-of-commerce split acknowledged (Asahi / J. McIntyre)", "Venue under 1391(b)(1) via corporate residency tied to personal jurisdiction (1391(c)/(d))", "Rule 15 leave standard + relation back (15(c)) and supplemental jurisdiction for the added federal claim"] },
    { id: "ess-evidence", subject: "Evidence", title: "The Bar Fight Trial",
      prompt: "Dan is on trial for aggravated assault after a bar fight left Vic with a fractured jaw. Consider the admissibility of each item: (1) The bartender will testify that just after the fight, Vic, bleeding and shaking, said, 'Dan smashed a bottle and hit me with it.' (2) The prosecution offers Dan's nine-year-old felony conviction for burglary to impeach him if he testifies, and his fifteen-year-old misdemeanor conviction for shoplifting. (3) Dan's girlfriend will testify that Dan is 'a peaceful man who has never raised a hand to anyone,' and on cross-examination the prosecutor asks her whether she knew Dan once broke a man's nose in a college fight, an incident never charged. (4) A regular at the bar will testify that Dan 'always keeps a cool head in arguments, everyone knows that.' Analyze each item under the Federal Rules of Evidence.",
      model: "(1) Excited utterance. Vic's statement, made while bleeding and shaking moments after a startling event, while under the stress it caused, describing the event, fits FRE 803(2) and needs no unavailability. If offered against Dan it is hearsay within the exception; the Confrontation Clause adds nothing because a statement to a bartender (a private citizen) in the immediate aftermath is ordinarily nontestimonial under Davis — its primary purpose was not to create evidence for prosecution. Admissible.\n\n(2) Impeachment by conviction. FRE 609(a)(1)(B): a felony conviction (burglary, nine years old — inside the 10-year window) offered against a testifying criminal defendant is admitted only if its probative value outweighs its prejudicial effect — reverse-403 balancing that usually excludes burglary (a crime of stealth, moderate impeachment value, high prejudice where assault turns on credibility, though Dan's credibility is central; the better ruling is exclusion or admission only if Dan's testimony makes credibility the decisive issue). The fifteen-year-old misdemeanor shoplifting fails twice: misdemeanors are admissible under 609 only if crimen falsi (shoplifting/larceny can qualify as a crime of dishonesty in many courts' reading — but the conviction is also outside the 10-year period of 609(b), which demands that probative value substantially outweigh prejudice AND advance written notice; on these facts it is excluded).\n\n(3) Character and the door. In a criminal case the accused may offer pertinent trait evidence — peacefulness is pertinent to assault — through reputation or opinion testimony (FRE 405(a)), and the girlfriend's opinion is allowed. On cross, the prosecutor may inquire into relevant specific instances (the college fight) to test her claimed knowledge of Dan's character — Michelson — but must take her answer; extrinsic proof of the incident is barred, and the inquiry must be in good faith. If she denies knowledge, the incident itself is not proved.\n\n(4) 'Everyone knows' reputation. Hearsay-flavored but squarely within 405(a): reputation testimony about a pertinent trait offered by the defense is admissible (the foundation is community reputation; 'everyone knows that' is precisely its form), while specific-instance proof on direct remains barred. Items (3) and (4) both open the prosecution's rebuttal character evidence under 404(a)(2)(A).",
      rubric: ["803(2) excited utterance elements applied (startling event, stress, relates to event); no unavailability needed", "Confrontation note: statement to private bartender = nontestimonial under Davis", "609(a)(1)(B) reverse balancing for the felony against a criminal defendant; 10-year window", "609(b): stale conviction needs probative value substantially outweighing prejudice + written notice; misdemeanor crimen falsi question spotted", "404(a)(2)/405(a): accused may open peacefulness by opinion or reputation; prosecution cross on specific acts (Michelson), answers taken, no extrinsic proof", "Door-opening consequence: prosecution rebuttal character evidence"] },
    { id: "ess-conlaw", subject: "Constitutional Law", title: "The Town's Two Laws",
      prompt: "The Town of Millbrook enacts two measures. First, an ordinance provides that 'no person shall parade or demonstrate on public streets without a permit issued by the Police Chief,' whose decisions are unguided, unreviewable, and may take up to ninety days; fees are set 'as the Chief deems appropriate.' A peace group is denied a permit for a march opposing a new highway. Second, a resolution orders the Town's library to remove from its shelves all books 'that advocate the violent overthrow of the government,' and librarians compile a list including a history of the Russian Revolution and a novel sympathetic to revolutionaries. Analyze the constitutionality of both measures under the First Amendment.",
      model: "The permit ordinance is a prior restraint on speech in a traditional public forum (streets — Hague). Licensing schemes for public-forum speech are permissible only with narrow, objective, and definite standards guiding the licensor (Shuttlesworth; Forsyth County), prompt decision-making and judicial review (Freedman/FW/PBS procedural safeguards), and content-neutral fees tied to administrative cost — a fee 'as the Chief deems appropriate' is the unbridled-discretion defect condemned in Forsyth County v. Nationalist Movement. Here discretion is standardless, the ninety-day delay is not prompt, and no judicial review exists: the ordinance is facially unconstitutional under the prior-restraint doctrine, and the denial to a disfavored peace group only sharpens the problem. A valid scheme would specify objective criteria, short deadlines, and nominal, cost-based fees.\n\nThe library resolution presents the harder boundary. Government may not remove books from a public library (or school library) simply because it dislikes the ideas they contain — Board of Education v. Pico's plurality — but Pico is a plurality, and adult public libraries involve the government's own collection judgments, where discretion is broad; still, a removal criterion targeting books that 'advocate the violent overthrow' is viewpoint-based in operation against disfavored political ideas. Advocacy of revolution is itself protected unless it is directed to inciting imminent lawless action and likely to produce it (Brandenburg v. Ohio): a history of 1917 and a novel plainly fail Brandenburg's imminence test, so the town is suppressing protected advocacy. The strongest ruling: the removal order, resting on disapproval of the books' viewpoint and sweeping in plainly protected works, violates the First Amendment under Pico's anti-suppression principle; acquisition decisions would receive far more deference than removals, and a removal for pervasively vulgar or educationally unsuitable content (Pico's own exceptions) is not present here.",
      rubric: ["Prior restraint framework for licensing in a traditional public forum", "Narrow, objective standards required (Shuttlesworth); unbridled discretion condemned (Forsyth County fees)", "Freedman safeguards: prompt decision + prompt judicial review; 90 days attacked", "Facial challenge posture and content-based motive in the denial", "Pico: removal to suppress ideas vs. acquisition discretion; plurality status noted", "Brandenburg: advocacy protected absent incitement to imminent lawless action; history/novel fail the test"] }
  ];
  var BF2_ESSAY = { open: null, endsAt: 0, running: false, revealed: {} };
  var BF2_DRAFTS = b2Get("bf2-drafts-v1", {});
  window.bf2EssayOpen = function (id) { BF2_ESSAY.open = id; BF2_ESSAY.running = false; BF2_ESSAY.endsAt = 0; renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  window.bf2EssayClose = function () { BF2_ESSAY.open = null; BF2_ESSAY.running = false; renderAll(); };
  window.bf2EssayStart = function () {
    BF2_ESSAY.endsAt = Date.now() + 30 * 60 * 1000;
    BF2_ESSAY.running = true;
    renderAll();
  };
  window.bf2EssayStop = function () { BF2_ESSAY.running = false; BF2_ESSAY.endsAt = 0; renderAll(); };
  window.bf2EssayDraft = function (id, el) { BF2_DRAFTS["essay:" + id] = el.value; b2Set("bf2-drafts-v1", BF2_DRAFTS); };
  window.bf2EssayReveal = function (id) { BF2_ESSAY.revealed[id] = true; renderAll(); };
  window.bf2RubricCycle = function (essayId, idx) {
    var key = "bf2-rubric-" + essayId;
    var marks = b2Get(key, {});
    marks[idx] = ((marks[idx] || 0) + 1) % 4;
    b2Set(key, marks);
    renderAll();
  };
  setInterval(function () {
    var el = document.getElementById("bf2-essay-timer");
    if (!el || !BF2_ESSAY.running) return;
    var left = BF2_ESSAY.endsAt - Date.now();
    if (left <= 0) { BF2_ESSAY.running = false; el.textContent = "Time — pens down. Reveal the model answer and score yourself."; return; }
    var mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000);
    el.textContent = mm + ":" + (ss < 10 ? "0" : "") + ss + " remaining";
  }, 500);
  function bf2RenderEssays() {
    var head = b2ViewHead("TIMED ESSAY PRACTICE · MEE STYLE", "Essays under the clock",
      "Six full essays across the subjects. Open one, start the 30-minute timer, and write in the box — your draft is saved in this browser as you type. When time is up (or you are done), reveal the model answer and score your draft against the rubric, point by point.");
    if (!BF2_ESSAY.open) {
      return head + ESSAYS.map(function (e) {
        return '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; align-items:flex-start;">' +
          '<div style="flex:1; min-width:240px;"><span class="pill-badge burgundy">' + b2Esc(e.subject) + '</span>' +
          '<h3 class="serif-h3" style="margin-top:8px;">' + b2Esc(e.title) + '</h3>' +
          '<p style="font-size:13px; color:var(--text-secondary); line-height:1.6; margin-top:4px;">' + b2Esc(e.prompt.slice(0, 180)) + '…</p></div>' +
          '<button class="btn btn-primary" onclick="bf2EssayOpen(\'' + e.id + '\')">Start essay →</button></div></div>';
      }).join("");
    }
    var e = ESSAYS.find(function (x) { return x.id === BF2_ESSAY.open; });
    var marks = b2Get("bf2-rubric-" + e.id, {});
    var markLabels = ["Not scored", "Missed", "Partial", "Covered"];
    var markClass = ["", "incorrect", "mid", "correct"];
    var scoreCount = e.rubric.filter(function (_, i) { return (marks[i] || 0) > 0; }).length;
    var timerHtml = BF2_ESSAY.running
      ? '<span class="pill-badge burgundy" id="bf2-essay-timer">30:00 remaining</span> <button class="btn btn-sm" onclick="bf2EssayStop()">Stop timer</button>'
      : '<button class="btn btn-primary" onclick="bf2EssayStart()">Start 30-minute timer</button>';
    var modelHtml = "";
    if (BF2_ESSAY.revealed[e.id]) {
      modelHtml = '<div class="card"><div class="eyebrow">MODEL ANSWER</div>' +
        e.model.split("\n\n").map(function (p) { return '<p style="font-size:13.5px; line-height:1.7; margin-top:10px;">' + b2Esc(p) + '</p>'; }).join("") +
        '<div class="eyebrow" style="margin-top:18px;">RUBRIC — TAP EACH POINT TO SCORE YOUR DRAFT (' + scoreCount + ' of ' + e.rubric.length + ' scored)</div>' +
        e.rubric.map(function (r, i) {
          var m = marks[i] || 0;
          return '<div class="bf-task-row"><div style="flex:1; font-size:13.5px; line-height:1.55;">' + b2Esc(r) + '</div>' +
            '<button class="btn btn-sm" onclick="bf2RubricCycle(\'' + e.id + '\', ' + i + ')">' + markLabels[m] + '</button></div>';
        }).join("") +
        '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Tap a point to cycle: not scored → Missed → Partial → Covered. Be honest — the points you mark "Missed" are your study list.</p></div>';
    } else {
      modelHtml = '<div class="card" style="text-align:center; padding:22px;"><p style="font-size:13.5px; color:var(--text-secondary);">Write first. The model answer and rubric unlock when you reveal them.</p>' +
        '<button class="btn" style="margin-top:10px;" onclick="bf2EssayReveal(\'' + e.id + '\')">Reveal model answer &amp; rubric</button></div>';
    }
    return head +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
      '<div><span class="pill-badge burgundy">' + b2Esc(e.subject) + '</span><h3 class="serif-h3" style="margin-top:6px;">' + b2Esc(e.title) + '</h3></div>' +
      '<div style="display:flex; gap:8px; align-items:center;">' + timerHtml + '<button class="btn btn-sm" onclick="bf2EssayClose()">All essays</button></div></div>' +
      '<p style="font-size:14px; line-height:1.7; margin-top:12px; white-space:pre-line;">' + b2Esc(e.prompt) + '</p></div>' +
      '<div class="card"><div class="eyebrow">YOUR ANSWER</div>' +
      '<textarea class="bf2-textarea" rows="16" placeholder="Write your essay here — issue, rule, analysis, conclusion for each part…" oninput="bf2EssayDraft(\'' + e.id + '\', this)">' + b2Esc(BF2_DRAFTS["essay:" + e.id] || "") + '</textarea></div>' +
      modelHtml;
  }

  /* ==========================================================================
     12. ISSUE-SPOTTING DRILLS — a fact pattern, the student's own issue
     list, then the answer key with a per-issue self-score.
     ========================================================================== */
  var SPOTS = [
    { id: "sp1", subject: "Criminal Law & Procedure", title: "The Warehouse Night",
      facts: "At 2 a.m., D walks up to a closed warehouse, aims a brick at a window, and is arrested mid-throw by a passing officer. Inside his backpack: a pry bar, gloves, and a handwritten floor plan of the warehouse. Charged with attempted burglary, D says he 'only wanted to scare the owner.' In his pocket is a letter he wrote to the warehouse owner last week: 'Pay me $5,000 or your place burns.' The warehouse owner had in fact refused to pay; no fire was set. D's friend F waited in the getaway car around the corner, engine running, knowing the plan.",
      issues: [
        ["Attempt — substantial step", "Throwing the brick is a substantial step strongly corroborative of the criminal purpose; preparation ended when the crime's execution began. His 'only wanted to scare' claim attacks the specific intent to enter and commit a felony inside — burglary attempt requires that intent."],
        ["Solicitation / extortion by letter", "The letter demanding money under threat of arson is a completed extortion (and the threat itself may be a terroristic-threat offense); mailing/writing it is the actus reus — the crime was complete before the warehouse night."],
        ["Arson — no liability yet", "No fire was set: arson requires a malicious burning, at least a charring of the structure. At most the threat and the attempt facts support extortion/attempt counts, not arson."],
        ["Possession of burglar's tools", "The pry bar, gloves, and floor plan support the separate possessory offense in most states (tools possessed with intent to use them in a burglary) — and corroborate attempt intent."],
        ["Accomplice liability — F", "F's knowing presence as the getaway driver, before the attempt, is aiding with intent to facilitate: accomplice liability for the attempted burglary (Pinkerton-type conspiracy liability only if a conspiracy is charged and proved)."],
        ["Merger / impossible defenses", "Attempt does not merge with the possessory offense; legal impossibility is no defense in any event. Factual impossibility (e.g., if the window were shatterproof) would also be no defense to attempt."]] },
    { id: "sp2", subject: "Contracts", title: "The Caterer's Season",
      facts: "In January, W (wedding venue) and C (caterer) signed a contract: C would cater all W weddings from May to October for a flat monthly fee. In March, C's food costs rose 40% after a supply shock. C demanded a 30% increase, threatening to stop catering. W, facing May weddings and no available replacement caterers, signed an amendment raising the fee 30%. In June, a flood destroyed W's venue for the rest of the season; W cancelled all remaining weddings and refused to pay C for July–October. C sued for the July–October fees; W counterclaimed to recover the 30% increase paid for May and June.",
      issues: [
        ["Pre-existing duty / modification", "C's promise to cater through October already bound it; the common-law pre-existing duty rule makes the amendment unsupported by new consideration — unless UCC/restitution theories intervene (this is a services contract: common law controls)."],
        ["Economic duress", "The amendment was extracted by a threat to breach, timed when W had no reasonable alternative (weddings imminent, no substitutes) — duress renders the modification voidable; W's prompt counterclaim avoids ratification."],
        ["Impracticability / frustration", "The flood destroying the venue discharges W's remaining duties: performance (hosting weddings) is objectively impossible, and the contract's basic assumption — an operating venue — has failed. Frustration of purpose reinforces discharge."],
        ["Restitution for May–June", "For the performed months W owes the original contract price only; the 30% increment, paid under duress, is recoverable. C has no claim for July–October profits where W's duty was discharged, though C may recover in restitution any uncompensated reliance the court finds just."],
        ["Anticipatory repudiation — timing", "C's March demand was a threat, not yet a repudiation W elected to treat as final; by signing under protest W preserved the duress argument rather than accepting the repudiation."]] },
    { id: "sp3", subject: "Torts", title: "The Delivery Van",
      facts: "D, driving a bakery's delivery van while texting, runs a stop sign and hits P's car. P suffers a broken arm. P's passenger, P's 8-year-old daughter, is physically unhurt but develops severe anxiety and nightmares after witnessing her mother's arm 'bent the wrong way.' A bystander, B, standing at the corner, is splattered with blood and faints, hitting her head on the curb. The van's brake line had been flagged as worn in the bakery's own inspection a month earlier; the bakery's manager decided to 'get one more month out of it.'",
      issues: [
        ["Negligence — D", "Texting while driving and running a stop sign breach the duty of reasonable care (and likely negligence per se via the traffic statute: protected class, protected harm). Causation and damages for P's broken arm are direct."],
        ["Employer liability", "Respondeat superior: D was on a delivery route within the scope of employment. Independent direct negligence: the bakery's own decision to defer brake repairs is negligent maintenance — and supports punitive exposure via the manager's conscious disregard."],
        ["Daughter's NIED", "Bystander recovery: close relative, contemporaneous perception of the injury-causing event, serious emotional distress (Thing factors). Her claim does not need physical impact in the majority rule."],
        ["Bystander B's claim", "B is not a relative but suffered physical impact/injury within the zone of danger (splattered, fell, head injury) — her physical injuries from the faint are recoverable as direct negligence damages; pure bystander distress would fail for want of relationship."],
        ["Eggshell plaintiff", "The severity of reactions (the daughter's psychiatric sequelae; P's damages as they unfold) follows the eggshell rule once liability attaches — extent need not be foreseeable."],
        ["Negligence per se — brakes", "Vehicle-equipment statutes may supply negligence per se for the worn brake line if the statute protects against this risk class; even without it, the inspection memo is powerful breach evidence."]] },
    { id: "sp4", subject: "Civil Procedure", title: "Filed in the Wrong River Town",
      facts: "P, a citizen of State X, is injured by a defective heater manufactured by M, incorporated in State Y with its plant and headquarters there. M sells heaters nationally through regional distributors; P bought hers from a State X retailer who had bought from a distributor. P sues M in State X state court for $500,000. M removes to federal court, then moves to dismiss for lack of personal jurisdiction, arguing it never set foot in State X. While the motion is pending, P seeks to amend to add the State X retailer (also a citizen of State X) as a defendant, and separately asks the court to certify a class of all State X purchasers.",
      issues: [
        ["Removal and diversity", "Complete diversity exists (X vs. Y) and the amount exceeds $75,000, so removal under 1441 is proper — unless the forum-defendant rule applies; it does not, because M is not a State X citizen."],
        ["Personal jurisdiction — stream of commerce", "Specific jurisdiction over a manufacturer that placed the product into a distribution system serving State X: the Asahi/J. McIntyre split; Ford Motor Co.'s relatedness; minimum contacts by purposeful availment debate."],
        ["Effect of adding the retailer", "Adding a nondiverse defendant after removal destroys complete diversity: the court applies 1447(e) — deny joinder or permit it and remand. The amendment is scrutinized for fraudulent joinder motives."],
        ["Relation back / amendment standard", "Rule 15: amendment freely given absent bad faith/futility; relation back for the new party needs mistake as to identity under 15(c)(1)(C) — a strategic addition is not a 'mistake.'"],
        ["Class certification", "Rule 23(a) numerosity, commonality, typicality, adequacy, plus a 23(b) category; after Wal-Mart v. Dukes commonality requires common questions capable of class-wide answers — individual defect/causation issues may defeat predominance under (b)(3)."],
        ["Venue after removal", "Venue in the removal district is governed by 1441(a) (the district embracing the state court), not 1391 — a trap if analyzed under the ordinary venue statute."]] },
    { id: "sp5", subject: "Evidence", title: "The Settlement Letter",
      facts: "P sues D for injuries from a car crash. P offers: (1) a letter from D's insurer, written after the crash, offering $25,000 'to settle the whole matter,' which also contains the sentence 'Our insured admits he was looking at his phone at the time.' (2) D's prior statement to police at the scene, 'I never saw the light,' which D now contradicts on the stand. (3) D's guilty plea to reckless driving from the same crash, which D later withdrew before sentencing. (4) A photo of P's injuries that P's lawyer enhanced to enlarge the wounds by 40%.",
      issues: [
        ["Compromise offers — FRE 408", "The offer to settle is inadmissible to prove liability or amount. The embedded admission is not severable under the federal rule: statements made during compromise negotiations are protected too (unlike the common-law rule many students remember)."],
        ["Prior inconsistent statement — FRE 613 / 801(d)(1)(A)", "D's scene statement may impeach him; as substantive evidence it qualifies under 801(d)(1)(A) only if given under oath at a trial/hearing/deposition — a roadside statement was not, so it is impeachment only. D is a party, however: opposing-party statement 801(d)(2) makes it substantive. Both routes must be distinguished."],
        ["Withdrawn guilty plea — FRE 410", "A withdrawn guilty plea is inadmissible against the defendant in any civil or criminal proceeding. The reckless-driving CONVICTION (had judgment entered) would be a different item from the plea itself."],
        ["Enhanced photo — authentication and 403", "The photo must be authenticated as a fair and accurate depiction; a 40% enlargement of wounds is misleading — exclusion or limitation under 403, and the manipulation may draw sanctions/counsel-credibility consequences."],
        ["Insurance — FRE 411", "The insurer's authorship raises 411: evidence of liability insurance is inadmissible to prove negligence, though admissible for other purposes (agency, ownership, bias) — here it is part of the 408 problem."]] },
    { id: "sp6", subject: "Real Property", title: "The Orchard Deed",
      facts: "O conveys Blackacre 'to A for life, then to B's children who survive A.' At the conveyance B has two children, C1 and C2; a third, C3, is born two years later. A dies survived by C1 and C3 (C2 predeceased A). B is still alive. Separately, O had earlier leased the orchard on Blackacre to T for 10 years; T assigned the last 4 years of the lease to T2, who sublet one season to T3. T2 has stopped paying rent. Also, the county has begun condemnation proceedings against a strip of Blackacre for a bike path.",
      issues: [
        ["Future interest classification", "A holds a life estate; B's children hold a contingent remainder (condition: survive A) — with a survivorship condition construed as of A's death."],
        ["Class membership — C3", "The class 'B's children' closes under the rule of convenience at A's death (when distribution is due); C3, born before the class closed, is a member. C2, who predeceased A, fails the survival condition and takes nothing (no issue substitution absent anti-lapse language)."],
        ["Result at A's death", "C1 and C3 take as tenants in common in fee simple. If NO child had survived A, the remainder fails and O's reversion (retained all along) becomes possessory."],
        ["Assignment vs. sublease", "T's transfer of the entire remaining term (4 years) to T2 is an assignment — T2 is in privity of estate with O and liable for rent; T remains liable on privity of contract. T2's one-season transfer to T3 is a sublease (less than T2's whole remaining term), so T3 has no direct rent liability to O."],
        ["Who is liable for the unpaid rent", "O may pursue T (contract) and T2 (estate); the subtenant T3 only through T2. Touch-and-concern analysis governs whether the rent covenant runs."],
        ["Eminent domain", "The bike-path taking requires just compensation; allocation among life tenant and remaindermen by the value of their interests, and the leasehold may have its own compensable value (plus any lease condemnation clause controls contractually)."]] },
    { id: "sp7", subject: "Criminal Procedure", title: "The Long Interrogation",
      facts: "M is arrested for murder at his home on a warrant. At the station, officers read Miranda warnings; M says 'I understand' and answers questions for an hour, then says, 'Maybe I should stop talking.' The officers continue for three more hours, during which M is given water but no food or sleep break; M has an IQ of 72 and appears exhausted in the video. M eventually describes where the knife is hidden. Officers find it there. M was indicted the next week; two days after indictment, detectives visited M in jail without his appointed lawyer and obtained a second statement after fresh Miranda warnings and a written waiver signed by M.",
      issues: [
        ["Ambiguous invocation of silence", "'Maybe I should stop talking' is an ambiguous invocation under Davis — officers may continue or clarify. Contrast: an unambiguous 'I'm done talking' triggers Mosley/Charlton respect-for-invocation analysis."],
        ["Voluntariness — totality", "Even a Mirandized waiver fails if the confession is involuntary: length, deprivation, low IQ, exhaustion — voluntariness is a separate due-process inquiry (Schneckloth/Arizona v. Fulminante); the State must prove it by a preponderance."],
        ["Fruit of the poisonous tree — the knife", "The knife is physical fruit: if the statement was merely Miranda-defective but voluntary, United States v. Patane admits the physical fruits; if the statement was actually involuntary, the knife is suppressed as fruit of a due-process violation."],
        ["Post-indictment interrogation — Massiah", "After indictment, the Sixth Amendment right attached; the jail visit without counsel and the waiver obtained outside counsel's presence — Montejo allows waiver of the Sixth Amendment right if voluntary, but counsel's absence + police initiation must be tested against Montejo's overruling of Jackson."],
        ["Arrest in the home — Payton", "The arrest was on a warrant, satisfying Payton for the home entry; a warrantless home arrest would violate Payton, and evidence gained would face suppression subject to attenuation (New York v. Harris for statements outside the home)."],
        ["Remedies — impeachment use", "A voluntary but Miranda-defective statement may still impeach a testifying defendant (Harris v. New York); a truly involuntary one may not be used for any purpose (Mincey v. Arizona)."]] },
    { id: "sp8", subject: "Business Associations", title: "The Founder's Side Deal",
      facts: "F is CEO and a director of TechCo, a Delaware corporation. TechCo's board learns that DataInc, a key supplier, is for sale. F, without telling the board, forms a personal holding company that buys DataInc, then resells it to TechCo a month later at a 30% markup when TechCo's board — still unaware of F's interest — approves the purchase as arm's-length. A shareholder sues derivatively. Separately, the board had approved, after a 15-minute discussion and without any materials, a merger at $40/share while an all-cash $48/share offer from another bidder sat unanswered in the CFO's inbox.",
      issues: [
        ["Duty of loyalty — self-dealing", "F's secret profit is classic disloyalty: an interested transaction reviewed for entire fairness (fair dealing + fair price) unless cleansed by disinterested director or shareholder approval under DGCL 144 — approval obtained without disclosure of F's interest does not cleanse."],
        ["Corporate opportunity", "Buying the supplier TechCo was itself poised to acquire is usurpation of a corporate opportunity (Guthrie; Broz factors: line of business, interest/expectancy, financial ability) — F never presented it to the board."],
        ["Remedies", "Disgorgement of the 30% profit (constructive trust), rescission/restitution on the DataInc purchase, and liability regardless of whether TechCo 'needed' the deal at the price."],
        ["Duty of care — the merger approval", "A 15-minute, materials-free approval while ignoring a higher offer implicates gross negligence in informing themselves (Smith v. Van Gorkom) and triggers Revlon duties if the merger is a sale of control: the board must seek the best value reasonably available."],
        ["Unocal / defensive posture", "Ignoring the $48 bid while approving $40 raises enhanced-scrutiny and good-faith questions; the unanswered higher offer is the fact pattern's center of gravity for the Revlon claim."],
        ["Derivative suit mechanics", "Demand futility must be pleaded with particularity (Aronson/Rales; the universal demand-futility test of United Food v. Zuckerberg): a majority of the board that approved the challenged transactions faces a substantial likelihood of liability, excusing demand."]] }
  ];
  var BF2_SPOT = { open: null, revealed: {} };
  window.bf2SpotOpen = function (id) { BF2_SPOT.open = id; renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  window.bf2SpotClose = function () { BF2_SPOT.open = null; renderAll(); };
  window.bf2SpotReveal = function (id) { BF2_SPOT.revealed[id] = true; renderAll(); };
  window.bf2SpotMark = function (spotId, idx) {
    var key = "bf2-spot-marks-" + spotId;
    var marks = b2Get(key, {});
    marks[idx] = ((marks[idx] || 0) + 1) % 4;
    b2Set(key, marks);
    renderAll();
  };
  window.bf2SpotDraft = function (id, el) { BF2_DRAFTS["spot:" + id] = el.value; b2Set("bf2-drafts-v1", BF2_DRAFTS); };
  function bf2RenderSpot() {
    var head = b2ViewHead("ISSUE-SPOTTING DRILLS", "Find every issue before the key does",
      "Eight examination-grade fact patterns. Read one, write down EVERY issue it raises — claims, defenses, doctrines, remedies, traps — then reveal the key and grade yourself issue by issue. The gap between your list and the key is exactly what the bar exam measures.");
    if (!BF2_SPOT.open) {
      return head + SPOTS.map(function (s) {
        return '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; align-items:flex-start;">' +
          '<div style="flex:1; min-width:240px;"><span class="pill-badge burgundy">' + b2Esc(s.subject) + '</span>' +
          '<h3 class="serif-h3" style="margin-top:8px;">' + b2Esc(s.title) + '</h3>' +
          '<div style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">' + s.issues.length + ' issues in the key</div></div>' +
          '<button class="btn btn-primary" onclick="bf2SpotOpen(\'' + s.id + '\')">Spot the issues →</button></div></div>';
      }).join("");
    }
    var s = SPOTS.find(function (x) { return x.id === BF2_SPOT.open; });
    var marks = b2Get("bf2-spot-marks-" + s.id, {});
    var markLabels = ["Not scored", "Missed it", "Partial", "Got it"];
    var keyHtml = "";
    if (BF2_SPOT.revealed[s.id]) {
      keyHtml = '<div class="card"><div class="eyebrow">ANSWER KEY — TAP EACH ISSUE TO GRADE YOUR LIST</div>' +
        s.issues.map(function (iss, i) {
          var m = marks[i] || 0;
          return '<div style="padding:12px 0; border-bottom:1px solid var(--border-color);">' +
            '<div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">' +
            '<div style="font-weight:600; font-size:14px; flex:1; min-width:200px;">' + (i + 1) + '. ' + b2Esc(iss[0]) + '</div>' +
            '<button class="btn btn-sm" onclick="bf2SpotMark(\'' + s.id + '\', ' + i + ')">' + markLabels[m] + '</button></div>' +
            '<p style="font-size:13px; color:var(--text-secondary); line-height:1.65; margin-top:4px;">' + b2Esc(iss[1]) + '</p></div>';
        }).join("") + '</div>';
    } else {
      keyHtml = '<div class="card" style="text-align:center; padding:22px;"><p style="font-size:13.5px; color:var(--text-secondary);">The key holds ' + s.issues.length + ' issues. Write yours first — no peeking.</p>' +
        '<button class="btn" style="margin-top:10px;" onclick="bf2SpotReveal(\'' + s.id + '\')">Reveal the answer key</button></div>';
    }
    return head +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
      '<div><span class="pill-badge burgundy">' + b2Esc(s.subject) + '</span><h3 class="serif-h3" style="margin-top:6px;">' + b2Esc(s.title) + '</h3></div>' +
      '<button class="btn btn-sm" onclick="bf2SpotClose()">All drills</button></div>' +
      '<p style="font-size:14px; line-height:1.7; margin-top:12px;">' + b2Esc(s.facts) + '</p></div>' +
      '<div class="card"><div class="eyebrow">YOUR ISSUE LIST</div>' +
      '<textarea class="bf2-textarea" rows="10" placeholder="1. …&#10;2. …&#10;3. …" oninput="bf2SpotDraft(\'' + s.id + '\', this)">' + b2Esc(BF2_DRAFTS["spot:" + s.id] || "") + '</textarea></div>' +
      keyHtml;
  }

  /* ==========================================================================
     13. BLACK-LETTER RULE FLASHCARDS — one card per rule, the rule stated
     cleanly. Tap to flip; arrow through the deck or filter by subject.
     ========================================================================== */
  var RULECARDS = [
    { s: "Civil Procedure", f: "Specific jurisdiction — the test", b: "A nonresident defendant may be sued in the forum for a claim that arises out of or relates to the defendant's forum contacts, where the defendant purposefully availed itself of the forum and the exercise of jurisdiction comports with fair play and substantial justice (Burger King factors)." },
    { s: "Civil Procedure", f: "Erie — the Hanna two-step", b: "If a valid Federal Rule of Civil Procedure is on point and conflicts with state law, the Federal Rule governs (Rules Enabling Act). Only where no Federal Rule speaks does the court run Erie: apply state law to substantive matters, federal practice to procedural ones (outcome, twin aims, Byrd balancing)." },
    { s: "Civil Procedure", f: "Supplemental jurisdiction — 28 U.S.C. § 1367", b: "A federal court may hear claims so related to a claim within its original jurisdiction that they form part of the same case or controversy — but in diversity-only cases, § 1367(b) bars supplemental claims by plaintiffs against parties joined under Rules 14, 19, 20, or 24 that would destroy complete diversity." },
    { s: "Civil Procedure", f: "Summary judgment standard", b: "Judgment as a matter of law when the movant shows no genuine dispute of material fact and entitlement to judgment (Rule 56). The court views evidence in the light most favorable to the nonmovant; the nonmovant may not rest on pleadings but must point to admissible evidence (Celotex; Anderson)." },
    { s: "Civil Procedure", f: "Claim preclusion (res judicata)", b: "A valid, final judgment on the merits bars the same claimant from relitigating the same claim — the same transactional nucleus of fact — against the same defendant, including grounds that could have been raised. Issue preclusion additionally needs an issue actually litigated, necessarily decided, and a full and fair opportunity to litigate." },
    { s: "Contracts", f: "Mirror image and the mailbox rule", b: "At common law an acceptance must mirror the offer; any variance is a counteroffer. Acceptance by mail is effective on dispatch (if properly addressed and the medium is authorized), while revocation, rejection, and option exercises are effective only on receipt." },
    { s: "Contracts", f: "UCC 2-207 — battle of the forms", b: "A definite and seasonable expression of acceptance operates as an acceptance even with additional or different terms. Between merchants, additional terms enter the contract unless the offer limited acceptance to its terms, the terms materially alter it, or objection was made. Conflicting terms are knocked out in the majority view, replaced by UCC gap-fillers." },
    { s: "Contracts", f: "Statute of Frauds — the core list", b: "MY LEGS: Marriage, Year (one year), Land, Executor, Goods ($500+ under the UCC), Suretyship. The writing must be signed by the party to be charged and state the essential terms; part performance, promissory estoppel, and merchant confirmatory memos supply the classic escapes." },
    { s: "Contracts", f: "Parol evidence rule", b: "A fully integrated agreement discharges prior agreements within its scope and bars extrinsic evidence that contradicts it — and, if completely integrated, even consistent additional terms. Evidence is still admitted to interpret ambiguity, show fraud or a condition precedent, or prove a later modification." },
    { s: "Contracts", f: "Anticipatory repudiation", b: "An unequivocal and definite statement (or voluntary act) that the promisor will not perform when performance is due lets the injured party treat the contract as ended, sue at once, or await performance — and retract is possible until the injured party materially relies or elects to treat it as final. Insecurity short of repudiation supports a demand for adequate assurance (UCC 2-609)." },
    { s: "Contracts", f: "Impracticability", b: "Performance is discharged when an unanticipated event, whose nonoccurrence was a basic assumption of the contract, makes performance objectively impracticable — not merely unprofitable. Increased cost alone almost never suffices; a true supply failure without fault may, with allocation duties among customers (UCC 2-615, 2-616)." },
    { s: "Torts", f: "Negligence — the four elements", b: "Duty of reasonable care, breach, causation (actual and proximate), and damages. Duty is owed to foreseeable plaintiffs (Palsgraf); breach is judged by the reasonable person (B < PL frames it); actual cause is but-for or substantial-factor; proximate cause limits liability to harms within the scope of the risk that made the conduct negligent." },
    { s: "Torts", f: "Res ipsa loquitur", b: "Negligence may be inferred when (1) the event is of a kind that ordinarily does not occur without negligence, (2) the instrumentality was in the defendant's control (the element modern courts relax), and (3) the plaintiff did not contribute to the event. It gets the plaintiff past directed verdict; it rarely compels the verdict." },
    { s: "Torts", f: "Strict liability — abnormally dangerous activities", b: "One who carries on an abnormally dangerous activity is strictly liable for resulting physical harm, considering: degree of risk, gravity of harm, inability to eliminate risk with care, uncommonness of the activity, inappropriateness to the place, and value to the community (Restatement §§ 519–520)." },
    { s: "Torts", f: "Products liability — the three defects", b: "A commercial seller is strictly liable for a product sold in a defective condition unreasonably dangerous: (1) manufacturing defect (departs from its own design), (2) design defect (consumer-expectation or risk-utility test), (3) warning defect (foreseeable risks reducible by reasonable instructions). Defenses center on misuse, alteration, and comparative fault." },
    { s: "Torts", f: "Defamation — the constitutional overlay", b: "Public officials and public figures must prove actual malice — knowledge of falsity or reckless disregard (New York Times v. Sullivan). Private figures on matters of public concern need at least negligence for actual damages (Gertz); presumed and punitive damages still require actual malice." },
    { s: "Torts", f: "IIED", b: "Extreme and outrageous conduct, intent or recklessness as to causing emotional distress, causation, and severe emotional distress. 'Outrageous' means beyond all bounds of decency — insults, however cruel, usually fail unless a special relationship or known vulnerability is exploited." },
    { s: "Criminal Law", f: "Attempt — actus reus and mens rea", b: "Attempt requires the specific intent to commit the target crime plus an act beyond mere preparation — the Model Penal Code's substantial step strongly corroborative of the criminal purpose. Renunciation is a defense only if complete, voluntary, and effective to prevent the crime." },
    { s: "Criminal Law", f: "Felony murder", b: "A killing in the commission (or attempted commission/flight) of a felony is murder. Limits: the felony must be inherently dangerous (or enumerated), the merger doctrine bars assaultive felonies integral to the killing, agency-theory jurisdictions (like New York) reach only killings by the felon or an accomplice, and most courts require the death to be a foreseeable consequence." },
    { s: "Criminal Law", f: "Insanity — the tests", b: "M'Naghten: a defect of reason from disease of the mind such that the defendant did not know the nature of the act or that it was wrong. The MPC test: substantial capacity to appreciate wrongfulness or conform conduct. Federal law (and many states) use M'Naghten alone, and the defense must prove it by clear and convincing evidence (federal) or preponderance." },
    { s: "Criminal Law", f: "First-degree vs. second-degree murder", b: "First-degree: an intentional killing that is willful, deliberate, and premeditated — any time to reflect, however brief, can show premeditation (plus statutory felony murders and enumerated means). Second-degree: all other malice murder — intent to kill without deliberation, intent to inflict grievous bodily harm, or depraved-heart recklessness." },
    { s: "Criminal Procedure", f: "Terry stop and frisk", b: "On reasonable suspicion that crime is afoot, an officer may briefly stop a person; on reasonable suspicion the person is armed and dangerous, the officer may frisk outer clothing for weapons. The stop's scope must be diligently tied to its justification (Rodriguez) — a mission-extending detour needs its own suspicion or consent." },
    { s: "Criminal Procedure", f: "Miranda custody + interrogation", b: "Miranda warnings precede custodial interrogation. Custody is objective (would a reasonable person feel free to leave/terminate — J.D.B. counts age). Interrogation includes words or actions reasonably likely to elicit an incriminating response (Innis). Invocation of silence or counsel must be unambiguous (Davis; Berghuis)." },
    { s: "Criminal Procedure", f: "The exclusionary rule and its exceptions", b: "Evidence obtained in violation of the Fourth Amendment is excluded, with its fruits (Wong Sun), unless: independent source, inevitable discovery (Nix), attenuation (Strieff), the good-faith exception for reliance on a facially valid warrant (Leon — rejected in New York by Bigelow), or the use is impeachment of the defendant's own testimony (Harris)." },
    { s: "Criminal Procedure", f: "Double jeopardy — same offense", b: "Blockburger: two offenses are the 'same' if each requires proof of an element the other does not — then they are different offenses and cumulative punishment is a matter of legislative intent. Jeopardy attaches when the jury is sworn (bench trial: first witness) and bars retrial after acquittal absolutely." },
    { s: "Constitutional Law", f: "Strict scrutiny", b: "The government must show its law is narrowly tailored to a compelling governmental interest — the least restrictive means. Triggered by suspect classifications (race, national origin, state alienage), fundamental rights, and content-based speech regulation. Usually fatal; not always (Grutter's diversity holding; wartime and prison contexts bend it)." },
    { s: "Constitutional Law", f: "Content-based speech regulation", b: "A law that targets speech because of its topic, idea, or message is content-based and presumptively unconstitutional (Reed) — strict scrutiny applies regardless of benign motive. Content-neutral time, place, and manner rules in public forums need only be narrowly tailored to a significant interest with ample alternative channels (Ward)." },
    { s: "Constitutional Law", f: "Dormant Commerce Clause", b: "State laws that discriminate against interstate commerce are virtually per se invalid unless they advance a legitimate local purpose unattainable by nondiscriminatory means (Maine v. Taylor is the rare survivor). Nondiscriminatory laws are upheld unless their burden on interstate commerce is clearly excessive in relation to local benefits (Pike). Market participation is exempt; congressional consent cures." },
    { s: "Constitutional Law", f: "Standing", b: "The plaintiff must show (1) a concrete and particularized injury in fact, actual or imminent, (2) fairly traceable to the defendant, (3) likely redressed by a favorable decision (Lujan). No generalized grievances, no third-party standing (with narrow exceptions), and Congress cannot manufacture standing by statute for a bare procedural violation untethered to concrete harm (TransUnion)." },
    { s: "Constitutional Law", f: "Incorporation and the Second Amendment", b: "Most of the Bill of Rights binds the states through Fourteenth Amendment due process (selective incorporation). The Second Amendment protects an individual right to a handgun in the home (Heller), incorporated in McDonald, and regulations are judged by the nation's historical tradition of firearm regulation (Bruen) — not means-end scrutiny." },
    { s: "Evidence", f: "Hearsay — the definition that does the work", b: "An out-of-court statement offered to prove the truth of the matter asserted (FRE 801). Not hearsay: opposing-party statements, qualifying prior statements of a testifying witness (801(d)(1)), and anything offered for a non-truth purpose — effect on listener, notice, impeachment, or because the words themselves are legally operative (verbal acts)." },
    { s: "Evidence", f: "Present sense impression vs. excited utterance", b: "Present sense impression (803(1)): a statement describing an event made while perceiving it or immediately after — no excitement needed, contemporaneity is strict. Excited utterance (803(2)): a statement relating to a startling event, made while under its stress — the time window is wider, the stress is the guarantee." },
    { s: "Evidence", f: "FRE 403 balancing", b: "Relevant evidence is excluded if its probative value is substantially outweighed by unfair prejudice, confusing the issues, misleading the jury, undue delay, wasting time, or cumulative proof. 'Unfair' prejudice means an undue tendency to decide on an improper basis — commonly, an emotional one (Old Chief)." },
    { s: "Evidence", f: "Character evidence — the 404 map", b: "Character is barred to prove conduct in conformity (404(a)), with doors: a criminal defendant may open a pertinent trait, the prosecution may rebut (and may open the victim's trait first where the defense claims self-defense). Other acts come in for non-character purposes — motive, opportunity, intent, preparation, plan, knowledge, identity, absence of mistake (404(b)) — subject to 403 and, in federal court, notice." },
    { s: "Evidence", f: "Impeachment by prior conviction — 609", b: "Felony convictions (≤10 years) impeach any witness if probative value outweighs prejudice — but against a testifying criminal defendant the scale reverses (probative value must outweigh prejudice under a stricter lens). Crimes of dishonesty or false statement (crimen falsi) are admitted without balancing. Older convictions need probative value SUBSTANTIALLY outweighing prejudice plus advance written notice." },
    { s: "Evidence", f: "Business records — 803(6)", b: "Records of a regularly conducted activity are admissible if made at or near the time by someone with knowledge, kept in the course of that activity, made as a regular practice, and shown by custodian testimony or certification — unless the source or circumstances indicate a lack of trustworthiness." },
    { s: "Real Property", f: "Adverse possession", b: "Possession that is actual, open and notorious, exclusive, hostile (without permission), and continuous for the statutory period ripens into title. Hostility means a claim of right, not ill will; permissive entry defeats it; tacking between possessors requires privity; disabilities can toll the clock." },
    { s: "Real Property", f: "Rule Against Perpetuities", b: "No interest in property is valid unless it must vest, if at all, not later than 21 years after some life in being at the creation of the interest. Judge by what might happen on the day the interest is created, not what does happen; afterborn class members and ages over 21 are the classic killers." },
    { s: "Real Property", f: "Joint tenancy vs. tenancy in common", b: "Joint tenancy: equal undivided interests with right of survivorship, requiring the four unities (time, title, interest, possession); severed by conveyance of one's interest (and in lien-theory states, not by mortgage). Tenancy in common: undivided interests, possibly unequal, no survivorship — the default when survivorship language is absent." },
    { s: "Real Property", f: "Recording acts — the three statutes", b: "Race: first to record wins. Notice: a subsequent bona fide purchaser without notice wins over a prior unrecorded conveyance. Race-notice (New York's model): the BFP must take without notice AND record first. A purchaser with inquiry notice — facts that would prompt a reasonable inquiry — is not a BFP." },
    { s: "Real Property", f: "Landlord duties and tenant remedies", b: "The independent-covenants model is gone in residential law: the implied warranty of habitability (non-waivable in most states) makes the landlord's duty to maintain essential services dependent with the tenant's rent duty; remedies include repair-and-deduct, rent withholding per statute, and termination for material breach. Commercial leases still track the older independence model." },
    { s: "Business Associations", f: "Business judgment rule", b: "Directors who act in good faith, on an informed basis, and in the honest belief the action serves the corporation are protected from liability for the outcome — the court does not second-guess. The presumption falls to particularized proof of disloyalty, bad faith, or grossly negligent process (Van Gorkom)." },
    { s: "Business Associations", f: "Entire fairness", b: "Interested transactions — including controller squeeze-outs — are reviewed for entire fairness: fair dealing (timing, structure, disclosure, approval) and fair price, judged as a unit (Weinberger). Approval by a properly empowered independent committee AND an informed majority-of-the-minority vote can restore business judgment review (MFW's six conditions)." },
    { s: "Business Associations", f: "Veil piercing", b: "The corporate shield yields when shareholders use the entity to defeat the obligation in suit — undercapitalization, commingling, disregard of formalities, domination — such that honoring the entity would sanction fraud or promote injustice. It is exceptional, fact-bound, and easiest against close corporations and parent-subsidiary pairs." },
    { s: "Business Associations", f: "Shareholder inspection — DGCL 220", b: "A Delaware shareholder with a proper purpose — one reasonably related to the interest as a stockholder — may inspect the books and records, on written demand under oath stating the purpose and the records sought. Investigating wrongdoing requires a credible basis shown by some evidence (Thomas & Betts; Seinfeld)." },
    { s: "Business Associations", f: "Derivative suits and demand futility", b: "The claim belongs to the corporation; a shareholder must first demand the board sue, or plead with particularity why demand is futile — under Delaware's universal test (Zuckerberg), director by director: material personal interest, lack of independence from an interested person, or conduct not a valid exercise of business judgment." },
    { s: "Family Law", f: "Best interests of the child", b: "Custody turns on the child's best interests, weighed through the jurisdiction's factor list: parental fitness, stability and continuity of care, the child's relationships, each parent's willingness to foster the other's relationship, any history of abuse or neglect, and the child's reasonable preference weighed by age and maturity. No factor is mathematically decisive." },
    { s: "Family Law (NY)", f: "Equitable distribution — DRL § 236B", b: "New York divides MARITAL property equitably — not necessarily equally — across the statutory factors (income disparity, duration, contributions including homemaking, dissipation, future needs). Separate property (premarital, gifts, inheritance, personal-injury awards) stays separate unless commingled or transmuted; degrees and licenses earned during the marriage feed the analysis through enhanced earning capacity (O'Brien) as reflected in distribution and maintenance." },
    { s: "Family Law", f: "Child support — the guideline core", b: "Support follows the state's formula (New York's Child Support Standards Act: combined parental income × percentage by number of children — 17/25/29/31/35% — then pro-rata shares), with add-ons for childcare, health insurance, and education. Deviation requires written findings; income can be imputed to a voluntarily underemployed parent." },
    { s: "Criminal Law", f: "Voluntary manslaughter — provocation", b: "An intentional killing is reduced from murder to voluntary manslaughter when the defendant killed in a sudden heat of passion caused by legally adequate provocation (traditionally: violent assault, mutual combat, witnessing a spouse's infidelity, illegal arrest) with no cooling interval. Words alone are inadequate in the classic rule; the MPC reframes it as an extreme emotional disturbance with a reasonable explanation or excuse." },
    { s: "Civil Procedure (NY)", f: "CPLR 3211 vs. 3212", b: "A CPLR 3211 motion to dismiss tests the pleading: the court takes the allegations as true, draws every favorable inference, and asks only whether a cause of action is stated — converting to summary judgment needs notice to the parties. CPLR 3212 summary judgment is the evidence-tested merits shortcut, available after issue is joined, decided on affidavits, where the movant shows no triable issue of fact." },
    { s: "Criminal Procedure (NY)", f: "New York's indelible right to counsel", b: "Once a criminal action has commenced and counsel has entered — or the defendant has requested counsel — the defendant cannot validly waive counsel outside counsel's presence in police custody, even on unrelated charges (People v. Rogers; People v. Lopez refines the attachment point). New York protection sits deliberately above the federal floor." },
    { s: "Evidence", f: "Expert testimony — Daubert", b: "Expert testimony is admissible if the witness is qualified and the testimony rests on sufficient facts, reliable principles and methods, reliably applied (FRE 702). Federal judges gatekeep under Daubert (testability, peer review, error rate, acceptance) for all expert fields (Kumho Tire); some states retain Frye's general-acceptance test — New York among them." },
    { s: "Constitutional Law", f: "Procedural due process", b: "Where government deprives a person of life, liberty, or property (entitlements created by independent sources, not the Constitution itself), due process requires notice and a meaningful opportunity to be heard, calibrated by Mathews v. Eldridge: the private interest, the risk of erroneous deprivation and value of added safeguards, and the government's interest." },
    { s: "Torts", f: "Vicarious liability — frolic vs. detour", b: "An employer answers for an employee's torts within the scope of employment. A minor deviation (detour) stays within the scope; a substantial departure for purely personal ends (frolic) breaks it, until the employee re-enters the employer's business. Commuting (going-and-coming) is generally outside the scope." },
    { s: "Contracts", f: "Third-party beneficiaries", b: "An intended beneficiary — creditor or donee — may enforce the contract and acquires vested rights once it assents, relies, or sues; an incidental beneficiary may not. Until vesting, the original parties may modify or discharge the duty." },
    { s: "Business Associations", f: "Revlon duties", b: "When a board decides to sell the company or control changes hands, the directors' duty shifts to obtaining the best value reasonably available for shareholders. There is no single required blueprint (Barkan), but a board may not tilt the process to a favored bidder without a market-based justification, and deal protections are tested for reasonableness (Omnicare)." }
  ];
  var BF2_CARDS = { idx: 0, flipped: false, filter: "All" };
  window.bf2CardFlip = function () { BF2_CARDS.flipped = !BF2_CARDS.flipped; renderAll(); };
  window.bf2CardStep = function (dir) {
    var deck = bf2CardDeck();
    BF2_CARDS.idx = (BF2_CARDS.idx + dir + deck.length) % deck.length;
    BF2_CARDS.flipped = false;
    renderAll();
  };
  window.bf2CardFilter = function (f) { BF2_CARDS.filter = f; BF2_CARDS.idx = 0; BF2_CARDS.flipped = false; renderAll(); };
  window.bf2CardShuffle = function () {
    var deck = b2Shuffle(bf2CardDeck(), "cards" + Date.now());
    BF2_CARDS.shuffled = deck;
    BF2_CARDS.idx = 0;
    BF2_CARDS.flipped = false;
    renderAll();
  };
  function bf2CardDeck() {
    if (BF2_CARDS.shuffled && BF2_CARDS.filter === "All") return BF2_CARDS.shuffled;
    return RULECARDS.filter(function (c) { return BF2_CARDS.filter === "All" || c.s === BF2_CARDS.filter || c.s.indexOf(BF2_CARDS.filter) === 0; });
  }
  function bf2RenderRulecards() {
    var subjects = ["All", "Civil Procedure", "Contracts", "Torts", "Criminal Law", "Criminal Procedure", "Constitutional Law", "Evidence", "Real Property", "Business Associations", "Family Law"];
    var deck = bf2CardDeck();
    var c = deck[BF2_CARDS.idx % deck.length];
    var filterBtns = subjects.map(function (s) {
      return '<button class="btn btn-sm' + (BF2_CARDS.filter === s ? ' btn-primary' : '') + '" onclick="bf2CardFilter(\'' + s + '\')">' + s + '</button>';
    }).join("");
    return b2ViewHead("BLACK-LETTER RULE FLASHCARDS", "One rule per card, stated cleanly",
      "Fifty-seven core rules across all nine subjects. Read the prompt, say the rule out loud in full, then flip and compare your wording against the card.") +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:14px;">' + filterBtns + '</div>' +
      '<div class="card bf2-flipcard" onclick="bf2CardFlip()">' +
        '<div class="eyebrow">' + b2Esc(c.s) + ' · CARD ' + (BF2_CARDS.idx + 1) + ' OF ' + deck.length + '</div>' +
        (BF2_CARDS.flipped
          ? '<div class="bf2-flip-back">' + b2Esc(c.b) + '</div><div class="bf2-flip-hint">Tap to see the prompt again</div>'
          : '<div class="bf2-flip-front">' + b2Esc(c.f) + '</div><div class="bf2-flip-hint">Say the rule out loud — then tap to flip</div>') +
      '</div>' +
      '<div style="display:flex; gap:8px; justify-content:space-between; flex-wrap:wrap;">' +
      '<button class="btn" onclick="bf2CardStep(-1)">&lt; Previous</button>' +
      '<button class="btn" onclick="bf2CardShuffle()">Shuffle deck</button>' +
      '<button class="btn btn-primary" onclick="bf2CardStep(1)">Next card &gt;</button></div>';
  }

  /* ==========================================================================
     17 + 18. CUSTOM QUIZ BUILDER + ADAPTIVE DIFFICULTY — pick subject(s),
     doctrine (chapter), difficulty, and length. Difficulty tiers read the
     chapters: early chapters are foundational, late chapters carry the
     integrated traps; 'Adaptive' sets the tier from the student's own
     rolling accuracy in that subject.
     ========================================================================== */
  function bf2QuestionPool(sid, chapterNumOrNull) {
    var subj = b2Subject(sid);
    if (!subj) return [];
    var seen = {}, out = [];
    var chapters = subj.chapters;
    chapters.forEach(function (ch, ci) {
      var num = ch.num || (ci + 1);
      if (chapterNumOrNull !== null && num !== chapterNumOrNull) return;
      var bank = [];
      try { bank = getLectureQuestionBank(sid, num, ch.title) || []; } catch (e) { bank = []; }
      bank.forEach(function (q) {
        var key = String(q.stem || "").slice(0, 120);
        if (seen[key]) return;
        seen[key] = 1;
        var frac = chapters.length > 1 ? ci / (chapters.length - 1) : 0;
        var tier = q.type === "multi2of6" ? 2 : (frac < 0.34 ? 0 : (frac < 0.72 ? 1 : 2));
        out.push({ sid: sid, sname: subj.name, chNum: num, chTitle: ch.title, tier: tier, q: q });
      });
    });
    return out;
  }
  var BF2_QUIZ = { sid: "crim", ch: "all", diff: "adaptive", count: 10, run: null };
  window.bf2QuizSet = function (field, value) {
    BF2_QUIZ[field] = value;
    if (field === "sid") BF2_QUIZ.ch = "all";
    BF2_QUIZ.run = null;
    renderAll();
  };
  window.bf2QuizStart = function () {
    var pool = [];
    if (BF2_QUIZ.sid === "all") {
      SUBJECTS_DATA.forEach(function (s) { pool = pool.concat(bf2QuestionPool(s.id, null)); });
    } else {
      pool = bf2QuestionPool(BF2_QUIZ.sid, BF2_QUIZ.ch === "all" ? null : parseInt(BF2_QUIZ.ch, 10));
    }
    var wantTier = null;
    if (BF2_QUIZ.diff === "adaptive") {
      wantTier = BF2_QUIZ.sid === "all" ? 1 : b2Tier(BF2_QUIZ.sid);
    } else if (BF2_QUIZ.diff !== "mixed") {
      wantTier = parseInt(BF2_QUIZ.diff, 10);
    }
    var filtered = wantTier === null ? pool : pool.filter(function (p) { return p.tier === wantTier; });
    if (filtered.length < 3) filtered = pool; // never strand the student with an empty quiz
    var picked = b2Shuffle(filtered, "quiz" + Date.now()).slice(0, Math.min(BF2_QUIZ.count, filtered.length));
    BF2_QUIZ.run = { items: picked, state: {}, tierUsed: wantTier };
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.bf2QuizPick = function (i, oi) {
    var run = BF2_QUIZ.run;
    if (!run || run.state[i]) return;
    run.state[i] = oi;
    var item = run.items[i];
    var ok = item.q.correctIndices.indexOf(oi) !== -1;
    BF2_HIST.unshift({ qid: item.q.id, sid: item.sid, sname: item.sname, chNum: item.chNum, chTitle: item.chTitle, stem: item.q.stem, options: item.q.options.slice(), correct: item.q.correctIndices.slice(), picked: [oi], ok: ok, explanation: item.q.explanation, ts: Date.now() });
    if (BF2_HIST.length > 600) BF2_HIST.length = 600;
    b2Set(HIST_KEY, BF2_HIST);
    renderAll();
  };
  window.bf2QuizReset = function () { BF2_QUIZ.run = null; renderAll(); };
  function bf2RenderQuizQuestion(item, i, state, prefix) {
    var q = item.q;
    var picked = state[i];
    var checked = picked !== undefined;
    var opts = q.options.map(function (opt, oi) {
      var cls = "option-row";
      if (checked) {
        if (q.correctIndices.indexOf(oi) !== -1) cls += " correct";
        else if (picked === oi) cls += " incorrect";
      }
      return '<div class="' + cls + (checked ? ' locked' : '') + '" onclick="' + prefix + '(' + i + ', ' + oi + ')">' +
        '<strong style="min-width:20px;">' + String.fromCharCode(65 + oi) + '.</strong><span>' + b2Esc(opt) + '</span>' +
        (checked && q.correctIndices.indexOf(oi) !== -1 ? '<strong style="margin-left:auto; color:var(--status-green);">&#10003;</strong>' : '') +
        (checked && picked === oi && q.correctIndices.indexOf(oi) === -1 ? '<strong style="margin-left:auto; color:var(--status-red);">&#10007;</strong>' : '') + '</div>';
    }).join("");
    var feedback = "";
    if (checked) {
      var right = q.correctIndices.indexOf(picked) !== -1;
      feedback = '<div class="exam-note-box answer-feedback ' + (right ? "correct" : "incorrect") + '" style="margin-top:12px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:4px;"><div class="exam-note-label" style="margin-bottom:0;">EXPLANATION</div>' +
        '<span class="verdict-pill ' + (right ? "correct" : "incorrect") + '">' + (right ? "Correct" : "Incorrect") + '</span></div>' +
        '<div style="font-size:13px;">' + b2Esc(q.explanation) + '</div></div>';
    }
    return '<div class="card" style="padding:16px;">' +
      '<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;"><span class="eyebrow">' + b2Esc(item.sname) + ' · Chapter ' + item.chNum + ' · ' + b2Esc(item.chTitle) + '</span>' +
      '<span class="pill-badge">' + b2TierName(item.tier) + '</span></div>' +
      '<h3 class="serif-h3" style="font-size:16px; margin:12px 0; line-height:1.45;">' + b2Esc(q.stem) + '</h3>' + opts + feedback + '</div>';
  }
  function bf2RenderQuiz() {
    var head = b2ViewHead("CUSTOM QUIZ BUILDER · ADAPTIVE DIFFICULTY", "Build the quiz you need",
      "Choose a subject, a doctrine (chapter), a difficulty, and a length. Difficulty is honest about how this app is built: early chapters test foundations, late chapters carry the integrated traps. Choose 'Adaptive' and the tier is set from your own recent accuracy — 75% or better moves you up to Hard; under 50% drops you to foundations until they hold.");
    var subjOptions = ['<option value="all"' + (BF2_QUIZ.sid === "all" ? " selected" : "") + '>All subjects</option>'].concat(SUBJECTS_DATA.map(function (s) {
      return '<option value="' + s.id + '"' + (BF2_QUIZ.sid === s.id ? " selected" : "") + '>' + b2Esc(s.name) + '</option>';
    })).join("");
    var chOptions = '<option value="all">All chapters</option>';
    if (BF2_QUIZ.sid !== "all") {
      var subj = b2Subject(BF2_QUIZ.sid);
      if (subj) chOptions += subj.chapters.map(function (c, ci) {
        var num = c.num || (ci + 1);
        return '<option value="' + num + '"' + (String(BF2_QUIZ.ch) === String(num) ? " selected" : "") + '>Ch. ' + num + ' — ' + b2Esc(c.title) + '</option>';
      }).join("");
    }
    var acc = BF2_QUIZ.sid === "all" ? null : b2SubjectAccuracy(BF2_QUIZ.sid);
    var adaptiveNote = BF2_QUIZ.sid === "all"
      ? 'Adaptive across all subjects uses the Standard tier until a subject has its own record.'
      : (acc === null ? 'No scored answers in ' + b2Esc(b2SubjectName(BF2_QUIZ.sid)) + ' yet — Adaptive starts at Standard. Answer 5+ questions to set your tier.'
        : 'Your recent accuracy in ' + b2Esc(b2SubjectName(BF2_QUIZ.sid)) + ': ' + acc + '% → Adaptive tier: ' + b2TierName(b2Tier(BF2_QUIZ.sid)) + '.');
    var form = '<div class="card"><div class="bf2-quiz-form">' +
      '<label>Subject <select onchange="bf2QuizSet(\'sid\', this.value)">' + subjOptions + '</select></label>' +
      '<label>Doctrine (chapter) <select onchange="bf2QuizSet(\'ch\', this.value)">' + chOptions + '</select></label>' +
      '<label>Difficulty <select onchange="bf2QuizSet(\'diff\', this.value)">' +
        '<option value="adaptive"' + (BF2_QUIZ.diff === "adaptive" ? " selected" : "") + '>Adaptive (my level)</option>' +
        '<option value="0"' + (BF2_QUIZ.diff === "0" ? " selected" : "") + '>Easy — foundations</option>' +
        '<option value="1"' + (BF2_QUIZ.diff === "1" ? " selected" : "") + '>Standard — bar level</option>' +
        '<option value="2"' + (BF2_QUIZ.diff === "2" ? " selected" : "") + '>Hard — the traps</option>' +
        '<option value="mixed"' + (BF2_QUIZ.diff === "mixed" ? " selected" : "") + '>Mixed</option></select></label>' +
      '<label>Questions <select onchange="bf2QuizSet(\'count\', parseInt(this.value, 10))">' +
        [5, 10, 15, 20].map(function (n) { return '<option value="' + n + '"' + (BF2_QUIZ.count === n ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select></label>' +
      '</div><p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">' + b2Esc(adaptiveNote) + '</p>' +
      '<div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf2QuizStart()">Build my quiz</button>' +
      (BF2_QUIZ.run ? '<button class="btn" onclick="bf2QuizReset()">Clear</button>' : "") + '</div></div>';
    if (!BF2_QUIZ.run) return head + form;
    var run = BF2_QUIZ.run;
    var answered = Object.keys(run.state).length;
    var right = run.items.filter(function (item, i) { return run.state[i] !== undefined && item.q.correctIndices.indexOf(run.state[i]) !== -1; }).length;
    var body = run.items.map(function (item, i) { return bf2RenderQuizQuestion(item, i, run.state, "bf2QuizPick"); }).join("");
    return head + form +
      '<div class="card" style="padding:14px 16px;"><strong>' + answered + ' of ' + run.items.length + ' answered · ' + right + ' correct</strong>' +
      (answered === run.items.length ? ' — quiz complete. Your answers feed the trap analysis and your adaptive tier.' : '') + '</div>' + body;
  }

  /* ==========================================================================
     19. HARDEST QUESTIONS — ten notorious traps with step-by-step text
     walkthroughs and pre-recorded audio walkthroughs (Helio voice).
     ========================================================================== */
  var HARDQ = [
    { s: "Civil Procedure", title: "Erie: the conflict question comes first",
      q: "A diversity case is filed in federal court. A state rule requires a plaintiff's medical-malpractice complaint to be accompanied by an expert's certificate; a Federal Rule arguably permits filing without one, and the two cannot both be satisfied. The judge should:",
      o: ["Run Erie balancing: outcome-determinative effect, twin aims, Byrd factors", "Ask first whether a valid Federal Rule is on point and in conflict; if so, apply the Federal Rule under Hanna and never reach Erie balancing", "Apply the state rule — malpractice is substantive", "Certify the question to the state supreme court"], a: 1,
      w: "Why students miss it: they were taught Erie as one long balancing test, so they start balancing. Hanna splits the world in two. Where a Federal Rule is on point and genuinely conflicts, the only questions are conflict and Rules Enabling Act validity — the Rule wins. Erie balancing (outcome-determination, twin aims, Byrd) lives only in the unguided area where no Federal Rule speaks. Order of operations: conflict → validity → balancing. Get the order right and the answer is mechanical." },
    { s: "Criminal Procedure", title: "'Maybe I should talk to a lawyer'",
      q: "After Miranda warnings and a signed waiver, a suspect says, 'Maybe I should talk to a lawyer.' Officers ask two clarifying questions, then continue the interrogation when he shrugs and keeps talking. He confesses. The confession is:",
      o: ["Inadmissible — any mention of a lawyer invokes the right", "Admissible: the reference to counsel was ambiguous, so no invocation occurred and questioning could continue (Davis)", "Inadmissible under Edwards regardless of ambiguity", "Admissible only because he signed a waiver form"], a: 1,
      w: "The trap is treating Miranda like a set of slogans. Davis v. United States requires an UNAMBIGUOUS invocation — a statement a reasonable officer would understand as a request for counsel. 'Maybe I should' is the Court's own example of ambiguity; officers may clarify or continue. A flat 'I want a lawyer' is different: then Edwards bars police-initiated re-approach. Everything in this question turns on one word — unambiguous." },
    { s: "Evidence", title: "Statements against interest are read sentence by sentence",
      q: "An unavailable declarant told police, 'We robbed the store — but the shooting was all my partner's idea.' Offered against the partner under the statement-against-interest exception, the statement is admissible:",
      o: ["In full — it exposes the declarant to criminal liability", "Only in its genuinely self-inculpatory parts; under Williamson, collateral blame-shifting statements are not within the exception", "In full if the judge finds it reliable", "Not at all — penal-interest statements are never admissible"], a: 1,
      w: "Williamson v. United States parses the exception statement by statement. 'We robbed the store' inculpates the speaker; 'the shooting was all my partner's idea' EXCULPATES the speaker and inculpates someone else — it is not against the declarant's interest at all. Layer two: if the statement is testimonial, Crawford bars it absent confrontation, however the hearsay analysis comes out. The statement must pass both gates." },
    { s: "Constitutional Law", title: "The market participant who reaches too far",
      q: "A city that owns the only regional landfill bans out-of-state waste, arguing it is merely a market participant choosing its customers. The ban is:",
      o: ["Valid — market participants may favor their own", "Invalid: facial discrimination against interstate commerce is virtually per se invalid, and market participation in one market does not license discrimination that hoards a resource or reaches downstream (South-Central Timber; the waste cases)", "Valid if the city charges everyone the same fee", "Reviewed under Pike balancing only"], a: 1,
      w: "Students stop at 'market participant' because the city owns the landfill. But the doctrine lets a state favor residents in the market it actually participates in — not leverage that position into adjacent markets or wall off a natural resource. Facial discrimination against interstate commerce needs a legitimate local purpose no nondiscriminatory alternative serves; Maine v. Taylor is nearly the only law ever to survive, which tells you how the analysis ends." },
    { s: "Contracts", title: "The arbitration clause in the acceptance",
      q: "Two merchants exchange forms. The buyer's purchase order is silent on dispute resolution. The seller's acknowledgment, otherwise a definite acceptance, adds an arbitration clause. The goods are shipped and accepted. The arbitration clause is:",
      o: ["Part of the contract — additional terms always enter between merchants", "Not part of the contract: arbitration is the classic material alteration under UCC 2-207(2), so it drops out", "Part of the contract under the knockout rule", "The reason no contract was formed at all"], a: 1,
      w: "Sequence is everything: formation first (the acknowledgment is a definite expression of acceptance, so a contract exists), then terms. Between merchants, additional terms enter UNLESS they materially alter the deal — and arbitration clauses are the textbook material alteration, working surprise and hardship. The knockout rule governs DIFFERENT (conflicting) terms, not this additional one. And if the paper war had failed entirely, conduct would still form a contract under 2-207(3) from agreed terms plus gap-fillers." },
    { s: "Torts", title: "The eggshell plaintiff is not a superseding cause",
      q: "A driver negligently taps another car at five miles per hour. The other driver, who has an undiagnosed bone disease, suffers catastrophic fractures. The defendant argues the extraordinary severity was unforeseeable and breaks the causal chain. The argument:",
      o: ["Succeeds — liability requires foreseeable extent of harm", "Fails: a tortfeasor takes the plaintiff as found; once negligence and some physical harm occur, liability extends to the full, even unforeseeable, severity (eggshell plaintiff); superseding cause requires an independent intervening force", "Succeeds under Palsgraf because the plaintiff was unforeseeable", "Fails only if the defendant knew of the disease"], a: 1,
      w: "Students merge two doctrines that do different jobs. The eggshell rule fixes the EXTENT of damages: kind of harm must be foreseeable, severity need not be. Superseding cause needs an intervening force — independent, unforeseeable, outside the scope of the risk, like a later criminal act. A fragile plaintiff is not an intervening force; she was the victim from the first moment. Nothing 'intervened' between the tap and the fractures." },
    { s: "Real Property", title: "The afterborn child and the Rule Against Perpetuities",
      q: "A deed conveys 'to A for life, then to A's children who reach 25.' At the conveyance A has one living child, aged 2. The remainder is:",
      o: ["Valid — the living child is a measuring life", "Void: A may have an afterborn child who is no life in being and who might reach 25 more than 21 years after every life in being dies; the class gift fails entirely", "Valid under the wait-and-see approach in all states", "Void only as to children born later"], a: 1,
      w: "The Rule is tested on the day of creation, by what MIGHT happen. A's class of children can still open to afterborn children; an afterborn child could turn 25 at a moment more than 21 years after A and the living child are both dead. Because vesting is not guaranteed within the period for every member, the classic all-or-nothing rule for class gifts kills the whole remainder. Two alarms should ring whenever you see them: an age above 21, and a class that can still admit afterborn members." },
    { s: "Criminal Law", title: "Whose hand fired the shot? Agency vs. proximate cause",
      q: "During an armed robbery, a security guard fires at the fleeing robbers and kills an innocent bystander. In New York, the surviving robber's liability for the bystander's death as felony murder is:",
      o: ["Automatic — the death was a foreseeable result of the robbery", "None under New York's agency theory: felony murder reaches killings by the felon or an accomplice in furtherance; the guard is neither (the killing may support other charges, but not felony murder)", "Automatic — intent is irrelevant in every jurisdiction", "Dependent on whether the guard is convicted"], a: 1,
      w: "Felony murder has a fork most outlines underplay. Proximate-cause jurisdictions ask whether the death was a foreseeable consequence of the felony's chain of events — the guard's shot qualifies. Agency jurisdictions, New York among them (Penal Law § 125.25(3) and the case law), ask WHO killed: only the felon or an accomplice. The guard's independent act is outside the statute. Know your jurisdiction's theory before you touch the foreseeability analysis — in an agency state, foreseeability never gets asked." },
    { s: "Civil Procedure", title: "Stream of commerce: the holding is the narrow ground",
      q: "A foreign manufacturer sells one machine into New Jersey through an independent national distributor; the machine injures a New Jersey worker there. After J. McIntyre Machinery v. Nicastro, the practical rule for specific jurisdiction is:",
      o: ["Stream of commerce plus awareness of nationwide distribution always suffices", "The narrowest ground controls: a single isolated sale through an independent distributor, without forum-directed design, marketing, or solicitation, does not establish minimum contacts with that state (the Jackson concurrence)", "General jurisdiction exists wherever products are sold", "Jurisdiction depends on the manufacturer's size"], a: 1,
      w: "Nicastro produced no majority rationale: four Justices would require targeting the forum itself; two concurred on the narrower ground that THESE contacts fail traditional minimum-contacts analysis. Under Marks, the narrowest ground is the holding's practical core. So the exam-safe rule: mere placement into commerce, even with awareness goods may reach the forum, is not enough on facts like these; hunt for forum-directed conduct — advertising, design for the market, a forum office or agent." },
    { s: "Criminal Procedure (NY)", title: "People v. Rogers: the waiver that is void in New York",
      q: "A defendant indicted for burglary, with counsel on that case, is arrested on an unrelated assault. Detectives Mirandize him, obtain a signed written waiver, and take a confession to the assault without contacting his lawyer. In a New York court the confession is:",
      o: ["Admissible — the Sixth Amendment is offense-specific (Cobb) and the waiver was knowing", "Inadmissible: under People v. Rogers, once the indelible right to counsel has attached and counsel has entered a pending case, the defendant cannot waive counsel in custody outside counsel's presence, even on unrelated charges", "Admissible because Miranda warnings were given", "Inadmissible only if the detectives knew about the burglary case from the defendant himself"], a: 1,
      w: "This is the highest-yield New York trap in criminal procedure. Federal law (Cobb's offense-specificity, Patterson's waiver rules) would admit the statement; New York deliberately protects more. Rogers makes the represented defendant non-waivable in counsel's absence for custodial interrogation. On every New York question, ask the second question: is there a state rule above the federal floor? Rogers, Bigelow (no good-faith exception), and De Bour are where that habit collects its points." }
  ];
  var BF2_HARD = { state: {} };
  window.bf2HardPick = function (i, oi) {
    if (BF2_HARD.state[i] !== undefined) return;
    BF2_HARD.state[i] = oi;
    renderAll();
  };
  function bf2RenderHardest() {
    var head = b2ViewHead("EXPLANATIONS FOR THE HARDEST QUESTIONS", "Ten traps that fool strong students",
      "These are the questions built around the doctrines students most reliably get wrong — Erie ordering, ambiguous Miranda invocations, Williamson parsing, perpetuities arithmetic, New York's rules above the federal floor. Answer each, then read the step-by-step walkthrough — or press play and listen to it.");
    return head + HARDQ.map(function (h, i) {
      var picked = BF2_HARD.state[i];
      var checked = picked !== undefined;
      var opts = h.o.map(function (opt, oi) {
        var cls = "option-row";
        if (checked) {
          if (oi === h.a) cls += " correct";
          else if (picked === oi) cls += " incorrect";
        }
        return '<div class="' + cls + (checked ? ' locked' : '') + '" onclick="bf2HardPick(' + i + ', ' + oi + ')">' +
          '<strong style="min-width:20px;">' + String.fromCharCode(65 + oi) + '.</strong><span>' + b2Esc(opt) + '</span></div>';
      }).join("");
      var walk = checked ?
        '<div class="exam-note-box answer-feedback ' + (picked === h.a ? "correct" : "incorrect") + '" style="margin-top:12px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:4px;"><div class="exam-note-label" style="margin-bottom:0;">STEP-BY-STEP WALKTHROUGH</div>' +
        '<span class="verdict-pill ' + (picked === h.a ? "correct" : "incorrect") + '">' + (picked === h.a ? "Correct" : "Incorrect") + '</span></div>' +
        '<div style="font-size:13px; line-height:1.65;">' + b2Esc(h.w) + '</div>' +
        '<div style="margin-top:10px;"><div class="eyebrow" style="margin-bottom:6px;">LISTEN TO THE WALKTHROUGH</div>' +
        '<audio controls preload="none" src="assets/audio/hardq-' + (i + 1) + '.mp3" style="width:100%; max-width:520px;"></audio></div></div>' : "";
      return '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">' +
        '<span class="eyebrow">' + b2Esc(h.s) + '</span><span class="pill-badge burgundy">Classic trap</span></div>' +
        '<h3 class="serif-h3" style="font-size:17px; margin-top:8px;">' + b2Esc(h.title) + '</h3>' +
        '<h3 class="serif-h3" style="font-size:15.5px; margin:12px 0; line-height:1.5; font-weight:500;">' + b2Esc(h.q) + '</h3>' + opts + walk + '</div>';
    }).join("");
  }

  /* ==========================================================================
     20. NY-ONLY PRACTICE SETS — every question in the app's banks whose
     stem or options test New York law, drawn into a separate practice pool.
     ========================================================================== */
  var BF2_NY = { run: null, state: {} };
  function bf2NyPool() {
    var marker = /New York|\bNY\b|CPLR|\bCPL\b|Penal Law|People v\.|Domestic Relations Law|General Obligations|indelible|Bigelow|De Bour|Court of Appeals/;
    var pool = [];
    SUBJECTS_DATA.forEach(function (s) {
      bf2QuestionPool(s.id, null).forEach(function (item) {
        var text = item.q.stem + " " + item.q.options.join(" ") + " " + (item.q.explanation || "");
        if (marker.test(text)) pool.push(item);
      });
    });
    return pool;
  }
  window.bf2NyStart = function () {
    var pool = bf2NyPool();
    BF2_NY.run = b2Shuffle(pool, "ny" + Date.now()).slice(0, 10);
    BF2_NY.state = {};
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  window.bf2NyPick = function (i, oi) {
    if (BF2_NY.state[i] !== undefined) return;
    BF2_NY.state[i] = oi;
    renderAll();
  };
  function bf2RenderNy() {
    var head = b2ViewHead("NEW YORK-ONLY PRACTICE SETS", "New York law, and only New York law",
      "The NYLE and the NYLC test New York's own law — the CPLR, the Penal Law, the CPL, and the Court of Appeals' rules that sit above the federal floor. This set draws every question in the app's banks that tests New York law into one separate pool, so none of your reps here are national law in disguise.");
    var startCard = '<div class="card"><p style="font-size:13.5px; line-height:1.65; color:var(--text-secondary);">Each set is 10 questions drawn fresh from the New York pool (the Criminal Procedure chapter 19 bank — New York practice start to finish — is its backbone). Answers check instantly, with the full explanation.</p>' +
      '<div style="margin-top:12px;"><button class="btn btn-primary" onclick="bf2NyStart()">' + (BF2_NY.run ? "Draw a new set of 10" : "Start a set of 10") + '</button></div></div>';
    if (!BF2_NY.run) return head + startCard;
    var answered = Object.keys(BF2_NY.state).length;
    var right = BF2_NY.run.filter(function (item, i) { return BF2_NY.state[i] !== undefined && item.q.correctIndices.indexOf(BF2_NY.state[i]) !== -1; }).length;
    var body = BF2_NY.run.map(function (item, i) { return bf2RenderQuizQuestion(item, i, BF2_NY.state, "bf2NyPick"); }).join("");
    return head + startCard +
      '<div class="card" style="padding:14px 16px;"><strong>' + answered + ' of ' + BF2_NY.run.length + ' answered · ' + right + ' correct</strong></div>' + body;
  }

  /* ==========================================================================
     22. PLAIN-ENGLISH GLOSSARY — every key term in simple words, searchable.
     ========================================================================== */
  var GLOSSARY = [
    ["Ab initio", "Latin: 'from the beginning.' Something void ab initio never legally existed at all."],
    ["Accomplice liability", "Being guilty of a crime because you intentionally helped or encouraged someone else to commit it."],
    ["Actus reus", "The guilty act — the voluntary physical part of a crime. Thoughts alone are never a crime."],
    ["Adverse possession", "Openly living on or using someone else's land, without permission, for the full statutory period (10 years in NY) until the law treats the land as yours."],
    ["Affirmative defense", "A defense the defendant must raise and prove — like self-defense or insanity — instead of simply denying the charge."],
    ["Allocution", "The defendant's chance to speak to the judge personally before sentence is imposed."],
    ["Answer", "The defendant's written response to a complaint: admit, deny, or plead a defense, paragraph by paragraph."],
    ["Arraignment", "The court appearance where the charges are read and the defendant pleads guilty or not guilty."],
    ["Arrest warrant", "A judge's written order allowing police to arrest a named person."],
    ["Asportation", "The 'carrying away' in larceny — even the slightest movement of the property counts."],
    ["Assumption of risk", "A defense that the plaintiff knowingly and voluntarily faced a known danger. In most states it now merges into comparative fault."],
    ["Attenuation", "When the link between an illegal search and the evidence gets so weak or distant that the evidence is admitted anyway."],
    ["Batson challenge", "Objecting that the other side used a peremptory strike to remove a juror because of race, sex, or ethnicity."],
    ["Beyond a reasonable doubt", "The prosecution's burden in a criminal case — the highest standard of proof in law."],
    ["Bilateral contract", "A promise exchanged for a promise — both sides are bound the moment they agree."],
    ["Bill of particulars", "A written statement where a party must spell out the details of its claim or defense."],
    ["Black-letter law", "The basic, settled rules — the kind stated on the rule flashcards — as opposed to debatable edge issues."],
    ["Blue pencil", "When a court trims the unreasonable parts of an overbroad contract clause (like a noncompete) instead of voiding the whole thing."],
    ["Bona fide purchaser (BFP)", "Someone who buys property in good faith, pays value, and has no notice of anyone else's claim to it."],
    ["Breach", "Breaking a duty — in contract, failing to perform; in tort, acting below the standard of care."],
    ["Brief (case brief)", "A short structured summary of a case: facts, issue, holding, reasoning, rule."],
    ["Burden of proof", "Who has to prove something, and how convincingly — preponderance, clear and convincing, or beyond a reasonable doubt."],
    ["But-for causation", "The harm would not have happened but for the defendant's conduct — the basic cause-in-fact test."],
    ["Charging instrument", "The paper that formally accuses someone of a crime — indictment, information, or complaint."],
    ["Circumstantial evidence", "Evidence that points to a conclusion indirectly (fingerprints at the scene) rather than by direct observation."],
    ["Claim preclusion", "Once a claim is finally decided, the same parties cannot sue over the same transaction again."],
    ["Collateral estoppel", "See issue preclusion — an issue actually decided in one case cannot be relitigated in another."],
    ["Comparative fault", "The jury splits fault by percentage, and each side's recovery is reduced by its own share."],
    ["Compensatory damages", "Money meant to make the plaintiff whole for actual losses — no more, no less."],
    ["Concurrent sentences", "Prison terms served at the same time. Consecutive terms are served one after another."],
    ["Consideration", "What each side gives up in a bargain — the price of a promise that makes it enforceable."],
    ["Contingent remainder", "A future interest that goes to someone not yet ascertained, or waits on a condition that must happen first."],
    ["Corpus delicti", "Proof that a crime actually happened — separate from proof of who did it."],
    ["Counteroffer", "A response that changes the offer's terms — it kills the original offer and becomes a new one."],
    ["Covenant", "A promise about land — what can or cannot be done with it — that can bind later owners."],
    ["Curtilage", "The ground immediately around a home (yard, fenced porch) that gets the home's Fourth Amendment protection."],
    ["Damages", "Money a court awards for a legal wrong."],
    ["De novo", "Fresh review — the higher court looks at the question as if no one had decided it before."],
    ["Declarant", "The person who made a statement — the one whose words are being analyzed under the hearsay rule."],
    ["Default judgment", "The plaintiff wins automatically because the defendant never responded in time."],
    ["Defeasible fee", "Land ownership that can end if a stated condition happens (fee simple determinable, subject to condition subsequent, or subject to executory limitation)."],
    ["Demurrer (CPLR 3211 motion)", "An attack that says: even if everything alleged is true, there is no legal claim."],
    ["Depraved heart murder", "A killing caused by conduct so extremely reckless that the law treats it as murder despite no intent to kill."],
    ["Dicta", "Things a court said in an opinion that were not necessary to the decision — persuasive, never binding."],
    ["Directed verdict / JMOL", "The judge takes the case from the jury because no reasonable jury could find for the other side on the evidence."],
    ["Discovery", "The process where both sides must exchange evidence and information before trial (depositions, documents, interrogatories)."],
    ["Dismissal with prejudice", "The case is over for good — it cannot be filed again. 'Without prejudice' means it can."],
    ["Dissent", "The written opinion of judges who disagreed with the court's result."],
    ["Double jeopardy", "Being tried twice for the same offense after an acquittal or conviction — barred by the Fifth Amendment."],
    ["Due process", "The government's duty to act fairly — proper procedures before taking life, liberty, or property, and no utterly arbitrary laws."],
    ["Duress", "Being forced into an act by an improper threat that leaves no reasonable alternative."],
    ["Duty of care", "The legal obligation to act as a reasonably careful person would."],
    ["Easement", "The right to use someone else's land for a specific purpose, like a driveway across it."],
    ["Elements", "The individual pieces that must all be proved to establish a claim, defense, or crime."],
    ["Embezzlement", "Stealing property that was lawfully in your hands — converting it to your own use."],
    ["En banc", "A case heard by the full court (all judges) rather than a small panel."],
    ["Equitable distribution", "New York's system for dividing marital property at divorce — fairly, based on statutory factors, not automatically 50/50."],
    ["Estoppel", "Being barred from taking a position because you previously took the opposite one and someone relied on it."],
    ["Ex post facto", "A law that punishes an act that was legal when done, or increases its punishment afterward — unconstitutional for crimes."],
    ["Exclusionary rule", "The remedy that keeps illegally seized evidence out of the prosecution's case — evidence is excluded to deter police misconduct."],
    ["Executory interest", "A future interest in a third party that can cut short the interest before it."],
    ["Exigent circumstances", "An emergency — hot pursuit, danger, evidence about to vanish — that excuses getting a warrant first."],
    ["Expert witness", "A witness allowed to give opinions because of special knowledge, skill, or training the jury lacks."],
    ["Fee simple absolute", "Full, unrestricted ownership of land — the largest estate, lasting forever, freely transferable."],
    ["Felony", "A serious crime punishable by more than a year in prison (in NY, more than one year)."],
    ["Fiduciary duty", "The strict duty of loyalty and care owed by someone trusted with another's interests — directors, trustees, agents."],
    ["Forum", "The court or place where a case is heard."],
    ["Fruit of the poisonous tree", "Evidence discovered because of an earlier illegal search or statement — usually excluded along with the original violation."],
    ["Good faith", "Honesty in fact and observance of reasonable commercial standards — the UCC's baseline for merchants."],
    ["Grand jury", "A body of citizens that decides whether there is enough evidence to indict for a felony."],
    ["Habeas corpus", "A court order testing whether someone is being held lawfully — the classic challenge to imprisonment."],
    ["Harmless error", "A trial mistake that did not affect the outcome — not a ground to reverse."],
    ["Hearsay", "An out-of-court statement offered to prove the truth of what it says. Generally excluded unless an exception applies."],
    ["Holding", "The rule of law a court actually decided — the binding part of an opinion."],
    ["Hung jury", "A jury that cannot reach the required verdict — the judge declares a mistrial."],
    ["Impeachment", "Attacking a witness's credibility — with bias, prior inconsistent statements, or qualifying prior convictions."],
    ["In personam jurisdiction", "The court's power over the person (or entity) being sued."],
    ["Indemnity", "Shifting a loss to someone else who agreed (or is made by law) to bear it."],
    ["Indictment", "A grand jury's formal written accusation charging a felony."],
    ["Injunction", "A court order commanding someone to do something or stop doing it."],
    ["Innocent until proven guilty", "The presumption that the prosecution must overcome with proof beyond a reasonable doubt."],
    ["Intent (specific/general)", "Specific intent: acting with the purpose of achieving a particular result. General intent: knowingly doing the act itself."],
    ["Interrogatories", "Written questions one party must answer under oath during discovery."],
    ["Intervening cause", "A later event that steps into the causal chain — if unforeseeable and independent, it may cut off the first defendant's liability."],
    ["Issue preclusion", "An issue that was actually litigated and necessarily decided cannot be relitigated between the parties."],
    ["Joint and several liability", "Each defendant can be made to pay the whole judgment, though the plaintiff collects only once."],
    ["Joint tenancy", "Co-ownership with right of survivorship — when one owner dies, the others take the whole."],
    ["Judgment as a matter of law", "See directed verdict — the judge rules because no reasonable jury could find otherwise."],
    ["Jurisdiction", "A court's legal power to hear a case and bind the parties."],
    ["Laches", "Losing a claim by waiting too long, unfairly prejudicing the other side."],
    ["Larceny", "Stealing: trespassory taking and carrying away of someone else's tangible personal property with intent to deprive permanently."],
    ["Larceny by trick", "Getting possession (not title) of property by lying — still larceny, because the consent was never real."],
    ["Liability", "Legal responsibility for a wrong or a debt."],
    ["Lien", "A legal claim on property that secures a debt — the property can be sold to satisfy it."],
    ["Life estate", "Ownership of land lasting exactly as long as a named person's life."],
    ["Liquidated damages", "A damages amount the contract itself fixes in advance — enforceable if a reasonable forecast, void if it is a penalty."],
    ["Malice (murder)", "The mental state for murder: intent to kill, intent to cause grievous bodily harm, depraved-heart recklessness, or felony murder."],
    ["Manifest weight", "A verdict so against the weight of credible evidence that it cannot stand (a NY appellate standard)."],
    ["Mens rea", "The guilty mind — the mental state (purpose, knowledge, recklessness, negligence) a crime requires."],
    ["Merger doctrine", "A felony that is an integral part of a killing (like assault) cannot be the predicate for felony murder."],
    ["Minimum contacts", "Enough connection between a defendant and a state that being sued there is fair — the test for personal jurisdiction."],
    ["Miranda warnings", "The required warnings before custodial interrogation: silence, counsel, appointed counsel, and that statements can be used against you."],
    ["Misdemeanor", "A lesser crime punishable by up to a year in jail."],
    ["Mistrial", "A trial ended without a verdict — because of a hung jury or a serious error."],
    ["Mitigation", "Reducing the harm — the injured party's duty to keep damages from growing unreasonably."],
    ["Motion in limine", "A pretrial request to keep evidence out (or get a ruling on it) before the jury hears it."],
    ["Motion to suppress", "Asking the court to keep evidence out because it was obtained illegally."],
    ["Negligence", "Failing to act with reasonable care, causing harm."],
    ["Negligence per se", "Breaking a safety statute is automatically negligence if the statute was meant to prevent this kind of harm to this kind of plaintiff."],
    ["Nolo contendere", "A no-contest plea: the defendant accepts punishment without admitting guilt; it cannot be used as an admission later."],
    ["Nominal damages", "A token sum awarded when a right was violated but no real loss occurred."],
    ["Notice pleading", "A complaint need only give fair notice of the claim — though federal courts now demand plausibility (Twombly/Iqbal)."],
    ["Nuisance", "An unreasonable interference with the use and enjoyment of land (private) or a public right (public)."],
    ["Offeree / Offeror", "The person who receives an offer / the person who makes it."],
    ["Opinion testimony", "What a witness thinks or infers — limited for lay witnesses, broader for qualified experts."],
    ["Parol evidence", "Outside statements or writings offered to change or add to a written contract — usually barred for integrated agreements."],
    ["Peremptory challenge", "Removing a prospective juror without giving a reason — limited in number, and never allowed to be used discriminatorily (Batson)."],
    ["Personal jurisdiction", "The court's power over this defendant — based on presence, consent, domicile, or minimum contacts."],
    ["Petit jury", "The trial jury — the one that decides guilt or liability (as opposed to the grand jury)."],
    ["Plaintiff", "The party who brings a civil case. The prosecution brings a criminal case."],
    ["Plea bargain", "A negotiated agreement: the defendant pleads guilty (often to less) in exchange for concessions from the prosecutor."],
    ["Precedent", "A prior decision that guides or binds later courts (stare decisis)."],
    ["Preponderance of the evidence", "More likely than not — the standard of proof in most civil cases."],
    ["Prima facie case", "Enough proof on every element to win unless the other side answers it."],
    ["Probable cause", "Facts sufficient for a reasonable person to believe a crime was committed (arrest) or that evidence is in a place (search warrant)."],
    ["Promissory estoppel", "A promise enforced without consideration because the promisor should have expected reliance, and the promisee did rely, making enforcement the only way to avoid injustice."],
    ["Proximate cause", "The legal limit on causation: the harm must be within the scope of the risk that made the conduct wrongful."],
    ["Punitive damages", "Extra money meant to punish and deter outrageous conduct — not to compensate."],
    ["Quash", "To void or set aside — a subpoena, an indictment, or service."],
    ["Reasonable doubt", "The doubt that would make a reasonable person hesitate to act in an important matter — the criminal standard."],
    ["Reasonable suspicion", "Specific facts suggesting crime may be afoot — less than probable cause; enough for a Terry stop."],
    ["Recklessness", "Consciously taking an unjustifiable risk — knowing the danger and going ahead anyway."],
    ["Remainderman", "The person who takes property after a life estate or other prior estate ends."],
    ["Remand", "Sending a case back to the lower court for more proceedings."],
    ["Res judicata", "See claim preclusion — a matter once judged is decided for good between the parties."],
    ["Rescission", "Undoing a contract — both sides give back what they received, as if it never happened."],
    ["Reversion", "The interest a grantor keeps when giving away less than everything — it returns when the smaller estate ends."],
    ["Robbery", "Taking property from a person (or their presence) by force or threat of force — larceny plus force."],
    ["Search warrant", "A judge's order allowing police to search a specific place for specific things."],
    ["Seizure", "Government action that meaningfully interferes with a person's liberty (arrest/stop) or property (taking it)."],
    ["Self-defense", "Using proportionate force reasonably believed necessary against an imminent unlawful threat. In NY, there is a duty to retreat outside the home if it can be done safely."],
    ["Sentencing guidelines", "The structured ranges (advisory in the federal system after Booker) that channel a judge's sentencing discretion."],
    ["Service of process", "Formally delivering the summons and complaint so the defendant is legally notified and bound."],
    ["Settlor", "The person who creates a trust by transferring property to a trustee."],
    ["Severability", "If one clause of a law or contract falls, the rest can still stand — if the remainder makes sense standing alone."],
    ["Specific performance", "A court order to actually perform the contract — used when money damages are inadequate, classically for land."],
    ["Standing", "The right to bring a case: a concrete injury, caused by the defendant, that a court decision can fix."],
    ["Stare decisis", "Courts follow precedent — decided cases control later ones with the same issue."],
    ["Statute of frauds", "Certain contracts (land, goods $500+, agreements not performable within a year, suretyship...) must be in writing to be enforceable."],
    ["Statute of limitations", "The deadline to file a case. Missing it usually ends the claim."],
    ["Strict liability", "Liability without fault — for abnormally dangerous activities, wild animals, and defective products."],
    ["Sua sponte", "A court acting on its own initiative, without being asked."],
    ["Subpoena", "A court order commanding a person to testify or produce documents."],
    ["Substantial step", "Conduct strongly showing a firm intent to commit a crime — the act that turns preparation into attempt."],
    ["Summary judgment", "Winning without trial because there is no genuine dispute of material fact."],
    ["Suppress", "To keep evidence out of trial because it was illegally obtained."],
    ["Terry stop", "A brief investigative stop based on reasonable suspicion; a frisk for weapons needs its own suspicion that the person is armed."],
    ["Testimony", "Statements a witness makes under oath in court (or in a deposition)."],
    ["Tort", "A civil wrong (other than breach of contract) that causes harm — negligence, battery, defamation, and the rest."],
    ["Trespass", "Entering or remaining on another's land without permission — no damage needed; the entry itself is the wrong."],
    ["Trial de novo", "A completely fresh trial, usually on appeal from a small-claims or lower court decision."],
    ["Unconscionability", "A contract or clause so one-sided and unfair — in how it was made and what it says — that a court refuses to enforce it."],
    ["Unilateral contract", "A promise in exchange for performance — the classic example is a reward: the offer is accepted by doing the act."],
    ["Venue", "The proper geographic place for the trial among courts that have jurisdiction."],
    ["Verdict", "The jury's decision."],
    ["Vicarious liability", "Being liable for someone else's conduct because of the relationship — employers for employees acting within the scope of employment."],
    ["Voir dire", "Questioning prospective jurors to seat a fair jury."],
    ["Voluntariness", "A confession counts only if it was the product of a free choice — not police coercion."],
    ["Waiver", "Knowingly giving up a known right — it must be intentional to count."],
    ["Warrant", "A judge's written authorization for an arrest or a search."],
    ["Writ", "A formal written court order commanding an act."]
  ];
  var BF2_GLOSS = { query: "" };
  window.bf2GlossFilter = function (val) {
    BF2_GLOSS.query = val;
    var rows = document.querySelectorAll("#bf2-gloss-list .bf2-gloss-row");
    var q = val.trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (r) {
      var hit = !q || r.getAttribute("data-search").indexOf(q) !== -1;
      r.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    var count = document.getElementById("bf2-gloss-count");
    if (count) count.textContent = shown + " of " + rows.length + " terms";
  };
  function bf2RenderGlossary() {
    var rows = GLOSSARY.map(function (g) {
      return '<div class="bf2-gloss-row" data-search="' + b2Esc((g[0] + " " + g[1]).toLowerCase()) + '" style="padding:11px 0; border-bottom:1px solid var(--border-color);">' +
        '<div style="font-weight:600; font-size:14px;">' + b2Esc(g[0]) + '</div>' +
        '<div style="font-size:13.5px; color:var(--text-secondary); line-height:1.6; margin-top:2px;">' + b2Esc(g[1]) + '</div></div>';
    }).join("");
    return b2ViewHead("PLAIN-ENGLISH GLOSSARY", "Every key term, in simple words",
      "No Latin for its own sake, no definitions that need a second dictionary. Search by the term or by any word in the definition.") +
      '<div class="card"><input class="search-input" type="text" placeholder="Search terms — try ' + "'larceny'" + ', ' + "'jurisdiction'" + ', ' + "'hearsay'" + '…" oninput="bf2GlossFilter(this.value)" />' +
      '<div id="bf2-gloss-count" style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">' + GLOSSARY.length + ' of ' + GLOSSARY.length + ' terms</div>' +
      '<div id="bf2-gloss-list" style="margin-top:6px;">' + rows + '</div></div>';
  }

  /* ==========================================================================
     28. RAPID-FIRE DRILLS — 10 minutes, one question at a time, instant
     feedback, difficulty adapts mid-round: three straight right answers
     move you up a tier; two straight misses drop you down.
     ========================================================================== */
  var BF2_RAPID = { active: false, endsAt: 0, queue: [], idx: 0, right: 0, wrong: 0, streakUp: 0, streakDown: 0, tier: 1, byDoctrine: {}, finished: false, lastResult: null };
  function bf2RapidPool(tier) {
    var pool = [];
    SUBJECTS_DATA.forEach(function (s) { pool = pool.concat(bf2QuestionPool(s.id, null)); });
    return pool.filter(function (p) { return p.tier === tier; });
  }
  window.bf2RapidStart = function () {
    BF2_RAPID.active = true;
    BF2_RAPID.finished = false;
    BF2_RAPID.endsAt = Date.now() + 10 * 60 * 1000;
    BF2_RAPID.idx = 0; BF2_RAPID.right = 0; BF2_RAPID.wrong = 0;
    BF2_RAPID.streakUp = 0; BF2_RAPID.streakDown = 0; BF2_RAPID.tier = 1;
    BF2_RAPID.byDoctrine = {}; BF2_RAPID.lastResult = null;
    BF2_RAPID.queue = b2Shuffle(bf2RapidPool(1), "rapid" + Date.now());
    renderAll();
  };
  window.bf2RapidStop = function () { BF2_RAPID.active = false; BF2_RAPID.finished = true; renderAll(); };
  window.bf2RapidPick = function (oi) {
    if (!BF2_RAPID.active) return;
    var item = BF2_RAPID.queue[BF2_RAPID.idx];
    if (!item) return;
    var ok = item.q.correctIndices.indexOf(oi) !== -1;
    var key = item.sname + " — Ch. " + item.chNum;
    var d = BF2_RAPID.byDoctrine[key] || { a: 0, w: 0 };
    d.a++; if (!ok) d.w++;
    BF2_RAPID.byDoctrine[key] = d;
    BF2_RAPID.lastResult = { ok: ok, explanation: item.q.explanation, correctText: item.q.options[item.q.correctIndices[0]] };
    if (ok) { BF2_RAPID.right++; BF2_RAPID.streakUp++; BF2_RAPID.streakDown = 0; }
    else { BF2_RAPID.wrong++; BF2_RAPID.streakDown++; BF2_RAPID.streakUp = 0; }
    if (BF2_RAPID.streakUp >= 3 && BF2_RAPID.tier < 2) { BF2_RAPID.tier++; BF2_RAPID.streakUp = 0; }
    if (BF2_RAPID.streakDown >= 2 && BF2_RAPID.tier > 0) { BF2_RAPID.tier--; BF2_RAPID.streakDown = 0; }
    BF2_HIST.unshift({ qid: item.q.id, sid: item.sid, sname: item.sname, chNum: item.chNum, chTitle: item.chTitle, stem: item.q.stem, options: item.q.options.slice(), correct: item.q.correctIndices.slice(), picked: [oi], ok: ok, explanation: item.q.explanation, ts: Date.now() });
    if (BF2_HIST.length > 600) BF2_HIST.length = 600;
    b2Set(HIST_KEY, BF2_HIST);
    renderAll();
  };
  window.bf2RapidNext = function () {
    BF2_RAPID.lastResult = null;
    BF2_RAPID.idx++;
    if (BF2_RAPID.idx >= BF2_RAPID.queue.length - 2) {
      BF2_RAPID.queue = BF2_RAPID.queue.concat(b2Shuffle(bf2RapidPool(BF2_RAPID.tier), "rapid-more" + Date.now() + BF2_RAPID.idx));
    }
    renderAll();
  };
  setInterval(function () {
    var el = document.getElementById("bf2-rapid-timer");
    if (!el || !BF2_RAPID.active) return;
    var left = BF2_RAPID.endsAt - Date.now();
    if (left <= 0) { BF2_RAPID.active = false; BF2_RAPID.finished = true; renderAll(); return; }
    var mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000);
    el.textContent = mm + ":" + (ss < 10 ? "0" : "") + ss;
  }, 500);
  function bf2RenderRapid() {
    var head = b2ViewHead("RAPID-FIRE DRILL", "Ten minutes. No mercy.",
      "One question at a time, drawn from every subject, checked the instant you tap. Three right answers in a row move you up a difficulty tier; two misses in a row drop you down. The scoreboard at the end shows where the misses cluster — that is your next study session.");
    if (BF2_RAPID.finished) {
      var total = BF2_RAPID.right + BF2_RAPID.wrong;
      var pct = total ? Math.round((BF2_RAPID.right / total) * 100) : 0;
      var rows = Object.keys(BF2_RAPID.byDoctrine).map(function (k) {
        var d = BF2_RAPID.byDoctrine[k];
        return '<div class="bf-task-row"><div style="flex:1;"><strong>' + b2Esc(k) + '</strong></div><div>' + (d.a - d.w) + ' of ' + d.a + ' correct</div></div>';
      }).join("");
      return head + '<div class="card" style="text-align:center; padding:26px;">' +
        '<div class="eyebrow">TIME — ROUND OVER</div>' +
        '<div style="font-family:var(--font-serif); font-size:26px; font-weight:700; margin-top:8px;">' + BF2_RAPID.right + ' correct of ' + total + ' answered (' + pct + '%)</div>' +
        '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">Pace: ' + (total ? (600 / Math.max(total, 1)).toFixed(0) : "—") + ' seconds per question on average. The bar exam\'s multiple-choice sections run about 1.8 minutes per question — speed now buys analysis time later.</p>' +
        '<button class="btn btn-primary" style="margin-top:12px;" onclick="bf2RapidStart()">Run it again</button></div>' +
        (rows ? '<div class="card"><div class="eyebrow">WHERE THE MISSES CLUSTERED</div>' + rows + '</div>' : "");
    }
    if (!BF2_RAPID.active) {
      return head + '<div class="card" style="text-align:center; padding:26px;">' +
        '<div class="bf2-countdown-nums" style="justify-content:center;"><div class="bf2-cd-cell"><span>10:00</span><label>on the clock</label></div></div>' +
        '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:10px;">Start when ready. There is no pause button — the exam does not have one either.</p>' +
        '<button class="btn btn-primary" style="margin-top:12px;" onclick="bf2RapidStart()">Start the round</button></div>';
    }
    var item = BF2_RAPID.queue[BF2_RAPID.idx];
    if (!item) return head + '<div class="card">Loading questions…</div>';
    var q = item.q;
    var res = BF2_RAPID.lastResult;
    var opts = q.options.map(function (opt, oi) {
      var cls = "option-row";
      if (res) {
        if (q.correctIndices.indexOf(oi) !== -1) cls += " correct";
      }
      return '<div class="' + cls + (res ? ' locked' : '') + '" onclick="' + (res ? '' : 'bf2RapidPick(' + oi + ')') + '">' +
        '<strong style="min-width:20px;">' + String.fromCharCode(65 + oi) + '.</strong><span>' + b2Esc(opt) + '</span></div>';
    }).join("");
    var feedback = res ?
      '<div class="exam-note-box answer-feedback ' + (res.ok ? "correct" : "incorrect") + '" style="margin-top:12px;">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:4px;"><div class="exam-note-label" style="margin-bottom:0;">' + (res.ok ? "CORRECT" : "THE ANSWER WAS") + '</div>' +
      '<button class="btn btn-sm btn-primary" onclick="bf2RapidNext()">Next &gt;</button></div>' +
      (!res.ok ? '<div style="font-size:13px; font-weight:600;">' + b2Esc(res.correctText) + '</div>' : '') +
      '<div style="font-size:13px; margin-top:4px;">' + b2Esc(res.explanation) + '</div></div>' : "";
    return head +
      '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
      '<span class="pill-badge burgundy" id="bf2-rapid-timer">10:00</span>' +
      '<span style="font-size:13px;"><strong>' + BF2_RAPID.right + '</strong> correct · <strong>' + BF2_RAPID.wrong + '</strong> missed · Tier: ' + b2TierName(BF2_RAPID.tier) + '</span>' +
      '<button class="btn btn-sm" onclick="bf2RapidStop()">End round</button></div>' +
      '<div style="margin-top:10px;"><span class="eyebrow">' + b2Esc(item.sname) + ' · Chapter ' + item.chNum + ' · ' + b2Esc(item.chTitle) + '</span>' +
      '<h3 class="serif-h3" style="font-size:16px; margin:10px 0; line-height:1.45;">' + b2Esc(q.stem) + '</h3>' + opts + feedback + '</div></div>';
  }

  /* ==========================================================================
     29. TRAP ANALYSIS — two layers: (a) the student's own record — the
     questions they missed, showing the exact distractor they chose and why
     it tempts; (b) the classic traps — the distractor patterns that fool
     everyone, catalogued.
     ========================================================================== */
  var CLASSIC_TRAPS = [
    { name: "The true-but-wrong-law answer", pattern: "An option that states a real rule — for the wrong jurisdiction, the wrong sovereign, or the wrong century.", example: "Good faith saves the evidence seized under a bad warrant — true federally (Leon), wrong in New York (Bigelow).", defense: "For every rule you use, name its source in your head: federal or state? Majority or minority? Current or overruled (Roberts, Harris, Wheeler)?" },
    { name: "The half-right compound answer", pattern: "Two propositions joined by 'and' or 'because' — the first is right, the second is quietly wrong, and the whole option fails.", example: "'Suppressed, because the search was unlawful and no warrant exception could ever apply.' The warrant exception analysis was never run.", defense: "Grade each clause of a long option separately. One false clause kills the option, however good the rest sounds." },
    { name: "The right rule, wrong element", pattern: "The option applies the correct doctrine to the element the facts do not contest, and misses the element actually in dispute.", example: "A larceny question where the fight is over asportation, answered with a perfect statement of intent to deprive.", defense: "Before reading options, state the single issue the facts put in tension. Reject options that answer a different question." },
    { name: "The mirror trap", pattern: "An option that restates the facts with a conclusion attached — it feels right because it is familiar, not because it is law.", example: "'The contract is enforceable because both parties signed the writing' — on a question whose issue is the Statute of Frauds exception, not the signature.", defense: "Familiarity is not authority. If an option adds nothing legal to the facts, it is decoration." },
    { name: "The absolute", pattern: "'Always,' 'never,' 'in all cases.' Law at bar-exam level is a machine of exceptions; absolutes are nearly always the wrong answer — except for the handful of genuinely absolute rules (an acquittal is unreviewable; a withdrawn plea is inadmissible).", example: "'Dying declarations are always admissible' — Crawford reserved exactly that question.", defense: "Circle every absolute in the options. For each, try to name one exception. If you can, the option dies." },
    { name: "The wrong sovereign", pattern: "A federal answer to a state question, or the reverse — the signature trap of the New York component.", example: "Offense-specific Sixth Amendment waiver (Cobb) applied to a defendant New York's Rogers rule protects.", defense: "Read the call of the question and the forum twice. If the facts mention indictment, CPLR, Penal Law, or the Court of Appeals, answer with New York law even when the federal rule comes to mind first." },
    { name: "The remedy mismatch", pattern: "Correct liability analysis, wrong consequence — dismissal where the remedy is suppression, exclusion where it is preclusion, reversal where it is a new trial.", example: "A CPL 710.30 notice failure argued as grounds to dismiss the indictment; the statutory remedy is preclusion of the identification.", defense: "After liability, ask 'and so what follows?' as its own separate step. Bar questions grade the remedy as heavily as the violation." },
    { name: "The seductive dissent", pattern: "An option stating the dissent's, plurality's rejected reasoning, or a famous concurrence as if it were the holding.", example: "Stream-of-commerce-plus-awareness stated as governing law after Nicastro produced no majority for it.", defense: "For fractured decisions (Nicastro, Rapanos, Bakke-line cases), identify the narrowest ground. If an option sounds like the broadest opinion, distrust it." }
  ];
  function bf2RenderTraps() {
    var head = b2ViewHead("TRAP ANALYSIS", "The wrong answers that fool you",
      "Part one is personal: every question you have missed in this app, with the exact wrong answer you chose — read the choice you made against the right one and the pattern usually names itself. Part two is the catalogue: the eight distractor designs that fool everyone.");
    var misses = BF2_HIST.filter(function (h) { return !h.ok; }).slice(0, 25);
    var personal;
    if (!misses.length) {
      personal = '<div class="card"><h3 class="serif-h3">No misses on record yet</h3><p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px; line-height:1.65;">Answer questions in any Tests tab, custom quiz, or rapid-fire round. The ones you miss land here with the distractor you picked, so you can study your own patterns instead of generic advice.</p></div>';
    } else {
      personal = '<div class="eyebrow" style="margin-bottom:8px;">YOUR MISSES · MOST RECENT ' + misses.length + '</div>' + misses.map(function (m) {
        var pickedTxt = m.picked && m.picked.length ? m.options[m.picked[0]] : "(no answer recorded)";
        var corrTxt = m.options[m.correct[0]];
        return '<div class="card" style="padding:15px;"><span class="eyebrow">' + b2Esc(m.sname) + ' · Chapter ' + m.chNum + ' · ' + b2Esc(m.chTitle) + '</span>' +
          '<div style="font-size:13.5px; line-height:1.55; margin-top:6px;">' + b2Esc(m.stem) + '</div>' +
          '<div style="margin-top:10px; display:flex; flex-direction:column; gap:6px;">' +
          '<div style="font-size:13px;"><span class="verdict-pill incorrect">You chose</span> ' + b2Esc(pickedTxt) + '</div>' +
          '<div style="font-size:13px;"><span class="verdict-pill correct">Correct</span> ' + b2Esc(corrTxt) + '</div></div>' +
          '<div class="bf-rule-box" style="margin-top:10px;"><strong>Why the choice tempts, and why it fails:</strong> ' + b2Esc(m.explanation) + '</div></div>';
      }).join("");
    }
    var classics = '<div class="eyebrow" style="margin:18px 0 8px;">THE CLASSIC TRAPS · THE EIGHT DISTRACTOR DESIGNS</div>' + CLASSIC_TRAPS.map(function (t, i) {
      return '<div class="card" style="padding:15px;"><div style="font-weight:600; font-size:14.5px;">' + (i + 1) + '. ' + b2Esc(t.name) + '</div>' +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:5px;">' + b2Esc(t.pattern) + '</p>' +
        '<p style="font-size:13px; color:var(--text-secondary); line-height:1.65; margin-top:5px;"><strong>Looks like:</strong> ' + b2Esc(t.example) + '</p>' +
        '<p style="font-size:13px; line-height:1.65; margin-top:5px;"><strong>The defense:</strong> ' + b2Esc(t.defense) + '</p></div>';
    }).join("");
    return head + personal + classics;
  }

  /* ==========================================================================
     30. MPT TASK LIBRARY — performance tasks with documents: a task memo,
     a client file (letters, transcripts, statutes), a writing area, then a
     model answer and rubric for side-by-side scoring.
     ========================================================================== */
  var MPTS = [
    { id: "mpt1", title: "The Fence Line — Memorandum of Law (Objective Memo)",
      task: "MEMORANDUM — TO: Associate | FROM: Partner | RE: Alvarez v. Brennan — adverse possession & prescriptive easement\n\nOur client, Ms. Alvarez, owns a parcel in the (fictional) State of Franklin. For 13 years her neighbor, Mr. Brennan, has mowed, fenced, and used a 10-foot strip along their border as part of his yard, honestly believing it was his because of a faulty survey he received when he bought his home. Three years ago Alvarez discovered the error, sent Brennan a letter saying 'I know the strip is mine; we'll sort it out someday,' and did nothing more. Brennan kept using the strip. Last month Alvarez sued in ejectment and to quiet title. Brennan counterclaims title by adverse possession and, alternatively, a prescriptive easement for his driveway that crosses the strip.\n\nWrite an objective memorandum analyzing: (1) whether Brennan acquired title by adverse possession under Franklin's 10-year statute; (2) the effect of Alvarez's letter; (3) whether the driveway claim fits prescriptive easement better, and what difference the remedy makes.",
      docs: [
        ["Franklin Code § 12-110 (excerpt)", "'An action to recover real property shall be barred unless the claimant, or one through whom the claimant claims, was seized or possessed of the property within ten (10) years before the action... A person who, under color of title or claim of right, enters into open, notorious, continuous, and exclusive possession of land, hostile to the interests of the true owner, for the statutory period, acquires title by adverse possession. Possession that begins in permission is not hostile until the possessor clearly repudiates the permission and the owner has notice of the repudiation.'"],
        ["Deposition of Mr. Brennan (excerpt)", "Q: When did you put up the fence? A: The summer I moved in, 2012. The surveyor I hired showed the strip inside my line. Q: Did Ms. Alvarez ever give you permission to use it? A: Never. I didn't ask — the survey said it was mine. Q: The 2022 letter? A: She wrote that she knew it was hers. I wrote nothing back. I kept mowing. I figured if she ever really wanted it, she'd sue."],
        ["Deposition of Ms. Alvarez (excerpt)", "Q: Why did you write the letter in 2022? A: My own survey showed the line was wrong. I didn't want a fight with a neighbor, so I told him I knew, and let it go. Q: Did you ever tell him he could keep using it? A: No. I never gave permission. I just didn't sue until now."]
      ],
      model: "Title by adverse possession likely vested in Brennan. Elements under § 12-110: actual, open and notorious (fence, mowing — visible uses a record owner inspecting would see), exclusive, continuous, and hostile for 10 years. Hostility in Franklin is claim-of-right, not ill will: Brennan's honestly mistaken belief supports rather than defeats hostility (the majority objective view, and the statute's 'claim of right' language); permission was never given, so possession was hostile from 2012. The 10 years ran in 2022. The letter problem: Alvarez's letter did not interrupt the period — it arrived at or after vesting, and even if timely, an owner's mere written assertion does not interrupt possession; interruption requires an action, re-entry, or the possessor's acknowledgment that subordinates his claim to the owner's title. Brennan never acknowledged her title — ignoring the letter is not acknowledgment, and his deposition ('the survey said it was mine') reasserts his claim. A post-vesting letter cannot divest title already acquired; title by adverse possession, once vested, is as good as a deed. Prescriptive easement is the weaker fallback and the wrong fit: Brennan claims exclusive possessory use (a fenced yard), which sounds in title, not a non-exclusive use right; easement would also leave Alvarez as owner — relevant only if the court finds some element of title lacking (e.g., exclusivity), in which case 13 years of open driveway use gives him an easement limited to that use, and Alvarez keeps the fee.",
      rubric: ["All five adverse-possession elements identified and applied to the fence/mowing facts", "Hostility = claim of right; honest mistake strengthens, permission would defeat — and no permission was given", "Letter analyzed as non-interruption (assertion ≠ action/re-entry/acknowledgment) and, on timing, post-vesting", "Acknowledgment distinguished from silence; Brennan's deposition reasserts his claim", "Prescriptive easement set up as fallback with its own elements (use, not exclusive possession)", "Remedy difference explained: title vs. a use right that leaves Alvarez the fee owner"] },
    { id: "mpt2", title: "The Unsigned Clause — Persuasive Brief Section (Contract Formation)",
      task: "BRIEF SECTION — Argument I | Client: Harborview Hotels | Issue: whether a binding arbitration clause forms part of the parties' contract.\n\nHarborview (buyer) sent CleanLinen (supplier) a purchase order for a 3-year laundry services arrangement, 'on the terms stated hereon,' which said nothing about arbitration and included a merger clause: 'This order is the entire agreement; acceptance is expressly limited to these terms.' CleanLinen's signed acknowledgment stated, 'We accept — services to be provided under our standard service terms,' and attached its standard terms, which contain an arbitration clause and a clause capping damages at fees paid. CleanLinen then performed for 14 months; Harborview paid invoices without objection. A dispute over spoiled linens has arisen; Harborview sued in court; CleanLinen moves to compel arbitration and cap damages.\n\nDraft the argument section opposing the motion. Franklin has adopted UCC Article 2 for goods and follows the common law for services; you must address which body of law governs this mixed contract and why the answer matters to the arbitration clause.",
      docs: [
        ["Purchase order (excerpt)", "'...Buyer objects in advance to any additional or different terms in any acknowledgment, invoice, or other form. This order constitutes the entire agreement between the parties with respect to its subject matter.'"],
        ["CleanLinen standard terms (excerpt)", "'§ 9. Any dispute arising under or relating to these terms shall be resolved by binding arbitration administered in Capital City under the Commercial Arbitration Rules. § 10. Supplier's aggregate liability shall not exceed the fees paid in the three months preceding the claim.'"],
        ["Franklin cases (invented extracts, binding for this task)", "ServicesCo v. Mart (Franklin 2019): 'The predominant-purpose test governs mixed contracts: the court weighs the contract's subject matter, the parties' objectives, and the allocation of price.' Brightpath v. Nolan (Franklin 2021): 'In service contracts governed by the common law, an acceptance varying the offer's terms is a counteroffer; the last form exchanged before performance — assented to by performance without objection — supplies the terms.'"]
      ],
      model: "Predominant purpose: this contract is for laundry SERVICES — the linens are Harborview's own; no goods change hands — so the common law, not Article 2, governs (Mart's factors: services are the subject and the whole price). Under the common-law mirror-image rule, CleanLinen's acknowledgment, conditioned on its own standard terms, was a counteroffer, not an acceptance. Under Nolan, the counteroffer's terms ordinarily govern once performance is accepted without objection — which is CleanLinen's best argument for § 9 and § 10. Harborview's counters: (1) the purchase order expressly limited acceptance to its own terms and objected in advance to additional terms; a counteroffer that cannot be accepted 'on these terms only' framing — the argument here is genuinely contested under Nolan, and the brief should concede the headwind while offering the distinguishing point: Nolan's seller form was exchanged BEFORE performance began and the buyer's objection there had been generic boilerplate, whereas Harborview's objection was express, advance, and paired with a merger clause, making Harborview's form the operative offer that CleanLinen accepted by performing on notice of the limitation. (2) Even if the standard terms entered, § 9's arbitration and § 10's cap should be read together with § 10 attacked as an unenforceable exculpatory cap as applied to willful misconduct claims (plead spoiled-linen negligence as willful, if the file supports it). (3) Arbitration clauses are severable, so the challenge must be aimed at the clause's formation specifically — it is: the argument is that the entire standard-terms package never formed part of the bargain. Realistic assessment for the client: the motion is more likely than not to succeed under Nolan unless the express-limitation distinction persuades; settlement posture should reflect that.",
      rubric: ["Predominant-purpose test applied; services contract → common law governs (and why it matters)", "Mirror image: conditioned acknowledgment = counteroffer, not acceptance", "Nolan handled honestly — the last-form rule is the headwind; the express advance objection + merger clause offered as the distinction", "Formation challenge aimed at the arbitration clause specifically (severability respected)", "The damages cap addressed separately from arbitration", "Candid assessment of likely outcome included, as a brief-writer owes the partner"] },
    { id: "mpt3", title: "The Client Who Wants to Talk — Client Counseling Letter (Criminal Procedure)",
      task: "CLIENT LETTER | Client: Mr. D. Okafor, indicted in New York for burglary in the second degree | He has written to us: 'The detective said if I just explain myself this can all go away. I want to go talk to him without you there — no offense, but you'll just tell me not to.'\n\nWrite the letter advising him. The file shows: he was arraigned, counsel (our firm) has entered, and he is out on bail. The detective has left him two voicemails this week inviting him to 'come in and clear this up.' You must explain, in plain language a non-lawyer keeps reading: why talking alone is dangerous in his specific legal position, what protections New York law gives him right now, the realistic consequences of ignoring our advice, and what we will do instead (including what happens if the detective contacts him again).",
      docs: [
        ["Intake note (excerpt)", "'Client arrested at his home on a warrant, held overnight, arraigned the next morning, ROR. At arrest, client told arresting officer “I was never on that block” before being Mirandized; officer had not yet asked questions. Client has one prior misdemeanor (petit larceny, 2019).'"],
        ["Detective's voicemail (transcript)", "'Mr. Okafor, Detective Ruiz. Look, I have one side of the story right now. If there's an explanation, this is the time. Come down Thursday, we'll talk, no lawyers needed — this can go a lot easier for you. Call me.'"]
      ],
      model: "Dear Mr. Okafor: Please do not return Detective Ruiz's calls, and do not go to the precinct — here is why, in your exact situation. You have already been indicted and arraigned, and our firm is your counsel of record. Under New York law (People v. Rogers), once your case has begun and you have a lawyer, you cannot legally waive your right to counsel in police custody unless your lawyer is present — a 'yes' you give the detective on your own cannot even count as a valid waiver, and anything you say can still be used to impeach you and to build the case. The detective's invitation is not a favor: his job is to gather statements that help the prosecution, and 'explaining yourself' almost always supplies the timeline, the presence, or the contradiction the People are missing. The statement you already made at arrest ('I was never on that block') will be tested against everything else you say; a second, longer statement only multiplies the ways to be caught in an inconsistency. If you speak to him anyway after this letter, you will be doing it against our written advice, and we would have to consider whether we can continue to represent you. What we will do instead: I am writing to the detective and the prosecutor today directing all contact through our office; if he calls again, say only 'my lawyer will call you' and hang up. If there is an explanation that helps you, we will decide together — with the discovery in front of us — whether, when, and how it is delivered, including the option of a proffer through counsel. [Close with a direct instruction, contact numbers, and an acknowledgment line for the client to sign and return.]",
      rubric: ["Rogers/indelible right explained in plain English and tied to his indicted, represented status", "The practical danger explained concretely: impeachment, timeline/contradiction, waiver rules — not just 'don't talk'", "The detective's framing ('go easier') answered directly", "The pre-Miranda arrest statement flagged as a reason for no further statements", "Concrete next steps: counsel directs no-contact; script for the client if contacted; proffer-through-counsel option", "Consequences of ignoring the advice stated plainly, with professional tone preserved"] },
    { id: "mpt4", title: "The Leaky Roof — Demand Letter with Statutory Analysis (Consumer / LL-T)",
      task: "DEMAND LETTER | Client: Ms. R. Chen, residential tenant, New York City | Facts: For 11 weeks the ceiling of her only bedroom has leaked during rain; she has emailed the landlord nine times (all documented), filed two 311 complaints, and an HPD inspector issued a Class B (hazardous) violation 6 weeks ago. The landlord replied once, in week 2: 'roofers are backed up.' Ms. Chen has withheld the last month's rent ($1,850) and asks us to write to the landlord. She wants to stay in the apartment.\n\nDraft the demand letter. It should assert the warranty of habitability (Real Property Law § 235-b), quantify a rent abatement claim, address the risks of continued withholding and the safer mechanics available (escrow, HP action, repair-and-deduct limits in NYC), and make specific, dated demands that position the client for litigation if the landlord still does nothing.",
      docs: [
        ["Real Property Law § 235-b (excerpt)", "'In every written or oral lease or rental agreement for premises occupied for dwelling purposes, there is implied a warranty that the premises are fit for human habitation and that the occupants will not be subjected to conditions dangerous, hazardous or detrimental to their life, health or safety... Any agreement waiving or modifying this warranty is void.'"],
        ["Email record (summary)", "Jan 3 — leak reported w/ photos. Jan 9 — 'roofers are backed up.' Jan 20 — leak worse, mold at ceiling edge. Feb 2 — 311 complaint #1. Feb 14 — HPD Class B violation issued. Feb 27 — 311 complaint #2. Mar 5 — ceiling plaster fell. Mar 12 — client withholds March rent. (All dates this year.)"],
        ["Lease clause 22", "'Tenant waives any claim for rent abatement for conditions arising from building systems, and agrees that rent shall be paid without setoff, deduction, or counterclaim under any circumstances.'"]
      ],
      model: "Dear Landlord: We represent R. Chen, tenant of Apt. 4C... For eleven weeks the bedroom ceiling has leaked in every rain. Nine written notices, two 311 complaints, and an HPD Class B hazardous violation (Feb 14) have produced one reply and no repair. The warranty of habitability implied by RPL § 235-b is breached: a bedroom that admits water and grows mold is not fit for habitation, and the statute voids lease clause 22's attempted waiver of abatement — the clause is unenforceable to the extent it purports to do so. Ms. Chen's damages are measured by the difference between the rent reserved and the value of the premises as impaired; for the loss of use of the apartment's only bedroom over eleven weeks (and continuing), she claims an abatement of 30% of rent for the affected period ($555/month pro-rated), presently $1,480 and accruing, in addition to the $1,850 March rent withheld on advice of counsel, which is being held in our escrow account pending resolution — not spent — so the Court sees good faith if a nonpayment proceeding follows. Demands: (1) a licensed roofer's written repair plan delivered within 7 days of this letter; (2) permanent repair of the roof and ceiling, and mold remediation by a licensed remediator, completed within 21 days; (3) written confirmation of the abatement credit above. If we do not receive the plan, Ms. Chen will commence an HP action in Housing Court for an order directing correction of the violation and civil penalties, and will interpose the habitability claim and counterclaims in any proceeding you bring. [Escrow proof and notice chronology enclosed.]",
      rubric: ["RPL § 235-b warranty pleaded with the facts mapped to it (leak, notices, inspector's violation)", "Clause 22's waiver declared void under the statute — the trap in the file spotted", "Abatement quantified with the governing measure (rent reserved vs. value as impaired), not invented wholesale", "Withholding risk managed honestly: escrow advised/used, nonpayment-proceeding exposure explained", "HP action named as the affirmative lever, with penalties", "Dated, specific demands that create a litigation record (7-day plan, 21-day cure)"] }
  ];
  var BF2_MPT = { open: null, revealed: {} };
  window.bf2MptOpen = function (id) { BF2_MPT.open = id; renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  window.bf2MptClose = function () { BF2_MPT.open = null; renderAll(); };
  window.bf2MptReveal = function (id) { BF2_MPT.revealed[id] = true; renderAll(); };
  window.bf2MptMark = function (mptId, idx) {
    var key = "bf2-mpt-marks-" + mptId;
    var marks = b2Get(key, {});
    marks[idx] = ((marks[idx] || 0) + 1) % 4;
    b2Set(key, marks);
    renderAll();
  };
  window.bf2MptDraft = function (id, el) { BF2_DRAFTS["mpt:" + id] = el.value; b2Set("bf2-drafts-v1", BF2_DRAFTS); };
  function bf2RenderMpt() {
    var head = b2ViewHead("MPT TASK LIBRARY", "Performance tasks, with the file",
      "Four full performance tasks in the NextGen/MPT format: a task memo, a working file of documents — statutes, depositions, letters — and a writing task. Draft in the box (saved as you type), then open the model answer and score your draft against the rubric, point by point.");
    if (!BF2_MPT.open) {
      return head + MPTS.map(function (m) {
        return '<div class="card" style="padding:16px;"><div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; align-items:flex-start;">' +
          '<div style="flex:1; min-width:240px;"><h3 class="serif-h3">' + b2Esc(m.title) + '</h3>' +
          '<div style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">' + m.docs.length + ' file documents · ' + m.rubric.length + ' rubric points</div></div>' +
          '<button class="btn btn-primary" onclick="bf2MptOpen(\'' + m.id + '\')">Open task →</button></div></div>';
      }).join("");
    }
    var m = MPTS.find(function (x) { return x.id === BF2_MPT.open; });
    var marks = b2Get("bf2-mpt-marks-" + m.id, {});
    var markLabels = ["Not scored", "Missed", "Partial", "Covered"];
    var docsHtml = m.docs.map(function (d) {
      return '<div class="bf2-doc"><div class="bf2-doc-title">' + b2Esc(d[0]) + '</div><div style="white-space:pre-line;">' + b2Esc(d[1]) + '</div></div>';
    }).join("");
    var solutionHtml = "";
    if (BF2_MPT.revealed[m.id]) {
      solutionHtml = '<div class="card"><div class="eyebrow">MODEL ANSWER</div>' +
        m.model.split("\n").map(function (p) { return '<p style="font-size:13.5px; line-height:1.7; margin-top:10px;">' + b2Esc(p) + '</p>'; }).join("") +
        '<div class="eyebrow" style="margin-top:18px;">RUBRIC — SCORE YOUR DRAFT</div>' +
        m.rubric.map(function (r, i) {
          var mk = marks[i] || 0;
          return '<div class="bf-task-row"><div style="flex:1; font-size:13.5px; line-height:1.55;">' + b2Esc(r) + '</div>' +
            '<button class="btn btn-sm" onclick="bf2MptMark(\'' + m.id + '\', ' + i + ')">' + markLabels[mk] + '</button></div>';
        }).join("") + '</div>';
    } else {
      solutionHtml = '<div class="card" style="text-align:center; padding:22px;"><p style="font-size:13.5px; color:var(--text-secondary);">Draft your answer first — the model and rubric are one tap away when you are ready to score it.</p>' +
        '<button class="btn" style="margin-top:10px;" onclick="bf2MptReveal(\'' + m.id + '\')">Reveal model answer &amp; rubric</button></div>';
    }
    return head +
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
      '<h3 class="serif-h3">' + b2Esc(m.title) + '</h3><button class="btn btn-sm" onclick="bf2MptClose()">All tasks</button></div>' +
      '<div class="eyebrow" style="margin-top:12px;">THE TASK</div>' +
      '<p style="font-size:14px; line-height:1.7; margin-top:6px; white-space:pre-line;">' + b2Esc(m.task) + '</p>' +
      '<div class="eyebrow" style="margin-top:16px;">THE FILE</div>' + docsHtml + '</div>' +
      '<div class="card"><div class="eyebrow">YOUR DRAFT</div>' +
      '<textarea class="bf2-textarea" rows="16" placeholder="Write the document here…" oninput="bf2MptDraft(\'' + m.id + '\', this)">' + b2Esc(BF2_DRAFTS["mpt:" + m.id] || "") + '</textarea></div>' +
      solutionHtml;
  }

  /* ==========================================================================
     27. PROGRESS SYNC — BarForge is a static app with no account server, so
     sync is a file the student carries: export downloads every BarForge key
     as JSON; import reads that file on the other device and restores it.
     Nothing is uploaded anywhere.
     ========================================================================== */
  window.bf2SyncExport = function () {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && (k.indexOf("barforge") === 0 || k.indexOf("bf2") === 0 || k.indexOf("bf-") === 0)) data[k] = localStorage.getItem(k);
    }
    var blob = new Blob([JSON.stringify({ app: "BarForge", exported: new Date().toISOString(), data: data }, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "barforge-progress.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    var st = document.getElementById("bf2-sync-status");
    if (st) st.textContent = "Exported " + Object.keys(data).length + " progress records. Save the file somewhere you can reach from your other device (email it to yourself, or put it in your cloud drive).";
  };
  window.bf2SyncImportFile = function (input) {
    var file = input.files && input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var st = document.getElementById("bf2-sync-status");
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!parsed || parsed.app !== "BarForge" || !parsed.data) throw new Error("not a BarForge file");
        var keys = Object.keys(parsed.data);
        keys.forEach(function (k) { localStorage.setItem(k, parsed.data[k]); });
        if (st) st.textContent = "Imported " + keys.length + " progress records from " + (parsed.exported ? new Date(parsed.exported).toLocaleString() : "your file") + ". Reloading the app with your progress…";
        setTimeout(function () { location.reload(); }, 900);
      } catch (e) {
        if (st) st.textContent = "That file could not be read as a BarForge progress export. Nothing was changed.";
      }
    };
    reader.readAsText(file);
  };
  function bf2RenderSync() {
    var keys = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf("barforge") === 0 || k.indexOf("bf2") === 0)) keys++;
      }
    } catch (e) {}
    return b2ViewHead("PROGRESS SYNC", "Your progress, on both devices",
      "BarForge runs entirely on your device — there is no account and no server holding your progress, which is why progress made on your phone does not appear on your computer by itself. This page moves it: export a small file here, open this same page on the other device, and import the file there. The file never touches a server — carry it by email, Messages, or your cloud drive.") +
      '<div class="card"><div class="eyebrow">ON THIS DEVICE</div>' +
      '<div style="font-family:var(--font-serif); font-size:19px; font-weight:600; margin-top:4px;">' + keys + ' progress records stored</div>' +
      '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:6px;">That includes completed cases, test answers, missed questions, flashcards scheduling, notes, drafts, and settings — everything BarForge remembers.</p>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px;">' +
      '<button class="btn btn-primary" onclick="bf2SyncExport()">Export my progress (download file)</button>' +
      '<label class="btn" style="cursor:pointer;">Import a progress file<input type="file" accept=".json,application/json" style="display:none;" onchange="bf2SyncImportFile(this)"></label></div>' +
      '<p id="bf2-sync-status" style="font-size:13px; margin-top:12px; line-height:1.6;"></p></div>' +
      '<div class="card"><div class="eyebrow">HOW TO USE IT</div>' +
      '<ul style="margin-top:8px; padding-left:16px; font-size:13.5px; color:var(--text-secondary); line-height:1.7; display:flex; flex-direction:column; gap:5px;">' +
      '<li>On the device with your newest progress, tap <strong>Export</strong>.</li>' +
      '<li>Send the downloaded <strong>barforge-progress.json</strong> file to your other device.</li>' +
      '<li>On that device, open this page and tap <strong>Import</strong>, choose the file, and the app reloads with your progress in place.</li>' +
      '<li>Importing replaces the matching records on that device with the file\'s newer copy — export from the device you studied on most recently.</li></ul></div>';
  }

  /* ==========================================================================
     23. CROSS-LECTURE LINKS — resolved by doctrine at render time: each
     link names a doctrine on this chapter and the chapter, in another
     subject, where the same doctrine does its other job. Links whose
     target chapter cannot be found simply do not render.
     ========================================================================== */
  var CROSSLINKS = [
    { fromSid: "crim", fromRe: /miranda|counsel/i, toSid: "evidence", toRe: /confrontation|crawford/i, text: "A confession that survives Miranda still faces the Confrontation Clause when a co-defendant's statement is involved — the Bruton problem lives in Evidence." },
    { fromSid: "crim", fromRe: /miranda|counsel/i, toSid: "conlaw", toRe: /incorporation|bill of rights|fourteenth/i, text: "Miranda binds the states only because the Bill of Rights was incorporated through the Fourteenth Amendment — the doctrine is mapped in Constitutional Law." },
    { fromSid: "crim", fromRe: /double jeopardy/i, toSid: "civpro", toRe: /preclusion/i, text: "Double jeopardy is criminal law's preclusion doctrine. Its civil twin — claim and issue preclusion — is worked through in Civil Procedure." },
    { fromSid: "crim", fromRe: /search|fourth amendment/i, toSid: "conlaw", toRe: /incorporation|bill of rights|fourteenth/i, text: "The Fourth Amendment restrains your state police only via Fourteenth Amendment incorporation (Wolf; Mapp) — see Constitutional Law." },
    { fromSid: "crim", fromRe: /theft|larceny/i, toSid: "torts", toRe: /conversion|intentional/i, text: "Embezzlement's civil twin is the tort of conversion — the same wrongful dominion over another's property, sued for damages instead of prosecuted." },
    { fromSid: "crim", fromRe: /defenses|self-defense/i, toSid: "torts", toRe: /intentional|defense/i, text: "Self-defense does double duty: a justification that defeats a battery charge and the same privilege that defeats a battery suit in Torts." },
    { fromSid: "crim", fromRe: /sentencing|apprendi/i, toSid: "conlaw", toRe: /jury|punishment|eighth/i, text: "Apprendi is the Sixth Amendment jury right doing sentencing work — the jury-trial and cruel-and-unusual lines are developed in Constitutional Law." },
    { fromSid: "crim", fromRe: /identification/i, toSid: "evidence", toRe: /identification|witness/i, text: "Pretrial identification procedure is criminal procedure; how identification testimony is attacked and rehabilitated at trial is Evidence." },
    { fromSid: "torts", toRe2: null, fromRe: /negligence/i, toSid: "crim", toRe: /liability|mens rea/i, text: "Negligence is the floor of both systems: the breach standard in Torts and the lowest mens rea in Criminal Law — compare how 'reasonable person' works in each." },
    { fromSid: "torts", fromRe: /products|strict liability/i, toSid: "contracts", toRe: /warranty|sale of goods|ucc/i, text: "Implied warranty is products liability's contract twin — the same defective product, attacked through the UCC instead of strict liability." },
    { fromSid: "contracts", fromRe: /fraud|misrepresentation/i, toSid: "torts", toRe: /fraud|misrepresentation|economic/i, text: "The lie that rescinds a contract in Contracts is the same lie that, with scienter and justifiable reliance, makes out the tort of deceit in Torts." },
    { fromSid: "contracts", fromRe: /statute of frauds/i, toSid: "property", toRe: /recording|deed|title/i, text: "Writing requirements run in pairs: the Statute of Frauds demands a writing for the land contract; the recording acts demand one for the deed — see Real Property." },
    { fromSid: "civpro", fromRe: /personal jurisdiction/i, toSid: "conlaw", toRe: /due process/i, text: "Minimum contacts IS due process — the Fourteenth Amendment supplies the whole doctrine; Constitutional Law works the same clause for procedures." },
    { fromSid: "civpro", fromRe: /erie/i, toSid: "conlaw", toRe: /federalism|tenth|structure/i, text: "Erie is federalism with a docket: the horizontal allocation of lawmaking power it polices is mapped in Constitutional Law." },
    { fromSid: "civpro", fromRe: /preclusion/i, toSid: "crim", toRe: /double jeopardy/i, text: "Claim preclusion's criminal cousin is double jeopardy — same instinct (one fair chance to litigate), stricter rules. See Criminal Law and Procedure." },
    { fromSid: "evidence", fromRe: /hearsay/i, toSid: "crim", toRe: /confrontation|confession/i, text: "Hearsay exceptions admit the statement; the Confrontation Clause can still bar it. The testimonial half of the analysis lives in Criminal Procedure." },
    { fromSid: "evidence", fromRe: /character/i, toSid: "crim", toRe: /defenses|liability/i, text: "The traits a defendant may open under FRE 404 — peacefulness, honesty — are the mirror image of the defenses and elements in Criminal Law." },
    { fromSid: "conlaw", fromRe: /commerce/i, toSid: "contracts", toRe: /ucc|sale of goods/i, text: "The Commerce Clause is the constitutional weather over the UCC's national market in goods — dormant-commerce limits on state commercial law start here." },
    { fromSid: "property", fromRe: /future interests|perpetuities/i, toSid: "family", toRe: /estate|trust|will/i, text: "Remainders and executory interests are the machinery inside wills and trusts — Family Law puts them to work at death and divorce." },
    { fromSid: "busassoc", fromRe: /agency/i, toSid: "contracts", toRe: /agency|third/i, text: "Agency is the shared root: it decides when a principal is bound in Contracts and when a corporation acts at all in Business Associations." },
    { fromSid: "busassoc", fromRe: /fiduciary|loyalty|care/i, toSid: "property", toRe: /trust/i, text: "The director's duty of loyalty is trust law wearing a suit — the fiduciary standards were built for trustees first." },
    { fromSid: "family", fromRe: /jurisdiction|divorce/i, toSid: "civpro", toRe: /personal jurisdiction/i, text: "Divisible divorce — status without support — is personal-jurisdiction doctrine in family dress: domicile for the status, minimum contacts for the money." },
    { fromSid: "crim", fromRe: /electronic|carpenter|cell/i, toSid: "conlaw", toRe: /privacy|fourteenth/i, text: "Carpenter's digital-privacy reasoning grows out of the substantive-due-process privacy line traced in Constitutional Law." },
    { fromSid: "contracts", fromRe: /damages|remedies/i, toSid: "torts", toRe: /damages|remedies/i, text: "Expectation vs. compensation: contract damages protect the bargain, tort damages restore the status quo — the two measures are contrasted in Torts." }
  ];
  function bf2CrossLinksFor(subj, ch) {
    var out = [];
    CROSSLINKS.forEach(function (L) {
      if (L.fromSid !== subj.id) return;
      if (!L.fromRe.test(ch.title)) return;
      var target = b2Subject(L.toSid);
      if (!target) return;
      for (var i = 0; i < target.chapters.length; i++) {
        if (L.toRe.test(target.chapters[i].title)) {
          out.push({ target: target, idx: i, ch: target.chapters[i], text: L.text });
          break;
        }
      }
    });
    return out;
  }
  window.bf2JumpLink = function (sid, idx) { openSubject(sid, idx, "resources"); };
  window.bf2OpenResources = function () { openSubject(STATE.currentSubjectId, STATE.currentChapterIndex, "resources"); };

  /* ==========================================================================
     16 + 21 + 23. RESOURCES TAB INJECTIONS — personal notes (saved per
     chapter in this browser), a one-page printable rule sheet, and the
     cross-lecture links card, appended to the existing Resources render.
     ========================================================================== */
  var NOTES_KEY = "bf2-notes-v1";
  var BF2_NOTES = b2Get(NOTES_KEY, {});
  window.bf2NoteSave = function (key, el) { BF2_NOTES[key] = el.value; b2Set(NOTES_KEY, BF2_NOTES); };
  window.bf2PrintRuleSheet = function () {
    var subj = getCurrentSubject();
    var ch = getCurrentChapter();
    if (!subj || !ch || !ch.resources) return;
    var strip = function (html) { var d = document.createElement("div"); d.innerHTML = String(html || ""); return d.textContent || ""; };
    var w = window.open("", "_blank");
    if (!w) return;
    var body =
      "<h1>" + b2Esc(subj.name) + " — Chapter " + ch.num + ": " + b2Esc(ch.title) + "</h1>" +
      "<h2>The idea in plain English</h2><p>" + b2Esc(strip(ch.resources.plainEnglish)) + "</p>" +
      "<h2>Rules + exceptions</h2><p style='white-space:pre-line'>" + b2Esc(strip(ch.resources.rulesExceptions)) + "</p>" +
      "<h2>Landmark cases</h2><p style='white-space:pre-line'>" + b2Esc(strip(ch.resources.landmarkCases)) + "</p>" +
      "<h2>New York distinction</h2><p>" + b2Esc(strip(ch.nyNote || "")) + "</p>" +
      "<p class='foot'>BarForge rule sheet · " + b2Esc(subj.name) + " Ch. " + ch.num + " · Print or save as PDF from your browser's print dialog.</p>";
    w.document.write("<!DOCTYPE html><html><head><title>Rule Sheet — " + b2Esc(ch.title) + "</title><style>" +
      "body{font-family:Georgia,serif;color:#1a1a1a;margin:36px;line-height:1.5;font-size:12.5px}h1{font-size:19px;margin-bottom:4px}h2{font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin:16px 0 5px;border-bottom:1px solid #999;padding-bottom:3px}p{margin:0 0 8px}.foot{margin-top:20px;font-size:11px;color:#666}" +
      "</style></head><body>" + body + "<script>window.onload=function(){window.print();};<\/script></body></html>");
    w.document.close();
  };
  var __b2OrigRes = window.renderTab2Resources;
  window.renderTab2Resources = function (subj, ch) {
    var html = __b2OrigRes(subj, ch);
    if (!ch.hasOwnResources) return html;
    var noteKey = subj.id + ":" + ch.num;
    var links = bf2CrossLinksFor(subj, ch);
    var linksHtml = "";
    if (links.length) {
      linksHtml = '<div class="card"><div class="eyebrow">CROSS-LECTURE LINKS · THIS DOCTRINE ALSO LIVES IN</div>' +
        links.map(function (L) {
          return '<div class="bf-task-row"><div style="flex:1; min-width:0;"><div style="font-weight:600; font-size:13.5px;">' + b2Esc(L.target.name) + ' Ch. ' + (L.ch.num || "") + ' — ' + b2Esc(L.ch.title) + '</div>' +
            '<div style="font-size:12.5px; color:var(--text-secondary); line-height:1.55; margin-top:2px;">' + b2Esc(L.text) + '</div></div>' +
            '<button class="btn btn-sm" style="flex-shrink:0;" onclick="bf2JumpLink(\'' + L.target.id + '\', ' + L.idx + ')">Jump there →</button></div>';
        }).join("") + '</div>';
    }
    html +=
      '<div class="card"><div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">' +
      '<div class="eyebrow">PRINTABLE RULE SHEET</div>' +
      '<button class="btn btn-sm" onclick="bf2PrintRuleSheet()">Print / save this chapter\'s one-page rule sheet</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-secondary); margin-top:6px; line-height:1.6;">One page: the plain-English idea, the rules and exceptions, the landmark cases, and the New York distinction — the whole chapter on a single sheet for the binder or the train.</p></div>' +
      linksHtml +
      '<div class="card"><div class="eyebrow">MY NOTES ON THIS LECTURE</div>' +
      '<textarea class="bf2-textarea" rows="6" placeholder="Your own notes on ' + b2Esc(ch.title) + ' — saved in this browser as you type…" oninput="bf2NoteSave(\'' + noteKey + '\', this)">' + b2Esc(BF2_NOTES[noteKey] || "") + '</textarea>' +
      '<div style="font-size:12px; color:var(--text-muted); margin-top:6px;">Saved on this device. Use Progress Sync (Focus &amp; Drills) to carry your notes to your other device.</div></div>';
    return html;
  };

  /* ==========================================================================
     4. CASE BRIEF AUDIO + CRIM BRIEFS SECTION — the Cases tab for Criminal
     Law gains the full brief-collection section (as Civil Procedure
     has), and every collection brief everywhere gains a Listen button that
     reads the brief aloud with the device voice (the same engine as the
     Resources listen mode), for briefs with no recorded audio link.
     ========================================================================== */
  var __b2OrigCases = window.renderTab3Cases;
  window.renderTab3Cases = function (subj, ch) {
    var html = __b2OrigCases(subj, ch);
    if (subj.id === "crim" && window.__subjectBriefsSection) {
      html += '<div class="card"><div class="eyebrow">ASSIGNED 8-PART CASE BRIEFS · CRIMINAL LAW AND PROCEDURE</div>' +
        '<h2 class="serif-h2" style="margin-top:6px;">All ' + (bfCaseTotals().per["Criminal Law"] || { n: 0 }).n + ' Criminal Law and Procedure cases — 8-part briefs</h2>' +
        '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:8px;">Every assigned case in this subject has a full 8-part brief in the Erie format — Facts, Procedural History, Issue, Holding, Reasoning, Rule of Law, Disposition, and Significance. ' + (bfCaseTotals().per["Criminal Law"] || { n: 0, audio: 0 }).audio + ' of the ' + (bfCaseTotals().per["Criminal Law"] || { n: 0 }).n + ' are linked to their @OwlOrderCaseFiles audio brief. The full list stays closed until you open it with the button below; open any brief and use its Listen button to hear it read aloud.</p>' +
        '<button type="button" class="btn btn-primary" style="margin-top:12px;" aria-expanded="false" onclick="bfToggleSubjectCases(this)">ACCESS ALL CRIMINAL LAW CASES</button>' +
        '<div class="bf-full-cases" hidden style="margin-top:12px;">' + window.__subjectBriefsSection("Criminal Law") + '</div></div>';
    }
    return html;
  };
  var BF2_LISTEN = { el: null };
  function bf2ListenStop() {
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
    if (BF2_LISTEN.el) { BF2_LISTEN.el.textContent = "▶ Listen to this brief"; BF2_LISTEN.el = null; }
  }
  function bf2AttachListenButtons() {
    var briefs = document.querySelectorAll("#main-center-container .collection-brief");
    briefs.forEach(function (det) {
      if (det.getAttribute("data-bf2-listen")) return;
      det.setAttribute("data-bf2-listen", "1");
      var btn = document.createElement("button");
      btn.className = "btn btn-sm bf2-listen-btn";
      btn.type = "button";
      btn.textContent = "▶ Listen to this brief";
      btn.style.margin = "8px 0 4px";
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        if (!("speechSynthesis" in window)) { btn.textContent = "Read-aloud is not available in this browser view"; return; }
        if (BF2_LISTEN.el === btn) { bf2ListenStop(); return; }
        bf2ListenStop();
        var text = (det.textContent || "").replace(/Listen to this brief/g, "").replace(/\s+/g, " ").trim();
        if (!text) return;
        det.setAttribute("data-no-autoplay", "1");
        det.open = true;
        var u = new SpeechSynthesisUtterance(text.slice(0, 3200));
        var voices = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.indexOf("en") === 0; });
        if (voices.length) u.voice = voices[0];
        u.onend = function () { if (BF2_LISTEN.el === btn) { btn.textContent = "▶ Listen to this brief"; BF2_LISTEN.el = null; } };
        u.onerror = u.onend;
        BF2_LISTEN.el = btn;
        btn.textContent = "■ Stop listening";
        speechSynthesis.speak(u);
      });
      var summary = det.querySelector("summary");
      if (summary && summary.nextSibling) det.insertBefore(btn, summary.nextSibling);
      else det.appendChild(btn);
    });
  }

  /* ==========================================================================
     6. POMODORO TIMER — a card in the right sidebar: 25-minute focus
     blocks, 5-minute breaks, cycle counter. The timer state lives in this
     layer, so navigation and re-renders never reset it.
     ========================================================================== */
  var BF2_POMO = { mode: "focus", running: false, endsAt: 0, leftWhenPaused: 25 * 60, cycles: 0 };
  function bf2PomoFmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ":" + (s < 10 ? "0" : "") + s; }
  function bf2PomoRender() {
    var timeEl = document.getElementById("bf2-pomo-time");
    if (!timeEl) return;
    var left = BF2_POMO.running ? Math.max(0, Math.round((BF2_POMO.endsAt - Date.now()) / 1000)) : BF2_POMO.leftWhenPaused;
    timeEl.textContent = bf2PomoFmt(left);
    var modeEl = document.getElementById("bf2-pomo-mode");
    if (modeEl) modeEl.textContent = BF2_POMO.mode === "focus" ? "FOCUS" : "BREAK";
    var cycEl = document.getElementById("bf2-pomo-cycles");
    if (cycEl) cycEl.textContent = BF2_POMO.cycles + " cycle" + (BF2_POMO.cycles === 1 ? "" : "s") + " done";
    var startBtn = document.getElementById("bf2-pomo-start");
    if (startBtn) startBtn.textContent = BF2_POMO.running ? "Pause" : (BF2_POMO.leftWhenPaused < (BF2_POMO.mode === "focus" ? 1500 : 300) ? "Resume" : "Start");
  }
  window.bf2PomoToggle = function () {
    if (BF2_POMO.running) {
      BF2_POMO.leftWhenPaused = Math.max(0, Math.round((BF2_POMO.endsAt - Date.now()) / 1000));
      BF2_POMO.running = false;
    } else {
      BF2_POMO.endsAt = Date.now() + BF2_POMO.leftWhenPaused * 1000;
      BF2_POMO.running = true;
    }
    bf2PomoRender();
  };
  window.bf2PomoReset = function () {
    BF2_POMO.mode = "focus";
    BF2_POMO.running = false;
    BF2_POMO.leftWhenPaused = 25 * 60;
    bf2PomoRender();
  };
  window.bf2PomoSkip = function () {
    BF2_POMO.running = false;
    if (BF2_POMO.mode === "focus") { BF2_POMO.mode = "break"; BF2_POMO.leftWhenPaused = 5 * 60; BF2_POMO.cycles++; }
    else { BF2_POMO.mode = "focus"; BF2_POMO.leftWhenPaused = 25 * 60; }
    bf2PomoRender();
  };
  setInterval(function () {
    if (!BF2_POMO.running) return;
    if (Date.now() >= BF2_POMO.endsAt) {
      if (BF2_POMO.mode === "focus") { BF2_POMO.mode = "break"; BF2_POMO.leftWhenPaused = 5 * 60; BF2_POMO.cycles++; }
      else { BF2_POMO.mode = "focus"; BF2_POMO.leftWhenPaused = 25 * 60; }
      BF2_POMO.endsAt = Date.now() + BF2_POMO.leftWhenPaused * 1000;
    }
    bf2PomoRender();
  }, 500);
  function bf2InitPomodoro() {
    // The Pomodoro card lives in the right sidebar's flow (index.html), so it
    // never overlays another control; this layer only wires its buttons and
    // clock. bf2PomoRender() no-ops safely if the card is absent.
    bf2PomoRender();
  }

  /* ==========================================================================
     Navigation + render integration.
     ========================================================================== */
  var BF2_VIEWS = { essays: 1, spot: 1, rulecards: 1, quiz: 1, rapid: 1, hardest: 1, nypractice: 1, traps: 1, mpt: 1, glossary: 1, sync: 1 };
  window.bfGo2 = function (view) {
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf2RenderView(view) {
    if (view === "essays") return bf2RenderEssays();
    if (view === "spot") return bf2RenderSpot();
    if (view === "rulecards") return bf2RenderRulecards();
    if (view === "quiz") return bf2RenderQuiz();
    if (view === "rapid") return bf2RenderRapid();
    if (view === "hardest") return bf2RenderHardest();
    if (view === "nypractice") return bf2RenderNy();
    if (view === "traps") return bf2RenderTraps();
    if (view === "mpt") return bf2RenderMpt();
    if (view === "glossary") return bf2RenderGlossary();
    if (view === "sync") return bf2RenderSync();
    return "";
  }
  function bf2UpdateNav() {
    Object.keys(BF2_VIEWS).forEach(function (v) {
      var b = document.getElementById("desk2-" + v);
      if (b) b.classList.toggle("active", STATE.deskView === v);
    });
  }
  var __b2OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    bf2ListenStop();
    __b2OrigRenderAll();
    if (BF2_VIEWS[STATE.deskView]) {
      var main = b2Main();
      if (main) main.innerHTML = bf2RenderView(STATE.deskView);
    }
    bf2AttachListenButtons();
    bf2UpdateNav();
  };

  bf2InitPomodoro();
})();
