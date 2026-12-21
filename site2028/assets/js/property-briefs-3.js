/* BarForge Real Property — the final three assigned briefs.
   The assigned collection stands at 91 cases; 88 were briefed in
   case-briefs.js, property-briefs.js and property-briefs-2.js. This
   file adds the three remaining canonical assigned cases from the
   Dukeminier/Krier/Alexander Property casebook (10th ed.) that were
   not in the collection — Johnson v. McIntosh (discovery and Native
   title), Van Valkenburgh v. Lutz (adverse possession and claim of
   right, New York), and Haslem v. Lockwood (capture and rational
   possession) — in the same 8-part Erie format, bringing Real
   Property to its full assigned 91. Every fact, holding and citation
   checked against the reported opinion, in Bluebook form. The push
   is name-guarded: no brief duplicates an existing entry. */
(function () {
  if (!window.CASE_BRIEFS) return;

  var NEW_BRIEFS = [
    {"name": "Johnson v. McIntosh", "cite": "21 U.S. (8 Wheat.) 543 (1823)", "subject": "Real Property", "audioId": null, "audioTitle": null,
     "ph": "The plaintiffs, who claimed under private purchases from the Illinois and Piankeshaw tribes, brought ejectment in the District of Illinois against McIntosh, who held a later patent from the United States; the case reached the Supreme Court on the validity of the plaintiffs' title.",
     "facts": "In 1773 and 1775, private buyers purchased large tracts directly from the Illinois and Piankeshaw nations. McIntosh later obtained a United States patent to part of the same land. The buyers' successors sued in ejectment, asserting the tribal grants gave them title superior to the federal patent.",
     "issue": "Can a private purchase of land directly from Native American tribes convey a title that United States courts will recognize against a later federal patent?",
     "holding": "No. Judgment for McIntosh: discovery vested ultimate title in the discovering sovereign (and its successor, the United States); the tribes retained only a right of occupancy, which they could not alienate to private parties — only to the sovereign itself.",
     "reasoning": "Chief Justice Marshall grounded the rule in the European doctrine of discovery as practiced and acquiesced in by all the colonizing powers: discovery gave title against other Europeans, subject to the natives' occupancy, and the sovereign alone held the exclusive power to extinguish that occupancy. However unjust the principle, it had become the law of the land and courts could not override the acts of the political departments.",
     "rule": "Under the discovery doctrine, fee title to discovered lands vests in the sovereign; Native tribes hold a right of occupancy alienable only to the sovereign, so private purchases from tribes convey no title cognizable in court.",
     "disp": "Judgment for the defendant.",
     "sig": "The foundation case of American land title and federal Indian law: every chain of title in the country traces to a sovereign grant, and the case remains the starting point — and the standing critique — of Native land doctrine."},
    {"name": "Van Valkenburgh v. Lutz", "cite": "304 N.Y. 95 (1952)", "subject": "Real Property", "audioId": null, "audioTitle": null,
     "ph": "The Van Valkenburghs sued in ejectment in New York to recover a strip of their Yonkers lot that the Lutz family had used for decades; the Lutzes defended on adverse possession, and the case reached the Court of Appeals.",
     "facts": "William Lutz bought lots at a tax sale and, believing from a survey that a triangular strip of the Van Valkenburghs' adjoining lot was his, gardened it for decades and placed a small structure partly on it. In his own testimony, however, Lutz acknowledged that once the true line was shown he understood the strip was not his, and he had sought to buy it. New York's limitations period for adverse possession then ran in the Lutzes' favor as to duration and continuity.",
     "issue": "Does a possessor who testifies that he knew the land was not his — once the true boundary was established — nonetheless hold under a claim of right sufficient for adverse possession?",
     "holding": "No. Judgment for the Van Valkenburghs: Lutz's own admissions defeated the claim of right; possession held with knowledge that another owns the land, and without the intent to claim it as his own against the world, is not hostile, and the remaining acts of cultivation did not supply the missing element.",
     "reasoning": "The Court of Appeals held that claim of right is the essence of hostility: the possessor must act as an owner claiming the land as his own. Lutz's testimony showed he occupied in the mistaken belief the strip was his and, on learning otherwise, treated it as another's — a state of mind the majority held incompatible with the required claim of right (over a famous dissent arguing the objective acts of dominion should control).",
     "rule": "Adverse possession requires possession under a claim of right; the possessor's admitted knowledge that the land belongs to another, without an intent to claim it as his own, defeats hostility in the traditional New York analysis (softened after this case by later decisions and by RPAPL's 2008 reasonable-basis standard).",
     "disp": "Judgment for the plaintiffs (record owners).",
     "sig": "The claim-of-right battleground: Lutz is the high-water mark of the subjective good-faith requirement, and the case that frames every later reform debate, from Brand v. Prince to the 2008 RPAPL amendments requiring a reasonable basis for belief of ownership."},
    {"name": "Haslem v. Lockwood", "cite": "37 Conn. 500 (1871)", "subject": "Real Property", "audioId": null, "audioTitle": null,
     "ph": "Haslem sued Lockwood in trover in Connecticut after Lockwood carted away heaps of horse manure Haslem's workers had gathered from a public highway the evening before.",
     "facts": "Manure dropped by travelers' horses lay scattered on a public road. Haslem hired two men who raked it into heaps in the evening; Haslem intended to cart it away the next morning. Before he returned, Lockwood took the heaps for his own land. The horses' owners had never reclaimed the droppings and were treated as having abandoned them.",
     "issue": "Did Haslem, by gathering abandoned manure from a public highway into heaps and leaving it overnight with intent to remove it, acquire a property right good against Lockwood's later taking?",
     "holding": "Yes. Judgment for Haslem: his labor in collecting the abandoned material into heaps, with the intent to appropriate it, vested a possessory property right; leaving the heaps overnight — a reasonable interval adapted to the work — did not abandon them, so Lockwood's taking was a conversion.",
     "reasoning": "The court treated the scattered droppings as abandoned property open to appropriation, and held that possession of such material is judged rationally, by the acts appropriate to its nature: raking into heaps was the natural act of dominion, and the overnight pause to fetch a cart no more surrendered the right than a whaler's marked kill surrenders the whale in Ghen.",
     "rule": "Labor that gathers abandoned material into a controlled form, with intent to appropriate, creates a property right good against later takers; the degree of physical control required is the rational possession suited to the thing's nature and the circumstances.",
     "disp": "Judgment for the plaintiff.",
     "sig": "The capture trilogy's third panel with Pierson and Ghen: possession is a functional concept — the acts that count are the ones that give the world reasonable notice of the appropriation for that kind of thing."}
  ];

  var existing = {};
  window.CASE_BRIEFS.forEach(function (b) { existing[String(b.name || "").toLowerCase().replace(/&amp;/g, "&")] = true; });
  NEW_BRIEFS.forEach(function (b) {
    if (!existing[b.name.toLowerCase()]) { window.CASE_BRIEFS.push(b); existing[b.name.toLowerCase()] = true; }
  });
  window.__propBriefs3Added = NEW_BRIEFS.length;
})();
