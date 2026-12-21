// ============================================================
// BARFORGE — QBANK · GRADER · PLANNER LAYER (features14.js)
// The Themis/GOAT study-tool wave, purely additive (bfGo14 views):
//  1. Custom QBank — build a quiz by subject + subtopic in Timed,
//     Untimed, or Tutor mode from the app's real question banks
//     (the hand-written per-subject test banks, the per-lecture
//     question engine, and the hand-written multi-select set below).
//     Every question shows its expert rationale after answering.
//     Multi-select questions (4 or 6 options, pick exactly the
//     correct ones) are scored with partial credit.
//  2. QBank -> flashcard pipeline — one click turns any missed
//     question into a custom flashcard (question, correct answer,
//     rationale, your notes and tags), organized in a drag-and-drop
//     notebook with collections. Saved in this browser.
//  3. NextGen QSets & Skills Snapshots — the simulator's own 25
//     distinct integrated question sets (window.SIM_IQS), presented
//     in an exam-style two-pane interface; nothing duplicated or
//     invented. Plus bite-size Skills Snapshot tip cards.
//  4. Rubric Essay Grader — rubric + model-answer comparison
//     against the official calls and the published sample answers
//     in the essay archive. NOT automatic AI grading of free text,
//     and labeled that way in the app.
//  5. Adaptive Planner & Calendar — re-plans from this browser's
//     real local activity (barforge-qstats-v1, barforge-missed-v1,
//     barforge-activity-v1, and this layer's own quiz log). No
//     server, no sync between devices — labeled that way in the app.
// Nothing existing is changed or removed.
// ============================================================
(function () {
  "use strict";

  /* ---------------- helpers (same conventions as features13) ---------------- */
  function b14Get(k, fb) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } }
  function b14Set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function main() { return document.getElementById("main-center-container"); }
  function head(t, sub) { return '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">' + esc(t) + '</div>' + (sub ? '<div style="opacity:.78;font-size:13px;margin-top:3px;line-height:1.55;">' + sub + '</div>' : '') + '</div>'; }
  function card(inner) { return '<div class="bf14-card">' + inner + '</div>'; }
  function btn(label, fn, extra) { return '<button onclick="' + fn + '" class="bf14-btn"' + (extra ? ' style="' + extra + '"' : '') + '>' + esc(label) + '</button>'; }
  function toast(msg) { if (window.b12Toast) { window.b12Toast(msg); return; } var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:10px;z-index:100060;font-size:14px;max-width:92vw;text-align:center;"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
  function dayKey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function todayKey() { return dayKey(new Date()); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function letters(i) { return "ABCDEF"[i] || "?"; }
  var S14 = { view: "qbank14", timer: null, quiz: null, qs: null, grade: null };
  function stopT() { if (S14.timer) { clearInterval(S14.timer); S14.timer = null; } }

  var SUBJ_IDS = ["civpro", "contracts", "torts", "crim", "evidence", "conlaw", "busassoc", "property", "family"];
  function subjName(id) { try { return QB_SUBJECT_NAMES[id] || id; } catch (e) { return id; } }
  function subjectsData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }

  /* ==========================================================================
     HAND-WRITTEN MULTI-SELECT QUESTIONS (feature 1)
     Each one is individually written: a unique fact pattern, a unique set of
     options, and a rationale that works through every option. "n" is how many
     options must be picked; scoring gives partial credit.
     ========================================================================== */
  var MULTI14 = [
    /* ---------------- CIVIL PROCEDURE ---------------- */
    { sid: "civpro", topic: "Personal Jurisdiction — Stream of Commerce", n: 3,
      stem: "Buckeye Valve Co., an Ohio manufacturer, sells industrial valves only to a national distributor, knowing the distributor resells nationwide and that about 400 Buckeye valves a year reach New York. A Buckeye valve installed in a Rochester food plant bursts and injures a line worker, who sues Buckeye in New York state court. Buckeye has no New York office, employees, or bank accounts, and has never advertised in New York. Which THREE statements about personal jurisdiction are correct?",
      options: [
        "Specific jurisdiction can rest on Buckeye's purposeful direction of its product into New York through a distribution channel it knew served the New York market, if the claim arises out of that activity",
        "General jurisdiction exists because Buckeye's nationwide sales make it 'at home' in every state where its products are sold",
        "The plaintiff's injury in New York, standing alone, satisfies due process even without any conduct by Buckeye aimed at New York",
        "Under the stream-of-commerce theory accepted by a plurality in J. McIntyre Machinery, mere foreseeability that a product might reach New York is not enough — the defendant must have targeted New York",
        "Buckeye consented to New York jurisdiction by selling a product that it knew could cause injury somewhere in the United States",
        "New York's long-arm statute must independently reach Buckeye's conduct; satisfying due process alone does not create jurisdiction"
      ],
      correct: [0, 3, 5],
      expl: "Correct: A, D, F. (A) Specific jurisdiction turns on the defendant's own suit-related contacts with the forum; deliberately using a distributor as the conduit into a market the defendant knows it serves is purposeful direction, and this claim arises directly out of a valve sold into that stream. (D) In J. McIntyre Machinery v. Nicastro, the plurality rejected pure foreseeability: placing goods into commerce, even hoping they reach the forum, is not purposeful availment unless the defendant targeted the forum state itself. (F) Jurisdiction is always a two-step inquiry — a state long-arm statute (here CPLR 302) must first authorize it, and only then does the due-process analysis matter. Why the others fail — B: general jurisdiction requires affiliations so continuous and systematic that the corporation is essentially at home (Daimler; Goodyear) — incorporation and principal place of business, not mere product sales. C: the plaintiff's unilateral presence and injury cannot substitute for the defendant's forum contacts (Walden v. Fiore: the minimum-contacts analysis looks to the defendant's contacts with the forum itself). E: selling a product nationally is not consent; consent requires a knowing, voluntary submission such as a forum-selection clause or statutory registration scheme of the Mallory type, neither present here." },
    { sid: "civpro", topic: "Removal & Supplemental Jurisdiction", n: 2,
      stem: "A Texas citizen sues a Louisiana citizen in Texas state court for breach of contract, seeking $90,000. The defendant counterclaims under a federal statute for $20,000. The plaintiff then amends to add a state-law fraud claim against a second defendant who is also a Texas citizen, arising from the same transaction. The original defendant removes the case to federal court 20 days after being served. Which TWO statements are correct?",
      options: [
        "Removal is proper because the defendant's federal counterclaim creates federal-question jurisdiction under the well-pleaded complaint rule",
        "Removal is proper because complete diversity existed between the original parties and the amount in controversy exceeds $75,000, and the removal was timely",
        "The added fraud claim against the Texas co-citizen destroys the court's jurisdiction over the entire case and requires remand of everything",
        "Under 28 U.S.C. § 1367, the court may exercise supplemental jurisdiction over the fraud claim, but § 1367(b) and the joinder of a diversity-destroying defendant give the court discretion to remand or sever under § 1447(e)"
      ],
      correct: [1, 3],
      expl: "Correct: B, D. (B) Diversity is judged on the plaintiff's well-pleaded complaint at the time of removal: Texas plaintiff against Louisiana defendant is completely diverse, $90,000 exceeds $75,000, and removal within 30 days of service is timely under § 1446(b). (D) The fraud claim shares a common nucleus of operative fact, so § 1367(a) reaches it; but because the plaintiff joined a non-diverse defendant after removal, § 1447(e) lets the court either deny joinder or permit it and remand — and § 1367(b) withholds supplemental jurisdiction over claims by plaintiffs against parties joined under Rule 20 in diversity-only cases. Why the others fail — A: a federal counterclaim never creates § 1331 jurisdiction; under the well-pleaded complaint rule (Mottley; Holmes Group v. Vornado), only the plaintiff's own claims count, and a defendant cannot manufacture removal from its own counterclaim. C: the later joinder does not retroactively destroy the jurisdiction that properly attached at removal; the statute gives the court the § 1447(e) choice rather than automatic total remand." },
    /* ---------------- CONTRACTS ---------------- */
    { sid: "contracts", topic: "Battle of the Forms — UCC 2-207", n: 3,
      stem: "A Buffalo bakery chain (buyer) sends a purchase order to a mill (seller) for 500 sacks of flour at $32 a sack, silent on dispute resolution and warranties. The mill's signed acknowledgment, on its standard form, accepts the quantity and price but adds (i) a clause requiring arbitration in Chicago, (ii) a clause disclaiming the implied warranty of merchantability, and (iii) a clause requiring the buyer to inspect and reject within 48 hours of delivery. Both parties are merchants. The mill ships; the bakery accepts and pays. Which THREE statements are correct?",
      options: [
        "A contract was formed on the exchanged terms even though the acknowledgment added terms, because it was a definite and seasonable expression of acceptance not expressly made conditional on the buyer's assent",
        "The arbitration clause enters the contract automatically because both parties are merchants",
        "The warranty disclaimer does not enter the contract, because disclaiming the implied warranty of merchantability materially alters the deal under 2-207(2)(b)",
        "The 48-hour inspection clause enters the contract only if it does not materially alter the deal; a drastic shortening of the ordinary inspection and rejection period is the classic example of a material alteration",
        "Because the forms differ, there is no contract at all and the mill's shipment was a counteroffer the bakery rejected by paying",
        "If no contract had been formed by the writings, the parties' conduct in shipping, accepting, and paying would form a contract under 2-207(3) consisting of the terms on which the writings agree plus UCC gap-fillers"
      ],
      correct: [0, 2, 5],
      expl: "Correct: A, C, F. (A) Section 2-207(1): a definite and seasonable expression of acceptance operates as an acceptance even with additional or different terms, unless expressly conditional — the acknowledgment here was not. (C) Between merchants, additional terms enter under 2-207(2) unless they materially alter the contract; the Official Comments list a disclaimer of the implied warranty of merchantability as a material alteration, so it stays out. (F) Section 2-207(3) is the conduct fallback: if the writings fail, performance still forms a contract on the agreed terms plus the Code's supplementary terms. Why the others fail — B: arbitration clauses are the textbook close case, and the majority treats a forced-arbitration clause as a material alteration (it waives the jury-trial and forum rights the offeror expected); nothing 'automatically' enters under 2-207(2) — each term faces the material-alteration test. D misstates its own clause: the 48-hour limit is not a safe 'only if not material' case — drastically curtailing the buyer's customary inspection/rejection window is given in the Comments as an unreasonable surprise and material alteration, so it does not enter. E: 2-207 abolished the mirror-image rule for goods; differing forms do not defeat formation, and payment was performance, not rejection." },
    { sid: "contracts", topic: "Parol Evidence & Integration", n: 2,
      stem: "Two experienced software firms sign a detailed, 14-page license agreement containing a merger clause stating it is 'the complete and exclusive statement of the parties' agreement.' Before signing, the licensor's sales director had orally promised free on-site training for the licensee's staff. The signed writing says nothing about training and prices only the license and support hotline. When the licensor refuses to provide free training, the licensee sues, offering the oral promise. Which TWO statements are correct?",
      options: [
        "The oral promise is admissible because it does not contradict any express term of the writing",
        "If the court finds the writing completely integrated, the oral promise — a prior consistent additional term — is barred by the parol evidence rule",
        "The merger clause conclusively establishes complete integration in every court, ending the inquiry",
        "Evidence of the oral promise may still be admitted to prove a condition precedent to the writing's effectiveness, fraud, or a subsequent oral modification (subject to any no-oral-modification clause and the Statute of Frauds)"
      ],
      correct: [1, 3],
      expl: "Correct: B, D. (B) Under Restatement (Second) § 213 and UCC 2-202, a completely integrated agreement discharges prior agreements within its scope; a prior oral term — even a consistent one — cannot be added to a complete integration. The detailed writing between sophisticated firms, with a merger clause and a priced support term covering a related service, strongly supports complete integration as to services. (D) The parol evidence rule never bars evidence offered for purposes outside its logic: conditions precedent to effectiveness (Restatement § 217), fraud or other invalidating causes, interpretation of ambiguity, and subsequent agreements are all outside the bar (a subsequent modification may separately face a no-oral-modification clause or the Statute of Frauds). Why the others fail — A: consistency is not enough; consistent additional terms survive only a partial integration. Against a complete integration they are excluded precisely because the parties made the writing exclusive. C: a merger clause is strong evidence of complete integration but not conclusive everywhere — courts still examine the writing's detail, the parties' sophistication, and whether the omitted term is one that would naturally be made separately (the Mitchell / Masterson line of analysis); 'every court' overstates it." },
    /* ---------------- TORTS ---------------- */
    { sid: "torts", topic: "Comparative Fault & Joint Liability", n: 3,
      stem: "At a Syracuse intersection, Driver One runs a red light and Driver Two, traveling 15 mph over the limit, collides with One's car. A passenger in Two's car is badly hurt. The jury finds total damages of $400,000 and apportions fault: One 60%, Two 30%, and the passenger 10% for riding with a driver she knew had been drinking. The jurisdiction follows pure comparative fault and has abolished joint and several liability for noneconomic damages but retained it for economic damages; the passenger's damages are $250,000 economic and $150,000 noneconomic. Which THREE statements are correct?",
      options: [
        "The passenger's recovery is reduced by her 10% share of fault under pure comparative fault, but she is not barred from recovering",
        "The passenger may recover the full $250,000 in economic damages from Driver One alone, because joint and several liability was retained for economic damages",
        "The passenger may recover the full $150,000 in noneconomic damages from Driver One alone",
        "The passenger cannot recover anything from Driver Two, her own driver, because a passenger's claim against her host driver is barred unless the driver was grossly negligent",
        "Because the passenger's fault (10%) is less than each defendant's, the modified-comparative-fault bar at 50% is what saves her claim",
        "Driver One, if he pays more than his share of the economic damages, has a contribution claim against Driver Two for Two's proportionate share"
      ],
      correct: [0, 1, 5],
      expl: "Correct: A, B, F. (A) Pure comparative fault (the New York CPLR 1411 model) reduces recovery by the plaintiff's percentage and never bars it — the 10% comes off the top of each category. (B) Where joint and several liability survives for economic loss, the plaintiff may collect the entire (fault-reduced) economic award from any one tortfeasor; the paying defendant's remedy is contribution, not a defense against the plaintiff. (F) Contribution apportions the common liability by relative culpability, so One can recover Two's 30% share of what One paid beyond his own share. Why the others fail — C: noneconomic damages here are several-only, so from One the passenger can collect only One's 60% share of the (reduced) noneconomic award. D: there is no guest-statute or host-driver bar on these facts — a passenger may sue her own driver on ordinary negligence, and the jury's 30% allocation to Two is exactly that liability. E: there is no 50% bar in a pure comparative fault jurisdiction — importing the modified rule misstates the system the problem specifies." },
    { sid: "torts", topic: "Defamation — Privileges & Fault", n: 2,
      stem: "At a tenants' association meeting, a landlord tells the assembled tenants that the building's superintendent 'was fired from his last job for stealing rent money.' The landlord honestly but wrongly believed this, having misread a reference letter. The superintendent, a private individual, sues for defamation. Which TWO statements are correct?",
      options: [
        "The landlord is protected by an absolute privilege because the statement was made at a meeting",
        "A common-interest qualified privilege may apply to a good-faith statement on a matter of common concern to the audience, but it is lost if the statement was made with actual malice or went beyond the scope of the common interest",
        "Because the superintendent is a private figure and the statement concerns a matter of private concern, he need not prove actual malice; negligence as to falsity is enough, and presumed damages may be available",
        "The statement is pure opinion and therefore cannot be defamatory as a matter of law"
      ],
      correct: [1, 2],
      expl: "Correct: B, C. (B) Communications between persons sharing a common interest — a landlord and tenants discussing the superintendent who handles their building — carry a qualified (conditional) privilege when made in good faith and within the scope of that interest; spite, knowledge of falsity, or reckless disregard defeats it. (C) Under Gertz v. Robert Welch and Dun & Bradstreet v. Greenmoss Builders, a private-figure plaintiff speaking on a matter of private concern need prove only negligence as to falsity, and presumed and punitive damages do not require the New York Times actual-malice showing. Why the others fail — A: absolute privilege is narrow (legislative and judicial proceedings, high executive communications); a tenants' meeting is none of these. D: 'fired for stealing' implies provably false facts about criminal dishonesty in one's trade; under Milkovich v. Lorain Journal, a statement that implies a false and defamatory factual assertion is actionable even if framed casually, and this one asserts a specific, verifiable (and false) fact." },
    /* ---------------- CRIMINAL LAW & PROCEDURE ---------------- */
    { sid: "crim", topic: "Fourth Amendment — Warrant Exceptions", n: 3,
      stem: "Officers lawfully stop a car for a broken taillight. The driver is arrested on an outstanding warrant. Before any inventory of the car, an officer searches the locked glove compartment 'looking for the registration.' In the trunk, which officers open after the car is towed to the station, they find a sawed-off shotgun. Separately, while standing on the public sidewalk, an officer uses a thermal-imaging device on the driver's house and detects heat patterns suggesting grow lamps. Which THREE statements about the searches are correct?",
      options: [
        "The glove-compartment search is valid as a search incident to arrest because the driver was arrested next to the car",
        "The glove-compartment search may be valid under the automobile exception if the officer had probable cause to believe the car contained contraband or evidence of crime",
        "The trunk search is valid as part of a lawful inventory search if the car was lawfully impounded and the search followed standardized department procedures",
        "The thermal imaging of the house is not a search because the officer stood on a public sidewalk",
        "The thermal imaging is a search under Kyllo because it used sense-enhancing technology not in general public use to obtain details of the home's interior that would previously have been unknowable without physical intrusion",
        "Because the driver was arrested, the entire car — passenger compartment and trunk — could automatically be searched incident to arrest under New York v. Belton"
      ],
      correct: [1, 2, 4],
      expl: "Correct: B, C, E. (B) The automobile exception (Carroll; Pennsylvania v. Labron) permits a warrantless search of any part of a readily mobile vehicle — including locked containers — where probable cause supports it; note the facts give no probable cause as to the glove box, so the exception is stated conditionally and the 'looking for registration' search fails without it. (C) Inventory searches of lawfully impounded vehicles are valid when conducted under standardized criteria (Colorado v. Bertine; Florida v. Wells); a station-house trunk search on those terms is the classic example. (E) Kyllo v. United States: obtaining any information about the home's interior that could not otherwise be obtained without physical intrusion, via technology not in general public use, is a search requiring a warrant. Why the others fail — A and F: search incident to arrest reaches only the area within the arrestee's immediate control, and under Arizona v. Gant a vehicle search incident requires that the arrestee be unsecured or that evidence of the crime of arrest be in the car; Belton never authorized the trunk, and an arrest on a warrant supplies no evidence-of-the-crime rationale. D: the officer's lawful vantage point does not matter — Kyllo turned on the technology and the home's special protection, not trespass (contrast the aerial-observation cases, which involved naked-eye observation of curtilage from public airspace)." },
    { sid: "crim", topic: "Miranda — Custody & Interrogation", n: 2,
      stem: "A suspect voluntarily comes to the station at an officer's request, is told at the door 'you're not under arrest and you're free to leave,' and is questioned in an unlocked interview room for 40 minutes. He admits being near the scene. He then stands to go; the officer says, 'Sit down — we know you did it, and you're not leaving until you tell us why,' blocks the doorway, and questions him for another hour without warnings, during which he confesses. Which TWO statements are correct?",
      options: [
        "The first admission must be suppressed because all station-house questioning is custodial",
        "The confession must be suppressed if the suspect was in custody for Miranda purposes during the second hour and was interrogated without warnings",
        "The first admission can be used to impeach the suspect if he testifies inconsistently at trial, even if it had been obtained in violation of Miranda",
        "Whether the suspect was in custody is judged by the officer's uncommunicated belief that the suspect was not free to leave"
      ],
      correct: [1, 2],
      expl: "Correct: B, C. (B) Miranda warnings are required before custodial interrogation. Whatever the first segment was, the second hour — told he could not leave, doorway blocked, accusatory questioning — is custody under the objective totality test (J.D.B. v. North Carolina; Stansbury), and express questioning is interrogation, so the unwarned confession is excluded from the case-in-chief. (C) Under Harris v. New York, a statement obtained in violation of Miranda, if voluntary, may still impeach a testifying defendant — the option's point is preserved even though the first admission here was in fact lawfully obtained. Why the others fail — A: voluntary station-house interviews where a reasonable person would feel free to leave are noncustodial (Oregon v. Mathiason; California v. Beheler) — the 'free to leave' advisement and unlocked room support admissibility of the first admission. D: custody is an objective inquiry based on the circumstances as communicated to the suspect; an officer's private, unspoken view is irrelevant (Stansbury v. California)." },
    /* ---------------- EVIDENCE ---------------- */
    { sid: "evidence", topic: "Hearsay — Exceptions & Exclusions", n: 3,
      stem: "In a robbery trial, the prosecution offers: (1) a bystander's shout, 'He's got a gun — run!', made as the robber brandished the weapon; (2) the victim's statement to police an hour later at the hospital, 'It was the tall man from the corner store who did it,' after the victim had been calmed and was answering a structured interview; (3) a text the defendant sent his sister the night before: 'Tomorrow I finally settle things at the store.' Which THREE statements are correct?",
      options: [
        "The bystander's shout is admissible as a present sense impression or excited utterance because it was made while perceiving the event under its stress, without time for reflective fabrication",
        "The victim's hospital statement qualifies as an excited utterance because it concerns the robbery",
        "The victim's hospital statement, if testimonial, cannot be admitted against the defendant unless the victim testifies or the defendant had a prior opportunity to cross-examine — even if it fits a hearsay exception",
        "The defendant's text is not hearsay when offered against him because it is a statement by an opposing party under FRE 801(d)(2)",
        "The defendant's text is inadmissible hearsay because it was made out of court",
        "The bystander's shout must be excluded because the bystander is unavailable to testify"
      ],
      correct: [0, 2, 3],
      expl: "Correct: A, C, D. (A) FRE 803(1)–(2): a statement describing an event while perceiving it, or made under the stress of a startling event before reflective thought, is excepted regardless of the declarant's availability. (C) The Confrontation Clause is a separate gate: under Crawford v. Washington, a testimonial statement (a structured police interview an hour later, after the emergency ended — Davis v. Washington) is inadmissible against the accused unless the declarant testifies or was previously cross-examined; fitting a hearsay exception does not cure a Crawford problem. (D) An opposing party's own statement offered against that party is defined as not hearsay by FRE 801(d)(2)(A). Why the others fail — B: subject-matter relatedness is not the test; the hour's delay, calm, and structured questioning show the reflective capacity that defeats excited-utterance status (it might be offered for another purpose, but not as an excited utterance). E: repeats the error D corrects — the exclusion for party statements removes the text from the hearsay definition entirely. F: the 803 exceptions expressly do not require unavailability; unavailability is the trigger for the 804 exceptions, a different family." },
    { sid: "evidence", topic: "Character Evidence — FRE 404/405/608/609", n: 2,
      stem: "Charged with assault after a bar fight, the defendant testifies that he is a 'lifelong pacifist who has never raised a hand to anyone.' On cross-examination, the prosecutor asks, 'Isn't it true that in 2019 you punched a coworker at a company picnic?' The defendant denies it. The prosecutor then calls the coworker to testify that the punch happened. Which TWO statements are correct?",
      options: [
        "The defendant opened the door to character evidence by testifying to his own pertinent trait of peacefulness, so the prosecution may rebut with character evidence of its own",
        "The prosecutor's cross-examination question was improper because specific instances of conduct may never be inquired into on cross of a character witness",
        "The coworker's extrinsic testimony about the 2019 punch is inadmissible, because specific instances inquired into on cross-examination under FRE 405(a) may not be proved by extrinsic evidence",
        "The 2019 punch is independently admissible as substantive evidence that the defendant acted in conformity with his violent character on the night charged"
      ],
      correct: [0, 2],
      expl: "Correct: A, C. (A) A criminal defendant may offer evidence of a pertinent character trait (FRE 404(a)(2)(A)); testifying to peacefulness in an assault case does so, and the prosecution may then rebut — including by cross-examining on specific instances. (C) FRE 405(a) permits inquiry into specific instances on cross-examination of a character witness (and the accused testifying to his own trait stands in that position), but the cross-examiner must take the answer: extrinsic proof of the specific act is barred (the Michelson v. United States framework). Why the others fail — B: the opposite of the rule — 405(a) expressly authorizes good-faith inquiry into specific instances on cross; it is extrinsic proof, not inquiry, that is forbidden. D: propensity reasoning is exactly what FRE 404(b)(1) prohibits; a prior bad act cannot be admitted to show action in conformity, and nothing here fits a 404(b)(2) purpose such as identity or plan." },
    /* ---------------- CONSTITUTIONAL LAW ---------------- */
    { sid: "conlaw", topic: "Standing & Justiciability", n: 3,
      stem: "A federal statute gives a $500 bounty to 'any person' who successfully sues a company for specified pollution violations, with the recovery paid to the plaintiff. Separately, a state taxpayer sues a federal agency claiming its grant to a religious school violates the Establishment Clause; a trade association sues claiming a regulation injures its members' businesses; and a voter sues claiming a statute injures 'all citizens' by weakening environmental enforcement generally. Which THREE statements are correct?",
      options: [
        "The bounty plaintiff has standing because Congress may create a statutory right whose invasion, plus the assigned claim, supplies a concrete injury under the qui tam / assignment theory sustained in Vermont Agency v. Stevens",
        "The state taxpayer has taxpayer standing under Flast v. Cohen because the grant is a congressional exercise of the taxing and spending power alleged to violate a specific constitutional limitation on that power",
        "The trade association can never sue on behalf of its members",
        "The voter's generalized grievance about enforcement shared by all citizens is not a cognizable injury in fact",
        "Standing requires injury in fact, causation, and redressability, and the plaintiff must establish all three for each form of relief sought",
        "An association may sue for its members only when at least one member is named as a co-plaintiff, because associational standing always requires individual participation"
      ],
      correct: [0, 3, 4],
      expl: "Correct: A, D, E. (A) Qui tam relators have standing on an assignment/partial-assignment theory: the United States' injury is assigned to the relator, whose bounty gives a concrete stake (Vermont Agency of Natural Resources v. United States ex rel. Stevens). (D) A grievance shared by the public at large, undifferentiated from every other citizen's, is a generalized grievance and fails injury in fact (Lujan v. Defenders of Wildlife; Frothingham). (E) The Lujan triad — concrete and particularized injury, traceability, redressability — must be shown for each claim and each form of relief (Town of Chester; Friends of the Earth line). Why the others fail — B: Flast's narrow exception is for federal taxpayers challenging congressional spending under the Taxing and Spending Clause alleged to breach the Establishment Clause; a state taxpayer challenging an agency's administration of a grant is doubly outside it (Hein v. Freedom From Religion Foundation; the state-taxpayer bar of Doremus). C: 'never' is wrong — Hunt v. Washington State Apple Advertising Commission permits associational standing when members would have standing individually, the interests are germane to the organization's purpose, and individual participation is not required. F: Hunt's third prong is precisely that individual participation is NOT indispensable where the suit seeks declaratory or injunctive relief, so no member need be named." },
    { sid: "conlaw", topic: "Dormant Commerce Clause", n: 2,
      stem: "A state, citing landfill scarcity, bans the import of out-of-state solid waste for disposal at its landfills while allowing unlimited in-state waste. A second statute requires all milk sold in the state to be pasteurized within the state, which the state defends as a health measure; the record shows in-state plants can meet demand but out-of-state pasteurization is equally safe and inspection is feasible. Which TWO statements are correct?",
      options: [
        "The waste-import ban is virtually per se invalid as facial discrimination against interstate commerce unless the state proves a legitimate local purpose that cannot be served by nondiscriminatory means (City of Philadelphia v. New Jersey)",
        "The waste ban is valid because waste is not 'commerce' and a state may hoard its own landfill space",
        "The in-state pasteurization law, though defended on health grounds, will be struck down if the court finds its real burden falls on interstate commerce while reasonable nondiscriminatory alternatives (inspection of out-of-state plants) exist (Dean Milk v. Madison)",
        "Both statutes are reviewed under the Pike balancing test because neither discriminates on its face"
      ],
      correct: [0, 2],
      expl: "Correct: A, C. (A) Philadelphia v. New Jersey held that a facial ban on out-of-state waste is economic protectionism subject to the strictest dormant Commerce Clause scrutiny; conserving landfill space is legitimate but cannot be pursued by discriminating against out-of-state articles of commerce. (C) Dean Milk Co. v. City of Madison struck an in-state pasteurization requirement because reasonable nondiscriminatory alternatives — inspecting distant plants or accepting inspections by the exporting jurisdiction — were available; health rhetoric does not save a statute whose practical effect excludes out-of-state goods unnecessarily. Why the others fail — B: waste is an article of commerce (Philadelphia itself so held), and 'hoarding' a resource for residents is the precise evil the doctrine targets. D: both statutes discriminate — the first facially, the second in practical effect against out-of-state processors — so Pike balancing, which governs even-handed statutes, is the wrong frame." },
    /* ---------------- BUSINESS ASSOCIATIONS ---------------- */
    { sid: "busassoc", topic: "Veil Piercing & Limited Liability", n: 3,
      stem: "Dana forms a single-member LLC to run a food truck, contributes $800 of capital, pays her personal rent from the LLC account twice, keeps no separate books, and signs the truck lease 'Dana, LLC' without noting her representative capacity in one early email but correctly in the lease itself. The truck's brakes, serviced by an outside shop, fail and seriously injure a pedestrian, whose damages exceed the LLC's insurance by $300,000. The pedestrian sues Dana personally. Which THREE statements are correct?",
      options: [
        "Commingling funds and ignoring entity formalities are factors supporting veil piercing, though for an LLC the absence of corporate formalities like minutes is less significant than for a corporation",
        "Undercapitalization is judged mainly against the foreseeable risks of the business; $800 for a business operating a truck on public roads points toward gross undercapitalization",
        "Dana is personally liable for the brake failure simply because she is the sole member of the LLC",
        "A single-member LLC can never shield its only member from tort creditors, because disregarding the entity is automatic when ownership and management are unified in one person",
        "The pedestrian must first exhaust collection against the LLC's insurer before any court may consider piercing",
        "A court will pierce only on a showing that respecting the entity would sanction a fraud or promote injustice, in addition to the domination/unity-of-interest factors"
      ],
      correct: [0, 1, 5],
      expl: "Correct: A, B, F. (A) Veil-piercing factors — commingling, failure to observe separateness, siphoning — apply to LLCs, but courts discount the formalities an LLC statute never required (no minutes or annual meetings), while commingling and absent books still count heavily. (B) Capital adequacy is measured against the enterprise's foreseeable liabilities (the Walkovszky / Sea-Land line): a business putting a truck on public roads with $800 and limited insurance is the paradigm of undercapitalization, though insurance can offset the factor. (F) The standard two-part test requires both domination/unity of interest and an inequitable consequence — that respecting the entity would sanction fraud or promote injustice; factors alone do not pierce. Why the others fail — C: sole membership is the normal, lawful use of the LLC form; limited liability is lost through the piercing analysis or the member's own tortious conduct, not headcount. D: unity of ownership is one factor in the analysis, never an automatic disregard rule — single-member LLCs shield their members every day when separateness is respected and the entity is adequately capitalized. E: no exhaustion rule gates veil piercing; the creditor need only hold an unsatisfied claim, and typically sues member and entity together." },
    { sid: "busassoc", topic: "Derivative Suits & Demand", n: 2,
      stem: "A shareholder of a Delaware corporation believes the board wasted corporate assets by approving a CEO pay package after a 15-minute meeting with no materials. Without making a demand on the board, she files a derivative suit alleging demand is excused. The board has nine directors; five received substantial consulting fees from the CEO's family office. Which TWO statements are correct?",
      options: [
        "A derivative claim belongs to the corporation, and the shareholder must either make a pre-suit demand on the board or plead with particularity why demand is excused as futile under Court of Chancery Rule 23.1",
        "Demand is excused automatically whenever a majority of the board approved the challenged transaction",
        "Under the Rales / Zuckerberg framework, demand is excused as to directors who face a substantial likelihood of liability or who lack independence from someone who does — here, the five directors beholden to the CEO's family office are the focus of that inquiry",
        "If demand had been made and refused, the refusal would be unreviewable because the business judgment rule is absolute"
      ],
      correct: [0, 2],
      expl: "Correct: A, C. (A) A derivative suit asserts the corporation's own claim; Rule 23.1 requires a demand on the directors or particularized pleading of futility — a universal prerequisite in Delaware practice. (C) The modern unified test (United Food v. Zuckerberg, building on Rales and Aronson) asks, director by director: could this director impartially consider a demand — are they disinterested, independent of an interested person, and free of a substantial likelihood of liability? Directors financially beholden to the CEO's family office fail the independence prong, and if at least half the board is compromised, demand is excused. Why the others fail — B: board approval of the challenged decision is not itself the test after Zuckerberg; a director who approved a transaction in good faith may still impartially consider a demand. D: a refused demand is reviewed under the business judgment rule, but that review is real — bad faith, uninformed, or conflicted refusals lose its protection (Spiegel v. Buntrock preserves review; the rule is a presumption, not an absolute)." },
    /* ---------------- REAL PROPERTY ---------------- */
    { sid: "property", topic: "Recording Acts & Title", n: 3,
      stem: "Omar owns Blackacre. On March 1 he sells and delivers a deed to Ana, who pays full value but does not record. On March 10, Omar — still appearing as record owner — sells Blackacre to Ben, who pays full value, has no knowledge of Ana's deed, and records on March 11. On March 12, Ana records her deed. The jurisdiction has a race-notice recording statute. On March 15, Ben conveys to Carla, who knows about Ana's claim but pays value and records immediately. Which THREE statements are correct?",
      options: [
        "Under a race-notice statute, Ben prevails over Ana because he was a bona fide purchaser without notice who recorded first",
        "Ana prevails because she purchased first in time, and first in time is first in right regardless of recording",
        "Carla is protected even though she had notice of Ana's claim, because she took from Ben, a bona fide purchaser, under the shelter rule",
        "Carla loses because her actual notice of Ana's deed makes her a non-BFP, and the shelter rule never protects a purchaser with notice",
        "If the jurisdiction instead had a pure notice statute, Ben would still prevail over Ana even if Ana had recorded on March 11 before Ben recorded",
        "Omar's second deed to Ben was void from the start because Omar had nothing left to convey"
      ],
      correct: [0, 2, 4],
      expl: "Correct: A, C, E. (A) Race-notice protects a subsequent purchaser who (i) takes without notice of the prior conveyance and (ii) wins the race to record; Ben had no notice on March 10 and recorded March 11, before Ana's March 12 recording. (C) The shelter rule lets a grantee from a BFP stand in the BFP's shoes — Carla takes Ben's protected status even with notice, so the title stays marketable; the classic exception is that a grantor who was the original wrongdoer cannot shelter in his own BFP's title, which is not Carla's position. (E) Under a pure notice act, the subsequent BFP wins by taking without notice, full stop — later recording by the first grantee does not divest a BFP who already took in good faith (recording matters to protect Ben against later purchasers, not against Ana). Why the others fail — B: first-in-time is the common-law default the recording acts displaced; Ana's failure to record is exactly what subordinates her. D: misstates shelter — notice is irrelevant for a grantee sheltered by a BFP transferor. F: Omar's deed to Ben is not void; it conveys whatever interest Omar retained as against later parties, and the recording act, not voidness, resolves the priority contest." },
    { sid: "property", topic: "Easements — Creation & Termination", n: 2,
      stem: "For 22 years, a farmer has openly driven a gravel track across the back of a neighboring parcel to reach a public road, continuously and without permission, and the neighbor knew of the use but never objected. The parcels were never under common ownership. The neighbor now fences the track. Separately, the owner of a deeded express easement across another parcel has not used it for 15 years, though he tells friends he 'still owns that right of way.' Which TWO statements are correct?",
      options: [
        "The farmer has likely acquired an easement by prescription: open and notorious, continuous, and hostile use for the statutory period creates the right without any writing",
        "The neighbor's silent knowledge converts the farmer's use into a permissive use, defeating prescription",
        "The express easement was terminated by abandonment because 15 years of nonuse, by itself, establishes abandonment",
        "Abandonment of an express easement requires nonuse plus affirmative evidence of intent to relinquish; mere nonuse, even for many years, is not enough"
      ],
      correct: [0, 3],
      expl: "Correct: A, D. (A) A prescriptive easement mirrors adverse possession: actual, open and notorious, continuous, and hostile use for the statutory period (commonly 10–20 years) — 22 years of known, unpermitted driving qualifies, and no common ownership is required (that element belongs to easements by implication/necessity). (D) Abandonment is intent plus conduct: the easement holder must show by affirmative acts an intent never to use the easement again; nonuse alone, however long, does not extinguish a deeded right, and this owner's statements affirmatively claim the right. Why the others fail — B: knowledge is not permission; hostility means use without permission, and silent acquiescence does not make use permissive — an express grant of permission would. C: states the rule D corrects; courts refuse to equate nonuse with abandonment precisely because an easement is a property interest that survives until its holder manifests relinquishment." },
    /* ---------------- FAMILY LAW ---------------- */
    { sid: "family", topic: "Custody Modification & Relocation", n: 3,
      stem: "Under a New York custody order, Mother has primary physical custody of a 9-year-old in Albany and Father, in Syracuse, has alternate weekends. Mother now seeks to relocate with the child to North Carolina for a promotion that would raise her salary from $58,000 to $95,000 and let her work school hours; she proposes extended summer and holiday time for Father plus video calls. Father petitions to block the move and, alternatively, for a change of custody, pointing only to the relocation itself. Which THREE statements are correct?",
      options: [
        "Under Tropea v. Tropea, relocation is decided on the child's best interests under the totality of the circumstances, with no threshold showing of exceptional circumstances required of the relocating parent",
        "Relevant factors include each parent's reasons for seeking or opposing the move, the quality of the child's relationships with each parent, the impact on the noncustodial parent's contact, and whether the move will enhance the child's and the custodial parent's lives economically, emotionally, and educationally",
        "Father's change-of-custody petition must first show a change in circumstances since the prior order such that modification is needed for the child's best interests; the proposed relocation can itself supply that change in circumstances",
        "Mother must prove the move is necessary because Father has unreasonably withheld consent, as in a consent-to-relocate statute",
        "The court may grant Father custody solely to punish Mother for wanting to move, without a best-interests analysis",
        "If the court denies relocation, it must in the same order transfer custody to Father, because a parent who asks to move has shown she puts her own interests ahead of the child's"
      ],
      correct: [0, 1, 2],
      expl: "Correct: A, B, C. (A) Tropea rejected threshold tests and presumptions: each relocation case turns on the child's best interests under the totality of the circumstances. (B) The Tropea factor list is exactly this — reasons for and against, the child's bonds with each parent, the effect on the non-relocating parent's access, feasibility of preserving the relationship through a suitable visitation arrangement, and the economic, emotional, and educational enhancement of the move. (C) New York modification doctrine requires a threshold change in circumstances; a genuine proposed relocation is routinely held to be such a change, opening the best-interests inquiry for both petitions. Why the others fail — D: New York has no consent-withholding framework; Tropea's best-interests totality test governs, not a necessity showing. E: custody is never punitive; the child's best interests are the sole polestar, and deterrence of the parent is an impermissible purpose. F: denial of relocation leaves the existing order in place unless Father independently proves his modification case — seeking a better job through the proper legal channel is not evidence of unfitness, and no rule requires a custody transfer as the price of having asked." },
    { sid: "family", topic: "Equitable Distribution — New York", n: 2,
      stem: "During a 14-year New York marriage, Wife earned an MBA (tuition paid from marital funds) and built a solo consulting practice; Husband left his job for six years to raise the children and run the household, then returned to part-time work. They divorce. Which TWO statements are correct?",
      options: [
        "New York divides marital property 50/50 automatically, because equitable distribution means equal distribution",
        "The enhanced earning capacity from Wife's MBA, acquired during the marriage with marital funds, is marital property subject to equitable distribution under O'Brien v. O'Brien, though modern valuation usually proceeds by a distributive award rather than valuing a 'license' as an asset to be split",
        "Wife's consulting practice, built during the marriage, is marital property to the extent its value was created during the marriage, and Husband's homemaking contributions count as contributions to its acquisition under the Domestic Relations Law § 236B factors",
        "Separate property includes gifts to one spouse from third parties, inheritances, and personal-injury compensation for personal injuries, and it remains that spouse's own property (though it can affect the distribution of marital property)"
      ],
      correct: [2, 3],
      expl: "Correct: C, D. (C) Property acquired during the marriage is presumed marital; a professional practice built during the marriage is valued as of the commencement of the action, and DRL § 236B(5)(d) expressly credits direct and indirect contributions — including homemaking and child care — to the acquisition of marital property. (D) DRL § 236B(1)(d) defines separate property to include third-party gifts, inheritances, and compensation for personal injuries; separate property is not distributed, though the court may consider it in fixing an equitable share and in maintenance. Why the others fail — A: equitable means fair under the statutory factors, not presumptively equal; contribution, need, duration, and earning disparities routinely produce unequal distributions. B is the outdated half-truth: O'Brien did hold a license to be marital property, but the Court of Appeals in McSparron and the Legislature's 2015 reform (effective 2016) ended enhanced-earning-capacity valuation as a distributable asset — a degree earned during marriage is now addressed through maintenance and the distribution factors, not by valuing the credential itself." }
  ];

  /* ==========================================================================
     FEATURE 1 — CUSTOM QBANK
     Pool sources (all real, already in the app):
       - hand-written per-subject test banks: window.CIVPRO_Q, CONTRACTS_Q,
         TORTS_Q, CRIM_Q, EVID_Q, CONLAW_Q, BUSASSOC_Q, PROP_Q, FAM_Q
         (items: [stem, options[], correctIdx, explanation])
       - the per-lecture question engine: getLectureQuestionBank()
       - MULTI14 above (hand-written multi-select)
     ========================================================================== */
  var HAND14 = { civpro: "CIVPRO_Q", contracts: "CONTRACTS_Q", torts: "TORTS_Q", crim: "CRIM_Q", evidence: "EVID_Q", conlaw: "CONLAW_Q", busassoc: "BUSASSOC_Q", property: "PROP_Q", family: "FAM_Q" };

  function topicsFor(sid) {
    var set = {}, out = [];
    try { (LECTURE_DOCTRINES || []).forEach(function (d) { if (d.s === sid && !set[d.t]) { set[d.t] = 1; out.push(d.t); } }); } catch (e) {}
    MULTI14.forEach(function (m) { if (m.sid === sid && !set[m.topic]) { set[m.topic] = 1; out.push(m.topic); } });
    return out.sort();
  }

  function poolFor(sid, topic) {
    var pool = [];
    // multi-select (hand-written for this layer)
    MULTI14.forEach(function (m, i) {
      if (m.sid !== sid) return;
      if (topic && m.topic !== topic) return;
      pool.push({ stem: m.stem, options: m.options.slice(), correct: m.correct.slice(), n: m.n, expl: m.expl, multi: true, topic: m.topic, src: "Hand-written multi-select · " + m.topic });
    });
    if (topic) {
      // subtopic chosen: draw the lecture-engine questions keyed to that doctrine
      var sd = subjectsData();
      for (var s = 0; s < sd.length; s++) {
        if (sd[s].id !== sid) continue;
        (sd[s].chapters || []).forEach(function (ch) {
          try {
            var bank = getLectureQuestionBank(sid, ch.num, ch.title);
            bank.forEach(function (q) {
              var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); });
              if (parts[parts.length - 1] === topic) pool.push({ stem: String(q.stem).replace(/^\d+\.\s*/, ""), options: q.options.slice(), correct: q.correctIndices.slice(), n: q.correctIndices.length, expl: q.explanation, multi: q.correctIndices.length > 1, topic: topic, src: "Lecture bank · " + ch.title });
            });
          } catch (e) {}
        });
      }
      return pool;
    }
    // all subtopics: hand-written subject bank + engine sample + multi-select
    var HB = window[HAND14[sid]];
    if (HB) Object.keys(HB).forEach(function (chNum) {
      (HB[chNum] || []).forEach(function (it) {
        if (Array.isArray(it) && it.length >= 4) pool.push({ stem: it[0], options: it[1].slice(), correct: [it[2]], n: 1, expl: it[3], multi: false, topic: "Chapter " + chNum + " bank", src: "Hand-written test bank · Chapter " + chNum });
      });
    });
    var sd2 = subjectsData();
    for (var s2 = 0; s2 < sd2.length; s2++) {
      if (sd2[s2].id !== sid) continue;
      (sd2[s2].chapters || []).slice(0, 4).forEach(function (ch) {
        try {
          var bank = getLectureQuestionBank(sid, ch.num, ch.title);
          bank.slice(0, 6).forEach(function (q) {
            var parts = String(q.badge || "").split("·").map(function (p) { return p.trim(); });
            pool.push({ stem: String(q.stem).replace(/^\d+\.\s*/, ""), options: q.options.slice(), correct: q.correctIndices.slice(), n: q.correctIndices.length, expl: q.explanation, multi: q.correctIndices.length > 1, topic: parts[parts.length - 1] || ch.title, src: "Lecture bank · " + ch.title });
          });
        } catch (e) {}
      });
    }
    return pool;
  }

  function scoreQ(q, picked) {
    if (!q.multi) return (picked.length === 1 && picked[0] === q.correct[0]) ? 1 : 0;
    var hits = 0, falseP = 0;
    picked.forEach(function (p) { if (q.correct.indexOf(p) !== -1) hits++; else falseP++; });
    return Math.max(0, (hits - falseP) / q.correct.length);
  }

  function logQuizResult(sid, topic, pct, nQ) {
    // feed the app's real weak-area stats (same shape features.js writes)
    try {
      var stats = b14Get("barforge-qstats-v1", {});
      var key = "bf14:" + sid + ":" + (topic || "Mixed");
      var st = stats[key] || { sid: sid, sname: subjName(sid), chNum: 0, chIdx: 0, label: "Custom QBank — " + (topic || "Mixed topics"), attempts: 0, wrong: 0, last: 0 };
      st.attempts += nQ; st.wrong += Math.round(nQ * (100 - pct) / 100); st.last = Date.now();
      stats[key] = st; b14Set("barforge-qstats-v1", stats);
      var days = b14Get("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); b14Set("barforge-activity-v1", days); }
      var log = b14Get("bf14-quizlog", []); log.unshift({ ts: Date.now(), sid: sid, topic: topic || "", pct: pct, n: nQ }); b14Set("bf14-quizlog", log.slice(0, 100));
    } catch (e) {}
  }

  function vQBank() {
    var Q = S14.quiz;
    if (Q && Q.phase === "run") return vQuizRun();
    if (Q && Q.phase === "done") return vQuizDone();
    var sid = S14.qbSid || "civpro";
    var topics = topicsFor(sid);
    var subjOpts = SUBJ_IDS.map(function (id) { return '<option value="' + id + '"' + (id === sid ? " selected" : "") + '>' + esc(subjName(id)) + '</option>'; }).join("");
    var topicOpts = '<option value="">All subtopics</option>' + topics.map(function (t) { return '<option value="' + esc(t) + '"' + (t === S14.qbTopic ? " selected" : "") + '>' + esc(t) + '</option>'; }).join("");
    var mode = S14.qbMode || "tutor";
    var cnt = S14.qbCount || 10;
    var h = head("Custom QBank", "Build a quiz from BarForge's real question banks — the hand-written per-subject test banks, the per-lecture question banks, and a hand-written multi-select set. Every question carries its expert rationale. Multi-select questions (4 or 6 options) tell you exactly how many to pick and earn partial credit.");
    h += card('<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:end;">'
      + '<label style="font-size:13px;">Subject<br><select class="bf14-sel" id="bf14-qb-sid" onchange="bf14QbSid()">' + subjOpts + '</select></label>'
      + '<label style="font-size:13px;">Subtopic<br><select class="bf14-sel" id="bf14-qb-topic">' + topicOpts + '</select></label>'
      + '<label style="font-size:13px;">Questions<br><select class="bf14-sel" id="bf14-qb-count">'
      + [5, 10, 15, 20].map(function (n) { return '<option value="' + n + '"' + (n === cnt ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select></label></div>'
      + '<div style="margin-top:12px;font-size:13.5px;"><b>Mode</b><div style="margin-top:6px;">'
      + [["timed", "Timed — 1.8 min per question, auto-submits, answers revealed at the end"], ["untimed", "Untimed — answer at your pace, answers revealed at the end"], ["tutor", "Tutor — check each question as you go and read its rationale immediately"]].map(function (m) {
          return '<button class="bf14-btn' + (mode === m[0] ? " on" : "") + '" onclick="bf14QbMode(\'' + m[0] + '\')" title="' + esc(m[1]) + '">' + m[0][0].toUpperCase() + m[0].slice(1) + '</button>';
        }).join("")
      + '</div><div style="opacity:.78;font-size:12.5px;margin-top:5px;">' + esc((mode === "timed" ? "Timed — 1.8 min per question, auto-submits, answers revealed at the end" : mode === "untimed" ? "Untimed — answer at your pace, answers revealed at the end" : "Tutor — check each question as you go and read its rationale immediately")) + '</div></div>'
      + '<div style="margin-top:12px;">' + btn("Build my quiz", "bf14QbStart()", "") + ' <span style="font-size:12.5px;opacity:.75;">Questions are drawn fresh each time; missed questions can become flashcards in one click from the results screen.</span></div>');
    var log = b14Get("bf14-quizlog", []);
    if (log.length) {
      h += card('<div style="font-weight:700;margin-bottom:6px;">Your recent QBank quizzes (this browser)</div>' + log.slice(0, 6).map(function (l) {
        return '<div style="font-size:13.5px;padding:4px 0;border-bottom:1px solid var(--border-color);">' + esc(subjName(l.sid)) + (l.topic ? " · " + esc(l.topic) : " · Mixed") + ' — <b>' + l.pct + '%</b> on ' + l.n + ' questions · ' + new Date(l.ts).toLocaleDateString() + '</div>';
      }).join(""));
    }
    return h;
  }

  window.bf14QbSid = function () { S14.qbSid = val("bf14-qb-sid"); S14.qbTopic = ""; window.bfGo14("qbank14"); };
  window.bf14QbMode = function (m) { S14.qbMode = m; S14.qbSid = val("bf14-qb-sid") || S14.qbSid || "civpro"; S14.qbTopic = val("bf14-qb-topic"); S14.qbCount = parseInt(val("bf14-qb-count"), 10) || 10; window.bfGo14("qbank14"); };
  window.bf14QbStart = function () {
    var sid = val("bf14-qb-sid") || "civpro", topic = val("bf14-qb-topic") || "", count = parseInt(val("bf14-qb-count"), 10) || 10;
    var mode = S14.qbMode || "tutor";
    var pool = shuffle(poolFor(sid, topic).slice());
    if (!pool.length) { toast("No questions found for that selection yet."); return; }
    // guarantee multi-select representation when available
    var multis = pool.filter(function (q) { return q.multi; }), singles = pool.filter(function (q) { return !q.multi; });
    var picked = [];
    var wantMulti = Math.min(multis.length, Math.max(1, Math.round(count * 0.3)));
    picked = picked.concat(multis.slice(0, wantMulti), singles.slice(0, count - wantMulti));
    if (picked.length < count) picked = picked.concat(pool.filter(function (q) { return picked.indexOf(q) === -1; }).slice(0, count - picked.length));
    S14.quiz = { phase: "run", sid: sid, topic: topic, mode: mode, list: shuffle(picked), idx: 0, picked: {}, checked: {}, secs: mode === "timed" ? picked.length * 108 : 0 };
    if (mode === "timed") { stopT(); S14.timer = setInterval(function () { var Q = S14.quiz; if (!Q || Q.phase !== "run") { stopT(); return; } Q.secs--; var el = document.getElementById("bf14-timer"); if (el) el.textContent = Math.max(0, Math.floor(Q.secs / 60)) + ":" + String(Math.max(0, Q.secs % 60)).padStart(2, "0"); if (Q.secs <= 0) { stopT(); window.bf14QbFinish(); } }, 1000); }
    window.bfGo14("qbank14");
  };

  function vQuizRun() {
    var Q = S14.quiz, q = Q.list[Q.idx], total = Q.list.length;
    var picked = Q.picked[Q.idx] || [];
    var checked = !!Q.checked[Q.idx];
    var h = head("Custom QBank — " + subjName(Q.sid), (Q.topic || "All subtopics") + " · " + (Q.mode === "timed" ? "Timed" : Q.mode === "untimed" ? "Untimed" : "Tutor") + " mode");
    h += '<div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;"><span>Question <b>' + (Q.idx + 1) + '</b> of ' + total + '</span>'
      + (Q.mode === "timed" ? '<span>Time left <b id="bf14-timer">' + Math.floor(Q.secs / 60) + ":" + String(Q.secs % 60).padStart(2, "0") + '</b></span>' : "")
      + '<span>' + btn("End quiz", "bf14QbFinish()") + '</span></div>'
      + '<div class="bf14-bar"><div style="width:' + Math.round((Q.idx / total) * 100) + '%"></div></div>';
    h += card('<div style="font-size:12px;opacity:.75;margin-bottom:6px;">' + esc(q.src) + '</div>'
      + '<div style="font-size:15px;line-height:1.65;">' + esc(q.stem) + '</div>'
      + (q.multi ? '<div style="margin-top:8px;"><span class="bf14-chip warn">Multi-select — pick exactly ' + q.n + '</span></div>' : "")
      + '<div style="margin-top:10px;">' + q.options.map(function (o, i) {
          var cls = "bf14-opt";
          if (checked) {
            if (q.correct.indexOf(i) !== -1 && picked.indexOf(i) !== -1) cls += " right";
            else if (q.correct.indexOf(i) !== -1) cls += " missed";
            else if (picked.indexOf(i) !== -1) cls += " wrong";
          } else if (picked.indexOf(i) !== -1) cls += " sel";
          return '<button class="' + cls + '" onclick="bf14QbPick(' + i + ')"' + (checked ? " disabled" : "") + '><b>' + letters(i) + '.</b> ' + esc(o) + '</button>';
        }).join("") + '</div>'
      + (checked ? '<div class="bf14-why"><b>' + (scoreQ(q, picked) === 1 ? "Correct." : scoreQ(q, picked) > 0 ? "Partially correct — partial credit " + Math.round(scoreQ(q, picked) * 100) + "%." : "Not correct.") + '</b> Correct answer: ' + q.correct.map(function (c) { return letters(c); }).join(", ") + '.<br><br>' + esc(q.expl) + (scoreQ(q, picked) < 1 ? '<div style="margin-top:10px;">' + btn("Make a flashcard from this miss", "bf14CardFromQuiz(" + Q.idx + ")") + '</div>' : "") + '</div>' : "")
      + '<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;">'
      + (Q.idx > 0 ? btn("← Previous", "bf14QbNav(-1)") : "")
      + (Q.mode === "tutor" && !checked ? btn("Check answer", "bf14QbCheck()") : "")
      + (Q.idx < total - 1 ? btn("Next →", "bf14QbNav(1)") : btn("Finish & score", "bf14QbFinish()"))
      + '</div>');
    return h;
  }

  window.bf14QbPick = function (i) {
    var Q = S14.quiz; if (!Q || Q.checked[Q.idx]) return;
    var q = Q.list[Q.idx], cur = (Q.picked[Q.idx] || []).slice();
    if (q.multi) { var at = cur.indexOf(i); if (at !== -1) cur.splice(at, 1); else { if (cur.length >= q.n) { toast("Pick exactly " + q.n + " — unpick one first."); return; } cur.push(i); } }
    else cur = [i];
    Q.picked[Q.idx] = cur; window.bfGo14("qbank14");
  };
  window.bf14QbCheck = function () { var Q = S14.quiz; if (!Q) return; if (!(Q.picked[Q.idx] || []).length) { toast("Pick an answer first."); return; } Q.checked[Q.idx] = true; window.bfGo14("qbank14"); };
  window.bf14QbNav = function (d) { var Q = S14.quiz; if (!Q) return; Q.idx = Math.max(0, Math.min(Q.list.length - 1, Q.idx + d)); window.bfGo14("qbank14"); };
  window.bf14QbFinish = function () {
    var Q = S14.quiz; if (!Q) return; stopT();
    var tot = 0; Q.list.forEach(function (q, i) { tot += scoreQ(q, Q.picked[i] || []); });
    Q.phase = "done"; Q.pct = Math.round((tot / Q.list.length) * 100);
    logQuizResult(Q.sid, Q.topic, Q.pct, Q.list.length);
    window.bfGo14("qbank14");
  };

  function vQuizDone() {
    var Q = S14.quiz;
    var h = head("Quiz results — " + subjName(Q.sid), (Q.topic || "All subtopics") + " · " + Q.mode + " mode · This result was saved to your stats in this browser, and the adaptive planner can react to it.");
    h += card('<div style="font-size:34px;font-weight:800;">' + Q.pct + '%</div><div style="font-size:13.5px;opacity:.8;">' + Q.list.length + ' questions · multi-select questions earned partial credit where you found some, but not all, of the correct options.</div>'
      + '<div style="margin-top:10px;">' + btn("Make flashcards from every miss", "bf14CardsFromAllMissed()") + " " + btn("Build another quiz", "bf14QbReset()") + " " + btn("Open the notebook", "bfGo14('notebook14')") + '</div>');
    Q.list.forEach(function (q, i) {
      var picked = Q.picked[i] || [], sc = scoreQ(q, picked);
      h += card('<div style="display:flex;justify-content:space-between;gap:8px;"><b>Q' + (i + 1) + '. ' + esc(q.topic) + '</b><span class="bf14-chip ' + (sc === 1 ? "good" : sc > 0 ? "warn" : "bad") + '">' + (sc === 1 ? "Correct" : sc > 0 ? "Partial · " + Math.round(sc * 100) + "%" : "Missed") + '</span></div>'
        + '<div style="font-size:14px;line-height:1.6;margin-top:6px;">' + esc(q.stem) + '</div>'
        + '<div style="font-size:13.5px;margin-top:6px;">Your answer: <b>' + (picked.length ? picked.map(function (p) { return letters(p); }).join(", ") : "— (no answer)") + '</b> · Correct: <b>' + q.correct.map(function (c) { return letters(c); }).join(", ") + '</b></div>'
        + '<div class="bf14-why">' + esc(q.expl) + '</div>'
        + (sc < 1 ? '<div style="margin-top:8px;">' + btn("Make a flashcard from this miss", "bf14CardFromQuiz(" + i + ")") + '</div>' : ""));
    });
    return h;
  }
  window.bf14QbReset = function () { S14.quiz = null; window.bfGo14("qbank14"); };

  /* ==========================================================================
     PRINT ENGINE — clean print-ready HTML files, downloaded (the sandboxed
     frame cannot open a print dialog, so printing is a file download).
     Cards print front-grid then back-grid in the same order, with cut lines.
     ========================================================================== */
  function dlFile(name, text) { var b = new Blob([text], { type: "text/html;charset=utf-8" }); var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400); }
  function slug(s) { return String(s || "barforge").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "barforge"; }
  var PRINT_CSS = "body{font-family:Georgia,'Times New Roman',serif;color:#111;margin:32px;line-height:1.55}h1{font-size:22px;margin:0 0 4px}h2{font-size:16px;margin:22px 0 6px}.sub{color:#555;font-size:12.5px;margin-bottom:18px}.note{border-bottom:1px solid #ccc;padding:10px 0}.note h3{margin:0 0 4px;font-size:15px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:0}.cell{border:1px dashed #999;padding:12px;min-height:110px;font-size:13px;page-break-inside:avoid}.cell .k{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#666;margin-bottom:5px}.qa{border-bottom:1px solid #ccc;padding:9px 0;font-size:13.5px}.qa b{display:block;margin-bottom:2px}@media print{body{margin:14mm}}";
  function printDoc(title, inner) { return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>' + esc(title) + '</title><style>' + PRINT_CSS + '</style></head><body><h1>' + esc(title) + '</h1><div class="sub">BarForge · exported ' + new Date().toLocaleDateString() + ' · print this file, or save it as a PDF from your browser\'s print menu.</div>' + inner + '</body></html>'; }
  function cardsPrintInner(cards) {
    var fronts = cards.map(function (c, i) { return '<div class="cell"><div class="k">Front · ' + (i + 1) + '</div>' + esc(c.q) + '</div>'; }).join("");
    var backs = cards.map(function (c, i) { return '<div class="cell"><div class="k">Back · ' + (i + 1) + '</div>' + esc(c.a) + (c.rationale ? '<div style="margin-top:6px;">' + esc(c.rationale) + '</div>' : "") + '</div>'; }).join("");
    var qa = cards.map(function (c, i) { return '<div class="qa"><b>Q' + (i + 1) + '. ' + esc(c.q) + '</b>' + esc(c.a) + (c.rationale ? '<br><i>' + esc(c.rationale) + '</i>' : "") + (c.note ? '<br>Your note: ' + esc(c.note) : "") + '</div>'; }).join("");
    return '<h2>Cut-out cards — fronts (print, then flip the paper and print the backs, or print separately and match by number)</h2><div class="grid">' + fronts + '</div><h2>Cut-out cards — backs</h2><div class="grid">' + backs + '</div><h2>Study sheet — question &amp; answer</h2>' + qa;
  }
  function notesPrintInner(notes) {
    return notes.map(function (n) { return '<div class="note"><h3>' + esc(n.title || "Note") + '</h3><div>' + esc(n.body || "").replace(/\n/g, "<br>") + '</div>' + (n.meta ? '<div class="sub" style="margin:4px 0 0;">' + esc(n.meta) + '</div>' : "") + '</div>'; }).join("") || '<p>No entries.</p>';
  }
  window.bf14PrintCards = function (title, cards) { if (!cards || !cards.length) { toast("Nothing to print in that set yet."); return; } dlFile(slug(title) + ".html", printDoc(title, cardsPrintInner(cards))); toast("Print file downloaded: " + title); };
  window.bf14PrintNotes = function (title, notes) { if (!notes || !notes.length) { toast("Nothing to print there yet."); return; } dlFile(slug(title) + ".html", printDoc(title, notesPrintInner(notes))); toast("Print file downloaded: " + title); };

  /* ==========================================================================
     FEATURE 2 — QBANK -> FLASHCARD PIPELINE + DRAG-AND-DROP NOTEBOOK
     Cards: bf14-cards [{id,q,a,rationale,note,tags[],collection,ts}]
     Collections: bf14-collections [{id,name}] · Notes: bf14-notes
     Everything persists in this browser (localStorage), as labeled in-app.
     ========================================================================== */
  function nbCards() { return b14Get("bf14-cards", []); }
  function nbSaveCards(c) { b14Set("bf14-cards", c); }
  function nbCols() { var c = b14Get("bf14-collections", null); if (!c) { c = [{ id: "unfiled", name: "Unfiled" }, { id: "exam-traps", name: "Exam traps" }]; b14Set("bf14-collections", c); } return c; }
  function nbNotes() { return b14Get("bf14-notes", []); }
  function correctText(q) { return q.correct.map(function (c) { return letters(c) + ". " + q.options[c]; }).join("  ·  "); }

  function makeCard(q, sidName) {
    var cards = nbCards();
    var dupe = cards.some(function (c) { return c.q === q.stem; });
    if (dupe) { toast("That question is already a flashcard in your notebook."); return false; }
    cards.unshift({ id: "c" + Date.now() + Math.floor(Math.random() * 999), q: q.stem, a: correctText(q), rationale: q.expl, note: "", tags: [sidName, q.topic || ""].filter(Boolean), collection: "unfiled", ts: Date.now() });
    nbSaveCards(cards); return true;
  }
  window.bf14CardFromQuiz = function (i) { var Q = S14.quiz; if (!Q) return; if (makeCard(Q.list[i], subjName(Q.sid))) toast("Flashcard created — find it in the Notebook, Unfiled collection."); window.bfGo14(Q.phase === "done" ? "qbank14" : "qbank14"); };
  window.bf14CardsFromAllMissed = function () { var Q = S14.quiz; if (!Q) return; var n = 0; Q.list.forEach(function (q, i) { if (scoreQ(q, Q.picked[i] || []) < 1 && makeCard(q, subjName(Q.sid))) n++; }); toast(n ? n + " flashcard(s) created in your notebook." : "No new cards — those misses are already in your notebook."); window.bfGo14("qbank14"); };
  window.bf14CardFromMissed = function (uid) {
    var missed = b14Get("barforge-missed-v1", []);
    var m = missed.filter(function (x) { return x.uid === uid; })[0]; if (!m) return;
    var q = { stem: m.stem, options: m.options, correct: m.correct, expl: m.explanation, topic: m.label };
    if (makeCard(q, m.sname || "")) toast("Flashcard created from your missed-question review.");
    window.bfGo14("notebook14");
  };

  function vNotebook() {
    var cards = nbCards(), cols = nbCols(), notes = nbNotes();
    var h = head("Missed-Question Notebook", "One click turns any missed question into a custom flashcard carrying the question, the correct answer, and its rationale — add your own notes and tags, then drag cards and notes between collections to organize them. Cards and notebook entries are saved in this browser.");
    var missed = b14Get("barforge-missed-v1", []);
    if (missed.length) {
      h += card('<div style="font-weight:700;margin-bottom:6px;">From your missed-question review (' + missed.length + ')</div>'
        + missed.slice(0, 8).map(function (m) {
            return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:start;padding:7px 0;border-bottom:1px solid var(--border-color);"><div style="font-size:13.5px;line-height:1.55;"><b>' + esc(m.sname || "") + ' · ' + esc(m.label || "") + '</b><br>' + esc(String(m.stem || "").slice(0, 220)) + '…</div><div>' + btn("Make flashcard", "bf14CardFromMissed('" + esc(m.uid) + "')") + '</div></div>';
          }).join("")
        + '<div style="font-size:12.5px;opacity:.75;margin-top:6px;">Showing the 8 most recent misses. Questions you already turned into cards are skipped automatically.</div>');
    }
    h += card('<div style="font-weight:700;margin-bottom:6px;">Add your own</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;"><input class="bf14-inp" id="bf14-nc-q" placeholder="Card front (question)" style="flex:2;min-width:200px;"><input class="bf14-inp" id="bf14-nc-a" placeholder="Card back (answer)" style="flex:2;min-width:200px;"><input class="bf14-inp" id="bf14-nc-tags" placeholder="Tags, comma-separated" style="flex:1;min-width:140px;"></div>'
      + '<textarea class="bf14-ta" id="bf14-nc-note" rows="2" placeholder="Your note on this card (optional)" style="margin-top:6px;"></textarea>'
      + '<div style="margin-top:6px;">' + btn("Add card", "bf14CardAdd()") + '</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;"><input class="bf14-inp" id="bf14-nn-t" placeholder="Note title" style="flex:1;min-width:160px;"><input class="bf14-inp" id="bf14-ncol" placeholder="New collection name" style="flex:1;min-width:160px;"></div>'
      + '<textarea class="bf14-ta" id="bf14-nn-b" rows="2" placeholder="Note text" style="margin-top:6px;"></textarea>'
      + '<div style="margin-top:6px;">' + btn("Add note", "bf14NoteAdd()") + " " + btn("Add collection", "bf14ColAdd()") + '</div>');
    h += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">'
      + btn("Print the whole notebook", "bf14PrintNotebook()")
      + btn("Print all notebook cards (cut-out)", "bf14PrintNbCards()")
      + (S14.nbReview ? btn("Exit review", "bf14NbReviewExit()") : btn("Review cards", "bf14NbReview()"))
      + '</div>';
    if (S14.nbReview) h += vNbReview(cards);
    h += '<div class="bf14-board">' + cols.map(function (col) {
      var cc = cards.filter(function (c) { return (c.collection || "unfiled") === col.id; });
      var nn = notes.filter(function (n) { return (n.collection || "unfiled") === col.id; });
      return '<div class="bf14-col" data-col="' + col.id + '" ondragover="bf14DragOver(event)" ondragleave="bf14DragLeave(event)" ondrop="bf14Drop(event,\'' + col.id + '\')">'
        + '<div style="font-weight:700;font-size:14px;">' + esc(col.name) + ' <span style="opacity:.65;font-weight:400;">· ' + cc.length + ' cards · ' + nn.length + ' notes</span></div>'
        + '<div style="margin:6px 0;">' + btn("Print collection", "bf14PrintCol('" + col.id + "')") + '</div>'
        + cc.map(function (c) { return nbCardHtml(c); }).join("")
        + nn.map(function (n) {
            return '<div class="bf14-ncard" draggable="true" ondragstart="bf14DragStart(event,\'note:' + n.id + '\')"><b>Note · ' + esc(n.title) + '</b><div>' + esc(n.text) + '</div><div style="margin-top:6px;">' + btn("Print", "bf14PrintNote('" + n.id + "')") + " " + btn("Delete", "bf14NoteDel('" + n.id + "')") + '</div></div>';
          }).join("")
        + (!cc.length && !nn.length ? '<div style="font-size:12.5px;opacity:.65;padding:8px 0;">Drop cards and notes here.</div>' : "")
        + '</div>';
    }).join("") + '</div>';
    h += '<div style="font-size:12.5px;opacity:.75;margin-top:8px;">Drag and drop works with a mouse; on touch screens use each card\'s “Move to” menu instead. Everything on this page is stored only in this browser.</div>';
    return h;
  }
  function nbCardHtml(c) {
    var cols = nbCols();
    return '<div class="bf14-ncard" draggable="true" ondragstart="bf14DragStart(event,\'card:' + c.id + '\')">'
      + '<div><b>Q:</b> ' + esc(String(c.q).slice(0, 260)) + (String(c.q).length > 260 ? "…" : "") + '</div>'
      + '<div style="margin-top:4px;"><b>A:</b> ' + esc(String(c.a).slice(0, 220)) + '</div>'
      + (c.tags && c.tags.length ? '<div style="margin-top:4px;">' + c.tags.map(function (t) { return '<span class="bf14-chip">' + esc(t) + '</span>'; }).join("") + '</div>' : "")
      + '<input class="bf14-inp" style="width:100%;box-sizing:border-box;margin-top:6px;" placeholder="Your note on this card" value="' + esc(c.note || "") + '" onchange="bf14CardNote(\'' + c.id + '\',this.value)">'
      + '<input class="bf14-inp" style="width:100%;box-sizing:border-box;margin-top:4px;" placeholder="Tags, comma-separated" value="' + esc((c.tags || []).join(", ")) + '" onchange="bf14CardTags(\'' + c.id + '\',this.value)">'
      + '<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;align-items:center;"><select class="bf14-sel" onchange="bf14CardMove(\'' + c.id + '\',this.value)">' + cols.map(function (col) { return '<option value="' + col.id + '"' + ((c.collection || "unfiled") === col.id ? " selected" : "") + '>Move to: ' + esc(col.name) + '</option>'; }).join("") + '</select>'
      + btn("Print", "bf14PrintCard('" + c.id + "')") + btn("Delete", "bf14CardDel('" + c.id + "')") + '</div></div>';
  }
  function vNbReview(cards) {
    if (!cards.length) return card("No cards to review yet — make one from a missed question above.");
    var i = Math.min(S14.nbIdx || 0, cards.length - 1), c = cards[i];
    return card('<div style="font-weight:700;">Review · card ' + (i + 1) + ' of ' + cards.length + '</div>'
      + '<div style="font-size:15px;line-height:1.65;margin-top:8px;">' + esc(c.q) + '</div>'
      + (S14.nbFlip ? '<div class="bf14-why"><b>Answer:</b> ' + esc(c.a) + '<br><br>' + esc(c.rationale || "") + (c.note ? '<br><br><b>Your note:</b> ' + esc(c.note) : "") + '</div>' : "")
      + '<div style="margin-top:10px;">' + (S14.nbFlip ? btn("Previous", "bf14NbMove(-1)") + " " + btn("Next", "bf14NbMove(1)") : btn("Show answer", "bf14NbFlip()")) + '</div>');
  }
  window.bf14NbReview = function () { S14.nbReview = true; S14.nbIdx = 0; S14.nbFlip = false; window.bfGo14("notebook14"); };
  window.bf14NbReviewExit = function () { S14.nbReview = false; window.bfGo14("notebook14"); };
  window.bf14NbFlip = function () { S14.nbFlip = true; window.bfGo14("notebook14"); };
  window.bf14NbMove = function (d) { var n = nbCards().length; S14.nbIdx = Math.max(0, Math.min(n - 1, (S14.nbIdx || 0) + d)); S14.nbFlip = false; window.bfGo14("notebook14"); };
  window.bf14CardAdd = function () {
    var q = val("bf14-nc-q").trim(), a = val("bf14-nc-a").trim(); if (!q || !a) { toast("Give the card a front and a back."); return; }
    var cards = nbCards(); cards.unshift({ id: "c" + Date.now(), q: q, a: a, rationale: "", note: val("bf14-nc-note").trim(), tags: val("bf14-nc-tags").split(",").map(function (t) { return t.trim(); }).filter(Boolean), collection: "unfiled", ts: Date.now() });
    nbSaveCards(cards); toast("Card added to Unfiled."); window.bfGo14("notebook14");
  };
  window.bf14NoteAdd = function () {
    var t = val("bf14-nn-t").trim(), b = val("bf14-nn-b").trim(); if (!t && !b) { toast("Write the note first."); return; }
    var notes = nbNotes(); notes.unshift({ id: "n" + Date.now(), title: t || "Note", text: b, collection: "unfiled", ts: Date.now() }); b14Set("bf14-notes", notes); toast("Note added."); window.bfGo14("notebook14");
  };
  window.bf14ColAdd = function () {
    var name = val("bf14-ncol").trim(); if (!name) { toast("Name the collection first."); return; }
    var cols = nbCols(); cols.push({ id: "col" + Date.now(), name: name }); b14Set("bf14-collections", cols); toast("Collection added."); window.bfGo14("notebook14");
  };
  window.bf14CardNote = function (id, v) { var c = nbCards(); c.forEach(function (x) { if (x.id === id) x.note = v; }); nbSaveCards(c); toast("Note saved on card."); };
  window.bf14CardTags = function (id, v) { var c = nbCards(); c.forEach(function (x) { if (x.id === id) x.tags = v.split(",").map(function (t) { return t.trim(); }).filter(Boolean); }); nbSaveCards(c); toast("Tags saved."); };
  window.bf14CardMove = function (id, col) { var c = nbCards(); c.forEach(function (x) { if (x.id === id) x.collection = col; }); nbSaveCards(c); window.bfGo14("notebook14"); };
  window.bf14CardDel = function (id) { nbSaveCards(nbCards().filter(function (x) { return x.id !== id; })); window.bfGo14("notebook14"); };
  window.bf14NoteDel = function (id) { b14Set("bf14-notes", nbNotes().filter(function (x) { return x.id !== id; })); window.bfGo14("notebook14"); };
  window.bf14DragStart = function (ev, payload) { try { ev.dataTransfer.setData("text/plain", payload); ev.dataTransfer.effectAllowed = "move"; } catch (e) {} };
  window.bf14DragOver = function (ev) { ev.preventDefault(); var col = ev.currentTarget; if (col) col.classList.add("over"); };
  window.bf14DragLeave = function (ev) { var col = ev.currentTarget; if (col) col.classList.remove("over"); };
  window.bf14Drop = function (ev, colId) {
    ev.preventDefault(); var col = ev.currentTarget; if (col) col.classList.remove("over");
    var payload = ""; try { payload = ev.dataTransfer.getData("text/plain"); } catch (e) {}
    if (!payload) return; var kind = payload.split(":")[0], id = payload.slice(kind.length + 1);
    if (kind === "card") { var c = nbCards(); c.forEach(function (x) { if (x.id === id) x.collection = colId; }); nbSaveCards(c); }
    if (kind === "note") { var n = nbNotes(); n.forEach(function (x) { if (x.id === id) x.collection = colId; }); b14Set("bf14-notes", n); }
    window.bfGo14("notebook14");
  };
  window.bf14PrintCard = function (id) { var c = nbCards().filter(function (x) { return x.id === id; })[0]; if (c) window.bf14PrintCards("Flashcard — " + String(c.q).slice(0, 60), [c]); };
  window.bf14PrintNote = function (id) { var n = nbNotes().filter(function (x) { return x.id === id; })[0]; if (n) window.bf14PrintNotes("Note — " + n.title, [{ title: n.title, body: n.text }]); };
  window.bf14PrintNbCards = function () { window.bf14PrintCards("Notebook flashcards", nbCards()); };
  window.bf14PrintCol = function (colId) {
    var col = nbCols().filter(function (c) { return c.id === colId; })[0]; if (!col) return;
    var cc = nbCards().filter(function (c) { return (c.collection || "unfiled") === colId; });
    var nn = nbNotes().filter(function (n) { return (n.collection || "unfiled") === colId; }).map(function (n) { return { title: n.title, body: n.text }; });
    if (!cc.length && !nn.length) { toast("That collection is empty."); return; }
    dlFile(slug("collection-" + col.name) + ".html", printDoc("Collection — " + col.name, (cc.length ? cardsPrintInner(cc) : "") + (nn.length ? '<h2>Notes</h2>' + notesPrintInner(nn) : "")));
    toast("Print file downloaded: " + col.name);
  };
  window.bf14PrintNotebook = function () {
    var cc = nbCards(); var nn = nbNotes().map(function (n) { return { title: n.title, body: n.text, meta: "Collection: " + ((nbCols().filter(function (c) { return c.id === (n.collection || "unfiled"); })[0] || {}).name || "Unfiled") }; });
    if (!cc.length && !nn.length) { toast("Your notebook is empty."); return; }
    dlFile("barforge-notebook.html", printDoc("Missed-Question Notebook", (cc.length ? cardsPrintInner(cc) : "") + (nn.length ? '<h2>Notes</h2>' + notesPrintInner(nn) : "")));
    toast("Print file downloaded: whole notebook");
  };

  /* ==========================================================================
     FEATURE 3 — NEXTGEN QSETS & SKILLS SNAPSHOTS
     The sets are the simulator's own window.SIM_IQS (25 distinct integrated
     question sets) — presented here in an exam-style two-pane interface,
     not duplicated or re-authored. Kinds: one (single MCQ), two (pick two),
     short (short answer vs model), draft (drafting vs model).
     ========================================================================== */
  var SNAP14 = [
    { skill: "Attack an integrated set", tip: "Read the call of each question before the facts. The questions tell you which facts matter; reading cold wastes the first ten minutes.", drill: "Before your next set, list each question's call in one line. Then read the facts and tick off where each call is answered." },
    { skill: "Manage the 3-hour session", tip: "A NextGen session is 3 hours. Budget roughly: 60% on integrated sets, 40% on standalone items, and never let one set eat more than its share — flag and move.", drill: "In practice sets, set a visible timer per set: (set questions ÷ total questions) × session minutes. Stop when it rings." },
    { skill: "Two-correct questions", tip: "'Select two' items are two true/false tests stapled together. Judge each option on its own truth — never pick a second option just because the first felt lonely.", drill: "Cover all but one option and mark it T or F. Repeat for each. Then pick the two marked true." },
    { skill: "Short answers: rule first", tip: "A 2–3 sentence short answer scores on the rule and its decisive fact. Open with the rule, name the fact that triggers it, end with the consequence. No throat-clearing.", drill: "Rewrite one model short answer from memory in exactly three sentences: rule / key fact / result." },
    { skill: "Drafting tasks", tip: "Drafting items grade the moves, not the prose: identify the document's job (persuade, advise, memorialize), hit every point-sheet element, keep the client's facts, invent none.", drill: "Before drafting, spend 2 minutes listing the point-sheet moves as headings. Draft under the headings." },
    { skill: "Use the exhibits", tip: "In integrated sets, documents are evidence, not decoration. A date, a signature block, or one clause usually decides one question outright.", drill: "For each exhibit, write one line: 'This proves / defeats ___ because ___' before answering." },
    { skill: "Evolving facts", tip: "Later questions add facts that change earlier answers. When new facts appear, re-ask: does this change jurisdiction, the rule, or only the remedy?", drill: "After finishing a set, re-read question 1 with the final facts and check whether your answer still holds." },
    { skill: "Flag and return", tip: "The interface lets you move on. A stuck question costs the same points as an easy one — bank the easy points first, then spend the surplus on the hard ones.", drill: "Practice with a hard rule: 90 seconds without progress = flag, move, return with what's left." },
    { skill: "Spot the second subject", tip: "Integrated sets pair subjects on purpose — a contract dispute hiding a jurisdiction question. When a set feels one-note, ask what the other subject is testing.", drill: "Name both subjects of a set before answering; the set list shows them — check yourself after." },
    { skill: "Conclusions earn nothing alone", tip: "'The motion should be granted' with no rule and no fact earns no credit anywhere on the NextGen exam. Every answer: rule, decisive fact, result.", drill: "Grade your last short answer: underline the rule in one color, the decisive fact in another. Anything unlined is filler." },
    { skill: "Pace the writing", tip: "Performance-style writing rewards completeness over polish. A finished rough answer beats a beautiful half. Outline for 10% of the time, write for 80%, check the call for 10%.", drill: "Time a drafting answer in thirds and stop each phase when the clock says so — especially the outline." },
    { skill: "Read the call's verb", tip: "'Advise', 'evaluate', 'draft', and 'identify' demand different products. The verb in the call is the rubric's first line.", drill: "Circle the verb in every call this week. If your answer's shape doesn't match the verb, rewrite the opening line." }
  ];

  function iqsSets() { try { return window.SIM_IQS || []; } catch (e) { return []; } }
  function vQSets() {
    var QS = S14.qs;
    if (QS) return vQsRun();
    var sets = iqsSets();
    var h = head("NextGen QSets & Skills Snapshots", "The simulator's own " + sets.length + " distinct integrated question sets — the same sets, presented in an exam-style interface: facts on the left, questions on the right, one evolving fact pattern per set, mixing multiple-choice, select-two, short-answer, and drafting questions. Nothing here is duplicated or newly invented.");
    h += '<div class="bf14-snap">' + SNAP14.map(function (s, i) {
      return card('<div style="font-weight:700;font-size:14.5px;">Skills Snapshot · ' + esc(s.skill) + '</div><div style="font-size:13.5px;line-height:1.6;margin-top:5px;">' + esc(s.tip) + '</div>' + (S14.snapOpen === i ? '<div class="bf14-why"><b>Try it:</b> ' + esc(s.drill) + '</div>' : '<div style="margin-top:7px;">' + btn("Try-it drill", "bf14Snap(" + i + ")") + '</div>'));
    }).join("") + '</div>';
    h += card('<div style="font-weight:700;margin-bottom:6px;">Integrated question sets (' + sets.length + ')</div>'
      + sets.map(function (s, i) {
          var kinds = {}; (s.qs || []).forEach(function (q) { kinds[q.kind] = (kinds[q.kind] || 0) + 1; });
          var klabel = Object.keys(kinds).map(function (k) { return kinds[k] + " " + (k === "one" ? "MCQ" : k === "two" ? "select-two" : k === "short" ? "short answer" : "drafting"); }).join(" · ");
          return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);"><div style="font-size:14px;line-height:1.5;"><b>' + esc(s.title) + '</b><br><span style="opacity:.75;font-size:12.5px;">' + esc((s.subjects || []).join(" + ")) + ' · ' + klabel + '</span></div><div>' + btn("Start set", "bf14QsStart(" + i + ")") + '</div></div>';
        }).join(""));
    return h;
  }
  window.bf14Snap = function (i) { S14.snapOpen = (S14.snapOpen === i ? null : i); window.bfGo14("qsets14"); };
  window.bf14QsStart = function (i) {
    S14.qs = { idx: i, picked: {}, text: {}, revealed: {}, self: {}, secs: 0, done: false };
    stopT(); S14.timer = setInterval(function () { var el = document.getElementById("bf14-qs-clock"); if (el && S14.qs) { S14.qs.secs++; el.textContent = Math.floor(S14.qs.secs / 60) + ":" + String(S14.qs.secs % 60).padStart(2, "0"); } }, 1000);
    window.bfGo14("qsets14");
  };
  function qsScore() {
    var QS = S14.qs, set = iqsSets()[QS.idx], auto = 0, autoTot = 0, selfOk = 0, selfTot = 0;
    (set.qs || []).forEach(function (q, i) {
      if (q.kind === "one") { autoTot++; if ((QS.picked[i] || [])[0] === q.correct) auto++; }
      else if (q.kind === "two") { autoTot++; var p = (QS.picked[i] || []).slice().sort().join(","), c = (q.corrects || []).slice().sort().join(","); if (p === c) auto++; }
      else { selfTot++; if (QS.self[i] === "got") selfOk++; }
    });
    return { auto: auto, autoTot: autoTot, selfOk: selfOk, selfTot: selfTot };
  }
  function vQsRun() {
    var QS = S14.qs, set = iqsSets()[QS.idx];
    if (!set) { S14.qs = null; return vQSets(); }
    var h = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><div style="font-size:19px;font-weight:800;">' + esc(set.title) + '</div><div style="font-size:13.5px;">Session clock <b id="bf14-qs-clock">0:00</b> · ' + esc((set.subjects || []).join(" + ")) + '</div><div>' + btn("Exit set", "bf14QsExit()") + '</div></div>';
    h += '<div class="bf14-exam"><div class="bf14-card bf14-facts" style="margin:0;"><div style="font-weight:700;margin-bottom:6px;">Fact pattern &amp; documents</div><div style="font-size:14px;line-height:1.7;">' + esc(set.facts) + '</div></div><div>'
      + (set.qs || []).map(function (q, i) {
          var body = "";
          if (q.kind === "one" || q.kind === "two") {
            var need = q.kind === "two" ? 2 : 1;
            var picked = QS.picked[i] || [];
            body = '<div style="margin:6px 0;">' + (q.options || []).map(function (o, oi) {
              var cls = "bf14-opt";
              if (QS.done) { var corr = q.kind === "two" ? (q.corrects || []) : [q.correct]; if (corr.indexOf(oi) !== -1 && picked.indexOf(oi) !== -1) cls += " right"; else if (corr.indexOf(oi) !== -1) cls += " missed"; else if (picked.indexOf(oi) !== -1) cls += " wrong"; }
              else if (picked.indexOf(oi) !== -1) cls += " sel";
              return '<button class="' + cls + '" onclick="bf14QsPick(' + i + ',' + oi + ',' + need + ')"' + (QS.done ? " disabled" : "") + '><b>' + letters(oi) + '.</b> ' + esc(o) + '</button>';
            }).join("") + '</div>'
            + (QS.done ? '<div class="bf14-why">' + esc(q.expl || "") + '</div>' : "");
          } else {
            body = '<textarea class="bf14-ta" rows="4" placeholder="' + (q.kind === "draft" ? "Draft your response here…" : "Write your short answer here (2–3 sentences)…") + '" oninput="bf14QsText(' + i + ',this.value)"' + (QS.done ? " disabled" : "") + '>' + esc(QS.text[i] || "") + '</textarea>'
              + (QS.revealed[i] ? '<div class="bf14-why"><b>Model answer:</b> ' + esc(q.model || "") + (q.rubric ? '<div style="margin-top:8px;"><b>Rubric points:</b> ' + esc(Array.isArray(q.rubric) ? q.rubric.join(" · ") : q.rubric) + '</div>' : "") + '<div style="margin-top:8px;">Grade yourself honestly: ' + btn(QS.self[i] === "got" ? "✓ Got it" : "Got it", "bf14QsSelf(" + i + ",'got')") + " " + btn(QS.self[i] === "missed" ? "✓ Missed it" : "Missed it", "bf14QsSelf(" + i + ",'missed')") + '</div></div>'
                : '<div style="margin-top:7px;">' + btn("Reveal model answer", "bf14QsReveal(" + i + ")") + '</div>');
          }
          return card('<div style="font-size:12px;opacity:.75;">Question ' + (i + 1) + ' of ' + set.qs.length + ' · ' + (q.kind === "one" ? "Multiple choice" : q.kind === "two" ? "Select exactly two" : q.kind === "short" ? "Short answer" : "Drafting") + '</div><div style="font-size:14.5px;line-height:1.6;margin-top:4px;">' + esc(q.prompt) + '</div>' + body);
        }).join("")
      + (QS.done ? (function () { var sc = qsScore(); return card('<div style="font-size:20px;font-weight:800;">Set complete</div><div style="font-size:14px;line-height:1.6;">Auto-scored questions: <b>' + sc.auto + ' / ' + sc.autoTot + '</b>' + (sc.selfTot ? ' · Written questions you marked “Got it”: <b>' + sc.selfOk + ' / ' + sc.selfTot + '</b> (self-graded against the model answers)' : "") + '</div><div style="margin-top:8px;">' + btn("Back to all sets", "bf14QsExit()") + '</div>'); })()
        : '<div style="margin:10px 0;">' + btn("Submit set", "bf14QsSubmit()") + '</div>')
      + '</div></div>';
    return h;
  }
  window.bf14QsPick = function (qi, oi, need) {
    var QS = S14.qs; if (!QS || QS.done) return;
    var cur = (QS.picked[qi] || []).slice();
    if (need === 1) cur = [oi];
    else { var at = cur.indexOf(oi); if (at !== -1) cur.splice(at, 1); else { if (cur.length >= need) { toast("Pick exactly " + need + "."); return; } cur.push(oi); } }
    QS.picked[qi] = cur; window.bfGo14("qsets14");
  };
  window.bf14QsText = function (qi, v) { if (S14.qs) S14.qs.text[qi] = v; };
  window.bf14QsReveal = function (qi) { if (S14.qs) { S14.qs.revealed[qi] = true; window.bfGo14("qsets14"); } };
  window.bf14QsSelf = function (qi, g) { if (S14.qs) { S14.qs.self[qi] = g; window.bfGo14("qsets14"); } };
  window.bf14QsSubmit = function () { if (S14.qs) { S14.qs.done = true; stopT(); try { var days = b14Get("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); b14Set("barforge-activity-v1", days); } } catch (e) {} window.bfGo14("qsets14"); } };
  window.bf14QsExit = function () { S14.qs = null; stopT(); window.bfGo14("qsets14"); };

  /* ==========================================================================
     FEATURE 4 — RUBRIC ESSAY GRADER
     Rubric + model-answer comparison. The student writes an essay, then
     scores it call-by-call against the essay's official calls (from the
     archive's BF_FULL_ESSAYS data) on Issue / Rule / Analysis / Conclusion,
     plus Organization. Feedback lists what was missed and the archive's
     per-essay "what to add for a perfect score" items. This is NOT
     automatic AI grading of free text — labeled as such in the app.
     ========================================================================== */
  function fullEssays() { try { return window.BF_FULL_ESSAYS || []; } catch (e) { return []; } }
  var bf14TextWaiters = {};
  function bf14LoadEssayText(exam, cb) {
    window.BF_ESSAY_TEXT = window.BF_ESSAY_TEXT || {};
    if (window.BF_ESSAY_TEXT[exam]) { cb(true); return; }
    if (bf14TextWaiters[exam]) { bf14TextWaiters[exam].push(cb); return; }
    bf14TextWaiters[exam] = [cb];
    var sc = document.createElement("script");
    sc.src = "assets/js/essay-answers/" + String(exam).toLowerCase().replace(/\s+/g, "-") + ".js";
    function done(ok) { var q = bf14TextWaiters[exam] || []; delete bf14TextWaiters[exam]; q.forEach(function (f) { f(ok && !!window.BF_ESSAY_TEXT[exam]); }); }
    sc.onload = function () { done(true); }; sc.onerror = function () { done(false); };
    document.head.appendChild(sc);
  }
  var COMP14 = [["issue", "Issue identification"], ["rule", "Rule statement"], ["analysis", "Analysis"], ["conclusion", "Conclusion"]];
  function vGrader() {
    var essays = fullEssays();
    var G = S14.grade;
    var h = head("Rubric Essay Grader", "Write an essay, then grade it the way a rubric grader works: call by call, component by component — Issue identification, Rule statement, Analysis, Conclusion, Organization — measured against the essay's official calls and the published sample answers in the archive. <b>Honest label: this is rubric + model-answer comparison grading, not automatic AI grading of free text.</b> Nothing reads your essay for you; the scoring matrix below is where the grading happens, and the feedback is generated from what the matrix shows.");
    if (!essays.length) return h + card("The essay archive has not loaded.");
    var idx = (G && typeof G.idx === "number") ? G.idx : 0;
    var e = essays[idx];
    h += card('<label style="font-size:13px;">Pick an essay from the archive (' + essays.length + ' essays)<br><select class="bf14-sel" id="bf14-g-essay" onchange="bf14GradePick()" style="max-width:100%;">'
      + essays.map(function (x, i) { return '<option value="' + i + '"' + (i === idx ? " selected" : "") + '>' + esc(x.exam) + ' · Essay ' + x.n + ' · ' + esc(x.subj) + '</option>'; }).join("") + '</select></label>'
      + '<div style="font-size:14px;line-height:1.65;margin-top:10px;"><b>The question (opening):</b> ' + esc(e.hook) + '…</div>'
      + ((e.calls || []).length ? '<div style="font-size:14px;font-weight:700;margin-top:10px;">The calls — what the question asks</div><ol style="font-size:13.5px;line-height:1.6;margin:4px 0 0 18px;padding:0;">' + e.calls.map(function (c) { return '<li style="margin:4px 0;">' + esc(c) + '</li>'; }).join("") + '</ol>' : "")
      + '<div style="margin-top:10px;">' + btn("Read the published sample answers", "bf14GradeSamples()") + ' <span style="font-size:12.5px;opacity:.75;">BOLE publishes two sample candidate answers per essay and no grades for them; they are the comparison benchmark, not a score key.</span></div>'
      + '<div id="bf14-g-samples"></div>');
    h += card('<div style="font-weight:700;">Write your essay</div>'
      + '<div style="font-size:12.5px;opacity:.78;margin:4px 0;">Exam pace is 30 minutes per MEE-style essay. Timer is optional and only for pacing — it does not affect grading.</div>'
      + '<textarea class="bf14-ta" id="bf14-g-text" rows="14" placeholder="Write your full essay answer here…" oninput="bf14GradeText(this.value)">' + esc((G && G.text) || "") + '</textarea>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;"><span style="font-size:13px;">Words: <b id="bf14-g-words">' + wordCount((G && G.text) || "") + '</b></span><span>' + btn("Start 30:00 timer", "bf14GradeTimer()") + ' <b id="bf14-g-clock"></b></span></div>'
      + '<div style="margin-top:10px;">' + btn("Score it with the rubric", "bf14GradeScore()") + '</div>');
    if (G && G.scored) h += vGradeReport(e, G);
    else h += card('<div style="font-weight:700;margin-bottom:6px;">The scoring matrix</div><div style="font-size:13.5px;line-height:1.6;">After writing, mark each call honestly: did your essay <b>spot the issue</b>, <b>state the governing rule</b>, <b>apply the rule to these facts</b>, and <b>reach a conclusion</b>? Use “Partly” when the element is present but thin. The component scores and feedback are computed from this matrix plus your essay\'s length and paragraphing for Organization — then compared against the published samples and the “perfect score” list.</div>' + rubricMatrix(e, G));
    return h;
  }
  function wordCount(t) { return String(t || "").trim() ? String(t).trim().split(/\s+/).length : 0; }
  function rubricMatrix(e, G) {
    var marks = (G && G.marks) || {};
    return '<div class="bf14-tablewrap"><table class="bf14-table"><tr><th style="min-width:200px;">Call</th>' + COMP14.map(function (c) { return '<th>' + c[1] + '</th>'; }).join("") + '</tr>'
      + (e.calls || []).map(function (call, ci) {
          return '<tr><td>' + esc(call) + '</td>' + COMP14.map(function (c) {
            var cur = (marks[ci] || {})[c[0]] || "";
            return '<td><span class="bf14-seg">' + [["yes", "Yes"], ["part", "Partly"], ["no", "No"]].map(function (o) { return '<button class="' + (cur === o[0] ? "on" : "") + '" onclick="bf14Mark(' + ci + ',\'' + c[0] + '\',\'' + o[0] + '\')">' + o[1] + '</button>'; }).join("") + '</span></td>';
          }).join("") + '</tr>';
        }).join("") + '</table></div>';
  }
  function vGradeReport(e, G) {
    var marks = G.marks || {}, nCalls = Math.max(1, (e.calls || []).length);
    var comp = {};
    COMP14.forEach(function (c) {
      var sum = 0; (e.calls || []).forEach(function (call, ci) { var m = (marks[ci] || {})[c[0]]; sum += m === "yes" ? 1 : m === "part" ? 0.5 : 0; });
      comp[c[0]] = Math.round((sum / nCalls) * 10 * 10) / 10;
    });
    var words = wordCount(G.text), paras = String(G.text || "").split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    var org = Math.max(1, Math.min(10, Math.round(((words >= 350 ? 5 : words >= 200 ? 3.5 : words >= 80 ? 2 : 0.5) + (paras >= 3 ? 3 : paras === 2 ? 2 : 0.5) + ((e.calls || []).length > 1 && paras >= (e.calls || []).length ? 2 : 1)) * 10) / 10));
    comp.organization = org;
    var overall = Math.round(((comp.issue + comp.rule + comp.analysis + comp.conclusion + comp.organization) / 5) * 10) / 10;
    var fb = {
      issue: "Calls fully spotted: " + (e.calls || []).filter(function (c, ci) { return (marks[ci] || {}).issue === "yes"; }).length + " of " + nCalls + ". Any call left unspotted is points that no amount of good writing elsewhere can recover — graders score the calls that are asked.",
      rule: "Rules fully stated: " + (e.calls || []).filter(function (c, ci) { return (marks[ci] || {}).rule === "yes"; }).length + " of " + nCalls + ". Compare your rule statements against the published samples: a scoring rule names its elements and its exceptions, not just its conclusion.",
      analysis: "Calls with full application: " + (e.calls || []).filter(function (c, ci) { return (marks[ci] || {}).analysis === "yes"; }).length + " of " + nCalls + ". Analysis credit comes from tying the rule to the specific facts given — dates, amounts, who knew what — not from restating the rule in fact-colored words.",
      conclusion: "Calls with a definite conclusion: " + (e.calls || []).filter(function (c, ci) { return (marks[ci] || {}).conclusion === "yes"; }).length + " of " + nCalls + ". Every call deserves a bottom line, even a hedged one ('likely liable, because…').",
      organization: "Based on " + words + " words in " + paras + " paragraph(s). The published samples run several paragraphs, roughly one per call, with the call answered before moving on. Length alone earns nothing — this component only measures structure."
    };
    var rows = COMP14.concat([["organization", "Organization"]]).map(function (c) {
      return '<tr><td><b>' + c[1] + '</b></td><td style="white-space:nowrap;"><b>' + comp[c[0]] + ' / 10</b></td><td>' + esc(fb[c[0]]) + '</td></tr>';
    }).join("");
    return card('<div style="font-size:20px;font-weight:800;">Rubric result — ' + overall + ' / 10 overall</div>'
      + '<div style="font-size:12.5px;opacity:.78;margin-top:3px;">A practice yardstick on the NY essay 1–10 relative scale, computed from your scoring matrix — rubric + model-answer comparison, not automatic AI grading and not an official score.</div>'
      + '<div class="bf14-tablewrap"><table class="bf14-table"><tr><th>Component</th><th>Score</th><th>Feedback</th></tr>' + rows + '</table></div>'
      + rubricMatrix(e, G)
      + ((e.adds || []).length ? '<div style="font-weight:700;margin-top:12px;">What to add for a perfect score (from this essay\'s archive entry)</div><ul style="font-size:13.5px;line-height:1.65;margin:6px 0 0 18px;padding:0;">' + e.adds.map(function (a) { return '<li style="margin:5px 0;">' + esc(a) + '</li>'; }).join("") + '</ul>' : "")
      + '<div style="margin-top:10px;">' + btn("Update scores", "bf14GradeScore()") + " " + btn("Read the published sample answers", "bf14GradeSamples()") + '</div><div id="bf14-g-samples"></div>');
  }
  window.bf14GradePick = function () { var i = parseInt(val("bf14-g-essay"), 10) || 0; S14.grade = { idx: i, text: "", marks: {}, scored: false }; window.bfGo14("grader14"); };
  window.bf14GradeText = function (v) { if (!S14.grade) S14.grade = { idx: 0, text: "", marks: {}, scored: false }; S14.grade.text = v; var el = document.getElementById("bf14-g-words"); if (el) el.textContent = wordCount(v); };
  window.bf14Mark = function (ci, comp, v) { if (!S14.grade) S14.grade = { idx: 0, text: "", marks: {}, scored: false }; var ta = document.getElementById("bf14-g-text"); if (ta) S14.grade.text = ta.value; (S14.grade.marks[ci] = S14.grade.marks[ci] || {})[comp] = v; window.bfGo14("grader14"); };
  window.bf14GradeScore = function () {
    if (!S14.grade) S14.grade = { idx: 0, text: "", marks: {}, scored: false };
    var ta = document.getElementById("bf14-g-text"); if (ta) S14.grade.text = ta.value;
    if (!wordCount(S14.grade.text)) { toast("Write the essay first — the rubric grades what is on the page."); return; }
    S14.grade.scored = true;
    try { var log = b14Get("bf14-essaygrades", []); var e = fullEssays()[S14.grade.idx]; log.unshift({ ts: Date.now(), exam: e ? e.exam : "", n: e ? e.n : 0, subj: e ? e.subj : "", words: wordCount(S14.grade.text) }); b14Set("bf14-essaygrades", log.slice(0, 50)); var days = b14Get("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); b14Set("barforge-activity-v1", days); } } catch (err) {}
    window.bfGo14("grader14");
  };
  window.bf14GradeTimer = function () {
    stopT(); var left = 30 * 60;
    S14.timer = setInterval(function () { left--; var el = document.getElementById("bf14-g-clock"); if (!el) { stopT(); return; } el.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); if (left <= 0) { stopT(); el.textContent = "Time — pencils down."; } }, 1000);
    toast("30-minute essay timer started.");
  };
  window.bf14GradeSamples = function () {
    var G = S14.grade || { idx: 0 }; var e = fullEssays()[G.idx || 0]; if (!e) return;
    var stage = document.getElementById("bf14-g-samples"); if (stage) stage.innerHTML = '<div style="font-size:13.5px;padding:8px 0;">Loading the published text…</div>';
    bf14LoadEssayText(e.exam, function () {
      var t = (window.BF_ESSAY_TEXT[e.exam] || {})[e.n];
      var el = document.getElementById("bf14-g-samples"); if (!el) return;
      if (!t) { el.innerHTML = '<div style="font-size:13.5px;padding:8px 0;">The embedded text for this administration could not be loaded. The official document is in the Essay Archive view.</div>'; return; }
      function paras(a) { return (a || []).map(function (p) { return '<p style="margin:0 0 9px;">' + esc(p) + '</p>'; }).join(""); }
      el.innerHTML = '<div style="font-size:14.5px;font-weight:800;margin:12px 0 4px;">Published Sample Answer 1 — compare paragraph by paragraph</div><div style="font-size:14px;line-height:1.75;">' + paras(t.a1) + '</div>'
        + '<div style="font-size:14.5px;font-weight:800;margin:14px 0 4px;">Published Sample Answer 2</div><div style="font-size:14px;line-height:1.75;">' + paras(t.a2) + '</div>';
    });
  };

  /* ==========================================================================
     FEATURE 5 — ADAPTIVE PLANNER & CALENDAR
     Adapts from this browser's real local activity only:
       - barforge-qstats-v1 (per-doctrine attempts/wrong, incl. QBank results)
       - barforge-missed-v1 (missed questions awaiting review)
       - barforge-activity-v1 (days with recorded study activity)
     Missed days move unfinished tasks forward; subjects under 60% accuracy
     gain targeted drill tasks. No server, no sync — labeled in-app.
     ========================================================================== */
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function planSettings() { return b14Get("bf14-settings", { days: [1, 2, 3, 4, 5], hours: 2, partTime: false }); }
  function weekStart(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function weakSubjects() {
    var stats = b14Get("barforge-qstats-v1", {}), by = {};
    Object.keys(stats).forEach(function (k) { var s = stats[k]; if (!s || !s.sid) return; by[s.sid] = by[s.sid] || { sid: s.sid, name: s.sname || subjName(s.sid), att: 0, wrong: 0 }; by[s.sid].att += s.attempts || 0; by[s.sid].wrong += s.wrong || 0; });
    return Object.keys(by).map(function (k) { var b = by[k]; b.acc = b.att ? Math.round(((b.att - b.wrong) / b.att) * 100) : 100; return b; }).filter(function (b) { return b.att >= 3; }).sort(function (a, b) { return a.acc - b.acc; });
  }
  function genPlan() {
    var st = planSettings(), ws = weekStart(new Date()), wk = dayKey(ws);
    var plan = b14Get("bf14-plan", null);
    if (plan && plan.week === wk && plan.sig === JSON.stringify(st)) return plan;
    var weak = weakSubjects();
    var rotation = weak.length ? weak.map(function (w) { return w.sid; }) : SUBJ_IDS.slice();
    SUBJ_IDS.forEach(function (id) { if (rotation.indexOf(id) === -1) rotation.push(id); });
    var tasks = [], ri = 0;
    for (var d = 0; d < 7; d++) {
      var date = new Date(ws); date.setDate(date.getDate() + d);
      if (st.days.indexOf(date.getDay()) === -1) continue;
      var key = dayKey(date), budget = Math.round(st.hours * 60 * (st.partTime ? 0.6 : 1)), used = 0;
      function add(title, detail, mins, kind) { if (used >= budget) return; tasks.push({ id: "t" + key + "-" + tasks.length, date: key, title: title, detail: detail, mins: mins, kind: kind, done: false, moved: false }); used += mins; }
      var sid = rotation[ri++ % rotation.length];
      add("Questions — " + subjName(sid), "Custom QBank or lecture test set; turn every miss into a flashcard.", 45, "questions");
      add("Lecture & resources — " + subjName(rotation[ri++ % rotation.length]), "One chapter, all three workspace tabs.", 40, "lecture");
      if (d % 2 === 0) add("Flashcard review", "Notebook cards + due chapter cards.", 20, "cards");
      if (d === 2) add("Essay practice", "One archive essay, 30 minutes, then grade it with the Rubric Essay Grader.", 45, "essay");
      if (d === 4) add("NextGen integrated set", "One QSet in the exam-style interface.", 35, "qset");
      add("Missed-question review", "Clear the oldest misses in Missed-Question Review.", 15, "review");
    }
    plan = { week: wk, sig: JSON.stringify(st), tasks: tasks, log: [{ ts: Date.now(), msg: "Plan built for the week of " + wk + " from your settings" + (weak.length ? " and your weakest subjects so far (" + weak.slice(0, 3).map(function (w) { return w.name + " " + w.acc + "%"; }).join(", ") + ")" : "") + "." }] };
    b14Set("bf14-plan", plan);
    return plan;
  }
  function adaptPlan(plan) {
    var today = todayKey(), changed = false;
    var st = planSettings();
    // 1) missed days: unfinished tasks on past days move to the next study day (today or later)
    plan.tasks.forEach(function (t) {
      if (t.done || t.date >= today) return;
      var nd = new Date(); var guard = 0;
      while ((dayKey(nd) < t.date || st.days.indexOf(nd.getDay()) === -1) && guard++ < 14) nd.setDate(nd.getDate() + 1);
      var from = t.date; t.date = dayKey(nd); t.moved = true; changed = true;
      plan.log.unshift({ ts: Date.now(), msg: "Moved “" + t.title + "” from " + from + " to " + t.date + " — that day's work wasn't checked off." });
    });
    // 2) low scores: add targeted drills for subjects under 60%
    weakSubjects().filter(function (w) { return w.acc < 60; }).forEach(function (w) {
      var exists = plan.tasks.some(function (t) { return t.kind === "drill" && t.title.indexOf(w.name) !== -1 && t.date >= today; });
      if (exists) return;
      var nd = new Date(); var guard = 0;
      while (st.days.indexOf(nd.getDay()) === -1 && guard++ < 14) nd.setDate(nd.getDate() + 1);
      plan.tasks.push({ id: "t-drill-" + w.sid + "-" + plan.week, date: dayKey(nd), title: "Targeted drill — " + w.name, detail: "Accuracy is " + w.acc + "% over " + w.att + " attempts in this browser. Run a Custom QBank set on your weakest subtopic, then make flashcards from the misses.", mins: 30, kind: "drill", done: false, moved: false });
      plan.log.unshift({ ts: Date.now(), msg: "Added a targeted " + w.name + " drill — accuracy " + w.acc + "% is under the 60% line." });
      changed = true;
    });
    if (changed) b14Set("bf14-plan", plan);
    return plan;
  }
  function vPlanner() {
    var st = planSettings();
    var plan = adaptPlan(genPlan());
    var ws = weekStart(new Date());
    var actDays = b14Get("barforge-activity-v1", []);
    var weak = weakSubjects();
    var h = head("Adaptive Planner & Calendar", "<b>Honest label:</b> this planner adapts from your activity and scores stored in <b>this browser only</b> — there is no server and nothing syncs between devices. Miss a scheduled day and its unfinished tasks move forward; drop under 60% in a subject and a targeted drill is added.");
    h += card('<div style="font-weight:700;margin-bottom:8px;">Your settings</div>'
      + '<div style="font-size:13.5px;margin-bottom:5px;">Study days</div><div>' + [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<button class="bf14-btn' + (st.days.indexOf(d) !== -1 ? " on" : "") + '" onclick="bf14PlanDay(' + d + ')">' + DOW[d] + '</button>'; }).join("") + '</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:10px;"><label style="font-size:13.5px;">Hours per study day <select class="bf14-sel" id="bf14-p-hours" onchange="bf14PlanHours()">' + [1, 1.5, 2, 3, 4, 5, 6].map(function (x) { return '<option value="' + x + '"' + (st.hours === x ? " selected" : "") + '>' + x + '</option>'; }).join("") + '</select></label>'
      + '<button class="bf14-btn' + (st.partTime ? " on" : "") + '" onclick="bf14PlanPartTime()">Part-time mode: ' + (st.partTime ? "ON — lighter daily load" : "off") + '</button>'
      + btn("Rebuild this week's plan", "bf14PlanRebuild()") + '</div>'
      + '<div style="font-size:12.5px;opacity:.75;margin-top:7px;">Changing settings rebuilds the week. Part-time mode keeps the same days at about 60% of the load.</div>');
    // week grid
    var daysHtml = "";
    for (var d = 0; d < 7; d++) {
      var date = new Date(ws); date.setDate(date.getDate() + d);
      var key = dayKey(date), isToday = key === todayKey(), isStudy = st.days.indexOf(date.getDay()) !== -1;
      var dt = plan.tasks.filter(function (t) { return t.date === key; });
      daysHtml += '<div class="bf14-day' + (isToday ? " today" : "") + (isStudy ? "" : " off") + '"><div style="font-weight:700;font-size:12.5px;">' + DOW[date.getDay()] + ' ' + (date.getMonth() + 1) + '/' + date.getDate() + (isToday ? " · Today" : "") + (actDays.indexOf(key) !== -1 ? ' · <span title="Study activity recorded">studied</span>' : "") + '</div>'
        + (dt.length ? dt.map(function (t) { return '<div class="bf14-task' + (t.done ? " done" : "") + (t.moved ? " moved" : "") + '">' + esc(t.title) + ' <span style="opacity:.65;">· ' + t.mins + 'm' + (t.moved ? " · moved" : "") + '</span></div>'; }).join("") : '<div style="font-size:12px;opacity:.6;margin-top:4px;">' + (isStudy ? "No tasks." : "Rest day.") + '</div>')
        + '</div>';
    }
    h += card('<div style="font-weight:700;">This week</div><div class="bf14-week">' + daysHtml + '</div>');
    var todayTasks = plan.tasks.filter(function (t) { return t.date === todayKey(); });
    h += card('<div style="font-weight:700;margin-bottom:6px;">Today\'s tasks — check them off as you finish</div>'
      + (todayTasks.length ? todayTasks.map(function (t) {
          return '<label style="display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-bottom:1px solid var(--border-color);cursor:pointer;"><input type="checkbox" ' + (t.done ? "checked" : "") + ' onchange="bf14TaskToggle(\'' + t.id + '\')" style="margin-top:3px;width:17px;height:17px;"><span style="font-size:14px;line-height:1.55;"><b>' + esc(t.title) + '</b> · ' + t.mins + ' min<br><span style="opacity:.78;">' + esc(t.detail) + '</span></span></label>';
        }).join("") : '<div style="font-size:13.5px;">No tasks scheduled for today. If today is one of your study days, rebuild the plan; otherwise, rest is part of the plan.</div>'));
    h += card('<div style="font-weight:700;margin-bottom:6px;">How the plan adapted</div>'
      + (plan.log.length ? plan.log.slice(0, 8).map(function (l) { return '<div style="font-size:13.5px;padding:4px 0;border-bottom:1px solid var(--border-color);">' + esc(l.msg) + '</div>'; }).join("") : '<div style="font-size:13.5px;">No adaptations yet.</div>')
      + (weak.length ? '<div style="font-size:13.5px;margin-top:8px;">Weakest subjects in this browser: ' + weak.slice(0, 4).map(function (w) { return esc(w.name) + " " + w.acc + "% (" + w.att + " attempts)"; }).join(" · ") + '</div>' : '<div style="font-size:13.5px;margin-top:8px;">No scored questions in this browser yet — do a lecture test or a Custom QBank set and the planner will start adapting to real scores.</div>'));
    return h;
  }
  window.bf14PlanDay = function (d) { var st = planSettings(); var i = st.days.indexOf(d); if (i !== -1) st.days.splice(i, 1); else st.days.push(d); if (!st.days.length) st.days = [d]; b14Set("bf14-settings", st); b14Set("bf14-plan", null); window.bfGo14("planner14"); };
  window.bf14PlanHours = function () { var st = planSettings(); st.hours = parseFloat(val("bf14-p-hours")) || 2; b14Set("bf14-settings", st); b14Set("bf14-plan", null); window.bfGo14("planner14"); };
  window.bf14PlanPartTime = function () { var st = planSettings(); st.partTime = !st.partTime; b14Set("bf14-settings", st); b14Set("bf14-plan", null); window.bfGo14("planner14"); };
  window.bf14PlanRebuild = function () { b14Set("bf14-plan", null); toast("Plan rebuilt from your settings and scores."); window.bfGo14("planner14"); };
  window.bf14TaskToggle = function (id) { var plan = b14Get("bf14-plan", null); if (!plan) return; plan.tasks.forEach(function (t) { if (t.id === id) t.done = !t.done; }); b14Set("bf14-plan", plan); try { var days = b14Get("barforge-activity-v1", []); if (days.indexOf(todayKey()) === -1) { days.push(todayKey()); b14Set("barforge-activity-v1", days); } } catch (e) {} window.bfGo14("planner14"); };

  /* ==========================================================================
     PRINT STUDIO — a print option for every kind of note and flashcard in
     the app. Each button downloads a clean print-ready HTML file (the
     sandboxed frame cannot open a print dialog, so every print is a download).
     Sources are the app's real stores, read — never modified:
       notes: bf2-notes-v1 (per-lecture notes), bf13-notes (daily notes),
              bf4-highlights (Highlights Notebook), case briefs (print as
              brief notes), this layer's notebook notes.
       cards: CORE_FLASHCARDS (chapter cards — also the deck behind the
              Leitner, smart, and audio flashcard modes), bf12-custom-deck
              (custom / imported deck & packs), this layer's QBank cards.
     ========================================================================== */
  function coreCards() { try { return CORE_FLASHCARDS || []; } catch (e) { return []; } }
  function vPrint() {
    var h = head("Print Studio — Notes & Flashcards", "Every kind of note and flashcard in BarForge, printable. Each button downloads a clean print-ready HTML file — open it in any browser and print it, or save it as a PDF from that browser's print menu. (This app runs in a frame that cannot open a print dialog, so printing is a file download by design.) A single note or card prints alone; a deck or notebook prints as one file, cards laid out front-then-back for cutting.");
    var cc = coreCards();
    var custom = b14Get("bf12-custom-deck", []);
    var nb = nbCards();
    h += card('<div style="font-weight:700;margin-bottom:6px;">Flashcards</div>'
      + '<div style="font-size:13.5px;line-height:1.6;margin-bottom:8px;">Chapter flashcards (' + cc.length + ' cards) are the deck behind the chapter card mode, the Leitner decks, the smart flashcards, and the audio flashcards — printing the chapter deck prints those decks\' cards.</div>'
      + btn("Print chapter flashcards — whole deck", "bf14PrintCore()") + " "
      + btn("Print my custom / imported deck (" + custom.length + ")", "bf14PrintCustom()") + " "
      + btn("Print QBank notebook cards (" + nb.length + ")", "bf14PrintNbCards()")
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;"><input class="bf14-inp" id="bf14-pc-one" placeholder="Card # to print alone (chapter deck)" style="width:230px;">' + btn("Print that one card", "bf14PrintCoreOne()") + '</div>');
    var briefs = []; try { briefs = window.CASE_BRIEFS || []; } catch (e) {}
    var briefSubjs = {}; briefs.forEach(function (b) { if (b.subject) briefSubjs[b.subject] = (briefSubjs[b.subject] || 0) + 1; });
    h += card('<div style="font-weight:700;margin-bottom:6px;">Notes</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;">'
      + btn("Print lecture & personal notes", "bf14PrintBf2Notes()") + " "
      + btn("Print daily notes", "bf14PrintBf13Notes()") + " "
      + btn("Print Highlights Notebook", "bf14PrintHighlights()") + " "
      + btn("Print notebook notes", "bf14PrintNbNotes()") + '</div>'
      + '<div style="font-size:13.5px;margin:12px 0 6px;">Case briefs print as brief notes — pick a subject (' + briefs.length + ' briefs):</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;"><select class="bf14-sel" id="bf14-pb-subj">' + Object.keys(briefSubjs).sort().map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + ' (' + briefSubjs[s] + ')</option>'; }).join("") + '</select>' + btn("Print brief notes", "bf14PrintBriefs()") + '</div>');
    return h;
  }
  window.bf14PrintCore = function () { window.bf14PrintCards("Chapter flashcards", coreCards().map(function (c) { return { q: c.q, a: c.a }; })); };
  window.bf14PrintCoreOne = function () { var n = parseInt(val("bf14-pc-one"), 10); var cc = coreCards(); if (!n || n < 1 || n > cc.length) { toast("Enter a card number between 1 and " + cc.length + "."); return; } window.bf14PrintCards("Chapter flashcard #" + n, [{ q: cc[n - 1].q, a: cc[n - 1].a }]); };
  window.bf14PrintCustom = function () { window.bf14PrintCards("Custom flashcard deck", b14Get("bf12-custom-deck", []).map(function (c) { return { q: c.q, a: c.a, note: c.tag ? "Tag: " + c.tag : "" }; })); };
  window.bf14PrintNbNotes = function () { window.bf14PrintNotes("Notebook notes", nbNotes().map(function (n) { return { title: n.title, body: n.text }; })); };
  window.bf14PrintBf2Notes = function () {
    var store = b14Get("bf2-notes-v1", {});
    var notes = Object.keys(store).filter(function (k) { return String(store[k] || "").trim(); }).map(function (k) { return { title: "Lecture note — " + k, body: store[k] }; });
    if (!notes.length) { toast("No lecture or personal notes saved in this browser yet."); return; }
    window.bf14PrintNotes("Lecture & personal notes", notes);
  };
  window.bf14PrintBf13Notes = function () {
    var store = b14Get("bf13-notes", []);
    var notes = (store || []).map(function (n) { return { title: n.title || n.t || "Daily note", body: n.body || n.text || n.b || "" }; }).filter(function (n) { return String(n.body).trim(); });
    if (!notes.length) { toast("No daily notes saved in this browser yet."); return; }
    window.bf14PrintNotes("Daily notes", notes);
  };
  window.bf14PrintHighlights = function () {
    var store = b14Get("bf4-highlights", []);
    var notes = (store || []).map(function (x) { return { title: (x.label || x.subjectName || "Highlight") + (x.chapterTitle ? " — " + x.chapterTitle : ""), body: x.text || x.quote || "", meta: x.color ? "Highlight color: " + x.color : "" }; }).filter(function (n) { return String(n.body).trim(); });
    if (!notes.length) { toast("Your Highlights Notebook is empty in this browser."); return; }
    window.bf14PrintNotes("Highlights Notebook", notes);
  };
  window.bf14PrintBriefs = function () {
    var subj = val("bf14-pb-subj"); var briefs = []; try { briefs = window.CASE_BRIEFS || []; } catch (e) {}
    var sel = briefs.filter(function (b) { return b.subject === subj; });
    if (!sel.length) { toast("No briefs for that subject."); return; }
    var notes = sel.map(function (b) {
      return { title: (b.name || "Case brief") + (b.cite ? " — " + b.cite : ""), body: [b.ph ? "Procedural history: " + b.ph : "", b.facts ? "Facts: " + b.facts : "", b.issue ? "Issue: " + b.issue : "", b.holding ? "Holding: " + b.holding : "", b.rule ? "Rule: " + b.rule : "", b.reasoning ? "Reasoning: " + b.reasoning : "", b.disp ? "Disposition: " + b.disp : "", b.sig ? "Significance: " + b.sig : ""].filter(Boolean).join("\n\n") };
    });
    window.bf14PrintNotes("Brief notes — " + subj, notes);
  };

  /* ==========================================================================
     ROUTER — same pattern as features13: bfGo14 + renderAll wrap.
     ========================================================================== */
  var BF14_VIEWS = { qbank14: 1, notebook14: 1, qsets14: 1, grader14: 1, planner14: 1, print14: 1 };
  window.BF14_VIEWS = BF14_VIEWS;
  function render14(view) {
    if (view === "qbank14") return vQBank();
    if (view === "notebook14") return vNotebook();
    if (view === "qsets14") return vQSets();
    if (view === "grader14") return vGrader();
    if (view === "planner14") return vPlanner();
    if (view === "print14") return vPrint();
    return "";
  }
  window.bfGo14 = function (view) {
    stopT();
    S14.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    renderAll();
    window.scrollTo({ top: 0 });
  };
  var __b14OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    __b14OrigRenderAll();
    try {
      if (BF14_VIEWS[STATE.deskView]) { var m = main(); if (m) m.innerHTML = render14(STATE.deskView); }
    } catch (e) {}
  };
})();
