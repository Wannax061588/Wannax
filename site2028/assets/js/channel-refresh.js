/* BarForge channel refresh — 2026-11-19 channel lists (additive only).
   Sources: ~/workspace/owlorder_videos_new.txt (363 @OwlOrder videos;
   66 new since the 297-video list) and
   ~/workspace/owlorder_casefiles_videos_new.txt (436 @OwlOrderCaseFiles
   videos; 70 new since the 366-video list).

   LECTURES (66 new). Each new lecture was matched BY SUBSTANCE: the
   chapter's own lecture materials (chapter title, summary, Resources
   doctrine) were read first, and the lecture was placed ONLY on the
   chapter whose doctrine its stated subject teaches. No main lecture
   (videoId or created localVideo) is touched, replaced, or removed —
   every new lecture is appended to the chapter's Additional Lectures
   (extraVideos), which the Lectures tab renders in the one-player
   button layout (Main Lecture / Additional Lecture 1 / 2 / ...).
   Placements:
   - Constitutional Law Lectures 1-27 + Additional Lectures 1-18 (45):
     the channel's second Constitutional Law series. Each lecture goes
     to the deep-dive chapter for its doctrine (e.g. Lecture 11
     Incorporation and State Action -> ch. 9; Lecture 24 Free Exercise
     -> ch. 13; Lecture 17 Voting Rights -> ch. 17 as an additional
     lecture under that chapter's created main lecture). Survey and
     review lectures (Lectures 25-26, Additional 18) go to ch. 20, the
     Final Synthesis chapter. Ch. 14 (Second Amendment) receives none:
     no new lecture teaches its doctrine.
   - Business Associations Lectures 8-26 (19): the corporate sequence.
     Each goes to its doctrine chapter (Proxy Regulation -> ch. 9;
     Duty of Care / Self-Dealing -> ch. 4; Rule 10b-5 / Insider Trading
     / Section 16(b) -> ch. 14; Takeovers / Takeover Defenses -> ch. 13
     as additionals under the created main lecture; Distributions ->
     ch. 10 and Appraisal -> ch. 11 likewise). No new lecture teaches
     agency, partnership, LLC, dissolution, inspection, or benefit-
     corporation doctrine, so chs. 1, 2, 6, 7, 8, 15, 16, 17, 19
     receive none.
   - Criminal Law Additional Lectures 1-2 (2): both teach the
     foundations of criminal liability (actus reus / mens rea), the
     doctrine of ch. 1, and are placed there.

   CASE AUDIO (70 new). Each new @OwlOrderCaseFiles audio was matched
   by case name to the case's brief in the app:
   - 29 audios belong to cases whose 8-part briefs already exist in
     the collection (several under fuller captions, e.g. Tinker v.
     Des Moines Independent Community School District); only the
     audio link (audioId / audioTitle) is set, and only where the
     brief had none. Chapter case briefs naming the same case are
     linked the same way.
   - 41 audios belong to cases with no brief in the app. A full
     8-part Erie-format brief (Facts, Procedural History, Issue,
     Holding, Reasoning, Rule of Law, Disposition, Significance) was
     built for each from the reported opinion, in Bluebook citation
     form, carrying its Case Files audio link. Citations for the
     recent and circuit cases were verified against the opinions
     (e.g. Trump v. Slaughter, 609 U.S. 422 (2026); United States v.
     Feliz, 794 F.3d 123 (1st Cir. 2015); United States v. Gerhart,
     538 F.2d 807 (8th Cir. 1976)).
   Nothing already in the app is changed or removed. */
