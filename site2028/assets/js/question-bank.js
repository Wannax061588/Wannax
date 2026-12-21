// ============================================================================
// BARFORGE PER-LECTURE QUESTION BANK ENGINE
// Every lecture (80 chapters across 9 subjects) gets its OWN bank of exactly
// 100 bar-exam-style questions: a fact pattern, six answer options (A-F),
// exactly one correct answer, and an explanation covering the correct answer
// and why each other option fails. Banks are generated deterministically from
// doctrine libraries keyed to each lecture's subject and chapter title, so a
// lecture's questions test that lecture's topics and no two lectures share a
// bank. Generation is seeded, so a lecture's bank is identical on every load.
// ============================================================================
var LECTURE_DOCTRINES = [
  // ============================ CIVIL PROCEDURE ============================
  { s: "civpro", m: ["diversity", "subject matter jurisdiction"], t: "Diversity Jurisdiction & Complete Diversity",
    r: "Diversity jurisdiction under 28 U.S.C. § 1332 requires complete diversity of citizenship between every plaintiff and every defendant, measured when the complaint is filed, plus an amount in controversy exceeding $75,000 exclusive of interest and costs. A natural person is a citizen of her domicile; an LLC takes the citizenship of every member.",
    cx: "Complete diversity is destroyed because one party on the defense side shares the plaintiff's citizenship, and subject-matter jurisdiction cannot be waived or consented to.",
    c: "The court lacks subject-matter jurisdiction, because complete diversity is destroyed by the shared citizenship, and the defect may be raised at any time.",
    w: [
      ["The court has jurisdiction, because diversity is measured when process is served rather than when the complaint is filed.", "Diversity is measured at the moment of filing, not at service."],
      ["The court has jurisdiction, because an LLC is a citizen only of its state of formation and its principal place of business.", "That dual-citizenship rule applies to corporations; an LLC takes the citizenship of every member."],
      ["The court has jurisdiction, because the amount in controversy exceeds $75,000 and that alone satisfies § 1332.", "A sufficient amount cannot cure a failure of complete diversity; both requirements must be met."],
      ["The court has jurisdiction, because the parties stipulated in writing that the court could hear the case.", "Subject-matter jurisdiction cannot be conferred by stipulation, consent, or waiver."],
      ["The court has jurisdiction, because supplemental jurisdiction under § 1367 supplies the missing diversity.", "Supplemental jurisdiction extends claims, not parties' citizenship; it cannot create diversity that § 1332 lacks."]
    ],
    f: [
      "{p}, domiciled in {state}, sues {co}, a limited liability company, in federal court for {amt} over a failed delivery contract. {co} was formed in Delaware and has four members; three are domiciled outside {state}, but the fourth member is domiciled in {state}. The company moves to dismiss for lack of subject-matter jurisdiction. How should the court rule?",
      "{p}, a citizen of {state}, files a diversity action in federal court against {d} and {co}, seeking {amt}. {d} is domiciled in {state}, lives there, and is registered to vote there, although the events in the complaint occurred in another state. {d} moves to dismiss. What is the correct result?"
    ],
    items: ["industrial refrigeration units", "commercial printing presses", "restaurant kitchen equipment", "construction scaffolding"] },
  { s: "civpro", m: ["federal question", "well-pleaded"], t: "Federal Question & the Well-Pleaded Complaint Rule",
    r: "Federal-question jurisdiction under 28 U.S.C. § 1331 exists only when the federal issue appears on the face of the plaintiff's well-pleaded complaint (Louisville & Nashville R.R. v. Mottley). An anticipated federal defense, and a federal counterclaim, never create § 1331 jurisdiction.",
    cx: "The only federal issue enters the case through the defense side, so the well-pleaded complaint states no federal claim and § 1331 is not satisfied.",
    c: "The court lacks federal-question jurisdiction, because the federal issue arises only as a defense (or counterclaim) and not on the face of the plaintiff's well-pleaded complaint.",
    w: [
      ["The court has jurisdiction, because a federal defense that is certain to be raised counts toward § 1331.", "Mottley squarely rejects jurisdiction based on an anticipated federal defense."],
      ["The court has jurisdiction, because the defendant's federal counterclaim independently satisfies § 1331.", "A counterclaim is not part of the plaintiff's well-pleaded complaint and cannot create federal-question jurisdiction."],
      ["The court has jurisdiction, because the case will turn entirely on the interpretation of a federal statute.", "Even a case certain to turn on federal law lacks § 1331 jurisdiction if the complaint itself pleads only state-law claims."],
      ["The court has jurisdiction, because the plaintiff could have pleaded a federal claim on these facts.", "Jurisdiction is tested by the claims actually pleaded, not by claims the plaintiff might have brought."],
      ["The court has jurisdiction, because removal and original jurisdiction use the same well-pleaded complaint analysis for defenses.", "Defenses are disregarded for both original and removal jurisdiction under the well-pleaded complaint rule."]
    ],
    f: [
      "{p} sues {co} in federal court, pleading only a state-law breach-of-contract claim for {amt}. In its answer, {co} asserts that a federal statute preempts and bars the contract claim, and both sides agree the preemption defense will decide the case. {co} also files a counterclaim under that federal statute. The plaintiff moves to remand after the case history is clarified, arguing there is no federal-question jurisdiction. Who is right?",
      "{p} brings a state-law trespass action against {d} in federal court. {p}'s complaint mentions no federal law. {d}'s answer pleads that he acted under authority of a federal land statute, and the trial will be dominated by the meaning of that statute. {p} challenges subject-matter jurisdiction. How should the court rule?"
    ],
    items: ["warehouse services", "equipment leases", "supply contracts", "consulting agreements"] },
  { s: "civpro", m: ["removal"], t: "Removal & the Forum-Defendant Rule",
    r: "A defendant may remove a state-court action only if the federal court would have had original jurisdiction, removal is timely (generally within 30 days of service), and, in diversity cases, no properly joined and served defendant is a citizen of the forum state (28 U.S.C. § 1441(b)(2), the forum-defendant rule).",
    cx: "Because a properly served defendant is a citizen of the forum state, the forum-defendant rule bars removal even though complete diversity otherwise exists.",
    c: "The case must be remanded, because removal is barred by the forum-defendant rule: a properly joined and served defendant is a citizen of the state where the action was filed.",
    w: [
      ["Removal is proper, because the forum-defendant rule applies only to federal-question cases.", "The rule applies only in diversity cases; it has no application to federal-question removals."],
      ["Removal is proper, because any single defendant may remove without the consent of the others.", "Removal generally requires the unanimous consent of all properly served defendants."],
      ["Removal is proper, because the in-state defendant can be ignored once the amount in controversy exceeds $75,000.", "The amount in controversy does not override the forum-defendant limitation on diversity removals."],
      ["Removal is proper, because the 30-day removal clock had not yet run when the notice was filed.", "Timeliness cannot cure the separate statutory bar on removing when a served forum defendant is present."],
      ["Removal is proper, because the plaintiff waived remand by litigating in federal court for a week.", "A forum-defendant defect is procedural and can be waived, but no waiver fact changes the rule that the defect exists; on these facts the plaintiff timely moved to remand, so remand follows."]
    ],
    f: [
      "{p}, a citizen of {state}, sues {d} and {co} in {state} state court for {amt} in a state-law fraud case. {d} is a citizen of {state} and was properly served before removal. {co}, a citizen of another state, removes the case to federal court on diversity grounds within ten days. {p} timely moves to remand. How should the federal court rule?",
      "A negligence action seeking {amt} is filed in state court in {city}. One defendant, {d}, is domiciled in that same state and was served with the summons and complaint before the out-of-state corporate defendant filed a notice of removal based solely on diversity of citizenship. The plaintiff promptly moves to remand. What is the correct disposition?"
    ],
    items: ["medical transport services", "roofing work", "freight deliveries", "landscaping contracts"] },
  { s: "civpro", m: ["supplemental", "1367"], t: "Supplemental Jurisdiction & § 1367(b)",
    r: "Under 28 U.S.C. § 1367(a), a federal court with original jurisdiction may hear additional claims sharing a common nucleus of operative fact with the anchor claim. But § 1367(b) bars supplemental jurisdiction, in cases founded solely on diversity, over claims BY plaintiffs against persons made parties under Rules 14, 19, 20, or 24 when exercising it would be inconsistent with § 1332 (Owen Equipment v. Kroger).",
    cx: "Section 1367(b) specifically withdraws supplemental jurisdiction over a plaintiff's claim against a Rule 14 third-party defendant that would defeat complete diversity.",
    c: "Supplemental jurisdiction is unavailable, because § 1367(b) forbids a plaintiff in a diversity-only case from asserting a claim against a third-party defendant joined under Rule 14 when the claim is not independently diverse.",
    w: [
      ["Supplemental jurisdiction is available, because the claim shares a common nucleus of operative fact with the main claim.", "A common nucleus satisfies § 1367(a) but does not override the express § 1367(b) carve-out for plaintiffs' claims against Rule 14 parties."],
      ["Supplemental jurisdiction is available, because the defendant was permitted to implead the third party under Rule 14.", "The defendant's own impleader claim is proper; the bar targets the original plaintiff's later direct claim against the impleaded party."],
      ["Supplemental jurisdiction is available, because the plaintiff's new claim exceeds $75,000.", "The amount does not cure the § 1367(b) bar where the plaintiff and the third-party defendant are not diverse."],
      ["Supplemental jurisdiction is available, because § 1367(b) restricts only claims against parties joined under Rule 19.", "Section 1367(b) lists Rules 14, 19, 20, and 24; Rule 14 impleader is squarely included."],
      ["Supplemental jurisdiction is available, because the court may exercise it whenever dismissal would be inefficient.", "Efficiency is a § 1367(c) discretionary consideration only after jurisdiction exists; it cannot supply jurisdiction § 1367(b) withdraws."]
    ],
    f: [
      "{p} (citizen of {state}) sues {co} (citizen of another state) in federal court for {amt}. {co} impleads {d}, a citizen of {state}, under Rule 14 for contribution. {p} then amends to assert a direct negligence claim against {d} arising from the same accident, invoking supplemental jurisdiction. {d} moves to dismiss the amended claim. How should the court rule?",
      "In a diversity-only federal action, a defendant properly brings a third-party claim under Rule 14 against {d}, who shares the plaintiff's citizenship. The plaintiff then files a supplemental claim against {d} based on the same transaction, conceding there is no independent diversity or federal-question basis for it. {d} objects. What result?"
    ],
    items: ["highway collisions", "warehouse accidents", "construction-site injuries", "product failures"] },
  { s: "civpro", m: ["personal jurisdiction", "minimum contacts", "international shoe"], t: "Personal Jurisdiction & Minimum Contacts",
    r: "Specific personal jurisdiction requires that the defendant purposefully avail itself of the forum through minimum contacts, that the claim arise out of or relate to those contacts, and that jurisdiction be reasonable under the Burger King fairness factors. Mere foreseeability that a product will reach the forum is not enough without forum-directed conduct (World-Wide Volkswagen; Asahi).",
    cx: "The defendant never directed activity at the forum; the product arrived there only through a customer's unilateral act, so minimum contacts are absent.",
    c: "The court lacks personal jurisdiction, because the defendant did not purposefully avail itself of the forum and the suit does not arise from any forum-directed conduct by the defendant.",
    w: [
      ["The court has jurisdiction, because it was foreseeable to the defendant that its products might be sold anywhere in the country.", "Foreseeability of travel into the forum, standing alone, is not purposeful availment under World-Wide Volkswagen."],
      ["The court has jurisdiction, because the plaintiff was injured in the forum state.", "The plaintiff's injury location matters only if the defendant's own contacts connect the claim to the forum."],
      ["The court has jurisdiction, because the defendant sold thousands of units nationally each year.", "General national sales do not establish forum-specific contacts or render the defendant 'at home' in every state."],
      ["The court has jurisdiction, because the defendant failed to warn customers not to carry its products into the forum.", "A failure to restrict downstream travel is not an affirmative forum-directed act."],
      ["The court has jurisdiction, because jurisdiction is proper wherever the defendant could have anticipated being sued.", "Anticipation in the abstract is not the test; the defendant must have purposefully directed conduct at the forum itself."]
    ],
    f: [
      "{co}, a small manufacturer located entirely in another region, sells its {item} only to distributors in three states and has no office, employees, advertising, or sales in {state}. A customer bought a unit elsewhere and drove it into {state}, where {p} was injured. {p} sues {co} in {state} court. {co} moves to dismiss for lack of personal jurisdiction. How should the court rule?",
      "{p} sues {co} in {state} after being injured there by a component {co} sold to a national assembler in a different state. {co} has never sold products in {state}, targeted {state} consumers, or known which finished products would be shipped there. It challenges personal jurisdiction. What is the best conclusion?"
    ],
    items: ["valve assemblies", "industrial heaters", "brake components", "power tools"] },
  { s: "civpro", m: ["specific vs", "general jurisdiction", "daimler", "mallory", "ford motor"], t: "Specific vs. General Jurisdiction",
    r: "General (all-purpose) jurisdiction over a corporation exists only where it is 'at home' — paradigmatically its state of incorporation and principal place of business (Daimler AG v. Bauman; Goodyear). Specific jurisdiction, by contrast, requires only that the claim arise out of or relate to the defendant's forum contacts (Ford Motor Co. v. Montana Eighth Judicial District).",
    cx: "Substantial but less-than-at-home business activity does not create general jurisdiction, and these claims do not arise from the defendant's forum contacts, so specific jurisdiction fails as well.",
    c: "There is no personal jurisdiction: the defendant is not 'at home' in the forum for general jurisdiction, and the claims do not arise out of or relate to its forum contacts for specific jurisdiction.",
    w: [
      ["General jurisdiction exists, because the defendant derives substantial revenue from sales in the forum.", "Daimler rejected continuous-and-systematic revenue as enough; general jurisdiction requires affiliations so continuous and systematic as to render the defendant essentially at home."],
      ["General jurisdiction exists, because the defendant is registered to do business in the forum.", "Mere registration, without more, does not make a corporation at home in the forum under Daimler (absent a consent-by-registration statute of the Mallory type, which is not pleaded here)."],
      ["Specific jurisdiction exists, because the defendant sells the same model of product in the forum.", "Under Ford Motor, relatedness requires a connection between the forum activity and this plaintiff's claim; unrelated in-forum sales of similar products to others are not the suit's basis where the specific item and injury have no forum link and no forum marketing of the item occurred."],
      ["Specific jurisdiction exists, because the plaintiff resides in the forum.", "The plaintiff's residence alone is never a contact of the defendant with the forum."],
      ["General jurisdiction exists, because the defendant has a regional office and dozens of employees in the forum.", "Even a sizable office and workforce do not satisfy the exceptional at-home standard for a corporation incorporated and headquartered elsewhere."]
    ],
    f: [
      "{co} is incorporated and headquartered outside {state} but operates a regional office in {state} and sells products statewide. {p}, a resident of another state, sues {co} in {state} over an injury that occurred abroad involving a product bought abroad, conceding the claim has no connection to {co}'s {state} operations. {co} moves to dismiss for lack of personal jurisdiction. How should the court rule?",
      "{p} files suit in {state} against {co}, arguing the court has general jurisdiction because {co} does millions of dollars of business in {state} every year. {co} is incorporated and has its nerve center in other states, and {p}'s claim arose entirely from a transaction in another country. What is the correct analysis?"
    ],
    items: ["delivery fleets", "appliance lines", "farm machinery", "medical devices"] },
  { s: "civpro", m: ["notice", "service of process", "mullane"], t: "Constitutional Notice & Rule 4 Service",
    r: "Due process requires notice reasonably calculated, under all the circumstances, to apprise interested parties of the action (Mullane v. Central Hanover). In federal court, an individual defendant must be served personally, by abode service on a person of suitable age and discretion residing there, or through an authorized agent, under Rule 4(e); defective service is raised under Rule 12(b)(5).",
    cx: "Leaving process with someone who does not reside at the defendant's dwelling, without any follow-up reasonably calculated to give notice, fails both Rule 4 and Mullane's due-process standard.",
    c: "Service was defective and must be quashed, because the method used was not authorized by Rule 4 and was not reasonably calculated to give the defendant actual notice.",
    w: [
      ["Service was valid, because the defendant eventually learned of the lawsuit before trial.", "Eventual actual knowledge does not cure a method of service that Rule 4 does not authorize."],
      ["Service was valid, because papers may be left with any adult found at any address associated with the defendant.", "Rule 4(e) abode service requires delivery at the defendant's dwelling to a person of suitable age and discretion who resides there."],
      ["Service was valid, because publication is always an acceptable substitute for personal service.", "Publication is a last resort, permissible only when better methods are impracticable, per Mullane."],
      ["Service was valid, because the plaintiff used a professional process server.", "Using a licensed server does not validate a delivery Rule 4 does not permit."],
      ["Service was valid, because defects in service are waived unless raised in the answer after trial.", "Insufficient service of process (Rule 12(b)(5)) is waived only if omitted from a Rule 12 motion or responsive pleading; a timely motion preserves it."]
    ],
    f: [
      "A process server for {p} left the summons and complaint with a cleaning worker at an office {d} visits twice a month, although {d} lives in another city and no one at the office was authorized to accept service for him. {d} first learned of the suit from a reporter. On {d}'s timely Rule 12(b)(5) motion, what should the court do?",
      "{p} attempted to serve {d} by leaving the papers at a house {d} sold and moved out of a year earlier, taped to the door after one visit, and by mailing a copy to the same stale address. {d} never received them. {d} moves to quash service. How should the court rule under Rule 4 and Mullane?"
    ],
    items: ["summons packets", "complaint copies", "subpoena forms", "notice letters"] },
  { s: "civpro", m: ["venue", "transfer", "forum non conveniens"], t: "Venue, Transfer & Forum Non Conveniens",
    r: "Venue is proper under 28 U.S.C. § 1391(b) where a defendant resides (if all defendants reside in that state), where a substantial part of the events occurred, or, if no such district exists, where any defendant is subject to personal jurisdiction. If venue is improper, the court must dismiss or transfer to a proper district under § 1406(a); a proper-venue case may be transferred for convenience under § 1404(a).",
    cx: "No defendant resides in the district and no substantial part of the events occurred there, so venue is improper and § 1406 transfer (or dismissal) is the remedy.",
    c: "Venue is improper in this district, because no defendant resides here and no substantial part of the events giving rise to the claim occurred here; the court should transfer under § 1406(a) or dismiss.",
    w: [
      ["Venue is proper, because the plaintiff resides in the district and chose to file here.", "The plaintiff's residence is not a venue basis under § 1391(b)."],
      ["Venue is proper, because the court has subject-matter jurisdiction over the claim.", "Subject-matter jurisdiction and venue are separate requirements; one does not supply the other."],
      ["Venue is proper, because one defendant does substantial business in the district.", "A corporate defendant's residency for venue is its personal-jurisdiction footprint, but venue still requires the § 1391(b) categories; here no defendant resides in the state at all and the events occurred elsewhere."],
      ["Venue is proper, because the defendant failed to object in its first filing and the objection is lost even though it was included in the answer within the time allowed.", "Improper venue under Rule 12(b)(3) is waived only if omitted from a Rule 12 motion or the responsive pleading; a timely answer raising it preserves the defense."],
      ["Venue is proper, because forum non conveniens is the only doctrine that can move a federal case.", "Forum non conveniens addresses dismissal in favor of another sovereign's courts; § 1406 governs transfer of an improperly venued federal case."]
    ],
    f: [
      "{p} files a federal action in {city} against {d} and {co}. Both defendants reside and are headquartered in other states, the contract was negotiated and performed entirely elsewhere, and the alleged loss occurred there. Neither defendant has any presence in the filing district. The defendants timely move under Rule 12(b)(3). How should the court rule?",
      "A federal complaint is filed in a district where the plaintiff prefers to litigate. The two defendants live in a different state, the accident happened in that state, and all witnesses and records are there. No part of the events occurred in the filing district. The defendants challenge venue. What is the correct result?"
    ],
    items: ["shipping contracts", "consulting projects", "sales territories", "service agreements"] },
  { s: "civpro", m: ["pleadings", "twombly", "rule 11", "amendments"], t: "Pleadings, Plausibility & Rule 11",
    r: "A complaint must state a claim that is plausible on its face (Bell Atlantic v. Twombly; Ashcroft v. Iqbal): legal conclusions are not assumed true, and well-pleaded facts must nudge the claim across the line from conceivable to plausible. Rule 11 requires that filings be grounded in fact and law after an inquiry reasonable under the circumstances.",
    cx: "The complaint offers only labels and a formulaic recitation of the elements, with no factual allegations making the claim plausible, so dismissal under Rule 12(b)(6) is proper.",
    c: "The complaint should be dismissed under Rule 12(b)(6), because it pleads only conclusory assertions and no factual content that makes the claim plausible under Twombly/Iqbal.",
    w: [
      ["The complaint survives, because any conceivable set of facts consistent with the allegations defeats a motion to dismiss.", "Twombly retired the 'no set of facts' conceivability standard in favor of plausibility."],
      ["The complaint survives, because courts must accept legal conclusions as true on a motion to dismiss.", "Iqbal instructs courts to identify and disregard conclusory legal allegations before testing the remaining facts."],
      ["The complaint survives, because plausibility is judged only after discovery is complete.", "Plausibility is a pleading-stage test applied on the face of the complaint."],
      ["The complaint survives, because the defendant has not yet denied the allegations in an answer.", "A Rule 12(b)(6) motion tests the sufficiency of the pleading without any need for an answer."],
      ["The complaint survives, because Rule 11 sanctions must be imposed before a court may dismiss a weak claim.", "Rule 11 addresses the propriety of filings; it is not a prerequisite to a Rule 12(b)(6) dismissal."]
    ],
    f: [
      "{p}'s federal complaint against {co} alleges, in full: '{co} conspired with others to restrain trade and thereby injured {p}.' It names no co-conspirators, dates, communications, or market facts. {co} moves to dismiss under Rule 12(b)(6). How should the court rule?",
      "A complaint filed by {p} against {d} states that '{d} acted negligently and caused {p} harm in the amount of {amt},' with no facts describing what {d} did, when, or how it caused injury. {d} moves to dismiss for failure to state a claim. What is the proper disposition under Twombly and Iqbal?"
    ],
    items: ["distribution networks", "pricing arrangements", "delivery routes", "sales regions"] },
  { s: "civpro", m: ["joinder"], t: "Joinder of Parties & Rule 19",
    r: "Rule 19 requires joinder of a party whose absence prevents complete relief or who claims an interest that may be impaired, where joinder is feasible. If a required party cannot be joined — for example because joinder would destroy diversity — the court weighs the Rule 19(b) factors (prejudice, ability to shape relief, adequacy of a judgment, adequacy of the plaintiff's alternative remedy) to decide whether the action may proceed or must be dismissed.",
    cx: "The absent party is required under Rule 19(a), joinder would destroy diversity, and the 19(b) factors — especially prejudice and the adequacy of an alternative forum — require dismissal.",
    c: "The action must be dismissed under Rule 19, because the absent party is required, cannot be joined without destroying subject-matter jurisdiction, and the Rule 19(b) factors favor dismissal.",
    w: [
      ["The action proceeds, because Rule 19 never applies when the plaintiff opposes dismissal.", "Rule 19 is mandatory in structure; the plaintiff's preference does not control the required-party analysis."],
      ["The action proceeds, because the court can simply enter judgment and bind the absent party anyway.", "A judgment cannot bind a nonparty who was never joined and served, which is precisely the prejudice Rule 19 addresses."],
      ["The action proceeds, because diversity jurisdiction can be created by dropping the plaintiff's other claims.", "Trimming claims does not change the citizenship of the required party whose joinder would defeat diversity."],
      ["The action proceeds, because the absent party's interest is only financial and money interests are never protected by Rule 19.", "Rule 19 protects claimed interests relating to the subject of the action, including interests that would be impaired by an inconsistent judgment."],
      ["The action proceeds, because the defendant waived the issue by answering first and raising Rule 19 later.", "Failure to join a required party (Rule 12(b)(7)) is among the defenses preserved through trial under Rule 12(h)(2)."]
    ],
    f: [
      "{p} sues {co} in federal court over a contract that, by its terms, cannot be modified or enforced without the consent of a third company in which {p}'s own state citizenship is shared. Joining that company would destroy complete diversity, the company claims its rights under the shared contract will be impaired by any decree, and an adequate state-court action is available. {co} moves to dismiss under Rule 19. How should the court rule?",
      "In a diversity action about ownership of a single parcel, an absent co-owner who holds an undivided interest refuses to join and cannot be joined without defeating diversity. Any judgment would cloud the absent co-owner's title, and the plaintiff has an adequate alternative suit in state court. The defendant raises Rule 19. What disposition is correct?"
    ],
    items: ["joint ventures", "shared patents", "co-owned parcels", "partnership accounts"] },
  { s: "civpro", m: ["class action", "rule 23"], t: "Class Actions Under Rule 23",
    r: "A class may be certified only if all Rule 23(a) prerequisites — numerosity, commonality, typicality, and adequacy — and one Rule 23(b) category are satisfied. Commonality requires a common contention capable of classwide resolution, so that determining its truth or falsity resolves an issue central to every claim in one stroke (Wal-Mart v. Dukes).",
    cx: "Individualized questions dominate and there is no common contention capable of classwide resolution, so the Rule 23(a)(2) commonality prerequisite (and Rule 23(b) predominance for damages classes) fails.",
    c: "Certification must be denied, because the proposed class lacks a common contention capable of classwide resolution and individualized issues overwhelm the common ones.",
    w: [
      ["Certification is proper, because numerosity alone satisfies Rule 23 when the class is very large.", "All four Rule 23(a) prerequisites must be met; numerosity cannot substitute for commonality."],
      ["Certification is proper, because the class members all assert claims under the same statute.", "A shared statute is not enough after Dukes; the claims must depend on a common contention resolvable classwide."],
      ["Certification is proper, because the defendant can raise individualized defenses only at the merits stage.", "Rule 23 requires a rigorous analysis at certification, which may overlap with the merits."],
      ["Certification is proper, because adequacy of representation cures defects in commonality.", "Each prerequisite is independent; satisfying one does not excuse failure of another."],
      ["Certification is proper, because certification decisions are unreviewable and left to the pleadings.", "Certification orders may be appealed by permission under Rule 23(f), and certification requires proof, not mere pleading."]
    ],
    f: [
      "{p} seeks to certify a class of thousands of purchasers of {item} alleging each was misled, but the alleged statements were made by hundreds of different sales agents in individual conversations, no common policy or document is identified, and what each buyer heard and relied on varies. {co} opposes certification. How should the court rule?",
      "A proposed class action challenges employment decisions made by dozens of local managers exercising individual discretion, with no company-wide policy linking the decisions. The plaintiffs argue commonality is satisfied because all claims arise under the same civil-rights statute. The defendant opposes certification. What is the correct result under Dukes?"
    ],
    items: ["supplement products", "extended warranties", "training programs", "investment packages"] },
  { s: "civpro", m: ["cafa", "fairness act"], t: "Class Action Fairness Act (CAFA)",
    r: "CAFA (28 U.S.C. § 1332(d)) grants federal jurisdiction over class actions with minimal diversity, at least 100 class members, and an aggregated amount in controversy exceeding $5,000,000, subject to exceptions such as the local-controversy and home-state exceptions.",
    cx: "Minimal diversity plus 100+ members plus more than $5 million in aggregated claims satisfies CAFA, and no mandatory exception applies on these facts.",
    c: "Federal jurisdiction exists under CAFA, because minimal diversity, the 100-member threshold, and the $5,000,000 aggregate amount are all satisfied and no exception applies.",
    w: [
      ["There is no jurisdiction, because CAFA requires complete diversity like ordinary § 1332 cases.", "CAFA deliberately replaces complete diversity with minimal diversity."],
      ["There is no jurisdiction, because each individual class member's claim must exceed $75,000.", "CAFA aggregates the class members' claims toward the $5,000,000 threshold; no per-member $75,000 requirement exists."],
      ["There is no jurisdiction, because class actions can never be removed from state court.", "CAFA expressly permits removal, and relaxes several ordinary removal limits for covered class actions."],
      ["There is no jurisdiction, because the class has not yet been certified.", "CAFA jurisdiction is assessed on the putative class as pleaded; certification is not a prerequisite."],
      ["There is no jurisdiction, because the defendant is a citizen of the forum state.", "CAFA contains no forum-defendant bar of the § 1441(b)(2) type for covered class actions."]
    ],
    f: [
      "{p} files a state-court class action on behalf of 4,000 purchasers in many states against {co}, alleging aggregate damages of $7,500,000. {p} and {co} are citizens of different states, though many class members share {co}'s citizenship. {co} removes under CAFA. {p} moves to remand, arguing complete diversity is lacking. How should the court rule?",
      "A putative class of 250 consumers from several states sues {co} in state court, with total alleged losses of $6,200,000. Minimal diversity exists. The defendant removes the case invoking CAFA, and the plaintiff argues removal is improper because some class members are co-citizens of the defendant. What is the correct result?"
    ],
    items: ["subscription services", "appliance warranties", "travel packages", "software licenses"] },
  { s: "civpro", m: ["discovery", "work product", "e-discovery", "expert disclosures"], t: "Discovery Scope & Work Product",
    r: "Discovery under Rule 26(b)(1) reaches nonprivileged matter relevant to any claim or defense and proportional to the needs of the case. Materials prepared in anticipation of litigation are protected as work product, and an attorney's mental impressions and opinions (opinion work product) receive near-absolute protection; fact work product yields only on a showing of substantial need and inability to obtain the equivalent without undue hardship (Hickman v. Taylor).",
    cx: "The requested notes contain counsel's mental impressions formed in anticipation of litigation, which are opinion work product and not discoverable on an ordinary showing.",
    c: "The materials are protected opinion work product and need not be produced, because they record the attorney's mental impressions prepared in anticipation of litigation.",
    w: [
      ["The materials are discoverable, because anything relevant to a claim or defense must be produced.", "Rule 26(b)(1) expressly excludes privileged and work-product-protected matter from the scope of discovery."],
      ["The materials are discoverable, because the client, not the lawyer, holds the underlying facts and facts are never protected.", "While underlying facts are discoverable from other sources, the attorney's notes revealing mental impressions are the core of opinion work product."],
      ["The materials are discoverable, because the requesting party showed substantial need for them.", "Substantial need can overcome fact work product, but opinion work product is protected absent very rare showings not made here."],
      ["The materials are discoverable, because work product protection expires once a deposition begins.", "The doctrine has no such expiration; protection persists through the litigation."],
      ["The materials are discoverable, because the notes were shared with the client, waiving all protection.", "Sharing work product with one's own client in confidence does not waive the protection against an adversary."]
    ],
    f: [
      "After an accident, {co}'s outside counsel interviewed witnesses and wrote memoranda recording her theories, credibility assessments, and litigation strategy. {p} subpoenas the memoranda, arguing they are the best record of what witnesses said. {co} asserts work-product protection. How should the court rule?",
      "In discovery, {p} demands production of {d}'s counsel's notebook containing counsel's mental impressions and case evaluations prepared after litigation was threatened, offering only to show that the notebook would be helpful and save time. {d} objects. What is the correct disposition?"
    ],
    items: ["witness interviews", "site inspections", "claim files", "investigation notes"] },
  { s: "civpro", m: ["summary judgment", "jmol", "seventh amendment"], t: "Summary Judgment & Judgment as a Matter of Law",
    r: "Summary judgment under Rule 56 is proper only when there is no genuine dispute as to any material fact and the movant is entitled to judgment as a matter of law; the court views the evidence in the light most favorable to the nonmovant (Anderson v. Liberty Lobby; Celotex). A genuine dispute supported by admissible evidence defeats the motion.",
    cx: "The nonmovant's admissible testimony directly contradicts the movant on a fact that decides liability, creating a genuine dispute that a jury must resolve.",
    c: "Summary judgment must be denied, because the nonmovant's evidence creates a genuine dispute of material fact for trial.",
    w: [
      ["Summary judgment should be granted, because the movant's witnesses outnumber the nonmovant's.", "Rule 56 does not permit weighing evidence or counting witnesses; credibility contests are for the jury."],
      ["Summary judgment should be granted, because the judge personally finds the movant's account more believable.", "At summary judgment the court may not make credibility determinations."],
      ["Summary judgment should be granted, because the nonmovant's evidence is 'self-serving' testimony.", "A party's own admissible testimony can create a genuine dispute; self-interest alone does not make it a sham."],
      ["Summary judgment should be granted, because the nonmovant bears the ultimate burden of proof at trial.", "The burden of persuasion does not eliminate the need to test whether a genuine factual dispute exists on this record."],
      ["Summary judgment should be granted, because the dispute concerns a fact the movant calls immaterial while it in fact determines an element of the claim.", "A fact that decides an element of the claim is material by definition."]
    ],
    f: [
      "{co} moves for summary judgment in {p}'s negligence suit, submitting a supervisor's affidavit stating the warning light was working. {p} submits her own sworn testimony and a bystander's affidavit stating the light was out, and the light's condition is an element of breach. How should the court rule on the motion?",
      "In a contract case, {d} moves for summary judgment with an affidavit denying he ever received the signed amendment. {p} files an admissible email thread and her sworn declaration that {d} acknowledged the amendment by phone. The existence of the amendment decides the claim. What is the proper ruling?"
    ],
    items: ["warning systems", "delivery schedules", "inspection reports", "payment records"] },
  { s: "civpro", m: ["final judgment", "interlocutory", "collateral order"], t: "Final Judgment Rule & Interlocutory Appeals",
    r: "Under 28 U.S.C. § 1291, courts of appeals have jurisdiction over final decisions of the district courts. The collateral-order doctrine (Cohen) permits immediate appeal only of orders that conclusively determine a disputed question, resolve an important issue completely separate from the merits, and are effectively unreviewable on appeal from a final judgment.",
    cx: "An ordinary discovery or case-management order is not a final decision and satisfies none of the Cohen collateral-order requirements, so the appeal must be dismissed.",
    c: "The appeal must be dismissed for lack of appellate jurisdiction, because the order is neither a final decision under § 1291 nor an appealable collateral order.",
    w: [
      ["The appeal may proceed, because any order a party considers important is immediately appealable.", "Importance alone is insufficient; Cohen requires a conclusive, separate, and effectively unreviewable determination."],
      ["The appeal may proceed, because the district court labeled its order 'final' in the caption.", "Finality is a legal standard under § 1291, not a matter of the district court's label."],
      ["The appeal may proceed, because the order will be expensive to comply with.", "Litigation expense and burden do not make an order effectively unreviewable after final judgment."],
      ["The appeal may proceed, because interlocutory orders are appealable whenever a statute mentions the subject matter.", "Interlocutory appeal requires a specific statutory or doctrinal basis, such as § 1292 or the collateral-order doctrine."],
      ["The appeal may proceed, because the appellant filed a notice of appeal within 30 days.", "Timely filing cannot create appellate jurisdiction over a non-appealable order."]
    ],
    f: [
      "Midway through discovery, a district court orders {co} to produce a category of documents. Believing the order wrong, {co} immediately appeals to the court of appeals before any judgment is entered, without seeking certification under § 1292(b). The appellee moves to dismiss the appeal. How should the court of appeals rule?",
      "A district court denies {d}'s motion to change the trial date and {d} files an immediate appeal, arguing the ruling is important to his defense. No final judgment has been entered and no exception (injunction, receivership, or certified question) applies. What should the appellate court do?"
    ],
    items: ["production orders", "scheduling orders", "protective orders", "discovery rulings"] },
  { s: "civpro", m: ["preclusion", "res judicata", "parklane", "collateral estoppel"], t: "Claim & Issue Preclusion",
    r: "Claim preclusion (res judicata) bars a second action between the same parties (or their privies) on claims arising from the same transactional nucleus of fact after a final judgment on the merits in a prior action — including claims that could have been raised. Issue preclusion requires an issue actually litigated, necessarily determined, and a full and fair opportunity to litigate.",
    cx: "The second suit grows out of the same transaction as a case already decided by a final judgment on the merits, so claim preclusion bars it even though a new legal theory is used.",
    c: "The second action is barred by claim preclusion, because it arises from the same transactional nucleus as the first suit, which ended in a final judgment on the merits between the same parties.",
    w: [
      ["The suit is allowed, because the plaintiff pleads a legal theory not mentioned in the first action.", "Claim preclusion extinguishes all claims arising from the same transaction, including theories that could have been raised."],
      ["The suit is allowed, because the first judgment rested on only one of two possible grounds.", "A judgment on the merits is preclusive even if the court resolved the case on a single ground."],
      ["The suit is allowed, because the plaintiff now seeks different damages than in the first case.", "Changing the remedy sought does not create a new claim for preclusion purposes."],
      ["The suit is allowed, because claim preclusion applies only when the identical evidence is used twice.", "Identical evidence is the language of older tests; the modern transactional test controls claim preclusion."],
      ["The suit is allowed, because the plaintiff was not the party who chose the first forum.", "Preclusion turns on parties, transaction, and finality — not on which side selected the forum."]
    ],
    f: [
      "{p} sued {co} over a failed supply contract and lost after a full trial, obtaining a final judgment on the merits. {p} now sues {co} again over the same contract and deliveries, this time pleading unjust enrichment instead of breach of contract and seeking a different measure of recovery. {co} pleads claim preclusion. How should the court rule?",
      "After a final judgment against her in a federal action arising from a warehouse fire, {p} files a second action against the same warehouse company based on the same fire, repackaging the claim as a nuisance action. The defendant asserts res judicata. What is the correct result?"
    ],
    items: ["supply contracts", "warehouse fires", "equipment sales", "service agreements"] },
  { s: "civpro", m: ["erie", "hanna"], t: "Erie Doctrine & Hanna Analysis",
    r: "Under Erie Railroad v. Tompkins, a federal court sitting in diversity applies state substantive law and federal procedural law. Under Hanna v. Plumer, if a valid Federal Rule of Civil Procedure is on point and within the Rules Enabling Act, the Federal Rule applies; if no Federal Rule governs, the court applies the Erie/York analysis informed by Erie's twin aims — discouraging forum shopping and avoiding inequitable administration of the laws — and state law that is bound up with state-created rights applies (Byrd; Gasperini).",
    cx: "No Federal Rule governs the limitations period, and a state statute of limitations is treated as substantive for Erie purposes, so the state period controls in diversity.",
    c: "The court applies the state's limitations period, because under Erie a state statute of limitations is substantive where no Federal Rule is on point.",
    w: [
      ["The court applies a uniform federal limitations period, because limitations are procedural.", "Guaranty Trust v. York held state statutes of limitations apply in diversity precisely because they are outcome-determinative."],
      ["The court applies the Federal Rules' general timing provisions, because the FRCP displaces all state timing rules.", "No Federal Rule prescribes a limitations period for state-law claims, so there is no Hanna conflict to resolve."],
      ["The court applies federal law, because Erie was limited to state common law and does not reach statutes.", "Erie and the Rules of Decision Act cover state statutes as well as state common law."],
      ["The court applies the limitations law of the plaintiff's home state, because Klaxon always selects the plaintiff's law.", "Klaxon requires the forum state's choice-of-law rules, which do not automatically select the plaintiff's home-state law."],
      ["The court applies state law only if the state rule is labeled 'substantive' by its own legislature.", "The Erie classification is a federal analysis (twin aims, Byrd balancing), not controlled by the state's label."]
    ],
    f: [
      "In a diversity action in federal court, {p}'s state-law claim is governed by no Federal Rule on limitations. The forum state's statute of limitations for the claim is two years and has run; {p} argues limitations are procedural and asks the court to apply a longer federal approach. How should the court rule under Erie and Guaranty Trust?",
      "A diversity plaintiff files a state-law claim in federal court after the forum state's limitations period expired, contending the court should apply federal practice because the case is in federal court. No Federal Rule or federal statute supplies a limitations period for the claim. What law governs the limitations question?"
    ],
    items: ["fraud claims", "injury claims", "contract claims", "property claims"] },
  { s: "civpro", m: ["60(b)", "provisional", "tro", "relief from judgment"], t: "Rule 60(b) Relief & Provisional Remedies",
    r: "Rule 60(b)(1) relief for mistake, inadvertence, or excusable neglect must be sought within a reasonable time and no more than one year after judgment. Grounds under (b)(1)-(3) are capped at one year; (b)(4)-(6) require a reasonable time, and (b)(6) is reserved for extraordinary circumstances and is mutually exclusive with (b)(1)-(5).",
    cx: "The motion invokes excusable neglect but was filed more than one year after judgment, so it is time-barred under Rule 60(b)(1) regardless of its merits.",
    c: "The motion must be denied as untimely, because Rule 60(b)(1) motions based on excusable neglect are subject to a strict one-year deadline from judgment.",
    w: [
      ["The motion is timely, because Rule 60(b) motions may be filed at any time within a 'reasonable' period measured in years.", "The one-year cap for (b)(1)-(3) is absolute and overrides the general reasonable-time language."],
      ["The motion is timely if recharacterized under Rule 60(b)(6) to escape the one-year limit.", "Rule 60(b)(6) is mutually exclusive with (b)(1); a neglect claim cannot be relabeled to evade the deadline (Pioneer Investment)."],
      ["The motion is timely, because the movant did not receive actual notice of the judgment until recently.", "The one-year period runs from entry of judgment, not from the movant's subjective discovery of it."],
      ["The motion is timely, because default judgments are exempt from the one-year cap.", "No such exemption exists; defaults are the classic (b)(1) setting and remain subject to the cap."],
      ["The motion is timely, because the court may extend any Rule 60(b) deadline for good cause.", "Rule 6(b) forbids extending the time to act under Rule 60(b)."]
    ],
    f: [
      "Fourteen months after a default judgment was entered against {d}, {d} moves under Rule 60(b)(1) to set it aside, explaining that his office misfiled the summons — a classic claim of excusable neglect — and that he has a meritorious defense. How should the court rule on timeliness?",
      "A judgment was entered against {co} in January of last year. This March, {co} files a Rule 60(b) motion asserting its lawyer's calendaring error caused it to miss the response deadline, and alternatively invokes Rule 60(b)(6). What is the correct ruling on the motion's timeliness?"
    ],
    items: ["default judgments", "summary judgments", "dismissal orders", "money judgments"] },
  { s: "civpro", m: ["rule 12", "waiver matrix", "defenses waiver"], t: "Rule 12 Defenses & Waiver",
    r: "Under Rules 12(g) and 12(h)(1), the defenses of lack of personal jurisdiction, improper venue, insufficient process, and insufficient service (Rule 12(b)(2)-(5)) are waived if omitted from a defendant's first Rule 12 motion or, if no motion is made, from the responsive pleading. Failure to state a claim, failure to join a required party, and lack of subject-matter jurisdiction are preserved longer (12(h)(2)-(3)).",
    cx: "The defendant made a pre-answer motion raising only failure to state a claim and omitted the personal-jurisdiction defense, so the 12(b)(2) defense is waived by operation of Rule 12(h)(1).",
    c: "The personal-jurisdiction defense is waived, because the defendant omitted it from its first Rule 12 motion, as Rules 12(g) and 12(h)(1) require consolidation of (b)(2)-(5) defenses.",
    w: [
      ["The defense is preserved, because jurisdictional defenses can be raised at any time, like subject-matter jurisdiction.", "Only lack of subject-matter jurisdiction enjoys raise-anytime status under 12(h)(3); personal jurisdiction is waivable."],
      ["The defense is preserved, because the defendant may file a second Rule 12 motion after the first is denied.", "Rule 12(g) generally bars successive pre-answer motions raising defenses that were available earlier."],
      ["The defense is preserved, because the defendant mentioned personal jurisdiction in a footnote of its brief on another issue.", "Raising a defense requires asserting it as a ground of the motion or pleading, not an aside in briefing."],
      ["The defense is preserved, because waiver applies only to venue, not to personal jurisdiction.", "Rule 12(h)(1) lists (b)(2) through (b)(5) together; personal jurisdiction is expressly included."],
      ["The defense is preserved, because the parties never stipulated to jurisdiction.", "Waiver here operates by rule from the omission; no stipulation is needed."]
    ],
    f: [
      "{co} files a pre-answer motion to dismiss {p}'s complaint solely for failure to state a claim. After that motion is denied, {co} answers and then moves to dismiss for lack of personal jurisdiction, conceding the ground was available from the start. How should the court rule on the second motion?",
      "A defendant moves under Rule 12(b)(6) without raising improper venue, loses, and in its answer asserts improper venue for the first time. The plaintiff argues waiver under Rules 12(g) and 12(h)(1). What is the correct result?"
    ],
    items: ["jurisdictional defenses", "venue objections", "service objections", "process objections"] },
  { s: "civpro", m: ["relation back", "krupski", "15(c)"], t: "Relation Back of Amendments (Rule 15(c))",
    r: "An amendment changing the party against whom a claim is asserted relates back under Rule 15(c)(1)(C) if the claim arises from the same conduct, transaction, or occurrence, and within the Rule 4(m) service period the new party received notice so it will not be prejudiced and knew or should have known the action would have been brought against it but for a mistake concerning the proper party's identity (Krupski v. Costa Crociere). The focus is on what the prospective defendant knew or should have known.",
    cx: "The prospective defendant knew within the service period that it was the intended target and that only a mistake about which affiliate was responsible kept it from being named, so relation back applies under Krupski.",
    c: "The amendment relates back, because the claim arises from the same occurrence and the new party knew or should have known, within the Rule 4(m) period, that it would have been sued but for the plaintiff's mistake about the correct party's identity.",
    w: [
      ["Relation back is barred, because the plaintiff was careless in naming the wrong affiliate.", "Krupski rejected making the plaintiff's diligence or knowledge the decisive inquiry; the focus is the prospective defendant's knowledge."],
      ["Relation back is barred, because amendments changing a party never relate back after limitations runs.", "Rule 15(c)(1)(C) exists precisely to permit such amendments when its conditions are met."],
      ["Relation back is barred, because the new party is a different corporation than the one originally sued.", "A change of party is the very situation Rule 15(c)(1)(C) addresses, provided notice and mistake conditions are satisfied."],
      ["Relation back is barred, because the plaintiff learned the correct identity only after limitations expired.", "What matters is the defendant's timely knowledge of the action and the mistake, not when the plaintiff discovered the error."],
      ["Relation back is barred, because the original complaint must have named the right party within the service period.", "That reading would nullify the rule; the original complaint need only give the new party the required notice indirectly through the action itself."]
    ],
    f: [
      "{p} was injured aboard a cruise and, before limitations ran, sued the carrier's marketing affiliate, whose name appeared on her ticket. Within the Rule 4(m) service period, the operating carrier — the affiliate's sister company — received the complaint, understood the plaintiff meant to sue the operator, and shared counsel with the affiliate. After limitations ran, {p} amends to name the operator. The operator argues the amendment is time-barred. How should the court rule under Krupski?",
      "A plaintiff timely sues the wrong corporate entity after a workplace accident, having confused two similarly named subsidiaries. The correct subsidiary received the complaint within the service window, investigated the accident as the responsible party, and will suffer no prejudice. The plaintiff amends after the limitations period. Does the amendment relate back?"
    ],
    items: ["cruise injuries", "workplace accidents", "product failures", "transport injuries"] },
  { s: "civpro", m: ["interpleader"], t: "Statutory vs. Rule Interpleader",
    r: "Statutory interpleader under 28 U.S.C. § 1335 requires only minimal diversity (any two claimants of diverse citizenship), a stake of $500 or more, and deposit of the fund; it carries nationwide service of process. Rule interpleader (Rule 22) requires an independent jurisdictional basis — ordinary complete diversity and more than $75,000, or a federal question.",
    cx: "With two claimants of diverse citizenship and a fund well over $500 deposited with the court, statutory interpleader's minimal-diversity standard is satisfied even though complete diversity among all parties is lacking.",
    c: "Statutory interpleader is proper, because § 1335 requires only minimal diversity between claimants and a stake of at least $500, both of which are present.",
    w: [
      ["Statutory interpleader fails, because complete diversity between the stakeholder and every claimant is required.", "Complete diversity is the Rule 22 route's requirement; § 1335 deliberately relaxes it to minimal diversity."],
      ["Statutory interpleader fails, because the fund must exceed $75,000.", "The $75,000 threshold belongs to ordinary diversity jurisdiction; § 1335 sets a $500 floor."],
      ["Statutory interpleader fails, because the stakeholder claims an interest in the fund.", "A stakeholder's claim of interest does not defeat § 1335 interpleader (it affects the stakeholder's discharge and fees, not jurisdiction)."],
      ["Statutory interpleader fails, because the claimants cannot be served outside the forum state.", "Section 2361 authorizes nationwide service of process in statutory interpleader."],
      ["Statutory interpleader fails, because the stakeholder must be a disinterested insurance company.", "Any stakeholder facing multiple liability may invoke § 1335; insurers are simply the most common users."]
    ],
    f: [
      "An insurer holds a $250,000 policy fund claimed by three rival beneficiaries. Two of the claimants are citizens of different states; the insurer is a citizen of the same state as one claimant. The insurer deposits the fund and files a statutory interpleader action under § 1335. A claimant moves to dismiss for lack of complete diversity. How should the court rule?",
      "{co} holds a $90,000 escrow claimed by two former partners, one a citizen of {state} and the other a citizen of a different state. {co} files statutory interpleader and deposits the money. One claimant argues jurisdiction fails because the amount does not exceed $75,000 and complete diversity is absent. What is the correct result?"
    ],
    items: ["policy funds", "escrow accounts", "settlement funds", "trust accounts"] },
  { s: "civpro", m: ["borrowing statute", "statutes of limitations", "tolls"], t: "NY CPLR § 202 Borrowing Statute",
    r: "New York's borrowing statute, CPLR § 202, provides that when a claim accrues outside New York in favor of a nonresident, the shorter of New York's limitations period and the period of the state where the claim accrued applies. Claims accruing in favor of a New York resident are not subject to the borrowing statute.",
    cx: "The plaintiff is a nonresident whose claim accrued outside New York and is time-barred where it accrued, so CPLR § 202 borrows the shorter foreign period and the action is untimely.",
    c: "The action is time-barred under CPLR § 202, because the nonresident plaintiff's claim accrued outside New York and is barred under the shorter limitations period of the state of accrual.",
    w: [
      ["The action is timely, because New York always applies its own limitations period to cases filed in its courts.", "CPLR § 202 exists precisely to import a shorter foreign period for nonresident claims accruing abroad."],
      ["The action is timely, because the borrowing statute applies only to New York residents suing abroad.", "The statute applies to nonresidents; a claim accruing in favor of a NY resident is expressly outside § 202."],
      ["The action is timely, because the defendant is a New York domiciliary.", "Section 202 turns on the plaintiff's residence and the place of accrual, not the defendant's domicile."],
      ["The action is timely, because the plaintiff filed before New York's longer period expired.", "The borrowed shorter foreign period controls when it has already run."],
      ["The action is timely, because limitations is procedural and the forum always applies its own law even in state court.", "Whatever the label, § 202 is a statutory command that displaces the general forum-period rule in this setting."]
    ],
    f: [
      "A nonresident plaintiff was injured in another state whose limitations period is two years. More than two years later — but within New York's three-year period — the plaintiff sues in New York state court. The defendant invokes CPLR § 202. How should the court rule?",
      "{p}, a resident of another state, bought defective goods there and her claim accrued there, where the limitations period is shorter than New York's and has expired. She sues {co} in New York within New York's period. {co} moves to dismiss as untimely under the borrowing statute. What is the correct result?"
    ],
    items: ["injury claims", "product claims", "contract claims", "fraud claims"] },
  { s: "civpro", m: ["302", "long-arm", "301"], t: "NY CPLR § 302 Long-Arm Jurisdiction",
    r: "CPLR § 302(a)(1) reaches a nondomiciliary who transacts any business within New York, for claims arising from that transaction. Sections 302(a)(2) and (a)(3) (tortious act in state / out-of-state act causing in-state injury) expressly exclude causes of action for defamation of character.",
    cx: "The claim is for defamation, and § 302(a)(2)-(3) expressly exclude defamation, so jurisdiction must rest on § 302(a)(1) transacting business with a substantial nexus to the claim — which is absent here.",
    c: "The court lacks long-arm jurisdiction on these facts, because defamation claims are expressly excluded from CPLR § 302(a)(2) and (a)(3), and the defendant transacted no business in New York within § 302(a)(1).",
    w: [
      ["Jurisdiction exists under § 302(a)(3), because the plaintiff's reputation was injured in New York.", "The defamation carve-out removes reputational-injury claims from (a)(3) regardless of where the injury is felt."],
      ["Jurisdiction exists under § 302(a)(2), because publishing online is a tortious act committed in every state where the content is read.", "Setting aside the 'act in state' question, (a)(2) also expressly excludes defamation causes of action."],
      ["Jurisdiction exists, because New York's long-arm statute reaches to the limits of due process like California's.", "New York's statute is an enumerated, narrower statute; it does not extend to the full limits of the Constitution."],
      ["Jurisdiction exists, because 8% of the audience for the statement is in New York.", "Audience share cannot supply a § 302(a)(1) business transaction by the defendant with a nexus to the claim."],
      ["Jurisdiction exists under CPLR § 301, because the defendant is continuously present in New York through the internet.", "Section 301 general jurisdiction requires a physical, continuous corporate presence of the 'doing business' kind, not mere online accessibility."]
    ],
    f: [
      "A Florida podcaster who has never entered New York, owns no property there, and sells nothing there records an episode in Florida accusing {p}, a Manhattan resident, of fraud. About 8% of the podcast's listeners are in New York. {p} sues for defamation in New York Supreme Court, invoking CPLR § 302(a)(2) and (a)(3). The defendant moves to dismiss for lack of personal jurisdiction. How should the court rule?",
      "{p} sues an out-of-state blogger for defamation in New York, relying solely on the theory that the blog post caused reputational injury inside New York under CPLR § 302(a)(3). The blogger transacts no business in New York. What is the proper disposition of the jurisdictional defense?"
    ],
    items: ["podcast episodes", "blog posts", "social-media posts", "newsletter articles"] },
  { s: "civpro", m: ["308", "summons with notice"], t: "NY CPLR § 308 Service of Process",
    r: "CPLR § 308 prefers personal delivery. Substituted service under § 308(2) (leave-and-mail) and § 308(4) ('nail and mail') require, respectively, delivery to a person of suitable age and discretion at the defendant's actual place of business, dwelling, or usual place of abode plus mailing — and, for nail-and-mail, a prior showing of 'due diligence' in attempting personal and substituted service.",
    cx: "Nail-and-mail was used on the first attempt without any documented due diligence, so service is defective under § 308(4) and must be dismissed or re-served.",
    c: "Service is invalid, because CPLR § 308(4) nail-and-mail is available only after due diligence in attempting service under § 308(1) and (2), which was never exercised here.",
    w: [
      ["Service is valid, because nail-and-mail may be used whenever a process server finds it convenient.", "Due diligence is a statutory precondition to § 308(4), not a matter of convenience."],
      ["Service is valid, because the defendant eventually received the mailed copy.", "Receipt does not cure the failure to satisfy the ordered methods and preconditions of § 308."],
      ["Service is valid, because a single attempt at the defendant's home satisfies due diligence as a matter of law.", "Due diligence generally requires multiple attempts at varied times reasonably calculated to reach the defendant; one attempt is ordinarily insufficient."],
      ["Service is valid, because § 308(4) is the first resort for individual defendants.", "The subdivisions of § 308 are hierarchical in practice; (4) is a last resort after diligent efforts under (1) and (2) fail."],
      ["Service is valid, because the plaintiff also filed a summons with notice.", "Proper filing does not remedy defective service of the summons on the defendant."]
    ],
    f: [
      "A process server retained by {p} went once to {d}'s home on a weekday morning, taped the summons to the door, and mailed a copy the same day, without any other attempts and without trying to reach {d} at work. {d} moves to dismiss for defective service under CPLR § 308(4). How should the court rule?",
      "In a New York action, {p}'s server used 'nail and mail' service on the very first visit, at midday on a Tuesday, and the affidavit of service shows no prior attempts at personal delivery or leave-and-mail. {d} challenges service. What is the correct result?"
    ],
    items: ["summonses", "complaints", "notices of petition", "subpoenas"] },
  { s: "civpro", m: ["3211"], t: "NY CPLR § 3211 Motions & Interlocutory Appeals",
    r: "A CPLR § 3211(a)(1) defense must rest on documentary evidence that utterly refutes the plaintiff's factual allegations and conclusively establishes a defense as a matter of law. On a § 3211 motion the court accepts the pleaded facts as true and gives the plaintiff the benefit of every favorable inference; many § 3211 orders are appealable to the Appellate Division as of right, unlike the federal final-judgment rule.",
    cx: "Affidavits and disputed extrinsic material are not 'documentary evidence' that utterly refutes the claim, so the (a)(1) branch of the motion must be denied even though the pleading is tested liberally for the plaintiff.",
    c: "The § 3211(a)(1) motion must be denied, because the defendant's submissions are not documentary evidence utterly refuting the claim; the pleaded facts, taken as true, state a cause of action.",
    w: [
      ["The motion must be granted, because any writing submitted by the defendant counts as documentary evidence under (a)(1).", "Affidavits and letters that merely dispute the facts are not the unambiguous documentary evidence (a)(1) requires."],
      ["The motion must be granted, because on a § 3211 motion the court weighs the credibility of both sides' papers.", "Credibility weighing is foreign to § 3211; the plaintiff's facts are accepted as true."],
      ["The motion must be granted, because § 3211 and Rule 12(b)(6) impose identical tests in all respects.", "The standards are similar, but (a)(1) has its own documentary-evidence requirement and NY practice differs in several respects, including interlocutory appeal as of right."],
      ["The motion must be granted, because the plaintiff failed to submit evidence disproving the defense.", "On a (a)(1) motion the defendant's documents themselves must conclusively establish the defense; the plaintiff has no evidentiary burden to overcome non-qualifying papers."],
      ["The motion must be granted, because § 3211 motions are decided on a summary-judgment standard automatically.", "A court may treat a § 3211 motion as one for summary judgment only after giving adequate notice under § 3211(c), which did not occur here."]
    ],
    f: [
      "{co} moves under CPLR § 3211(a)(1) to dismiss {p}'s fraud complaint, submitting only an affidavit from its officer denying the alleged misrepresentation and an internal email debating what was said. The complaint pleads the misrepresentation with particularity. How should the court rule on the (a)(1) branch?",
      "In a New York action, a defendant seeks dismissal under CPLR § 3211(a)(1) based on correspondence that, at most, creates a factual dispute about whether the parties agreed to the term the plaintiff alleges. The plaintiff's allegations, if true, state a claim. What is the proper disposition?"
    ],
    items: ["fraud complaints", "contract complaints", "debt actions", "defamation actions"] }
,
  // ============================ CONTRACTS ============================
  { s: "contracts", m: ["legal blueprint", "common law vs", "ucc article 2"], t: "Governing Law: Common Law vs. UCC Article 2",
    r: "UCC Article 2 governs transactions in goods — things movable at the time of identification to the contract. Services, real estate, and employment are governed by the common law. For a mixed goods-and-services contract, the predominant-purpose test (Bonebrake v. Cox) selects one body of law for the whole deal unless the contract is severable.",
    cx: "The price and purpose of the deal are dominated by the goods component, so under the predominant-purpose test UCC Article 2 governs the entire transaction.",
    c: "UCC Article 2 governs the whole contract, because the goods component predominates in price and purpose under the predominant-purpose test.",
    w: [
      ["The common law governs, because any contract containing a service element is a services contract.", "A service element does not control; the test asks which component predominates."],
      ["The UCC governs the goods portion and the common law governs the service portion, automatically splitting the deal.", "The predominant-purpose test applies one body of law to the whole contract unless it is severable by its terms."],
      ["The common law governs, because the buyer is not a merchant.", "Article 2 applies to sales of goods generally; merchant status matters only for specific rules such as § 2-205 and § 2-207."],
      ["The UCC governs only if the goods are worth more than $500.", "The $500 figure is the Statute of Frauds threshold in § 2-201, not the test for Article 2's applicability."],
      ["Whichever body of law the seller prefers governs, because the seller drafted the agreement.", "Governing law is determined by the subject matter of the transaction, not by a drafter's preference."]
    ],
    f: [
      "{p}, a bakery owner, contracts to buy a custom industrial oven from {co} for $40,000, plus $3,000 for delivery and installation. A dispute arises over the seller's performance, and the parties disagree about which body of law controls the entire agreement. A court applying the predominant-purpose test will hold that:",
      "{d} agrees to sell and install a commercial furnace for {p} for a single price of $28,500, of which the furnace itself accounts for $25,000 and the labor $3,500. When the furnace fails, the parties litigate whether Article 2 or the common law supplies the rules for the whole transaction. What is the correct conclusion?"
    ],
    items: ["industrial ovens", "commercial furnaces", "printing presses", "restaurant freezers"] },
  { s: "contracts", m: ["mutual assent", "objective theory", "offers & termination"], t: "Objective Theory of Assent & Offers",
    r: "Contract formation is judged by the objective theory: a party's outward manifestations control over unexpressed subjective intent. An offer must manifest willingness to enter a bargain that justifies the offeree in understanding that assent is invited and will conclude the deal; statements made in obvious jest, anger, or as invitations to negotiate (advertisements, price quotations) are ordinarily not offers.",
    cx: "Judged objectively, the words and setting would not lead a reasonable person to believe a definite offer was being made, so there was no offer capable of acceptance.",
    c: "There was no offer, because under the objective theory a reasonable person in the offeree's position would not have understood the statement as a definite offer inviting assent.",
    w: [
      ["There was an offer, because the speaker secretly intended to be bound despite the joking context.", "Unexpressed subjective intent is irrelevant under the objective theory of assent."],
      ["There was an offer, because an acceptance was communicated before any revocation.", "An acceptance cannot conclude a bargain when no offer existed in the first place."],
      ["There was an offer, because advertisements are always offers to the public.", "Advertisements are ordinarily invitations to negotiate unless they are clear, definite, and leave nothing open for negotiation (as in Lefkowitz)."],
      ["There was an offer, because the statement mentioned a specific price.", "A quoted price is typically an invitation to deal, not an offer, without words of commitment."],
      ["There was an offer, because the listener subjectively believed a deal was proposed.", "The test is what a reasonable person in the listener's position would understand, informed by context — not idiosyncratic belief."]
    ],
    f: [
      "At a neighborhood barbecue, laughing and holding up a drink, {d} tells {p}, 'For a million dollars, I'd sell you my delivery van tomorrow — deal?' Everyone present laughs, {d} included. The next morning {p} tenders payment and claims a contract was formed by his 'acceptance.' {d} refuses. In {p}'s suit, the court will most likely hold:",
      "After an auction at which he was outbid, {d} angrily shouts at {p} in front of several witnesses, 'Fine — take my whole inventory for ten dollars, see if I care!' {p} immediately says 'I accept' and later sues when {d} refuses to deliver. Applying the objective theory of contracts, the court should hold:"
    ],
    items: ["delivery vans", "inventories", "equipment lots", "vehicle fleets"] },
  { s: "contracts", m: ["acceptance", "mailbox rule", "option contracts"], t: "Mailbox Rule & Option Contracts",
    r: "Under the mailbox rule, an acceptance sent by an authorized medium is effective on dispatch, while revocations and rejections are effective on receipt. An option contract — supported by consideration, or a merchant's signed firm offer under UCC § 2-205, or a signed writing under NY GOL § 5-1109 — makes the offer irrevocable for the option period, and a purported revocation during that period is ineffective.",
    cx: "The offeree held a binding option, so the offer could not be revoked during the option period, and the timely acceptance on dispatch formed a contract.",
    c: "A contract was formed, because the option made the offer irrevocable during its term and the acceptance was effective when dispatched under the mailbox rule.",
    w: [
      ["No contract was formed, because a revocation is effective when mailed and it was mailed first.", "Revocations are effective on receipt, not dispatch — the reverse of the mailbox rule for acceptances."],
      ["No contract was formed, because an offeror may always revoke before the offeree actually performs.", "A valid option contract removes the power of revocation for the option period."],
      ["No contract was formed, because the acceptance had not yet been received when the offeror changed his mind.", "The mailbox rule makes a properly dispatched acceptance effective on dispatch, before receipt."],
      ["No contract was formed, because option contracts require a separate lawsuit to enforce.", "An option is itself an enforceable contract supported by consideration or a statutory substitute; no preliminary suit is needed."],
      ["No contract was formed, because the offer stated no time limit and therefore lapsed instantly.", "An offer with no stated time remains open for a reasonable time, and in any event the option fixed the period here."]
    ],
    f: [
      "On May 1, {d} gives {p} a signed option, supported by $200 in consideration, to buy {d}'s warehouse equipment for {amt} within 30 days. On May 10, {d} mails {p} a letter revoking the offer. On May 12, before the revocation arrives, {p} mails a proper acceptance, which {d} receives May 14; the revocation arrived May 13. {d} refuses to sell. What is the correct result?",
      "{co}, a merchant, signs a written firm offer to sell {item} to {p} for {amt}, stating the offer will be held open for 60 days, with no consideration paid. On day 20, {co} emails a revocation; on day 25, {p} dispatches an acceptance by mail. {co} claims no contract exists. Under UCC § 2-205 and the mailbox rule, the court should hold:"
    ],
    items: ["warehouse equipment", "printing machinery", "delivery trucks", "restaurant fixtures"] },
  { s: "contracts", m: ["battle of forms", "2-207"], t: "UCC § 2-207 Battle of the Forms",
    r: "Under UCC § 2-207, a definite and seasonable expression of acceptance operates as an acceptance even if it states additional or different terms, unless acceptance is expressly made conditional on assent to those terms. Between merchants, additional terms become part of the contract unless the offer expressly limits acceptance, the terms materially alter it, or objection has already been made or is made within a reasonable time.",
    cx: "Both parties are merchants and the extra term does not materially alter the deal, was not objected to, and the offer did not limit acceptance, so the term becomes part of the contract under § 2-207(2).",
    c: "The additional term is part of the contract, because between merchants § 2-207(2) includes additional terms unless they materially alter the contract, the offer limits acceptance, or objection is made.",
    w: [
      ["The term is excluded, because the common-law mirror-image rule makes any variance a counteroffer.", "The mirror-image rule does not apply to sales of goods; § 2-207 displaces it."],
      ["The term is excluded, because the first form sent always controls the contract terms.", "Section 2-207 is not a 'first shot' rule; it analyzes the acceptance's terms under subsection (2) between merchants."],
      ["No contract exists at all, because the forms did not match.", "Section 2-207(1) forms a contract on a definite, seasonable acceptance despite non-matching terms."],
      ["The term is included only if the buyer separately signed the seller's form.", "Between merchants, inclusion under § 2-207(2) is automatic unless an exception applies; no separate signature is required."],
      ["The term is excluded, because all additional terms materially alter a contract as a matter of law.", "Only terms that work significant hardship or surprise — like arbitration or warranty disclaimers in many courts — materially alter; routine terms do not."]
    ],
    f: [
      "{p}, a retailer, sends {co} a purchase order for 500 units of {item} at a stated price, silent on delivery charges. {co}, also a merchant, promptly returns an acknowledgment accepting the order and adding a modest, customary delivery charge term. The offer did not limit acceptance to its terms and {p} never objected. The goods are shipped and accepted. In a dispute over the delivery charge, the court will hold:",
      "Two merchants exchange forms for the sale of {item}. The buyer's order is silent about a routine packaging specification; the seller's confirmation adds that specification, which is standard in the trade and works no surprise or hardship. The buyer does not object and accepts the goods. Is the added specification part of the contract under § 2-207?"
    ],
    items: ["packaging materials", "electronic components", "textile goods", "food ingredients"] },
  { s: "contracts", m: ["consideration", "pre-existing duty", "promissory estoppel"], t: "Consideration & the Pre-Existing Duty Rule",
    r: "Consideration requires a bargained-for exchange of legal value. Under the pre-existing duty rule, a promise to perform (or performance of) a duty already owed to the promisor is not consideration for a new promise. A contract modification under the common law therefore needs new consideration, while UCC § 2-209 enforces good-faith modifications of goods contracts without consideration.",
    cx: "The contractor promised only what the original contract already required, so under the pre-existing duty rule the promised extra payment lacks consideration and is unenforceable at common law.",
    c: "The modification is unenforceable, because the promise to pay more was supported only by the contractor's pre-existing duty to complete the same work, which is not consideration.",
    w: [
      ["The modification is enforceable, because both parties signed a writing memorializing it.", "At common law a signed writing does not substitute for consideration (outside specific statutes like NY GOL § 5-1103, which the facts do not invoke)."],
      ["The modification is enforceable, because the contractor subjectively valued the new promise.", "Consideration turns on bargained-for legal value, not subjective valuation of an already-owed duty."],
      ["The modification is enforceable, because unforeseen difficulties always excuse the pre-existing duty rule.", "Unforeseen difficulties can support modification only where they are truly extraordinary and not within the risks assumed; ordinary cost increases do not qualify."],
      ["The modification is enforceable, because the owner voluntarily agreed to pay.", "Voluntariness does not cure the absence of consideration for a promise to perform an existing duty."],
      ["The modification is enforceable, because promissory estoppel applies to every modification made in reliance.", "Section 90 requires a clear promise and foreseeable, substantial reliance; a routine price adjustment during performance is governed by the pre-existing duty rule."]
    ],
    f: [
      "Halfway through building a warehouse for {p} for an agreed price of {amt}, {d} announces he will stop work unless {p} promises an additional $30,000, citing ordinary increases in lumber prices of a kind common in the industry. {p}, facing delay, signs the promise. The warehouse is completed, and {p} refuses to pay the extra $30,000. In {d}'s suit on the modification, the court (applying common law) will hold:",
      "A contractor already bound to repave {p}'s lot for {amt} demands $8,000 more to finish the identical job, offering nothing beyond completing the work originally promised. {p} agrees under protest to keep the project on schedule, then refuses to pay the increment. Under the pre-existing duty rule, the increment is:"
    ],
    items: ["warehouse projects", "paving jobs", "renovation contracts", "roofing projects"] },
  { s: "contracts", m: ["statute of frauds", "mylegs", "2-201"], t: "Statute of Frauds & UCC § 2-201",
    r: "The Statute of Frauds requires a signed writing for, among others, contracts for the sale of land, contracts not performable within one year, suretyship promises, and sales of goods for $500 or more (UCC § 2-201). Section 2-201's merchant-confirmation exception binds a merchant who receives a sufficient written confirmation and does not object in writing within 10 days, and specially manufactured goods and admissions are further exceptions.",
    cx: "The oral agreement is for the sale of land, squarely within the Statute of Frauds, and no writing or recognized exception is present, so it is unenforceable.",
    c: "The agreement is unenforceable, because a contract for the sale of land must be evidenced by a writing signed by the party to be charged, and no exception applies.",
    w: [
      ["The agreement is enforceable, because oral contracts are valid whenever both parties testify the deal was made.", "Credibility of testimony does not satisfy the Statute of Frauds; the writing requirement is substantive."],
      ["The agreement is enforceable, because the buyer paid a deposit, which always removes the bar.", "Part performance can take a land contract out of the statute only where the acts unequivocally refer to the contract (payment plus possession or improvements); a bare deposit does not."],
      ["The agreement is enforceable, because the one-year provision is the only Statute of Frauds category for services.", "MYLEGS includes land sales independently of the one-year rule."],
      ["The agreement is enforceable, because the seller is a merchant of real estate.", "The merchant-confirmation exception exists only in UCC § 2-201 for goods, not for land at common law."],
      ["The agreement is enforceable, because the Statute of Frauds is an affirmative defense that courts may not raise.", "While it must be pleaded, once raised on these facts it bars enforcement absent a writing or exception."]
    ],
    f: [
      "{p} orally agrees to buy {d}'s parcel of land for {amt}. Nothing is put in writing, no deposit changes hands, and {p} never takes possession or makes improvements. When land values rise, {d} refuses to convey, and {p} sues for specific performance. The court will hold the oral agreement:",
      "{d} orally promises to sell his lakefront lot to {p} for {amt} during a phone call. {p} relies on the promise by turning down another lot, but there is no signed writing, no payment, no possession, and no improvements. {d} sells to someone else. In {p}'s action to enforce the oral land contract, the Statute of Frauds produces what result?"
    ],
    items: ["land parcels", "lakefront lots", "commercial lots", "farmland tracts"] },
  { s: "contracts", m: ["mistake", "misrepresentation", "duress", "unconscionability"], t: "Formation Defenses: Mistake & Misrepresentation",
    r: "A mutual mistake about a basic assumption on which the contract was made, which materially affects the exchange, makes the contract voidable by the adversely affected party (Restatement § 152). A unilateral mistake generally does not justify relief unless the non-mistaken party knew or had reason to know of the error, or enforcement would be unconscionable. A misrepresentation that is fraudulent or material and justifiably relied upon likewise makes the contract voidable.",
    cx: "Both parties contracted on the shared, basic assumption that the subject matter existed in a particular state; its falsity materially changes the exchange, so the adversely affected party may avoid the contract.",
    c: "The contract is voidable, because the parties shared a mutual mistake about a basic assumption that materially affects the agreed exchange.",
    w: [
      ["The contract is enforceable, because mistakes about value or quality never affect a contract.", "Mistakes about market value are not basic assumptions, but a shared mistake about the existence or essential character of the subject matter is."],
      ["The contract is voidable only if one party committed fraud.", "Fraud is a separate misrepresentation doctrine; mutual mistake requires no wrongful conduct."],
      ["The contract is automatically void from the beginning and cannot be ratified.", "Mutual mistake renders the contract voidable at the election of the adversely affected party, who may instead affirm it."],
      ["The contract is enforceable, because each party bore the risk of all unknowns equally.", "Risk allocation matters, but where the parties shared a basic mistaken assumption and neither agreed to bear that risk, avoidance is available."],
      ["The contract is voidable only within 30 days of signing.", "No such fixed rescission window exists; avoidance must be timely in equity but the period stated is invented."]
    ],
    f: [
      "{p} buys a cow from {d} for {amt}; both parties believe, and the price reflects, that the cow is barren. In fact the cow is pregnant and worth ten times the price as breeding stock. Neither party knew of the pregnancy, and the contract allocated no risk of fertility. When the truth emerges before delivery, {d} refuses to deliver. In {p}'s suit, following Sherwood v. Walker, the court will hold the contract:",
      "Both {p} and {co} sign a contract for the sale of a specific cargo of {item} believed to be aboard a named ship. Unknown to both, the cargo had been destroyed by fire at sea the week before signing. {p} sues for breach when {co} does not deliver. {co}'s best defense is:"
    ],
    items: ["grain shipments", "cotton bales", "timber loads", "coffee cargoes"] },
  { s: "contracts", m: ["parol evidence"], t: "Parol Evidence Rule & Integration",
    r: "When the parties adopt a writing as a complete integration of their agreement, the parol evidence rule bars extrinsic evidence of prior or contemporaneous terms that contradict it, and bars even consistent additional terms. A partial integration bars contradiction but permits consistent additional terms. Evidence of course of dealing, course of performance, and trade usage may explain or supplement even an integrated writing unless carefully negated (UCC § 2-202).",
    cx: "The signed writing was a complete integration with a merger clause, so evidence of a prior oral term contradicting it is barred by the parol evidence rule.",
    c: "The oral term is inadmissible, because the writing is a complete integration and the parol evidence rule bars a prior or contemporaneous term that contradicts it.",
    w: [
      ["The term is admissible, because parol evidence never applies when one party testifies the oral promise was important.", "Importance does not defeat integration; the rule turns on whether the writing was adopted as the complete agreement."],
      ["The term is admissible, because the parol evidence rule applies only to oral statements made after signing.", "The rule addresses prior and contemporaneous agreements; subsequent modifications are a separate topic governed by consideration and no-oral-modification rules."],
      ["The term is admissible, because a merger clause is legally meaningless.", "A merger clause is strong evidence of complete integration and is given effect."],
      ["The term is admissible, because the Statute of Frauds was satisfied by the signed writing.", "Satisfying the Statute of Frauds does not open the door to terms the parol evidence rule excludes."],
      ["The term is admissible, because trade usage always overrides express terms.", "Course of dealing and trade usage supplement and explain terms but cannot contradict express terms of the agreement."]
    ],
    f: [
      "{p} and {co} sign a detailed equipment contract containing a merger clause stating the writing is the entire agreement. The price term is unambiguous. {p} later sues, offering testimony that before signing, {co} orally promised a lower price than the writing states. {co} invokes the parol evidence rule. The testimony should be:",
      "A fully integrated, signed contract between {p} and {d} sets a firm delivery date. {d} offers evidence of an oral agreement, made the same week as signing, allowing delivery a month later than the writing provides. The writing contains a clause declaring it the complete and final agreement. Under the parol evidence rule, the evidence is:"
    ],
    items: ["equipment contracts", "supply agreements", "service contracts", "distribution deals"] },
  { s: "contracts", m: ["conditions", "substantial performance", "perfect tender"], t: "Conditions, Substantial Performance & Perfect Tender",
    r: "At common law, a party who substantially performs a construction or services contract may recover the contract price minus damages for defects, unless the breach was willful and the unperformed part is material (Jacob & Youngs v. Kent). By contrast, UCC Article 2's perfect tender rule (§ 2-601) lets a buyer reject goods that fail in any respect to conform, subject to the seller's right to cure (§ 2-508). Express conditions, unlike promises, require strict compliance.",
    cx: "The builder's inadvertent substitution of an equivalent pipe brand was substantial performance, so the owner owes the contract price less the (here trivial) difference in value.",
    c: "The builder substantially performed and may recover the contract price, because the deviation was inadvertent and the installed material is equivalent in quality to what was specified.",
    w: [
      ["The owner owes nothing, because any deviation from the specifications is a total breach at common law.", "That is the perfect tender idea, which applies to goods under the UCC — not to common-law construction contracts governed by substantial performance."],
      ["The owner owes nothing, because the specification of a brand name is always an express condition.", "A specification is ordinarily a promise, not a condition; conditions require language showing the parties made performance conditional."],
      ["The builder recovers nothing in contract but wins the full price in restitution regardless of fault.", "Restitution is not measured by the full contract price, and the builder's primary remedy here is on the contract itself."],
      ["The owner must pay double damages for withholding payment.", "No doctrine awards double damages for a good-faith withholding in a substantial-performance dispute."],
      ["The builder loses because his breach, though trivial, was a breach of the implied warranty of merchantability.", "Implied warranty of merchantability is a UCC goods doctrine and does not govern this services/construction analysis."]
    ],
    f: [
      "A builder constructs a house for {p}, inadvertently installing a brand of pipe identical in quality and manufacture to the specified brand but bearing a different label, because the specified brand was unavailable. The difference in value is zero and the substitution was not willful. {p} refuses to pay the final {amt} installment, claiming total breach. Following Jacob & Youngs v. Kent, the court will hold:",
      "{d} builds a commercial kitchen for {p}, completing all work with one inadvertent, functionally equivalent substitution of a specified component. {p} refuses all payment, arguing that any nonconformity defeats recovery. The jurisdiction follows the substantial-performance doctrine. The correct ruling is:"
    ],
    items: ["plumbing pipe", "ventilation components", "electrical fixtures", "insulation materials"] },
  { s: "contracts", m: ["anticipatory repudiation", "adequate assurances", "2-609"], t: "Anticipatory Repudiation & Adequate Assurance",
    r: "An anticipatory repudiation requires a definite and unequivocal statement that the repudiating party will not perform when performance is due (Hochster v. De La Tour); the injured party may treat it as a breach immediately or await performance, and the repudiation may be retracted before the injured party materially relies or treats it as final. Mere expressions of doubt are not repudiation, but they may justify a demand for adequate assurance of performance (Restatement § 251; UCC § 2-609).",
    cx: "The seller's statement was an unequivocal refusal to perform, so the buyer could treat it as an immediate breach and cover, without waiting for the delivery date.",
    c: "The statement is an anticipatory repudiation, so the buyer may treat the contract as breached now and pursue remedies immediately.",
    w: [
      ["The buyer must wait until the delivery date, because a breach cannot occur before performance is due.", "The doctrine of anticipatory repudiation exists precisely to let the injured party act on a definite refusal before the due date."],
      ["The statement is merely a request for a price change and cannot support any remedy.", "An outright refusal to deliver unless paid more than the contract price is the classic unequivocal repudiation, not a mere inquiry."],
      ["The seller may retract the repudiation even after the buyer has bought substitute goods in reliance.", "Retraction is cut off once the injured party materially changes position in reliance or treats the repudiation as final."],
      ["The buyer may demand adequate assurance but can never treat a pre-due-date refusal as a breach.", "Adequate assurance addresses doubt; a definite refusal is repudiation and is actionable at once."],
      ["The repudiation is effective only if made in a signed writing.", "No writing requirement attaches to repudiation; a clear oral refusal suffices."]
    ],
    f: [
      "Six weeks before the delivery date, {co} writes to {p}: 'We will not deliver the {item} you ordered unless you agree to pay 25% more than the contract price.' {p} immediately buys substitute goods at a higher price and sues for the difference. {co} argues there was no breach because the delivery date had not yet arrived. The court will hold:",
      "{d} contracted to perform at {p}'s venue on a fixed date two months away. A month before the date, {d} informs {p} in unmistakable terms that he will not perform at all. Following Hochster v. De La Tour, {p} may:"
    ],
    items: ["industrial components", "seasonal inventory", "building supplies", "catering services"] },
  { s: "contracts", m: ["impossibility", "impracticability", "frustration of purpose"], t: "Excuse: Impossibility, Impracticability & Frustration",
    r: "Performance is excused by impracticability only when an unanticipated event, the non-occurrence of which was a basic assumption of the contract, makes performance objectively impracticable — mere increased cost or market shifts ordinarily do not suffice. Frustration of purpose (Krell v. Henry) discharges a duty when the contract's principal purpose is substantially frustrated by such an event, as where a room rented solely to view a coronation procession loses all value when the procession is cancelled.",
    cx: "The room was rented solely to view the procession, both parties understood that purpose, and its cancellation destroyed the contract's value, so the duty to pay is discharged by frustration of purpose.",
    c: "The renter is excused by frustration of purpose, because the procession — the shared principal purpose of the rental — was cancelled, substantially frustrating the contract.",
    w: [
      ["The renter must pay, because frustration applies only when performance is physically impossible.", "Physical impossibility is a separate doctrine; frustration addresses destruction of purpose while performance remains possible."],
      ["The renter must pay, because market disappointment is treated the same as frustration.", "A bad bargain or lost profit is not frustration; here the very object of the contract ceased to exist."],
      ["The renter is excused by impracticability, because paying rent has become more expensive.", "Nothing made paying more difficult; the excuse is frustration of purpose, not impracticability."],
      ["The renter must pay, because the landlord did nothing wrong.", "Frustration requires no fault by either party; it allocates the risk of a supervening event that defeats the contract's purpose."],
      ["The renter is excused only if the contract contained an express cancellation clause.", "Frustration is a default doctrine that operates without an express clause when its elements are met."]
    ],
    f: [
      "{p} rents {d}'s apartment overlooking a parade route for the single day of a long-planned civic procession, at a premium price both parties understood was for the viewing. The procession is officially cancelled the day before because of an emergency. {p} refuses to pay, and {d} sues for the rent. Following Krell v. Henry, the court will hold:",
      "A hall is rented at a high fee solely for a company's product-launch event tied to a trade exposition, a purpose known to both parties. The exposition is cancelled by government order, and the launch cannot occur. The company declines to pay the balance. The hall owner sues. The correct doctrine and result are:"
    ],
    items: ["parade viewings", "launch events", "ceremony rentals", "exhibition spaces"] },
  { s: "contracts", m: ["expectation", "reliance", "restitution", "liquidated damages"], t: "Remedies: Expectation & Liquidated Damages",
    r: "Expectation damages put the injured party in the position performance would have produced, subject to foreseeability (Hadley v. Baxendale), certainty, and mitigation. A liquidated damages clause is enforceable only if the amount is a reasonable forecast of the anticipated harm (or reasonable in light of actual harm, per many courts and UCC § 2-718) and damages were difficult to estimate at contracting; an unreasonably large amount is an unenforceable penalty.",
    cx: "The fixed sum bears no reasonable relationship to any forecast of harm from late completion and functions to punish breach, so it is an unenforceable penalty and the owner is limited to actual damages.",
    c: "The clause is an unenforceable penalty, because the fixed amount is not a reasonable forecast of anticipated harm from the breach.",
    w: [
      ["The clause is enforceable, because parties are always free to set any damages figure they wish.", "Freedom of contract yields to the penalty doctrine; grossly disproportionate stipulated sums are not enforced."],
      ["The clause is enforceable, because damages from delay were difficult to estimate.", "Difficulty of estimation is only one condition; the amount must also be a reasonable forecast of anticipated harm."],
      ["The clause is enforceable, because the breaching party signed the contract voluntarily.", "Voluntary assent does not validate a penalty; the test is the amount's reasonableness."],
      ["The clause is unenforceable because all liquidated damages clauses are void.", "Reasonable liquidated damages clauses are routinely enforced; only penalties fail."],
      ["The clause is unenforceable because the owner suffered no harm at all from the breach.", "The primary inquiry is reasonableness as a forecast at contracting (and, in many courts, in light of actual loss) — the clause here fails because the sum is wildly disproportionate, not merely because loss proved small."]
    ],
    f: [
      "A construction contract fixes 'liquidated damages' of $50,000 for each day of delay in completing a small retail build-out worth {amt} total, although at signing both parties expected any delay loss to be a few hundred dollars per day in lost rent. The contractor finishes three days late. The owner demands $150,000 under the clause. The court will hold the clause:",
      "{p}'s contract with {co} provides that if {co} delivers {item} even one day late, {co} forfeits a sum equal to the entire contract price as 'liquidated damages,' though the parties knew late delivery would cause only modest, easily estimated losses. {co} delivers two days late. {p} sues for the full stipulated sum. The correct result is:"
    ],
    items: ["retail build-outs", "equipment deliveries", "renovation projects", "supply contracts"] },
  { s: "contracts", m: ["third-party beneficiaries", "assignment", "delegation"], t: "Third-Party Beneficiaries, Assignment & Delegation",
    r: "An intended third-party beneficiary — one the promisee intends to benefit directly, such as a creditor beneficiary (Lawrence v. Fox) — may enforce the contract; a merely incidental beneficiary may not. Contract rights are generally assignable unless the contract prohibits assignment, the assignment materially changes the obligor's duty, or a statute or personal-services policy forbids it; duties are delegable unless the obligee has a substantial interest in personal performance.",
    cx: "The third party was the intended creditor beneficiary of the promise — the promise was made precisely to pay the debt owed to her — so she may enforce it directly.",
    c: "The third party may enforce the contract as an intended (creditor) beneficiary, because the promise was made for the purpose of discharging a debt owed to her.",
    w: [
      ["The third party cannot sue, because she gave no consideration for the promise.", "An intended beneficiary need not supply consideration; the consideration supporting the underlying contract suffices."],
      ["The third party cannot sue, because only parties in privity may ever enforce a contract.", "The intended-beneficiary doctrine of Lawrence v. Fox is the classic exception to that privity limitation."],
      ["The third party cannot sue, because she is at most an incidental beneficiary.", "A creditor whose debt the promise was designed to pay is the paradigm intended beneficiary, not an incidental one."],
      ["The third party cannot sue until the promisee first sues and loses.", "An intended beneficiary has an independent right of enforcement without exhausting claims against the promisee."],
      ["The third party cannot sue, because the beneficiary's rights never vest.", "Beneficiary rights vest upon assent, detrimental reliance, or suit — and in any event vesting limits modification, not the right to enforce."]
    ],
    f: [
      "{d} owes {p} {amt}. {co}'s owner, Holly, borrows money from {d} and, as part of that deal, {d} promises Holly he will pay Holly's debt to {p} directly. {d} refuses to pay, and {p} sues {d} on the promise. Following Lawrence v. Fox, {p}:",
      "A debtor, in exchange for a loan from a friend, promises the friend that he will repay the friend's outstanding loan from {p}, a bank, on the friend's behalf. The debtor defaults, and {p} sues the debtor as beneficiary of the promise. The debtor argues lack of privity. The court should hold:"
    ],
    items: ["loan debts", "supplier debts", "rent obligations", "service fees"] },
  { s: "contracts", m: ["gol", "integrated synthesis", "ny gol"], t: "NY General Obligations Law Distinctions",
    r: "New York departs from the common law by statute: GOL § 5-1103 makes a written, signed contract modification enforceable without new consideration; GOL § 5-1105 validates past consideration recited in a signed writing; and GOL § 5-1109 makes a signed written offer stating it is irrevocable binding for the stated period, even for non-merchants and even beyond three months.",
    cx: "The signed writing satisfies GOL § 5-1103, which dispenses with the consideration the common law would require for the modification.",
    c: "The modification is enforceable in New York, because GOL § 5-1103 gives effect to a signed written modification without new consideration.",
    w: [
      ["The modification is unenforceable, because New York follows the common-law pre-existing duty rule without exception.", "GOL § 5-1103 is precisely a statutory exception to that rule for signed writings."],
      ["The modification is enforceable only if the parties are merchants under the UCC.", "Section 5-1103 is a General Obligations Law provision applying beyond UCC goods transactions and beyond merchants."],
      ["The modification is enforceable only if the new consideration exceeds $500.", "No amount threshold or new consideration at all is required by § 5-1103."],
      ["The modification is unenforceable because it was not under seal.", "New York abolished the effect of private seals for this purpose; a signature suffices under the statute."],
      ["The modification is enforceable only under UCC § 2-209, which requires the contract to be for goods.", "Even for non-goods contracts, New York's GOL § 5-1103 independently validates signed written modifications."]
    ],
    f: [
      "In New York, {p} and {d} sign a written amendment raising the price in their services contract by $10,000 in exchange for the same work originally promised; no new consideration is given for the increase. {p} later refuses to pay the increase, citing the pre-existing duty rule. A New York court will hold the amendment:",
      "Two New York parties execute a signed writing modifying their existing lease-related services agreement, changing only the fee, with no fresh consideration. One party later attacks the modification as void for lack of consideration. Under GOL § 5-1103, the modification is:"
    ],
    items: ["service contracts", "consulting agreements", "maintenance deals", "management contracts"] }
,
  // ============================ TORTS ============================
  { s: "torts", m: ["intentional torts", "duty & palsgraf", "palsgraf"], t: "Duty & the Palsgraf Foreseeable-Plaintiff Rule",
    r: "Under Palsgraf v. Long Island Railroad (Cardozo, C.J.), negligence is relational: a defendant owes a duty of care only to plaintiffs within the foreseeable zone of danger created by the defendant's conduct. Judge Andrews's dissent would owe a duty to the world and treat foreseeability as a proximate-cause question. New York follows Cardozo.",
    cx: "Nothing about the situation suggested danger to a person standing far away, so under Cardozo's rule the plaintiff was outside the zone of foreseeable danger and no duty was owed to her.",
    c: "The defendant is not liable, because under Palsgraf the plaintiff was an unforeseeable plaintiff outside the zone of danger, so the defendant owed her no duty of care.",
    w: [
      ["The defendant is liable, because duty is owed to everyone and foreseeability is only a proximate-cause question.", "That is Judge Andrews's dissenting view; New York and the majority follow Cardozo's duty rule."],
      ["The defendant is liable, because negligence liability is strict once any person is injured by a careless act.", "Negligence is never strict; duty to this plaintiff is an independent element."],
      ["The defendant is liable, because the actual sequence of events was physically possible.", "Physical possibility is not foreseeability; the risk to this plaintiff must have been reasonably perceptible."],
      ["The defendant is liable, because the immediate victim could have recovered, so anyone else injured by the same act can too.", "Cardozo expressly rejected the idea that a plaintiff sues as 'vicarious beneficiary' of a duty owed to another."],
      ["The defendant is liable, because the eggshell-skull rule supplies the missing duty.", "The eggshell rule concerns the extent of damages for a plaintiff to whom a duty was owed; it does not create a duty."]
    ],
    f: [
      "Transit guards employed by {co} carelessly jostle a boarding passenger, knocking from his arms an unmarked parcel that turns out to contain fireworks. The parcel explodes on the track. The concussion topples a heavy scale at the far end of the platform onto {p}, who was standing many yards away and was in no apparent danger from the guards' conduct. {p} sues {co} in New York. Under Palsgraf, the result is:",
      "A delivery worker for {co} negligently drops an ordinary-looking, unmarked box while loading a truck. The box contains an unstable chemical that detonates, and the blast injures {p}, a pedestrian on the far side of a wide plaza whom no one had reason to think was endangered by the loading. In a jurisdiction following Cardozo's Palsgraf majority, {p}'s negligence claim fails because:"
    ],
    items: ["fireworks parcels", "chemical shipments", "freight boxes", "luggage items"] },
  { s: "torts", m: ["privileges", "consent", "self-defense", "necessity"], t: "Privileges: Consent, Self-Defense & Necessity",
    r: "Consent is a complete defense to intentional torts when it is freely given and the defendant's conduct stays within its scope; apparent consent judged by outward manifestations also counts. Self-defense permits force reasonably proportional to the threat faced. Private necessity is an incomplete privilege: the actor may enter another's land to avert serious harm but must pay for actual damage caused; public necessity is a complete defense.",
    cx: "The defendant's blows went far beyond the force reasonably necessary to repel the attack, so the self-defense privilege does not protect the excess force.",
    c: "The privilege of self-defense does not protect the defendant, because the force used was disproportionate to the threat and continued after the threat had ended.",
    w: [
      ["Self-defense protects any force used against someone who started the altercation.", "The privilege covers only force reasonably proportional to the threat; the initial aggressor rule does not license unlimited retaliation."],
      ["Self-defense protects the defendant because he subjectively feared for his safety.", "The standard is objective reasonableness as well as honest belief; unreasonable excess force is unprivileged."],
      ["Self-defense applies retroactively to force used after the attacker was subdued.", "Once the threat ends, continued force is retaliation, not defense."],
      ["Self-defense fails only when the defendant used deadly force.", "Nondeadly force can also exceed the privilege if grossly disproportionate to the threat."],
      ["Self-defense requires the defendant to retreat in all jurisdictions before using any force.", "Even in retreat jurisdictions, retreat rules concern deadly force and have exceptions; they do not explain why clearly excessive retaliatory force is unprivileged."]
    ],
    f: [
      "During an argument, {p} shoves {d} once with open hands. {d} knocks {p} down and, after {p} is on the ground curling up and no longer advancing, kicks him repeatedly, breaking his jaw. {p} sues for battery. {d} pleads self-defense. The court will hold:",
      "{p}, unarmed, slaps {d} during a dispute over a parking space. {d} subdues {p} with a single push, but then strikes the restrained {p} several more times 'to teach him a lesson,' fracturing his wrist. In {p}'s battery action, the self-defense privilege:"
    ],
    items: ["parking disputes", "bar arguments", "property-line quarrels", "queue confrontations"] },
  { s: "torts", m: ["standard of care", "children", "professionals", "landowners", "negligence per se"], t: "Standard of Care & Negligence Per Se",
    r: "The general standard is the care of a reasonably prudent person under like circumstances. Children are held to the standard of a child of like age, intelligence, and experience (except when engaged in adult activities). Professionals are held to the knowledge and skill of their profession, ordinarily measured nationally for specialists. Under negligence per se, an unexcused statutory violation establishes duty and breach when the plaintiff is within the class the statute protects and the harm is the kind the statute was designed to prevent.",
    cx: "The plaintiff is squarely within the class the safety statute protects and suffered exactly the harm it aims to prevent, so the unexcused violation is negligence per se, establishing duty and breach.",
    c: "The defendant's unexcused statutory violation constitutes negligence per se, because the plaintiff belongs to the protected class and suffered the type of harm the statute was enacted to prevent.",
    w: [
      ["The violation is irrelevant, because statutory standards never affect common-law negligence.", "Negligence per se adopts the statutory standard when class and harm requirements are met."],
      ["The violation proves causation and damages automatically as well.", "Negligence per se establishes duty and breach only; causation and damages must still be proved."],
      ["The violation cannot be negligence per se because the plaintiff was also careless.", "The plaintiff's comparative fault reduces recovery but does not defeat the per se standard."],
      ["The violation is negligence per se even though the harm was of a kind the statute never contemplated.", "The type-of-harm requirement is essential; without it the statute does not supply the standard."],
      ["The violation is excused whenever compliance would have been expensive.", "Cost alone is not a recognized excuse; recognized excuses include incapacity, sudden emergency, and greater danger from compliance."]
    ],
    f: [
      "A state statute requires landlords to install functioning handrails on stairways to protect tenants from falls. {co}, a landlord, never installs a handrail. {p}, a tenant, falls down the unlit stairway and is injured — exactly the kind of accident the statute targets — and {co} offers no excuse for the violation. In {p}'s negligence action, the statutory violation is:",
      "A safety statute forbids selling industrial solvents without child-resistant caps, in order to prevent poisonings of children. {co} sells a bottle without the required cap, and a child who obtains it is poisoned. {co} argues the jury should decide the standard of care from scratch. Under negligence per se, the court should:"
    ],
    items: ["stairway handrails", "pool fencing", "child-resistant caps", "machine guards"] },
  { s: "torts", m: ["actual causation", "but-for", "substantial factor", "summers"], t: "Actual Causation: But-For & Substantial Factor",
    r: "Actual cause is ordinarily tested by but-for causation: the harm would not have occurred without the defendant's conduct. Where two independent causes combine and either alone would have produced the harm, but-for analysis fails and courts apply the substantial-factor test (Anderson). Where multiple defendants were negligent but only one's act caused the harm and it cannot be identified, Summers v. Tice shifts the burden of proof to the defendants.",
    cx: "Each fire alone would have destroyed the property, so neither is a but-for cause; both negligent defendants are liable under the substantial-factor test.",
    c: "Both defendants are actual causes under the substantial-factor test, because each negligently set fire was independently sufficient to cause the entire harm, defeating but-for analysis.",
    w: [
      ["Neither defendant is liable, because the plaintiff cannot prove but-for causation against either one.", "The substantial-factor test exists precisely to prevent that escape when multiple sufficient causes combine."],
      ["Only the larger fire's owner is liable, because causation follows the greater contribution.", "Substantial factor is not a comparative-size contest; each sufficient cause is a full actual cause."],
      ["Both are liable only if the plaintiff proves the fires were set in concert.", "Concerted action is not required; independent negligent tortfeasors with merging sufficient causes are each liable."],
      ["Summers v. Tice requires dismissal because the plaintiff cannot identify which fire reached the property first.", "Summers concerns alternative liability for an unidentifiable single cause; here both causes are identified and each was sufficient."],
      ["The defendants are liable only for half the harm each, because causation is apportioned by fire.", "Each substantial-factor tortfeasor is liable for the indivisible harm, subject to contribution rules — not an automatic halving of causation."]
    ],
    f: [
      "Two campers, {d} and a second camper acting independently, each negligently leave a campfire unattended on a windy night. The two fires merge and burn down {p}'s cabin. Expert testimony establishes that either fire alone would have destroyed the cabin. {p} sues both campers. On actual causation, the court will hold:",
      "{p}'s warehouse is destroyed when two separately owned, negligently maintained power lines spark two fires that unite before reaching the building. The evidence shows either fire by itself would have consumed the warehouse. Both utility defendants argue the plaintiff cannot satisfy but-for causation. The correct analysis is:"
    ],
    items: ["campfires", "power-line fires", "brush fires", "stove fires"] },
  { s: "torts", m: ["proximate cause", "superseding", "eggshell"], t: "Proximate Cause, Superseding Causes & Eggshell Skull",
    r: "Proximate cause limits liability to harms within the scope of the foreseeable risk created by the defendant's negligence. An intervening force that is unforeseeable and extraordinary — particularly an intentional or criminal act unrelated to the risk — is a superseding cause that breaks the chain. By contrast, ordinary negligence of rescuers and medical providers, and a plaintiff's unforeseeable physical fragility (eggshell skull), do not break the chain: the defendant takes the plaintiff as he finds her.",
    cx: "The intervening criminal act was not among the risks that made the defendant's conduct negligent, so it operates as a superseding cause relieving the defendant of liability for the later harm.",
    c: "The defendant is not liable for the later harm, because the unforeseeable intervening criminal act is a superseding cause outside the scope of the risk created by the negligence.",
    w: [
      ["The defendant is liable, because but-for causation is established and that ends the inquiry.", "But-for causation satisfies only actual cause; proximate cause independently limits the scope of liability."],
      ["The defendant is liable, because all intervening acts are foreseeable as a matter of law.", "Intentional and criminal intervening acts are treated as superseding when they are not foreseeable risks of the original negligence."],
      ["The defendant is liable, because the eggshell-skull rule makes defendants liable for every consequence.", "The eggshell rule governs the extent of a foreseeable plaintiff's damages, not liability for unforeseeable intervening crimes."],
      ["The defendant is liable, because superseding cause is a defense only in intentional-tort cases.", "The doctrine is a staple of negligence proximate-cause analysis."],
      ["The defendant is liable, because the criminal was never caught and someone must pay.", "Liability follows doctrine, not the availability of another solvent defendant."]
    ],
    f: [
      "{co} negligently leaves a warehouse door unlocked overnight, a lapse that creates a foreseeable risk of theft of the tools stored inside. During the night, an intruder enters and, for reasons unconnected to any theft, deliberately sets the building ablaze, destroying a neighbor's property as well. The neighbor sues {co} for the fire damage. On proximate cause, {co} is:",
      "A driver negligently runs a stop sign and lightly strikes {p}, causing minor injuries. While {p} is being treated, an unrelated stranger with no connection to the accident intentionally attacks {p} in the hospital parking lot, causing severe injuries. {p} sues the driver for all injuries. The severe injuries from the attack are:"
    ],
    items: ["warehouse fires", "hospital attacks", "storage break-ins", "parking-lot crimes"] },
  { s: "torts", m: ["strict products liability", "products liability", "manufacturing, design"], t: "Strict Products Liability",
    r: "A commercial seller is strictly liable for a product sold in a defective condition unreasonably dangerous to the user. A manufacturing defect exists when the product departs from its intended design. A design defect is judged in most jurisdictions by a risk-utility test (often informed by consumer expectations), asking whether a reasonable alternative design would have reduced foreseeable risks at acceptable cost. A warning defect exists when foreseeable risks could have been reduced by adequate instructions or warnings.",
    cx: "A feasible, inexpensive alternative design would have prevented the injury without impairing the product's utility, so the design is defective under the risk-utility test.",
    c: "The product is defectively designed under risk-utility analysis, because a reasonable alternative design was available that would have reduced the foreseeable risk without undue cost or loss of utility.",
    w: [
      ["There is no liability, because the manufacturer exercised all reasonable care in designing the product.", "Strict liability does not turn on the manufacturer's carefulness; a defective product sold commercially triggers liability."],
      ["There is no liability, because the product worked exactly as designed.", "That answer addresses manufacturing defect; a product that conforms to its design can still be defectively designed."],
      ["There is no liability, because the plaintiff cannot prove the design was chosen negligently.", "Design defect in strict liability is proved by the risk-utility imbalance, not by proof of negligent choice."],
      ["There is no liability, because obvious dangers can never support a design claim.", "An open and obvious risk is a factor in risk-utility, not an automatic bar, and it does not excuse a cheap, utility-preserving safety fix."],
      ["There is no liability, because the retailer, not the manufacturer, is the only proper strict-liability defendant.", "All commercial sellers in the chain of distribution, including manufacturers, are strictly liable for defective products."]
    ],
    f: [
      "{p} is injured when a table saw made by {co} kicks back and severs his fingers. The saw conformed to {co}'s design, but at the time of manufacture a guard costing $12 was widely available that would have prevented the injury while leaving the saw fully functional, and {co} omitted it to save cost. In a strict products action against {co}, the design is:",
      "A space heater manufactured by {co} tips over easily and ignites bedding. Expert testimony establishes that a slightly wider base — feasible at trivial cost and with no loss of heating function — would have eliminated the tipping risk. The injured consumer sues {co} in strict liability. Under risk-utility design-defect analysis, the consumer should:"
    ],
    items: ["table saws", "space heaters", "lawn mowers", "power drills"] },
  { s: "torts", m: ["defamation", "first amendment fault", "sullivan", "gertz"], t: "Defamation & First Amendment Fault Standards",
    r: "Defamation requires a false statement of fact published to a third party, of and concerning the plaintiff, with the requisite fault, causing damages. Public officials and public figures must prove actual malice — knowledge of falsity or reckless disregard for the truth — by clear and convincing evidence (New York Times v. Sullivan). Private figures suing on matters of public concern must prove at least negligence and may recover presumed and punitive damages only on actual malice (Gertz v. Robert Welch).",
    cx: "As a public official, the plaintiff must prove actual malice, and evidence that the publisher harbored serious doubts about the story's truth establishes reckless disregard.",
    c: "The plaintiff can recover, because he is a public official who has proved actual malice: the defendant published despite entertaining serious doubts about the statement's truth, which is reckless disregard under Sullivan.",
    w: [
      ["The plaintiff cannot recover, because public officials must prove the statement was made with intent to harm.", "Actual malice is a term of art about falsity — knowledge or reckless disregard — not spite or ill will."],
      ["The plaintiff can recover on proof of mere negligence, because the statement concerned his private life.", "A public official suing over statements relating to official conduct must satisfy Sullivan's actual-malice standard."],
      ["The plaintiff cannot recover, because opinions can be defamatory whenever they imply criticism.", "Pure opinion that does not imply provably false facts is constitutionally protected; this statement asserts a provably false fact."],
      ["The plaintiff can recover presumed damages without any proof of fault, because the statement accuses him of a crime.", "Even for statements accusing a public official of crime, the First Amendment requires actual malice."],
      ["The plaintiff cannot recover, because a retraction was published a month later.", "A retraction may mitigate damages but does not retroactively negate actual malice at publication."]
    ],
    f: [
      "{p}, a city police commissioner, sues {co}, a news outlet, over an article falsely stating he accepted bribes. At trial, the evidence shows the reporter had been told by two sources that the allegation was unverified, the outlet's own fact-checking file recorded 'serious doubts — do not run,' and the article ran anyway. Under New York Times v. Sullivan, the fault element is:",
      "A magazine publishes a false claim that {p}, an elected county sheriff, took money from a drug dealer. The editor testifies she thought the story was 'probably fishy' but published without checking an easily available public record that disproved it. {p} sues for defamation. Applying Sullivan, {p} must prove, and on these facts the jury could find:"
    ],
    items: ["bribery reports", "corruption stories", "scandal articles", "investigative pieces"] },
  { s: "torts", m: ["privacy torts", "economic torts", "vicarious liability", "240(1)"], t: "Vicarious Liability & NY Labor Law § 240(1)",
    r: "Under respondeat superior, an employer is vicariously liable for an employee's torts committed within the scope of employment; an intentional tort generally falls outside the scope unless the job itself involves force or friction. Separately, NY Labor Law § 240(1) (the Scaffold Law) imposes absolute liability on owners and general contractors for elevation-related injuries where a worker is not provided proper safety devices for work at a height.",
    cx: "The worker fell from an elevated work site because no safety device was provided, which is the classic elevation-related risk that triggers the owner's absolute liability under § 240(1).",
    c: "The owner is absolutely liable under NY Labor Law § 240(1), because the injury resulted from an elevation-related risk against which the statute requires proper safety devices, without regard to the worker's comparative fault.",
    w: [
      ["The owner is liable only if the jury finds it was itself negligent in supervising the work.", "Section 240(1) imposes absolute liability once the statute is violated; the owner's own negligence need not be shown."],
      ["The worker's recovery is barred because he was not wearing a harness he owned himself.", "Comparative negligence is not a defense to § 240(1); recalcitrance requires that an adequate device was provided and refused."],
      ["Section 240(1) applies to any injury occurring anywhere on a construction site.", "The statute covers only elevation-related risks — falls from heights or falling objects — not ordinary site hazards at ground level."],
      ["The owner escapes liability because it hired an independent contractor to do the work.", "Owners and general contractors bear a nondelegable § 240(1) duty; hiring a contractor does not shift it."],
      ["The claim belongs under CPLR Article 16's several-liability limits, which cap the owner's share at its percentage of fault.", "Article 16's apportionment for non-economic loss does not displace § 240(1) absolute liability for the elevation injury."]
    ],
    f: [
      "{p}, a construction worker, is painting the exterior of a building from a scaffold erected without guardrails or any safety device, and without being provided a harness or lanyard. The scaffold shifts and {p} falls two stories, suffering serious injuries. He sues the building owner under NY Labor Law § 240(1). The owner argues {p} was partly at fault for how he moved on the scaffold. The correct ruling is:",
      "A worker employed on a renovation project falls from a ladder that was the sole means provided for work twelve feet above the ground; no other safety device was furnished. The worker sues the project's owner and general contractor under NY Labor Law § 240(1). Liability is:"
    ],
    items: ["scaffold falls", "ladder falls", "roof work", "facade repairs"] }
,
  // ====================== BUSINESS ASSOCIATIONS ======================
  { s: "busassoc", m: ["agency", "authority", "respondeat"], t: "Agency Authority & Apparent Authority",
    r: "A principal is bound by an agent's act when the agent acts with actual authority (express or implied from the principal's manifestations to the agent) or apparent authority — which arises when the principal's manifestations to the third party reasonably cause the third party to believe the agent is authorized. Apparent authority is judged from the third party's perspective and requires a manifestation traceable to the principal.",
    cx: "The principal's own conduct — giving the agent a managerial title and letting her negotiate openly — created a reasonable belief of authority in the supplier, so the principal is bound under apparent authority.",
    c: "The principal is bound by the contract, because the principal's manifestations created apparent authority on which the third party reasonably relied.",
    w: [
      ["The principal is not bound, because the agent exceeded her privately imposed spending limit.", "A secret limitation unknown to the third party does not defeat apparent authority created by the principal's outward manifestations."],
      ["The principal is not bound, because the agent lacked actual authority.", "Apparent authority is an independent basis for binding the principal; either type of authority suffices."],
      ["The principal is bound only if it later ratifies the contract in a signed writing.", "Ratification is an alternative route; apparent authority binds the principal without it."],
      ["The principal is not bound, because agency agreements must be in writing to be effective.", "Agency generally requires no writing or consideration; authority turns on manifestations, subject to specific statutory exceptions."],
      ["The principal is bound only if the third party can prove the principal profited from the deal.", "Benefit to the principal is not an element of apparent authority; reasonable reliance on the principal's manifestations is."]
    ],
    f: [
      "{co} names {d} 'Regional Purchasing Director,' lists her on its website with that title, and lets her negotiate supply deals at its office. Privately, the board limits her authority to $5,000, a limit never disclosed to vendors. {d} signs a {amt} supply contract with {p}, a vendor who reasonably believed from her title and position that she was authorized. {co} refuses to perform. Is {co} bound?",
      "A hotel group gives its manager a business card reading 'General Manager — Full Authority for Events,' and the manager regularly books events the group honors. The manager books a {amt} event package with {p}; ownership then claims an internal memo had capped the manager at half that amount. {p} had no knowledge of the memo. The hotel group is:"
    ],
    items: ["supply contracts", "event packages", "equipment leases", "catering deals"] },
  { s: "busassoc", m: ["general partnerships", "rupa", "formation", "llp"], t: "Partnership Formation Under RUPA",
    r: "Under RUPA, a partnership is an association of two or more persons to carry on as co-owners a business for profit, whether or not the persons intend to form a partnership. Sharing of gross returns alone does not create a partnership, but receipt of a share of profits is prima facie evidence of partnership (subject to exceptions such as rent, wages, or interest). Partners are jointly and severally liable for partnership obligations in an ordinary general partnership; an LLP election shields partners from vicarious liability for others' misconduct.",
    cx: "The parties co-own and operate a business for profit and share its profits, so a partnership exists by operation of law despite their label, with the liability consequences that follow.",
    c: "A general partnership exists, because co-ownership of a business for profit with profit sharing creates a partnership under RUPA regardless of the parties' chosen label.",
    w: [
      ["No partnership exists, because the parties' agreement states they are not partners.", "A disclaimer of intent is not controlling; RUPA applies the statutory definition to the parties' actual relationship."],
      ["No partnership exists, because no partnership agreement was filed with the state.", "A general partnership forms without any filing; filing regimes govern LLPs and limited partnerships."],
      ["No partnership exists, because they never signed a document titled 'partnership agreement.'", "A partnership agreement may be oral or implied from conduct; no formal document is required."],
      ["A partnership exists but each partner is liable only up to her capital contribution.", "That limited-liability feature belongs to LLPs and corporations; general partners are jointly and severally liable."],
      ["No partnership exists because they share net profits equally rather than gross returns.", "Sharing net profits is the classic indicator of partnership; sharing gross returns alone would not be."]
    ],
    f: [
      "{p} and {d} buy a food truck together, split the purchase and operating costs, work the truck side by side, and divide the weekly profits equally. Their one-page written agreement says 'we are independent co-venturers, not partners.' A supplier injured by the truck's operation sues both as partners. Under RUPA, their relationship is:",
      "Two friends jointly purchase rental equipment, rent it out under a shared business name, share all expenses, and split the net income 50/50 for three years, never filing anything with the state. When one of them signs a purchase in the business's name, the other denies any partnership exists. A court applying RUPA will find:"
    ],
    items: ["food trucks", "rental equipment", "market stalls", "studio spaces"] },
  { s: "busassoc", m: ["corporate formation", "promoter", "de facto", "piercing"], t: "Promoter Liability & Piercing the Corporate Veil",
    r: "A promoter who contracts on behalf of a corporation not yet formed is personally liable on the contract unless the parties agree otherwise; the corporation becomes liable only upon adoption, and the promoter remains liable absent a novation. Separately, courts pierce the corporate veil when the shareholder dominates the corporation, disregards corporate formalities, and undercapitalizes it such that recognizing the entity would work an injustice — the alter-ego analysis.",
    cx: "The promoter signed before incorporation existed and there was never a novation releasing him, so he remains personally liable even though the formed corporation adopted the contract.",
    c: "The promoter is personally liable, because one who contracts for a not-yet-formed corporation is personally bound unless released by novation, and adoption by the corporation does not by itself release him.",
    w: [
      ["The promoter is not liable, because the corporation adopted the contract after forming.", "Adoption makes the corporation liable too; it does not discharge the promoter without a novation."],
      ["The promoter is not liable, because he disclosed that the corporation was unformed.", "Disclosure avoids some agency doctrines but promoters are liable by default unless the agreement provides otherwise."],
      ["The promoter is liable only if the corporation is insolvent.", "Promoter liability does not depend on the corporation's solvency; it arises from the pre-incorporation contract itself."],
      ["The promoter is not liable, because the de facto corporation doctrine protects everyone involved.", "De facto corporation doctrine concerns the entity's existence against collateral attack; it does not erase a promoter's personal contract liability."],
      ["The promoter is liable only if the other party demanded a personal guarantee.", "No guarantee is required; personal liability is the default rule for promoter contracts."]
    ],
    f: [
      "Acting as promoter, {d} signs a lease 'for a corporation to be formed' with landlord {p}. The corporation is later incorporated, adopts the lease, and occupies the premises, but no novation is ever executed. When the corporation defaults and dissolves, {p} sues {d} personally on the lease. The result is:",
      "Before filing articles for his new company, {d} orders {item} from {p} on credit in the company's planned name. The company is formed, accepts the goods, and later fails without ever signing a release of {d}. {p} sues {d} for the unpaid price. Under promoter-liability doctrine, {d} is:"
    ],
    items: ["office equipment", "inventory stock", "delivery vehicles", "kitchen machinery"] },
  { s: "busassoc", m: ["fiduciary duties", "care & loyalty", "derivative"], t: "Duty of Care & the Business Judgment Rule",
    r: "Directors must act with the care of an ordinarily prudent person in a like position, on an informed basis. The business judgment rule presumes directors acted in good faith and on an informed basis; the presumption is rebutted for duty-of-care purposes by gross negligence in the decision-making process — classically, approving a merger after a brief meeting without reading the agreement or obtaining any valuation (Smith v. Van Gorkom). Many charters exculpate directors for care breaches under DGCL § 102(b)(7), but never for bad faith or loyalty breaches.",
    cx: "Approving a sale of the company in a two-hour meeting, without the merger agreement or any valuation work, is the grossly negligent, uninformed decision-making of Van Gorkom, so the business judgment rule does not protect the directors.",
    c: "The business judgment rule does not shield the directors, because approving the sale without informing themselves of material information was grossly negligent under Van Gorkom.",
    w: [
      ["The directors are protected, because the sale price was above the recent market price.", "Van Gorkom holds that a premium over market does not substitute for informing the board of the company's intrinsic value."],
      ["The directors are protected, because they acted quickly in response to a firm offer with a deadline.", "Time pressure created by the proponent of the deal does not excuse the board's failure to become informed."],
      ["The directors are liable for the decision under a simple negligence standard.", "The duty-of-care standard for defeating the business judgment presumption is gross negligence, not ordinary negligence."],
      ["The directors are protected, because they relied in good faith on the CEO's oral presentation alone.", "Reliance on management is permissible only when reasonable; reliance without any documents, valuation, or deliberation was unreasonable on these facts."],
      ["The directors are protected because an exculpation clause automatically validates any board vote.", "Exculpation clauses bar monetary liability for care breaches but do not change the standard of conduct, and never cover loyalty or bad-faith claims."]
    ],
    f: [
      "The CEO of {co}, nearing retirement, proposes selling the company at a price he derived from a rough feasibility study. At a Saturday meeting convened on one day's notice, the board hears a 20-minute oral summary, never sees the merger agreement, obtains no fairness opinion or valuation study, and approves the sale within two hours. Shareholders sue the directors for breach of the duty of care. Under Smith v. Van Gorkom, the directors:",
      "A board approves a cash-out merger after a single short meeting at which no director read the merger documents and the board received no information about the company's intrinsic value beyond the market price of its stock. Shareholders challenge the approval. The strongest claim is:"
    ],
    items: ["merger approvals", "asset sales", "buyout offers", "recapitalizations"] },
  { s: "busassoc", m: ["corporate opportunity", "loyalty"], t: "Duty of Loyalty & Corporate Opportunity",
    r: "Directors and officers owe a duty of loyalty requiring good faith and fair dealing. Under the corporate-opportunity doctrine, a fiduciary may not take for personal benefit an opportunity in the corporation's line of business, in which the corporation has an interest or expectancy, and which the corporation is financially able to exploit, unless the opportunity is first presented to and rejected by the corporation (Guth v. Loft). A conflicting-interest transaction can be cleansed by approval of disinterested directors or shareholders after full disclosure, or by proof of entire fairness (DGCL § 144).",
    cx: "The opportunity was in the corporation's line of business and came to the officer in his corporate capacity, and he took it secretly without presenting it to the board, breaching the duty of loyalty.",
    c: "The officer breached the duty of loyalty under the corporate-opportunity doctrine, because he usurped an opportunity in the corporation's line of business without first presenting it to the corporation.",
    w: [
      ["There is no breach, because the opportunity was offered to the officer at a social event.", "An opportunity learned of in a corporate capacity or connected to the corporation's business belongs to the corporation regardless of where the conversation happened."],
      ["There is no breach, because the corporation would have needed a loan to pursue the opportunity.", "Financial inability is a fact-intensive defense; a corporation able to finance the deal is 'financially able,' and the officer never tested the board's interest."],
      ["There is no breach, because the officer used his own money.", "The source of the fiduciary's funds is irrelevant to usurpation; the wrong is taking the corporation's opportunity."],
      ["There is no breach, because the business judgment rule protects all board-adjacent decisions.", "Self-dealing and usurpation are loyalty matters; the business judgment rule does not protect disloyal conduct."],
      ["There is no breach, because full disclosure to one fellow officer cures the conflict.", "Cleansing requires disclosure to, and approval by, disinterested directors or shareholders — not a private word with an interested colleague."]
    ],
    f: [
      "{d}, the president of {co}, a company that develops small shopping centers, learns at a company meeting that a prime parcel the company has been evaluating is about to come on the market. Without telling the board, {d} buys the parcel through a personal entity and resells it at a large profit. Shareholders sue. Under the corporate-opportunity doctrine, {d}:",
      "An officer of a beverage company is approached, because of his position, with the chance to acquire a distributorship the company has long sought for its expansion. He quietly acquires it for himself and never presents it to the board. The company's best claim is:"
    ],
    items: ["land parcels", "distributorships", "franchise rights", "supply contracts"] },
  { s: "busassoc", m: ["close corporations", "voting trusts", "llc", "630"], t: "Close Corporations, LLCs & NY BCL § 630",
    r: "New York BCL § 630 makes the ten largest shareholders of a corporation whose shares are not publicly traded jointly and severally liable for unpaid wages and certain employee benefits, provided the employee gives the shareholder written notice of intent to hold them liable within 180 days after termination of employment. For LLCs, the operating agreement is the controlling contract among members, and New York requires publication of LLC formation notices.",
    cx: "The defendant is among the ten largest shareholders of a non-public corporation and received timely written notice, so § 630 makes him personally liable for the unpaid wages.",
    c: "The shareholder is personally liable under NY BCL § 630, because he is among the ten largest shareholders of a non-public corporation and the employee gave timely written notice of intent to hold him liable for unpaid wages.",
    w: [
      ["The shareholder is not liable, because limited liability is absolute for all shareholders.", "Section 630 is a statutory exception to limited liability for wage claims against the ten largest shareholders of close corporations."],
      ["The shareholder is not liable, because the employee did not first sue the corporation.", "The statute requires timely written notice to the shareholder, not exhaustion of a suit against the corporation."],
      ["The shareholder is liable for all of the corporation's debts, including trade debt.", "Section 630 reaches only debts owed to employees for wages and specified benefits, not general trade debt."],
      ["The shareholder is not liable because the corporation has more than ten shareholders in total.", "What matters is being among the ten largest, not the total number of shareholders."],
      ["The shareholder is not liable because the notice came 200 days after termination.", "That would indeed defeat liability — but on the stated facts notice was timely, within 180 days, which is why liability attaches."]
    ],
    f: [
      "{p} worked for {co}, a New York corporation with no publicly traded shares, and was never paid her final three months of wages totaling {amt}. Within 90 days after her employment ended, she gave written notice to {d}, one of the corporation's five shareholders and its second-largest holder, that she intended to hold him liable under BCL § 630. {d} argues shareholders are never personally liable. The court will hold:",
      "An unpaid employee of a closely held New York corporation serves timely written notice under BCL § 630 on a shareholder who owns 30% of the company and is among its largest holders. The shareholder defends on the ground that he took no part in payroll decisions. Under § 630, his lack of involvement in payroll:"
    ],
    items: ["wage claims", "salary arrears", "benefit contributions", "overtime pay"] },
  // ========================= CRIMINAL LAW =========================
  { s: "crim", m: ["criminal liability", "actus reus", "mens rea", "homicide"], t: "Actus Reus, Mens Rea & Concurrence",
    r: "Criminal liability requires a voluntary act (or an omission where the defendant bears a legal duty to act — arising from statute, relationship, contract, or voluntary assumption of care), a culpable mental state, and concurrence between the act and the mental state. Under MPC § 2.02, culpability levels are purposely, knowingly, recklessly, and negligently; where a statute is silent, recklessness is the default minimum.",
    cx: "A parent bears a legal duty to protect her child arising from the parental relationship, so her deliberate failure to act can satisfy the actus reus requirement.",
    c: "The omission can support liability, because the defendant had a legal duty to act arising from her parental relationship with the victim, making the failure to act a criminal actus reus.",
    w: [
      ["No liability is possible, because omissions can never be the basis of a crime.", "Omissions are punishable when a legal duty to act exists and the defendant can perform."],
      ["No duty exists, because duties to act arise only from written contracts.", "Duties also arise from status relationships (parent-child, spouses), statutes, and voluntary assumption of care."],
      ["The omission suffices regardless of whether the defendant knew of the danger.", "An omission prosecution still requires the prescribed mens rea, including awareness of the facts creating the duty to act."],
      ["The defendant is liable only for a misdemeanor, because felonies require affirmative acts.", "Serious felonies, including homicide, can rest on a culpable omission breaching a legal duty."],
      ["The duty disappears because a neighbor also could have helped.", "A personal legal duty is not discharged by the presence of other potential rescuers."]
    ],
    f: [
      "{d}, the mother of a four-year-old, watches over several days as her boyfriend repeatedly beats the child, doing nothing to intervene or summon help, though she could easily have done so. The child dies. The prosecution charges {d} with homicide based on her failure to act. Her best argument fails because:",
      "A live-in caregiver employed to look after an elderly man stops feeding him for a week out of spite, intending that he starve, and he dies of malnutrition. Charged with murder by omission, the caregiver argues only affirmative acts count. The court should hold:"
    ],
    items: ["child abuse cases", "elder-care cases", "custodial neglect", "dependent care"] },
  { s: "crim", m: ["murder", "manslaughter", "felony murder"], t: "Homicide: Murder & Manslaughter",
    r: "Murder is an unlawful killing with malice aforethought: intent to kill, intent to inflict serious bodily injury, depraved-heart recklessness, or felony murder during an enumerated felony (burglary, arson, rape, robbery, kidnapping — BARRK). Voluntary manslaughter is an intentional killing mitigated by adequate provocation that actually provoked the defendant, with no reasonable cooling-off period. Involuntary manslaughter is an unintentional killing caused by criminal negligence or during an unlawful act.",
    cx: "Firing into an occupied house shows a conscious disregard of an extreme risk to life — depraved-heart malice — which supports second-degree murder without any intent to kill a specific person.",
    c: "The killing is murder under the depraved-heart theory, because the defendant acted with extreme recklessness and conscious disregard of a grave risk to human life, supplying malice aforethought.",
    w: [
      ["The killing is only involuntary manslaughter, because the defendant did not intend to kill anyone.", "Depraved-heart murder requires no intent to kill; extreme, conscious risk-taking supplies malice."],
      ["The killing is voluntary manslaughter, because the defendant was angry when he fired.", "Anger is not adequate provocation; provocation requires a legally recognized provoking event and no cooling period, neither of which is present."],
      ["There is no homicide liability, because the bullet struck a person the defendant did not know was inside.", "Malice does not require a specific intended victim; depraved-heart murder covers indiscriminate lethal risk-taking."],
      ["The killing is felony murder, because a firearm offense is always an enumerated felony.", "Felony murder requires an enumerated, inherently dangerous felony of the BARRK type; a weapons offense standing alone is not the basis pleaded here, and depraved heart is the fitting theory."],
      ["The killing is first-degree murder, because any murder with a firearm is premeditated.", "Premeditation requires reflection and deliberation; firing recklessly into a house, without more, is depraved-heart (second-degree) murder."]
    ],
    f: [
      "Angered by loud music, {d} fires several shots from a high-powered rifle into a neighboring house he knows is occupied by a family, killing a child asleep inside. He testifies he 'only wanted to scare them' and aimed at no one. Charged with murder, {d} argues he lacked any intent to kill. The prosecution's best theory is:",
      "To celebrate a holiday, {d} repeatedly fires a handgun into the air in a dense neighborhood while knowing bullets have previously fallen through nearby roofs, and a falling round kills a pedestrian. {d} says he never meant to hurt anyone. The homicide classification that best fits is:"
    ],
    items: ["rifle fire", "handgun fire", "celebratory gunfire", "drive-by shootings"] },
  { s: "crim", m: ["inchoate", "attempt", "conspiracy", "solicitation", "accomplice"], t: "Inchoate Crimes & Accomplice Liability",
    r: "Under the MPC, criminal attempt requires a substantial step strongly corroborative of a criminal purpose; mere preparation is insufficient. Conspiracy requires an agreement to commit a crime plus (under the MPC and federal law for most offenses) an overt act by any conspirator; a conspirator is liable for the foreseeable crimes of co-conspirators committed in furtherance of the conspiracy (Pinkerton). Accomplice liability requires aid or encouragement given with the intent to promote or facilitate the offense; mere presence at the scene is not enough.",
    cx: "Presence at the scene, even with knowledge that a crime will occur, does not make one an accomplice absent aid or encouragement given with the purpose of facilitating the crime.",
    c: "The evidence is insufficient for accomplice liability, because merely being present and knowing a crime will occur, without aiding or encouraging it with the intent to facilitate it, is not complicity.",
    w: [
      ["The bystander is liable, because presence at a crime with knowledge makes one an accomplice.", "The classic rule is the opposite: mere presence, even with guilty knowledge, is insufficient."],
      ["The bystander is liable, because he failed to call the police.", "A failure to report, without a legal duty, does not constitute aiding and abetting."],
      ["The bystander is liable under Pinkerton because he anticipated the crime.", "Pinkerton liability flows from membership in a conspiracy, not from merely foreseeing another's independent crime."],
      ["The bystander is liable, because encouragement can always be inferred from presence.", "Encouragement may be inferred from presence only in some circumstances — e.g., a lookout role or prior agreement — not from passive presence alone."],
      ["The bystander is liable for attempt, because he took a substantial step by traveling to the scene.", "Travel to observe is not a substantial step toward committing the target offense oneself, corroborative of a purpose to commit it."]
    ],
    f: [
      "{d} learns that his acquaintance plans to burglarize a warehouse that night. Curious, {d} drives to the warehouse, stands across the street, and watches the burglary happen, saying and doing nothing to help, signal, or encourage. He is charged as an accomplice to burglary. The evidence shows only his presence and knowledge. The proper result is:",
      "A defendant stands silently in a store aisle while his friend shoplifts, having agreed to 'come along' but rendering no assistance, acting as no lookout, and offering no words of encouragement. The store prosecutes him as an accomplice to larceny based on his presence and prior knowledge. Accomplice liability:"
    ],
    items: ["warehouse burglaries", "shoplifting incidents", "car break-ins", "vandalism sprees"] },
  { s: "crim", m: ["fourth amendment", "searches", "katz", "warrant exceptions"], t: "Fourth Amendment Searches & the Katz Test",
    r: "The Fourth Amendment protects reasonable expectations of privacy (Katz): government conduct is a 'search' when it violates a subjective expectation of privacy that society deems reasonable, or when the government physically intrudes on a constitutionally protected area to obtain information (Jones). Searches generally require a warrant supported by probable cause, subject to exceptions (search incident to arrest, automobile, plain view, consent, exigency, Terry stop-and-frisk, inventory — the ESCAPIST exceptions). A search incident to a lawful custodial arrest reaches the area within the arrestee's immediate control (Chimel); a vehicle search incident requires the arrestee unsecured or evidence of the crime of arrest in the vehicle (Gant).",
    cx: "The driver was handcuffed and secured in the patrol car and the arrest was for a traffic warrant, so under Gant there was neither access to the vehicle nor reason to expect evidence of the crime of arrest inside it.",
    c: "The vehicle search was unlawful, because under Arizona v. Gant a search incident to arrest of a secured vehicle occupant is permitted only if the arrestee can reach the compartment or evidence of the crime of arrest might be found there — neither is true here.",
    w: [
      ["The search was lawful, because police may always search a car after arresting its driver.", "Gant rejected that blanket reading of Belton; the arrestee's access or crime-of-arrest evidence is required."],
      ["The search was lawful under the automobile exception, because the car was mobile.", "The Carroll automobile exception requires probable cause to believe the vehicle contains contraband or evidence, which is absent here."],
      ["The search was lawful as an inventory search.", "An inventory search follows impoundment under standardized procedures; the car here was searched at the scene before any impoundment decision."],
      ["The search was lawful, because a warrantless search is valid whenever contraband is actually found.", "The fruit of a search cannot retroactively validate it; legality is judged when the search begins."],
      ["The search was lawful, because the driver's expectation of privacy in a car is zero.", "Drivers retain a reduced, not eliminated, expectation of privacy; Gant presupposes Fourth Amendment protection of the passenger compartment."]
    ],
    f: [
      "Officers arrest {d} on an outstanding traffic warrant during a stop, handcuff him, and lock him in the patrol car. They then search {d}'s vehicle and find a weapon in the glove box. There was no reason to believe the car contained evidence of a traffic offense, and {d} could not reach the compartment. {d} moves to suppress the weapon. Under Gant, the motion should be:",
      "After securing an arrested driver in a police cruiser, an officer searches the driver's car 'incident to arrest' and discovers drugs under the seat. The arrest was on a suspended-license warrant, and nothing suggested evidence of that offense was in the car. The driver moves to suppress. The correct ruling is:"
    ],
    items: ["traffic arrests", "warrant arrests", "license stops", "roadside arrests"] },
  { s: "crim", m: ["miranda", "sixth amendment", "indelible"], t: "Miranda, Sixth Amendment Counsel & NY's Indelible Right",
    r: "Miranda warnings are required before custodial interrogation by state agents; unwarned statements are excluded from the prosecution's case-in-chief. The Fifth Amendment right to counsel must be invoked unambiguously (Davis) and, once invoked, bars police-initiated reinterrogation (Edwards), subject to a 14-day break-in-custody rule (Shatzer). The Sixth Amendment right attaches at formal charge and is offense-specific (Massiah; McNeil). New York goes further: once an attorney has entered the proceeding or an accusatory instrument is filed, the indelible right to counsel attaches and the suspect cannot waive counsel outside the attorney's presence (People v. Arthur; Rogers), and New York rejects the Leon good-faith exception (People v. Bigelow).",
    cx: "Questioning a suspect held in custody without Miranda warnings violates Miranda, so the resulting statements must be suppressed from the prosecution's case-in-chief.",
    c: "The statements must be suppressed from the case-in-chief, because the defendant was subjected to custodial interrogation without the required Miranda warnings.",
    w: [
      ["The statements are admissible, because Miranda applies only after an indictment is filed.", "Miranda turns on custody plus interrogation, not on formal charge — that trigger belongs to the Sixth Amendment."],
      ["The statements are admissible, because the defendant answered voluntarily in the everyday sense.", "Miranda 'voluntariness' is not enough; the warnings and a valid waiver are prerequisites for custodial interrogation."],
      ["The statements are admissible, because the questions were routine booking questions.", "Booking questions are a narrow exception; accusatory questions about the crime are interrogation."],
      ["The statements are admissible, because Miranda violations lead only to civil liability.", "The remedy for a Miranda violation is exclusion of the statement from the prosecution's case-in-chief."],
      ["The statements are admissible, because the defendant was read his rights the day before in an unrelated encounter.", "Warnings must precede the custodial interrogation at issue; stale warnings from another context do not suffice."]
    ],
    f: [
      "{d} is arrested, handcuffed, and held in a station-house interrogation room for two hours. Without giving any Miranda warnings, detectives question him about the robbery under investigation, and he confesses. At trial, the prosecution offers the confession in its case-in-chief. {d} moves to suppress. The court should:",
      "Police take {d} into custody and question him at the precinct about a burglary, never advising him of his right to remain silent or to counsel. {d} makes incriminating statements. The prosecutor argues the statements were 'voluntary' because no threats were used. Under Miranda, the statements are:"
    ],
    items: ["robbery investigations", "burglary investigations", "assault investigations", "fraud investigations"] }
,
  // ============================ EVIDENCE ============================
  { s: "evidence", m: ["relevance", "401", "403", "daubert", "expert testimony"], t: "Relevance & FRE 403 Balancing",
    r: "Evidence is relevant under FRE 401 if it has any tendency to make a fact of consequence more or less probable. Under FRE 403, the court may exclude relevant evidence if its probative value is substantially outweighed by a danger of unfair prejudice, confusing the issues, misleading the jury, undue delay, or cumulative presentation. The balance is tilted toward admission: exclusion requires that the dangers substantially outweigh probative value.",
    cx: "The photographs add little probative value beyond the medical testimony already establishing the injuries, while their gruesome character creates a danger of unfair prejudice that substantially outweighs that slight value.",
    c: "The photographs should be excluded under FRE 403, because their limited incremental probative value is substantially outweighed by the danger of unfair prejudice.",
    w: [
      ["The photographs are admissible, because relevant evidence can never be excluded.", "Rule 403 exists precisely to exclude some relevant evidence; relevance is necessary, not sufficient."],
      ["The photographs should be excluded because they are not relevant.", "They are relevant to injury; the proper basis for exclusion here is the Rule 403 balance, not Rule 401."],
      ["The photographs are admissible, because prejudice means any evidence harmful to a party's case.", "'Unfair' prejudice means an undue tendency to decide on an improper basis, commonly an emotional one — not merely being damaging."],
      ["The photographs should be excluded whenever the defendant objects to disturbing evidence.", "Objection alone changes nothing; the court must find the dangers substantially outweigh probative value."],
      ["The photographs are admissible because the defendant opened the door by pleading not guilty.", "A not-guilty plea puts the prosecution to its proof but does not waive Rule 403 protection."]
    ],
    f: [
      "In a prosecution where the victim's injuries are fully established by uncontested medical records and testimony, the prosecution offers a large set of extremely gruesome close-up photographs of the wounds, concededly adding no fact not already proved, over the defendant's FRE 403 objection. The court should:",
      "In a civil trial, the cause of a machine failure is undisputed. The plaintiff nevertheless offers graphic, inflammatory images of an unrelated accident involving the same machine model, which have minimal bearing on any contested fact. The defendant moves to exclude under FRE 403. The proper ruling is:"
    ],
    items: ["injury photographs", "accident images", "medical exhibits", "damage photos"] },
  { s: "evidence", m: ["character evidence", "404", "405", "habit", "policy exclusions"], t: "Character Evidence Under FRE 404",
    r: "FRE 404(a) bars evidence of a person's character or character trait when offered to prove the person acted in conformity with it on a particular occasion. FRE 404(b) bars other-crimes or other-acts evidence offered for propensity, but permits it for non-propensity purposes such as motive, opportunity, intent, preparation, plan, knowledge, identity, absence of mistake, or lack of accident (MIMIC), subject to FRE 403.",
    cx: "The prior act is offered to prove the defendant's knowledge and absence of mistake — a permitted non-propensity purpose under Rule 404(b)(2) — not to show he acted in conformity with a bad character.",
    c: "The evidence is admissible under FRE 404(b)(2), because it is offered for the non-propensity purpose of proving knowledge and absence of mistake, subject to Rule 403 balancing.",
    w: [
      ["The evidence is inadmissible, because prior acts can never be used against a criminal defendant.", "Rule 404(b)(2) lists several permitted non-character uses; the bar targets propensity reasoning."],
      ["The evidence is admissible to show the defendant has a dishonest character and therefore committed this act.", "That is exactly the forbidden propensity inference under Rule 404(a) and (b)(1)."],
      ["The evidence is admissible only if the defendant first opens the door by testifying about his character.", "The door-opening rule concerns character evidence under 404(a); 404(b) non-propensity uses do not require the defendant to open the door."],
      ["The evidence is inadmissible because the prior act never resulted in a conviction.", "Other acts under 404(b) need not be crimes or convictions; the proponent must simply offer evidence from which a jury could find the act occurred."],
      ["The evidence is admissible without any limiting instruction being available.", "On request, the court must give a limiting instruction under Rule 105 confining the evidence to its proper purpose."]
    ],
    f: [
      "{d} is charged with knowingly transporting stolen goods. He claims he believed the shipment was legitimate overstock. The prosecution offers evidence that a year earlier {d} received an identical shipment from the same source and was told by police, in writing, that the goods were stolen — offered solely to prove knowledge and rebut mistake. {d} objects under FRE 404. The evidence is:",
      "In a fraud trial, the defendant insists a disputed signature on a check was an innocent clerical error. The prosecution offers two prior occasions on which the defendant used the same 'clerical error' explanation for the same kind of document, to show absence of mistake. The defendant's Rule 404 objection should be:"
    ],
    items: ["stolen-goods shipments", "forged checks", "false invoices", "counterfeit labels"] },
  { s: "evidence", m: ["impeachment", "competency", "609", "convictions"], t: "Impeachment & Prior Convictions (FRE 609)",
    r: "Any party may attack a witness's credibility (FRE 607). Under FRE 609(a)(1), a prior felony conviction is admissible against a witness in a civil case (or against a non-defendant witness in a criminal case) subject to FRE 403; against a criminal defendant-witness, it is admissible only if its probative value outweighs its prejudicial effect. Convictions involving dishonesty or false statement (crimen falsi) are admissible under 609(a)(2) regardless of the punishment. Convictions more than ten years old are presumptively inadmissible under 609(b).",
    cx: "Perjury is a crime of dishonesty or false statement, so its use for impeachment falls under Rule 609(a)(2), which admits crimen falsi convictions without the ordinary balancing.",
    c: "The perjury conviction is admissible under FRE 609(a)(2), because a crime involving dishonesty or false statement may be used to impeach regardless of the 609(a)(1) balancing test.",
    w: [
      ["The conviction is inadmissible, because prior convictions can never be used against a testifying defendant.", "Rule 609 expressly permits impeachment by qualifying convictions of a testifying defendant."],
      ["The conviction is admissible under Rule 404(b) to prove the defendant acted in conformity with a perjurious character.", "Impeachment under 609 attacks credibility; it is not substantive propensity evidence under 404(b)."],
      ["The conviction is inadmissible because it is seven years old.", "The ten-year presumptive bar of Rule 609(b) does not apply at seven years."],
      ["The conviction is admissible only through extrinsic documents, never by cross-examination.", "A witness may be asked about a qualifying conviction on cross-examination; extrinsic proof is used if the witness denies it."],
      ["The conviction is inadmissible unless the prosecution gives the defense advance written notice.", "Advance-notice requirements apply to 404(b) evidence and to stale 609(b) convictions, not to ordinary 609(a)(2) impeachment."]
    ],
    f: [
      "{d}, charged with fraud, testifies in his own defense. On cross-examination, the prosecutor asks about {d}'s four-year-old felony perjury conviction. {d} objects that its prejudice outweighs its probative value. Under FRE 609, the conviction is:",
      "A key defense witness in a civil trial is cross-examined about a prior conviction for making false statements to a federal agency, a felony of which she was convicted six years ago. She objects on Rule 403 grounds. The impeachment is:"
    ],
    items: ["perjury convictions", "false-statement convictions", "forgery convictions", "fraud convictions"] },
  { s: "evidence", m: ["hearsay definition", "801", "non-hearsay", "exemptions"], t: "Hearsay & Opposing-Party Statements",
    r: "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted (FRE 801(c), 802). A statement offered for a purpose other than its truth — such as to show notice, effect on the listener, or verbal acts — is not hearsay. Under FRE 801(d)(2), a statement made by an opposing party and offered against that party is excluded from the definition of hearsay (an 'admission' in common parlance), including statements by agents on matters within the scope of employment.",
    cx: "The defendant's own statement is offered against him by the prosecution, which makes it an opposing-party statement under Rule 801(d)(2) and not hearsay.",
    c: "The statement is not hearsay, because a party's own statement offered against that party is excluded from the hearsay definition by FRE 801(d)(2).",
    w: [
      ["The statement is hearsay but admissible under the excited-utterance exception.", "Opposing-party statements are not hearsay at all under 801(d)(2); no 803 exception is needed."],
      ["The statement is inadmissible hearsay, because the defendant cannot be cross-examined about his own words.", "The inability-to-cross rationale does not apply to a party's own statements offered against him; 801(d)(2) resolves the issue."],
      ["The statement is admissible only if the defendant was under oath when he made it.", "Rule 801(d)(2) imposes no oath requirement; the prior-sworn-statement rules of 801(d)(1) are a different exemption."],
      ["The statement is inadmissible because a party may not be a 'declarant' against himself.", "A party is the paradigm declarant for 801(d)(2) purposes."],
      ["The statement is admissible only in civil cases, not criminal prosecutions.", "Opposing-party statements are routinely used against criminal defendants; the exemption is not civil-only."]
    ],
    f: [
      "At {d}'s criminal trial, a witness testifies: 'After the accident, {d} told me, 'The brakes were bad and I knew it.'' The prosecution offers the statement to prove the brakes were defective. {d} objects on hearsay grounds. The statement is:",
      "In a contract dispute, {p} offers testimony that {co}'s shipping manager said during the relevant period, 'We knew the shipment would be three weeks late.' {co} objects that the statement is hearsay. Offered against {co}, the manager's statement is:"
    ],
    items: ["accident admissions", "shipping statements", "billing remarks", "safety comments"] },
  { s: "evidence", m: ["hearsay exceptions", "803", "804", "confrontation", "crawford", "4519"], t: "Hearsay Exceptions & the Confrontation Clause",
    r: "FRE 803 exceptions apply regardless of the declarant's availability; they include present sense impressions (a statement describing an event made while or immediately after perceiving it) and excited utterances (statements relating to a startling event made under the stress of excitement it caused). FRE 804 requires unavailability and includes statements against interest and dying declarations. Separately, the Sixth Amendment Confrontation Clause (Crawford v. Washington) bars testimonial hearsay against a criminal defendant unless the declarant is unavailable and the defendant had a prior opportunity for cross-examination.",
    cx: "The statement was made to police during an interrogation whose primary purpose was to establish past events for later prosecution, making it testimonial; with no prior cross-examination, Crawford bars it.",
    c: "The statement is inadmissible under Crawford, because it is testimonial hearsay offered against a criminal defendant whose declarant is unavailable and whom the defendant never had an opportunity to cross-examine.",
    w: [
      ["The statement is admissible because it qualifies as an excited utterance under FRE 803(2).", "Satisfying a hearsay exception does not cure a Confrontation Clause violation for testimonial statements."],
      ["The statement is admissible because the declarant is unavailable, which is all Crawford requires.", "Crawford requires unavailability AND a prior opportunity for cross-examination of testimonial statements."],
      ["The statement is admissible because the defendant can cross-examine the officer who repeats it.", "Cross-examining the conduit witness is no substitute for cross-examining the declarant about testimonial hearsay."],
      ["The statement is admissible because reliability findings by the judge substitute for cross-examination.", "Crawford expressly discarded the old Roberts reliability framework for testimonial statements."],
      ["The statement is admissible because lab and police reports are categorically nontestimonial.", "Affidavits and statements gathered primarily for prosecution are the core of the testimonial category."]
    ],
    f: [
      "At {d}'s trial for assault, the prosecution offers a signed statement that the victim — now deceased from unrelated causes — gave to a detective at the station a week after the incident, identifying {d} as her attacker. {d} never had any opportunity to cross-examine the victim. The victim's statement, though it might fit a hearsay exception, is:",
      "The prosecution in a drug case offers a sworn forensic analyst's affidavit certifying that a seized substance was cocaine, without calling the analyst, although the defendant never cross-examined her. Under Crawford and Melendez-Diaz, the affidavit is:"
    ],
    items: ["station-house statements", "forensic affidavits", "witness identifications", "lab certificates"] },
  { s: "evidence", m: ["frye", "dead man"], t: "Expert Testimony: FRE 702, Daubert & NY Frye",
    r: "In federal court, FRE 702 (as amended in December 2023) requires the proponent to show by a preponderance of the evidence that an expert's testimony rests on sufficient facts or data, is the product of reliable principles and methods, and reflects a reliable application of the principles to the facts; the trial judge acts as gatekeeper (Daubert), and rulings are reviewed for abuse of discretion (Joiner). New York instead applies the Frye standard to novel scientific evidence: the methodology must be generally accepted in the relevant scientific community.",
    cx: "The federal standard is FRE 702/Daubert gatekeeping decided by the judge by a preponderance — not the jury, and not Frye's general-acceptance test, which is New York's rule.",
    c: "In federal court the judge must decide admissibility under FRE 702 and Daubert, with the proponent proving the reliability requirements by a preponderance of the evidence.",
    w: [
      ["The jury decides whether the expert's methodology is reliable after hearing the testimony.", "FRE 104(a) and Daubert assign the reliability determination to the judge as gatekeeper, before the jury hears the opinion."],
      ["Federal courts apply the Frye general-acceptance test to expert testimony.", "Frye survives in New York and some states; Daubert and FRE 702 displaced it in federal court."],
      ["The expert is automatically admissible because he holds an advanced degree in the field.", "Credentials are necessary but not sufficient; the methodology and its application must also be reliable."],
      ["Appellate courts review the admission of expert testimony de novo.", "Joiner holds that abuse of discretion is the standard of review for Daubert rulings, whether admitting or excluding."],
      ["The proponent need only show the expert is 'more qualified than not' to satisfy FRE 702.", "The 2023 amendment requires proof by a preponderance of each Rule 702 requirement — helpfulness, sufficient basis, reliable methods, and reliable application."]
    ],
    f: [
      "In a federal products trial, {p} offers an engineer who will attribute a machine failure to a design flaw using a novel computer simulation he created for this litigation, which has never been peer-reviewed or tested against physical data. {co} challenges the testimony. In federal court, the admissibility decision is governed by:",
      "A federal judge excludes an expert whose opinion the court finds rests on too great an analytical gap between the data and the conclusion offered. The excluded party appeals, arguing appellate review should be de novo and especially strict because exclusion ended the case. Under Joiner, the standard of review is:"
    ],
    items: ["computer simulations", "toxicology opinions", "engineering analyses", "medical causation opinions"] },
  // ====================== CONSTITUTIONAL LAW ======================
  { s: "conlaw", m: ["judicial review", "marbury", "standing", "commerce power"], t: "Article III Standing",
    r: "Article III standing requires (1) an injury in fact that is concrete, particularized, and actual or imminent; (2) traceability to the defendant's conduct; and (3) redressability by a favorable judicial decision (Lujan v. Defenders of Wildlife). A generalized grievance shared with all citizens, or a wish to see the law obeyed, is not a sufficient injury; Congress cannot erase the injury requirement, though it may create legally protected interests whose invasion is an injury.",
    cx: "The plaintiff asserts only the generalized grievance of a citizen that the government follow the law, which is not a concrete, particularized injury in fact.",
    c: "The plaintiff lacks standing, because a generalized grievance about government compliance with the law, shared by all taxpayers and citizens, is not an injury in fact under Article III.",
    w: [
      ["The plaintiff has standing, because federal courts may hear any claim raising a federal question.", "Federal-question jurisdiction does not displace the Article III case-or-controversy limits, including standing."],
      ["The plaintiff has standing, because taxpayer standing exists for all challenges to federal spending.", "Flast v. Cohen recognizes only a narrow exception for Establishment Clause challenges to exercises of the taxing-and-spending power; general taxpayer grievances fail."],
      ["The plaintiff has standing, because he sincerely and intensely cares about the issue.", "Intensity of interest is not injury in fact; Lujan rejected standing based on professed concern alone."],
      ["The plaintiff has standing, because the government conceded he is affected 'as much as anyone.'", "Being affected in common with everyone is the definition of a generalized grievance, which is insufficient."],
      ["The plaintiff has standing, because standing is a prudential doctrine courts may waive.", "The injury-in-fact requirement is constitutional and cannot be waived or conferred by the parties or Congress."]
    ],
    f: [
      "{p}, a federal taxpayer, sues to enjoin an executive agency's program, alleging only that the agency is misreading its governing statute and that, as a citizen and taxpayer, he is injured by unlawful government action. He identifies no effect on himself beyond that shared by all citizens. A federal court should dismiss because:",
      "An environmental group whose members say they 'hope someday' to visit a foreign region sues over a federal regulation affecting species there. No member has concrete travel plans or any other specific connection to the region. Under Lujan, the group:"
    ],
    items: ["agency programs", "spending programs", "regulatory schemes", "federal projects"] },
  { s: "conlaw", m: ["congressional powers", "tax & spend", "enforcement", "10th amendment", "tenth amendment"], t: "Commerce Power & the Tenth Amendment",
    r: "Congress may regulate channels and instrumentalities of interstate commerce and activities that substantially affect interstate commerce; for intrastate economic activity, effects may be aggregated (Wickard; Raich). But Congress may not compel individuals to enter commerce (NFIB v. Sebelius), may not regulate noneconomic activity through aggregation alone (Lopez; Morrison), and may not commandeer state legislatures or state officers to enact or administer federal law (New York v. United States; Printz).",
    cx: "Ordering state officers to conduct federal background checks conscripts the states' executive machinery, which the anti-commandeering doctrine forbids even if Congress could perform the task federally.",
    c: "The law is unconstitutional as applied to the state officers, because Congress may not commandeer state executive officials to administer a federal program under Printz and the Tenth Amendment.",
    w: [
      ["The law is valid, because the Commerce Clause lets Congress implement its regulations through any convenient means.", "The Necessary and Proper Clause does not authorize means that violate the federal structure, including commandeering."],
      ["The law is valid, because the state officers are paid with federal grant funds.", "Conditional funding is a separate doctrine (Dole); a direct order to state officers is commandeering regardless of accompanying funds."],
      ["The law is valid, because background checks are a traditional federal function.", "The identity of the function does not matter; the defect is compelling states to execute it."],
      ["The law is invalid because Congress may never require information from the states.", "Congress may impose generally applicable laws on states and may condition funds; the specific vice here is conscription of state executives."],
      ["The law is invalid under the dormant Commerce Clause.", "The dormant Commerce Clause limits states, not Congress; the correct doctrine is anti-commandeering."]
    ],
    f: [
      "A federal statute directs county sheriffs and other state officers to conduct background checks on handgun purchasers, under a federal standard and on a federal timetable, until a federal system is built. State officers challenge the directive. Under Printz v. United States, the directive is:",
      "Congress, invoking the Commerce Clause, enacts a statute providing that 'each state legislature shall enact a law banning possession of specified chemicals near schools, in the words prescribed by the Secretary.' A state refuses and challenges the statute. Under New York v. United States, the provision is:"
    ],
    items: ["background checks", "licensing schemes", "inspection programs", "reporting mandates"] },
  { s: "conlaw", m: ["executive power", "youngstown", "preemption", "dormant commerce"], t: "Executive Power: The Youngstown Framework",
    r: "Under Justice Jackson's Youngstown framework, presidential action is at its maximum authority (category one) when the President acts pursuant to an express or implied authorization of Congress; in a 'zone of twilight' (category two) when Congress has neither granted nor denied authority; and at its 'lowest ebb' (category three) when the President acts incompatibly with the expressed or implied will of Congress, requiring the President's own constitutional powers minus Congress's powers over the matter.",
    cx: "Congress considered and rejected the very seizure authority the President claims, so the action falls in Youngstown category three and can be sustained only by a disabling constitutional grant — which is absent.",
    c: "The seizure is unconstitutional under Youngstown category three, because the President acted against the implied will of Congress, and no independent Article II power supports the taking.",
    w: [
      ["The seizure is valid, because the Commander-in-Chief Clause authorizes any action protecting war production.", "Youngstown itself rejected the argument that the aggregate of Article II powers, including Commander-in-Chief, authorizes domestic seizure of industry."],
      ["The seizure is valid because Congress had not passed a statute expressly prohibiting this exact seizure.", "Category three includes action incompatible with Congress's implied will; Congress's rejection of seizure authority in enacted labor statutes supplies that incompatibility."],
      ["The seizure presents a nonjusticiable political question.", "The Supreme Court decided Youngstown on the merits; separation-of-powers challenges to seizures are justiciable."],
      ["The seizure is valid under category two, because congressional silence creates a zone of twilight.", "This is not silence: Congress addressed the problem and chose other methods, which moves the case to category three."],
      ["The seizure is valid because economic emergencies suspend separation-of-powers limits.", "Emergency does not create a freestanding presidential lawmaking power; Youngstown was decided amid the Korean War emergency."]
    ],
    f: [
      "Facing a steelworkers' strike during wartime, the President orders the Secretary of Commerce to seize and operate the nation's steel mills. Congress has previously considered seizure authority in labor legislation and deliberately rejected it, providing instead for injunctions and mediation, which the President has not used. Steel companies challenge the seizure. Under Youngstown, the seizure is:",
      "After Congress enacts a statute providing a detailed procedure for resolving defense-plant labor disputes that omits government seizure, the President nonetheless orders a defense contractor's plant seized, citing Article II. The contractor sues. The action falls within which Youngstown category, and with what result?"
    ],
    items: ["steel mills", "defense plants", "rail networks", "energy facilities"] },
  { s: "conlaw", m: ["equal protection", "scrutiny", "affirmative action", "adarand", "sffa"], t: "Equal Protection & Strict Scrutiny of Racial Classifications",
    r: "All governmental racial classifications — federal, state, or local, and whether labeled benign or invidious — are subject to strict scrutiny: they must serve a compelling governmental interest and be narrowly tailored to that interest (Adarand Constructors v. Peña). In Students for Fair Admissions v. Harvard/UNC, the Court held that race-conscious university admissions programs failed strict scrutiny for want of sufficiently focused and measurable objectives and meaningful endpoints. Classifications based on other suspect traits (national origin, alienage with exceptions) likewise draw strict scrutiny; most economic regulation receives rational-basis review.",
    cx: "A set-aside expressly distributing benefits by race is a racial classification, so it must satisfy strict scrutiny regardless of its remedial label, and a generalized assertion of societal discrimination is not a compelling, properly supported justification.",
    c: "The program must satisfy strict scrutiny under Adarand, and on these facts it fails, because generalized societal discrimination, without a strong basis in evidence of identified discrimination, is not a compelling justification and the program is not narrowly tailored.",
    w: [
      ["The program receives intermediate scrutiny because it is intended to help minority businesses.", "Adarand rejected variable scrutiny for 'benign' racial classifications; all racial classifications get strict scrutiny."],
      ["The program is reviewed only for rationality, because contracting is ordinary economic regulation.", "The classification, not the subject matter, selects the tier of scrutiny; race triggers strict scrutiny even in contracting."],
      ["The program is valid because a state legislature, unlike Congress, may use racial preferences freely.", "Adarand's congruence principle applies the same strict scrutiny to federal, state, and local racial classifications."],
      ["The program is valid if it uses goals rather than quotas, without more.", "Avoiding the word 'quota' does not satisfy narrow tailoring; the state still needs a compelling interest supported by evidence and a tailored remedy."],
      ["The program is invalid under the Privileges or Immunities Clause of the Fourteenth Amendment.", "Modern equal-protection doctrine under the Equal Protection Clause supplies the framework; the cited clause is not the operative test."]
    ],
    f: [
      "A city awards 10% of its construction contract dollars to minority-owned firms, citing a study showing only broad, society-wide disparities in the construction industry and no findings about discrimination in the city's own contracting. A disappointed nonminority bidder challenges the program. Under Adarand and Croson, the program is evaluated under:",
      "A state university adopts an admissions plan that awards a fixed number of points to applicants based solely on race, defending it as a diversity measure with no endpoint or periodic review. An unsuccessful applicant sues. Following SFFA v. Harvard, the plan is subject to which standard, and how does it fare?"
    ],
    items: ["contract set-asides", "admissions plans", "procurement programs", "hiring preferences"] },
  { s: "conlaw", m: ["substantive due process", "moore", "first amendment", "free speech"], t: "Substantive Due Process & Fundamental Rights",
    r: "The Fourteenth Amendment's Due Process Clause protects certain fundamental liberties beyond the Bill of Rights, including the right of related family members to live together (Moore v. City of East Cleveland). Ordinances that intrude on the family household itself are subject to heightened scrutiny, unlike zoning rules governing unrelated persons (Village of Belle Terre). Unenumerated rights are identified by careful description and by whether they are deeply rooted in the Nation's history and tradition (Glucksberg; Dobbs methodology).",
    cx: "The ordinance criminalizes a grandmother living with her son and grandsons — an extended-family household — which Moore protects as a fundamental liberty interest, unlike the unrelated-persons ordinance upheld in Belle Terre.",
    c: "The ordinance is unconstitutional under Moore, because it intrudes on the fundamental liberty of extended family members to live together and cannot survive the heightened scrutiny that applies.",
    w: [
      ["The ordinance is valid under Belle Terre, because all single-family zoning receives rational-basis review.", "Belle Terre involved unrelated persons; Moore expressly distinguished ordinances that slice into the family itself."],
      ["The ordinance is valid, because housing is an economic matter outside the Due Process Clause.", "Moore recognized the sanctity of the family household as a liberty interest protected by substantive due process."],
      ["The ordinance is valid if the city shows any conceivable rational basis for it.", "Because a fundamental right is burdened, rational-basis review does not apply."],
      ["The grandmother lacks standing because she was 'only' fined under the ordinance.", "A person criminally convicted and fined under an ordinance plainly has standing to challenge it — as Mrs. Moore herself did."],
      ["The ordinance violates the Third Amendment's ban on quartering soldiers.", "No soldiers or quartering are involved; the claim sounds in Fourteenth Amendment substantive due process."]
    ],
    f: [
      "A city housing code defines 'family' so narrowly that {p}, a grandmother, commits a crime by living in her own home with her son and her two grandsons, who are cousins of each other rather than brothers. She is convicted and fined. Under Moore v. City of East Cleveland, her constitutional challenge should:",
      "An ordinance limits occupancy of a dwelling to a single 'nuclear family' and is applied to prosecute a woman who lives with her mother and her adult daughter. The city defends the ordinance as ordinary zoning entitled to rational-basis review. Citing Moore and distinguishing Belle Terre, the court will:"
    ],
    items: ["housing codes", "occupancy ordinances", "zoning definitions", "family definitions"] }
,
  // ========================== REAL PROPERTY ==========================
  { s: "property", m: ["acquisition", "pierson", "estates", "covenants", "takings", "penn central"], t: "Capture of Wild Animals (Pierson v. Post)",
    r: "Under Pierson v. Post, title to a wild animal (ferae naturae) is acquired only by occupancy — actual capture, mortal wounding, or trapping that deprives the animal of its natural liberty. Mere pursuit, even with hounds close behind, does not create a property right the law will protect against a rival captor.",
    cx: "The first hunter was only in pursuit and had not captured, mortally wounded, or trapped the animal, so the rival who actually killed and seized it acquired title.",
    c: "The rival captor owns the animal, because under Pierson v. Post mere pursuit without capture or mortal wounding confers no property right in a wild animal.",
    w: [
      ["The pursuer owns the animal, because he was first to spot and chase it.", "First sighting and pursuit are precisely what Pierson held insufficient."],
      ["The pursuer owns the animal, because his hounds had nearly caught it when the rival intervened.", "Near-capture does not satisfy occupancy; hot pursuit short of capture leaves the animal unowned."],
      ["The rival is liable for intentional interference with the pursuer's property.", "There was no property to interfere with until capture occurred."],
      ["Ownership is split between the two hunters as tenants in common.", "Title to a fera natura goes wholly to the captor; there is no doctrine of shared capture by pursuit."],
      ["The pursuer wins because the rival acted with malice in spoiling the hunt.", "The Pierson majority rejected a malice-based exception; the dissent's sportsmanship argument did not prevail."]
    ],
    f: [
      "{p} hunts a fox on unowned, unpossessed wasteland, pursuing it with horse and hounds until the fox is nearly exhausted and within a few yards of capture. {d}, who has watched the chase, steps in, kills the fox, and carries it off. {p} sues {d} for the value of the fox. Under Pierson v. Post, judgment should be for:",
      "A hunter wounds a deer lightly and tracks it for hours through public forest, never losing its trail. Before he can close in, another hunter lawfully shoots and takes the deer, unaware of the first hunter's pursuit but knowing a hunt was underway. The first hunter claims title. Under the capture rule, title belongs to:"
    ],
    items: ["foxes", "deer", "wild ducks", "rabbits"] },
  { s: "property", m: ["present estates", "future interests", "concurrent estates", "joint tenancy"], t: "Concurrent Estates: Joint Tenancy & Severance",
    r: "A joint tenancy requires the four unities — time, title, interest, and possession (TTIP) — and carries a right of survivorship. A joint tenant may sever the tenancy unilaterally by conveying her interest, destroying the unities as to that share and converting it into a tenancy in common; a mortgage severs in title-theory states but not in lien-theory states. Tenancy in common, the modern default, requires only unity of possession and has no survivorship right.",
    cx: "The conveyance to a third party destroyed the unities as to that share, severing the joint tenancy and converting the conveyed interest into a tenancy in common without survivorship.",
    c: "The conveyance severed the joint tenancy as to the conveyed share, which is now held as a tenancy in common with no right of survivorship.",
    w: [
      ["The joint tenancy survives, because severance requires the consent of all joint tenants.", "Severance is famously unilateral; a joint tenant may destroy the tenancy as to her share without consent."],
      ["The grantee takes a joint-tenancy interest with full survivorship rights.", "The grantee cannot take by the same title and at the same time as the original tenants, so the unities fail as to that share."],
      ["The conveyance is void, because joint-tenancy interests are inalienable.", "Joint-tenancy interests are freely alienable; alienation is the classic severing act."],
      ["The whole tenancy converts to a tenancy in common, including the shares never conveyed.", "Severance operates share by share; remaining joint tenants stay joint tenants as between themselves."],
      ["The conveyance is treated as a will substitute and is invalid until the grantor dies.", "An inter vivos conveyance is effective immediately, which is why it severs immediately."]
    ],
    f: [
      "Three siblings take title to a lake house 'as joint tenants with right of survivorship.' One sibling later conveys her entire interest to a friend by a recorded deed, without telling the others. When that sibling later dies, her estate claims her original share passed under her will. The friend's interest is best described as:",
      "{p} and {d} hold investment land as joint tenants. {d} secretly conveys his interest to his daughter and records the deed. {d} then dies, and {p} claims the whole parcel by survivorship. Under the doctrine of severance, {p} takes:"
    ],
    items: ["lake houses", "investment land", "family farms", "rental duplexes"] },
  { s: "property", m: ["landlord-tenant", "constructive eviction", "habitability", "227-e", "mitigation"], t: "Landlord-Tenant: Constructive Eviction & Mitigation",
    r: "Constructive eviction requires (1) an act or omission by the landlord (or failure to act where the landlord has a duty) that substantially interferes with the tenant's use and enjoyment, (2) notice to the landlord, and (3) the tenant's vacating the premises within a reasonable time. A tenant who remains in possession cannot claim constructive eviction. Separately, New York RPL § 227-e now imposes on residential landlords a duty to mitigate damages when a tenant abandons early.",
    cx: "The tenant never vacated the apartment, and vacating within a reasonable time is an essential element of constructive eviction, so the claim fails even though the landlord's conduct was wrongful.",
    c: "The tenant cannot establish constructive eviction, because although the landlord's failure to repair substantially interfered with the tenancy, the tenant remained in possession instead of vacating within a reasonable time.",
    w: [
      ["The tenant wins, because a landlord's breach automatically ends all rent obligations without any move-out.", "Constructive eviction is unusual: the tenant must actually surrender possession for the doctrine to operate."],
      ["The tenant wins, because the implied warranty of habitability and constructive eviction are the same claim.", "They are related but distinct; the warranty supports damages and defenses while remaining in possession, while constructive eviction requires vacating."],
      ["The tenant loses because a landlord has no duty to repair anything absent an express lease clause.", "Duties can arise from statute, housing codes, and the implied warranty of habitability, and the facts stipulate substantial interference from the landlord's omission."],
      ["The tenant loses because he gave the landlord notice of the problem.", "Notice is an element the tenant must satisfy; giving notice helps the claim rather than defeating it."],
      ["The tenant wins because RPL § 227-e excuses his rent.", "Section 227-e governs a landlord's duty to mitigate after a tenant abandons; it does not excuse rent for a tenant who never left."]
    ],
    f: [
      "For four months, {p}'s landlord ignores repeated written complaints that the apartment's only heating system is broken during winter, rendering the unit barely livable. {p} nevertheless stays in the apartment for the entire lease term, then sues to recover all rent paid, claiming constructive eviction. The claim should:",
      "A tenant whose landlord persistently fails to restore water service after notice remains in the unit for eight more months, paying no rent, and defends the landlord's rent action solely on constructive-eviction grounds. Under the prevailing doctrine, the defense:"
    ],
    items: ["heating systems", "water service", "sewage backups", "roof leaks"] },
  { s: "property", m: ["easements", "real covenants", "equitable servitudes", "common scheme"], t: "Easements by Implication & Prescription",
    r: "An easement may be created expressly, by implication from a pre-existing use (quasi-use that is apparent, continuous, and reasonably necessary for enjoyment of the quasi-dominant tract), by strict necessity (landlocked parcels), or by prescription through use that is open and notorious, continuous, and adverse for the statutory period. An easement implied by necessity lasts only while the necessity exists and requires strict necessity, not mere convenience.",
    cx: "Long, open, continuous use of the path under a claim of right, without permission, for more than the statutory period establishes a prescriptive easement.",
    c: "The neighbor has acquired a prescriptive easement, because the use was open and notorious, continuous, and adverse for the full statutory period.",
    w: [
      ["No easement exists, because easements can be created only by a signed writing.", "The Statute of Frauds governs express easements; prescription is a long-recognized non-written mode of creation."],
      ["No easement exists, because the use began as a friendly neighborly act.", "The facts show use under a claim of right without permission; truly permissive use would defeat adversity, but that is not this record."],
      ["The neighbor has an easement by necessity, because the path is the most convenient route.", "Necessity easements demand strict necessity (landlocking), not convenience — and the doctrine that fits these facts is prescription."],
      ["The easement failed because the owner lived abroad and did not actually see the use.", "Open and notorious use gives the owner inquiry notice; the owner need not personally witness each use."],
      ["The neighbor obtained fee title to the path by adverse possession.", "The use was of a path for passage — a use right (easement), not the exclusive possession adverse possession requires for title."]
    ],
    f: [
      "For 22 years, a neighbor has driven across a defined gravel track over {d}'s rural land every day to reach a public road, in plain view, maintaining the track himself, never asking permission and never being told to stop. The statutory period is 15 years. {d} now fences the track and the neighbor sues. The neighbor's right is best characterized as:",
      "{p}'s predecessor openly used a footpath across the back of {d}'s lot, continuously and without permission, for a period exceeding the prescriptive term, and {p} has continued the use. When {d} blocks the path, {p} sues to establish an easement. The claim rests on:"
    ],
    items: ["gravel tracks", "footpaths", "driveway strips", "access lanes"] },
  { s: "property", m: ["land sale", "deed warranties", "brown v. lober", "recording acts"], t: "Deed Covenants & Recording Acts",
    r: "The six deed covenants divide into present covenants — seisin, right to convey, and against encumbrances — which are breached, if at all, at the moment of delivery and do not run with the land, and future covenants — warranty, quiet enjoyment, and further assurances — which are breached only on eviction or disturbance and do run with the land (Brown v. Lober). Most states use race-notice recording acts: a subsequent bona fide purchaser without notice who records first prevails over a prior unrecorded conveyance.",
    cx: "An undisclosed outstanding interest existing at delivery breaches a present covenant at the moment of delivery, so the limitations clock ran from closing, not from the later disturbance (Brown v. Lober).",
    c: "The claim on the present covenant accrued at delivery of the deed, because present covenants are breached, if ever, at closing — so a suit brought after the limitations period measured from closing is time-barred.",
    w: [
      ["The claim accrued when the buyer was actually disturbed in possession years later.", "That accrual rule belongs to the future covenants (warranty and quiet enjoyment), not to the present covenants."],
      ["Present covenants run with the land, so a remote grantee may sue the original grantor on them.", "Brown v. Lober holds present covenants do not run with the land in most jurisdictions; standing belongs to the immediate grantee."],
      ["The covenant against encumbrances is breached only when the encumbrance is enforced.", "It is breached at delivery if the encumbrance then exists, whether or not it is ever enforced."],
      ["The buyer wins because recording acts reset the limitations period when the deed is recorded.", "Recording protects priority against later purchasers; it does not alter when a covenant claim accrues."],
      ["The buyer wins because all six covenants merge into the future covenant of warranty at closing.", "The six covenants are distinct; present and future covenants differ in breach timing and in whether they run with the land."]
    ],
    f: [
      "In 2015, {d} conveyed land to {p} by warranty deed. Unknown to both, a valid severed mineral interest in the land had been created in 1990 and remained outstanding. In 2024, after the ten-year limitations period measured from the deed's delivery has run, the mineral owner begins asserting rights, and {p} sues {d} for breach of the covenant against encumbrances. Following Brown v. Lober, {p}'s claim is:",
      "A deed delivered in 2010 warranted title, but an easement benefiting a neighbor existed on the land at delivery. The neighbor first exercises the easement in 2023, and the buyer sues on the covenant against encumbrances, arguing the claim accrued in 2023. The jurisdiction follows the present/future covenant distinction. The claim accrued in:"
    ],
    items: ["mineral interests", "utility easements", "tax liens", "mortgage liens"] },
  { s: "property", m: ["takings", "loretto", "penn central"], t: "Regulatory Takings: Penn Central vs. Loretto",
    r: "A government-authorized permanent physical occupation of private property is a per se taking requiring just compensation, however minor the occupation (Loretto v. Teleprompter). Other regulations are judged under the Penn Central balancing test — the regulation's economic impact, its interference with distinct investment-backed expectations, and the character of the governmental action — assessed against the parcel as a whole. A regulation that deprives an owner of all economically beneficial use is a categorical taking unless background principles of state property law allow it (Lucas).",
    cx: "A statute authorizing a permanent physical installation on the building is a Loretto per se taking, so compensation is due without Penn Central balancing, however small the equipment.",
    c: "The law effects a per se taking under Loretto, because it authorizes a permanent physical occupation of the owner's property, and just compensation is required regardless of the occupation's small size.",
    w: [
      ["There is no taking, because the equipment occupies less than one cubic foot of space.", "Loretto holds that the size of a permanent physical occupation goes to the amount of compensation, not to whether a taking occurred."],
      ["The claim is governed by Penn Central balancing, under which the minor economic impact defeats it.", "Permanent physical occupations are removed from Penn Central balancing and treated categorically under Loretto."],
      ["There is no taking, because the owner benefits from the tenants' access to the service.", "A public benefit, even one flowing partly to the owner's tenants, does not negate a physical-occupation taking."],
      ["There is no taking unless the owner is deprived of all economically beneficial use of the building.", "That is the Lucas standard for total regulatory takings; physical occupations are takings at any scale."],
      ["There is no taking, because the installation was performed by a private company rather than government employees.", "The occupation was authorized and required by state law; government may not avoid the Takings Clause by acting through a private instrumentality."]
    ],
    f: [
      "A state statute requires apartment-building owners to permit a cable company to install a small junction box and cables on the roof of each building, permanently occupying a few cubic feet. {p}, an owner, receives a one-dollar statutory fee and sues for just compensation as of right. Under Loretto, the installation is:",
      "Acting under a municipal ordinance, a utility permanently bolts a small monitoring device onto the wall of {p}'s warehouse, occupying minimal space and causing no measurable loss in the building's rental value. {p} demands compensation. Under the Takings Clause as construed in Loretto, {p}:"
    ],
    items: ["cable boxes", "monitoring devices", "antenna mounts", "utility fixtures"] },
  // ============================ FAMILY LAW ============================
  { s: "family", m: ["marriage", "premarital agreements", "equitable distribution", "custody", "troxel", "uccjea"], t: "Non-Parent Visitation & Troxel v. Granville",
    r: "In Troxel v. Granville, the Court held that a fit parent's liberty interest in the care, custody, and control of her children is fundamental, and that state courts must accord 'special weight' — a presumption of correctness — to a fit parent's visitation decisions. A statute allowing any person to petition for visitation at any time, applied so a judge simply substituted her own best-interests judgment for the fit parent's, violated due process as applied.",
    cx: "Because the mother is concededly fit, Troxel requires the court to give special weight to her visitation decision rather than override it with the judge's independent best-interests view.",
    c: "The court must accord special weight to the fit mother's decision under Troxel; it may not order expanded visitation merely because the judge believes more visitation would be better for the child.",
    w: [
      ["The court may order whatever visitation it finds to be in the child's best interests, full stop.", "That best-interests-only approach is what Troxel held unconstitutional as applied to a fit parent."],
      ["The grandparents have a fundamental right to visitation equal to the parent's rights.", "Grandparents as such hold no fundamental right overriding a fit parent's Troxel presumption."],
      ["The mother's rights end because she offered some visitation rather than none.", "Granville herself offered some visitation and still prevailed; partial generosity does not waive the presumption."],
      ["The case is governed by the UCCJEA's best-interests factors alone.", "The UCCJEA allocates jurisdiction among states; the constitutional standard for overriding a fit parent comes from Troxel."],
      ["The court must defer to the mother only if the grandparents are shown to be unfit.", "Troxel places no fitness burden on the petitioning grandparents; the presumption flows from the parent's fitness."]
    ],
    f: [
      "After their son's death, grandparents petition for three weekends a month with their granddaughter. The child's mother, whose fitness no one questions, offers one afternoon visit a month, explaining the child's school and religious schedule. The trial judge, applying only the child's best interests as he sees them, orders the grandparents' full schedule. Under Troxel, the order is:",
      "A state statute lets 'any person at any time' seek visitation with a child. A judge uses it to expand a neighbor's visits over the objection of an undisputedly fit mother, without any finding that the mother is unfit or that her decision harms the child. Under Troxel v. Granville, the application of the statute is:"
    ],
    items: ["weekend visitation", "holiday schedules", "summer visits", "overnight stays"] },
  { s: "family", m: ["fundamental right to marry", "obergefell", "upaa", "236"], t: "Premarital Agreements: UPAA & NY DRL § 236(B)(3)",
    r: "Under the Uniform Premarital Agreement Act, a premarital agreement is unenforceable if the party opposing it proves it was involuntary, or that it was unconscionable when executed and the party lacked fair financial disclosure (and did not waive it or have adequate knowledge). New York adds strict formalities: under DRL § 236(B)(3), a prenuptial agreement must be in writing, subscribed, and acknowledged in the manner required to record a deed (Galetta v. Galetta), and New York courts scrutinize such agreements for overreaching while respecting Galetta's strict-compliance rule.",
    cx: "New York requires deed-style acknowledgment for prenuptial agreements, and an unacknowledged agreement fails under Galetta no matter how fair its terms appear.",
    c: "The agreement is unenforceable in New York, because DRL § 236(B)(3) requires acknowledgment in the manner required to record a deed, and under Galetta strict compliance is required.",
    w: [
      ["The agreement is enforceable, because a signed writing is enough for a prenup in every state.", "New York is distinctive: § 236(B)(3) imposes the deed-acknowledgment formality beyond mere signature."],
      ["The agreement is enforceable, because both parties were represented by counsel.", "Counsel's involvement bears on fairness and disclosure, but it does not substitute for the missing statutory acknowledgment."],
      ["The agreement is enforceable, because substantial compliance with formalities suffices.", "Galetta rejected substantial compliance for the acknowledgment requirement; the defect is fatal."],
      ["The agreement is unenforceable because all prenuptial agreements are void as against public policy.", "Modern law in New York and under the UPAA enforces properly executed prenuptial agreements."],
      ["The agreement is enforceable once the parties later acknowledge it orally in court.", "Oral acknowledgment in litigation is not the recorded-deed acknowledgment the statute prescribes."]
    ],
    f: [
      "Before marrying, a New York couple signs a detailed prenuptial agreement allocating their property, with full financial disclosure and independent counsel on both sides — but the signatures are never acknowledged before a notary or other authorized official. On divorce, one spouse seeks to enforce the agreement. Under DRL § 236(B)(3) and Galetta, the agreement is:",
      "In New York, two fiancés execute a written prenup that is signed but not acknowledged in deed form. Years later, in a divorce, the proponent of the agreement asks the court to enforce it, emphasizing that its terms are concededly fair and disclosure was complete. A New York court will:"
    ],
    items: ["prenuptial agreements", "property settlements", "support waivers", "estate provisions"] },
  { s: "family", m: ["separate vs", "separate property", "o'brien", "distribution"], t: "Equitable Distribution: Marital vs. Separate Property",
    r: "In equitable-distribution states such as New York (DRL § 236(B)), marital property — property acquired by either spouse during the marriage, regardless of title — is distributed equitably (not necessarily equally). Separate property includes property acquired before marriage, by gift or inheritance, compensation for personal injury, and property acquired in exchange for separate property. Separate property can be transmuted into marital property by commingling; appreciation of separate property attributable to the other spouse's efforts may also be treated as marital.",
    cx: "A gift from a parent to one spouse alone is classic separate property, and keeping it in an untouched separate account avoided transmutation, so it is not subject to distribution.",
    c: "The inheritance-equivalent gift remains separate property and is not distributed, because property acquired by one spouse by gift during the marriage is separate property that was never commingled or transmuted.",
    w: [
      ["The gift is marital property, because everything owned at divorce is distributed equitably.", "Separate property is excluded from distribution; 'equitable distribution' applies to the marital estate."],
      ["The gift is marital property, because it was received after the wedding date.", "Timing is not dispositive; gifts and inheritances received during marriage remain separate property."],
      ["The gift is marital property, because the other spouse benefited from it indirectly.", "Indirect benefit does not transmute separate property absent commingling or joint titling."],
      ["The gift is separate property but must still be split 50/50 under community-property rules.", "New York is an equitable-distribution state, and in any event separate property is not divided."],
      ["The gift became marital property when the marriage lasted more than ten years.", "No durational rule converts separate property into marital property; transmutation turns on the owner's conduct with the asset."]
    ],
    f: [
      "During the marriage, {p}'s father gives {p} — and only {p} — a check for {amt} as a personal gift. {p} deposits it in a brokerage account in her name alone, titled separately, and never adds marital funds or uses it for joint expenses. In the divorce, the other spouse claims half the account as marital property. Under DRL § 236(B) principles, the account is:",
      "A spouse inherits a house from an aunt during the marriage, keeps title in her own name, pays its taxes from a separate account funded only by the inheritance's rental income, and never adds the other spouse to the deed. At divorce, the house is classified as:"
    ],
    items: ["parental gifts", "inheritances", "personal-injury awards", "premarital savings"] },
  { s: "family", m: ["uccjea", "uifsa", "parentage", "michael h"], t: "Child Custody Jurisdiction Under the UCCJEA",
    r: "Under the UCCJEA, initial child-custody jurisdiction lies in the child's 'home state' — the state where the child lived with a parent for at least six consecutive months immediately before the proceeding (or since birth for a younger child). A state that was the home state within the last six months, where a parent still resides, also qualifies. The court that makes the initial determination keeps exclusive, continuing jurisdiction until it (or another court) determines that neither the child nor any parent continues to reside there or the child no longer has a significant connection. Temporary emergency jurisdiction exists to protect a child present in the state who has been abandoned or is threatened with mistreatment.",
    cx: "The child lived in the first state for years and the father still lives there, so that state is the home state (within the six-month look-back) and the new state's court must defer.",
    c: "The first state has home-state jurisdiction under the UCCJEA, because the child lived there with a parent for at least six months immediately before the move and a parent still resides there; the second state must decline or stay its proceeding.",
    w: [
      ["The second state has jurisdiction, because the child is physically present there now.", "Physical presence alone is not a UCCJEA basis for initial jurisdiction (outside temporary emergencies)."],
      ["The second state has jurisdiction, because the mother filed there first.", "Filing first does not create home-state status; simultaneous-proceeding rules require deference to the home state."],
      ["Both states have equal jurisdiction and the courts may each proceed.", "The UCCJEA is designed to avoid competing orders by assigning priority to one home state."],
      ["Federal court should decide custody because the parents now live in different states.", "Federal courts do not exercise jurisdiction over child-custody decrees merely because of diversity; custody is a state-court matter under the UCCJEA framework."],
      ["The second state has jurisdiction because two months of residence satisfies any durational test.", "The home-state period is six consecutive months (or the look-back rule); two months in the new state satisfies neither."]
    ],
    f: [
      "Mother and child lived in New York for four years. Two months ago, Mother moved with the child to another state, while Father remained in New York. Mother now files an initial custody petition in the new state. Under the UCCJEA, the new state's court should:",
      "A child lived with both parents in State A for three years. The parents separate; one parent takes the child to State B and files for custody there six weeks later, while the other parent remains in State A and files there as well. Under the UCCJEA, which state has initial custody jurisdiction, and what must State B's court do?"
    ],
    items: ["custody petitions", "visitation orders", "parenting plans", "relocation cases"] },
  { s: "family", m: ["modification", "relocation", "adoption", "domestic violence"], t: "Modification of Custody & Relocation",
    r: "A custody order may be modified only on proof of a substantial (material) change in circumstances since the prior order, after which the court decides the modification under the child's best interests. In relocation cases, New York's Tropea test weighs the reasons for and against the move, the quality of the child's relationships with each parent, the impact on future contact with the noncustodial parent, and the child's best interests overall. Child support orders are modified on a substantial change in circumstances as well, and under UIFSA the issuing state keeps continuing, exclusive jurisdiction to modify support while the obligor, obligee, or child still resides there.",
    cx: "A parent's new job, without more, does not itself prove the substantial change in circumstances required to reopen custody — and relocation is then judged under the Tropea best-interests factors.",
    c: "Modification requires first proving a substantial change in circumstances; only then does the court apply the best-interests (Tropea) analysis to the proposed relocation.",
    w: [
      ["Custody orders may be revisited at any time on a pure best-interests showing, with no threshold change requirement.", "The threshold showing of substantial change protects stability and finality; it cannot be skipped."],
      ["A parent's remarriage automatically constitutes a substantial change justifying modification.", "Remarriage alone is not per se a substantial change; its actual effect on the child is what matters."],
      ["The relocating parent must prove the move is necessary for the child's survival.", "Tropea rejected rigid necessity tests; the inquiry is the child's best interests across all the factors."],
      ["The non-relocating parent's wishes control because custody orders are permanent.", "Custody orders are always modifiable on the required showing; they are not permanent judgments in the preclusion sense."],
      ["Support and custody modification are governed by UIFSA's continuing-jurisdiction rules together.", "UIFSA governs support; custody modification jurisdiction and standards come from the UCCJEA and state custody law."]
    ],
    f: [
      "Two years after a custody order granting Mother primary residence in New York, Mother seeks to relocate with the child to another state for a better job, offering a detailed visitation plan for Father. Father opposes. Under Tropea and New York modification doctrine, the court must first determine:",
      "A father petitions to modify custody, alleging only that he has remarried and can now offer the child a larger home, with no evidence that conditions under the existing order have deteriorated or that the child's circumstances have materially changed. The threshold question for the court is:"
    ],
    items: ["relocation petitions", "custody modifications", "visitation changes", "support modifications"] }
];

