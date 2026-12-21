/* Civil Procedure lecture 1 — Subject-matter jurisdiction and diversity.
   One hundred NextGen items: select one of four, or select two of six.
   Federal law, except the item badged as New York law-component prep.
   The lecture's own notes supply the New York point. */
(function () {
  var L = "ABCDEF";
  function one(n, slot, stem, correct, wrongs, whyC, whyW, ny) {
    var options = wrongs.slice();
    options.splice(slot, 0, correct);
    var exp = "Correct: " + L[slot] + ". " + whyC + " ";
    var w = 0;
    for (var i = 0; i < 4; i++) {
      if (i === slot) continue;
      exp += L[i] + " fails because " + whyW[w++] + " ";
    }
    return {
      id: "civpro-1-" + String(n).padStart(3, "0"),
      subjectId: "civpro",
      type: "single",
      badge: ny ? "NY law component prep · Select one" : "NextGen · Select one of four · Federal law",
      stem: n + ". " + stem,
      options: options,
      correctIndices: [slot],
      explanation: exp.trim()
    };
  }
  function two(n, slots, stem, six, whyC, whyW) {
    var trues = six.slice(0, 2);
    var falses = six.slice(2);
    var sorted = slots.slice().sort(function (a, b) { return a - b; });
    var options = [];
    var c = 0;
    var w = 0;
    for (var i = 0; i < 6; i++) {
      if (sorted.indexOf(i) !== -1) options.push(trues[c++]);
      else options.push(falses[w++]);
    }
    slots = sorted;
    var names = slots.map(function (i) { return L[i]; });
    var exp = "Correct: " + names[0] + " and " + names[1] + ". ";
    slots.forEach(function (i, k) { exp += L[i] + " is right because " + whyC[k] + " "; });
    var ww = 0;
    for (var j = 0; j < 6; j++) {
      if (slots.indexOf(j) !== -1) continue;
      exp += L[j] + " fails because " + whyW[ww++] + " ";
    }
    return {
      id: "civpro-1-" + String(n).padStart(3, "0"),
      subjectId: "civpro",
      type: "multi2of6",
      badge: "NextGen · Select two of six · Federal law",
      stem: n + ". " + stem + " Select the two accurate statements.",
      options: options,
      correctIndices: slots.slice(),
      explanation: exp.trim()
    };
  }

  var bank = [];

  bank.push(one(1, 0,
    "A citizen of New York sues a citizen of New Jersey in federal court for breach of a supply contract and demands exactly $75,000. The defendant moves to dismiss for lack of subject-matter jurisdiction.",
    "The court should dismiss, because diversity requires an amount in controversy greater than $75,000.",
    ["The court should retain the case, because the parties are diverse and the demand meets the statutory amount.",
     "The court should dismiss, because a state-law contract claim cannot enter federal court through diversity.",
     "The court should retain the case, because an amount objection is waived once the complaint has been served."],
    "Section 1332 requires the matter in controversy to exceed $75,000, exclusive of interest and costs. A demand that stops at $75,000 fails by its own pleading.",
    ["Complete diversity does not excuse a demand that does not exceed $75,000.",
     "State-law claims are what diversity jurisdiction exists to hear when citizenship and amount are both satisfied.",
     "Subject-matter jurisdiction is not waived by service, an answer, or silence."]));

  bank.push(one(2, 1,
    "A citizen of Texas sues a citizen of Oklahoma in federal court for negligence and demands $75,000.01. The defendant moves to dismiss, arguing the claim misses the jurisdictional amount.",
    "The court should retain the case, because the demand is more than $75,000, even by a cent.",
    ["The court should dismiss, because the statute requires at least $76,000 before diversity attaches.",
     "The court should dismiss, because negligence claims are outside the diversity statute.",
     "The court should retain the case, because any good-faith demand over $50,000 is enough."],
    "The statutory line is an amount exceeding $75,000. One cent over that line is enough, and a negligence claim between diverse citizens is a routine diversity case.",
    ["Congress did not set the line at $76,000.",
     "Tort claims are within diversity jurisdiction when citizenship and amount are satisfied.",
     "The statute does not use a $50,000 line."]));

  bank.push(one(3, 2,
    "A citizen of Oregon sues a citizen of Idaho for an $80,000 unpaid invoice. The complaint also demands the costs of the action and interest from the date of judgment. The defendant says those add-ons show the amount is miscounted.",
    "The court should retain the case, because the $80,000 invoice itself exceeds $75,000 and the add-ons are excluded.",
    ["The court should dismiss, because costs and judgment interest are subtracted from the $80,000 invoice.",
     "The court should dismiss, because interest of any kind pushes the claim outside diversity jurisdiction.",
     "The court should retain the case, because costs and judgment interest are added to the invoice to test the amount."],
    "Interest and costs are excluded from the jurisdictional amount. They are not subtracted from a demand that already exceeds $75,000, and they are not added to push a short demand over the line.",
    ["Exclusion does not reduce an invoice that already clears the line.",
     "Excluded interest does not oust a claim whose principal already qualifies.",
     "The statute directs courts not to count those add-ons toward the amount."]));

  bank.push(one(4, 3,
    "A citizen of Colorado sues a citizen of Utah for $60,000 in compensatory damages. Their contract awards the prevailing party a reasonable attorney's fee, and the plaintiff in good faith estimates that fee at $30,000. No statute is involved. The defendant moves to dismiss for want of the jurisdictional amount.",
    "The court should retain the case, because a contractual attorney's fee is counted and the two figures together exceed $75,000.",
    ["The court should dismiss, because attorney's fees are costs and are excluded like filing fees.",
     "The court should dismiss, because only a statute, not a contract, can make a fee count.",
     "The court should retain the case, because any good-faith estimate over $50,000 satisfies the amount."],
    "A reasonable attorney's fee recoverable by contract is part of the matter in controversy. Ordinary costs are not. Sixty thousand dollars plus a good-faith $30,000 fee exceeds $75,000.",
    ["A fee promised by the contract is not the 'costs' the statute excludes.",
     "Either a contract or a fee-shifting statute can put fees into the amount.",
     "There is no $50,000 diversity line."]));

  bank.push(one(5, 0,
    "A citizen of Ohio sues two defendants over one car crash, seeking $200,000 on state-law claims. One defendant is a citizen of Pennsylvania. The other is a citizen of Ohio. Nobody disputes the amount.",
    "The court should dismiss as the case is pleaded, because the Ohio defendant shares the plaintiff's citizenship.",
    ["The court should retain the case, because the Pennsylvania defendant supplies the diversity the statute needs.",
     "The court should retain the case, because co-defendants are tested one at a time and only one needs to be diverse.",
     "The court should dismiss, because a car-crash claim cannot be brought under the diversity statute."],
    "Strawbridge v. Curtiss requires complete diversity: every plaintiff must be a citizen of a different state from every defendant. One non-diverse defendant defeats ordinary diversity.",
    ["One diverse defendant does not cure a non-diverse co-defendant.",
     "Ordinary diversity is not satisfied defendant by defendant.",
     "Tort claims are proper diversity cases when citizenship and amount are both met."]));

  bank.push(one(6, 1,
    "Two citizens of Maine sue a citizen of Vermont in federal court for $120,000 on a state-law claim. The defendant argues the plaintiffs are not diverse from each other, so jurisdiction fails.",
    "The court should retain the case, because complete diversity looks across the case, not between people on the same side.",
    ["The court should dismiss, because Strawbridge requires every party to be a citizen of a different state from every other party.",
     "The court should dismiss, because co-plaintiffs must be diverse from each other before their claims can be joined.",
     "The court should retain the case, because the amount is high enough to excuse any citizenship problem."],
    "Co-plaintiffs may share a citizenship. What matters is that each plaintiff is diverse from each defendant. Maine versus Vermont, with more than $75,000 in controversy, is enough.",
    ["Strawbridge does not require diversity among co-plaintiffs.",
     "Joinder does not add a same-side diversity requirement.",
     "A large amount does not repair a real citizenship defect, and there is no such defect here."]));

  bank.push(one(7, 2,
    "A citizen of Illinois sues an Illinois neighbor and an Indiana driver in an ordinary damages action for $150,000. It is not an interpleader and not a class action. The plaintiff says minimal diversity should be enough because some special statutes use that test.",
    "The court should dismiss, because this ordinary action still requires every plaintiff to be diverse from every defendant.",
    ["The court should retain the case, because any suit in federal court is judged by minimal diversity.",
     "The court should retain the case, because the Indiana driver is diverse and the amount is sufficient.",
     "The court should dismiss, because state-law damages claims are excluded from section 1332 entirely."],
    "Minimal diversity is a special statutory test, used in settings such as statutory interpleader. It is not the test for an ordinary diversity action under section 1332(a).",
    ["Ordinary diversity actions are not judged by the special minimal-diversity statutes.",
     "One diverse defendant does not carry a non-diverse co-defendant in an ordinary action.",
     "State-law damages claims are the usual business of diversity jurisdiction."]));

  bank.push(one(8, 3,
    "For ten years a woman was a citizen of Florida. Two weeks before she filed suit she moved to Georgia, rented an apartment, registered to vote there, and intended to remain in Georgia indefinitely. She sues a citizen of Florida for $100,000 on a state-law claim.",
    "She is a citizen of Georgia, because she was present there at filing with the intent to remain indefinitely.",
    ["She is a citizen of Florida, because a new domicile requires a full year of residence.",
     "She is a citizen of both states, because she has not yet surrendered her old driver's license.",
     "She is a citizen of Florida, because a move made with the lawsuit in mind is ignored."],
    "A natural person's citizenship is her domicile: physical presence plus intent to remain indefinitely, measured when the complaint is filed. No waiting period applies, and a genuine new domicile counts even if litigation motivated the move.",
    ["There is no one-year waiting period.",
     "A person has one domicile. A leftover license is evidence, not a second citizenship.",
     "A real change of domicile made before filing is effective. Motive alone does not preserve the old domicile."]));

  bank.push(one(9, 0,
    "A student grew up in Oregon, moved to Colorado for a three-year degree, and lives in campus housing. She tells the court she will return to Oregon when she graduates and has not taken a job or lease meant to last. She sues a citizen of Colorado for $90,000.",
    "She remains a citizen of Oregon, so the Colorado defendant is diverse and the case may proceed.",
    ["She is a citizen of Colorado, because presence in campus housing is enough to change domicile.",
     "She is a citizen of both states until graduation, which defeats diversity.",
     "She is a citizen of Colorado, because a student adopts the school's state for diversity purposes."],
    "Residence for school, without the intent to remain indefinitely, does not replace an existing domicile. She is still an Oregon citizen, and Oregon versus Colorado satisfies complete diversity.",
    ["Presence without the intent to remain does not create a new domicile.",
     "She does not hold two domiciles at once.",
     "There is no special school-state rule. Intent to return home keeps the old domicile."]));

  bank.push(one(10, 1,
    "A consultant owns houses in Arizona and Montana and spends months in each. She is registered to vote only in Arizona, files state taxes as an Arizona resident, and states she intends to make Arizona her permanent home. A citizen of Montana sues her, and she challenges diversity.",
    "She is a citizen of Arizona only, so diversity with the Montana plaintiff exists.",
    ["She is a citizen of both states, because she keeps a house and a residence in each one.",
     "She is a citizen of Montana, because sharing a vacation home assigns her the plaintiff's state.",
     "She is a citizen of whichever state the court finds more convenient for trial."],
    "Domicile is the one state of presence plus intent to remain. Extra houses do not create extra citizenships, and convenience is not the test.",
    ["Owning property in a second state does not create a second domicile.",
     "A shared vacation pattern does not assign her the plaintiff's citizenship.",
     "Forum convenience is a venue concern, not the definition of citizenship."]));

  bank.push(one(11, 2,
    "On the day she filed, a plaintiff was a citizen of Nevada and the defendant was a citizen of California. The demand exceeds $75,000. A month later the plaintiff moved to California and now shares the defendant's citizenship. The defendant moves to dismiss.",
    "The court should retain the case, because citizenship is measured when the complaint is filed.",
    ["The court should dismiss, because the parties became co-citizens before any judgment.",
     "The court should dismiss, because diversity must still exist on the first day of trial.",
     "The court should retain the case, because a post-filing move relates back and rewrites the filing-day citizenships."],
    "Diversity is tested at filing. A later change in a party's citizenship neither creates jurisdiction that was missing nor destroys jurisdiction that had attached.",
    ["A later shared citizenship does not undo jurisdiction that attached at filing.",
     "The statute does not retest citizenship on the first day of trial.",
     "Later events do not rewrite the citizenships that existed at filing."]));

  bank.push(one(12, 3,
    "When the complaint was filed, plaintiff and defendant were both citizens of Iowa. The demand was $100,000 on a state-law claim. A week later the plaintiff moved to Nebraska, intending to stay, and argued that the move cured diversity.",
    "The court should dismiss, because the parties were not diverse on the day the case was filed.",
    ["The court should retain the case, because diversity at any time before trial is enough.",
     "The court should retain the case, because a plaintiff may cure citizenship until the answer is due.",
     "The court should dismiss, because a plaintiff is forbidden to change domicile during a lawsuit."],
    "Jurisdiction that is missing at filing is not created by a later move. Grupo Dataflux treats a post-filing change of citizenship as irrelevant to the defect.",
    ["Diversity does not get a second measuring date before trial.",
     "The answer deadline is not a cure period for a missing citizenship difference.",
     "The problem is the filing-day snapshot, not a ban on moving."]));

  bank.push(one(13, 0,
    "A Florida plaintiff sued a Georgia defendant and a Florida defendant for $200,000. Before trial, the court dropped the Florida defendant under Rule 21 as a dispensable party. The claim against the Georgia defendant met the amount at filing, and those two were diverse then.",
    "The case against the Georgia defendant may proceed, because dropping the dispensable spoiler before judgment cured the defect.",
    ["The case should be dismissed, because a citizenship defect at filing can never be repaired.",
     "The case should be dismissed, because Rule 21 cannot be used to protect subject-matter jurisdiction.",
     "The case may proceed only if the Florida defendant consents on the record to being dropped."],
    "A court may drop a dispensable non-diverse party to preserve complete diversity, and a cure accomplished before judgment saves the case. That is different from a party quietly changing her own citizenship after filing.",
    ["Dismissing the spoiler is a recognized cure. Changing one's own citizenship after filing is not.",
     "Rule 21 is one of the tools used to drop a dispensable party and save jurisdiction.",
     "The cure does not depend on the dropped party's consent."]));

  bank.push(one(14, 1,
    "A retailer is incorporated in Delaware. Its high-level officers direct and coordinate the company from a small office in Boise, Idaho. About 95 percent of its stores and sales are in California. A citizen of California sues it for $1 million on a state-law claim.",
    "Diversity exists, because the company is a citizen of Delaware and Idaho, not of California.",
    ["Diversity fails, because the state with the most stores is the principal place of business.",
     "Diversity fails, because a corporation is a citizen of every state where it makes sales.",
     "Diversity exists only as to Delaware, because the nerve-center test replaced the state of incorporation."],
    "Under Hertz, the principal place of business is the nerve center where officers direct, control, and coordinate the company. The company is a citizen of Delaware and Idaho. The California plaintiff is diverse from both.",
    ["Store count and sales volume are not the nerve-center test.",
     "A corporation is not a citizen of every state where it sells.",
     "Incorporation and the nerve center are both counted. Neither replaced the other."]));

  bank.push(one(15, 2,
    "A corporation is incorporated under the laws of both New York and Delaware. Its officers direct the company from Texas. A citizen of New York sues it for $500,000 on a state-law claim.",
    "Diversity fails, because the corporation is a citizen of New York, Delaware, and Texas.",
    ["Diversity exists, because a corporation may pick one state of incorporation for the lawsuit.",
     "Diversity exists, because only the nerve-center state counts once operations span several states.",
     "Diversity fails, because any corporation with two charters is outside section 1332."],
    "A corporation is a citizen of every state by which it has been incorporated and of the one state of its nerve center. Sharing New York with the plaintiff defeats complete diversity.",
    ["The corporation does not choose a single incorporation state for citizenship.",
     "The nerve center is added to the incorporation states. It does not erase them.",
     "Dual incorporation is common and is handled inside section 1332, not by excluding the company."]));

  bank.push(one(16, 3,
    "A corporation is incorporated only in Delaware and has no office there. Its officers direct and coordinate the business from Georgia. A citizen of Georgia sues it for $250,000 on a state-law claim.",
    "Diversity fails, because the corporation is a citizen of Georgia as well as Delaware.",
    ["Diversity exists, because a corporation with no office in its chartering state is a citizen only of that state.",
     "Diversity exists, because the plaintiff would have to sue where the charter was filed.",
     "Diversity fails, because a corporation without an office in its chartering state has no citizenship at all."],
    "The nerve center in Georgia makes the corporation a Georgia citizen even though it was not incorporated there. The Georgia plaintiff is not diverse from it.",
    ["Lack of a Delaware office does not erase the Georgia nerve center.",
     "The place of suit is not what decides citizenship.",
     "The company has ordinary dual citizenship: Delaware and Georgia."]));

  bank.push(one(17, 0,
    "A New Mexico citizen sues a Texas limited liability company for $500,000 on a state-law claim. The company's members are citizens of Texas, Oklahoma, and New Mexico. It was formed in Texas.",
    "The court should dismiss, because the company takes each member's citizenship, including New Mexico.",
    ["The court should retain the case, because a limited liability company is a citizen only of the state where it was formed.",
     "The court should retain the case, because only the managing member's citizenship is imputed to the company.",
     "The court should dismiss, because unincorporated companies cannot sue or be sued in federal court."],
    "An LLC is not a corporation for section 1332. It is a citizen of every state of which any member is a citizen. The New Mexico member defeats complete diversity.",
    ["Formation state is the corporation test, not the LLC test.",
     "Every member counts, not just the managing member.",
     "LLCs can be sued in federal court. This one fails the citizenship test."]));

  bank.push(one(18, 1,
    "A citizen of Colorado sues a limited partnership for $300,000. The only general partner is a citizen of Nevada. The limited partners are citizens of Utah and Colorado. The plaintiff says limited partners do not count.",
    "The court should dismiss, because every partner's citizenship counts, including each limited partner.",
    ["The court should retain the case, because only the general partner's citizenship is imputed to the partnership.",
     "The court should retain the case, because a limited partnership is a citizen of the state whose law created it.",
     "The court should dismiss, because partnerships are treated as citizens of every state in the country."],
    "Carden v. Arkoma holds that a limited partnership takes the citizenship of each of its partners, general and limited. The Colorado limited partner defeats diversity.",
    ["Limited partners are not ignored.",
     "A partnership does not use the corporation's chartering-state test.",
     "It takes the citizenships of its actual partners, not of every state."]));

  bank.push(one(19, 2,
    "A citizen of Japan, domiciled in Tokyo and not a permanent resident of the United States, sues a citizen of California for $300,000 on a state-law fraud claim. The defendant moves to dismiss for lack of subject-matter jurisdiction.",
    "The court should retain the case, because the suit is between a citizen of a state and a citizen of a foreign state.",
    ["The court should dismiss, because diversity reaches only suits between citizens of different American states.",
     "The court should dismiss, because a foreign plaintiff may sue in federal court only on a federal claim.",
     "The court should retain the case, because any lawsuit with a foreign party exceeds the jurisdictional amount automatically."],
    "Section 1332(a)(2) covers a suit between a citizen of a State and a citizen of a foreign state, if the amount exceeds $75,000. This plaintiff is a foreign citizen, not a permanent resident sharing the defendant's state.",
    ["Alienage jurisdiction is part of the diversity statute, not a federal-question requirement.",
     "A foreign citizen may sue a state citizen on a state-law claim when alienage jurisdiction is present.",
     "A foreign party does not satisfy the amount requirement by itself. Here the pleaded amount does."]));

  bank.push(one(20, 3,
    "Two citizens of Brazil, both domiciled in São Paulo, sue each other in the federal court in Florida. The dispute is a $2 million contract signed in Miami, and the money sits in a Florida bank.",
    "The court lacks subject-matter jurisdiction, because the statute does not cover a suit between two foreign citizens.",
    ["The court has jurisdiction, because the amount is large and the contract has strong Florida contacts.",
     "The court has jurisdiction, because section 1332(a)(2) covers any case in which one side is foreign.",
     "The court lacks jurisdiction only if the defendant raises the point within thirty days after service."],
    "Alienage jurisdiction requires a citizen of a State on one side. Foreign citizens on both sides, with no American state citizen in the case, are outside section 1332. Miami contacts go to other doctrines, not this one.",
    ["Contacts and a large amount do not replace the citizenship alignment the statute requires.",
     "One foreign side is not enough when the other side is foreign too and no state citizen is present.",
     "A true absence of subject-matter jurisdiction is not limited to a thirty-day objection."]));

  bank.push(one(21, 0,
    "A United States citizen left Ohio fifteen years ago, lives in France with the intent to stay, and is not a citizen of any foreign country. She sues a citizen of New York for $400,000 on a state-law claim.",
    "The court should dismiss, because she is not a citizen of any state and not a citizen of a foreign state.",
    ["The court should retain the case, because she remains a citizen of Ohio until she becomes a French citizen.",
     "The court should retain the case, because a United States citizen abroad is treated as a foreign citizen.",
     "The court should dismiss, because Americans who live abroad may not file civil suits in federal court."],
    "Section 1332 requires a citizen of a State, or a recognized foreign-citizen alignment. A United States citizen domiciled abroad fits neither side, so she cannot sue in diversity.",
    ["She lost her Ohio domicile when she made France her home, and she did not become a foreign citizen.",
     "United States citizenship alone does not make her a citizen of a foreign state.",
     "The bar is this citizenship gap, not a general ban on suits by Americans who live abroad."]));

  bank.push(one(22, 1,
    "A citizen of New York sues a citizen of France for $250,000 on a state-law claim. The French citizen is a lawful permanent resident domiciled in New York. The defendant moves to dismiss.",
    "The court should dismiss, because alienage jurisdiction does not cover this same-state pairing.",
    ["The court should retain the case, because every suit between a state citizen and a foreign citizen qualifies.",
     "The court should retain the case, because a permanent resident is a citizen of the state where the green card was issued.",
     "The court should dismiss, because permanent residents cannot be sued in federal court at all."],
    "Section 1332(a)(2) withholds jurisdiction over a suit between a citizen of a State and a foreign citizen who is a lawful permanent resident domiciled in that same State.",
    ["The same-state permanent-resident limit is written into the alienage grant.",
     "The resident's domicile is New York. The statute does not use the office that issued the card.",
     "Permanent residents can be parties. This pairing is the one the statute carves out."]));

  bank.push(one(23, 2,
    "A citizen of California sues a citizen of France for $250,000 on a state-law claim. The French citizen is a lawful permanent resident domiciled in Illinois. The defendant argues the permanent-resident limit bars the case.",
    "The court should retain the case, because the permanent resident is not domiciled in the plaintiff's state.",
    ["The court should dismiss, because a permanent resident can never face a state citizen in diversity.",
     "The court should dismiss, because a permanent resident is a citizen only of Illinois for every federal case.",
     "The court should retain the case, because the permanent-resident limit applies only to claims under $75,000."],
    "The carve-out in section 1332(a)(2) applies when the foreign citizen is a permanent resident domiciled in the same state as the opposing state citizen. Illinois is not California, so alienage jurisdiction remains.",
    ["The limit is same-state, not a ban on every permanent resident.",
     "He is a foreign citizen domiciled in Illinois. He is not converted into an Illinois citizen for the plaintiff's side of the test.",
     "The carve-out is about domicile, not about the amount in controversy."]));

  bank.push(one(24, 3,
    "A citizen of New York and a citizen of France sue a citizen of Texas and a citizen of Germany for $400,000 on one state-law claim. The New Yorker is diverse from the Texan. No one is a permanent resident.",
    "The court has jurisdiction, because diverse state citizens are present and the foreign parties are additional.",
    ["The court lacks jurisdiction, because foreign citizens appear on both sides of the case.",
     "The court lacks jurisdiction, because a foreign party is proper only when no state citizen is in the suit.",
     "The court has jurisdiction only if each foreign party also satisfies a separate $75,000 claim."],
    "Section 1332(a)(3) allows an action between citizens of different states in which foreign citizens are additional parties. Complete diversity among the state citizens is satisfied here.",
    ["Foreign citizens on both sides do not defeat subsection (a)(3) when diverse state citizens anchor both sides.",
     "Subsection (a)(3) is about additional foreign parties, not about a case with no state citizen.",
     "The amount is tested for the action. Each foreign party does not need a separate claim over the line."]));

  bank.push(one(25, 0,
    "An executor who is a citizen of Virginia sues a citizen of North Carolina for $200,000. The claim belongs to an estate. The decedent was a citizen of North Carolina when she died. The executor says his own Virginia citizenship creates diversity.",
    "The court should dismiss, because the executor is deemed a citizen of the decedent's state.",
    ["The court should retain the case, because a representative sues on his own domicile.",
     "The court should retain the case, because estate claims use the law firm's state, not the family's.",
     "The court should dismiss, because federal courts cannot hear any claim belonging to an estate."],
    "Section 1332(c)(2) deems the legal representative of an estate to be a citizen of the same state as the decedent. Virginia does not supply diversity against a North Carolina defendant.",
    ["The representative's own domicile is not the citizenship that counts.",
     "Counsel's office is irrelevant to this citizenship rule.",
     "Estate claims can be heard in diversity. This one fails because the deemed citizenships match."]));

  bank.push(one(26, 1,
    "A guardian who is a citizen of Washington sues a citizen of Oregon for $150,000 on behalf of a minor. The minor lives in Oregon with the intent to remain there. The guardian argues that her Washington citizenship is what counts.",
    "The court should dismiss, because the minor's Oregon citizenship is imputed to the guardian.",
    ["The court should retain the case, because a guardian always sues as a citizen of her own state.",
     "The court should retain the case, because a minor has no domicile until age eighteen.",
     "The court should dismiss, because minors cannot be the real parties in a diversity case."],
    "Section 1332(c)(2) deems the representative of an infant to be a citizen of the infant's state. The minor is an Oregon citizen, so the Oregon defendant is not diverse.",
    ["The guardian's own state is not the measure.",
     "A minor can have a domicile. Here the facts give the minor an Oregon domicile.",
     "Minors' claims can proceed through a representative. The citizenship rule is what fails."]));

  bank.push(one(27, 2,
    "An Alabama plaintiff brings a direct action against an insurer and does not join the insured. The insurer is incorporated in Connecticut, where its officers also direct the company. The insured is a citizen of Alabama. The claim exceeds $75,000.",
    "The court should dismiss, because the insurer is also deemed a citizen of the insured's state.",
    ["The court should retain the case, because an insurer's citizenship is only its chartering state and its nerve center.",
     "The court should retain the case, because the insured's citizenship matters only when the insured is a named defendant.",
     "The court should dismiss, because direct actions against insurers are excluded from federal court."],
    "In a direct action against an insurer, if the insured is not joined as a defendant, section 1332(c)(1) also deems the insurer a citizen of the insured's state. That adds Alabama and defeats diversity.",
    ["The direct-action proviso adds the insured's state on these facts.",
     "The proviso does its work precisely when the insured is not joined.",
     "Direct actions are not banned. The deeming rule is what changes the citizenships."]));

  bank.push(one(28, 3,
    "A Mississippi plaintiff sues an insurer and also joins the insured as a defendant. The insurer is a Connecticut corporation with its nerve center in Connecticut. The insured is a citizen of Georgia. The claim exceeds $75,000 and arises under state law.",
    "Diversity exists, because the insurer keeps its Connecticut citizenship when the insured has been joined.",
    ["Diversity fails, because a direct-action insurer is deemed a citizen of every defendant's state.",
     "Diversity fails, because joining the insured automatically gives the insurer the plaintiff's citizenship.",
     "Diversity exists only if the insured agrees that the insurer's citizenship will be ignored."],
    "The deeming proviso applies to a direct action in which the insured is not joined as a party defendant. The insured is joined here, so the insurer remains a Connecticut citizen. Mississippi versus Connecticut and Georgia is complete diversity.",
    ["The proviso does not add every defendant's state once the insured is a party.",
     "Joining the insured does not assign the plaintiff's citizenship to the insurer.",
     "Party consent does not decide citizenship."]));

  bank.push(one(29, 0,
    "Two citizens of Kentucky litigated a $40,000 state-law claim in federal court for a year. Both sides filed a stipulation that the court had subject-matter jurisdiction. No federal question is pleaded. A visiting judge notices the problem.",
    "The court should dismiss on its own motion, because the parties cannot confer this jurisdiction by agreement.",
    ["The court should keep the case, because a written stipulation waives defects in subject-matter jurisdiction.",
     "The court should keep the case, because a $40,000 state claim between co-citizens is a proper diversity suit.",
     "The court should dismiss only if the defendant objects before the first case-management order."],
    "Subject-matter jurisdiction cannot be created by consent, and the court must raise the defect itself. Co-citizens and a $40,000 demand satisfy neither half of diversity.",
    ["A stipulation does not waive or create subject-matter jurisdiction.",
     "The parties share a state and the amount does not exceed $75,000.",
     "There is no case-management deadline that cuts off this defect."]));

  bank.push(one(30, 1,
    "Two citizens of New York sign a contract choosing the Southern District of New York as the forum for any dispute. One sues the other there for $20,000 on that contract. No federal question appears in the complaint.",
    "The court should dismiss, because a forum clause does not create subject-matter jurisdiction.",
    ["The court should retain the case, because a freely negotiated federal forum clause is enough.",
     "The court should retain the case, because New Yorkers may always choose a federal courthouse for a contract.",
     "The court should dismiss, because forum clauses are unenforceable in every civil case."],
    "Parties may consent to personal jurisdiction or venue in ways the statutes allow. They cannot consent to subject-matter jurisdiction the district court does not have.",
    ["A forum clause cannot supply diversity or a federal question.",
     "Shared citizenship and a $20,000 demand are fatal, and the clause does not change that.",
     "The dismissal is about power, not about a rule that every forum clause is void."]));

  bank.push(one(31, 2,
    "A diverse plaintiff pleaded a state-law claim for $120,000 in good faith. The jury awarded $40,000. The defendant then argued that the small verdict proved the court never had jurisdiction.",
    "The argument fails, because a good-faith demand is tested at filing and a later small verdict does not undo it.",
    ["The argument succeeds, because the recovery, not the demand, is the amount in controversy.",
     "The argument succeeds, because any verdict under $75,000 requires dismissal and a new filing in state court.",
     "The argument fails only if the plaintiff posts a bond for the difference between $120,000 and the verdict."],
    "St. Paul Mercury tests the amount at filing. A good-faith claim controls unless the law makes it certain the threshold cannot be reached. A disappointing verdict is not that certainty.",
    ["The later recovery is not the jurisdictional amount.",
     "A verdict under the line does not require dismissal when the filing-day claim was legally open.",
     "No bond is part of the amount test."]));

  bank.push(one(32, 3,
    "State law caps all recovery on this kind of claim at $50,000 and forbids punitive damages. The cap is clear. A diverse plaintiff nonetheless demands $500,000. The defendant moves to dismiss for lack of the jurisdictional amount.",
    "The court should dismiss, because the law makes it certain the claim cannot exceed $75,000.",
    ["The court should retain the case, because a plaintiff's dollar demand controls even when the law forbids it.",
     "The court should retain the case, because amount defects can be raised only after the verdict.",
     "The court should dismiss, because punitive damages are never part of a diversity demand."],
    "The legal-certainty test defeats a demand when the law itself shows the plaintiff cannot recover more than $75,000. A $50,000 cap with no punitive damages is that showing.",
    ["Good faith does not override a legal cap that makes the threshold impossible.",
     "The amount can be challenged at the outset. The parties need not wait for a verdict.",
     "The dismissal rests on the cap, not on a rule that punitive damages are always ignored."]));

  bank.push(one(33, 0,
    "State law allows punitive damages for this tort. A diverse plaintiff's compensatory loss is $40,000, and she pleads $100,000 in punitive damages. Nothing in the record shows that figure was picked in bad faith or is legally unavailable.",
    "The court should retain the case, because a good-faith punitive demand counts toward the amount.",
    ["The court should dismiss, because punitive damages are excluded like interest and costs.",
     "The court should dismiss, because compensatory damages alone decide the jurisdictional amount.",
     "The court should retain the case, because any punitive demand, even a forbidden one, is accepted at face value."],
    "Punitive damages count when state law allows them and the demand is in good faith. Forty thousand plus a legally available $100,000 punitive demand exceeds $75,000.",
    ["Punitive damages are not the interest and costs the statute excludes.",
     "The amount includes legally available punitive damages, not just compensatory loss.",
     "A demand the law forbids would fail legal certainty. This demand is allowed."]));

  bank.push(one(34, 1,
    "One plaintiff sues one defendant for $40,000 on a contract and $50,000 on an unrelated tort. The parties are completely diverse. The defendant says the claims must be judged separately and both fall short.",
    "The court should retain both claims, because one plaintiff may add her claims against one defendant.",
    ["The court should dismiss both claims, because unrelated claims can never be added together.",
     "The court should dismiss the tort and keep the contract, because only the first claim counts.",
     "The court should retain both claims, because any two claims in one complaint are treated as jointly owned."],
    "A single plaintiff may aggregate every claim she has against a single defendant, related or not. Forty thousand plus fifty thousand exceeds $75,000.",
    ["Unrelated claims between the same pair may be aggregated.",
     "Aggregation does not keep one claim and discard the other when the sum clears the line.",
     "The claims are not jointly owned. They are added because one plaintiff asserts them against one defendant."]));

  bank.push(one(35, 2,
    "Two plaintiffs were hurt in the same crash and sue one diverse defendant. Each demands $40,000 for his own injuries. Neither claim exceeds $75,000. They ask to add the demands together.",
    "The court should dismiss both claims, because separate plaintiffs may not add their claims to reach $75,000.",
    ["The court should retain both claims, because the $80,000 combined demand exceeds the line.",
     "The court should retain both claims, because a shared accident lets co-plaintiffs pool any amounts.",
     "The court should dismiss only the second plaintiff, because the first to file may borrow the other's demand."],
    "Different plaintiffs generally cannot aggregate separate claims to satisfy the amount. Neither claim exceeds $75,000, so there is also no anchor claim for supplemental jurisdiction.",
    ["Adding the two demands is the aggregation the cases forbid.",
     "A common accident supports joinder. It does not let the plaintiffs pool amounts to clear the line.",
     "Filing order does not let one plaintiff borrow the other's number."]));

  bank.push(one(36, 3,
    "One plaintiff sues two defendants on separate state-law theories. She demands $50,000 from the first and $50,000 from the second. The defendants are not jointly liable, and each is diverse from her.",
    "The court should dismiss, because she cannot add claims against different defendants to reach $75,000.",
    ["The court should retain the case, because her total demand against the pair is $100,000.",
     "The court should retain the case, because separate defendants are treated as one for the amount.",
     "The court should dismiss only one defendant and assign the full $100,000 to the other."],
    "A plaintiff may not aggregate claims against separate defendants unless the defendants are jointly liable. Each $50,000 claim stands alone and falls short.",
    ["The sum of the two separate demands is not the jurisdictional amount.",
     "Separate defendants are not treated as one person for this purpose.",
     "The court does not reassign one defendant's demand to the other."]));

  bank.push(one(37, 0,
    "One plaintiff sues two defendants who are jointly and severally liable for the same $100,000 loss. Each defendant is diverse from the plaintiff. One defendant says only half the loss, $50,000, counts against him.",
    "The court should retain the case against both, because the full joint loss counts as to each of them.",
    ["The court should dismiss both, because a shared loss is divided before the amount is tested.",
     "The court should dismiss the defendant who made the argument and keep the silent one.",
     "The court should retain the case only against the defendant with the deeper pocket."],
    "When liability is joint and several, the plaintiff may sue each defendant for the whole loss. The amount in controversy is $100,000 as to each, which exceeds $75,000.",
    ["A joint-and-several loss is not split before the jurisdictional test.",
     "The objecting defendant's argument fails. Dismissal of him alone is not the consequence.",
     "Wealth is not the amount test."]));

  bank.push(one(38, 1,
    "Two diverse plaintiffs sue one diverse defendant for injuries from the same crash. The first demands $100,000. The second demands $20,000. Complete diversity is clear. The defendant says the smaller claim must be dismissed.",
    "Both claims may proceed, because the larger claim anchors supplemental jurisdiction over the smaller related claim.",
    ["The smaller claim must be dismissed, because every plaintiff needs an independent amount over $75,000.",
     "Both claims must be dismissed, because a short claim in the complaint spoils the larger one.",
     "The smaller claim may proceed only if the two plaintiffs agree to split one recovery."],
    "Exxon Mobil v. Allapattah allows supplemental jurisdiction over a related claim by another plaintiff that does not itself exceed $75,000, when at least one plaintiff meets the amount and complete diversity remains intact.",
    ["The old rule that each plaintiff needed the full amount does not bar this related claim.",
     "A short related claim does not destroy jurisdiction over a claim that meets the amount.",
     "Supplemental jurisdiction does not depend on the plaintiffs pooling one recovery."]));

  bank.push(one(39, 2,
    "A citizen of Michigan sues a citizen of Wisconsin for $100,000 and, in the same complaint, a citizen of Michigan for $100,000. The claims arise from one transaction. She says supplemental jurisdiction repairs the shared citizenship.",
    "The case as pleaded should be dismissed, because supplemental jurisdiction does not supply the missing complete diversity.",
    ["The case should stay, because a common transaction lets a non-diverse defendant ride along.",
     "The case should stay, because each demand exceeds $75,000 and amount is the only requirement.",
     "The non-diverse defendant should be realigned as a plaintiff even if he opposes the claim."],
    "Section 1367 does not create original jurisdiction over a case that lacks complete diversity. A plaintiff cannot use it to sue a non-diverse co-defendant.",
    ["A common transaction is not a substitute for complete diversity of the action.",
     "Amount does not erase a shared citizenship.",
     "Realingment follows real interests. Opposition to the claim is not a reason to move the defendant across the v."]));

  bank.push(one(40, 3,
    "A citizen of New York holds a $200,000 state-law claim against another New Yorker. She assigns ten percent of the recovery to a New Jersey relative, keeps the rest, and the relative files the suit alone in federal court.",
    "The court should dismiss, because the partial assignment was arranged to manufacture diversity.",
    ["The court should retain the case, because any assignment to a diverse person creates jurisdiction.",
     "The court should retain the case, because the relative is the only named plaintiff and his citizenship controls.",
     "The court should dismiss, because claims for money cannot be assigned before a federal filing."],
    "Section 1359 withholds jurisdiction when a party has been improperly or collusively made or joined to invoke it. Keeping ninety percent of the recovery while assigning a slice to a diverse relative is that device.",
    ["An assignment built to create diversity is not honored just because the assignee is diverse.",
     "Naming only the relative does not hide a collusive arrangement the statute reaches.",
     "Money claims can be assigned. This one fails because of the collusion, not because assignment is forbidden."]));

  bank.push(one(41, 0,
    "Before filing, a citizen of New York sells an entire $200,000 contract claim for cash to a citizen of New Jersey. The buyer will keep whatever is recovered. The seller keeps no share. The buyer then sues the original New York defendant in federal court.",
    "The court may hear the case, because a real and complete assignment made before filing can support diversity.",
    ["The court must dismiss, because an assignee is always deemed a citizen of the assignor's state.",
     "The court must dismiss, because section 1359 bars every assignment that happens to create diversity.",
     "The court may hear the case only if the assignor is joined as a nominal plaintiff."],
    "A bona fide absolute assignment, made before filing, lets the assignee sue on his own citizenship. Section 1359 targets collusive devices, not every sale of a claim that creates diversity.",
    ["An absolute assignee is not deemed to keep the assignor's citizenship.",
     "Section 1359 does not ban a genuine sale with no retained interest.",
     "The assignor need not be joined when she has parted with the whole claim."]));

  bank.push(one(42, 1,
    "A citizen of Delaware asks a federal court, in a case otherwise fitting diversity, to divorce her spouse and divide the marital home. She also alleges the spouse is a citizen of Pennsylvania and that the home is worth $400,000.",
    "The court lacks jurisdiction to enter the divorce, because that decree is outside the diversity grant.",
    ["The court has jurisdiction, because the spouses are diverse and the home exceeds $75,000.",
     "The court has jurisdiction, because marital property is ordinary personal property for diversity purposes.",
     "The court lacks jurisdiction over every dispute between spouses, including a later tort suit."],
    "The domestic-relations exception keeps federal courts from issuing divorce, alimony, or child-custody decrees. Diverse citizenship and a valuable home do not lift that limit.",
    ["Amount and citizenship do not authorize a divorce decree.",
     "Asking the court to divide assets as part of a divorce is still a domestic-relations decree.",
     "The exception does not bar every later dispute between former spouses. It bars this decree."]));

  bank.push(one(43, 2,
    "A citizen of Pennsylvania sues her spouse, a citizen of Ohio, for $100,000. The claim is a battery committed during the marriage. She does not ask for a divorce, support, or custody order.",
    "The court may hear the battery claim, because it is a tort case and not a domestic-relations decree.",
    ["The court must dismiss, because federal courts cannot hear any suit by one spouse against the other.",
     "The court must dismiss, because a tort during a marriage is treated as a request for alimony.",
     "The court may hear the claim only after a state court has entered a divorce."],
    "Ankenbrandt confines the domestic-relations exception to divorce, alimony, and custody decrees. A tort claim for battery stays within diversity when citizenship and amount are satisfied.",
    ["Suits between spouses are not automatically outside federal jurisdiction.",
     "A battery claim does not become an alimony request because the parties are married.",
     "A prior divorce is not a jurisdictional prerequisite for this tort."]));

  bank.push(one(44, 3,
    "A plaintiff asks a federal diversity court to annul a will and to direct a state probate court to distribute the estate's assets. The adverse party is diverse, and the estate exceeds $75,000.",
    "The court should dismiss, because it cannot annul the will or take over distribution of the estate.",
    ["The court should proceed, because diverse heirs and a large estate satisfy section 1332.",
     "The court should proceed, because a will contest is an ordinary contract suit about a writing.",
     "The court should dismiss only the distribution request and then probate the will itself."],
    "The probate exception covers probating a will and administering an estate, and it covers disposing of property in a probate court's custody. This complaint asks the federal court to do those things.",
    ["Citizenship and amount do not authorize a will contest of this kind.",
     "Annulment and distribution are not turned into a contract suit by the existence of a writing.",
     "The court does not keep a piece of the probate and do the rest itself."]));

  bank.push(one(45, 0,
    "A citizen of Texas sues a citizen of Louisiana for intentionally interfering with a gift a third person had promised her. She seeks tort damages of $2 million. She does not ask the court to probate a will or to seize assets held by a probate court.",
    "The court may hear the tort claim, because it does not ask the federal court to probate or administer an estate.",
    ["The court must dismiss, because any claim touching a gift is inside the probate exception.",
     "The court must dismiss, because interference with a promised gift can be tried only in the orphan's court.",
     "The court may hear the claim only if the promised gift was already delivered to her."],
    "Marshall v. Marshall holds that the probate exception does not bar a tort claim that leaves probate and estate administration to the state court. Damages for interference with a gift can proceed in diversity.",
    ["The exception is narrow. A gift, without a request to probate or administer, is not enough.",
     "There is no rule confining this tort to a specialized probate forum.",
     "Delivery of the gift is a merits question, not the jurisdictional test."]));

  bank.push(one(46, 1,
    "A landowner seeks only an injunction to stop a diverse neighbor from cutting timber on her land. She proves the standing timber is worth $90,000 to her and asks for no damages. The neighbor says an injunction has no jurisdictional amount.",
    "The court should retain the case, because the value of the timber she seeks to protect exceeds $75,000.",
    ["The court should dismiss, because an injunction is worth zero until a jury prices the harm.",
     "The court should dismiss, because equitable relief is outside diversity jurisdiction.",
     "The court should retain the case, because every request for an injunction is treated as exceeding $75,000."],
    "When the plaintiff seeks an injunction, the amount can be measured by the value of the object of the litigation. Ninety thousand dollars in timber meets the line. Equity is not excluded from diversity.",
    ["The amount does not wait for a damages verdict the plaintiff is not seeking.",
     "Injunction cases are heard in diversity when citizenship and value are shown.",
     "An injunction is not presumed to clear the line. The timber's value is what does it."]));

  bank.push(one(47, 2,
    "A diverse plaintiff sues for $70,000 in damages and for attorney's fees under a state statute that shifts fees to the prevailing plaintiff. She estimates the fee in good faith at $20,000. The defendant says fees are costs and must be ignored.",
    "The court should retain the case, because a statutory fee award counts and the total exceeds $75,000.",
    ["The court should dismiss, because every attorney's fee is excluded as a cost.",
     "The court should dismiss, because a fee counts only when a contract, not a statute, authorizes it.",
     "The court should retain the case, because the $70,000 damages figure already exceeds $75,000."],
    "Attorney's fees recoverable by statute are included in the amount in controversy. They are not the ordinary costs section 1332 excludes. Seventy thousand plus a good-faith $20,000 fee exceeds the line.",
    ["A statutory fee is different from excluded costs.",
     "A fee-shifting statute is a recognized basis for counting the fee. A contract is not the only basis.",
     "Seventy thousand dollars, standing alone, does not exceed $75,000."]));

  bank.push(one(48, 3,
    "A plaintiff's state-law complaint demands $60,000 from a diverse defendant. The defendant counterclaims for $100,000 on an unrelated state-law debt. The plaintiff says the counterclaim lifts her own claim over the jurisdictional line.",
    "The plaintiff's claim is still short, because the counterclaim does not supply her amount in controversy.",
    ["The plaintiff's claim now qualifies, because the two demands are added before the test is applied.",
     "The plaintiff's claim now qualifies, because any pleading over $75,000 in the file is enough.",
     "The plaintiff's claim is short only if the counterclaim is compulsory rather than permissive."],
    "The amount in controversy for the plaintiff's claim is measured by that claim. A defendant's counterclaim, whatever its size, does not fill the gap in a $60,000 demand.",
    ["The demands are not added to save the plaintiff's claim.",
     "A large pleading somewhere in the file does not rewrite the plaintiff's amount.",
     "Compulsory or permissive form does not let the counterclaim satisfy the plaintiff's line."]));

  bank.push(one(49, 0,
    "A citizen of Washington files an original complaint in the federal court in Oregon against a citizen of Oregon. The claim is a $100,000 state-law debt. The defendant says subject-matter jurisdiction fails because he is being sued at home.",
    "Subject-matter jurisdiction exists, because the parties are diverse and a home-state defendant does not bar an original filing.",
    ["Subject-matter jurisdiction fails, because a defendant cannot be sued in a federal court of his own state.",
     "Subject-matter jurisdiction fails, because original filings and removed cases use the same forum-citizen bar.",
     "Subject-matter jurisdiction exists only if the plaintiff is also a citizen of Oregon herself."],
    "Complete diversity and the amount are satisfied. The forum-defendant restriction limits removal. It does not deny the district court original diversity jurisdiction.",
    ["A home-state defendant may be sued originally in federal court when diversity exists.",
     "The removal restriction is not copied onto original jurisdiction.",
     "Diversity would fail if the plaintiff were an Oregon citizen. She is not."]));

  bank.push(one(50, 1,
    "In an ordinary damages class action that does not invoke the Class Action Fairness Act, the named plaintiff is a citizen of Maryland and the defendant is a citizen of Virginia. The named plaintiff's claim exceeds $75,000. Many absent class members are Virginia citizens.",
    "Diversity exists, because ordinary class citizenship looks to the named plaintiff, not the absent members.",
    ["Diversity fails, because any absent member who shares the defendant's state defeats the class.",
     "Diversity fails, because class actions use minimal diversity even when no special statute is invoked.",
     "Diversity exists only if every absent member files a separate claim over $75,000."],
    "For ordinary diversity, the named representative's citizenship is what counts. Absent members who share the defendant's state do not defeat that citizenship test.",
    ["Absent members' citizenships are not the Strawbridge set in this ordinary class.",
     "Minimal diversity is not the default just because the case is a class.",
     "Each absent member does not need a separate claim over the line for this citizenship question."]));

  bank.push(one(51, 2,
    "A corporation is incorporated in Delaware. Its officers direct and coordinate the company from Paris, France. A citizen of Ohio sues it for $1 million on a state-law claim. The company has no other charter and no American headquarters.",
    "Diversity exists, because the company is a citizen of Delaware and of France, and the plaintiff is a citizen of neither.",
    ["Diversity fails, because a foreign nerve center makes the company a citizen of every American state.",
     "Diversity fails, because a company directed from abroad cannot be sued under section 1332.",
     "Diversity exists only as to France, because a foreign headquarters erases the state of incorporation."],
    "A corporation is a citizen of its state of incorporation and of the foreign state of its nerve center. Ohio is diverse from both Delaware and France.",
    ["A foreign nerve center does not create citizenship in every American state.",
     "Section 1332 reaches a corporation with a foreign nerve center when a state citizen is on the other side.",
     "The French nerve center does not cancel the Delaware charter."]));

  bank.push(one(52, 3,
    "A woman lives in Utah and intends to stay there through this year. She has announced that she will move to Idaho next spring, but she has not gone. Today she sues a citizen of Idaho for $110,000 on a state-law claim.",
    "She is still a citizen of Utah, so diversity with the Idaho defendant exists.",
    ["She is already a citizen of Idaho, because a firm plan to move is a new domicile.",
     "She is a citizen of both states during the transition, which defeats diversity.",
     "She has no domicile until she either cancels the move or arrives in Idaho."],
    "Domicile changes when presence and intent to remain come together. A plan to move later does not abandon Utah while she still lives there and means to stay for now.",
    ["An announcement is not presence in the new state.",
     "The transition does not give her two domiciles.",
     "She keeps the Utah domicile she already has. A gap is not created by a future plan."]));

  bank.push(one(53, 0,
    "A diverse insurer seeks a declaration that it owes nothing on a policy. The insured has submitted a $120,000 claim, and the insurer names no other amount. The insured says a declaratory case has no damages and therefore no jurisdictional amount.",
    "The amount is met, because the value of the coverage dispute is the $120,000 claim.",
    ["The amount is not met, because a declaratory complaint pleads zero damages.",
     "The amount is not met, because only the insured, not the insurer, can put a number on a policy.",
     "The amount is met, because every declaratory judgment is treated as exceeding $75,000."],
    "In a declaratory action the amount is the value of the object of the litigation. A dispute over a $120,000 insurance claim meets the line.",
    ["The absence of a damages prayer does not make the dispute worth nothing.",
     "The insurer may invoke diversity and may rely on the value of the claim it asks the court to reject.",
     "Declaratory cases are not presumed to clear the line. This one's value does."]));

  bank.push(one(54, 1,
    "Both parties are citizens of the same state. The complaint is a $10,000 state-law claim with no federal question. The defendant answered, tried the case, and first argued subject-matter jurisdiction in the court of appeals.",
    "The defect is still open, because subject-matter jurisdiction cannot be waived by trying the case.",
    ["The defect was waived when the defendant filed an answer that omitted it.",
     "The defect was waived when the defendant failed to raise it before the jury was sworn.",
     "The defect can be raised on appeal only by the plaintiff, not by the defendant who stayed silent."],
    "Rule 12(h)(3) and the cases require the court to dismiss whenever subject-matter jurisdiction is absent, including when the point surfaces on appeal.",
    ["An answer does not waive this defect.",
     "Swearing the jury does not waive it either.",
     "Either side, and the court itself, may raise it. The defendant's silence does not forfeit the limit."]));

  bank.push(one(55, 2,
    "A citizen of Missouri sues two citizens of Kansas for $90,000 on a state-law claim. The defendants argue that complete diversity fails because they share a state with each other.",
    "The court should retain the case, because co-defendants are allowed to share a state.",
    ["The court should dismiss, because Strawbridge requires the defendants to be diverse from each other.",
     "The court should dismiss, because a plaintiff needs defendants from two different states.",
     "The court should retain the case, because the amount is high enough to ignore a same-side citizenship overlap."],
    "Complete diversity compares plaintiffs with defendants. Defendants may share Kansas. Missouri versus Kansas, above the amount, is enough.",
    ["Same-side citizenship does not violate Strawbridge.",
     "The statute does not require defendants from two states.",
     "Amount would not excuse a real cross-side overlap. There is none here."]));

  bank.push(one(56, 3,
    "The complaint pleads only a state-law negligence claim. The plaintiff and defendant are citizens of different states, and the demand exceeds $75,000. The defendant says diversity also requires a federal question on the face of the complaint.",
    "The court should retain the case, because diversity does not require a federal question.",
    ["The court should dismiss, because every federal case needs a federal question in the complaint.",
     "The court should dismiss, because negligence is federal law and was pleaded under the wrong label.",
     "The court should retain the case, because state-law labels are treated as federal questions in diversity."],
    "Section 1332 is an independent basis. A state-law claim is proper when citizenship and amount are satisfied. Section 1331 is a different door.",
    ["A federal question is not a second requirement for a diversity case.",
     "Negligence here is pleaded as state law, and it does not need to be federal law.",
     "Calling a state claim a federal question is the mistake. The case stands on diversity alone."]));

  bank.push(one(57, 0,
    "A diverse plaintiff demanded $200,000. A statute, clear at filing, made any recovery above $25,000 legally impossible and forbade every other form of relief. The jury nonetheless awarded $200,000. The defendant now challenges jurisdiction.",
    "The court lacked jurisdiction at filing, because the law made a recovery over $75,000 impossible.",
    ["Jurisdiction was proper, because the jury's award shows the amount was satisfied in fact.",
     "Jurisdiction was proper, because a plaintiff's demand controls even when a statute forbids the recovery.",
     "Jurisdiction attached when the verdict was entered, even if it was missing on the filing day."],
    "Legal certainty is judged from the law at filing. A hard cap of $25,000 means the amount could not exceed $75,000. A later verdict does not create jurisdiction that never attached.",
    ["The verdict cannot supply an amount the law made unavailable.",
     "Good-faith pleading does not override a clear legal impossibility.",
     "Jurisdiction is not born at the verdict."]));

  bank.push(one(58, 1,
    "One buyer sues one seller for $30,000 on a warranty claim from a spring shipment and $50,000 on a fraud claim from an unrelated winter shipment. The parties are diverse. The seller says different transactions cannot be added.",
    "The claims may be added, because one plaintiff may aggregate her claims against one defendant.",
    ["The warranty claim must be dismissed and the fraud claim must be dismissed, because each is under $75,000.",
     "Only claims from the same shipment may be added for the jurisdictional amount.",
     "The buyer must pick one claim and abandon the other before the amount is tested."],
    "Aggregation by one plaintiff against one defendant does not require a common transaction. Thirty thousand plus fifty thousand exceeds $75,000.",
    ["Each claim is short alone, but the sum is the test.",
     "A common shipment is not required for this aggregation.",
     "The buyer does not have to abandon a claim to have the sum counted."]));

  bank.push(one(59, 2,
    "A business trades as Harbor LLC. Its charter shows it was incorporated in Delaware, and its officers direct it from Ohio. A citizen of Ohio sues it for $175,000 on a state-law claim and treats it as an unincorporated company.",
    "Diversity fails, because the charter makes it a corporation and a citizen of Ohio as well as Delaware.",
    ["Diversity exists, because a trade name ending in LLC makes the company a citizen only of its members' states.",
     "Diversity exists, because a corporation is a citizen only of its nerve-center state.",
     "Diversity fails, because a company that uses two legal labels has no citizenship under section 1332."],
    "Citizenship follows the charter, not the trade name. This defendant is a corporation, so Delaware and the Ohio nerve center both count. The Ohio plaintiff is not diverse from it.",
    ["The letters LLC on a sign do not override an incorporated charter.",
     "Incorporation still counts alongside the nerve center.",
     "A corporation has the ordinary dual citizenship. The trade name does not erase it."]));

  bank.push(one(60, 3,
    "A limited liability company's only member is a corporation incorporated in Delaware with its nerve center in New York. A citizen of New York sues the company for $220,000 on a state-law claim.",
    "Diversity fails, because the company takes the member's New York citizenship as well as Delaware.",
    ["Diversity exists, because a company and its member are citizens of different places by definition.",
     "Diversity exists, because only the company's own formation state counts, not the member's nerve center.",
     "Diversity fails, because a one-member company is treated as a citizen of every state."],
    "An LLC takes the citizenship of each member. When the member is a corporation, that includes every state of incorporation and the nerve center. New York is among them.",
    ["The company and the member do not receive opposite citizenships by definition.",
     "The member's nerve center is imputed to the LLC. The formation state of the LLC is not the corporation test.",
     "The company takes this member's citizenships, not citizenship in every state."]));

  bank.push(one(61, 0,
    "At the time of a car crash, both drivers were citizens of Alabama. Before filing, the injured driver moved to Tennessee, rented a home, and intended to stay there indefinitely. She then sued the other driver, still a citizen of Alabama, for $95,000.",
    "Diversity exists, because her citizenship is judged at filing and she had become a Tennessean.",
    ["Diversity fails, because the parties' citizenships are frozen on the day of the crash.",
     "Diversity fails, because a move after the injury and before filing is presumed collusive.",
     "Diversity exists only if she also changed her citizenship before the crash."],
    "The filing day is the snapshot. A genuine new domicile acquired before filing counts. The crash date does not freeze citizenship.",
    ["The accident does not lock citizenship for a later lawsuit.",
     "A real pre-filing change is not presumed collusive. Collusion is a different problem, with facts this stem does not give.",
     "She did not need the new domicile before the crash. She needed it before filing."]));

  bank.push(one(62, 1,
    "A citizen of Arizona properly sued a citizen of Nevada for $180,000. After filing, she amended to add a second defendant who is also a citizen of Arizona, on a claim from the same transaction. She wants the case to continue as amended.",
    "Complete diversity is gone, because the added defendant shares the plaintiff's citizenship.",
    ["Complete diversity survives, because citizenship is frozen as of the original filing and later parties do not count.",
     "Complete diversity survives, because a related claim lets any new defendant ignore citizenship.",
     "Complete diversity is gone only if the new defendant was indispensable at the start."],
    "Adding a non-diverse defendant destroys complete diversity. The filing-day snapshot protects the original parties' later moves. It does not license adding a new non-diverse party.",
    ["New parties are tested when they enter. The original snapshot does not bless them.",
     "A related claim is not a passport around complete diversity.",
     "Indispensability matters when a court considers dropping a party. It does not save an amendment that adds a non-diverse defendant."]));

  bank.push(one(63, 2,
    "A diverse plaintiff demands $90,000 on an unpaid invoice, plus interest at the legal rate from the date of filing until judgment. The defendant says that mentioning interest takes the claim outside section 1332.",
    "The court should retain the case, because the $90,000 invoice already exceeds $75,000 and the extra interest is excluded.",
    ["The court should dismiss, because any request for interest makes the amount impossible to compute.",
     "The court should dismiss, because interest is subtracted from the invoice before the test.",
     "The court should retain the case, because interest from filing until judgment is added to the $90,000."],
    "Interest as such is excluded. It does not cancel a principal that already exceeds $75,000, and it is not piled on top for the test.",
    ["The amount is computable. The invoice is the matter in controversy.",
     "Exclusion is not subtraction from a principal that already qualifies.",
     "The statute tells the court not to add that interest."]));

  bank.push(one(64, 3,
    "A citizen of the District of Columbia sues a citizen of Maryland for $100,000 on a state-law claim. The defendant says the District is not a state, so diversity is impossible.",
    "The court has jurisdiction, because section 1332 treats the District as a state for this purpose.",
    ["The court lacks jurisdiction, because the District is a federal enclave and its residents have no state citizenship.",
     "The court lacks jurisdiction, because District residents may sue only on federal questions.",
     "The court has jurisdiction only if the Maryland citizen consents to treat the District as a state."],
    "Section 1332(e) defines States to include the District of Columbia. A District domiciliary may sue a Maryland citizen in diversity when the amount exceeds $75,000.",
    ["The statute supplies the state citizenship the defendant says is missing.",
     "District residents are not limited to federal-question cases.",
     "The defendant's consent is not what makes the definition apply."]));

  bank.push(one(65, 0,
    "A corporation is incorporated in Mexico. Its officers direct and coordinate the company from Arizona. A citizen of Arizona sues it for $300,000 on a state-law claim.",
    "Diversity fails, because the company is a citizen of Arizona as well as of Mexico.",
    ["Diversity exists, because a foreign corporation is a citizen only of its country of incorporation.",
     "Diversity exists, because an American nerve center replaces the foreign charter entirely.",
     "Diversity fails, because foreign corporations cannot be defendants in diversity at all."],
    "Section 1332(c) gives a corporation the citizenship of its place of incorporation and of its nerve center, including a foreign charter and an American headquarters. The Arizona plaintiff shares the nerve-center citizenship.",
    ["The foreign charter does not erase an American nerve center.",
     "The American nerve center does not erase the foreign charter. Both count, and Arizona is enough to defeat diversity.",
     "Foreign corporations can be diversity defendants. This one shares the plaintiff's state."]));

  bank.push(one(66, 1,
    "Spouses live apart. One is domiciled in Indiana and intends to remain there. The other is domiciled in Kentucky and intends to remain there. The Indiana spouse sues the Kentucky spouse for $100,000 on a promissory note signed during the marriage.",
    "Diversity exists, because each spouse keeps a separate domicile and these two differ.",
    ["Diversity fails, because spouses share one citizenship for as long as the marriage lasts.",
     "Diversity fails, because a note signed during the marriage can be sued on only in state court.",
     "Diversity exists only if a state court has already entered a legal separation."],
    "Marriage does not merge domiciles. Indiana versus Kentucky, with more than $75,000 in controversy on a contract claim, satisfies diversity.",
    ["Each spouse can have a separate domicile.",
     "A promissory note is an ordinary state-law claim, not a divorce decree.",
     "A legal separation is not a prerequisite to this contract suit."]));

  bank.push(one(67, 2,
    "A consultant divides the year evenly between Nevada and Oregon. She votes, pays income tax, holds a driver's license, and states her intent to remain only in Nevada. A citizen of Oregon sues her and argues she is a citizen of both states.",
    "She is a citizen of Nevada only, so diversity with the Oregon plaintiff exists.",
    ["She is a citizen of both states, because spending equal time creates a dual domicile.",
     "She is a citizen of Oregon, because a defendant takes the plaintiff's state when they share a season there.",
     "She is a citizen of whichever state would make this particular lawsuit fail."],
    "A person has one domicile. The cluster of civic ties and the stated intent place it in Nevada, even though she spends time in Oregon.",
    ["Equal time does not create two domiciles.",
     "Sharing a season with the plaintiff does not assign her the plaintiff's citizenship.",
     "Citizenship is not chosen by the result it would produce."]));

  bank.push(one(68, 3,
    "A citizen of Wisconsin sues a citizen of Wisconsin and a citizen of Minnesota for $160,000 in an ordinary damages action. It is not an interpleader. The plaintiff says the court may use the minimal-diversity test from the interpleader statute.",
    "The court should dismiss, because this ordinary action still needs complete diversity and does not have it.",
    ["The court should retain the case, because the interpleader test is available in every federal damages suit.",
     "The court should retain the case, because the Minnesota defendant and the amount are enough.",
     "The court should dismiss, because a plaintiff who mentions the wrong statute loses even a proper diversity case."],
    "Statutory interpleader has its own minimal-diversity grant. An ordinary damages complaint does not borrow it. The Wisconsin pair defeats section 1332(a).",
    ["The interpleader statute does not rewrite ordinary diversity.",
     "One diverse defendant does not carry a non-diverse co-defendant under section 1332(a).",
     "The dismissal is the citizenship defect, not a penalty for citing the wrong special statute."]));

  bank.push(one(69, 0,
    "A diverse plaintiff demands $150,000 for injuries a jury could legally award. The defendant files an affidavit saying the medical bills are about $10,000 and the claim is worth far less. Nothing shows the demand was made in bad faith or is legally impossible.",
    "The court should retain the case, because the plaintiff's good-faith demand controls over the defendant's lower estimate.",
    ["The court should dismiss, because the defendant's affidavit resets the amount in controversy.",
     "The court should dismiss, because medical bills are the only dollars that count toward the line.",
     "The court should retain the case, because a diverse plaintiff's demand is never open to any challenge."],
    "Unless it appears to a legal certainty that the claim is for $75,000 or less, the plaintiff's good-faith demand is the amount. A competing estimate does not replace it.",
    ["The affidavit is not a substitute for legal certainty.",
     "Pain, lost wages, and other legally available items can count. Bills are not the whole amount.",
     "The demand can be challenged for bad faith or legal impossibility. Neither is shown here."]));

  bank.push(one(70, 1,
    "A plaintiff sues an accounting firm organized as a limited liability partnership. One partner shares the plaintiff's citizenship. The others live in three different states. The firm says only the managing partner's citizenship should count, and that partner is diverse.",
    "The court should dismiss, because every partner's citizenship is imputed to the firm.",
    ["The court should retain the case, because a limited liability partnership uses only the managing partner's state.",
     "The court should retain the case, because the partnership letters make it a corporation of one state.",
     "The court should dismiss, because professional firms cannot be diversity defendants."],
    "A limited liability partnership remains an unincorporated entity for section 1332. Each partner's citizenship counts. One shared citizenship defeats complete diversity.",
    ["The managing partner is not a stand-in for the others.",
     "The firm was not incorporated, so the corporation test does not apply.",
     "Professional firms can be sued in diversity. This one fails the citizenship test."]));

  bank.push(one(71, 2,
    "Jurisdiction was proper at filing: the parties were diverse and the good-faith demand exceeded $75,000. Months later the plaintiff amended the complaint to seek only $50,000, expressly giving up the rest. The defendant says jurisdiction fell with the amendment.",
    "The court keeps jurisdiction, because a later cut in the demand does not undo a sufficient filing-day amount.",
    ["The court loses jurisdiction, because the live demand is now under the $75,000 line.",
     "The court loses jurisdiction, because a plaintiff who reduces a demand admits the original figure was a sham.",
     "The court keeps jurisdiction only if the defendant agrees to the reduced demand."],
    "Events after filing, including a voluntary reduction of the demand, do not destroy subject-matter jurisdiction that attached on a good-faith claim over the line.",
    ["The live demand is not retested as if the case were filed today.",
     "A reduction is not an admission that the original claim was a legal impossibility.",
     "The defendant's agreement is not required to keep jurisdiction that already attached."]));

  bank.push(one(72, 3,
    "A citizen of Pennsylvania sues a citizen of Pennsylvania and a citizen of Delaware for $140,000. She asks the court to hear the Delaware claim and simply ignore the non-diverse defendant, who remains a named party seeking to stay in the case.",
    "The court cannot keep the case as pleaded, because the non-diverse defendant is still a party.",
    ["The court can keep both defendants, because the claim against Delaware exceeds $75,000.",
     "The court can keep both defendants, because supplemental jurisdiction covers a non-diverse co-defendant.",
     "The court can keep the Delaware claim only, while the non-diverse defendant stays in the caption and still counts."],
    "Complete diversity is tested against the parties who are in the case. Leaving the non-diverse defendant in the caption means the action, as pleaded, does not qualify. Supplemental jurisdiction does not erase that defect.",
    ["The Delaware claim's amount does not cure the Pennsylvania pair.",
     "Supplemental jurisdiction is not a way to sue a non-diverse co-defendant.",
     "A named party counts. The caption is not a place to hide a citizenship."]));

  bank.push(one(73, 0,
    "A single plaintiff, not a class representative, sues a diverse defendant for $80,000 on a state-law claim. The defendant says jurisdiction fails because the Class Action Fairness Act's five-million-dollar figure is not met.",
    "The court should retain the case, because this individual action uses the ordinary line, which the demand exceeds.",
    ["The court should dismiss, because every diversity case now requires more than five million dollars.",
     "The court should dismiss, because an $80,000 claim is beneath even the ordinary line.",
     "The court should retain the case, because the five-million-dollar figure is a ceiling and this claim is safely under it."],
    "The Class Action Fairness Act's amount is a special rule for covered class actions. A single plaintiff's $80,000 claim is tested under section 1332(a), and it exceeds $75,000.",
    ["The five-million-dollar figure is not the ordinary diversity line.",
     "Eighty thousand dollars is over $75,000, not under it.",
     "That special figure is not a ceiling that individual claims must stay below."]));

  bank.push(one(74, 1,
    "A citizen of Alaska sues a citizen of Hawaii for $95,000 on a state-law contract claim. The defendant says diversity applies only between citizens of the contiguous states.",
    "The court has jurisdiction, because Alaska and Hawaii count and these parties are diverse.",
    ["The court lacks jurisdiction, because Alaska and Hawaii are outside the diversity statute.",
     "The court lacks jurisdiction, because the parties must live in different federal circuits.",
     "The court has jurisdiction only if the claim also presents a federal question."],
    "Alaska and Hawaii are states for section 1332. Citizens of different states, with more than $75,000 in controversy, may sue in diversity without a federal question.",
    ["The statute does not exclude those two states.",
     "Circuit geography is not the diversity test.",
     "A federal question is not required on top of diversity."]));

  bank.push(one(75, 2,
    "A citizen sues an unincorporated nonprofit association for $130,000. Members of the association are citizens of several states, including the plaintiff's state. The association says it should be treated like a corporation and judged only by its headquarters, which is elsewhere.",
    "The court should dismiss, because the association takes every member's citizenship, including the plaintiff's state.",
    ["The court should retain the case, because an association is a citizen only of the state of its headquarters.",
     "The court should retain the case, because nonprofit status makes citizenship follow the state of registration alone.",
     "The court should dismiss, because nonprofit associations are never diverse from anyone."],
    "An unincorporated association is a citizen of each member's state, not of a single headquarters. A member who shares the plaintiff's citizenship defeats complete diversity.",
    ["The headquarters test is the corporate nerve-center rule, and this defendant is not a corporation.",
     "Registration state does not replace member citizenship.",
     "Associations can be diverse from a plaintiff who shares no member's state. This plaintiff does."]));

  bank.push(one(76, 3,
    "On the filing day the plaintiff was a citizen of Iowa and the defendant was a citizen of Nebraska. The demand exceeds $75,000. Before the plaintiff served the summons, the defendant moved to Iowa and intends to stay. The defendant says citizenship is tested at service.",
    "Diversity exists, because the parties were diverse when the complaint was filed.",
    ["Diversity fails, because the parties share a state as of service.",
     "Diversity fails, because an unserved defendant can still change the filing-day snapshot.",
     "Diversity exists only if the plaintiff serves the summons within the defendant's old state."],
    "The citizenship snapshot is the filing of the complaint, not service. The defendant's later move to Iowa does not destroy diversity that had attached.",
    ["Service is not the measuring date.",
     "A later move does not reopen the filing-day citizenships.",
     "The place of service is not a condition of this jurisdiction."]));

  bank.push(one(77, 0,
    "Two citizens of Iowa sue a citizen of Nebraska for $200,000 on a state-law claim. The defendant argues Strawbridge fails because the plaintiffs are not diverse from each other.",
    "The court should retain the case, because the plaintiffs need not be diverse from each other.",
    ["The court should dismiss, because every person in the caption must have a different citizenship.",
     "The court should dismiss, because two plaintiffs from one state count as citizens of the defendant's state.",
     "The court should retain the case, because a $200,000 demand cures same-side citizenship."],
    "Strawbridge requires each plaintiff to be diverse from each defendant. It does not require co-plaintiffs to be diverse from each other. Iowa versus Nebraska is enough.",
    ["Same-side parties may share a state.",
     "Sharing Iowa does not assign the plaintiffs the defendant's Nebraska citizenship.",
     "The amount is already sufficient. It is not being used to paper over a cross-side defect."]));

  bank.push(one(78, 1,
    "A corporation is incorporated in Delaware. Its officers direct and coordinate the company from New York. A citizen of New York sues it for $2 million on a state-law claim.",
    "Diversity fails, because the company is a citizen of New York as well as Delaware.",
    ["Diversity exists, because a Delaware charter is the company's only citizenship.",
     "Diversity exists, because a plaintiff may sue a company in the company's nerve-center state.",
     "Diversity fails, because a company directed from New York is a citizen of every state where it operates."],
    "Hertz places the principal place of business at the nerve center. New York is that place, so the company shares the plaintiff's citizenship.",
    ["The charter is not the only citizenship.",
     "Being allowed to lay venue in a state is not the same as being diverse from a citizen of that state.",
     "Operations in many states do not create citizenship in each of them."]));

  bank.push(one(79, 2,
    "A lender sues a diverse borrower. The unpaid principal is $70,000. Before filing, $9,000 in finance charges had already accrued under the note and are sought as part of the debt itself. The lender also seeks interest for the delay after filing. The borrower says every dollar of interest is excluded.",
    "The amount is met, because the earned finance charges are part of the debt and push the total over $75,000.",
    ["The amount is not met, because every finance charge is excluded interest no matter when it was earned.",
     "The amount is met only after adding the post-filing delay interest to the $70,000 principal.",
     "The amount is not met, because a note claim is tested by the unpaid principal alone."],
    "Interest excluded by section 1332 is interest as such, typically the cost of delay in collecting. Finance charges that had already accrued as part of the debt before filing are part of the matter in controversy. Seventy thousand plus nine thousand exceeds the line. Post-filing delay interest stays excluded.",
    ["Already-earned charges that are the debt itself are not the excluded delay interest.",
     "The post-filing interest is the category to exclude, and the lender does not need it.",
     "Principal alone is $70,000 and would fall short. The earned charges are why the amount is met."]));

  bank.push(one(80, 3,
    "Two citizens of New York have a $40,000 contract dispute. Neither is suing the State of New York. They ask which court can hear the case. This item is New York law-component preparation, not a multistate NextGen item.",
    "New York Supreme Court can hear it. Federal diversity is closed because they share a state and the amount is short.",
    ["Only a federal district court can hear a private contract claim between two New Yorkers.",
     "The New York Court of Claims is the right court because the amount is under $75,000.",
     "No New York court has power over a contract claim this small, so the parties must arbitrate."],
    "Federal diversity is unavailable: the parties are co-citizens and $40,000 does not exceed $75,000. The lecture's New York note states that Supreme Court is the court of general original jurisdiction, while the Court of Claims hears claims against the State. Nobody is suing the State.",
    ["Shared citizenship and a short demand close the federal diversity door.",
     "The Court of Claims is not a small-claims substitute. It is the court for claims against the State.",
     "A $40,000 contract claim is within Supreme Court's general jurisdiction. Arbitration is not required by this amount."]));

  bank.push(two(81, [0, 1],
    "A citizen of Massachusetts sues a general partnership for $90,000 on a state-law claim. The partners are citizens of Massachusetts, Pennsylvania, and Delaware. There is no incorporation charter.",
    ["The partnership is a citizen of Massachusetts, Pennsylvania, and Delaware.",
     "The $90,000 demand is above the amount the diversity statute requires.",
     "Only the managing partner's citizenship is imputed to a general partnership.",
     "A general partnership is a citizen only of the state whose law governs its agreement.",
     "Ninety thousand dollars falls short because diversity now requires more than $100,000.",
     "The Massachusetts plaintiff may stipulate away the shared citizenship of the local partner."],
    ["An unincorporated partnership takes the citizenship of each partner, so the local partner defeats complete diversity.",
     "Section 1332 requires an amount exceeding $75,000, and $90,000 clears that line."],
    ["Every partner counts, not a single managing partner.",
     "Partnerships do not use a corporation-style chartering test.",
     "The statute's line is $75,000, not $100,000.",
     "A stipulation cannot repair a real defect in subject-matter jurisdiction."]));

  bank.push(two(82, [2, 3],
    "A retailer is incorporated in Delaware. Officers direct it from Boise, Idaho, while most stores are in California. A Californian sues for $200,000. After filing, the plaintiff moves to Idaho and intends to stay.",
    ["At filing the company was a citizen of Delaware and Idaho, so the Californian was diverse.",
     "The plaintiff's later move to Idaho does not undo jurisdiction that had already attached.",
     "California is the principal place of business because that is where most stores are.",
     "The plaintiff's move to Idaho destroyed diversity because the parties must stay diverse through trial.",
     "The state of incorporation dropped out once the company chose a nerve-center state.",
     "The demand is short because a corporation case requires more than $250,000."],
    ["Hertz puts the principal place of business at the Boise nerve center, not at the store network.",
     "Citizenship for the existing parties is tested at filing, and a later move does not destroy what attached."],
    ["Store concentration is not the nerve-center test.",
     "A later change of the plaintiff's citizenship does not oust jurisdiction.",
     "Incorporation still counts alongside the nerve center.",
     "The ordinary line is $75,000, and $200,000 exceeds it."]));

  bank.push(two(83, [4, 5],
    "A citizen of Korea domiciled in Seoul sues a citizen of Germany domiciled in Berlin in a New York federal court for $5 million on a contract signed in Manhattan. They file a stipulation that the court has subject-matter jurisdiction. Neither is a United States citizen.",
    ["No diversity statute covers a suit that has foreign citizens on both sides and no state citizen at all.",
     "The stipulation cannot give the court subject-matter jurisdiction it does not otherwise have.",
     "Manhattan contacts alone create subject-matter jurisdiction over a foreign-versus-foreign dispute.",
     "A multi-million-dollar demand supplies alienage jurisdiction even when both parties are foreign.",
     "The stipulation waives any defect in subject-matter jurisdiction if both sides sign it.",
     "Section 1332(a)(3) applies here even though the case has no citizen of a State."],
    ["Alienage jurisdiction needs a citizen of a State on one side. Two foreign citizens, standing alone, are outside the statute.",
     "Consent cannot create subject-matter jurisdiction."],
    ["Signing and performing a contract in a city goes to other doctrines, not to this grant of power.",
     "A large amount does not create an alignment the statute omits.",
     "Subject-matter jurisdiction is not waived by a stipulation.",
     "Subsection (a)(3) still needs citizens of different states, and this case has none."]));

  bank.push(two(84, [0, 2],
    "An executor domiciled in Virginia sues a North Carolina citizen on an estate claim. The decedent died domiciled in North Carolina. The demand is $60,000 in compensatory damages plus a good-faith $30,000 fee under a fee-shifting statute.",
    ["The executor is deemed a citizen of North Carolina, the decedent's state.",
     "A fee authorized by statute counts toward the amount in controversy.",
     "The executor's own Virginia domicile is the citizenship that decides diversity.",
     "Attorney's fees are excluded as costs even when a statute awards them.",
     "A decedent has no citizenship, so the executor may pick any diverse state.",
     "As pleaded, Virginia versus North Carolina is complete diversity and the case may proceed."],
    ["Section 1332(c)(2) imputes the decedent's citizenship to the legal representative of the estate.",
     "Statutory attorney's fees are included in the amount, unlike ordinary costs."],
    ["The representative's personal domicile does not control.",
     "A statutory fee is not the kind of cost the amount statute excludes.",
     "The decedent's domicile is imputed. It is not a blank the executor may fill in.",
     "Deemed North Carolina citizenship against a North Carolina defendant defeats diversity, so the case may not proceed as pleaded."]));

  bank.push(two(85, [1, 3],
    "An Oregon student lives in Colorado for a degree and intends to return to Oregon. She and a second Oregon citizen sue a Colorado citizen for $100,000 on one state-law claim. She has not taken work meant to keep her in Colorado.",
    ["The student remains an Oregon citizen because she intends to return home.",
     "The two Oregon plaintiffs may sue together even though they share a state.",
     "Campus presence for school, by itself, makes the student a Colorado citizen.",
     "Co-plaintiffs must be citizens of different states from each other.",
     "The Colorado defendant is non-diverse because the campus sits in Colorado.",
     "The $100,000 demand must be split in half, leaving each plaintiff under the line."],
    ["School residence without intent to remain does not replace her Oregon domicile.",
     "Complete diversity runs between each plaintiff and each defendant, not between co-plaintiffs."],
    ["Presence at school is not enough without the intent to remain indefinitely.",
     "Same-side parties do not have to be diverse from each other.",
     "Her domicile, not the location of the campus, decides whether she shares the defendant's state.",
     "This is one claim over the line, not two half-claims that each have to clear it."]));

  bank.push(two(86, [0, 4],
    "A Florida plaintiff sued a Georgia defendant and a Florida defendant on a $100,000 loss for which those defendants are jointly and severally liable. Before trial the court dropped the Florida defendant under Rule 21 as a dispensable party.",
    ["The full $100,000 counts against the Georgia defendant because liability is joint and several.",
     "Dropping the dispensable non-diverse party before judgment can cure the citizenship defect.",
     "A joint loss is divided by the number of defendants before the amount is tested.",
     "A complete-diversity defect present on the filing day can never be repaired by any later order.",
     "Rule 21 may not be used to drop a party where subject-matter jurisdiction is at stake.",
     "The cure is effective only if the dropped Florida defendant consents on the record."],
    ["Joint and several liability lets the plaintiff assert the whole loss against the remaining defendant.",
     "A pre-judgment dismissal of a dispensable spoiler is a recognized way to preserve diversity."],
    ["The whole joint loss is the amount. It is not split first.",
     "Dropping the non-diverse party is a cure, unlike a party's own post-filing change of domicile.",
     "Rule 21 is available for this kind of repair.",
     "The dropped party's consent is not what makes the cure effective."]));

  bank.push(two(87, [1, 5],
    "A citizen of New York sues a citizen of France for $250,000 on a state-law claim. The French citizen is a lawful permanent resident domiciled in New York. No one else is a party.",
    ["The same-state permanent-resident limit bars alienage jurisdiction on these facts.",
     "The court may raise this citizenship defect on its own and then dismiss.",
     "Every foreign citizen may sue or be sued by a New Yorker if the amount is large enough.",
     "A permanent resident keeps only French citizenship, so the same-state limit never applies.",
     "The demand is under the line because alienage cases require more than $250,000.",
     "A clause choosing a federal forum would cure the jurisdictional defect."],
    ["Section 1332(a)(2) withholds jurisdiction when the foreign citizen is a permanent resident domiciled in the opposing state citizen's state.",
     "Subject-matter jurisdiction cannot be waived, and the court must notice its absence."],
    ["The same-state limit is an exception to that general alienage grant.",
     "Domicile in New York is what triggers the limit against a New York opponent.",
     "The demand exceeds $75,000. Alienage does not use a $250,000 line.",
     "A forum clause cannot create subject-matter jurisdiction."]));

  bank.push(two(88, [2, 4],
    "An Alabama plaintiff sues only the insurer, in a direct action, for $100,000. The insurer is incorporated in Connecticut and directed from Connecticut. The insured, a citizen of Alabama, is not joined.",
    ["The insurer is deemed a citizen of Alabama as well as Connecticut.",
     "That deeming applies because the insured was not joined as a defendant.",
     "In a direct action the insurer keeps only its chartering state and its nerve center.",
     "The insured's state is added only when the insured is joined as a defendant.",
     "Direct actions against liability insurers are barred from federal court entirely.",
     "The plaintiff can waive the deeming rule by omitting it from the complaint."],
    ["Section 1332(c)(1) adds the insured's citizenship in a direct action when the insured is not a party defendant.",
     "The proviso is written for the case in which the insured has not been joined."],
    ["The proviso adds a citizenship beyond charter and nerve center.",
     "The addition happens when the insured is absent, not when the insured is joined.",
     "Direct actions are not categorically banned.",
     "The plaintiff cannot waive a citizenship rule that limits subject-matter jurisdiction."]));

  bank.push(two(89, [3, 5],
    "A Delaware citizen sues a Pennsylvania spouse in federal court. Count one asks for a divorce and division of a $400,000 home. Count two seeks $100,000 for a battery during the marriage and does not request support.",
    ["The court cannot grant the divorce decree requested in count one.",
     "The battery count is not barred merely because the parties are spouses.",
     "Diverse spouses may obtain a divorce in federal court when the assets exceed $75,000.",
     "Every claim between spouses is outside federal subject-matter jurisdiction.",
     "The value of the home authorizes the court to dissolve the marriage.",
     "The domestic-relations limit covers custody decrees and nothing else."],
    ["Divorce decrees are within the domestic-relations exception, whatever the spouses' citizenship and the home's value.",
     "Ankenbrandt leaves ordinary tort claims outside that exception."],
    ["Citizenship and amount do not authorize a divorce decree.",
     "A battery claim is not converted into a forbidden decree merely by the marriage.",
     "Asset value does not lift the exception.",
     "The exception also covers divorce and alimony, not custody alone."]));

  bank.push(two(90, [0, 3],
    "A landowner wants only an injunction stopping a diverse neighbor from cutting timber worth $90,000 to her. She seeks no damages. The neighbor says equity cases have no jurisdictional amount.",
    ["The value of the timber is a proper measure of the amount in controversy.",
     "Diversity jurisdiction can cover a claim that seeks an injunction rather than damages.",
     "An injunction is worth nothing until a jury later prices the harm.",
     "Claims seeking equitable relief are excluded from section 1332.",
     "The amount must be money the plaintiff has already spent out of pocket.",
     "Jurisdiction waits until a later jury finds what the timber is worth."],
    ["The object of the litigation, the timber she seeks to protect, supplies the amount.",
     "Equity claims are not shut out of diversity when citizenship and value are shown."],
    ["The amount does not depend on a damages verdict she is not seeking.",
     "Section 1332 is not limited to claims for money damages.",
     "Value is not limited to money already spent.",
     "The court can determine the value as part of deciding jurisdiction. It need not wait for a later jury."]));

  bank.push(two(91, [1, 2],
    "A diverse plaintiff's complaint demands $60,000. The diverse defendant counterclaims for $100,000 on an unrelated state-law debt. The plaintiff points to the counterclaim as the jurisdictional amount.",
    ["The plaintiff's own claim for $60,000 does not clear $75,000.",
     "The counterclaim does not supply the amount for the plaintiff's claim.",
     "The two demands are added, and $160,000 satisfies the line for the plaintiff's claim.",
     "Any pleading in the file over $75,000 saves the plaintiff's claim.",
     "The size of the counterclaim turns this state-law dispute into a federal question.",
     "The plaintiff may treat the counterclaim as her demand without changing the complaint."],
    ["Sixty thousand dollars is not an amount exceeding $75,000.",
     "The plaintiff's amount is measured by her claim, not by what the defendant demands."],
    ["The statute does not add the counterclaim onto the short demand.",
     "A large paper elsewhere in the file is not the plaintiff's amount.",
     "A big state-law counterclaim is still state law.",
     "She cannot relabel the defendant's demand as her own jurisdictional amount."]));

  bank.push(two(92, [0, 5],
    "A citizen of Vermont files an original action in the federal court in New Hampshire against a citizen of New Hampshire for a $110,000 state-law loan. The defendant says power is missing because he lives in the forum state.",
    ["Original diversity jurisdiction exists on these citizenships and this amount.",
     "The home-state restriction the defendant invokes limits removal, not this original filing.",
     "Original jurisdiction fails whenever the defendant is local to the forum district.",
     "Original filings and removed cases share the same home-state bar.",
     "The plaintiff would also have to be a New Hampshire citizen for this filing to work.",
     "A home-state defendant raises the ordinary amount line from $75,000 to $100,000."],
    ["Vermont versus New Hampshire, over $75,000, is diversity jurisdiction for an original complaint.",
     "The forum-defendant rule is a removal limit. It does not deny original jurisdiction."],
    ["Original diversity is available against a home-state defendant.",
     "Removal has a restriction that original filing does not copy.",
     "If the plaintiff were a New Hampshire citizen, diversity would fail. She is not.",
     "The amount line stays at more than $75,000."]));

  bank.push(two(93, [1, 4],
    "An ordinary damages class action, not brought under the Class Action Fairness Act, has a Kansas named plaintiff and a Missouri defendant. The named claim is $88,000. Many absent members are Missouri citizens.",
    ["The named plaintiff's citizenship is the one that counts for ordinary diversity.",
     "The absent members' Missouri citizenship does not defeat that ordinary test.",
     "A single absent member who shares the defendant's state defeats the class.",
     "Every class action is judged by the Act's minimal-diversity test.",
     "Each absent member must have a separate claim exceeding $75,000.",
     "The named plaintiff is deemed a citizen of every absent member's state."],
    ["Ordinary class diversity looks to the named representative.",
     "Absent members are not added to the Strawbridge set in that ordinary test."],
    ["One absent non-diverse member does not defeat ordinary class citizenship.",
     "The Act's test is not the default for every class.",
     "This citizenship question does not require each absent member to clear the amount alone.",
     "The named plaintiff keeps her own citizenship. She is not assigned the members' states."]));

  bank.push(two(94, [2, 5],
    "A citizen of the District of Columbia sues a citizen of Maryland for $100,000 on a state-law claim. The defendant says District residents have no state citizenship for diversity.",
    ["Section 1332 treats the District of Columbia as a state for diversity.",
     "These parties and this amount support diversity jurisdiction.",
     "District residents have no citizenship that diversity can use.",
     "District residents may file only federal-question cases.",
     "The Maryland citizen must consent before the District is treated as a state.",
     "A party from the District must plead more than $100,000."],
    ["Section 1332(e) includes the District in the word States.",
     "A District citizen versus a Maryland citizen, over $75,000, fits the statute."],
    ["The statute supplies the citizenship the defendant says is missing.",
     "District residents are not confined to federal questions.",
     "The definition applies without the defendant's consent.",
     "The amount line is not raised to $100,000 for District parties."]));

  bank.push(two(95, [3, 4],
    "A California claimholder keeps an $180,000 tort claim against a California defendant. A Nevada collector agrees to sue in his own name and to remit eighty-five percent of any recovery. The collector files in federal court.",
    ["Section 1359 reaches this device because the claimholder keeps most of the recovery.",
     "The collector's Nevada citizenship does not save that collusive device.",
     "Any assignment to a diverse person creates diversity jurisdiction.",
     "The named plaintiff's citizenship cannot be questioned under section 1359.",
     "Contract claims for money cannot be assigned before a federal suit.",
     "The defendant waives the collusion limit by answering the complaint."],
    ["A partial assignment that leaves the real interest with the non-diverse assignor is the collusion the statute targets.",
     "Naming a diverse assignee does not bless a device built to invoke jurisdiction."],
    ["A genuine absolute sale is different. This retained ninety percent is not that sale.",
     "The statute exists so the named plaintiff's citizenship can be looked through when the joinder is collusive.",
     "Money claims can be assigned. Collusion is the problem here.",
     "An answer does not waive a limit on subject-matter jurisdiction."]));

  bank.push(two(96, [0, 1],
    "Two plaintiffs, completely diverse from one defendant, sue for injuries from the same crash. One demands $100,000. The other demands $20,000.",
    ["The larger of the two claims meets the amount-in-controversy requirement.",
     "The smaller related claim may proceed under supplemental jurisdiction.",
     "Each plaintiff must bring a claim that independently exceeds $75,000.",
     "The short claim spoils subject-matter jurisdiction over the larger claim.",
     "The plaintiffs must fold both demands into one claim instead of using supplemental jurisdiction.",
     "Supplemental jurisdiction is unavailable in every case founded on diversity."],
    ["One hundred thousand dollars exceeds $75,000.",
     "Allapattah permits a related claim by a second plaintiff to ride along when complete diversity remains and one claim meets the amount."],
    ["The old per-plaintiff amount rule does not bar this related claim.",
     "A short related claim does not destroy the claim that meets the line.",
     "They need not merge the demands. Supplemental jurisdiction is the route.",
     "Section 1367 is available in diversity, with the limits the statute actually writes."]));

  bank.push(two(97, [4, 5],
    "A statute, clear when the complaint was filed, caps all recovery at $50,000 and forbids punitive damages. A diverse plaintiff demanded $500,000. A jury later awarded that sum anyway.",
    ["At filing it was legally certain the claim could not exceed $75,000.",
     "The later award does not create jurisdiction that was missing on the filing day.",
     "A plaintiff's dollar figure controls even against a clear statutory cap.",
     "Forbidden punitive damages still count toward the amount if they are pleaded.",
     "Jurisdiction is tested when the verdict is entered, not when the case is filed.",
     "The plaintiff escapes the cap, for jurisdiction, by demanding more than the statute allows."],
    ["Legal certainty defeats a demand the law makes impossible.",
     "A verdict cannot supply subject-matter jurisdiction that never attached."],
    ["Good faith stops where the law makes the threshold impossible.",
     "Damages the statute forbids are not counted.",
     "The snapshot is filing, not the verdict.",
     "Pleading above a hard cap does not make the forbidden surplus count."]));

  bank.push(two(98, [0, 2],
    "One diverse plaintiff sues one defendant for $40,000 on a spring contract and $50,000 on an unrelated winter tort.",
    ["She may add the two claims together for the jurisdictional amount.",
     "The claims need not arise from the same transaction in order to be added.",
     "Unrelated claims between the same pair cannot be aggregated.",
     "Only the first claim in the complaint is counted toward the amount.",
     "She must abandon one claim before the court will test the amount.",
     "Aggregation is allowed only when two defendants are joint tortfeasors."],
    ["One plaintiff may aggregate all of her claims against a single defendant.",
     "That aggregation rule does not require a common transaction."],
    ["Unrelated claims between one plaintiff and one defendant may be added.",
     "Both claims count. The complaint is not limited to the first one.",
     "She does not abandon a claim in order to have the sum counted.",
     "This aggregation is about one plaintiff and one defendant, not about joint tortfeasors."]));

  bank.push(two(99, [1, 3],
    "On the day of filing, an Iowa plaintiff sued two Nebraska defendants for $90,000. Before service, one defendant moved to Iowa and intends to stay. The defendants note that they share Nebraska citizenship with each other.",
    ["The pre-service move does not matter, because citizenship was fixed when the case began.",
     "People sued together may have the same state citizenship as one another.",
     "Citizenship is judged at service, so the move to Iowa is fatal.",
     "Co-defendants must be citizens of different states from each other.",
     "An unserved defendant is ignored when citizenship is counted.",
     "The plaintiff had to serve both defendants inside Nebraska to preserve jurisdiction."],
    ["The filing of the complaint, not service, is the snapshot, and the parties were diverse that day.",
     "Complete diversity does not require people on the same side of the case to differ from each other."],
    ["Service is not the measuring date.",
     "Same-side citizenship is proper.",
     "A named defendant counts even if service comes later.",
     "The place of service is not a condition of diversity jurisdiction."]));

  bank.push(two(100, [2, 5],
    "A diverse lender sues on a note. Unpaid principal is $70,000. Finance charges of $9,000 accrued under the note before filing and are sought as part of the debt. The lender also seeks interest for the delay after filing.",
    ["The finance charges that accrued before filing count as part of the debt.",
     "Interest for the delay after filing is excluded and is not needed to clear the line.",
     "Every finance charge is excluded, including sums already earned as part of the debt.",
     "The post-filing delay interest must be added to the principal to reach the line.",
     "A claim on a promissory note is tested by the unpaid principal alone.",
     "The charges count only if a separate statute labels them costs."],
    ["Pre-filing charges that are themselves the debt are part of the matter in controversy, so $79,000 exceeds $75,000.",
     "Interest as such for delay after filing is the category section 1332 excludes, and the lender does not need it."],
    ["Already-earned debt is not the same as excluded delay interest.",
     "The excluded post-filing interest is not added, and the principal plus earned charges already qualify.",
     "Principal alone would be short. The earned charges are why the amount is met.",
     "No special cost label is required for charges that are part of the debt itself."]));

  window.BF_BANKS = window.BF_BANKS || {};
  window.BF_BANKS.civpro = window.BF_BANKS.civpro || {};
  window.BF_BANKS.civpro[1] = bank;
})();