(function () {
  function findSubject(id) {
    for (var i = 0; i < SUBJECTS_DATA.length; i++) {
      if (SUBJECTS_DATA[i].id === id) return SUBJECTS_DATA[i];
    }
    return null;
  }
  function findChapter(sid, num) {
    var subj = findSubject(sid);
    if (!subj) return null;
    for (var i = 0; i < subj.chapters.length; i++) {
      if (subj.chapters[i].num === num) return subj.chapters[i];
    }
    return null;
  }

  /* ================= NEW LECTURES -> ADDITIONAL LECTURES ================= */
  var LECTURE_EXTRAS = {
    "conlaw": {
      "1": [
        { id: "N0Y7njlPqHs", title: "Introduction to Constitutional Law (@OwlOrder)" },
        { id: "npry0CF9wiE", title: "The Master Blueprint (@OwlOrder)" },
        { id: "f4PdBmHNaCM", title: "Decoding the Constitution (@OwlOrder)" }
      ],
      "2": [
        { id: "AY7x_PoOmMs", title: "Sovereign Immunity and the Tenth Amendment (@OwlOrder)" }
      ],
      "3": [
        { id: "E2jUP145XHY", title: "State Taxation of Interstate Commerce (@OwlOrder)" },
        { id: "weXVy38qllw", title: "The Dormant Commerce Clause (@OwlOrder)" }
      ],
      "4": [
        { id: "2VENPCrp7sE", title: "Equal Protection and the Tiers of Scrutiny (@OwlOrder)" },
        { id: "icWXTjOlNZ0", title: "Decoding Equal Protection (@OwlOrder)" }
      ],
      "5": [
        { id: "mq-L9tOUOp8", title: "Economic Liberties and the Lochner Era (@OwlOrder)" },
        { id: "isQ9NHbIarY", title: "Fundamental Rights and Unwritten Liberties (@OwlOrder)" },
        { id: "93moD7U2ik0", title: "The Evolution of Due Process (@OwlOrder)" }
      ],
      "6": [
        { id: "k5Va-3AZe68", title: "The Architecture of Power (@OwlOrder)" },
        { id: "tAb6H8NBwTk", title: "Separation of Powers (@OwlOrder)" }
      ],
      "7": [
        { id: "0Hto3m-sRCQ", title: "Sovereign Immunity and the Eleventh Amendment (@OwlOrder)" },
        { id: "krr05_suLCc", title: "Preemption of State Law (@OwlOrder)" }
      ],
      "8": [
        { id: "0uLvqL3VPGM", title: "The Commerce Clause and Federal Power (@OwlOrder)" },
        { id: "gEAqRW6gzYc", title: "McCulloch and the Commerce Clause (@OwlOrder)" }
      ],
      "9": [
        { id: "W_EjM4XKfvI", title: "Abrogating Sovereign Immunity (@OwlOrder)" },
        { id: "lucU73DbxvA", title: "Incorporation and the State Action Doctrine (@OwlOrder)" },
        { id: "_LyIa9loNFQ", title: "Decoding the Constitution: State Action and Scrutiny (@OwlOrder)" },
        { id: "8B-u7NQ54Bo", title: "State Action and Civil Rights Enforcement (@OwlOrder)" }
      ],
      "10": [
        { id: "t3njxCFgXVY", title: "The 14th Amendment and Rational Basis Review (@OwlOrder)" },
        { id: "RL4xvkm9wlQ", title: "Equal Protection in Action (@OwlOrder)" }
      ],
      "11": [
        { id: "vQEB8EsUrIU", title: "Free Speech: Content-Based and Content-Neutral Laws (@OwlOrder)" },
        { id: "2XHnA11Hoog", title: "Free Speech Limits: Incitement and Fighting Words (@OwlOrder)" },
        { id: "XoNXWP6pFvY", title: "Expressive Conduct and Symbolic Speech (@OwlOrder)" },
        { id: "_WAwSTjf2Fw", title: "The First Amendment Explained (@OwlOrder)" },
        { id: "c_1Qraa1Rq0", title: "Content-Based Speech Restrictions (@OwlOrder)" },
        { id: "HqqsirKS0jE", title: "Defamation, False Speech, and Obscenity (@OwlOrder)" }
      ],
      "12": [
        { id: "yVMh9aXipIo", title: "Public Forums and Prior Restraint (@OwlOrder)" },
        { id: "wTJI6Zn3hJQ", title: "Press Freedom and the Shield for Sources (@OwlOrder)" },
        { id: "HkA8xIsPkZU", title: "Compelled Speech and Public Employees (@OwlOrder)" }
      ],
      "13": [
        { id: "S5OmuAa6tQU", title: "Religion and the First Amendment (@OwlOrder)" },
        { id: "qWJ88gQcGxc", title: "Free Exercise: Sherbert, Smith, and RFRA (@OwlOrder)" },
        { id: "sfS3cIPcDCg", title: "The Shifting Wall: Religion Clauses (@OwlOrder)" }
      ],
      "15": [
        { id: "PnVcG1_n4xo", title: "Takings and the Contract Clause (@OwlOrder)" }
      ],
      "16": [
        { id: "tP9fkHZmUL0", title: "Procedural Due Process and Substantive Due Process (@OwlOrder)" }
      ],
      "17": [
        { id: "tk5wcpI8bD4", title: "Voting Rights and One Person, One Vote (@OwlOrder)" }
      ],
      "18": [
        { id: "5gE80JElbhw", title: "Executive Power and the Presidency (@OwlOrder)" }
      ],
      "19": [
        { id: "2OyrjpmdZ3M", title: "Judicial Review and Justiciability (@OwlOrder)" },
        { id: "ICDUPBAKc-I", title: "Ripeness, Mootness, and Political Questions (@OwlOrder)" },
        { id: "ouJzckDom0Y", title: "Standing, Ripeness, and Mootness (@OwlOrder)" }
      ],
      "20": [
        { id: "WjgIcrhWvhA", title: "The Constitution's Blueprint (@OwlOrder)" },
        { id: "u_2Ie0TgQuk", title: "Constitutional Law in Review: Structure and Rights (@OwlOrder)" },
        { id: "vtcZJBHdL8U", title: "The Architecture of Constitutional Law (@OwlOrder)" }
      ]
    },
    "busassoc": {
      "3": [
        { id: "X_My1wWynwA", title: "Limited Liability (@OwlOrder)" },
        { id: "o_KB6zJ-HFo", title: "Piercing the Corporate Veil (@OwlOrder)" }
      ],
      "4": [
        { id: "7KRlv8RK-I0", title: "Fiduciary Duties (@OwlOrder)" },
        { id: "KFbeWdUyzh4", title: "Duty of Care and the Business Judgment Rule (@OwlOrder)" },
        { id: "MvFzYCsvQOQ", title: "Self-Dealing (@OwlOrder)" },
        { id: "Zpus25DJ6L0", title: "Corporate Liability and Duties (@OwlOrder)" }
      ],
      "5": [
        { id: "cbAgZi76W4A", title: "Close Corporation Planning (@OwlOrder)" },
        { id: "UjcDwLMR_Fg", title: "Close Corporation Oppression (@OwlOrder)" }
      ],
      "9": [
        { id: "bs8_rhrRrBs", title: "Proxy Regulation and Fraud (@OwlOrder)" },
        { id: "c0CD17l0Mtk", title: "Corporate Share Mechanics (@OwlOrder)" }
      ],
      "10": [
        { id: "TCDePxtHKYs", title: "Corporate Distributions (@OwlOrder)" }
      ],
      "11": [
        { id: "BN1BnKfz_6c", title: "Appraisal Rights (@OwlOrder)" }
      ],
      "12": [
        { id: "ay51I4ObBDU", title: "Shareholder Litigation: Direct and Derivative Suits (@OwlOrder)" }
      ],
      "13": [
        { id: "9FZZUWxRvnc", title: "Corporate Takeovers (@OwlOrder)" },
        { id: "C_oPUsDwjXg", title: "Takeover Defenses (@OwlOrder)" }
      ],
      "14": [
        { id: "rlMVS--ul8s", title: "Securities Fraud and Rule 10b-5 (@OwlOrder)" },
        { id: "YQSmoNDa-Vo", title: "Insider Trading (@OwlOrder)" },
        { id: "eTCPa4WKzPs", title: "Section 16(b) and Short-Swing Profits (@OwlOrder)" }
      ],
      "18": [
        { id: "aFb7XbTIi0k", title: "Corporate Law in Review (@OwlOrder)" }
      ]
    },
    "crim": {
      "1": [
        { id: "DJcXdmbr1ls", title: "The Blueprint of a Crime (@OwlOrder)" },
        { id: "JsTfEjq64UY", title: "Foundations of Criminal Law (@OwlOrder)" }
      ]
    }
  };
  Object.keys(LECTURE_EXTRAS).forEach(function (sid) {
    Object.keys(LECTURE_EXTRAS[sid]).forEach(function (num) {
      var ch = findChapter(sid, parseInt(num, 10));
      if (!ch) return;
      var seen = {};
      if (ch.videoId) seen[ch.videoId] = true;
      var extras = (ch.extraVideos || []).slice();
      extras.forEach(function (v) { seen[v.id] = true; });
      LECTURE_EXTRAS[sid][num].forEach(function (v) {
        if (seen[v.id]) return;
        seen[v.id] = true;
        extras.push({ id: v.id, title: v.title });
      });
      if (extras.length) ch.extraVideos = extras;
    });
  });

  /* ================= NEW 8-PART BRIEFS (cases with no brief yet) ========== */
  var NEW_BRIEFS = [
    {
      "name": "United States v. Gerhart",
      "cite": "538 F.2d 807 (8th Cir. 1976)",
      "subject": "Evidence",
      "audioId": "tCtKgX-k7Bw",
      "audioTitle": "United States v. Gerhart: Photocopied Forgeries",
      "ph": "Gerhart was convicted in federal court of making a false statement on a bank loan application, 18 U.S.C. § 1014. At trial the government proved the false statement through a photocopy of a photocopy of the settlement checks, over his best-evidence objection. He appealed to the Eighth Circuit.",
      "facts": "Applying for a loan at the First National Bank of Colfax, Iowa, Gerhart claimed he was owed a $50,000 receivable. The real settlement paid $45,079.86, by checks of $40,247.46 and $4,822.40. A photocopy of the small check was altered to read $54,822.40. The bank made its own photocopy before returning the first photocopy to the state agent, who then lost the originals. Witnesses testified the bank's copy accurately reflected what had been presented.",
      "issue": "Whether a photocopy of a photocopy is admissible to prove the contents of a document when the originals were lost without bad faith by the proponent.",
      "holding": "Yes. The admission was proper and the conviction was affirmed.",
      "reasoning": "Under the duplicate and lost-original rules (now Federal Rules of Evidence 1003 and 1004), a duplicate is admissible to the same extent as an original unless a genuine question is raised about the original's authenticity or admission would be unfair. The originals here were lost, not destroyed in bad faith, and testimony established that the copy reliably reflected the original, so secondary evidence of the contents was proper.",
      "rule": "A duplicate — even a copy of a copy — is admissible unless authenticity is genuinely disputed or admission would be unfair; when an original is lost without the proponent's bad faith, other evidence of its contents is admissible.",
      "disp": "Affirmed.",
      "sig": "A standard teaching case for the best-evidence rule's duplicate and lost-original doctrines, Rules 1003 and 1004.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Frazier",
      "cite": "387 F.3d 1244 (11th Cir. 2004) (en banc)",
      "subject": "Evidence",
      "audioId": "VP0oU4fyv9M",
      "audioTitle": "United States v. Frazier: The Gatekeeper",
      "ph": "Frazier was convicted of kidnapping, 18 U.S.C. § 1201(a)(1). He appealed the district court's expert-testimony rulings, and the Eleventh Circuit reheard the case en banc to settle the circuit's Rule 702 standards.",
      "facts": "The district court limited the testimony of the defense's forensic investigator while admitting two government investigators, Lanning and Onorato, who testified from their training, experience, and case data about the crime. Frazier argued the court applied the wrong standards to both sides' experts.",
      "issue": "What must a trial court decide before admitting expert testimony under Federal Rule of Evidence 702, and how deferentially are those decisions reviewed?",
      "holding": "The rulings were within the district court's discretion; the conviction was affirmed.",
      "reasoning": "Rule 702 imposes three distinct requirements: the expert must be qualified, the methodology must be reliable, and the testimony must help the trier of fact. Experience-based testimony can satisfy reliability, the court has wide latitude in how it conducts the gatekeeping inquiry, and its rulings are reviewed for abuse of discretion — a manifestly erroneous standard — or for plain error when no objection was made.",
      "rule": "Expert testimony under Rule 702 requires (1) a qualified expert, (2) reliable methodology, and (3) helpfulness to the trier of fact; gatekeeping decisions are reviewed for abuse of discretion.",
      "disp": "Affirmed.",
      "sig": "The Eleventh Circuit's canonical statement of the Daubert gatekeeping framework, cited across the federal courts.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Duffy",
      "cite": "454 F.2d 809 (5th Cir. 1972)",
      "subject": "Evidence",
      "audioId": "ykBTcg331Vs",
      "audioTitle": "United States v. Duffy: The Shirt in the Trunk",
      "ph": "Duffy was convicted of transporting a stolen motor vehicle in interstate commerce, 18 U.S.C. § 2312. He appealed the admission of testimony describing a shirt found in the car, arguing it violated the best-evidence rule.",
      "facts": "Officers found suitcases in the trunk of the stolen car. Inside was a white shirt bearing the laundry mark D-U-F. Rather than offering the shirt itself, the government proved the mark through witness testimony, and Duffy objected that the shirt was the best evidence of its own markings.",
      "issue": "Does the best-evidence rule require production of a physical object itself when a witness testifies about a mark on it?",
      "holding": "No. The testimony was properly admitted and the conviction was affirmed.",
      "reasoning": "The best-evidence rule governs proof of the contents of a writing. A shirt is a chattel, not a writing, so testimony describing it does not trigger the rule; the defendant also had full opportunity to cross-examine, and any error would have been harmless.",
      "rule": "The best-evidence rule applies only when a party seeks to prove the terms or contents of a writing; testimony about physical objects is outside the rule.",
      "disp": "Affirmed.",
      "sig": "The classic illustration of the best-evidence rule's limited scope — it is a rule about writings, not about things.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Beechum",
      "cite": "582 F.2d 898 (5th Cir. 1978) (en banc)",
      "subject": "Evidence",
      "audioId": "Exe8Jsj5zGA",
      "audioTitle": "United States v. Beechum: Other Acts Evidence",
      "ph": "Beechum was convicted of possessing stolen mail matter. The trial court admitted evidence of other stolen credit cards found on him to prove intent and knowledge. Sitting en banc, the Fifth Circuit used the case to restate the circuit's rule for other-acts evidence.",
      "facts": "Beechum was arrested in possession of credit cards stolen from the mail and denied knowing they were stolen. The government offered evidence that he had possessed other stolen cards as well, arguing the pattern negated innocent possession and showed he knew the cards were stolen.",
      "issue": "Under what test is evidence of a defendant's other crimes or acts admissible under Federal Rule of Evidence 404(b)?",
      "holding": "The evidence was admissible under the two-step test the court announced, and the conviction was affirmed.",
      "reasoning": "First, the extrinsic act must be relevant to an issue other than the defendant's character — here, intent and knowledge, which Beechum placed in dispute. Second, its probative value must not be substantially outweighed by unfair prejudice under Rule 403, assessed in light of the government's need for the evidence and the similarity and proximity of the acts.",
      "rule": "Rule 404(b) evidence is admissible when (1) it is relevant to an issue other than character, and (2) it survives Rule 403 balancing — the Beechum two-step test.",
      "disp": "Affirmed.",
      "sig": "One of the foundational Rule 404(b) decisions; its framework shaped the Supreme Court's later approach in Huddleston v. United States.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Frady",
      "cite": "456 U.S. 152 (1982)",
      "subject": "Criminal Law",
      "audioId": "wlfMW7n5ncs",
      "audioTitle": "United States v. Frady: The Cost of Silence",
      "ph": "Frady, convicted of first-degree murder in the District of Columbia, never objected to the jury instruction on malice at trial and did not raise the point on direct appeal. Years later he attacked the instruction in a federal collateral proceeding under 28 U.S.C. § 2255.",
      "facts": "The trial judge instructed the jury on malice in terms Frady later claimed were unconstitutional. Because the claim was raised for the first time on collateral review, the question was what showing a prisoner must make to excuse a procedural default of that kind.",
      "issue": "What standard governs a procedurally defaulted claim raised for the first time on collateral review?",
      "holding": "The cause-and-prejudice standard applies, and Frady satisfied neither; relief was denied.",
      "reasoning": "Finality and comity require more than the plain-error showing used on direct appeal. A defaulted claim can be heard only if the prisoner shows cause for the default and actual prejudice from the alleged error, or that a fundamental miscarriage of justice — actual innocence — would otherwise result. Frady showed no cause, and the instruction, read as a whole, worked no prejudice.",
      "rule": "A claim procedurally defaulted at trial and on direct appeal may be raised on collateral review only on a showing of cause and actual prejudice, or actual innocence.",
      "disp": "Affirmed (denial of collateral relief).",
      "sig": "The Supreme Court's foundational procedural-default case, extending Wainwright v. Sykes to federal collateral attacks.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Feliz",
      "cite": "794 F.3d 123 (1st Cir. 2015)",
      "subject": "Criminal Law",
      "audioId": "_S4j4S0pCMA",
      "audioTitle": "United States v. Feliz: A Confession Under Threat",
      "ph": "Feliz, eighteen with no criminal record, was convicted of a federal firearm offense, 18 U.S.C. § 924(c), and cocaine-base distribution, 21 U.S.C. § 841, largely on two written confessions. A magistrate judge had recommended suppressing them as involuntary; the district court instead left voluntariness to the jury and excluded part of the defense coercion testimony as hearsay.",
      "facts": "Feliz testified that agents threatened to deport his mother and place his siblings in state custody unless he confessed. The district court treated the truth of the threats as a jury question and kept the jury from hearing some of the surrounding testimony, reasoning that the jury could decide for itself whether the confessions were voluntary.",
      "issue": "Who must decide whether a confession was voluntary — the judge or the jury — and by what procedure?",
      "holding": "The judge. The convictions were vacated and the case remanded for a new suppression hearing before a different judge.",
      "reasoning": "Under Jackson v. Denno, 378 U.S. 368 (1964), voluntariness is a question of law for the court, decided pretrial on the totality of the circumstances with a clear and explicit ruling; the jury may not be given the confession until the judge finds it voluntary beyond a reasonable doubt. The district court's approach denied Feliz that determination and compounded the error by excluding his coercion evidence.",
      "rule": "Before a confession reaches the jury, the trial judge must determine its voluntariness, on the totality of the circumstances, in a pretrial hearing with an explicit ruling (the Jackson v. Denno procedure).",
      "disp": "Vacated and remanded.",
      "sig": "A modern, fact-rich application of Jackson v. Denno and the rule that coerced-confession rulings belong to the judge, not the jury.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Dunnigan",
      "cite": "507 U.S. 87 (1993)",
      "subject": "Criminal Law",
      "audioId": "AGOlGBSx2_U",
      "audioTitle": "United States v. Dunnigan: Lying on the Stand",
      "ph": "Dunnigan was convicted of conspiracy to distribute cocaine. At sentencing, the district court found that she had committed perjury when she testified in her own defense and enhanced her sentence for obstruction of justice under U.S.S.G. § 3C1.1.",
      "facts": "Dunnigan testified that she had not been involved in the drug operation. The sentencing judge expressly found her testimony false, material, and willfully given, and applied the obstruction enhancement. She argued the enhancement punished her for exercising her constitutional right to testify.",
      "issue": "Does enhancing a sentence because the sentencing court finds the defendant committed perjury at trial violate the right to testify in one's own defense?",
      "holding": "No. The enhancement was upheld and the sentence affirmed.",
      "reasoning": "The right to testify does not include a right to commit perjury. A court may apply § 3C1.1 when it makes independent findings — preferably addressing each element in a separate finding — that the defendant willfully gave false testimony on a material matter; a mere disbelief of the defendant's testimony is not enough, but express findings protect against automatic enhancement.",
      "rule": "A sentencing court may enhance for obstruction of justice where it finds, by a preponderance of the evidence, that the defendant willfully testified falsely on a material matter; the right to testify confers no right to lie.",
      "disp": "Affirmed.",
      "sig": "The controlling authority on perjury-based obstruction enhancements, balancing the right to testify against the integrity of the proceedings.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Harper",
      "cite": "617 F.2d 35 (4th Cir. 1980)",
      "subject": "Criminal Law",
      "audioId": "_tFDwxBEj08",
      "audioTitle": "United States v. Harper: High Seas Interdiction",
      "ph": "Harper and his co-defendants were convicted of conspiracy to import marijuana, 21 U.S.C. §§ 952(a), 960(a)(1), and 963, after the Coast Guard boarded their vessel on the high seas and agents later unloaded some 25 tons of marijuana in North Carolina.",
      "facts": "In January 1978 the Coast Guard cutter ALERT stopped and boarded the shrimp trawler LADY ELLEN in the Mona Passage without any suspicion of wrongdoing, under the Coast Guard's statutory authority to inspect American vessels. The boarding set in motion surveillance of the unloading, and officers stopped vehicles and people near the delivery site.",
      "issue": "Whether suspicionless Coast Guard boardings of American vessels on the high seas under 14 U.S.C. § 89(a), and the related stops near the crime scene, violate the Fourth Amendment.",
      "holding": "No. The boardings and stops were lawful and the convictions were affirmed.",
      "reasoning": "Section 89(a) authorizes the Coast Guard to board any vessel subject to United States jurisdiction at any time to inspect documents and examine the vessel; such systematic boardings are reasonable under the border-search analogy. The later stops, unlike the random stop condemned in Delaware v. Prouse, were of persons found at the scene of a detected crime and rested on reasonable grounds.",
      "rule": "The Coast Guard may board American vessels on the high seas without suspicion under 14 U.S.C. § 89(a); the Fourth Amendment does not forbid such systematic maritime boardings.",
      "disp": "Affirmed.",
      "sig": "A leading authority on suspicionless maritime interdiction and the statutory reach of Coast Guard boarding power.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Briley",
      "cite": "770 F.3d 267 (4th Cir. 2014)",
      "subject": "Criminal Law",
      "audioId": "yf8qjtN4XC4",
      "audioTitle": "United States v. Briley: Assaulting a Federal Officer",
      "ph": "Briley was convicted in the Eastern District of Virginia of three counts of forcibly assaulting, resisting, or impeding federal officers, 18 U.S.C. § 111(a), and of disorderly conduct in a national park, 36 C.F.R. § 2.34(a)(2), and sentenced to 78 months.",
      "facts": "In January 2012, United States Park Police officers found Briley engaged in sexual activity in an SUV at the Washington Sailing Marina on Daingerfield Island in Alexandria, Virginia. When officers tried to handcuff him, Briley resisted, striking and kicking them. At trial the court also admitted evidence of a later, similar arrest under Rule 404(b).",
      "issue": "Whether 18 U.S.C. § 111(a) requires the government to prove an assault on every count, and whether the later-arrest evidence was properly admitted.",
      "holding": "No assault element is required for each count; the convictions were affirmed, the one evidentiary error being harmless.",
      "reasoning": "Section 111(a) lists alternative violative acts — forcibly assaults, resists, opposes, impedes, intimidates, or interferes with — in the disjunctive, so forcible resistance or impeding suffices without a separate assault. The later arrest should not have been admitted to prove the disorderly-conduct theory, but the error was harmless on this record.",
      "rule": "A conviction under 18 U.S.C. § 111(a) may rest on forcibly resisting, opposing, or impeding a federal officer; the statute's verbs state alternative ways to violate it, and assault is only one of them.",
      "disp": "Affirmed.",
      "sig": "The Fourth Circuit's leading construction of § 111(a)'s disjunctive elements, resolving how the statute is charged and instructed.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "United States v. Agurs",
      "cite": "427 U.S. 97 (1976)",
      "subject": "Criminal Law",
      "audioId": "_yvghPlKP-0",
      "audioTitle": "United States v. Agurs: What Prosecutors Must Disclose",
      "ph": "Agurs was convicted of second-degree murder for stabbing Sewell, claiming self-defense. After trial she learned the prosecution had never disclosed Sewell's violent criminal record, which she said would have supported her account; she moved for a new trial.",
      "facts": "Sewell had prior convictions involving knives and violent assaults. The defense made no specific request for the record, and the prosecution did not volunteer it. The trial evidence showed multiple stab wounds inflicted by Agurs and no wounds on her, undercutting her self-defense claim.",
      "issue": "When the defense makes no request (or only a general one), what duty does Brady impose on the prosecution to volunteer exculpatory evidence?",
      "holding": "The duty is breached only if the undisclosed evidence creates a reasonable doubt that did not otherwise exist; it did not here, and the conviction was affirmed.",
      "reasoning": "The Court organized Brady into three settings: cases of knowingly false testimony, cases with a specific defense request, and cases with no request or only a general one. In the third setting, undisclosed evidence is material only if it creates a reasonable doubt about guilt that did not otherwise exist. Sewell's record, against the strength of the proof, did not meet that standard.",
      "rule": "Where the defense makes no specific request, the prosecution violates due process by withholding evidence only if the omission creates a reasonable doubt that did not otherwise exist (Agurs's materiality tiers, later unified in Bagley).",
      "disp": "Affirmed.",
      "sig": "One of the three pillars of Brady doctrine, alongside Brady itself and Bagley; its tiered materiality analysis still frames disclosure litigation.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Puckett v. United States",
      "cite": "556 U.S. 129 (2009)",
      "subject": "Criminal Law",
      "audioId": "qzaIe_8Li5A",
      "audioTitle": "Puckett v. United States: The Broken Plea Deal",
      "ph": "Puckett pleaded guilty under an agreement in which the government promised to support a sentence reduction for acceptance of responsibility. At sentencing the government opposed the reduction, citing his post-plea conduct. Puckett did not object, then attacked the breach on appeal.",
      "facts": "Because no objection was made below, the plea-breach claim could be reviewed only for plain error. The question was whether the government's broken promise, unobjected to, required relief under the plain-error standard of Federal Rule of Criminal Procedure 52(b).",
      "issue": "Whether a defendant who fails to object to the government's breach of a plea agreement must satisfy plain-error review, and whether such a breach automatically affects substantial rights.",
      "holding": "Yes to plain-error review; no automatic relief. The judgment was affirmed.",
      "reasoning": "Plea agreements are enforced under Santobello, but ordinary preservation rules still apply: an unobjected breach is reviewed for plain error, and the defendant must show a reasonable probability that the breach affected his sentence and, for the fourth prong, that it seriously affected the fairness or integrity of the proceedings. Puckett made neither showing.",
      "rule": "An unpreserved claim that the government breached a plea agreement is reviewed only for plain error; the defendant must show the breach probably changed the outcome.",
      "disp": "Affirmed.",
      "sig": "The leading case on preserving plea-breach claims — object at sentencing or face plain-error review.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Trump v. Slaughter",
      "cite": "609 U.S. 422 (2026)",
      "subject": "Constitutional Law",
      "audioId": "119Csg5L_P4",
      "audioTitle": "Trump v. Slaughter: Removal Power",
      "ph": "The District Court for the District of Columbia granted summary judgment to Commissioner Slaughter in July 2025 and enjoined her removal. The Supreme Court stayed the injunction, granted certiorari before judgment, and heard argument on December 8, 2025.",
      "facts": "The Federal Trade Commission Act permits the President to remove an FTC Commissioner only for inefficiency, neglect of duty, or malfeasance in office. President Trump removed Commissioner Rebecca Kelly Slaughter without cause, stating that her service was inconsistent with his administration's priorities. Slaughter sued, invoking Humphrey's Executor v. United States, 295 U.S. 602 (1935), which had upheld the same removal protection.",
      "issue": "Whether the FTC Act's for-cause removal protection violates the separation of powers, and whether Humphrey's Executor should be overruled.",
      "holding": "The removal protection is unconstitutional. Humphrey's Executor was overruled, and the removal stands (6-3).",
      "reasoning": "Chief Justice Roberts's majority reasoned that Article II vests all executive power in the President, and a subordinate officer exercising that power — as FTC Commissioners do through rulemaking and enforcement — is subject to removal by him; Congress may not condition that removal on cause. In the companion case, Trump v. Cook, decided the same day, the Court preserved the Federal Reserve Board's distinct independence.",
      "rule": "Congress may not impose for-cause removal protection on the principal officers of an agency exercising executive power; such officers serve at the President's pleasure.",
      "disp": "Reversed (judgment for the President; injunction vacated).",
      "sig": "Decided June 29, 2026, the case overruled Humphrey's Executor after 91 years and reshaped the structure of the independent agencies — the defining separation-of-powers decision of its generation.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Trinity Lutheran Church of Columbia, Inc. v. Comer",
      "cite": "582 U.S. 449 (2017)",
      "subject": "Constitutional Law",
      "audioId": "PWD7wB1TA5k",
      "audioTitle": "Trinity Lutheran v. Comer: The Playground Case",
      "ph": "Missouri ranked Trinity Lutheran's preschool highly in a competitive grant program but denied the grant under a state policy, rooted in the Missouri Constitution, barring aid to churches. The church sued under the Free Exercise Clause; the lower courts upheld the denial.",
      "facts": "Trinity Lutheran operated a preschool and daycare with a playground surfaced in gravel and grass. It applied for a state grant to resurface the playground with rubber made from recycled tires. The state conceded the application was qualified but rejected it solely because the applicant was a church.",
      "issue": "Whether denying an otherwise eligible applicant a public benefit solely because of its religious status violates the Free Exercise Clause.",
      "holding": "Yes (7-2). The exclusion violated the Free Exercise Clause.",
      "reasoning": "The denial expressly discriminated on the basis of religious identity, triggering strict scrutiny. Missouri's interest in separating church and state more strictly than the Federal Constitution requires is a policy preference, not a compelling interest, and cannot justify putting a church to the choice between its religious status and an equal share in a public benefit. A footnote confined the decision to playground resurfacing rather than religious uses of funding generally.",
      "rule": "Government may not exclude an otherwise eligible recipient from a public benefit solely because of its religious status unless the exclusion survives strict scrutiny.",
      "disp": "Reversed.",
      "sig": "The foundation of the modern equal-treatment line of Free Exercise cases, later extended by Espinoza and Carson v. Makin.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Tennessee v. Lane",
      "cite": "541 U.S. 509 (2004)",
      "subject": "Constitutional Law",
      "audioId": "FcghxezFa3A",
      "audioTitle": "Tennessee v. Lane: Access to the Courts",
      "ph": "Lane and Jones, paraplegics, sued Tennessee under Title II of the Americans with Disabilities Act, alleging its courthouses were inaccessible. Tennessee claimed sovereign immunity; the Sixth Circuit allowed the suits, and the Supreme Court took the case to decide whether Title II validly abrogates immunity.",
      "facts": "George Lane, a criminal defendant, was forced to crawl up two flights of courthouse stairs to attend a hearing and was later arrested for failing to appear after refusing to crawl again. Beverly Jones, a court reporter, could not enter many Tennessee courthouses in her wheelchair.",
      "issue": "Whether Title II of the ADA is a valid exercise of Congress's power under § 5 of the Fourteenth Amendment, abrogating state sovereign immunity, as applied to access to the courts.",
      "holding": "Yes, as applied (5-4). Title II validly abrogates immunity for claims implicating the fundamental right of access to the courts.",
      "reasoning": "Applying City of Boerne's congruence-and-proportionality test, the Court found a documented pattern of disability discrimination in public services and held that Title II, as applied to the fundamental right of access to the courts protected by due process and equal protection, is a proportionate response and so valid § 5 legislation.",
      "rule": "Congress may abrogate state sovereign immunity under § 5 of the Fourteenth Amendment through Title II of the ADA as applied to conduct implicating fundamental rights such as access to the courts.",
      "disp": "Affirmed.",
      "sig": "The key modern § 5 case: it shows how an as-applied, right-by-right analysis can sustain an abrogation that facial review might doom.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "R.A.V. v. City of St. Paul",
      "cite": "505 U.S. 377 (1992)",
      "subject": "Constitutional Law",
      "audioId": "i7xBriDlgvc",
      "audioTitle": "R.A.V. v. City of St. Paul: Cross Burning",
      "ph": "A juvenile, R.A.V., was charged under St. Paul's bias-motivated crime ordinance for burning a cross in a Black family's yard. The Minnesota Supreme Court upheld the ordinance as reaching only fighting words; the United States Supreme Court reversed.",
      "facts": "The ordinance made it a misdemeanor to place on public or private property a symbol, such as a burning cross or swastika, that one knows or should know arouses anger, alarm, or resentment on the basis of race, color, creed, religion, or gender.",
      "issue": "Whether an ordinance that criminalizes only those fighting words addressed to specified protected groups is facially consistent with the First Amendment.",
      "holding": "No. The ordinance was unconstitutional; the judgment was unanimous even though the reasoning divided the Court.",
      "reasoning": "Justice Scalia's majority held that even within a proscribable category like fighting words, the government may not impose content- or viewpoint-based discrimination: it may ban all fighting words but may not ban only those that insult on disfavored topics. The ordinance's selectivity showed the city was targeting particular viewpoints, which the First Amendment forbids absent a justification tied to the category's very reason for being proscribable.",
      "rule": "Content-based discrimination within an otherwise unprotected category of speech is presumptively unconstitutional; the government may not license one side of a fight and punish the other.",
      "disp": "Reversed.",
      "sig": "The leading case on selective regulation of unprotected speech — unprotected categories are not invisible to the First Amendment.",
      "src": "@OwlOrderCaseFiles"
    }
  ];
  NEW_BRIEFS.push(
    {
      "name": "Reed v. Reed",
      "cite": "404 U.S. 71 (1971)",
      "subject": "Constitutional Law",
      "audioId": "4_QuD0kkgs8",
      "audioTitle": "Reed v. Reed: First Sex Discrimination Case",
      "ph": "After the death of Sally and Cecil Reed's son, both parents petitioned to administer his small estate. An Idaho probate court appointed the father solely because the Idaho Code provided that as between persons equally entitled, males must be preferred to females. Sally Reed challenged the statute under the Equal Protection Clause.",
      "facts": "Idaho Code § 15-314 mandated a sex preference in choosing estate administrators, in order to avoid hearings on relative qualifications. Sally Reed argued the automatic preference for men over equally qualified women was arbitrary discrimination.",
      "issue": "Whether a state statute that automatically prefers men over women as estate administrators violates the Equal Protection Clause of the Fourteenth Amendment.",
      "holding": "Yes. The mandatory male preference was unconstitutional.",
      "reasoning": "Chief Justice Burger's unanimous opinion applied rational-basis review but found it failed: administrative convenience in avoiding hearings is a legitimate objective, but choosing the administrator by sex alone is an arbitrary legislative choice forbidden by the Equal Protection Clause. A classification must be reasonable and rest on some ground of difference bearing a fair and substantial relation to the statute's object.",
      "rule": "A sex-based classification fails even rational-basis review when it rests on an arbitrary preference unrelated to the statute's legitimate purpose.",
      "disp": "Reversed.",
      "sig": "The first decision in which the Supreme Court struck down a sex classification under the Equal Protection Clause — the case that opened the door to Frontiero and Craig v. Boren's intermediate scrutiny.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Reed v. Town of Gilbert",
      "cite": "576 U.S. 155 (2015)",
      "subject": "Constitutional Law",
      "audioId": "lIoh1aqf154",
      "audioTitle": "Reed v. Town of Gilbert: The Sign Code Case",
      "ph": "The Town of Gilbert, Arizona, cited the Good News Community Church for violating its sign code. The church's temporary directional signs were subject to far stricter size, duration, and placement limits than the code imposed on ideological and political signs. The Ninth Circuit upheld the code as content-neutral; the Supreme Court granted review.",
      "facts": "Gilbert's code defined categories of signs by their message — temporary directional, political, and ideological — and regulated each category differently. Pastor Clyde Reed's church posted signs on Saturday evenings announcing Sunday services and removed them after the services, exceeding the code's limits for directional signs.",
      "issue": "Whether a sign code that imposes different restrictions depending on the sign's message is a content-based regulation of speech subject to strict scrutiny.",
      "holding": "Yes. The code was content-based on its face and failed strict scrutiny.",
      "reasoning": "Justice Thomas's majority held that a law is content-based if it applies to particular speech because of the topic discussed or the idea expressed, regardless of the government's benign motive. Because an officer had to read a sign to know which rules governed it, the code was content-based, and Gilbert's interests in aesthetics and traffic safety were not served narrowly enough by the distinctions to survive strict scrutiny.",
      "rule": "A speech regulation that on its face draws distinctions based on the message a speaker conveys is content-based and subject to strict scrutiny, whatever the government's motive.",
      "disp": "Reversed.",
      "sig": "The modern cornerstone of content-neutrality doctrine: facial content distinctions trigger strict scrutiny, a framework that now drives sign, permit, and platform-regulation litigation.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Roberts v. United States Jaycees",
      "cite": "468 U.S. 609 (1984)",
      "subject": "Constitutional Law",
      "audioId": "JiYb4be2AU8",
      "audioTitle": "Roberts v. Jaycees: Forced Inclusion",
      "ph": "Minnesota charged the United States Jaycees with violating the Minnesota Human Rights Act by excluding women from full membership. The Jaycees defended on freedom-of-association grounds, and the case reached the Supreme Court on the First Amendment question.",
      "facts": "The Jaycees, a large civic organization, limited regular membership to men aged eighteen to thirty-five; women could hold only associate status. Minnesota's public-accommodations law forbade sex discrimination, and the state sought to compel the Jaycees to admit women as full members.",
      "issue": "Whether applying a state anti-discrimination law to compel a large membership organization to admit women violates the members' First Amendment freedom of association.",
      "holding": "No. The law could constitutionally be applied to the Jaycees.",
      "reasoning": "Justice Brennan's opinion distinguished intimate association, which the Jaycees' large and largely unselective membership did not enjoy, from expressive association. Even assuming an expressive burden, Minnesota's compelling interest in eradicating sex discrimination — unrelated to the suppression of ideas — justified it, and admitting women would not impede the organization's ability to spread its message.",
      "rule": "Freedom of expressive association yields to a compelling state interest in eliminating discrimination in public accommodations where compelled inclusion does not impair the group's expression.",
      "disp": "Affirmed.",
      "sig": "The leading freedom-of-association case, still the framework for disputes between anti-discrimination law and private organizations, later tested in Boy Scouts v. Dale.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Rucho v. Common Cause",
      "cite": "588 U.S. 684 (2019)",
      "subject": "Constitutional Law",
      "audioId": "XsraaQdlrBA",
      "audioTitle": "Rucho v. Common Cause: Gerrymandering Goes Unchecked",
      "ph": "Voters challenged North Carolina's congressional map as a Republican partisan gerrymander and Maryland's map as a Democratic one. Lower courts struck both maps down; the Supreme Court consolidated the appeals to decide justiciability.",
      "facts": "North Carolina's mapmakers openly aimed to elect ten Republicans and three Democrats; Maryland's mapmakers targeted the state's lone Republican congressman and flipped his district. Both maps were challenged under the First and Fourteenth Amendments as unconstitutional partisan gerrymanders.",
      "issue": "Whether claims of unconstitutional partisan gerrymandering present a justiciable question for the federal courts or a nonjusticiable political question.",
      "holding": "They are nonjusticiable political questions beyond the reach of the federal courts (5-4).",
      "reasoning": "Chief Justice Roberts's majority held that the Constitution supplies no judicially manageable standard for deciding how much partisan advantage in districting is too much. The Framers assigned districting to state legislatures, checked by Congress under the Elections Clause, and federal courts have no commission to allocate political power between parties.",
      "rule": "Partisan gerrymandering claims present a political question that federal courts may not decide; remedies lie with Congress, state legislatures, state courts, and state constitutions.",
      "disp": "Vacated and remanded with instructions to dismiss.",
      "sig": "The decision closed the federal courthouse to partisan gerrymandering claims after decades of failed attempts to find a standard, shifting the fight to state courts and Congress.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "South Carolina State Highway Department v. Barnwell Brothers",
      "cite": "303 U.S. 177 (1938)",
      "subject": "Constitutional Law",
      "audioId": "zz49vsbXV_8",
      "audioTitle": "Barnwell Brothers: Truck Weights and the Dormant Commerce Clause",
      "ph": "South Carolina law limited the width and weight of trucks using its highways. Trucking companies that hauled freight interstate challenged the limits under the Commerce Clause and the Due Process Clause, and a lower court enjoined enforcement.",
      "facts": "South Carolina capped truck width at 90 inches and gross weight at 20,000 pounds. Most states allowed wider and heavier trucks, so the companies argued the law burdened interstate commerce and was an unreasonable exercise of the police power. The state defended the limits as highway-safety and road-preservation measures.",
      "issue": "Whether state highway width and weight limits that fall more heavily on interstate trucking violate the dormant Commerce Clause.",
      "holding": "No. The regulations were a valid exercise of the state's power over its own highways.",
      "reasoning": "Justice Stone's opinion reasoned that states retain broad authority over their highways, a matter of peculiarly local concern, absent congressional action. Because the limits applied evenhandedly and rested on legislative judgments about safety and road wear that courts are ill placed to second-guess, they did not unduly burden interstate commerce.",
      "rule": "Nondiscriminatory state regulation of the use of state highways is presumptively valid under the dormant Commerce Clause; courts defer to legislative judgments on safety and preservation where Congress has not acted.",
      "disp": "Reversed (injunction dissolved).",
      "sig": "The classic statement of judicial deference in dormant Commerce Clause cases involving local infrastructure — the counterpoint to the balancing approach later used in Pike and Southern Pacific.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Republic of the Philippines v. Pimentel",
      "cite": "553 U.S. 851 (2008)",
      "subject": "Civil Procedure",
      "audioId": "hZwIORYEt1E",
      "audioTitle": "Republic of the Philippines v. Pimentel: Indispensable Parties",
      "ph": "Merrill Lynch filed an interpleader action over some $35 million in a Marcos-era account, claimed by the Republic of the Philippines, by a class of human-rights victims holding a judgment against Ferdinand Marcos (the Pimentel class), and by others. The Republic asserted sovereign immunity and refused to participate; the Ninth Circuit let the action proceed without it.",
      "facts": "The funds were held by Arelma, a Marcos entity. The Republic claimed the money as recovered ill-gotten wealth and insisted that Philippine proceedings before the Sandiganbayan should decide ownership. The district court awarded the funds in the Republic's absence, and the Ninth Circuit affirmed.",
      "issue": "Whether an action may proceed under Federal Rule of Civil Procedure 19 without an absent sovereign that is a required party but immune from suit.",
      "holding": "No. Dismissal was required.",
      "reasoning": "Justice Kennedy's opinion applied Rule 19(b)'s equitable factors: proceeding would prejudice the absent Republic's claim to the funds; relief could not be shaped to avoid that prejudice; a judgment rendered without the Republic would be inadequate; and the plaintiffs had an alternative forum in the Philippine proceedings. Where a sovereign's immunity blocks joinder, comity weighs heavily toward dismissal.",
      "rule": "When a required party is an immune sovereign that cannot be joined, Rule 19(b)'s factors — prejudice, ability to shape relief, adequacy of judgment, and alternative forum — may compel dismissal of the whole action.",
      "disp": "Reversed (with instructions to dismiss).",
      "sig": "The leading modern Rule 19 case, showing how indispensable-party analysis and foreign sovereign immunity combine to defeat an action altogether.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Tunkl v. Regents of University of California",
      "cite": "60 Cal. 2d 92, 383 P.2d 441 (1963)",
      "subject": "Torts",
      "audioId": "9nwPWuvcmz8",
      "audioTitle": "Tunkl v. Regents: The Hospital Release",
      "ph": "Tunkl was injured by negligence during treatment at a university hospital and sued. The hospital defended on a release he had signed as a condition of admission, and the trial court gave judgment to the hospital on the strength of that release; the California Supreme Court reviewed the release's validity.",
      "facts": "The hospital's admission form required every patient to release the hospital from liability for its own negligence. The release was a standardized condition of receiving care — sign or go without treatment — presented by a charitable hospital holding itself out to serve the public.",
      "issue": "Whether an exculpatory release, signed as a condition of hospital admission, bars a patient's negligence claim against the hospital.",
      "holding": "No. The release was invalid because the transaction affected the public interest.",
      "reasoning": "Chief Justice Traynor's opinion identified the marks of a transaction that affects the public interest: a business of a type thought suitable for public regulation; a service of great importance to the public; services held out to any member of the public; decisive bargaining advantage; a standardized adhesion contract; and the buyer's person or property placed under the seller's control. The hospital admission release bore those marks, so it could not stand.",
      "rule": "An exculpatory clause is unenforceable when the transaction affects the public interest, judged by the Tunkl factors (public service, necessity, adhesion, bargaining disparity, and control over the person or property).",
      "disp": "Reversed.",
      "sig": "The most influential American decision on exculpatory clauses; the Tunkl factors remain the standard framework for testing liability waivers in health care, recreation, and housing.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Trimarco v. Klein",
      "cite": "56 N.Y.2d 98, 436 N.E.2d 1286 (1982)",
      "subject": "Torts",
      "audioId": "nBz9_l58ZSk",
      "audioTitle": "Trimarco v. Klein: The Shattered Glass Door",
      "ph": "Trimarco, a tenant, was badly cut when the glass door of his apartment's shower shattered. He sued his landlord, offering evidence that shatterproof glass had become the customary standard for shower doors. The trial court excluded much of the custom evidence and the jury found for the landlord; the Court of Appeals reviewed the exclusion.",
      "facts": "The shower door was ordinary glass. Trimarco's expert and other witnesses were prepared to testify that by the time of the accident, tempered or shatterproof glass was customarily used in shower enclosures precisely because ordinary glass breaks into dangerous shards, and that the landlord knew the door was plain glass.",
      "issue": "Whether evidence of custom and usage is admissible to prove the standard of care in a negligence case.",
      "holding": "Yes. Excluding the custom evidence was error, and a new trial was required.",
      "reasoning": "The Court of Appeals held that proof of a generally followed custom is admissible as some evidence of what reasonable care requires: when the custom is shown to be a sensible response to a known danger, the jury may weigh it, though custom is evidence of the standard rather than the standard itself, and departure from custom is not negligence per se.",
      "rule": "Evidence of custom and usage is admissible on the standard of care in negligence; it informs, but does not conclusively set, what reasonable care demands.",
      "disp": "Reversed (new trial ordered).",
      "sig": "New York's canonical custom-and-usage case, taught alongside The T.J. Hooper for the two-way relationship between custom and reasonable care.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Tedla v. Ellman",
      "cite": "280 N.Y. 124, 19 N.E.2d 987 (1939)",
      "subject": "Torts",
      "audioId": "UyRdjNyTC18",
      "audioTitle": "Tedla v. Ellman: Walking Against the Statute",
      "ph": "The Tedlas, pedestrians struck by the Ellmans' car at night, won a verdict. The defense argued on appeal that the plaintiffs' own violation of a traffic statute — walking on the side of the road the statute forbade — was contributory negligence as a matter of law defeating recovery.",
      "facts": "A New York statute required pedestrians to walk on the left side of the highway, facing oncoming traffic. The Tedlas walked on the right side because the left side carried a heavy stream of fast traffic leaving a nearby beach; the right side was comparatively quiet. They were struck from behind on the right side.",
      "issue": "Whether violating a safety statute is negligence when, in the circumstances, obeying the statute would have exposed the plaintiff to greater danger.",
      "holding": "No. The verdict for the plaintiffs was affirmed.",
      "reasoning": "Chief Judge Lehman's opinion held that a statutory standard is the standard of ordinary care translated into law, but the statute was enacted to protect pedestrians, and its command yields where the facts show that compliance would be more dangerous than violation. The jury could find the Tedlas exercised reasonable care in choosing the safer side of the road.",
      "rule": "Violation of a statute is negligence only when the violation is unexcused; compliance is excused where obeying the statute would create a greater risk than violating it, and the question is ordinarily for the jury.",
      "disp": "Affirmed.",
      "sig": "The classic excuse case in negligence-per-se doctrine — the bridge between rigid statutory standards and the reasonable-person inquiry.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Taylor v. Vallelunga",
      "cite": "171 Cal. App. 2d 107, 339 P.2d 910 (1959)",
      "subject": "Torts",
      "audioId": "-jlrc_At490",
      "audioTitle": "Taylor v. Vallelunga: The Daughter Who Watched",
      "ph": "Gail Taylor sued for emotional distress suffered while watching the defendants beat her father. The trial court sustained a demurrer to her complaint, and she appealed to the California Court of Appeal.",
      "facts": "On Christmas Day 1956, the defendants attacked Clifford Gerlach, beating him severely. His minor daughter Gail was present and saw the attack. She alleged severe fright and emotional distress but no physical injury to herself, and she did not allege that the defendants knew she was watching.",
      "issue": "Whether a bystander who suffers only emotional distress from watching an intentional attack on a family member can recover from the attackers.",
      "holding": "No. The dismissal was affirmed.",
      "reasoning": "Under Restatement (Second) of Torts § 46, liability for intentional infliction of emotional distress requires conduct intended to cause distress, or at least knowledge that distress is substantially certain to follow. The complaint alleged an intent to injure the father, not the daughter, and did not allege the defendants even knew she was present, so no claim was stated.",
      "rule": "A bystander cannot recover for intentional infliction of emotional distress absent an allegation that the defendant intended to cause her distress or knew she was present and that distress was substantially certain.",
      "disp": "Affirmed.",
      "sig": "An early, much-taught limit on IIED bystander recovery, later contrasted with the negligent-infliction guidelines of Dillon v. Legg and Thing v. La Chusa.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Randi W. v. Muroc Joint Unified School District",
      "cite": "14 Cal. 4th 1066, 929 P.2d 582 (1997)",
      "subject": "Torts",
      "audioId": "1m8CLweh2zo",
      "audioTitle": "Randi W.: The Recommendation Letter Case",
      "ph": "Randi W., a student molested by a school administrator at her new school, sued the districts that had written him glowing recommendation letters without disclosing prior sexual-misconduct complaints against him. The trial court sustained demurrers; the California Supreme Court took up the duty question.",
      "facts": "Robert Gadams faced repeated complaints of sexual misconduct with students. When he sought a new position, his former districts wrote letters praising him warmly and omitting the complaints entirely. Relying on the letters, Muroc hired him, and he molested Randi W.",
      "issue": "Whether the writers of recommendation letters that affirmatively misrepresent a known sexual danger owe a duty of care to foreseeable students at the hiring school.",
      "holding": "Yes. The demurrers should have been overruled; the negligent-misrepresentation claim could proceed.",
      "reasoning": "The court applied Restatement § 311, negligent misrepresentation involving the risk of physical harm. A letter writer who volunteers a recommendation must not make affirmative misrepresentations of material fact; praising Gadams while concealing known charges created a foreseeable risk to identifiable students, and the social value of candid references did not immunize outright deception.",
      "rule": "One who negligently gives false information that creates a risk of physical harm to another is liable for that harm; a recommendation letter that affirmatively misrepresents by omission can breach that duty.",
      "disp": "Reversed (demurrers overruled).",
      "sig": "The leading case on liability for misleading employment references — the foundation of the modern negligent-referral doctrine and of 'passing the trash' litigation in education.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Roberts v. Ring",
      "cite": "143 Minn. 151, 173 N.W. 711 (1919)",
      "subject": "Torts",
      "audioId": "CfzY5NUvQCc",
      "audioTitle": "Roberts v. Ring: The Old Man and the Child",
      "ph": "A seven-year-old boy, Roberts, ran into the street and was struck by a car driven by Ring, a seventy-seven-year-old man with failing eyesight and hearing. The child sued; the driver defended partly on the boy's own negligence, and the Minnesota Supreme Court considered the standards governing both parties.",
      "facts": "Ring drove at modest speed but, because of his age and infirmities, did not see the child in time. The boy darted into the street. The trial raised two standard-of-care questions: whether an elderly defendant's infirmities lower his standard, and whether a child plaintiff is judged by an adult standard.",
      "issue": "What standard of care applies to an elderly defendant with physical infirmities, and what standard applies to a child plaintiff's contributory negligence?",
      "holding": "The defendant is held to the standard of a reasonably prudent person — his infirmities are part of the circumstances but age does not license carelessness — while the child is judged by the standard of children of like age, intelligence, and experience.",
      "reasoning": "The court treated physical disability as a circumstance the reasonable-person standard takes into account, but refused to excuse an old man who undertakes to drive from exercising the care the activity demands; if he cannot drive safely, he must not drive. For children, by contrast, the law measures conduct against that of a reasonable child of similar age and experience.",
      "rule": "Physical infirmity is a circumstance within the reasonable-person standard but does not lower the care owed by one who undertakes a dangerous activity; children are held to the standard of a reasonable child of like age, intelligence, and experience.",
      "disp": "Affirmed (judgment for the plaintiff).",
      "sig": "A foundational reasonable-person case, still used to teach both halves of the standard-of-care doctrine: disability as circumstance, and the special child standard.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Robinson v. Lindsay",
      "cite": "92 Wash. 2d 410, 598 P.2d 392 (1979)",
      "subject": "Torts",
      "audioId": "AjQsldBNi9g",
      "audioTitle": "Robinson v. Lindsay: The Snowmobile Standard",
      "ph": "Kelly Robinson, thirteen, lost part of her thumb when a snowmobile driven by an eleven-year-old, Robert Lindsay, lurched forward as she reached toward it. At trial the jury was instructed to judge the boy by the child standard of care; the Washington Supreme Court reviewed that instruction.",
      "facts": "The children were riding snowmobiles — powerful motorized vehicles capable of serious injury — when the accident occurred. The trial court applied the usual rule that a child's negligence is measured against children of similar age and experience, and the jury found for the defendant.",
      "issue": "Whether a minor operating a snowmobile is held to the child standard of care or to the adult standard.",
      "holding": "The adult standard applies. The judgment was reversed and the case remanded.",
      "reasoning": "The court recognized an exception to the child standard where a minor engages in an inherently dangerous activity that is characteristically undertaken by adults — operating motorized vehicles such as automobiles, boats, and snowmobiles. Public safety requires that everyone engaged in such activities be held to the single adult standard of reasonable care.",
      "rule": "A minor engaged in an inherently dangerous adult activity, such as operating a motor vehicle or snowmobile, is held to the adult standard of care.",
      "disp": "Reversed and remanded.",
      "sig": "The leading American statement of the adult-activity exception to the child standard of care, mirrored in Restatement (Second) of Torts § 283A comment c.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Rosenbloom v. Metromedia, Inc.",
      "cite": "403 U.S. 29 (1971)",
      "subject": "Torts",
      "audioId": "6aI63odEthA",
      "audioTitle": "Rosenbloom v. Metromedia: News of Public Interest",
      "ph": "Rosenbloom, a distributor of nudist magazines, was arrested in a police raid. A Metromedia radio station broadcast reports calling him a 'smut peddler' and his material obscene; he was later acquitted of obscenity charges and sued for defamation. A jury awarded him damages, and the case reached the Supreme Court on the fault standard.",
      "facts": "The broadcasts described the raid and arrests in strong terms. Rosenbloom was a private individual in the sense that he had not sought public office or fame, but the broadcasts concerned a matter of public interest — a police obscenity enforcement action — and the falsity lay in branding him and his magazines criminal before any conviction.",
      "issue": "Whether the New York Times actual-malice standard governs a defamation action by a private individual over a broadcast on a matter of public or general interest.",
      "holding": "A plurality held that it did: where the defamatory statement concerns a matter of public interest, the plaintiff must prove knowing or reckless falsity. The judgment for Rosenbloom was reversed.",
      "reasoning": "Justice Brennan's plurality reasoned that the public-interest character of the event, not the plaintiff's status, should control: debate on matters of public concern needs breathing space whoever it touches, and self-censorship would follow if media could be liable in negligence for reporting public events involving private citizens.",
      "rule": "As decided, the actual-malice standard applied to defamation of private individuals on matters of public interest (plurality rule, superseded in part three years later by Gertz v. Robert Welch).",
      "disp": "Reversed.",
      "sig": "The high-water mark of New York Times v. Sullivan's expansion — essential for understanding why Gertz retrenched to a plaintiff-status framework and left Rosenbloom's rule behind.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Strauss v. Belle Realty Co.",
      "cite": "65 N.Y.2d 399, 482 N.E.2d 34 (1985)",
      "subject": "Torts",
      "audioId": "IJlKQB5BpHk",
      "audioTitle": "Strauss v. Belle Realty: Blackout Duties",
      "ph": "During the 1977 New York City blackout, tenant Elsa Strauss was injured in the darkened common areas of her apartment building. She sued Consolidated Edison — her landlord's electricity supplier, with whom she had no contract — alleging gross negligence in causing the blackout. The Court of Appeals considered whether Con Ed owed her any duty.",
      "facts": "Strauss's landlord, Belle Realty, bought electricity from Con Ed for the building. When the grid failed, the building's hallways and stairs went dark, and Strauss fell. She was not Con Ed's customer; her theory was that a utility whose negligence blacks out a city owes a duty to everyone foreseeably injured in the darkness.",
      "issue": "Whether an electric utility owes a duty of care in negligence to a tenant who is not its customer for injuries suffered during a blackout.",
      "holding": "No. Con Ed owed Strauss no duty, and the complaint against it was dismissed.",
      "reasoning": "Following the orbit-of-duty analysis of H.R. Moch Co. v. Rensselaer Water Co., the court held that a utility's duty runs to those within the orbit of its contractual undertaking. Extending a duty to every tenant of every customer would expose the utility to liability of unlimited scope, out of proportion to its undertaking; the tenant's remedy lies against her landlord.",
      "rule": "A public utility's negligence duty is limited to those within the orbit of its contract; non-customers foreseeably harmed by an outage have no claim against the utility.",
      "disp": "Affirmed (dismissal as to Con Edison).",
      "sig": "New York's leading modern duty case — the Cardozo orbit-of-duty principle applied to utilities, and a staple of the duty/no-duty line in negligence teaching.",
      "src": "@OwlOrderCaseFiles"
    }
  );
  NEW_BRIEFS.push(
    {
      "name": "Taylor v. State Farm Mutual Automobile Insurance Co.",
      "cite": "175 Ariz. 148, 854 P.2d 1134 (1993)",
      "subject": "Contracts",
      "audioId": "ImJJyBgHRLY",
      "audioTitle": "Taylor v. State Farm: The Release",
      "ph": "After judgments against Bobby Taylor exceeded his insurance limits by some $2.5 million, Taylor sued State Farm for bad-faith failure to settle within limits. State Farm defended on a 1981 release Taylor had signed. A jury awarded Taylor $2.1 million plus fees; the court of appeals reversed, and the Arizona Supreme Court reviewed the interpretation of the release.",
      "facts": "In 1981, Taylor signed a release, drafted by his own lawyer, in exchange for $15,000 in uninsured-motorist benefits. The release discharged claims arising under the policy's coverages but did not expressly mention bad-faith claims. The dispute was whether that language released the later bad-faith failure-to-settle claim, and what extrinsic evidence the court could consider in deciding.",
      "issue": "What extrinsic evidence may a court consider in interpreting a release, and did this release cover the bad-faith claim?",
      "holding": "The court adopted the Corbin contextual approach to interpretation, vacated the court of appeals, and remanded: the release's meaning, informed by surrounding circumstances, was for the trier of fact.",
      "reasoning": "The court held that a judge may consider extrinsic evidence to determine whether contract language is reasonably susceptible to a proposed interpretation without first declaring it ambiguous on its face; evidence that varies or contradicts the agreement remains barred, but evidence explaining what the parties meant is admissible, and disputed intent is a jury question.",
      "rule": "Under the Corbin approach adopted in Arizona, extrinsic evidence is admissible to interpret a writing if the language is reasonably susceptible to the proposed meaning; only evidence that varies or contradicts the agreement is excluded.",
      "disp": "Vacated and remanded.",
      "sig": "A leading modern interpretation case — the Restatement (Second)/Corbin method applied to releases, and a key citation in the parol-evidence debate.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Taylor v. Johnston",
      "cite": "15 Cal. 3d 130, 539 P.2d 425, 123 Cal. Rptr. 641 (1975)",
      "subject": "Contracts",
      "audioId": "KDVkuh8VTQM",
      "audioTitle": "Taylor v. Johnston: Election After Breach",
      "ph": "H. B. Taylor sued Elizabeth and Ellwood Johnston for breach of two contracts to breed his mares to their stallion Fleet Nasrullah. After a nonjury trial the court found an anticipatory repudiation and awarded Taylor $132,778.05; the Johnstons appealed to the California Supreme Court.",
      "facts": "Taylor owned, bred, raised, and raced thoroughbred horses in Los Angeles County; the Johnstons, doing business as Old English Rancho in Ontario, California, furnished stallion stud services. On January 19, 1965, the parties signed two identical written contracts — one for Taylor's mare Sunday Slippers, one for Sandy Fork — under which Fleet Nasrullah would breed each mare in 1966 for a fee of $3,500, with a live-foal guarantee and a free return breeding the following year if a mare produced no live foal. On October 4, 1965, the Johnstons sold Fleet Nasrullah to Dr. A. G. Pessin and Leslie Combs II for $1,000,000 cash and shipped him to Kentucky, writing Taylor that he was ‘released’ from his reservations. Taylor insisted on performance, and on October 27 the Johnstons arranged for both mares to be bred to Fleet Nasrullah in Kentucky. Taylor shipped the mares there, but his bookings ranked behind the new owners' shareholders: a June 13, 1966 reservation for Sandy Fork was cancelled because a shareholder claimed that day, and Sunday Slippers was passed over on several dates she was in heat — though further chances remained in the season, and no one ever told Taylor the mares could not or would not be bred. Sandy Fork, moreover, had been bred in 1965 and stayed in foal until June 5, 1966, so she could not have been bred earlier in any event.",
      "issue": "Did the Johnstons' sale of Fleet Nasrullah and their conduct during the 1966 breeding season amount to an anticipatory repudiation of the breeding contracts?",
      "holding": "No. The California Supreme Court reversed: as a matter of law there was no repudiation, express or implied, and therefore no anticipatory breach of either contract, so the judgment for Taylor could not stand.",
      "reasoning": "An express repudiation must be a distinct, unequivocal, and absolute refusal to perform the whole contract; the Johnstons never refused — after the sale they arranged the Kentucky breedings and kept assuring Taylor the mares would be bred. An implied repudiation requires a voluntary act that renders the promisor unable to perform; once the mares were in Kentucky, Fleet Nasrullah could perform, so performance was never impossible. The Johnstons' conduct at most delayed performance and made it more difficult — and any improper delay would be at most a partial breach, not a renunciation of the whole contract. Doubt about eventual performance is not an unequivocal refusal.",
      "rule": "Anticipatory repudiation requires a definite, unequivocal, and absolute refusal to perform, or a voluntary act that renders performance impossible; conduct that merely delays performance or makes it harder, while the promisor remains able and willing to perform, is not a repudiation.",
      "disp": "Reversed. The $132,778.05 judgment for Taylor was reversed; there was no anticipatory breach of either breeding contract.",
      "sig": "California's leading case on how unequivocal a repudiation must be — the modern counterweight to Hochster v. De La Tour. Brief replaced 2026-11-22 from the reported opinion: the earlier brief described an English Chancery decision that does not exist.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Totem Marine Tug & Barge, Inc. v. Alyeska Pipeline Service Co.",
      "cite": "584 P.2d 15 (Alaska 1978)",
      "subject": "Contracts",
      "audioId": "0ZXEGrJwhk0",
      "audioTitle": "Totem Marine v. Alyeska: Economic Duress",
      "ph": "Totem Marine chartered its barges to Alyeska during construction of the trans-Alaska pipeline. When Alyeska delayed settling Totem's final invoices, Totem — pressed by creditors and unable to meet payroll — signed a settlement and release for far less than it claimed. Totem then sued to void the release for economic duress; the trial court granted Alyeska summary judgment.",
      "facts": "Totem alleged Alyeska knew of its desperate financial condition and deliberately slow-paid the charter hire, threatening to withhold payment altogether unless Totem accepted a steep discount and signed a general release. Facing collapse, Totem signed.",
      "issue": "Whether a settlement and release procured by withholding money admittedly owed, from a party known to be in financial distress with no reasonable alternative, is voidable for economic duress.",
      "holding": "The claim could proceed; summary judgment for Alyeska was reversed.",
      "reasoning": "The Alaska Supreme Court framed economic duress as (1) an unlawful or wrongful threat, (2) financial distress caused or exploited by the threat, and (3) the absence of any reasonable alternative but to assent. Bad-faith delay in paying, used as leverage against a party known to be desperate, can be wrongful, and on this record a jury could find all three elements.",
      "rule": "A contract or release is voidable for economic duress where a wrongful threat leaves the victim in financial distress with no reasonable alternative but to assent.",
      "disp": "Reversed and remanded.",
      "sig": "The leading American economic-duress case, supplying the three-element test used across the contracts curriculum.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Thompson v. Libby",
      "cite": "34 Minn. 374, 26 N.W. 1 (1885)",
      "subject": "Contracts",
      "audioId": "RofFkoNSptE",
      "audioTitle": "Thompson v. Libby: The Parol Evidence Rule",
      "ph": "Libby bought a quantity of logs under a written contract. At trial he offered evidence of an oral warranty of the logs' quality made at the time of contracting. The trial court excluded the evidence under the parol evidence rule, and the Minnesota Supreme Court affirmed.",
      "facts": "The written agreement described the logs, the quantity, and the price, and was silent about quality or warranty. Libby claimed the sellers had orally warranted the logs to be of a certain grade and sought to prove the warranty to support his claim.",
      "issue": "Whether parol evidence of an oral warranty is admissible when the parties' written contract, complete on its face, covers the sale but says nothing about warranty.",
      "holding": "No. The evidence was properly excluded.",
      "reasoning": "The court held that where the writing appears to be a complete expression of the parties' agreement, the court judges completeness from the writing itself, and extrinsic evidence of additional terms — even consistent ones — is inadmissible. To allow a party to add a warranty by parol would let oral testimony rewrite every integrated contract.",
      "rule": "If a written contract appears complete on its face, parol evidence of additional terms is barred; integration is judged from the four corners of the writing (the classic Williston approach).",
      "disp": "Affirmed.",
      "sig": "The canonical four-corners parol evidence case, paired in the casebooks against the contextual approach of Pacific Gas and Trident Center.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Ray v. William G. Eurice & Bros.",
      "cite": "201 Md. 115, 93 A.2d 272 (1952)",
      "subject": "Contracts",
      "audioId": "uMrkWUao9w4",
      "audioTitle": "Ray v. Eurice: The Signature Rule",
      "ph": "The Rays contracted with Eurice Bros. to build a house. The builders signed a written contract that incorporated one set of specifications, then refused to perform, claiming they had agreed only to a different set of specifications and had not read the document they signed. The Rays sued, and the Maryland Court of Appeals decided whether the signed writing bound the builders.",
      "facts": "Negotiations produced two sets of specifications. The final written contract, signed by both sides, expressly referenced the Rays' specifications. The builders testified they believed the contract contained their own specifications and that they had signed without reading it carefully.",
      "issue": "Whether a party who signs a written contract is bound by its terms even though he did not read them and privately understood the agreement differently.",
      "holding": "Yes. The builders were bound by the writing they signed.",
      "reasoning": "Under the objective theory of contracts, assent is judged by outward manifestations, not secret intent. Absent fraud, duress, or mutual mistake, a competent party who signs a document manifests assent to its contents; his failure to read is no defense, for otherwise no signed contract would be safe.",
      "rule": "A party who signs a contract is bound by its terms under the objective theory of assent, regardless of whether he read or privately understood them differently, absent fraud, duress, or mutual mistake.",
      "disp": "Affirmed (judgment for the owners).",
      "sig": "The classic objective-theory case — the reason 'I didn't read it' is not a defense — taught in the first weeks of every contracts course.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Ricketts v. Scothorn",
      "cite": "57 Neb. 51, 77 N.W. 365 (1898)",
      "subject": "Contracts",
      "audioId": "qtjCeNyWl_w",
      "audioTitle": "Ricketts v. Scothorn: Grandfather's Promise",
      "ph": "Katie Scothorn sued her grandfather's estate on his promissory note for $2,000. The estate defended that the note lacked consideration because the grandfather received nothing in return; the Nebraska Supreme Court decided whether her forbearance supplied the missing element.",
      "facts": "The grandfather told Katie, who worked for wages at a paper mill, that she need never work again and gave her a note for $2,000 at six percent so she could live on the interest. Relying on the promise, she quit her job. After his death, the executor refused to pay.",
      "issue": "Whether a granddaughter's quitting her employment in reliance on her grandfather's promise makes the promise enforceable.",
      "holding": "Yes. The note was enforceable.",
      "reasoning": "The court reasoned that the grandfather induced his granddaughter to surrender her employment and her right to work — a detriment incurred at his request and in reliance on his promise. Having intentionally influenced her to change her position, his estate was estopped to deny consideration; equity treats the requested forbearance as enough.",
      "rule": "Forbearance from lawful employment, given up at the promisor's request and in reliance on the promise, supports enforcement — the historical root of promissory estoppel under Restatement § 90.",
      "disp": "Affirmed (judgment for the granddaughter).",
      "sig": "The grandfather case of promissory estoppel: the nineteenth-century decision every contracts student meets on the road to § 90.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Riley v. Capital Airlines, Inc.",
      "cite": "185 F. Supp. 165 (S.D. Ala. 1960)",
      "subject": "Contracts",
      "audioId": "HwB29HL2w1Q",
      "audioTitle": "Riley v. Capital Airlines: The Statute of Frauds",
      "ph": "Riley sued Capital Airlines in the Southern District of Alabama, claiming breach of an oral five-year contract. Capital denied any long-term contract existed and invoked Alabama's Statute of Frauds; the case was tried to the court.",
      "facts": "Riley alleged that in August 1956 Capital's representative orally agreed to buy all its water-methanol requirements at Mobile, Alabama, from him for five years, with a renewal option. Relying on the deal, Riley bought equipment and facilities. Capital said the parties dealt only through blanket purchase orders; it changed its procurement system in 1957 and cancelled the orders in 1958.",
      "issue": "Whether an oral five-year supply contract, partly performed, is enforceable despite the Statute of Frauds' one-year provision.",
      "holding": "The contract was proved, but its unexecuted portion was unenforceable: part performance does not remove the executory portion of an oral contract from the Alabama Statute of Frauds.",
      "reasoning": "The court found the parties had in fact made the five-year agreement, but held that Alabama law takes only the executed portion out of the statute. Riley could be paid for performance already rendered and recover expenditures reasonably made in preparation, but he could not enforce the remaining years of an oral contract not performable within one year.",
      "rule": "An oral contract not performable within one year is unenforceable as to its executory portion under the Statute of Frauds, even after part performance; recovery is limited to the executed portion and reasonable preparation expenditures.",
      "disp": "Judgment for the plaintiff in part (executed portion only).",
      "sig": "A staple Statute of Frauds teaching case on the one-year rule and the limits of the part-performance doctrine in contract (as opposed to land) cases.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Step-Saver Data Systems, Inc. v. Wyse Technology",
      "cite": "939 F.2d 91 (3d Cir. 1991)",
      "subject": "Contracts",
      "audioId": "aHJY5GwMX6A",
      "audioTitle": "Step-Saver v. Wyse: The Box-Top License",
      "ph": "Step-Saver, a software reseller, bought copies of a terminal-emulation program by telephone order and sued when the software failed, claiming breach of warranty. The sellers pointed to a license printed on each program box disclaiming warranties. The Third Circuit decided whether the box-top terms were part of the contract under UCC § 2-207.",
      "facts": "Step-Saver ordered by phone, paid invoices that contained no license terms, and received boxes bearing a 'box-top license' stating that opening the package accepted terms disclaiming all warranties and limiting remedies. The disclaimers had never been mentioned in the parties' negotiations.",
      "issue": "Whether box-top license terms delivered with the goods become part of the parties' contract under UCC § 2-207.",
      "holding": "No. The box-top terms were not part of the agreement, and the warranty claims could proceed.",
      "reasoning": "The court held the parties' contract was formed through their conduct — order, shipment, and payment — before the box-top terms appeared. Treated as proposals for additional terms, warranty disclaimers materially alter the contract and so do not become part of it under § 2-207(2)(b); treated as a counteroffer, they were never expressly assented to. Either way, the disclaimers failed.",
      "rule": "Shrinkwrap or box-top terms that materially alter the bargain do not become part of a contract under UCC § 2-207 absent the buyer's express assent (the pre-ProCD rule of the Third Circuit).",
      "disp": "Affirmed (judgment for the buyer on the contract-formation issue).",
      "sig": "The leading battle-of-the-forms case for software licensing — the necessary counterpoint to ProCD v. Zeidenberg's contrary Seventh Circuit approach.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "State Rubbish Collectors Association v. Siliznoff",
      "cite": "38 Cal. 2d 330, 240 P.2d 282 (1952)",
      "subject": "Torts",
      "audioId": "QWfPSLrfcYA",
      "audioTitle": "Siliznoff: Threats and Emotional Distress",
      "ph": "Siliznoff, a rubbish collector who had taken over a customer's route, signed promissory notes to the collectors' association after its agents threatened him. He sued to cancel the notes and for his resulting distress; the association cross-claimed on the notes. The California Supreme Court decided whether intentionally inflicted emotional distress was actionable.",
      "facts": "Association representatives confronted Siliznoff at a board meeting and threatened to beat him up, destroy his truck, and ruin his business unless he paid over the value of the route he had taken. Frightened, he signed the notes and then suffered severe emotional and physical distress — nausea, headaches, and inability to work.",
      "issue": "Whether a plaintiff may recover for severe emotional distress intentionally inflicted by threats, absent a contemporaneous physical impact.",
      "holding": "Yes. Liability for intentional infliction of emotional distress was recognized, and the judgment for Siliznoff was affirmed.",
      "reasoning": "Justice Traynor's opinion held that one who intentionally subjects another to threats of physical harm, intending to cause fright, is liable for the resulting severe emotional distress and any bodily harm it produces, even without physical impact. The law protects peace of mind against extreme and outrageous coercion, and the jury could find the association's threats crossed that line.",
      "rule": "Intentional infliction of emotional distress is actionable where the defendant, by extreme and outrageous conduct, intentionally or recklessly causes severe emotional distress — physical impact is not required.",
      "disp": "Affirmed.",
      "sig": "The foundational American IIED decision, through which California adopted Restatement § 46 and freed the tort from the impact rule.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Soule v. General Motors Corp.",
      "cite": "8 Cal. 4th 548, 882 P.2d 298 (1994)",
      "subject": "Torts",
      "audioId": "diOnvtDmZrU",
      "audioTitle": "Soule v. GM: Design Defect Tests",
      "ph": "Soule was injured when her GM car collided with another vehicle; she claimed a design defect in the wheel and suspension assembly made her injuries worse. A jury, instructed on the consumer-expectations test, found for her. The Court of Appeal affirmed; the California Supreme Court reviewed which design-defect test applies to complex products.",
      "facts": "The alleged defect involved the car's frame and wheel assembly collapsing in a particular way during the crash — a failure mode whose safety ordinary consumers have no everyday basis to judge. Both sides presented competing expert testimony about the design's risks and benefits.",
      "issue": "Whether a design-defect claim may be submitted on the consumer-expectations test when the product's safety performance is beyond the common experience of ordinary consumers.",
      "holding": "No. The consumer-expectations instruction was error; the judgment was reversed and the case remanded for trial under the risk-benefit test.",
      "reasoning": "The court clarified Barker v. Lull: the consumer-expectations test is available only where the product's failure is within ordinary consumers' common experience, so that the minimum safety they expect can be inferred. Where complex questions of engineering and crashworthiness are involved, defect must be proved under the risk-benefit test, weighing the design's risks against its benefits with the burden allocation Barker prescribes.",
      "rule": "In California, the consumer-expectations test applies only when ordinary experience permits an inference about a product's expected safety; complex design cases are governed by the risk-benefit test.",
      "disp": "Reversed and remanded.",
      "sig": "The controlling California design-defect case, defining the boundary between the consumer-expectations and risk-benefit tests used in products-liability practice nationwide.",
      "src": "@OwlOrderCaseFiles"
    },
    {
      "name": "Symphony Space, Inc. v. Pergola Properties, Inc.",
      "cite": "88 N.Y.2d 466, 669 N.E.2d 799 (1996)",
      "subject": "Real Property",
      "audioId": "-3fxJ0eOsEg",
      "audioTitle": "Symphony Space v. Pergola: Perpetuities",
      "ph": "Symphony Space, a performing-arts organization, held a long lease of a Broadway theater property with an option to purchase. When it sought to exercise rights under the arrangement, the landlord's successors argued the option violated the Rule Against Perpetuities. The New York Court of Appeals decided the option's fate.",
      "facts": "The parties — sophisticated, counseled commercial actors — structured a 99-year lease with a purchase option exercisable at a time that could extend beyond the perpetuities period. The option was not tied to a life in being that would guarantee timely vesting, and no saving clause rescued it.",
      "issue": "Whether a purchase option in a commercial lease that may be exercised beyond the perpetuities period is void under the Rule Against Perpetuities.",
      "holding": "Yes. The option violated the Rule and was void.",
      "reasoning": "The court applied New York's strict common-law Rule Against Perpetuities as reformed by statute: an option to purchase real property is subject to the Rule, and the statutory saving devices did not cure an option that could vest too remotely. The court declined to rewrite a bargain struck by sophisticated parties who could have drafted within the period.",
      "rule": "In New York, a purchase option that may be exercised beyond lives in being plus twenty-one years violates the Rule Against Perpetuities and is void, even in a commercial lease between sophisticated parties.",
      "disp": "Affirmed (option declared void).",
      "sig": "New York's modern perpetuities landmark — proof that the Rule still voids real commercial deals, and the casebook's closing word on options and the Rule.",
      "src": "@OwlOrderCaseFiles"
    }
  );

  /* ---- push new briefs (skip any name already in the collection) ---- */
  function normName(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  if (typeof window !== "undefined" && window.CASE_BRIEFS) {
    var have = {};
    window.CASE_BRIEFS.forEach(function (b) { have[normName(b.name)] = true; });
    NEW_BRIEFS.forEach(function (b) {
      if (have[normName(b.name)]) return;
      have[normName(b.name)] = true;
      window.CASE_BRIEFS.push(b);
    });
  }

  /* ================= CASE AUDIO LINKS (all 70 new audios) ================
     Keys are the collection's stored brief names (normalized). Only sets
     audioId / audioTitle where the brief has none — never overwrites. */
  var CASE_AUDIO_LINKS = {
    "unitedstatesvdarby": ["PcyvhCzcZ7w", "United States v. Darby: Commerce Clause Power"],
    "unitedstatesvbagley": ["EAzKwdkCT_c", "United States v. Bagley: Hidden ATF Payments"],
    "unitedmineworkersvgibbs": ["RQZTKkbAnDA", "United Mine Workers v. Gibbs: Supplemental Jurisdiction"],
    "tulkvmoxhay": ["Vd5hV7cYCF8", "Tulk v. Moxhay: Equitable Servitudes"],
    "transatlanticfinancingcorpvunitedstates": ["ZsLR3lkg5ig", "Transatlantic Financing v. United States: Impossibility"],
    "tinkervdesmoinesindependentcommunityschooldistrict": ["IysifWiur68", "Tinker v. Des Moines: Black Armbands"],
    "texasvjohnson": ["RyzK4M9QNpo", "Texas v. Johnson: Flag Burning Is Speech"],
    "tennesseevstreet": ["msEQp7FreWY", "Tennessee v. Street: Confession and Confrontation"],
    "tisonvarizona": ["kuXPC2OIzj8", "Tison v. Arizona: Death for Accomplices"],
    "thecivilrightscases": ["DPVEtINAtIs", "The Civil Rights Cases: Private Discrimination"],
    "trammelvunitedstates": ["xpIOLfxCMGU", "Trammel v. United States: Spousal Privilege"],
    "timeincvhill": ["6P0GFd-Howo", "Time, Inc. v. Hill: Privacy vs. the Press"],
    "printzvunitedstates": ["ET05Hjc720M", "Printz v. United States: The Anti-Commandeering Rule"],
    "providenttradesmensbanktrustcovpatterson": ["tKj8YtF88xY", "Provident Tradesmens v. Patterson: Indispensable Parties"],
    "richardsonvmarsh": ["yMYDsvtcDwc", "Richardson v. Marsh: The Redacted Confession"],
    "rockvarkansas": ["yx2zs6Q8u4g", "Rock v. Arkansas: Hypnotically Refreshed Testimony"],
    "romervevans": ["qlYnX38FCYw", "Romer v. Evans: The Animus Exception"],
    "smithvarizona": ["F_vlLeuIfBw", "Smith v. Arizona: The Substitute Expert"],
    "taylorvillinois": ["MJ5ap3xyCl8", "Taylor v. Illinois: Excluding the Surprise Witness"],
    "taylorvcaldwell": ["m4cwAneeVvQ", "Taylor v. Caldwell: The Fire That Changed Contract Law"],
    "swidlerberlinvunitedstates": ["XGU8aoUCuJo", "Swidler & Berlin v. United States: Privilege After Death"],
    "sullivanvoconnor": ["_wQtXln_ws8", "Sullivan v. O'Connor: A Doctor's Broken Promise"],
    "strawbridgevcurtiss": ["GVNwkJSvAUM", "Strawbridge v. Curtiss: Complete Diversity"],
    "staplesvunitedstates": ["pTG7W8mdNiY", "Staples v. United States: The Innocent Mind and Mens Rea"],
    "stambovskyvackley": ["6jQmHDXr3yM", "Stambovsky v. Ackley: The Haunted House Contract"],
    "sommervkridel": ["jDt2L2mKR9w", "Sommer v. Kridel: A Landlord's Duty to Mitigate"],
    "spillervmackereth": ["RXE1M2_Fa-0", "Spiller v. Mackereth: Changing Locks Is Not Ouster"],
    "tridentcentervconnecticutgenerallifeinsuranceco": ["VDgGu52RrlM", "Trident Center v. Connecticut General: Parol Evidence"],
    "rockinghamcountyvlutenbridgeco": ["HhCYr2aktrE", "Luten Bridge: The Duty to Mitigate"]
  };
  if (typeof window !== "undefined" && window.CASE_BRIEFS) {
    window.CASE_BRIEFS.forEach(function (b) {
      if (b.audioId) return;
      var link = CASE_AUDIO_LINKS[normName(b.name)];
      if (link) { b.audioId = link[0]; b.audioTitle = link[1]; }
    });
  }

  /* ---- the same 70 audios, keyed by channel case name, for chapter
         case briefs (ch.caseBrief / ch.caseTitle): link only if missing ---- */
  var CHAPTER_CASE_AUDIO = [
    ["United States v. Darby", "PcyvhCzcZ7w", "United States v. Darby: Commerce Clause Power"],
    ["United States v. Bagley", "EAzKwdkCT_c", "United States v. Bagley: Hidden ATF Payments"],
    ["United Mine Workers v. Gibbs", "RQZTKkbAnDA", "United Mine Workers v. Gibbs: Supplemental Jurisdiction"],
    ["Tulk v. Moxhay", "Vd5hV7cYCF8", "Tulk v. Moxhay: Equitable Servitudes"],
    ["Transatlantic Financing v. United States", "ZsLR3lkg5ig", "Transatlantic Financing v. United States: Impossibility"],
    ["Tinker v. Des Moines", "IysifWiur68", "Tinker v. Des Moines: Black Armbands"],
    ["Texas v. Johnson", "RyzK4M9QNpo", "Texas v. Johnson: Flag Burning Is Speech"],
    ["Tennessee v. Street", "msEQp7FreWY", "Tennessee v. Street: Confession and Confrontation"],
    ["Tison v. Arizona", "kuXPC2OIzj8", "Tison v. Arizona: Death for Accomplices"],
    ["The Civil Rights Cases", "DPVEtINAtIs", "The Civil Rights Cases: Private Discrimination"],
    ["Trammel v. United States", "xpIOLfxCMGU", "Trammel v. United States: Spousal Privilege"],
    ["Time, Inc. v. Hill", "6P0GFd-Howo", "Time, Inc. v. Hill: Privacy vs. the Press"],
    ["Printz v. United States", "ET05Hjc720M", "Printz v. United States: The Anti-Commandeering Rule"],
    ["Provident Tradesmens v. Patterson", "tKj8YtF88xY", "Provident Tradesmens v. Patterson: Indispensable Parties"],
    ["Richardson v. Marsh", "yMYDsvtcDwc", "Richardson v. Marsh: The Redacted Confession"],
    ["Rock v. Arkansas", "yx2zs6Q8u4g", "Rock v. Arkansas: Hypnotically Refreshed Testimony"],
    ["Romer v. Evans", "qlYnX38FCYw", "Romer v. Evans: The Animus Exception"],
    ["Smith v. Arizona", "F_vlLeuIfBw", "Smith v. Arizona: The Substitute Expert"],
    ["Taylor v. Illinois", "MJ5ap3xyCl8", "Taylor v. Illinois: Excluding the Surprise Witness"],
    ["Taylor v. Caldwell", "m4cwAneeVvQ", "Taylor v. Caldwell: The Fire That Changed Contract Law"],
    ["Swidler & Berlin v. United States", "XGU8aoUCuJo", "Swidler & Berlin v. United States: Privilege After Death"],
    ["Sullivan v. O'Connor", "_wQtXln_ws8", "Sullivan v. O'Connor: A Doctor's Broken Promise"],
    ["Strawbridge v. Curtiss", "GVNwkJSvAUM", "Strawbridge v. Curtiss: Complete Diversity"],
    ["Staples v. United States", "pTG7W8mdNiY", "Staples v. United States: The Innocent Mind and Mens Rea"],
    ["Stambovsky v. Ackley", "6jQmHDXr3yM", "Stambovsky v. Ackley: The Haunted House Contract"],
    ["Sommer v. Kridel", "jDt2L2mKR9w", "Sommer v. Kridel: A Landlord's Duty to Mitigate"],
    ["Spiller v. Mackereth", "RXE1M2_Fa-0", "Spiller v. Mackereth: Changing Locks Is Not Ouster"],
    ["United States v. Gerhart", "tCtKgX-k7Bw", "United States v. Gerhart: Photocopied Forgeries"],
    ["United States v. Frazier", "VP0oU4fyv9M", "United States v. Frazier: The Gatekeeper"],
    ["United States v. Frady", "wlfMW7n5ncs", "United States v. Frady: The Cost of Silence"],
    ["United States v. Feliz", "_S4j4S0pCMA", "United States v. Feliz: A Confession Under Threat"],
    ["United States v. Dunnigan", "AGOlGBSx2_U", "United States v. Dunnigan: Lying on the Stand"],
    ["United States v. Duffy", "ykBTcg331Vs", "United States v. Duffy: The Shirt in the Trunk"],
    ["United States v. Harper", "_tFDwxBEj08", "United States v. Harper: High Seas Interdiction"],
    ["United States v. Briley", "yf8qjtN4XC4", "United States v. Briley: Assaulting a Federal Officer"],
    ["United States v. Beechum", "Exe8Jsj5zGA", "United States v. Beechum: Other Acts Evidence"],
    ["United States v. Agurs", "_yvghPlKP-0", "United States v. Agurs: What Prosecutors Must Disclose"],
    ["Tunkl v. Regents", "9nwPWuvcmz8", "Tunkl v. Regents: The Hospital Release"],
    ["Trump v. Slaughter", "119Csg5L_P4", "Trump v. Slaughter: Removal Power"],
    ["Trinity Lutheran Church of Columbia, Inc. v. Comer", "PWD7wB1TA5k", "Trinity Lutheran v. Comer: The Playground Case"],
    ["Trimarco v. Klein", "nBz9_l58ZSk", "Trimarco v. Klein: The Shattered Glass Door"],
    ["Trident Center v. Connecticut General Life Insurance Co.", "VDgGu52RrlM", "Trident Center v. Connecticut General: Parol Evidence"],
    ["Tennessee v. Lane", "FcghxezFa3A", "Tennessee v. Lane: Access to the Courts"],
    ["Tedla v. Ellman", "UyRdjNyTC18", "Tedla v. Ellman: Walking Against the Statute"],
    ["Taylor v. Vallelunga", "-jlrc_At490", "Taylor v. Vallelunga: The Daughter Who Watched"],
    ["Taylor v. State Farm Mutual Automobile Insurance Co.", "ImJJyBgHRLY", "Taylor v. State Farm: The Release"],
    ["Taylor v. Johnston", "KDVkuh8VTQM", "Taylor v. Johnston: Election After Breach"],
    ["Totem Marine Tug & Barge, Inc. v. Alyeska Pipeline Service Co.", "0ZXEGrJwhk0", "Totem Marine v. Alyeska: Economic Duress"],
    ["Thompson v. Libby", "RofFkoNSptE", "Thompson v. Libby: The Parol Evidence Rule"],
    ["Puckett v. United States", "qzaIe_8Li5A", "Puckett v. United States: The Broken Plea Deal"],
    ["Randi W. v. Muroc Joint Unified School District", "1m8CLweh2zo", "Randi W.: The Recommendation Letter Case"],
    ["R.A.V. v. City of St. Paul", "i7xBriDlgvc", "R.A.V. v. City of St. Paul: Cross Burning"],
    ["Ray v. William G. Eurice & Bros.", "uMrkWUao9w4", "Ray v. Eurice: The Signature Rule"],
    ["Reed v. Reed", "4_QuD0kkgs8", "Reed v. Reed: First Sex Discrimination Case"],
    ["Reed v. Town of Gilbert", "lIoh1aqf154", "Reed v. Town of Gilbert: The Sign Code Case"],
    ["Republic of the Philippines v. Pimentel", "hZwIORYEt1E", "Republic of the Philippines v. Pimentel: Indispensable Parties"],
    ["Ricketts v. Scothorn", "qtjCeNyWl_w", "Ricketts v. Scothorn: Grandfather's Promise"],
    ["Riley v. Capital Airlines, Inc.", "HwB29HL2w1Q", "Riley v. Capital Airlines: The Statute of Frauds"],
    ["Roberts v. Ring", "CfzY5NUvQCc", "Roberts v. Ring: The Old Man and the Child"],
    ["Roberts v. United States Jaycees", "JiYb4be2AU8", "Roberts v. Jaycees: Forced Inclusion"],
    ["Robinson v. Lindsay", "AjQsldBNi9g", "Robinson v. Lindsay: The Snowmobile Standard"],
    ["Rockingham County v. Luten Bridge Co.", "HhCYr2aktrE", "Luten Bridge: The Duty to Mitigate"],
    ["Rosenbloom v. Metromedia, Inc.", "6aI63odEthA", "Rosenbloom v. Metromedia: News of Public Interest"],
    ["Rucho v. Common Cause", "XsraaQdlrBA", "Rucho v. Common Cause: Gerrymandering Goes Unchecked"],
    ["Symphony Space, Inc. v. Pergola Properties, Inc.", "-3fxJ0eOsEg", "Symphony Space v. Pergola: Perpetuities"],
    ["Strauss v. Belle Realty Co.", "IJlKQB5BpHk", "Strauss v. Belle Realty: Blackout Duties"],
    ["Step-Saver Data Systems, Inc. v. Wyse Technology", "aHJY5GwMX6A", "Step-Saver v. Wyse: The Box-Top License"],
    ["State Rubbish Collectors Association v. Siliznoff", "QWfPSLrfcYA", "Siliznoff: Threats and Emotional Distress"],
    ["Soule v. General Motors Corp.", "diOnvtDmZrU", "Soule v. GM: Design Defect Tests"],
    ["South Carolina State Highway Department v. Barnwell Brothers", "zz49vsbXV_8", "Barnwell Brothers: Truck Weights and the Dormant Commerce Clause"]
  ];
  SUBJECTS_DATA.forEach(function (subj) {
    subj.chapters.forEach(function (ch) {
      var names = [];
      if (ch.caseBrief && ch.caseBrief.title) names.push(ch.caseBrief.title);
      if (ch.caseTitle) names.push(ch.caseTitle);
      if (!names.length) return;
      CHAPTER_CASE_AUDIO.forEach(function (row) {
        var key = normName(row[0]);
        var hit = names.some(function (n) {
          var nn = normName(n);
          return nn === key || nn.indexOf(key) === 0;
        });
        if (!hit) return;
        if (ch.caseBrief && !ch.caseBrief.audioVideoId) ch.caseBrief.audioVideoId = row[1];
        if (ch.caseTitle && !ch.caseAudioId) ch.caseAudioId = row[1];
      });
    });
  });
})();