// ============================================================================
// GENERATOR — builds one lecture's 100-question bank, deterministically.
// ============================================================================
var QB_SUBJECT_NAMES = {
  civpro: "Civil Procedure", contracts: "Contracts", torts: "Torts",
  busassoc: "Business Associations", crim: "Criminal Law and Procedure",
  evidence: "Evidence", conlaw: "Constitutional Law",
  property: "Real Property", family: "Family Law"
};
var QB_FIRST = ["James", "Maria", "David", "Sarah", "Michael", "Elena", "Robert", "Priya", "Thomas", "Grace", "Daniel", "Laura", "Kevin", "Nina", "Omar", "Julia", "Peter", "Anna", "Marcus", "Ruth"];
var QB_LAST = ["Carter", "Nguyen", "Brooks", "Rivera", "Kim", "Osei", "Fischer", "Donnelly", "Ahmed", "Novak", "Reyes", "Lindqvist", "Marsh", "O'Connell", "Petrov", "Singh", "Walsh", "Bergman", "Ortiz", "Frost"];
var QB_COMPANIES = ["Meridian Logistics, Inc.", "Harborline Freight Co.", "Summit Retail Group, Inc.", "Northgate Foods, Inc.", "Beacon Tool Co.", "Alder Creek Construction, Inc.", "Vantage Media, LLC", "Copperfield Manufacturing Co.", "Lakeside Hotels, Inc.", "Trident Shipping, Inc."];
var QB_PLACES = [["Buffalo", "New York"], ["Rochester", "New York"], ["Albany", "New York"], ["Syracuse", "New York"], ["Newark", "New Jersey"], ["Hartford", "Connecticut"], ["Providence", "Rhode Island"], ["Wilmington", "Delaware"], ["Richmond", "Virginia"], ["Columbus", "Ohio"]];
var QB_AMOUNTS = ["$48,000", "$86,500", "$120,000", "$210,000", "$64,750", "$150,000", "$92,300", "$305,000", "$57,000", "$175,000"];
var QB_DEFAULT_ITEMS = ["industrial equipment", "a shipment of components", "commercial supplies", "machinery parts", "office systems"];

