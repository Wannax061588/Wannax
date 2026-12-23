
"use strict";
/* BarForge standalone — full bank embedded in assets/data.js; progress saved on this device. */
var SUBJECTS = ["Civil Procedure","Constitutional Law","Contracts","Criminal Law & Procedure","Evidence","Real Property","Torts","Business Associations","Family Law"];
var CARD_SUBJECTS = SUBJECTS.concat(["Criminal Law","Criminal Procedure","Secured Transactions","Trusts & Estates","PR & NYLE","Memory Training"]);
var LETTERS = ["A","B","C","D","E","F"];
var D = window.BF || { q: [], c: [], e: [], p: [] };
/* Combined 100 (Dec 23, 2026 — Gio order, app only): 100 new BarForge-created
   select-two MC, every subject (Civil Procedure 12, others 11 each), authored
   fresh for the app — distinct from the website lecture bank and from the
   existing app bank (stem-overlap audited). IDs sort after the existing bank
   so fixed numbered tests keep their questions; these land at the tail. */
var BF_COMBINED100 = [
["zzz-c100-civpro-001","Civil Procedure","multi2of6","barforge","A manufacturer incorporated and headquartered in State A sells a machine through an independent distributor. The manufacturer knows the distributor regularly resells in State B, advertises there using the manufacturer's branding, and the manufacturer services machines in State B under warranty. A State B buyer injured there sues the manufacturer in State B. Which statements about personal jurisdiction are correct?",["General jurisdiction exists in every state where the manufacturer's products are regularly sold.","Specific jurisdiction requires the manufacturer to maintain a registered agent in State B.","The claim must arise out of or relate to the manufacturer's State B contacts for specific jurisdiction.","A single sale through an independent distributor always defeats specific jurisdiction.","Purposeful direction at State B can be shown by the manufacturer's warranty service and branded advertising there, not merely by the distributor's unilateral resale.","The buyer must prove the manufacturer is incorporated in State B."],[2,4],"Specific jurisdiction needs purposeful direction at the forum plus a claim arising from those contacts; regular sales alone do not create general jurisdiction, which generally requires the corporation to be at home in the forum. Trap: treating stream-of-commerce volume as general jurisdiction.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-002","Civil Procedure","multi2of6","barforge","A plaintiff sues a diverse defendant in federal court on a state-law contract claim for $90,000 and joins a related state-law tort claim against the same defendant for $5,000 arising from the same transaction. Which statements are correct?",["Both claims must independently exceed $75,000 because they are against the same defendant.","The court may decline supplemental jurisdiction if the state claim substantially predominates.","The $90,000 claim fails diversity because the total is split across two claims.","The $5,000 claim can ride on supplemental jurisdiction if it shares a common nucleus of operative fact with the anchor claim.","Supplemental jurisdiction requires complete diversity between every pair of parties on every claim.","Supplemental jurisdiction is unavailable whenever the supplemental claim is below $75,000."],[1,3],"One claim meeting the amount in controversy anchors supplemental jurisdiction over related claims forming the same case or controversy, subject to discretionary declination. Trap: applying the $75,000 floor claim-by-claim against the same defendant.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-003","Civil Procedure","multi2of6","barforge","A defendant is served with a state-court complaint on March 1. The case becomes removable only when the plaintiff amends on June 10 to add a federal claim. The defendant removes on June 25. Which statements are correct?",["Removal must occur within 30 days of the plaintiff filing the original complaint in all cases.","The plaintiff's consent is required for removal.","Removal is timely because the 30-day clock runs from when removability first became ascertainable.","Removal is untimely because more than 30 days passed after original service.","For diversity cases, removal is generally barred more than one year after commencement, absent plaintiff bad faith.","A federal claim added by amendment can never support removal."],[2,4],"The removal clock restarts when an amended pleading first makes the case removable; diversity removal also faces a one-year outer limit. Trap: counting from original service when the original case was not removable.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-004","Civil Procedure","multi2of6","barforge","In a diversity case, state law allows a claim to be pleaded in conclusory terms, while federal pleading standards require plausible factual allegations. No federal rule directly conflicts with a state rule on the point. Which statements are correct?",["Pleading sufficiency in federal court is governed by the federal plausibility standard.","The federal court applies state substantive law and federal procedural law.","The court applies whichever standard the plaintiff elects.","Erie requires the federal court to use state pleading standards in diversity cases.","State law governs because the claim arises under state law, including all procedure.","Federal courts in diversity apply federal common law to the merits."],[0,1],"Erie: state substance, federal procedure; federal pleading standards govern in federal court. Trap: assuming a state-law claim imports state procedure with it.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-005","Civil Procedure","multi2of6","barforge","A case is properly venued in District X, but nearly all witnesses, documents, and the events are in District Y, where the case also could have been brought. The defendant moves to transfer. Which statements are correct?",["A court may transfer only if venue in the original district was improper.","Transfer for convenience of parties and witnesses and in the interest of justice is discretionary.","Transfer changes the governing substantive law to that of the transferee state in a diversity case.","Transfer is mandatory whenever most witnesses live in the transferee district.","The plaintiff's choice of forum is a factor, though it receives less deference when the operative facts occurred elsewhere.","Transfer requires the plaintiff's written consent."],[1,4],"Convenience transfer is discretionary and weighs witness/evidence location against the plaintiff's forum choice; the transferor state's choice-of-law rules generally travel with the case. Trap: treating witness location as automatic.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-006","Civil Procedure","multi2of6","barforge","A complaint alleges only that the defendant 'negligently caused' the plaintiff's injury, with no facts about what the defendant did. The defendant moves to dismiss for failure to state a claim. Which statements are correct?",["The court weighs witness credibility on a motion to dismiss.","Conclusory labels are enough if the claim is a familiar tort.","The court accepts well-pleaded facts as true but need not accept legal conclusions.","The plaintiff must prove each element with evidence to survive dismissal.","Dismissal is proper only if the claim is legally impossible under any facts.","Plausibility requires factual content allowing a reasonable inference of liability, not mere possibility."],[2,5],"Twombly/Iqbal: facts, not conclusions, must make liability plausible; proof and credibility come later. Trap: importing summary-judgment or trial burdens into pleading.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-007","Civil Procedure","multi2of6","barforge","In a $40,000 contract dispute, the plaintiff demands five years of the defendant's company-wide emails on every topic. The defendant objects. Which statements about discovery scope are correct?",["The amount in controversy is one proportionality factor among several.","Any relevant material is discoverable regardless of burden.","Privileged material becomes discoverable if it is highly relevant.","Discovery is limited to admissible evidence.","The requesting party's resources are irrelevant to proportionality.","Discovery must be relevant to a claim or defense and proportional to the needs of the case."],[0,5],"Scope is relevance plus proportionality, considering stakes, burden, access, and importance; admissibility is not required and privilege still protects. Trap: 'relevant, therefore discoverable.'","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-008","Civil Procedure","multi2of6","barforge","After discovery, the defendant moves for summary judgment with affidavits showing no evidence of an essential element. The plaintiff responds with speculation and an unsworn letter. Which statements are correct?",["Summary judgment is proper if there is no genuine dispute of material fact and the movant is entitled to judgment as a matter of law.","The nonmovant must point to admissible evidence, not speculation, to create a fact dispute.","Credibility disputes are resolved by the judge on summary judgment.","The movant must prove its case beyond a reasonable doubt.","The court must deny the motion if the plaintiff demands a jury.","Summary judgment is unavailable in diversity cases."],[0,1],"The nonmovant needs admissible evidence creating a genuine dispute; speculation and unsworn statements do not suffice. Trap: treating a jury demand as a shield against summary judgment.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-009","Civil Procedure","multi2of6","barforge","A plaintiff sued over a car crash and lost on the merits. She now sues the same defendant again, this time pleading a new legal theory for the same crash and injuries. Which statements are correct?",["Different damages amounts always create a new claim.","Claim preclusion requires a final judgment on the merits between the same parties or their privies.","Claim preclusion applies only if the first case went to a jury.","A new legal theory for the same transaction escapes claim preclusion.","Claim preclusion bars claims arising from the same transaction that were or could have been raised.","Claim preclusion bars only claims actually litigated."],[1,4],"Res judicata is transactional: same parties, final merits judgment, same nucleus of fact — new theories do not revive it. Trap: confusing claim preclusion with issue preclusion's actually-litigated requirement.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-010","Civil Procedure","multi2of6","barforge","In a prior case, a court actually litigated and necessarily decided that the defendant was not negligent in a specific collision. The same defendant is now sued by a different plaintiff from the same collision. Which statements are correct?",["A new plaintiff can always relitigate because she was not a party, even defensively.","Issue preclusion requires identical claims in both cases.","Issue preclusion automatically applies whenever a prior court mentioned the issue in dicta.","The prior judgment must be from a jury to have preclusive effect.","Defensive nonmutual issue preclusion may bar relitigating the negligence issue if the new plaintiff had a full and fair opportunity incentive structure the court finds fair.","Issue preclusion requires the issue to have been actually litigated and necessarily decided."],[4,5],"Defensive nonmutual collateral estoppel is permitted when the issue was actually litigated, necessary, and fairness factors are met. Trap: requiring identical claims, which is claim preclusion, not issue preclusion.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-011","Civil Procedure","multi2of6","barforge","A plaintiff files a federal damages action and serves the complaint. She wants a jury. Which statements are correct?",["A jury demand in the complaint is always too early to be effective.","Only the plaintiff may demand a jury.","A jury demand must generally be served no later than 14 days after the last pleading directed to the issue.","Failure to timely demand a jury waives the right, subject to court discretion to order a jury anyway.","Either party may demand a jury at any time before trial begins.","The Seventh Amendment guarantees a jury in every federal case, including equitable claims."],[2,3],"Rule 38 — Jury Trial of Right; Demand sets a 14-day deadline; waiver follows, with discretionary relief. Trap: assuming the constitutional right is self-executing without a timely demand.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-civpro-012","Civil Procedure","multi2of6","barforge","A district court denies a motion to dismiss and later grants partial summary judgment on one of three claims, without certifying anything. The losing party immediately appeals. Which statements are correct?",["Appeals must be filed within 14 days of any order.","The collateral-order doctrine covers every important pretrial ruling.","Appellate jurisdiction generally requires a final decision ending the litigation on the merits.","The court of appeals may hear an interlocutory appeal if the district court certifies a controlling question and the appeals court accepts it.","Partial summary judgment is always a final decision.","Denial of a motion to dismiss is immediately appealable as of right."],[2,3],"Final-judgment rule with narrow exceptions: certified interlocutory appeals and true collateral orders. Trap: treating important or partly dispositive orders as final.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-001","Constitutional Law","multi2of6","barforge","Congress regulates home-grown wheat consumed on the farm, reasoning that aggregate home consumption affects the national wheat market. Which statements are correct?",["Aggregate effects are irrelevant to commerce power.","Congress must prove each individual farmer's wheat crossed a state line.","Congress may regulate a class of intrastate activity that, in aggregate, substantially affects interstate commerce.","Purely local, noneconomic activity with only attenuated effects is harder to reach under the Commerce Clause.","The Commerce Clause reaches only goods that physically cross state lines.","The Tenth Amendment bars regulating agriculture."],[2,3],"Wickard aggregation sustains regulation of economic activity with substantial aggregate effects; noneconomic local activity gets closer scrutiny. Trap: requiring the regulated item itself to travel interstate.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-002","Constitutional Law","multi2of6","barforge","A state law bans out-of-state waste from its landfills while allowing identical in-state waste, citing environmental protection. Which statements are correct?",["The dormant Commerce Clause applies only to taxes.","A law discriminating against interstate commerce on its face is virtually per se invalid absent a legitimate local purpose unattainable by nondiscriminatory means.","States may favor their own citizens in access to private landfills without limit.","A nondiscriminatory law is upheld unless its burden on interstate commerce is clearly excessive relative to local benefits.","Environmental purposes automatically save discriminatory laws.","Discrimination analysis applies only if Congress has legislated."],[1,3],"Facial discrimination triggers strict scrutiny in dormant Commerce Clause analysis; evenhanded laws get Pike balancing. Trap: letting a benign stated purpose cure facial discrimination.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-003","Constitutional Law","multi2of6","barforge","A state university admissions program classifies applicants by race. A rejected applicant sues. Which statements are correct?",["Intermediate scrutiny governs all race classifications.","Racial classifications trigger strict scrutiny: a compelling interest pursued by narrowly tailored means.","Race classifications by a state are reviewed only for rationality if benignly motivated.","Strict scrutiny is satisfied by a legitimate interest and rational means.","Narrow tailoring never requires considering race-neutral alternatives.","The Equal Protection Clause applies only to the federal government."],[1,3],"Strict scrutiny governs racial classifications regardless of motive; the federal government is constrained through Fifth Amendment due process. Trap: applying rational-basis review to 'benign' classifications.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-004","Constitutional Law","multi2of6","barforge","A state bans all use of contraceptives by married couples. Which statements are correct?",["The law burdens a fundamental liberty interest and must survive strict scrutiny.","There is no constitutional protection for private intimate decisions.","Economic regulation receives rational-basis review and is presumed valid.","The right at issue comes from the text of the Second Amendment.","States may criminalize any conduct a majority finds immoral without further justification.","Strict scrutiny requires only a legitimate state interest."],[0,2],"Griswold/Eisenstadt protect contraceptive decisions as fundamental liberty; ordinary economic regulation is rational-basis. Trap: treating majority morality alone as a compelling interest.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-005","Constitutional Law","multi2of6","barforge","A tenured public-school teacher is fired without any hearing. Which statements are correct?",["Tenure can create a property interest requiring notice and an opportunity to be heard before termination.","Procedural due process asks what process is due by balancing private interest, risk of error, and government burden.","A post-termination lawsuit always satisfies due process for tenured employees.","Public employees never have property interests in their jobs.","Due process requires a full jury trial before any firing.","Property interests are created by the federal Constitution itself, not state law."],[0,1],"State law creates the property interest; the Constitution supplies the process, calibrated by Mathews balancing. Trap: looking to the Constitution to create the entitlement.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-006","Constitutional Law","multi2of6","barforge","A city ordinance bans signs criticizing the mayor on public sidewalks but allows signs praising the mayor. Which statements are correct?",["Viewpoint discrimination in a public forum is especially suspect.","The ordinance is content-based and presumptively unconstitutional, subject to strict scrutiny.","Sidewalks are nonpublic forums where any restriction is allowed.","Strict scrutiny is satisfied by administrative convenience.","Content-neutral time, place, and manner rules need only be narrowly tailored to a significant interest with ample alternative channels.","The city may ban all signs on sidewalks for any reason without review."],[0,1],"Sidewalks are traditional public forums; content- and viewpoint-based bans face strict scrutiny, while neutral time/place/manner rules face intermediate review. Trap: misclassifying the forum.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-007","Constitutional Law","multi2of6","barforge","A neutral, generally applicable state law incidentally burdens a religious practice. Which statements are correct?",["Under current doctrine, a neutral law of general applicability need not satisfy strict scrutiny even if it incidentally burdens religion.","A law targeting religion because of its religious character triggers strict scrutiny.","Any burden on religion, however incidental, requires a compelling interest.","Neutrality is irrelevant to free-exercise analysis.","Only laws mentioning religion by name can be non-neutral.","The Free Exercise Clause requires exemptions from every general law."],[0,1],"Smith: neutral, generally applicable laws get deferential review; targeting religion triggers strict scrutiny. Trap: demanding exemptions from all general laws.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-008","Constitutional Law","multi2of6","barforge","A taxpayer challenges a federal spending program as wasteful, alleging only that she pays taxes and disagrees with the policy. Which statements are correct?",["Standing is a prudential rule courts may waive.","Taxpayer standing is automatic for any federal expenditure.","A generalized grievance shared by all taxpayers is not a concrete, particularized injury for standing.","Redressability is satisfied if the plaintiff feels strongly about the issue.","Congress can eliminate the injury requirement entirely by statute.","Standing requires injury in fact, causation, and redressability."],[2,5],"Article III standing needs concrete injury, traceability, and redressability; generalized grievances fail. Trap: treating statutory authorization as a substitute for constitutional injury.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-009","Constitutional Law","multi2of6","barforge","After being sued, a city repeals the challenged ordinance but states it may reenact it next year. Which statements are correct?",["Repeal automatically moots every challenge.","Standing and mootness are identical inquiries at filing.","A case capable of repetition yet evading review can survive mootness.","Voluntary cessation does not moot a case unless it is absolutely clear the conduct cannot reasonably be expected to recur.","The defendant's promise alone always satisfies its heavy burden.","Mootness applies only to criminal cases."],[2,3],"The defendant bears a heavy burden to show recurrence is not reasonably expected; short-lived disputes may fit capable-of-repetition. Trap: treating repeal as automatic mootness.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-010","Constitutional Law","multi2of6","barforge","A federal safety standard expressly permits a design that state tort law would effectively require manufacturers to change. Which statements are correct?",["Preemption requires the state law to mention the federal law.","Express preemption clauses are read with a presumption against preemption in fields of traditional state regulation.","Field preemption applies whenever Congress legislates at all.","State law is preempted if compliance with both is impossible or state law stands as an obstacle to federal purposes.","Federal permission always preempts state damages actions.","The Supremacy Clause makes every state law in a regulated field invalid."],[1,3],"Conflict and obstacle preemption turn on federal purpose; traditional state fields get a presumption against preemption. Trap: equating federal regulation with total displacement.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-conlaw-011","Constitutional Law","multi2of6","barforge","A regulation permanently destroys all economically beneficial use of a landowner's parcel, though title remains with the owner. Which statements are correct?",["A temporary moratorium is always a total taking.","Just compensation is required only for formal eminent-domain filings.","Any regulation reducing value by half is automatically a taking.","Physical occupation by the government is a per se taking, however small.","Investment-backed expectations are the sole test for every taking.","A total regulatory taking generally requires just compensation unless background principles of state law already barred the use."],[3,5],"Lucas total takings and Loretto physical occupations are categorical; partial diminutions use Penn Central balancing. Trap: applying a percentage-loss rule.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-001","Contracts","multi2of6","barforge","An offeror mails an offer. The offeree mails an acceptance on Monday; on Tuesday the offeror mails a revocation, which arrives Wednesday; the acceptance arrives Thursday. No option contract exists. Which statements are correct?",["The revocation wins because it was mailed before the acceptance arrived.","The offeror may revoke after acceptance if the goods have not shipped.","A revocation is effective only when received, so Tuesday's mailing did not revoke before acceptance.","The acceptance is effective on dispatch under the mailbox rule, so a contract formed Monday.","The mailbox rule applies equally to revocations.","Acceptance is effective only on receipt in all cases."],[2,3],"Acceptance is effective on dispatch; revocation on receipt — the contract formed before the revocation arrived. Trap: applying the mailbox rule to revocations.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-002","Contracts","multi2of6","barforge","A seller signs a writing promising to hold an offer to sell land open for 30 days in exchange for $100, which the buyer pays. On day 10 the seller revokes. Which statements are correct?",["The $100 must equal the land's fair value to support the option.","The paid option makes the offer irrevocable for the stated period.","Options are enforceable only if recorded.","Consideration is required at common law to make an offer irrevocable as an option.","A merchant's firm offer under the UCC needs no consideration if signed and in writing.","The seller may revoke because land offers are always revocable."],[1,3],"A paid option is a contract to keep the offer open; the UCC firm-offer rule is the no-consideration exception for merchants selling goods. Trap: importing the UCC rule into land.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-003","Contracts","multi2of6","barforge","After a neighbor voluntarily mowed a homeowner's lawn all summer, the homeowner promises $500 'for the mowing you already did.' Which statements are correct?",["The promise is enforceable because $500 is a fair price.","Consideration requires the exchange to be economically equal.","Past consideration is generally not valid consideration for a new promise.","A signed writing can make a past-consideration promise enforceable in New York if it expressly states the past consideration.","Voluntary services can never support any later obligation.","Moral obligation alone always supplies consideration."],[2,3],"Past consideration fails at common law; New York's signed-writing exception for past consideration is the flagged distinction. Trap: treating fairness or gratitude as consideration.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-004","Contracts","multi2of6","barforge","Two merchants orally agree on the sale of $2,000 of goods. The buyer later denies the contract. Which statements are correct?",["A confirmatory memorandum between merchants can satisfy the writing requirement if not timely objected to.","The UCC Statute of Frauds generally requires a writing for goods of $500 or more, with exceptions such as specially manufactured goods or part performance.","Oral contracts for goods are never enforceable at any price.","The writing must contain every term to be enforceable.","A signature by the party seeking enforcement is what matters.","Payment of any part of the price makes the whole contract enforceable for all goods."],[0,1],"UCC § 2-201 (Article 2 — Sales) requires a signed writing at $500+, subject to merchant-confirmation, specially-manufactured, admission, and part-performance exceptions. Trap: overstating part performance beyond goods paid for or received.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-005","Contracts","multi2of6","barforge","A fully integrated written contract is unambiguous. One party offers prior oral statements to add a contradictory term. Which statements are correct?",["The parol evidence rule bars prior or contemporaneous terms that contradict a complete integration.","A merger clause is conclusive proof of complete integration in every jurisdiction.","Course of performance can never interpret a contract.","Parol evidence may still explain ambiguity or prove a condition precedent to effectiveness.","Extrinsic evidence is admissible to contradict any writing.","Fraud in the inducement can never be shown with parol evidence."],[0,3],"Complete integration bars contradictory prior terms; interpretation, conditions, and fraud remain open. Trap: treating the rule as barring all extrinsic evidence for all purposes.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-006","Contracts","multi2of6","barforge","A builder substantially completes a house with minor, easily cured defects. The owner refuses all payment, citing strict performance. Which statements are correct?",["Substantial performance applies only to sale of goods.","A material breach by one party excuses the other's remaining performance.","Substantial performance entitles the builder to the contract price minus damages for defects.","The owner must pay in full with no offset for defects.","The builder forfeits all payment unless performance is perfect.","Any deviation, however minor, is a material breach."],[1,2],"Constructive conditions require substantial, not perfect, performance; material breach excuses counter-performance. Trap: importing the UCC perfect-tender rule into services.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-007","Contracts","multi2of6","barforge","Before performance is due, a supplier unequivocally states it will not deliver. The buyer immediately buys cover goods. Which statements are correct?",["Words of doubt about ability always amount to repudiation.","Cover is unavailable until the delivery date passes.","Anticipatory breach applies only to land contracts.","The buyer must wait until the delivery date to sue in all cases.","An unequivocal repudiation before performance is due is an anticipatory breach the buyer may treat as total.","The repudiating party may retract the repudiation before the other party materially changes position or treats it as final."],[4,5],"Clear repudiation accelerates the claim and permits cover; retraction is possible until reliance or election. Trap: treating mere doubt or insecurity as repudiation.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-008","Contracts","multi2of6","barforge","A contract requires the promisor to pay $10,000 to the promisee's daughter, intending to benefit her. The daughter learns of it and relies. Which statements are correct?",["An incidental beneficiary has no enforcement rights.","Beneficiary rights vest on assent, reliance, or suit, limiting later modification.","An intended third-party beneficiary may enforce the contract.","The promisor may assert defenses against the beneficiary that it had against the promisee only if the beneficiary consents.","Any person who benefits economically may sue.","Third-party beneficiaries must sign the contract."],[0,2],"Intended beneficiaries enforce; incidental ones do not; vesting cuts off modification. Trap: giving every economic beneficiary a claim.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-009","Contracts","multi2of6","barforge","A contractor delegates painting work to a competent subcontractor. The owner objects that she hired the contractor personally. Which statements are correct?",["Delegation automatically releases the delegator.","Assignment of rights and delegation of duties are the same act.","Delegation is generally permitted unless the contract prohibits it or the obligee has a substantial interest in personal performance.","A delegate's performance can never satisfy the contract.","The delegating party remains liable unless the obligee agrees to a novation releasing it.","Anti-assignment clauses bar delegation in all cases."],[2,4],"Duties are delegable absent personal-services or prohibition concerns; the delegator stays liable without a novation. Trap: assuming delegation equals release.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-010","Contracts","multi2of6","barforge","A mill shaft breaks. The carrier delays delivery of a replacement shaft; the mill loses profits the carrier had no reason to know about. Which statements are correct?",["Foreseeability is judged at the time of breach.","Consequential damages must have been foreseeable to the breaching party at contract formation.","Expectation damages aim to punish the breacher.","The injured party must take reasonable steps to mitigate avoidable losses.","All lost profits are recoverable however unforeseeable.","Mitigation requires accepting any substitute, however inferior."],[1,3],"Hadley foreseeability is measured at formation, and avoidable losses are not recoverable. Trap: judging foreseeability with hindsight at breach.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-contracts-011","Contracts","multi2of6","barforge","Two merchants exchange forms for goods; the acceptance adds an arbitration clause that materially alters the offer. Goods ship and are accepted. Which statements are correct?",["Arbitration clauses are never material alterations.","The last form sent always controls between merchants.","Any different term automatically destroys the contract at common-law mirror-image rules for goods.","Shipment always adopts the seller's form entirely.","A materially altering term does not become part of the contract under the battle-of-the-forms rule.","Between merchants, additional terms can enter the contract unless they materially alter it, the offer limits acceptance, or objection was made."],[4,5],"UCC § 2-207 (Article 2 — Sales) replaces mirror image for goods; material alterations are excluded between merchants. Trap: applying common-law last-shot reasoning.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-001","Criminal Law & Procedure","multi2of6","barforge","A defendant takes an umbrella from a stand honestly believing it is his identical umbrella. He is charged with larceny requiring intent to deprive another. Which statements are correct?",["Mistake of fact is never a defense to any crime.","Reasonableness is required for mistake to negate specific intent in most jurisdictions.","The belief must be correct to be a defense.","Larceny is a strict-liability offense.","Mistake of law about whether taking is illegal is generally not a defense.","An honest mistake of fact that negates the required intent is a defense to a specific-intent crime."],[4,5],"Mistake of fact negating mens rea defends specific-intent crimes, even if unreasonable in most jurisdictions; mistake of law generally does not. Trap: requiring the mistake to be reasonable for specific intent.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-002","Criminal Law & Procedure","multi2of6","barforge","A lookout agrees to help a burglary and warns the burglar when police approach. The burglar assaults a guard inside. Which statements are correct?",["Mere presence at the scene, without encouragement or aid, is enough for accomplice liability.","Accomplices are liable only for misdemeanors.","The accomplice must personally commit every element.","An accomplice who aids with intent to facilitate the crime is liable for the principal offense.","Withdrawal after the crime is complete erases liability.","Accomplice liability can extend to foreseeable crimes committed in furtherance of the target offense in many jurisdictions."],[3,5],"Aid plus intent makes an accomplice; natural-and-probable-consequences liability varies by jurisdiction. Trap: treating presence alone as aiding.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-003","Criminal Law & Procedure","multi2of6","barforge","A defendant buys a gun, writes a robbery note, and drives to the bank, then is arrested in the parking lot with mask and note. Which statements are correct?",["Attempt merges into the completed offense if the crime is completed.","Renunciation after a substantial step is a complete defense everywhere.","Impossibility of success is always a defense to attempt.","Attempt requires intent plus a substantial step strongly corroborative of criminal purpose.","Attempt requires the last act before completion in all jurisdictions.","Mere preparation, without a substantial step, is not attempt."],[3,5],"Model Penal Code substantial-step test separates preparation from attempt; factual impossibility is no defense. Trap: requiring the last proximate act.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-004","Criminal Law & Procedure","multi2of6","barforge","Two people agree to commit arson and one buys gasoline. Which statements are correct?",["The agreement must be in writing.","Conspirators are never liable for co-conspirators' foreseeable acts.","Conspiracy requires an agreement and intent; many jurisdictions also require an overt act.","One person alone can conspire with an undercover officer who feigns agreement in all jurisdictions.","Withdrawal erases conspiracy liability retroactively.","Conspiracy does not merge with the completed target offense."],[2,5],"Agreement plus intent (and often an overt act) completes conspiracy, which does not merge. Trap: assuming feigned agreement always suffices — bilateral versus unilateral approaches differ.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-005","Criminal Law & Procedure","multi2of6","barforge","During an armed robbery, a guard is killed by a robber's accomplice. The defendant waited outside as driver. Which statements are correct?",["Any death during any misdemeanor is felony murder.","Felony murder requires intent to kill.","New York has no affirmative defense for a non-killer accomplice in felony murder.","The driver can never be liable for a killing inside.","Felony murder can make a participant liable for a killing during an inherently dangerous felony, subject to jurisdictional limits.","Many jurisdictions limit felony murder where the killer is not a felon or the victim is a co-felon."],[4,5],"Felony murder imputes malice from the predicate felony, with agency/proximate-cause and New York affirmative-defense limits. Trap: requiring intent to kill.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-006","Criminal Law & Procedure","multi2of6","barforge","Police handcuff a suspect, place him in a patrol car, and question him about a burglary without warnings. Which statements are correct?",["A suspect in custody may waive Miranda rights knowingly and voluntarily.","Statements obtained in violation of Miranda are generally excluded from the prosecution's case-in-chief.","Miranda warnings are required before custodial interrogation.","Physical fruits of an unwarned but voluntary statement are always suppressed.","Miranda applies to every police-citizen encounter.","Volunteered statements not in response to interrogation are barred by Miranda."],[1,2],"Custody plus interrogation triggers Miranda; volunteered statements and valid waivers are admissible. Trap: extending Miranda to noncustodial encounters.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-007","Criminal Law & Procedure","multi2of6","barforge","An officer lawfully stops a car and sees contraband in plain view on the back seat. Which statements are correct?",["The automobile exception permits searching a home's garage as part of the car.","Police need a warrant to search any part of a car in all circumstances.","Plain view requires the officer to be lawfully present and the incriminating character to be immediately apparent.","Passengers have no standing to challenge a traffic stop.","Probable cause is unnecessary if the driver is arrested.","Probable cause to believe a vehicle contains contraband permits a warrantless search of the vehicle under the automobile exception."],[2,5],"Carroll automobile exception plus plain-view requirements; the home and its curtilage remain protected. Trap: extending the vehicle exception into the home.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-008","Criminal Law & Procedure","multi2of6","barforge","An officer observes a person casing a store, conferring with a companion, and fleeing when approached. The officer stops and frisks him, finding a weapon. Which statements are correct?",["Reasonable suspicion is a lower standard than probable cause, based on specific, articulable facts.","Flight alone in a high-crime area can contribute to reasonable suspicion.","The frisk may extend to searching closed containers for contraband.","A frisk is a full search for evidence.","A Terry stop requires reasonable suspicion of criminal activity; a frisk requires reasonable suspicion the person is armed and dangerous.","Officers may stop anyone who looks nervous."],[0,4],"Terry requires separate justifications for stop and frisk; the frisk is a limited pat-down for weapons. Trap: treating the frisk as an evidence search.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-009","Criminal Law & Procedure","multi2of6","barforge","After indictment, police deliberately elicit incriminating statements from the defendant without counsel present and without a waiver. Which statements are correct?",["Police may deliberately elicit statements about the charged offense if they give Miranda warnings alone in every case.","The Sixth Amendment right to counsel attaches at the initiation of adversarial judicial proceedings.","Indictment has no effect on interrogation rules.","Deliberate elicitation after indictment without counsel or valid waiver violates the right to counsel.","The right to counsel is offense-specific.","The Sixth Amendment right attaches at arrest in all cases."],[1,3],"Massiah: after formal charge, deliberate elicitation without counsel or waiver is barred; the right is offense-specific. Trap: confusing attachment with arrest or Miranda custody.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-010","Criminal Law & Procedure","multi2of6","barforge","A defendant is acquitted of robbery. The state reindicts him for the same robbery, citing new evidence. Which statements are correct?",["The same-elements test asks whether each offense requires proof of an element the other does not.","A hung jury generally permits retrial.","Double jeopardy bars prosecution by a different sovereign for the same act.","New evidence permits retrial after acquittal.","Jeopardy attaches when the complaint is filed.","Double jeopardy bars a second prosecution for the same offense after acquittal."],[0,5],"Acquittal is final; separate sovereigns may still prosecute, and hung juries permit retrial. Trap: treating new evidence as an exception to acquittal finality.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-criminal-011","Criminal Law & Procedure","multi2of6","barforge","Officers reasonably rely on a warrant later found unsupported by probable cause because of a magistrate's error. Evidence is seized. Which statements are correct?",["Evidence from an unconstitutional search is admissible if it is reliable.","The good-faith exception applies to warrantless home entries in all cases.","The exclusionary rule's purpose is deterring police misconduct, so culpability matters.","Any warrant defect automatically requires suppression.","Good faith applies even if officers lied in the affidavit.","The good-faith exception can admit evidence obtained in objectively reasonable reliance on a warrant."],[2,5],"Leon good faith turns on objectively reasonable reliance; dishonest or facially deficient warrants do not qualify. Trap: treating reliability as the test.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-001","Evidence","multi2of6","barforge","A party offers graphic photos that add little beyond testimony already heard. Which statements are correct?",["Unfair prejudice means any evidence that hurts a party's case.","Evidence is relevant if it has any tendency to make a consequential fact more or less probable.","Relevant evidence may be excluded if its probative value is substantially outweighed by unfair prejudice, confusion, or waste of time.","The judge must admit all relevant evidence.","Rule 403 — Excluding Relevant Evidence for Prejudice, Confusion, or Waste of Time requires exclusion whenever prejudice exceeds probative value at all.","Irrelevant evidence is admissible if it is not prejudicial."],[1,2],"Relevance is a low threshold; exclusion requires probative value substantially outweighed by listed dangers. Trap: equating damaging evidence with unfairly prejudicial evidence.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-002","Evidence","multi2of6","barforge","In an assault trial, the prosecution offers the defendant's prior bar fights to show he is violent and likely started this fight. Which statements are correct?",["Prior acts may be admissible for a non-propensity purpose such as motive, intent, or identity.","Prior bad acts are always admissible if similar.","The prosecution may always lead with the defendant's character.","Character evidence to prove action in conformity with a trait is generally inadmissible in the prosecution's case-in-chief.","Character evidence is admissible in civil cases without restriction.","A defendant who offers pertinent good-character evidence opens the door to rebuttal."],[0,3],"Propensity is barred; non-propensity purposes and door-opening are the routes in. Trap: similarity alone does not defeat the propensity bar.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-003","Evidence","multi2of6","barforge","A witness was convicted of perjury eight years ago. The opponent offers the conviction to impeach. Which statements are correct?",["Perjury convictions are excluded as unfairly prejudicial in all cases.","The judge has no discretion over dishonesty convictions within the time limit.","Any prior arrest is admissible to impeach.","Impeachment by conviction requires the witness to be a party.","A conviction for a crime involving dishonesty or false statement is generally admissible to impeach, subject to time limits.","Convictions more than ten years old face a heightened admissibility standard with notice."],[4,5],"Crimen falsi convictions come in; stale convictions need probative value substantially outweighing prejudice plus notice. Trap: using arrests rather than convictions.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-004","Evidence","multi2of6","barforge","While watching a crash, a bystander says, 'The blue car just ran the red light!' Which statements are correct?",["Present sense impression requires the declarant to be unavailable.","A statement describing an event while perceiving it or immediately after can qualify as present sense impression.","An excited utterance requires a startling event and a statement relating to it made under its stress.","A statement hours later after reflection qualifies as excited utterance.","Present sense impression covers opinions about fault in all cases.","Hearsay exceptions require the declarant to testify."],[1,2],"Contemporaneity supports present sense impression; excitement plus relation supports excited utterance; neither needs unavailability. Trap: adding an unavailability requirement.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-005","Evidence","multi2of6","barforge","A business offers its regularly kept delivery logs, made at the time by employees with knowledge, through a custodian. Which statements are correct?",["Personal notes never qualify under any circumstances.","The opponent may show the source or circumstances indicate a lack of trustworthiness.","Hearsay within the record needs no separate exception.","Records of a regularly conducted activity can qualify as a hearsay exception with proper foundation.","Business records are admissible without any foundation witness or certification.","The record must be made by the testifying custodian personally."],[1,3],"Business records need regular practice, contemporaneity, knowledge, and foundation; trustworthiness can still defeat them, and inner hearsay needs its own basis. Trap: skipping foundation.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-006","Evidence","multi2of6","barforge","A laboratory certificate stating a substance is cocaine is offered without the analyst testifying, and the defendant had no prior chance to cross-examine. Which statements are correct?",["The Confrontation Clause applies in civil cases identically.","Testimonial hearsay against a criminal defendant generally requires unavailability plus a prior opportunity for cross-examination under the Confrontation Clause.","Any hearsay exception automatically satisfies confrontation.","Business-record status always makes a forensic certificate nontestimonial.","Reliability alone satisfies confrontation for testimonial statements.","Nontestimonial statements are governed by hearsay rules rather than confrontation doctrine."],[1,5],"Crawford: testimonial statements need confrontation, not just reliability or a hearsay exception. Trap: treating forensic certificates as ordinary business records.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-007","Evidence","multi2of6","barforge","A party offers an expert using a novel technique with no testing, peer review, or known error rate. Which statements are correct?",["The judge acts as gatekeeper for expert reliability.","An expert's credentials alone guarantee admissibility.","Expert testimony must rest on sufficient facts, reliable principles and methods, and reliable application to the case.","Experts may testify to any opinion if the jury can weigh it.","Expert testimony is exempt from relevance rules.","Daubert factors are a mandatory checklist in every case."],[0,2],"Rule 702 — Testimony by Expert Witnesses requires reliability and fit, screened by the judge; Daubert factors are flexible. Trap: credentials as a substitute for method.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-008","Evidence","multi2of6","barforge","A client discloses a privileged communication to a friend at dinner, then claims privilege when the friend is subpoenaed. Which statements are correct?",["Attorney-client privilege covers all communications with a lawyer, even business advice.","Only the lawyer may assert or waive the privilege.","Privilege survives any disclosure if the client intended secrecy.","The crime-fraud exception can defeat privilege for communications in furtherance of wrongdoing.","Voluntary disclosure to a third party generally waives attorney-client privilege.","The privilege belongs to the client, who may waive it."],[4,5],"Confidentiality is essential; voluntary disclosure waives, and crime-fraud communications are unprivileged. Trap: assuming intent to keep secret preserves privilege after disclosure.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-009","Evidence","multi2of6","barforge","After a fall, a store installs a handrail. The plaintiff offers the installation to prove negligence. Which statements are correct?",["The jury must be told about the repair in all cases.","Remedial measures are admissible to prove negligence if they occurred quickly.","Subsequent remedial measures are inadmissible to prove negligence or culpable conduct.","Ownership or control can never be proved with remedial measures.","The rule applies only to product recalls.","Such measures may be admissible for another purpose, such as feasibility if disputed, or impeachment."],[2,5],"Rule 407 — Subsequent Remedial Measures bars culpability use to encourage safety, while allowing disputed feasibility and impeachment. Trap: treating the bar as absolute for all purposes.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-010","Evidence","multi2of6","barforge","During settlement talks, a defendant offers $50,000 and says, 'I was probably at fault.' The plaintiff offers both at trial to prove liability. Which statements are correct?",["Compromise offers and statements during compromise negotiations are generally inadmissible to prove liability for a disputed claim.","Settlement offers are admissible to prove the amount of damages.","The rule applies even when no claim was disputed.","Such evidence may be admissible for another purpose, such as proving bias or negating undue delay.","Admissions of fact during settlement talks are always admissible.","A completed settlement agreement can never be proved."],[0,3],"Rule 408 — Compromise Offers and Negotiations excludes liability use for disputed claims, including accompanying statements, with other-purpose exceptions. Trap: severing factual admissions from the negotiation.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-evidence-011","Evidence","multi2of6","barforge","A witness testifies inconsistently with a prior sworn statement from a deposition. Which statements are correct?",["Prior consistent statements are always admissible to bolster.","The witness need not be given a chance to explain or deny extrinsic impeachment evidence in any case.","A prior inconsistent statement given under penalty of perjury at a trial, hearing, or deposition can be non-hearsay and used substantively.","Every prior inconsistent statement is substantive evidence.","Prior inconsistent statements can impeach even when not admissible substantively.","Impeachment requires the witness to be hostile."],[2,4],"Sworn prior inconsistent statements are substantive non-hearsay; unsworn ones generally impeach only. Trap: treating all prior inconsistencies as substantive.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-001","Real Property","multi2of6","barforge","A neighbor openly farms a strip of another's land, excluding others, continuously for the statutory period, believing it is hers. Which statements are correct?",["Permission from the owner strengthens hostility.","The possessor must record a deed to begin the period.","Adverse possession requires actual, open and notorious, exclusive, hostile, and continuous possession for the statutory period.","Mistaken belief of ownership always defeats hostility.","Occasional use satisfies exclusivity.","Tacking can combine periods of successive possessors in privity."],[2,5],"The elements plus tacking through privity; permission defeats hostility. Trap: treating permissive use as adverse.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-002","Real Property","multi2of6","barforge","For the statutory period, a landowner openly drives across a neighbor's field to reach a road, without permission. Which statements are correct?",["Permission makes the use hostile.","Use must be secret to be notorious.","An easement by prescription transfers fee title.","Prescriptive easements require a writing.","Unlike adverse possession, prescriptive use need not be exclusive in the possessory sense.","A prescriptive easement can arise from open, notorious, continuous, hostile use for the statutory period."],[4,5],"Prescription mirrors adverse possession for use rights, without exclusive possession or title transfer. Trap: confusing easement with fee ownership.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-003","Real Property","multi2of6","barforge","A deed covenant restricts lots to residential use and is intended to run with the land. A successor with notice builds a store. Which statements are correct?",["Only the original parties can ever enforce a covenant.","Covenants restricting use never touch and concern land.","An equitable servitude can be enforced by injunction against a successor with notice even without horizontal privity.","A covenant must be re-recorded by each successor.","Notice is irrelevant to servitude enforcement.","A real covenant's burden runs if there is writing, intent, touch and concern, notice, and privity requirements are met."],[2,5],"Real covenants need privity elements for damages; equitable servitudes need intent, touch and concern, and notice for injunctions. Trap: collapsing the two doctrines.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-004","Real Property","multi2of6","barforge","In a race-notice jurisdiction, an owner conveys to Buyer One, who does not record. The owner then conveys to Buyer Two, who pays value without notice and records first. Which statements are correct?",["Buyer One wins because first in time always controls.","Buyer Two, a bona fide purchaser who records first, generally prevails in a race-notice system.","A donee who records first defeats a prior unrecorded conveyance.","Recording is irrelevant in race-notice states.","A purchaser with notice of the prior conveyance is not protected as a bona fide purchaser.","Inquiry notice can never arise from possession by another."],[1,4],"Race-notice protects a subsequent bona fide purchaser without notice who records first. Trap: ignoring notice or value requirements.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-005","Real Property","multi2of6","barforge","A borrower defaults on a mortgage. Before any foreclosure sale, she tenders the full amount due plus costs. Which statements are correct?",["The equity of redemption generally allows the mortgagor to redeem by paying the debt before foreclosure sale.","Redemption requires paying only missed installments after acceleration in all cases.","The mortgagee automatically owns the property on default in a lien-theory state.","Statutory redemption, where it exists, can allow redemption after sale for a set period.","Foreclosure extinguishes junior liens if junior lienholders are properly joined.","A clause in the mortgage waiving redemption in advance is generally enforceable as written."],[0,3],"Equity of redemption cannot be clogged by advance waiver; statutory post-sale redemption varies. Trap: enforcing a clog on redemption.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-006","Real Property","multi2of6","barforge","A New York residential tenant's apartment loses heat in winter and the landlord refuses repair. Which statements are correct?",["Habitability applies only to commercial leases.","A tenant may have remedies including rent abatement or repair-and-deduct in some circumstances, following required procedures.","Lease clauses waiving habitability are enforceable if signed.","New York's warranty of habitability is non-waivable in residential leases.","Landlords have no duty regarding heat in New York.","The tenant must vacate before any remedy exists."],[1,3],"RPL 235-b — Warranty of Habitability cannot be waived residentially; remedies require following statutory and lease procedures. Trap: treating a signed waiver as effective.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-007","Real Property","multi2of6","barforge","A grantor conveys 'to A for life, then to A's children who reach age 30.' A is alive with no children. Which statements are correct?",["Perpetuities is judged by what actually happens, not possibilities at creation, at common law.","A vested remainder subject to open is analyzed by whether the class must close in time.","Any future interest in children is automatically valid.","The remainder may violate the Rule Against Perpetuities if it might vest more than 21 years after a life in being.","The Rule Against Perpetuities applies to the grantor's reversion.","Charitable trusts are subject to the rule in the same way as private trusts."],[1,3],"Common-law perpetuities judges possibilities at creation: vesting must be certain within lives in being plus 21 years. Trap: waiting to see what happens.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-008","Real Property","multi2of6","barforge","Two siblings hold land as joint tenants with right of survivorship. One conveys her interest to a third party. Which statements are correct?",["Severance requires consent of all joint tenants.","The conveyance severs the joint tenancy as to that share, creating a tenancy in common.","Survivorship applies to tenancy in common.","A lease by one joint tenant always severs in every jurisdiction.","Joint tenants must hold equal shares.","A joint tenant's interest passes through her will despite survivorship."],[1,5],"Conveyance destroys unities and severs; survivorship bypasses the will. Trap: devising a joint-tenancy interest.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-009","Real Property","multi2of6","barforge","A landowner seeks a variance because zoning makes her oddly shaped lot nearly unusable, though neighbors object. Which statements are correct?",["An area variance typically requires showing practical difficulty, balancing benefit against neighborhood detriment.","Variances are granted whenever the owner prefers a different use.","A use variance generally requires unnecessary hardship, including inability to realize a reasonable return.","Zoning boards may grant variances without findings.","A variance rezones the parcel for all owners.","Self-created hardship is irrelevant to use variances."],[0,2],"Area variances use practical-difficulty balancing; use variances demand unnecessary hardship. Trap: applying the easier standard to a prohibited use.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-010","Real Property","multi2of6","barforge","A city condemns a home to build a road and offers fair market value. The owner demands sentimental value and moving costs as constitutional compensation. Which statements are correct?",["Compensation is measured by value to the government.","The owner may veto a taking by refusing the offer.","Only physical seizure counts as a taking.","Public use is broadly interpreted, including economic development in some circumstances.","Just compensation is generally fair market value at the time of taking.","Sentimental value is a required component of just compensation."],[3,4],"Fair market value is the constitutional measure; public use is deferentially reviewed. Trap: pricing subjective value to the owner.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-property-011","Real Property","multi2of6","barforge","A grantor signs a deed and hands it to her lawyer with instructions to deliver it to the grantee only when the grantor dies, retaining power to recall it. Which statements are correct?",["Recording is required for a deed to be valid between grantor and grantee.","A deed delivered in escrow to a third party on conditions can be effective when conditions occur.","Delivery requires present intent to transfer an interest; retaining recall power undermines present delivery.","Signing a deed alone transfers title.","A deed effective only at death is a valid substitute for a will without will formalities.","Acceptance by the grantee is never presumed for a beneficial conveyance."],[1,2],"Present intent to convey is essential; a revocable death-only handover is testamentary and needs will formalities. Trap: equating signing or recording with delivery.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-001","Torts","multi2of6","barforge","A store owner knows a step is broken and does nothing. A customer falls. Which statements are correct?",["Duty, breach, causation, and damages are the elements of negligence.","A business owner owes invitees reasonable care to discover and remedy or warn of dangerous conditions.","Notice of the defect is irrelevant to breach.","Landowners owe trespassers the same duty as invitees in all cases.","Comparative fault is a complete bar in New York.","Res ipsa loquitur eliminates the need to prove duty."],[0,1],"Invitees get reasonable care including inspection; New York pure comparative negligence reduces but does not bar recovery. Trap: importing contributory-negligence bars.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-002","Torts","multi2of6","barforge","A barrel falls from a warehouse window onto a pedestrian. Barrels do not ordinarily fall without negligence, and the warehouse controlled the premises. Which statements are correct?",["Defendant control is irrelevant.","Res ipsa loquitur can permit an inference of negligence when the event ordinarily occurs only through negligence and the instrumentality was in the defendant's control.","The plaintiff must identify the exact negligent act to use res ipsa.","The inference is mandatory for the jury.","Res ipsa applies only to medical malpractice.","Res ipsa shifts the burden of persuasion to the defendant in most jurisdictions."],[1,5],"Res ipsa permits, not compels, an inference; exact-act proof is unnecessary. Trap: treating it as strict liability or a persuasion shift.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-003","Torts","multi2of6","barforge","A company stores large quantities of explosives in a residential area. An explosion injures neighbors despite careful storage. Which statements are correct?",["The reasonableness of the activity's location is a factor in abnormal-danger analysis.","Contributory conduct of the plaintiff is never relevant to strict liability.","Abnormally dangerous activities can impose strict liability for resulting harm.","Strict liability requires proof the defendant was careless.","Strict liability covers every business activity.","Only governments can be strictly liable."],[2,3],"Strict liability for abnormally dangerous activities does not require negligence; location and common usage matter. Trap: demanding fault proof.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-004","Torts","multi2of6","barforge","A manufacturer sells a saw without a feasible guard and with no warning of a nonobvious kickback risk. A user is injured. Which statements are correct?",["Strict products liability generally requires the product to be defective and unreasonably dangerous when it left the seller's control.","Only the immediate buyer may sue in strict liability.","Misuse that is unforeseeable can break the causal chain.","Warnings cure every design defect automatically.","A product can be defective by design or by inadequate warnings.","Privity of contract is required for strict products liability."],[0,4],"Design and warning defects are distinct; privity is not required and foreseeable users are protected. Trap: letting a warning automatically cure a feasible safer design.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-005","Torts","multi2of6","barforge","A newspaper falsely reports a mayor took bribes, publishing despite serious doubts about truth. Which statements are correct?",["Negligence suffices for a public official's defamation claim.","Truth is a complete defense to defamation.","Private plaintiffs on matters of public concern never need fault.","Opinion is always immune however false its implied facts.","Actual malice means ill will toward the plaintiff.","A public official must prove actual malice: knowledge of falsity or reckless disregard for truth."],[1,5],"Actual malice is a subjective fault standard about truth, not spite. Trap: equating malice with hostility.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-006","Torts","multi2of6","barforge","A debt collector repeatedly calls a debtor's employer and family with threats, intending distress, causing severe emotional harm. Which statements are correct?",["Physical injury is always required for intentional infliction claims.","Truthful debt collection can never be outrageous in manner.","Intentional infliction of emotional distress requires extreme and outrageous conduct, intent or recklessness, causation, and severe distress.","Mere insults or petty oppression generally do not meet the outrageousness threshold.","The distress need not be severe.","Only public figures may bring the claim."],[2,3],"Outrageousness plus severe distress are the gates; physical injury is not universally required. Trap: treating rudeness as outrage.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-007","Torts","multi2of6","barforge","A throws a stone intending to hit B, misses, and hits C. Which statements are correct?",["Consent is presumed for all recreational contact.","Mistake about identity negates intent in all cases.","Transferred intent can supply battery intent as to C.","Battery requires intent to make contact, not necessarily intent to harm.","Battery requires physical injury beyond offensive contact.","A is liable only if he intended to injure C specifically."],[2,3],"Intent to contact transfers between victims and among the classic intentional torts; harmful or offensive contact suffices. Trap: requiring intent to harm the actual plaintiff.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-008","Torts","multi2of6","barforge","A store guard locks a suspected shoplifter in a room for six hours without calling police and without reasonable grounds. Which statements are correct?",["False imprisonment requires intent to confine, actual confinement, and the plaintiff's awareness or harm.","Words alone can never effect confinement.","Shopkeepers may detain suspected shoplifters in a reasonable manner for a reasonable time on reasonable grounds.","Any detention by a merchant is privileged however long.","Reasonable grounds are irrelevant to merchant privilege.","The plaintiff must attempt escape to recover."],[0,2],"Merchant privilege is bounded by grounds, manner, and time; six hours without police exceeds it. Trap: treating the privilege as absolute.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-009","Torts","multi2of6","barforge","A plaintiff is 80% at fault and the defendant 20% in a New York negligence case with $100,000 damages. Which statements are correct?",["New York pure comparative negligence permits recovery reduced by the plaintiff's share of fault.","Joint tortfeasors' shares are ignored in apportionment.","Comparative fault applies to intentional torts in the same way.","A plaintiff more at fault than the defendant recovers nothing in New York.","Assumption of risk always bars recovery in New York.","The plaintiff recovers $20,000 on these figures before other adjustments."],[0,5],"Pure comparative fault: 80% fault leaves 20% recovery. Trap: applying modified comparative-negligence bars in New York.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-010","Torts","multi2of6","barforge","Two negligent drivers combine to injure a pedestrian. One pays the full judgment. Which statements are correct?",["A tortfeasor who pays more than its equitable share may seek contribution from joint tortfeasors.","Apportionment is based solely on ability to pay.","Joint and several liability can make each liable for the full indivisible harm, subject to statutory limits such as New York's.","Contribution requires the paying tortfeasor to be fault-free.","Indemnity and contribution are identical.","Settlement with one tortfeasor always releases all others."],[0,2],"Contribution apportions among joint tortfeasors; indemnity shifts the whole loss in special relationships. Trap: conflating contribution with indemnity.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-torts-011","Torts","multi2of6","barforge","A factory's lawful operations emit odors that substantially and unreasonably interfere with neighbors' use of their homes. Which statements are correct?",["Injunctions are unavailable for nuisance.","Private nuisance requires substantial and unreasonable interference with use and enjoyment of land.","Only intentional interferences can be nuisances.","Any annoyance, however slight, is a nuisance.","Nuisance requires physical invasion by a tangible object in all cases.","Compliance with zoning or permits is a factor but not always a complete defense."],[1,5],"Substantial, unreasonable interference is the test; regulatory compliance informs but does not end reasonableness. Trap: treating permits as immunity.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-001","Business Associations","multi2of6","barforge","A company gives its sales manager a title, office, and business cards. She signs a supply contract beyond her actual authority, and the supplier reasonably relies on her position. Which statements are correct?",["An undisclosed internal limit does not defeat apparent authority as to a relying third party without notice.","Actual authority is the only basis for binding a principal.","Apparent authority arises from the principal's manifestations causing a third party reasonably to believe the agent is authorized.","Ratification requires a signed writing in all cases.","A principal is never liable for an agent's unauthorized contract.","The agent's own statements alone create apparent authority."],[0,2],"Apparent authority traces to the principal's manifestations, not the agent's claims. Trap: letting the agent bootstrap authority by assertion.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-002","Business Associations","multi2of6","barforge","Two people co-own a business for profit, sharing profits, with no written agreement and no entity filing. Which statements are correct?",["Sharing profits is conclusive proof of partnership in every case.","General partners are generally personally liable for partnership obligations.","A general partnership can arise by conduct without a written agreement or filing.","A partnership requires at least three partners.","Partners have no fiduciary duties to one another.","Limited liability is automatic for general partners."],[1,2],"Profit-sharing co-ownership can form a general partnership by default, with personal liability and fiduciary duties. Trap: assuming a filing is required.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-003","Business Associations","multi2of6","barforge","An LLC member manages the company and diverts a company opportunity to herself without disclosure. Which statements are correct?",["Disclosure and informed consent can matter to loyalty claims.","LLC members are personally liable for all company debts by default.","LLC members and managers may owe fiduciary duties as provided by statute and the operating agreement.","Corporate opportunity doctrine never applies outside corporations.","An LLC must have a board of directors.","An operating agreement can modify some duties within statutory limits."],[2,5],"LLC duties are statute-and-agreement shaped; limited liability is the default. Trap: importing corporate formalities wholesale.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-004","Business Associations","multi2of6","barforge","A sole shareholder commingles funds, ignores formalities, undercapitalizes the corporation, and uses it to evade a debt. Which statements are correct?",["Limited liability protects shareholders who respect separateness in ordinary cases.","Only creditors with judgments may seek piercing.","Veil piercing makes the corporation liable for the shareholder's personal debts in the same analysis.","Courts may pierce the corporate veil where unity of interest and inequitable result are shown.","Undercapitalization alone always requires piercing.","Formalities are irrelevant to piercing."],[3,4],"Piercing needs domination/unity plus injustice; no single factor is automatic. Trap: treating undercapitalization alone as dispositive.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-005","Business Associations","multi2of6","barforge","A director approves a transaction with her own company without disclosing her interest. Which statements are correct?",["The business judgment rule protects undisclosed self-dealing.","Disclosure is optional if the price seems fair to the director.","An interested-director transaction may be voidable unless cleansed by informed disinterested approval or shown entirely fair.","Directors owe duties of loyalty and care to the corporation.","Directors owe fiduciary duties only to majority shareholders.","Care duties require directors to guarantee profitable outcomes."],[2,3],"Loyalty requires disclosure and cleansing or fairness; business judgment does not protect self-dealing. Trap: invoking business judgment for conflicted transactions.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-006","Business Associations","multi2of6","barforge","A shareholder sues derivatively alleging directors wasted corporate assets. She made no demand on the board. Which statements are correct?",["Recovery in a derivative suit generally goes to the corporation.","The board's litigation decisions receive no deference.","Any shareholder may sue derivatively without owning stock at the time of the wrong.","Demand is never required.","Derivative suits generally require demand on the board or pleading demand futility with particularity.","Derivative and direct claims are identical."],[0,4],"Demand or particularized futility, contemporaneous ownership, and corporate recovery define derivative suits. Trap: treating derivative recovery as personal.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-007","Business Associations","multi2of6","barforge","A corporate officer sells shares while knowing undisclosed material merger negotiations, in breach of a duty of trust. Which statements are correct?",["Insider trading is purely a state-law claim.","Tippee liability never requires personal benefit to the tipper.","Materiality asks whether there is a substantial likelihood a reasonable investor would consider the information important.","Insider trading liability under federal securities law generally requires a duty and scienter.","Any trading on nonpublic information is illegal regardless of duty.","Negligence suffices for a private damages claim under the main antifraud rule."],[2,3],"Duty, material nonpublic information, and scienter anchor insider-trading liability. Trap: criminalizing mere informational advantage without duty.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-008","Business Associations","multi2of6","barforge","A lender takes a security interest in equipment, gives value, and the debtor has rights in the equipment. The lender files a financing statement. Which statements are correct?",["Perfection and attachment are the same event in all cases.","An unperfected security interest beats a later lien creditor.","Security interests in equipment can be perfected only by possession.","Attachment generally requires value, debtor rights in collateral, and an authenticated security agreement or another basis.","A purchase-money security interest in equipment can have priority if perfected timely.","Filing a financing statement is a common method of perfection for equipment."],[3,5],"Attachment makes the interest enforceable; perfection (often filing) establishes priority against third parties. Trap: conflating attachment with perfection.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-009","Business Associations","multi2of6","barforge","A holder takes a negotiable note for value, in good faith, without notice of defenses, before it is overdue. Which statements are correct?",["A holder in due course takes free of personal defenses, subject to real defenses.","Value requires cash payment in full.","Fraud in the factum is a real defense effective even against a holder in due course.","A holder in due course takes subject to all contract defenses.","Holder-in-due-course status requires the holder to be the original payee.","Notice of a claim to the instrument is irrelevant."],[0,2],"Holder-in-due-course status cuts off personal defenses, not real ones like fraud in the factum or infancy. Trap: treating all fraud alike.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-010","Business Associations","multi2of6","barforge","A shareholder meeting is called with notice. Less than a quorum of shares is represented, but those present vote unanimously. Which statements are correct?",["Shareholders may often act by written consent in lieu of a meeting if authorized.","Corporate action at a meeting generally requires a quorum as set by statute, charter, or bylaws.","Directors are elected by the board in all corporations.","Unanimity of those present cures lack of quorum automatically.","Notice defects can never be waived.","Cumulative voting is mandatory in every state."],[0,1],"Quorum and notice rules validate meeting action; written consent is the common alternative. Trap: letting unanimity of a minority substitute for quorum.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-business-011","Business Associations","multi2of6","barforge","An agent contracts for a disclosed principal within authority. The third party later sues the agent personally. Which statements are correct?",["An agent for an undisclosed principal is generally liable, as is the principal when discovered.","Ratification can bind a principal to an unauthorized act if the principal affirms with knowledge.","Agents are always liable on contracts they sign.","An agent's authority can never be implied.","An agent for a disclosed principal is generally not a party to the contract absent agreement otherwise.","Disclosure of the principal's existence but not identity is treated identically to full disclosure in all rules."],[0,4],"Disclosed-principal agents drop out; undisclosed-principal agents remain liable. Trap: suing the agent when the principal was fully disclosed.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-001","Family Law","multi2of6","barforge","A couple lives together in New York for twenty years, holds themselves out as married, but never obtained a license or ceremony. Which statements are correct?",["New York recognizes common-law marriage for couples together over ten years.","Putative-spouse doctrines create a valid marriage in all cases.","Holding out as married substitutes for a license in New York.","A common-law marriage validly contracted in a state recognizing it is generally recognized in New York.","Cohabitation alone creates a marriage in New York.","New York does not recognize common-law marriage contracted within the state."],[3,5],"New York requires formal marriage but recognizes valid out-of-state common-law marriages. Trap: importing common-law marriage into New York.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-002","Family Law","multi2of6","barforge","A New York spouse seeks divorce alleging the marriage has irretrievably broken down for at least six months. Which statements are correct?",["Residency requirements never apply to divorce.","Fault must always be proved in New York.","Ancillary issues such as equitable distribution and custody must be resolved or incorporated before judgment in the usual course.","A spouse may veto a no-fault divorce by denying breakdown.","Six years of separation is required for no-fault divorce.","New York permits no-fault divorce on irretrievable breakdown for at least six months, sworn by a party."],[2,5],"DRL 170 — Grounds for Divorce includes six-month irretrievable breakdown; ancillary relief still must be addressed. Trap: requiring fault or a veto.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-003","Family Law","multi2of6","barforge","During marriage, one spouse's separate inheritance is deposited into a joint account and used for the marital home. Which statements are correct?",["Separate property can become marital property by commingling or transmutation depending on tracing and intent.","Fault is the dominant factor in every distribution.","Professional licenses can never be marital property in New York.","All property owned by either spouse is marital property.","Equitable distribution means a strict 50-50 split.","New York equitable distribution divides marital property equitably, not necessarily equally."],[0,5],"Equitable is not equal; commingling can transmute separate property, and New York historically treated enhanced earning capacity specially. Trap: assuming 50-50.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-004","Family Law","multi2of6","barforge","A spouse who left the workforce to raise children seeks maintenance after a long marriage. Which statements are correct?",["Maintenance considers factors such as earning capacity, duration of marriage, contributions, and standard of living.","New York guidelines provide formulas for temporary and post-divorce maintenance subject to statutory factors and caps.","Maintenance is punitive for marital fault in all cases.","Maintenance always ends after one year.","Child support and maintenance are the same award.","A spouse who can work at any job is barred from maintenance."],[0,1],"Maintenance is needs-and-contributions based with guideline formulas; it is not punishment. Trap: treating employability as an absolute bar.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-005","Family Law","multi2of6","barforge","Parents dispute custody of their eight-year-old. Each is fit; one has been the primary caregiver. Which statements are correct?",["Domestic violence is irrelevant to custody.","The child's preference is always controlling at any age.","Joint custody requires parents to agree on everything.","Mothers automatically receive custody of young children.","A fit parent is preferred over a nonparent absent extraordinary circumstances in New York.","Custody turns on the best interests of the child, considering factors such as caregiving history, stability, and each parent's ability to foster the other relationship."],[4,5],"Best interests govern between parents; New York's extraordinary-circumstances test protects fit parents against nonparents. Trap: tender-years presumptions.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-006","Family Law","multi2of6","barforge","A court calculates child support under New York guidelines. The combined parental income exceeds the statutory cap. Which statements are correct?",["Child support is calculated solely from the custodial parent's income.","Parents may waive child support entirely by agreement binding the court.","New York child support uses a percentage-of-income model with a statutory cap, above which courts consider statutory factors.","Support always ends at age 18 in New York regardless of circumstances.","Add-on expenses such as childcare and health insurance are never considered.","Courts may deviate from the guideline amount where it would be unjust or inappropriate, stating reasons."],[2,5],"Income-shares percentage model with cap, add-ons, and reasoned deviation; support generally runs to 21 in New York. Trap: importing an age-18 cutoff.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-007","Family Law","multi2of6","barforge","A man signed an acknowledgment of paternity at a child's birth. Years later DNA excludes him. Which statements are correct?",["Support obligations vanish retroactively upon any DNA exclusion.","Equitable estoppel can bar a paternity challenge where a parent-child relationship has formed and it serves the child's interests.","A presumed father during marriage can never be challenged.","A voluntary acknowledgment of paternity has legal effect and can be challenged only within statutory limits and grounds.","Paternity can never be established without genetic testing.","DNA results automatically void every acknowledgment at any time."],[1,3],"Acknowledgments are binding judgments subject to limited rescission/challenge; estoppel protects established bonds. Trap: treating DNA as automatically dispositive years later.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-008","Family Law","multi2of6","barforge","A stepparent seeks to adopt a child whose biological father has had no contact or support for years but never consented. Which statements are correct?",["Adoption creates a legal parent-child relationship and generally terminates the prior parent's rights.","Adoption records are public by default.","A stepparent adoption automatically terminates the custodial parent's rights.","The child's consent is required at any age.","Adoption generally requires consent of biological parents unless grounds to dispense with consent, such as abandonment, are proved.","Consent is never required from a noncustodial parent."],[0,4],"Consent or a statutory ground to dispense with it is required; stepparent adoption preserves the spouse-parent's rights. Trap: assuming noncontact alone ends rights without a proceeding.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-009","Family Law","multi2of6","barforge","Before marriage, a couple signs a prenuptial agreement with full financial disclosure, independent counsel, and no coercion. Which statements are correct?",["A prenup cannot determine child custody or waive child support to the child's detriment.","Oral prenups are as enforceable as written ones in New York.","Prenuptial agreements are generally enforceable if voluntary, with fair disclosure, and not unconscionable under governing standards.","Prenups are unenforceable as against public policy in all cases.","Independent counsel is legally required in every state for validity.","A prenup may encourage divorce without affecting enforceability analysis anywhere."],[0,2],"Voluntariness, disclosure, and conscionability govern; custody and child support remain for the court. Trap: letting a prenup bind the child's rights.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-010","Family Law","multi2of6","barforge","Grandparents seek visitation over a fit parent's objection after the other parent's death. Which statements are correct?",["The state may override any parental visitation decision it deems unwise.","Fit parents' decisions about third-party visitation receive special weight under constitutional parental-rights doctrine.","Standing for grandparent visitation is unlimited in New York.","Best interests alone, with no deference to fit parents, is the constitutional test.","New York permits grandparent visitation petitions in specified circumstances, decided by the child's best interests.","Grandparents have an absolute right to visitation."],[1,4],"Troxel requires special weight for fit parents; New York's grandparent statute supplies standing in defined situations. Trap: pure best-interests override.","Combined 100 · Dec 23, 2026 · BarForge-created"],
["zzz-c100-family-011","Family Law","multi2of6","barforge","Spouses sign a separation agreement, live apart for a year in compliance, and one seeks divorce in New York. Which statements are correct?",["A separation agreement is the same as a divorce judgment.","Reconciliation has no effect on a separation-based claim.","Living separate and apart under a written separation agreement for the statutory period can ground a New York conversion divorce.","Any informal separation for a month grounds conversion divorce.","Separation agreements must be properly executed and acknowledged to support conversion divorce in New York.","Separation agreements cannot address property division."],[2,4],"DRL 170 — Grounds for Divorce conversion requires a duly executed agreement and one year of compliance. Trap: informal separation as a conversion ground.","Combined 100 · Dec 23, 2026 · BarForge-created"]
];
var ALL_QUESTIONS = D.q.concat(BF_COMBINED100).map(function (r) { var stem = r[4]; if (r[2] === "multi2of6" && !/select two/i.test(stem)) stem += "\n\nWhich statements are correct? Select two."; return { id: r[0], subject: r[1], type: r[2], badge: r[3], stem: stem, options: r[5], correct: r[6], explanation: r[7], setLabel: r[8] }; });
/* Audit Dec 15, 2026: essay/writing (reveal) tasks live in Essays, never in Multiple Choice. */
var WRITING_TASKS = ALL_QUESTIONS.filter(function (q) { return q.type === "reveal"; });
var QUESTIONS = ALL_QUESTIONS.filter(function (q) { return q.type !== "reveal"; });
var CARDS = D.c.map(function (r) { return { id: r[0], subject: r[1], topic: r[2], front: r[3], back: r[4], source: r[5] }; });
var ESSAYS = D.e.map(function (r) { return { id: r[0], exam: r[1], number: r[2], subject: r[3], text: r[4], asked: r[5], a1: r[6], a2: r[7] }; });
var PODCASTS = D.p.map(function (r) { return { series: r[0], episode: r[1], title: r[2], subject: r[3], dur: r[4], date: r[5], topics: r[6], script: r[7], audio: r[8] || "", recap: r[9] || "", deep: /Deep Dive/.test(r[0]) }; });
var QBYID = {}; ALL_QUESTIONS.forEach(function (q) { QBYID[q.id] = q; });
var CBYID = {}; CARDS.forEach(function (c) { CBYID[c.id] = c; });

/* ---------------- persistence (this device only) ---------------- */
var LS_KEY = "barforge-standalone-v1";
function freshProgress() { return { mq: [], mc: [], notebook: [], stats: {}, streak: { count: 0, last: null }, alarm: null, tests: [], fixed: {}, fixedResume: {}, x: bfFreshX() }; }
var P = freshProgress();
try {
  var raw = window.localStorage.getItem(LS_KEY);
  if (raw) {
    var parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      if (Array.isArray(parsed.mq)) P.mq = parsed.mq.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(parsed.mc)) P.mc = parsed.mc.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(parsed.notebook)) P.notebook = parsed.notebook.filter(function (x) { return typeof x === "string"; });
      if (parsed.stats && typeof parsed.stats === "object") P.stats = parsed.stats;
      if (parsed.streak && typeof parsed.streak === "object") P.streak = { count: Number(parsed.streak.count) || 0, last: parsed.streak.last || null };
      if (typeof parsed.alarm === "string") P.alarm = parsed.alarm;
      if (Array.isArray(parsed.tests)) P.tests = parsed.tests;
      if (parsed.fixed && typeof parsed.fixed === "object") P.fixed = parsed.fixed;
      if (parsed.fixedResume && typeof parsed.fixedResume === "object") P.fixedResume = parsed.fixedResume;
      if (parsed.x && typeof parsed.x === "object") P.x = parsed.x;
    }
  }
} catch (err) { P = freshProgress(); }
P.mq.forEach(function (id) { if (P.notebook.indexOf(id) < 0) P.notebook.push(id); });
bfEnsureX();
function save() { try { window.localStorage.setItem(LS_KEY, JSON.stringify(P)); } catch (err) { /* storage unavailable */ } bfAutoBackup(); }
function localDateStr(d) { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function touchStreak() {
  var today = localDateStr();
  if (P.streak.last === today) return;
  var y = new Date(); y.setDate(y.getDate() - 1);
  P.streak = { count: P.streak.last === localDateStr(y) ? P.streak.count + 1 : 1, last: today };
}
function recordAnswer(q, correct, mistakesMode) {
  /* Mistakes variant: q is a fresh same-doctrine question standing in for
     original mistake S.mistakeMap[q.id]. Correct graduates the ORIGINAL;
     wrong keeps the original active. The variant itself is tracked in
     stats/history/SRS but never added to P.mq/P.notebook. */
  var origId = (typeof S !== "undefined" && S && S.mistakeMap && S.mistakeMap[q.id]) || null;
  if (!mistakesMode || origId) {
    var s = P.stats[q.subject] || { answered: 0, correct: 0 };
    s.answered += 1; if (correct) s.correct += 1;
    P.stats[q.subject] = s;
  }
  if (!correct) {
    if (origId) { if (P.mq.indexOf(origId) < 0) P.mq.push(origId); if (P.notebook.indexOf(origId) < 0) P.notebook.push(origId); }
    else { if (P.mq.indexOf(q.id) < 0) P.mq.push(q.id); if (P.notebook.indexOf(q.id) < 0) P.notebook.push(q.id); }
  }
  else if (mistakesMode || origId) { var gradId = origId || q.id; P.mq = P.mq.filter(function (id) { return id !== gradId; }); }
  bfOnAnswer(q, correct);
  touchStreak(); save();
}
function recordCard(card, known, mistakesMode) {
  if (!known) { if (P.mc.indexOf(card.id) < 0) P.mc.push(card.id); }
  else if (mistakesMode) { P.mc = P.mc.filter(function (id) { return id !== card.id; }); }
  bfOnCard(card, known);
  touchStreak(); save();
}

/* ---------------- helpers ---------------- */

/* Gio rule: never a bare number — always number + name (e.g. "Rule 33 — Interrogatories"). Render-time expansion. */
var FRCP_NAMES={1:"Scope and Purpose",2:"One Form of Action",3:"Commencing an Action",4:"Summons",4.1:"Serving Other Process",5:"Serving and Filing Pleadings and Other Papers",5.1:"Constitutional Challenge to a Statute",5.2:"Privacy Protection",6:"Computing and Extending Time",7:"Pleadings Allowed; Form of Motions",7.1:"Disclosure Statement",8:"General Rules of Pleading",9:"Pleading Special Matters",10:"Form of Pleadings",11:"Signing Pleadings, Motions, and Other Papers; Sanctions",12:"Defenses and Objections",13:"Counterclaim and Crossclaim",14:"Third-Party Practice (Impleader)",15:"Amended and Supplemental Pleadings",16:"Pretrial Conferences; Scheduling; Management",17:"Plaintiff and Defendant; Capacity; Public Officers",18:"Joinder of Claims",19:"Required Joinder of Parties",20:"Permissive Joinder of Parties",21:"Misjoinder and Nonjoinder of Parties",22:"Interpleader",23:"Class Actions",23.1:"Derivative Actions",23.2:"Actions Relating to Unincorporated Associations",24:"Intervention",25:"Substitution of Parties",26:"Duty to Disclose; General Provisions Governing Discovery",27:"Depositions to Perpetuate Testimony",28:"Persons Before Whom Depositions May Be Taken",29:"Stipulations About Discovery Procedure",30:"Depositions by Oral Examination",31:"Depositions by Written Questions",32:"Using Depositions in Court Proceedings",33:"Interrogatories",34:"Producing Documents, ESI, and Tangible Things; Entry onto Land",35:"Physical and Mental Examinations",36:"Requests for Admission",37:"Failure to Make Disclosures or to Cooperate in Discovery; Sanctions",38:"Right to a Jury Trial; Demand",39:"Trial by Jury or by the Court",40:"Scheduling Cases for Trial",41:"Dismissal of Actions",42:"Consolidation; Separate Trials",43:"Taking Testimony",44:"Proving an Official Record",44.1:"Determining Foreign Law",45:"Subpoena",46:"Objections to a Ruling or Order",47:"Selecting Jurors",48:"Number of Jurors; Verdict",49:"Special Verdict; General Verdict and Questions",50:"Judgment as a Matter of Law",51:"Instructions to the Jury",52:"Findings and Conclusions by the Court",53:"Masters",54:"Judgment; Costs",55:"Default; Default Judgment",56:"Summary Judgment",57:"Declaratory Judgment",58:"Entering Judgment",59:"New Trial; Altering or Amending a Judgment",60:"Relief from a Judgment or Order",61:"Harmless Error",62:"Stay of Proceedings to Enforce a Judgment",63:"Inability of a Judge to Proceed",64:"Seizing a Person or Property",65:"Injunctions and Restraining Orders",65.1:"Security: Proceedings Against a Surety",66:"Receivers",67:"Deposit into Court",68:"Offer of Judgment",69:"Execution",70:"Enforcing a Judgment for a Specific Act",71:"Enforcing Relief For or Against a Nonparty",77:"Conducting Business; Clerk's Authority",78:"Motions Day",79:"Records Kept by the Clerk",81:"Applicability in General",82:"Jurisdiction and Venue Unaffected",83:"Rules by District Courts; Judge's Directives",84:"Forms",86:"Effective Dates"};
var FRE_NAMES={101:"Scope",102:"Purpose",103:"Rulings on Evidence",104:"Preliminary Questions",105:"Limiting Instruction",106:"Remainder of Related Writings",201:"Judicial Notice of Adjudicative Facts",301:"Presumptions in Civil Cases",302:"State Law Presumptions",401:"Test for Relevant Evidence",402:"General Admissibility of Relevant Evidence",403:"Excluding Relevant Evidence for Prejudice, Confusion, or Waste of Time",404:"Character Evidence",406:"Habit; Routine Practice",407:"Subsequent Remedial Measures",408:"Compromise Offers and Negotiations",409:"Offers to Pay Medical Expenses",410:"Pleas, Plea Discussions, and Related Statements",411:"Liability Insurance",412:"Sex-Offense Cases: Victim's Sexual Behavior",413:"Similar Crimes in Sexual-Assault Cases",414:"Similar Crimes in Child-Molestation Cases",415:"Similar Acts in Civil Cases Involving Sexual Assault or Child Molestation",501:"Privilege in General",502:"Attorney-Client Privilege and Work Product; Limitations on Waiver",601:"Competency to Testify",602:"Need for Personal Knowledge",603:"Oath or Affirmation",604:"Interpreter",605:"Judge's Competency as a Witness",606:"Juror's Competency as a Witness",607:"Who May Impeach a Witness",608:"Impeachment by Character for Truthfulness",609:"Impeachment by Criminal Conviction",610:"Religious Beliefs or Opinions",611:"Mode and Order of Examining Witnesses",612:"Writing Used to Refresh Memory",613:"Witness's Prior Statement",614:"Court's Calling or Examining a Witness",615:"Excluding Witnesses",701:"Opinion Testimony by Lay Witnesses",702:"Testimony by Expert Witnesses",703:"Bases of an Expert's Opinion",704:"Opinion on an Ultimate Issue",705:"Disclosing the Facts or Data Underlying an Expert's Opinion",706:"Court-Appointed Expert Witnesses",801:"Definitions (Hearsay)",802:"The Rule Against Hearsay",803:"Hearsay Exceptions — Declarant Available",804:"Hearsay Exceptions — Declarant Unavailable",805:"Hearsay Within Hearsay",806:"Attacking and Supporting the Declarant's Credibility",807:"Residual Hearsay Exception",901:"Authenticating or Identifying Evidence",902:"Evidence That Is Self-Authenticating",903:"Subscribing Witness's Testimony",1001:"Definitions (Best Evidence)",1002:"Requirement of the Original",1003:"Admissibility of Duplicates",1004:"Admissibility of Other Evidence of Content",1005:"Copies of Public Records",1006:"Summaries to Prove Content",1007:"Testimony or Statement of a Party",1008:"Functions of the Court and Jury",1101:"Applicability of the Rules"};
var UCC_ART={1:"General Provisions",2:"Sales",2.5:"Leases (Article 2A)",3:"Negotiable Instruments",4:"Bank Deposits and Collections",4.5:"Funds Transfers (Article 4A)",5:"Letters of Credit",6:"Bulk Sales",7:"Documents of Title",8:"Investment Securities",9:"Secured Transactions"};
var CPLR_ART={1:"General Provisions",2:"Limitations of Time",3:"Jurisdiction and Service, Appearance and Choice of Court",4:"Special Proceedings",5:"Venue",10:"Parties Generally",14:"Contribution",16:"Limited Joint Liability",23:"Class Actions",30:"Remedies and Pleading",31:"Disclosure",32:"Accelerated Judgment",45:"Evidence",50:"Judgments Generally",51:"Enforcement of Judgments and Orders Generally",52:"Enforcement of Money Judgments",55:"Appeals Generally",56:"Appeals to the Court of Appeals",57:"Appeals to the Appellate Division",70:"Habeas Corpus",78:"Proceeding Against Body or Officer (Special Proceeding)"};
var CPLR_SEC={203:"Method of Computing Limitations Periods; Relation-Back",204:"Stay of Commencement of Action",205:"Termination of Action (Six-Month Saving)",207:"Defendant's Departure from State",208:"Infancy or Insanity Toll",210:"Death of a Party",211:"Nonresident Defendant",213:"Six-Year Limitations Period",214:"Three-Year Limitations Period",214.1:"Medical Malpractice Limitations (CPLR 214-a)",215:"One-Year Limitations Period",216:"Other Limitations Periods",301:"Jurisdiction over Persons, Property or Status",302:"Long-Arm Jurisdiction",304:"Summons; Supplemental Summons",306:"Proof of Service",307:"Personal Service upon the State",308:"Personal Service upon a Natural Person",309:"Service upon an Infant or Incompetent",310:"Service upon a Corporation or Governmental Subdivision",311:"Service upon a Corporation",312:"Service upon a Partnership",313:"Service Outside the State",314:"Service Without the State in Certain Actions",315:"Service by Publication",316:"Service by Publication in Matrimonial Actions",317:"Defense by a Person to Whom Summons Not Personally Delivered",318:"Designation of Agent for Service",321:"Attorneys",1002:"Motion Papers",1201:"Stipulations",1411:"Pure Comparative Negligence",1601:"Limited Joint Liability (CPLR Article 16)",2001:"Mistakes, Omissions, Defects and Irregularities",2103:"Service of Papers",2104:"Stipulation of Settlement",2106:"Affirmation of Truth",2214:"Motion Papers; Answering Affidavits",2215:"Relief Demanded by Other than Moving Party",2301:"Scope of Subpoena",2307:"Subpoena Duces Tecum",3101:"Scope of Disclosure",3102:"Method of Obtaining Disclosure",3106:"Priority of Depositions",3110:"Where Deposition Taken",3116:"Signing Deposition; Physical Examination",3120:"Discovery and Production of Documents",3122:"Objections to Disclosure Demands",3123:"Admission as to Matters of Fact",3124:"Failure to Disclose (Motion to Compel)",3126:"Penalties for Refusal to Disclose",3130:"Interrogatories",3132:"Use of Interrogatories",3133:"Service of Interrogatories",3140:"Disclosure Against State",3211:"Motion to Dismiss",3212:"Motion for Summary Judgment",3213:"Motion for Summary Judgment in Lieu of Complaint",3215:"Default Judgment",3216:"Want of Prosecution",3217:"Voluntary Discontinuance",3218:"Judgment by Confession",3219:"Tender",3220:"Offer to Compromise",3221:"Offer to Liquidate Damages Conditionally",3404:"Dismissal of Abandoned Cases",3406:"Mandatory Filing",4101:"Issues Triable by Jury",4110:"Number of Jurors",4111:"General and Special Verdicts",4401:"Motion for Judgment During Trial",4404:"Post-Trial Motion for Judgment or New Trial",4502:"Spouse Privilege",4503:"Attorney-Client Privilege",4504:"Physician-Patient Privilege",4505:"Clergy Privilege",4507:"Psychologist Privilege",4508:"Social Worker Privilege",4510:"Rape Crisis Counselor Privilege",4518:"Business Records",4519:"Dead Man's Statute",4545:"Collateral Source Rule",4547:"Compromise and Offers to Compromise",4548:"Privileged Communication (Electronic)",5501:"Scope of Review",5512:"Appealable Paper",5513:"Time to Appeal",5515:"Taking an Appeal",5516:"Stay",5519:"Stay of Enforcement",5520:"Omissions",5521:"Pre-Argument Statement",5522:"Statement of Appeal",5523:"Settlement of Transcript",5525:"Preparation of Transcript",5526:"Content of Record",5527:"Agreed Statement",5528:"Briefs",5529:"Form of Briefs",55531:"Description of Action",5601:"Appeals to Court of Appeals as of Right",5602:"Appeals to Court of Appeals by Permission",5701:"Appeals to Appellate Division as of Right",5703:"Appeals to Appellate Division by Permission",7801:"Nature of Proceeding (Article 78)",7803:"Questions Raised (Article 78)",7804:"Procedure (Article 78)"};
var PENAL_ART={10:"Preliminary",15:"Culpability",20:"Parties to Offenses",25:"Defenses",30:"Fitness to Proceed",35:"Justification",40:"Mental Disease or Defect",60:"Sentences of Imprisonment",65:"Probation",70:"Sentences of Imprisonment",100:"Attempt",105:"Conspiracy",110:"Criminal Facilitation",115:"Criminal Solicitation",120:"Assault and Related Offenses",121:"Strangulation",125:"Homicide",130:"Sex Offenses",135:"Kidnapping, Coercion and Related Offenses",140:"Burglary and Related Offenses",145:"Criminal Mischief",150:"Arson",155:"Larceny",156:"Computer Offenses",158:"Benefit Card Offenses",160:"Robbery",165:"Other Offenses Relating to Theft",170:"Forgery and Related Offenses",1178:"Criminal Diversion of Prescription Medication",11190:"Other Frauds",195:"Official Misconduct and Obstruction",200:"Bribery Involving Public Servants",205:"Escape and Related Offenses",210:"Perjury and Related Offenses",215:"Offenses Relating to Judicial Proceedings",220:"Controlled Substances Offenses",221:"Offenses Involving Marihuana",230:"Prostitution Offenses",235:"Obscenity",240:"Offenses Against Public Order",241:"Harassment of Rent Regulated Tenants",245:"Offenses Against Public Sensibilities",250:"Offenses Against the Right to Privacy",255:"Offenses Affecting the Marital Relationship",260:"Offenses Relating to Children",263:"Sexual Performance by a Child",265:"Firearms and Other Dangerous Weapons",270:"Other Offenses Relating to Public Safety",2470:"Money Laundering",700:"Eavesdropping Warrants",720:"Youthful Offenders",730:"Fitness to Proceed"};
var USC_SEC={1331:"Federal-Question Jurisdiction",1332:"Diversity Jurisdiction",1333:"Admiralty Jurisdiction",1334:"Bankruptcy Jurisdiction",1337:"Commerce Jurisdiction",1338:"Patent and Copyright Jurisdiction",1343:"Civil Rights Jurisdiction",1367:"Supplemental Jurisdiction",1391:"Venue Generally",1404:"Change of Venue",1406:"Cure or Waiver of Defects (Venue)",1441:"Removal of Civil Actions",1446:"Procedure for Removal",1291:"Final Decisions of District Courts",1292:"Interlocutory Decisions",1982:"Property Rights of Citizens",1983:"Civil Action for Deprivation of Rights",191988:"Attorney's Fees in Civil Rights Cases",2072:"Rules Enabling Act",1651:"All Writs Act",1652:"Rules of Decision Act (Erie)",1738:"Full Faith and Credit",2201:"Declaratory Judgment Act",2202:"Further Relief",2412:"Equal Access to Justice Act",2671:"Federal Tort Claims Act",26813:"Service of Process"};
/* Next-10 (Dec 16, 2026): bare FRE/FRCP and New York statute citations also
   expand to number + name at render (overlay/rubric/deep-page text). */
var NY_CITE_NAMES={"GOL 5-321":"Exculpatory Clauses in Leases Void","GOL 5-322":"Construction-Contract Indemnity Limits","GOL 5-423":"Recovery of Gambling Losses","GOL 5-501":"Interest Rate and Usury","GOL 5-521":"Corporations May Not Plead Usury","GOL 5-702":"Plain Language in Consumer Contracts","GOL 5-903":"Automatic Renewal Notice","GOL 5-1103":"Written Modification Without Consideration","GOL 5-1105":"Past Consideration in a Signed Writing","GOL 15-303":"Written Release Without Consideration","GOL 17-101":"Acknowledgment or Part Payment Reviving Limitations","GOL 7-108":"Security Deposits in Residential Leases","RPL 226-b":"Subletting and Assignment","RPL 226-c":"Notice of Rent Increase or Nonrenewal","RPL 234":"Attorney's Fees in Residential Leases","RPL 235-b":"Warranty of Habitability","RPL 235-f":"Roommate Law — Occupancy","DRL 71":"Sibling Visitation","DRL 110":"Adoption","DRL 170":"Grounds for Divorce","DRL 237":"Maintenance and Counsel Fees","CPLR 202":"Borrowing Statute — Limitations","CPLR 327":"Forum Non Conveniens","CPLR 503":"Venue Based on Residence","CPLR 509":"Venue in Consumer Credit Transactions","CPLR 510":"Change of Venue","CPLR 1001":"Caption","CPLR 3013":"Statements in Pleadings","CPLR 3016":"Particularity in Specific Actions","CPLR 3025":"Amended and Supplemental Pleadings","CPLR 3117":"Use of Depositions","CPLR 4511":"Judicial Notice","CPLR 4514":"Impeachment of Own Witness","CPLR 4515":"Form of Expert Opinion","CPLR 4517":"Prior Statements and Former Testimony","CPLR 4533":"Proof of Mailing","CPLR 5004":"Rate of Interest","CPLR 7501":"Arbitration Agreement"};
var NY_LAW_NAMES={GOL:"General Obligations Law",RPL:"Real Property Law",DRL:"Domestic Relations Law",EPTL:"Estates, Powers and Trusts Law",SCPA:"Surrogate's Court Procedure Act",BCL:"Business Corporation Law",LLCL:"Limited Liability Company Law"};
CPLR_ART[9]="Class Actions";CPLR_ART[75]="Arbitration";
function nameIt(t) {
  t = String(t);
  /* UCC § 2-314 -> UCC § 2-314 (Article 2 — Sales) */
  t = t.replace(/\bUCC\s*§\s*(\d+)-(\d+[a-z]?)/g, function (m, a) { return UCC_ART[a] ? m + " (Article " + a + " — " + UCC_ART[a] + ")" : m; });
  /* CPLR 3212 / CPLR § 3212 */
  t = t.replace(/\bCPLR\s*§?\s*(\d{3,4})(-a)?\b(?!\s*—)/g, function (m, n, suf) { var k = suf ? (n + ".1") : n; return CPLR_SEC[k] ? m + " — " + CPLR_SEC[k] : (CPLR_SEC[n] ? m + " — " + CPLR_SEC[n] : m); });
  /* Penal Law § 125.25 */
  t = t.replace(/\bPenal Law\s*§\s*(\d{2,3})(?:\.\d+)?\b(?!\s*\()/g, function (m, n) { var a = PENAL_ART[n] || PENAL_ART[Math.floor(n / 5) * 5]; return a ? m + " (Article " + n + " — " + a + ")" : m; });
  /* Prefixed Articles */
  t = t.replace(/\b(UCC|CPLR|Penal Law)\s+Article\s+(\d+)\b(?!\s*—)/g, function (m, pre, n) { var map = pre === "UCC" ? UCC_ART : pre === "CPLR" ? CPLR_ART : PENAL_ART; return map[n] ? m + " — " + map[n] : m; });
  /* § 1331 etc (federal) when not already named */
  t = t.replace(/§\s*(1331|1332|1333|1334|1337|1338|1343|1367|1391|1404|1406|1441|1446|1291|1292|1982|1983|1985|1988|2072|1651|1652|1738|2201|2202)\b(?!\s*\()/g, function (m, n) { return m + " (" + USC_SEC[n] + ")"; });
  /* Bare FRE 803(8) / FRCP 26 (not "Rule N") */
  t = t.replace(/\bFRE\s+(\d+)((?:\([a-zA-Z0-9]+\))*)(?!\s*—)/g, function (m, n, sub) { return FRE_NAMES[n] ? "FRE " + n + sub + " — " + FRE_NAMES[n] : m; });
  t = t.replace(/\bFRCP\s+(\d+(?:\.\d+)?)((?:\([a-zA-Z0-9]+\))*)(?!\s*—)/g, function (m, n, sub) { return FRCP_NAMES[n] ? "FRCP " + n + sub + " — " + FRCP_NAMES[n] : m; });
  /* New York statutes: GOL 5-321, RPL 235-b, DRL 170, EPTL/SCPA/BCL/LLCL */
  t = t.replace(/\b(GOL|RPL|DRL|EPTL|SCPA|BCL|LLCL)\s+(\d+(?:-[a-z0-9]+)?(?:\.\d+)?)\b(?!\s*—)/g, function (m, law, n) { var nm = NY_CITE_NAMES[law + " " + n]; return m + " — " + (nm || NY_LAW_NAMES[law] + " § " + n); });
  /* CPLR sections not in CPLR_SEC map above */
  t = t.replace(/\bCPLR\s+(\d{3,4})\b(?!\s*—)/g, function (m, n) { return NY_CITE_NAMES["CPLR " + n] ? m + " — " + NY_CITE_NAMES["CPLR " + n] : m; });
  /* UCC 2-209 without section symbol */
  t = t.replace(/\bUCC\s+(\d+)-(\d+[a-z]?)\b(?!\s*\()/g, function (m, a) { return UCC_ART[a] ? m + " (Article " + a + " — " + UCC_ART[a] + ")" : m; });
  /* Rule N — FRE if >=101, else FRCP */
  t = t.replace(/\bRule\s+(\d+(?:\.\d+)?)((?:\([a-zA-Z0-9]+\))*)(?=[\s,.;:?!)\]"']|$)(?!\s*—)/g, function (m, n, sub) { var name = Number(n) >= 101 ? FRE_NAMES[n] : FRCP_NAMES[n]; return name ? "Rule " + n + sub + " — " + name : m; });
  return t;
}
/* Next-10 explanation overlay (bf-sub6.js): 500 upgrades (416 non-flagged +
   84 flagged items resolved Dec 17, 2026) shown at
   render; q.explanation (bank original) is never mutated, so Mistakes
   variants, patterns and the notebook keep their existing behavior.
   Official/reveal items have no overlay entry and render unchanged. */
function bfExpl(q) {
  var ov = (window.BF && (window.BF.expl || (window.BF.sub && window.BF.sub.expl))) || null;
  return (q && ov && ov[q.id]) || (q && q.explanation) || "";
}
function esc(s) { return nameIt(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
/* Gio flashcard rule: number THEN what it is about — never number alone (e.g. "Rule 33 — Interrogatories"). */
function numFirst(t) {
  t = String(t == null ? "" : t);
  var parts = t.split(" — ");
  if (parts.length === 2 && /^(Rule|FRE|FRCP|CPLR|UCC|PR Rule|Article|§|28 U\.S\.C\.)\b/.test(parts[1].trim()) && parts[1].trim().length < 40) return parts[1].trim() + " — " + parts[0].trim();
  return t;
}
function cardTitle(c) { return numFirst(c.topic); }

function shuffle(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function stemHtml(text) { return '<div class="stem">' + String(text).split("\n\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>"; }
function badgeHtml(badge) {
  if (badge === "official") return '<span class="badge official">NCBE (official)</span>';
  if (badge === "ny") return '<span class="badge ny">BarForge · NY law</span>';
  return '<span class="badge">BarForge</span>';
}
function fmtClock(totalSec) { var s = Math.max(0, Math.round(totalSec)); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60; return (h > 0 ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(sec).padStart(2, "0"); }
function backHead(title, right) {
  return '<div class="backhead"><button type="button" class="backbtn" data-act="back" aria-label="Back">←</button><h1>' + esc(title) + "</h1>" + (right || "") + "</div>";
}
function boldHtml(line) {
  return esc(line).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}
var STOPWORDS = {};
"the a an of to in is are was were that this it its for on by with as at from or and not no yes because under over than then which who whom what when where into does did".split(" ").forEach(function (w) { STOPWORDS[w] = 1; });
function keyTerms(text) {
  var seen = {}, out = [];
  String(text).toLowerCase().replace(/[^a-z0-9' -]/g, " ").split(/\s+/).forEach(function (w) {
    if (w.length >= 4 && !STOPWORDS[w] && !seen[w]) { seen[w] = 1; out.push(w); }
  });
  return out;
}
function gradeSpeech(q, transcript) {
  var said = String(transcript || "").toLowerCase();
  if (!said.trim()) return false;
  return q.correct.every(function (idx) {
    var terms = keyTerms(q.options[idx] || "");
    if (!terms.length) return false;
    var hits = terms.filter(function (t) { return said.indexOf(t) >= 0; }).length;
    return hits >= Math.max(1, Math.ceil(terms.length / 2));
  });
}
function speakText(text) {
  if (!("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.rate = 0.98;
    window.speechSynthesis.speak(u);
    return true;
  } catch (err) { return false; }
}
function stopSpeaking() { readingAloud = false; if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} } }
var readingAloud = false, readResumeTimer = null;
function readAloudText(text, rate, onDone) {
  if (!("speechSynthesis" in window)) return false;
  stopSpeaking();
  /* Chunk into short utterances: iOS/Chrome cut off one very long utterance. */
  var chunks = [];
  String(text).split(/\n+/).forEach(function (para) {
    var sentences = para.match(/[^.!?]+[.!?]+["'\u201d)]?\s*|[^.!?]+$/g) || [para];
    var cur = "";
    sentences.forEach(function (sent) {
      if ((cur + sent).length > 220 && cur) { chunks.push(cur); cur = sent; }
      else cur += sent;
    });
    if (cur.trim()) chunks.push(cur);
  });
  chunks = chunks.map(function (c) { return c.trim(); }).filter(Boolean);
  if (!chunks.length) return false;
  readingAloud = true;
  chunks.forEach(function (chunk, i) {
    var u = new SpeechSynthesisUtterance(chunk);
    u.rate = rate || 0.98;
    if (i === chunks.length - 1) u.onend = function () { readingAloud = false; var b = document.getElementById("podcast-read-btn"); if (b) b.textContent = "Read aloud"; if (onDone) onDone(); };
    window.speechSynthesis.speak(u);
  });
  if (!readResumeTimer) readResumeTimer = window.setInterval(function () {
    if (readingAloud && window.speechSynthesis.speaking && !window.speechSynthesis.paused) { try { window.speechSynthesis.resume(); } catch (err) {} }
  }, 10000);
  return true;
}
function srSupported() { return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition); }
function listenOnce(cb) {
  var Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) { cb(""); return; }
  var rec = new Ctor();
  rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
  var done = false;
  function finish(t) { if (!done) { done = true; cb(t); } }
  rec.onresult = function (e) { var first = e.results && e.results[0] && e.results[0][0]; finish(first ? first.transcript : ""); };
  rec.onend = function () { finish(""); };
  rec.onerror = function () { finish(""); };
  try { rec.start(); } catch (err) { finish(""); return; }
  window.setTimeout(function () { try { rec.stop(); } catch (err) {} finish(""); }, 20000);
}

/* ---------------- app state & router ---------------- */
var app = document.getElementById("app");
var S = { screen: "home" };
var timers = [];
function later(fn, ms) { timers.push(window.setTimeout(fn, ms)); }
function every(fn, ms) { timers.push(window.setInterval(fn, ms)); }
function clearTimers() { timers.forEach(function (t) { window.clearTimeout(t); window.clearInterval(t); }); timers = []; }
function go(screen) { clearTimers(); stopSpeaking(); if (typeof bfHlHideAll === "function") bfHlHideAll(); if (typeof podTTSStop === "function") podTTSStop(); if (typeof nbStopAudio === "function" && screen.screen !== "notebook") nbStopAudio(); if (typeof bfAudioStop === "function" && screen.screen !== "audioCards") bfAudioStop(); var pa = document.getElementById("podcast-audio"); if (pa) { try { pa.pause(); } catch (err) {} } S = screen; render(); window.scrollTo(0, 0); }
function counts() {
  var official = QUESTIONS.filter(function (q) { return q.badge === "official"; }).length;
  return { official: official, created: QUESTIONS.length - official, essays: ESSAYS.length, writing: WRITING_TASKS.length, cards: CARDS.length };
}
function modeRow(act, title, sub, cls, icon, badge) {
  return '<button type="button" class="modecard ' + (cls || "") + '" data-act="' + act + '">' +
    (badge != null && badge !== "" ? '<span class="modebadge">' + esc(badge) + "</span>" : "") +
    '<span class="modeicon" aria-hidden="true">' + (icon || "⚖️") + '</span><span class="t">' + esc(title) +
    '</span><span class="s">' + esc(sub) + "</span></button>";
}
function isStandalone() {
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
}

function renderHome() {
  bfHub = null;
  var c = counts();
  var totalAnswered = 0, totalCorrect = 0;
  Object.keys(P.stats).forEach(function (k) { totalAnswered += P.stats[k].answered || 0; totalCorrect += P.stats[k].correct || 0; });
  var due = bfDueKeys("q:").length + bfDueKeys("c:").length;
  var html = '<p class="small dim" style="margin:0;font-weight:500">New York Bar Exam \u00b7 NextGen \u00b7 July 2028</p>';
  html += '<p style="margin:.5rem 0 0;font-size:1.125rem;font-weight:600;line-height:1.4" class="gold">' +
    (c.official + c.created).toLocaleString("en-US") + " questions \u00b7 " + c.cards.toLocaleString("en-US") +
    " flashcards \u00b7 " + c.essays + " official essays \u00b7 " + PODCASTS.length + " podcasts</p>";
  var bits = [];
  if (P.streak.count > 0) bits.push("\ud83d\udd25 " + P.streak.count + "-day streak");
  if (totalAnswered > 0) bits.push(totalCorrect + "/" + totalAnswered + " correct");
  if (due > 0) bits.push(due + " due for spaced review");
  if (P.mq.length > 0) bits.push(P.mq.length + " mistakes to clear");
  if (bits.length) html += '<p class="small dim" style="margin:.5rem 0 0">' + esc(bits.join(" \u00b7 ")) + "</p>";
  html += '<div class="modegrid bf-hubgrid" style="margin-top:1.25rem">';
  BF_HUBS.forEach(function (h) {
    html += '<button type="button" class="modecard bf-hubcard" data-act="bfHub" data-hub="' + h[0] + '">' +
      '<span class="modeicon" aria-hidden="true">' + h[3] + '</span><span class="t">' + esc(h[1]) +
      '</span><span class="s">' + esc(h[2]) + "</span></button>";
  });
  html += "</div>";
  var BF_SUBJ_ICONS = { "Civil Procedure": "\u2696\ufe0f", "Constitutional Law": "\ud83c\udfdb\ufe0f", "Contracts": "\ud83d\udcdc", "Criminal Law & Procedure": "\ud83d\udea8", "Evidence": "\ud83d\udd0d", "Real Property": "\ud83c\udfe0", "Torts": "\u26a0\ufe0f", "Business Associations": "\ud83c\udfe2", "Family Law": "\ud83d\udc6a" };
  function bfPodCount(group) {
    return PODCASTS.filter(function (x) {
      if (/^Official /.test(x.series)) return group === "Official";
      if (/Mistake-Driven/.test(x.series)) return group === "Mistake-Driven";
      return x.subject === group;
    }).length;
  }
  function bfSubjCard(group, title, icon, line1, cls) {
    return '<button type="button" class="bf-subjcard ' + (cls || "") + '" data-act="subjectPodcasts" data-subject="' + esc(group) +
      '" aria-label="' + esc(title) + ' podcasts"><span class="bf-subjicon" aria-hidden="true">' + icon + '</span>' +
      '<span class="bf-subjtitle">' + esc(title) + '</span>' +
      '<span class="bf-subjmeta">' + esc(line1) + '</span>' +
      '<span class="bf-subjpill">\ud83c\udfa7 ' + bfPodCount(group) + ' podcasts</span>' +
      '<span class="bf-subjgo" aria-hidden="true">Listen \u203a</span></button>';
  }
  html += '<div class="bf-subjhead"><h2>Subjects</h2><p>Tap a subject to listen to its podcasts</p></div><div class="bf-subjgrid">';
  SUBJECTS.forEach(function (sub) {
    var q = QUESTIONS.filter(function (x) { return x.subject === sub; }).length;
    var cd = CARDS.filter(function (x) { return x.subject === sub; }).length;
    html += bfSubjCard(sub, sub, BF_SUBJ_ICONS[sub] || "\u2696\ufe0f",
      q.toLocaleString("en-US") + " questions \u00b7 " + cd + " cards", "");
  });
  html += bfSubjCard("Official", "Official Essays & Questions", "\ud83c\udfdb\ufe0f",
    c.essays + " official essays \u00b7 " + c.writing + " writing tasks", "bf-subj-official");
  html += bfSubjCard("Mistake-Driven", "Mistake-Driven", "\ud83c\udfaf",
    "Trap patterns, one episode per subject", "bf-subj-mistake bf-subj-wide");
  html += "</div>";
  return html;
}

/* -------- subject setup (Multiple Choice / Speak) -------- */
function renderSubjectSetup(speak) {
  var pool = speak ? QUESTIONS.filter(function (q) { return q.type !== "reveal"; }) : QUESTIONS;
  var html = backHead(speak ? "Speak the Answer" : "Multiple Choice");
  html += '<p class="small dim mb" style="margin-top:0">Choose one subject, or take a Compilation mix of everything in the bank.</p><div class="stack">';
  html += '<button type="button" class="rowbtn hero" data-act="compilation"><span class="grow"><span class="t gold">Compilation</span><span class="s">All subjects mixed — ' + pool.length + ' questions</span></span></button>';
  SUBJECTS.forEach(function (s) {
    var qs = pool.filter(function (q) { return q.subject === s; });
    var official = qs.filter(function (q) { return q.badge === "official"; }).length;
    var isSets = !speak && s === "Civil Procedure" && qs.length > 0;
    var sub = qs.length === 0 ? "No questions in the bank yet"
      : isSets ? qs.length + " questions in " + Math.ceil(qs.length / 30) + " sets of 30 — tap to choose a set"
      : qs.length + " questions — " + (qs.length - official) + " BarForge practice · " + official + " official samples";
    html += '<div><button type="button" class="rowbtn" data-act="subject" data-subject="' + esc(s) + '"' + (qs.length === 0 ? " disabled" : "") +
      '><span class="grow"><span class="t">' + esc(s) + '</span><span class="s">' + esc(sub) + "</span></span>" +
      (isSets ? '<span class="chev" aria-hidden="true">' + (S.setsOpen ? "▾" : "›") + "</span>" : "") + "</button>";
    if (isSets && S.setsOpen) {
      html += '<div class="stack" style="margin-top:.625rem;padding-left:.75rem">';
      for (var i = 0; i * 30 < qs.length; i++) {
        var chunk = qs.slice(i * 30, i * 30 + 30);
        html += '<button type="button" class="rowbtn" data-act="civset" data-set="' + i + '"><span class="grow"><span class="t">Set ' + (i + 1) + '</span><span class="s">Questions ' + (i * 30 + 1) + "–" + (i * 30 + chunk.length) + " · " + chunk.length + " questions</span></span></button>";
      }
      html += "</div>";
    }
    html += "</div>";
  });
  html += "</div>";
  return html;
}
function startSubject(speak, subject) {
  var pool = speak ? QUESTIONS.filter(function (q) { return q.type !== "reveal"; }) : QUESTIONS;
  pool = bfPoolNY(pool);
  var qs = subject === "Compilation" ? shuffle(pool) : shuffle(pool.filter(function (q) { return q.subject === subject; }));
  if (!qs.length) return;
  go({ screen: speak ? "speak" : "quiz", title: subject, questions: qs, index: 0, selected: [], phase: "answering", score: 0, mistakesMode: false, recorded: null, draft: "", revealed: false, transcript: "", typed: "", result: null, correctCount: 0, listening: false });
}
function newSession(screen, title, questions, mistakesMode, extra) {
  var s = { screen: screen, title: title, questions: questions, index: 0, qStart: Date.now(), sessionStart: Date.now(), qTimes: [], timerOn: false, selected: [], phase: "answering", score: 0, mistakesMode: !!mistakesMode, recorded: null, draft: "", revealed: false, transcript: "", typed: "", result: null, correctCount: 0, listening: false };
  if (extra) Object.keys(extra).forEach(function (k) { s[k] = extra[k]; });
  return s;
}
function sessionDone(title, line) {
  return backHead(title) + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">Session complete</p><p class="dim">' + esc(line) + '</p><button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
}
function qMeta(q) {
  return '<div class="meta">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span>" +
    (q.setLabel ? '<span class="dim" style="font-size:.75rem;opacity:.85">' + esc(q.setLabel) + "</span>" : "") + "</div>";
}
function isCorrectSel(q, sel) {
  return sel.length === q.correct.length && q.correct.every(function (i) { return sel.indexOf(i) >= 0; });
}

/* -------- Multiple Choice runner -------- */
function renderQuiz() {
  var q = S.questions[S.index];
  if (!q) return sessionDone(S.title, S.score + " of " + S.questions.length + " correct");
  var isMulti = q.type === "multi2of6", isReveal = q.type === "reveal";
  var html = backHead(S.title, '<span class="small dim num" style="flex-shrink:0">' + (S.index + 1) + " / " + S.questions.length + "</span>");
  if (!S.qStart) { S.qStart = Date.now(); S.sessionStart = S.sessionStart || Date.now(); }
  if (!S.timerOn) { S.timerOn = true; every(function () {
    var el = document.getElementById("mc-timer"); if (!el || S.screen !== "quiz") return;
    var qSec = Math.floor((Date.now() - S.qStart) / 1000), totSec = Math.floor((Date.now() - S.sessionStart) / 1000);
    var avg = S.qTimes && S.qTimes.length ? Math.round(S.qTimes.reduce(function (a, b) { return a + b; }, 0) / S.qTimes.length) : null;
    el.textContent = "⏱ " + fmtClock(qSec) + " this question · target 2:00" + (qSec > 120 ? " · over pace" : "") + " · session " + fmtClock(totSec) + (avg != null ? " · avg " + fmtClock(avg) + "/question" : "");
    el.style.color = qSec > 120 ? "#e57373" : qSec > 90 ? "#c9a227" : "";
  }, 1000); }
  html += '<p id="mc-timer" class="small dim num" style="margin:0 0 .75rem">⏱ 0:00 this question · target 2:00 · session 0:00</p>';
  html += '<div class="card">' + qMeta(q) + stemHtml(q.stem);
  if (isReveal) {
    html += '<div class="mt"><label class="lbl small" for="reveal-draft">Your answer — write it, then reveal the self-check points</label>' +
      '<textarea id="reveal-draft" class="field" rows="7" placeholder="Write your answer here…" data-bind="draft"' + (S.revealed ? " disabled" : "") + ">" + esc(S.draft) + "</textarea>";
    if (!S.revealed) html += '<button type="button" class="goldbtn full mt" data-act="reveal">Reveal self-check points</button>';
    else if (S.phase !== "checked") html += '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="selfgrade" data-ok="1">I covered them</button><button type="button" class="ghostbtn" data-act="selfgrade" data-ok="0">I missed some</button></div>';
    if (S.revealed) html += '<div class="expl violet mt"><h3>Self-check points</h3>' + stemHtml(q.explanation) + "</div>";
    if (S.phase === "checked") html += '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button>";
    html += "</div>";
  } else {
    html += '<p class="prompt">' + (isMulti ? "Select the two correct answers" : "Select one answer") +
      (S.phase === "answering" ? ' <span class="dim small">— tap ✕ to strike an option you eliminated</span>' : "") + '</p><div class="stack">';
    q.options.forEach(function (opt, i) {
      var picked = S.selected.indexOf(i) >= 0;
      var isAnswer = q.correct.indexOf(i) >= 0;
      var struck = (S.struck || []).indexOf(i) >= 0;
      var cls = "opt";
      if (S.phase === "checked") cls += isAnswer ? " right" : picked ? " wrong" : "";
      else if (picked) cls += " picked";
      if (S.phase === "checked" && isAnswer && !picked) cls += " picked";
      if (struck) cls += " struck";
      html += '<div class="optrow"><button type="button" class="' + cls + '" data-act="option" data-i="' + i + '" aria-pressed="' + picked + '"' +
        (struck && S.phase === "answering" ? ' aria-label="Option ' + LETTERS[i] + ' struck out — restore it with the strike button to select it"' : "") + '>' +
        '<span class="letter">' + LETTERS[i] + "</span><span>" + esc(opt) + "</span>" +
        (S.phase === "checked" && isAnswer ? '<span class="mark ok">✓</span>' : S.phase === "checked" && picked ? '<span class="mark bad">✗</span>' : "") +
        "</button>" +
        (S.phase === "answering"
          ? '<button type="button" class="strikebtn' + (struck ? " on" : "") + '" data-act="bfStrike" data-i="' + i +
            '" aria-pressed="' + struck + '" aria-label="' + (struck ? "Restore option " : "Strike option ") + LETTERS[i] + '">✕</button>'
          : "") + "</div>";
    });
    html += "</div>";
    if (S.phase === "answering") {
      var canCheck = isMulti ? S.selected.length === 2 : S.selected.length === 1;
      html += '<button type="button" class="goldbtn full mt" data-act="check"' + (canCheck ? "" : " disabled") + ">Check answer</button>";
    } else {
      var wasCorrect = isCorrectSel(q, S.selected);
      html += '<div class="mt"><p class="verdict ' + (wasCorrect ? "ok" : "bad") + '" role="status">' + (wasCorrect ? "Correct" : "Incorrect") + "</p>" +
        '<div class="expl"><h3>Explanation</h3>' + stemHtml(bfExpl(q)) + "</div>" +
        bfAutopsyHtml(q) +
        (S.mistakesMode ? notebookEntryHtml(q, true) : "") +
        '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button></div>";
    }
  }
  html += "</div>";
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">' + esc(bfMistakesNote()) + (S.variantNote ? " " + esc(S.variantNote) : "") + '</p>';
  return html;
}
function quizRecord(correct) {
  var q = S.questions[S.index];
  if (S.recorded === q.id) return;
  S.recorded = q.id;
  if (correct) S.score += 1;
  var elapsed = Math.max(1, Math.round((Date.now() - (S.qStart || Date.now())) / 1000));
  S._elapsed = elapsed;
  if (!S.qTimes) S.qTimes = [];
  S.qTimes.push(elapsed);
  var st = P.stats[q.subject] || { answered: 0, correct: 0 };
  st.timeSec = (st.timeSec || 0) + elapsed; st.timed = (st.timed || 0) + 1; P.stats[q.subject] = st;
  recordAnswer(q, correct, S.mistakesMode);
}

/* -------- Speak the Answer runner -------- */
function speakPrompt(q) {
  return q.stem + " " + (q.type === "multi2of6" ? "Select the two correct answers — say both. " : "") +
    q.options.map(function (o, i) { return "Option " + LETTERS[i] + ": " + o; }).join(" ");
}
function renderSpeak() {
  var q = S.questions[S.index];
  if (!q) return sessionDone(S.title, S.correctCount + " of " + S.questions.length + " correct");
  var right = '<span class="small dim num" style="flex-shrink:0">' +
    (S.targetCorrect ? S.correctCount + " / " + S.targetCorrect + " correct" : (S.index + 1) + " / " + S.questions.length) + "</span>";
  var html = backHead(S.title, right);
  html += '<div class="card"><div class="meta">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span></div>" + stemHtml(q.stem);
  html += '<p class="prompt">' + (q.type === "multi2of6" ? "Select the two correct answers — say both." : "Say the correct answer aloud.") + '</p><div class="stack" style="gap:.5rem">';
  q.options.forEach(function (opt, i) {
    html += '<p class="small" style="margin:0;border-radius:.5rem;background:rgba(255,255,255,.05);padding:.5rem .75rem;line-height:1.6"><strong class="gold" style="margin-right:.5rem">' + LETTERS[i] + "</strong>" + esc(opt) +
      (S.result !== null && q.correct.indexOf(i) >= 0 ? '<span class="ok" style="margin-left:.5rem;font-weight:600">✓ correct</span>' : "") + "</p>";
  });
  html += '</div><div class="grid2 mt">' +
    '<button type="button" class="ghostbtn" data-act="hear">🔊 Hear it again</button>' +
    '<button type="button" class="goldbtn" data-act="listen"' + (S.listening || S.result !== null || !srSupported() ? " disabled" : "") + ">" + (S.listening ? "Listening…" : "🎙 Answer by voice") + "</button></div>";
  if (!srSupported()) html += '<p class="small dim">Voice recognition isn\'t available in this browser — type your answer instead; it\'s graded the same way, by the key terms of the correct answer.</p>';
  if (S.transcript) html += '<p class="small" style="border-radius:.5rem;background:rgba(255,255,255,.05);padding:.5rem .75rem"><span class="dim">You said: </span>“' + esc(S.transcript) + "”</p>";
  if (S.result === null) {
    html += '<div class="mt"><label class="lbl small" for="speak-typed">Or type your answer</label><div style="display:flex;gap:.625rem">' +
      '<input id="speak-typed" class="field" style="flex:1" placeholder="Type the key terms…" data-bind="typed" value="' + esc(S.typed) + '" />' +
      '<button type="button" class="goldbtn" data-act="gradeTyped"' + (S.typed.trim() ? "" : " disabled") + ">Grade</button></div></div>";
  } else {
    html += '<div class="mt"><p class="verdict ' + (S.result ? "ok" : "bad") + '" role="status">' + (S.result ? "Correct" : "Incorrect") + "</p>" +
      '<div class="expl"><h3>Explanation</h3>' + stemHtml(bfExpl(q)) + "</div>" +
      '<button type="button" class="goldbtn full mt" data-act="next">' + (S.index + 1 === S.questions.length ? "Finish" : "Next question") + "</button></div>";
  }
  html += "</div>";
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">' + esc(bfMistakesNote()) + (S.variantNote ? " " + esc(S.variantNote) : "") + '</p>';
  return html;
}
function speakGrade(text) {
  var q = S.questions[S.index];
  if (!q || S.recorded === q.id) return;
  var correct = gradeSpeech(q, text);
  S.speakScore = bfGradeText(q, text);
  S.recorded = q.id;
  S.result = correct;
  if (correct) {
    S.correctCount += 1;
    if (S.targetCorrect && S.correctCount >= S.targetCorrect) {
      later(function () { stopAlarmRinging(); }, 900);
    }
  }
  recordAnswer(q, correct, S.mistakesMode);
  speakText(correct ? "Correct." : "Not quite. Listen to the explanation on screen.");
  render();
}
function speakEnter() {
  var q = S.questions[S.index];
  if (q) later(function () { speakText(speakPrompt(q)); }, 250);
}

/* -------- Flashcards -------- */
function renderCardsSetup() {
  var html = backHead("Flashcards") +
    '<p class="small dim mb" style="margin-top:0">Topic cards, one topic per card. Flip the card, then mark Know or Don\'t know — Don\'t know cards go to your mistakes list.</p>' +
    '<button type="button" class="rowbtn hero mb" data-act="bfAudioOpen"><span class="grow"><span class="t gold">🔊 Audio Flashcards — hands-free Listen</span><span class="s">Front read aloud, think pause, then the answer — speed, shuffle, deck and Know / Don\'t know</span></span><span class="chev" aria-hidden="true">›</span></button>' +
    '<button type="button" class="rowbtn hero mb" data-act="bfHlDeck"><span class="grow"><span class="t gold">🖍 My Highlight Cards</span><span class="s">' +
    (bfHlEntries().length ? bfHlEntries().length + " cards you highlighted — flip, Know / Don't know, spaced repetition" : "Select any text anywhere in the app and tap Highlight → Card; your cards collect here") +
    '</span></span>' + (bfHlEntries().length ? '<span class="modebadge" style="position:static">' + bfHlEntries().length + "</span>" : "") +
    '<span class="chev" aria-hidden="true">›</span></button><div class="stack">';
  CARD_SUBJECTS.forEach(function (s) {
    var cards = CARDS.filter(function (c) { return c.subject === s; });
    var topics = {};
    cards.forEach(function (c) { topics[c.topic] = 1; });
    html += '<button type="button" class="rowbtn" data-act="cardSubject" data-subject="' + esc(s) + '"' + (cards.length === 0 ? " disabled" : "") +
      '><span class="grow"><span class="t">' + esc(s) + '</span><span class="s">' +
      (cards.length === 0 ? "No cards in the bank yet" : cards.length + " cards · " + Object.keys(topics).length + " topics") +
      '</span></span><span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderCardsTopics() {
  var cards = CARDS.filter(function (c) { return c.subject === S.subject; });
  var topics = [];
  cards.forEach(function (c) { if (topics.indexOf(c.topic) < 0) topics.push(c.topic); });
  var html = backHead(S.subject) +
    '<button type="button" class="rowbtn hero mb" data-act="cardStart" data-from="0"><span class="grow"><span class="t gold">Start from the beginning</span><span class="s">' + cards.length + ' cards in deck order</span></span><span class="chev" aria-hidden="true">›</span></button>' +
    '<h2>Topics</h2><div class="stack">';
  topics.forEach(function (t, i) {
    var firstIdx = cards.findIndex(function (c) { return c.topic === t; });
    var n = cards.filter(function (c) { return c.topic === t; }).length;
    html += '<button type="button" class="rowbtn" data-act="cardStart" data-from="' + firstIdx + '"><span class="grow"><span class="t">' + (i + 1) + ". " + esc(numFirst(t)) + '</span><span class="s">' + n + (n === 1 ? " card" : " cards") + ' — starts here and runs to the end of the deck</span></span><span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderCardsRun() {
  var card = S.cards[S.index];
  if (!card) {
    return backHead(S.title) + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">Deck complete</p><p class="dim">You knew ' + S.knownCount + " of " + S.cards.length + '</p><button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
  }
  var html = backHead(S.title, '<span class="small dim num" style="flex-shrink:0">' + (S.index + 1) + " / " + S.cards.length + "</span>");
  html += '<button type="button" class="flash" data-act="flip" aria-label="' + (S.flipped ? "Flip back to the question" : "Flip to see the rule") + '"><div class="flashinner">';
  if (!S.flipped) {
    html += '<p class="kicker">' + esc(card.subject) + " · " + esc(cardTitle(card)) + '</p><p class="front">' + esc(numFirst(card.front)) + '</p><p class="small dim" style="margin-top:1.5rem">Tap the card to flip it</p>';
  } else {
    html += '<p class="kicker">The rule</p><div style="margin-top:.75rem">' +
      card.back.split("\n").map(function (line) { return '<p class="backline">' + boldHtml(line) + "</p>"; }).join("") +
      '</div><p class="dim" style="font-size:.75rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem;margin-top:1.25rem">' + esc(card.source) + "</p>";
  }
  html += "</div></button>";
  if (S.flipped) {
    html += '<div class="grid2 mt"><button type="button" class="knowbtn no" data-act="mark" data-known="0">Don\'t know</button><button type="button" class="knowbtn yes" data-act="mark" data-known="1">Know</button></div>';
  } else {
    html += '<button type="button" class="ghostbtn full mt" data-act="flip">Flip card</button>';
  }
  if (S.mistakesMode) html += '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">Mistakes session — marking Know here removes the card from your mistakes list.</p>';
  return html;
}


/* -------- NCBE official sample link cards (link out; not reproduced) -------- */
function officialLinkCards() {
  var links = [
    ["Sample Standard Performance Task — In re Johnston", "NCBE official sample · will-contest objective memo · ~60 min · scoring guide on the page", "https://www.ncbex.org/exams/nextgen/sample-questions/performance-task/sample-pt"],
    ["Sample Legal Research Performance Task — In re Jane Smith", "NCBE official sample · 4 multiple-choice + 1 short-answer + 1 writing assignment · ~60 min · scoring guides on the page", "https://www.ncbex.org/exams/nextgen/sample-questions/performance-task/sample-research-pt"],
    ["NCBE NextGen Sample Questions — all official samples & scoring guides", "NCBE official sample hub · standalone MCQ, Integrated Question Sets, Performance Tasks", "https://www.ncbex.org/exams/nextgen/sample-questions"]
  ];
  var html = '<h2 style="font-size:1.125rem;margin:1rem 0 .5rem">NCBE official samples</h2><div class="stack" style="margin-bottom:1rem">';
  links.forEach(function (l) {
    html += '<a class="rowbtn" href="' + l[2] + '" target="_blank" rel="noopener noreferrer" style="align-items:flex-start;text-decoration:none"><span class="grow">' +
      '<span class="t">' + esc(l[0]) + '</span>' +
      '<span class="s" style="display:flex;align-items:center;gap:.5rem;margin-top:.25rem"><span class="badge official">NCBE (official)</span></span>' +
      '<span class="s" style="margin-top:.5rem;line-height:1.6">' + esc(l[1]) + '</span>' +
      '<span class="s" style="font-size:.75rem;margin-top:.5rem">Opens on ncbex.org — official NCBE material, personal study use only</span></span>' +
      '<span class="chev" aria-hidden="true">\u2197</span></a>';
  });
  return html + "</div>";
}

/* -------- Essays -------- */
function officialBadge() { return '<span class="badge official">MEE (official)</span>'; }
function renderEssays() {
  var subjects = CARD_SUBJECTS.filter(function (s) { return ESSAYS.some(function (e) { return e.subject === s; }); });
  var shown = S.filter === "All" ? ESSAYS : ESSAYS.filter(function (e) { return e.subject === S.filter; });
  var html = backHead("Essays") + '<div class="chips">';
  ["All"].concat(subjects).forEach(function (s) {
    var n = s === "All" ? ESSAYS.length : ESSAYS.filter(function (e) { return e.subject === s; }).length;
    html += '<button type="button" class="chip' + (S.filter === s ? " active" : "") + '" data-act="essayFilter" data-filter="' + esc(s) + '" aria-pressed="' + (S.filter === s) + '">' + esc(s) + " · " + n + "</button>";
  });
  html += '</div>' + officialLinkCards();
  if (S.filter === "All" || WRITING_TASKS.some(function (q) { return q.subject === S.filter; })) {
    html += '<h2 style="font-size:1.125rem;margin:1rem 0 .5rem">Official NextGen writing tasks</h2>' +
      '<p class="small dim" style="margin-top:0">Integrated/drafting tasks from the official NCBE samples — writing practice with self-check points, kept out of Multiple Choice.</p><div class="stack">';
    WRITING_TASKS.filter(function (q) { return S.filter === "All" || q.subject === S.filter; }).forEach(function (q, i) {
      html += '<button type="button" class="rowbtn" data-act="writingOpen" data-id="' + esc(q.id) + '" style="align-items:flex-start"><span class="grow">' +
        '<span class="t">Writing task ' + (i + 1) + " · " + esc(q.subject) + '</span>' +
        '<span class="s" style="display:flex;align-items:center;gap:.5rem;margin-top:.25rem"><span class="badge official">NCBE (official)</span></span>' +
        '<span class="clamp3" style="margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)">' + esc(q.stem) + '</span>' +
        '<span class="s" style="font-size:.75rem;margin-top:.5rem">Tap to write your answer, then reveal self-check points</span></span>' +
        '<span class="chev" aria-hidden="true">›</span></button>';
    });
    html += '</div><h2 style="font-size:1.125rem;margin:1rem 0 .5rem">Official MEE essays</h2>';
  }
  html += '<div class="stack">';
  shown.forEach(function (e) {
    html += '<button type="button" class="rowbtn" data-act="essayOpen" data-id="' + esc(e.id) + '" style="align-items:flex-start"><span class="grow">' +
      '<span class="t">' + esc(e.exam) + " · Essay " + e.number + "</span>" +
      '<span class="s" style="display:flex;align-items:center;gap:.5rem;margin-top:.25rem">' + esc(e.subject) + " " + officialBadge() + "</span>" +
      '<span class="clamp3" style="margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)">' + esc(e.text) + "</span>" +
      '<span class="s" style="font-size:.75rem;margin-top:.5rem">Tap to open — full question and sample answers</span></span>' +
      '<span class="chev" aria-hidden="true">›</span></button>';
  });
  return html + "</div>";
}
function renderEssayDetail() {
  var e = S.essay;
  var html = backHead(e.exam + " · Essay " + e.number);
  html += '<div class="meta"><span class="dim">' + esc(e.subject) + "</span>" + officialBadge() + "</div>";
  html += '<div class="card"><p class="preline" style="margin:0">' + esc(e.text) + "</p>";
  if (e.asked.length) {
    html += '<div style="margin-top:1rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem"><p class="small gold" style="font-weight:600;margin:0 0 .375rem">Questions asked</p><ol style="margin:0;padding-left:1.25rem;line-height:1.65">' +
      e.asked.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol></div>";
  }
  html += '</div><label class="lbl mt" for="essay-draft" style="margin-top:1.25rem">Your answer</label>' +
    '<textarea id="essay-draft" class="field" rows="10" placeholder="Write your essay answer here…" data-bind="essayDraft">' + esc(S.draft || "") + "</textarea>" +
    '<button type="button" class="goldbtn full mt" data-act="jumpAnswers">Jump to the sample answers ↓</button>' +
    '<div id="answers" class="mt2"><h2 style="font-size:1.125rem">Published sample answers</h2>';
  [1, 2].forEach(function (n) {
    var open = S.openAnswer === n;
    html += '<div style="margin-bottom:.625rem"><button type="button" class="answerbtn" data-act="toggleAnswer" data-n="' + n + '" aria-expanded="' + open + '">Sample answer ' + n + '<span aria-hidden="true">' + (open ? "▾" : "▸") + "</span></button>" +
      (open ? '<div class="answerbody"><p class="preline" style="margin:0">' + esc(n === 1 ? e.a1 : e.a2) + "</p></div>" : "") + "</div>";
  });
  return html + "</div>";
}

/* -------- Browse -------- */
function renderBrowse() {
  var term = (S.term || "").trim().toLowerCase();
  var results = QUESTIONS.filter(function (q) {
    if (S.subject !== "All" && q.subject !== S.subject) return false;
    if (!term) return true;
    return (q.stem + "\n" + q.explanation + "\n" + q.options.join("\n")).toLowerCase().indexOf(term) >= 0;
  });
  var html = backHead("Browse Questions") +
    '<p class="small dim" style="margin-top:0">Read-only — browsing records no mistakes and no stats.</p>' + officialLinkCards() +
    '<label class="sr" for="browse-search">Search questions</label>' +
    '<input id="browse-search" class="field mb" placeholder="Search stems, options, explanations…" data-bind="term" value="' + esc(S.term || "") + '" />' +
    '<div class="chips">';
  ["All"].concat(SUBJECTS).forEach(function (s) {
    var n = s === "All" ? QUESTIONS.length : QUESTIONS.filter(function (q) { return q.subject === s; }).length;
    html += '<button type="button" class="chip' + (S.subject === s ? " active" : "") + '" data-act="browseSubject" data-subject="' + esc(s) + '" aria-pressed="' + (S.subject === s) + '">' + esc(s) + " · " + n + "</button>";
  });
  html += '</div><p class="small dim">' + results.length + (results.length === 1 ? " question" : " questions") +
    (results.length > 300 ? " — showing the first 300; search or pick a subject to narrow it down" : "") + '</p><div class="stack">';
  results.slice(0, 300).forEach(function (q) {
    html += '<button type="button" class="rowbtn" data-act="browseOpen" data-id="' + esc(q.id) + '" style="align-items:flex-start"><span class="grow">' +
      '<span style="display:flex;flex-wrap:wrap;align-items:center;gap:.5rem">' + badgeHtml(q.badge) + '<span class="small dim">' + esc(q.subject) + "</span></span>" +
      '<span class="clamp3" style="margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)">' + esc(q.stem) + "</span></span></button>";
  });
  if (!results.length) html += '<div class="card"><p class="dim" style="margin:0">No questions match that search in this subject.</p></div>';
  return html + "</div>";
}
function renderBrowseDetail() {
  var q = S.question;
  var html = backHead("Question detail") + '<div class="card">' + qMeta(q) + stemHtml(q.stem);
  if (q.options.length) {
    html += '<div class="stack mt">';
    q.options.forEach(function (opt, i) {
      var correct = q.correct.indexOf(i) >= 0;
      html += '<div class="opt' + (correct ? " right" : "") + '" style="cursor:default"><span class="letter">' + LETTERS[i] + "</span><span>" + esc(opt) + "</span>" +
        (correct ? '<span class="mark ok">✓ correct</span>' : "") + "</div>";
    });
    html += "</div>";
  }
  html += '<div class="expl mt"><h3>' + (q.type === "reveal" ? "Self-check points" : "Explanation") + "</h3>" + stemHtml(bfExpl(q)) + "</div>";
  if (q.badge === "official") html += '<p class="dim" style="font-size:.75rem;line-height:1.6">Official NCBE sample material — personal study use only; not to be reproduced or disseminated without a license from NCBE.</p>';
  return html + "</div>";
}

/* -------- Podcasts (listen to the recording, or read the transcript) -------- */
var SERIES_NOTES = {
  "Torts Briefings": "The complete series — all 19 chapters of the Concise Restatement of Torts, third edition, in six parts, with the New York notes flagged.",
  "Constitutional Law Briefings": "The complete series — all 16 chapters of the Emanuel Constitutional Law outline, in six parts, with the New York notes flagged.",
  "Real Property Briefings": "The complete series — all 13 chapters of the Emanuel Property outline, in six parts, with the New York notes flagged.",
  "Contracts Briefings": "The complete series — all 15 chapters of the Emanuel Contracts outline, in six parts, with the New York notes flagged.",
  "Criminal Law & Procedure Briefings": "The complete series — the Emanuel Criminal Law outline (9th ed.) and the Emanuel Criminal Procedure outline (33rd ed.), in seven parts, with the New York notes flagged.",
  "Evidence Briefings": "The complete series — all 12 chapters of the Emanuel Evidence outline (10th ed.), in six parts, with the New York notes flagged.",
  "Business Associations Briefings": "The complete series — the Emanuel Corporations outline (8th ed.), in six parts, with the New York notes flagged.",
  "Civil Litigation Briefings": "The complete series — all 41 topics of the Civil Procedure study book, plus law of the case and full faith and credit as extra material, and a bonus episode on New York CPLR.",
  "Family Law Briefings": "The complete series — Emanuel Family Law, 6th edition, chapters 1–9 in eight parts, essentials only.",
  "Civil Procedure Briefings": "The complete series — the Glannon Civil Procedure Coursebook, 5th edition, in eight parts, with New York CPLR distinctions flagged."
};

/* Podcast audio: try MP3 briefly (3s); if not playing, automatically speak the transcript (TTS) so Listen ALWAYS produces audio. */
var POD_TTS = { active:false, paused:false, chunks:[], i:0, rate:1, title:"" };
function podStatus(msg) { var el = document.getElementById("podcast-status"); if (el) el.textContent = msg; }
function podChunks(text) {
  var chunks = [];
  String(text).split(/\n+/).forEach(function (para) {
    var sentences = para.match(/[^.!?]+[.!?]+["'”)]?\s*|[^.!?]+$/g) || [para];
    var cur = "";
    sentences.forEach(function (sent) {
      if ((cur + sent).length > 220 && cur) { chunks.push(cur); cur = sent; }
      else cur += sent;
    });
    if (cur.trim()) chunks.push(cur);
  });
  return chunks.map(function (c) { return c.trim(); }).filter(Boolean);
}
function podTTSSpeakFrom(i) {
  if (!("speechSynthesis" in window)) { podStatus("Recording would not load and this browser has no built-in voice. Open Transcript to read."); return; }
  window.speechSynthesis.cancel();
  POD_TTS.i = i; POD_TTS.active = true; POD_TTS.paused = false;
  podTTSControls();
  function next() {
    if (!POD_TTS.active) return;
    if (POD_TTS.i >= POD_TTS.chunks.length) { POD_TTS.active = false; podStatus("Finished."); podTTSControls(); return; }
    var u = new SpeechSynthesisUtterance(POD_TTS.chunks[POD_TTS.i]);
    u.rate = POD_TTS.rate;
    podStatus("🔊 Speaking transcript (recording would not load) — part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + ". Pause/Stop below; speed buttons work.");
    u.onend = function () { if (POD_TTS.active && !POD_TTS.paused) { POD_TTS.i++; next(); } };
    u.onerror = function () { if (POD_TTS.active && !POD_TTS.paused) { POD_TTS.i++; next(); } };
    window.speechSynthesis.speak(u);
  }
  next();
}
function podTTSStart(ep) {
  if (!ep) { podStatus("Recording would not load. Open Transcript to read."); return; }
  POD_TTS.chunks = podChunks(ep.title + ". " + ep.script);
  POD_TTS.title = ep.title;
  podTTSSpeakFrom(0);
}
function podTTSStop() {
  POD_TTS.active = false; POD_TTS.paused = false;
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  podTTSControls();
}
function podTTSControls() {
  var box = document.getElementById("podcast-tts-controls");
  if (box) box.style.display = POD_TTS.active ? "flex" : "none";
  var pb = document.getElementById("podcast-tts-pause");
  if (pb) pb.textContent = POD_TTS.paused ? "▶ Resume voice" : "⏸ Pause voice";
  podPauseSync();
}
function podPauseSync() {
  var btn = document.getElementById("podcast-pause-btn");
  if (!btn) return;
  var a = document.getElementById("podcast-audio");
  var label;
  if (POD_TTS.active) label = POD_TTS.paused ? "\u25b6 Resume" : "\u23f8 Pause";
  else if (a && !a.paused && !a.ended) label = "\u23f8 Pause";
  else if (a && a.ended) label = "\u25b6 Play again";
  else label = "\u25b6 Resume";
  btn.textContent = label;
  btn.setAttribute("aria-label", label.replace(/^\S+\s/, "") + " podcast");
}
function podPauseToggle() {
  if (POD_TTS.active) {
    if (POD_TTS.paused) { POD_TTS.paused = false; try { window.speechSynthesis.resume(); } catch (err) {} podStatus("\ud83d\udd0a Speaking transcript \u2014 part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + "."); }
    else { POD_TTS.paused = true; try { window.speechSynthesis.pause(); } catch (err) {} podStatus("Paused. Tap \u25b6 Resume to continue."); }
    podTTSControls(); podPauseSync(); return;
  }
  var a = document.getElementById("podcast-audio");
  if (!a) return;
  if (!a.paused && !a.ended) { a.pause(); podStatus("Paused. Tap \u25b6 Resume to continue."); }
  else {
    if (a.ended) a.currentTime = 0;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { podStatus("Tap \u25b6 Resume again once loading finishes."); });
    podStatus("Playing recording.");
  }
  podPauseSync();
}
function primeTTS() {
  /* Prime speechSynthesis inside the Listen tap gesture so the 3s-later fallback can speak (iOS/Chrome gesture rule). */
  if (!("speechSynthesis" in window)) return;
  try { var u = new SpeechSynthesisUtterance(" "); u.volume = 0; window.speechSynthesis.speak(u); } catch (err) {}
}
function loadPodcastAudio(autoplay) {
  var a = document.getElementById("podcast-audio");
  if (!a || a.dataset.wired) return;
  a.dataset.wired = "1";
  var url = a.getAttribute("data-src") || a.src;
  var idx = Number(a.getAttribute("data-i"));
  var ep = (S.screen === "podcastDetail" && S.episode) ? S.episode : PODCASTS[idx];
  var settled = false, watchdog = null;
  function toTTS() {
    if (settled) return; settled = true;
    if (watchdog) clearTimeout(watchdog);
    try { a.pause(); } catch (err) {}
    podTTSStart(ep);
  }
  function playing() {
    if (settled) return; settled = true;
    if (watchdog) clearTimeout(watchdog);
    podStatus("Playing recording.");
  }
  a.addEventListener("error", function () { toTTS(); }, true);
  a.addEventListener("playing", function () { playing(); podPauseSync(); });
  a.addEventListener("play", podPauseSync);
  a.addEventListener("pause", podPauseSync);
  a.addEventListener("ended", function () { podStatus("Finished."); podPauseSync(); });
  a.addEventListener("canplay", function () { if (!settled && a.paused) podStatus("Ready — tap play."); });
  function startPlay() {
    if (!autoplay) return;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { /* watchdog/TTS decides */ });
    watchdog = setTimeout(function () {
      if (!settled && (a.paused || a.currentTime === 0 || a.readyState < 2)) toTTS();
    }, 8000);
  }
  if (/\.b64($|\?)/.test(url)) {
    podStatus("Loading recording… 0%");
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      var total = Number(r.headers.get("content-length")) || 0, got = 0, parts = [];
      if (!r.body || !r.body.getReader) return r.text();
      var reader = r.body.getReader(), dec = new TextDecoder();
      function pump() {
        return reader.read().then(function (res) {
          if (res.done) return parts.join("");
          got += res.value.length;
          if (total) podStatus("Loading recording… " + Math.min(99, Math.round(got / total * 100)) + "%");
          parts.push(dec.decode(res.value, { stream: true }));
          return pump();
        });
      }
      return pump();
    }).then(function (b64) {
      var bin = atob(String(b64).replace(/\s/g, ""));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      a.src = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
      a.load();
      podStatus("Recording loaded — playing…");
      startPlay();
    }).catch(function () { toTTS(); });
    return;
  }
  a.src = url; a.load();
  podStatus("Loading recording… (voice starts automatically if it will not load)");
  startPlay();
}
function renderPodcasts() {
  var totalMin = Math.round(PODCASTS.reduce(function (a, e) { return a + e.dur; }, 0) / 60);
  var html = backHead("Podcasts") +
    '<p class="small dim mb" style="margin-top:0;line-height:1.6">Your audio briefings, hosted by Telos — 66 Essentials, 90 Deep Dive, 24 Official and 9 Mistake-Driven episodes, grouped by subject. Every episode ends with Key Takeaways, Black Letter Rule, Traps. ' +
    PODCASTS.length + " episodes · about " + totalMin + " minutes. Tap ▶ Listen on any episode to play the recording right here, or 📖 Transcript to read it. <span class=\"gold\">Build predictions deleted + simplified explanations Dec 14</span></p>";
  function podGroup(e) {
    if (/^Official /.test(e.series)) return "Official";
    if (/Mistake-Driven/.test(e.series)) return "Mistake-Driven";
    return e.subject;
  }
  var groupOrder = ["Civil Procedure", "Constitutional Law", "Contracts", "Criminal Law & Procedure", "Evidence", "Real Property", "Torts", "Business Associations", "Family Law", "Official", "Mistake-Driven"];
  PODCASTS.forEach(function (e) { var g = podGroup(e); if (groupOrder.indexOf(g) < 0) groupOrder.push(g); });
  if (S.podGroup) {
    html += '<p class="mb"><button type="button" class="ghostbtn" data-act="podcastsAll">\u2190 All ' + PODCASTS.length + ' podcasts, every subject</button></p>';
  }
  groupOrder.forEach(function (name) {
    if (S.podGroup && name !== S.podGroup) return;
    var eps = PODCASTS.filter(function (e) { return podGroup(e) === name; });
    if (!eps.length) return;
    var note = name === "Official" ? "Official essays and official questions — approach, how to start writing, topics covered, in-depth BarForge explanations." : name === "Mistake-Driven" ? "Trap-pattern episodes, one per subject, built from common wrong-answer patterns." : "Essentials (must-know rule + biggest trap) plus Deep Dive (elements, exceptions, New York distinctions, examples, traps, essay moves).";
    html += '<div class="mt2"><h2 style="font-size:1.125rem">' + esc(name) + " (" + eps.length + ')</h2><p class="small dim" style="margin:0 0 .75rem;line-height:1.6">' + esc(note) + '</p><div class="stack">';
    eps.forEach(function (ep) {
      var idx = PODCASTS.indexOf(ep);
      var isOpen = S.listenIdx === idx;
      html += '<div class="card" style="padding:1rem">' +
        '<span class="t" style="display:block;font-weight:600;line-height:1.4">' + esc(ep.episode) + ". " + esc(ep.title) + "</span>" +
        '<span class="s" style="display:block;margin-top:.125rem;font-size:.875rem;color:#b8c7e0">' + esc(ep.series) + " · " + esc(ep.subject) + " · " + fmtClock(ep.dur) + " · " + esc(ep.date) + "</span>" +
        '<span class="small" style="display:block;margin-top:.5rem;line-height:1.6;color:rgba(255,255,255,.9)"><strong class="gold">' + (ep.deep ? "Deep Dive explanation:" : "Simplified explanation:") + '</strong> ' + esc(ep.topics) + "</span>" +
        '<div style="display:flex;gap:.5rem;margin-top:.75rem">' +
        (!ep.audio ? '<button type="button" class="goldbtn" data-act="podcastVoice" data-i="' + idx + '" style="flex:1;font-size:1rem;padding:.75rem">' + (isOpen ? "\u23f9 Stop voice" : "\u25b6 Listen") + "</button>" : '<button type="button" class="goldbtn" data-act="podcastListen" data-i="' + idx + '" style="flex:1;font-size:1rem;padding:.75rem">' + (isOpen ? "\u23f9 Close player" : "\u25b6 Listen") + "</button>") +
        '<button type="button" class="ghostbtn" data-act="podcastOpen" data-i="' + idx + '" style="flex:1;padding:.75rem">\ud83d\udcd6 Transcript</button></div>' +
        (isOpen && ep.audio ? '<div style="margin-top:.75rem"><audio id="podcast-audio" controls preload="auto" style="width:100%" data-i="' + idx + '" data-src="' + esc(ep.audio) + '">Your browser cannot play this recording.</audio><p id=\"podcast-status\" class=\"small gold\" style=\"margin:.5rem 0 0\"></p><button type="button" class="goldbtn" id="podcast-pause-btn" data-act="podcastPauseToggle" aria-label="Pause podcast" style="width:100%;margin-top:.5rem;padding:.85rem;font-size:1.05rem">\u23f8 Pause</button>' + '<div id="podcast-tts-controls" style="display:none;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div>' +
          '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.5rem" role="group" aria-label="Playback speed">' +
          [1, 1.25, 1.5, 2].map(function (r) { return '<button type="button" class="ghostbtn ratebtn" data-act="podcastRate" data-rate="' + r + '" aria-pressed="' + (r === 1) + '" style="flex:1;min-width:56px;padding:.5rem .25rem' + (r === 1 ? ";outline:2px solid #e8cd6a" : "") + '">' + r + '\u00d7</button>'; }).join("") +
          "</div></div>" : "") +
        (isOpen && !ep.audio ? '<div style="margin-top:.75rem"><p id="podcast-status" class="small gold" style="margin:0"></p><div id="podcast-tts-controls" style="display:flex;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div></div>' : "") +
        "</div>";
    });
    html += "</div></div>";
  });
  return html;
}
function renderPodcastDetail() {
  var ep = S.episode;
  var html = backHead(ep.series);
  html += '<p class="kicker">' + esc(ep.series) + " · Episode " + esc(ep.episode) + "</p>" +
    '<h2 style="font-size:1.25rem;margin:.375rem 0;line-height:1.4">' + esc(ep.title) + "</h2>" +
    '<p class="small dim" style="margin:0 0 1rem">' + esc(ep.subject) + " · " + fmtClock(ep.dur) + " · " + esc(ep.date) + "</p>";
  if (ep.audio) {
    html += '<div class="card mb"><p class="small" style="margin:0 0 .5rem;font-weight:600">Listen</p>' +
      '<audio id="podcast-audio" controls preload="auto" style="width:100%" data-i="' + PODCASTS.indexOf(ep) + '" data-src="' + esc(ep.audio) + '">Your browser cannot play this recording — use Read aloud below, or read the transcript.</audio><p id=\"podcast-status\" class=\"small gold\" style=\"margin:.5rem 0 0\"></p><button type="button" class="goldbtn" id="podcast-pause-btn" data-act="podcastPauseToggle" aria-label="Pause podcast" style="width:100%;margin-top:.5rem;padding:.85rem;font-size:1.05rem">\u23f8 Pause</button>' + '<div id="podcast-tts-controls" style="display:none;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div>' +
      '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.625rem" role="group" aria-label="Playback speed">' +
      [1, 1.25, 1.5, 2].map(function (r) {
        return '<button type="button" class="ghostbtn ratebtn" data-act="podcastRate" data-rate="' + r + '" aria-pressed="' + (r === 1) + '" style="flex:1;min-width:64px;padding:.5rem .25rem' + (r === 1 ? ";outline:2px solid #e8cd6a" : "") + '">' + r + '\u00d7</button>';
      }).join("") +
      '</div><p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Tap play; drag the bar to seek. If the recording will not start on your connection, Read aloud below speaks the transcript instead.</p></div>';
  }
  if (!ep.audio) {
    html += '<div class="card mb"><p class="small" style="margin:0 0 .5rem;font-weight:600">Listen — Deep Dive voice</p>' +
      '<button type="button" class="goldbtn" data-act="podcastVoice" data-i="' + PODCASTS.indexOf(ep) + '" style="width:100%;padding:.85rem;font-size:1.05rem">\u25b6 Listen</button>' +
      '<p id="podcast-status" class="small gold" style="margin:.5rem 0 0"></p>' +
      '<div id="podcast-tts-controls" style="display:none;gap:.5rem;margin-top:.5rem"><button type="button" class="goldbtn" id="podcast-tts-pause" data-act="podcastTTSPause" style="flex:1;padding:.6rem">\u23f8 Pause voice</button><button type="button" class="ghostbtn" data-act="podcastTTSStop" style="flex:1;padding:.6rem">\u23f9 Stop voice</button></div>' +
      '<p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Your phone voice speaks the full Deep Dive transcript, including the ending recap.</p></div>';
  }
  html += '<div class="card mb"><p class="small" style="margin:0 0 .5rem;font-weight:600">Read</p>' +
    '<button type="button" class="goldbtn" id="podcast-read-btn" data-act="podcastRead" style="width:100%">Read aloud</button>' +
    '<p class="small dim" style="margin:.625rem 0 0;line-height:1.6">Read aloud uses your phone\u2019s built-in voice to speak the transcript below. Tap again to stop; leaving this episode stops it too.</p></div>' +
    '<h2 style="font-size:1.125rem;margin:0 0 .75rem">' + (ep.deep ? "Deep Dive explanation" : "Simplified explanation") + '</h2>' +
    '<div class="card mb"><p style="margin:0;line-height:1.7">' + esc(ep.topics) + '</p><p class="small dim" style="margin:.625rem 0 0;line-height:1.6">' + (ep.deep ? "Deep Dive: elements, exceptions, New York distinctions, examples, traps and essay moves." : "Essentials only: the must-know rule and its biggest trap per topic.") + ' Full spoken version in the transcript below.</p></div>' +
    (ep.recap ? '<h2 style="font-size:1.125rem;margin:0 0 .75rem">End Recap — Key Takeaways · Black Letter Rule · Traps</h2><div class="card mb">' + ep.recap.split("\n\n").map(function (p) { return '<p style="margin:0 0 .75rem;line-height:1.7">' + esc(p) + "</p>"; }).join("") + "</div>" : "") +
    '<h2 style="font-size:1.125rem;margin:0 0 .75rem">Transcript</h2>' +
    '<div class="card transcript">' +
    ep.script.split("\n\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    "</div>";
  return html;
}

/* -------- Alarm -------- */
function renderAlarm() {
  var effective = S.savedTime !== undefined ? S.savedTime : P.alarm;
  var html = backHead("Alarm") + '<div class="card">' +
    '<p style="margin:0;line-height:1.65">Set a wake-up time. When it hits, the alarm sounds — and it only stops once you\'ve answered <strong class="gold">3 spoken questions correctly</strong>, Speak-the-Answer style.</p>' +
    '<label class="lbl mt" for="alarm-time" style="margin-top:1.25rem">Alarm time</label>' +
    '<input id="alarm-time" type="time" class="field" style="font-size:1.125rem" data-bind="alarmInput" value="' + esc(S.alarmInput) + '" />' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="alarmSave"' + (S.alarmInput ? "" : " disabled") + '>Save alarm</button>' +
    '<button type="button" class="ghostbtn" data-act="alarmOff"' + (effective ? "" : " disabled") + ">Turn off</button></div>" +
    (effective ? '<p class="small dim">Alarm is set for <strong style="color:#fff">' + esc(effective) + "</strong> every day.</p>" : '<p class="small dim">No alarm is set right now.</p>') +
    (S.saved ? '<p class="small ok" role="status" style="font-weight:500">Saved.</p>' : "") +
    '<p class="small dim" style="border-top:1px solid rgba(255,255,255,.1);padding-top:.75rem;line-height:1.6">Honest limitation: BarForge is a web app, so the alarm can only ring while BarForge is open on your phone. Leave it open overnight — or use the iOS Shortcut workaround below so it opens itself at wake-up time.</p>' +
    '<p class="small dim" style="line-height:1.6"><strong class="gold">iOS Shortcut (closed-app workaround):</strong> Shortcuts app → Automation → + → Time of Day → set your wake-up time, Daily → Open URLs → paste this page\'s address with <strong>?alarm=1</strong> added at the end (e.g. …csb.app/?alarm=1) → turn off Ask Before Running. At that time your iPhone opens BarForge straight into the ringing wake-up questions. If sound is blocked until you touch the screen, tap once and the alarm sound starts.</p></div>';
  return html;
}
var alarmRinging = false, alarmLastFired = "", alarmAudio = null;
function startAlarmSound() {
  var Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return;
  try {
    var ctx = new Ctor();
    alarmAudio = ctx;
    var beep = function () {
      if (!alarmRinging) return;
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "square"; osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.6);
    };
    beep();
    alarmAudio._iv = window.setInterval(beep, 1400);
  } catch (err) { /* no audio */ }
}
function stopAlarmRinging() {
  alarmRinging = false;
  if (alarmAudio) {
    if (alarmAudio._iv) window.clearInterval(alarmAudio._iv);
    try { alarmAudio.close(); } catch (err) {}
    alarmAudio = null;
  }
  stopSpeaking();
  go({ screen: "home" });
}
function fireAlarm() {
  alarmRinging = true;
  var pool = QUESTIONS.filter(function (q) { return q.type !== "reveal"; });
  var qs = shuffle(pool).concat(shuffle(pool), shuffle(pool));
  go(newSession("speak", "Wake-up questions", qs, false, { targetCorrect: 3, alarm: true }));
  startAlarmSound();
  speakEnter();
}
window.setInterval(function () {
  if (!P.alarm || alarmRinging) return;
  var now = new Date();
  var hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  var key = localDateStr(now) + " " + P.alarm;
  if (hhmm === P.alarm && alarmLastFired !== key) { alarmLastFired = key; fireAlarm(); }
}, 5000);

/* -------- Tests -------- */
var TEST_LENGTHS = [25, 50, 100], SEC_PER_Q = 120;
function testPool() { return bfPoolNY(QUESTIONS.filter(function (q) { return q.type !== "reveal"; })); }

var FIXED_SIZE = 50;
function fixedPool(subject) {
  var pool = testPool().filter(function (q) { return subject === "Mixed" || q.subject === subject; });
  pool = pool.slice().sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
  if (subject !== "Mixed") return pool;
  // Mixed bank encompasses all nine subjects separately: round-robin by subject
  // so every fixed Mixed test contains every subject, each question labeled.
  var bySubject = {}, order = [];
  pool.forEach(function (q) { if (!bySubject[q.subject]) { bySubject[q.subject] = []; order.push(q.subject); } bySubject[q.subject].push(q); });
  order.sort();
  var out = [], added = true;
  while (added) { added = false; order.forEach(function (s) { if (bySubject[s].length) { out.push(bySubject[s].shift()); added = true; } }); }
  return out;
}
function fixedTestsFor(subject) {
  var pool = fixedPool(subject), out = [];
  for (var i = 0; i < pool.length; i += FIXED_SIZE) out.push(pool.slice(i, i + FIXED_SIZE));
  return out;
}
function fixedKey(subject, n) { return subject + " Test " + n; }
function saveFixedResume() {
  if (!S.fixedKey || S.submitted) return;
  P.fixedResume[S.fixedKey] = { answers: S.answers, flagged: S.flagged, index: S.index, timeLeft: S.timeLeft };
  save();
}
function startFixedTest(subject, n, resume) {
  var tests = fixedTestsFor(subject), tqs = tests[n - 1];
  if (!tqs || !tqs.length) return;
  var key = fixedKey(subject, n), saved = resume ? P.fixedResume[key] : null;
  if (!resume) { delete P.fixedResume[key]; save(); }
  go({ screen: "test", title: key, fixedKey: key, questions: tqs,
    index: saved ? Math.min(saved.index || 0, tqs.length - 1) : 0,
    answers: saved && saved.answers && saved.answers.length === tqs.length ? saved.answers : tqs.map(function () { return []; }),
    flagged: saved ? (saved.flagged || []) : [],
    timeLeft: saved && saved.timeLeft > 0 ? saved.timeLeft : tqs.length * SEC_PER_Q,
    submitted: false, timeUsed: 0, confirmSubmit: false, confirmLeave: false, reviewFilter: "all", expanded: [] });
  every(function () {
    if (S.screen !== "test" || S.submitted) return;
    S.timeLeft = Math.max(0, S.timeLeft - 1);
    var pill = document.getElementById("test-timer");
    if (pill) { pill.textContent = fmtClock(S.timeLeft); pill.className = "timerpill" + (S.timeLeft <= 300 ? " low" : ""); }
    if (S.timeLeft % 10 === 0) saveFixedResume();
    if (S.timeLeft <= 0) submitTest(true);
  }, 1000);
}
function renderFixedTests(subject) {
  var tests = fixedTestsFor(subject);
  var done = tests.filter(function (_, i) { return P.fixed[fixedKey(subject, i + 1)]; }).length;
  var html = '<h2>' + (subject === "Mixed" ? "Mixed full practice tests — all nine subjects encompassed, each question labeled by subject, exam conditions" : "Fixed subject tests — " + esc(subject)) + '</h2><p class="small dim mb">' + tests.length + ' numbered tests of 50 questions in fixed order · ' + done + ' of ' + tests.length + ' completed. Same questions every time, so scores are comparable.</p><div class="stack">';
  tests.forEach(function (tqs, i) {
    var n = i + 1, key = fixedKey(subject, n), rec = P.fixed[key], res = P.fixedResume[key];
    var status = rec ? ("Completed · " + rec.correct + "/" + rec.total + " · " + Math.round(rec.correct / Math.max(1, rec.total) * 100) + "%" + (rec.best != null && rec.best !== rec.correct ? " · best " + rec.best + "/" + rec.total : "") + " · " + rec.date) : (res ? "In progress — resume where you left off" : "Not started");
    html += '<button type="button" class="rowbtn" data-act="' + (res && !rec ? "fixedResume" : "fixedStart") + '" data-subject="' + esc(subject) + '" data-n="' + n + '"><span class="grow"><span class="t">' + esc(key) + '</span><span class="s">' + tqs.length + ' questions · ' + fmtClock(tqs.length * SEC_PER_Q) + ' · ' + esc(status) + '</span></span><span class="gold">' + (rec ? "Retake" : res ? "Resume" : "Start") + '</span></button>';
  });
  return html + '</div>';
}
function renderTestsSetup() {
  var pool = testPool();
  var availFor = function (s) { return s === "Mixed" ? pool.length : pool.filter(function (q) { return q.subject === s; }).length; };
  var available = availFor(S.subject);
  var effective = Math.min(S.length, available);
  var html = backHead("Tests") +
    '<p class="small dim mb" style="margin-top:0;line-height:1.6">Full practice tests under exam conditions: 2 minutes per question, no feedback or explanations until you submit. Flag questions, move back and forth, and review everything at the end. Wrong answers go to your Mistakes list.</p>' +
    '<div class="card mb"><h2>Combined 100 — Mixed Test (new Dec 23)</h2><p class="small" style="line-height:1.6;margin:0 0 .5rem">100 new BarForge-created select-two questions covering every subject (Civil Procedure 12, each other subject 11), distinct from the website lecture bank. One fixed mixed test, 2:00 per question, score and resume saved.</p>' +
    '<button type="button" class="goldbtn full" data-act="bfCombined100">Start Combined 100 mixed test</button></div>' +
    '<h2>Subject</h2><div class="stack mb">' + ["Mixed"].concat(SUBJECTS).map(function (s) { var avail = availFor(s); return '<button type="button" class="rowbtn' + (S.subject === s ? " chosen" : "") + '" data-act="testSubject" data-subject="' + esc(s) + '"><span class="grow"><span class="t">' + (s === "Mixed" ? "Mixed full practice test — all subjects mixed" : esc(s)) + '</span><span class="s">' + avail + ' questions · ' + fixedTestsFor(s).length + ' fixed tests of 50</span></span>' + (S.subject === s ? '<span class="gold">●</span>' : "") + '</button>'; }).join("") + '</div>' +
    renderFixedTests(S.subject) +
    '<h2 class="mt2">Practice test (random questions)</h2><h2>Test length</h2><div class="grid3 mb" role="group" aria-label="Test length">';
  TEST_LENGTHS.forEach(function (n) {
    html += '<button type="button" class="rowbtn' + (S.length === n ? " chosen" : "") + '" data-act="testLength" data-n="' + n + '" aria-pressed="' + (S.length === n) + '" style="justify-content:center;text-align:center;padding:.875rem"><span><span style="display:block;font-size:1.125rem;font-weight:700" class="num">' + n + '</span><span class="dim" style="display:block;font-size:.75rem">questions · ' + fmtClock(n * SEC_PER_Q) + "</span></span></button>";
  });
  html += '</div><h2>Subject</h2><div class="stack">';
  ["Mixed"].concat(SUBJECTS).forEach(function (s) {
    var avail = availFor(s), chosen = S.subject === s;
    html += '<button type="button" class="rowbtn' + (chosen ? " chosen" : "") + '" data-act="testSubject" data-subject="' + esc(s) + '" aria-pressed="' + chosen + '"' + (avail === 0 ? ' style="opacity:.6"' : "") +
      '><span class="grow"><span class="t">' + (s === "Mixed" ? "Mixed — all subjects" : esc(s)) + '</span><span class="s">' +
      (avail === 0 ? "No questions in the bank yet — this test unlocks when its questions load" : avail + " multiple-choice questions available") +
      "</span></span>" + (chosen ? '<span class="gold" aria-hidden="true">●</span>' : "") + "</button>";
  });
  html += "</div>";
  if (available > 0 && effective < S.length) html += '<p class="mt" style="border-radius:.75rem;border:1px solid rgba(201,162,39,.5);background:rgba(201,162,39,.1);padding:.875rem;font-size:.875rem">Only ' + available + " questions are available for " + esc(S.subject) + ", so this test will have " + effective + " questions instead of " + S.length + ".</p>";
  if (available === 0) html += '<p class="mt small dim" style="border-radius:.75rem;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.05);padding:.875rem">' + esc(S.subject) + " has no questions in the bank yet, so a test can't start. Pick another subject — this one unlocks as soon as its questions load.</p>";
  html += '<button type="button" class="goldbtn full mt" data-act="testStart"' + (effective === 0 ? " disabled" : "") + ">" +
    (effective === 0 ? "Start test" : "Start " + effective + "-question test · " + fmtClock(effective * SEC_PER_Q)) + "</button>";
  html += '<h2 class="mt2">Past tests</h2>';
  if (!P.tests.length) {
    html += '<p class="small dim">No tests yet. Your results will be saved here so you can track your progress.</p>';
  } else {
    html += '<div class="card">';
    P.tests.forEach(function (t) {
      html += '<div class="statrow"><span style="min-width:0"><span class="small" style="display:block;font-weight:500">' + esc(t.subject) + '</span><span class="dim" style="display:block;font-size:.75rem">' + esc(t.date) + " · " + t.total + " questions · " + fmtClock(t.timeUsedSec) + '</span></span><span class="small gold num" style="flex-shrink:0;font-weight:600">' + t.correct + "/" + t.total + " · " + Math.round(t.correct / Math.max(1, t.total) * 100) + "%</span></div>";
    });
    html += "</div>";
  }
  return html;
}
function testAnswered(q, sel) { return q.type === "multi2of6" ? sel.length === 2 : sel.length === 1; }
function renderTest() {
  var qs = S.questions, totalTime = qs.length * SEC_PER_Q;
  var answered = qs.filter(function (q, i) { return testAnswered(q, S.answers[i]); }).length;
  if (S.submitted) return renderTestResults(answered, totalTime);
  var q = qs[S.index];
  var sel = S.answers[S.index];
  var isMulti = q.type === "multi2of6";
  var isFlagged = S.flagged.indexOf(S.index) >= 0;
  var html = backHead(S.title, '<span class="timerpill' + (S.timeLeft <= 300 ? " low" : "") + '" id="test-timer" aria-label="Time remaining">' + fmtClock(S.timeLeft) + "</span>");
  html += '<div class="small dim" style="display:flex;justify-content:space-between;gap:.75rem;margin-bottom:.75rem"><span class="num">Question ' + (S.index + 1) + " of " + qs.length + '</span><span class="num">' + answered + " answered · " + (qs.length - answered) + " left" + (S.flagged.length ? " · " + S.flagged.length + " flagged" : "") + "</span></div>" +
    '<div class="progress" role="progressbar" aria-valuenow="' + answered + '" aria-valuemin="0" aria-valuemax="' + qs.length + '" aria-label="Questions answered"><div style="width:' + (answered / Math.max(1, qs.length) * 100) + '%"></div></div>' +
    (function () { var used = totalTime - S.timeLeft, paceQ = Math.floor(used / SEC_PER_Q), diff = answered - paceQ;
      return '<p class="small num" style="margin:0 0 .75rem;color:' + (diff < 0 ? "#fca5a5" : "#6ee7b7") + '">Exam pace: ' +
        fmtClock(used) + " used · at 2:00/question you should have answered " + Math.min(qs.length, paceQ) +
        " — you are " + (diff === 0 ? "exactly on pace" : Math.abs(diff) + (diff > 0 ? " ahead" : " behind")) + "</p>"; })() +
    '<div class="card">' + qMeta(q) + stemHtml(q.stem) +
    '<p class="prompt">' + (isMulti ? "Select the two correct answers" : "Select one answer") + '</p><div class="stack">';
  q.options.forEach(function (opt, oi) {
    var picked = sel.indexOf(oi) >= 0;
    var struckT = ((S.struckSet || {})[S.index] || []).indexOf(oi) >= 0;
    html += '<div class="optrow"><button type="button" class="opt' + (picked ? " picked" : "") + (struckT ? " struck" : "") +
      '" data-act="testOption" data-i="' + oi + '" aria-pressed="' + picked + '"><span class="letter">' + LETTERS[oi] + "</span><span>" + esc(opt) + "</span></button>" +
      '<button type="button" class="strikebtn' + (struckT ? " on" : "") + '" data-act="bfStrikeTest" data-i="' + oi +
      '" aria-pressed="' + struckT + '" aria-label="' + (struckT ? "Restore option " : "Strike option ") + LETTERS[oi] + '">✕</button></div>';
  });
  html += "</div>";
  if (isMulti && sel.length === 1) html += '<p class="small dim">One more selection needed — this question counts as answered only with exactly two.</p>';
  html += '</div><div class="grid3 mt">' +
    '<button type="button" class="ghostbtn" data-act="testPrev"' + (S.index === 0 ? " disabled" : "") + ">← Previous</button>" +
    '<button type="button" class="ghostbtn" data-act="testFlag">' + (isFlagged ? "⚑ Flagged" : "⚑ Flag") + "</button>" +
    '<button type="button" class="ghostbtn" data-act="testNext"' + (S.index === qs.length - 1 ? " disabled" : "") + ">Next →</button></div>" +
    '<h2 class="mt2">Questions</h2><p class="dim" style="font-size:.75rem;margin:0 0 .625rem">Gold = answered · ⚑ = flagged for review · tap a number to jump there.</p><div class="navgrid">';
  qs.forEach(function (qq, i) {
    var ans = testAnswered(qq, S.answers[i]), fl = S.flagged.indexOf(i) >= 0, cur = i === S.index;
    html += '<button type="button" class="navbtn' + (ans ? " answered" : "") + (cur ? " current" : "") + '" data-act="testJump" data-i="' + i + '" aria-label="Question ' + (i + 1) + (ans ? ", answered" : ", unanswered") + (fl ? ", flagged" : "") + (cur ? ", current" : "") + '">' + (i + 1) + (fl ? '<span class="flagdot" aria-hidden="true">⚑</span>' : "") + "</button>";
  });
  html += '</div><button type="button" class="goldbtn full mt2" data-act="testSubmit">Submit test</button>' +
    '<p class="center dim" style="font-size:.75rem">No answers are revealed until you submit. When the timer reaches zero, the test submits itself.</p>';
  if (S.confirmSubmit) {
    html += '<div class="modal" role="dialog" aria-modal="true" aria-label="Submit with unanswered questions"><div class="card">' +
      '<p style="font-size:1.125rem;font-weight:600;margin:0">Submit with unanswered questions?</p>' +
      '<p class="small dim" style="line-height:1.6">' + (qs.length - answered) + " of " + qs.length + " questions are still unanswered" + (S.flagged.length ? " and " + S.flagged.length + " are flagged" : "") + ". Unanswered questions count as wrong and go to your Mistakes list.</p>" +
      '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="testKeepWorking">Keep working</button><button type="button" class="goldbtn" data-act="testSubmitAnyway">Submit anyway</button></div></div></div>';
  }
  if (S.confirmLeave) {
    html += '<div class="modal" role="dialog" aria-modal="true" aria-label="Leave this test"><div class="card">' +
      '<p style="font-size:1.125rem;font-weight:600;margin:0">Leave this test?</p>' +
      '<p class="small dim" style="line-height:1.6">Your answers so far won\'t be recorded and this test won\'t count in your history.</p>' +
      '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="testStay">Stay in the test</button><button type="button" class="goldbtn" data-act="home">Leave test</button></div></div></div>';
  }
  return html;
}
function submitTest(auto) {
  if (S.submitted) return;
  var qs = S.questions, totalTime = qs.length * SEC_PER_Q;
  S.timeUsed = auto ? totalTime : Math.min(totalTime, totalTime - S.timeLeft);
  S.confirmSubmit = false;
  S.submitted = true;
  clearTimers();
  var correct = 0;
  qs.forEach(function (q, i) {
    var ok = isCorrectSel(q, S.answers[i]);
    if (ok) correct += 1;
    var s = P.stats[q.subject] || { answered: 0, correct: 0 };
    s.answered += 1; if (ok) s.correct += 1;
    P.stats[q.subject] = s;
    if (!ok) { if (P.mq.indexOf(q.id) < 0) P.mq.push(q.id); if (P.notebook.indexOf(q.id) < 0) P.notebook.push(q.id); }
    bfOnAnswer(q, ok);
  });
  P.tests.unshift({ subject: S.fixedKey || S.title.replace(/ Test$/, ""), total: qs.length, correct: correct, timeUsedSec: S.timeUsed, date: localDateStr() });
  if (S.fixedKey) {
    var prev = P.fixed[S.fixedKey];
    P.fixed[S.fixedKey] = { correct: correct, total: qs.length, date: localDateStr(), best: prev ? Math.max(prev.best != null ? prev.best : prev.correct, correct) : correct, attempts: (prev && prev.attempts ? prev.attempts : 0) + 1 };
    delete P.fixedResume[S.fixedKey];
  }
  P.tests = P.tests.slice(0, 100);
  touchStreak(); save();
  render(); window.scrollTo(0, 0);
}
function renderTestResults(answered, totalTime) {
  var qs = S.questions;
  var correctCount = qs.filter(function (q, i) { return isCorrectSel(q, S.answers[i]); }).length;
  var percent = Math.round(correctCount / Math.max(1, qs.length) * 100);
  var breakdown = {};
  qs.forEach(function (q, i) {
    var agg = breakdown[q.subject] || { total: 0, correct: 0 };
    agg.total += 1; if (isCorrectSel(q, S.answers[i])) agg.correct += 1;
    breakdown[q.subject] = agg;
  });
  var html = backHead(S.title + " — Results") +
    '<div class="card center"><p class="gold num" style="font-size:2.25rem;font-weight:700;margin:0">' + correctCount + "/" + qs.length + "</p>" +
    '<p style="font-size:1.125rem;font-weight:600;margin:.25rem 0 0">' + percent + "% correct</p>" +
    '<p class="small dim">Time used ' + fmtClock(S.timeUsed) + " of " + fmtClock(totalTime) + " · " + answered + " answered" + (qs.length - answered > 0 ? " · " + (qs.length - answered) + " unanswered" : "") + "</p>" +
    '<p class="small dim">Saved to your test history. Wrong answers were added to Mistakes, and your subject stats and streak are updated.</p></div>' +
    '<h2 class="mt2">By subject</h2><div class="card">';
  Object.keys(breakdown).sort(function (a, b) { return breakdown[b].total - breakdown[a].total; }).forEach(function (s) {
    var agg = breakdown[s];
    html += '<div class="statrow"><span class="small">' + esc(s) + '</span><span class="small dim num">' + agg.correct + "/" + agg.total + " · " + Math.round(agg.correct / agg.total * 100) + "%</span></div>";
  });
  html += '</div><div class="grid2 mt2"><button type="button" class="goldbtn" data-act="testsSetup">New test</button><button type="button" class="ghostbtn" data-act="home">Back to home</button></div>' +
    '<h2 class="mt2">Review</h2><div class="grid3 mb" role="group" aria-label="Review filter">';
  [["all", "All (" + qs.length + ")"], ["wrong", "Wrong (" + (qs.length - correctCount) + ")"], ["flagged", "Flagged (" + S.flagged.length + ")"]].forEach(function (pair) {
    html += '<button type="button" class="rowbtn' + (S.reviewFilter === pair[0] ? " chosen" : "") + '" data-act="reviewFilter" data-f="' + pair[0] + '" aria-pressed="' + (S.reviewFilter === pair[0]) + '" style="justify-content:center;padding:.625rem .5rem"><span class="small" style="font-weight:500">' + pair[1] + "</span></button>";
  });
  html += "</div>";
  var reviewIdx = qs.map(function (_, i) { return i; }).filter(function (i) {
    if (S.reviewFilter === "wrong") return !isCorrectSel(qs[i], S.answers[i]);
    if (S.reviewFilter === "flagged") return S.flagged.indexOf(i) >= 0;
    return true;
  });
  if (!reviewIdx.length) {
    html += '<p class="small dim">' + (S.reviewFilter === "flagged" ? "You didn't flag any questions in this test." : "Nothing here — every answer was correct.") + "</p>";
  } else {
    html += '<div class="stack">';
    reviewIdx.forEach(function (i) {
      var q = qs[i], sel = S.answers[i], ok = isCorrectSel(q, sel), open = S.expanded.indexOf(i) >= 0;
      html += '<div class="card" style="padding:0"><button type="button" data-act="reviewToggle" data-i="' + i + '" aria-expanded="' + open + '" style="display:flex;width:100%;align-items:center;gap:.75rem;padding:1rem;text-align:left;background:none;border:0;color:#fff;min-height:44px">' +
        '<span aria-hidden="true" style="display:flex;height:28px;width:28px;flex-shrink:0;align-items:center;justify-content:center;border-radius:999px;font-size:.875rem;font-weight:700;background:' + (ok ? "rgba(52,211,153,.2);color:#6ee7b7" : "rgba(248,113,113,.2);color:#fca5a5") + '">' + (ok ? "✓" : "✗") + "</span>" +
        '<span style="flex:1;min-width:0"><span style="display:block;font-weight:600">Question ' + (i + 1) + " — " + (sel.length === 0 ? "Unanswered" : ok ? "Correct" : "Incorrect") + (S.flagged.indexOf(i) >= 0 ? " · Flagged" : "") + '</span><span class="small dim" style="display:block">' + esc(q.subject) + "</span></span>" +
        '<span class="chev" aria-hidden="true">' + (open ? "▾" : "›") + "</span></button>";
      if (open) {
        html += '<div style="border-top:1px solid rgba(255,255,255,.1);padding:1rem;padding-top:.75rem">' + qMeta(q) + stemHtml(q.stem) + '<div class="stack mt">';
        q.options.forEach(function (opt, oi) {
          var picked = sel.indexOf(oi) >= 0, isAnswer = q.correct.indexOf(oi) >= 0;
          html += '<div class="opt' + (isAnswer ? " right" : picked ? " wrong" : "") + '" style="cursor:default"><span class="letter">' + LETTERS[oi] + "</span><span>" + esc(opt) + '</span><span class="mark" style="text-align:right;font-size:.75rem">' +
            (isAnswer ? '<span class="ok">Correct answer</span>' : "") + (picked ? '<span class="gold" style="display:block">Your answer</span>' : "") + "</span></div>";
        });
        html += "</div>";
        if (!sel.length) html += '<p class="small dim">You did not answer this question.</p>';
        html += '<div class="expl mt"><h3>Explanation</h3>' + stemHtml(bfExpl(q)) + "</div></div>";
      }
      html += "</div>";
    });
    html += "</div>";
  }
  return html;
}



/* -------- Mistake Notebook (auto-built from mistakes) -------- */
function nbSentences(text) {
  return String(text || "").replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["'\u201d)]?\s*|[^.!?]+$/g) || [];
}
function nbSegments(q) {
  /* Per-option explanation segments, whichever format the bank used. */
  var expl = String(q.explanation || ""), segs = {};
  var numbered = expl.split(/(?:^|\s)\((\d)\)\s*(?:True|False)\s*[—-]\s*/);
  if (numbered.length > 2) {
    for (var i = 1; i + 1 < numbered.length; i += 2) segs[Number(numbered[i]) - 1] = numbered[i + 1].trim();
    return segs;
  }
  var lettered = expl.split(/(?=\b[A-F] (?:is right|fails) because\b)/);
  if (lettered.length > 1) {
    lettered.forEach(function (part) {
      var m = part.match(/^([A-F]) (?:is right|fails) because\s*/);
      if (m) segs[LETTERS.indexOf(m[1])] = part.slice(m[0].length).trim();
      else {
        var lead = part.replace(/^Correct:\s*[A-F](?:\s+and\s+[A-F])?\.\s*/, "").trim();
        if (lead) q.correct.forEach(function (ci) { if (!segs[ci]) segs[ci] = lead; });
      }
    });
    return segs;
  }
  return segs;
}
function nbEntry(q) {
  var segs = nbSegments(q);
  var correctTexts = q.correct.map(function (i) { return q.options[i] || ""; });
  var ruleParts = q.correct.map(function (i) { return segs[i] || ""; }).filter(Boolean);
  var rule = ruleParts.length ? ruleParts.join(" ") : String(q.explanation || "").replace(/^Correct:\s*[A-F](?:\s+and\s+[A-F])?\.\s*/, "").trim();
  if (/NCBE key:/.test(rule) || !rule) rule = "The correct answer is: " + correctTexts.join(" AND ") + " (official sample — NCBE publishes the key only, no explanation).";
  rule = rule.replace(/\s+/g, " ").trim();
  if (rule) rule = rule.charAt(0).toUpperCase() + rule.slice(1);
  var ruleSents = nbSentences(rule);
  var simplified = "In plain terms: " + (ruleSents.slice(0, 2).join(" ").trim() || rule) +
    " So on these facts the answer is " + q.correct.map(function (i) { return LETTERS[i]; }).join(" and ") + " — " + correctTexts.join("; ") + ".";
  var wrongIdx = q.options.map(function (_, i) { return i; }).filter(function (i) { return q.correct.indexOf(i) < 0; });
  wrongIdx.sort(function (a, b) {
    function score(i) { var t = (q.options[i] || "") + " " + (segs[i] || ""); return /\b(always|never|only|any|all|none|must)\b/i.test(t) ? 0 : 1; }
    return score(a) - score(b);
  });
  var traps = wrongIdx.slice(0, 2).map(function (i) {
    var why = (segs[i] || "").replace(/\s+/g, " ").trim();
    return "Option " + LETTERS[i] + " tempts you with: \u201c" + q.options[i] + "\u201d" +
      (why ? " It fails because " + why.charAt(0).toLowerCase() + why.slice(1) : " It states the rule too broadly or on the wrong trigger — the black-letter rule above controls.");
  });
  var trap = traps.join(" ") || "Watch for answers that state the rule too broadly — the black-letter rule above controls.";
  var terms = keyTerms(rule + " " + correctTexts.join(" ")).slice(0, 4);
  var acronym = terms.map(function (t) { return t.charAt(0).toUpperCase(); }).join("");
  var hash = 0; for (var h = 0; h < q.id.length; h++) hash = (hash * 31 + q.id.charCodeAt(h)) >>> 0;
  var scenes = [
    "Picture a courtroom door with \u201c" + terms.join(" · ").toUpperCase() + "\u201d stamped across it in gold — you cannot walk through until you say the rule out loud.",
    "See the words " + terms.join(", ").toUpperCase() + " written on a giant sticky note stuck to the judge's bench; every time this fact pattern appears, the note glows.",
    "Imagine a neon sign over the courthouse flashing " + terms.join(" → ").toUpperCase() + " — that sequence is the trigger, then the result.",
    "Picture yourself teaching this to a friend at a kitchen table, tapping the table once for each key word: " + terms.join(", ") + "."
  ];
  var hook = "Memory hook (" + acronym + "): " + scenes[hash % scenes.length] +
    " Say it once out loud: \u201c" + (ruleSents[0] || rule).trim() + "\u201d Then cover the rule and recall the " + terms.length + " key words — " + terms.join(", ") + ".";
  return { rule: rule, simplified: simplified, trap: trap, hook: hook };
}
function notebookEntryHtml(q, compact) {
  var e = nbEntry(q);
  var active = P.mq.indexOf(q.id) >= 0;
  var playing = nbPlayingId === q.id;
  var html = '<div class="expl mt nbcard" id="nb-entry-' + esc(q.id) + '"' + (playing ? ' style="outline:2px solid #c9a227"' : "") + ">" +
    "<h3>Mistake Notebook · " + esc(q.subject) + (active ? " · still in mistakes" : " · graduated ✓") + "</h3>";
  if (!compact) html += stemHtml(q.stem) + '<p class="small"><strong class="gold">Correct answer: ' +
    q.correct.map(function (i) { return LETTERS[i] + ". " + esc(q.options[i]); }).join(" &nbsp;·&nbsp; ") + "</strong></p>";
  html += '<p class="small" style="line-height:1.6"><strong class="gold">Black-letter rule:</strong> ' + esc(e.rule) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">Simplified:</strong> ' + esc(e.simplified) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">The trap:</strong> ' + esc(e.trap) + "</p>" +
    '<p class="small" style="line-height:1.6"><strong class="gold">Memorization technique:</strong> ' + esc(e.hook) + "</p>" +
    '<button type="button" class="ghostbtn" data-act="nbPlay" data-id="' + esc(q.id) + '" aria-pressed="' + playing + '">' +
    (playing ? "⏹ Stop" : "🔊 Listen to this entry") + "</button></div>";
  return html;
}
var nbRate = 1, nbPlayingId = null, nbQueue = [], nbQueueIdx = 0;
function nbEntrySpeech(q) {
  var e = nbEntry(q);
  return "Mistake Notebook. " + q.subject + ". Black-letter rule. " + e.rule +
    " Simplified. " + e.simplified + " The trap. " + e.trap + " Memorization technique. " + e.hook;
}
function nbStopAudio() {
  nbQueue = []; nbPlayingId = null;
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  readingAloud = false;
}
function nbSpeakNext() {
  if (nbQueueIdx >= nbQueue.length) { nbPlayingId = null; nbQueue = []; if (S.screen === "notebook") render(); return; }
  var q = QBYID[nbQueue[nbQueueIdx]];
  if (!q) { nbQueueIdx += 1; nbSpeakNext(); return; }
  nbPlayingId = q.id;
  if (S.screen === "notebook") {
    render();
    var el = document.getElementById("nb-entry-" + q.id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (!readAloudText(nbEntrySpeech(q), nbRate, function () { nbQueueIdx += 1; nbSpeakNext(); })) {
    nbPlayingId = null; nbQueue = [];
    if (S.screen === "notebook") { S.nbMsg = "Read-aloud is not supported in this browser."; render(); }
  }
}
function nbPlayIds(ids) {
  nbStopAudio();
  nbQueue = ids.slice(); nbQueueIdx = 0;
  nbSpeakNext();
}
function notebookQuestions() {
  return P.notebook.map(function (id) { return QBYID[id]; }).filter(Boolean);
}
function renderNotebook() {
  var all = notebookQuestions();
  var tab = S.nbTab || "mistakes";
  var html = backHead("Notebook") + bfHlTabsHtml(tab);
  if (tab !== "mistakes") return html + bfHlRenderSection(tab);
  if (!all.length) {
    return html + '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">No notebook entries yet on this link</p>' +
      '<p class="dim" style="line-height:1.6">When you miss a multiple-choice question, it lands here automatically — with the black-letter rule, a simplified explanation, the trap, and a memorization technique. If your mistakes are in your old BarForge icon, use <strong>Transfer progress</strong> on the home screen to bring them here.</p>' +
      '<p class="dim" style="line-height:1.6">Select any text anywhere in the app and tap <strong>🖍 Highlight → Card</strong> to save it under the <strong>Outlines</strong> or <strong>Black Letter Rules</strong> tab above.</p>' +
      '<button type="button" class="goldbtn full" style="font-size:1.125rem;padding:1rem" data-act="nbSample">🔊 Listen — sample notebook entry</button>' +
      '<button type="button" class="ghostbtn full mt" data-act="nbStop">⏹ Stop</button>' +
      '<button type="button" class="goldbtn full mt" data-act="quizSetup">Practice Multiple Choice</button>' +
      '<p class="small dim mt">Build listen-fix Dec 14 — if you see this text, you have the newest version.</p></div>';
  }
  var term = (S.term || "").toLowerCase(), subj = S.subject || "All";
  var filtered = all.filter(function (q) {
    if (subj !== "All" && q.subject !== subj) return false;
    if (!term) return true;
    var e = nbEntry(q);
    return (q.subject + " " + q.stem + " " + e.rule + " " + e.trap + " " + e.hook).toLowerCase().indexOf(term) >= 0;
  });
  var activeCount = all.filter(function (q) { return P.mq.indexOf(q.id) >= 0; }).length;
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">' + all.length + " entries from your mistakes (" + activeCount +
    " still in mistakes, " + (all.length - activeCount) + " graduated). Read them, or press play and listen — the text stays on screen as your transcript.</p>";
  html += '<label class="lbl small" for="nb-search">Search your notebook</label>' +
    '<input id="nb-search" class="field" placeholder="Search rules, traps, subjects…" data-bind="nbTerm" value="' + esc(S.term || "") + '" />';
  var subjects = ["All"].concat(SUBJECTS.filter(function (s) { return all.some(function (q) { return q.subject === s; }); }));
  html += '<div class="mt" style="display:flex;flex-wrap:wrap;gap:.5rem">' + subjects.map(function (s) {
    return '<button type="button" class="ghostbtn chipbtn" data-act="nbSubject" data-subject="' + esc(s) + '" aria-pressed="' + (subj === s) + '"' +
      (subj === s ? ' style="outline:2px solid #c9a227"' : "") + ">" + esc(s) + "</button>";
  }).join("") + "</div>";
  html += '<div class="card mt"><p class="small" style="margin:0 0 .5rem"><strong class="gold">Listen</strong> <span class="dim">— ' +
    filtered.length + " shown entries, in order</span></p>" +
    '<div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">' +
    '<button type="button" class="goldbtn" data-act="nbPlayAll"' + (filtered.length ? "" : " disabled") + ">▶ Play all shown</button>" +
    '<button type="button" class="ghostbtn" data-act="nbStop">⏹ Stop</button>' +
    [1, 1.25, 1.5, 2].map(function (r) {
      return '<button type="button" class="ghostbtn chipbtn" data-act="nbRate" data-rate="' + r + '" aria-pressed="' + (nbRate === r) + '"' +
        (nbRate === r ? ' style="outline:2px solid #c9a227"' : "") + ">" + r + "×</button>";
    }).join("") + "</div>" +
    (nbPlayingId && QBYID[nbPlayingId] ? '<p class="small gold" style="margin:.5rem 0 0">Now playing: ' + esc(QBYID[nbPlayingId].subject) + " entry — follow the highlighted text below.</p>" : "") +
    (S.nbMsg ? '<p class="small" style="margin:.5rem 0 0;color:#fca5a5">' + esc(S.nbMsg) + "</p>" : "") + "</div>";
  if (!filtered.length) html += '<div class="card mt center"><p class="dim" style="margin:0">No entries match that search.</p></div>';
  var shown = filtered.slice(0, 100);
  SUBJECTS.forEach(function (s) {
    var group = shown.filter(function (q) { return q.subject === s; });
    if (!group.length) return;
    html += '<h2 class="mt2">' + esc(s) + ' <span class="dim small">(' + group.length + ")</span></h2>";
    group.forEach(function (q) { html += notebookEntryHtml(q, false); });
  });
  if (filtered.length > shown.length) html += '<p class="small dim center mt">Showing first 100 of ' + filtered.length + " — search or filter by subject to narrow it down. Play all still plays every shown-filter match.</p>";
  return html;
}
function renderMistakesEmpty() {
  return backHead("Mistakes-Only Multiple Choice") +
    '<div class="card center"><p style="font-size:1.125rem;font-weight:600;margin:0">No mistakes to re-run 🎉</p>' +
    '<p class="dim" style="line-height:1.6">This mode quizzes only questions you got wrong. Miss one in Multiple Choice, Tests, or Speak the Answer and it appears here; answer it right here and it graduates off the list. Your Mistake Notebook keeps the rule either way.</p>' +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="quizSetup">Practice Multiple Choice</button>' +
    '<button type="button" class="ghostbtn" data-act="notebook">Open Mistake Notebook</button></div></div>';
}

/* -------- Progress transfer (export / import across links & devices) -------- */
function sanitizeProgress(parsed) {
  var out = freshProgress();
  if (!parsed || typeof parsed !== "object") return null;
  if (Array.isArray(parsed.mq)) out.mq = parsed.mq.filter(function (x) { return typeof x === "string"; });
  if (Array.isArray(parsed.mc)) out.mc = parsed.mc.filter(function (x) { return typeof x === "string"; });
  if (Array.isArray(parsed.notebook)) out.notebook = parsed.notebook.filter(function (x) { return typeof x === "string"; });
  out.mq.forEach(function (id) { if (out.notebook.indexOf(id) < 0) out.notebook.push(id); });
  if (parsed.stats && typeof parsed.stats === "object") out.stats = parsed.stats;
  if (parsed.streak && typeof parsed.streak === "object") out.streak = { count: Number(parsed.streak.count) || 0, last: parsed.streak.last || null };
  if (typeof parsed.alarm === "string") out.alarm = parsed.alarm;
  if (Array.isArray(parsed.tests)) out.tests = parsed.tests;
  if (parsed.fixed && typeof parsed.fixed === "object") out.fixed = parsed.fixed;
  if (parsed.fixedResume && typeof parsed.fixedResume === "object") out.fixedResume = parsed.fixedResume;
  if (parsed.x && typeof parsed.x === "object") out.x = parsed.x;
  return out;
}
function exportProgressCode() {
  var payload = { app: "barforge", v: 1, exportedAt: new Date().toISOString(), progress: P };
  return "BFPROGRESS1:" + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
}
function parseProgressCode(text) {
  var t = String(text || "").trim();
  if (!t) return null;
  try {
    var obj;
    if (t.indexOf("BFPROGRESS1:") === 0) obj = JSON.parse(decodeURIComponent(escape(atob(t.slice(12).replace(/\s+/g, "")))));
    else obj = JSON.parse(t);
    if (obj && obj.progress) obj = obj.progress;
    return sanitizeProgress(obj);
  } catch (err) { return null; }
}
function mergeProgress(inc) {
  function union(a, b) { var seen = {}, out = []; a.concat(b).forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } }); return out; }
  P.mq = union(P.mq, inc.mq); P.mc = union(P.mc, inc.mc); P.notebook = union(P.notebook || [], inc.notebook || []);
  P.mq.forEach(function (id) { if (P.notebook.indexOf(id) < 0) P.notebook.push(id); });
  Object.keys(inc.stats || {}).forEach(function (k) {
    var cur = P.stats[k] || {}, n = inc.stats[k] || {};
    P.stats[k] = { answered: Math.max(cur.answered || 0, n.answered || 0), correct: Math.max(cur.correct || 0, n.correct || 0),
      timed: Math.max(cur.timed || 0, n.timed || 0), timeSec: Math.max(cur.timeSec || 0, n.timeSec || 0) };
  });
  if ((inc.streak.count || 0) > (P.streak.count || 0)) P.streak = inc.streak;
  if (!P.alarm && inc.alarm) P.alarm = inc.alarm;
  var seenT = {}; P.tests.forEach(function (t) { seenT[JSON.stringify(t)] = 1; });
  (inc.tests || []).forEach(function (t) { if (!seenT[JSON.stringify(t)]) P.tests.push(t); });
  Object.keys(inc.fixed || {}).forEach(function (k) {
    var cur = P.fixed[k], n = inc.fixed[k];
    if (!cur || (n.best || 0) > (cur.best || 0) || (n.attempts || 0) > (cur.attempts || 0)) P.fixed[k] = n;
  });
  Object.keys(inc.fixedResume || {}).forEach(function (k) { if (!P.fixedResume[k]) P.fixedResume[k] = inc.fixedResume[k]; });
  if (inc.x && typeof inc.x === "object") {
    var cx = bfX(), ix = inc.x;
    ["flags", "bookmarks", "guess"].forEach(function (k) { if (Array.isArray(ix[k])) cx[k] = union(cx[k] || [], ix[k]); });
    ["srs", "conf", "notes", "voiceNotes", "activity", "pod", "essayDrafts", "essayGrades", "checklists", "teach", "sim", "irac", "ptDrafts"].forEach(function (k) {
      if (ix[k] && typeof ix[k] === "object") Object.keys(ix[k]).forEach(function (kk) { if (cx[k][kk] == null) cx[k][kk] = ix[k][kk]; });
    });
    if (ix.highlights && typeof ix.highlights === "object") {
      Object.keys(ix.highlights).forEach(function (kk) {
        if (Array.isArray(ix.highlights[kk])) cx.highlights[kk] = union(cx.highlights[kk] || [], ix.highlights[kk]);
      });
    }
    ["hlCards", "hlNotebook"].forEach(function (k) {
      if (Array.isArray(ix[k])) cx[k] = (cx[k] || []).concat(ix[k]);
    });
    bfHlSyncArrays(cx);
    bfHlEntries().forEach(bfHlAddMark);
    if (Array.isArray(ix.hist) && ix.hist.length > cx.hist.length) cx.hist = ix.hist.slice(-3000);
  }
}
function progressSummary(pr) {
  var answered = 0; Object.keys(pr.stats || {}).forEach(function (k) { answered += pr.stats[k].answered || 0; });
  return answered + " answered · " + pr.mq.length + " mistake questions · " + (pr.notebook ? pr.notebook.length : 0) + " notebook entries · " + pr.mc.length + " mistake cards · " +
    Object.keys(pr.fixed || {}).length + " fixed tests done · " +
    ((pr.x && Array.isArray(pr.x.hlNotebook)) ? pr.x.hlNotebook.length : 0) + " highlight cards · streak " + (pr.streak.count || 0);
}
function renderTransfer() {
  var html = backHead("Transfer progress");
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">Progress saves separately on each link and device. To move it: on the old link, copy your export code below; on the new link, paste it under Import. Current progress here: ' + esc(progressSummary(P)) + '.</p>';
  html += '<h2 style="font-size:1.125rem">Export progress</h2>' +
    '<label class="lbl" for="export-code">Your progress code</label>' +
    '<textarea id="export-code" class="field" rows="5" readonly>' + esc(exportProgressCode()) + '</textarea>' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="exportCopy">Copy code</button>' +
    '<button type="button" class="ghostbtn" data-act="exportDownload">Download file</button></div>';
  if (S.exportMsg) html += '<p class="small gold" style="margin-top:.5rem">' + esc(S.exportMsg) + '</p>';
  html += '<h2 style="font-size:1.125rem;margin-top:1.5rem">Import progress</h2>' +
    '<label class="lbl" for="import-code">Paste a progress code</label>' +
    '<textarea id="import-code" class="field" rows="5" placeholder="BFPROGRESS1:..." data-bind="importCode">' + esc(S.importCode || "") + '</textarea>' +
    '<label class="lbl mt" for="import-file">Or choose an exported file</label>' +
    '<input id="import-file" class="field" type="file" accept=".json,.txt,text/plain,application/json" />' +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="importMerge">Import (merge)</button>' +
    '<button type="button" class="ghostbtn" data-act="importReplace">Replace all</button></div>' +
    '<p class="small dim" style="line-height:1.6">Merge keeps the best of both (mistakes combined, higher stats/test scores kept). Replace overwrites progress on this link with the imported progress.</p>';
  if (S.importMsg) html += '<p class="small" style="margin-top:.5rem;color:' + (S.importOk ? "#6ee7b7" : "#fca5a5") + '">' + esc(S.importMsg) + '</p>';
  return html;
}

/* -------- render + events -------- */
function render() {
  var html = "";
  switch (S.screen) {
    case "home": html = renderHome(); break;
    case "quizSetup": html = renderSubjectSetup(false); break;
    case "speakSetup": html = renderSubjectSetup(true); break;
    case "quiz": html = renderQuiz(); break;
    case "speak":
      if (S.alarm) html += '<div class="ringing"><p class="num" style="font-size:1.875rem;font-weight:700;margin:0">' + esc(P.alarm || "") + '</p><p style="font-weight:600;margin:.25rem 0 0">Time to get up, counselor.</p><p class="small dim" style="margin:.25rem 0 0">The alarm stops after 3 correct spoken answers.</p></div>';
      html += renderSpeak(); break;
    case "cardsSetup": html = renderCardsSetup(); break;
    case "cardsTopics": html = renderCardsTopics(); break;
    case "cardsRun": html = renderCardsRun(); break;
    case "essays": html = renderEssays(); break;
    case "essayDetail": html = renderEssayDetail(); break;
    case "browse": html = renderBrowse(); break;
    case "browseDetail": html = renderBrowseDetail(); break;
    case "podcasts": html = renderPodcasts(); break;
    case "podcastDetail": html = renderPodcastDetail(); break;
    case "alarm": html = renderAlarm(); break;
    case "transfer": html = renderTransfer(); break;
    case "notebook": html = renderNotebook(); break;
    case "mistakesEmpty": html = renderMistakesEmpty(); break;
    case "testsSetup": html = renderTestsSetup(); break;
    case "test": html = renderTest(); break;
    default: html = bfRender(S.screen) || renderHome();
  }
  html = bfAugment(html);
  app.innerHTML = html;
  if (S.screen === "podcastDetail") loadPodcastAudio(false);
  bfAfterRender();
}
function goHome() { if (alarmRinging) { stopAlarmRinging(); return; } go({ screen: "home" }); }
function back() {
  if (bfBack()) return;
  switch (S.screen) {
    case "essayDetail": go({ screen: "essays", filter: S.returnFilter || "All" }); break;
    case "browseDetail": go({ screen: "browse", subject: S.returnSubject || "All", term: S.returnTerm || "" }); break;
    case "podcastDetail": go({ screen: "podcasts" }); break;
    case "notebook": nbStopAudio(); goHome(); break;
    case "cardsTopics": go({ screen: "cardsSetup" }); break;
    case "test":
      if (!S.submitted) { S.confirmLeave = true; render(); }
      else goHome();
      break;
    default: goHome();
  }
}
app.addEventListener("click", function (ev) {
  var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
  if (!el || el.disabled) return;
  var act = el.getAttribute("data-act");
  if (bfClick(act, el)) return;
  var q;
  switch (act) {
    case "home": goHome(); break;
    case "back": back(); break;
    case "cardsSetup": go({ screen: "cardsSetup" }); break;
    case "quizSetup": go({ screen: "quizSetup", setsOpen: false }); break;
    case "speakSetup": go({ screen: "speakSetup", setsOpen: false }); break;
    case "testsSetup": go({ screen: "testsSetup", subject: "Mixed", length: 25 }); break;
    case "podcasts": go({ screen: "podcasts" }); break;
    case "subjectPodcasts": go({ screen: "podcasts", podGroup: el.getAttribute("data-subject") }); break;
    case "podcastsAll": go({ screen: "podcasts" }); break;
    case "essays": go({ screen: "essays", filter: "All" }); break;
    case "browse": go({ screen: "browse", subject: "All", term: "" }); break;
    case "alarm": go({ screen: "alarm", alarmInput: P.alarm || "07:00", saved: false }); break;
    case "transfer": go({ screen: "transfer", importCode: "", importMsg: "", exportMsg: "" }); break;
    case "mistakesQuiz": bfStartMistakes(); break;
    case "notebook": go({ screen: "notebook", term: "", subject: "All", nbMsg: "" }); break;
    case "nbSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "nbPlay": {
      var nid = el.getAttribute("data-id");
      if (nbPlayingId === nid) { nbStopAudio(); render(); }
      else nbPlayIds([nid]);
      break;
    }
    case "nbPlayAll": {
      var term2 = (S.term || "").toLowerCase(), subj2 = S.subject || "All";
      var ids = notebookQuestions().filter(function (x) {
        if (subj2 !== "All" && x.subject !== subj2) return false;
        if (!term2) return true;
        var e2 = nbEntry(x);
        return (x.subject + " " + x.stem + " " + e2.rule + " " + e2.trap + " " + e2.hook).toLowerCase().indexOf(term2) >= 0;
      }).map(function (x) { return x.id; });
      if (ids.length) nbPlayIds(ids);
      break;
    }
    case "nbStop": nbStopAudio(); render(); break;
    case "nbSample": speakText("Mistake Notebook sample. Torts. Black-letter rule. Battery is intent to make contact, plus harmful or offensive contact. Simplified. You meant to touch, and the touch was bad. That is battery. The trap. Intent to harm is not required. Memorize it. Picture a bat swinging. Bat-tery hits on contact."); break;
    case "nbRate": nbRate = Number(el.getAttribute("data-rate")) || 1; render(); break;
    case "mistakesCards": {
      var cs = CARDS.filter(function (x) { return P.mc.indexOf(x.id) >= 0; })
        .concat(bfHlDeckCards().filter(function (x) { return P.mc.indexOf(x.id) >= 0; }));
      if (cs.length) go({ screen: "cardsRun", title: "Mistakes Cards", cards: cs, index: 0, flipped: false, knownCount: 0, mistakesMode: true });
      break;
    }
    case "compilation": startSubject(S.screen === "speakSetup", "Compilation"); break;
    case "subject": {
      var subj = el.getAttribute("data-subject");
      if (S.screen === "quizSetup" && subj === "Civil Procedure") { S.setsOpen = !S.setsOpen; render(); }
      else startSubject(S.screen === "speakSetup", subj);
      break;
    }
    case "civset": {
      var i = Number(el.getAttribute("data-set"));
      var civ = QUESTIONS.filter(function (x) { return x.subject === "Civil Procedure"; });
      go(newSession("quiz", "Civil Procedure — Set " + (i + 1), civ.slice(i * 30, i * 30 + 30), false));
      break;
    }
    case "option": {
      if (S.phase === "checked") break;
      q = S.questions[S.index];
      var oi = Number(el.getAttribute("data-i"));
      if (q.type === "multi2of6") {
        if (S.selected.indexOf(oi) >= 0) S.selected = S.selected.filter(function (x) { return x !== oi; });
        else if (S.selected.length < 2) S.selected.push(oi);
      } else S.selected = [oi];
      render();
      break;
    }
    case "check":
      q = S.questions[S.index];
      quizRecord(isCorrectSel(q, S.selected));
      S.phase = "checked"; render();
      break;
    case "reveal": S.revealed = true; render(); break;
    case "selfgrade":
      quizRecord(el.getAttribute("data-ok") === "1");
      S.phase = "checked"; render();
      break;
    case "next":
      S.recorded = null; S.selected = []; S.draft = ""; S.revealed = false;
      S.conf = null; S.guess = false; S.secondUsed = false; S.secondHint = ""; S.struck = []; S._elapsed = null; S.speakScore = null; S.bfNoteOpen = false;
      S.phase = "answering"; S.transcript = ""; S.typed = ""; S.result = null; S.listening = false;
      S.index += 1; S.qStart = Date.now();
      render(); window.scrollTo(0, 0);
      if (S.screen === "speak") speakEnter();
      break;
    case "hear": q = S.questions[S.index]; if (q) speakText(speakPrompt(q)); break;
    case "listen":
      stopSpeaking();
      S.listening = true; render();
      listenOnce(function (t) {
        S.listening = false;
        S.transcript = t;
        if (t) speakGrade(t); else render();
      });
      break;
    case "gradeTyped": speakGrade(S.typed); break;
    case "cardSubject": go({ screen: "cardsTopics", subject: el.getAttribute("data-subject") }); break;
    case "cardStart": {
      var deck = CARDS.filter(function (x) { return x.subject === S.subject; });
      var from = Number(el.getAttribute("data-from")) || 0;
      go({ screen: "cardsRun", title: S.subject, cards: deck.slice(from), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
      break;
    }
    case "flip": S.flipped = !S.flipped; render(); break;
    case "mark": {
      var card = S.cards[S.index];
      var known = el.getAttribute("data-known") === "1";
      if (known) S.knownCount += 1;
      recordCard(card, known, S.mistakesMode);
      S.flipped = false; S.index += 1;
      render(); window.scrollTo(0, 0);
      break;
    }
    case "essayFilter": S.filter = el.getAttribute("data-filter"); render(); window.scrollTo(0, 0); break;
    case "essayOpen": {
      var essay = ESSAYS.filter(function (x) { return x.id === el.getAttribute("data-id"); })[0];
      if (essay) go({ screen: "essayDetail", essay: essay, draft: bfX().essayDrafts[essay.id] || "", openAnswer: null, returnFilter: S.filter });
      break;
    }
    case "writingOpen": {
      var wq = WRITING_TASKS.filter(function (x) { return x.id === el.getAttribute("data-id"); })[0];
      if (wq) go(newSession("quiz", "Official Writing Task — " + wq.subject, [wq], false));
      break;
    }
    case "toggleAnswer": {
      var n = Number(el.getAttribute("data-n"));
      S.openAnswer = S.openAnswer === n ? null : n;
      render();
      break;
    }
    case "jumpAnswers": {
      var target = document.getElementById("answers");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      break;
    }
    case "browseSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "browseOpen": {
      var bq = QBYID[el.getAttribute("data-id")];
      if (bq) go({ screen: "browseDetail", question: bq, returnSubject: S.subject, returnTerm: S.term });
      break;
    }
    case "podcastOpen": go({ screen: "podcastDetail", episode: PODCASTS[Number(el.getAttribute("data-i"))] }); break;
    case "podcastListen": { var li = Number(el.getAttribute("data-i")); if (S.listenIdx === li) { podTTSStop(); S.listenIdx = null; render(); } else { primeTTS(); S.listenIdx = li; render(); loadPodcastAudio(true); } break; }
    case "podcastVoice": { var vi = Number(el.getAttribute("data-i")); if (POD_TTS.active && S.listenIdx === vi) { podTTSStop(); S.listenIdx = null; render(); } else { primeTTS(); S.listenIdx = vi; if (S.screen === "podcasts") render(); podTTSStart(PODCASTS[vi]); } break; }
    case "podcastPauseToggle": podPauseToggle(); break;
    case "podcastTTSPause": {
      if (!POD_TTS.active) break;
      if (POD_TTS.paused) { POD_TTS.paused = false; try { window.speechSynthesis.resume(); } catch (err) {} podStatus("🔊 Speaking transcript — part " + (POD_TTS.i + 1) + " of " + POD_TTS.chunks.length + "."); }
      else { POD_TTS.paused = true; try { window.speechSynthesis.pause(); } catch (err) {} podStatus("Voice paused."); }
      podTTSControls(); break;
    }
    case "podcastTTSStop": podTTSStop(); podStatus("Voice stopped. Tap Listen to start again."); break;
    case "podcastRate": {
      var pa = document.getElementById("podcast-audio");
      var rate = Number(el.getAttribute("data-rate")) || 1;
      if (pa) pa.playbackRate = rate;
      POD_TTS.rate = rate;
      if (POD_TTS.active && !POD_TTS.paused) podTTSSpeakFrom(POD_TTS.i);
      Array.prototype.forEach.call(document.querySelectorAll(".ratebtn"), function (b) {
        var on = Number(b.getAttribute("data-rate")) === rate;
        b.setAttribute("aria-pressed", String(on));
        b.style.outline = on ? "2px solid #e8cd6a" : "";
      });
      break;
    }
    case "podcastRead": {
      var btn = document.getElementById("podcast-read-btn");
      if (readingAloud) { stopSpeaking(); if (btn) btn.textContent = "Read aloud"; }
      else if (S.episode && readAloudText(S.episode.title + ". " + S.episode.script)) { if (btn) btn.textContent = "Stop reading"; }
      else if (btn) btn.textContent = "Read aloud not supported on this device";
      break;
    }
    case "alarmSave":
      P.alarm = S.alarmInput || null; save();
      S.saved = true; S.savedTime = P.alarm; render();
      break;
    case "alarmOff":
      P.alarm = null; save();
      S.saved = true; S.savedTime = null; render();
      break;
    case "fixedStart": startFixedTest(el.getAttribute("data-subject"), Number(el.getAttribute("data-n")), false); break;
    case "fixedResume": startFixedTest(el.getAttribute("data-subject"), Number(el.getAttribute("data-n")), true); break;
    case "testLength": S.length = Number(el.getAttribute("data-n")); render(); break;
    case "testSubject": S.subject = el.getAttribute("data-subject"); render(); break;
    case "testStart": {
      var pool = testPool();
      var source = S.subject === "Mixed" ? pool : pool.filter(function (x) { return x.subject === S.subject; });
      var eff = Math.min(S.length, source.length);
      if (!eff) break;
      var tqs = shuffle(source).slice(0, eff);
      go({ screen: "test", title: S.subject === "Mixed" ? "Mixed Test" : S.subject + " Test", questions: tqs,
        index: 0, answers: tqs.map(function () { return []; }), flagged: [], timeLeft: tqs.length * SEC_PER_Q,
        submitted: false, timeUsed: 0, confirmSubmit: false, confirmLeave: false, reviewFilter: "all", expanded: [] });
      every(function () {
        if (S.screen !== "test" || S.submitted) return;
        S.timeLeft = Math.max(0, S.timeLeft - 1);
        var pill = document.getElementById("test-timer");
        if (pill) { pill.textContent = fmtClock(S.timeLeft); pill.className = "timerpill" + (S.timeLeft <= 300 ? " low" : ""); }
        if (S.timeLeft <= 0) submitTest(true);
      }, 1000);
      break;
    }
    case "testOption": {
      q = S.questions[S.index];
      var toi = Number(el.getAttribute("data-i"));
      var sel = S.answers[S.index];
      if (q.type === "multi2of6") {
        if (sel.indexOf(toi) >= 0) S.answers[S.index] = sel.filter(function (x) { return x !== toi; });
        else if (sel.length < 2) sel.push(toi);
      } else S.answers[S.index] = [toi];
      saveFixedResume(); render();
      break;
    }
    case "testPrev": S.index = Math.max(0, S.index - 1); render(); window.scrollTo(0, 0); break;
    case "testNext": S.index = Math.min(S.questions.length - 1, S.index + 1); render(); window.scrollTo(0, 0); break;
    case "testFlag":
      if (S.flagged.indexOf(S.index) >= 0) S.flagged = S.flagged.filter(function (x) { return x !== S.index; });
      else S.flagged.push(S.index);
      render();
      break;
    case "testJump": S.index = Number(el.getAttribute("data-i")); saveFixedResume(); render(); window.scrollTo(0, 0); break;
    case "testSubmit": {
      var unanswered = S.questions.filter(function (x, idx) { return !testAnswered(x, S.answers[idx]); }).length;
      if (unanswered > 0) { S.confirmSubmit = true; render(); }
      else submitTest(false);
      break;
    }
    case "testKeepWorking": S.confirmSubmit = false; render(); break;
    case "testSubmitAnyway": submitTest(false); break;
    case "testStay": S.confirmLeave = false; render(); break;

    case "exportCopy": {
      var code = exportProgressCode();
      var ta = document.getElementById("export-code");
      function doneCopy(ok) { S.exportMsg = ok ? "Copied — paste it into Import on the new link." : "Copy failed — long-press the code and copy manually."; render(); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { doneCopy(true); }, function () { doneCopy(false); });
      else if (ta) { ta.focus(); ta.select(); try { doneCopy(document.execCommand("copy")); } catch (err) { doneCopy(false); } }
      break;
    }
    case "exportDownload": {
      try {
        var blob = new Blob([JSON.stringify({ app: "barforge", v: 1, exportedAt: new Date().toISOString(), progress: P }, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "barforge-progress.json";
        document.body.appendChild(a); a.click(); a.remove();
        S.exportMsg = "Downloaded barforge-progress.json — import that file on the new link.";
      } catch (err) { S.exportMsg = "Download failed — copy the code instead."; }
      render();
      break;
    }
    case "importMerge": case "importReplace": {
      var inc = parseProgressCode(S.importCode);
      if (!inc) { S.importOk = false; S.importMsg = "That code could not be read — paste the full BFPROGRESS1 code or choose the exported file."; render(); break; }
      if (act === "importReplace") P = inc; else mergeProgress(inc);
      save();
      S.importOk = true;
      S.importMsg = (act === "importReplace" ? "Progress replaced. " : "Progress merged. ") + "Now here: " + progressSummary(P) + ".";
      S.importCode = "";
      render();
      break;
    }
    case "reviewFilter": S.reviewFilter = el.getAttribute("data-f"); render(); break;
    case "reviewToggle": {
      var ri = Number(el.getAttribute("data-i"));
      if (S.expanded.indexOf(ri) >= 0) S.expanded = S.expanded.filter(function (x) { return x !== ri; });
      else S.expanded.push(ri);
      render();
      break;
    }
  }
});
app.addEventListener("input", function (ev) {
  var el = ev.target;
  var bind = el.getAttribute && el.getAttribute("data-bind");
  if (!bind) return;
  if (bfInput(bind, el)) return;
  if (bind === "nbTerm") {
    S.term = el.value;
    var pos2 = el.selectionStart;
    render();
    var input2 = document.getElementById("nb-search");
    if (input2) { input2.focus(); try { input2.setSelectionRange(pos2, pos2); } catch (err) {} }
  } else if (bind === "term") {
    S.term = el.value;
    var pos = el.selectionStart;
    render();
    var input = document.getElementById("browse-search");
    if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (err) {} }
  } else if (bind === "typed") {
    S.typed = el.value;
    var btn = app.querySelector('[data-act="gradeTyped"]');
    if (btn) btn.disabled = !S.typed.trim();
  } else if (bind === "importCode") S.importCode = el.value;
  else if (bind === "draft") S.draft = el.value;
  else if (bind === "essayDraft") { S.draft = el.value; if (S.essay) { bfX().essayDrafts[S.essay.id] = el.value; save(); } }
  else if (bind === "alarmInput") {
    S.alarmInput = el.value; S.saved = false;
    var saveBtn = app.querySelector('[data-act="alarmSave"]');
    if (saveBtn) saveBtn.disabled = !S.alarmInput;
  }
});
app.addEventListener("change", function (ev) {
  var el = ev.target;
  if (!el || el.id !== "import-file" || !el.files || !el.files[0]) return;
  var reader = new FileReader();
  reader.onload = function () { S.importCode = String(reader.result || ""); S.importMsg = "File loaded — tap Import (merge) or Replace all."; S.importOk = true; render(); };
  reader.onerror = function () { S.importMsg = "Could not read that file."; S.importOk = false; render(); };
  reader.readAsText(el.files[0]);
});


/* ============================================================
   BarForge hubs + 50-improvement layer (Dec 14, 2026)
   Home = 5 hubs only: Practice / Learn / Review / Write / Tools.
   No daily plan, no calendar. Progress stays in LS_KEY
   (barforge-standalone-v1); new state lives under P.x so old
   progress, mistakes, notebook, stats, tests and fixed tests
   are preserved untouched. Rule/article numbers always shown
   with their name (nameIt + explicit names below).
   ============================================================ */
function bfFreshX() {
  return { srs: {}, hist: [], conf: {}, guess: [], flags: [], bookmarks: [],
    notes: {}, highlights: {}, voiceNotes: {}, activity: {},
    settings: { theme: "dark", font: "m", nyOnly: false, secondChance: true },
    pod: {}, essayDrafts: {}, essayGrades: {}, checklists: {}, pomo: null,
    backupAt: null, teach: {}, sim: {}, irac: {}, ptDrafts: {}, sleepUntil: 0, audioCards: {},
    adapt: null, essayRubric: {}, hlCards: [], hlNotebook: [] };
}
function bfEnsureX() {
  if (!P.x || typeof P.x !== "object") P.x = bfFreshX();
  var f = bfFreshX();
  Object.keys(f).forEach(function (k) { if (P.x[k] == null) P.x[k] = f[k]; });
  if (!P.x.settings || typeof P.x.settings !== "object") P.x.settings = f.settings;
  Object.keys(f.settings).forEach(function (k) { if (P.x.settings[k] == null) P.x.settings[k] = f.settings[k]; });
  if (typeof bfHlSyncArrays === "function") bfHlSyncArrays(P.x);
  return P.x;
}
function bfX() { return bfEnsureX(); }
var bfBackupTimer = 0;
function bfAutoBackup() {
  var now = Date.now();
  if (now - bfBackupTimer < 30000) return;
  bfBackupTimer = now;
  try {
    bfX().backupAt = new Date(now).toISOString();
    window.localStorage.setItem(LS_KEY + "-backup", JSON.stringify({ at: bfX().backupAt, progress: P }));
  } catch (err) { /* quota / unavailable: main save already happened */ }
}
function bfApplySettings() {
  var s = bfX().settings, root = document.documentElement;
  if (root && root.classList) {
    root.classList.toggle("bf-light", s.theme === "light");
    root.classList.toggle("bf-sepia", s.theme === "sepia");
    ["s", "m", "l", "xl"].forEach(function (f) { root.classList.toggle("bf-font-" + f, s.font === f); });
  }
}
/* ---- spaced repetition (SM-2 lite) ---- */
function bfSrsNext(prev, grade, now) {
  /* grade: 0 again, 1 hard, 2 good, 3 easy */
  now = now || Date.now();
  var e = prev || { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now };
  var ease = e.ease || 2.5, interval, reps = e.reps || 0, lapses = e.lapses || 0;
  if (grade <= 0) { lapses += 1; reps = 0; interval = 0; ease = Math.max(1.3, ease - 0.2); }
  else {
    reps += 1;
    if (grade === 1) { ease = Math.max(1.3, ease - 0.15); interval = Math.max(1, Math.round((e.interval || 1) * 1.2)); }
    else if (grade === 3) { ease = Math.min(2.8, ease + 0.15); interval = reps === 1 ? 4 : Math.round((e.interval || 1) * ease * 1.3); }
    else interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round((e.interval || 1) * ease);
  }
  return { ease: Math.round(ease * 100) / 100, interval: interval, reps: reps, lapses: lapses,
    due: now + (interval === 0 ? 10 * 60 * 1000 : interval * 86400000), last: now };
}
function bfSrsGrade(key, grade) { var x = bfX(); x.srs[key] = bfSrsNext(x.srs[key], grade); }
function bfDueKeys(prefix) {
  var x = bfX(), now = Date.now();
  return Object.keys(x.srs).filter(function (k) {
    return k.indexOf(prefix) === 0 && x.srs[k].due <= now;
  }).sort(function (a, b) { return x.srs[a].due - x.srs[b].due; });
}
function bfTouchActivity() {
  var x = bfX(), d = localDateStr();
  x.activity[d] = (x.activity[d] || 0) + 1;
  var keys = Object.keys(x.activity).sort();
  while (keys.length > 400) { delete x.activity[keys.shift()]; }
}
function bfOnAnswer(q, correct) {
  if (!q) return;
  var x = bfX();
  bfSrsGrade("q:" + q.id, correct ? 2 : 0);
  var conf = (S && S.screen === "quiz" && S.questions && S.questions[S.index] && S.questions[S.index].id === q.id) ? (S.conf || null) : (S && S.screen === "test" && S.confSet && S.questions) ? (S.confSet[S.questions.indexOf(q)] || null) : null;
  var guess = !!(S && ((S.screen === "quiz" && S.guess) || (S.screen === "test" && S.guessSet && S.questions && S.guessSet[S.questions.indexOf(q)])));
  var picked = (S && S.screen === "quiz" && S.selected) ? S.selected.slice() : [];
  x.hist.push({ id: q.id, subj: q.subject, ok: !!correct, ts: Date.now(),
    sec: (S && S._elapsed) || null, conf: conf, guess: guess, picked: picked,
    type: q.type, badge: q.badge });
  if (x.hist.length > 3000) x.hist = x.hist.slice(x.hist.length - 3000);
  if (conf) x.conf[q.id] = conf;
  if (typeof bfAdaptUpdate === "function") bfAdaptUpdate(q, correct, conf, guess);
  if (guess && x.guess.indexOf(q.id) < 0) x.guess.push(q.id);
  bfTouchActivity();
}
function bfOnCard(card, known) {
  if (!card) return;
  bfSrsGrade("c:" + card.id, known ? 2 : 0);
  bfTouchActivity();
}
/* ---- analytics ---- */
function bfSubjectStats() {
  return SUBJECTS.map(function (s) {
    var st = P.stats[s] || { answered: 0, correct: 0 };
    var bank = QUESTIONS.filter(function (q) { return q.subject === s; }).length;
    var hist = bfX().hist.filter(function (h) { return h.subj === s; });
    var recent = hist.slice(-50);
    var recentAcc = recent.length ? recent.filter(function (h) { return h.ok; }).length / recent.length : null;
    var acc = st.answered ? st.correct / st.answered : null;
    var coverage = bank ? Math.min(1, st.answered / bank) : 0;
    var mastery = acc == null ? 0 : Math.round(100 * (0.7 * acc + 0.3 * (recentAcc == null ? acc : recentAcc)) * (0.35 + 0.65 * coverage));
    return { subject: s, answered: st.answered || 0, correct: st.correct || 0, bank: bank,
      acc: acc, recentAcc: recentAcc, coverage: coverage, mastery: mastery,
      avgSec: st.timed ? Math.round(st.timeSec / st.timed) : null,
      mistakes: P.mq.filter(function (id) { return QBYID[id] && QBYID[id].subject === s; }).length };
  });
}
function bfWeakSubjects() {
  return bfSubjectStats().filter(function (r) { return r.answered >= 5 || r.mistakes > 0; })
    .sort(function (a, b) {
      var aa = a.acc == null ? 0 : a.acc, bb = b.acc == null ? 0 : b.acc;
      return (aa - bb) || (b.mistakes - a.mistakes);
    });
}
function bfPredictor() {
  var rows = bfSubjectStats();
  var answered = rows.reduce(function (a, r) { return a + r.answered; }, 0);
  var correct = rows.reduce(function (a, r) { return a + r.correct; }, 0);
  if (answered < 20) return { ready: false, answered: answered,
    note: "Answer at least 20 questions and the predictor switches on. It is a rough practice estimate, never an official score." };
  var hist = bfX().hist.slice(-200);
  var recentAcc = hist.length ? hist.filter(function (h) { return h.ok; }).length / hist.length : correct / answered;
  var testAcc = null;
  if (P.tests.length) {
    var tt = P.tests.slice(0, 10);
    testAcc = tt.reduce(function (a, t) { return a + t.correct; }, 0) /
      Math.max(1, tt.reduce(function (a, t) { return a + t.total; }, 0));
  }
  var covered = rows.filter(function (r) { return r.answered >= 10; }).length;
  var est = 0.45 * (correct / answered) + 0.35 * recentAcc + 0.20 * (testAcc == null ? recentAcc : testAcc);
  var pct = Math.round(est * 100);
  var spread = covered >= 7 ? 6 : covered >= 4 ? 9 : 13;
  return { ready: true, answered: answered, pct: pct, low: Math.max(0, pct - spread),
    high: Math.min(100, pct + spread), covered: covered, testAcc: testAcc,
    note: "Rough practice estimate from your accuracy, recent form and test scores. NextGen scaled scores and the New York passing standard are set by NCBE and the Court of Appeals — this is not an official prediction or a guarantee." };
}
function bfGradeText(q, text) {
  var said = String(text || "").toLowerCase(), hit = [], missing = [];
  q.correct.forEach(function (idx) {
    keyTerms(q.options[idx] || "").forEach(function (t) {
      if (said.indexOf(t) >= 0) { if (hit.indexOf(t) < 0) hit.push(t); }
      else if (missing.indexOf(t) < 0) missing.push(t);
    });
  });
  var total = hit.length + missing.length;
  return { pct: total ? Math.round(hit.length / total * 100) : 0, hit: hit, missing: missing };
}
function bfTrapReport() {
  var hist = bfX().hist, wrong = hist.filter(function (h) { return !h.ok; });
  function count(fn) { return wrong.filter(fn).length; }
  var cats = [
    ["Confident but wrong — the dangerous ones", count(function (h) { return h.conf === "high"; })],
    ["Guessed and wrong", count(function (h) { return h.guess; })],
    ["New York-law questions missed", count(function (h) { return h.badge === "ny"; })],
    ["Select-two questions missed", count(function (h) { return h.type === "multi2of6"; })],
    ["Slow and wrong (over 2:30)", count(function (h) { return h.sec && h.sec > 150; })],
    ["Fast and wrong (under 0:30 — reread the call of the question)", count(function (h) { return h.sec && h.sec < 30; })]
  ];
  var abs = 0;
  wrong.forEach(function (h) {
    var q = QBYID[h.id]; if (!q || !h.picked) return;
    h.picked.forEach(function (i) {
      if (/\b(always|never|only|all|none|must|any)\b/i.test(q.options[i] || "")) abs += 1;
    });
  });
  cats.push(["Picked an absolute-word option (always / never / only / must)", abs]);
  var confRows = ["low", "med", "high"].map(function (c) {
    var rows = hist.filter(function (h) { return h.conf === c; });
    return { conf: c, n: rows.length, acc: rows.length ? Math.round(rows.filter(function (h) { return h.ok; }).length / rows.length * 100) : null };
  });
  return { wrong: wrong.length, cats: cats, confRows: confRows };
}

/* ============================================================
   Wrong-answer patterns + Audio flashcards + Mistakes variants
   (Dec 16, 2026 — Gio order)
   - Patterns reads saved mistakes (P.mq / P.notebook / P.mc),
     answer history (P.x.hist), SRS lapses and subject stats.
     No new progress keys except P.x.audioCards prefs (additive).
   - Mistakes-Only NEVER re-serves the same question (id or stem):
     each original mistake is retested by a same-subject,
     same-topic/doctrine variant from the bank. A correct variant
     graduates the ORIGINAL mistake; a wrong variant keeps the
     original active and is itself tracked in stats/history/SRS
     (not added to P.mq/P.notebook, so one doctrine = one active
     mistake entry).
   - Audio flashcards: speechSynthesis front -> think pause ->
     back, speed/pause controls, deck select, shuffle, Know /
     Don't know (recordCard semantics preserved).
   ============================================================ */
function bfStemKey(q) {
  return String((q && q.stem) || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function bfTopicOf(q) {
  var label = String((q && q.setLabel) || "").trim();
  var ny = !!(q && q.badge === "ny");
  if (!label || /^NCBE\b/i.test(label) || /^NextGen\s*·\s*Select/i.test(label)) {
    return { topic: "General / official sample", detail: label, ny: ny, general: true };
  }
  label = label.replace(/\s*\[(?:NY-law|★)\]\s*$/i, "").trim();
  if (/^NY-law\s*[—–-]\s*/i.test(label)) {
    var rest = label.replace(/^NY-law\s*[—–-]\s*/i, "").trim();
    var head = rest.split(/\s*[;—–]\s*/)[0].trim();
    if (head.length > 64) head = head.slice(0, 64).replace(/\s+\S*$/, "") + "…";
    return { topic: head || "New York law", detail: rest, ny: true, general: false };
  }
  var parts = label.split(/\s+[—–]\s+|\s+-\s+/);
  var topic = (parts[0] || label).trim();
  if (/\[NY-law\]|\(NY-law\)/i.test(label)) ny = true;
  return { topic: topic, detail: parts.slice(1).join(" — ").trim(), ny: ny, general: false };
}
var BF_TRAP_DEFS = [
  ["Absolute words (always / never / only / must)", /\b(always|never|only|all|none|must|any|every|no)\b/i,
    "Bar answers with absolutes are usually too broad — look for the exception."],
  ["Exception / qualification (unless / except / only if)", /\b(unless|except|only if|provided that|subject to|however)\b/i,
    "The qualifier is the rule — read what follows unless/except before choosing."],
  ["Mental state / intent", /\b(intent|intended|knowingly|reckless|negligent|malice|purpose|willful)\b/i,
    "Pin the exact mental state each element needs; do not borrow it from a neighboring offense."],
  ["Timing / deadline / limitations", /\b(days?|within|timely|deadline|limitations|toll|relation back|before|after)\b/i,
    "Say the clock out loud: trigger, length, and what stops or extends it."],
  ["Burden / standard of review", /\b(burden|preponderance|clear and convincing|beyond a reasonable|strict scrutiny|intermediate scrutiny|rational basis|abuse of discretion|de novo)\b/i,
    "Name who must prove what, and to what standard, before applying facts."],
  ["Consent / waiver / forfeiture", /\b(consent|waiv|forfeit|voluntar|knowing and voluntary)\b/i,
    "Check who can consent or waive, and whether it was knowing and voluntary."],
  ["Causation / foreseeability", /\b(cause|causation|foreseeable|proximate|superseding|intervening)\b/i,
    "Separate actual cause from proximate cause; foreseeability decides the second."],
  ["Jurisdiction / justiciability gate", /\b(jurisdiction|venue|standing|moot|ripe|removal|diversity|supplemental)\b/i,
    "Decide the court's power first — merits answers are traps when the gate fails."]
];
function bfTrapCatsFor(q) {
  if (!q) return [];
  var wrongText = q.options.filter(function (_, i) { return q.correct.indexOf(i) < 0; }).join(" ");
  var text = wrongText + " " + (q.explanation || "");
  var out = [];
  BF_TRAP_DEFS.forEach(function (d, i) { if (d[1].test(text)) out.push(i); });
  return out;
}
function bfWrongPatterns() {
  var x = bfX(), hist = x.hist || [];
  var activeQs = P.mq.map(function (id) { return QBYID[id]; }).filter(function (q) { return q && q.type !== "reveal"; });
  var notebookQs = P.notebook.map(function (id) { return QBYID[id]; }).filter(function (q) { return q && q.type !== "reveal"; });
  var activeIds = {}; activeQs.forEach(function (q) { activeIds[q.id] = 1; });
  var histWrong = hist.filter(function (h) { return !h.ok; });
  var wrongById = {}, totalById = {};
  hist.forEach(function (h) {
    totalById[h.id] = (totalById[h.id] || 0) + 1;
    if (!h.ok) wrongById[h.id] = (wrongById[h.id] || 0) + 1;
  });
  var subjects = SUBJECTS.map(function (s) {
    var st = P.stats[s] || { answered: 0, correct: 0 };
    var hSub = hist.filter(function (h) { return h.subj === s; });
    var active = activeQs.filter(function (q) { return q.subject === s; }).length;
    var nb = notebookQs.filter(function (q) { return q.subject === s; }).length;
    return { subject: s, active: active, notebook: nb, graduated: nb - active,
      answered: st.answered || 0, correct: st.correct || 0,
      acc: st.answered ? st.correct / st.answered : null,
      histWrong: hSub.filter(function (h) { return !h.ok; }).length, histTotal: hSub.length,
      share: activeQs.length ? Math.round(active / activeQs.length * 100) : 0,
      mistakeCards: P.mc.filter(function (id) { return CBYID[id] && CBYID[id].subject === s; }).length };
  }).sort(function (a, b) { return (b.active - a.active) || (b.notebook - a.notebook) || (b.histWrong - a.histWrong); });
  var topicMap = {};
  notebookQs.forEach(function (q) {
    var t = bfTopicOf(q), k = q.subject + "|" + t.topic;
    if (!topicMap[k]) topicMap[k] = { subject: q.subject, topic: t.topic, detail: t.detail,
      active: 0, notebook: 0, repeatWrong: 0, ny: 0, general: !!t.general };
    topicMap[k].notebook += 1;
    if (activeIds[q.id]) topicMap[k].active += 1;
    if (t.ny) topicMap[k].ny += 1;
    topicMap[k].repeatWrong += Math.max(0, (wrongById[q.id] || 0) - 1);
    if (t.detail && !topicMap[k].detail) topicMap[k].detail = t.detail;
  });
  var topics = Object.keys(topicMap).map(function (k) { return topicMap[k]; })
    .sort(function (a, b) { return (b.active - a.active) || (b.notebook - a.notebook) || (b.repeatWrong - a.repeatWrong); });
  var traps = BF_TRAP_DEFS.map(function (d, i) {
    var active = activeQs.filter(function (q) { return bfTrapCatsFor(q).indexOf(i) >= 0; }).length;
    var picked = 0;
    histWrong.forEach(function (h) {
      var q = QBYID[h.id]; if (!q || !h.picked) return;
      h.picked.forEach(function (pi) {
        if (q.correct.indexOf(pi) < 0 && d[1].test(q.options[pi] || "")) picked += 1;
      });
    });
    return { label: d[0], hint: d[2], active: active, picked: picked,
      share: activeQs.length ? Math.round(active / activeQs.length * 100) : 0 };
  }).sort(function (a, b) { return (b.picked - a.picked) || (b.active - a.active); });
  var repeatIds = {};
  Object.keys(wrongById).forEach(function (id) { if (wrongById[id] >= 2) repeatIds[id] = 1; });
  Object.keys(x.srs || {}).forEach(function (k) {
    if (k.indexOf("q:") === 0 && x.srs[k] && x.srs[k].lapses >= 2) repeatIds[k.slice(2)] = 1;
  });
  var repeats = Object.keys(repeatIds).map(function (id) {
    var q = QBYID[id]; if (!q || q.type === "reveal") return null;
    var t = bfTopicOf(q);
    return { id: id, subject: q.subject, topic: t.topic, active: !!activeIds[id],
      wrongCount: wrongById[id] || 0, attempts: totalById[id] || 0,
      lapses: (x.srs["q:" + id] && x.srs["q:" + id].lapses) || 0,
      stem: bfSnippet(q.stem, 110) };
  }).filter(Boolean).sort(function (a, b) {
    return (b.wrongCount - a.wrongCount) || (b.lapses - a.lapses) || (b.active - a.active);
  });
  var cardMap = {};
  P.mc.forEach(function (id) {
    var c = CBYID[id]; if (!c) return;
    var k = c.subject + "|" + c.topic;
    if (!cardMap[k]) cardMap[k] = { subject: c.subject, topic: c.topic, n: 0, lapses: 0 };
    cardMap[k].n += 1;
    cardMap[k].lapses += (x.srs["c:" + id] && x.srs["c:" + id].lapses) || 0;
  });
  var cardTopics = Object.keys(cardMap).map(function (k) { return cardMap[k]; })
    .sort(function (a, b) { return (b.n - a.n) || (b.lapses - a.lapses); });
  function accOf(rows) { return rows.length ? Math.round(rows.filter(function (h) { return h.ok; }).length / rows.length * 100) : null; }
  var trend = { recentAcc: accOf(hist.slice(-50)), recentN: Math.min(50, hist.length),
    priorAcc: hist.length > 50 ? accOf(hist.slice(-100, -50)) : null,
    priorN: Math.max(0, Math.min(50, hist.length - 50)) };
  var topSubject = subjects.filter(function (r) { return r.active > 0; })[0] || null;
  var topTopic = topics.filter(function (r) { return r.active > 0; })[0] || null;
  var topTrap = traps.filter(function (r) { return r.picked > 0 || r.active > 0; })[0] || null;
  var headline = "";
  if (!activeQs.length && !notebookQs.length && !histWrong.length && !P.mc.length) {
    headline = "No saved mistakes yet — miss a question and this report builds itself from your mistakes, notebook and answer history.";
  } else if (topSubject) {
    headline = "Biggest leak: " + topSubject.subject + " — " + topSubject.active + " of " + activeQs.length +
      " active mistakes (" + topSubject.share + "%)" +
      (topTopic ? "; hottest topic: " + topTopic.topic + " (" + topTopic.active + " active)" : "") +
      (repeats.length ? "; " + repeats.length + " question" + (repeats.length === 1 ? "" : "s") + " missed more than once" : "") + ".";
  } else {
    headline = "No active mistake questions — " + notebookQs.length + " notebook entries have graduated. Keep it empty with the weak drill.";
  }
  return { active: activeQs.length, notebook: notebookQs.length,
    graduated: notebookQs.length - activeQs.length, mistakeCards: P.mc.length,
    histWrong: histWrong.length, histTotal: hist.length,
    subjects: subjects, topics: topics.slice(0, 12), traps: traps,
    behavior: bfTrapReport(), repeats: repeats.slice(0, 15), repeatTotal: repeats.length,
    cardTopics: cardTopics.slice(0, 8), trend: trend,
    topSubject: topSubject, topTopic: topTopic, topTrap: topTrap, headline: headline };
}
function bfRenderPatterns() {
  var r = bfWrongPatterns();
  var html = backHead("Wrong-Answer Patterns");
  html += '<div class="card"><p style="margin:0;line-height:1.65"><strong class="gold">' + esc(r.headline) + "</strong></p>" +
    '<p class="small dim" style="margin:.5rem 0 0;line-height:1.6">Built on this device from your saved mistakes (' + r.active +
    " active), Mistake Notebook (" + r.notebook + " entries, " + r.graduated + " graduated), mistake cards (" + r.mistakeCards +
    ") and answer history (" + r.histWrong + " wrong of " + r.histTotal + " recorded). Topics come from each question's bank topic label; " +
    "trap rows scan the tempting wrong options and, where recorded, the option you actually picked. A guide to aim your drilling — not an official score.</p>" +
    (r.trend.recentAcc != null ? '<p class="small" style="margin:.5rem 0 0">Recent form: <strong>' + r.trend.recentAcc +
      "%</strong> correct over your last " + r.trend.recentN + " recorded answers" +
      (r.trend.priorAcc != null ? " (previous " + r.trend.priorN + ": " + r.trend.priorAcc + "%)" : "") + ".</p>" : "") +
    "</div>";
  if (!r.active && !r.notebook && !r.histWrong && !r.mistakeCards) {
    return html + '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="quizSetup">Practice Multiple Choice</button>' +
      '<button type="button" class="ghostbtn" data-act="notebook">Open Mistake Notebook</button></div>';
  }
  html += '<div class="grid2 mt">' +
    '<button type="button" class="goldbtn" data-act="mistakesQuiz"' + (r.active ? "" : " disabled") +
    ">🎯 Mistakes drill — same doctrine, new questions (" + r.active + ")</button>" +
    '<button type="button" class="ghostbtn" data-act="bfStart" data-kind="weak">Weak-Topic Drill</button></div>' +
    '<p class="small dim" style="line-height:1.6">Mistakes drill never repeats the same question: each mistake is retested with a different bank question on the same issue/doctrine. ' +
    "Answer the variant right and the original mistake graduates; miss it and the original stays active.</p>";
  html += '<h2 class="mt2">By subject — where mistakes pile up</h2><div class="card">' +
    r.subjects.filter(function (s) { return s.active || s.notebook || s.histWrong || s.mistakeCards; }).map(function (s) {
      return '<div class="statrow"><span class="small">' + esc(s.subject) + '</span><span class="small dim num">' +
        s.active + " active (" + s.share + "%) · " + s.notebook + " notebook · " +
        (s.acc == null ? "no stats yet" : Math.round(s.acc * 100) + "% of " + s.answered) +
        (s.mistakeCards ? " · " + s.mistakeCards + " mistake cards" : "") + "</span></div>" +
        '<div class="progress" style="margin:.25rem 0 .5rem"><div style="width:' + s.share + '%"></div></div>' +
        (s.active ? '<button type="button" class="ghostbtn" data-act="bfPatternDrill" data-subject="' + esc(s.subject) +
          '">Drill ' + esc(s.subject) + " variants + fresh (20)</button>" : "");
    }).join("") + "</div>";
  html += '<h2 class="mt2">Hottest topics</h2><div class="card">' +
    (r.topics.length ? r.topics.map(function (t) {
      return '<div class="statrow"><span class="small" style="min-width:0">' + esc(t.subject) + " · <strong>" + esc(t.topic) + "</strong>" +
        (t.detail ? '<span class="dim"> — ' + esc(bfSnippet(t.detail, 90)) + "</span>" : "") +
        (t.ny ? ' <span class="badge ny">NY law</span>' : "") +
        '</span><span class="small gold num">' + t.active + " active / " + t.notebook + "</span></div>" +
        (t.active && !t.general ? '<button type="button" class="ghostbtn" data-act="bfPatternDrill" data-subject="' + esc(t.subject) +
          '" data-topic="' + esc(t.topic) + '">Drill this topic (new questions)</button>' : "");
    }).join("") : '<p class="small dim" style="margin:0">No topic pattern yet.</p>') + "</div>";
  html += '<h2 class="mt2">Trap patterns — how wrong options tempt you</h2><div class="card">' +
    r.traps.map(function (t) {
      return '<div class="statrow"><span class="small">' + esc(t.label) + '</span><span class="small dim num">' +
        t.picked + " picked · in " + t.active + " active (" + t.share + "%)</span></div>" +
        '<p class="small dim" style="margin:0 0 .5rem;line-height:1.55">' + esc(t.hint) + "</p>";
    }).join("") +
    (r.behavior.wrong ? '<h3 style="margin:.75rem 0 .25rem">Behavior</h3>' + r.behavior.cats.map(function (c) {
      return '<div class="statrow"><span class="small">' + esc(c[0]) + '</span><span class="small gold num">' + c[1] + "</span></div>";
    }).join("") : "") + "</div>";
  html += '<h2 class="mt2">Repeat misses — missed more than once</h2><div class="card">' +
    (r.repeats.length ? r.repeats.map(function (m) {
      return '<div class="statrow"><span class="small" style="min-width:0">' + esc(m.subject) + " · " + esc(m.topic) +
        ' <span class="dim">' + esc(m.stem) + '</span></span><span class="small gold num">' +
        Math.max(m.wrongCount, m.lapses) + "× wrong" + (m.active ? " · active" : " · graduated") + "</span></div>";
    }).join("") + '<p class="small dim" style="line-height:1.6">These doctrines get variant retests in the mistakes drill — passing a fresh question on the same issue is what graduates them, not remembering the old answer.</p>'
      : '<p class="small dim" style="margin:0">No repeat misses recorded yet. History builds as you answer; imported mistakes still count in the subject and topic rows above.</p>') +
    "</div>";
  if (r.cardTopics.length) {
    html += '<h2 class="mt2">Mistake-card topics</h2><div class="card">' +
      r.cardTopics.map(function (c) {
        return '<div class="statrow"><span class="small">' + esc(c.subject) + " · " + esc(numFirst(c.topic)) +
          '</span><span class="small gold num">' + c.n + " cards</span></div>";
      }).join("") +
      '<button type="button" class="ghostbtn full mt" data-act="bfAudioOpen" data-deck="__mistakes">🔊 Listen to mistake cards (audio flashcards)</button></div>';
  }
  html += '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="mistakesQuiz"' + (r.active ? "" : " disabled") +
    ">🎯 Mistakes drill (variants)</button>" +
    '<button type="button" class="ghostbtn" data-act="notebook">Mistake Notebook — rules &amp; traps</button></div>';
  return html;
}
/* ---- Mistakes variants: same doctrine, different question ---- */
function bfMistakeVariants(mistakeQs, limit) {
  var originals = (mistakeQs || []).filter(function (q) { return q && q.type !== "reveal"; });
  var excludeIds = {}, seenStems = {}, seenIds = {};
  originals.forEach(function (q) { excludeIds[q.id] = 1; seenStems[bfStemKey(q)] = 1; });
  P.mq.forEach(function (id) { excludeIds[id] = 1; });
  var histSeen = {}, notebookIds = {};
  bfX().hist.forEach(function (h) { histSeen[h.id] = 1; });
  P.notebook.forEach(function (id) { notebookIds[id] = 1; });
  var bySubject = {};
  QUESTIONS.forEach(function (q) {
    if (q.type === "reveal") return;
    (bySubject[q.subject] = bySubject[q.subject] || []).push(q);
  });
  var order = shuffle(originals);
  if (limit && limit > 0) order = order.slice(0, limit);
  var questions = [], map = {}, skipped = [];
  order.forEach(function (orig) {
    var ot = bfTopicOf(orig);
    var oTerms = keyTerms((orig.explanation || "") + " " + orig.correct.map(function (i) { return orig.options[i] || ""; }).join(" "));
    var oTraps = bfTrapCatsFor(orig);
    var best = null, bestScore = -Infinity;
    (bySubject[orig.subject] || []).forEach(function (cand) {
      if (excludeIds[cand.id] || seenIds[cand.id]) return;
      var sk = bfStemKey(cand);
      if (!sk || seenStems[sk]) return;
      var ct = bfTopicOf(cand), score = Math.random() * 9;
      if (!ot.general && !ct.general && ct.topic === ot.topic) score += 80;
      if (ot.detail && ct.detail && ct.detail === ot.detail) score += 25;
      var cText = ((cand.explanation || "") + " " + cand.correct.map(function (i) { return cand.options[i] || ""; }).join(" ")).toLowerCase();
      var overlap = 0;
      oTerms.forEach(function (t) { if (cText.indexOf(t) >= 0) overlap += 1; });
      score += Math.min(24, overlap * 3);
      var cTraps = bfTrapCatsFor(cand);
      oTraps.forEach(function (i) { if (cTraps.indexOf(i) >= 0) score += 5; });
      if (cand.badge === orig.badge) score += 10;
      if (cand.type === orig.type) score += 6;
      if (!histSeen[cand.id]) score += 18;
      if (notebookIds[cand.id]) score -= 30;
      if (score > bestScore) { bestScore = score; best = cand; }
    });
    if (!best) { skipped.push(orig.id); return; }
    seenIds[best.id] = 1; seenStems[bfStemKey(best)] = 1;
    questions.push(best); map[best.id] = orig.id;
  });
  return { questions: questions, map: map, skipped: skipped,
    originalCount: originals.length, exactExcluded: true };
}
function bfMistakesNote() {
  if (S && S.mistakeMap) {
    return "Same doctrine, new question — this is a variant of a mistake, never the same question again. " +
      "Answer it right and the original mistake graduates; miss it and the original stays active.";
  }
  return "Mistakes session — a correct answer here removes the item from your mistakes list.";
}
function bfStartMistakes() {
  var qs = QUESTIONS.filter(function (x) { return P.mq.indexOf(x.id) >= 0; });
  if (!qs.length) { go({ screen: "mistakesEmpty" }); return; }
  var built = bfMistakeVariants(qs);
  if (!built.questions.length) {
    bfMsg("Mistakes-Only Multiple Choice",
      "No fresh variant questions are available in the bank for your active mistakes right now, so nothing was served — BarForge will not repeat the same question. Your mistakes stay active; try the Weak-Topic Drill or Mistake Notebook.");
    return;
  }
  var sess = newSession("quiz", "Mistakes-Only — Same Doctrine, New Questions", built.questions, true);
  sess.mistakeMap = built.map;
  sess.variantNote = built.questions.length + " variant questions for " + built.originalCount + " active mistakes" +
    (built.skipped.length ? " (" + built.skipped.length + " had no fresh variant and were held back, not repeated)" : "") + ".";
  go(sess);
}
function bfPatternDrill(subject, topic) {
  var mistakeQs = P.mq.map(function (id) { return QBYID[id]; })
    .filter(function (q) { return q && q.subject === subject && (!topic || bfTopicOf(q).topic === topic); });
  var built = bfMistakeVariants(mistakeQs);
  var seenIds = {}, seenStems = {};
  built.questions.forEach(function (q) { seenIds[q.id] = 1; seenStems[bfStemKey(q)] = 1; });
  P.mq.forEach(function (id) { seenIds[id] = 1; if (QBYID[id]) seenStems[bfStemKey(QBYID[id])] = 1; });
  var pool = QUESTIONS.filter(function (q) {
    return q.subject === subject && q.type !== "reveal" && !seenIds[q.id] && !seenStems[bfStemKey(q)] &&
      (!topic || bfTopicOf(q).topic === topic);
  });
  var qs = built.questions.concat(shuffle(pool)).slice(0, 20);
  if (qs.length < 20 && topic) {
    var fill = shuffle(QUESTIONS.filter(function (q) {
      return q.subject === subject && q.type !== "reveal" && !seenIds[q.id] &&
        qs.indexOf(q) < 0 && !seenStems[bfStemKey(q)];
    }));
    qs = qs.concat(fill).slice(0, 20);
  }
  if (!qs.length) { bfMsg("Pattern drill", "No fresh questions are available for that pattern right now."); return; }
  var sess = newSession("quiz", (topic ? topic + " — " : "") + subject + " Pattern Drill (new questions)", qs, false);
  sess.mistakeMap = built.map;
  sess.variantNote = "Fresh questions only — no active mistake question is repeated. Correct variants graduate their original mistake.";
  go(sess);
}
/* ---- Audio flashcards (hands-free Listen) ---- */
function bfAudioPrefs() {
  var x = bfX();
  if (!x.audioCards || typeof x.audioCards !== "object") x.audioCards = {};
  var p = x.audioCards;
  if ([0.75, 1, 1.25, 1.5].indexOf(p.rate) < 0) p.rate = 1;
  if ([2, 4, 6, 10].indexOf(p.pauseSec) < 0) p.pauseSec = 4;
  if (typeof p.shuffle !== "boolean") p.shuffle = true;
  if (typeof p.auto !== "boolean") p.auto = true;
  if (typeof p.subject !== "string") p.subject = "All";
  return p;
}
function bfAudioDeck(subject, shuffleOn) {
  var pool;
  if (subject === "__mistakes") pool = CARDS.filter(function (c) { return P.mc.indexOf(c.id) >= 0; })
    .concat(bfHlDeckCards().filter(function (c) { return P.mc.indexOf(c.id) >= 0; }));
  else if (subject === "__hl") pool = bfHlDeckCards();
  else if (subject === "__due") pool = bfDueKeys("c:").map(function (k) {
      return CBYID[k.slice(2)] || (bfHlFind(k.slice(2)) ? bfHlCardObj(bfHlFind(k.slice(2))) : null);
    }).filter(Boolean);
  else if (subject && subject !== "All") pool = CARDS.filter(function (c) { return c.subject === subject; });
  else pool = CARDS.slice();
  if (shuffleOn) pool = shuffle(pool);
  return pool.slice(0, 100);
}
function bfAudioOpen(subject) {
  var p = bfAudioPrefs();
  var deckSubject = subject || p.subject || "All";
  p.subject = deckSubject; save();
  go({ screen: "audioCards", deckSubject: deckSubject, cards: bfAudioDeck(deckSubject, p.shuffle),
    index: 0, phase: "idle", playing: false, paused: false, rate: p.rate, pauseSec: p.pauseSec,
    shuffleOn: p.shuffle, auto: p.auto, graded: {}, knownCount: 0, dontCount: 0, msg: "", done: false });
}
function bfSpeakClean(t) {
  return nameIt(String(t == null ? "" : t))
    .replace(/\*\*/g, "").replace(/§§/g, "sections ").replace(/§/g, "section ")
    .replace(/\s*[—–·]\s*/g, ", ").replace(/\s+/g, " ").trim();
}
function bfAudioFrontText(card, i, n) {
  return "Card " + (i + 1) + " of " + n + ". " + card.subject + ". " +
    bfSpeakClean(cardTitle(card)) + ". " + bfSpeakClean(numFirst(card.front));
}
function bfAudioBackText(card) {
  return "Answer. " + bfSpeakClean(card.back);
}
var bfAudioGen = 0, bfAudioTimer = null, bfAudioTimerEndsAt = 0, bfAudioTimerRemaining = 0, bfAudioTimerFn = null;
function bfAudioClearTimer() {
  if (bfAudioTimer) { window.clearTimeout(bfAudioTimer); bfAudioTimer = null; }
  bfAudioTimerFn = null; bfAudioTimerRemaining = 0;
}
function bfAudioAfter(ms, gen, fn) {
  bfAudioClearTimer();
  bfAudioTimerFn = fn; bfAudioTimerEndsAt = Date.now() + ms; bfAudioTimerRemaining = ms;
  bfAudioTimer = window.setTimeout(function () {
    bfAudioTimer = null; bfAudioTimerFn = null;
    if (gen === bfAudioGen) fn();
  }, ms);
}
function bfAudioStop() {
  bfAudioGen += 1;
  bfAudioClearTimer();
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  readingAloud = false;
  if (S && S.screen === "audioCards") { S.playing = false; S.paused = false; }
}
function bfAudioSpeak(text, gen, done) {
  if (!("speechSynthesis" in window)) {
    if (S && S.screen === "audioCards") S.msg = "This browser has no built-in voice — cards still advance on screen. Open in Safari or Chrome for sound.";
    bfAudioAfter(Math.min(9000, 1400 + text.length * 45 / (S.rate || 1)), gen, done);
    return;
  }
  var chunks = [];
  String(text).split(/\n+/).forEach(function (para) {
    var sentences = para.match(/[^.!?]+[.!?]+["'”)]?\s*|[^.!?]+$/g) || [para];
    var cur = "";
    sentences.forEach(function (sent) {
      if ((cur + sent).length > 220 && cur) { chunks.push(cur); cur = sent; }
      else cur += sent;
    });
    if (cur.trim()) chunks.push(cur);
  });
  chunks = chunks.map(function (c) { return c.trim(); }).filter(Boolean);
  if (!chunks.length) { done(); return; }
  readingAloud = true;
  var i = 0;
  function next() {
    if (gen !== bfAudioGen) return;
    if (i >= chunks.length) { readingAloud = false; done(); return; }
    var u = new SpeechSynthesisUtterance(chunks[i]);
    u.rate = S.rate || 1;
    i += 1;
    u.onend = next;
    u.onerror = next;
    try { window.speechSynthesis.speak(u); } catch (err) { next(); }
  }
  next();
}
function bfAudioPlayCard() {
  var card = S.cards[S.index];
  if (!card) { S.done = true; S.playing = false; S.phase = "done"; render(); return; }
  bfAudioGen += 1;
  var gen = bfAudioGen;
  bfAudioClearTimer();
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  S.playing = true; S.paused = false; S.done = false; S.phase = "front"; S.msg = S.msg || "";
  render();
  bfAudioSpeak(bfAudioFrontText(card, S.index, S.cards.length), gen, function () {
    if (gen !== bfAudioGen || S.screen !== "audioCards") return;
    S.phase = "pause"; render();
    bfAudioAfter((S.pauseSec || 4) * 1000, gen, function () {
      if (S.screen !== "audioCards") return;
      S.phase = "back"; render();
      bfAudioSpeak(bfAudioBackText(card), gen, function () {
        if (gen !== bfAudioGen || S.screen !== "audioCards") return;
        if (!S.auto) { S.playing = false; render(); return; }
        bfAudioAfter(2500, gen, function () { bfAudioAdvance(true); });
      });
    });
  });
}
function bfAudioAdvance(keepPlaying) {
  var wasPlaying = keepPlaying || S.playing;
  bfAudioGen += 1; bfAudioClearTimer();
  if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (err) {} }
  readingAloud = false;
  if (S.index + 1 >= S.cards.length) {
    S.done = true; S.phase = "done"; S.playing = false; S.paused = false; render(); return;
  }
  S.index += 1; S.phase = "idle"; S.paused = false;
  if (wasPlaying) bfAudioPlayCard(); else { S.playing = false; render(); }
}
function bfAudioGrade(known) {
  var card = S.cards[S.index];
  if (!card || S.graded[S.index]) return;
  var wasPlaying = S.playing && !S.paused;
  S.graded[S.index] = known ? "know" : "dont";
  if (known) S.knownCount += 1; else S.dontCount += 1;
  recordCard(card, known, S.deckSubject === "__mistakes");
  bfAudioAdvance(wasPlaying);
}
function bfRenderAudioCards() {
  var p = bfAudioPrefs();
  var card = S.cards[S.index];
  var deckLabel = S.deckSubject === "__hl" ? "My Highlight Cards" :
    S.deckSubject === "__mistakes" ? "Mistakes cards" :
    S.deckSubject === "__due" ? "Due cards (spaced repetition)" :
    S.deckSubject === "All" ? "All subjects (100-card session)" : S.deckSubject;
  var html = backHead("Audio Flashcards", card && !S.done ?
    '<span class="small dim num" style="flex-shrink:0">' + (S.index + 1) + " / " + S.cards.length + "</span>" : "");
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">Hands-free Listen: the front is read aloud, you get a think pause, then the answer is read. ' +
    "Tap <strong>Know</strong> or <strong>Don't know</strong> any time after the front — Don't know sends the card to your mistakes list" +
    (S.deckSubject === "__mistakes" ? "; Know here removes it from mistakes" : "") +
    ". Cards you do not grade are not recorded. Text stays on screen as your transcript.</p>";
  var decks = [["All", "All subjects"], ["__hl", "🖍 My Highlight Cards (" + bfHlEntries().length + ")"],
    ["__mistakes", "Mistakes (" + P.mc.length + ")"],
    ["__due", "Due (" + bfDueKeys("c:").length + ")"]]
    .concat(CARD_SUBJECTS.filter(function (s) {
      return CARDS.some(function (c) { return c.subject === s; });
    }).map(function (s) { return [s, s]; }));
  html += '<h2>Deck</h2><div style="display:flex;flex-wrap:wrap;gap:.5rem">' + decks.map(function (d) {
    return '<button type="button" class="ghostbtn chipbtn" data-act="bfAudioDeck" data-deck="' + esc(d[0]) +
      '" aria-pressed="' + (S.deckSubject === d[0]) + '"' +
      (S.deckSubject === d[0] ? ' style="outline:2px solid #c9a227"' : "") + ">" + esc(d[1]) + "</button>";
  }).join("") + "</div>";
  html += '<div class="card mt"><p class="small" style="margin:0 0 .5rem"><strong class="gold">' + esc(deckLabel) +
    "</strong> <span class=\"dim\">· " + S.cards.length + " cards · speed " + S.rate + "× · think pause " + S.pauseSec +
    "s · shuffle " + (S.shuffleOn ? "on" : "off") + " · auto-advance " + (S.auto ? "on" : "off") + "</span></p>" +
    '<div style="display:flex;flex-wrap:wrap;gap:.5rem;align-items:center">' +
    [0.75, 1, 1.25, 1.5].map(function (r) {
      return '<button type="button" class="ghostbtn chipbtn" data-act="bfAudioRate" data-rate="' + r +
        '" aria-pressed="' + (S.rate === r) + '"' + (S.rate === r ? ' style="outline:2px solid #c9a227"' : "") + ">" + r + "×</button>";
    }).join("") +
    [2, 4, 6, 10].map(function (sec) {
      return '<button type="button" class="ghostbtn chipbtn" data-act="bfAudioPauseSec" data-sec="' + sec +
        '" aria-pressed="' + (S.pauseSec === sec) + '"' + (S.pauseSec === sec ? ' style="outline:2px solid #c9a227"' : "") + ">" + sec + "s pause</button>";
    }).join("") +
    '<button type="button" class="ghostbtn chipbtn" data-act="bfAudioShuffle" aria-pressed="' + S.shuffleOn + '">Shuffle ' + (S.shuffleOn ? "on" : "off") + "</button>" +
    '<button type="button" class="ghostbtn chipbtn" data-act="bfAudioAuto" aria-pressed="' + S.auto + '">Auto-advance ' + (S.auto ? "on" : "off") + "</button>" +
    "</div>" + (S.msg ? '<p class="small" style="margin:.5rem 0 0;color:#fca5a5">' + esc(S.msg) + "</p>" : "") + "</div>";
  if (!S.cards.length) {
    return html + '<div class="card center mt"><p style="font-weight:600;margin:0">No cards in this deck yet</p>' +
      '<p class="dim" style="line-height:1.6">' +
      (S.deckSubject === "__hl" ? "Select any text anywhere in the app and tap Highlight → Card; your cards collect here for listening review." :
       S.deckSubject === "__mistakes" ? "Mark a flashcard Don't know and it lands here for listening review." :
       S.deckSubject === "__due" ? "Grade flashcards and due cards schedule themselves here." :
       "Pick another deck above.") + "</p></div>";
  }
  if (S.done || !card) {
    return html + '<div class="card center mt"><p style="font-size:1.125rem;font-weight:600;margin:0">Deck complete 🎧</p>' +
      '<p class="dim" style="line-height:1.6">Know ' + S.knownCount + " · Don't know " + S.dontCount +
      " · not graded " + (S.cards.length - S.knownCount - S.dontCount) + " of " + S.cards.length + ".</p>" +
      '<div class="grid2"><button type="button" class="goldbtn" data-act="bfAudioRestart">▶ Listen again</button>' +
      '<button type="button" class="ghostbtn" data-act="cardsSetup">Flashcards</button></div></div>';
  }
  var phaseLabel = S.paused ? "Paused" :
    S.phase === "front" ? "🔊 Listening — front" :
    S.phase === "pause" ? "🤔 Think — answer in " + S.pauseSec + "s" :
    S.phase === "back" ? "🔊 Listening — answer" : "Ready — tap Play";
  html += '<div class="card mt"><p class="small gold" style="margin:0 0 .5rem" role="status">' + esc(phaseLabel) +
    ' <span class="dim">· Know ' + S.knownCount + " · Don't know " + S.dontCount + "</span></p>" +
    '<p class="kicker">' + esc(card.subject) + " · " + esc(cardTitle(card)) + "</p>" +
    '<p class="front">' + esc(numFirst(card.front)) + "</p>";
  if (S.phase === "back" || S.graded[S.index]) {
    html += '<div style="border-top:1px solid rgba(255,255,255,.1);margin-top:1rem;padding-top:.75rem">' +
      card.back.split("\n").map(function (line) { return '<p class="backline">' + boldHtml(line) + "</p>"; }).join("") +
      '<p class="dim" style="font-size:.75rem">' + esc(card.source) + "</p></div>";
  } else if (S.phase === "pause") {
    html += '<p class="dim center" style="margin-top:1rem">Say the rule out loud before the answer plays…</p>';
  }
  html += "</div>";
  html += '<div class="grid3 mt">' +
    '<button type="button" class="ghostbtn" data-act="bfAudioPrev"' + (S.index === 0 ? " disabled" : "") + ">⏮ Prev</button>" +
    (S.playing && !S.paused
      ? '<button type="button" class="goldbtn" data-act="bfAudioPauseToggle">⏸ Pause</button>'
      : '<button type="button" class="goldbtn" data-act="bfAudioPlay">' + (S.paused ? "▶ Resume" : "▶ Play") + "</button>") +
    '<button type="button" class="ghostbtn" data-act="bfAudioNext">Next ⏭</button></div>' +
    '<div class="grid2 mt">' +
    '<button type="button" class="ghostbtn" data-act="bfAudioReplay">↺ Replay card</button>' +
    '<button type="button" class="ghostbtn" data-act="bfAudioStop">⏹ Stop</button></div>';
  var canGrade = (S.phase === "pause" || S.phase === "back") && !S.graded[S.index];
  html += '<div class="grid2 mt"><button type="button" class="knowbtn no" data-act="bfAudioGrade" data-known="0"' +
    (canGrade ? "" : " disabled") + ">Don't know</button>" +
    '<button type="button" class="knowbtn yes" data-act="bfAudioGrade" data-known="1"' +
    (canGrade ? "" : " disabled") + ">Know</button></div>" +
    '<p class="center dim" style="font-size:.75rem;margin-top:.75rem">Grading opens during the think pause. ' +
    (S.auto ? "With auto-advance on, an ungraded card moves on 2.5s after the answer and is not recorded." :
      "Auto-advance is off — the player waits after each answer.") + "</p>";
  return html;
}

function bfIsNY(q) {
  return q.badge === "ny" || /\b(New York|NY |CPLR|Penal Law)\b/.test(q.stem + " " + q.explanation);
}
function bfPoolNY(pool) { return bfX().settings.nyOnly ? pool.filter(bfIsNY) : pool; }

/* ---- case briefs: substance chunks if present, else 27 stubs ---- */
var BF_CASE_STUBS = [
["Marbury v. Madison","Constitutional Law","Judicial review: courts may declare acts of Congress unconstitutional; original jurisdiction cannot be expanded by statute.","Trap: the holding is about the Court's power, not Marbury getting his commission."],
["McCulloch v. Maryland","Constitutional Law","Necessary and Proper Clause lets Congress choose means rationally related to an enumerated end; states may not tax federal instrumentalities.","Trap: 'necessary' means useful/convenient, not indispensable."],
["Gibbons v. Ogden","Constitutional Law","Commerce includes navigation and interstate activity; a valid federal license preempts a conflicting state monopoly.","Trap: broad commerce power, but still tied to interstate commerce."],
["Brown v. Board of Education","Constitutional Law","State-mandated segregation in public schools violates Equal Protection; separate is inherently unequal in education.","Trap: education is not a fundamental right, yet strict scrutiny applied to the racial classification."],
["Miranda v. Arizona","Criminal Law & Procedure","Custodial interrogation requires warnings (silence, counsel, appointed counsel) and a knowing, voluntary waiver.","Trap: both custody AND interrogation must be present."],
["Gideon v. Wainwright","Criminal Law & Procedure","Sixth Amendment right to appointed counsel in felony cases applies to the states through the Fourteenth Amendment.","Trap: counsel attaches at critical stages after formal charge."],
["Terry v. Ohio","Criminal Law & Procedure","Reasonable suspicion of crime permits a brief stop; reasonable suspicion of weapons permits a frisk of outer clothing.","Trap: frisk is for weapons, not evidence — plain feel is narrow."],
["Katz v. United States","Criminal Law & Procedure","A search occurs when government invades a reasonable expectation of privacy (subjective + society deems reasonable).","Trap: no physical trespass is required."],
["Mapp v. Ohio","Criminal Law & Procedure","Exclusionary rule applies to the states; illegally seized evidence is generally inadmissible in the prosecution's case-in-chief.","Trap: impeachment, inevitable discovery and attenuation are exceptions."],
["Griswold v. Connecticut","Constitutional Law","A right of privacy in marital contraception arises from penumbras of specific Bill of Rights guarantees.","Trap: later cases ground privacy in substantive due process instead."],
["Dobbs v. Jackson Women's Health Organization","Constitutional Law","No federal constitutional right to abortion; regulation reviewed for rational basis and returned to the states.","Trap: do not apply Roe/Casey undue-burden analysis as current federal law."],
["Loper Bright Enterprises v. Raimondo","Constitutional Law","Chevron deference overruled: courts decide questions of law themselves; agency views may persuade, not bind.","Trap: Skidmore respect survives; Chevron does not."],
["International Shoe Co. v. Washington","Civil Procedure","Specific jurisdiction needs minimum contacts such that suit does not offend traditional notions of fair play and substantial justice.","Trap: relatedness, purposeful availment and reasonableness are separate steps."],
["Erie Railroad Co. v. Tompkins","Civil Procedure","Federal courts in diversity apply state substantive law and federal procedural law; no federal general common law.","Trap: outcome-determinative / Hanna analysis decides close calls."],
["Hanna v. Plumer","Civil Procedure","A valid Federal Rule on point controls over conflicting state law under the Rules Enabling Act.","Trap: first ask whether a Federal Rule actually covers the issue."],
["Celotex Corp. v. Catrett","Civil Procedure","Summary judgment: movant may point to absence of evidence on an element the nonmovant must prove at trial.","Trap: nonmovant must then produce specific facts, not rest on pleadings."],
["Bell Atlantic Corp. v. Twombly","Civil Procedure","Complaint must plead enough facts to make relief plausible, not merely conceivable; conclusory labels are ignored.","Trap: plausibility is not probability, and no heightened fact pleading."],
["Palsgraf v. Long Island Railroad","Torts","Negligence duty runs only to foreseeable plaintiffs within the zone of danger (Cardozo); Andrews would ask proximate cause instead.","Trap: unforeseeable plaintiff = no duty under Cardozo, even if careless."],
["Meinhard v. Salmon","Business Associations","Joint venturers owe each other the finest loyalty — 'the punctilio of an honor the most sensitive' — including disclosure of opportunities.","Trap: fiduciary duty is stricter than arm's-length contract duty."],
["Hadley v. Baxendale","Contracts","Consequential damages only if foreseeable at contracting as a probable result, or communicated special circumstances.","Trap: foreseeability is judged at formation, not at breach."],
["Carlill v. Carbolic Smoke Ball Co.","Contracts","A unilateral offer to the world is accepted by performing the requested act; no separate notice of acceptance needed.","Trap: performance is both acceptance and consideration."],
["Lucy v. Zehmer","Contracts","Objective theory: outward manifestation of assent binds, even if a party secretly meant to joke.","Trap: secret intent loses to reasonable interpretation."],
["Jacob & Youngs v. Kent","Contracts","Substantial performance: trivial, innocent deviation gets cost-of-completion only if not grossly disproportionate; otherwise difference in value.","Trap: willful breach defeats substantial performance."],
["Wood v. Lucy, Lady Duff-Gordon","Contracts","Implied promise of reasonable efforts supplies consideration in an exclusive-dealing agreement.","Trap: exclusivity plus a percentage implies effort; silence is not always fatal."],
["Kelo v. City of New London","Real Property","Public use includes economic development under a comprehensive plan; just compensation still required.","Trap: New York and many states restrict this by statute/constitution — check NY law."],
["Shelley v. Kraemer","Real Property","Judicial enforcement of racially restrictive covenants is state action violating Equal Protection.","Trap: the covenant itself is private; court enforcement is the state action."],
["Penn Central Transportation Co. v. New York City","Real Property","Regulatory taking test: economic impact, investment-backed expectations, and character of the government action.","Trap: no total taking here; air rights were transferable and the parcel as a whole retained value."]
];
function bfCases() {
  var subCases = (window.BF && window.BF.sub && window.BF.sub.cases) || null;
  var casesNew = (window.BF && window.BF.sub && window.BF.sub.casesNew) || null;
  if (casesNew && casesNew.length) {
    var seenCase = {}, mergedCases = [];
    (subCases || []).concat(casesNew).forEach(function (c) {
      if (c && c.id && !seenCase[c.id]) { seenCase[c.id] = 1; mergedCases.push(c); }
    });
    if (mergedCases.length) subCases = mergedCases;
  }
  if (subCases && subCases.length) {
    return subCases.map(function (c) {
      return { id: c.id, name: c.name, year: c.year, subject: c.subject, facts: c.facts,
        issue: c.issue, rule: c.rule, holding: c.holding, trap: c.barTrap, label: c.label, full: "" };
    });
  }
  var raw = (window.BF && (window.BF.briefs || window.BF.cases || window.BF.substance)) || null;
  if (raw && raw.length) {
    return raw.map(function (r, i) {
      if (Array.isArray(r)) return { id: "case-" + i, name: r[0], subject: r[1] || "", rule: r[2] || "", trap: r[3] || "", full: r[4] || "" };
      return { id: r.id || ("case-" + i), name: r.name || r.title || ("Case " + (i + 1)),
        subject: r.subject || "", rule: r.rule || r.holding || "", trap: r.trap || "",
        full: r.full || r.brief || r.text || "" };
    });
  }
  return BF_CASE_STUBS.map(function (r, i) {
    return { id: "case-stub-" + i, name: r[0], subject: r[1], rule: r[2], trap: r[3], full: "", stub: true };
  });
}
var BF_GLOSSARY = [
["Actual authority","Agent's power from the principal's manifestations to the agent: express plus implied (reasonably necessary)."],
["Apparent authority","Third party reasonably believes the agent is authorized because of the principal's manifestations to the third party."],
["Attenuation","Illegally obtained evidence becomes admissible when the link to the illegality is remote or intervening circumstances break the chain."],
["Bona fide purchaser","Good-faith purchaser for value without notice; wins against prior unrecorded interests under race-notice statutes."],
["Burden of persuasion","Who must convince the factfinder, and to what standard (preponderance, clear and convincing, beyond a reasonable doubt)."],
["Collateral estoppel","Issue preclusion: an issue actually litigated, necessarily decided, and final cannot be relitigated between the same parties."],
["Consideration","Bargained-for exchange: a legal detriment to the promisee or benefit to the promisor. Past consideration is no consideration."],
["Constructive eviction","Landlord's wrongful act substantially deprives tenant of use; tenant must vacate within a reasonable time to terminate."],
["Damages — expectation","Put the non-breaching party where performance would have: loss in value plus incidental/consequential, minus avoided costs."],
["Diversity jurisdiction","Federal subject-matter jurisdiction: complete diversity of citizenship plus amount in controversy over $75,000."],
["Erie doctrine","Diversity cases: state substantive law, federal procedural law."],
["Exclusionary rule","Illegally obtained evidence is excluded from the prosecution's case-in-chief, to deter police misconduct."],
["Fee simple absolute","Largest estate: potentially infinite duration, freely alienable, devisable and descendible."],
["Future interest","A present right to future possession: reversion, remainder, executory interest, possibility of reverter."],
["Hearsay","Out-of-court statement offered to prove the truth of the matter asserted. Exclusions and exceptions may still admit it."],
["Implied warranty of habitability","Residential landlord must keep premises fit for human habitation; non-waivable in New York."],
["In rem / quasi in rem","Jurisdiction based on property in the forum; after Shaffer, minimum contacts still required."],
["Joint tenancy","Concurrent ownership with right of survivorship; requires four unities and express survivorship language in New York."],
["Mens rea","Culpable mental state: purposely, knowingly, recklessly, negligently (Model Penal Code hierarchy)."],
["Necessary and Proper Clause","Congress may choose means rationally related to carrying out an enumerated power."],
["Negligence per se","Unexcused violation of a safety statute sets duty and breach if plaintiff is in the protected class and harm is the type targeted."],
["Parol evidence rule","A fully integrated writing bars prior/contemporaneous terms that contradict or add to it; exceptions include fraud and conditions precedent."],
["Personal jurisdiction","Court's power over the defendant: presence, domicile, consent, waiver, or long-arm plus minimum contacts."],
["Preponderance","More likely than not: the ordinary civil burden."],
["Proximate cause","Scope of liability: harm must be a foreseeable result within the risk created by the breach."],
["Ratification","Principal, with knowledge of material facts, affirms an unauthorized act, giving it effect as if originally authorized."],
["Res judicata","Claim preclusion: same parties, same claim, final judgment on the merits bars relitigation."],
["Restitution","Recovery of unjust enrichment, measured by benefit conferred rather than plaintiff's loss."],
["Rule against perpetuities","A future interest must vest, if at all, within lives in being plus 21 years. New York has its own reform rules."],
["Scrivener's error","Obvious clerical mistake a court may correct in reformation when the writing fails to reflect the actual agreement."],
["Specific performance","Equitable order to perform; available when damages are inadequate, classically for land and unique goods."],
["Standing","Injury in fact, causation, and redressability — all three, for each claim and form of relief."],
["Strict scrutiny","Compelling government interest, narrowly tailored means. The government bears the burden."],
["Subject-matter jurisdiction","Court's power over the type of case; cannot be waived or consented to, and can be raised at any time."],
["Supplemental jurisdiction","Federal court may hear state claims forming part of the same case or controversy as a claim within original jurisdiction."],
["UCC Article 2 — Sales","Governs sale of goods; common law governs services and land. Predominant-purpose test for mixed contracts."],
["Waiver","Intentional relinquishment of a known right; in procedure, several defenses are waived if omitted from the first motion or answer."],
["Zoning variance","Permission to depart from zoning: use variance (hardship) is harder than area variance."]
];
var BF_MNEMONICS = [
["Hearsay exceptions — present sense & excited utterance","'See it, say it; shock it, shout it' — contemporaneous description, or stress of a startling event."],
["Personal jurisdiction","'Domicile, Doing business, Doing an act, Consent, Presence' — then minimum contacts + fairness."],
["Negligence elements","'D-B-C-D': Duty, Breach, Causation (actual + proximate), Damages. No damages, no negligence claim."],
["Contract formation","'Offer, Acceptance, Consideration' — and ask: goods (UCC Article 2 — Sales) or common law?"],
["Battery vs assault","'Battery = contact; Assault = apprehension.' Intent to make contact, not intent to harm."],
["Diversity","'Complete diversity + $75,000.01' — every plaintiff diverse from every defendant, amount exclusive of interest and costs."],
["Erie steps","'Rule on point? Hanna. No rule? Outcome-determinative + twin aims (forum shopping, inequitable administration).'"],
["Miranda triggers","'Custody + Interrogation = Warnings.' One without the other, no Miranda requirement."],
["Search exceptions","'SPACES': Search incident, Plain view, Automobile, Consent, Exigent, Stop-and-frisk — plus special needs."],
["Future interests","'Reversion stays home; Remainder waits politely; Executory cuts in.'"],
["Strict scrutiny triggers","'Race, alienage (state), national origin, fundamental rights' — compelling + narrowly tailored."],
["Defamation","'False statement of fact, published, fault, damages' — public figures add actual malice."],
["CPLR Article 2 — Limitations of Time","'3 years tort, 6 years contract, 1 year intentional tort' — then check CPLR 214-a — Medical Malpractice Limitations and tolls."],
["Homicide ladder","'Purpose/knowledge → murder; extreme recklessness → depraved-heart; provocation → manslaughter; criminal negligence → negligent homicide.'"]
];
var BF_MPRE = [
["MRPC 1.1 — Competence","Legal knowledge, skill, thoroughness and preparation reasonably necessary. Study summary only — not official MPRE material."],
["MRPC 1.3 — Diligence","Act with commitment and dedication; do not neglect a matter or procrastinate to the client's detriment."],
["MRPC 1.4 — Communication","Keep the client reasonably informed; explain matters so the client can make informed decisions. The client decides objectives and settlement."],
["MRPC 1.5 — Fees","Fees must be reasonable; contingent fees in writing; no contingent fee in criminal or most domestic-relations matters."],
["MRPC 1.6 — Confidentiality","Do not reveal information relating to the representation without informed consent, confirmed in writing, subject to narrow exceptions (prevent reasonably certain death/substantial bodily harm, client crime-fraud using lawyer services, court order, self-defense)."],
["MRPC 1.7 — Conflict of Interest: Current Clients","Concurrent conflict needs reasonable belief you can represent each client competently and diligently, not prohibited by law, no claim by one client against another in the same litigation, and informed consent confirmed in writing from each."],
["MRPC 1.9 — Duties to Former Clients","No materially adverse representation in the same or substantially related matter without the former client's informed consent confirmed in writing."],
["MRPC 1.15 — Safekeeping Property","Client funds in a separate trust account; never commingle; prompt notice and delivery; keep records."],
["MRPC 3.3 — Candor Toward the Tribunal","No false statements of fact or law; disclose controlling adverse authority; remediate client perjury even if it requires disclosure."],
["MRPC 3.4 — Fairness to Opposing Party and Counsel","No unlawfully obstructing access to evidence, falsifying evidence, or disobeying court rules except open refusal on privilege grounds."],
["MRPC 4.2 — Communication with Person Represented by Counsel","No contact about the subject of the representation with a represented person without that lawyer's consent or legal authorization."],
["MRPC 5.3 — Responsibilities Regarding Nonlawyer Assistance","Supervising lawyers must make reasonable efforts to ensure nonlawyers' conduct is compatible with professional obligations."],
["MRPC 8.4 — Misconduct","Dishonesty, fraud, deceit or misrepresentation; conduct prejudicial to the administration of justice; knowingly assisting a judge in violating judicial conduct rules."],
["Judicial conduct","Judges must avoid impropriety and its appearance, decide impartially, and recuse where impartiality might reasonably be questioned."]
];
var BF_NYLE = [
["CPLR 302 — Long-Arm Jurisdiction","Transacting business, committing a tortious act in New York, or causing tortious injury in New York with solicitation/revenue or foreseeability plus interstate revenue."],
["CPLR 308 — Personal Service upon a Natural Person","Personal delivery; leave-and-mail at actual place of business/dwelling/usual place of abode; nail-and-mail only with due diligence; court-ordered service as last resort."],
["CPLR 3212 — Summary Judgment","Motion with supporting affidavit and evidence; opponent must raise a triable issue with admissible proof, not mere conclusions."],
["CPLR 3101 — Scope of Disclosure","Full disclosure of all matter material and necessary; privileges and work product are protected."],
["CPLR 1411 — Pure Comparative Negligence","Plaintiff's fault reduces recovery proportionally; it never bars recovery outright in New York."],
["CPLR Article 16 — Limited Joint Liability","A defendant 50% or less at fault is only severally liable for non-economic loss, subject to statutory exceptions."],
["Penal Law Article 125 — Homicide","Murder in the first and second degrees, manslaughter, criminally negligent homicide — New York degrees differ from common-law labels."],
["New York matrimonial property","Equitable distribution of marital property; separate property (pre-marriage, gift, inheritance, personal-injury awards) stays separate if kept separate."],
["New York trusts and estates","EPTL governs descent and distribution; a will needs due execution with attesting witnesses; elective share protects a surviving spouse."],
["New York business entities","Business Corporation Law and Limited Liability Company Law: formation filings, fiduciary duties, veil-piercing is narrow."],
["New York evidence distinctions","No general learned-treatise hearsay exception as in federal practice; prior inconsistent statements generally impeach rather than prove substance."],
["New York administrative law","Article 78 proceeding (CPLR Article 78 — Proceeding Against Body or Officer (Special Proceeding)) challenges agency action; 4-month limitations period in CPLR 217 — Proceeding Against Body or Officer limitations."],
["New York professional conduct","New York Rules of Professional Conduct largely track the model rules, with New York-specific provisions on escrow, advertising and reporting misconduct."],
["NYLE format","The New York Law Exam tests New York distinctions from the official course materials. This module is a BarForge study summary, not official material."]
];
var BF_PT = [
["Performance Task 1 — Objective Memo (BarForge-created)","File: Client Dana leased a food truck from FleetCo. The lease says FleetCo 'shall maintain the refrigeration unit.' The unit failed twice; Dana lost a weekend of catering revenue and withheld one month's rent. FleetCo sues for rent and repossession.\nLibrary: (1) A lessor who expressly undertakes maintenance breaches by failing to repair after notice; the lessee's rent duty is independent unless the lease makes it dependent. (2) Withholding rent is justified only where a statute or lease clause authorizes it; otherwise the remedy is damages or offset after judgment. (3) Consequential lost profits must be proved with reasonable certainty.\nTask: Write an objective memo: issues, likely outcome on rent, repossession, and lost profits, and what evidence Dana must gather. 60 minutes."],
["Performance Task 2 — Demand Letter (BarForge-created)","File: Your client, a small bakery, bought an oven warranted 'fit for commercial baking at 500°F.' It reaches 425°F. The seller offered a repair in six weeks; the bakery bought a substitute oven at a higher price and lost two wedding orders.\nLibrary: UCC Article 2 — Sales: revocation of acceptance for nonconformity substantially impairing value; cover must be in good faith without unreasonable delay; incidental and consequential damages unless validly excluded.\nTask: Draft a demand letter: facts, legal basis (name every rule with its name), amount demanded, deadline, and settlement posture. 45 minutes."],
["Performance Task 3 — Research Short Answers (BarForge-created)","File: A New York plaintiff sues an out-of-state app company whose app was downloaded by 40,000 New York users; the injury occurred in New York.\nLibrary excerpts are the CPLR 302 — Long-Arm Jurisdiction summary and International Shoe minimum-contacts test in Case Briefs.\nTask: Answer in short form: (1) statutory basis, (2) constitutional basis, (3) strongest defense argument, (4) what discovery you would seek first. 45 minutes."]
];
var BF_FINAL30 = [
"Re-run every Mistakes-Only question until the list is empty, then keep it empty.",
"Clear the spaced-repetition due queue every day you study.",
"Take one full timed Mixed test and review every wrong and flagged answer.",
"Write two essays under time and self-grade against both sample answers.",
"Do one Performance Task under time.",
"Read the Mistake Notebook end to end; star the traps that repeat.",
"Drill your two weakest subjects from Analytics.",
"Review all New York distinctions with the NY-only toggle on.",
"Work the CPLR cards deck (CPLR Article 2 — Limitations of Time through CPLR Article 32 — Accelerated Judgment).",
"Flashcards: one full subject deck per sitting, Know/Don't-know honestly.",
"Listen to the podcast series for your weakest subject at 1.25x.",
"Teach-back: record yourself explaining ten rules without notes.",
"Issue-spotting drills: list issues before reading the questions asked.",
"IRAC builder: one essay outline per subject, rule statements from memory.",
"Case briefs: say each holding and trap out loud.",
"Glossary sweep: any term you cannot define goes to bookmarks.",
"Mnemonics: recite each one and expand it into the full rule.",
"Confidence check: review confident-but-wrong answers in the trap report.",
"Slow list: re-answer your slowest questions at exam pace.",
"Second-chance mode off for one full session — first instincts only.",
"MPRE module review if your MPRE date is near; NYLE module for New York distinctions.",
"Speak the Answer: 25 questions, voice only.",
"1-minute drills: five rounds, accuracy over speed, then both.",
"Search everything for every rule you missed this week and read the explanations.",
"Export a backup / sync code and store it outside the phone.",
"Check exam logistics: admission ticket, ID, permitted items, travel route.",
"Simulate exam morning once: wake time, food, arrival buffer.",
"Light final review only in the last 48 hours: notebook, traps, mnemonics.",
"Sleep schedule locked for exam week; no all-nighters.",
"Confidence list: write what you know cold. Trust the preparation."
];
var BF_EXAMDAY = [
"Admission ticket and government photo ID packed.",
"Permitted items only — check the official list the night before.",
"Phone off and stored as directed; alarm set with a backup.",
"Arrive early; know the room, restroom and check-in flow.",
"Eat a normal breakfast; bring water and a snack for breaks if permitted.",
"Pace: about 2 minutes per multiple-choice question; flag and move on.",
"Never leave a multiple-choice answer blank — guess and mark it.",
"Essays: outline issues first, IRAC each issue, watch the clock per essay.",
"Performance Task: read the task and file before the library; budget writing time.",
"Select-two questions: treat each option as true/false independently.",
"New York questions: apply the New York distinction, not the federal default.",
"Between sessions: eat, walk, do not re-litigate finished questions."
];
var BF_YT_TOPICS = {
"Civil Procedure":["personal jurisdiction minimum contacts","Erie doctrine explained","summary judgment standard","pleading plausibility Twombly"],
"Constitutional Law":["strict scrutiny vs rational basis","commerce clause limits","standing injury causation redressability","substantive due process"],
"Contracts":["offer acceptance consideration","parol evidence rule","UCC Article 2 sale of goods","expectation damages Hadley"],
"Criminal Law & Procedure":["Miranda custody interrogation","Fourth Amendment search exceptions","homicide degrees manslaughter","attempt conspiracy solicitation"],
"Evidence":["hearsay exceptions explained","character evidence impeachment","relevance Rule 403 balancing","privileges attorney client"],
"Real Property":["future interests remainders","recording acts bona fide purchaser","easements covenants servitudes","landlord tenant habitability"],
"Torts":["negligence duty Palsgraf","proximate cause foreseeability","strict liability abnormally dangerous","defamation actual malice"],
"Business Associations":["agency actual apparent authority","fiduciary duty loyalty Meinhard","corporate veil piercing","partnership LLC basics"],
"Family Law":["equitable distribution marital property","child custody best interests","alimony factors","prenuptial agreement enforceability"]
};

/* ---- hubs ---- */
var bfHub = null;
var BF_HUBS = [
  ["practice", "Practice", "Questions, tests, drills, simulator", "🎯"],
  ["learn", "Learn", "Cards, podcasts, rules, cases", "📚"],
  ["review", "Review", "Notebook, mistakes, analytics", "🔁"],
  ["write", "Write", "Essays, IRAC, performance tasks", "✍️"],
  ["tools", "Tools", "Search, timer, backup, settings", "🧰"]
];
function bfRow(act, title, sub, badge, extra) {
  return '<button type="button" class="rowbtn" data-act="' + act + '"' + (extra || "") +
    '><span class="grow"><span class="t">' + esc(title) + '</span><span class="s">' + esc(sub) + "</span></span>" +
    (badge != null && badge !== "" ? '<span class="modebadge" style="position:static">' + esc(badge) + "</span>" : "") +
    '<span class="chev" aria-hidden="true">›</span></button>';
}
function bfSection(title) {
  return '<h2 style="font-size:.95rem;margin:1rem 0 .25rem" class="gold">' + esc(title) + "</h2>";
}
function bfScreenRow(screen, title, sub, badge) {
  return bfRow("bfScreen", title, sub, badge, ' data-screen="' + screen + '"');
}
function bfRenderHub(hub) {
  bfHub = hub;
  var x = bfX(), dueQ = bfDueKeys("q:").length, dueC = bfDueKeys("c:").length;
  var weak = bfWeakSubjects()[0];
  var html = "";
  if (hub === "practice") {
    html = backHead("Practice") + '<div class="stack">' + bfSection("Questions & Tests — by subject") +
      bfRow("quizSetup", "Multiple Choice", "One subject or Compilation — timed, explanations, confidence + guess markers", QUESTIONS.length) +
      bfRow("testsSetup", "Tests", "Fixed numbered tests by subject + Mixed all-subjects tests, exam conditions", ["Mixed"].concat(SUBJECTS).reduce(function(a,x){return a+fixedTestsFor(x).length;},0)) +
      bfRow("bfCombined100", "Combined 100 — Mixed Test (new)", "100 new BarForge-created select-two questions, every subject, one timed mixed test — distinct from the website bank", 100) +
      bfScreenRow("simulator", "NextGen Simulator", "Mixed single, select-two and short-answer set under one clock (simulator-lite, not the official exam)", "") +
      bfSection("Targeted Drills") + bfRow("bfStart", "Adaptive Practice — Targets Your Weak Topics", bfAdaptStatusLine(), "20", ' data-kind="adaptive"') +
      bfRow("bfStart", "Weak-Topic Drill", weak ? "Weakest now: " + weak.subject + (weak.acc == null ? "" : " · " + Math.round(weak.acc * 100) + "%") + " — 20 questions from your weakest subjects + mistakes" : "Answer questions first; then this targets your weakest subjects", "", ' data-kind="weak"') +
      bfRow("bfStart", "Spaced Repetition — Due Questions", dueQ ? dueQ + " questions due for review now" : "Nothing due right now — missed and answered questions schedule themselves", dueQ, ' data-kind="srsQ"') +
      bfRow("mistakesQuiz", "Mistakes-Only Multiple Choice", P.mq.length ? P.mq.length + " active mistakes retested as same-doctrine variants — never the same question; pass the variant to graduate" : "Same doctrine, new questions — none yet", P.mq.length) +
      bfSection("Voice & Speed") + bfRow("speakSetup", "Speak the Answer", "Hear it, answer out loud, scored on key terms with missing terms shown", "") +
      bfRow("bfStart", "1-Minute Drill", "60 seconds, rapid-fire single answers, instant feedback", "", ' data-kind="drill"') +
      bfScreenRow("issue", "Issue-Spotting Drill", "Read an essay fact pattern and list every issue before seeing the questions asked", "") +
      bfSection("Modes & Saved") + bfRow("bfToggle", "New York-Only Mode: " + (x.settings.nyOnly ? "ON" : "OFF"), "Filters Multiple Choice, Speak and Tests to New York-law questions (NY badge / CPLR / Penal Law)", x.settings.nyOnly ? "NY" : "", ' data-key="nyOnly"') +
      bfRow("bfToggle", "Second-Chance Mode: " + (x.settings.secondChance ? "ON" : "OFF"), "First wrong pick in Multiple Choice gives a hint and one retry before it counts", "", ' data-key="secondChance"') +
      bfScreenRow("saved", "Flags & Bookmarks Queue", x.flags.length + " flagged · " + x.bookmarks.length + " bookmarked — re-run them as a quiz", x.flags.length + x.bookmarks.length) +
      "</div>";
  } else if (hub === "learn") {
    var cont = bfPodContinue();
    html = backHead("Learn") + '<div class="stack">' + bfSection("Cards & Audio — grouped by subject") +
      bfRow("cardsSetup", "Flashcards", "Flip, then Know or Don't know — memory hook on every card; Again/Hard/Good/Easy schedules review", CARDS.length) +
      bfRow("bfAudioOpen", "Audio Flashcards — Hands-Free Listen", "Front read aloud, think pause, then the answer — speed, shuffle, deck select, Know / Don't know", CARDS.length) +
      bfRow("podcasts", "Podcasts", "Listen or read — continue where you left off, sleep timer, transcript highlighting (approx.)", PODCASTS.length) +
      (cont ? bfRow("bfPodContinue", "Continue Podcast", cont.ep.title + " · at " + fmtClock(cont.t), "▶") : "") +
      bfSection("Outlines, Rules & Lectures — by subject") + bfScreenRow("outlines", "Subject Outlines", "9 outlines · 286 rules with traps, essentials only", (bfSub().outlines || []).length || "") +
      bfScreenRow("blackletter", "Black-Letter Rules", "Searchable rule + trap for every topic", (bfSub().blackletter || []).length || "") +
      bfScreenRow("lectures", "Lectures — Simplified + Deep", "66 lectures: must-know rule + biggest trap, deep dive text and deep page (elements, exceptions, traps, NY note)", bfLectures().length || "") +
      bfScreenRow("nydist", "New York Distinctions", "Flagged NY distinctions with traps", (bfSub().nyDistinctions || []).length || "") +
      bfScreenRow("traps", "Trap Library", "Exam traps across all nine subjects", (bfSub().traps || []).length || "") +
      bfScreenRow("subjChecklists", "Subject Checklists", "Issue checklists to run before every essay and test", (bfSub().checklists || []).length || "") +
      bfScreenRow("rules", "Rule Library & Rule Search", "Every rule with its name — search FRCP, FRE, CPLR, UCC and your cards", "") +
      bfSection("Cases & Reference") + bfScreenRow("cases", "Case Briefs", bfCases().length + " cases — holding, trap, linked questions and cards", bfCases().length) +
      bfRow("bfStart", "Case Flashcards", "Flip each case: name the holding before you look", bfCases().length, ' data-kind="caseCards"') +
      bfRow("bfStart", "CPLR Cards", "New York Civil Practice Law and Rules deck — CPLR sections with names, plus your CPLR cards", "", ' data-kind="cplrCards"') +
      bfScreenRow("glossary", "Glossary", bfGlossaryAll().length + " must-know terms, searchable", bfGlossaryAll().length) +
      bfScreenRow("diagrams", "Diagrams", "Flowcharts: jurisdiction, hearsay, negligence, contract formation, Erie + substance diagrams", 5 + (bfSub().diagrams || []).length) +
      bfScreenRow("mnemonics", "Mnemonics", bfMnemonicsAll().length + " memory devices, expanded into the full rule", bfMnemonicsAll().length) +
      bfSection("Video & Modules") + bfScreenRow("youtube", "YouTube by Topic", "Video search links for every subject topic (opens YouTube search)", "") +
      bfScreenRow("mpre", "MPRE Module", "Professional responsibility study summaries + PR & NYLE cards (BarForge-created, not official)", "") +
      bfScreenRow("nyle", "NYLE / New York Distinctions Module", "CPLR and New York-law distinctions (BarForge-created, not official)", "") +
      bfRow("browse", "Browse Questions", "Search the whole bank — read-only, with notes and bookmarks", QUESTIONS.length) +
      "</div>";
  } else if (hub === "review") {
    var pred = bfPredictor();
    html = backHead("Review") + '<div class="stack">' + bfSection("Your Mistakes") +
      bfScreenRow("patterns", "Wrong-Answer Patterns", P.mq.length ? "Trap, topic and subject patterns from your " + P.mq.length + " active mistakes + repeat misses — drill the biggest leak" : "Trap, topic and subject patterns from your saved mistakes and repeat misses", P.mq.length) +
      bfRow("notebook", "Notebook — Mistakes, Outlines & Black Letter Rules",
        P.notebook.length + " mistake entries · " + bfHlEntries().length + " highlights — select any text and tap Highlight → Card; listen, print or save as PDF",
        P.notebook.length + bfHlEntries().length) +
      bfRow("mistakesQuiz", "Mistakes-Only Multiple Choice", P.mq.length + " active mistakes — same-doctrine variant questions, never repeats", P.mq.length) +
      (P.mc.length ? bfRow("mistakesCards", "Mistakes Cards", "Cards you marked Don't know", P.mc.length) : "") +
      bfRow("bfStart", "Spaced Repetition — Due Cards", dueC ? dueC + " cards due now" : "No cards due right now", dueC, ' data-kind="srsC"') +
      bfRow("bfStart", "Spaced Repetition — Due Questions", dueQ ? dueQ + " questions due now" : "No questions due right now", dueQ, ' data-kind="srsQ"') +
      bfSection("Study Smarter") + bfScreenRow("top10", "Study Smarter — Top 10 + 10 More", "Mistake notebook · spaced repetition · weak drill · mistake flashcards · audio recap · NY vs federal · confidence · exam timer · explanation search · heat map · elimination strikes · distractor autopsy · mixed sprint · lecture chapters · teach-back · second-chance · highlight cards · transcript search · shortcuts · offline", "") +
      bfSection("Progress") + bfScreenRow("analytics", "Analytics", "Mastery %, heatmap, time, slow list, trap report, confidence calibration" +
        (pred.ready ? " · practice estimate " + pred.low + "–" + pred.high + "%" : ""), "") +
      bfScreenRow("traps", "Trap Library", (bfSub().traps || []).length + " exam traps — read the ones for your weakest subject", (bfSub().traps || []).length || "") +
      bfScreenRow("saved", "Bookmarks, Flags, Notes & Highlights", x.bookmarks.length + " bookmarks · " + x.flags.length + " flags · " +
        Object.keys(x.notes).length + " notes", "") +
      bfScreenRow("searchAll", "Search Everything", "Questions, cards, essays, podcasts, cases, glossary and rules in one search", "") +
      "</div>";
  } else if (hub === "write") {
    html = backHead("Write") + '<div class="stack">' + bfSection("Essays & Performance") +
      bfRow("essays", "Essays", "117 official MEE essays with BarForge analysis — write under a timer, self-grade, compare with sample answers", ESSAYS.length) +
      bfScreenRow("essayRubric", "Essay Rubric & Missing Issues", "BarForge rubric (100 pts) + issue checklists for 11 subjects — keyword approximation, not an official grade", (bfSub().essayRubric ? 103 : "")) +
      bfScreenRow("irac", "IRAC Builder", "Issue · Rule (number + name) · Application · Conclusion, with word count and rubric", "") +
      bfScreenRow("issue", "Issue-Spotting Drill", "List every issue in a fact pattern, then grade against the questions asked", "") +
      bfScreenRow("pt", "Performance Tasks", bfPtAll().length + " BarForge-created tasks, timed writing and self-grade rubric, plus official NCBE sample links", bfPtAll().length) +
      bfSection("Speaking") + bfRow("bfStart", "Teach-Back Recording", "Record yourself teaching a card, then score your explanation against the rule and save it to your notes", "", ' data-kind="teach"') +
      bfRow("speakSetup", "Speak the Answer", "Voice answers scored by key terms, missing terms listed", "") +
      "</div>";
  } else {
    html = backHead("Tools") + '<div class="stack">' + bfSection("Find & Focus") +
      bfScreenRow("searchAll", "Search Everything", "One search across the whole app", "") +
      bfScreenRow("pomodoro", "Pomodoro Timer", "25/5 and 50/10 focus cycles with a spoken finish", "") +
      bfRow("alarm", "Alarm", P.alarm ? "Set for " + P.alarm + " — stops after 3 correct spoken answers" : "Wake up to 3 spoken questions", P.alarm || "") +
      bfSection("Progress & Settings") + bfRow("transfer", "Sync Code / Transfer Progress", "Export or import a BFPROGRESS1 code or file between links and devices", "") +
      bfScreenRow("backup", "Auto Backup & Offline Cache", "Automatic on-device backup" + (x.backupAt ? " · last " + x.backupAt.slice(0, 16).replace("T", " ") : "") + "; cache app assets for offline use where the browser allows", "") +
      bfScreenRow("settings", "Display & Study Settings", "Dark / light / sepia, font size, New York-only, second-chance", "") +
      bfScreenRow("checklists", "Final-30 & Exam-Day Checklists", "Checklists only — no daily plan, no calendar", "") +
      bfScreenRow("shortcuts", "Keyboard Shortcuts", "Answer, flip, grade and navigate without touching the screen", "") +
      bfRow("bfPrintNotebook", "Print / PDF — Mistake Notebook", "Opens the notebook in print layout; use Print → Save as PDF", P.notebook.length) +
      "</div>";
  }
  return html;
}
function bfPodContinue() {
  var x = bfX(), best = null;
  Object.keys(x.pod).forEach(function (k) {
    var r = x.pod[k];
    if (r && r.t > 15 && (!r.dur || r.t < r.dur - 20) && PODCASTS[Number(k)]) {
      if (!best || r.at > best.at) best = { i: Number(k), t: r.t, dur: r.dur, at: r.at, ep: PODCASTS[Number(k)] };
    }
  });
  return best;
}

/* ---- analytics screen ---- */
function bfSnippet(text, n) {
  var t = String(text || "");
  if (t.length <= n) return t;
  return t.slice(0, n).replace(/\s+(Rule|CPLR|Article|FRE|FRCP|UCC)\s*[\d.-]*$/, "") + "\u2026";
}
function bfHeatColor(acc) {
  if (acc == null) return "rgba(255,255,255,.08)";
  if (acc >= 0.8) return "rgba(52,211,153,.45)";
  if (acc >= 0.65) return "rgba(201,162,39,.45)";
  if (acc >= 0.5) return "rgba(249,115,22,.45)";
  return "rgba(248,113,113,.5)";
}
function bfRenderAnalytics() {
  var rows = bfSubjectStats(), pred = bfPredictor(), trap = bfTrapReport(), x = bfX();
  var totalAnswered = rows.reduce(function (a, r) { return a + r.answered; }, 0);
  var totalCorrect = rows.reduce(function (a, r) { return a + r.correct; }, 0);
  var today = x.activity[localDateStr()] || 0;
  var html = backHead("Analytics");
  html += '<div class="card"><p style="margin:0;line-height:1.65">' +
    (P.streak.count ? "🔥 <strong>" + P.streak.count + "-day study streak</strong> · " : "") +
    today + " answers/cards today · " + totalCorrect + "/" + totalAnswered + " correct overall" +
    (totalAnswered ? " (" + Math.round(totalCorrect / totalAnswered * 100) + "%)" : "") + "</p>" +
    '<p class="small dim" style="margin:.5rem 0 0;line-height:1.6">Streak counts days you studied. There is no daily plan or calendar in BarForge — study what Analytics says is weak.</p></div>';
  html += '<h2 class="mt2">Score predictor (practice estimate)</h2><div class="card">' +
    (pred.ready
      ? '<p class="gold num" style="font-size:1.75rem;font-weight:700;margin:0">' + pred.low + "–" + pred.high + '%</p>' +
        '<p class="small dim" style="line-height:1.6">Estimated practice accuracy, from ' + pred.answered +
        " answered questions across " + pred.covered + " subjects with 10+ answers" +
        (pred.testAcc != null ? " and your recent test scores (" + Math.round(pred.testAcc * 100) + "%)" : "") +
        ". " + esc(pred.note) + "</p>"
      : '<p class="small dim" style="margin:0;line-height:1.6">' + esc(pred.note) + " (" + pred.answered + " answered so far.)</p>") +
    "</div>";
  html += '<h2 class="mt2">Mastery by subject</h2><div class="card">' +
    rows.slice().sort(function (a, b) { return b.mastery - a.mastery; }).map(function (r) {
      return '<div class="statrow"><span class="small">' + esc(r.subject) + '</span><span class="small dim num">' +
        r.mastery + "% mastery · " + (r.acc == null ? "no answers yet" : Math.round(r.acc * 100) + "% of " + r.answered) +
        " · " + r.mistakes + " mistakes</span></div>" +
        '<div class="progress" style="margin:.25rem 0 .625rem"><div style="width:' + r.mastery + '%"></div></div>';
    }).join("") +
    '<p class="small dim" style="line-height:1.6">Mastery blends accuracy, recent form and coverage of the bank. It is a study gauge, not a grade.</p></div>';
  html += '<h2 class="mt2">Accuracy heatmap</h2><div class="bf-heat">' +
    rows.map(function (r) {
      return '<div class="bf-heatcell" style="background:' + bfHeatColor(r.acc) + '"><strong>' + esc(r.subject) +
        "</strong><span>" + (r.acc == null ? "—" : Math.round(r.acc * 100) + "%") + "</span><span class=\"dim\">" +
        r.correct + "/" + r.answered + "</span></div>";
    }).join("") + "</div>";
  var timed = rows.filter(function (r) { return r.avgSec != null; });
  html += '<h2 class="mt2">Time analytics</h2><div class="card">' +
    (timed.length ? timed.slice().sort(function (a, b) { return b.avgSec - a.avgSec; }).map(function (r) {
      return '<div class="statrow"><span class="small">' + esc(r.subject) + '</span><span class="small dim num">avg ' +
        fmtClock(r.avgSec) + "/question" + (r.avgSec > 120 ? " · over 2:00 pace" : "") + "</span></div>";
    }).join("") : '<p class="small dim" style="margin:0">Answer timed Multiple Choice questions and your pace appears here. Exam pace is about 2:00 per question.</p>') +
    "</div>";
  var slow = x.hist.filter(function (h) { return h.sec; }).slice().sort(function (a, b) { return b.sec - a.sec; }).slice(0, 10);
  html += '<h2 class="mt2">Slow list — your 10 slowest questions</h2><div class="card">' +
    (slow.length ? slow.map(function (h) {
      var q = QBYID[h.id];
      return '<div class="statrow"><span class="small" style="min-width:0">' + esc(h.subj) + " · " +
        esc(q ? bfSnippet(q.stem, 70) : h.id) + '</span><span class="small dim num">' + fmtClock(h.sec) +
        (h.ok ? " · correct" : " · wrong") + "</span></div>";
    }).join("") : '<p class="small dim" style="margin:0">No timed answers recorded yet.</p>') + "</div>";
  html += '<h2 class="mt2">Trap report</h2><div class="card">' +
    (trap.wrong ? trap.cats.map(function (c) {
      return '<div class="statrow"><span class="small">' + esc(c[0]) + '</span><span class="small gold num">' + c[1] + "</span></div>";
    }).join("") + '<p class="small dim" style="line-height:1.6">From ' + trap.wrong + " recorded wrong answers. Fix the biggest row first.</p>"
      : '<p class="small dim" style="margin:0">No wrong answers recorded yet — the trap report builds itself from your misses.</p>') +
    "</div>";
  html += '<button type="button" class="goldbtn full mt" data-act="bfScreen" data-screen="patterns">Wrong-Answer Patterns — trap / topic / subject report</button>';
  html += '<h2 class="mt2">Confidence calibration</h2><div class="card">' +
    trap.confRows.map(function (r) {
      return '<div class="statrow"><span class="small">Confidence: ' + r.conf + '</span><span class="small dim num">' +
        (r.n ? r.acc + "% correct of " + r.n : "not used yet") + "</span></div>";
    }).join("") +
    '<p class="small dim" style="line-height:1.6">Rate confidence before checking. High confidence should mean high accuracy; if it does not, slow down on those subjects.</p></div>';
  var weak = bfWeakSubjects().slice(0, 3);
  if (weak.length) html += '<button type="button" class="goldbtn full mt" data-act="bfStart" data-kind="weak">Drill weakest: ' +
    esc(weak.map(function (r) { return r.subject; }).join(" + ")) + "</button>";
  return html;
}
/* ---- rule library / search ---- */
function bfRuleEntries() {
  var out = [];
  Object.keys(FRCP_NAMES).forEach(function (n) { out.push(["FRCP Rule " + n + " — " + FRCP_NAMES[n], "Civil Procedure"]); });
  Object.keys(FRE_NAMES).forEach(function (n) { out.push(["FRE Rule " + n + " — " + FRE_NAMES[n], "Evidence"]); });
  Object.keys(CPLR_SEC).forEach(function (n) {
    var label = String(n).indexOf(".1") > 0 ? String(n).replace(".1", "-a") : n;
    out.push(["CPLR " + label + " — " + CPLR_SEC[n], "New York Civil Practice"]);
  });
  Object.keys(CPLR_ART).forEach(function (n) { out.push(["CPLR Article " + n + " — " + CPLR_ART[n], "New York Civil Practice"]); });
  Object.keys(UCC_ART).forEach(function (n) {
    var label = n === "2.5" ? "2A" : n === "4.5" ? "4A" : n;
    out.push(["UCC Article " + label + " — " + UCC_ART[n], "Contracts / Secured Transactions"]);
  });
  Object.keys(PENAL_ART).forEach(function (n) { out.push(["Penal Law Article " + n + " — " + PENAL_ART[n], "New York Criminal Law"]); });
  return out;
}
function bfRenderRules() {
  var term = (S.term || "").trim().toLowerCase();
  var entries = bfRuleEntries().filter(function (e) {
    return !term || (e[0] + " " + e[1]).toLowerCase().indexOf(term) >= 0;
  });
  var cards = term ? CARDS.filter(function (c) {
    return (c.subject + " " + c.topic + " " + c.front + " " + c.back).toLowerCase().indexOf(term) >= 0;
  }).slice(0, 30) : [];
  var html = backHead("Rule Library") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Rule search across the Federal Rules of Civil Procedure, Federal Rules of Evidence, CPLR, UCC and Penal Law — always number + name — plus matching flashcards.</p>' +
    '<label class="lbl small" for="bf-rule-search">Search rules</label>' +
    '<input id="bf-rule-search" class="field mb" placeholder="e.g. hearsay, CPLR 3212, Rule 56, disclosure…" data-bind="bfRule" value="' + esc(S.term || "") + '" />' +
    '<p class="small dim">' + entries.length + " rules" + (term ? " · " + cards.length + " matching cards shown" : "") + '</p><div class="stack">';
  entries.slice(0, 200).forEach(function (e) {
    html += '<div class="card" style="padding:.875rem"><p style="margin:0;font-weight:600;line-height:1.5">' + esc(e[0]) +
      '</p><p class="small dim" style="margin:.25rem 0 0">' + esc(e[1]) + "</p></div>";
  });
  html += "</div>";
  if (cards.length) {
    html += '<h2 class="mt2">Matching flashcards</h2><div class="stack">' + cards.map(function (c) {
      return bfRow("bfOpenCard", cardTitle(c) + " — " + c.subject, numFirst(c.front), "", ' data-id="' + esc(c.id) + '"');
    }).join("") + "</div>";
  }
  return html;
}
/* ---- cases / glossary / diagrams / mnemonics / youtube / modules ---- */
function bfRenderCases() {
  var cases = bfCases();
  var stubNote = cases[0] && cases[0].stub
    ? "Holding + trap stubs built in; substance chunks (bf-sub1.js) replace these with full briefs when the shell loads them."
    : "Full own-words briefs: facts, issue, rule, holding and bar trap. BarForge-created — verify citations before citing in practice.";
  return backHead("Case Briefs") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + cases.length + " cases. " + stubNote +
    ' Each brief links to matching questions and cards.</p><div class="stack">' +
    cases.map(function (c, i) {
      return bfRow("bfCase", c.name, c.subject + " — " + c.rule, "", ' data-i="' + i + '"');
    }).join("") + "</div>";
}
function bfRenderCaseDetail() {
  var c = bfCases()[S.caseIdx];
  if (!c) return bfRenderCases();
  var first = c.name.split(" v.")[0].split(" ").pop();
  var qs = QUESTIONS.filter(function (q) { return (q.stem + q.explanation).indexOf(first) >= 0; }).slice(0, 10);
  var cards = CARDS.filter(function (k) { return (k.front + k.back + k.topic).indexOf(first) >= 0; }).slice(0, 10);
  var html = backHead(c.name) +
    '<div class="meta"><span class="badge">BarForge brief</span><span class="small dim">' + esc(c.subject) + "</span></div>" +
    '<div class="card">' +
    (c.facts ? '<h2>Facts</h2><p style="line-height:1.7;margin:0">' + esc(c.facts) + "</p>" : "") +
    (c.issue ? '<h2 class="mt">Issue</h2><p style="line-height:1.7;margin:0">' + esc(c.issue) + "</p>" : "") +
    '<h2 class="mt">Rule</h2><p style="line-height:1.7;margin:0">' + esc(c.rule) + "</p>" +
    (c.holding ? '<h2 class="mt">Holding</h2><p style="line-height:1.7;margin:0">' + esc(c.holding) + "</p>" : "") +
    (c.label ? '<p class="small dim" style="line-height:1.6;margin-top:.75rem">' + esc(c.label) + "</p>" : "") +
    (c.full ? '<p class="preline" style="line-height:1.7">' + esc(c.full) + "</p>" : "") +
    '<p class="small" style="line-height:1.65;margin-top:.75rem"><strong class="gold">Exam trap:</strong> ' + esc(c.trap) + "</p>" +
    '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="bfHearText" data-text="' + esc(c.name + ". " + c.rule + " " + c.trap) + '">🔊 Hear brief</button>' +
    '<button type="button" class="ghostbtn" data-act="bfStart" data-kind="caseCards">Case flashcards</button></div></div>';
  if (qs.length) html += '<h2 class="mt2">Linked questions (' + qs.length + ')</h2><div class="stack">' +
    qs.map(function (q) { return bfRow("browseOpen", q.subject, bfSnippet(q.stem, 120), "", ' data-id="' + esc(q.id) + '"'); }).join("") + "</div>";
  if (cards.length) html += '<h2 class="mt2">Linked cards (' + cards.length + ')</h2><div class="stack">' +
    cards.map(function (k) { return bfRow("bfOpenCard", k.topic, k.front, "", ' data-id="' + esc(k.id) + '"'); }).join("") + "</div>";
  if (!qs.length && !cards.length) html += '<p class="small dim mt">No bank items mention ' + esc(first) + " by name yet — use Search Everything for the underlying rule.</p>";
  return html;
}
function bfRenderGlossary() {
  var term = (S.term || "").trim().toLowerCase();
  var rows = bfGlossaryAll().filter(function (g) { return !term || (g[0] + " " + g[1]).toLowerCase().indexOf(term) >= 0; });
  return backHead("Glossary") +
    '<label class="lbl small" for="bf-gloss-search">Search terms</label>' +
    '<input id="bf-gloss-search" class="field mb" placeholder="Search glossary…" data-bind="bfGloss" value="' + esc(S.term || "") + '" />' +
    '<div class="stack">' + rows.map(function (g) {
      return '<div class="card" style="padding:.875rem"><p style="margin:0;font-weight:600">' + esc(g[0]) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(g[1]) + "</p></div>";
    }).join("") + "</div>" +
    (rows.length ? "" : '<p class="small dim mt">No term matches that search.</p>');
}
function bfFlow(title, steps) {
  return '<div class="card mb"><h2>' + esc(title) + '</h2><div class="bf-flow">' +
    steps.map(function (s, i) {
      return (i ? '<div class="bf-arrow" aria-hidden="true">↓</div>' : "") +
        '<div class="bf-step">' + esc(s) + "</div>";
    }).join("") + "</div></div>";
}
function bfRenderDiagrams() {
  return backHead("Diagrams") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Decision flowcharts. Read top to bottom; every rule is shown with its name.</p>' +
    bfFlow("Personal jurisdiction", ["Statutory basis? CPLR 302 — Long-Arm Jurisdiction (New York) or a federal service rule",
      "Purposeful availment: defendant directed activity at the forum",
      "Relatedness: claim arises out of or relates to those contacts (specific) — or defendant is at home (general)",
      "Reasonableness: burden, forum interest, plaintiff interest, interstate judicial system, social policies",
      "Notice: service reasonably calculated to apprise — CPLR 308 — Personal Service upon a Natural Person"]) +
    bfFlow("Hearsay", ["Out-of-court statement offered for the truth of the matter asserted?",
      "No → not hearsay (effect on listener, verbal act, impeachment only)",
      "Exclusion? FRE Rule 801 — Definitions (opposing-party statement, prior statement by testifying witness)",
      "Exception? FRE Rule 803 — Hearsay Exceptions; Availability of Declarant Immaterial / FRE Rule 804 — Hearsay Exceptions; Declarant Unavailable",
      "Still exclude under FRE Rule 403 — Excluding Relevant Evidence for Prejudice, Confusion, Waste of Time, or Other Reasons if prejudice substantially outweighs probative value"]) +
    bfFlow("Negligence", ["Duty: foreseeable plaintiff, foreseeable risk (Palsgraf zone of danger)",
      "Breach: reasonable-person standard; statute may set it (negligence per se)",
      "Actual cause: but-for, or substantial factor with multiple causes",
      "Proximate cause: harm within the scope of the risk; intervening acts",
      "Damages: actual loss required; New York applies CPLR 1411 — Pure Comparative Negligence"]) +
    bfFlow("Contract formation", ["Goods? UCC Article 2 — Sales. Services/land? Common law.",
      "Offer: definite terms + intent to be bound; ads are usually invitations",
      "Acceptance: mirror image at common law; UCC Article 2 — Sales battle of the forms for merchants",
      "Consideration: bargained-for exchange; past consideration fails",
      "Defenses: Statute of Frauds, incapacity, duress, mistake, unconscionability"]) +
    bfFlow("Erie analysis", ["Diversity case in federal court?",
      "Federal Rule on point and valid? FRCP controls (Hanna v. Plumer)",
      "No rule: would ignoring state law be outcome-determinative?",
      "Twin aims: discourage forum shopping; avoid inequitable administration",
      "Countervailing federal interest strong enough? Apply federal practice"]) +
    ((bfSub().diagrams || []).length
      ? '<h2 class="mt2">Substance diagrams (' + bfSub().diagrams.length + ')</h2>' +
        bfSub().diagrams.map(function (d) {
          return bfFlow(d.title + " — " + d.subject, d.nodes);
        }).join("")
      : "");
}
function bfRenderMnemonics() {
  return backHead("Mnemonics") + '<div class="stack">' +
    bfMnemonicsAll().map(function (m) {
      return '<div class="card" style="padding:.875rem"><p style="margin:0;font-weight:600">' + esc(m[0]) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(m[1]) + "</p></div>";
    }).join("") + "</div>";
}
function bfRenderYoutube() {
  var html = backHead("YouTube by Topic") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Each link opens a YouTube search for that topic in a new tab. BarForge does not endorse any channel — pick lectures from law schools and bar-review teachers you trust.</p>';
  SUBJECTS.forEach(function (s) {
    html += '<h2 class="mt2">' + esc(s) + '</h2><div class="stack">' +
      (BF_YT_TOPICS[s] || []).map(function (t) {
        var url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(t + " bar exam lecture");
        return '<a class="rowbtn" href="' + url + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">' +
          '<span class="grow"><span class="t">' + esc(t) + '</span><span class="s">YouTube search · ' + esc(s) + '</span></span><span class="chev" aria-hidden="true">↗</span></a>';
      }).join("") + "</div>";
  });
  return html;
}
function bfRenderModule(kind) {
  var isMpre = kind === "mpre";
  var rows = isMpre ? BF_MPRE : BF_NYLE;
  var cards = CARDS.filter(function (c) {
    return isMpre ? c.subject === "PR & NYLE"
      : /CPLR|New York|NYLE|Penal Law/.test(c.subject + " " + c.topic + " " + c.front);
  });
  return backHead(isMpre ? "MPRE Module" : "NYLE / New York Distinctions") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">BarForge-created study summaries — not official MPRE or NYLE material, and never presented as official. ' +
    (isMpre ? "Professional responsibility rules are shown with number + name." : "New York rules are shown with number + name.") +
    '</p><div class="stack">' +
    rows.map(function (r) {
      return '<div class="card" style="padding:.875rem"><p style="margin:0;font-weight:600;line-height:1.5">' + esc(r[0]) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(r[1]) + "</p></div>";
    }).join("") + "</div>" +
    '<button type="button" class="goldbtn full mt" data-act="bfStart" data-kind="' + (isMpre ? "mpreCards" : "cplrCards") +
    '">' + (isMpre ? "Drill PR & NYLE flashcards (" + cards.length + ")" : "Drill CPLR / New York cards (" + cards.length + ")") + "</button>" +
    (isMpre ? "" : '<button type="button" class="ghostbtn full mt" data-act="bfToggle" data-key="nyOnly">New York-Only questions: ' +
      (bfX().settings.nyOnly ? "ON" : "OFF") + "</button>");
}

/* ---- search everything / saved ---- */
function bfSearchAll(term) {
  term = String(term || "").trim().toLowerCase();
  if (term.length < 2) return [];
  var out = [];
  function hit(text) { return text.toLowerCase().indexOf(term) >= 0; }
  QUESTIONS.forEach(function (q) {
    if (out.length < 80 && hit(q.subject + " " + q.stem + " " + q.explanation)) out.push({ kind: "q", id: q.id, title: q.subject + " question", sub: bfSnippet(q.stem, 130) });
  });
  CARDS.forEach(function (c) {
    if (out.length < 100 && hit(c.subject + " " + c.topic + " " + c.front + " " + c.back)) out.push({ kind: "c", id: c.id, title: c.topic + " card", sub: bfSnippet(c.front, 130) });
  });
  ESSAYS.forEach(function (e) {
    if (out.length < 110 && hit(e.subject + " " + e.text + " " + e.asked.join(" "))) out.push({ kind: "e", id: e.id, title: e.exam + " Essay " + e.number + " · " + e.subject, sub: bfSnippet(e.text, 130) });
  });
  PODCASTS.forEach(function (p, i) {
    if (out.length < 120 && hit(p.series + " " + p.title + " " + p.topics + " " + p.script.slice(0, 2000))) out.push({ kind: "p", id: String(i), title: p.title, sub: p.series + " · " + p.subject });
  });
  bfCases().forEach(function (c, i) {
    if (hit(c.name + " " + c.rule + " " + c.trap)) out.push({ kind: "case", id: String(i), title: c.name, sub: bfSnippet(c.rule, 130) });
  });
  BF_GLOSSARY.forEach(function (g) {
    if (hit(g[0] + " " + g[1])) out.push({ kind: "gloss", id: g[0], title: g[0] + " (glossary)", sub: bfSnippet(g[1], 130) });
  });
  bfRuleEntries().forEach(function (e) {
    if (hit(e[0] + " " + e[1])) out.push({ kind: "rule", id: e[0], title: e[0], sub: e[1] });
  });
  var sub = bfSub();
  (sub.blackletter || []).forEach(function (r) {
    if (out.length < 140 && hit(r.subject + " " + r.section + " " + r.rule + " " + r.trap))
      out.push({ kind: "blackletter", id: r.id, title: r.subject + " · " + r.section, sub: bfSnippet(r.rule, 130) });
  });
  (sub.nyDistinctions || []).forEach(function (r) {
    if (hit(r.subject + " " + (r.title || "") + " " + (r.distinction || "") + " " + (r.nyRule || "") + " " + (r.federalOrGeneral || "") + " " + r.trap + " " + (r.example || "")))
      out.push({ kind: "nydist", id: r.id, title: "NY distinction · " + r.subject + (r.title ? " · " + r.title : ""), sub: bfSnippet(r.nyRule || r.distinction || "", 130) });
  });
  (sub.traps || []).forEach(function (r) {
    if (hit(r.subject + " " + r.trap))
      out.push({ kind: "traps", id: r.id, title: "Trap · " + r.subject, sub: bfSnippet(r.trap, 130) });
  });
  bfLectures().forEach(function (l, i) {
    if (hit(l.series + " " + l.title + " " + l.subject + " " + (l.simplified && l.simplified.summary || "")))
      out.push({ kind: "lecture", id: String(i), title: l.title, sub: l.series + " · " + l.subject });
  });
  (sub.outlines || []).forEach(function (o) {
    o.sections.forEach(function (sec) {
      if (hit(o.subject + " " + sec.section))
        out.push({ kind: "outline", id: o.subject, title: o.subject + " outline · " + sec.section, sub: sec.rules.length + " rules with traps" });
    });
  });
  var hlHits = bfHlEntries().filter(function (e) {
    return hit(e.front + " " + e.back + " " + e.note + " " + (e.tags || []).join(" ") + " " +
      e.subject + " " + e.topic + " " + e.source.label);
  }).map(function (e) {
    return { kind: "hl", id: e.id, title: "🖍 Highlight · " + bfHlSectionLabel(e.section) +
      (e.subject ? " · " + e.subject : ""), sub: bfSnippet(e.back, 130) };
  });
  return hlHits.concat(out).slice(0, 80);
}
function bfRenderSearchAll() {
  var results = bfSearchAll(S.term || "");
  return backHead("Search Everything") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Questions, flashcards, essays, podcasts, case briefs, glossary, rules and your highlights — one search.</p>' +
    '<label class="lbl small" for="bf-search-all">Search</label>' +
    '<input id="bf-search-all" class="field mb" placeholder="e.g. hearsay, Erie, CPLR 3212, battery…" data-bind="bfSearch" value="' + esc(S.term || "") + '" />' +
    ((S.term || "").trim().length < 2
      ? '<p class="small dim">Type at least 2 characters.</p>'
      : '<p class="small dim">' + results.length + ' results' + (results.length >= 80 ? " (first 80 — narrow the search)" : "") + '</p><div class="stack">' +
        results.map(function (r) {
          return bfRow("bfSearchOpen", r.title, r.sub, "", ' data-kind="' + r.kind + '" data-id="' + esc(r.id) + '"');
        }).join("") + "</div>" +
        (results.length ? "" : '<p class="small dim mt">Nothing matches. Try a rule name, a case name, or a subject word.</p>'));
}
function bfRenderSaved() {
  var x = bfX();
  function qRow(id, tag) {
    var q = QBYID[id];
    return q ? bfRow("browseOpen", tag + " · " + q.subject, bfSnippet(q.stem, 130), "", ' data-id="' + esc(id) + '"') : "";
  }
  var noteKeys = Object.keys(x.notes).filter(function (k) { return x.notes[k]; });
  var hlKeys = Object.keys(x.highlights).filter(function (k) { return x.highlights[k] && x.highlights[k].length; });
  var html = backHead("Bookmarks, Flags & Notes") +
    '<div class="grid2 mb"><button type="button" class="goldbtn" data-act="bfStart" data-kind="savedQuiz"' +
    (x.flags.length + x.bookmarks.length ? "" : " disabled") + '>Quiz flags + bookmarks</button>' +
    '<button type="button" class="ghostbtn" data-act="bfClearSaved">Clear flags</button></div>';
  html += '<h2>Bookmarks (' + x.bookmarks.length + ')</h2><div class="stack mb">' +
    (x.bookmarks.map(function (id) { return qRow(id, "🔖"); }).join("") || '<p class="small dim">Bookmark any question with the 🔖 button while practicing.</p>') + "</div>";
  html += '<h2>Flags (' + x.flags.length + ')</h2><div class="stack mb">' +
    (x.flags.map(function (id) { return qRow(id, "⚑"); }).join("") || '<p class="small dim">Flag questions to revisit with the ⚑ button.</p>') + "</div>";
  html += '<h2>Notes & voice notes (' + noteKeys.length + ')</h2><div class="stack mb">' +
    (noteKeys.map(function (k) {
      return '<div class="card" style="padding:.875rem"><p class="small dim" style="margin:0">' + esc(k) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(x.notes[k]) + "</p></div>";
    }).join("") || '<p class="small dim">Add a note or voice note from any question, essay or podcast.</p>') + "</div>";
  html += '<h2>Highlights (' + hlKeys.length + ')</h2><div class="stack">' +
    (hlKeys.map(function (k) {
      return '<div class="card" style="padding:.875rem"><p class="small dim" style="margin:0">' + esc(k) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' +
        x.highlights[k].map(function (h) { return "<mark>" + esc(h) + "</mark>"; }).join(" · ") + "</p></div>";
    }).join("") || '<p class="small dim">Select any text anywhere in the app and tap 🖍 Highlight → Card; highlights stay marked in the text when you return and collect in the Notebook.</p>') + "</div>";
  return html;
}
/* ---- simulator / 1-minute drill / issue spotting ---- */
function bfRenderSimulator() {
  var x = bfX();
  return backHead("NextGen Simulator") +
    '<div class="card"><p style="margin:0;line-height:1.7">One mixed set under one clock: single-answer and select-two multiple-choice questions across all nine subjects (writing tasks live in Essays), ' +
    'the way NextGen mixes formats. <strong class="gold">Simulator-lite:</strong> the official exam also includes integrated question sets and performance tasks — ' +
    'use Performance Tasks in Write and the official NCBE sample links in Essays for those. This is BarForge practice, not the official exam.</p>' +
    (x.sim.last ? '<p class="small dim">Last simulator: ' + esc(x.sim.last) + "</p>" : "") +
    '<div class="stack mt">' +
    [15, 30, 50].map(function (n) {
      return '<button type="button" class="rowbtn" data-act="bfStart" data-kind="sim" data-n="' + n +
        '"><span class="grow"><span class="t">' + n + '-question simulator</span><span class="s">' +
        fmtClock(n * 120) + " total · mixed formats · score + predictor at the end</span></span><span class=\"chev\">›</span></button>";
    }).join("") + "</div></div>";
}
function bfRenderDrill() {
  if (S.done) {
    return backHead("1-Minute Drill") + '<div class="card center"><p class="gold num" style="font-size:2rem;font-weight:700;margin:0">' +
      S.score + " / " + S.answered + '</p><p class="dim">correct in 60 seconds' +
      (S.answered ? " · " + Math.round(S.score / S.answered * 100) + "%" : "") + '</p>' +
      '<div class="grid2"><button type="button" class="goldbtn" data-act="bfStart" data-kind="drill">Again</button>' +
      '<button type="button" class="ghostbtn" data-act="home">Home</button></div></div>';
  }
  var q = S.questions[S.index];
  if (!q) return bfRenderDrillDone();
  return backHead("1-Minute Drill", '<span class="timerpill" id="bf-drill-timer">' + fmtClock(Math.max(0, Math.ceil((S.endsAt - Date.now()) / 1000))) + "</span>") +
    '<div class="card">' + qMeta(q) + stemHtml(q.stem) +
    '<p class="prompt">Tap the correct answer — instant feedback, next question immediately.</p><div class="stack">' +
    q.options.map(function (opt, i) {
      return '<button type="button" class="opt" data-act="bfDrillOpt" data-i="' + i + '"><span class="letter">' +
        LETTERS[i] + "</span><span>" + esc(opt) + "</span></button>";
    }).join("") + "</div>" +
    (S.feedback ? '<p class="verdict ' + (S.feedbackOk ? "ok" : "bad") + '" role="status">' + esc(S.feedback) + "</p>" : "") +
    '<p class="small dim num">' + S.score + " correct · " + S.answered + " answered</p></div>";
}
function bfRenderDrillDone() { S.done = true; return bfRenderDrill(); }
function bfIssueGrade(essay, text) {
  var said = String(text || "").toLowerCase();
  var analysis = typeof bfEssayAnalysis === "function" ? bfEssayAnalysis(essay.id) : null;
  var asked = essay.asked.slice();
  if (analysis && analysis.keywordIssues) {
    analysis.keywordIssues.forEach(function (k) { if (asked.join(" ").toLowerCase().indexOf(k.toLowerCase()) < 0) asked.push("Keyword issue: " + k); });
  }
  var rows = asked.map(function (a) {
    var terms = keyTerms(a + " " + essay.subject);
    var hits = terms.filter(function (t) { return said.indexOf(t) >= 0; });
    return { asked: a, hit: hits.length, total: terms.length, found: terms.length && hits.length >= Math.max(1, Math.ceil(terms.length / 3)) };
  });
  var found = rows.filter(function (r) { return r.found; }).length;
  return { rows: rows, found: found, total: rows.length };
}
function bfRenderIssue() {
  var e = S.essay;
  if (!e) return backHead("Issue-Spotting Drill") + '<div class="card center"><p class="dim">No essays loaded.</p></div>';
  var html = backHead("Issue-Spotting Drill") +
    '<div class="meta">' + officialBadge() + '<span class="small dim">' + esc(e.exam) + " · Essay " + e.number + " · " + esc(e.subject) + "</span></div>" +
    '<div class="card"><p class="preline" style="margin:0">' + esc(e.text) + "</p></div>" +
    '<label class="lbl mt" for="bf-issue-text" style="margin-top:1.25rem">List every issue you spot — one per line, rule names included</label>' +
    '<textarea id="bf-issue-text" class="field" rows="8" placeholder="e.g. Personal jurisdiction — CPLR 302 — Long-Arm Jurisdiction…" data-bind="bfIssue">' + esc(S.issueText || "") + "</textarea>" +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="bfIssueGrade">Grade my issues</button>' +
    '<button type="button" class="ghostbtn" data-act="bfStart" data-kind="issue">New fact pattern</button></div>';
  if (S.issueResult) {
    var r = S.issueResult;
    html += '<div class="expl mt"><h3>You spotted ' + r.found + " of " + r.total + ' asked issues (keyword check)</h3>' +
      r.rows.map(function (row) {
        return '<p class="small" style="line-height:1.65">' + (row.found ? "✓ " : "✗ Missed: ") + esc(row.asked) + "</p>";
      }).join("") +
      '<p class="small dim">Keyword grading is approximate — judge substance yourself against the sample answers in Essays.</p></div>';
  }
  return html;
}
/* ---- IRAC / performance tasks / teach-back ---- */
function bfWordCount(t) { return String(t || "").trim() ? String(t).trim().split(/\s+/).length : 0; }
function bfRenderIrac() {
  var d = bfX().irac || {};
  function field(id, label, hint, val) {
    return '<label class="lbl mt" for="' + id + '">' + label + '</label>' +
      '<textarea id="' + id + '" class="field" rows="4" placeholder="' + esc(hint) + '" data-bind="' + id + '">' + esc(val || "") + "</textarea>";
  }
  var total = bfWordCount(d.i) + bfWordCount(d.r) + bfWordCount(d.a) + bfWordCount(d.c);
  return backHead("IRAC Builder") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Build one issue at a time. Rule statements always carry number + name (e.g. Rule 56 — Summary Judgment; CPLR 3212 — Summary Judgment). Draft saves on this device.</p>' +
    field("bfIracI", "I — Issue", "Whether … under [rule number + name] …", d.i) +
    field("bfIracR", "R — Rule", "State the black-letter rule, elements and the New York distinction if any…", d.r) +
    field("bfIracA", "A — Application", "Apply each element to these facts; argue both sides…", d.a) +
    field("bfIracC", "C — Conclusion", "Therefore … because …", d.c) +
    '<p class="small dim num mt">' + total + ' words</p>' +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="bfIracCopy">Copy IRAC</button>' +
    '<button type="button" class="ghostbtn" data-act="bfIracClear">Clear</button></div>' +
    (S.msg ? '<p class="small gold mt">' + esc(S.msg) + "</p>" : "") +
    '<div class="card mt"><h2>Self-grade rubric</h2>' +
    ["Issue spotted and framed with the governing rule (number + name)",
     "Rule complete: elements, exceptions, New York distinction",
     "Application uses the actual facts, both sides argued",
     "Conclusion follows and answers the question asked",
     "Headings and short paragraphs; no wasted introduction"].map(function (r, i) {
      var on = d["rub" + i];
      return '<button type="button" class="rowbtn" data-act="bfIracRub" data-i="' + i + '" aria-pressed="' + !!on +
        '"><span class="grow"><span class="t" style="font-weight:500">' + (on ? "☑ " : "☐ ") + esc(r) + "</span></span></button>";
    }).join("") + "</div>";
}
function bfRenderPt() {
  if (S.ptIdx == null) {
    return backHead("Performance Tasks") + officialLinkCards() +
      '<h2>BarForge-created performance tasks</h2><p class="small dim" style="line-height:1.6">Created practice with file and library — labeled BarForge, never official. Timed writing with a self-grade rubric.</p><div class="stack">' +
      bfPtAll().map(function (p, i) {
        return bfRow("bfPt", p[0], bfSnippet(p[1], 130), "", ' data-i="' + i + '"');
      }).join("") + "</div>";
  }
  var p = bfPtAll()[S.ptIdx], draft = bfX().ptDrafts[S.ptIdx] || "";
  return backHead(p[0]) +
    '<div class="meta"><span class="badge">BarForge-created</span></div>' +
    '<div class="card"><p class="preline" style="margin:0;line-height:1.7">' + esc(p[1]) + "</p></div>" +
    '<p class="small dim num mt" id="bf-pt-timer">' + (S.ptEndsAt ? "Time left " + fmtClock(Math.max(0, Math.ceil((S.ptEndsAt - Date.now()) / 1000))) : "Timer not started") + "</p>" +
    '<div class="grid3"><button type="button" class="ghostbtn" data-act="bfPtTimer" data-min="45">45:00</button>' +
    '<button type="button" class="ghostbtn" data-act="bfPtTimer" data-min="60">60:00</button>' +
    '<button type="button" class="ghostbtn" data-act="bfPtTimer" data-min="0">Stop</button></div>' +
    '<label class="lbl mt" for="bf-pt-draft">Your work product</label>' +
    '<textarea id="bf-pt-draft" class="field" rows="12" placeholder="Write here — saves automatically…" data-bind="bfPtDraft">' + esc(draft) + "</textarea>" +
    '<p class="small dim num">' + bfWordCount(draft) + ' words</p>' +
    '<div class="card mt"><h2>Self-grade rubric (1–6)</h2><div class="grid3">' +
    [1, 2, 3, 4, 5, 6].map(function (n) {
      var on = bfX().essayGrades["pt-" + S.ptIdx] === n;
      return '<button type="button" class="ghostbtn" data-act="bfPtGrade" data-n="' + n + '" aria-pressed="' + on + '"' +
        (on ? ' style="outline:2px solid #e8cd6a"' : "") + ">" + n + "</button>";
    }).join("") + '</div><p class="small dim" style="line-height:1.6">Grade: task followed, law from the library applied to file facts, organization a supervisor could use, no invented law.</p></div>';
}
function bfRenderTeach() {
  var card = S.card;
  if (!card) return backHead("Teach-Back Recording") + '<div class="card center"><p class="dim">No cards loaded.</p></div>';
  var canRec = !!(window.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  return backHead("Teach-Back Recording") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Teach this rule out loud as if to a friend. Record, listen back, then score your explanation against the card. ' +
    (canRec ? "Recording stays in this session only — it is not saved or uploaded." : "This browser cannot record audio here; use voice-to-text or type your teach-back instead.") + "</p>" +
    '<div class="card"><p class="kicker">' + esc(card.subject) + " · " + esc(cardTitle(card)) + '</p>' +
    '<p style="font-size:1.125rem;line-height:1.65">' + esc(numFirst(card.front)) + "</p>" +
    '<div class="grid2 mt">' +
    (canRec ? '<button type="button" class="goldbtn" data-act="bfTeachRec">' + (S.recording ? "⏹ Stop recording" : "🎙 Record teach-back") + "</button>" : "") +
    '<button type="button" class="ghostbtn" data-act="bfTeachListen">' + (S.listening ? "Listening…" : "🎙 Voice-to-text") + "</button></div>" +
    (S.audioUrl ? '<audio controls style="width:100%;margin-top:.75rem" src="' + S.audioUrl + '"></audio>' : "") +
    '<label class="lbl mt" for="bf-teach-text">Your teach-back (transcript or typed)</label>' +
    '<textarea id="bf-teach-text" class="field" rows="6" placeholder="Explain the rule, an example, and the trap…" data-bind="bfTeachText">' + esc(S.teachText || "") + "</textarea>" +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="bfTeachGrade">Score my teach-back</button>' +
    '<button type="button" class="ghostbtn" data-act="bfStart" data-kind="teach">New card</button></div>' +
    '<button type="button" class="ghostbtn full mt" data-act="bfTeachSaveNote">Save teach-back to my notes</button>' +
    (S.teachSaved ? '<p class="small gold" role="status" style="margin:.5rem 0 0">Saved — find it in Bookmarks, Flags, Notes &amp; Highlights.</p>' : "") +
    (S.teachResult ? '<div class="expl mt"><h3>Teach-back score: ' + S.teachResult.pct + '% of key terms</h3>' +
      '<p class="small" style="line-height:1.65">Covered: ' + esc(S.teachResult.hit.join(", ") || "—") +
      '<br>Missing: ' + esc(S.teachResult.missing.join(", ") || "nothing — full coverage") + "</p>" +
      '<p class="small dim">Keyword scoring is approximate; the card back below is the standard.</p></div>' : "") +
    (S.teachResult ? '<div class="expl violet mt"><h3>The rule</h3>' +
      card.back.split("\n").map(function (l) { return '<p class="small" style="line-height:1.65;margin:0 0 .5rem">' + boldHtml(l) + "</p>"; }).join("") + "</div>" : "") +
    "</div>";
}

/* ---- tools screens ---- */
function bfPomoLeft() {
  var p = bfX().pomo;
  if (!p || !p.endsAt) return null;
  return Math.max(0, Math.ceil((p.endsAt - Date.now()) / 1000));
}
function bfRenderPomodoro() {
  var p = bfX().pomo, left = bfPomoLeft();
  return backHead("Pomodoro Timer") +
    '<div class="card center"><p class="gold num" id="bf-pomo-time" style="font-size:3rem;font-weight:700;margin:0">' +
    (left == null ? "25:00" : fmtClock(left)) + "</p>" +
    '<p class="dim">' + (p && p.label ? esc(p.label) : "Focus, then break. The timer keeps running while you study in the app and speaks when it finishes.") + "</p>" +
    '<div class="grid2 mt">' +
    '<button type="button" class="goldbtn" data-act="bfPomo" data-min="25" data-label="Focus 25">Focus 25:00</button>' +
    '<button type="button" class="ghostbtn" data-act="bfPomo" data-min="5" data-label="Break 5">Break 5:00</button>' +
    '<button type="button" class="goldbtn" data-act="bfPomo" data-min="50" data-label="Focus 50">Focus 50:00</button>' +
    '<button type="button" class="ghostbtn" data-act="bfPomo" data-min="10" data-label="Break 10">Break 10:00</button></div>' +
    '<button type="button" class="ghostbtn full mt" data-act="bfPomo" data-min="0">Stop timer</button></div>';
}
function bfRenderBackup() {
  var x = bfX();
  var hasBackup = false;
  try { hasBackup = !!window.localStorage.getItem(LS_KEY + "-backup"); } catch (err) {}
  return backHead("Auto Backup & Offline") +
    '<div class="card"><h2>Automatic backup</h2><p class="small" style="line-height:1.65;margin:0">' +
    "Every save also writes an on-device backup (at most every 30 seconds). " +
    (x.backupAt ? "Last backup: " + esc(x.backupAt.slice(0, 16).replace("T", " ")) + " UTC." : "No backup yet — answer a question and one is written.") +
    " A backup on the same phone does not survive losing the phone: also export a sync code.</p>" +
    '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="transfer">Sync code / export</button>' +
    '<button type="button" class="ghostbtn" data-act="bfRestoreBackup"' + (hasBackup ? "" : " disabled") + ">Restore backup</button></div>" +
    (S.msg ? '<p class="small gold mt">' + esc(S.msg) + "</p>" : "") + "</div>" +
    '<div class="card mt"><h2>Offline cache</h2><p class="small" style="line-height:1.65;margin:0">' +
    "Cache the app assets (questions, cards, essays, podcasts text, code) in the browser Cache Storage so a loaded shell can reopen them without a connection, where the browser and host allow it. " +
    "Honest limit: a fully cold offline launch depends on the host shell — the newer shell registers a service worker, the older progress shell relies on this cache. Keep the home-screen icon and test once in airplane mode.</p>" +
    '<button type="button" class="goldbtn full mt" data-act="bfCache">Cache app assets for offline</button>' +
    (S.cacheMsg ? '<p class="small gold mt">' + esc(S.cacheMsg) + "</p>" : "") + "</div>";
}
function bfRenderSettings() {
  var s = bfX().settings;
  function opt(act, val, label, cur) {
    return '<button type="button" class="ghostbtn" data-act="' + act + '" data-v="' + val + '" aria-pressed="' + (cur === val) + '"' +
      (cur === val ? ' style="outline:2px solid #e8cd6a"' : "") + ">" + label + "</button>";
  }
  return backHead("Display & Study Settings") +
    '<div class="card"><h2>Theme</h2><div class="grid3">' +
    opt("bfTheme", "dark", "Dark", s.theme) + opt("bfTheme", "light", "Light", s.theme) + opt("bfTheme", "sepia", "Sepia", s.theme) +
    '</div><h2 class="mt2">Font size</h2><div class="grid3">' +
    opt("bfFont", "s", "Small", s.font) + opt("bfFont", "m", "Medium", s.font) + opt("bfFont", "l", "Large", s.font) +
    '</div><div class="mt"><button type="button" class="ghostbtn full" data-act="bfFont" data-v="xl" aria-pressed="' + (s.font === "xl") + '"' +
    (s.font === "xl" ? ' style="outline:2px solid #e8cd6a"' : "") + ">Extra large</button></div>" +
    '<p class="small" style="line-height:1.7;margin-top:1rem">Preview: Rule 56 — Summary Judgment; CPLR 3212 — Summary Judgment. The trap is stating the rule too broadly.</p></div>' +
    '<div class="stack mt">' +
    bfRow("bfToggle", "New York-Only Mode: " + (s.nyOnly ? "ON" : "OFF"), "Filters Multiple Choice, Speak and Tests to New York-law questions", s.nyOnly ? "NY" : "", ' data-key="nyOnly"') +
    bfRow("bfToggle", "Second-Chance Mode: " + (s.secondChance ? "ON" : "OFF"), "First wrong pick gives a hint and one retry before it counts", "", ' data-key="secondChance"') +
    "</div>";
}
function bfRenderChecklists() {
  var x = bfX();
  function list(id, title, items) {
    var done = items.filter(function (_, i) { return x.checklists[id + "-" + i]; }).length;
    return '<h2 class="mt2">' + esc(title) + ' <span class="dim small">(' + done + "/" + items.length + ')</span></h2><div class="stack">' +
      items.map(function (item, i) {
        var on = !!x.checklists[id + "-" + i];
        return '<button type="button" class="rowbtn" data-act="bfCheck" data-list="' + id + '" data-i="' + i +
          '" aria-pressed="' + on + '"><span class="grow"><span class="t" style="font-weight:500">' +
          (on ? "☑ " : "☐ ") + esc(item) + "</span></span></button>";
      }).join("") + "</div>";
  }
  return backHead("Checklists") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Final-30 and exam-day checklists. Checkboxes save on this device. No daily plan, no calendar — work the list in any order.</p>' +
    list("final30", "Final 30 — last stretch", BF_FINAL30) +
    list("examday", "Exam day", BF_EXAMDAY);
}
function bfRenderShortcuts() {
  var rows = [
    ["1 – 6", "Pick answer A–F in Multiple Choice, Tests and 1-Minute Drill"],
    ["Shift + 1 – 6", "Strike / restore answer A–F (elimination mode)"],
    ["→ / ←", "Next question / previous question in Tests"],
    ["?", "Open this shortcuts screen"],
    ["Enter", "Check answer, then Next question"],
    ["F", "Flip flashcard"],
    ["K / J", "Know / Don't know on a flipped card"],
    ["B", "Bookmark current question"],
    ["G", "Toggle guess marker"],
    ["/", "Search Everything"],
    ["H", "Home (the 5 hubs)"],
    ["Esc", "Back"]
  ];
  return backHead("Keyboard Shortcuts") + '<div class="card">' +
    rows.map(function (r) {
      return '<div class="statrow"><span class="small"><strong class="gold">' + esc(r[0]) + '</strong></span><span class="small dim" style="text-align:right">' + esc(r[1]) + "</span></div>";
    }).join("") +
    '<p class="small dim" style="line-height:1.6">Shortcuts pause while you type in a text field.</p></div>';
}
function bfRenderEssayCompare() {
  var e = S.essay, draft = bfX().essayDrafts[e.id] || S.draft || "";
  var cmp = bfGradeText({ correct: [0], options: [e.a1] }, draft);
  var issues = bfIssueGrade(e, draft);
  return backHead("Essay Comparison") +
    '<div class="meta">' + officialBadge() + '<span class="small dim">' + esc(e.exam) + " · Essay " + e.number + " · " + esc(e.subject) + "</span></div>" +
    '<div class="card"><p style="margin:0;line-height:1.65">Your draft: <strong class="gold num">' + bfWordCount(draft) + " words</strong> · " +
    "keyword overlap with Sample Answer 1: <strong class=\"gold num\">" + cmp.pct + "%</strong> · " +
    "asked issues touched: <strong class=\"gold num\">" + issues.found + "/" + issues.total + "</strong></p>" +
    '<p class="small dim" style="line-height:1.6">Overlap is a rough signal, not a grade. Read both sample answers for substance.</p>' +
    bfEssayRubricPanelHtml(e, draft, true) +
    (cmp.missing.length ? '<p class="small" style="line-height:1.65"><strong class="gold">Sample-answer terms you did not use:</strong> ' +
      esc(cmp.missing.slice(0, 24).join(", ")) + "</p>" : "") + "</div>" +
    '<h2 class="mt2">Your draft</h2><div class="card"><p class="preline" style="margin:0;line-height:1.7">' +
    esc(draft || "(empty — write in Essays first)") + "</p></div>" +
    '<h2 class="mt2">Sample Answer 1 (official)</h2><div class="card"><p class="preline" style="margin:0;line-height:1.7">' + esc(e.a1) + "</p></div>" +
    '<h2 class="mt2">Sample Answer 2 (official)</h2><div class="card"><p class="preline" style="margin:0;line-height:1.7">' + esc(e.a2) + "</p></div>";
}

/* ---- dispatcher / back ---- */
function bfRender(screen) {
  switch (screen) {
    case "hub": return bfRenderHub(S.hub || "practice");
    case "analytics": return bfRenderAnalytics();
    case "top10": return bfRenderTop10();
    case "patterns": return bfRenderPatterns();
    case "audioCards": return bfRenderAudioCards();
    case "rules": return bfRenderRules();
    case "cases": return bfRenderCases();
    case "caseDetail": return bfRenderCaseDetail();
    case "glossary": return bfRenderGlossary();
    case "diagrams": return bfRenderDiagrams();
    case "mnemonics": return bfRenderMnemonics();
    case "youtube": return bfRenderYoutube();
    case "mpre": return bfRenderModule("mpre");
    case "nyle": return bfRenderModule("nyle");
    case "searchAll": return bfRenderSearchAll();
    case "saved": return bfRenderSaved();
    case "simulator": return bfRenderSimulator();
    case "drill": return bfRenderDrill();
    case "issue": return bfRenderIssue();
    case "irac": return bfRenderIrac();
    case "pt": return bfRenderPt();
    case "teach": return bfRenderTeach();
    case "pomodoro": return bfRenderPomodoro();
    case "backup": return bfRenderBackup();
    case "settings": return bfRenderSettings();
    case "checklists": return bfRenderChecklists();
    case "shortcuts": return bfRenderShortcuts();
    case "essayCompare": return bfRenderEssayCompare();
    case "outlines": return bfRenderOutlines();
    case "blackletter": return bfRenderBlackletter();
    case "nydist": return bfRenderNyDist();
    case "traps": return bfRenderTraps();
    case "subjChecklists": return bfRenderSubjChecklists();
    case "lectures": return bfRenderLectures();
    case "essayRubric": return bfRenderEssayRubric();
    case "bfMsg": return backHead(S.title || "BarForge") +
      '<div class="card center"><p style="line-height:1.65">' + esc(S.line || "") + '</p>' +
      '<button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
    default: return null;
  }
}
function bfBack() {
  if (S.screen === "hub") { bfHub = null; go({ screen: "home" }); return true; }
  if (S.screen === "caseDetail") { go({ screen: "cases" }); return true; }
  if (S.screen === "essayCompare") {
    go({ screen: "essayDetail", essay: S.essay, draft: bfX().essayDrafts[S.essay.id] || "", openAnswer: null, returnFilter: "All" });
    return true;
  }
  var hubScreens = ["quizSetup", "speakSetup", "cardsSetup", "testsSetup", "podcasts", "essays", "browse",
    "alarm", "transfer", "notebook", "mistakesEmpty", "analytics", "rules", "cases", "glossary", "diagrams",
    "mnemonics", "youtube", "mpre", "nyle", "searchAll", "saved", "simulator", "issue", "irac", "pt",
    "teach", "pomodoro", "backup", "settings", "checklists", "shortcuts", "bfMsg", "drill", "patterns", "audioCards", "top10",
    "outlines", "blackletter", "nydist", "traps", "subjChecklists", "lectures", "essayRubric"];
  if (bfHub && hubScreens.indexOf(S.screen) >= 0) {
    if (S.screen === "notebook") nbStopAudio();
    if (S.screen === "audioCards") bfAudioStop();
    go({ screen: "hub", hub: bfHub });
    return true;
  }
  return false;
}
/* ---- per-item toolbar: confidence, guess, bookmark, flag, notes ---- */
function bfItemKey() {
  if ((S.screen === "quiz" || S.screen === "speak") && S.questions && S.questions[S.index]) return "q:" + S.questions[S.index].id;
  if (S.screen === "test" && S.questions && S.questions[S.index]) return "q:" + S.questions[S.index].id;
  if (S.screen === "browseDetail" && S.question) return "q:" + S.question.id;
  if (S.screen === "cardsRun" && S.cards && S.cards[S.index]) return "c:" + S.cards[S.index].id;
  if (S.screen === "essayDetail" && S.essay) return "e:" + S.essay.id;
  if (S.screen === "podcastDetail" && S.episode) return "p:" + PODCASTS.indexOf(S.episode);
  return null;
}
function bfNotePanel(key) {
  if (!key || !S.bfNoteOpen) return "";
  var x = bfX();
  return '<div class="expl mt"><h3>Your note</h3>' +
    '<textarea class="field" rows="3" placeholder="Note for this item — saves automatically…" data-bind="bfNote">' +
    esc(x.notes[key] || "") + "</textarea>" +
    '<div class="grid2 mt"><button type="button" class="ghostbtn" data-act="bfVoiceNote">' +
    (S.bfListening ? "Listening…" : "🎙 Voice note") + "</button>" +
    '<button type="button" class="ghostbtn" data-act="bfHearNote">🔊 Hear note</button></div>' +
    '<label class="lbl small mt" for="bf-highlight-input">Highlight phrase (marked in the text)</label>' +
    '<div style="display:flex;gap:.5rem"><input id="bf-highlight-input" class="field" style="flex:1" placeholder="Exact phrase to highlight…" data-bind="bfHighlightText" value="' + esc(S.bfHighlightText || "") + '" />' +
    '<button type="button" class="goldbtn" data-act="bfAddHighlight">Add</button></div>' +
    ((x.highlights[key] || []).length ? '<p class="small mt">' + x.highlights[key].map(function (h) {
      return "<mark>" + esc(h) + "</mark>";
    }).join(" · ") + "</p>" : "") + "</div>";
}
function bfToolbar() {
  var key = bfItemKey();
  if (!key) return "";
  var x = bfX(), id = key.slice(2);
  var isQ = key.indexOf("q:") === 0;
  var html = '<div class="bf-toolbar" role="group" aria-label="Study tools">';
  if ((S.screen === "quiz" && S.phase === "answering") || (S.screen === "test" && !S.submitted)) {
    var curConf = S.screen === "test" ? ((S.confSet || {})[S.index] || null) : S.conf;
    html += '<span class="small dim">Confidence:</span>' +
      [["low", "Low"], ["med", "Med"], ["high", "High"]].map(function (c) {
        return '<button type="button" class="bf-tool' + (curConf === c[0] ? " on" : "") +
          '" data-act="bfConf" data-v="' + c[0] + '" aria-pressed="' + (curConf === c[0]) + '">' + c[1] + "</button>";
      }).join("");
  }
  if (S.screen === "quiz" || S.screen === "test") {
    var guessed = S.screen === "quiz" ? !!S.guess : !!(S.guessSet && S.guessSet[S.index]);
    html += '<button type="button" class="bf-tool' + (guessed ? " on" : "") + '" data-act="bfGuess" aria-pressed="' +
      guessed + '">🎲 Guess</button>';
  }
  if (isQ) {
    html += '<button type="button" class="bf-tool' + (x.bookmarks.indexOf(id) >= 0 ? " on" : "") +
      '" data-act="bfBookmark" aria-pressed="' + (x.bookmarks.indexOf(id) >= 0) + '">🔖 Bookmark</button>' +
      '<button type="button" class="bf-tool' + (x.flags.indexOf(id) >= 0 ? " on" : "") +
      '" data-act="bfFlagQ" aria-pressed="' + (x.flags.indexOf(id) >= 0) + '">⚑ Flag</button>';
  }
  html += '<button type="button" class="bf-tool' + (S.bfNoteOpen ? " on" : "") + '" data-act="bfNoteToggle">📝 Note</button>';
  var q = isQ ? QBYID[id] : null;
  if (q && ((S.screen === "quiz" && S.phase === "checked") || S.screen === "browseDetail" ||
      (S.screen === "speak" && S.result !== null))) {
    html += '<button type="button" class="bf-tool" data-act="bfHearExpl">🔊 Hear explanation</button>';
  }
  html += "</div>";
  if (S.secondHint) html += '<p class="small gold" role="status" style="line-height:1.6">' + esc(S.secondHint) + "</p>";
  html += bfNotePanel(key);
  return html;
}
function bfSleepRow() {
  var x = bfX();
  var left = x.sleepUntil && x.sleepUntil > Date.now() ? Math.ceil((x.sleepUntil - Date.now()) / 60000) : 0;
  return '<div class="bf-toolbar"><span class="small dim">Sleep timer' + (left ? " · stops in ~" + left + " min" : "") + ":</span>" +
    [5, 10, 15, 30].map(function (m) {
      return '<button type="button" class="bf-tool" data-act="bfSleep" data-min="' + m + '">' + m + "m</button>";
    }).join("") +
    '<button type="button" class="bf-tool" data-act="bfSleep" data-min="0">Off</button></div>';
}
function bfAugment(html) {
  var x = bfX();
  if (S.screen === "quiz" || S.screen === "test" || S.screen === "speak" || S.screen === "browseDetail") {
    html = html.replace('<div class="card">', '<div class="card">' + bfToolbar());
  }
  if (S.screen === "quiz" && S.simEndsAt && S.questions[S.index]) {
    html = html.replace('<p id="mc-timer"', '<p class="small gold num" id="bf-sim-timer">Simulator time left ' +
      fmtClock(Math.max(0, Math.ceil((S.simEndsAt - Date.now()) / 1000))) + '</p><p id="mc-timer"');
  }
  if (S.screen === "quiz" && !S.questions[S.index] && S.simEndsAt && !S.simSaved) {
    S.simSaved = true;
    x.sim.last = S.score + "/" + S.questions.length + " · " + localDateStr();
    save();
    var pred = bfPredictor();
    html += '<div class="card mt"><p class="small" style="line-height:1.65">Simulator saved. ' +
      (pred.ready ? "Practice estimate now " + pred.low + "–" + pred.high + "% (rough estimate, not an official score)." : esc(pred.note)) +
      '</p><button type="button" class="ghostbtn full" data-act="bfScreen" data-screen="analytics">Open Analytics</button></div>';
  }
  if (S.screen === "speak" && S.result !== null && S.speakScore) {
    html = html.replace('<button type="button" class="goldbtn full mt" data-act="next">',
      '<div class="expl mt"><h3>Speak score: ' + S.speakScore.pct + '% of key terms</h3>' +
      '<p class="small" style="line-height:1.65">Covered: ' + esc(S.speakScore.hit.join(", ") || "—") +
      "<br>Missing: " + esc(S.speakScore.missing.join(", ") || "nothing") + "</p></div>" +
      '<button type="button" class="goldbtn full mt" data-act="next">');
  }
  if (S.screen === "cardsRun" && S.cards[S.index]) {
    html = html.replace('<button type="button" class="flash"', bfToolbar() + '<button type="button" class="flash"');
    if (S.flipped) {
      html += '<p class="small dim center mt">Spaced repetition — how well did you know it?</p>' +
        '<div class="grid3">' +
        [["0", "Again"], ["1", "Hard"], ["3", "Easy"]].map(function (g) {
          return '<button type="button" class="ghostbtn" data-act="bfCardGrade" data-g="' + g[0] + '">' + g[1] + "</button>";
        }).join("") + "</div>";
    }
  }
  if (S.screen === "essayDetail" && S.essay) {
    var draft = x.essayDrafts[S.essay.id] != null ? x.essayDrafts[S.essay.id] : (S.draft || "");
    var grade = x.essayGrades[S.essay.id];
    var panel = '<div class="card mt"><h2>Write under time</h2>' +
      '<p class="small dim num" id="bf-essay-timer">' + (S.essayEndsAt
        ? "Time left " + fmtClock(Math.max(0, Math.ceil((S.essayEndsAt - Date.now()) / 1000)))
        : "Timer not started — MEE essays are usually 30 minutes") + "</p>" +
      '<div class="grid3"><button type="button" class="ghostbtn" data-act="bfEssayTimer" data-min="30">30:00</button>' +
      '<button type="button" class="ghostbtn" data-act="bfEssayTimer" data-min="60">60:00</button>' +
      '<button type="button" class="ghostbtn" data-act="bfEssayTimer" data-min="0">Stop</button></div>' +
      '<p class="small dim num mt">' + bfWordCount(draft) + " words · draft saves automatically on this device</p>" +
      '<h2 class="mt">Self-grade (1–6)</h2><div class="grid3">' +
      [1, 2, 3, 4, 5, 6].map(function (n) {
        return '<button type="button" class="ghostbtn" data-act="bfEssayGrade" data-n="' + n + '" aria-pressed="' + (grade === n) + '"' +
          (grade === n ? ' style="outline:2px solid #e8cd6a"' : "") + ">" + n + "</button>";
      }).join("") + "</div>" +
      '<p class="small dim" style="line-height:1.6">Grade against both sample answers: issues spotted, rules complete (number + name), facts applied, conclusion reached.</p>' +
      '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="bfCompare">Compare with sample answers</button>' +
      '<button type="button" class="ghostbtn" data-act="bfScreen" data-screen="irac">IRAC builder</button></div></div>' +
      bfToolbar();
    html = html.replace('<div id="answers"', panel + bfEssayRubricPanelHtml(S.essay, draft) + bfEssayAnalysisHtml(S.essay) + '<div id="answers"');
  }
  if (S.screen === "podcasts") {
    var cont = bfPodContinue();
    var banner = (cont ? '<div class="card mb"><p style="margin:0;line-height:1.6"><strong class="gold">Continue listening:</strong> ' +
      esc(cont.ep.title) + " · at " + fmtClock(cont.t) + '</p>' +
      '<button type="button" class="goldbtn full mt" data-act="bfPodContinue">▶ Resume episode</button></div>' : "") + bfSleepRow();
    html = html.replace('<div class="mt2">', banner + '<div class="mt2">');
  }
  if (S.screen === "podcastDetail") {
    html = html.replace('<h2 style="font-size:1.125rem;margin:0 0 .75rem">Transcript</h2>',
      bfSleepRow() + bfToolbar() +
      '<p class="small dim" style="line-height:1.6">Transcript highlighting follows playback approximately (by elapsed share of the episode) — it is a guide, not word-level sync.</p>' +
      '<h2 style="font-size:1.125rem;margin:0 0 .75rem">Transcript</h2>');
  }
  if (S.screen === "notebook") {
    var tools = '<div class="grid2 mb"><button type="button" class="goldbtn" data-act="bfPrint">🖨 Print / Save as PDF</button>' +
      '<button type="button" class="ghostbtn" data-act="bfNotebookDownload">Download notebook (.html)</button></div>';
    var idx = html.indexOf("</div>");
    if (idx >= 0) html = html.slice(0, idx + 6) + tools + html.slice(idx + 6);
  }
  return html;
}

/* ---- after-render wiring: podcast continue/highlight, saved highlights ---- */
function bfWrapHighlights() {
  if (!document.createTreeWalker) return;
  var phrases = [];
  bfHlMarkKeys().forEach(function (key) {
    (bfX().highlights[key] || []).forEach(function (ph) {
      if (ph && phrases.indexOf(ph) < 0) phrases.push(ph);
    });
  });
  if (!phrases.length) return;
  phrases.forEach(function (phrase) {
    var walker = document.createTreeWalker(app, 4, null);
    var nodes = [], node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.indexOf(phrase) >= 0 &&
          node.parentNode && !/BUTTON|TEXTAREA|INPUT|MARK/.test(node.parentNode.tagName || "")) nodes.push(node);
    }
    nodes.slice(0, 20).forEach(function (n) {
      var i = n.nodeValue.indexOf(phrase);
      var mark = document.createElement("mark");
      mark.className = "bf-hl";
      mark.textContent = phrase;
      var after = n.splitText(i);
      after.nodeValue = after.nodeValue.slice(phrase.length);
      n.parentNode.insertBefore(mark, after);
    });
  });
}
function bfAfterRender() {
  try { bfWrapHighlights(); } catch (err) {}
  var a = document.getElementById("podcast-audio");
  if (!a) return;
  var idx = Number(a.getAttribute("data-i"));
  if (!a.dataset.bfwired) {
    a.dataset.bfwired = "1";
    var saved = bfX().pod[idx];
    var seeked = false;
    a.addEventListener("loadedmetadata", function () {
      if (!seeked && saved && saved.t > 15 && a.duration && saved.t < a.duration - 20) {
        try { a.currentTime = saved.t; } catch (err) {}
        podStatus("Resumed at " + fmtClock(saved.t) + " — drag the bar to restart.");
      }
      seeked = true;
    });
    var lastSave = 0;
    a.addEventListener("timeupdate", function () {
      var now = Date.now();
      if (now - lastSave < 5000 || !a.currentTime) return;
      lastSave = now;
      bfX().pod[idx] = { t: Math.round(a.currentTime), dur: Math.round(a.duration || 0), at: now };
      save();
    });
    a.addEventListener("ended", function () { delete bfX().pod[idx]; save(); });
  }
  /* approximate transcript highlighting */
  var box = app.querySelector ? app.querySelector(".transcript") : null;
  if (box && S.screen === "podcastDetail" && !box.dataset.bfhl) {
    box.dataset.bfhl = "1";
    Array.prototype.forEach.call(box.querySelectorAll("p"), function (p) {
      var sents = nbSentences(p.textContent);
      if (sents.length > 1) {
        p.innerHTML = sents.map(function (s) { return '<span class="bf-sent">' + esc(s) + "</span>"; }).join(" ");
      } else p.innerHTML = '<span class="bf-sent">' + esc(p.textContent) + "</span>";
    });
    every(function () {
      if (S.screen !== "podcastDetail") return;
      var spans = box.querySelectorAll(".bf-sent");
      if (!spans.length) return;
      var frac = null;
      var audio = document.getElementById("podcast-audio");
      if (audio && audio.duration && audio.currentTime) frac = audio.currentTime / audio.duration;
      else if (POD_TTS.active && POD_TTS.chunks.length) frac = POD_TTS.i / POD_TTS.chunks.length;
      if (frac == null) return;
      var cur = Math.min(spans.length - 1, Math.floor(frac * spans.length));
      Array.prototype.forEach.call(spans, function (sp, i) {
        sp.classList.toggle("bf-sent-on", i === cur);
      });
    }, 1000);
  }
}
/* ---- start kinds ---- */
function bfMsg(title, line) { go({ screen: "bfMsg", title: title, line: line }); }
function bfStartKind(kind, el) {
  var x = bfX();
  if (kind === "weak") {
    var weak = bfWeakSubjects().slice(0, 2);
    if (!weak.length) { bfMsg("Weak-Topic Drill", "Answer some Multiple Choice questions first — then this drill targets your weakest subjects automatically."); return; }
    var names = weak.map(function (r) { return r.subject; });
    var mistakeQs = P.mq.map(function (id) { return QBYID[id]; }).filter(function (q) { return q && q.type !== "reveal"; });
    var builtWeak = bfMistakeVariants(mistakeQs);
    var weakSeenStems = {};
    builtWeak.questions.forEach(function (q) { weakSeenStems[bfStemKey(q)] = 1; });
    mistakeQs.forEach(function (q) { weakSeenStems[bfStemKey(q)] = 1; });
    var pool = QUESTIONS.filter(function (q) {
      return names.indexOf(q.subject) >= 0 && q.type !== "reveal" &&
        P.mq.indexOf(q.id) < 0 && !weakSeenStems[bfStemKey(q)];
    });
    var qs = shuffle(builtWeak.questions.concat(shuffle(pool))).filter(function (q, i, arr) {
      return arr.indexOf(q) === i;
    }).slice(0, 20);
    var weakSess = newSession("quiz", "Weak-Topic Drill — " + names.join(" + "), qs, false);
    weakSess.mistakeMap = builtWeak.map;
    weakSess.variantNote = "Mistakes appear as same-doctrine variants, never the same question.";
    go(weakSess);
  } else if (kind === "adaptive") {
    var adaptQs = bfAdaptiveSet(20);
    if (!adaptQs.length) { bfMsg("Adaptive Practice", "No questions are available for an adaptive set right now."); return; }
    var adaptSess = newSession("quiz", "Adaptive Practice — weak topics first", adaptQs, false);
    adaptSess.adaptive = true;
    bfAdaptSessionStart();
    go(adaptSess);
  } else if (kind === "srsQ") {
    var due = bfDueKeys("q:").map(function (k) { return QBYID[k.slice(2)]; }).filter(function (q) { return q && q.type !== "reveal"; });
    if (!due.length) { bfMsg("Spaced Repetition", "No questions are due right now. Answered and missed questions schedule themselves — correct answers push review out, misses bring it back in 10 minutes."); return; }
    go(newSession("quiz", "Spaced Repetition — Due Questions", due.slice(0, 30), false));
  } else if (kind === "srsC") {
    var dueCards = bfDueKeys("c:").map(function (k) {
      return CBYID[k.slice(2)] || (bfHlFind(k.slice(2)) ? bfHlCardObj(bfHlFind(k.slice(2))) : null);
    }).filter(Boolean);
    if (!dueCards.length) { bfMsg("Spaced Repetition", "No cards are due right now. Grade cards Again/Hard/Good/Easy and they schedule themselves."); return; }
    go({ screen: "cardsRun", title: "Spaced Repetition — Due Cards", cards: dueCards.slice(0, 50), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (kind === "sim") {
    var n = Number(el && el.getAttribute("data-n")) || 30;
    var multi = shuffle(QUESTIONS.filter(function (q) { return q.type === "multi2of6"; }));
    var single = shuffle(QUESTIONS.filter(function (q) { return q.type === "single"; }));
    var mix = shuffle(multi.slice(0, Math.round(n * 0.7)).concat(single.slice(0, n - Math.round(n * 0.7))));
    var sess = newSession("quiz", "NextGen Simulator (" + mix.length + ")", mix.slice(0, n), false);
    sess.simEndsAt = Date.now() + mix.length * 120000;
    go(sess);
    every(function () {
      var t = document.getElementById("bf-sim-timer");
      if (t && S.screen === "quiz") t.textContent = "Simulator time left " + fmtClock(Math.max(0, Math.ceil((S.simEndsAt - Date.now()) / 1000)));
    }, 1000);
  } else if (kind === "drill") {
    var singles = shuffle(QUESTIONS.filter(function (q) { return q.type === "single"; })).slice(0, 60);
    go({ screen: "drill", questions: singles, index: 0, score: 0, answered: 0, done: false,
      endsAt: Date.now() + 60000, feedback: "", feedbackOk: false });
    every(function () {
      if (S.screen !== "drill" || S.done) return;
      var t = document.getElementById("bf-drill-timer");
      var left = Math.ceil((S.endsAt - Date.now()) / 1000);
      if (t) t.textContent = fmtClock(Math.max(0, left));
      if (left <= 0) { S.done = true; render(); }
    }, 250);
  } else if (kind === "issue") {
    var e = ESSAYS[Math.floor(Math.random() * ESSAYS.length)];
    go({ screen: "issue", essay: e, issueText: "", issueResult: null });
  } else if (kind === "teach") {
    var card = CARDS[Math.floor(Math.random() * CARDS.length)];
    go({ screen: "teach", card: card, teachText: "", teachResult: null, recording: false, listening: false, audioUrl: "" });
  } else if (kind === "caseCards") {
    var deck = bfCases().map(function (c) {
      return { id: c.id, subject: c.subject, topic: "Case Briefs", front: c.name + " — state the holding and the exam trap.",
        back: "**Rule:** " + c.rule + (c.holding ? "\n**Holding:** " + c.holding : "") + "\n**Trap:** " + c.trap, source: "BarForge case brief" + (c.stub ? " (stub)" : "") };
    });
    go({ screen: "cardsRun", title: "Case Flashcards", cards: shuffle(deck), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (kind === "cplrCards") {
    var gen = Object.keys(CPLR_SEC).slice(0, 60).map(function (n) {
      var label = String(n).indexOf(".1") > 0 ? String(n).replace(".1", "-a") : n;
      return { id: "cplr-" + n, subject: "Civil Procedure", topic: "CPLR",
        front: "CPLR " + label + " — what does this section govern?",
        back: "**CPLR " + label + " — " + CPLR_SEC[n] + "**\nMemory hook: say the number with its name every time — never a bare number.",
        source: "BarForge CPLR deck (number + name)" };
    });
    var existing = CARDS.filter(function (c) { return /CPLR/.test(c.topic + " " + c.front); });
    go({ screen: "cardsRun", title: "CPLR Cards", cards: shuffle(gen.concat(existing)), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (kind === "mpreCards") {
    var pr = CARDS.filter(function (c) { return c.subject === "PR & NYLE"; });
    if (!pr.length) { bfMsg("MPRE Module", "No PR & NYLE cards are loaded in this bank."); return; }
    go({ screen: "cardsRun", title: "PR & NYLE Cards", cards: shuffle(pr), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (kind === "sprint10") {
    var sprintQs = [], usedIds = {};
    shuffle(SUBJECTS.slice()).forEach(function (subj) {
      var pool = QUESTIONS.filter(function (q) { return q.subject === subj && q.type !== "reveal" && !usedIds[q.id]; });
      if (pool.length) { var pick = pool[Math.floor(Math.random() * pool.length)]; usedIds[pick.id] = 1; sprintQs.push(pick); }
    });
    while (sprintQs.length < 10) {
      var rest = QUESTIONS.filter(function (q) { return q.type !== "reveal" && !usedIds[q.id]; });
      if (!rest.length) break;
      var extra = rest[Math.floor(Math.random() * rest.length)];
      usedIds[extra.id] = 1; sprintQs.push(extra);
    }
    var sprintSess = newSession("quiz", "Mixed Sprint — 10 questions, all subjects", shuffle(sprintQs).slice(0, 10), false);
    sprintSess.simEndsAt = Date.now() + sprintSess.questions.length * 108000;
    go(sprintSess);
    every(function () {
      var t = document.getElementById("bf-sim-timer");
      if (t && S.screen === "quiz") t.textContent = "Sprint time left " + fmtClock(Math.max(0, Math.ceil((S.simEndsAt - Date.now()) / 1000))) + " · 1.8 min/question pace";
    }, 1000);
  } else if (kind === "savedQuiz") {
    var ids = x.flags.concat(x.bookmarks).filter(function (id, i, arr) { return arr.indexOf(id) === i; });
    var sqs = ids.map(function (id) { return QBYID[id]; }).filter(Boolean);
    if (!sqs.length) { bfMsg("Flags & Bookmarks", "Nothing flagged or bookmarked yet."); return; }
    go(newSession("quiz", "Flags & Bookmarks Queue", shuffle(sqs), false));
  }
}

/* ---- click / input handling for the hub layer ---- */
function bfToggleIn(list, id) {
  var i = list.indexOf(id);
  if (i >= 0) list.splice(i, 1); else list.push(id);
}
function bfClick(act, el) {
  var x = bfX(), key, id;
  if (act.indexOf("bfHl") === 0 ||
      (act === "bfSearchOpen" && el.getAttribute("data-kind") === "hl")) return bfHlClick(act, el);
  switch (act) {
    case "bfHub": go({ screen: "hub", hub: el.getAttribute("data-hub") }); return true;
    case "bfTop10MqCards": return bfTop10Click(act, el);
    case "bfScreen": {
      var scr = el.getAttribute("data-screen");
      go({ screen: scr, term: "", ptIdx: null, msg: "", cacheMsg: "" });
      return true;
    }
    case "bfStart": bfStartKind(el.getAttribute("data-kind"), el); return true;
    case "bfPatternDrill":
      bfPatternDrill(el.getAttribute("data-subject"), el.getAttribute("data-topic") || null);
      return true;
    case "bfAudioOpen": bfAudioOpen(el.getAttribute("data-deck") || null); return true;
    case "bfAudioDeck": bfAudioOpen(el.getAttribute("data-deck")); return true;
    case "bfAudioRestart": bfAudioOpen(S.deckSubject); return true;
    case "bfAudioPlay": {
      if (S.paused) {
        S.paused = false;
        if (bfAudioTimerFn) {
          var resumeFn = bfAudioTimerFn, resumeMs = Math.max(50, bfAudioTimerRemaining || 50);
          var resumeGen = bfAudioGen;
          bfAudioAfter(resumeMs, resumeGen, resumeFn);
        } else if ("speechSynthesis" in window) {
          try { window.speechSynthesis.resume(); } catch (err) {}
        }
        render();
      } else bfAudioPlayCard();
      return true;
    }
    case "bfAudioPauseToggle": {
      if (bfAudioTimerFn) {
        bfAudioTimerRemaining = Math.max(50, bfAudioTimerEndsAt - Date.now());
        if (bfAudioTimer) { window.clearTimeout(bfAudioTimer); bfAudioTimer = null; }
      } else if ("speechSynthesis" in window) {
        try { window.speechSynthesis.pause(); } catch (err) {}
      }
      S.paused = true; render(); return true;
    }
    case "bfAudioStop": bfAudioStop(); S.phase = "idle"; render(); return true;
    case "bfAudioReplay": bfAudioPlayCard(); return true;
    case "bfAudioNext": bfAudioAdvance(S.playing && !S.paused); return true;
    case "bfAudioPrev": {
      var wasPlayingPrev = S.playing && !S.paused;
      bfAudioStop();
      if (S.index > 0) S.index -= 1;
      S.done = false; S.phase = "idle";
      if (wasPlayingPrev) bfAudioPlayCard(); else render();
      return true;
    }
    case "bfAudioGrade": bfAudioGrade(el.getAttribute("data-known") === "1"); return true;
    case "bfAudioRate": {
      S.rate = Number(el.getAttribute("data-rate")) || 1;
      bfAudioPrefs().rate = S.rate; save();
      if (S.playing && !S.paused && (S.phase === "front" || S.phase === "back")) bfAudioPlayCard();
      else render();
      return true;
    }
    case "bfAudioPauseSec": {
      S.pauseSec = Number(el.getAttribute("data-sec")) || 4;
      bfAudioPrefs().pauseSec = S.pauseSec; save(); render(); return true;
    }
    case "bfAudioShuffle": {
      S.shuffleOn = !S.shuffleOn;
      bfAudioPrefs().shuffle = S.shuffleOn; save();
      var rest = S.cards.slice(S.index + 1);
      S.cards = S.cards.slice(0, S.index + 1).concat(S.shuffleOn ? shuffle(rest) : rest);
      render(); return true;
    }
    case "bfAudioAuto": {
      S.auto = !S.auto;
      bfAudioPrefs().auto = S.auto; save(); render(); return true;
    }
    case "bfStrike": {
      var si = Number(el.getAttribute("data-i"));
      S.struck = S.struck || [];
      if (S.struck.indexOf(si) >= 0) S.struck = S.struck.filter(function (v) { return v !== si; });
      else {
        S.struck.push(si);
        S.selected = (S.selected || []).filter(function (v) { return v !== si; });
      }
      render(); return true;
    }
    case "bfStrikeTest": {
      var ti = Number(el.getAttribute("data-i"));
      S.struckSet = S.struckSet || {};
      var cur = S.struckSet[S.index] || [];
      if (cur.indexOf(ti) >= 0) cur = cur.filter(function (v) { return v !== ti; });
      else {
        cur.push(ti);
        S.answers[S.index] = (S.answers[S.index] || []).filter(function (v) { return v !== ti; });
      }
      S.struckSet[S.index] = cur;
      render(); return true;
    }
    case "option":
      /* struck options cannot be selected until restored */
      if ((S.struck || []).indexOf(Number(el.getAttribute("data-i"))) >= 0) return true;
      return false;
    case "testOption":
      if (((S.struckSet || {})[S.index] || []).indexOf(Number(el.getAttribute("data-i"))) >= 0) return true;
      return false;
    case "bfChapterJump": {
      var target = document.getElementById("bf-lec-sec-" + el.getAttribute("data-i"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    case "bfTeachSaveNote": {
      var teachText = (S.teachText || "").trim();
      if (!teachText) { S.teachSaved = false; }
      else if (S.card) {
        var tkey = "c:" + S.card.id;
        x.notes[tkey] = ((x.notes[tkey] || "") + "\nTeach-back (" + localDateStr() + "): " + teachText).trim();
        x.voiceNotes[tkey] = teachText;
        S.teachSaved = true;
        save();
      }
      render(); return true;
    }
    case "bfCombined100": {
      var bySubj = {};
      BF_COMBINED100.forEach(function (r) { (bySubj[r[1]] = bySubj[r[1]] || []).push(QBYID[r[0]]); });
      var mixedQs = [], addedQ = true;
      while (addedQ) { addedQ = false; SUBJECTS.forEach(function (s) {
        if (bySubj[s] && bySubj[s].length) { mixedQs.push(bySubj[s].shift()); addedQ = true; } }); }
      var cKey = "Combined 100 — Mixed Test", cSaved = P.fixedResume[cKey];
      go({ screen: "test", title: cKey, fixedKey: cKey, questions: mixedQs,
        index: cSaved ? Math.min(cSaved.index || 0, mixedQs.length - 1) : 0,
        answers: cSaved && cSaved.answers && cSaved.answers.length === mixedQs.length ? cSaved.answers : mixedQs.map(function () { return []; }),
        flagged: cSaved ? (cSaved.flagged || []) : [],
        timeLeft: cSaved && cSaved.timeLeft > 0 ? cSaved.timeLeft : mixedQs.length * SEC_PER_Q,
        submitted: false, timeUsed: 0, confirmSubmit: false, confirmLeave: false, reviewFilter: "all", expanded: [] });
      every(function () {
        if (S.screen !== "test" || S.submitted) return;
        S.timeLeft = Math.max(0, S.timeLeft - 1);
        var pill = document.getElementById("test-timer");
        if (pill) { pill.textContent = fmtClock(S.timeLeft); pill.className = "timerpill" + (S.timeLeft <= 300 ? " low" : ""); }
        if (S.timeLeft % 10 === 0) saveFixedResume();
        if (S.timeLeft <= 0) submitTest(true);
      }, 1000);
      return true;
    }
    case "bfToggle": {
      var k = el.getAttribute("data-key");
      x.settings[k] = !x.settings[k];
      save(); render();
      return true;
    }
    case "bfTheme": x.settings.theme = el.getAttribute("data-v"); save(); bfApplySettings(); render(); return true;
    case "bfFont": x.settings.font = el.getAttribute("data-v"); save(); bfApplySettings(); render(); return true;
    case "check": {
      /* second-chance intercept: first wrong pick hints, does not record */
      if (S.screen === "quiz" && x.settings.secondChance && !S.secondUsed && S.phase === "answering") {
        var q = S.questions[S.index];
        var valid = q && q.type !== "reveal" &&
          (q.type === "multi2of6" ? S.selected.length === 2 : S.selected.length === 1);
        if (valid && !isCorrectSel(q, S.selected)) {
          S.secondUsed = true;
          var elim = q.options.map(function (_, i) { return i; }).filter(function (i) {
            return q.correct.indexOf(i) < 0 && S.selected.indexOf(i) < 0;
          })[0];
          S.secondHint = "Second chance: not quite — focus on " + bfTopicOf(q).topic + ": one pick states the rule too broadly, on the wrong trigger, or for the wrong party." +
            (elim != null ? " You can eliminate " + LETTERS[elim] + "." : "") +
            " Change your answer and check again; this attempt now counts.";
          render();
          return true;
        }
      }
      return false;
    }
    case "bfConf": { var cv = el.getAttribute("data-v"); if (S.screen === "test") { S.confSet = S.confSet || {}; S.confSet[S.index] = S.confSet[S.index] === cv ? null : cv; } else S.conf = S.conf === cv ? null : cv; render(); return true; }
    case "bfGuess":
      if (S.screen === "test") { S.guessSet = S.guessSet || {}; S.guessSet[S.index] = !S.guessSet[S.index]; }
      else S.guess = !S.guess;
      render(); return true;
    case "bfBookmark":
      key = bfItemKey(); if (key) { bfToggleIn(x.bookmarks, key.slice(2)); save(); render(); }
      return true;
    case "bfFlagQ":
      key = bfItemKey(); if (key) { bfToggleIn(x.flags, key.slice(2)); save(); render(); }
      return true;
    case "bfNoteToggle": S.bfNoteOpen = !S.bfNoteOpen; render(); return true;
    case "bfVoiceNote": {
      key = bfItemKey();
      if (!srSupported()) { speakText("Voice notes are not supported in this browser."); return true; }
      S.bfListening = true; render();
      listenOnce(function (t) {
        S.bfListening = false;
        if (t && key) {
          x.notes[key] = ((x.notes[key] || "") + " " + t).trim();
          x.voiceNotes[key] = t;
          save();
        }
        render();
      });
      return true;
    }
    case "bfHearNote":
      key = bfItemKey();
      if (key && x.notes[key]) readAloudText(x.notes[key]);
      return true;
    case "bfAddHighlight": {
      key = bfItemKey();
      var phrase = (S.bfHighlightText || "").trim();
      if (key && phrase) {
        x.highlights[key] = x.highlights[key] || [];
        if (x.highlights[key].indexOf(phrase) < 0) x.highlights[key].push(phrase);
        S.bfHighlightText = "";
        save();
      }
      render(); return true;
    }
    case "bfHearExpl": {
      key = bfItemKey();
      var qq = key ? QBYID[key.slice(2)] : null;
      if (qq) readAloudText("Explanation. " + bfExpl(qq));
      return true;
    }
    case "bfHearText": readAloudText(el.getAttribute("data-text") || ""); return true;
    case "bfCardGrade": {
      var card = S.cards[S.index];
      var grade = Number(el.getAttribute("data-g"));
      if (card) {
        bfSrsGrade("c:" + card.id, grade);
        if (grade > 0) S.knownCount += 1;
        if (grade === 0 && P.mc.indexOf(card.id) < 0 && (CBYID[card.id] || bfHlFind(card.id))) P.mc.push(card.id);
        if (grade >= 2 && S.mistakesMode) P.mc = P.mc.filter(function (cid) { return cid !== card.id; });
        bfTouchActivity(); touchStreak(); save();
      }
      S.flipped = false; S.index += 1; S.bfNoteOpen = false;
      render(); window.scrollTo(0, 0);
      return true;
    }
    case "bfOpenCard": {
      var c = CBYID[el.getAttribute("data-id")];
      if (c) go({ screen: "cardsRun", title: c.subject + " · " + c.topic, cards: [c], index: 0, flipped: false, knownCount: 0, mistakesMode: false });
      return true;
    }
    case "bfCase": go({ screen: "caseDetail", caseIdx: Number(el.getAttribute("data-i")) }); return true;
    case "bfSearchOpen": {
      var kind = el.getAttribute("data-kind"); id = el.getAttribute("data-id");
      if (kind === "q") { var bq = QBYID[id]; if (bq) go({ screen: "browseDetail", question: bq, returnSubject: "All", returnTerm: "" }); }
      else if (kind === "c") { var cc = CBYID[id]; if (cc) go({ screen: "cardsRun", title: cc.subject, cards: [cc], index: 0, flipped: false, knownCount: 0, mistakesMode: false }); }
      else if (kind === "e") {
        var es = ESSAYS.filter(function (e) { return e.id === id; })[0];
        if (es) go({ screen: "essayDetail", essay: es, draft: x.essayDrafts[es.id] || "", openAnswer: null, returnFilter: "All" });
      }
      else if (kind === "p") go({ screen: "podcastDetail", episode: PODCASTS[Number(id)] });
      else if (kind === "case") go({ screen: "caseDetail", caseIdx: Number(id) });
      else if (kind === "gloss") go({ screen: "glossary", term: id });
      else if (kind === "rule") go({ screen: "rules", term: id.split(" — ")[0] });
      else if (kind === "blackletter") go({ screen: "blackletter", term: "", subject: "All" });
      else if (kind === "nydist") go({ screen: "nydist" });
      else if (kind === "traps") go({ screen: "traps", term: "" });
      else if (kind === "lecture") go({ screen: "lectures", lecIdx: Number(id) });
      else if (kind === "outline") go({ screen: "outlines", subject: id });
      return true;
    }
    case "bfClearSaved": x.flags = []; save(); render(); return true;
    case "bfDrillOpt": {
      var dq = S.questions[S.index];
      if (!dq || S.done) return true;
      var pick = Number(el.getAttribute("data-i"));
      var ok = dq.correct.indexOf(pick) >= 0;
      S.answered += 1;
      if (ok) S.score += 1;
      S.feedback = ok ? "✓ Correct" : "✗ " + LETTERS[dq.correct[0]] + " was correct";
      S.feedbackOk = ok;
      bfOnAnswer(dq, ok);
      if (!ok) { if (P.mq.indexOf(dq.id) < 0) P.mq.push(dq.id); if (P.notebook.indexOf(dq.id) < 0) P.notebook.push(dq.id); }
      touchStreak(); save();
      S.index += 1;
      if (S.index >= S.questions.length) S.done = true;
      render();
      return true;
    }
    case "bfRubricScore": {
      if (S.essay) {
        var rdraft = bfX().essayDrafts[S.essay.id] != null ? bfX().essayDrafts[S.essay.id] : (S.draft || "");
        S.rubricResult = bfEssayRubricScore(S.essay, rdraft);
        render();
      }
      return true;
    }
    case "bfRubricSelf": {
      if (S.essay) {
        var er = bfX().essayRubric || (bfX().essayRubric = {});
        er[S.essay.id] = er[S.essay.id] || {};
        er[S.essay.id][el.getAttribute("data-dim")] = Number(el.getAttribute("data-frac"));
        save(); render();
      }
      return true;
    }
    case "bfIssueGrade": S.issueResult = bfIssueGrade(S.essay, S.issueText || ""); render(); return true;
    case "bfIracCopy": {
      var d = x.irac || {};
      var text = "Issue: " + (d.i || "") + "\n\nRule: " + (d.r || "") + "\n\nApplication: " + (d.a || "") + "\n\nConclusion: " + (d.c || "");
      function done(ok) { S.msg = ok ? "IRAC copied." : "Copy failed — select the text manually."; render(); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      else done(false);
      return true;
    }
    case "bfIracClear": x.irac = {}; save(); render(); return true;
    case "bfIracRub": {
      var rk = "rub" + el.getAttribute("data-i");
      x.irac[rk] = !x.irac[rk]; save(); render(); return true;
    }
    case "bfPt": go({ screen: "pt", ptIdx: Number(el.getAttribute("data-i")), ptEndsAt: null }); return true;
    case "bfPtTimer": {
      var mins = Number(el.getAttribute("data-min"));
      S.ptEndsAt = mins ? Date.now() + mins * 60000 : null;
      render();
      if (mins) every(function () {
        var t = document.getElementById("bf-pt-timer");
        if (t && S.screen === "pt" && S.ptEndsAt) {
          var left = Math.ceil((S.ptEndsAt - Date.now()) / 1000);
          t.textContent = left > 0 ? "Time left " + fmtClock(left) : "Time — stop writing and self-grade.";
          if (left === 0) speakText("Time. Stop writing and self-grade.");
        }
      }, 1000);
      return true;
    }
    case "bfPtGrade": x.essayGrades["pt-" + S.ptIdx] = Number(el.getAttribute("data-n")); save(); render(); return true;
    case "bfEssayTimer": {
      var em = Number(el.getAttribute("data-min"));
      S.essayEndsAt = em ? Date.now() + em * 60000 : null;
      render();
      if (em) every(function () {
        var t = document.getElementById("bf-essay-timer");
        if (t && S.screen === "essayDetail" && S.essayEndsAt) {
          var left = Math.ceil((S.essayEndsAt - Date.now()) / 1000);
          t.textContent = left > 0 ? "Time left " + fmtClock(left) : "Time — stop writing, then self-grade and compare.";
          if (left === 0) speakText("Time. Stop writing, then self-grade.");
        }
      }, 1000);
      return true;
    }
    case "bfEssayGrade":
      if (S.essay) { x.essayGrades[S.essay.id] = Number(el.getAttribute("data-n")); save(); render(); }
      return true;
    case "bfCompare":
      if (S.essay) go({ screen: "essayCompare", essay: S.essay, draft: S.draft || "" });
      return true;
    case "bfTeachListen": {
      if (!srSupported()) { speakText("Voice recognition is not supported in this browser. Type your teach-back."); return true; }
      S.listening = true; render();
      listenOnce(function (t) {
        S.listening = false;
        if (t) S.teachText = ((S.teachText || "") + " " + t).trim();
        render();
      });
      return true;
    }
    case "bfTeachRec": {
      if (S.recording && S._rec) { try { S._rec.stop(); } catch (err) {} return true; }
      if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) return true;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var rec = new MediaRecorder(stream), chunks = [];
        S._rec = rec; S.recording = true; render();
        rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
        rec.onstop = function () {
          S.recording = false;
          stream.getTracks().forEach(function (t) { t.stop(); });
          try { S.audioUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/mp4" })); } catch (err) {}
          render();
        };
        rec.start();
      }).catch(function () { speakText("Microphone permission was not granted."); });
      return true;
    }
    case "bfTeachGrade": {
      var fakeQ = { correct: [0], options: [S.card.back] };
      S.teachResult = bfGradeText(fakeQ, S.teachText || "");
      x.teach[S.card.id] = { pct: S.teachResult.pct, at: localDateStr() };
      bfSrsGrade("c:" + S.card.id, S.teachResult.pct >= 60 ? 2 : S.teachResult.pct >= 35 ? 1 : 0);
      save(); render();
      return true;
    }
    case "bfPomo": {
      var pm = Number(el.getAttribute("data-min"));
      x.pomo = pm ? { endsAt: Date.now() + pm * 60000, label: el.getAttribute("data-label") || "Focus", announced: false } : null;
      save(); render();
      return true;
    }
    case "bfSleep": {
      var sm = Number(el.getAttribute("data-min"));
      x.sleepUntil = sm ? Date.now() + sm * 60000 : 0;
      save(); render();
      return true;
    }
    case "bfPodContinue": {
      var cont = bfPodContinue();
      if (cont) go({ screen: "podcastDetail", episode: cont.ep });
      return true;
    }
    case "bfCheck": {
      var ck = el.getAttribute("data-list") + "-" + el.getAttribute("data-i");
      x.checklists[ck] = !x.checklists[ck];
      save(); render();
      return true;
    }
    case "bfPrintNotebook":
      go({ screen: "notebook", term: "", subject: "All", nbMsg: "", bfPrintPending: true });
      later(function () { try { window.print(); } catch (err) {} }, 600);
      return true;
    case "bfPrint": try { window.print(); } catch (err) {} return true;
    case "bfNotebookDownload": {
      try {
        var entries = notebookQuestions().map(function (q) {
          var e = nbEntry(q);
          return "<h2>" + esc(q.subject) + "</h2><p><strong>Question:</strong> " + esc(q.stem) + "</p>" +
            "<p><strong>Correct:</strong> " + esc(q.correct.map(function (i) { return LETTERS[i] + ". " + q.options[i]; }).join("; ")) + "</p>" +
            "<p><strong>Black-letter rule:</strong> " + esc(e.rule) + "</p>" +
            "<p><strong>Simplified:</strong> " + esc(e.simplified) + "</p>" +
            "<p><strong>The trap:</strong> " + esc(e.trap) + "</p>" +
            "<p><strong>Memorization technique:</strong> " + esc(e.hook) + "</p><hr>";
        }).join("");
        var doc = "<!doctype html><html><head><meta charset=utf-8><title>BarForge Mistake Notebook</title>" +
          "<style>body{font-family:Georgia,serif;max-width:42rem;margin:2rem auto;padding:0 1rem;line-height:1.6}</style></head>" +
          "<body><h1>BarForge Mistake Notebook</h1><p>Exported " + localDateStr() + " · " + P.notebook.length +
          " entries. Print this file or Save as PDF.</p>" + entries + "</body></html>";
        var blob = new Blob([doc], { type: "text/html" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "barforge-notebook.html";
        document.body.appendChild(a); a.click(); a.remove();
      } catch (err) { speakText("Download failed in this browser."); }
      return true;
    }
    case "bfRestoreBackup": {
      try {
        var raw = window.localStorage.getItem(LS_KEY + "-backup");
        var parsed = raw ? JSON.parse(raw) : null;
        var inc = parsed && parsed.progress ? sanitizeProgress(parsed.progress) : null;
        if (inc) {
          P = inc; bfEnsureX(); save(); bfApplySettings();
          S.msg = "Backup restored (" + (parsed.at || "unknown time") + "). " + progressSummary(P) + ".";
        } else S.msg = "No readable backup found on this device.";
      } catch (err) { S.msg = "Backup could not be read."; }
      render();
      return true;
    }
    case "bfCache": {
      S.cacheMsg = "Caching…";
      render();
      var assets = ["assets/bf-init.js", "assets/bf-q1.js", "assets/bf-q2.js", "assets/bf-q3.js", "assets/bf-q4.js",
        "assets/bf-q5.js", "assets/bf-q6.js", "assets/bf-q7.js", "assets/bf-c.js", "assets/bf-e1.js",
        "assets/bf-e2.js", "assets/bf-e3.js", "assets/bf-p.js", "assets/bf-sub1.js", "assets/bf-sub2.js",
        "assets/bf-sub3.js", "assets/bf-sub4.js", "assets/bf-sub5.js", "assets/bf-sub6.js", "assets/bf-app.js", "assets/bf-app.css"];
      if (!window.caches) { S.cacheMsg = "Cache Storage is not available in this browser."; render(); return true; }
      window.caches.open("barforge-assets-v1").then(function (cache) {
        var done = 0, failed = 0;
        return Promise.all(assets.map(function (u) {
          return cache.add(u).then(function () { done += 1; }).catch(function () { failed += 1; });
        })).then(function () {
          S.cacheMsg = "Cached " + done + " of " + assets.length + " app assets" +
            (failed ? " (" + failed + " could not be fetched from this host)" : "") +
            ". Podcast recordings stream separately and are not cached.";
          if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
          render();
        });
      }).catch(function () { S.cacheMsg = "Offline caching was blocked by this browser or host."; render(); });
      return true;
    }
    case "bfOutline": go({ screen: "outlines", subject: el.getAttribute("data-subject") }); return true;
    case "bfBlSubject": S.subject = el.getAttribute("data-subject"); render(); return true;
    case "bfLecture": go({ screen: "lectures", lecIdx: Number(el.getAttribute("data-i")) }); return true;
    case "bfSubjCheck": {
      var sk = "subj-" + el.getAttribute("data-subject") + "-" + el.getAttribute("data-i");
      x.checklists[sk] = !x.checklists[sk];
      save(); render();
      return true;
    }
    default: return false;
  }
}
function bfInput(bind, el) {
  var x = bfX();
  if (bind.indexOf("bfHl") === 0) return bfHlInput(bind, el);
  function searchBind(id) {
    S.term = el.value;
    var pos = el.selectionStart;
    render();
    var input = document.getElementById(id);
    if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (err) {} }
    return true;
  }
  switch (bind) {
    case "bfSearch": return searchBind("bf-search-all");
    case "bfTranscriptSearch": { S.transcriptTerm = el.value; var tpos = el.selectionStart; render(); var tin = document.getElementById("bf-transcript-search"); if (tin) { tin.focus(); try { tin.setSelectionRange(tpos, tpos); } catch (err) {} } return true; }
    case "bfExplSearch": { S.explTerm = el.value; var epos = el.selectionStart; render(); var ein = document.getElementById("bf-expl-search"); if (ein) { ein.focus(); try { ein.setSelectionRange(epos, epos); } catch (err) {} } return true; }
    case "bfRule": return searchBind("bf-rule-search");
    case "bfGloss": return searchBind("bf-gloss-search");
    case "bfBl": return searchBind("bf-bl-search");
    case "bfTrap": return searchBind("bf-trap-search");
    case "bfNote": {
      var key = bfItemKey();
      if (key) { x.notes[key] = el.value; save(); }
      return true;
    }
    case "bfHighlightText": S.bfHighlightText = el.value; return true;
    case "bfIssue": S.issueText = el.value; return true;
    case "bfTeachText": S.teachText = el.value; return true;
    case "bfPtDraft":
      if (S.ptIdx != null) { x.ptDrafts[S.ptIdx] = el.value; save(); }
      return true;
    case "bfIracI": x.irac.i = el.value; save(); return true;
    case "bfIracR": x.irac.r = el.value; save(); return true;
    case "bfIracA": x.irac.a = el.value; save(); return true;
    case "bfIracC": x.irac.c = el.value; save(); return true;
    default: return false;
  }
}
/* ---- keyboard shortcuts ---- */
function bfKeydown(ev) {
  var tag = ev.target && ev.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  var k = ev.key;
  function clickAct(act, extra) {
    var sel = '[data-act="' + act + '"]' + (extra || "");
    var btn = app.querySelector ? app.querySelector(sel) : null;
    if (btn && !btn.disabled) { btn.click(); return true; }
    return false;
  }
  if (S.screen === "audioCards" && (k === " " || k === "k" || k === "K" || k === "j" || k === "J")) {
    ev.preventDefault();
    if (k === " ") { if (!clickAct("bfAudioPauseToggle")) clickAct("bfAudioPlay"); }
    else if (k === "k" || k === "K") clickAct("bfAudioGrade", '[data-known="1"]');
    else clickAct("bfAudioGrade", '[data-known="0"]');
  } else if (ev.shiftKey && /^Digit[1-6]$/.test(ev.code || "")) {
    var si2 = Number(ev.code.slice(5)) - 1;
    ev.preventDefault();
    if (S.screen === "quiz") clickAct("bfStrike", '[data-i="' + si2 + '"]');
    else if (S.screen === "test") clickAct("bfStrikeTest", '[data-i="' + si2 + '"]');
  } else if (k === "ArrowRight") {
    if (!clickAct("next")) clickAct("testNext");
  } else if (k === "ArrowLeft") {
    clickAct("testPrev");
  } else if (k === "?") {
    go({ screen: "shortcuts" });
  } else if (/^[1-6]$/.test(k)) {
    var i = Number(k) - 1;
    if (S.screen === "quiz") clickAct("option", '[data-i="' + i + '"]');
    else if (S.screen === "test") clickAct("testOption", '[data-i="' + i + '"]');
    else if (S.screen === "drill") clickAct("bfDrillOpt", '[data-i="' + i + '"]');
  } else if (k === "Enter") {
    if (!clickAct("check")) clickAct("next");
  } else if (k === "f" || k === "F") clickAct("flip");
  else if (k === "k" || k === "K") clickAct("mark", '[data-known="1"]');
  else if (k === "j" || k === "J") clickAct("mark", '[data-known="0"]');
  else if (k === "b" || k === "B") clickAct("bfBookmark");
  else if (k === "g" || k === "G") clickAct("bfGuess");
  else if (k === "/") { ev.preventDefault(); go({ screen: "searchAll", term: "" }); }
  else if (k === "h" || k === "H") goHome();
  else if (k === "Escape") back();
}
/* ---- init: settings, pomodoro/sleep ticker, shortcuts ---- */
function bfInit() {
  bfEnsureX();
  bfApplySettings();
  if (typeof bfHlInit === "function") bfHlInit();
  if (document.addEventListener) document.addEventListener("keydown", bfKeydown);
  window.setInterval(function () {
    var x = bfX();
    var p = x.pomo;
    if (p && p.endsAt) {
      var left = Math.ceil((p.endsAt - Date.now()) / 1000);
      var el = document.getElementById("bf-pomo-time");
      if (el) el.textContent = fmtClock(Math.max(0, left));
      if (left <= 0 && !p.announced) {
        p.announced = true;
        speakText((p.label || "Timer") + " finished.");
        x.pomo = null;
        save();
        if (S.screen === "pomodoro") render();
      }
    }
    if (x.sleepUntil && x.sleepUntil <= Date.now()) {
      x.sleepUntil = 0;
      save();
      var a = document.getElementById("podcast-audio");
      if (a) { try { a.pause(); } catch (err) {} }
      podTTSStop();
      bfAudioStop();
      stopSpeaking();
      podStatus("Sleep timer stopped playback.");
    }
  }, 1000);
}
window.BFApp = { bfSrsNext: bfSrsNext, bfPredictor: bfPredictor, bfWeakSubjects: bfWeakSubjects,
  bfSearchAll: bfSearchAll, bfCases: bfCases, bfGradeText: bfGradeText, bfTrapReport: bfTrapReport,
  bfRenderHub: bfRenderHub, bfRender: bfRender, bfAugment: bfAugment, bfSubjectStats: bfSubjectStats,
  bfIssueGrade: bfIssueGrade, bfRuleEntries: bfRuleEntries, bfFreshX: bfFreshX,
  bfWrongPatterns: bfWrongPatterns, bfMistakeVariants: bfMistakeVariants, bfTopicOf: bfTopicOf,
  bfAudioDeck: bfAudioDeck, bfAudioFrontText: bfAudioFrontText, bfAudioBackText: bfAudioBackText,
  bfRenderPatterns: bfRenderPatterns, bfRenderAudioCards: bfRenderAudioCards,
  bfExpl: bfExpl, bfAdaptiveSet: bfAdaptiveSet, bfAdaptUpdate: bfAdaptUpdate,
  bfItemB: bfItemB, bfMissingIssues: bfMissingIssues,
  bfEssayRubricScore: bfEssayRubricScore, bfRenderEssayRubric: bfRenderEssayRubric,
  bfLectures: bfLectures, nameIt: nameIt,
  bfHlSaveHighlight: bfHlSaveHighlight, bfHlUpdate: bfHlUpdate, bfHlDelete: bfHlDelete,
  bfHlEntries: bfHlEntries, bfHlFind: bfHlFind, bfHlNorm: bfHlNorm,
  bfHlSuggestSection: bfHlSuggestSection, bfHlSourceInfo: bfHlSourceInfo,
  bfHlDeckCards: bfHlDeckCards, bfHlRenderSection: bfHlRenderSection,
  bfHlCapture: bfHlCapture, bfHlOpenSheet: bfHlOpenSheet, bfHlState: function () { return BF_HL; },
  mergeProgress: mergeProgress, parseProgressCode: parseProgressCode,
  exportProgressCode: exportProgressCode, sanitizeProgress: sanitizeProgress,
  renderNotebook: renderNotebook, renderCardsSetup: renderCardsSetup,
  getProgress: function () { return P; }, setProgress: function (np) { P = np; bfEnsureX(); },
  getState: function () { return S; }, setState: function (ns) { S = ns; } };



/* ============================================================
   Next-10 layer (Dec 16, 2026): adaptive difficulty (Practice
   hub) + essay rubric / missing issues (Write hub).
   Adaptive: no calibrated item difficulty exists in the bank, so
   difficulty is a labeled proxy and ability is a per-learner
   estimate from P.x.hist — never a predicted bar score. Fixed
   numbered tests are never reordered or rescored by this layer;
   manual subject practice is untouched. State is additive under
   P.x.adapt / P.x.essayRubric; old progress loads unchanged.
   ============================================================ */
function bfAdaptEnsure() {
  var x = bfX();
  if (!x.adapt || typeof x.adapt !== "object") {
    x.adapt = { theta: {}, topicTheta: {}, n: {}, session: { served: 0, correct: 0 } };
  }
  if (!x.adapt.theta) x.adapt.theta = {};
  if (!x.adapt.topicTheta) x.adapt.topicTheta = {};
  if (!x.adapt.n) x.adapt.n = {};
  if (!x.adapt.session) x.adapt.session = { served: 0, correct: 0 };
  return x.adapt;
}
var BF_B_CACHE = {};
function bfItemB(q) {
  if (!q) return 0;
  if (BF_B_CACHE[q.id] != null) return BF_B_CACHE[q.id];
  var b = q.type === "multi2of6" ? 0.3 : -0.2;
  if (q.badge === "ny") b += 0.3;
  if (String(q.stem || "").length > 600) b += 0.2;
  var abs = 0;
  (q.options || []).forEach(function (o) {
    if (/\b(always|never|only|all|none|must|every)\b/i.test(o || "")) abs += 1;
  });
  b += Math.min(0.3, abs * 0.1);
  if (String(q.explanation || "").length >= 800) b -= 0.2;
  b = Math.max(-1.5, Math.min(1.5, b));
  BF_B_CACHE[q.id] = b;
  return b;
}
function bfAdaptTheta(subject) {
  var a = bfAdaptEnsure();
  return typeof a.theta[subject] === "number" ? a.theta[subject] : 0;
}
function bfAdaptUpdate(q, correct, conf, guess) {
  if (!q || q.type === "reveal" || SUBJECTS.indexOf(q.subject) < 0) return;
  var a = bfAdaptEnsure(), b = bfItemB(q);
  var ok = correct ? 1 : 0;
  if (guess && correct) ok = 0.5;
  var weight = (!correct && conf === "high") ? 2 : 1;
  var theta = bfAdaptTheta(q.subject);
  var p = 1 / (1 + Math.exp(-(theta - b)));
  var nSubj = a.n[q.subject] || 0;
  var K = 0.35 / (1 + nSubj / 50);
  a.theta[q.subject] = Math.max(-2, Math.min(2, theta + weight * K * (ok - p)));
  a.n[q.subject] = nSubj + 1;
  var topic = bfTopicOf(q).topic, key = q.subject + "|" + topic;
  var tt = a.topicTheta[key] || { t: 0, n: 0 };
  var pt = 1 / (1 + Math.exp(-(tt.t - b)));
  var Kt = 0.35 / (1 + tt.n / 50);
  tt.t = Math.max(-2, Math.min(2, tt.t + weight * Kt * (ok - pt)));
  tt.n += 1;
  a.topicTheta[key] = tt;
  /* Anti-frustration guardrail inside an adaptive set: after 10 answers,
     reorder the remaining questions toward an easier/harder target. */
  if (typeof S !== "undefined" && S && S.adaptive && S.screen === "quiz") {
    a.session.served += 1;
    if (correct) a.session.correct += 1;
    if (a.session.served === 10 && !S.adaptShifted && S.questions) {
      S.adaptShifted = true;
      var acc = a.session.correct / 10;
      var shift = acc < 0.4 ? -0.5 : acc > 0.9 ? 0.4 : 0;
      if (shift) {
        var rest = S.questions.slice(S.index + 1).sort(function (x1, x2) {
          return Math.abs(bfItemB(x1) - (bfAdaptTheta(x1.subject) + shift)) -
                 Math.abs(bfItemB(x2) - (bfAdaptTheta(x2.subject) + shift));
        });
        S.questions = S.questions.slice(0, S.index + 1).concat(rest);
      }
    }
  }
}
function bfAdaptSessionStart() {
  bfAdaptEnsure().session = { served: 0, correct: 0 };
}
function bfAdaptStatusLine() {
  var hist = bfX().hist || [];
  if (hist.length < 30) {
    return "20 questions at your level — calibrating (" + hist.length + "/30 answers). Targets weak topics; not a score prediction";
  }
  var weak = bfWeakSubjects()[0];
  return "20 questions: weak topics, due reviews, at-level breadth and a stretch" +
    (weak ? " — weakest now: " + weak.subject + ", building" : "") +
    ". Targets your weak topics; not a score prediction";
}
function bfAdaptiveSet(n) {
  n = n || 20;
  var x = bfX(), a = bfAdaptEnsure(), now = Date.now();
  var hist = x.hist || [];
  var correctCount = {}, lastTs = {};
  hist.forEach(function (h) {
    if (h.ok) correctCount[h.id] = (correctCount[h.id] || 0) + 1;
    if (!lastTs[h.id] || h.ts > lastTs[h.id]) lastTs[h.id] = h.ts;
  });
  var dueIds = bfDueKeys("q:").map(function (k) { return k.slice(2); });
  var dueSet = {};
  dueIds.forEach(function (id) { dueSet[id] = 1; });
  function eligible(q) {
    if (!q || q.type === "reveal") return false;
    var srs = x.srs["q:" + q.id];
    if (srs && srs.interval >= 21 && (correctCount[q.id] || 0) >= 2) return false;
    if (lastTs[q.id] && now - lastTs[q.id] < 86400000 && !dueSet[q.id]) return false;
    return true;
  }
  var pool = QUESTIONS.filter(eligible);
  var picked = [], pickedIds = {}, topicCounts = {};
  var topicCap = Math.max(2, Math.ceil(n * 0.25));
  function topicKey(q) { return q.subject + "|" + bfTopicOf(q).topic; }
  function take(q) {
    picked.push(q); pickedIds[q.id] = 1;
    topicCounts[topicKey(q)] = (topicCounts[topicKey(q)] || 0) + 1;
  }
  function pickBy(candidates, count, targetOf) {
    var cands = candidates.filter(function (q) { return !pickedIds[q.id]; })
      .map(function (q) { return { q: q, d: Math.abs(bfItemB(q) - targetOf(q)) + Math.random() * 0.15 }; })
      .sort(function (u, v) { return u.d - v.d; });
    var got = 0;
    for (var i = 0; i < cands.length && got < count && picked.length < n; i++) {
      if ((topicCounts[topicKey(cands[i].q)] || 0) >= topicCap) continue;
      take(cands[i].q); got += 1;
    }
    return got;
  }
  if (hist.length < 30) {
    /* Cold start: pure breadth near b=0, spread across subjects. */
    var subjPicked = {};
    var cands = pool.slice();
    while (picked.length < n && cands.length) {
      cands.sort(function (u, v) {
        var du = Math.abs(bfItemB(u)) + 0.35 * (subjPicked[u.subject] || 0) + Math.random() * 0.05;
        var dv = Math.abs(bfItemB(v)) + 0.35 * (subjPicked[v.subject] || 0) + Math.random() * 0.05;
        return du - dv;
      });
      var q0 = cands.shift();
      if ((topicCounts[topicKey(q0)] || 0) >= topicCap) continue;
      take(q0); subjPicked[q0.subject] = (subjPicked[q0.subject] || 0) + 1;
    }
    return shuffle(picked);
  }
  var nWeak = Math.round(n * 0.4), nDue = Math.round(n * 0.3),
      nBreadth = Math.round(n * 0.2), nStretch = Math.max(0, n - nWeak - nDue - nBreadth);
  /* 40% weak topics (lowest topicTheta with n>=3), slightly above level. */
  var weakKeys = Object.keys(a.topicTheta)
    .filter(function (k) { return a.topicTheta[k].n >= 3; })
    .sort(function (u, v) { return a.topicTheta[u].t - a.topicTheta[v].t; })
    .slice(0, 12);
  var weakSet = {};
  weakKeys.forEach(function (k) { weakSet[k] = 1; });
  pickBy(pool.filter(function (q) { return weakSet[topicKey(q)]; }), nWeak, function (q) {
    var tt = a.topicTheta[topicKey(q)];
    return (tt ? tt.t : bfAdaptTheta(q.subject)) + 0.2;
  });
  /* 30% due SRS, oldest-due first. */
  var dueGot = 0;
  for (var di = 0; di < dueIds.length && dueGot < nDue && picked.length < n; di++) {
    var dq = QBYID[dueIds[di]];
    if (!dq || pickedIds[dq.id] || !eligible(dq)) continue;
    if ((topicCounts[topicKey(dq)] || 0) >= topicCap) continue;
    take(dq); dueGot += 1;
  }
  /* 20% at-level breadth, subjects weighted by (1 - mastery). */
  var stats = bfSubjectStats(), mastery = {}, coverage = {};
  stats.forEach(function (r) { mastery[r.subject] = r.mastery / 100; coverage[r.subject] = r.coverage; });
  var breadthPicked = {};
  var breadthGot = 0, guard = 0;
  while (breadthGot < nBreadth && picked.length < n && guard < 200) {
    guard += 1;
    var subj = SUBJECTS.slice().sort(function (u, v) {
      return ((1 - (mastery[v] || 0)) / (1 + (breadthPicked[v] || 0))) -
             ((1 - (mastery[u] || 0)) / (1 + (breadthPicked[u] || 0)));
    })[0];
    var got1 = pickBy(pool.filter(function (q) { return q.subject === subj; }), 1, function (q) {
      return bfAdaptTheta(q.subject);
    });
    if (!got1) break;
    breadthPicked[subj] = (breadthPicked[subj] || 0) + 1;
    breadthGot += 1;
  }
  /* 10% stretch in subjects with real coverage. */
  pickBy(pool.filter(function (q) { return (coverage[q.subject] || 0) > 0.2; }), nStretch, function (q) {
    return bfAdaptTheta(q.subject) + 0.8;
  });
  /* Fill any shortfall at level. */
  if (picked.length < n) {
    pickBy(pool, n - picked.length, function (q) { return bfAdaptTheta(q.subject); });
  }
  return shuffle(picked);
}

/* ---- essay rubric + missing issues (Write hub) ---- */
function bfRubricData() { return bfSub().essayRubric || null; }
function bfNormText(t) {
  return String(t || "").toLowerCase()
    .replace(/[‘’]/g, "'").replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ").trim();
}
function bfCanonText(t, syn) {
  var out = " " + bfNormText(t) + " ";
  Object.keys(syn || {}).forEach(function (k) {
    var from = " " + bfNormText(k) + " ", to = " " + bfNormText(syn[k]) + " ";
    while (out.indexOf(from) >= 0) out = out.replace(from, to);
  });
  return out.trim();
}
function bfMissingIssues(subject, promptText, answerText, expectedIds) {
  var data = bfRubricData();
  var label = "BarForge-created keyword approximation; not an official grade";
  if (!data || !data.subjects || !data.subjects[subject]) {
    return { subject: subject, triggeredIssues: [], perIssue: [], missingIssues: [],
      issueSpottingEstimate: { points: 0, of: 40, confidence: "low" }, label: label,
      note: "Rubric chunk (bf-sub6.js) is not loaded, or this subject has no checklist." };
  }
  var checklist = data.subjects[subject].issueChecklist || [];
  var syn = (data.missingIssuesLogic && data.missingIssuesLogic.synonymMap) || {};
  var promptNorm = bfCanonText(promptText, syn);
  var candidates;
  if (expectedIds && expectedIds.length) {
    candidates = checklist.filter(function (c) { return expectedIds.indexOf(c.id) >= 0; });
  } else {
    candidates = checklist.filter(function (c) {
      return (c.triggerKeywords || []).some(function (k) {
        return promptNorm.indexOf(bfCanonText(k, syn)) >= 0;
      });
    });
  }
  var paragraphs = String(answerText || "").split(/\n+/).map(function (p) {
    return bfCanonText(p, syn);
  }).filter(Boolean);
  if (!paragraphs.length) paragraphs = [""];
  var markers = ["because", "here", "the fact that", "therefore", "however"];
  var frac = { applied: 1, spotted: 0.6, mentioned: 0.3, missed: 0 };
  var perIssue = candidates.map(function (c) {
    var strong = (c.triggerKeywords || []).concat([c.issue]).map(function (k) {
      return bfCanonText(k, syn);
    }).filter(Boolean);
    var evidence = null, status = "missed";
    paragraphs.forEach(function (para) {
      strong.forEach(function (k) {
        var idx = para.indexOf(k);
        if (idx < 0) return;
        if (!evidence) evidence = k;
        /* Negation guard: "no <issue> issue" is spotted, never applied. */
        var before = para.slice(Math.max(0, idx - 30), idx);
        var negated = /\b(no|not|never|without)\s+(\w+\s+){0,2}$/.test(before);
        var elementHits = keyTerms(c.rulePrompt || "").filter(function (t) {
          return para.indexOf(t) >= 0;
        }).length;
        var hasMarker = markers.some(function (m) { return para.indexOf(m) >= 0; });
        if (!negated && (elementHits >= 2 || hasMarker)) status = "applied";
        else if (status !== "applied") status = "spotted";
      });
    });
    if (status === "missed") {
      var weak = keyTerms(c.issue || "").concat(
        Object.keys(syn).filter(function (k) {
          return strong.join(" ").indexOf(bfCanonText(syn[k], syn)) >= 0;
        }).map(function (k) { return bfCanonText(k, syn); }));
      var hit = weak.filter(function (w) {
        return w && paragraphs.some(function (para) { return para.indexOf(w) >= 0; });
      })[0];
      if (hit) { status = "mentioned"; evidence = hit; }
    }
    return { id: c.id, issue: c.issue, status: status, evidence: evidence,
      rulePrompt: c.rulePrompt, commonMiss: c.commonMiss, nyNote: c.nyNote || null,
      weightTier: c.weightTier || "core", fraction: frac[status] };
  });
  var missing = perIssue.filter(function (r) { return r.status === "missed"; })
    .sort(function (u, v) { return (u.weightTier === "core" ? 0 : 1) - (v.weightTier === "core" ? 0 : 1); })
    .concat(perIssue.filter(function (r) { return r.status === "mentioned"; }));
  var mean = perIssue.length
    ? perIssue.reduce(function (acc, r) { return acc + r.fraction; }, 0) / perIssue.length : 0;
  return {
    subject: subject,
    triggeredIssues: perIssue.map(function (r) { return r.id; }),
    perIssue: perIssue,
    missingIssues: missing.map(function (r) {
      return { id: r.id, issue: r.issue, status: r.status, rulePrompt: r.rulePrompt,
        commonMiss: r.commonMiss, nyNote: r.nyNote };
    }),
    issueSpottingEstimate: {
      points: Math.round(40 * mean * 10) / 10, of: 40,
      confidence: expectedIds && expectedIds.length ? "high" : (perIssue.length ? "medium" : "low")
    },
    label: label
  };
}
function bfEssayRubricScore(essay, draft) {
  var analysis = typeof bfEssayAnalysis === "function" ? bfEssayAnalysis(essay.id) : null;
  var prompt = [essay.text || "", (essay.asked || []).join("\n"),
    analysis && analysis.keywordIssues ? analysis.keywordIssues.join("\n") : "",
    analysis && analysis.callOfQuestion ? analysis.callOfQuestion.join("\n") : ""].join("\n");
  /* Essay subjects "Criminal Law" / "Criminal Procedure" share one checklist. */
  var subject = /^(Criminal Law|Criminal Procedure)$/.test(essay.subject)
    ? "Criminal Law & Procedure" : essay.subject;
  var base = bfMissingIssues(subject, prompt, draft || "", null);
  /* Union with checklist items matching the curated keywordIssues (>=2 shared
     key terms with issue name + trigger keywords), so a curated issue is not
     lost just because its exact trigger phrase is absent from the prompt. */
  var data = bfRubricData();
  if (data && data.subjects[subject] && analysis && analysis.keywordIssues) {
    var ids = base.triggeredIssues.slice();
    data.subjects[subject].issueChecklist.forEach(function (c) {
      if (ids.indexOf(c.id) >= 0) return;
      var terms = keyTerms(c.issue + " " + (c.triggerKeywords || []).join(" "));
      var hit = analysis.keywordIssues.some(function (k) {
        var kt = keyTerms(k);
        return kt.filter(function (t) { return terms.indexOf(t) >= 0; }).length >= 2;
      });
      if (hit) ids.push(c.id);
    });
    if (ids.length > base.triggeredIssues.length) {
      var merged = bfMissingIssues(subject, prompt, draft || "", ids);
      merged.issueSpottingEstimate.confidence = "medium";
      return merged;
    }
  }
  return base;
}
function bfRubricBand(total) {
  var data = bfRubricData();
  var bands = (data && data.scoringRubric && data.scoringRubric.bands) || [];
  for (var i = 0; i < bands.length; i++) if (total >= bands[i].min) return bands[i];
  return { label: "Beginning", meaning: "" };
}
function bfEssayRubricPanelHtml(essay, draft, compact) {
  var data = bfRubricData();
  if (!data) {
    return '<div class="card mt"><h2>Essay rubric &amp; missing issues</h2>' +
      '<p class="small dim" style="line-height:1.6;margin:0">Rubric chunk (bf-sub6.js) is not loaded in this shell yet.</p></div>';
  }
  var r = (typeof S !== "undefined" && S && S.rubricResult && S.essay && S.essay.id === essay.id)
    ? S.rubricResult : null;
  var html = '<div class="card mt"><h2>Essay rubric &amp; missing issues</h2>' +
    '<p class="small dim" style="line-height:1.6;margin:0">BarForge-created study rubric and keyword approximation — ' +
    'not an official NCBE/MEE grading standard, model answer, or score prediction. Keyword presence is evidence of ' +
    'spotting, not proof of correct analysis.</p>' +
    '<button type="button" class="goldbtn full mt" data-act="bfRubricScore">Score my draft — missing issues</button>';
  if (r) {
    var self = (bfX().essayRubric || {})[essay.id] || {};
    var dims = data.scoringRubric.dimensions || [];
    var selfPoints = 0, selfDone = 0;
    dims.forEach(function (d) {
      if (d.id === "issue-spotting") return;
      if (typeof self[d.id] === "number") { selfPoints += d.points * self[d.id]; selfDone += 1; }
    });
    var total = Math.round((r.issueSpottingEstimate.points + selfPoints) * 10) / 10;
    var band = bfRubricBand(total);
    html += '<p class="small mt" style="line-height:1.65;margin-bottom:0">Issue spotting estimate: <strong class="gold num">' +
      r.issueSpottingEstimate.points + " / 40</strong> (confidence: " + esc(r.issueSpottingEstimate.confidence) +
      ") across " + r.triggeredIssues.length + " triggered checklist issue(s). Untriggered checklist items never count against you.</p>";
    if (r.perIssue.length) {
      html += r.perIssue.map(function (row) {
        var mark = row.status === "applied" ? "✓ Applied" : row.status === "spotted" ? "◐ Spotted" :
          row.status === "mentioned" ? "◐ Mentioned only" : "✗ Missed";
        return '<p class="small" style="line-height:1.6;margin:.375rem 0 0">' + mark + ": <strong>" +
          esc(row.issue) + "</strong>" + (row.evidence ? ' <span class="dim">(matched: “' + esc(row.evidence) + '”)</span>' : "") + "</p>";
      }).join("");
    } else {
      html += '<p class="small dim" style="line-height:1.6">No checklist issues were triggered by this prompt — judge against the sample answers.</p>';
    }
    if (r.missingIssues.length) {
      html += '<h3 style="margin:1rem 0 .375rem">Missing issues (' + r.missingIssues.length + ")</h3>" +
        r.missingIssues.slice(0, 8).map(function (m) {
          return '<p class="small" style="line-height:1.65;margin:0 0 .5rem"><strong class="gold">' + esc(m.issue) +
            "</strong> — " + esc(m.rulePrompt || "") + "<br><span class=\"dim\">Common miss: " + esc(m.commonMiss || "") +
            (m.nyNote ? "<br>" + esc(m.nyNote) : "") + "</span></p>";
        }).join("") +
        (r.missingIssues.length > 8 ? '<p class="small dim">Showing first 8 of ' + r.missingIssues.length + " missing issues.</p>" : "");
    }
    if (!compact) {
      html += '<h3 style="margin:1rem 0 .375rem">Self-grade the other dimensions</h3>' +
        dims.filter(function (d) { return d.id !== "issue-spotting"; }).map(function (d) {
          var cur = self[d.id];
          return '<p class="small" style="line-height:1.6;margin:.75rem 0 .25rem"><strong>' + esc(d.name) +
            " (" + d.points + ' pts)</strong><br><span class="dim">Full: ' + esc(d.descriptors.full) + "</span></p>" +
            '<div class="grid3">' + [[0, "Minimal"], [0.5, "Partial"], [1, "Full"]].map(function (o) {
              var on = cur === o[0];
              return '<button type="button" class="ghostbtn" data-act="bfRubricSelf" data-dim="' + esc(d.id) +
                '" data-frac="' + o[0] + '" aria-pressed="' + on + '"' +
                (on ? ' style="outline:2px solid #e8cd6a"' : "") + ">" + o[1] + "</button>";
            }).join("") + "</div>";
        }).join("") +
        '<p class="small mt" style="line-height:1.65">Rubric total so far: <strong class="gold num">' + total +
        " / 100</strong> — " + esc(band.label) + ". " + esc(band.meaning) +
        (selfDone < dims.length - 1 ? " Self-grade every dimension for a complete total." : "") +
        " Study feedback only, never an official grade.</p>";
    }
  }
  return html + "</div>";
}
function bfRenderEssayRubric() {
  var data = bfRubricData();
  if (!data) return bfMsgHtml("Essay Rubric", "Rubric chunk (bf-sub6.js) is not loaded in this shell yet.");
  var dims = data.scoringRubric.dimensions || [], bands = data.scoringRubric.bands || [];
  var totalItems = Object.keys(data.subjects).reduce(function (acc, s) {
    return acc + (data.subjects[s].issueChecklist || []).length;
  }, 0);
  var html = backHead("Essay Rubric & Missing Issues") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + esc(data.meta.label) +
    ". Score a draft inside any essay (Write → Essays): triggered issues are checked by keyword, " +
    "missing issues are listed with the rule prompt and common miss, and the other dimensions are self-graded. " +
    totalItems + " checklist issues across " + Object.keys(data.subjects).length + " subjects.</p>" +
    '<h2 class="mt2">Scoring rubric (100 points)</h2><div class="stack">' +
    dims.map(function (d) {
      return '<div class="card" style="padding:.875rem"><p class="small" style="margin:0;line-height:1.65"><strong class="gold">' +
        esc(d.name) + " — " + d.points + ' pts</strong><br>Full: ' + esc(d.descriptors.full) +
        "<br>Partial: " + esc(d.descriptors.partial) + "<br>Minimal: " + esc(d.descriptors.minimal) + "</p></div>";
    }).join("") + "</div>" +
    '<h2 class="mt2">Bands</h2><div class="card">' +
    bands.map(function (b) {
      return '<div class="statrow"><span class="small"><strong class="gold num">' + b.min + '+</strong> ' +
        esc(b.label) + '</span><span class="small dim" style="text-align:right">' + esc(b.meaning) + "</span></div>";
    }).join("") + "</div>" +
    '<h2 class="mt2">Issue checklists</h2>';
  Object.keys(data.subjects).forEach(function (subject) {
    var rows = data.subjects[subject].issueChecklist || [];
    html += '<h3 style="margin:1rem 0 .375rem">' + esc(subject) + ' <span class="dim small">(' + rows.length + " issues)</span></h3>" +
      '<div class="stack">' + rows.map(function (c) {
        return '<div class="card" style="padding:.875rem"><p class="small" style="margin:0;line-height:1.65"><strong>' +
          esc(c.issue) + '</strong> <span class="dim">(' + esc(c.weightTier || "core") + ")</span><br>" +
          esc(c.rulePrompt || "") + '<br><span class="dim">Common miss: ' + esc(c.commonMiss || "") +
          (c.nyNote ? "<br>" + esc(c.nyNote) : "") + "</span></p></div>";
      }).join("") + "</div>";
  });
  return html;
}

/* ---- substance chunks (bf-sub1..6.js): window.BF.sub ---- */
function bfSub() { return (window.BF && window.BF.sub) || {}; }
function bfLectures() {
  var s = bfSub();
  var lectures = (s.lecturesA || []).concat(s.lecturesB || []);
  var deepPages = s.deepPages || null;
  if (deepPages) lectures.forEach(function (lec) {
    if (lec && lec.id && deepPages[lec.id] && !lec.deepPage) lec.deepPage = deepPages[lec.id];
  });
  return lectures;
}
function bfDeepPageHtml(lec) {
  var d = lec && lec.deepPage;
  if (!d) return "";
  function list(title, items) {
    return (items && items.length)
      ? '<h3 style="margin:1rem 0 .375rem">' + esc(title) + '</h3><ul style="margin:0;padding-left:1.25rem;line-height:1.65">' +
        items.map(function (t) { return '<li class="small">' + esc(t) + "</li>"; }).join("") + "</ul>"
      : "";
  }
  return '<div class="card mb"><h2>Deep page</h2>' +
    '<p style="line-height:1.7;margin:0">' + esc(d.deepExplanation || "") + "</p>" +
    list("Elements", d.elements) + list("Exceptions", d.exceptions) + list("Traps", d.traps) +
    (d.example ? '<h3 style="margin:1rem 0 .375rem">Example</h3><p class="small" style="line-height:1.65;margin:0">' + esc(d.example) + "</p>" : "") +
    (d.nyNote ? '<h3 style="margin:1rem 0 .375rem">New York note</h3><p class="small" style="line-height:1.65;margin:0">' + esc(d.nyNote) + "</p>" : "") +
    (d.writingMove ? '<h3 style="margin:1rem 0 .375rem">Writing move</h3><p class="small" style="line-height:1.65;margin:0">' + esc(d.writingMove) + "</p>" : "") +
    (d.label ? '<p class="small dim" style="line-height:1.6;margin:.75rem 0 0">' + esc(d.label) + "</p>" : "") +
    "</div>";
}
function bfPtAll() {
  var sub = (bfSub().performanceTasks || []).map(function (p) {
    return [p.title + " (" + p.subject + ")", p.task + "\n\nScoring notes: " + p.scoringNotes +
      "\n\n" + (p.label || "BarForge-created practice; not official.")];
  });
  return sub.concat(BF_PT);
}
function bfGlossaryAll() {
  var seen = {}, out = [];
  (bfSub().glossary || []).forEach(function (g) {
    var k = String(g.term).toLowerCase();
    if (!seen[k]) { seen[k] = 1; out.push([g.term, g.definition]); }
  });
  BF_GLOSSARY.forEach(function (g) {
    var k = String(g[0]).toLowerCase();
    if (!seen[k]) { seen[k] = 1; out.push(g); }
  });
  return out;
}
function bfMnemonicsAll() {
  var sub = (bfSub().mnemonics || []).map(function (m) { return [m.topic, m.hook]; });
  return sub.concat(BF_MNEMONICS);
}
function bfSubNote() {
  var s = bfSub();
  return s.meta && s.meta.label ? s.meta.label : "BarForge-created study material — never official.";
}
function bfRenderOutlines() {
  var outlines = bfSub().outlines || [];
  if (!outlines.length) return bfMsgHtml("Subject Outlines", "Outline chunks (bf-sub2.js) are not loaded in this shell yet.");
  if (S.subject) {
    var o = outlines.filter(function (x) { return x.subject === S.subject; })[0];
    if (o) {
      return backHead(o.subject + " Outline") +
        '<p class="small dim" style="margin-top:0;line-height:1.6">' + esc(o.label || bfSubNote()) + "</p>" +
        o.sections.map(function (sec) {
          return '<h2 class="mt2">' + esc(sec.section) + '</h2><div class="stack">' +
            sec.rules.map(function (r) {
              return '<div class="card" style="padding:.875rem"><p class="small" style="margin:0;line-height:1.65">' + esc(r.rule) +
                '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65"><strong class="gold">Trap:</strong> ' + esc(r.trap) + "</p></div>";
            }).join("") + "</div>";
        }).join("") +
        (o.cardTopics && o.cardTopics.length ? '<h2 class="mt2">Card topics</h2><p class="small dim" style="line-height:1.7">' +
          esc(o.cardTopics.map(function (t) { return typeof t === "string" ? t : t.topic + " (" + t.cards + ")"; }).join(" · ")) + "</p>" : "");
    }
  }
  return backHead("Subject Outlines") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Nine subject outlines, essentials only: rule + trap per topic. ' + esc(bfSubNote()) + '</p><div class="stack">' +
    outlines.map(function (o) {
      var rules = o.sections.reduce(function (a, sec) { return a + sec.rules.length; }, 0);
      return bfRow("bfOutline", o.subject, o.sections.length + " sections · " + rules + " rules with traps", rules,
        ' data-subject="' + esc(o.subject) + '"');
    }).join("") + "</div>";
}
function bfMsgHtml(title, line) {
  return backHead(title) + '<div class="card center"><p style="line-height:1.65">' + esc(line) +
    '</p><button type="button" class="goldbtn full" data-act="home">Back to home</button></div>';
}
function bfRenderBlackletter() {
  var all = bfSub().blackletter || [];
  if (!all.length) return bfMsgHtml("Black-Letter Rules", "Black-letter chunk (bf-sub2.js) is not loaded in this shell yet.");
  var term = (S.term || "").trim().toLowerCase(), subj = S.subject || "All";
  var rows = all.filter(function (r) {
    if (subj !== "All" && r.subject !== subj) return false;
    return !term || (r.subject + " " + r.section + " " + r.rule + " " + r.trap).toLowerCase().indexOf(term) >= 0;
  });
  return backHead("Black-Letter Rules") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + all.length + " rules, each with its trap. Rule and article numbers always carry their name.</p>" +
    '<label class="lbl small" for="bf-bl-search">Search black-letter rules</label>' +
    '<input id="bf-bl-search" class="field mb" placeholder="e.g. hearsay, Erie, battery, CPLR…" data-bind="bfBl" value="' + esc(S.term || "") + '" />' +
    '<div class="chips">' + ["All"].concat(SUBJECTS).map(function (s) {
      return '<button type="button" class="chip' + (subj === s ? " active" : "") + '" data-act="bfBlSubject" data-subject="' +
        esc(s) + '" aria-pressed="' + (subj === s) + '">' + esc(s) + "</button>";
    }).join("") + "</div>" +
    '<p class="small dim">' + rows.length + ' rules</p><div class="stack">' +
    rows.slice(0, 120).map(function (r) {
      return '<div class="card" style="padding:.875rem"><p class="kicker">' + esc(r.subject) + " · " + esc(r.section) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(r.rule) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65"><strong class="gold">Trap:</strong> ' + esc(r.trap) + "</p></div>";
    }).join("") + "</div>" +
    (rows.length > 120 ? '<p class="small dim center mt">Showing first 120 — search or pick a subject to narrow it down.</p>' : "");
}
function bfRenderNyDist() {
  var rows = bfSub().nyDistinctions || [];
  if (!rows.length) return bfMsgHtml("New York Distinctions", "New York distinctions chunk (bf-sub3.js) is not loaded in this shell yet.");
  return backHead("New York Distinctions") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + rows.length + " flagged New York distinctions — New York rule side-by-side with the federal/general rule, trap and example. " + esc(bfSubNote()) + '</p><div class="stack">' +
    rows.map(function (r) {
      return '<div class="card" style="padding:.875rem"><p class="kicker">' + esc(r.flag || "NY DISTINCTION") + " · " + esc(r.subject) + "</p>" +
        (r.title ? '<p class="small" style="margin:.375rem 0 0;line-height:1.65"><strong>' + esc(r.title) + "</strong></p>" : "") +
        '<div class="bf-nycompare"><div class="bf-nycol bf-nycol-ny"><p class="small" style="margin:0;line-height:1.65"><strong class="gold">New York</strong><br>' + esc(r.nyRule || r.distinction || "") + '</p></div>' +
        '<div class="bf-nycol"><p class="small" style="margin:0;line-height:1.65"><strong class="gold">Federal / general</strong><br>' + esc(r.federalOrGeneral || "Same as the general rule — the New York point is the flagged trap below.") + "</p></div></div>" +
        '<p class="small" style="margin:.375rem 0 0;line-height:1.65"><strong class="gold">Trap:</strong> ' + esc(r.trap) + "</p>" +
        (r.example ? '<p class="small" style="margin:.375rem 0 0;line-height:1.65"><strong class="gold">Example:</strong> ' + esc(r.example) + "</p>" : "") + "</div>";
    }).join("") + "</div>" +
    '<button type="button" class="goldbtn full mt" data-act="bfStart" data-kind="cplrCards">Drill CPLR cards</button>';
}
function bfRenderTraps() {
  var rows = bfSub().traps || [];
  if (!rows.length) return bfMsgHtml("Trap Library", "Trap chunk (bf-sub3.js) is not loaded in this shell yet.");
  var term = (S.term || "").trim().toLowerCase();
  var shown = rows.filter(function (r) {
    return !term || (r.subject + " " + r.trap).toLowerCase().indexOf(term) >= 0;
  });
  return backHead("Trap Library") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + rows.length + " exam traps across all nine subjects.</p>" +
    '<label class="lbl small" for="bf-trap-search">Search traps</label>' +
    '<input id="bf-trap-search" class="field mb" placeholder="Search traps…" data-bind="bfTrap" value="' + esc(S.term || "") + '" />' +
    '<div class="stack">' + shown.map(function (r) {
      return '<div class="card" style="padding:.875rem"><p class="kicker">' + esc(r.subject) +
        '</p><p class="small" style="margin:.375rem 0 0;line-height:1.65">' + esc(r.trap) + "</p></div>";
    }).join("") + "</div>";
}
function bfRenderSubjChecklists() {
  var rows = bfSub().checklists || [];
  if (!rows.length) return bfMsgHtml("Subject Checklists", "Checklist chunk (bf-sub3.js) is not loaded in this shell yet.");
  var x = bfX();
  return backHead("Subject Checklists") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">Issue checklists per subject — run one before every essay and test. Checkboxes save on this device.</p>' +
    rows.map(function (c) {
      var done = c.steps.filter(function (_, i) { return x.checklists["subj-" + c.subject + "-" + i]; }).length;
      return '<h2 class="mt2">' + esc(c.subject) + ' <span class="dim small">(' + done + "/" + c.steps.length + ')</span></h2><div class="stack">' +
        c.steps.map(function (step, i) {
          var on = !!x.checklists["subj-" + c.subject + "-" + i];
          return '<button type="button" class="rowbtn" data-act="bfSubjCheck" data-subject="' + esc(c.subject) +
            '" data-i="' + i + '" aria-pressed="' + on + '"><span class="grow"><span class="t" style="font-weight:500">' +
            (on ? "☑ " : "☐ ") + esc(step) + "</span></span></button>";
        }).join("") + "</div>";
    }).join("");
}
function bfRenderLectures() {
  var lectures = bfLectures();
  if (!lectures.length) return bfMsgHtml("Lectures", "Lecture chunks (bf-sub4.js and bf-sub5.js) are not loaded in this shell yet.");
  if (S.lecIdx != null && lectures[S.lecIdx]) {
    var lec = lectures[S.lecIdx];
    var deep = lec.deep || [];
    return backHead(lec.series) +
      '<p class="kicker">' + esc(lec.series) + " · Part " + esc(lec.part) + "</p>" +
      '<h2 style="font-size:1.25rem;margin:.375rem 0;line-height:1.4">' + esc(lec.title) + "</h2>" +
      '<p class="small dim" style="margin:0 0 1rem">' + esc(lec.subject) + " · " + fmtClock(lec.durationSec || 0) +
      " · " + esc(lec.label || "BarForge-created lecture text") + "</p>" +
      '<div class="card mb"><h2>Simplified explanation</h2><p style="line-height:1.7;margin:0">' +
      esc(lec.simplified && lec.simplified.summary || "") + "</p>" +
      ((lec.simplified && lec.simplified.keyRulesAndTraps) || []).map(function (t) {
        return '<p class="small" style="line-height:1.65;margin:.5rem 0 0">' + esc(t) + "</p>";
      }).join("") + "</div>" +
      bfLectureChaptersHtml(lec) +
      bfDeepPageHtml(lec) +
      (Array.isArray(deep) && deep.length ?
        '<div class="card mb"><h2>Deep dive</h2>' +
        deep.map(function (sec, secI) {
          return (sec.heading ? '<h3 id="bf-lec-sec-' + secI + '" style="margin:1rem 0 .375rem">' + esc(sec.heading) + "</h3>" : "") +
            '<p class="preline" style="line-height:1.7;margin:0">' + esc(sec.text || "") + "</p>";
        }).join("") + "</div>" : "") +
      '<div class="grid2"><button type="button" class="goldbtn" data-act="bfHearText" data-text="' +
      esc(lec.title + ". " + (lec.simplified && lec.simplified.summary || "")) + '">🔊 Hear simplified</button>' +
      '<button type="button" class="ghostbtn" data-act="podcasts">Podcast audio</button></div>';
  }
  var series = [];
  lectures.forEach(function (l) { if (series.indexOf(l.series) < 0) series.push(l.series); });
  return backHead("Lectures — Simplified + Deep") +
    '<p class="small dim" style="margin-top:0;line-height:1.6">' + lectures.length +
    " lectures merged from both chunks: simplified explanation (must-know rule + biggest trap) plus deep dive. Audio lives in Podcasts.</p>" +
    series.map(function (name) {
      return '<h2 class="mt2">' + esc(name) + '</h2><div class="stack">' +
        lectures.map(function (l, i) { return { l: l, i: i }; })
          .filter(function (x) { return x.l.series === name; })
          .map(function (x) {
            return bfRow("bfLecture", "Part " + x.l.part + " — " + x.l.title,
              x.l.subject + " · " + fmtClock(x.l.durationSec || 0) + " · " + bfSnippet(x.l.simplified && x.l.simplified.summary || "", 110),
              "", ' data-i="' + x.i + '"');
          }).join("") + "</div>";
    }).join("");
}
function bfEssayAnalysis(id) {
  return (bfSub().essayAnalysis || []).filter(function (a) { return a.id === id; })[0] || null;
}
function bfEssayAnalysisHtml(e) {
  var a = bfEssayAnalysis(e.id);
  if (!a) return "";
  return '<div class="card mt"><h2>BarForge essay analysis</h2>' +
    '<p class="small dim" style="line-height:1.6;margin:0">' + esc(a.analysisLabel) + "</p>" +
    (a.keywordIssues && a.keywordIssues.length ? '<p class="small" style="line-height:1.65"><strong class="gold">Keyword issues:</strong> ' +
      esc(a.keywordIssues.join(" · ")) + "</p>" : "") +
    (a.callOfQuestion && a.callOfQuestion.length ? '<p class="small gold" style="font-weight:600;margin:.75rem 0 .375rem">Call of the question</p><ol style="margin:0;padding-left:1.25rem;line-height:1.65">' +
      a.callOfQuestion.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ol>" : "") +
    (a.checklist && a.checklist.length ? '<p class="small gold" style="font-weight:600;margin:.75rem 0 .375rem">Subject checklist</p>' +
      a.checklist.map(function (c) { return '<p class="small" style="line-height:1.6;margin:0 0 .25rem">☐ ' + esc(c) + "</p>"; }).join("") : "") +
    (a.method && a.method.length ? '<p class="small gold" style="font-weight:600;margin:.75rem 0 .375rem">Method</p>' +
      a.method.map(function (m) { return '<p class="small" style="line-height:1.6;margin:0 0 .25rem">' + esc(m) + "</p>"; }).join("") : "") +
    "</div>";
}


/* ============================================================
   Highlighter -> My Highlight Cards + Notebook (Dec 17, 2026)
   Select text anywhere in app content (mouse + touch): a floating
   bar offers "Highlight -> Card" with a notebook choice (Outlines /
   Black Letter Rules, auto-suggested by source screen, switchable
   before saving). Saving creates ONE shared entry stored in both
   P.x.hlCards (the "My Highlight Cards" deck inside Flashcards,
   Know/Don't know + SRS via the existing c: keys + mistakes list)
   and P.x.hlNotebook (Notebook tabs: Mistakes / Outlines / Black
   Letter Rules), and adds the phrase to the existing
   P.x.highlights[sourceKey] so it stays <mark>-ed on return.
   Additive only: LS_KEY, bank counts, hubs and old progress are
   untouched; export/import carries the arrays in P.x.
   ============================================================ */
var BF_HL = { text: "", source: null, section: "outlines", bar: null, sheet: null,
  toast: null, els: {}, timer: null, suppressClickUntil: 0, sheetOpen: false };
function bfHlNorm(t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
function bfHlSectionLabel(section) { return section === "blackletter" ? "Black Letter Rules" : "Outlines"; }
function bfHlSanitizeEntry(e) {
  if (!e || typeof e !== "object") return null;
  var text = String(e.back || e.text || "").trim();
  if (!text) return null;
  var src = (e.source && typeof e.source === "object") ? e.source : {};
  var source = {
    kind: String(src.kind || "screen"), key: String(src.key || "screen:home"),
    label: String(src.label || "BarForge"), subject: String(src.subject || e.subject || ""),
    topic: String(src.topic || e.topic || ""), ref: src.ref == null ? "" : src.ref,
    screen: String(src.screen || "")
  };
  return {
    id: String(e.id || ("hl-" + Math.random().toString(36).slice(2, 10))),
    front: String(e.front || (source.label + ": What does this say — what is the rule?")),
    back: text, text: text,
    section: e.section === "blackletter" ? "blackletter" : "outlines",
    note: String(e.note || ""),
    tags: Array.isArray(e.tags) ? e.tags.map(function (t) { return String(t); }).filter(Boolean)
      : String(e.tags || "").split(",").map(function (t) { return t.trim(); }).filter(Boolean),
    subject: String(e.subject || source.subject || ""), topic: String(e.topic || source.topic || ""),
    source: source,
    createdAt: e.createdAt || new Date().toISOString(),
    updatedAt: e.updatedAt || e.createdAt || new Date().toISOString()
  };
}
/* hlCards and hlNotebook hold the SAME entry objects (one highlight =
   one card + one notebook entry); after a JSON reload/import they are
   re-unified here by id, deduped by normalized text + source key. */
function bfHlSyncArrays(x) {
  /* Already unified (same array reference): entries were sanitized when
     unified or on save, so bfX() stays cheap on every render. */
  if (Array.isArray(x.hlCards) && x.hlCards === x.hlNotebook) return x.hlCards;
  if (!Array.isArray(x.hlCards)) x.hlCards = [];
  if (!Array.isArray(x.hlNotebook)) x.hlNotebook = [];
  var byId = {}, order = [];
  x.hlNotebook.concat(x.hlCards).forEach(function (raw) {
    var e = bfHlSanitizeEntry(raw);
    if (!e) return;
    if (!byId[e.id]) { byId[e.id] = e; order.push(e.id); }
  });
  var seen = {}, entries = [];
  order.forEach(function (id) {
    var e = byId[id], k = bfHlNorm(e.back) + "|" + e.source.key;
    if (seen[k]) return;
    seen[k] = 1; entries.push(e);
  });
  x.hlCards = entries;
  x.hlNotebook = entries;
  return entries;
}
function bfHlEntries() { return bfX().hlNotebook || []; }
function bfHlFind(id) {
  var found = null;
  bfHlEntries().forEach(function (e) { if (e.id === id) found = e; });
  return found;
}
function bfHlSuggestSection(source) {
  if (!source) return "outlines";
  if (["blackletter", "nydist", "rules", "nyle", "mpre"].indexOf(source.kind) >= 0) return "blackletter";
  if (source.kind === "card" && /CPLR/i.test(source.topic + " " + source.label)) return "blackletter";
  return "outlines";
}
function bfHlSourceInfo() {
  var screen = (S && S.screen) || "home";
  function src(kind, key, label, subject, topic, ref) {
    return { kind: kind, key: key, label: label, subject: subject || "", topic: topic || "",
      ref: ref == null ? "" : ref, screen: screen };
  }
  if ((screen === "quiz" || screen === "speak" || screen === "test" || screen === "drill") &&
      S.questions && S.questions[S.index]) {
    var q = S.questions[S.index];
    return src("question", "q:" + q.id, q.subject + " question", q.subject, bfTopicOf(q).topic, q.id);
  }
  if (screen === "browseDetail" && S.question) {
    return src("question", "q:" + S.question.id, S.question.subject + " question",
      S.question.subject, bfTopicOf(S.question).topic, S.question.id);
  }
  if (screen === "cardsRun" && S.cards && S.cards[S.index]) {
    var c = S.cards[S.index];
    return src("card", "c:" + c.id, c.subject + " flashcard · " + cardTitle(c), c.subject, c.topic, c.id);
  }
  if (screen === "essayDetail" && S.essay) {
    return src("essay", "e:" + S.essay.id, S.essay.exam + " Essay " + S.essay.number + " · " + S.essay.subject,
      S.essay.subject, "", S.essay.id);
  }
  if (screen === "podcastDetail" && S.episode) {
    var pi = PODCASTS.indexOf(S.episode);
    return src("podcast", "p:" + pi, S.episode.title + " (transcript)", S.episode.subject, S.episode.series, pi);
  }
  if (screen === "lectures" && S.lecIdx != null && bfLectures()[S.lecIdx]) {
    var lec = bfLectures()[S.lecIdx];
    return src("lecture", "lec:" + (lec.id || S.lecIdx), lec.title, lec.subject, lec.series, S.lecIdx);
  }
  if (screen === "outlines" && S.subject) {
    return src("outline", "outline:" + S.subject, S.subject + " outline", S.subject, "", S.subject);
  }
  if (screen === "blackletter") {
    var bs = S.subject && S.subject !== "All" ? S.subject : "";
    return src("blackletter", "blackletter", "Black-Letter Rules" + (bs ? " · " + bs : ""), bs, "", bs);
  }
  if (screen === "nydist") return src("nydist", "nydist", "New York Distinctions", "", "", "");
  if (screen === "rules") return src("rules", "rules", "Rule Library", "", S.term || "", S.term || "");
  if (screen === "nyle") return src("nyle", "nyle", "NYLE / New York Distinctions", "", "", "");
  if (screen === "mpre") return src("mpre", "mpre", "MPRE Module", "PR & NYLE", "", "");
  if (screen === "caseDetail" && bfCases()[S.caseIdx]) {
    var cs = bfCases()[S.caseIdx];
    return src("case", "case:" + cs.id, cs.name, cs.subject, "", cs.id);
  }
  if (screen === "notebook") {
    return src("notebook", "notebook:" + (S.nbTab || "mistakes"), "Notebook", "", "", S.nbTab || "mistakes");
  }
  var labels = { lectures: "Lectures", outlines: "Subject Outlines", cases: "Case Briefs",
    glossary: "Glossary", traps: "Trap Library", essays: "Essays", podcasts: "Podcasts",
    browse: "Browse Questions", cardsSetup: "Flashcards", searchAll: "Search Everything",
    saved: "Bookmarks, Flags & Notes", patterns: "Wrong-Answer Patterns", home: "BarForge home" };
  return src("screen", "screen:" + screen, labels[screen] || "BarForge", S.subject && S.subject !== "All" ? S.subject : "", "", screen);
}
function bfHlMarkKeys() {
  var keys = [];
  try { var info = bfHlSourceInfo(); if (info && info.key) keys.push(info.key); } catch (err) {}
  var legacy = bfItemKey();
  if (legacy && keys.indexOf(legacy) < 0) keys.push(legacy);
  return keys;
}
function bfHlAddMark(entry) {
  var x = bfX(), key = entry.source.key;
  if (!x.highlights || typeof x.highlights !== "object") x.highlights = {};
  x.highlights[key] = x.highlights[key] || [];
  if (x.highlights[key].indexOf(entry.back) < 0) x.highlights[key].push(entry.back);
}
function bfHlRemoveMark(text, key, exceptId) {
  var x = bfX();
  var stillUsed = bfHlEntries().some(function (e) {
    return e.id !== exceptId && e.source.key === key && e.back === text;
  });
  if (!stillUsed && x.highlights && Array.isArray(x.highlights[key])) {
    x.highlights[key] = x.highlights[key].filter(function (h) { return h !== text; });
    if (!x.highlights[key].length) delete x.highlights[key];
  }
}
function bfHlSaveHighlight(opts) {
  opts = opts || {};
  var text = String(opts.text || opts.back || "").trim().slice(0, 2000);
  if (text.length < 2) return { ok: false, error: "empty" };
  var source = opts.source || bfHlSourceInfo();
  var dup = null;
  bfHlEntries().forEach(function (e) {
    if (e.source.key === source.key && bfHlNorm(e.back) === bfHlNorm(text)) dup = e;
  });
  if (dup) return { ok: false, duplicate: true, entry: dup };
  var now = new Date().toISOString();
  var entry = bfHlSanitizeEntry({
    id: "hl-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
    front: String(opts.front || "").trim() ||
      ((source.topic || source.label) + ": What does this say — what is the rule?"),
    back: text, section: opts.section || bfHlSuggestSection(source),
    note: opts.note || "", tags: opts.tags || [], source: source,
    subject: source.subject || "", topic: source.topic || "",
    createdAt: now, updatedAt: now
  });
  var x = bfX();
  x.hlCards.push(entry);
  if (x.hlNotebook !== x.hlCards) x.hlNotebook.push(entry);
  bfHlAddMark(entry);
  save();
  return { ok: true, entry: entry };
}
function bfHlUpdate(id, fields) {
  var e = bfHlFind(id);
  if (!e) return null;
  fields = fields || {};
  var oldBack = e.back;
  if (fields.front != null && String(fields.front).trim()) e.front = String(fields.front).trim();
  if (fields.back != null && String(fields.back).trim()) { e.back = String(fields.back).trim(); e.text = e.back; }
  if (fields.section === "outlines" || fields.section === "blackletter") e.section = fields.section;
  if (fields.note != null) e.note = String(fields.note);
  if (fields.tags != null) {
    e.tags = Array.isArray(fields.tags) ? fields.tags.map(String).filter(Boolean)
      : String(fields.tags).split(",").map(function (t) { return t.trim(); }).filter(Boolean);
  }
  e.updatedAt = new Date().toISOString();
  if (oldBack !== e.back) { bfHlRemoveMark(oldBack, e.source.key, e.id); bfHlAddMark(e); }
  save();
  return e;
}
function bfHlDelete(id) {
  var e = bfHlFind(id);
  if (!e) return false;
  var x = bfX();
  x.hlCards = x.hlCards.filter(function (c) { return c.id !== id; });
  x.hlNotebook = x.hlCards;
  bfHlRemoveMark(e.back, e.source.key, id);
  delete x.srs["c:" + id];
  P.mc = P.mc.filter(function (cid) { return cid !== id; });
  save();
  return true;
}
function bfHlCardObj(e) {
  return { id: e.id, subject: e.subject || "My Highlight Cards",
    topic: e.topic || bfHlSectionLabel(e.section), front: e.front, back: e.back,
    source: "🖍 Highlighted from " + e.source.label + " · " + bfHlSectionLabel(e.section) + " notebook" };
}
function bfHlDeckCards() { return bfHlEntries().map(bfHlCardObj); }
function bfHlOpenSource(e) {
  if (!e) return;
  var s = e.source, x = bfX();
  if (s.kind === "question" && QBYID[s.ref]) {
    go({ screen: "browseDetail", question: QBYID[s.ref], returnSubject: "All", returnTerm: "" });
  } else if (s.kind === "card" && CBYID[s.ref]) {
    go({ screen: "cardsRun", title: CBYID[s.ref].subject, cards: [CBYID[s.ref]], index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (s.kind === "card" && bfHlFind(s.ref)) {
    go({ screen: "cardsRun", title: "My Highlight Cards", cards: bfHlDeckCards(), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
  } else if (s.kind === "essay") {
    var es = ESSAYS.filter(function (y) { return y.id === s.ref; })[0];
    if (es) go({ screen: "essayDetail", essay: es, draft: x.essayDrafts[es.id] || "", openAnswer: null, returnFilter: "All" });
    else go({ screen: "essays", filter: "All" });
  } else if (s.kind === "podcast" && PODCASTS[Number(s.ref)]) {
    go({ screen: "podcastDetail", episode: PODCASTS[Number(s.ref)] });
  } else if (s.kind === "lecture") {
    go({ screen: "lectures", lecIdx: Number(s.ref) });
  } else if (s.kind === "outline") {
    go({ screen: "outlines", subject: s.ref });
  } else if (s.kind === "blackletter") {
    go({ screen: "blackletter", term: "", subject: s.ref || "All" });
  } else if (s.kind === "nydist") go({ screen: "nydist" });
  else if (s.kind === "rules") go({ screen: "rules", term: s.ref || "" });
  else if (s.kind === "nyle" || s.kind === "mpre") go({ screen: s.kind });
  else if (s.kind === "case") {
    var idx = -1;
    bfCases().forEach(function (c, i) { if (c.id === s.ref) idx = i; });
    go(idx >= 0 ? { screen: "caseDetail", caseIdx: idx } : { screen: "cases" });
  } else if (s.kind === "notebook") {
    go({ screen: "notebook", term: "", subject: "All", nbMsg: "", nbTab: s.ref || "mistakes" });
  } else if (s.screen && s.screen !== "home") {
    go({ screen: s.screen, term: "", subject: "All" });
  } else goHome();
}
/* ---- Notebook tabs + highlight entries ---- */
function bfHlTabsHtml(active) {
  var counts = { mistakes: P.notebook.length, outlines: 0, blackletter: 0 };
  bfHlEntries().forEach(function (e) { counts[e.section] += 1; });
  return '<div class="bf-hl-tabs" role="tablist" aria-label="Notebook sections">' +
    [["mistakes", "Mistakes"], ["outlines", "Outlines"], ["blackletter", "Black Letter Rules"]].map(function (t) {
      return '<button type="button" class="chip' + (active === t[0] ? " active" : "") +
        '" data-act="bfHlTab" data-tab="' + t[0] + '" aria-pressed="' + (active === t[0]) + '">' +
        t[1] + " · " + counts[t[0]] + "</button>";
    }).join("") + "</div>";
}
function bfHlEntryHtml(e) {
  var date = "";
  try { date = localDateStr(new Date(e.createdAt)); } catch (err) { date = String(e.createdAt || "").slice(0, 10); }
  var meta = [e.subject, e.topic].concat(e.tags || []).filter(Boolean);
  var html = '<div class="expl mt nbcard bf-hl-entry" id="hl-entry-' + esc(e.id) + '">' +
    "<h3>🖍 " + esc(bfHlSectionLabel(e.section)) + (e.subject ? " · " + esc(e.subject) : "") + "</h3>" +
    '<p class="small" style="line-height:1.65;margin:.25rem 0"><strong class="gold">Card front:</strong> ' + esc(e.front) + "</p>" +
    '<p class="small" style="line-height:1.7;margin:.25rem 0"><mark>' + esc(e.back) + "</mark></p>" +
    (e.note ? '<p class="small" style="line-height:1.65;margin:.25rem 0"><strong class="gold">Note:</strong> ' + esc(e.note) + "</p>" : "") +
    '<p class="small dim" style="line-height:1.6;margin:.375rem 0">From ' + esc(e.source.label) +
    (date ? " · " + esc(date) : "") + (meta.length ? " · " + esc(meta.join(" · ")) : "") + "</p>";
  if (S.hlEditId === e.id) {
    html += '<label class="lbl small" for="hl-edit-front">Card front (prompt)</label>' +
      '<textarea id="hl-edit-front" class="field" rows="2" data-bind="bfHlEditFront">' + esc(S.hlEditFront || "") + "</textarea>" +
      '<label class="lbl small mt" for="hl-edit-back">Highlighted text (card back)</label>' +
      '<textarea id="hl-edit-back" class="field" rows="3" data-bind="bfHlEditBack">' + esc(S.hlEditBack || "") + "</textarea>" +
      '<p class="small dim" style="margin:.75rem 0 .375rem">Notebook section</p><div class="bf-hl-tabs">' +
      [["outlines", "Outlines"], ["blackletter", "Black Letter Rules"]].map(function (t) {
        return '<button type="button" class="chip' + (S.hlEditSection === t[0] ? " active" : "") +
          '" data-act="bfHlEditSection" data-v="' + t[0] + '" aria-pressed="' + (S.hlEditSection === t[0]) + '">' + t[1] + "</button>";
      }).join("") + "</div>" +
      '<label class="lbl small" for="hl-edit-tags">Tags (comma-separated)</label>' +
      '<input id="hl-edit-tags" class="field" data-bind="bfHlEditTags" value="' + esc(S.hlEditTags || "") + '" />' +
      '<label class="lbl small mt" for="hl-edit-note">Note</label>' +
      '<input id="hl-edit-note" class="field" data-bind="bfHlEditNote" value="' + esc(S.hlEditNote || "") + '" />' +
      '<div class="grid2 mt"><button type="button" class="goldbtn" data-act="bfHlEditSave" data-id="' + esc(e.id) + '">Save changes</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlEditCancel">Cancel</button></div>';
  } else if (S.hlConfirmDeleteId === e.id) {
    html += '<p class="small" style="color:#fca5a5;line-height:1.6">Delete this highlight card, its notebook entry and its mark in the source text?</p>' +
      '<div class="grid2"><button type="button" class="knowbtn no" data-act="bfHlDeleteConfirm" data-id="' + esc(e.id) + '">Yes, delete</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlDeleteCancel">Keep it</button></div>';
  } else {
    html += '<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem">' +
      '<button type="button" class="ghostbtn" data-act="bfHlListen" data-id="' + esc(e.id) + '">🔊 Listen</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlSource" data-id="' + esc(e.id) + '">Open source</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlStudy" data-id="' + esc(e.id) + '">Study card</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlEdit" data-id="' + esc(e.id) + '">Edit</button>' +
      '<button type="button" class="ghostbtn" data-act="bfHlDelete" data-id="' + esc(e.id) + '">Delete</button></div>';
  }
  return html + "</div>";
}
function bfHlRenderSection(section) {
  var term = (S.term || "").trim().toLowerCase();
  var all = bfHlEntries().filter(function (e) { return e.section === section; });
  var shown = all.filter(function (e) {
    if (!term) return true;
    return (e.front + " " + e.back + " " + e.note + " " + (e.tags || []).join(" ") + " " +
      e.subject + " " + e.topic + " " + e.source.label).toLowerCase().indexOf(term) >= 0;
  }).slice().reverse();
  var html = '<p class="small dim" style="margin-top:0;line-height:1.6">' + all.length +
    " highlight" + (all.length === 1 ? "" : "s") + " saved to " + bfHlSectionLabel(section) +
    ". Each one is also a card in <strong>My Highlight Cards</strong> (Flashcards).</p>" +
    '<label class="lbl small" for="nb-search">Search your notebook</label>' +
    '<input id="nb-search" class="field" placeholder="Search highlights, tags, subjects…" data-bind="nbTerm" value="' + esc(S.term || "") + '" />';
  if (!all.length) {
    html += '<div class="card center mt"><p style="font-size:1.125rem;font-weight:600;margin:0">No ' +
      bfHlSectionLabel(section) + ' highlights yet</p>' +
      '<p class="dim" style="line-height:1.65">Select any text in a lecture, outline, black-letter rule, case brief, essay, question, explanation, podcast transcript or flashcard — then tap <strong>🖍 Highlight → Card</strong>. It becomes a flashcard and lands here in your notebook, and the text stays marked where you found it.</p>' +
      '<button type="button" class="goldbtn full" data-act="bfScreen" data-screen="lectures">Open Lectures</button>' +
      '<button type="button" class="ghostbtn full mt" data-act="bfScreen" data-screen="blackletter">Open Black-Letter Rules</button></div>';
  } else if (!shown.length) {
    html += '<div class="card mt center"><p class="dim" style="margin:0">No highlights match that search.</p></div>';
  } else {
    shown.forEach(function (e) { html += bfHlEntryHtml(e); });
  }
  return html;
}
function bfHlClick(act, el) {
  var id = el.getAttribute("data-id");
  switch (act) {
    case "bfHlTab":
      S.nbTab = el.getAttribute("data-tab"); S.hlEditId = null; S.hlConfirmDeleteId = null; render(); return true;
    case "bfHlDeck": {
      var deck = bfHlDeckCards();
      if (!deck.length) {
        go({ screen: "notebook", term: "", subject: "All", nbMsg: "", nbTab: "outlines" });
      } else {
        go({ screen: "cardsRun", title: "My Highlight Cards", cards: shuffle(deck), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
      }
      return true;
    }
    case "bfHlListen": {
      var e1 = bfHlFind(id);
      if (readingAloud) { stopSpeaking(); render(); }
      else if (e1 && !readAloudText(e1.front + " " + e1.back + (e1.note ? " Note. " + e1.note : ""))) {
        bfHlToast("Read-aloud is not supported in this browser.");
      }
      return true;
    }
    case "bfHlSource": bfHlOpenSource(bfHlFind(id)); return true;
    case "bfHlStudy": {
      var e2 = bfHlFind(id);
      if (e2) go({ screen: "cardsRun", title: "My Highlight Cards", cards: [bfHlCardObj(e2)], index: 0, flipped: false, knownCount: 0, mistakesMode: false });
      return true;
    }
    case "bfHlEdit": {
      var e3 = bfHlFind(id);
      if (e3) {
        S.hlEditId = id; S.hlConfirmDeleteId = null;
        S.hlEditFront = e3.front; S.hlEditBack = e3.back; S.hlEditSection = e3.section;
        S.hlEditTags = (e3.tags || []).join(", "); S.hlEditNote = e3.note || "";
        render();
      }
      return true;
    }
    case "bfHlEditSection": S.hlEditSection = el.getAttribute("data-v"); render(); return true;
    case "bfHlEditCancel": S.hlEditId = null; render(); return true;
    case "bfHlEditSave": {
      var updated = bfHlUpdate(id, { front: S.hlEditFront, back: S.hlEditBack,
        section: S.hlEditSection, tags: S.hlEditTags, note: S.hlEditNote });
      S.hlEditId = null;
      if (updated) S.nbTab = updated.section;
      render();
      bfHlToast("Highlight updated.");
      return true;
    }
    case "bfHlDelete": S.hlConfirmDeleteId = id; S.hlEditId = null; render(); return true;
    case "bfHlDeleteCancel": S.hlConfirmDeleteId = null; render(); return true;
    case "bfHlDeleteConfirm":
      bfHlDelete(id); S.hlConfirmDeleteId = null; render();
      bfHlToast("Highlight deleted — card, notebook entry and mark removed.");
      return true;
    case "bfSearchOpen": {
      var e4 = bfHlFind(id);
      if (e4) go({ screen: "notebook", term: "", subject: "All", nbMsg: "", nbTab: e4.section });
      return true;
    }
    default: return false;
  }
}
function bfHlInput(bind, el) {
  switch (bind) {
    case "bfHlEditFront": S.hlEditFront = el.value; return true;
    case "bfHlEditBack": S.hlEditBack = el.value; return true;
    case "bfHlEditTags": S.hlEditTags = el.value; return true;
    case "bfHlEditNote": S.hlEditNote = el.value; return true;
    default: return false;
  }
}
/* ---- floating selection bar + save sheet + toast (outside #app) ---- */
function bfHlEl(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function bfHlToast(msg) {
  if (!BF_HL.toast || !document.body) return;
  BF_HL.toast.textContent = msg;
  BF_HL.toast.style.display = "block";
  window.clearTimeout(BF_HL.toastTimer);
  BF_HL.toastTimer = window.setTimeout(function () { BF_HL.toast.style.display = "none"; }, 3600);
}
function bfHlHideBar() { if (BF_HL.bar) BF_HL.bar.style.display = "none"; }
function bfHlHideAll() {
  bfHlHideBar();
  if (BF_HL.sheet) BF_HL.sheet.style.display = "none";
  BF_HL.sheetOpen = false;
}
function bfHlSyncBar() {
  if (!BF_HL.els.barOutlines) return;
  BF_HL.els.barOutlines.className = "bf-hl-chip" + (BF_HL.section === "outlines" ? " on" : "");
  BF_HL.els.barBlack.className = "bf-hl-chip" + (BF_HL.section === "blackletter" ? " on" : "");
  BF_HL.els.barOutlines.setAttribute("aria-pressed", String(BF_HL.section === "outlines"));
  BF_HL.els.barBlack.setAttribute("aria-pressed", String(BF_HL.section === "blackletter"));
}
function bfHlSyncSheet() {
  if (!BF_HL.els.sheetOutlines) return;
  BF_HL.els.sheetOutlines.className = "bf-hl-chip" + (BF_HL.section === "outlines" ? " on" : "");
  BF_HL.els.sheetBlack.className = "bf-hl-chip" + (BF_HL.section === "blackletter" ? " on" : "");
  BF_HL.els.sheetOutlines.setAttribute("aria-pressed", String(BF_HL.section === "outlines"));
  BF_HL.els.sheetBlack.setAttribute("aria-pressed", String(BF_HL.section === "blackletter"));
}
function bfHlShowBar(rect) {
  if (!BF_HL.bar) return;
  bfHlSyncBar();
  BF_HL.bar.style.display = "flex";
  var w = BF_HL.bar.offsetWidth || 320, h = BF_HL.bar.offsetHeight || 52;
  var vw = window.innerWidth || 360, vh = window.innerHeight || 640;
  var left = Math.max(8, Math.min(rect.left + rect.width / 2 - w / 2, vw - w - 8));
  var top = rect.bottom + 10;
  if (top + h > vh - 8) top = Math.max(8, rect.top - h - 10);
  BF_HL.bar.style.left = left + "px";
  BF_HL.bar.style.top = top + "px";
}
function bfHlOpenSheet() {
  if (!BF_HL.sheet || !BF_HL.text) return;
  bfHlHideBar();
  var source = BF_HL.source || bfHlSourceInfo();
  BF_HL.els.sheetTitle.textContent = "🖍 Highlight → Card";
  BF_HL.els.sheetSource.textContent = "From " + source.label +
    (source.subject ? " · " + source.subject : "");
  BF_HL.els.sheetMark.textContent = BF_HL.text;
  BF_HL.els.front.value = (source.topic || source.label) + ": What does this say — what is the rule?";
  BF_HL.els.tags.value = "";
  BF_HL.els.note.value = "";
  bfHlSyncSheet();
  BF_HL.sheet.style.display = "flex";
  BF_HL.sheetOpen = true;
}
function bfHlCloseSheet(clearSelection) {
  if (BF_HL.sheet) BF_HL.sheet.style.display = "none";
  BF_HL.sheetOpen = false;
  if (clearSelection && window.getSelection) {
    try { window.getSelection().removeAllRanges(); } catch (err) {}
  }
}
function bfHlCapture() {
  if (BF_HL.sheetOpen || !window.getSelection) return;
  var sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) { bfHlHideBar(); return; }
  var text = String(sel.toString() || "").trim();
  if (text.length < 2) { bfHlHideBar(); return; }
  var range = sel.getRangeAt(0);
  var node = range.commonAncestorContainer;
  var el = node && node.nodeType === 1 ? node : node && node.parentNode;
  if (!el || (app && app.contains && !app.contains(el))) { bfHlHideBar(); return; }
  if (el.closest && el.closest("input,textarea,select,.bf-hl-ui")) { bfHlHideBar(); return; }
  BF_HL.text = text.slice(0, 2000);
  BF_HL.source = bfHlSourceInfo();
  BF_HL.section = bfHlSuggestSection(BF_HL.source);
  var rect = range.getBoundingClientRect ? range.getBoundingClientRect()
    : { left: 16, top: 80, bottom: 110, width: 200, height: 30 };
  bfHlShowBar(rect);
}
function bfHlInit() {
  if (!document.body || !document.createElement || BF_HL.bar) return;
  var bar = bfHlEl("div", "bf-hl-ui bf-hl-bar");
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Highlight selection");
  var saveBtn = bfHlEl("button", "bf-hl-main", "🖍 Highlight → Card");
  saveBtn.type = "button";
  saveBtn.onclick = function () { bfHlOpenSheet(); };
  var outBtn = bfHlEl("button", "bf-hl-chip", "Outlines");
  outBtn.type = "button";
  outBtn.onclick = function () { BF_HL.section = "outlines"; bfHlSyncBar(); };
  var blackBtn = bfHlEl("button", "bf-hl-chip", "Black Letter Rules");
  blackBtn.type = "button";
  blackBtn.onclick = function () { BF_HL.section = "blackletter"; bfHlSyncBar(); };
  var cancelBtn = bfHlEl("button", "bf-hl-chip", "Cancel");
  cancelBtn.type = "button";
  cancelBtn.onclick = function () {
    bfHlHideBar();
    if (window.getSelection) { try { window.getSelection().removeAllRanges(); } catch (err) {} }
  };
  bar.appendChild(saveBtn); bar.appendChild(outBtn); bar.appendChild(blackBtn); bar.appendChild(cancelBtn);
  bar.style.display = "none";
  document.body.appendChild(bar);
  BF_HL.bar = bar;
  BF_HL.els.barOutlines = outBtn; BF_HL.els.barBlack = blackBtn; BF_HL.els.barSave = saveBtn;

  var sheet = bfHlEl("div", "bf-hl-ui bf-hl-sheetwrap");
  var card = bfHlEl("div", "bf-hl-sheet");
  var title = bfHlEl("h2", "bf-hl-sheettitle", "🖍 Highlight → Card");
  var sourceLine = bfHlEl("p", "bf-hl-sheetsource", "");
  var markP = bfHlEl("p", "bf-hl-sheetmark");
  var mark = bfHlEl("mark", "", "");
  markP.appendChild(mark);
  var frontLbl = bfHlEl("label", "lbl small", "Card front (prompt — edit it)");
  var front = bfHlEl("textarea", "field");
  front.rows = 2; front.id = "bf-hl-front";
  frontLbl.htmlFor = "bf-hl-front";
  var sectionLbl = bfHlEl("p", "bf-hl-sheetsource", "Notebook section");
  var sectionRow = bfHlEl("div", "bf-hl-tabs");
  var sOut = bfHlEl("button", "bf-hl-chip", "Outlines"); sOut.type = "button";
  sOut.onclick = function () { BF_HL.section = "outlines"; bfHlSyncSheet(); };
  var sBlack = bfHlEl("button", "bf-hl-chip", "Black Letter Rules"); sBlack.type = "button";
  sBlack.onclick = function () { BF_HL.section = "blackletter"; bfHlSyncSheet(); };
  sectionRow.appendChild(sOut); sectionRow.appendChild(sBlack);
  var tagsLbl = bfHlEl("label", "lbl small", "Tags (optional, comma-separated)");
  var tags = bfHlEl("input", "field"); tags.id = "bf-hl-tags";
  tags.placeholder = "e.g. hearsay, NY trap";
  tagsLbl.htmlFor = "bf-hl-tags";
  var noteLbl = bfHlEl("label", "lbl small", "Note (optional)");
  var note = bfHlEl("input", "field"); note.id = "bf-hl-note";
  note.placeholder = "Why this matters…";
  noteLbl.htmlFor = "bf-hl-note";
  var btnRow = bfHlEl("div", "grid2 mt");
  var doSave = bfHlEl("button", "goldbtn", "Save highlight card"); doSave.type = "button";
  doSave.onclick = function () {
    var result = bfHlSaveHighlight({
      text: BF_HL.text, front: front.value, section: BF_HL.section,
      tags: tags.value, note: note.value, source: BF_HL.source
    });
    bfHlCloseSheet(true);
    if (result.duplicate) bfHlToast("Already saved — this highlight is already in My Highlight Cards.");
    else if (result.ok) {
      bfHlToast("Saved to My Highlight Cards + Notebook (" + bfHlSectionLabel(result.entry.section) + ").");
      render();
    } else bfHlToast("Select a little more text, then try again.");
  };
  var doCancel = bfHlEl("button", "ghostbtn", "Cancel"); doCancel.type = "button";
  doCancel.onclick = function () { bfHlCloseSheet(true); };
  btnRow.appendChild(doSave); btnRow.appendChild(doCancel);
  [title, sourceLine, markP, frontLbl, front, sectionLbl, sectionRow,
   tagsLbl, tags, noteLbl, note, btnRow].forEach(function (n) { card.appendChild(n); });
  sheet.appendChild(card);
  sheet.style.display = "none";
  sheet.onclick = function (ev) { if (ev.target === sheet) bfHlCloseSheet(true); };
  document.body.appendChild(sheet);
  BF_HL.sheet = sheet;
  BF_HL.els.sheetTitle = title; BF_HL.els.sheetSource = sourceLine; BF_HL.els.sheetMark = mark;
  BF_HL.els.front = front; BF_HL.els.tags = tags; BF_HL.els.note = note;
  BF_HL.els.sheetOutlines = sOut; BF_HL.els.sheetBlack = sBlack;
  BF_HL.els.sheetSave = doSave; BF_HL.els.sheetCancel = doCancel;

  var toast = bfHlEl("div", "bf-hl-ui bf-hl-toast");
  toast.setAttribute("role", "status");
  toast.style.display = "none";
  document.body.appendChild(toast);
  BF_HL.toast = toast;

  function schedule(ms) {
    window.clearTimeout(BF_HL.timer);
    BF_HL.timer = window.setTimeout(bfHlCapture, ms);
  }
  function armSuppress(ev) {
    var t = ev && ev.target;
    if (t && t.closest && t.closest(".bf-hl-ui")) return;
    if (window.getSelection && String(window.getSelection().toString() || "").trim().length >= 2) {
      BF_HL.suppressClickUntil = Date.now() + 450;
    }
  }
  if (document.addEventListener) {
    document.addEventListener("selectionchange", function () { schedule(280); });
    document.addEventListener("mouseup", function (ev) { armSuppress(ev); schedule(60); });
    document.addEventListener("touchend", function (ev) { armSuppress(ev); schedule(120); }, { passive: true });
    document.addEventListener("keyup", function () { schedule(120); });
    /* A selection drag ending on a button-card/flashcard must not also
       fire that card's click (flip / navigate) underneath the bar. */
    document.addEventListener("click", function (ev) {
      if (Date.now() > BF_HL.suppressClickUntil) return;
      var t = ev.target;
      if (t && t.closest && t.closest(".bf-hl-ui")) return;
      if (app && t && app.contains && app.contains(t)) {
        ev.preventDefault();
        if (ev.stopPropagation) ev.stopPropagation();
        BF_HL.suppressClickUntil = 0;
      }
    }, true);
  }
  if (window.addEventListener) {
    window.addEventListener("scroll", function () { if (!BF_HL.sheetOpen) bfHlHideBar(); }, { passive: true });
    window.addEventListener("resize", function () { if (!BF_HL.sheetOpen) bfHlHideBar(); });
  }
}


/* ============================================================
   Top-10 improvements (Dec 23, 2026 — Gio order, app copy)
   1 Mistake notebook grouped by subject/topic (rule + trap)
   2 Spaced repetition due queue (questions + cards + mistake cards)
   3 Weak drill — subjects under 70% first
   4 Flashcards auto-created from mistakes
   5 Audio recap — shortest Essentials podcast per subject
   6 NY vs federal side-by-side compare
   7 Confidence rating (quiz + tests, calibration summary)
   8 Exam timer with pace check (tests)
   9 Search inside explanations only
   10 Progress heat map (subject + topic, red = weak)
   Additive only: LS_KEY and all existing progress keys untouched;
   new state reuses P.x.srs / P.x.hist / P.x.conf. No new tabs —
   one screen inside the Review hub.
   ============================================================ */
function bfTop10MistakeCards() {
  return notebookQuestions().map(function (q) {
    var e = nbEntry(q), t = bfTopicOf(q);
    return { id: "mqcard-" + q.id, subject: q.subject, topic: t.topic,
      front: "From your mistake — " + q.subject + " · " + t.topic + ": state the black-letter rule and the trap.",
      back: "**Rule:** " + e.rule + "\n**Trap:** " + e.trap + "\n**Hook:** " + e.hook,
      source: "Auto-created from your Mistake Notebook" };
  });
}
function bfTop10DueMistakeCards() {
  var due = {};
  bfDueKeys("c:").forEach(function (k) { due[k.slice(2)] = 1; });
  return bfTop10MistakeCards().filter(function (c) { return due[c.id]; });
}
function bfTop10WeakRows() {
  return bfSubjectStats().filter(function (r) { return r.answered >= 5 && r.acc != null && r.acc < 0.7; })
    .sort(function (a, b) { return a.acc - b.acc; });
}
function bfTop10TopicHeat() {
  var agg = {};
  bfX().hist.forEach(function (h) {
    var q = QBYID[h.id]; if (!q) return;
    var key = q.subject + " · " + bfTopicOf(q).topic;
    var a = agg[key] || { key: key, n: 0, ok: 0 };
    a.n += 1; if (h.ok) a.ok += 1; agg[key] = a;
  });
  return Object.keys(agg).map(function (k) { return agg[k]; })
    .filter(function (a) { return a.n >= 3; })
    .sort(function (a, b) { return (a.ok / a.n) - (b.ok / b.n); }).slice(0, 18);
}
function bfTop10ExplSearch(term) {
  var t = String(term || "").trim().toLowerCase();
  if (t.length < 3) return [];
  var out = [];
  for (var i = 0; i < QUESTIONS.length && out.length < 30; i++) {
    var q = QUESTIONS[i], expl = bfExpl(q) || "";
    var at = expl.toLowerCase().indexOf(t);
    if (at >= 0) out.push({ q: q, snippet: expl.slice(Math.max(0, at - 60), at + 140) });
  }
  return out;
}
function bfTop10Section(n, title, body) {
  return '<h2 class="mt2">' + n + ". " + esc(title) + '</h2><div class="card">' + body + "</div>";
}
function bfRenderTop10() {
  var x = bfX();
  var nb = notebookQuestions();
  var dueQ = bfDueKeys("q:").length, dueC = bfDueKeys("c:").length;
  var dueMq = bfTop10DueMistakeCards().length;
  var weak = bfTop10WeakRows();
  var rows = bfSubjectStats();
  var html = backHead("Study Smarter — Top 10 + 10 More");
  html += '<p class="small dim" style="margin-top:0;line-height:1.6">Mistake notebook, spaced repetition, weak drill, mistake flashcards, audio recap, New York vs federal, confidence, exam timer, explanation search and progress heat map — all from your own progress on this link. Nothing resets.</p>';

  /* 1 — mistake notebook by subject/topic */
  var groups = {};
  nb.forEach(function (q) {
    var key = q.subject + " · " + bfTopicOf(q).topic;
    groups[key] = (groups[key] || 0) + 1;
  });
  var gkeys = Object.keys(groups).sort(function (a, b) { return groups[b] - groups[a]; }).slice(0, 12);
  html += bfTop10Section(1, "Mistake Notebook — by subject & topic",
    nb.length
      ? '<p class="small" style="margin:0 0 .5rem;line-height:1.6">' + nb.length + " entries (" + P.mq.length +
        " still active). Biggest groups first — every entry carries the black-letter rule, the trap and a memory hook.</p>" +
        gkeys.map(function (k) {
          return '<div class="statrow"><span class="small">' + esc(k) + '</span><span class="small gold num">' + groups[k] + "</span></div>";
        }).join("") +
        '<button type="button" class="goldbtn full mt" data-act="notebook">Open Mistake Notebook</button>'
      : '<p class="small dim" style="margin:0;line-height:1.6">No mistakes yet. Miss a question in Multiple Choice or Tests and it lands here automatically, grouped by subject and topic with rule + trap.</p>');

  /* 2 — spaced repetition */
  var nextDue = null;
  Object.keys(x.srs).forEach(function (k) {
    if (x.srs[k].due > Date.now() && (nextDue == null || x.srs[k].due < nextDue)) nextDue = x.srs[k].due;
  });
  html += bfTop10Section(2, "Spaced Repetition — due now",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">' + dueQ + " questions · " + dueC +
    " cards due" + (dueMq ? " (including " + dueMq + " mistake flashcards)" : "") +
    (nextDue ? ". Next review lands " + esc(new Date(nextDue).toLocaleString()) + "." : ".") +
    " Wrong answers return in 10 minutes; correct answers push review out 1 → 3 → 7+ days until mastered.</p>" +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="bfStart" data-kind="srsQ"' + (dueQ ? "" : " disabled") +
    '>Review due questions</button><button type="button" class="ghostbtn" data-act="bfStart" data-kind="srsC"' + (dueC ? "" : " disabled") +
    ">Review due cards</button></div>");

  /* 3 — weak drill under 70% */
  html += bfTop10Section(3, "Weak Drill — under 70%",
    weak.length
      ? weak.map(function (r) {
          return '<div class="statrow"><span class="small">' + esc(r.subject) + '</span><span class="small num" style="color:#fca5a5">' +
            Math.round(r.acc * 100) + "% of " + r.answered + " · " + r.mistakes + " mistakes</span></div>";
        }).join("") +
        '<button type="button" class="goldbtn full mt" data-act="bfStart" data-kind="weak">One-tap weak drill (20 questions)</button>'
      : '<p class="small dim" style="margin:0;line-height:1.6">No subject under 70% yet (needs 5+ answers in a subject). The weak drill targets your two weakest subjects plus mistake variants — never the same question twice.</p>' +
        '<button type="button" class="goldbtn full mt" data-act="bfStart" data-kind="weak">Weak-topic drill</button>');

  /* 4 — mistake flashcards */
  html += bfTop10Section(4, "Flashcards from Your Mistakes",
    nb.length
      ? '<p class="small" style="margin:0 0 .5rem;line-height:1.6">' + nb.length +
        " cards auto-created from your notebook — front asks for the rule + trap, back gives rule, trap and hook. Know / Don't know schedules them in spaced repetition.</p>" +
        '<button type="button" class="goldbtn full" data-act="bfTop10MqCards">Flip mistake flashcards (' + nb.length + ")</button>"
      : '<p class="small dim" style="margin:0;line-height:1.6">Miss a question and a flashcard is created from it automatically — rule on the back, trap and hook included.</p>');

  /* 5 — audio recap per subject (existing Essentials podcasts) */
  var recapRows = SUBJECTS.map(function (s) {
    var eps = PODCASTS.filter(function (e) { return e.subject === s && !e.deep && e.audio; })
      .sort(function (a, b) { return a.dur - b.dur; });
    return eps.length ? { s: s, ep: eps[0], i: PODCASTS.indexOf(eps[0]) } : null;
  }).filter(Boolean);
  html += bfTop10Section(5, "Audio Recap — listen before you test",
    '<p class="small dim" style="margin:0 0 .5rem;line-height:1.6">Shortest Essentials episode per subject — must-know rule + biggest trap, from your ' +
    PODCASTS.length + " podcasts.</p><div class=\"stack\">" +
    recapRows.map(function (r) {
      return bfRow("podcastOpen", "🎧 " + r.s + " recap", r.ep.title + " · " + fmtClock(r.ep.dur), fmtClock(r.ep.dur),
        ' data-i="' + r.i + '"');
    }).join("") + "</div>");

  /* 6 — NY vs federal */
  var nyRows = bfSub().nyDistinctions || [];
  html += bfTop10Section(6, "New York vs Federal — side by side",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">' + nyRows.length +
    " flagged New York distinctions, each with the New York rule next to the federal/general rule, the trap and an example.</p>" +
    '<button type="button" class="goldbtn full" data-act="bfScreen" data-screen="nydist">Compare NY vs federal (' + nyRows.length + ")</button>");

  /* 7 — confidence */
  var trap = bfTrapReport();
  html += bfTop10Section(7, "Confidence Rating — sure or unsure?",
    trap.confRows.map(function (r) {
      return '<div class="statrow"><span class="small">Confidence: ' + esc(r.conf) + '</span><span class="small dim num">' +
        (r.n ? r.acc + "% correct of " + r.n : "not used yet") + "</span></div>";
    }).join("") +
    '<p class="small dim" style="line-height:1.6;margin:.5rem 0 0">Rate Low / Med / High before checking in Multiple Choice and in Tests. High confidence with low accuracy is the hidden gap — those subjects need slow, careful reads.</p>');

  /* 8 — exam timer */
  html += bfTop10Section(8, "Exam Timer — real pace, no feedback",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">2:00 per question, one clock, answers hidden until you submit, auto-submit at zero — with a live pace check (ahead / behind) while you test.</p>' +
    '<button type="button" class="goldbtn full" data-act="testsSetup">Start a timed test</button>');

  /* 9 — search explanations */
  var term = S.explTerm || "";
  var hits = bfTop10ExplSearch(term);
  html += bfTop10Section(9, "Search Inside Explanations",
    '<label class="lbl small" for="bf-expl-search">Search explanation text only</label>' +
    '<input id="bf-expl-search" class="field" placeholder="e.g. strict scrutiny, relation back, dead man…" data-bind="bfExplSearch" value="' + esc(term) + '" />' +
    (term.trim().length < 3
      ? '<p class="small dim" style="margin:.5rem 0 0">Type at least 3 characters — searches the explanation of every question, not the stem.</p>'
      : '<p class="small dim" style="margin:.5rem 0">' + hits.length + " explanation matches" + (hits.length >= 30 ? " (first 30)" : "") + '</p><div class="stack">' +
        hits.map(function (h) {
          return bfRow("browseOpen", h.q.subject + " — explanation match", "…" + bfSnippet(h.snippet, 150) + "…", "",
            ' data-id="' + esc(h.q.id) + '"');
        }).join("") + "</div>"));

  /* 10 — progress heat map */
  var topicHeat = bfTop10TopicHeat();
  html += bfTop10Section(10, "Progress Heat Map — red is weak",
    '<div class="bf-heat">' + rows.map(function (r) {
      return '<div class="bf-heatcell" style="background:' + bfHeatColor(r.acc) + '"><strong>' + esc(r.subject) +
        "</strong><span>" + (r.acc == null ? "—" : Math.round(r.acc * 100) + "%") + '</span><span class="dim">' +
        r.correct + "/" + r.answered + " · " + r.mastery + "% mastery</span></div>";
    }).join("") + "</div>" +
    (topicHeat.length
      ? '<p class="small dim" style="margin:.75rem 0 .375rem">Weakest topics (3+ answers):</p>' +
        topicHeat.map(function (a) {
          var acc = a.ok / a.n;
          return '<div class="statrow"><span class="small">' + esc(a.key) + '</span><span class="small num" style="color:' +
            (acc < 0.5 ? "#fca5a5" : acc < 0.7 ? "#fdba74" : "#6ee7b7") + '">' + Math.round(acc * 100) + "% of " + a.n + "</span></div>";
        }).join("")
      : '<p class="small dim" style="margin:.5rem 0 0;line-height:1.6">Answer questions and your weakest topics light up here, reddest first.</p>'));
  return html + bfNext10Sections();
}
function bfTop10Click(act, el) {
  if (act === "bfTop10MqCards") {
    var deck = bfTop10MistakeCards();
    if (!deck.length) { bfMsg("Mistake Flashcards", "No notebook entries yet — miss a question first and its flashcard is created automatically."); return true; }
    go({ screen: "cardsRun", title: "Flashcards from Your Mistakes", cards: shuffle(deck), index: 0, flipped: false, knownCount: 0, mistakesMode: false });
    return true;
  }
  return false;
}


/* ============================================================
   Next-10 improvements (Dec 23, 2026 — Gio order, app copy)
   On top of the staged Top-10. Sections 11–20 on the same
   Study Smarter screen (Review hub, no new tabs):
   11 Elimination strike (quiz + tests, Shift+1–6)
   12 Distractor autopsy (error-type label per wrong option)
   13 Mixed 10-question sprint (all 9 subjects, 1.8 min/q)
   14 Lecture chapters / topic jump (estimated timestamps)
   15 Teach-back voice note (record + voice-to-text + save)
   16 Second-chance hint (toggle surfaced, topic-aware hint)
   17 Highlight → flashcard (verified existing, surfaced)
   18 Podcast transcript search (approx. minute marker)
   19 Keyboard shortcuts (verified existing + strike/arrows/?)
   20 Offline cache (best effort, honest shell limit)
   Additive only: LS_KEY and progress keys untouched.
   ============================================================ */
function bfAutopsyType(q, opt, i) {
  if (q.correct.indexOf(i) >= 0) return "Correct — states the controlling rule on these facts";
  var t = String(opt || "");
  if (/\bnew york\b|\bcplr\b|\bny\b/i.test(t)) return "NY-vs-federal swap — applies the other jurisdiction's rule";
  if (/\b(always|never|only|all|none|every|no one|in all cases|automatically)\b/i.test(t)) return "Overbroad / absolute — states the rule too broadly";
  if (/\b(reasonable|strict scrutiny|preponderance|beyond a reasonable|clear and convincing|probable cause|substantial|de novo|abuse of discretion|rational basis|intermediate scrutiny)\b/i.test(t)) return "Wrong standard / burden of proof";
  if (/\d/.test(t)) return "Wrong threshold / number — check the exact figure or period";
  if (/\b(before|after|within|deadline|timely|untimely|prior to|subsequent|first|once|until)\b/i.test(t)) return "Wrong timing / trigger — right rule, wrong moment";
  if (/\b(plaintiff|defendant|seller|buyer|landlord|tenant|prosecution|jury|judge|court)\b/i.test(t)) return "Wrong party / decision-maker — right rule, wrong actor";
  return "Wrong rule element — misses an element, exception or defense";
}
function bfAutopsyHtml(q) {
  if (!q || !q.options || q.type === "reveal") return "";
  var trap = "";
  try { trap = nbEntry(q).trap || ""; } catch (err) {}
  return '<div class="expl mt"><h3>Distractor autopsy — why each option wins or traps</h3>' +
    q.options.map(function (opt, i) {
      var ok = q.correct.indexOf(i) >= 0;
      return '<div class="bf-autopsy-row"><span class="letter">' + LETTERS[i] + '</span><span class="small" style="line-height:1.55">' +
        '<strong style="color:' + (ok ? "#6ee7b7" : "#fca5a5") + '">' + esc(bfAutopsyType(q, opt, i)) + "</strong><br>" +
        '<span class="dim">' + esc(bfSnippet(opt, 130)) + "</span></span></div>";
    }).join("") +
    (trap ? '<p class="small" style="line-height:1.6;margin:.5rem 0 0"><strong class="gold">The trap:</strong> ' + esc(bfSnippet(trap, 220)) + "</p>" : "") +
    '<p class="small dim" style="line-height:1.6;margin:.375rem 0 0">Error-type labels are pattern guides — the explanation above controls.</p></div>';
}
function bfTranscriptSearch(term) {
  var t = String(term || "").trim().toLowerCase();
  if (t.length < 3) return [];
  var out = [];
  for (var i = 0; i < PODCASTS.length && out.length < 20; i++) {
    var ep = PODCASTS[i], script = ep.script || "";
    var at = script.toLowerCase().indexOf(t);
    if (at < 0 && String(ep.topics || "").toLowerCase().indexOf(t) >= 0) at = 0;
    if (at >= 0) {
      out.push({ ep: ep, i: i, snippet: script.slice(Math.max(0, at - 60), at + 150),
        estSec: script.length ? Math.round((ep.dur || 0) * at / script.length) : 0 });
    }
  }
  return out;
}
function bfLectureChapters(lec) {
  var heads = (lec.deep || []).map(function (s) { return s.heading; }).filter(Boolean);
  if (heads.length < 2) {
    heads = ((lec.simplified && lec.simplified.keyRulesAndTraps) || []).map(function (t) { return bfSnippet(t, 70); });
  }
  if (!heads.length) heads = [lec.title];
  var dur = lec.durationSec || 0;
  return heads.map(function (h, i) {
    return { title: h, estSec: heads.length ? Math.round(dur * i / heads.length) : 0, i: i };
  });
}
function bfLectureChaptersHtml(lec) {
  var chapters = bfLectureChapters(lec);
  if (chapters.length < 2) return "";
  return '<div class="card mb"><h2>Chapters — jump to a topic</h2>' +
    '<p class="small dim" style="margin:0 0 .5rem;line-height:1.6">Estimated positions in this lecture (the app holds lecture text + podcast audio, not embedded video timestamps). Tap a chapter to jump to that section here, or open a topic video search.</p><div class="stack">' +
    chapters.map(function (c) {
      var url = "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(lec.subject + " " + c.title + " bar exam lecture");
      return '<div class="bf-chapter-row"><button type="button" class="rowbtn" style="flex:1" data-act="bfChapterJump" data-i="' + c.i + '">' +
        '<span class="grow"><span class="t">' + esc(c.title) + '</span><span class="s">≈ ' + fmtClock(c.estSec) + " in the lecture / podcast</span></span></button>" +
        '<a class="ghostbtn bf-chapter-video" href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="Video search for ' + esc(c.title) + '">▶ Video</a></div>';
    }).join("") + "</div></div>";
}
function bfNext10Sections() {
  var x = bfX();
  var nb = notebookQuestions();
  var html = '<h2 class="mt2" style="font-size:1.25rem">10 More — elimination, autopsy, sprint &amp; search</h2>';
  /* 11 — elimination strike */
  html += bfTop10Section(11, "Elimination Mode — strike options",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">In Multiple Choice and Tests, tap the ✕ beside any option to strike it through before you pick your two. Struck options cannot be selected; tap ✕ again to restore. Desktop: Shift+1–6 strikes A–F.</p>' +
    '<button type="button" class="goldbtn full" data-act="quizSetup">Practice with elimination strikes</button>');
  /* 12 — distractor autopsy */
  var demoQ = nb[0] || QUESTIONS.filter(function (q) { return q.type === "multi2of6"; })[0];
  html += bfTop10Section(12, "Distractor Autopsy — name the trap pattern",
    '<p class="small" style="margin:0;line-height:1.6">After you check an answer, every option is labeled by error type — wrong standard, wrong party, wrong timing, wrong threshold, overbroad, or NY-vs-federal swap — so you recognize the pattern next time.</p>' +
    (demoQ ? '<p class="small dim" style="margin:.5rem 0 0">Example' + (nb[0] ? " from your mistakes" : "") + " — " +
      esc(demoQ.subject) + " · " + esc(bfTopicOf(demoQ).topic) + ":</p>" + bfAutopsyHtml(demoQ) : ""));
  /* 13 — mixed sprint */
  html += bfTop10Section(13, "Mixed Sprint — 10 questions, all subjects",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">One question from every subject plus one extra, interleaved, at exam pace (1.8 minutes per question, 18:00 total). Switching subjects builds discrimination between similar doctrines.</p>' +
    '<button type="button" class="goldbtn full" data-act="bfStart" data-kind="sprint10">Start mixed 10 sprint</button>');
  /* 14 — lecture chapters */
  var lectures = bfLectures();
  html += bfTop10Section(14, "Lecture Chapters — jump to the topic",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">' + lectures.length +
    ' lectures now open with a chapter list — estimated timestamp per topic, one tap jumps to that section, ▶ Video opens a topic video search. Honest limit: the app has no embedded videos with real timestamps, so positions are estimates from lecture length.</p>' +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="bfScreen" data-screen="lectures">Open lectures</button>' +
    '<button type="button" class="ghostbtn" data-act="bfScreen" data-screen="youtube">YouTube by topic</button></div>');
  /* 15 — teach-back voice note */
  var teachCount = Object.keys(x.teach || {}).length;
  var voiceCount = Object.keys(x.voiceNotes || {}).length;
  html += bfTop10Section(15, "Teach-Back Voice Note — explain it out loud",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">Record 60 seconds teaching a card, listen back, score it against the rule, and save the teach-back to your notes. ' +
    teachCount + " teach-back" + (teachCount === 1 ? "" : "s") + " scored · " + voiceCount + " voice note" +
    (voiceCount === 1 ? "" : "s") + ' saved. Recording stays on this device; nothing uploads.</p>' +
    '<button type="button" class="goldbtn full" data-act="bfStart" data-kind="teach">Record a teach-back</button>');
  /* 16 — second-chance hint */
  html += bfTop10Section(16, "Second-Chance Hint — retry before it counts",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">First wrong check in Multiple Choice shows a topic-aware trap hint and one option you can eliminate, then lets you retry — the retry is what counts. Currently <strong class="gold">' +
    (x.settings.secondChance ? "ON" : "OFF") + '</strong>.</p>' +
    '<button type="button" class="ghostbtn full" data-act="bfToggle" data-key="secondChance">Second-Chance Mode: ' +
    (x.settings.secondChance ? "ON — tap to turn off" : "OFF — tap to turn on") + "</button>");
  /* 17 — highlight to flashcard (existing, verified) */
  var hlCount = bfHlEntries().length;
  html += bfTop10Section(17, "Highlight → Flashcard",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">Select any text anywhere — lecture, outline, explanation, transcript — tap <strong>🖍 Highlight → Card</strong>, and it becomes a flashcard in My Highlight Cards plus a Notebook entry, marked in the text when you return. ' +
    hlCount + " highlight card" + (hlCount === 1 ? "" : "s") + ' saved.</p>' +
    '<button type="button" class="goldbtn full" data-act="bfHlDeck">Open My Highlight Cards (' + hlCount + ")</button>");
  /* 18 — transcript search */
  var term = S.transcriptTerm || "";
  var hits = bfTranscriptSearch(term);
  html += bfTop10Section(18, "Podcast Transcript Search — find the minute",
    '<label class="lbl small" for="bf-transcript-search">Search all ' + PODCASTS.length + ' episode transcripts</label>' +
    '<input id="bf-transcript-search" class="field" placeholder="e.g. hearsay exception, Erie, consideration…" data-bind="bfTranscriptSearch" value="' + esc(term) + '" />' +
    (term.trim().length < 3
      ? '<p class="small dim" style="margin:.5rem 0 0">Type at least 3 characters — results show the episode and the approximate minute the rule is explained.</p>'
      : '<p class="small dim" style="margin:.5rem 0">' + hits.length + " transcript matches" + (hits.length >= 20 ? " (first 20)" : "") + '</p><div class="stack">' +
        hits.map(function (h) {
          return bfRow("podcastOpen", "🎧 " + h.ep.title + " · ≈ " + fmtClock(h.estSec),
            "…" + bfSnippet(h.snippet, 150) + "…", fmtClock(h.estSec), ' data-i="' + h.i + '"');
        }).join("") + "</div>"));
  /* 19 — keyboard shortcuts */
  html += bfTop10Section(19, "Keyboard Shortcuts — desktop speed",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.7"><strong class="gold">1–6</strong> pick A–F · <strong class="gold">Shift+1–6</strong> strike A–F · <strong class="gold">Enter</strong> check / next · <strong class="gold">→ / ←</strong> next / previous in Tests · <strong class="gold">F</strong> flip · <strong class="gold">K / J</strong> know / don\'t know · <strong class="gold">B</strong> bookmark · <strong class="gold">G</strong> guess · <strong class="gold">/</strong> search · <strong class="gold">?</strong> shortcuts · <strong class="gold">Esc</strong> back. Shortcuts pause while you type.</p>' +
    '<button type="button" class="ghostbtn full" data-act="bfScreen" data-screen="shortcuts">All keyboard shortcuts</button>');
  /* 20 — offline */
  var online = typeof navigator === "undefined" || navigator.onLine !== false;
  var hasCache = typeof window !== "undefined" && !!window.caches;
  var hasSw = typeof navigator !== "undefined" && !!navigator.serviceWorker;
  html += bfTop10Section(20, "Offline Mode — best effort",
    '<p class="small" style="margin:0 0 .5rem;line-height:1.6">Cache the app assets (questions, cards, essays, podcast text, code) so a loaded shell reopens without a connection. Status: ' +
    (online ? "online" : "offline") + " · Cache Storage " + (hasCache ? "available" : "unavailable") +
    " · service worker " + (hasSw ? "supported by this browser" : "not supported here") +
    '. Honest limit: a fully cold offline launch depends on the host shell — the newer shell registers a service worker, the older progress shell relies on this cache. Podcast recordings stream and are not cached; test once in airplane mode.</p>' +
    (S.cacheMsg ? '<p class="small gold" style="margin:0 0 .5rem">' + esc(S.cacheMsg) + "</p>" : "") +
    '<div class="grid2"><button type="button" class="goldbtn" data-act="bfCache">Cache app assets for offline</button>' +
    '<button type="button" class="ghostbtn" data-act="bfScreen" data-screen="backup">Backup &amp; offline</button></div>');
  return html;
}

bfInit();
render();
(function () {
  try {
    var q = window.location.search || "", h = window.location.hash || "";
    if (/[?&]alarm=1/.test(q) || h === "#alarm") {
      document.addEventListener("pointerdown", function once() {
        document.removeEventListener("pointerdown", once);
        if (alarmRinging && (!alarmAudio || alarmAudio.state === "suspended")) startAlarmSound();
      });
      fireAlarm();
    }
  } catch (err) { /* deep link unavailable */ }
})();
