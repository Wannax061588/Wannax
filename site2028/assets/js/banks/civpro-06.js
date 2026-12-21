/* Civil Procedure lecture 6 — Constitutional notice (Mullane) and Rule 4 service.
   One hundred NextGen items. Federal law. */
(function () {
  var L = "ABCDEF";
  function one(n, slot, stem, correct, wrongs, whyC, whyW) {
    var options = wrongs.slice();
    options.splice(slot, 0, correct);
    var exp = "Correct: " + L[slot] + ". " + whyC + " ";
    var w = 0;
    for (var i = 0; i < 4; i++) {
      if (i === slot) continue;
      exp += L[i] + " fails because " + whyW[w++] + " ";
    }
    return {
      id: "civpro-6-" + String(n).padStart(3, "0"),
      subjectId: "civpro",
      type: "single",
      badge: "NextGen · Select one of four · Federal law",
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
    var c = 0, w = 0;
    for (var i = 0; i < 6; i++) {
      if (sorted.indexOf(i) !== -1) options.push(trues[c++]);
      else options.push(falses[w++]);
    }
    var names = sorted.map(function (i) { return L[i]; });
    var exp = "Correct: " + names[0] + " and " + names[1] + ". ";
    sorted.forEach(function (i, k) { exp += L[i] + " is right because " + whyC[k] + " "; });
    var ww = 0;
    for (var j = 0; j < 6; j++) {
      if (sorted.indexOf(j) !== -1) continue;
      exp += L[j] + " fails because " + whyW[ww++] + " ";
    }
    return {
      id: "civpro-6-" + String(n).padStart(3, "0"),
      subjectId: "civpro",
      type: "multi2of6",
      badge: "NextGen · Select two of six · Federal law",
      stem: n + ". " + stem + " Select the two accurate statements.",
      options: options,
      correctIndices: sorted.slice(),
      explanation: exp.trim()
    };
  }
  var bank = [];

  bank.push(one(1, 0,
    "A trustee petitions to settle the accounts of a pooled investment fund. Notice is given by one advertisement in a city newspaper. The trustee's ledger names each living income beneficiary and shows a current street address for each.",
    "Those known beneficiaries should receive notice mailed to the street addresses already written in the ledger.",
    [
     "The newspaper advertisement binds those beneficiaries because the accounting concerns a pooled fund at this stage.",
     "Hand delivery to every beneficiary is the constitutional floor once a court accounting opens in court at this stage.",
     "Publication is enough for persons whose current addresses sit in the trustee's own ledger on this record now."],
    "Mullane requires notice reasonably calculated, under the circumstances, to apprise interested persons. When names and addresses are in hand, mail is that notice, and publication is not.",
    [
     "Calling the case a fund accounting does not justify a method less likely to inform people who can be mailed.",
     "Mullane rejected a requirement of personal service on every known beneficiary of a large fund.",
     "Publication is the method Mullane held inadequate for beneficiaries whose addresses are already known."]));

  bank.push(one(2, 1,
    "A trustee spent months checking files, directories, and returned correspondence and still cannot learn where a remote contingent beneficiary lives. The trustee then publishes notice of the accounting in a newspaper at the place the trust is administered.",
    "Publication can satisfy due process for a beneficiary whose whereabouts diligent effort cannot uncover.",
    [
     "The accounting may not proceed until a process server locates that beneficiary and makes hand delivery.",
     "Publication is inadequate whenever any beneficiary of the fund remains unnamed in the advertisement now.",
     "The trustee has to hire a private investigator before newspaper notice may be used for a missing person."],
    "Mullane holds that publication is constitutionally adequate for persons whose interests or addresses cannot with due diligence be ascertained.",
    [
     "Personal service on an unlocatable contingent beneficiary is not the constitutional requirement.",
     "Mullane upheld publication even though the advertisement did not name every unknown beneficiary.",
     "Due diligence is required, but Mullane does not demand a private investigator as a condition of publication."]));

  bank.push(one(3, 2,
    "Before a judgment that will finally affect property, counsel asks the court to state the constitutional standard that the notice itself has to meet.",
    "The standard is notice reasonably calculated, under the circumstances, to apprise interested people and let them object.",
    [
     "The standard is proof that every interested person actually received the paper and read it before the hearing at this stage.",
     "The standard is satisfied by any method a statute names, with no separate inquiry into the chance of informing people now.",
     "The standard is newspaper publication whenever the caption describes the proceeding as concerned with property at this stage."],
    "That is Mullane's formulation: the method, judged under the circumstances, must be reasonably calculated to apprise interested persons and give them a chance to present objections.",
    [
     "Mullane does not make actual receipt an element of the constitutional test.",
     "A statute's chosen method can still fail if it is not reasonably calculated to inform.",
     "The property label of the case does not make publication the constitutional standard."]));

  bank.push(one(4, 3,
    "A benefits office sent a clear hearing notice, stating the date and the issue, to a claimant at her current address by ordinary mail that usually arrives. The letter did not come back. She later says she never held the envelope.",
    "The mailing can satisfy due process even though the claimant denies that the envelope reached her hands.",
    [
     "Due process fails unless the office produces a receipt signed by the claimant herself on this record now.",
     "A denial of receipt automatically voids the hearing and any decision that followed it on this record now.",
     "The office was required to use hand delivery once it chose the mail for a benefits hearing in court now."],
    "Mullane judges the method, not actual receipt. A letter sent in a way reasonably calculated to arrive, and not returned, meets the standard even if the addressee later denies seeing it.",
    [
     "A signed receipt from the claimant herself is not the constitutional test.",
     "A later denial of receipt does not by itself show that the method was unreasonable.",
     "Mail, rather than hand delivery, is a proper method for a known person at a known address."]));

  bank.push(one(5, 0,
    "A state statute calls a fund accounting an in rem proceeding and directs the trustee to give notice in a newspaper. Every affected person is named, with a current address, in the trustee's working file.",
    "The in rem label does not justify newspaper notice to persons whose names and addresses are already known.",
    [
     "The statutory label controls, so newspaper notice binds every person with an address on file in court now.",
     "Due process for an in rem caption requires hand delivery and forbids the use of mail on this record today.",
     "The trustee may skip any effort to inform known persons because the statute speaks of property rather than people."],
    "Mullane holds that the constitutional inquiry does not turn on an elusive in rem or in personam label when the affected persons can be mailed.",
    [
     "The label and the statute do not override the duty to use a method reasonably calculated to inform known persons.",
     "Mail, not hand delivery, is the method Mullane required for known beneficiaries.",
     "A property characterization does not excuse notice to known persons whose addresses are in the file."]));

  bank.push(one(6, 1,
    "Several thousand beneficiaries of a common fund are known, and a current address for each is on file. The trustee contends that due process requires a process server to place the accounting papers into each beneficiary's hands.",
    "Mail to the addresses on file is constitutionally sufficient, and hand delivery to each beneficiary is not required.",
    [
     "Hand delivery to each of the several thousand beneficiaries is the minimum the Constitution accepts under these facts.",
     "Newspaper publication is sufficient for every beneficiary because personal service would be impractical at this stage.",
     "The trustee may choose silence, because the number of beneficiaries makes any notice unreasonable here at this stage."],
    "Mullane balanced practicality and the need to inform. For known persons with known addresses, mail is reasonably calculated to apprise them; personal service on each one is not required.",
    [
     "Mullane refused to require personal service on every known beneficiary of a large common fund.",
     "Impracticality of personal service supports mail, not a retreat to publication, when addresses are known.",
     "A large class does not justify giving known beneficiaries no notice at all."]));

  bank.push(one(7, 2,
    "Each known claimant was mailed a card that says only that a financial matter is pending. The card names no court, no hearing date, and no relief that would bind the recipient.",
    "That card is not reasonably calculated to apprise the claimants of the proceeding or to give them a chance to object.",
    [
     "Any mailing to a current address satisfies the Constitution, whatever the card says or omits in court on this record.",
     "The card is adequate because the claimants can call the clerk and ask whether a case exists in court under these facts.",
     "A cryptic card is fine whenever the sender could have written a fuller notice but preferred a short one at this stage."],
    "Mullane requires notice of such a nature as reasonably to convey the required information and to afford an opportunity to present objections. A card that hides the proceeding does neither.",
    [
     "The content of the notice matters. A mailing that does not describe the proceeding is not reasonably calculated to apprise.",
     "Shifting the burden of discovery onto the recipient does not cure a notice that fails to describe the case.",
     "Choosing a shorter text is not a justification when the text does not convey the pendency of the action."]));

  bank.push(one(8, 3,
    "Current addresses for every known beneficiary are stored in the trustee's database. To save postage, the trustee runs a newspaper advertisement and makes no other effort to tell those beneficiaries about the accounting.",
    "For those beneficiaries the advertisement is a gesture, and mail to the stored addresses is the notice due process requires.",
    [
     "Saving postage is a sufficient reason to use publication for persons whose addresses are already stored in this proceeding.",
     "A database of addresses matters after judgment, and it is irrelevant when the court is choosing how to give notice today now.",
     "Publication in a newspaper of general circulation is treated as hand delivery for persons the trustee can already mail here."],
    "Mullane teaches that where names and addresses are at hand, the reasons disappear for resort to means less likely to inform. Publication then is a gesture, not due process.",
    [
     "Cost-saving does not justify a method the sender knows is less likely to inform reachable people.",
     "The addresses are relevant at the notice stage, which is when the method is chosen.",
     "Publication is not equated with hand delivery, and it is the weaker method Mullane rejected for known persons."]));

  bank.push(one(9, 0,
    "A county treasurer mailed a certified letter about a coming tax sale of a house. The post office sent it back marked unclaimed. The treasurer ran a legal advertisement and conveyed the house, with no other effort to reach the owner.",
    "The conveyance cannot stand, because return of the certified letter required a further reasonable effort before the sale.",
    [
     "The advertisement cured the returned letter, so the conveyance meets the constitutional notice standard under these facts.",
     "An unclaimed certified letter counts as completed notice, and no follow-up of any kind is called for in this proceeding now.",
     "The owner forfeits every notice objection by having been away when the carrier first knocked in court in this proceeding."],
    "Jones v. Flowers holds that when mailed notice of a tax sale is returned unclaimed, the State must take additional reasonable steps before selling, if it is practicable to do so. A legal advertisement did not meet that duty.",
    [
     "Jones treats newspaper publication as an unreliable follow-up once the State knows the mailing failed.",
     "Return of the letter is knowledge that the attempt failed, not proof that notice succeeded.",
     "The owner's absence when the carrier came does not end the State's duty after the letter comes back."]));

  bank.push(one(10, 1,
    "A certified tax-sale letter about a condominium came back unclaimed. Before any auction, the commissioner is considering a resend by ordinary first-class mail that needs no signature.",
    "Resending by ordinary first-class mail is a reasonable additional step to try before the condominium is sold.",
    [
     "Ordinary mail is forbidden once a certified letter has been attempted, even if that letter came back at this stage.",
     "The commissioner may sell at once, because a returned certified letter ends the notice inquiry here at this stage.",
     "A signature from the owner is a constitutional prerequisite, so unsigned ordinary mail cannot help here today."],
    "Jones identified resending by regular mail as a reasonable follow-up when certified mail returns unclaimed. Regular mail can be forwarded or read by an occupant without a signature.",
    [
     "Jones recommended ordinary mail as a follow-up. It did not forbid it.",
     "A returned letter starts a duty to take further reasonable steps. It does not end the inquiry.",
     "Jones does not require the owner's signature. It explains why unsigned ordinary mail may work better."]));

  bank.push(one(11, 2,
    "After a certified tax-sale letter about a farmhouse came back unclaimed, a deputy proposes tacking the sale notice to the front door of that farmhouse before the auction.",
    "Tacking the notice to the front door is a reasonable additional step to take before the farmhouse is auctioned.",
    [
     "A door posting is constitutionally irrelevant once certified mail has returned unclaimed on this record at this stage.",
     "The deputy may ignore the return and auction the farmhouse on the strength of the failed certified letter here.",
     "Posting is adequate when the owner has already updated the address file, and it is inadequate before that update."],
    "Jones listed posting the notice on the front door as a reasonable additional step when certified mail about a tax sale is returned unclaimed and a sale is still ahead.",
    [
     "Posting is one of the follow-ups Jones described as reasonable, not a step the Constitution ignores.",
     "The returned letter is a signal to do more, not a basis for selling on the failed attempt.",
     "The owner's failure to update an address does not erase the duty to take a further reasonable step, and it is not a precondition for posting."]));

  bank.push(one(12, 3,
    "After a certified tax-sale letter returned unclaimed, the treasurer resent the notice by ordinary mail and posted it on the front door. The owner says the Constitution also required a search of the phone book and the state income-tax rolls.",
    "Ordinary mail and the door posting were reasonable follow-ups, and a phone-book or tax-roll search was not required.",
    [
     "The sale fails unless the treasurer also searched the phone book and the income-tax rolls on this record at this stage.",
     "Doing nothing after the return would have been enough, so the resend and the posting were legally superfluous today.",
     "The owner's demand is right because Jones requires every conceivable lookup before a tax sale today under these facts."],
    "Jones held that a phone-book search and a search of other government records, such as income-tax rolls, were not constitutionally required. Ordinary mail and posting were the reasonable additional steps.",
    [
     "Jones expressly declined to require a phone-book or income-tax-roll search.",
     "Doing nothing after a returned letter is what Jones condemned. The follow-ups were the point of the duty.",
     "Jones rejected a rule that the State must pursue every conceivable lead."]));

  bank.push(one(13, 0,
    "The treasurer's follow-up, after an unclaimed certified letter, was a second certified letter to the same house. That second letter also came back unclaimed. The house was then sold.",
    "The second unclaimed certified letter did not complete the further reasonable step due before the house could be sold.",
    [
     "Repeating certified mail to the same house completes the constitutional follow-up even though it also returned at this stage.",
     "Two returned certified letters count as actual notice to the owner here today under the governing rule on this record.",
     "The sale is secure because the owner should have been home to sign for at least one of the letters here at this stage."],
    "In Jones the State also sent a second certified letter that came back unclaimed, and the Court still found a due-process violation. The reasonable follow-ups it identified were ordinary mail or posting, not another signed-for letter to the same address.",
    [
     "Repeating the method already known to fail did not satisfy Jones.",
     "Returned letters are evidence the owner did not get notice. They are not actual notice.",
     "The owner's failure to be home for a signature does not excuse a sale once the State knows both letters failed."]));

  bank.push(one(14, 1,
    "A treasurer mailed one certified tax-sale notice to the address on the tax roll. A person at that address signed the receipt, and the letter was not returned. The owner later denies having read the enclosed notice.",
    "The signed, unreturned mailing was adequate, and the denial of reading does not by itself require further steps.",
    [
     "Every tax-sale mailing has to be followed by a door posting, even when the certified letter was signed for and kept.",
     "A denial of reading retroactively makes the signed receipt constitutionally void in this proceeding at this stage.",
     "Certified mail is not a lawful way to warn an owner about a tax sale of a house under the governing rule at this stage."],
    "Jones requires additional steps when the State learns that mailed notice failed. An unreturned letter that was signed for does not give the State that knowledge, and actual reading is not the test.",
    [
     "Jones does not stack a posting requirement onto a mailing that was accepted and not returned.",
     "A later denial of reading does not convert a successful mailing into a known failure.",
     "Certified mail is a proper first method. Jones addresses what happens when that mail comes back."]));

  bank.push(one(15, 2,
    "The owner had moved away and never gave the treasurer a new address. A certified tax-sale letter sent to the address on file came back unclaimed. The treasurer says the stale address ends any duty to try anything else before the sale.",
    "Once the letter came back unclaimed, the stale address did not excuse a further reasonable step before the sale.",
    [
     "An outdated address on file ends the notice duty the moment the owner moves, even if the letter comes back here.",
     "The treasurer may sell immediately, because owners bear the whole risk of a failed certified mailing at this stage.",
     "Return of the letter proves the owner waived notice by failing to file a forwarding card on this record at this stage."],
    "Jones holds that the owner's failure to update an address does not relieve the State of its obligation once the State knows the mailed notice went unclaimed.",
    [
     "A move does not license the State to ignore a returned letter.",
     "The owner shares some responsibility for the address, but Jones still requires a further reasonable step after the return.",
     "A returned letter is not a waiver. It is notice to the State that the attempt failed."]));

  bank.push(one(16, 3,
    "A recorded mortgage states the lender's name and a street address for the lender. Before a tax sale, the county mails notice to the owner and publishes a newspaper notice directed at lienholders. Nothing is mailed to the lender.",
    "Newspaper notice is not sufficient for that lender, whose name and address could be found on the recorded mortgage.",
    [
     "A recorded lender is charged with reading legal advertisements and needs no mailed notice of the tax sale at this stage.",
     "The county's mailing to the owner automatically binds every recorded lienholder under the governing rule at this stage.",
     "Recording a mortgage waives any constitutional claim to notice of a later tax sale in this proceeding at this stage."],
    "Mennonite Board holds that a mortgagee identifiable from the public record is entitled to notice reasonably calculated to apprise it, and publication does not meet that standard when mail is feasible.",
    [
     "Mennonite rejected the argument that a mortgagee must watch the newspapers to protect its lien.",
     "Notice to the owner is not notice to a separate recorded mortgagee.",
     "Recording the mortgage makes the lender easier to find. It is not a waiver of notice."]));

  bank.push(one(17, 0,
    "The county asks whether the Constitution requires a sheriff to place the tax-sale papers into the hands of a recorded lender whose address appears on the mortgage.",
    "Personal delivery is not the minimum. Mail to the address on the mortgage satisfies the precondition for that lender.",
    [
     "A sheriff's hand delivery is the least notice a recorded lender may receive under the governing rule under these facts.",
     "Publication in a legal newspaper is the constitutional minimum for every recorded lender on this record at this stage.",
     "The lender's address on the mortgage is irrelevant unless the lender also lives in the county today under these facts."],
    "Mennonite describes mail, or other means as certain to ensure actual notice, as the constitutional precondition when the name and address are reasonably ascertainable. It does not require personal service.",
    [
     "Personal service is above the minimum Mennonite set for a recorded mortgagee.",
     "Publication is what Mennonite held inadequate for a recorded mortgagee who could be mailed.",
     "The address on the mortgage is exactly what makes the lender reasonably ascertainable, wherever the lender lives."]));

  bank.push(one(18, 1,
    "The recorded lender is a large missions organization whose staff understands commercial foreclosures. The county argues that a sophisticated lender may be left to newspaper notice of the tax sale.",
    "The lender's sophistication does not replace mailed notice to an address reasonably ascertainable from the recorded mortgage.",
    [
     "A commercially experienced lender is expected to monitor legal notices and may be skipped for mail here in this proceeding.",
     "Sophistication raises the notice required, so this lender has to be personally served by a sheriff here in this proceeding.",
     "Newspaper notice is enough for every lender that employs a staff lawyer here under the governing rule in this proceeding now."],
    "Mennonite holds that the constitutional precondition applies whether the party is unlettered or well versed in commercial practice, if the name and address are reasonably ascertainable.",
    [
     "Commercial experience does not shift the duty onto the lender to watch the newspaper.",
     "Sophistication does not escalate the requirement from mail to personal service.",
     "Employing counsel does not make publication adequate for a recorded, mailable lender."]));

  bank.push(one(19, 2,
    "A lien was never recorded. Reasonable effort turns up neither the lienholder's name nor an address. Before the tax sale, the county gave notice by newspaper publication.",
    "Publication can suffice for a lienholder who cannot reasonably be identified or mailed on this record.",
    [
     "Every lienholder, recorded or not, is entitled to mailed notice before any tax sale in this proceeding.",
     "An unrecorded lienholder whose identity cannot be found has to be personally served in this proceeding.",
     "The county has to postpone the sale indefinitely until that lienholder appears under the governing rule."],
    "Mennonite, applying Mullane, requires mail when the name and address are reasonably ascertainable. Publication remains adequate for a claimant who cannot reasonably be identified.",
    [
     "Mail is tied to reasonable ascertainability, not to the bare existence of an unrecorded claim.",
     "Personal service is not required for a lienholder who cannot be found with reasonable effort.",
     "The Constitution does not freeze the sale until an unidentifiable claimant comes forward."]));

  bank.push(one(20, 3,
    "In a public-housing eviction docket, process servers posted notices on apartment doors. Proof showed that children in the project regularly tore those notices down before residents saw them. The mails were an inexpensive means the housing authority did not use. Several tenants suffered defaults.",
    "Under those circumstances, posting alone was not reasonably calculated to inform the tenants of the eviction cases.",
    [
     "Posting on a door satisfies due process in every housing project, whatever happens to the paper afterward at this stage.",
     "The defaults are secure because the tenants could have asked the management office whether a case was pending here.",
     "A state statute that names posting ends the constitutional inquiry, whatever the risk that the paper will be removed."],
    "Greene v. Lindsey holds that posting was not reasonably calculated to give notice where posted papers were often removed before tenants saw them and the mails were a feasible alternative.",
    [
     "Greene judged posting under the circumstances. It did not bless posting in every housing project.",
     "Mullane and Greene do not put the burden on the tenant to inquire when the chosen method is unlikely to inform.",
     "Statutory authorization does not save a method that is not reasonably calculated to apprise."]));

  bank.push(one(21, 0,
    "In a later eviction, a landlord posted a notice on the door of a single-family house and also mailed a copy. Nothing suggests posted papers are removed on that street. The tenant cites the public-housing decision and says any procedure that uses a door posting is unconstitutional.",
    "The housing-project decision turned on those circumstances and does not condemn every procedure that includes a door posting.",
    [
     "Greene makes every door posting unconstitutional, including a posting paired with a mailing in a quiet setting at this stage.",
     "Greene requires personal service by a sheriff in every eviction, with mail and posting both forbidden in this proceeding now.",
     "A mailed copy is irrelevant, because Greene holds that tenants need not be notified at all in court in this proceeding today."],
    "Greene applied Mullane to a project where posted notices were regularly removed and mail was available but unused. It did not announce that every use of a door posting violates the Constitution.",
    [
     "A different setting, and a mailing in addition to the posting, is not the procedure Greene struck down.",
     "Greene did not forbid mail. It faulted the State for failing to use the mail.",
     "Greene's premise is that tenants are entitled to notice reasonably calculated to reach them."]));

  bank.push(one(22, 1,
    "Federal agents mailed a forfeiture notice by certified letter to the prison where the claimant was locked up. Staff signed for the letter under the prison's ordinary mail routine. The letter was not returned. The claimant says he personally never saw it.",
    "The prison mailing was constitutionally sufficient, without proof that the claimant himself held the letter.",
    [
     "Forfeiture notice fails unless the claimant signs the receipt in his own hand under the governing rule here.",
     "Certified mail to a prison is a per se violation because prisoners move inside the institution here at this stage.",
     "The agents had to publish the forfeiture in a newspaper in addition to the signed-for prison letter at this stage."],
    "Dusenbery applies Mullane to the federal government and holds that actual receipt is not required. Certified mail accepted through the prison's established procedure was reasonably calculated to apprise the prisoner.",
    [
     "Dusenbery rejected a requirement that the prisoner himself sign for the letter.",
     "The Court upheld the prison mailing. It did not treat institutional delivery as a per se violation.",
     "An extra newspaper publication is not required when the certified letter was accepted and not returned."]));

  bank.push(one(23, 2,
    "The State was prosecuting a man and knew he was confined in the county jail. For a related forfeiture of his car, the State mailed notice solely to the house where he had lived before the arrest.",
    "Mailing the house, while the State knew the owner was in its jail, was not notice reasonably calculated to reach him.",
    [
     "The house mailing was enough because that house remained the last forwarding address on a private letter at this stage.",
     "Knowledge of the jail is irrelevant so long as some mailing was sent somewhere under the governing rule at this stage.",
     "Forfeiture notice may be skipped entirely when the owner is already in state custody on this record under these facts."],
    "Robinson v. Hanrahan holds that notice mailed to a house, when the State knows the owner is in its jail, is not reasonably calculated to apprise him.",
    [
     "A last private address does not control once the State knows the owner is somewhere else in its custody.",
     "The sender's knowledge of a better address is central to whether the method is reasonably calculated to inform.",
     "Custody does not erase the right to notice of a forfeiture. It tells the State where to direct the notice."]));

  bank.push(one(24, 3,
    "A city diverted a river. It gave notice by newspaper advertisements and by tacking bills to trees along the bank. The affected owners' names and addresses were listed on the tax rolls and in the deed records.",
    "The advertisements and tree postings fell short, because those owners could have been mailed at addresses on the rolls.",
    [
     "Posting on trees beside the affected water is constitutionally equivalent to mail for owners listed on the tax rolls now.",
     "A river diversion needs no notice to landowners if the city also publishes a newspaper advertisement under these facts.",
     "Tax-roll addresses may be used after the taking, but they need not be used to give advance notice here under these facts."],
    "Schroeder v. City of New York holds that publication and posting fail where the owners' names and addresses are readily ascertainable from public records and mail could have been used.",
    [
     "Tree posting is not a substitute for mail to owners whose addresses are on the tax rolls.",
     "A newspaper advertisement does not replace mailed notice to readily identifiable owners.",
     "The addresses are useful at the notice stage, which is before the taking becomes final."]));

  bank.push(one(25, 0,
    "The sole plaintiff, age 42, personally places the summons and the complaint into the defendant's hands on the sidewalk. Nobody else takes part in the delivery.",
    "The delivery is ineffective, because the plaintiff is a party and a party may not serve the summons and complaint.",
    [
     "The delivery is effective, because the plaintiff is over 18 and the defendant received both papers in person here.",
     "The delivery is effective, because a party may serve process whenever the defendant does not object at the door now.",
     "The delivery is ineffective because it occurred on a sidewalk rather than inside a home on this record at this stage."],
    "Rule 4(c)(2) allows service by any person who is at least 18 years old and not a party. The plaintiff is a party, so the plaintiff's own delivery does not count.",
    [
     "Age and actual receipt do not override the prohibition on service by a party.",
     "The defendant's silence at the door does not authorize a party to serve.",
     "The sidewalk is a proper place for personal delivery by a qualified server. The defect is the server's status as a party."]));

  bank.push(one(26, 1,
    "The plaintiff's lawyer is 38 and is not a named party. She hands the summons and the complaint to the defendant. No marshal is involved.",
    "The lawyer's delivery is proper, because she is at least 18 years old and is not a party on this record.",
    [
     "A lawyer for a party is treated as a party and is barred from handing over the summons on this record now.",
     "Service is proper when a United States marshal or a county sheriff delivers the papers, and otherwise it is not.",
     "The lawyer may serve the complaint but not the summons here today in court under the governing rule now."],
    "Rule 4(c)(2) permits any nonparty who is at least 18 to serve. Counsel is not a party merely because she represents one, so she may serve both the summons and the complaint.",
    [
     "Representation does not make the lawyer a party for purposes of who may serve.",
     "The federal rule does not confine service to marshals and sheriffs.",
     "Rule 4(c)(1) requires the summons and the complaint to be served together, and a qualified server may serve both."]));

  bank.push(one(27, 2,
    "The plaintiff's 17-year-old nephew, who is not a party, hands the summons and the complaint to the defendant after school. The plaintiff does not invoke any state rule about who may carry process.",
    "The nephew's delivery is ineffective, because Rule 4(c)(2) requires the server to be at least 18 years old.",
    [
     "The delivery is effective, because the nephew is not a party and the defendant took the papers here at this stage.",
     "The delivery is effective, because any relative of the plaintiff may serve regardless of age in court here.",
     "The delivery fails because a relative is treated as a party in every case, not because of the nephew's age."],
    "Rule 4(c)(2) states two conditions: the server must be at least 18 and must not be a party. The nephew meets the second and misses the first.",
    [
     "Nonparty status does not cure a server who is under 18.",
     "A family relationship is not what qualifies a server, and it does not erase the age condition.",
     "A nonparty relative is not treated as a party. The age condition is the defect."]));

  bank.push(one(28, 3,
    "The plaintiff is a corporation. A 30-year-old employee who is not individually named as a party hands the summons and the complaint to the defendant at the defendant's shop.",
    "The employee's delivery is proper, because the employee is at least 18 and is not herself a party here.",
    [
     "Every employee of a corporate plaintiff is deemed a party and is barred from serving on this record now.",
     "Corporate plaintiffs may be served upon, but no human acting for them may serve another party today now.",
     "The delivery fails because service on behalf of a corporation requires a marshal in this proceeding now."],
    "The party is the corporation, not every person on its payroll. Rule 4(c)(2) allows this adult nonparty employee to serve the summons and complaint.",
    [
     "Employment by a party does not make the employee a party.",
     "A human nonparty may serve for a corporate plaintiff. The rule does not limit service to natural-person plaintiffs.",
     "Marshal service is not required for an ordinary corporate plaintiff."]));

  bank.push(one(29, 0,
    "A plaintiff authorized to proceed in forma pauperis under 28 U.S.C. section 1915 asks the court to direct a United States marshal to serve the summons and complaint.",
    "The court is required to order service by a marshal or by a person specially appointed by the court.",
    [
     "In forma pauperis status forbids marshal service and leaves the plaintiff to hire a private server here.",
     "The court may refuse marshal service for any reason it finds convenient, including in an in forma pauperis case.",
     "A marshal may serve after the defendant has already waived service in writing, and not before that waiver."],
    "Rule 4(c)(3) provides that the court must order service by a United States marshal, a deputy, or a specially appointed person when the plaintiff is authorized to proceed in forma pauperis under section 1915.",
    [
     "In forma pauperis status is a reason the court orders marshal service, not a reason to forbid it.",
     "For an in forma pauperis plaintiff the order is required, not a matter of convenience.",
     "Marshal service does not depend on a prior waiver. Waiver is an alternative to service, not a precondition for the marshal."]));

  bank.push(one(30, 1,
    "A plaintiff who paid the ordinary filing fee asks the court to order a United States marshal to serve the summons. The record shows neither in forma pauperis status nor a seaman's suit under 28 U.S.C. section 1916.",
    "The court may order marshal service on this request, and it is not obliged to do so for this fee-paying plaintiff.",
    [
     "The court is required to assign a marshal whenever any plaintiff prefers not to use a private server at this stage.",
     "Marshal service is forbidden unless the plaintiff is proceeding in forma pauperis or as a seaman here at this stage.",
     "A fee-paying plaintiff may serve the summons personally if the court declines to assign a marshal here at this stage."],
    "Rule 4(c)(3) lets the court order marshal or specially appointed service at the plaintiff's request. The obligation to do so is reserved for plaintiffs proceeding in forma pauperis or as seamen.",
    [
     "The obligatory order is for in forma pauperis plaintiffs and seamen, not for every plaintiff who prefers a marshal.",
     "The rule permits a discretionary order for other plaintiffs. It does not forbid marshal service outside those two categories.",
     "Declining marshal service does not authorize the plaintiff, a party, to serve the summons."]));

  bank.push(one(31, 2,
    "A qualified server hands the defendant a summons that the clerk signed and sealed. The server leaves the complaint in the car and never delivers it.",
    "Service is incomplete, because the summons and a copy of the complaint are to be served together here.",
    [
     "The signed summons alone completes service, and the complaint may be sent months later if at all here.",
     "The complaint alone would have been enough, so withholding it is harmless as these facts are pleaded now.",
     "Service is complete because the defendant can look up the complaint on the public docket on this record."],
    "Rule 4(c)(1) requires service of the summons together with a copy of the complaint. A summons without the complaint does not complete that service.",
    [
     "The complaint is part of what must be served. It is not optional follow-up mail.",
     "Withholding the complaint is the defect. The complaint without a summons would also be incomplete.",
     "Docket access does not substitute for serving a copy of the complaint with the summons."]));

  bank.push(one(32, 3,
    "The plaintiff types a paper titled summons, signs her own name on the signature line, and has a nonparty adult deliver it with the complaint. The clerk never signed the paper, and it bears no court seal.",
    "The paper was not issued as a summons, because issuance calls for the clerk's signature and the court's seal.",
    [
     "The plaintiff's signature and a delivered complaint together replace the clerk's signature and the seal here.",
     "The seal is decorative, and the clerk signs after an affidavit of service is filed rather than before service.",
     "Any writing that tells the defendant to appear counts as an issued summons once a friend delivers it at this stage."],
    "Rule 4(a) requires the summons to be signed by the clerk and to bear the court's seal. Rule 4(b) has the clerk sign, seal, and issue it. The plaintiff's own signature does not issue the summons.",
    [
     "The plaintiff does not issue the summons by signing it.",
     "The seal and the clerk's signature are part of issuance, which comes before service, not after the proof is filed.",
     "A homemade demand, even if delivered by a qualified person with the complaint, is not a summons the clerk has issued."]));

  bank.push(one(33, 0,
    "A waiver request was sent to the defendant's home in Ohio, inside a judicial district of the United States, and it allowed 30 days for return. The defendant mailed the signed form back on day 40 and says foreign travel in his job gave him 60 days.",
    "The return was late. A request sent inside a United States judicial district allowed 30 days, not the longer foreign period.",
    [
     "The return was timely, because every defendant may take 60 days regardless of where the request was sent in this proceeding.",
     "The return was timely, because occasional foreign travel converts a domestic request into a foreign one in this proceeding.",
     "The return was late, because a domestic waiver form has to come back within 14 days in this proceeding under these facts now."],
    "Rule 4(d)(1)(F) requires at least 30 days when the request is sent inside a judicial district of the United States, and at least 60 days when it is sent outside any such district. The send location, not later travel, selects the period.",
    [
     "The 60-day allowance applies when the request is sent abroad, not to every defendant.",
     "Trips do not change the place to which the request was sent.",
     "The domestic allowance is at least 30 days, not 14."]));

  bank.push(one(34, 1,
    "A waiver request was sent to the defendant's residence in Lisbon, outside any judicial district of the United States, and it allowed 60 days for return. She signed and returned the form on day 50.",
    "Her signed form on day 50 came back in time, because a packet mailed to Portugal carries a sixty-day return window.",
    [
     "The return was late, because every waiver form has to come back within 30 days of sending on this record at this stage.",
     "The return was late, because foreign defendants are not permitted to waive service at all on this record at this stage.",
     "Timeliness depended on the defendant also consenting to personal jurisdiction in the same form here on this record."],
    "Rule 4(d)(1)(F) gives a defendant at least 60 days to return a waiver when the request is sent outside any judicial district of the United States. Day 50 is within the time this request allowed.",
    [
     "The 30-day figure is for a request sent inside a United States judicial district.",
     "Defendants subject to service under Rule 4(f) may be asked to waive, and the rule gives them the longer return period.",
     "A timely waiver does not depend on conceding personal jurisdiction. Rule 4(d)(5) keeps that objection."]));

  bank.push(one(35, 2,
    "A manufacturing corporation, subject to service under the corporate service rule, receives a complete waiver request and asks which side bears the duty to avoid unnecessary expenses of serving the summons.",
    "That expense-avoidance obligation sits on the company that received the request, not on the party who sent it.",
    [
     "The plaintiff bears the duty, and the corporation may ignore a complete waiver request without consequence now.",
     "The duty falls on the clerk who issued the summons, not on either party here under the governing rule at this stage.",
     "No duty arises until a judge first orders the corporation to waive here today under the governing rule at this stage."],
    "Rule 4(d)(1) places the duty to avoid unnecessary expenses of serving the summons on an individual, corporation, or association subject to service under Rule 4(e), 4(f), or 4(h).",
    [
     "The duty is the defendant's. The plaintiff may request a waiver. The plaintiff does not bear the duty to avoid those expenses.",
     "The clerk issues the summons. The expense-avoidance duty runs to the defendant described in Rule 4(d)(1).",
     "The duty arises from the rule when a proper request is made. It does not wait for a separate order compelling a waiver."]));

  bank.push(one(36, 3,
    "A plaintiff in Texas sent a complete waiver request to a corporation in Texas. Without good cause, the corporation refused to return it. The plaintiff then paid a process server and moved to recover those expenses plus the fees of that motion.",
    "The corporation bears the later service expenses and the attorney fees of the motion brought to collect those expenses.",
    [
     "The corporation bears the attorney fees of the entire lawsuit as the price of refusing the waiver here under these facts.",
     "Refusal is a default, and the court may enter judgment without a further motion or a later service here on this record.",
     "The plaintiff bears the service expenses, because a waiver request is optional courtesy with no cost consequence today."],
    "Rule 4(d)(2) imposes on a defendant located in the United States who, without good cause, refuses a waiver requested by a plaintiff located in the United States the expenses later incurred in making service and the reasonable expenses, including attorney's fees, of any motion required to collect them.",
    [
     "The attorney-fee award is limited to the motion to collect the service expenses. It is not a fee shift for the whole case.",
     "Refusal is not a default. The plaintiff still serves, and the sanction is monetary.",
     "When the conditions of Rule 4(d)(2) are met, the expense award is imposed. It is not optional courtesy."]));

  bank.push(one(37, 0,
    "The same refusing corporation asks the court to enter a default and to award the plaintiff attorney fees for every stage of the litigation as the waiver sanction.",
    "The sanction covers service costs and the fees of the collection motion, not a default and not the fees of the whole case.",
    [
     "Refusal to waive is a default judgment on the merits of the complaint here under the governing rule in this proceeding now.",
     "The sanction includes attorney fees for discovery, trial, and any appeal as these facts are pleaded in this proceeding now.",
     "The court may not impose even the cost of the later service here today in court under the governing rule under these facts."],
    "Rule 4(d)(2) is a cost-shifting provision. It covers later service expenses and the reasonable expenses, including attorney's fees, of the motion to collect those expenses. It does not default the defendant or shift all fees.",
    [
     "The defendant who refuses still gets to defend after being served. There is no default on the merits.",
     "Fees beyond the collection motion are outside Rule 4(d)(2).",
     "The later service expenses are the core of what Rule 4(d)(2) imposes."]));

  bank.push(one(38, 1,
    "A plaintiff living in Illinois sends a complete waiver request to a defendant who lives in France. The French resident refuses, and the reason is not good cause. The plaintiff seeks the expense award written for defendants located in the United States.",
    "That expense award does not apply, because the defendant is not located within the United States here.",
    [
     "The award applies to every refusing defendant worldwide, with no location condition in this proceeding.",
     "A defendant living in France is treated as located within the United States if the plaintiff filed here.",
     "Refusal by a foreign resident is a default judgment in the federal action as these facts are pleaded now."],
    "Rule 4(d)(2) imposes the expenses when a defendant located within the United States fails, without good cause, to return a waiver requested by a plaintiff located within the United States. A resident of France is outside that sentence.",
    [
     "The rule states a location condition for both the defendant and the plaintiff. It is not worldwide.",
     "Filing in a United States court does not relocate the defendant from France into the United States.",
     "Refusal, even by a domestic defendant, is not a default. The foreign-location limit is an additional reason the award does not apply."]));

  bank.push(one(39, 2,
    "A plaintiff who lives in Mexico sends a complete waiver request to a defendant who lives in Arizona. The Arizona defendant refuses without good cause. The plaintiff seeks the expense award in Rule 4(d)(2).",
    "The award does not apply, because the plaintiff who requested the waiver is not located within the United States.",
    [
     "The award applies, because the refusing defendant lives in Arizona and lacked good cause on this record at this stage.",
     "The plaintiff's residence is irrelevant to Rule 4(d)(2) once the defendant is in the United States here at this stage.",
     "The award runs against plaintiffs, so the Arizona defendant may collect costs from the Mexican plaintiff for refusing."],
    "Rule 4(d)(2) requires both a defendant located within the United States and a plaintiff located within the United States. A plaintiff living in Mexico does not meet the second condition.",
    [
     "The defendant's location and the lack of good cause are not enough when the requesting plaintiff is outside the United States.",
     "The rule states the plaintiff's location as its own condition.",
     "The award runs against the refusing defendant, and it does not run in this case because the plaintiff is outside the United States."]));

  bank.push(one(40, 3,
    "A defendant in Georgia timely returned a waiver. The request had been sent to his home in Georgia 10 days before he signed. He asks when his answer is due.",
    "The answer is due 60 days after the waiver request was sent, rather than 21 days after the waiver was filed.",
    [
     "The answer is due 21 days after the waiver form is filed with the court here under the governing rule today.",
     "The answer was due 21 days after the complaint was filed, and the waiver does not change that date here now.",
     "A timely waiver extends the answer deadline to 90 days because the defendant lives in the United States now."],
    "Rule 4(d)(3) provides that a defendant who timely returns a waiver need not answer until 60 days after the request was sent, when the request was sent inside a judicial district of the United States. The period runs from sending, not from filing.",
    [
     "The ordinary 21-day answer period does not govern a timely waiver. The waiver period is longer and runs from the request.",
     "The complaint's filing date is not the waiver answer clock.",
     "Ninety days is the answer period when the request is sent outside any judicial district of the United States, not for a domestic request."]));

  bank.push(one(41, 0,
    "A defendant in Tokyo timely returned a waiver. The request had been sent to her home in Japan, outside any judicial district of the United States. She asks when her answer is due.",
    "Her response deadline falls ninety days after the packet left for Japan, counting from that sending date.",
    [
     "The answer is due 21 days after she signed the form in Tokyo here today in court in this proceeding at this stage.",
     "The answer is due 60 days after sending, the same period used for a request mailed inside the United States.",
     "The answer is due 30 days after the waiver is filed, because the request traveled abroad on this record now."],
    "Rule 4(d)(3) gives 90 days after the request was sent when it was sent to the defendant outside any judicial district of the United States.",
    [
     "A timely foreign waiver does not fall back to the ordinary 21-day answer period, and the clock does not run from signing.",
     "Sixty days is the answer period for a request sent inside a United States judicial district.",
     "The period is 90 days from sending, not 30 days from filing."]));

  bank.push(one(42, 1,
    "After timely returning a waiver, a defendant moves to dismiss for lack of personal jurisdiction. The plaintiff argues that signing the waiver surrendered that defense.",
    "Signing the waiver does not surrender a personal-jurisdiction objection, and the motion may still be heard.",
    [
     "A waiver of service is a consent to personal jurisdiction in the court where the complaint was filed today.",
     "The motion is forfeited because a waiver form replaces every defense listed in Rule 12 on this record here.",
     "Personal jurisdiction is established by the signature even if the defendant has no connection to the forum state."],
    "Rule 4(d)(5) provides that waiving service of a summons does not waive any objection to personal jurisdiction. The defendant may still move to dismiss on that ground.",
    [
     "The rule separates waiver of service from consent to personal jurisdiction.",
     "A service waiver does not wipe out the Rule 12(b)(2) objection.",
     "Amenability to jurisdiction is a separate question. The signature does not create connections the defendant lacks."]));

  bank.push(one(43, 2,
    "The waiver packet named the court and allowed 30 days, but it enclosed neither a copy of the complaint nor a prepaid means of returning the form. The domestic defendant did not sign. The domestic plaintiff seeks service expenses.",
    "The incomplete packet gives good cause for not returning a waiver, so the expense award is not imposed.",
    [
     "Good cause is limited to illness, and a missing complaint is irrelevant to the expense award in court now.",
     "The defendant still owes the service expenses because any refusal triggers the award on this record now.",
     "The packet was complete enough because it named the court and stated a return date in this proceeding now."],
    "Rule 4(d)(1) requires the request to include a copy of the complaint and a prepaid means of returning the form. Omitting both is good cause under Rule 4(d)(2), and the expense award is not imposed.",
    [
     "Good cause includes a request that fails the rule's own contents requirements. It is not confined to illness.",
     "The award applies to a failure without good cause. A defective request supplies good cause.",
     "Naming the court and stating a date do not cure the absence of the complaint and the prepaid return."]));

  bank.push(one(44, 3,
    "A complete waiver request was sent from a plaintiff in Florida to a defendant in Florida and allowed 30 days. The defendant refused because counsel believes the claim will fail at trial. The plaintiff later served the defendant and seeks the service expenses.",
    "A belief that the claim will fail is not good cause to refuse, so the service-expense award applies.",
    [
     "Predicting a defense victory is good cause to ignore a complete waiver request under the governing rule.",
     "The award is unavailable whenever the defendant later appears and defends as these facts are pleaded.",
     "Good cause exists because waiver would have shortened the time to answer as these facts are pleaded."],
    "Rule 4(d)(2) imposes the expenses when a domestic defendant, without good cause, refuses a proper request from a domestic plaintiff. Disagreement with the merits is not good cause. A waiver also lengthens, rather than shortens, the time to answer.",
    [
     "The merits forecast does not excuse a refusal of a proper request.",
     "Appearing after service does not erase the expense award. The award is about the cost of having to serve.",
     "A timely waiver gives 60 days to answer, which is longer than the 21 days after ordinary service, so the refusal was not needed to protect answer time."]));

  bank.push(one(45, 0,
    "The plaintiff asks the Department of Agriculture, an agency of the United States, to waive service under the waiver rule used for private companies and associations.",
    "That waiver path does not apply to a United States agency, which is outside the defendants who bear the waiver duty.",
    [
     "A federal agency has the same duty to return a waiver form as a private corporation in this proceeding at this stage.",
     "The agency is served exactly as a corporate officer is served, and waiver is the preferred first step at this stage.",
     "Refusal by the agency produces the expense award written for private defendants located in the United States at this stage."],
    "Rule 4(d) places the waiver duty on an individual, corporation, or association subject to service under Rule 4(e), 4(f), or 4(h). A United States agency is served under Rule 4(i), not under that waiver path.",
    [
     "The agency is not in the class of defendants Rule 4(d)(1) describes.",
     "Governmental service follows Rule 4(i), including service on the United States, and it is not corporate service plus a waiver request.",
     "The expense award of Rule 4(d)(2) does not run against an agency that was never subject to the waiver duty."]));

  bank.push(one(46, 1,
    "The defendant is 14 and lives with a parent in the state where the plaintiff attempts service. The plaintiff mailed the child a waiver request, and a process server asks which federal rule governs service on the child.",
    "The child is served under state law for minors where service is made, and the waiver-expense rule does not apply.",
    [
     "A minor uses the federal abode and personal methods for adults, and waiver expenses apply if the child ignores the request.",
     "Service on a minor is accomplished by mailing the waiver form, with no further delivery on this record at this stage.",
     "The parent may be ignored, and publication addressed to the child is the federal method on this record at this stage."],
    "Rule 4(g) requires service on a minor in a judicial district of the United States by following state law for serving a minor in an action in the courts of general jurisdiction of the state where service is made. Rule 4(e) excludes minors, so the Rule 4(d) waiver duty does not attach.",
    [
     "Rule 4(e)'s adult methods and the Rule 4(d) expense award do not govern a minor.",
     "A waiver mailing is not the service method Rule 4(g) prescribes.",
     "Publication addressed to the child is not the federal rule. State law on serving minors supplies the method."]));

  bank.push(one(47, 2,
    "At the defendant's accounting office, a qualified server places the summons and the complaint into the defendant's own hands. The plaintiff relies on the federal methods for serving an adult individual, not on a state statute.",
    "Handing the papers to the defendant in person is proper service, and the office setting does not undo it.",
    [
     "Personal delivery is proper at a dwelling and improper at a workplace here under the governing rule today.",
     "Office delivery counts as abode service, and it fails because the office is not a home on this record now.",
     "The server had to leave the papers with a coworker who resides at the office under the governing rule now."],
    "Rule 4(e)(2)(A) authorizes delivering the summons and complaint to the individual personally. The rule does not confine that delivery to the home.",
    [
     "The workplace is a proper place for in-hand delivery to the defendant.",
     "In-hand delivery is personal service under Rule 4(e)(2)(A), not abode service under Rule 4(e)(2)(B).",
     "Personal service means delivery to the individual, not to a coworker."]));

  bank.push(one(48, 3,
    "A qualified server leaves the summons and complaint at the defendant's house with the defendant's spouse, a competent adult who lives in that house. The defendant is out. No state statute is invoked.",
    "Leaving the papers with the spouse who lives in the house is proper service at the dwelling in court.",
    [
     "Abode service requires the defendant to be present and to take the papers personally on this record now.",
     "A spouse may receive papers at the house after a judge appoints the spouse as an agent, and not before.",
     "The papers had to be left with a law-enforcement officer who resides in the home in this proceeding now."],
    "Rule 4(e)(2)(B) permits leaving the summons and complaint at the individual's dwelling with someone of suitable age and discretion who resides there. A competent adult spouse who lives there qualifies.",
    [
     "Abode service exists for the situation in which the defendant is absent and a resident of suitable age and discretion is present.",
     "The spouse qualifies as a resident of suitable age and discretion, not as a specially appointed agent.",
     "The rule does not require the recipient to be a law-enforcement officer."]));

  bank.push(one(49, 0,
    "The defendant is not home. A qualified server leaves the summons and complaint with a babysitter who came for the evening and lives across town. The plaintiff invokes the federal abode method and no state statute.",
    "The delivery fails as abode service, because the babysitter does not reside at the dwelling in court.",
    [
     "Any adult who is inside the home when the server arrives may accept abode service, including a visitor.",
     "The delivery succeeds because the babysitter is of suitable age and discretion, and residence does not matter.",
     "Babysitters are agents authorized by law to receive service whenever they are hired for an evening here."],
    "Rule 4(e)(2)(B) requires the recipient to reside at the dwelling or usual place of abode. A visitor who lives elsewhere does not satisfy that condition.",
    [
     "Presence in the home for the evening is not residence.",
     "Suitable age and discretion and residence are separate conditions. Both are required.",
     "Hiring a sitter does not appoint the sitter as an agent authorized by law to receive process."]));

  bank.push(one(50, 1,
    "The defendant is away. A qualified server tapes the summons and complaint to the front door and leaves. Nobody receives them. The plaintiff relies on the federal methods for an adult and invokes no state service statute.",
    "Taping the papers to the door, with no resident receiving them, is not a federal method of serving an individual.",
    [
     "Door taping is the federal abode method, and no person at the home needs to take the papers in court at this stage.",
     "The federal personal-delivery method is satisfied by fixing papers to the last known door on this record at this stage.",
     "Any visible posting equals delivery to an agent authorized by appointment as these facts are pleaded at this stage."],
    "Rule 4(e)(2) allows personal delivery, leaving the papers with a resident of suitable age and discretion, or delivery to an authorized agent. Taping papers to an empty doorway is none of those methods.",
    [
     "Abode service requires leaving the papers with a resident, not attaching them to the door.",
     "Personal delivery means delivery to the individual, not to the building.",
     "A door has not been appointed as an agent for service of process."]));

  bank.push(one(51, 2,
    "Years ago the defendant signed a contract naming a local lawyer as the person authorized to receive service of process. A qualified server delivers the summons and complaint for this lawsuit to that lawyer.",
    "Delivery to the contractually named lawyer is proper, because that lawyer was appointed to receive service of process.",
    [
     "A contractual appointment is void, and service is proper solely by hand delivery to the defendant here on this record.",
     "The lawyer can receive service if the contract was signed after this complaint was filed, but not if it was earlier now.",
     "Authorization by appointment applies to corporations and not to an individual defendant on this record under these facts."],
    "Rule 4(e)(2)(C) permits delivery to an agent authorized by appointment or by law to receive service of process. A contract naming the lawyer is such an appointment.",
    [
     "The rule expressly allows an agent authorized by appointment. It does not limit individual service to in-hand delivery.",
     "The appointment may precede the lawsuit. The rule does not require the contract to postdate the complaint.",
     "Rule 4(e)(2)(C) is a method of serving an individual, not a corporate-only provision."]));

  bank.push(one(52, 3,
    "The defendant has counsel defending a different lawsuit in another state. A server delivers the summons and complaint for this new case to that lawyer. The defendant never authorized the lawyer to accept service.",
    "The delivery does not serve the defendant, because counsel in another case is not an agent authorized to receive service.",
    [
     "Every lawyer who represents a person in any matter is an agent authorized by law to receive service in new cases today now.",
     "Appearance by counsel in a different suit waives formal service in every later suit in this proceeding under these facts.",
     "The delivery is proper abode service if the lawyer's office is busy and staffed under the governing rule under these facts."],
    "Rule 4(e)(2)(C) requires an agent authorized by appointment or by law. Representation in a different case does not, by itself, confer authority to accept service of a new summons.",
    [
     "Authority to accept service is not implied from representation in unrelated litigation.",
     "An appearance in another lawsuit does not waive service of process in this one.",
     "A law office is not the defendant's dwelling, and staff presence does not convert the delivery into abode service."]));

  bank.push(one(53, 0,
    "The suit is pending in federal court in Oregon. The defendant is served while physically in Nevada. Oregon and Nevada prescribe different methods for serving a summons. Counsel asks which state's service law may be followed.",
    "The plaintiff may follow Oregon law, where the district court sits, or Nevada law, where service is made.",
    [
     "The plaintiff may follow the service law of any state in which the defendant owns property in court here.",
     "Federal individual service forbids every state method, including the methods of Oregon and Nevada here now.",
     "Nevada law is unavailable because the forum is Oregon, and Oregon law is the single permissible state method."],
    "Rule 4(e)(1) permits service by following state law for serving a summons in the courts of general jurisdiction of the state where the district court is located or where service is made.",
    [
     "Property ownership in a third state does not add that state's service law under Rule 4(e)(1).",
     "Rule 4(e)(1) authorizes state methods. It does not forbid them.",
     "The rule offers two state-law choices, the forum state and the state of service, not a single one."]));

  bank.push(one(54, 1,
    "The federal action is in Oregon, and the papers are delivered in Nevada. The defendant lives in Idaho. Idaho allows a mail method that neither Oregon nor Nevada allows. The plaintiff uses that Idaho method and nothing else.",
    "The Idaho method is unavailable, because Idaho is neither the court's state nor the state where the papers were delivered.",
    [
     "The defendant's home state supplies a third service statute that a federal plaintiff may choose in every case at this stage.",
     "Idaho's method is proper because Rule 4 incorporates the service law of every state connected to any party on this record.",
     "Mail is a federal method under the individual-service list, so the Idaho statute is unnecessary anyway in this proceeding."],
    "Rule 4(e)(1) limits state-law methods to the state where the district court is located and the state where service is made. The defendant's domicile is not an independent choice, and Rule 4(e)(2) does not list mail.",
    [
     "The home state is not one of the two states Rule 4(e)(1) names.",
     "Connection to a party is not the test. The test is the court's state or the state of service.",
     "Mail is not among the federal methods in Rule 4(e)(2). It is available when a qualifying state's law allows it, and Idaho's law does not qualify here."]));

  bank.push(one(55, 2,
    "Oregon, where this district court sits, allows service of a summons by certified mail that produces a signed receipt. The plaintiff follows that Oregon statute exactly. The federal list of ways to serve an individual does not mention mail.",
    "The Oregon statute may be used, because the federal rule permits service law of the state where the district court sits.",
    [
     "Mail is forbidden in federal court even when the forum state's courts of general jurisdiction allow it under these facts.",
     "The plaintiff may use the Oregon mail statute for a case pending in a different state, with no other connection today now.",
     "Certified mail counts as personal delivery under the federal individual-service list on this record in this proceeding now."],
    "Rule 4(e)(1) authorizes following state law in the state where the district court is located. That path is independent of the federal methods listed in Rule 4(e)(2), which do not include mail.",
    [
     "The state-law path is available in federal court. Compliance with a qualifying state statute is service under Rule 4(e)(1).",
     "Oregon's statute is available here because the district court sits in Oregon, not because a plaintiff may export it to any forum.",
     "Mail is not personal delivery under Rule 4(e)(2)(A). It is sustained here by the state-law path."]));

  bank.push(one(56, 3,
    "Last year the defendant sold her house and moved into an apartment in another city, where she now lives. A server leaves the summons and complaint at the sold house with the buyer, who resides there. The plaintiff invokes federal abode service.",
    "The sold house is no longer her dwelling or usual place of abode, so the delivery does not complete abode service.",
    [
     "A house the defendant once owned remains her usual place of abode for service after a completed sale and move now.",
     "The buyer's residence in the house makes the delivery proper abode service on the former owner here at this stage.",
     "Abode service may be made at any address that appears on an old deed here as these facts are pleaded at this stage."],
    "Rule 4(e)(2)(B) looks to the individual's dwelling or usual place of abode at the time of service. After a permanent move, the former house is neither, even if the buyer lives there and is a suitable person.",
    [
     "A completed move ends the former house's status as the dwelling or usual place of abode.",
     "The recipient must reside at the defendant's dwelling. Residence at someone else's house is not enough.",
     "An old deed address is not a substitute for the current dwelling or usual place of abode."]));

  bank.push(one(57, 0,
    "The defendant is a corporation that has not waived service. A qualified server hands the summons and the complaint to the corporation's president at headquarters. No state statute is invoked.",
    "Delivery to the president is proper, because a corporate officer may receive service for the corporation.",
    [
     "A president may receive service for herself as an individual and not for the corporation on this record now.",
     "Corporate service requires mailing, and hand delivery to an officer is ineffective in this proceeding now.",
     "The server had to leave the papers at the president's house with a family member in this proceeding here."],
    "Rule 4(h)(1)(B) authorizes delivery of the summons and complaint to an officer of the corporation. The president is an officer.",
    [
     "Delivery to an officer is a method of serving the corporation, not a method limited to individual capacity.",
     "The federal corporate method is delivery to an officer or proper agent. A mailing is an extra step in the narrower case of a statutory agent whose statute requires it.",
     "Rule 4(h) does not adopt abode service at an officer's house as the way to serve the corporation."]));

  bank.push(one(58, 1,
    "A qualified server hands the summons and complaint to a corporation's registered agent, whom the corporation appointed to receive process. The corporation has not waived service.",
    "Delivery to that registered agent is proper service on the corporation here under the governing rule.",
    [
     "A registered agent may receive mail for the company but may not receive a summons in this proceeding.",
     "Appointment by the corporation is ineffective unless a judge also approves the agent after the suit is filed.",
     "The server still has to deliver a second copy to a director on the same day under the governing rule."],
    "Rule 4(h)(1)(B) permits delivery to an agent authorized by appointment or by law to receive service of process. A registered agent appointed for that purpose qualifies.",
    [
     "Receiving service is the point of a registered agent's appointment.",
     "The rule does not require post-filing judicial approval of an agent the corporation has appointed.",
     "Delivery to the appointed agent completes the federal method. A same-day delivery to a director is not an additional requirement."]));

  bank.push(one(59, 2,
    "A qualified server hands the summons and complaint to a lobby receptionist at corporate headquarters. She is not an officer, not a managing or general agent, and not authorized to receive service. No state statute and no waiver are involved.",
    "Delivery to that receptionist does not satisfy the federal method of serving a corporation in court.",
    [
     "Any person employed at headquarters may receive service for the corporation under the governing rule.",
     "A receptionist is a managing agent by virtue of greeting visitors here today under the governing rule.",
     "Leaving papers with the receptionist is abode service on the corporation as these facts are pleaded."],
    "Rule 4(h)(1)(B) requires delivery to an officer, a managing or general agent, or another agent authorized to receive service. A receptionist without that status is not enough.",
    [
     "Employment at the building does not confer authority to receive process.",
     "Greeting visitors is not the responsibility that makes a person a managing or general agent.",
     "The federal corporate rule does not use abode service, and a lobby is not a dwelling in any event."]));

  bank.push(one(60, 3,
    "The plaintiff mails the summons and complaint to a corporation's headquarters and uses no state service statute. The plaintiff says the mailing itself satisfies the federal method of serving a corporation. No waiver was requested.",
    "A mailing by itself does not meet the federal corporate method, which calls for delivery to an officer or a proper agent.",
    [
     "First-class mail to headquarters is the federal corporate method in Rule 4(h)(1)(B) in this proceeding under these facts.",
     "Mailing is proper corporate service because individuals may sometimes be served by mail under a state statute at this stage.",
     "The mailing counts as delivery to every officer whose office is in the building under the governing rule under these facts."],
    "Rule 4(h)(1)(B) requires delivery to an officer, a managing or general agent, or an authorized agent. Mail alone is not that delivery. State-law mail, if available, would have to be invoked under Rule 4(h)(1)(A), which this plaintiff did not do.",
    [
     "Rule 4(h)(1)(B) does not list mail as the federal method.",
     "A state mail statute for individuals does not rewrite the federal corporate method the plaintiff chose to rely on.",
     "Mail addressed to a building is not delivery to a particular officer or agent."]));

  bank.push(one(61, 0,
    "A statute names the secretary of state as an agent to receive process for a corporation and also requires a separate mailing to the corporation. The plaintiff delivers the summons and complaint to the secretary of state and does not mail a copy. The plaintiff relies on the federal corporate method for a statutory agent.",
    "Service is incomplete, because the statute requires the mailing and the federal method calls for that mailing too.",
    [
     "Delivery to the secretary of state finishes service whenever a statute also mentions a mailing here at this stage.",
     "The mailing requirement is a state courtesy, and federal service ignores it under the governing rule at this stage.",
     "The plaintiff may skip both the secretary and the mailing and rely on a newspaper ad on this record at this stage."],
    "Rule 4(h)(1)(B) requires that if the agent is one authorized by statute and the statute so requires, the plaintiff also mail a copy to the defendant. Stopping after delivery to the secretary of state omits that required mailing.",
    [
     "When the statute requires the mailing, delivery to the statutory agent alone does not finish the federal method.",
     "The federal rule expressly picks up a statutory mailing requirement. It does not discard it.",
     "A newspaper advertisement is not service on a corporation under Rule 4(h)(1)(B)."]));

  bank.push(one(62, 1,
    "No state statute is invoked, and the corporation has not waived service. A server leaves the summons and complaint at the chief executive's house with the executive's spouse, who lives there and is not an officer or agent of the corporation.",
    "Leaving the papers with the spouse fails to serve the corporation, because the spouse is not an officer or process agent.",
    [
     "Abode service at an officer's house is a federal method of serving the corporation in this proceeding under these facts now.",
     "The spouse of a chief executive is automatically a managing agent of the company in this proceeding under these facts now.",
     "Any adult in an officer's household may accept corporate service under the federal rule on this record under these facts."],
    "Rule 4(h)(1)(B) requires delivery to an officer, a managing or general agent, or an authorized agent. Rule 4(h)(1)(A) borrows state individual-service law, not the federal abode method. The spouse is none of the persons who may receive corporate service on these facts.",
    [
     "The federal corporate rule does not incorporate abode service from Rule 4(e)(2)(B).",
     "Marriage to an officer does not make the spouse a managing agent.",
     "Household status is the abode-service idea, and it is not the federal test for serving a corporation."]));

  bank.push(one(63, 2,
    "A parent company and its wholly owned subsidiary are separate corporations. A server delivers the summons and complaint, naming the parent, to the subsidiary's registered agent. Nothing shows the subsidiary was appointed to accept service for the parent.",
    "The parent has not been served, because ownership alone does not make the subsidiary an agent for the parent's process.",
    [
     "Service on a wholly owned subsidiary is service on the parent in every case under the governing rule under these facts.",
     "The subsidiary's registered agent is automatically a managing agent of the parent in this proceeding under these facts.",
     "Naming the parent on papers delivered to the subsidiary completes service without an agency relationship at this stage."],
    "Rule 4(h)(1)(B) serves a corporation through its own officer, managing or general agent, or authorized agent. A separate subsidiary is not that person merely because the parent owns it, and the caption does not create an appointment.",
    [
     "Separate incorporation matters. Ownership does not collapse service of process.",
     "The subsidiary's agent is appointed for the subsidiary. That appointment does not automatically extend to the parent.",
     "The name on the papers does not substitute for delivery to a proper recipient for the parent."]));

  bank.push(one(64, 3,
    "The defendant is a partnership sued under a common name. It has not waived service. A qualified server hands the summons and complaint to a general partner who manages the firm's daily business. No state statute is invoked.",
    "The delivery is proper, because a general partner who manages the firm is a managing agent of the partnership.",
    [
     "A partnership may be served by publication and not by delivery to a general partner in this proceeding at this stage.",
     "Service on a partnership requires delivery to every partner on the same day under the governing rule at this stage.",
     "A managing general partner may receive service for himself and not for the firm under the governing rule here."],
    "Rule 4(h) covers a partnership subject to suit under a common name and permits delivery to a managing or general agent. A general partner who runs the daily business fits that description.",
    [
     "Publication is not the federal method. Delivery to a managing agent is.",
     "The rule does not require same-day delivery to every partner.",
     "Delivery to the managing partner is a method of serving the partnership, not a purely individual service."]));

  bank.push(one(65, 0,
    "The action is filed in the District of Colorado. The defendant is subject to the jurisdiction of a Colorado court of general jurisdiction. A summons has been served.",
    "Personal jurisdiction exists under the provision that borrows the reach of courts where the district court sits.",
    [
     "Federal personal jurisdiction fails because the defendant was not served by a marshal on this record at this stage.",
     "The Colorado court's reach is irrelevant once the complaint invokes a federal procedural rule today at this stage.",
     "Service of a summons establishes personal jurisdiction in every federal district, regardless of Colorado at this stage."],
    "Rule 4(k)(1)(A) provides that serving a summons establishes personal jurisdiction over a defendant who is subject to the jurisdiction of a court of general jurisdiction in the state where the district court is located.",
    [
     "The identity of the server is a Rule 4(c) question. It is not what Rule 4(k)(1)(A) uses to test territorial reach.",
     "Rule 4(k)(1)(A) makes the forum state's reach the ordinary territorial test.",
     "Service does not create personal jurisdiction in districts unrelated to the forum state's courts."]));

  bank.push(one(66, 1,
    "The action is filed in the District of Colorado. The defendant is handed the papers in Utah under a Utah delivery statute. Colorado courts of general jurisdiction would not have jurisdiction over that defendant. The plaintiff says the Utah statute creates personal jurisdiction in the Colorado federal court.",
    "The Utah statute does not supply jurisdiction. The territorial test asks whether Colorado's courts could exercise it.",
    [
     "Any state statute used to deliver papers creates personal jurisdiction in the federal court where the case was filed.",
     "Domestic delivery creates personal jurisdiction in the filing district with no regard to the forum state's courts now.",
     "Utah's long-arm becomes Colorado's long-arm because the papers crossed a state line in this proceeding at this stage."],
    "Rule 4(e)(1) can make Utah's method a valid way to deliver the papers, because service was made in Utah. Rule 4(k)(1)(A) still asks whether the defendant is subject to jurisdiction in Colorado, the state where the district court sits. The delivery statute does not answer that question.",
    [
     "A service statute governs manner of delivery. It is not a grant of personal jurisdiction in a different state's federal court.",
     "Domestic service does not, by itself, satisfy Rule 4(k)(1)(A) when the forum state's courts could not exercise jurisdiction.",
     "The state of service does not lend its jurisdictional reach to the state where the district court sits."]));

  bank.push(one(67, 2,
    "The action is filed in the District of Maine. No Maine court of general jurisdiction would have jurisdiction over the defendant. No federal statute authorizes nationwide service. The plaintiff relies on the ordinary provision that borrows the forum state's territorial reach.",
    "That ordinary provision does not reach a defendant whom Maine's courts of general jurisdiction could not reach.",
    [
     "Filing in federal court widens territorial reach past the courts of the state where the district court sits now.",
     "The ordinary provision reaches any defendant found inside the United States, including this one here at this stage.",
     "A federal forum ignores the state courts' reach whenever the claim is pleaded in federal court here at this stage."],
    "Rule 4(k)(1)(A) establishes personal jurisdiction when the defendant is subject to jurisdiction in a court of general jurisdiction in the state where the district court is located. If Maine's courts could not exercise jurisdiction, that provision does not.",
    [
     "The ordinary provision borrows the forum state's reach. It does not enlarge it.",
     "Presence somewhere in the United States is not the test under Rule 4(k)(1)(A).",
     "Pleading in federal court does not discard the state-court limit in Rule 4(k)(1)(A)."]));

  bank.push(one(68, 3,
    "The defendant timely returned a waiver, and the plaintiff filed it. The defendant is subject to jurisdiction in the courts of the state where this district court sits. The plaintiff asks what territorial effect the filed waiver has.",
    "The filed waiver has the same territorial effect that serving a summons would have under the jurisdictional limits.",
    [
     "A filed waiver is a consent to suit in every federal district in the country under the governing rule at this stage.",
     "A waiver has no territorial effect, so the plaintiff has to accomplish a separate delivery to support jurisdiction.",
     "Filing the waiver establishes personal jurisdiction even if no state court and no federal statute could reach the defendant."],
    "Rule 4(k) states that serving a summons or filing a waiver of service establishes personal jurisdiction over a defendant who meets one of its provisions. The waiver does not reach more broadly than service, and it does reach as far as service when the defendant is amenable.",
    [
     "The waiver is not a nationwide consent. Rule 4(d)(5) preserves a personal-jurisdiction objection, and Rule 4(k) sets the territorial limits.",
     "Filing the waiver is itself the event Rule 4(k) treats as establishing personal jurisdiction, to the same extent as service. A second service is not required for that territorial effect.",
     "The waiver does not create amenability the territorial provisions do not already supply."]));

  bank.push(one(69, 0,
    "A federal antitrust statute authorizes service of process wherever the corporate defendant may be found in the United States. The defendant is served in a distant state and would not be subject to jurisdiction in the courts of the state where the district court sits.",
    "That nationwide-service statute supplies personal jurisdiction without any help from the forum state's courts.",
    [
     "The antitrust service provision is useless unless the forum state's courts could also reach the defendant now.",
     "Nationwide service statutes create personal jurisdiction in state court and remove the case from federal court.",
     "The statute's service authorization has no effect on whether the court has personal jurisdiction here at this stage."],
    "Rule 4(k)(1)(C) provides that serving a summons establishes personal jurisdiction when authorized by a federal statute. A statute authorizing nationwide service therefore supplies jurisdiction even when the forum state's courts could not.",
    [
     "The point of Rule 4(k)(1)(C) is that the federal statute, not the forum state's long-arm, authorizes the reach.",
     "The statute is a federal service authorization. It does not transfer the action to state court.",
     "Rule 4(k)(1)(C) is a personal-jurisdiction provision. The statute's service authorization is what triggers it."]));

  bank.push(one(70, 1,
    "The complaint asserts a federal claim, and subject-matter jurisdiction rests on the general federal-question statute, which contains no service-of-process provision. The defendant is outside the forum state's courts. The plaintiff says every federal claim carries nationwide service.",
    "The general federal-question statute does not authorize nationwide service, so that territorial provision is not triggered.",
    [
     "Every claim arising under federal law includes nationwide service as a silent term in this proceeding under these facts now.",
     "The general federal-question statute is itself the nationwide-service statute described in the territorial rule today here.",
     "A federal claim may be served nationwide because state borders do not apply to federal questions here in this proceeding now."],
    "Rule 4(k)(1)(C) applies when a federal statute authorizes the service. The general federal-question grant is a subject-matter provision. It does not authorize nationwide service of process.",
    [
     "Nationwide service is not implied from the existence of a federal claim.",
     "The general federal-question statute lacks a service-of-process authorization, so it is not the statute Rule 4(k)(1)(C) describes.",
     "A federal claim does not erase Rule 4(k). Without a nationwide-service statute, the plaintiff needs another provision, such as the forum state's reach."]));

  bank.push(one(71, 2,
    "Congress authorized nationwide service in the statute sued on, and the defendant was served under that statute. The defendant has substantial contacts with the United States as a whole and almost none with the forum state, and argues that the forum state's long-arm is the constitutional ceiling.",
    "The forum state's long-arm does not cap that nationwide statute, and due process looks to contacts with the nation.",
    [
     "Such a statute passes constitutional muster when the forum long-arm would also reach the defendant, and not otherwise.",
     "Nationwide service repeals every constitutional limit on where a federal court may proceed in court on this record.",
     "Contacts with the United States are irrelevant, and contacts with the forum state are the sole constitutional measure."],
    "Rule 4(k)(1)(C) lets the federal statute supply personal jurisdiction past the forum state's courts. The remaining constitutional limit, applied by the courts under the Fifth Amendment, looks to the defendant's contacts with the United States rather than reimposing the forum long-arm.",
    [
     "Requiring the forum long-arm would erase the nationwide authorization Rule 4(k)(1)(C) exists to enforce.",
     "Due process still constrains a nationwide-service statute. The statute does not repeal the Constitution.",
     "Under a nationwide-service statute, forum-state contacts are not the constitutional measure. Contacts with the United States are."]));

  bank.push(one(72, 3,
    "A foreign manufacturer is sued on a federal statute. It is not subject to personal jurisdiction in any state's courts. Its contacts with the United States as a whole would make jurisdiction consistent with the Constitution and federal law. A summons is served.",
    "The federal-claim fallback applies: no state court would have jurisdiction, and the constitutional conditions are met.",
    [
     "The fallback applies to a federal claim even when a state court would also have personal jurisdiction under these facts.",
     "The fallback is unavailable unless the manufacturer is subject to at least one state's courts today under these facts.",
     "A foreign manufacturer can be reached on a federal claim without any constitutional limit on this record at this stage."],
    "Rule 4(k)(2) covers a claim arising under federal law when the defendant is not subject to jurisdiction in any state's courts of general jurisdiction and exercising jurisdiction is consistent with the United States Constitution and laws.",
    [
     "If any state's courts would have jurisdiction, Rule 4(k)(2) does not apply. The plaintiff uses the ordinary state-reach provision in a proper state.",
     "The fallback requires the opposite: that no state's courts would have jurisdiction.",
     "Rule 4(k)(2)(B) keeps the constitutional and statutory limit. It is an element of the fallback, not an option."]));

  bank.push(one(73, 0,
    "The same foreign manufacturer faces a state-law contract claim and no federal claim. It is not subject to jurisdiction in any state's courts. The plaintiff invokes the fallback written for claims arising under federal law.",
    "The fallback does not apply to a claim arising under state law, so it does not supply personal jurisdiction here.",
    [
     "The fallback reaches every claim, state or federal, against a defendant who is beyond every state's courts today.",
     "A state-law claim against a foreign manufacturer is treated as a federal claim for territorial purposes at this stage.",
     "The fallback applies because the manufacturer is foreign, whatever the source of the claim in court at this stage."],
    "Rule 4(k)(2) opens with a claim that arises under federal law. A state-law contract claim does not qualify, even if no state court would have personal jurisdiction.",
    [
     "The fallback is limited to federal claims. State-law claims are outside its text.",
     "The source of the claim stays state law. Territorial rules do not recharacterize it as federal.",
     "Foreign status does not expand Rule 4(k)(2) beyond federal claims."]));

  bank.push(one(74, 1,
    "A foreign manufacturer is subject to personal jurisdiction in the courts of Illinois and in no other state. The plaintiff files a federal claim in the District of Arizona, whose state courts would lack jurisdiction, and invokes the fallback for defendants beyond every state.",
    "The fallback is unavailable because an Illinois court of general jurisdiction could already reach the manufacturer.",
    [
     "The fallback lets the plaintiff choose any federal district once the claim is federal, including Arizona at this stage.",
     "Illinois jurisdiction is irrelevant if the plaintiff prefers a different state's federal court here on this record.",
     "The fallback applies whenever the forum state itself lacks jurisdiction, even if another state has it at this stage."],
    "Rule 4(k)(2) requires that the defendant not be subject to jurisdiction in any state's courts of general jurisdiction. Illinois amenability defeats the fallback. The plaintiff may use Rule 4(k)(1)(A) in a district located in a state, such as Illinois, whose courts could exercise jurisdiction.",
    [
     "A federal claim does not authorize a free choice of district under Rule 4(k)(2) when a state court would have jurisdiction.",
     "Amenability in Illinois is the fact that makes the fallback unavailable.",
     "The test is any state, not merely the forum state. Another state's jurisdiction is enough to take the case outside Rule 4(k)(2)."]));

  bank.push(one(75, 2,
    "Ninety-five days after the complaint was filed, a domestic defendant still has not been served, and no waiver has been filed. The plaintiff has not asked for more time.",
    "The 90-day period has run, so after notice the court may dismiss without prejudice as to that defendant or set a new date.",
    [
     "The service period is 120 days, so day 95 is still timely here today in court under the governing rule in this proceeding.",
     "The period is 60 days, matching the domestic waiver-return period, and dismissal is with prejudice here under these facts.",
     "The court may dismiss on day 95 with prejudice and without telling the plaintiff in this proceeding under these facts now."],
    "Rule 4(m) gives 90 days after the complaint is filed. If the defendant is not served, the court, on motion or on its own after notice to the plaintiff, must dismiss without prejudice against that defendant or order that service be made within a specified time.",
    [
     "The period has been 90 days since the 2015 amendment. It is not 120.",
     "Sixty days is a waiver-return figure, not the service deadline, and a Rule 4(m) dismissal is without prejudice.",
     "The court gives the plaintiff notice before a dismissal on its own motion, and the dismissal is without prejudice."]));

  bank.push(one(76, 3,
    "The plaintiff shows that the domestic defendant actively evaded the process server through the entire 90 days and that the plaintiff kept attempting service. The plaintiff seeks more time and establishes good cause.",
    "Good cause having been shown, the court is required to extend the time for service for an appropriate period.",
    [
     "Good cause is noted and then ignored, because the 90th day ends the court's power to extend in court at this stage.",
     "Evasion by the defendant is not a circumstance that can amount to good cause under the governing rule at this stage.",
     "An extension for good cause is limited to one extra day here today in court under the governing rule at this stage."],
    "Rule 4(m) provides that if the plaintiff shows good cause for the failure, the court must extend the time for service for an appropriate period. Active evasion plus continued efforts is good cause.",
    [
     "Good cause makes the extension obligatory. The court does not lose the power to extend.",
     "Evasion is a classic reason the plaintiff could not complete service despite diligence.",
     "The rule calls for an appropriate period, not a one-day cap."]));

  bank.push(one(77, 0,
    "The 90 days expired without service on a domestic defendant. The plaintiff offers no reason for the delay and does not claim good cause. The court is considering what it may do.",
    "Without good cause, the court may dismiss without prejudice or set a new date, and an extension is not required.",
    [
     "Absent good cause, dismissal with prejudice is the single authorized outcome under the governing rule at this stage.",
     "Absent good cause, the court loses all authority either to dismiss or to allow more time on this record at this stage.",
     "Absent good cause, the court is required to extend the deadline for as long as the plaintiff prefers at this stage."],
    "Rule 4(m) directs the court, after notice, to dismiss without prejudice or to order service within a specified time. An extension becomes obligatory if the plaintiff shows good cause. Without good cause, the court has the choice and need not extend.",
    [
     "The dismissal Rule 4(m) authorizes is without prejudice, and dismissal is not the only choice.",
     "The court retains authority to dismiss without prejudice or to set a new deadline.",
     "An obligatory extension is the consequence of good cause, which is absent here."]));

  bank.push(one(78, 1,
    "The defendant is in Brazil. Ninety-five days after filing, the plaintiff is pursuing service in that country under the rule for service abroad. The defendant moves to dismiss under the 90-day deadline for domestic service.",
    "The 90-day deadline does not apply to service in a foreign country under the foreign-service provisions.",
    [
     "Day 95 requires dismissal of a foreign defendant under the same 90-day rule used for domestic service now.",
     "Service abroad is excused from every timing rule, including dismissal where the plaintiff made no attempt to serve.",
     "The foreign-service exception applies after a waiver request has been refused, and it does not apply before."],
    "Rule 4(m) states that the subdivision does not apply to service in a foreign country under Rule 4(f), Rule 4(h)(2), or Rule 4(j)(1). The 90-day deadline is therefore not a basis to dismiss this attempt.",
    [
     "The rule exempts foreign-country service from the 90-day limit.",
     "The exemption is from the 90-day rule. It does not promise that a plaintiff who never attempts foreign service is beyond every other case-management power.",
     "The foreign-service exemption does not depend on a waiver request. Waiver and the 4(m) exemption are separate."]));

  bank.push(one(79, 2,
    "A nonparty adult personally handed the summons and the complaint to the domestic defendant. The server never filed an affidavit. The defendant moves to quash, arguing that the missing affidavit voids the delivery.",
    "The missing affidavit does not undo service that already complied with the rule, and the proof may be supplied later.",
    [
     "Service is void unless the affidavit is filed on the same day as the delivery under the governing rule at this stage.",
     "An affidavit creates the service, so a missing affidavit means no service occurred in this proceeding on this record.",
     "The court is forbidden to permit a late affidavit or an amendment of the proof under the governing rule at this stage."],
    "Rule 4(l)(3) provides that failure to prove service does not affect the validity of service. The court may permit proof of service to be amended, which includes allowing the missing affidavit to be filed.",
    [
     "The rule does not impose a same-day filing condition on validity.",
     "The service is the delivery that complied with Rule 4. The affidavit is proof, not the event that creates service.",
     "Rule 4(l)(3) expressly permits the proof to be amended."]));

  bank.push(one(80, 3,
    "The server's affidavit says the papers were left with a resident of the defendant's home. The recipient was in fact a guest who lives elsewhere. The affidavit is detailed and notarized. The defendant moves to quash. The plaintiff relied on the federal abode method.",
    "The affidavit does not make the delivery valid, because proof of service does not cure a method the rule does not allow.",
    [
     "A notarized affidavit cures delivery to a guest who does not reside in the home under the governing rule on this record.",
     "Validity follows the affidavit, so the court does not look at who actually received the papers here in this proceeding now.",
     "Quashing is unavailable whenever any affidavit has been filed, even if the facts in it are wrong here under these facts."],
    "Rule 4(l)(3) separates proof from validity. Failure to prove valid service does not undo valid service, and a polished proof does not validate a delivery that missed Rule 4(e)(2)(B)'s residence requirement.",
    [
     "Notarization does not convert a nonresident guest into a resident.",
     "The court tests the delivery against the rule. The affidavit is evidence, not the definition of validity.",
     "An affidavit can be filed and still describe service that did not comply. Filing it is not a bar to a motion to quash."]));

  bank.push(two(81, [0,1],
    "A trust accounting will bind two groups. One group is listed, with current street addresses, in the fiduciary's book. The other group cannot be located after a diligent search of the available records.",
    [
     "Mail sent to the street addresses in the book is the notice due the beneficiaries the fiduciary can already locate.",
     "Publication can be constitutionally adequate for beneficiaries a diligent search cannot locate here.",
     "A newspaper advertisement binds the beneficiaries whose current addresses are already in the book here.",
     "Hand delivery to every listed beneficiary is required before an accounting judgment may be entered here.",
     "Proof of actual receipt is a precondition to binding a beneficiary who was mailed at a current address.",
     "The accounting caption, standing alone, justifies newspaper notice to persons with known addresses here."],
    [
     "Mullane requires a method reasonably calculated to apprise known persons, and mail to addresses in hand is that method.",
     "Mullane upholds publication for persons whose whereabouts cannot with due diligence be ascertained."],
    [
     "Publication is the method Mullane rejected for beneficiaries whose addresses are already known.",
     "Mullane did not require personal service on every known beneficiary of a large fund.",
     "Actual receipt is not an element of the Mullane standard.",
     "The caption does not control. Known addresses call for mail rather than newspaper notice."]));

  bank.push(two(82, [2,3],
    "A tax commissioner learned, before any auction of a parcel, that the certified warning had come back unclaimed. Counsel is sorting which follow-up efforts meet the constitutional standard and which demands go beyond it.",
    [
     "Sending the warning again by ordinary mail, with no signature required, is a reasonable additional step.",
     "Attaching the warning to the front door of the parcel is a reasonable additional step before the auction.",
     "A search of the phone book and the income-tax rolls is a constitutional requirement on these facts here.",
     "Taking no further step is acceptable if the owner failed to file a new address under the governing rule.",
     "A legal advertisement, with nothing more, completes the duty created by the returned certified warning.",
     "The commissioner has to produce the owner's signed admission that the warning was read on this record."],
    [
     "Jones v. Flowers identified resending by regular mail as a reasonable follow-up when certified mail returns unclaimed.",
     "Jones also identified posting on the front door as a reasonable additional step before the sale."],
    [
     "Jones declined to require a phone-book search or a search of income-tax rolls.",
     "The owner's stale address does not excuse the State once it knows the certified mailing failed.",
     "Jones treated newspaper publication as an unreliable follow-up, not as completion of the duty.",
     "Actual receipt, and a signed admission of reading, are not the constitutional test."]));

  bank.push(two(83, [4,5],
    "One lender recorded a mortgage that prints its name and a mailing address. Another claimant holds an unrecorded interest, and a reasonable search reveals neither a name nor an address. A tax sale is approaching.",
    [
     "The recorded lender should be notified by mail, or an equally reliable means, at the address in the public record.",
     "Newspaper notice can suffice for the unrecorded claimant who cannot reasonably be identified in court.",
     "Both claimants are in the same position, and newspaper notice is enough for the recorded lender here.",
     "The recorded lender's commercial experience excuses the county from mailing that lender on this record.",
     "Personal service by a sheriff is the constitutional minimum for the recorded lender in this proceeding.",
     "The unrecorded claimant whose identity cannot be found is entitled to the same mailed notice as the recorded lender."],
    [
     "Mennonite requires mail, or other means as certain to ensure actual notice, when the mortgagee's name and address are reasonably ascertainable.",
     "Where a claimant cannot reasonably be identified, Mullane and Mennonite leave publication as a permissible method."],
    [
     "The recorded lender is not in the same position as an unidentifiable claimant. Publication is not enough for the recorded lender.",
     "Mennonite holds that commercial sophistication does not reduce the notice owed to a reasonably ascertainable mortgagee.",
     "Personal service is above the mail minimum Mennonite described.",
     "Mail is tied to reasonable ascertainability. An unidentifiable claimant is the publication case, not the mail case."]));

  bank.push(two(84, [0,2],
    "Forcible-detainer papers were tacked to apartment doors in a complex where youngsters often pulled the sheets down before occupants saw them. Postal delivery was cheap and available, and the housing office did not use it.",
    [
     "Under those circumstances, tacking papers to the doors was not reasonably calculated to inform the occupants.",
     "The availability of postal delivery was part of why that tacking practice failed the constitutional test.",
     "Tacking a paper to a door satisfies due process in every residential building, whatever later happens to the paper.",
     "Occupants who suffer defaults have to prove first that they asked the office whether a case existed.",
     "A statute that mentions tacking ends the inquiry, even if the sheets are regularly removed in court.",
     "The decision forbids every later procedure that includes any door posting, even one paired with postal delivery."],
    [
     "Greene v. Lindsey holds that posting was not reasonably calculated to give notice where the papers were often removed before tenants saw them.",
     "Greene weighed the availability of the mails, an efficient and inexpensive alternative the State did not use."],
    [
     "Greene is circumstance-specific. It does not bless posting in every building.",
     "The Constitution does not put a duty of inquiry on the tenant when the chosen method is unlikely to inform.",
     "Statutory mention of a method does not save it if the method is not reasonably calculated to apprise.",
     "Greene did not condemn every procedure that uses a posting, and it faulted the failure to use the mail."]));

  bank.push(two(85, [1,3],
    "Several people offer to carry a summons and complaint in a federal civil action. One is the plaintiff. One is the plaintiff's lawyer, age 40, who is not a named party. One is a 16-year-old neighbor.",
    [
     "Any person who is at least 18 years old and not a party may serve the summons and the complaint here.",
     "The plaintiff is a party and therefore is not a proper person to serve the summons and complaint here.",
     "The plaintiff's lawyer is barred from serving because representation makes the lawyer a party today.",
     "The 16-year-old neighbor may serve because nonparty status is the single condition in the rule here.",
     "Service is effective when a United States marshal carries the papers, and it is ineffective otherwise.",
     "The plaintiff may serve if the defendant accepts the papers without an immediate objection in court."],
    [
     "Rule 4(c)(2) authorizes service by any person who is at least 18 years old and not a party.",
     "The same sentence excludes a party, and the plaintiff is a party."],
    [
     "A lawyer is not a party merely because she represents one, so the age and nonparty conditions can be met.",
     "Age is an independent condition. A 16-year-old fails it even though the neighbor is not a party.",
     "Marshal service is an additional option under Rule 4(c)(3). It is not the exclusive method.",
     "The defendant's silence does not authorize service by a party."]));

  bank.push(two(86, [0,4],
    "Two waiver requests were mailed on Monday. One went to a house in Arizona, inside a judicial district of the United States. The other went to a house in Portugal, outside any such district.",
    [
     "The Arizona recipient is entitled to at least 30 days after the request was sent to return the waiver.",
     "The Portugal recipient is entitled to at least 60 days after the request was sent to return the waiver.",
     "Both recipients share one return period of 30 days, because the complaint was filed in federal court.",
     "Both recipients share one return period of 60 days, because waiver is a uniform courtesy on this record.",
     "The Portugal recipient may not be asked to waive, so no return period applies under the governing rule.",
     "The Arizona period runs from the day the form is signed, not from the day the request was sent here."],
    [
     "Rule 4(d)(1)(F) requires at least 30 days when the request is sent inside a judicial district of the United States.",
     "The same clause requires at least 60 days when the request is sent outside any judicial district of the United States."],
    [
     "The place of sending changes the minimum period. Filing in federal court does not collapse the two periods.",
     "The longer period is for a request sent abroad. It is not a uniform period for every recipient.",
     "A defendant subject to service abroad may be asked to waive, and the rule supplies the 60-day return period.",
     "The period runs from sending. The date of signature does not start the clock."]));

  bank.push(two(87, [1,5],
    "A defendant living in the United States timely returns a proper waiver of service. The disputes afterward are the deadline for the answer and a motion challenging personal jurisdiction.",
    [
     "The answer is due 60 days after the waiver request was sent here today in court under the governing rule.",
     "The defendant may still contest personal jurisdiction after returning the waiver in this proceeding.",
     "The answer is due 21 days after the waiver is filed with the clerk here today under the governing rule.",
     "Returning the waiver consents to personal jurisdiction in the forum here as these facts are pleaded.",
     "The answer is due 90 days after sending, the period used when the request goes abroad on this record.",
     "A personal-jurisdiction motion is forfeited because a waiver replaces every Rule 12 defense in court."],
    [
     "Rule 4(d)(3) sets the domestic answer deadline at 60 days after the request was sent.",
     "Rule 4(d)(5) preserves an objection to personal jurisdiction despite the waiver of service."],
    [
     "The ordinary 21-day period, measured from filing, does not govern a timely waiver.",
     "Waiver of service is not consent to personal jurisdiction.",
     "Ninety days applies when the request is sent outside any judicial district of the United States.",
     "The service waiver does not erase a Rule 12(b)(2) objection."]));

  bank.push(two(88, [2,4],
    "A plaintiff in Florida sent a complete waiver request to a defendant in Florida. The defendant refused because the case seemed weak. The plaintiff later paid a process server and moved to recover the cost of that service.",
    [
     "The court is to impose the expenses later incurred in making service here as these facts are pleaded.",
     "The court is to impose the reasonable attorney fees of the motion brought to collect those service expenses.",
     "The court is to impose the attorney fees of the entire litigation as the waiver sanction on this record.",
     "Refusal is a default, and judgment may be entered without serving the defendant under the governing rule.",
     "A weak-looking case is good cause to refuse a complete waiver request here under the governing rule.",
     "The duty to avoid unnecessary service expenses rests on the plaintiff who filed the case on this record."],
    [
     "Rule 4(d)(2)(A) imposes the expenses later incurred in making service when a domestic defendant refuses without good cause.",
     "Rule 4(d)(2)(B) adds the reasonable expenses, including attorney's fees, of any motion required to collect those service expenses."],
    [
     "The fee award does not extend to the entire litigation.",
     "Refusal is not a default. The plaintiff still serves, and the consequence is monetary.",
     "A prediction about the merits is not good cause.",
     "Rule 4(d)(1) places the duty to avoid unnecessary expenses on the defendant, not on the plaintiff."]));

  bank.push(two(89, [3,5],
    "A server is choosing a federal method for an adult individual found inside a judicial district. No state statute is being used, and the defendant has not waived service.",
    [
     "Delivering the summons and the complaint into the individual's own hands is a proper method in court.",
     "Leaving both papers at the dwelling with a resident of suitable age and discretion is a proper method.",
     "Mailing both papers to the individual is, by itself, one of the federal methods on this list in court.",
     "Taping both papers to the door, with no person receiving them, is a federal method in this proceeding.",
     "Leaving both papers with a visitor who does not live in the dwelling is proper abode service in court.",
     "The plaintiff may carry out any of these deliveries personally here today as these facts are pleaded."],
    [
     "Rule 4(e)(2)(A) authorizes personal delivery of the summons and complaint to the individual.",
     "Rule 4(e)(2)(B) authorizes leaving them at the dwelling with someone of suitable age and discretion who resides there."],
    [
     "Mail is not listed in Rule 4(e)(2). It can be used when a qualifying state statute allows it, which is not this question.",
     "Door taping with no recipient is not personal delivery, abode service, or delivery to an agent.",
     "Abode service requires the recipient to reside at the dwelling. A visitor does not.",
     "Rule 4(c)(2) forbids service by a party, so the plaintiff cannot carry out the delivery."]));

  bank.push(two(90, [0,3],
    "A federal case is pending in Wisconsin. The defendant is handed papers while standing in Minnesota. Counsel is comparing state statutes that prescribe how a summons may be delivered.",
    [
     "Wisconsin service law may be followed because the district court is located in Wisconsin on this record.",
     "Minnesota service law may be followed because Minnesota is where service is made in this proceeding.",
     "The service law of the defendant's domicile is a third choice even if that state is neither Wisconsin nor Minnesota.",
     "State service statutes are forbidden in federal court, so neither Wisconsin nor Minnesota law may be used.",
     "Mail is a method on the federal individual-service list, so the state comparison is unnecessary here.",
     "Wisconsin law is unavailable once the defendant is physically outside Wisconsin under the governing rule."],
    [
     "Rule 4(e)(1) permits the law of the state where the district court is located.",
     "Rule 4(e)(1) also permits the law of the state where service is made."],
    [
     "The defendant's domicile is not an independent source of service law under Rule 4(e)(1).",
     "The rule authorizes qualifying state methods. It does not forbid them.",
     "Rule 4(e)(2) does not list mail. State law can still supply a mail method when Rule 4(e)(1) applies.",
     "Leaving the forum state does not cancel the forum state's service law as one of the two permitted choices."]));

  bank.push(two(91, [1,2],
    "A server is in the lobby of a corporation that has not waived service. No state statute is invoked. The people nearby include the corporate treasurer, a general manager who directs operations at that office, and a receptionist without authority to receive process.",
    [
     "Handing the summons and complaint to the corporate treasurer, an officer, is proper service on the corporation.",
     "Handing them to the general manager who directs operations at that office is proper service on the corporation.",
     "Handing them to the receptionist is proper service on the corporation here under the governing rule.",
     "Mailing them to the building, with no other step, satisfies the federal corporate method on this record.",
     "Leaving them with the treasurer's spouse at home is the federal method of serving the corporation here.",
     "Any person on the corporation's payroll may accept service for it here today under the governing rule."],
    [
     "Rule 4(h)(1)(B) authorizes delivery to an officer. A treasurer is an officer.",
     "The same clause authorizes delivery to a managing or general agent. A general manager who directs the office's operations fits that role."],
    [
     "A receptionist without authority is not an officer, managing or general agent, or authorized agent.",
     "Mail alone is not the delivery Rule 4(h)(1)(B) requires.",
     "The federal corporate rule does not use abode service at an officer's house.",
     "Payroll status does not confer authority to receive process."]));

  bank.push(two(92, [0,5],
    "One statute names the secretary of state as a corporation's agent and requires that a copy also be mailed to the corporation. Separately, the state where the district court sits allows a different corporate service procedure, which the plaintiff follows in full.",
    [
     "Delivery to the secretary of state plus the statute's required mailing completes the federal method for that statutory agent.",
     "Following the forum state's corporate service procedure in full is permitted through the state-law path for corporations.",
     "Delivery to the secretary of state is enough even when the statute's required mailing is skipped here.",
     "The forum state's procedure is unavailable because corporations may not be served under state law here.",
     "A newspaper notice can replace both the statutory agent and the forum state's procedure on this record.",
     "The required mailing goes to the plaintiff, not to the corporation here today under the governing rule."],
    [
     "Rule 4(h)(1)(B) requires the additional mailing when the agent is authorized by statute and the statute so requires.",
     "Rule 4(h)(1)(A) permits service in the manner Rule 4(e)(1) prescribes, including the law of the state where the district court is located."],
    [
     "Skipping a mailing the statute requires leaves the federal statutory-agent method incomplete.",
     "Rule 4(h)(1)(A) is precisely the state-law path for serving a corporation.",
     "Newspaper notice is not a substitute for either method.",
     "The statutory mailing, when required, is a mailing to the defendant corporation."]));

  bank.push(two(93, [1,4],
    "An action is pending in the Southern District of Indiana. One defendant is amenable to suit in Indiana's courts of general jurisdiction and has been served. Another was served in Kentucky and is not amenable to suit in Indiana's courts. The plaintiff cites the provision that borrows state-court territorial reach.",
    [
     "The Indiana-amenable defendant is within personal jurisdiction under the provision that borrows Indiana courts' reach.",
     "The Kentucky-served defendant is outside that provision, because Indiana's general-jurisdiction courts could not reach him.",
     "Service anywhere in the United States satisfies that provision for both defendants in this proceeding.",
     "The Kentucky delivery statute supplies Indiana personal jurisdiction for the second defendant today.",
     "Neither defendant can be reached, because a federal court does not borrow a state court's territorial reach.",
     "The provision reaches the second defendant because the summons was issued in Indiana on this record."],
    [
     "Rule 4(k)(1)(A) establishes personal jurisdiction over a defendant subject to jurisdiction in a court of general jurisdiction in the state where the district court sits.",
     "The same provision does not establish personal jurisdiction over a defendant whom those state courts could not reach."],
    [
     "Domestic service, by itself, is not the test under Rule 4(k)(1)(A).",
     "A sister state's method of delivery does not create personal jurisdiction in the forum state.",
     "Rule 4(k)(1)(A) is exactly the borrowing of the forum state's territorial reach.",
     "Issuance of the summons in the forum does not replace the requirement that the state courts could exercise jurisdiction."]));

  bank.push(two(94, [2,5],
    "In one case a federal statute says process may be served in any district where the defendant is found. In another, subject-matter jurisdiction rests on the general federal-question statute, which says nothing about service. In both, the defendant is outside the forum state's courts.",
    [
     "The statute that authorizes service in any district can establish personal jurisdiction under the federal-statute provision.",
     "The general federal-question statute does not authorize nationwide service and does not trigger that provision.",
     "Both statutes function as nationwide-service statutes for purposes of personal jurisdiction in court.",
     "The nationwide-service statute still fails unless the forum state's courts could reach the defendant.",
     "The general federal-question statute silently includes nationwide service for every federal claim here.",
     "Neither statute can affect personal jurisdiction, because service statutes speak to subject-matter jurisdiction."],
    [
     "Rule 4(k)(1)(C) establishes personal jurisdiction when a federal statute authorizes the service, including a statute that authorizes nationwide service.",
     "The general federal-question statute is a subject-matter grant. It contains no service authorization and does not trigger Rule 4(k)(1)(C)."],
    [
     "The general federal-question statute is not a nationwide-service statute.",
     "Rule 4(k)(1)(C) operates without the forum state's long-arm. That independence is the reason for the provision.",
     "Nationwide service is not implied from a federal claim or from the general federal-question grant.",
     "Rule 4(k)(1)(C) is a personal-jurisdiction rule. It is triggered by a statute authorizing service, not by subject-matter grants."]));

  bank.push(two(95, [3,4],
    "Two foreign firms are sued in federal court. Each is outside the personal jurisdiction of every state's courts, and jurisdiction over each would fit the Constitution and laws of the United States. One suit pleads a federal statutory claim. The other pleads a state-law supply contract.",
    [
     "The federal statutory claim can use the fallback for a defendant who is beyond every state's courts.",
     "The state-law supply contract cannot use that fallback here today in court under the governing rule.",
     "Both claims can use the fallback because neither firm is subject to any state's courts on this record.",
     "Neither claim can use the fallback, because the fallback requires amenability in at least one state.",
     "The state-law contract is recharacterized as federal so the fallback will apply under the governing rule.",
     "The fallback ignores the Constitution once the defendant is a foreign firm under the governing rule."],
    [
     "Rule 4(k)(2) applies to a claim arising under federal law when no state court would have personal jurisdiction and jurisdiction is consistent with the Constitution and laws.",
     "Rule 4(k)(2) is limited to claims arising under federal law, so a state-law contract stays outside it."],
    [
     "Absence of state-court jurisdiction is not enough for a state-law claim. The fallback also requires a federal claim.",
     "The fallback requires that the defendant not be subject to jurisdiction in any state. Amenability in a state defeats it.",
     "The source of the claim remains state law. The territorial rule does not relabel it.",
     "Rule 4(k)(2)(B) requires consistency with the Constitution and laws. Foreign status does not erase that condition."]));

  bank.push(two(96, [0,1],
    "In one domestic case the 90 days passed, and the plaintiff proves the defendant was dodging the server the whole time. In another domestic case the 90 days passed and the plaintiff offers no reason for the delay.",
    [
     "Proof of good cause requires the court to extend the time for service for an appropriate period here.",
     "With no good cause shown, the court may still order a new service date instead of dismissing in court.",
     "Good cause leaves dismissal with prejudice as the required outcome here today under the governing rule.",
     "With no good cause, the court loses power to allow any further time for service under the governing rule.",
     "The service period in both cases is 120 days, so neither dismissal question is ripe in this proceeding.",
     "A Rule 4(m) dismissal, when ordered, is an adjudication on the merits of the claim in this proceeding."],
    [
     "Rule 4(m) states that if the plaintiff shows good cause, the court must extend the time for service for an appropriate period.",
     "Even without good cause, the court may order that service be made within a specified time rather than dismiss."],
    [
     "Good cause requires an extension. It does not require a with-prejudice dismissal.",
     "The court retains discretion to set a new deadline when good cause is absent.",
     "The period is 90 days, not 120.",
     "A dismissal under Rule 4(m) is without prejudice. It is not a merits adjudication."]));

  bank.push(two(97, [4,5],
    "One unserved defendant is in the forum state 95 days after filing. Another unserved defendant is abroad, and the plaintiff is pursuing service in that foreign country under the foreign-service rule. No waiver has been filed in either matter.",
    [
     "A dismissal of the domestic defendant for missing the deadline is without prejudice and runs against that defendant.",
     "The 90-day deadline does not apply to the defendant being served in a foreign country under the foreign-service rule.",
     "Both defendants are dismissed with prejudice on day 95 here today in court under the governing rule.",
     "The foreign-service effort is governed by the same 90-day deadline as domestic service on this record.",
     "A dismissal under the deadline is an adjudication that the claim lacks merit under the governing rule.",
     "The domestic deadline is suspended because a different defendant is located abroad in this proceeding."],
    [
     "Rule 4(m) authorizes dismissal without prejudice against the defendant who was not served within 90 days.",
     "Rule 4(m) states that it does not apply to service in a foreign country under Rule 4(f), Rule 4(h)(2), or Rule 4(j)(1)."],
    [
     "The dismissal is without prejudice, and the foreign defendant is not under the 90-day rule.",
     "Foreign-country service is exempt from the 90-day deadline.",
     "The dismissal is not a merits adjudication.",
     "One defendant's presence abroad does not suspend the domestic defendant's 90-day period."]));

  bank.push(two(98, [0,2],
    "In one lawsuit a nonparty adult handed the summons and complaint to the defendant and filed no affidavit. In another, the affidavit is polished and notarized, but the papers were left with a neighbor who does not live in the home. The plaintiff had relied on the federal abode method in the second lawsuit.",
    [
     "The absent affidavit does not strip validity from a delivery that complied with the service rule here.",
     "The polished affidavit does not validate a delivery the abode rule does not permit in this proceeding.",
     "Service is void unless the affidavit is on file the same day as the delivery under the governing rule.",
     "A notarized affidavit cures delivery to a neighbor who does not reside in the home in this proceeding.",
     "The court may not allow a late affidavit or an amendment of the proof here under the governing rule.",
     "Validity is whatever the affidavit recites, so the neighbor's residence is irrelevant on this record."],
    [
     "Rule 4(l)(3) provides that failure to prove service does not affect the validity of service.",
     "The same separation means proof cannot cure a delivery that missed Rule 4(e)(2)(B)'s requirement that the recipient reside at the dwelling."],
    [
     "Validity does not depend on same-day filing of the affidavit.",
     "Notarization does not turn a nonresident neighbor into a resident of the dwelling.",
     "Rule 4(l)(3) permits the court to allow proof of service to be amended.",
     "The affidavit is evidence. The rule, not the affidavit's recitals, defines a valid method."]));

  bank.push(two(99, [1,3],
    "Counsel is drafting a waiver request for a private corporation located in the United States and is also considering a waiver request directed to a city government.",
    [
     "The corporate packet should contain the complaint, two copies of the waiver form, and a prepaid means of returning it.",
     "The city is outside the waiver procedure, which covers defendants under the individual, foreign, or corporate service rules.",
     "The corporate packet is complete if it names the court, even with no complaint and no prepaid return.",
     "The city has the same duty to return a waiver as a private corporation here under the governing rule.",
     "The corporate request may be addressed to any employee, including a receptionist with no authority here.",
     "Filing a corporate waiver waives the corporation's objection to personal jurisdiction on this record."],
    [
     "Rule 4(d)(1)(C) requires the complaint, two copies of the waiver form, and a prepaid means of returning the form.",
     "Rule 4(d) applies to defendants subject to service under Rule 4(e), 4(f), or 4(h). A city is served as a local government under Rule 4(j), not under that waiver duty."],
    [
     "Naming the court does not satisfy the requirement of a complaint copy and a prepaid return.",
     "A city is not among the defendants who bear the Rule 4(d) duty.",
     "For a corporation, the request must be addressed to an officer, a managing or general agent, or an agent authorized to receive service.",
     "Rule 4(d)(5) preserves a personal-jurisdiction objection after a waiver of service."]));

  bank.push(two(100, [2,5],
    "A third-party defendant is impleaded under Rule 14 and served 70 miles from the courthouse that issued the summons, inside the United States, across a state line, in a state whose courts would not have had jurisdiction. An original defendant is served 70 miles away across that same line and is not amenable to the forum state's courts.",
    [
     "The impleaded party can come within the 100-mile provision, because joinder, domestic service, and distance all fit.",
     "The original defendant does not fall within that provision, which is limited to parties joined under Rule 14 or Rule 19.",
     "The 100-mile provision covers every original defendant served inside the United States on this record.",
     "The provision applies when the forum state's courts would also have had jurisdiction, and not otherwise.",
     "The measured distance is 300 miles, so a 70-mile service is outside it here under the governing rule.",
     "The provision authorizes this service on a person found outside the United States in this proceeding."],
    [
     "Rule 4(k)(1)(B) covers a party joined under Rule 14 who is served within a judicial district of the United States and not more than 100 miles from where the summons was issued.",
     "An original defendant is not joined under Rule 14 or Rule 19, so the bulge provision does not establish personal jurisdiction over that defendant."],
    [
     "Original defendants are outside Rule 4(k)(1)(B). They need a different territorial provision.",
     "The bulge provision can establish personal jurisdiction even when the forum state's courts could not. That is its function.",
     "The distance in the rule is 100 miles, not 300, and 70 miles is within it.",
     "The rule requires service within a judicial district of the United States. It does not authorize service abroad."]));

  window.BF_BANKS = window.BF_BANKS || {};
  window.BF_BANKS.civpro = window.BF_BANKS.civpro || {};
  window.BF_BANKS.civpro[6] = bank;
})();