function qbHash(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function qbRng(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function qbPick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

function qbFill(text, slots) {
  return text
    .split("{p}").join(slots.p)
    .split("{d}").join(slots.d)
    .split("{co}").join(slots.co)
    .split("{amt}").join(slots.amt)
    .split("{city}").join(slots.city)
    .split("{state}").join(slots.state)
    .split("{item}").join(slots.item);
}

// Choose the doctrines a lecture tests: doctrines matched to the chapter
// title first, then the rest of the subject's doctrines rotated by chapter
// number so every lecture's mix is different. Broad coverage is guaranteed
// because the 100 questions cycle evenly across the whole focus list.
function qbFocusFor(subjectId, chNum, chTitle) {
  var lib = LECTURE_DOCTRINES.filter(function (d) { return d.s === subjectId; });
  if (!lib.length) return [];
  var title = (chTitle || "").toLowerCase();
  var matched = lib.filter(function (d) {
    return d.m.some(function (k) { return title.indexOf(k) !== -1; });
  });
  var rest = lib.filter(function (d) { return matched.indexOf(d) === -1; });
  if (rest.length) {
    var rot = chNum % rest.length;
    rest = rest.slice(rot).concat(rest.slice(0, rot));
  }
  var focus = matched.concat(rest);
  var cap = Math.min(10, lib.length);
  return focus.slice(0, Math.max(cap, matched.length));
}

var QB_CACHE = {};
function getLectureQuestionBank(subjectId, chNum, chTitle) {
  var cacheKey = subjectId + ":" + chNum;
  if (QB_CACHE[cacheKey]) return QB_CACHE[cacheKey];
  var focus = qbFocusFor(subjectId, chNum, chTitle);
  var subjName = QB_SUBJECT_NAMES[subjectId] || subjectId;
  var bank = [];
  var usedStems = {};
  for (var i = 0; i < 100; i++) {
    var doc = focus[i % focus.length];
    var rng = qbRng(qbHash(subjectId + "|" + chNum + "|" + i));
    var place = qbPick(rng, QB_PLACES);
    var pName = qbPick(rng, QB_FIRST) + " " + qbPick(rng, QB_LAST);
    var dName = qbPick(rng, QB_FIRST) + " " + qbPick(rng, QB_LAST);
    if (dName === pName) dName = qbPick(rng, QB_FIRST) + " " + qbPick(rng, QB_LAST);
    var slots = {
      p: pName, d: dName,
      co: qbPick(rng, QB_COMPANIES),
      amt: subjectId === "civpro" ? qbPick(rng, ["$86,500", "$120,000", "$210,000", "$150,000", "$92,300", "$305,000", "$175,000"]) : qbPick(rng, QB_AMOUNTS),
      city: place[0], state: place[1],
      item: qbPick(rng, doc.items || QB_DEFAULT_ITEMS)
    };
    var fact = qbFill(doc.f[Math.floor(rng() * doc.f.length)], slots);
    var stem = (i + 1) + ". " + fact;
    if (usedStems[stem]) { stem = stem + " (Consider the governing rule for " + doc.t.toLowerCase() + ".)"; }
    usedStems[stem] = true;

    var opts = [{ t: qbFill(doc.c, slots), ok: true, why: doc.cx }];
    doc.w.forEach(function (w) { opts.push({ t: qbFill(w[0], slots), ok: false, why: w[1] }); });
    // Deterministic shuffle so the correct letter varies across questions.
    for (var j = opts.length - 1; j > 0; j--) {
      var k = Math.floor(rng() * (j + 1));
      var tmp = opts[j]; opts[j] = opts[k]; opts[k] = tmp;
    }
    var correctIdx = -1;
    opts.forEach(function (o, idx) { if (o.ok) correctIdx = idx; });
    var letters = "ABCDEF";
    var wrongParts = [];
    opts.forEach(function (o, idx) {
      if (!o.ok) wrongParts.push("(" + letters[idx] + ") " + o.why);
    });
    var explanation = "Correct: (" + letters[correctIdx] + "). " + doc.r + " Applied here: " + doc.cx +
      " Why the other choices are wrong: " + wrongParts.join(" ");
    bank.push({
      id: subjectId + "-" + chNum + "-" + (i + 1),
      subjectId: subjectId,
      type: "single",
      badge: "Bar Exam Question · " + subjName + " · Lecture " + chNum + " · " + doc.t,
      stem: stem,
      options: opts.map(function (o) { return o.t; }),
      correctIndices: [correctIdx],
      explanation: explanation
    });
  }
  QB_CACHE[cacheKey] = bank;
  return bank;
}
