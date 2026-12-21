/* Civil Procedure lecture 17 — Multiparty jurisdiction traps.
   Rule 14 third-party practice and 28 U.S.C. section 1367(b).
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
      id: "civpro-17-" + String(n).padStart(3, "0"),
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
      id: "civpro-17-" + String(n).padStart(3, "0"),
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
    "A Maine kelp buyer sues an Alaska barge operator in federal court for $186,400 on a state-law cargo loss from a snapped tow line off Sitka. Before any payment, the operator files a third-party complaint against an Alaska cordage shop for contractual indemnity of $22,750 on that same line. No federal question is pleaded.",
    "Supplemental jurisdiction covers the operator's indemnity demand despite shared citizenship and the modest sum.",
    [
     "The indemnity demand is jurisdictionally dead because the shop and the operator share one state citizenship.",
     "The indemnity demand is jurisdictionally dead because $22,750 sits below the ordinary diversity amount line.",
     "Section 1367(b) pulls supplemental jurisdiction back from indemnity demands filed by defending parties.",
    ],
    "The operator's Rule 14 indemnity claim is part of the same case or controversy as the cargo loss, so section 1367(a) supplies supplemental jurisdiction. In a case founded solely on diversity, section 1367(b) withholds supplemental jurisdiction from listed claims by plaintiffs. It does not withdraw a defending party's impleader. Diversity between the operator and the shop is not required, and the indemnity sum need not clear the amount line.",
    [
     "Shared citizenship between the defendant and the impleaded shop does not defeat supplemental jurisdiction over the impleader.",
     "A supplemental indemnity demand does not have to clear the amount line by itself.",
     "Section 1367(b) does not withdraw jurisdiction over a defending party's third-party claim.",
    ]));

  bank.push(one(2, 1,
    "An Arizona saffron grower sues an Ohio pump manufacturer in federal court for $188,600 after a monsoon destroyed a terrace. Diversity is the sole basis. The manufacturer impleads an Arizona gasket shop for contribution on that terrace loss. The grower then amends to demand the same crop loss from the gasket shop, a fellow Arizona citizen.",
    "The grower's amended demand against the gasket shop lies outside supplemental jurisdiction in this diversity case.",
    [
     "The amended demand stays because the manufacturer's impleader already brought the gasket shop into the lawsuit.",
     "The amended demand stays because one terrace controversy is enough, by itself, to complete federal jurisdiction.",
     "The amended demand stays because the size of the crop loss erases the shared Arizona citizenship problem.",
    ],
    "Owen Equipment v. Kroger, codified in section 1367(b), withholds supplemental jurisdiction in a diversity-only case from a plaintiff's claim against a person made a party under Rule 14 when the claim would defeat complete diversity. The manufacturer's impleader does not give the grower a claim against a co-citizen. Rule 14(a)(3) permits the pleading and does not grant subject-matter jurisdiction.",
    [
     "The impleader supports the manufacturer's contribution claim. It does not support the grower's claim against the shop.",
     "A common controversy can satisfy section 1367(a) and still fail section 1367(b) for this plaintiff.",
     "A large demand does not repair shared citizenship between the grower and the shop.",
    ]));

  bank.push(one(3, 2,
    "A planetarium sues a rival in federal court under the Copyright Act for copying a star chart, and adds a state unfair-competition demand against a printer who ran the same chart. The planetarium and the printer are citizens of one state. The copying and the press run are one publication. Diversity is not alleged.",
    "The printer demand may use supplemental jurisdiction because diversity is not the sole basis of this case.",
    [
     "The printer demand fails because a plaintiff cannot add a co-citizen defendant in any federal civil action.",
     "The printer demand fails because section 1367(b) blocks every claim against a person joined under Rule 20.",
     "The copyright claim fails because a related state demand against a co-citizen spoils the entire filing.",
    ],
    "Original jurisdiction rests on the copyright claim, not solely on section 1332. Section 1367(b) applies only when original jurisdiction is founded solely on diversity. Section 1367(a) includes related claims that join additional parties, and these publication facts are one controversy.",
    [
     "The co-citizen restriction in section 1367(b) is not a rule for every basis of federal jurisdiction.",
     "Section 1367(b) does not operate when the anchor is a federal question rather than diversity alone.",
     "A proper related state demand does not destroy federal-question jurisdiction over the copyright claim.",
    ]));

  bank.push(one(4, 3,
    "One humidity failure in a Wisconsin aging room spoiled a $142,600 clothbound cheddar wheel owned by a Vermont affineur and an $11,900 companion wheel owned by an Oregon affineur. Both sue that Wisconsin operator. Each plaintiff is diverse from the operator. The filing pleads state-law claims, and both wheels spoiled together.",
    "The Oregon affineur's smaller demand may proceed under supplemental jurisdiction with the Vermont demand.",
    [
     "The Oregon demand is out because each co-plaintiff needs a separate sum above the diversity amount line.",
     "Both demands are out because a short companion demand contaminates jurisdiction over the larger wheel.",
     "The Oregon demand is out because section 1367(b) blocks every added plaintiff joined in a diversity case.",
    ],
    "Exxon Mobil v. Allapattah permits supplemental jurisdiction over a related claim by another plaintiff that misses the amount line, when one plaintiff meets it and complete diversity remains. The Oregon claim runs against the original operator. Section 1367(b) does not withdraw claims by diverse co-plaintiffs against an original defendant.",
    [
     "Allapattah rejected a rule that every plaintiff must clear the amount line alone.",
     "A short related claim does not contaminate a claim that already meets the amount line.",
     "Section 1367(b) does not list claims by diverse permissive co-plaintiffs against the original defendant.",
    ]));

  bank.push(one(5, 0,
    "A Maine luthier sues a New Hampshire workshop owner for $164,200 after a varnish fire. Diversity is the sole basis. The owner impleads a Maine varnish maker for indemnity. That maker, a fellow Maine citizen, demands $19,400 from the luthier for drums ruined in the same fire.",
    "Supplemental jurisdiction covers the varnish maker's demand against the luthier despite their shared state.",
    [
     "The varnish maker's demand fails because section 1367(b) blocks every claim touching a third-party defendant.",
     "The varnish maker's demand fails because $19,400 leaves a Rule 14 party with no jurisdictional footing at all.",
     "The varnish maker's demand fails because Kroger closes both directions of a dispute with a third-party defendant.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction over claims by plaintiffs against persons made parties under Rule 14. A claim by the third-party defendant against the plaintiff runs the other way and is not on that list. The ruined drums arise from the same fire, so section 1367(a) applies without a new diversity basis or a new amount showing.",
    [
     "The bar reaches claims by plaintiffs against the added party, not claims asserted by that added party.",
     "This related demand by the third-party defendant does not need its own amount above the diversity line.",
     "Kroger stops the original plaintiff from suing a non-diverse third-party defendant. It does not close this demand.",
    ]));

  bank.push(one(6, 1,
    "A Colorado quarry sues a Georgia crane lessor for $260,000 on a state-law rental contract. Diversity is complete and is the sole jurisdictional basis. The quarry adds a negligence demand against that same lessor for a cracked marble block from the same lift. The negligence figure is $18,200. No new party is named.",
    "The negligence demand against the same lessor is not cut off by the added-party limit in section 1367(b).",
    [
     "The negligence demand fails because each extra state demand needs its own sum above the diversity line.",
     "The negligence demand fails because section 1367(b) strikes a second state theory in every diversity case.",
     "The rental claim fails because a short negligence demand contaminates the contract claim that qualifies.",
    ],
    "This is a further demand against the original diverse lessor, not a claim against someone made a party under Rule 14, 19, 20, or 24. Section 1367(b) does not address it. A single plaintiff may aggregate demands against one defendant, and the rental claim already meets the amount line. The smaller demand does not oust that claim.",
    [
     "A second demand against the same opponent is not dismissed for missing the amount line on its own.",
     "Section 1367(b) targets claims against added parties and certain plaintiff joinder, not this second theory.",
     "A short demand against the same diverse lessor does not contaminate the rental claim.",
    ]));

  bank.push(one(7, 2,
    "A Massachusetts bog owner properly sues a Texas dike contractor in federal court for $210,000 on a state-law flood loss. Complete diversity is the sole basis. Months later the owner moves under Rule 20 to add the contractor's Massachusetts partner on that same flood. The partner and the owner are both Massachusetts citizens.",
    "Supplemental jurisdiction does not cover the new demand against that Massachusetts partner on this record.",
    [
     "The new demand stays because Rule 20 joinder of a flood partner supplies whatever citizenship fails to supply.",
     "The Texas claim falls along with the new demand, because a later co-citizen contaminates the pending case.",
     "The new demand stays because a flood already pending in federal court covers every later defendant from it.",
    ],
    "The claim against the Texas contractor already rests on original diversity jurisdiction. Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, from a plaintiff's claim against a person made a party under Rule 20 when the claim would defeat complete diversity. Refusing that joinder leaves the Texas claim pending.",
    [
     "Rule 20 governs joinder. It does not override the citizenship limit in section 1367(b).",
     "A refused joinder does not pull the existing diverse claim out of federal court.",
     "One flood can satisfy section 1367(a) and still fail section 1367(b) as to this partner.",
    ]));

  bank.push(one(8, 3,
    "A Rhode Island silk studio sues its Rhode Island mill under the Fair Labor Standards Act for unpaid overtime on one dye shift. The same complaint demands apartment rent from the studio's Rhode Island landlord on a lease signed years earlier. The lease shares no facts with the dye shift.",
    "The rent demand falls outside supplemental jurisdiction for want of one case or controversy with the overtime claim.",
    [
     "The rent demand stays because section 1367(b) is inapplicable and any state demand may join a federal claim.",
     "The overtime claim fails because a studio and a mill from the same state cannot use a federal wage statute.",
     "The rent demand stays because a federal anchor lets the plaintiff add any co-citizen named in the caption.",
    ],
    "Original jurisdiction is the federal wage claim, so section 1367(b) does not apply. Section 1367(a) still requires a related claim forming part of the same Article III controversy. An old rent debt does not share operative facts with the dye-shift overtime claim, so there is nothing for supplemental jurisdiction to attach to.",
    [
     "Skipping section 1367(b) does not authorize unrelated state demands.",
     "A federal wage claim does not require diverse citizenship.",
     "Sharing a caption is not the same as sharing a common nucleus of operative fact.",
    ]));

  bank.push(one(9, 0,
    "A Florida brine buyer sues a Wyoming geothermal operator for $240,600 after a pond liner failed. Diversity is the sole basis. The operator, who has not paid the buyer, files a third-party complaint for contribution of $14,800 against a Florida welder who sealed that liner. The welder is the buyer's co-citizen.",
    "Supplemental jurisdiction covers that contribution demand though it is unpaid, modest, and aimed at a co-citizen.",
    [
     "The contribution demand has no jurisdiction until the operator pays the buyer an actual judgment first.",
     "The contribution demand fails because a partial share, unlike full indemnity, needs a freestanding diversity basis.",
     "The contribution demand fails because Kroger forbids any third-party complaint against the plaintiff's co-citizen.",
    ],
    "Rule 14 reaches a nonparty who may be liable to the defending party for part of the main claim. Contribution qualifies before any payment. Section 1367(a) covers that related claim, and section 1367(b) does not withdraw a defending party's impleader, even one aimed at the plaintiff's co-citizen.",
    [
     "Derivative liability that is still contingent supports the third-party complaint. Payment is not a jurisdictional prerequisite.",
     "A contribution share is derivative liability for part of the claim and uses the same supplemental path as indemnity.",
     "Kroger limits the buyer's later claim against the welder. It does not bar the operator's contribution demand.",
    ]));

  bank.push(one(10, 1,
    "An Oregon stained-glass conservator sues a Delaware lead supplier, principal place of business in Delaware, for $164,000 after came failed in a chapel window. Diversity is the sole basis. The supplier impleads an Idaho solder maker. The conservator, diverse from that maker, amends to seek $164,000 for the same window.",
    "The conservator's solder-maker demand rests on original diversity jurisdiction, not on the supplemental statute.",
    [
     "Kroger dismisses every plaintiff demand against a Rule 14 party, whether or not citizenship is complete.",
     "The solder-maker demand fails because Rule 14(a)(3) confines a plaintiff to sums below the diversity line.",
     "The supplier's impleader collapses because the conservator later sued the solder maker in her own name.",
    ],
    "Section 1367(b) matters when a plaintiff's claim against a Rule 14 party would be inconsistent with section 1332. The conservator and the solder maker are diverse and the demand exceeds the amount line, so original diversity jurisdiction supports it. Kroger does not cancel a claim that satisfies section 1332 on its own. The supplier's impleader remains a separate claim.",
    [
     "Kroger and section 1367(b) address claims that would break diversity. They do not erase claims that meet section 1332.",
     "Rule 14(a)(3) is a pleading permission. It does not cap the plaintiff's demand below the amount line.",
     "A jurisdictionally proper demand against the solder maker does not vacate the supplier's third-party claim.",
    ]));

  bank.push(one(11, 2,
    "An Iowa truffle grower sues a Missouri irrigation firm for $190,000 on a state-law loss of one inoculated bed. Diversity is the sole basis. The grower's sibling, a Missouri citizen and co-owner of that bed, asks to join as a plaintiff under Rule 19 to recover for the same loss.",
    "Supplemental jurisdiction does not reach the sibling's proposed claim as a joined Rule 19 plaintiff.",
    [
     "The sibling joins as of right because Rule 19 plaintiffs enter a diversity case without a citizenship test.",
     "The sibling joins because one inoculated bed is enough to set aside the limit written in section 1367(b).",
     "The grower's pending claim against the firm falls at once when the sibling files the joinder request.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, over claims by persons proposed to be joined as plaintiffs under Rule 19 when the joinder would be inconsistent with section 1332. The sibling and the firm are both Missouri citizens. Denying joinder leaves the grower's diverse claim intact.",
    [
     "Rule 19 does not exempt a proposed plaintiff from the citizenship limit in section 1367(b).",
     "A shared bed can satisfy section 1367(a) and still fail section 1367(b).",
     "A denied joinder motion does not dismiss the claim that already has complete diversity.",
    ]));

  bank.push(one(12, 3,
    "A Maine ferry terminal sues a Texas fueling company for $205,000 on a state-law spill into the terminal basin. Diversity is the sole basis. A Texas concessionaire at that terminal moves to intervene as a plaintiff under Rule 24, seeking $80,000 for the same spill.",
    "The concessionaire's proposed plaintiff intervention lies outside supplemental jurisdiction in this diversity case.",
    [
     "Intervention as a plaintiff is open because Rule 24 ignores citizenship whenever the spill is already pending.",
     "The concessionaire intervenes because an $80,000 demand clears the amount line and citizenship then drops out.",
     "The terminal's claim against the fueling company falls as soon as the concessionaire files the motion.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, over claims by persons seeking to intervene as plaintiffs under Rule 24 when the intervention would be inconsistent with section 1332. The concessionaire and the fueling company are both Texas citizens. A demand above the amount line does not cure that shared citizenship. Refusing intervention leaves the terminal's diverse claim in place.",
    [
     "Rule 24 does not erase the citizenship limit section 1367(b) places on plaintiff-intervenors.",
     "Clearing the amount line is not a substitute for complete diversity.",
     "A denied intervention motion does not dismiss the claim that is already properly pending.",
    ]));

  bank.push(one(13, 0,
    "A Vermont clock restorer sues a Georgia tower owner for $151,200 after a gear train failed. Diversity is the sole basis. The owner impleads a Vermont gear cutter for indemnity on that failure. The cutter then demands $9,600 from the restorer for clarinet lessons billed two years earlier. The lessons share no facts with the gear train.",
    "The lesson demand is outside supplemental jurisdiction because it is not part of the gear-train controversy.",
    [
     "The lesson demand stays because section 1367(b) does not limit demands filed by third-party defendants at all.",
     "The lesson demand stays because any demand against the original plaintiff rides along with a proper impleader.",
     "The indemnity demand fails because the gear cutter also pleaded this unrelated clarinet-lesson bill.",
    ],
    "A claim by a third-party defendant against the plaintiff is not the section 1367(b) bar on claims by plaintiffs against added parties. Section 1367(a) still requires one case or controversy. An old lesson bill does not share operative facts with the gear failure. The cutter and the restorer are both Vermont citizens, and $9,600 does not meet the amount line, so original jurisdiction is absent too. The indemnity demand is a separate related claim.",
    [
     "The direction of the claim avoids section 1367(b), but it does not satisfy the relatedness requirement of section 1367(a).",
     "A proper impleader does not carry an unrelated demand against the plaintiff.",
     "Pleading a bad add-on does not defeat a related indemnity claim that section 1367(a) covers.",
    ]));

  bank.push(one(14, 1,
    "A South Carolina tea broker files one federal complaint against a Kentucky warehouse and a South Carolina forklift driver, seeking $175,000 for a single collapsed pallet of tea. The claims are state law. The broker and the driver are both South Carolina citizens.",
    "As pleaded, complete diversity is missing, and supplemental jurisdiction does not keep the co-citizen driver.",
    [
     "The warehouse claim anchors supplemental jurisdiction over the driver because the pallet collapse is one event.",
     "Rule 20 joinder of the driver supplies jurisdiction, because a shared pallet replaces any citizenship test.",
     "The filing is sound because the warehouse demand clears the amount line and the driver is an extra name.",
    ],
    "Incomplete diversity in the original action destroys original jurisdiction under section 1332 for the action as pleaded. Exxon Mobil v. Allapattah confirms that supplemental jurisdiction cannot adhere when complete diversity is missing. Section 1367(b) also withholds supplemental jurisdiction over a plaintiff's claim against a non-diverse Rule 20 party. The amount line is not the defect.",
    [
     "One pallet satisfies relatedness and still cannot repair incomplete diversity.",
     "Rule 20 does not replace the complete-diversity requirement.",
     "A qualifying sum against one defendant does not license a non-diverse co-defendant in the original complaint.",
    ]));

  bank.push(one(15, 2,
    "A battery recycler, a Delaware citizen, sues an Ohio smelter in federal court under the Clean Water Act for one discharge into a creek. The recycler also sues a Delaware trucking firm, on a state trespass theory, for hauling waste in that same discharge. The recycler and the smelter are diverse, and the complaint says so.",
    "The trespass demand may use supplemental jurisdiction because diversity is not the sole foundation of the case.",
    [
     "Section 1367(b) applies because the recycler and the smelter are citizens of different states on these facts.",
     "The trespass demand fails because the trucking firm shares the recycler's Delaware citizenship on these facts.",
     "The Clean Water Act claim fails because a Delaware trucking firm is named in the same complaint on these facts.",
    ],
    "The Clean Water Act claim supplies federal-question jurisdiction. Section 1367(b) applies only when original jurisdiction is founded solely on section 1332. Diversity between the recycler and the smelter does not turn the case into a diversity-only action. The trespass claim arises from the same discharge, so section 1367(a) can reach the additional trucking firm.",
    [
     "The presence of diverse parties does not make original jurisdiction rest solely on section 1332.",
     "Shared Delaware citizenship would matter under section 1367(b) in a diversity-only case. This case has a federal claim.",
     "A related state demand against another firm does not wipe out the federal claim.",
    ]));

  bank.push(one(16, 3,
    "A Hawaii observatory sues an Ohio dome contractor for $312,000 after a panel failed. Diversity is the sole basis. The contractor impleads a Hawaii fabricator for indemnity. The observatory then dismisses the contractor and continues against the fabricator for that same panel.",
    "The fabricator demand is outside federal jurisdiction once the diverse contractor has been dismissed.",
    [
     "The fabricator demand stays because the impleader opened a path that dismissal of the contractor cannot close.",
     "The fabricator demand stays because the panel failure remains a single controversy inside a federal docket.",
     "The fabricator demand stays because $312,000 clears the amount line without any citizenship requirement.",
    ],
    "The observatory and the fabricator are both Hawaii citizens. In a case founded solely on diversity, section 1367(b) and Owen Equipment v. Kroger withhold supplemental jurisdiction over the plaintiff's claim against a Rule 14 party that destroys complete diversity. Dismissing the diverse contractor removes the claim that had original jurisdiction. No diversity basis remains against the fabricator.",
    [
     "The impleader supported the contractor's indemnity claim. It did not give the observatory a durable claim against a co-citizen.",
     "A common panel failure does not create jurisdiction between co-citizens after the anchor claim is gone.",
     "The amount line does not replace complete diversity.",
    ]));

  bank.push(one(17, 0,
    "A Vermont church sues a New York organ restorer for $142,800 after a bellows failed. Diversity is the sole basis. The restorer impleads a reed supplier, and the church amends to sue that supplier for the same bellows. The supplier was first described as a New York citizen. The record now shows the supplier is a Vermont citizen.",
    "The church's demand against the supplier fails once the supplier's Vermont citizenship is established.",
    [
     "Jurisdiction locked in when the supplier was described as a New York citizen, and later proof cannot undo it.",
     "The church's demand stays because the bellows loss clears the amount line on any later citizenship finding.",
     "The restorer's indemnity demand is void because the supplier's citizenship was misdescribed at the start.",
    ],
    "Subject-matter jurisdiction follows actual citizenship. The church and the supplier are both Vermont citizens, so the church's claim against this Rule 14 party would defeat complete diversity. Section 1367(b) withholds supplemental jurisdiction over that claim in a diversity-only case. A mistaken description does not create power. The restorer's own indemnity claim can still use supplemental jurisdiction.",
    [
     "Pleadings do not freeze citizenship that the record later disproves.",
     "The amount line does not cure shared Vermont citizenship.",
     "The impleader does not need diversity between the restorer and the supplier, so the misdescription does not void it.",
    ]));

  bank.push(one(18, 1,
    "A Nevada glass-sand miner and an Oregon glass-sand miner sue an Oregon hopper-car company for $220,000 and $160,000 from one silica spill. Both demands are state law. The Nevada miner is diverse from the company. The Oregon miner is not.",
    "The filing lacks complete diversity, and supplemental jurisdiction does not cure the Oregon miner's citizenship.",
    [
     "The Nevada demand anchors the Oregon demand in the same way a shortfall in the amount can be cured on these facts.",
     "Both demands proceed because each sum clears the amount line and the spill is a single event on these facts.",
     "The Oregon miner should be realigned as a defendant because that miner seeks money from the company.",
    ],
    "Allapattah allows a related claim that misses the amount line when complete diversity already exists. It does not allow a non-diverse plaintiff to enter. Incomplete diversity contaminates the action, so there is no original jurisdiction to which supplemental jurisdiction can attach. Seeking relief from the company confirms the Oregon miner's alignment as a plaintiff.",
    [
     "An amount cure and a citizenship cure are different. This defect is citizenship.",
     "Large demands and one spill do not replace complete diversity.",
     "A person seeking damages from the company is aligned as a plaintiff, not flipped to the defense.",
    ]));

  bank.push(one(19, 2,
    "A Kentucky brewery sues a Tennessee yeast lab for $128,500 after a batch spoiled. Diversity is the sole basis. A Kentucky hop broker is permitted to intervene as a defendant under Rule 24. The brewery then files a state-law demand against that broker for the same spoiled batch.",
    "The brewery's demand against the hop broker is outside supplemental jurisdiction in this diversity case.",
    [
     "The demand stays because Rule 24 intervention admits the broker for every related claim the brewery has.",
     "The demand stays because section 1367(b) speaks to plaintiff-intervenors and not to claims against a defendant.",
     "The yeast-lab claim falls because a citizen of the brewery's state has entered the case as a defendant.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, over claims by plaintiffs against persons made parties under Rule 24 when the claim would defeat complete diversity. The brewery and the broker are both Kentucky citizens. The intervention does not authorize that demand. Dismissing it leaves the diverse claim against the yeast lab standing.",
    [
     "Intervention is not a grant of jurisdiction over the plaintiff's new demand against the intervenor.",
     "The statute does cover a plaintiff's claim against a person made a party under Rule 24.",
     "Refusing the brewery's demand against the broker does not dismiss the claim against the yeast lab.",
    ]));

  bank.push(one(20, 3,
    "A Florida seed-vault curator sues a Colorado freezer maker for $95,400 after a vault thawed. Diversity is the sole basis. The maker impleads a Colorado coolant chemist for contractual indemnity of $310,000 arising from that same thaw.",
    "Supplemental jurisdiction covers the indemnity demand despite shared Colorado citizenship and the larger sum.",
    [
     "The indemnity demand needs its own diversity basis because the sum is larger than the curator's claim.",
     "The indemnity demand fails because the chemist and the freezer maker are both Colorado citizens on these facts.",
     "Section 1367(b) withholds jurisdiction over a third-party demand that exceeds the original claim on these facts.",
    ],
    "The indemnity claim is part of the same thaw controversy, so section 1367(a) applies. Section 1367(b) does not limit a defending party's impleader. Neither shared citizenship between the maker and the chemist nor a third-party sum above the main claim changes that result.",
    [
     "A larger indemnity figure does not create a separate diversity requirement.",
     "Co-citizenship of the defendant and the indemnitor does not defeat supplemental jurisdiction.",
     "Section 1367(b) is not a cap keyed to which demand is larger.",
    ]));

  bank.push(one(21, 0,
    "A New Mexico funicular railway sues an Illinois motor vendor for $176,000 after a cable snapped. Diversity is the sole basis. The vendor impleads a New Mexico cable shop for indemnity. The railway amends to seek that same snap from the shop. The amendment arises out of the snap. The shop is a New Mexico citizen.",
    "Meeting the same-transaction pleading test still leaves the railway's demand outside supplemental jurisdiction.",
    [
     "The demand stays because Rule 14(a)(3) is itself a grant of subject-matter jurisdiction for that amendment.",
     "The demand stays because the vendor, rather than the railway, is the party that chose the federal forum.",
     "The vendor's indemnity demand fails because the railway filed an amendment naming the cable shop on these facts.",
    ],
    "Rule 14(a)(3) lets a plaintiff plead a same-transaction claim against a third-party defendant. It does not grant subject-matter jurisdiction. The railway and the shop share New Mexico citizenship, so section 1367(b) withholds supplemental jurisdiction in this diversity-only case. Kroger's concern is the plaintiff who chose the federal forum, not the vendor. The indemnity claim is unaffected.",
    [
     "A pleading permission in Rule 14(a)(3) is not a statute of jurisdiction.",
     "The railway chose the federal forum. The vendor's impleader does not excuse the citizenship defect.",
     "The amendment's jurisdictional problem does not erase the vendor's separate indemnity claim.",
    ]));

  bank.push(one(22, 1,
    "A Maine cork importer sues a Texas bark broker for $119,500 on a contract for one spoiled shipment. A Georgia cork importer sues the same broker, in the same case, for $16,750 in negligence for those same bales. Each importer is diverse from the broker. The complaint pleads state-law theories.",
    "The Georgia negligence demand may proceed under supplemental jurisdiction alongside the contract demand.",
    [
     "The negligence demand fails because supplemental jurisdiction requires the same legal theory as the anchor claim.",
     "The negligence demand fails because a second plaintiff at $16,750 cannot use another party's larger contract claim.",
     "Both demands fail because the importers pleaded different state-law theories about the same bales on these facts.",
    ],
    "Allapattah permits a related claim by another diverse plaintiff that misses the amount line when one claim meets it. Negligence and contract are different theories, but the spoiled bales are one controversy under section 1367(a). Section 1367(b) does not withdraw this co-plaintiff's claim against the original broker.",
    [
     "The common-nucleus test looks at operative facts, not at matching legal theories.",
     "A diverse co-plaintiff's short related claim is the Allapattah situation, not a barred add-on.",
     "Different theories about one shipment do not destroy jurisdiction over the claim that meets the amount line.",
    ]));

  bank.push(one(23, 2,
    "Lavender growers bring a diversity class, outside the Class Action Fairness Act, against a Utah oil press. The named Idaho grower's claim for one ruined distillation is $96,200. Related claims of absent growers from that same run are about $4,200 each. Complete diversity of the named parties is undisputed.",
    "The absent growers' smaller related claims may proceed under supplemental jurisdiction with the named claim.",
    [
     "Each absent grower has to present an individual claim above the ordinary diversity amount line on these facts.",
     "The class lacks jurisdiction unless the claims together exceed the five-million-dollar class figure.",
     "A short claim by an absent grower contaminates jurisdiction over the named distillation claim on these facts.",
    ],
    "Allapattah overruled the rule that every class member's claim must meet the amount line. Section 1367(b) does not exclude Rule 23 claimants the way it excludes Rule 24 plaintiff-intervenors. This filing is ordinary diversity, not the Class Action Fairness Act, so the five-million-dollar figure is not the test. One qualifying named claim and complete diversity of the named parties support the related smaller claims.",
    [
     "The amount line does not have to be met member by member after Allapattah.",
     "The five-million-dollar figure is a requirement of a different statute, which this class does not invoke.",
     "A short related class claim does not contaminate the named claim that meets the amount line.",
    ]));

  bank.push(one(24, 3,
    "An Ohio carillon sues a Virginia installer for $188,000 after a bell cracked. Diversity is the sole basis. The installer impleads an Ohio foundry for indemnity. The foundry impleads an Ohio clapper forge for indemnity owed to the foundry. The carillon amends to sue the forge for that same crack.",
    "The carillon's demand against the clapper forge is outside supplemental jurisdiction in this diversity case.",
    [
     "The demand stays because the forge was impleaded by the foundry rather than by the original installer.",
     "The demand stays because an indemnity chain makes every later party directly suable by the carillon.",
     "The foundry's indemnity demand against the forge fails because the carillon filed the amendment on these facts.",
    ],
    "The forge was made a party under Rule 14. The carillon's claim against that co-citizen is a claim by a plaintiff against a Rule 14 party that would defeat complete diversity. Section 1367(b) withholds supplemental jurisdiction in this diversity-only case. It does not matter which defendant in the chain filed the impleader. The foundry's own indemnity claim is not the carillon's claim.",
    [
     "The identity of the impleading party does not move the carillon's claim off the section 1367(b) list.",
     "An indemnity chain does not give the original plaintiff a claim against a non-diverse indemnitor.",
     "The carillon's jurisdictional defect does not vacate the foundry's separate indemnity claim.",
    ]));

  bank.push(one(25, 0,
    "An Oregon mosaic studio sues a Nevada tile setter for $133,400 after tiles fell. Diversity is the sole basis. The setter impleads an Oregon tessera cutter for indemnity. The cutter, facing that indemnity demand, impleads an Oregon adhesive chemist who may owe indemnity to the cutter for the same fall.",
    "Supplemental jurisdiction covers the cutter's indemnity demand against the adhesive chemist on these facts.",
    [
     "The cutter's demand fails because the cutter and the chemist are citizens of the same state on these facts.",
     "The cutter's demand fails because section 1367(b) covers every claim against a Rule 14 party in the chain.",
     "The cutter's demand fails because supplemental jurisdiction stops at the first third-party complaint.",
    ],
    "Rule 14(a)(5) lets a third-party defendant implead a person who may be liable to it for the third-party claim. That indemnity demand shares the tile fall, so section 1367(a) applies. The cutter is asserting the claim as a defending party, not as the original plaintiff. Section 1367(b) does not withdraw it, and shared Oregon citizenship does not matter.",
    [
     "Shared citizenship between the cutter and the chemist does not defeat this supplemental impleader.",
     "Section 1367(b) restricts listed claims by plaintiffs, not this defending party's further impleader.",
     "Supplemental jurisdiction can cover a proper further impleader. It does not stop at the first one.",
    ]));

  bank.push(one(26, 1,
    "A Maine bookbinder sues a Texas press for $121,000 after a binding run failed. Diversity is the sole basis. The press impleads a Texas glue mill for indemnity on that run and, in the same pleading, demands $8,900 on a motorcycle note the mill signed in the spring. The note shares no facts with the binding run.",
    "The motorcycle-note demand is outside supplemental jurisdiction because it is a separate controversy.",
    [
     "The note demand stays because Rule 18 and a proper indemnity claim together create jurisdiction for it.",
     "The indemnity demand fails because the motorcycle note appears in the same third-party complaint on these facts.",
     "The note demand stays because both the press and the mill are Texas citizens, so diversity is beside the point.",
    ],
    "The indemnity claim shares the binding run and may use supplemental jurisdiction. The note does not. Section 1367(a) requires the same case or controversy. Rule 18 permits a pleading and does not grant jurisdiction. The press and the mill are both Texas citizens, and $8,900 misses the amount line, so the note has no original jurisdiction either.",
    [
     "Rule 18 does not supply subject-matter jurisdiction for an unrelated note.",
     "An improper add-on does not defeat the related indemnity claim.",
     "Shared citizenship does not create jurisdiction for an unrelated small note.",
    ]));

  bank.push(one(27, 2,
    "A Florida coral nursery sues a Georgia anchor supplier for $147,500 after a mooring line parted. Diversity is the sole basis. The supplier impleads a Florida buoy shop for indemnity. The nursery amends to sue the buoy shop for that same parting. No novel or complex state-law question is presented.",
    "The nursery's demand is outside the court's power, rather than a claim the court may keep by discretion.",
    [
     "The court has power over the nursery's demand and may decline it because an indemnity theory is state law.",
     "The nursery's demand stays because section 1367(c) favors retaining every related state-law demand on these facts.",
     "The supplier's impleader is outside the court's power for the same reason as the nursery's amendment.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction over the nursery's claim against a non-diverse Rule 14 party. That is an absence of power, not a discretionary decline under section 1367(c). No novel state question is presented, and a diversity case is not declined merely because the theory is state law. The supplier's impleader is a defending party's claim and remains within supplemental jurisdiction.",
    [
     "The court lacks power over the nursery's claim. Discretion under section 1367(c) is not reached, and state-law character is not itself a ground to decline.",
     "Section 1367(c) is not a reason to keep a claim that section 1367(b) excludes.",
     "Section 1367(b) does not withdraw the supplier's impleader.",
    ]));

  bank.push(one(28, 3,
    "An Ohio ceramic studio sues a Pennsylvania kiln maker for $159,700 after kiln A cracked during a firing. Diversity is the sole basis. The maker files a third-party complaint against an Ohio brick yard for indemnity on kiln B, which failed last year at a different studio. The two failures share no facts.",
    "The brick-yard demand is outside supplemental jurisdiction because it is not part of the kiln A controversy.",
    [
     "Any indemnity complaint a defendant files enters under supplemental jurisdiction with no relatedness test.",
     "The brick-yard demand stays because section 1367(b) does not restrict claims by defending parties on these facts.",
     "The studio's claim against the kiln maker fails because the brick yard is an Ohio citizen on these facts.",
    ],
    "Section 1367(a) covers claims that form part of the same case or controversy as a claim within original jurisdiction. Indemnity on a different kiln at a different studio does not qualify. Section 1367(b)'s inapplicability to defendants does not excuse that relatedness limit. The studio's diverse claim against the maker is unaffected.",
    [
     "Relatedness is required for a defendant's impleader. The label of indemnity is not enough.",
     "Avoiding section 1367(b) does not satisfy section 1367(a).",
     "The brick yard's citizenship does not oust the studio's claim against the diverse kiln maker.",
    ]));

  bank.push(one(29, 0,
    "A Wyoming hiker sues the United States under the Federal Tort Claims Act for injuries from a ranger's prescribed burn, and adds a state negligence demand against a Wyoming ignition contractor for that same burn.",
    "The contractor demand may use supplemental jurisdiction because this case is not founded solely on diversity.",
    [
     "Finley v. United States still bars the contractor demand where the contractor is a private co-citizen.",
     "The contractor demand fails because section 1367(b) closes every co-citizen add-on in federal court.",
     "The claim against the United States fails because a Wyoming contractor is named beside it on these facts.",
    ],
    "Finley rejected pendent-party jurisdiction absent a statute. Section 1367(a) now includes claims that join additional parties and supplies that authority. Federal Tort Claims Act jurisdiction under section 1346(b) is not founded solely on section 1332, so section 1367(b) does not apply. The same burn is one controversy.",
    [
     "Finley's result does not survive the text of section 1367(a) for this related contractor demand.",
     "Section 1367(b) is limited to cases founded solely on diversity.",
     "A related state demand does not destroy the claim against the United States.",
    ]));

  bank.push(one(30, 1,
    "An Alabama grist mill sues a Tennessee gate maker for $201,000 after a millrace gate failed. Diversity is the sole basis. An Alabama upstream mill is required under Rule 19(a) for that same failure. The grist mill asks to join the upstream mill through supplemental jurisdiction.",
    "Supplemental jurisdiction does not make joinder of that Alabama upstream mill feasible on these facts.",
    [
     "A party required under Rule 19(a) is joined in a diversity case without any citizenship inquiry on these facts.",
     "The gate-maker claim is dismissed automatically if the upstream mill cannot be brought in on these facts.",
     "The upstream mill may be joined because section 1367(a) includes added parties from one gate failure.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, over a plaintiff's claim against a person made a party under Rule 19 when the claim would defeat complete diversity. Both mills are Alabama citizens, so joinder of the upstream mill is not feasible on supplemental jurisdiction. If joinder is not feasible, Rule 19(b) decides whether to proceed or dismiss. That outcome is not automatic.",
    [
     "Rule 19(a) does not override the citizenship limit in section 1367(b).",
     "Rule 19(b) is an equity inquiry. Failure of joinder is not an automatic dismissal.",
     "Section 1367(a) is qualified by section 1367(b) in this diversity-only case.",
    ]));

  bank.push(one(31, 2,
    "A Colorado resort sues a Utah gondola builder and a Utah cable inspector for $260,000 after one cable parted. The resort is diverse from both, and diversity is the sole basis. The builder crossclaims against the inspector for contribution on that parting.",
    "Supplemental jurisdiction covers the builder's contribution crossclaim despite the shared Utah citizenship.",
    [
     "The crossclaim fails because section 1367(b) blocks contribution claims among parties joined under Rule 20.",
     "The crossclaim fails because co-defendants from one state need a separate diversity basis for contribution.",
     "The resort's claim fails because the builder and the inspector are both citizens of Utah on these facts.",
    ],
    "A contribution crossclaim from the same cable parting is part of the same controversy under section 1367(a). Section 1367(b) restricts listed claims by plaintiffs, not a defending party's crossclaim. People on the same side of a case may share a state. The resort's diverse claims remain.",
    [
     "Section 1367(b) does not mention crossclaims by defending parties.",
     "Shared citizenship between co-defendants does not defeat supplemental jurisdiction over this crossclaim.",
     "Complete diversity does not require co-defendants to be citizens of different states.",
    ]));

  bank.push(one(32, 3,
    "A New York vineyard properly sues a California barrel coop in federal court for $140,000 on a spoiled vintage. Diversity is the sole basis. The vineyard moves to add, under Rule 20, an Oregon oak-stave mill for $132,000 on that same vintage. The vineyard and the mill are diverse.",
    "The stave-mill demand has its own diversity jurisdiction and is not cancelled by section 1367(b) on these facts.",
    [
     "Section 1367(b) excludes every plaintiff demand against a person made a party under Rule 20 on these facts.",
     "The stave-mill demand fails because the vineyard moved to add the mill after the original complaint.",
     "The barrel-coop claim fails if the mill enters, because the case may name one defendant on these facts.",
    ],
    "The vineyard, a New York citizen, and the Oregon mill are diverse, and $132,000 exceeds the amount line. That demand has original jurisdiction under section 1332. Section 1367(b) withholds supplemental jurisdiction when using it would be inconsistent with section 1332. It does not cancel a claim that satisfies section 1332 on its own. Timing of the motion is not the defect, and the coop claim is independent.",
    [
     "The statute does not exclude a claim that independently meets citizenship and amount.",
     "A later Rule 20 motion is proper when the added claim has its own jurisdictional basis.",
     "Adding a jurisdictionally proper defendant does not oust the claim against the coop.",
    ]));

  bank.push(one(33, 0,
    "An Ohio carousel restorer sues a Pennsylvania motor vendor for $110,000 after one drive failed. Diversity is the sole basis. A Michigan restorer of that same carousel moves to intervene as a plaintiff under Rule 24, seeking $19,400 for the same drive. The Michigan restorer is diverse from the vendor.",
    "That plaintiff-side intervention cannot use supplemental jurisdiction to cure the short demand on these facts.",
    [
     "Allapattah lets every additional claimant with a short related demand intervene as a plaintiff on these facts.",
     "The Michigan restorer intervenes because diversity is complete and the amount line is waived for intervenors.",
     "The Ohio restorer's claim falls because another restorer seeks $19,400 from the same motor vendor on these facts.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, over claims by persons seeking to intervene as plaintiffs under Rule 24 when the claim would be inconsistent with section 1332. A $19,400 demand misses the amount line, so the intervenor needs supplemental jurisdiction and the statute withholds it. Allapattah covers Rule 20 co-plaintiffs and Rule 23 members, not Rule 24 plaintiff-intervenors. The Ohio claim stays.",
    [
     "Allapattah does not authorize plaintiff intervention under Rule 24 for a short demand.",
     "Complete diversity does not erase the amount problem for this proposed plaintiff-intervenor.",
     "Denying intervention does not dismiss the claim that already satisfies section 1332.",
    ]));

  bank.push(one(34, 1,
    "An Iowa peat cutter sues a Missouri drainage firm for $150,000 after one field flooded. Diversity is the sole basis. A Kansas co-owner of that field, diverse from the firm, asks to join as a plaintiff under Rule 19 to recover $120,000 for the same flood.",
    "The Kansas co-owner's demand has its own diversity jurisdiction and needs no supplemental exception.",
    [
     "Section 1367(b) bars every proposed Rule 19 plaintiff even when citizenship and amount both satisfy section 1332.",
     "The co-owner is shut out because a Rule 19 plaintiff is confined to supplemental jurisdiction in every case.",
     "The Iowa cutter's claim falls if a second plaintiff with a qualifying demand joins the flood case on these facts.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction over proposed Rule 19 plaintiffs when that jurisdiction would be inconsistent with section 1332. The Kansas co-owner and the Missouri firm are diverse, and $120,000 exceeds the amount line, so original diversity jurisdiction supports the claim. The statute does not cancel a claim that meets section 1332. The Iowa claim remains.",
    [
     "The statute does not bar a proposed plaintiff whose own claim satisfies section 1332.",
     "A claim with its own diversity basis is not confined to the supplemental path.",
     "Adding a jurisdictionally proper co-plaintiff does not oust the cutter's claim.",
    ]));

  bank.push(one(35, 2,
    "A Florida sail loft sues a Maine sailmaker for $158,000 after a loft fire. Diversity is the sole basis. The sailmaker impleads a Florida cloth house for indemnity. The cloth house sues the loft for loss from that same fire, and the loft answers with its own demand against the cloth house for the loft's fire loss.",
    "The loft's answering demand, responding to the cloth house's fire claim, is within supplemental jurisdiction.",
    [
     "Kroger bars the loft's answering demand because the cloth house and the loft are both Florida citizens.",
     "The loft's answering demand fails because section 1367(b) reaches every theory aimed at a Rule 14 party.",
     "The cloth house's demand against the loft fails because those two parties share Florida citizenship.",
    ],
    "After the cloth house sues the loft on the same fire, the loft's mirror demand is a compulsory counterclaim under Rule 13(a). That responsive posture is not the voluntary claim Kroger forbids. Section 1367(b) does not withdraw supplemental jurisdiction over this counterclaim. Shared Florida citizenship does not defeat it. The cloth house's own related claim against the loft is also outside the bar on claims by plaintiffs.",
    [
     "Kroger addresses a plaintiff who opens a claim against the third-party defendant. This loft is answering one.",
     "A Rule 13(a) counterclaim to the cloth house's demand is not the offensive claim section 1367(b) targets.",
     "The cloth house's related claim runs from the added party toward the plaintiff and may use supplemental jurisdiction.",
    ]));

  bank.push(one(36, 3,
    "A Maine compass maker sues a Texas retailer on a colorable Lanham Act claim about one false mark, and joins a related state demand against a Maine engraver for that same mark. The court later dismisses the Lanham Act claim under Rule 12(b)(6). The claim was not frivolous. The engraver and the maker are both Maine citizens.",
    "The court may decline the engraver demand under section 1367(c)(3) after the federal claim is dismissed.",
    [
     "The engraver demand becomes jurisdictionally void at dismissal because section 1367(b) then governs the case.",
     "The engraver demand is jurisdictionally void the moment the Lanham Act claim leaves the complaint on these facts.",
     "The court is forbidden to decline the engraver demand because both demands concern one mark on these facts.",
    ],
    "While the Lanham Act claim was pending, original jurisdiction was not founded solely on diversity, so section 1367(b) did not bar the related engraver demand. After a nonfrivolous federal claim is dismissed, section 1367(c)(3) lets the court decline supplemental jurisdiction. Power does not disappear by itself, and section 1367(b) does not switch on as though the case had been diversity-only from the start.",
    [
     "Dismissal does not convert the action into one founded solely on section 1332 for purposes of applying section 1367(b) retroactively.",
     "Section 1367(c)(3) authorizes a decline. It does not make the demand void by operation of law.",
     "A shared mark does not forbid a decline once the federal claim is gone.",
    ]));

  bank.push(one(37, 0,
    "An Iowa grower sues a Kansas furnace company for $130,400 after a heater exploded in one greenhouse. In that same case an Iowa neighbor sues the company for $8,400 on a seed-catalog debt from an earlier year. The neighbor is diverse from the company. The catalog debt shares no facts with the explosion. State law is the whole case.",
    "The catalog debt is outside supplemental jurisdiction because it is not part of the explosion controversy.",
    [
     "The catalog debt piggybacks on the explosion claim because one plaintiff cleared the amount line on these facts.",
     "The catalog debt proceeds because Allapattah ignores relatedness when complete diversity is already present.",
     "Both demands fail because a short catalog debt contaminates the explosion claim that qualifies on these facts.",
    ],
    "Allapattah still requires the claims to form one case or controversy under section 1367(a). An old catalog debt does not share operative facts with the heater explosion, so there is no supplemental jurisdiction to carry it. The explosion claim, which meets the amount line between diverse parties, is not contaminated by that separate debt.",
    [
     "Clearing the amount line on one claim does not carry an unrelated claim by someone else.",
     "Allapattah does not drop the relatedness requirement of section 1367(a).",
     "An unrelated short demand does not destroy a diverse claim that meets the amount line.",
    ]));

  bank.push(one(38, 1,
    "Two Rhode Island print studios sue a Connecticut freighter for losses from one spoiled lithograph crate. One studio's loss is $62,400. The other's is $28,150. Each studio is diverse from the freighter. The complaint is state law, and the studios ask to add the two sums together.",
    "Neither demand has original jurisdiction, so supplemental jurisdiction has no qualifying anchor to use.",
    [
     "The studios may add $62,400 and $28,150 because the crate is a single shipment to one freighter on these facts.",
     "Allapattah supplies jurisdiction whenever related plaintiffs are diverse, even if every demand is short.",
     "The larger of the two demands proceeds alone because $62,400 is close to the statutory line on these facts.",
    ],
    "Separate plaintiffs may not aggregate their claims to meet the amount line. Allapattah requires at least one claim that exceeds $75,000 before a related short claim can ride along. Both figures are short, so section 1332 never attaches and section 1367(a) has no original claim to supplement.",
    [
     "A shared crate supports joinder. It does not let co-plaintiffs pool amounts.",
     "Relatedness and diversity are not substitutes for one claim that meets the amount line.",
     "Being nearer the line does not satisfy a statute that requires a sum exceeding $75,000.",
    ]));

  bank.push(one(39, 2,
    "An Arizona puppet theater sues a Colorado string supplier for $200,000 after a rig snapped. Diversity is the sole basis. The supplier impleads an Oregon pulley maker. The theater, diverse from that maker, amends to seek $48,200 from the maker for the same snap.",
    "Section 1367(b) withholds supplemental jurisdiction over the theater's short demand against the pulley maker.",
    [
     "Allapattah carries the $48,200 demand because another claim in the case already clears the amount line.",
     "The pulley-maker demand has original jurisdiction because the theater and the maker are diverse on these facts.",
     "The string-supplier claim falls because the theater added a demand below the amount line on these facts.",
    ],
    "The theater's claim is by a plaintiff against a person made a party under Rule 14. Diversity between them is not enough: $48,200 does not exceed $75,000, so the claim does not satisfy section 1332. Using supplemental jurisdiction for that listed claim would be inconsistent with section 1332, and section 1367(b) withholds it in this diversity-only case. Allapattah covers a co-plaintiff's short claim against an original defendant, not this Rule 14 demand. The supplier claim stays.",
    [
     "Allapattah does not take a plaintiff's claim against a Rule 14 party off the section 1367(b) list.",
     "Original diversity jurisdiction needs both complete diversity and a sufficient amount. The amount is missing.",
     "A short added demand does not oust the claim that already meets section 1332.",
    ]));

  bank.push(one(40, 3,
    "A Washington port sues an Oregon pile-driving firm for $240,000 on a state-law wharf loss. Diversity is the sole basis. A California engineer is required under Rule 19(a). The port's demand against that engineer, from the same project, is $98,000. The port and the engineer are diverse.",
    "The engineer demand has its own diversity jurisdiction, and section 1367(b) does not cancel it on these facts.",
    [
     "Section 1367(b) bars every demand against a Rule 19 party, including one that meets section 1332 on these facts.",
     "The engineer is excluded because a required party may be joined solely by supplemental jurisdiction.",
     "The pile-driving claim falls if the engineer is joined on an independent diversity basis on these facts.",
    ],
    "The port and the engineer are diverse and $98,000 exceeds the amount line, so section 1332 supports the demand without supplemental jurisdiction. Section 1367(b) withholds supplemental jurisdiction when it would be inconsistent with section 1332. It does not strike a claim that meets section 1332. The claim against the pile-driving firm remains.",
    [
     "A claim that satisfies section 1332 is not on the forbidden side of section 1367(b).",
     "Supplemental jurisdiction is unnecessary when original diversity jurisdiction is present.",
     "Joining a diverse engineer with a sufficient demand does not oust the existing claim.",
    ]));

  bank.push(one(41, 0,
    "A Minnesota bandstand owner sues two builders, jointly and severally, for $186,000 from one collapse. One builder is a Wisconsin citizen. The other is a Minnesota citizen, as is the owner. The complaint is state law and names both builders at the start.",
    "As pleaded, complete diversity is missing, and joint liability does not bring in the Minnesota builder.",
    [
     "The full joint loss lets the Minnesota builder ride along under supplemental jurisdiction on these facts.",
     "Joint and several liability treats the two builders as one citizen for the diversity test on these facts.",
     "The Wisconsin builder's share is jurisdictionally sound while the Minnesota builder remains in the complaint.",
    ],
    "Naming a non-diverse builder in the original complaint destroys complete diversity, so section 1332 does not supply original jurisdiction. Supplemental jurisdiction cannot adhere to an action that lacks it, and joint-and-several liability is not a substitute. Exxon Mobil v. Allapattah did not relax complete diversity. The third description fails because the Minnesota builder's presence contaminates the filing as pleaded.",
    [
     "Joint liability does not create supplemental jurisdiction over a non-diverse builder.",
     "Co-defendants are not assigned one citizenship merely because liability is joint.",
     "While the non-diverse builder remains, the original complaint lacks complete diversity as to the action.",
    ]));

  bank.push(one(42, 1,
    "A Louisiana perfume house sues a New Jersey still maker for $175,000 after a still ruptured. Diversity is the sole basis. The maker impleads a New Jersey valve shop for indemnity on that rupture. The indemnity issue is a novel question of state law the state high court has not decided.",
    "The court has supplemental power over the indemnity demand and may decline it as a novel state question.",
    [
     "The court lacks power because the valve shop and the still maker are both New Jersey citizens on these facts.",
     "The court lacks power because section 1367(b) covers defending parties when state indemnity law is novel.",
     "The court is forbidden to decline the demand once section 1367(a) has been satisfied on these facts.",
    ],
    "The maker's indemnity claim is part of the same rupture and is a defending party's impleader, so sections 1367(a) and 1367(b) leave the court with power. Shared New Jersey citizenship does not remove it. Section 1367(c)(1) nonetheless permits a decline when the claim raises a novel or complex issue of state law. Power and permission to decline are different.",
    [
     "Co-citizenship of the maker and the valve shop does not defeat supplemental jurisdiction over the impleader.",
     "Section 1367(b) does not withdraw a defending party's claim, novel or familiar.",
     "Section 1367(c)(1) permits a decline even though section 1367(a) supplies power.",
    ]));

  bank.push(one(43, 2,
    "A Utah resort sues a Colorado gearbox shop for $167,000 after a lift motor failed. Diversity is the sole basis. The shop impleads a rebuilder for indemnity on that motor and the resort amends to sue the rebuilder. The rebuilder, first treated as a Colorado citizen, is shown to be a Utah citizen.",
    "The gearbox shop's indemnity demand stays within supplemental jurisdiction after that citizenship is known.",
    [
     "The indemnity demand falls because Kroger removes every claim involving a third-party defendant who shares a state.",
     "The indemnity demand falls because a misstated citizenship at the start voids the third-party complaint.",
     "The resort's own claim against the rebuilder survives because the motor loss clears the amount line.",
    ],
    "Section 1367(b) and Kroger limit the resort's claim against a non-diverse Rule 14 party. They do not limit the shop's impleader. Actual Utah citizenship does not defeat supplemental jurisdiction over the defending party's indemnity claim, and an early misdescription does not void it. The resort's direct demand does not survive on the amount line alone.",
    [
     "Kroger does not dismiss a defendant's impleader merely because the third-party defendant shares the plaintiff's state.",
     "Corrected citizenship does not erase a third-party claim that never needed diversity.",
     "Shared Utah citizenship, not the size of the loss, is what takes the resort's direct demand outside supplemental jurisdiction.",
    ]));

  bank.push(one(44, 3,
    "A map publisher, incorporated in Delaware with its principal place of business in Oregon, sues a Washington atlas printer for $144,000. Diversity is the sole basis. The printer impleads an Oregon ink mill, and the publisher amends to sue the mill for the same ruined map run. The mill is an Oregon citizen.",
    "The publisher's demand against the ink mill fails because the publisher is a citizen of Oregon as well.",
    [
     "Diversity is tested by the state of incorporation alone, so a Delaware publisher may sue an Oregon mill.",
     "The ruined-run demand survives because $144,000 clears the amount line against any Oregon citizen on these facts.",
     "The printer's impleader fails because the ink mill is a citizen of Oregon on these facts on this record.",
    ],
    "A corporation is a citizen of its state of incorporation and of the state of its principal place of business. The publisher is a Delaware citizen and an Oregon citizen. It is not diverse from the Oregon mill. Section 1367(b) withholds supplemental jurisdiction over that Rule 14 claim in this diversity-only case. The printer's impleader does not need diversity from the mill.",
    [
     "Ignoring the principal-place citizenship would contradict the dual-citizenship rule for corporations.",
     "The amount line does not cure a shared Oregon citizenship.",
     "The printer may implead the mill on supplemental jurisdiction despite the mill's Oregon citizenship.",
    ]));

  bank.push(one(45, 0,
    "A Nevada casino sues an Illinois stage rig for $190,000 after a cue snapped. Diversity is the sole basis. The rig impleads an Arizona winch maker and a Nevada cable house for indemnity. The casino amends to seek $190,000 from the winch maker and the same snap from the cable house. The casino is a Nevada citizen.",
    "The cable-house demand lacks supplemental jurisdiction, while the winch-maker demand rests on diversity.",
    [
     "Both amended demands fail because each target was brought into the case under Rule 14 on these facts.",
     "Both amended demands stay because the rig's impleader admitted those parties for the casino's use on these facts.",
     "The winch-maker demand fails because the cable house shares the casino's Nevada citizenship on these facts.",
    ],
    "The casino and the Arizona winch maker are diverse, and $190,000 exceeds the amount line, so that demand has original jurisdiction under section 1332. The casino and the Nevada cable house are not diverse. Section 1367(b) withholds supplemental jurisdiction over that claim against a Rule 14 party. One defective demand does not pull down a demand that meets section 1332 on its own.",
    [
     "A Rule 14 label does not defeat a claim that independently satisfies section 1332.",
     "The impleader authorizes the rig's indemnity claims. It does not authorize the casino's claim against a co-citizen.",
     "The cable house's citizenship defeats the claim against the cable house, not the separate winch-maker claim.",
    ]));

  bank.push(one(46, 1,
    "A Vermont cidery sues a New York bottler for $126,000 after a lot spoiled. Diversity is the sole basis. The bottler impleads a Vermont cap supplier. The cidery and the supplier, both Vermont citizens, stipulate that the court may hear the cidery's demand against the supplier for that same lot.",
    "The stipulation does not create subject-matter jurisdiction over the cidery's demand against the supplier.",
    [
     "The stipulation supplies whatever section 1367(b) would otherwise withhold from the cidery on these facts.",
     "The demand stays because parties may confer supplemental jurisdiction by a signed agreement on these facts.",
     "The bottler's impleader fails because the cidery refused to rely on diversity against the supplier on these facts.",
    ],
    "Subject-matter jurisdiction cannot be conferred by consent. The cidery's claim against a non-diverse Rule 14 party is outside supplemental jurisdiction under section 1367(b) and Kroger in this diversity-only case. An agreement does not change that. The bottler's impleader is a different claim and does not fail because of the stipulation.",
    [
     "A private agreement does not lift the statutory limit on the cidery's claim.",
     "Consent is not a basis of supplemental jurisdiction.",
     "The stipulation does not undo the bottler's separate indemnity claim.",
    ]));

  bank.push(one(47, 2,
    "A Tennessee tannery sues a Kentucky hide broker for $182,000 on a state-law hide shortage. Diversity is the sole basis, and no federal question is pleaded. The broker impleads a Kentucky salt merchant for contractual indemnity arising from that same shortage.",
    "Supplemental jurisdiction can cover the indemnity demand in this diversity case without a federal question.",
    [
     "Supplemental jurisdiction is unavailable unless the anchor claim arises under a federal statute on these facts.",
     "The indemnity demand fails because the broker and the salt merchant are both Kentucky citizens on these facts.",
     "Section 1367(b) withholds the indemnity demand because the whole case is pleaded under state law on these facts.",
    ],
    "Section 1367(a) grants supplemental jurisdiction in any civil action that already has original jurisdiction, including a diversity action under section 1332. A federal question is not a prerequisite. The indemnity claim shares the shortage. Section 1367(b) does not withdraw a defending party's impleader, and shared Kentucky citizenship does not matter.",
    [
     "Diversity is an original basis to which supplemental claims may attach. A federal question is not required.",
     "Co-citizenship of the broker and the merchant does not defeat this impleader.",
     "Section 1367(b) does not exclude defending parties' claims merely because they arise under state law.",
    ]));

  bank.push(one(48, 3,
    "An Iowa plow maker sues a Nebraska steel mill for $155,000. Diversity is the sole basis. The mill impleads an Iowa cutter. On March 1 the plow maker amends to sue that cutter, who is then an Iowa citizen, for the same cracked plowshare. In June the cutter moves to Nebraska and intends to remain there.",
    "The June move does not supply jurisdiction over the March demand against the cutter on these facts on this record.",
    [
     "The June move creates diversity because citizenship is judged when the court first considers the demand.",
     "The March demand stays because the cutter's new Nebraska home relates back to the day of filing on these facts.",
     "The mill's impleader falls in June because the cutter has become a Nebraska citizen like the mill on these facts.",
    ],
    "Diversity citizenship is tested when the claim is filed. On March 1 the plow maker and the cutter were both Iowa citizens, so the claim against that Rule 14 party was outside supplemental jurisdiction under section 1367(b). A later change of citizenship does not create jurisdiction that was absent. The mill's impleader never required diversity from the cutter, so the move does not undo it.",
    [
     "The measuring date is the filing of the demand, not a later hearing.",
     "A post-filing move does not relate back to cure a citizenship defect.",
     "The mill and the cutter need not be diverse for the impleader, before or after the move.",
    ]));

  bank.push(one(49, 0,
    "A Maine incline-railway owner sues a New Hampshire gear works for $140,000 after one gear failed. Diversity is the sole basis. An Oregon operator, diverse from the gear works, moves to intervene as a plaintiff under Rule 24 and seeks $88,000 for that same failure.",
    "The Oregon operator's demand meets diversity and amount, so section 1367(b) does not strike it on these facts.",
    [
     "Section 1367(b) bars every plaintiff who intervenes under Rule 24, however complete the diversity showing.",
     "The operator is confined to supplemental jurisdiction, a path closed to Rule 24 plaintiff-intervenors.",
     "The railway owner's claim falls if an Oregon operator with a qualifying demand intervenes on these facts.",
    ],
    "The Oregon operator and the New Hampshire gear works are diverse, and $88,000 exceeds the amount line. The demand has original jurisdiction under section 1332. Section 1367(b) withholds supplemental jurisdiction when using it would be inconsistent with section 1332. It does not cancel a claim that satisfies section 1332. The owner's claim stays.",
    [
     "A fully qualifying diversity claim is not barred by the supplemental-jurisdiction limit.",
     "This intervenor does not need supplemental jurisdiction, so the Rule 24 limit on that path is not the obstacle.",
     "A proper intervening plaintiff does not oust the claim already in the case.",
    ]));

  bank.push(one(50, 1,
    "A Wisconsin shiitake grower sues an Illinois log broker for $91,600 after one lot of logs molded. An Iowa grower joins in that case and seeks exactly $75,000 for the same lot. Each grower is diverse from the broker. The complaint is state law.",
    "The Iowa demand misses the amount line on its own and may still proceed under supplemental jurisdiction.",
    [
     "A demand of exactly $75,000 satisfies the diversity amount and needs no supplemental jurisdiction on these facts.",
     "The Iowa demand is barred because section 1367(b) rejects every co-plaintiff who misses the amount line.",
     "The Wisconsin demand falls because a joined demand sits on the statutory line rather than above it on these facts.",
    ],
    "Section 1332 requires a matter in controversy exceeding $75,000. A demand of exactly $75,000 does not qualify on its own. Allapattah permits supplemental jurisdiction over a related claim by another diverse plaintiff when one plaintiff meets the line. The molded lot is one controversy, and the Iowa claim runs against the original broker, so section 1367(b) does not withdraw it. The Wisconsin claim is unaffected.",
    [
     "The statute calls for a sum in excess of $75,000. Exact equality is short.",
     "Section 1367(b) does not withdraw a diverse co-plaintiff's related claim against the original defendant.",
     "A short joined demand does not contaminate the claim that exceeds the line.",
    ]));

  bank.push(one(51, 2,
    "A Maine compass maker sues a Texas retailer under the Lanham Act for one false mark. A Texas designer joins as a co-plaintiff and pleads a related state-law claim about that same mark. The designer and the retailer are both Texas citizens.",
    "The designer's state demand may use supplemental jurisdiction because diversity is not the sole foundation.",
    [
     "A non-diverse co-plaintiff contaminates the action even when the anchor claim arises under federal law.",
     "Section 1367(b) blocks the designer because that subsection lists joinder of plaintiffs under Rule 20.",
     "The Lanham Act claim fails because a Texas designer is named as a co-plaintiff on these facts on this record.",
    ],
    "Original jurisdiction rests on the Lanham Act, not solely on section 1332, so section 1367(b) does not apply. Section 1367(a) includes related claims that join additional parties. The designer's state claim shares the false mark. Incomplete diversity is fatal when diversity is the sole basis. It is not fatal to this federal-question anchor.",
    [
     "A federal-question anchor is not contaminated by a non-diverse co-plaintiff on a related state claim.",
     "The Rule 20 language in section 1367(b) operates in cases founded solely on diversity, which this is not.",
     "The designer's presence does not erase the federal claim.",
    ]));

  bank.push(one(52, 3,
    "A Maine ropewalk sues a Virginia hemp broker for $166,000 after a coil spoiled. Diversity is the sole basis. The broker impleads a Maine tar house for indemnity on that coil. The ropewalk has filed no demand against the tar house.",
    "Kroger does not bar the broker's indemnity demand, which the ropewalk has not adopted as its own claim.",
    [
     "Kroger dismisses the impleader as soon as the tar house shares the ropewalk's Maine citizenship on these facts.",
     "The ropewalk's claim against the broker fails because a Maine tar house has been impleaded on these facts.",
     "The indemnity demand needs the ropewalk's written consent before supplemental jurisdiction can attach.",
    ],
    "Kroger and section 1367(b) address a plaintiff's claim against a non-diverse third-party defendant. They do not address the defending party's impleader. No such plaintiff claim has been filed. Supplemental jurisdiction covers the related indemnity demand without the ropewalk's consent, and the ropewalk's diverse claim against the broker remains.",
    [
     "Shared citizenship between the ropewalk and the tar house does not defeat the broker's impleader.",
     "Impleading a co-citizen of the plaintiff does not oust the original diverse claim.",
     "Consent of the plaintiff is not an element of supplemental jurisdiction over a proper impleader.",
    ]));

  bank.push(one(53, 0,
    "A calligraphy studio, a citizen of Oregon, sues a citizen of Idaho for $41,200 on a state-law invoice for one ruined vellum lot. No federal question is pleaded. The Idaho defendant impleads an Idaho gold-leaf vendor for $12,000 in indemnity arising from that same lot.",
    "There is no original jurisdiction in the case, so supplemental jurisdiction does not attach to the indemnity demand.",
    [
     "The indemnity demand enters under supplemental jurisdiction because defending parties are spared the amount line.",
     "The vellum claim becomes jurisdictionally proper because the indemnity demand was filed in the same case.",
     "Diversity between Oregon and Idaho is enough for both demands even though each sum is modest on these facts.",
    ],
    "Section 1367(a) operates in a civil action the district court already has original jurisdiction to hear. This state-law claim is between diverse citizens, but $41,200 does not exceed $75,000, so section 1332 does not attach. The indemnity demand is between two Idaho citizens and is also short. With no original claim, there is nothing for supplemental jurisdiction to supplement.",
    [
     "A defending party's impleader uses supplemental jurisdiction only when some claim in the action already has original jurisdiction. None does.",
     "A third-party demand does not lend its filing to cure the plaintiff's short claim.",
     "Diverse citizenship without a sufficient amount does not create original jurisdiction.",
    ]));

  bank.push(one(54, 1,
    "A podcast host sues a guest under a federal wiretap statute for one recorded call, seeking a $2,000 statutory penalty. In that case the guest impleads a co-citizen audio editor for $9,500 in contractual indemnity arising from the same recording. No diversity is alleged.",
    "Supplemental jurisdiction can cover the indemnity demand because the wiretap claim supplies original jurisdiction.",
    [
     "The indemnity demand fails because $9,500 and shared citizenship leave it without a diversity basis.",
     "The wiretap claim fails because a statutory penalty of $2,000 cannot anchor any related state demand.",
     "Section 1367(b) withdraws the indemnity demand because the editor was joined under Rule 14 on these facts.",
    ],
    "The wiretap claim arises under federal law, so section 1331 supplies original jurisdiction without an amount requirement. The indemnity demand is part of the same recording controversy. Section 1367(b) does not apply, because original jurisdiction is not founded solely on section 1332, and it would not withdraw a defending party's impleader even in a diversity case.",
    [
     "Shared citizenship and a modest sum do not matter when supplemental jurisdiction attaches to a federal claim.",
     "Federal-question jurisdiction does not require the penalty to exceed the diversity amount line.",
     "Section 1367(b) is not a bar to this defending party's impleader, and it is inapplicable in this federal-question case.",
    ]));

  bank.push(one(55, 2,
    "A Vermont slate quarry properly sues a Texas chisel maker for $154,000 on a state-law shipment loss. Diversity is the sole basis. The quarry later moves under Rule 20 to add a Vermont whetstone shop on that same shipment. Counsel argues section 1367(b) names Rule 14 and no other joinder rule.",
    "The whetstone demand is outside supplemental jurisdiction because section 1367(b) also lists Rule 20.",
    [
     "The whetstone demand stays because section 1367(b) is confined to third-party defendants under Rule 14.",
     "The whetstone demand stays because the shipment loss is already pending between diverse parties on these facts.",
     "The chisel-maker claim falls if the court refuses to add the whetstone shop on these facts on this record.",
    ],
    "Section 1367(b) withholds supplemental jurisdiction, in a diversity-only case, from claims by plaintiffs against persons made parties under Rule 14, 19, 20, or 24 when the claim would defeat complete diversity. The shop is a Vermont citizen, as is the quarry. The omission of Rules 19, 20, and 24 from counsel's description is wrong. Refusing the joinder leaves the Texas claim in place.",
    [
     "The statute lists Rule 20 alongside Rule 14. A Rule 14-only reading drops text that is there.",
     "A pending diverse claim does not carry a later non-diverse Rule 20 defendant.",
     "Denying the joinder does not dismiss the claim that already has original jurisdiction.",
    ]));

  bank.push(one(56, 3,
    "A Kentucky brewery's diversity case against a Tennessee yeast lab is already pending. A Kentucky hop broker intervenes as a defendant under Rule 24, and the yeast lab files a contribution demand against that broker for the same spoiled batch. The brewery files no demand of its own against the broker.",
    "Supplemental jurisdiction covers the yeast lab's contribution demand against the hop broker on these facts.",
    [
     "The contribution demand fails because section 1367(b) blocks every claim against a Rule 24 intervenor.",
     "The contribution demand fails because the lab and the broker would need to be citizens of different states.",
     "The brewery's claim against the lab fails because a Kentucky broker has intervened as a defendant on these facts.",
    ],
    "Section 1367(b) restricts claims by plaintiffs against persons made parties under Rule 24, and claims by persons intervening as plaintiffs. The yeast lab is the original defendant. Its contribution demand is not a claim by the plaintiff. The spoiled batch is one controversy, so section 1367(a) applies. The brewery's diverse claim is unaffected.",
    [
     "The statutory bar does not reach a defendant's claim against an intervenor.",
     "Diversity between the lab and the broker is not required for this related contribution demand.",
     "Defendant-side intervention does not oust the claim that was already properly pending.",
    ]));

  bank.push(one(57, 0,
    "A Florida brine buyer sues a Wyoming geothermal operator for a state-law pond loss that meets diversity. The operator, labeled in the caption as third-party plaintiff, impleads a Wyoming welder for indemnity on that same pond. Counsel says the third-party-plaintiff label triggers section 1367(b).",
    "The third-party-plaintiff label does not place the operator's indemnity demand under the section 1367(b) bar.",
    [
     "Section 1367(b) covers the demand because the caption calls the operator a plaintiff on these facts.",
     "The indemnity demand fails because the welder and the operator are both Wyoming citizens on these facts.",
     "The buyer's claim fails because a Wyoming welder was brought in under a plaintiff-style caption on these facts.",
    ],
    "Section 1367(b) uses 'plaintiffs' to mean parties asserting claims in the plaintiff's posture that the statute lists, not every person the caption calls a third-party plaintiff. The operator is the original defendant asserting a defensive impleader. That claim shares the pond loss and stays within section 1367(a). Shared Wyoming citizenship does not matter. The buyer's diverse claim remains.",
    [
     "A caption label does not convert a defending party's impleader into the kind of claim section 1367(b) withdraws.",
     "Co-citizenship of the operator and the welder does not defeat supplemental jurisdiction.",
     "The impleader does not contaminate the buyer's original diverse claim.",
    ]));

  bank.push(one(58, 1,
    "An Ohio ceramic studio's diversity case is pending against a Pennsylvania kiln maker. The maker impleads an Ohio brick yard for indemnity. The brick yard, sharing Ohio citizenship with no one on the studio's side who has sued it, files a damages demand against the kiln maker for loss from that same cracked kiln.",
    "Supplemental jurisdiction covers the brick yard's damages demand against the kiln maker on these facts.",
    [
     "The damages demand fails because the brick yard and the kiln maker are not diverse from each other on these facts.",
     "The damages demand fails because section 1367(b) closes claims filed by a third-party defendant on these facts.",
     "The studio's claim fails because the brick yard asserted a loss of its own on these facts on this record.",
    ],
    "The brick yard's demand against the kiln maker arises from the same cracked kiln, so section 1367(a) is satisfied. The brick yard is not the original plaintiff, and the demand is not a claim by a plaintiff against an added party. Section 1367(b) does not withdraw it. Lack of diversity between the yard and the maker is immaterial. The studio's claim stays.",
    [
     "The yard and the maker need not be diverse for this related demand.",
     "Section 1367(b) does not silence a third-party defendant who claims against the defending party that impleaded it.",
     "The yard's own demand does not oust the studio's claim.",
    ]));

  bank.push(one(59, 2,
    "A citizen of Norway sues a Texas turbine shop under alienage jurisdiction for $210,000 on a state-law blade failure. The shop impleads a Norwegian metallurgist for indemnity, and the Norwegian plaintiff amends to sue that metallurgist for the same blade. No federal question is pleaded.",
    "The plaintiff's demand against the metallurgist is outside supplemental jurisdiction in this alienage case.",
    [
     "Section 1367(b) is inapplicable because alienage jurisdiction is outside section 1332 on these facts.",
     "The demand stays because two foreign parties may sue each other whenever a related blade claim is pending.",
     "The claim against the Texas shop fails because a Norwegian metallurgist was impleaded on these facts.",
    ],
    "Alienage jurisdiction is granted by section 1332(a)(2), so this case is founded solely on section 1332 and section 1367(b) applies. The plaintiff's claim against the Norwegian metallurgist would be an alien-versus-alien claim, inconsistent with section 1332. Section 1367(b) withholds supplemental jurisdiction over that claim against a Rule 14 party. The shop's impleader is not the claim being tested, and the Texas claim remains.",
    [
     "Alienage is part of section 1332, so the diversity-case limits in section 1367(b) apply.",
     "A related blade does not authorize an alien-versus-alien claim by the original plaintiff.",
     "Impleading the metallurgist does not oust the alienage claim against the Texas shop.",
    ]));

  bank.push(one(60, 3,
    "A dyehouse employee sues the dyehouse under the Fair Labor Standards Act for unpaid overtime on one shift, and adds a state claim for emotional distress from that same shift against that same dyehouse. The employee and the dyehouse are citizens of one state. No other party is named.",
    "The distress claim is a related pendent claim against the same party and may use supplemental jurisdiction.",
    [
     "The distress claim fails because pendent claims are barred whenever the parties share a state on these facts.",
     "The overtime claim fails because a state distress theory was joined with a federal wage claim on these facts.",
     "The distress claim is a pendent-party claim and falls for lack of a new diverse defendant on these facts.",
    ],
    "This is a pendent claim against the original defendant, not a pendent-party claim against someone new. The overtime claim arises under federal law, so section 1367(b) does not apply. The distress allegations grow out of the same shift and fall within section 1367(a). Shared citizenship does not defeat that federal-question anchor.",
    [
     "Shared citizenship does not bar a related state claim against the same defendant in a federal-question case.",
     "Joining a related state theory does not destroy the federal wage claim.",
     "No new party is added, so the pendent-party limit is not the issue. The claim is against the original dyehouse.",
    ]));

  bank.push(one(61, 0,
    "An alpaca ranch, diverse from a Vermont feed mill, sues the mill for $118,000 after one tainted delivery. Diversity is the sole basis. The mill impleads a Vermont veterinarian for payment of an unrelated barn-visit invoice from the prior winter. The invoice shares no facts with the tainted delivery.",
    "The invoice demand is outside supplemental jurisdiction because it is not part of the delivery controversy.",
    [
     "The invoice demand stays because section 1367(b) does not regulate claims by defendants on these facts.",
     "The invoice demand stays because Rule 14 allows any money demand against a nonparty the defendant names.",
     "The ranch's delivery claim fails because the veterinarian is a Vermont citizen, as is the mill on these facts.",
    ],
    "Avoiding section 1367(b) does not satisfy section 1367(a). The winter invoice is a different controversy from the tainted delivery, so supplemental jurisdiction does not cover it. The parties to the invoice are both Vermont citizens and the demand is not said to meet the amount line on its own. The ranch's diverse delivery claim remains.",
    [
     "Section 1367(b)'s silence about defendants is not a relatedness finding under section 1367(a).",
     "Rule 14 requires derivative liability for the main claim, and this invoice is a separate debt in any event.",
     "The veterinarian's citizenship does not oust the ranch's claim against the diverse mill.",
    ]));

  bank.push(one(62, 1,
    "A Maine boatyard sues a Georgia engine shop for $149,000 after a launch failed. Diversity is the sole basis. The shop impleads a Maine propeller caster for indemnity. The yard amends to sue the caster for that same launch. The court finds the caster is a Maine citizen.",
    "The court should dismiss the yard's demand against the caster and keep the launch claim and the indemnity demand.",
    [
     "The court should dismiss the launch claim, the indemnity demand, and the yard's amendment together on these facts.",
     "The court should keep the yard's demand against the caster because the launch is one controversy on these facts.",
     "The court should dismiss the indemnity demand and keep the yard's demand against the caster on these facts.",
    ],
    "The yard's claim against the Georgia shop has original diversity jurisdiction. The shop's indemnity claim uses supplemental jurisdiction under section 1367(a), and section 1367(b) does not withdraw it. The yard's claim against the Maine caster is the claim section 1367(b) and Kroger exclude. Dismissing that claim does not require dismissing the other two.",
    [
     "The jurisdictionally proper claims do not fall with the one claim section 1367(b) excludes.",
     "One launch does not give the yard supplemental jurisdiction against a co-citizen Rule 14 party.",
     "The indemnity demand is the defending party's claim. It is not the claim section 1367(b) removes.",
    ]));

  bank.push(one(63, 2,
    "A South Carolina tea broker's original complaint names a Kentucky warehouse and a South Carolina forklift driver for one pallet collapse. The driver is dispensable. Diversity is otherwise present between the broker and the warehouse, and the demand exceeds the amount line. The case is state law.",
    "Dropping the dispensable driver can save the warehouse claim. Supplemental jurisdiction is not the cure.",
    [
     "Supplemental jurisdiction keeps the driver because the pallet collapse is one controversy on these facts.",
     "The warehouse claim is lost for good once a non-diverse driver appears in the original complaint on these facts.",
     "The court may keep both defendants because the warehouse demand clears the amount line on these facts.",
    ],
    "As pleaded, the non-diverse driver destroys complete diversity, and supplemental jurisdiction does not repair that defect or keep the driver. Rule 21 allows a court to drop a misjoined party. Dropping a dispensable non-diverse driver can perfect diversity for the claim against the warehouse. That cure is a drop, not a grant of supplemental jurisdiction over the driver.",
    [
     "Relatedness does not let the driver stay when complete diversity is missing.",
     "A dispensable non-diverse party can be dropped. The filing is not beyond repair.",
     "The amount line against the warehouse does not authorize keeping the non-diverse driver.",
    ]));

  bank.push(one(64, 3,
    "A battery recycler sues an Ohio smelter under the Clean Water Act for one creek discharge and, under Rule 19, joins an Ohio upstream dyer that is required for a related state trespass claim from that same discharge. The recycler is a Delaware citizen. The dyer is an Ohio citizen.",
    "The trespass demand against the dyer may use supplemental jurisdiction because diversity is not the sole foundation.",
    [
     "Section 1367(b) bars the dyer because Rule 19 is listed, and the list applies in every federal case.",
     "The dyer cannot be joined because the dyer and the smelter are both Ohio citizens on these facts on this record.",
     "The Clean Water Act claim fails because an Ohio dyer is a required party on these facts on this record.",
    ],
    "Original jurisdiction is the Clean Water Act claim, not solely section 1332, so section 1367(b) does not apply. Section 1367(a) includes related claims that join additional parties, including a Rule 19 party. The trespass claim grows out of the same discharge. Shared Ohio citizenship between the dyer and the smelter is not the test.",
    [
     "The Rule 19 clause in section 1367(b) operates when original jurisdiction rests solely on diversity.",
     "Co-citizenship of two defendants does not, by itself, defeat a related claim in a federal-question case.",
     "Naming the dyer does not erase the federal discharge claim.",
    ]));

  bank.push(one(65, 0,
    "A New Mexico funicular railway sues an Illinois motor vendor for $176,000 on a state-law cable claim that meets diversity. The vendor seeks indemnity, a contract remedy, from a New Mexico cable shop for that same snap. The railway's claim is a tort claim for the snap. No federal question is pleaded.",
    "Supplemental jurisdiction can cover the vendor's indemnity demand even though the remedies are not the same.",
    [
     "The indemnity demand fails because a contract remedy cannot join a tort claim under section 1367(a).",
     "The indemnity demand fails because the shop and the railway are both New Mexico citizens on these facts.",
     "Section 1367(b) withdraws the indemnity demand because the railway's claim is a tort on these facts.",
    ],
    "Section 1367(a) asks whether the claims are one constitutional case, not whether they seek the same remedy or use the same theory. Indemnity for the snap shares that controversy. The vendor is a defending party, so section 1367(b) does not withdraw the impleader. The shop's shared citizenship with the railway would matter if the railway sued the shop. It does not defeat the vendor's claim.",
    [
     "Different remedies can still form one case or controversy.",
     "Kroger's citizenship problem is the plaintiff's claim against the shop, which has not been filed as the defect in this question.",
     "Section 1367(b) does not turn on whether the plaintiff's theory is tort.",
    ]));

  bank.push(one(66, 1,
    "In a diversity-only case, a Hawaii observatory amends to sue a Hawaii fabricator who was impleaded for indemnity on a failed dome panel. The observatory captions that demand a crossclaim. The fabricator was not a coparty of the observatory. The original contractor is a citizen of Ohio.",
    "The crossclaim caption does not save the observatory's demand against its co-citizen fabricator on these facts.",
    [
     "The demand stays because a crossclaim is outside every limit in section 1367(b) on these facts on this record.",
     "The demand stays because the Ohio contractor's presence makes citizenship of the fabricator irrelevant.",
     "The contractor's indemnity demand fails because the observatory used a crossclaim caption on these facts.",
    ],
    "Whatever the caption, the demand is by the plaintiff against a person made a party under Rule 14, and it would defeat complete diversity. Section 1367(b) withholds supplemental jurisdiction. Calling it a crossclaim does not change the parties or the statute. The contractor's own indemnity claim is not withdrawn by the caption.",
    [
     "Section 1367(b) follows the real claim, not a caption that misnames it.",
     "The contractor's diverse citizenship does not make the observatory diverse from the fabricator.",
     "A mistaken caption does not defeat the contractor's separate impleader.",
    ]));

  bank.push(one(67, 2,
    "A state contribution statute caps a gearbox shop's share at $20,000. A Utah resort's diverse $167,000 motor claim is pending. The Colorado shop impleads a Colorado rebuilder for that capped contribution on the same motor. Diversity is the sole basis of the resort's claim.",
    "Supplemental jurisdiction covers the capped contribution demand despite the $20,000 figure and shared citizenship.",
    [
     "The contribution demand fails because a statutory cap below the diversity line leaves no jurisdiction.",
     "The contribution demand fails because the shop and the rebuilder are both Colorado citizens on these facts.",
     "The resort's motor claim fails because a capped contribution figure was pleaded against a co-citizen.",
    ],
    "The contribution claim is derivative liability for part of the motor claim and shares that controversy. Section 1367(a) covers it. Section 1367(b) does not withdraw a defending party's impleader. Neither the statutory cap nor shared Colorado citizenship is a jurisdictional defect for this demand. The resort's claim stays.",
    [
     "A cap that leaves the contribution share below the amount line does not defeat supplemental jurisdiction.",
     "Co-citizenship of the shop and the rebuilder does not defeat the impleader.",
     "The contribution pleading does not contaminate the resort's diverse motor claim.",
    ]));

  bank.push(one(68, 3,
    "A federal trademark complaint about one false compass mark is frivolous on its face. The Maine plaintiff also names a Maine engraver on a related state theory about that mark. No diversity exists between them. The court finds the federal theory insubstantial.",
    "The insubstantial trademark theory does not anchor supplemental jurisdiction over the engraver demand.",
    [
     "Any mention of a federal statute anchors related state demands, even when the federal theory is frivolous.",
     "The engraver demand stays because section 1367(b) does not apply to trademark complaints on these facts.",
     "The engraver demand stays because the parties share Maine citizenship and the mark is the same on these facts.",
    ],
    "A wholly insubstantial federal claim does not invoke federal-question jurisdiction. Without original jurisdiction, section 1367(a) has nothing to supplement. Section 1367(b)'s inapplicability cannot create an anchor. Shared citizenship and a common mark do not supply jurisdiction that the federal theory failed to open.",
    [
     "A frivolous federal citation is not original jurisdiction.",
     "Section 1367(b) limits supplemental jurisdiction in diversity cases. It does not create jurisdiction when no anchor exists.",
     "Shared citizenship is a reason the state demand cannot stand alone, not a reason to keep it.",
    ]));

  bank.push(one(69, 0,
    "A colorable Lanham Act claim is pending between a Maine compass maker and a Texas retailer. A Maine engraver moves to intervene as a plaintiff under Rule 24, seeking a related state remedy for the same false mark. The engraver and the retailer are diverse. The objection is not about diversity.",
    "The engraver's related intervention may use supplemental jurisdiction because this case is not founded solely on diversity.",
    [
     "Section 1367(b) bars the engraver because that subsection lists plaintiff-intervenors under Rule 24 in every case.",
     "The engraver is barred because a state-law intervenor has to clear the diversity amount line on these facts.",
     "The Lanham Act claim fails if a Maine engraver intervenes on a related state theory on these facts on this record.",
    ],
    "Original jurisdiction is the Lanham Act claim, not solely section 1332, so the section 1367(b) limit on Rule 24 plaintiff-intervenors does not apply. Section 1367(a) includes related claims by intervening parties. The same false mark is one controversy. No separate diversity amount is required for this supplemental claim, and the federal claim remains.",
    [
     "The Rule 24 clause of section 1367(b) is limited to cases founded solely on diversity.",
     "The diversity amount line is not a requirement of this federal-question supplemental claim.",
     "Related intervention does not erase the federal claim.",
    ]));

  bank.push(one(70, 1,
    "An Idaho potter sues a Utah glaze vendor for $12,400 and a Utah kiln company for $140,000, both on state law from one firing. The potter is diverse from the kiln company and from the vendor. A second potter, a Utah citizen, joins and seeks $9,000 from the kiln company for that same firing.",
    "The Utah potter's joinder defeats complete diversity, and the short Idaho claim against the vendor does not cure it.",
    [
     "Allapattah lets the Utah potter sue the kiln company because the Idaho potter's kiln claim clears the amount line.",
     "The vendor claim anchors everything because Rule 20 joinder is pleaded in one firing on these facts.",
     "The kiln claim fails because the vendor claim is below the amount line on these facts on this record.",
    ],
    "The Utah potter and the Utah kiln company are not diverse. Incomplete diversity in the action is not cured by Allapattah, which addresses amount, not citizenship. The Idaho potter's $12,400 vendor claim does not meet the amount line and does not create a supplemental path around the non-diverse plaintiff. The citizenship defect is the Utah potter's presence.",
    [
     "Allapattah does not let a non-diverse plaintiff ride along on someone else's qualifying claim.",
     "A short vendor claim is not an anchor, and joinder does not erase citizenship.",
     "The vendor claim's amount is a separate problem. It is not what ousts a diverse kiln claim between the Idaho potter and the kiln company if the non-diverse potter is dropped. As pleaded, the Utah potter's presence is the diversity defect.",
    ]));

  bank.push(one(71, 2,
    "A Georgia pecan sheller's diverse claim for $166,000 against a Texas dryer is pending, and diversity is the sole basis. The sheller moves under Rule 20 to add an Oregon sorter for $33,500 on that same spoiled crop. The sheller and the sorter are diverse.",
    "Section 1367(b) withholds supplemental jurisdiction over that short demand against the added sorter.",
    [
     "Allapattah carries the $33,500 demand because the dryer claim already clears the amount line on these facts.",
     "The sorter demand has original jurisdiction because the sheller and the sorter are diverse on these facts.",
     "The dryer claim falls because a short Rule 20 demand was added to the complaint on these facts on this record.",
    ],
    "The demand is by the plaintiff against a person made a party under Rule 20. Diversity is present, but $33,500 does not exceed $75,000, so section 1332 is not satisfied. Supplemental jurisdiction over that listed claim would be inconsistent with section 1332, and section 1367(b) withholds it in this diversity-only case. Allapattah does not authorize a plaintiff's short claim against a new Rule 20 defendant. The dryer claim stays.",
    [
     "Allapattah addresses co-plaintiffs' claims against an existing defendant, not this added-defendant demand.",
     "Original jurisdiction needs a sufficient amount as well as diversity. The amount is missing.",
     "Refusing the short add-on does not dismiss the claim that already meets section 1332.",
    ]));

  bank.push(one(72, 3,
    "A Maine harpsichord builder and an Oregon wire maker are diverse. In a diversity case the wire maker, already impleaded, sues the builder for $91,000 for coils ruined in the same workshop fire that is the subject of the main claim.",
    "The wire maker's demand has its own diversity jurisdiction and does not need the supplemental statute.",
    [
     "Section 1367(b) bars the demand because it runs between a plaintiff and a third-party defendant on these facts.",
     "The demand fails because a third-party defendant may not sue the original plaintiff for any sum on these facts.",
     "The main claim falls because the wire maker asserted a loss above the amount line on these facts on this record.",
    ],
    "The wire maker and the builder are diverse and $91,000 exceeds the amount line, so section 1332 supports the demand on its own. Section 1367(b) does not withdraw claims by third-party defendants against plaintiffs, and this demand does not need that statute anyway. The main claim is a separate matter.",
    [
     "The statutory bar is aimed at claims by plaintiffs against added parties, not at this demand, which also meets section 1332.",
     "Rule 14(a)(2)(D) permits a same-transaction claim by the third-party defendant against the plaintiff, and here jurisdiction is original.",
     "The wire maker's qualifying demand does not oust the main claim.",
    ]));

  bank.push(one(73, 0,
    "A Colorado gearbox shop, sued in a proper diversity case for a motor failure, pleads in the alternative that a Colorado rebuilder owes either indemnity or contribution for that same failure. Both theories are derivative liability to the shop. The rebuilder shares the shop's citizenship.",
    "Supplemental jurisdiction can cover the third-party complaint whether the theory is indemnity or contribution.",
    [
     "Contribution fails jurisdictionally because a partial share, unlike indemnity, needs its own diversity basis.",
     "Both theories fail because the shop and the rebuilder are citizens of the same state on these facts.",
     "Section 1367(b) accepts indemnity from a defendant and rejects contribution from that same defendant.",
    ],
    "Rule 14 reaches a nonparty who may be liable to the defending party for all or part of the main claim. Indemnity and contribution are both that kind of derivative liability. Section 1367(a) covers the related third-party complaint, and section 1367(b) does not withdraw it. Shared citizenship does not matter, and the statute does not prefer one derivative theory over the other.",
    [
     "A contribution share is liability for part of the claim and uses the same supplemental path as indemnity.",
     "Co-citizenship of the shop and the rebuilder does not defeat the impleader.",
     "Section 1367(b) does not distinguish indemnity from contribution when the claimant is the defending party.",
    ]));

  bank.push(one(74, 1,
    "A Minnesota ski hill, in a diversity-only case against a Wisconsin snow-cannon maker, adds a Minnesota mechanic on a state negligence theory for the same burst hose. Counsel calls the mechanic claim a pendent-party claim and says the common hose is enough.",
    "That pendent-party claim against the co-citizen mechanic is outside supplemental jurisdiction on these facts.",
    [
     "Pendent-party claims are authorized in every diversity case when the facts form one controversy on these facts.",
     "The mechanic claim is a pendent claim against someone already in the case, so section 1367(b) is silent.",
     "The snow-cannon claim falls because a pendent-party negligence theory was added on these facts on this record.",
    ],
    "A pendent-party claim adds a new party. A pendent claim adds a theory against someone already properly in the case. The mechanic is a new co-citizen joined on the plaintiff's demand. In a diversity-only case, section 1367(b) withholds supplemental jurisdiction over a plaintiff's claim against a person made a party under Rule 20. One hose does not overcome that limit. The claim against the Wisconsin maker remains.",
    [
     "A common controversy is not enough to authorize a non-diverse pendent party in a diversity-only case.",
     "The mechanic is an additional party, so the pendent-claim description is the wrong category.",
     "Dismissing the mechanic claim does not dismiss the diverse claim against the maker.",
    ]));

  bank.push(one(75, 2,
    "A Maine oyster hatchery sues a Connecticut feed barge for $102,400 after one algae bloom. A Rhode Island hatchery joins and seeks $21,650 for that same bloom. Each hatchery is diverse from the barge. The complaint is state law.",
    "The Rhode Island demand may proceed under supplemental jurisdiction with the Maine hatchery's claim.",
    [
     "The Rhode Island demand fails because $21,650 does not clear the amount line for a joined hatchery on these facts.",
     "Both demands fail because the plaintiffs operate in different states and share one bloom on these facts.",
     "The Maine demand falls because a shorter bloom claim was joined in the same complaint on these facts.",
    ],
    "Allapattah permits a related claim by another diverse plaintiff that misses the amount line when one claim meets it. The bloom is one controversy, and the Rhode Island claim is against the original barge, not against a party added under Rule 14, 19, 20, or 24 as a defendant. Section 1367(b) does not withdraw it.",
    [
     "A diverse co-plaintiff's short related claim is the situation Allapattah allows.",
     "Different home states of the plaintiffs are proper. They need to be diverse from the barge, and they are.",
     "A short related claim does not contaminate the claim that meets the amount line.",
    ]));

  bank.push(one(76, 3,
    "Lavender growers file a diversity class outside the Class Action Fairness Act. The named Idaho grower's claim is $40,000. No claim in the complaint exceeds $75,000. The press is diverse from the named grower. Related member claims are about $2,000.",
    "The class lacks original jurisdiction, so supplemental jurisdiction has no anchor for the member claims.",
    [
     "Allapattah supplies jurisdiction for class members whenever the named parties are diverse on these facts.",
     "The member claims may be added together with the named claim to clear the amount line on these facts.",
     "The five-million-dollar class figure is met by counting every future season of lavender sales on these facts.",
    ],
    "Allapattah requires at least one claim that exceeds $75,000. This complaint has none. Class members' separate claims are not aggregated with the named claim to create that anchor, and this is not a Class Action Fairness Act filing. Without original jurisdiction, section 1367(a) does not operate.",
    [
     "Diversity of the named parties does not replace the amount line.",
     "Separate class claims are not pooled to manufacture a single claim above the line.",
     "Future sales are not the matter in controversy pleaded here, and this class does not invoke the five-million-dollar statute.",
    ]));

  bank.push(one(77, 0,
    "On the morning a Maine blade maker impleads a South Dakota bolt house, a South Dakota wind-farm operator amends to sue the bolt house for the same sheared bolt. Diversity is the sole basis. The operator and the bolt house are both South Dakota citizens. The blade maker is a Maine citizen.",
    "Same-day filing does not give the operator supplemental jurisdiction against the bolt house on these facts.",
    [
     "The amendment stays because it was filed on the same day the bolt house entered the case on these facts.",
     "The amendment stays because the blade maker, not the operator, chose to bring the bolt house in on these facts.",
     "The blade maker's indemnity demand fails because the amendment was filed that same morning on these facts.",
    ],
    "Kroger and section 1367(b) withhold supplemental jurisdiction over the plaintiff's claim against a non-diverse Rule 14 party in a diversity-only case. The clock time of the amendment does not change the parties or the statute. The blade maker's impleader remains a defending party's claim within supplemental jurisdiction.",
    [
     "Simultaneous filing is not a jurisdictional exception.",
     "The blade maker's choice to implead does not authorize the operator's claim against a co-citizen.",
     "The amendment's defect does not erase the blade maker's indemnity claim.",
    ]));

  bank.push(one(78, 1,
    "After a court holds that a Montana trout hatchery's demand against a Montana pump fitter is outside supplemental jurisdiction, the hatchery asks for a transfer under section 1404(a) to cure that defect. Diversity is the sole basis of the original claim against a Wyoming aerator firm.",
    "A transfer does not create subject-matter jurisdiction over the demand against the fabricator on these facts.",
    [
     "Section 1404(a) can repair a citizenship defect by moving the demand to a different district on these facts.",
     "The pump-fitter demand becomes proper if the transferee district sits in Montana on these facts on this record.",
     "The aerator claim has to be transferred before the pump-fitter demand can be dismissed on these facts.",
    ],
    "Section 1404(a) transfers a civil action for convenience. It does not supply subject-matter jurisdiction the transferor court lacks. The hatchery's claim against a co-citizen Rule 14 party remains outside supplemental jurisdiction under section 1367(b) in this diversity-only case, in any district. The aerator claim need not be transferred in order to dismiss the pump-fitter demand.",
    [
     "Convenience transfer presupposes jurisdiction. It does not create it.",
     "The district's location does not make co-citizens diverse.",
     "The pump-fitter demand can be dismissed without transferring the aerator claim.",
    ]));

  bank.push(one(79, 2,
    "A pipeline owner, in a diversity-only case, cites the last sentence of section 1367(a) and asks to join a co-citizen pump operator under Rule 19 for the same rupture. That sentence says supplemental jurisdiction shall include claims that join additional parties.",
    "That sentence does not override section 1367(b), which withholds this co-citizen joinder on these facts.",
    [
     "The last sentence of section 1367(a) authorizes the joinder even when it defeats complete diversity.",
     "Rule 19 required parties are exempt from section 1367(b) because they are necessary to the rupture on these facts.",
     "The original diverse claim falls as soon as the owner cites section 1367(a) on these facts on this record.",
    ],
    "Section 1367(a) opens with an express exception for subsection (b). The last sentence brings additional parties inside supplemental jurisdiction when the rest of the statute allows it. In a diversity-only case, section 1367(b) withholds a plaintiff's claim against a non-diverse Rule 19 party. Citing the last sentence does not erase that limit, and the existing diverse claim stays.",
    [
     "Subsection (a) is subject to subsection (b). The last sentence does not repeal that limit.",
     "Necessity under Rule 19 does not displace section 1367(b).",
     "A failed joinder argument does not dismiss the claim that already has original jurisdiction.",
    ]));

  bank.push(one(80, 3,
    "A citizen of Japan, suing an Ohio furnace shop under alienage jurisdiction, amends to sue a Japanese chemist whom the shop impleaded for the same cracked lining. The case was filed in federal court at the outset. Counsel says section 1367(b) reaches removed cases and not this original filing.",
    "Original filing in federal court does not lift section 1367(b) from this alienage claim against the chemist.",
    [
     "Section 1367(b) applies to removed cases and not to actions filed initially in federal court on these facts.",
     "The chemist demand stays because the plaintiff and the chemist are both citizens of Japan on these facts.",
     "The furnace-shop claim is lost because the case began in federal court rather than in state court on these facts.",
    ],
    "Section 1367(b) turns on whether original jurisdiction is founded solely on section 1332, not on whether the case arrived by removal. Alienage jurisdiction is section 1332. The plaintiff's claim against the co-alien Rule 14 party is inconsistent with section 1332 and is withheld. The claim against the Ohio shop is not lost because the action was filed in federal court.",
    [
     "Removal is not a condition of section 1367(b).",
     "Shared foreign citizenship is the defect, not a reason the demand survives.",
     "An original federal filing does not destroy a proper alienage claim against the Ohio shop.",
    ]));

  bank.push(two(81, [0, 1],
    "A Maine cod fleet sues a Virginia net loft for $173,000 after a trawl parted. Diversity is the sole basis. The loft impleads a Maine chandlery for contribution on that parting. The fleet then demands the same loss from the chandlery.",
    [
     "Supplemental jurisdiction covers the loft's contribution demand against the chandlery on these facts.",
     "The fleet's demand against the chandlery is outside supplemental jurisdiction in this diversity case.",
     "Both demands fail because the chandlery is a Maine citizen, as is the cod fleet on these facts on this record.",
     "Both demands stay because the parted trawl is a single controversy in one federal case on these facts.",
     "The contribution demand has no jurisdiction until the loft pays the fleet a judgment on these facts.",
     "The fleet's demand stays because the loft's impleader opened the chandlery to the fleet on these facts.",
    ],
    [
     "The loft's contribution claim is a defending party's related impleader, and section 1367(b) does not withdraw it.",
     "The fleet's claim against a co-citizen Rule 14 party is the claim section 1367(b) and Kroger withhold.",
    ],
    [
     "The chandlery's citizenship defeats the fleet's claim, not the loft's contribution claim.",
     "One trawl can satisfy relatedness and still leave the fleet's claim outside section 1367(b).",
     "Contribution may be asserted before any payment to the fleet.",
     "The impleader does not give the fleet a claim against its co-citizen.",
    ]));

  bank.push(two(82, [2, 3],
    "A Vermont beeswax shop sues a Wisconsin wick mill for $131,000 from one bad shipment, and an Oregon shop joins for $14,200 on that shipment. In another filing, an Oregon miner and a Nevada miner sue an Oregon hauler for $200,000 apiece from one spill. Both filings are state law.",
    [
     "The Oregon beeswax demand may proceed under supplemental jurisdiction with the Vermont demand on these facts.",
     "The Oregon miner's presence defeats complete diversity in the hauler filing on these facts on this record.",
     "The Oregon beeswax demand fails because $14,200 sits below the diversity amount line on these facts.",
     "The hauler filing survives because each spill demand clears the amount line on these facts on this record.",
     "Both beeswax demands fail because the two shops shared a single shipment complaint on these facts on this record.",
     "Allapattah lets the Oregon miner sue the Oregon hauler alongside the Nevada miner on these facts on this record.",
    ],
    [
     "Allapattah allows this diverse shop's short related claim against the original wick mill.",
     "A non-diverse co-plaintiff contaminates the hauler action, and a large amount does not cure citizenship.",
    ],
    [
     "The short beeswax figure is a reason for supplemental jurisdiction, not a reason to dismiss.",
     "Clearing the amount line does not create complete diversity.",
     "Two diverse plaintiffs may share one shipment without losing the claim that qualifies.",
     "Allapattah does not allow a non-diverse plaintiff to ride along.",
    ]));

  bank.push(two(83, [4, 5],
    "A Virginia furnace company, sued by a Maine glass studio in a diversity case, impleads a Maine pigment mill for indemnity on one furnace crack. The mill sues the studio for loss from that crack. The studio then demands the crack loss from the mill.",
    [
     "Supplemental jurisdiction covers the mill's demand against the studio on these facts on this record.",
     "The studio's demand against the mill is outside supplemental jurisdiction on these facts on this record.",
     "Both demands fail because the studio and the mill are Maine citizens on these facts as the pleading now frames it.",
     "Both demands stay because the crack is one controversy and both were filed in the same case on these facts.",
     "The mill's demand fails because section 1367(b) closes every claim touching a third-party defendant.",
     "The studio's demand stays because the mill sued first and Kroger then drops out of the case on these facts.",
    ],
    [
     "A related claim by the third-party defendant against the plaintiff is not the section 1367(b) plaintiff bar.",
     "The studio's own claim against that co-citizen Rule 14 party is the claim the statute withholds.",
    ],
    [
     "Shared Maine citizenship does not defeat the mill's related demand against the studio.",
     "One crack does not authorize the studio's claim against its co-citizen.",
     "Section 1367(b) does not close claims asserted by the third-party defendant.",
     "The mill's claim does not license the studio's offensive demand. Kroger still applies to that demand.",
    ]));

  bank.push(two(84, [0, 2],
    "A federal patent claim is pending about one loom shuttle, and the patentee adds a related state demand against a co-citizen parts house. In a different case, diversity is the sole basis and a plaintiff adds a co-citizen parts house on a related state demand.",
    [
     "The patent case may include the related state demand against the co-citizen parts house on these facts.",
     "The diversity case may not include the related state demand against the co-citizen parts house on these facts.",
     "Both cases bar the state demand because a co-citizen parts house was added on these facts on this record.",
     "Both cases allow the state demand because the underlying product failure is one controversy on these facts.",
     "The patent claim fails in the first case because a co-citizen parts house is named on these facts on this record.",
     "Section 1367(b) governs both cases because each complaint includes a state-law demand on these facts.",
    ],
    [
     "Original jurisdiction in the patent case is not founded solely on diversity, so section 1367(b) does not apply.",
     "In the diversity-only case, section 1367(b) withholds the plaintiff's claim against the added co-citizen.",
    ],
    [
     "The co-citizen limit is not identical in a federal-question case and a diversity-only case.",
     "Relatedness is not enough to save the demand in the diversity-only case.",
     "A proper related state demand does not erase the patent claim.",
     "A state-law demand does not, by itself, make original jurisdiction rest solely on section 1332.",
    ]));

  bank.push(two(85, [1, 3],
    "A Pennsylvania type foundry's diversity case against a New York press includes a second negligence demand against that same press and a negligence demand against a Pennsylvania apprentice, both from one smashed tray of type.",
    [
     "The second demand against the New York press is not withdrawn by section 1367(b) on these facts on this record.",
     "The demand against the Pennsylvania apprentice is outside supplemental jurisdiction on these facts on this record.",
     "Both negligence demands fail because they were pleaded after the contract claim on these facts on this record.",
     "Both negligence demands stay because the smashed tray is one controversy on these facts on this record.",
     "The contract claim fails because a Pennsylvania apprentice was named beside the press on these facts.",
     "The apprentice demand is a pendent claim, so the apprentice's citizenship is irrelevant on these facts.",
    ],
    [
     "The second demand against the original diverse press is not a claim against an added party under section 1367(b).",
     "The apprentice is a new co-citizen, and the plaintiff's claim against that added party is what section 1367(b) withholds.",
    ],
    [
     "The order of the demands is not what sorts them.",
     "One smashed tray does not carry a non-diverse additional party in a diversity-only case.",
     "Naming the apprentice does not oust the diverse claim against the press.",
     "The apprentice is an additional party. This is a pendent-party problem, not a second claim against the press.",
    ]));

  bank.push(two(86, [0, 4],
    "An Ohio cooper's diverse $160,000 stave claim is pending against a Missouri mill. An Indiana co-owner joins under Rule 20 with a related $17,000 claim. In another diversity case, a Kentucky carver moves to intervene as a plaintiff under Rule 24 with a related $16,000 claim against a diverse tool vendor.",
    [
     "The Indiana co-owner's short related claim may proceed under supplemental jurisdiction on these facts.",
     "The Kentucky intervention as a plaintiff cannot use supplemental jurisdiction to cure the short demand.",
     "Both short demands fail because each figure sits below the diversity amount line on these facts on this record.",
     "Both short demands proceed because each claimant is diverse and the loss is related on these facts on this record.",
     "The Ohio stave claim falls because a short co-owner claim was joined on these facts as the pleading now frames it.",
     "Allapattah treats Rule 24 plaintiff-intervenors the same as Rule 20 co-plaintiffs on these facts on this record.",
    ],
    [
     "Allapattah allows a diverse Rule 20 co-plaintiff's short related claim against the original mill.",
     "Section 1367(b) withholds supplemental jurisdiction over a Rule 24 plaintiff-intervenor who misses the amount line.",
    ],
    [
     "The amount line is not a bar to this Rule 20 co-plaintiff.",
     "Diversity plus relatedness is not enough for the Rule 24 plaintiff-intervenor.",
     "The short co-owner claim does not contaminate the stave claim that meets the amount line.",
     "Allapattah distinguishes Rule 20 co-plaintiffs from Rule 24 plaintiff-intervenors.",
    ]));

  bank.push(two(87, [1, 5],
    "A New Hampshire granite pit properly sues a Florida drill crew for $198,000. Diversity is the sole basis. Months later the pit moves under Rule 20 to add a New Hampshire blaster on that same blast.",
    [
     "Supplemental jurisdiction does not cover the new demand against the New Hampshire blaster on these facts.",
     "The claim against the Florida drill crew remains after that joinder is refused on these facts on this record.",
     "The Florida claim falls because a later co-citizen would contaminate the pending case on these facts.",
     "The blaster demand stays because Rule 20 supplies the jurisdiction citizenship lacks on these facts.",
     "The blaster demand stays because the blast is already pending in federal court on these facts on this record.",
     "Section 1367(b) is silent about Rule 20, so the blaster demand is supplemental on these facts on this record.",
    ],
    [
     "Section 1367(b) withholds a plaintiff's claim against a non-diverse person made a party under Rule 20.",
     "Refusing that joinder leaves the original diverse claim in place.",
    ],
    [
     "A refused joinder does not pull the existing diverse claim out of court.",
     "Rule 20 does not override the citizenship limit.",
     "A pending blast does not carry every later defendant from that blast.",
     "The statute lists Rule 20. It is not silent about that joinder.",
    ]));

  bank.push(two(88, [2, 4],
    "A Wisconsin drawbridge authority amends, after a proper impleader, to sue a Wisconsin cable yard for the same snap that is the subject of its diverse claim against an Arizona motor shop. The amendment arises out of that snap.",
    [
     "Rule 14(a)(3) permits the authority to plead that same-transaction demand against the yard on these facts.",
     "Section 1367(b) still withholds supplemental jurisdiction over the demand in this diversity case on these facts.",
     "The pleading permission in Rule 14(a)(3) is a grant of subject-matter jurisdiction on these facts on this record.",
     "The demand stays because the snap is one occurrence and the motor shop chose the federal forum on these facts.",
     "The motor shop's indemnity demand fails because the authority filed the amendment on these facts on this record.",
     "Section 1367(b) is avoided because the authority met the same-transaction pleading test on these facts.",
    ],
    [
     "Rule 14(a)(3) lets a plaintiff plead a same-transaction claim against the third-party defendant.",
     "That permission is not jurisdiction. Shared Wisconsin citizenship brings the demand within section 1367(b).",
    ],
    [
     "A pleading rule is not a statute of subject-matter jurisdiction.",
     "The authority chose the federal forum. One snap does not cure the citizenship defect.",
     "The amendment's problem does not erase the motor shop's impleader.",
     "Meeting the transaction test explains the pleading, not the presence of jurisdiction.",
    ]));

  bank.push(two(89, [3, 5],
    "A Colorado map shop, in a proper diversity case against a Florida ink broker, faces a third-party complaint in which the broker seeks indemnity from a Florida plate maker for a ruined print run and also demands $8,900 on an unrelated canoe note.",
    [
     "Supplemental jurisdiction covers the indemnity demand arising from the ruined print run on these facts.",
     "The canoe-note demand is outside supplemental jurisdiction on these facts as the pleading now frames it.",
     "Both demands fail because the broker and the plate maker are Florida citizens on these facts on this record.",
     "Both demands stay because they appear in one third-party complaint on these facts as the pleading now frames it.",
     "The note demand stays because Rule 18 creates jurisdiction for every add-on to an impleader on these facts.",
     "The indemnity demand fails because the canoe note was pleaded beside it on these facts on this record.",
    ],
    [
     "The indemnity claim shares the print run, so section 1367(a) covers that defending party's impleader.",
     "The canoe note is a different controversy, and Rule 18 does not grant jurisdiction over it.",
    ],
    [
     "Shared Florida citizenship does not defeat the related indemnity claim, and it does not save the note.",
     "One pleading does not make unrelated demands one case or controversy.",
     "Rule 18 permits joinder of claims. It does not supply subject-matter jurisdiction.",
     "An unrelated add-on does not defeat the indemnity claim that section 1367(a) covers.",
    ]));

  bank.push(two(90, [0, 3],
    "An Alaska cannery, in a diversity case against an Ohio boiler firm, amends to seek $155,000 from an Idaho gauge maker and the same rupture from an Alaska weld shop. Both were impleaded for indemnity. The cannery is an Alaska citizen.",
    [
     "The gauge-maker demand rests on original diversity jurisdiction on these facts as the pleading now frames it.",
     "The weld-shop demand is outside supplemental jurisdiction on these facts as the pleading now frames it.",
     "Both demands fail because each target entered the case under Rule 14 on these facts as the pleading now frames it.",
     "Both demands stay because the boiler firm's impleader admitted them for the cannery on these facts on this record.",
     "The gauge-maker demand fails because the weld shop is an Alaska citizen on these facts on this record.",
     "The weld-shop demand stays because $155,000 was pleaded against the gauge maker on these facts on this record.",
    ],
    [
     "The cannery and the Idaho gauge maker are diverse, and $155,000 exceeds the amount line.",
     "The cannery and the Alaska weld shop are not diverse, so section 1367(b) withholds that Rule 14 claim.",
    ],
    [
     "A Rule 14 label does not defeat a claim that independently satisfies section 1332.",
     "The impleader does not authorize the cannery's claim against a co-citizen.",
     "The weld shop's citizenship does not pull down the separate gauge-maker claim.",
     "The gauge-maker amount does not cure the weld shop's shared citizenship.",
    ]));

  bank.push(two(91, [1, 2],
    "A Delaware orchardist's sibling, a Maryland citizen, asks to join as a Rule 19 plaintiff on a crop claim against a Maryland packer. In another diversity case, a Virginia co-owner, diverse from a Maryland packer, asks to join under Rule 19 for $130,000.",
    [
     "Supplemental jurisdiction does not extend to the Maryland sibling's proposed claim on these facts on this record.",
     "The Virginia co-owner's demand has its own diversity jurisdiction on these facts as the pleading now frames it.",
     "Both proposed plaintiffs are barred because section 1367(b) names every Rule 19 plaintiff on these facts.",
     "Both proposed plaintiffs join because Rule 19 ignores citizenship when the crop is shared on these facts.",
     "The Delaware orchardist's claim falls when the sibling asks to be joined on these facts on this record.",
     "The Virginia demand fails because a Rule 19 plaintiff is confined to supplemental jurisdiction on these facts.",
    ],
    [
     "The sibling and the packer share Maryland citizenship, so section 1367(b) withholds that proposed claim.",
     "The Virginia co-owner is diverse and $130,000 exceeds the amount line, so section 1332 supports the demand.",
    ],
    [
     "Section 1367(b) does not bar a Rule 19 plaintiff whose own claim satisfies section 1332.",
     "Rule 19 does not erase citizenship.",
     "A denied joinder does not dismiss the orchardist's diverse claim.",
     "A claim that meets section 1332 is not confined to the supplemental path.",
    ]));

  bank.push(two(92, [0, 5],
    "A park visitor sues the United States under the Federal Tort Claims Act and adds a state claim against a co-citizen trail guide for the same rockslide. In another case, diversity is the sole basis and a lodge owner adds a co-citizen guide on a related rockslide claim.",
    [
     "The visitor's guide demand may use supplemental jurisdiction on these facts as the pleading now frames it.",
     "The lodge owner's guide demand is outside supplemental jurisdiction on these facts as the pleading now frames it.",
     "Finley v. United States still bars the visitor's demand against the co-citizen guide on these facts.",
     "Both guide demands stay because each rockslide is one controversy on these facts as the pleading now frames it.",
     "Both guide demands fail because each guide shares the plaintiff's state on these facts on this record.",
     "The claim against the United States fails because the co-citizen guide is named on these facts on this record.",
    ],
    [
     "Federal Tort Claims Act jurisdiction is not founded solely on section 1332, and section 1367(a) includes the related guide.",
     "The lodge case is diversity-only, so section 1367(b) withholds the claim against the co-citizen guide.",
    ],
    [
     "Finley's result does not survive section 1367(a) for the visitor's related demand.",
     "One rockslide is not enough to save the lodge owner's diversity-only claim.",
     "Shared citizenship is decisive in the diversity case and is not a bar beside the federal-tort claim.",
     "The guide demand does not erase the claim against the United States.",
    ]));

  bank.push(two(93, [1, 4],
    "An Oregon chocolate maker, in a diversity case, is sued by an impleaded Oregon cocoa mill for the same scorched batch, and the maker answers with its own batch demand against the mill. The maker has filed no demand against a different impleaded co-citizen who has not sued the maker.",
    [
     "The maker's answering demand against the cocoa mill is within supplemental jurisdiction on these facts.",
     "A voluntary demand against a co-citizen who has not sued the maker would fall outside supplemental jurisdiction.",
     "Kroger bars the answering demand because the maker and the mill share Oregon citizenship on these facts.",
     "The mill's demand against the maker fails because those two are Oregon citizens on these facts on this record.",
     "The answering demand and a voluntary demand against a silent co-citizen are equally within supplemental jurisdiction.",
     "The answering demand fails because section 1367(b) lists every claim aimed at a Rule 14 party on these facts.",
    ],
    [
     "Once the mill sues, the maker's mirror demand is a compulsory counterclaim and is not Kroger's voluntary claim.",
     "A voluntary claim against a non-diverse third-party defendant who has not sued the plaintiff is what section 1367(b) withholds.",
    ],
    [
     "Kroger does not bar this responsive counterclaim.",
     "The mill's related claim against the maker is also outside the plaintiff-against-added-party bar.",
     "The two postures are different. The voluntary claim stays outside supplemental jurisdiction.",
     "The answering demand is a Rule 13(a) counterclaim, not the offensive claim the statute targets.",
    ]));

  bank.push(two(94, [2, 5],
    "An Ohio library amends to sue a paper supplier who was impleaded in its diversity case against a New York conservator. The supplier, first described as a New York citizen, is an Ohio citizen.",
    [
     "The library's demand against the supplier fails once that Ohio citizenship is known on these facts on this record.",
     "The conservator's indemnity demand remains within supplemental jurisdiction on these facts on this record.",
     "Jurisdiction locked in when the supplier was described as a New York citizen on these facts on this record.",
     "The conservator's indemnity demand is void because the citizenship was misdescribed on these facts on this record.",
     "The library's demand stays because the repair bill clears the amount line on these facts on this record.",
     "Both the library's demand and the indemnity demand fall together on these facts as the pleading now frames it.",
    ],
    [
     "Actual citizenship controls, and section 1367(b) withholds the library's claim against a co-citizen Rule 14 party.",
     "The conservator's impleader does not need diversity from the supplier.",
    ],
    [
     "A mistaken description does not create subject-matter jurisdiction.",
     "The misdescription does not void an impleader that never depended on diversity.",
     "The amount line does not cure shared Ohio citizenship.",
     "The two demands are not jurisdictionally tied together.",
    ]));

  bank.push(two(95, [3, 4],
    "A Kentucky bourbon house's diversity case includes the still maker's indemnity impleader, which turns on a novel state question the state high court has not decided. The house also amends to sue a co-citizen barrel shop. No novel question is presented on that amendment.",
    [
     "The court has supplemental power over the indemnity impleader and may decline it as a novel state question.",
     "The house's demand against the barrel shop is outside the court's power under section 1367(b) on these facts.",
     "Both demands are outside the court's power because each one is pleaded under state law on these facts.",
     "The court is forbidden to decline the indemnity impleader once section 1367(a) is satisfied on these facts.",
     "The barrel-shop demand stays because the court may keep any related demand as a matter of discretion.",
     "The indemnity impleader fails because the barrel shop shares the house's citizenship on these facts.",
    ],
    [
     "Section 1367(c)(1) permits a decline of a novel state question even though the defending party's impleader is within supplemental jurisdiction.",
     "The house's claim against a non-diverse Rule 14 party is withdrawn by section 1367(b). That is an absence of power, not a discretionary decline.",
    ],
    [
     "State-law character does not, by itself, remove power over a defending party's related impleader.",
     "Section 1367(c) permits a decline. It does not forbid one.",
     "Discretion under section 1367(c) does not create power over a claim section 1367(b) excludes.",
     "The barrel shop's citizenship defeats the house's claim, not the still maker's impleader.",
    ]));

  bank.push(two(96, [0, 1],
    "Hop growers file a diversity class outside the Class Action Fairness Act. The named Idaho grower's claim against a Utah press is $96,200. Related claims of absent growers from that same harvest are about $3,100. A second proposed named grower is a Utah citizen.",
    [
     "The absent growers' smaller related claims may proceed under supplemental jurisdiction if the named parties are diverse.",
     "Naming the Utah grower as a class representative would defeat complete diversity on these facts on this record.",
     "Each absent grower has to present a claim above the ordinary diversity amount line on these facts on this record.",
     "The class needs claims totaling five million dollars because every class uses that figure on these facts.",
     "A short absent claim contaminates the named Idaho grower's harvest claim on these facts on this record.",
     "Citizenship of an absent grower is tested the same way as citizenship of a named representative on these facts.",
    ],
    [
     "Allapattah allows related class claims that miss the amount line when a named claim meets it and named parties are diverse.",
     "Ordinary diversity looks at named representatives. A named plaintiff who shares the defendant's state defeats that diversity.",
    ],
    [
     "Member-by-member amounts are not required after Allapattah.",
     "This class does not invoke the five-million-dollar statute.",
     "A short related class claim does not contaminate the named claim that meets the amount line.",
     "Absent growers are not added to the citizenship test the way a named representative is.",
    ]));

  bank.push(two(97, [4, 5],
    "A taxidermy studio's state-law invoice for $41,200 is the whole original claim between diverse citizens, and the defendant impleads a co-citizen for $12,000. In a different diversity case the original claim is $155,000 and the impleader is $12,000 against a co-citizen.",
    [
     "The $41,200 case has no original jurisdiction, so the indemnity demand has nothing to supplement on these facts.",
     "The $155,000 case can support supplemental jurisdiction over the related $12,000 indemnity demand on these facts.",
     "Both indemnity demands fail because each impleaded vendor shares the defendant's state on these facts.",
     "Both indemnity demands fail because $12,000 sits below the diversity amount line on these facts on this record.",
     "The $41,200 invoice becomes proper because an indemnity demand was filed beside it on these facts on this record.",
     "The $155,000 claim fails because the indemnity vendor is a co-citizen of the defendant on these facts.",
    ],
    [
     "Section 1367(a) needs an action that already has original jurisdiction. The short invoice does not supply it.",
     "A diverse claim above the amount line is original jurisdiction, and a defending party's related impleader may supplement it.",
    ],
    [
     "Shared citizenship does not defeat an impleader when an original claim exists, and it cannot create one when no original claim exists.",
     "The $12,000 figure does not defeat a proper supplemental impleader, and it does not rescue a case with no anchor.",
     "The third-party filing does not lend jurisdiction to the short invoice.",
     "The defendant's co-citizen vendor does not oust a diverse claim that meets the amount line.",
    ]));

  bank.push(two(98, [0, 2],
    "A Mississippi catfish farm's original complaint names a Tennessee ice plant and a Mississippi skimmer for one spoiled haul. The skimmer is dispensable. The farm is diverse from the ice plant, and that demand exceeds the amount line.",
    [
     "As pleaded, complete diversity is missing because the skimmer shares the farm's state on these facts.",
     "Dropping the dispensable skimmer can leave the ice-plant claim in federal court on these facts on this record.",
     "Supplemental jurisdiction keeps the skimmer because the spoiled haul is one controversy on these facts.",
     "The ice-plant claim is lost for good once the skimmer appears in the original complaint on these facts.",
     "The court may keep both defendants because the ice-plant demand clears the amount line on these facts.",
     "Rule 21 forbids dropping a party whose presence defeats diversity on these facts as the pleading now frames it.",
    ],
    [
     "The non-diverse skimmer in the original complaint destroys complete diversity, and supplemental jurisdiction does not keep that skimmer.",
     "Rule 21 allows a dispensable non-diverse party to be dropped so the diverse claim can proceed. That cure is not supplemental jurisdiction.",
    ],
    [
     "Relatedness does not let the skimmer stay.",
     "A dispensable non-diverse party can be dropped. The filing is not beyond repair.",
     "The amount line does not authorize keeping the skimmer.",
     "Rule 21 is a route for dropping a misjoined party. It does not forbid that drop.",
    ]));

  bank.push(two(99, [1, 3],
    "A federal odometer claim is pending about one rolled-back sale, and the buyer adds a related state claim against a co-citizen mechanic from that sale. The same complaint also demands rent on the buyer's apartment, a lease that shares no facts with the sale.",
    [
     "The mechanic's related state demand may use supplemental jurisdiction on these facts on this record.",
     "The apartment-rent demand is outside supplemental jurisdiction on these facts as the pleading now frames it.",
     "Both state demands stay because section 1367(b) does not apply in a federal-question case on these facts.",
     "Both state demands fail because the mechanic and the buyer share a state on these facts on this record.",
     "The odometer claim fails because a co-citizen mechanic is named on these facts as the pleading now frames it.",
     "The rent demand stays because it is pleaded in the same complaint as the odometer claim on these facts.",
    ],
    [
     "The odometer claim is a federal question, so section 1367(b) does not bar the related mechanic demand.",
     "Section 1367(a) still requires one case or controversy. The apartment lease does not share the sale.",
    ],
    [
     "Inapplicability of section 1367(b) does not carry an unrelated demand.",
     "Shared citizenship does not bar the related mechanic demand in this federal-question case, and it does not save the lease.",
     "The mechanic's presence does not erase the federal claim.",
     "A shared complaint is not the common-nucleus test.",
    ]));

  bank.push(two(100, [2, 5],
    "A Wisconsin shiitake grower sues an Illinois log broker for $91,600, and an Iowa grower joins for exactly $75,000, both on one molded lot. The broker has impleaded a Wisconsin sawyer, and the Wisconsin grower also demands that lot from the sawyer. Each grower is diverse from the broker. The sawyer is a Wisconsin citizen.",
    [
     "The Iowa grower's demand against the broker may proceed under supplemental jurisdiction on these facts.",
     "The Wisconsin grower's demand against the sawyer is outside supplemental jurisdiction on these facts.",
     "A demand of exactly $75,000 has original jurisdiction and needs no supplemental path on these facts.",
     "The sawyer demand stays because the molded lot is one controversy on these facts as the pleading now frames it.",
     "The Wisconsin claim against the broker falls because the Iowa demand sits on the amount line on these facts.",
     "Allapattah authorizes the Wisconsin grower's demand against the co-citizen sawyer on these facts on this record.",
    ],
    [
     "Exactly $75,000 does not meet section 1332, but Allapattah allows this diverse co-plaintiff's related claim against the original broker.",
     "The Wisconsin grower and the Wisconsin sawyer are co-citizens. Section 1367(b) withholds the plaintiff's claim against that Rule 14 party.",
    ],
    [
     "Exact equality with $75,000 is short of the amount line.",
     "One lot does not give the Wisconsin grower a claim against a non-diverse sawyer.",
     "The Iowa demand does not contaminate the Wisconsin claim that exceeds the line.",
     "Allapattah does not authorize a plaintiff's claim against a non-diverse third-party defendant.",
    ]));

  window.BF_BANKS = window.BF_BANKS || {};
  window.BF_BANKS.civpro = window.BF_BANKS.civpro || {};
  window.BF_BANKS.civpro[17] = bank;
})();
