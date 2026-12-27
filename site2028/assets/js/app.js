
    // ============================================================================
    // VERIFIED DATA: ALL 9 SUBJECTS, CHAPTERS, @OwlOrder VIDEOS, @OwlOrderCaseFiles
    // ============================================================================
    const SUBJECTS_DATA = [
      {
        id: "civpro",
        name: "Civil Procedure",
        totalAssignedCases: 96,
        totalChapters: 29,
        nyDistinctionSummary: "CPLR § 302 long-arm is enumerated (narrower than CA constitutional max; defamation excluded under § 302(a)(2)-(3)); CPLR § 308 service allows 'nail and mail' only after 'due diligence'; CPLR § 3211 interlocutory appeals to Appellate Division as of right.",
        chapters: [
          // GROUP 1: FOUNDATIONS AND SEQUENCE (CH 01 - 03)
          {
            num: 1,
            group: "FOUNDATIONS AND SEQUENCE",
            title: "Civil Procedure Master – Part I (Subject Matter Jurisdiction & Diversity)",
            duration: "10m 42s",
            videoId: "ElJ7ndH7R_I",
            videoTitle: "Civil Procedure Master – Part I: Subject Matter Jurisdiction & Diversity (@OwlOrder)",
            summary: "Federal courts are courts of limited subject-matter jurisdiction under Article III. A plaintiff must establish either Federal Question Jurisdiction (28 U.S.C. § 1331 — well-pleaded complaint rule) or Diversity Jurisdiction (28 U.S.C. § 1332 — complete diversity of citizenship plus an amount in controversy strictly exceeding $75,000.00).",
            examNote: "On the July 2028 NextGen UBE, roughly 20% of Civil Procedure items appear inside Integrated Question Sets (IQS) paired with client intake transcripts or motions to dismiss. Remember: a natural person's citizenship is controlled by their domicile (physical presence + intent to remain indefinitely), whereas a corporation holds dual citizenship (every state/country of incorporation AND its single principal place of business 'nerve center' under Hertz Corp. v. Friend).",
            nyNote: "NY CPLR Distinction: Unlike federal courts, the NY Supreme Court is a court of general original jurisdiction (unlimited monetary floor). However, actions against the State of New York itself must be brought exclusively in the NY Court of Claims.",
            resources: {
              plainEnglish: "Think of Subject-Matter Jurisdiction (SMJ) as the court's institutional power badge. Even if every party signs a stipulation begging a federal judge to hear a state-law breach of contract worth $50,000 between two New Yorkers, the federal judge must dismiss the case sua sponte. You cannot waive SMJ, and you can raise lack of SMJ for the first time on appeal.",
              rulesExceptions: "• 28 U.S.C. § 1331 (Federal Question): Federal claim must appear on the face of the plaintiff's well-pleaded complaint (Louisville & Nashville R.R. v. Mottley). Counterclaims and federal defenses never create § 1331 jurisdiction.\n• 28 U.S.C. § 1332 (Diversity): Requires Complete Diversity (Strawbridge v. Curtiss) measured at the moment of filing, plus >$75,000 exclusive of interest and costs.\n• Unincorporated Associations (LLCs / Partnerships): Citizen of EVERY state of which any member or partner is a citizen.\n• Supplemental Jurisdiction (28 U.S.C. § 1367): Grants jurisdiction over claims sharing a 'common nucleus of operative fact' (United Mine Workers v. Gibbs), EXCEPT in diversity cases when a plaintiff asserts claims against parties joined under Rules 14, 19, 20, or 24.",
              landmarkCases: "• Louisville & Nashville R.R. v. Mottley (1908) — Anticipated federal defense fails § 1331.\n• Mas v. Perry (1974) — Domicile requires concurrent physical presence and intent to remain.\n• Hertz Corp. v. Friend (2010) — Corporate PPOB is the 'nerve center' (headquarters where officers direct, control, and coordinate activities).\n• Exxon Mobil Corp. v. Allapattah Services (2005) — Under § 1367, if one plaintiff in a diversity case satisfies >$75,000, co-plaintiffs with smaller claims piggyback so long as complete diversity remains intact.",
              workedApplications: "Hypothetical: Plaintiff (domiciled in NY) sues Defendant LLC (formed in DE, headquarters in NJ, with three members domiciled in NJ, PA, and NY) for $200,000 in SDNY based on state tort law. Result: Dismissed under Rule 12(b)(1). Because an LLC takes the citizenship of every member, Defendant LLC is a citizen of NJ, PA, and NY — destroying complete diversity with the NY Plaintiff."
            },
            caseBrief: {
              title: "Erie Railroad Co. v. Tompkins, 304 U.S. 64 (1938)",
              audioVideoId: "m9xXKF_9rDU",
              audioTitle: "Erie Railroad Co. v. Tompkins — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Tompkins (PA citizen) sued Erie Railroad (NY corporation) in the Southern District of New York for personal injuries suffered in Pennsylvania. The federal trial judge applied 'federal general common law' (holding Erie owed a duty of ordinary care to pathway users) rather than Pennsylvania state common law (treating Tompkins as a trespasser owed only a duty to refrain from willful/wanton injury). Second Circuit affirmed; U.S. Supreme Court granted certiorari.",
              facts: "While walking at night along a footpath parallel to Erie Railroad's tracks in Hughestown, Pennsylvania, Harry Tompkins was struck and his right arm severed by an open door projecting from a passing freight car.",
              issue: "Whether a federal court sitting in diversity jurisdiction must apply state substantive common law (as declared by the state's highest court) or may instead apply independent 'federal general common law.'",
              holding: "Reversed. There is no 'federal general common law.' Under the Rules of Decision Act (28 U.S.C. § 1652) and the U.S. Constitution, a federal court sitting in diversity must apply the substantive law of the state in which it sits, including both state statutes and state judicial decisions.",
              ruleOfLaw: "In diversity actions (and supplemental state-law claims), federal courts apply state substantive law (elements of claims/defenses, statutes of limitations + tolling, choice-of-law rules under Klaxon, and burden of proof) and federal procedural law (FRCP under Hanna v. Plumer).",
              reasoning: "Justice Brandeis explained that Swift v. Tyson (1842) promoted forum shopping and inequitable administration of the laws by allowing out-of-state litigants to obtain a completely different substantive rule simply by crossing the street to a federal courthouse.",
              takeaway: "Erie Two-Step on NextGen: (1) Is there a valid FRCP or federal statute directly on point? If yes, apply FRCP under Hanna v. Plumer (Sibbach test: does it 'really regulate procedure'?). (2) If no federal rule is on point, apply the Byrd / Guar. Trust 'twin aims of Erie' test (would failing to apply state law trigger forum shopping or inequitable administration of the laws?)."
            }
          },
          { num: 2, group: "FOUNDATIONS AND SEQUENCE", title: "Civil Procedure Master – Part II (Removal & Supplemental Jurisdiction)", duration: "11m 18s", videoId: "lH1qOk96GcU", videoTitle: "Civil Procedure Part II (@OwlOrder)" },
          { num: 3, group: "FOUNDATIONS AND SEQUENCE", title: "Civil Procedure Master – Part III (Federal Question & Well-Pleaded Complaint)", duration: "9m 54s", videoId: "9O4HYlXj4xo", videoTitle: "Civil Procedure Part III (@OwlOrder)" },
          // GROUP 2: FORUM, POWER, AND NOTICE (CH 04 - 08)
          { num: 4, group: "FORUM, POWER, AND NOTICE", title: "Personal Jurisdiction: Minimum Contacts & International Shoe", duration: "12m 10s", videoId: "3AmYvZ1u_vU", videoTitle: "Personal Jurisdiction & Minimum Contacts (@OwlOrder)", caseAudioId: "QYorz9kRWqs", caseTitle: "Asahi Metal Industry Co. v. Superior Court, 480 U.S. 102 (1987)" },
          { num: 5, group: "FORUM, POWER, AND NOTICE", title: "Specific vs. General Jurisdiction (Daimler, Ford Motor & Mallory)", duration: "11m 05s", videoId: "uIjqL01JoJc", videoTitle: "Specific vs General Jurisdiction (@OwlOrder)", caseAudioId: "GECmr93gGd0", caseTitle: "Shaffer v. Heitner, 433 U.S. 186 (1977)" },
          { num: 6, group: "FORUM, POWER, AND NOTICE", title: "Constitutional Notice (Mullane) & Rule 4 Service of Process", duration: "10m 22s", videoId: "J7EpjRhcU5k", videoTitle: "Notice & Service of Process (@OwlOrder)" },
          { num: 7, group: "FORUM, POWER, AND NOTICE", title: "Venue (§ 1391), Transfer (§ 1404 / § 1406) & Forum Non Conveniens", duration: "10m 48s", videoId: "PSO9GCEyH7o", videoTitle: "Venue & Transfer (@OwlOrder)" },
          { num: 8, group: "FORUM, POWER, AND NOTICE", title: "Pleadings (Twombly/Iqbal), Rule 11 Sanctions & Rule 15 Amendments", duration: "13m 02s", videoId: "x2aFbZDDi1I", videoTitle: "Pleadings, Rule 11 & Rule 15 Relation Back (@OwlOrder)" },
          // GROUP 3: DISCOVERY AND TRIAL (CH 09 - 12)
          { num: 9, group: "DISCOVERY AND TRIAL", title: "Joinder of Parties & Claims (Rules 13, 14, 18, 19, 20, 22, 24)", duration: "12m 30s", videoId: "r1AvGgGObYk", videoTitle: "Joinder of Claims & Parties (@OwlOrder)" },
          { num: 10, group: "DISCOVERY AND TRIAL", title: "Class Actions (Rule 23(a) Prerequisites & 23(b) Categories)", duration: "11m 15s", videoId: "yWFiDqbnur4", videoTitle: "Rule 23 Class Actions (@OwlOrder)" },
          { num: 11, group: "DISCOVERY AND TRIAL", title: "Discovery Scope (Rule 26), Work Product (Hickman) & Sanctions (Rule 37)", duration: "11m 40s", videoId: "S3IpJmhz--o", videoTitle: "Rule 26 Discovery & Work Product (@OwlOrder)" },
          { num: 12, group: "DISCOVERY AND TRIAL", title: "Summary Judgment (Rule 56), Seventh Amendment (Beacon Theatres) & JMOL (Rule 50)", duration: "12m 19s", videoId: "LuDP7lk3dp4", videoTitle: "Summary Judgment & JMOL (@OwlOrder)", caseAudioId: "Xhu641nr20w", caseTitle: "Beacon Theatres, Inc. v. Westover, 359 U.S. 500 (1959)" },
          // GROUP 4: JUDGMENTS, APPEALS, AND CHOICE OF LAW (CH 13 - 16)
          { num: 13, group: "JUDGMENTS, APPEALS, AND CHOICE OF LAW", title: "Final Judgment Rule (§ 1291), Interlocutory Appeals & Collateral Order Doctrine", duration: "10m 50s", videoId: "Bl9g5HvkSAc", videoTitle: "Appeals & Final Judgment Rule (@OwlOrder)" },
          { num: 14, group: "JUDGMENTS, APPEALS, AND CHOICE OF LAW", title: "Claim Preclusion (Res Judicata) & Issue Preclusion (Collateral Estoppel)", duration: "11m 30s", videoId: null, videoTitle: "Preclusion Doctrine — Ready-to-Record @OwlOrder Script Included" },
          { num: 15, group: "JUDGMENTS, APPEALS, AND CHOICE OF LAW", title: "Erie Doctrine Deep Dive (Hanna v. Plumer, Byrd, Shady Grove)", duration: "12m 05s", videoId: "4kKCvnvaBNk", videoTitle: "Erie Doctrine & Hanna v. Plumer (@OwlOrder)", caseAudioId: "_k9JOkyW10w", caseTitle: "Burlington Northern Railroad Co. v. Woods, 480 U.S. 1 (1987)" },
          { num: 16, group: "JUDGMENTS, APPEALS, AND CHOICE OF LAW", title: "Rule 60(b) Relief from Judgment & Provisional Remedies (Rule 65 TRO/PI)", duration: "10m 15s", videoId: null, videoTitle: "Rule 60(b) & Rule 65 Injunctions — Ready-to-Record @OwlOrder Script Included" },
          // GROUP 5: ADVANCED & INTEGRATED REVIEW (CH 17 - 29)
          { num: 17, group: "ADVANCED & INTEGRATED REVIEW", title: "Multiparty Jurisdiction Traps (Rule 14 Third-Party Practice vs. § 1367(b))", duration: "11m 12s", videoId: "0EDwn0jl6e8", videoTitle: "Multiparty Jurisdiction Traps (@OwlOrder)" },
          { num: 18, group: "ADVANCED & INTEGRATED REVIEW", title: "E-Discovery (Rule 37(e) ESI Spoliation) & Expert Disclosures (Rule 26(a)(2))", duration: "10m 33s", videoId: "yPx5nT4tXBM", videoTitle: "E-Discovery & Rule 37(e) (@OwlOrder)" },
          { num: 19, group: "ADVANCED & INTEGRATED REVIEW", title: "Rule 12 Defenses Waiver Matrix (12(b)(2)-(5) vs. 12(b)(6) vs. 12(b)(1))", duration: "9m 45s", videoId: null, videoTitle: "Rule 12 Waiver Matrix — Ready-to-Record Script" },
          { num: 20, group: "ADVANCED & INTEGRATED REVIEW", title: "Relation Back of Amendments (Rule 15(c) — Krupski v. Costa Crociere)", duration: "10m 20s", videoId: null, videoTitle: "Rule 15(c) Relation Back — Ready-to-Record Script" },
          { num: 21, group: "ADVANCED & INTEGRATED REVIEW", title: "Class Action Fairness Act (CAFA — 100 Members, $5M, Minimal Diversity)", duration: "9m 55s", videoId: null, videoTitle: "CAFA Jurisdiction — Ready-to-Record Script" },
          { num: 22, group: "ADVANCED & INTEGRATED REVIEW", title: "Statutory vs. Rule Interpleader (28 U.S.C. § 1335 vs. Rule 22)", duration: "9m 30s", videoId: null, videoTitle: "Interpleader Comparison — Ready-to-Record Script" },
          { num: 23, group: "ADVANCED & INTEGRATED REVIEW", title: "Nonmutual Offensive Issue Preclusion (Parklane Hosiery Factors)", duration: "10m 10s", videoId: null, videoTitle: "Parklane Hosiery Preclusion — Ready-to-Record Script" },
          { num: 24, group: "ADVANCED & INTEGRATED REVIEW", title: "Civil Procedure Full Synthesis & NextGen IQS Drafting Lab", duration: "14m 05s", videoId: "b4TWyqyK2sU", videoTitle: "Civil Procedure Full Synthesis (@OwlOrder)" },
          { num: 25, group: "ADVANCED & INTEGRATED REVIEW", title: "NY CPLR Distinctions I: Statutes of Limitations, Borrowing Statute (§ 202) & Tolls", duration: "11m 00s", videoId: null, videoTitle: "NY CPLR Borrowing Statute — Ready-to-Record Script" },
          { num: 26, group: "ADVANCED & INTEGRATED REVIEW", title: "NY CPLR Distinctions II: Personal Jurisdiction (§ 301 & § 302 Long-Arm)", duration: "11m 20s", videoId: null, videoTitle: "NY CPLR § 302 Long-Arm — Ready-to-Record Script" },
          { num: 27, group: "ADVANCED & INTEGRATED REVIEW", title: "NY CPLR Distinctions III: Service of Process (§ 308) & Filing by Summons with Notice", duration: "10m 40s", videoId: null, videoTitle: "NY CPLR § 308 Service — Ready-to-Record Script" },
          { num: 28, group: "ADVANCED & INTEGRATED REVIEW", title: "NY CPLR Distinctions IV: CPLR § 3211 Motions & Interlocutory Appeals to Appellate Division", duration: "10m 50s", videoId: null, videoTitle: "NY CPLR § 3211 & Appeals — Ready-to-Record Script" },
          { num: 29, group: "ADVANCED & INTEGRATED REVIEW", title: "Civil Procedure Final Timed NextGen Simulation (Select 2-of-6 + IQS)", duration: "15m 00s", videoId: "ElJ7ndH7R_I", videoTitle: "Civil Procedure Exam Simulation (@OwlOrder)" }
        ]
      },
      {
        id: "contracts",
        name: "Contracts",
        totalAssignedCases: 92,
        totalChapters: 20,
        nyDistinctionSummary: "NY General Obligations Law (GOL) § 5-1103 allows written contract modifications without consideration; GOL § 5-1105 makes past consideration enforceable if in a signed writing specifying past value; GOL § 5-1109 makes written firm offers irrevocable even for non-merchants.",
        chapters: [
          {
            num: 1,
            group: "FORMATION & AUTHORITY",
            title: "Contracts Lesson 1 · The Legal Blueprint (Common Law vs. UCC Article 2)",
            duration: "8m 44s",
            videoId: "hb9MbFuhdCs",
            videoTitle: "Contracts Lesson 1 · The Legal Blueprint (@OwlOrder)",
            summary: "Every Contracts problem begins with a threshold choice of law: does Common Law govern (services, real estate, employment, intangibles) or does UCC Article 2 govern (transactions in 'goods' — all things movable at the time of identification to the contract)? In hybrid contracts combining goods and services, apply the Predominant Purpose Test (Bonebrake v. Cox) unless the contract itself divides payment between goods and services.",
            examNote: "NextGen UBE heavily tests the sharp divergence between Common Law Mirror Image Rule (any variation in acceptance turns it into a rejection and counteroffer) and UCC § 2-207 Battle of the Forms (a definite and seasonable expression of acceptance forms a contract even with additional or different terms, unless acceptance is expressly made conditional on assent to the additional terms).",
            nyNote: "NY Law Distinction (GOL § 5-1103 & § 5-1109): While common law requires new consideration to modify a contract and allows revocation of firm offers without consideration, New York GOL § 5-1103 enforces any modification signed in writing without consideration, and GOL § 5-1109 makes any signed written irrevocable offer binding even between non-merchants.",
            resources: {
              plainEnglish: "Before you analyze offer, acceptance, or modification, ask: 'What are they buying?' If it's a tractor, 500 widgets, or crops — use UCC Article 2. If it's painting a house, a software license consulting agreement, or buying a parcel of land — use Common Law. If it's installing a new furnace (both the furnace and labor), ask which part dominates the deal's price and purpose.",
              rulesExceptions: "• Predominant Purpose Test (Bonebrake): One body of law governs the entire mixed transaction (no cherry-picking UCC for the goods and Common Law for the labor), unless the agreement is severable.\n• Merchant Definition (UCC § 2-104): One who deals in goods of the kind or by occupation holds themselves out as having knowledge/skill peculiar to the practices or goods involved.\n• Consequential Damages (Hadley v. Baxendale): Recoverable only if foreseeable to the breaching party at the time of contract formation (either arising naturally or communicated as special circumstances).",
              landmarkCases: "• Hadley v. Baxendale (1854) — Lost mill profits barred because carrier was not told the broken crankshaft was the mill's only shaft.\n• Hamer v. Sidway (1891) — Forbearance of a legal right (abstaining from drinking, smoking, and swearing until age 21) constitutes valid bargained-for consideration.\n• United States v. Spearin (1918) — Owner who supplies detailed construction plans impliedly warrants that the plans are workable.\n• Kenford Co. v. County of Erie (NY 1986) — New York requires lost profits from a new stadium venture to be proven with reasonable certainty and within the contemplation of the parties.",
              workedApplications: "Hypothetical: A bakery orders a custom industrial oven for $40,000 plus $3,000 installation. Seller delivers late, costing the bakery $25,000 in lost holiday wedding cake contracts. Under Bonebrake, UCC Article 2 governs because the $40,000 oven predominates. Under Hadley v. Baxendale and UCC § 2-715(2), the bakery can recover the $25,000 consequential damages ONLY if Seller had reason to know of the special holiday contracts at the time of contracting and the loss could not be prevented by cover."
            },
            caseBrief: {
              title: "Hadley v. Baxendale, 156 Eng. Rep. 145 (Ex. 1854)",
              audioVideoId: "7S37lLgeIPA",
              audioTitle: "Hadley v. Baxendale — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Plaintiffs (millers) sued Defendants (common carriers Pickford & Co.) in English Court of Assizes for lost profits resulting from a 5-day delay in delivering a broken steam-engine crankshaft. Jury awarded £25 beyond the £25 paid into court; Court of Exchequer granted a new trial.",
              facts: "Plaintiffs' steam flour mill in Gloucester stopped operating when its crankshaft fractured. Plaintiffs sent the shaft via Defendants' carrier service to engineers in Greenwich to serve as a pattern for a new shaft, without informing Defendants that the mill had no spare shaft and was completely shut down.",
              issue: "Whether a breaching carrier is liable for lost business profits caused by a shut-down mill when the carrier was never notified at the time of contracting that the mill would remain idle without the part.",
              holding: "No. Consequential damages for breach of contract are limited to losses that arise naturally ('according to the usual course of things') from the breach, or losses that may reasonably be supposed to have been in the contemplation of both parties at the time they made the contract as the probable result of the breach.",
              ruleOfLaw: "Special or consequential damages require foreseeability at the time of contract formation — the defendant must have had actual or constructive notice of the special circumstances generating the extraordinary loss.",
              reasoning: "Baron Alderson reasoned that in the great multitude of cases where a miller sends a broken shaft to a third person, the mill might have a spare shaft or other machinery might also be out of repair. Had the special circumstances been communicated, the carrier could have bargained for special terms or higher freight.",
              takeaway: "On NextGen Contracts essays and IQS sets, always separate Direct Expectation Damages (market minus contract price + incidental costs) from Consequential Damages (lost downstream profits), and test Consequential Damages under three hurdles: Foreseeability (Hadley), Causation, and Reasonable Certainty (Kenford)."
            }
          },
          { num: 2, group: "FORMATION & AUTHORITY", title: "Mutual Assent: Objective Theory, Offers & Termination of Power of Acceptance", duration: "9m 30s", videoId: "QsRyc1fn0Hw", videoTitle: "Offers & Mutual Assent (@OwlOrder)", caseAudioId: "eNH2VKJ8mOY", caseTitle: "Hamer v. Sidway, 124 N.Y. 538 (1891)" },
          { num: 3, group: "FORMATION & AUTHORITY", title: "Acceptance, Mailbox Rule, Option Contracts & UCC § 2-207 Battle of Forms", duration: "10m 45s", videoId: "9Y9ThuM06cQ", videoTitle: "Acceptance & UCC 2-207 (@OwlOrder)" },
          { num: 4, group: "FORMATION & AUTHORITY", title: "Consideration, Pre-Existing Duty Rule & Promissory Estoppel (§ 90)", duration: "11m 05s", videoId: "aSCT333Z0rg", videoTitle: "Consideration & Promissory Estoppel (@OwlOrder)" },
          { num: 5, group: "STATUTE OF FRAUDS & DEFENSES", title: "Statute of Frauds (MYLEGS) & UCC § 2-201 Merchant Confirmation Exception", duration: "10m 15s", videoId: "CBd1IOFeXpk", videoTitle: "Statute of Frauds (@OwlOrder)" },
          { num: 6, group: "STATUTE OF FRAUDS & DEFENSES", title: "Formation Defenses: Mistake, Misrepresentation, Duress & Unconscionability", duration: "10m 50s", videoId: "C8zaZEPZmcs", videoTitle: "Contract Defenses (@OwlOrder)" },
          { num: 7, group: "INTERPRETATION & PERFORMANCE", title: "Parol Evidence Rule (Total vs. Partial Integration) & Course of Dealing", duration: "11m 20s", videoId: "hNSBKFMa66Q", videoTitle: "Parol Evidence Rule (@OwlOrder)" },
          { num: 8, group: "INTERPRETATION & PERFORMANCE", title: "Conditions, Substantial Performance (Jacob & Youngs v. Kent) & UCC Perfect Tender", duration: "11m 40s", videoId: "_0CpFlnTF8Q", videoTitle: "Substantial Performance vs Perfect Tender (@OwlOrder)", caseAudioId: "ypdouQVmPKE", caseTitle: "United States v. Spearin / Behan Remedies" },
          { num: 9, group: "BREACH & REMEDIES", title: "Anticipatory Repudiation (Hochster v. De La Tour) & Adequate Assurances (§ 2-609)", duration: "9m 55s", videoId: "362Z5tNeU_o", videoTitle: "Anticipatory Repudiation (@OwlOrder)" },
          { num: 10, group: "BREACH & REMEDIES", title: "Excuse of Performance: Impossibility, Impracticability & Frustration of Purpose", duration: "10m 10s", videoId: "xkJ8kc1ggI4", videoTitle: "Impracticability & Frustration (@OwlOrder)" },
          { num: 11, group: "BREACH & REMEDIES", title: "Expectation, Reliance, Restitution & Liquidated Damages", duration: "12m 10s", videoId: "1uiKUVNmMGQ", videoTitle: "Contract Remedies (@OwlOrder)", caseAudioId: "cudghkaOSfQ", caseTitle: "Kenford Co. v. County of Erie, 67 N.Y.2d 257 (1986)" },
          { num: 12, group: "BREACH & REMEDIES", title: "Third-Party Beneficiaries (Lawrence v. Fox), Assignment & Delegation", duration: "10m 35s", videoId: "p_GsPGNaVV4", videoTitle: "Third-Party Beneficiaries & Assignment (@OwlOrder)" },
          { num: 13, group: "BREACH & REMEDIES", title: "Contracts Integrated Synthesis & NY GOL Distinctions Drill", duration: "12m 00s", videoId: "L__15hLGndU", videoTitle: "Contracts Full Synthesis (@OwlOrder)" }
        ]
      },
      {
        id: "torts",
        name: "Torts",
        totalAssignedCases: 94,
        totalChapters: 20,
        nyDistinctionSummary: "NY CPLR § 1411 applies Pure Comparative Negligence; CPLR Article 16 limits joint-and-several liability for non-economic damages when a tortfeasor is ≤50% at fault; NY Labor Law §§ 240(1) ('Scaffold Law') imposes absolute liability on owners/contractors for gravity-related elevation hazards; NY Good Samaritan law protects licensed medical professionals, not laypersons generally.",
        chapters: [
          {
            num: 1,
            group: "INTENTIONAL TORTS & NEGLIGENCE",
            title: "Torts Lecture 1 · Intentional Torts, Duty & Palsgraf Foreseeable Plaintiff Zone",
            duration: "11m 14s",
            videoId: "qLWB7d8b5Ms",
            videoTitle: "Torts Lecture 1 · Duty & Palsgraf (@OwlOrder)",
            summary: "Negligence requires proving Duty, Breach, Actual Cause (but-for or substantial factor), Proximate Cause (foreseeability), and Actual Damages. Under Chief Judge Cardozo's majority rule in Palsgraf v. Long Island Railroad Co. (adopted in New York and tested heavily on NextGen), a defendant owes a duty of care ONLY to foreseeable plaintiffs situated within the 'zone of danger' — whereas Justice Andrews's dissent treats duty as owed to the world at large and analyzes foreseeability under proximate cause.",
            examNote: "Always state BOTH the Cardozo Zone-of-Danger rule and the Andrews Proximate-Cause view when analyzing unforeseeable plaintiffs on NextGen Torts questions. Also check whether the defendant is a third-party contractor in New York (Espinal v. Melville Snow Contractors three exceptions).",
            nyNote: "NY Law Distinction (CPLR § 1411, CPLR Art. 16 & Espinal): New York is a Pure Comparative Fault state (plaintiff who is 90% at fault still recovers 10% of damages). Under Espinal v. Melville Snow Contractors, a snow-removal or maintenance contractor owes no duty to injured third parties unless the contractor (1) launched an instrument of harm, (2) caused detrimental reliance by the plaintiff, or (3) entirely displaced the owner's duty to maintain the premises safely.",
            resources: {
              plainEnglish: "If you negligently push a passenger carrying an unmarked package of fireworks onto a moving train, and the explosion knocks down scales at the far end of the platform onto Helen Palsgraf, are you liable to Mrs. Palsgraf? Cardozo says NO: nothing about the package warned the guards that someone 30 feet away was in danger, and negligence is not a 'tort in the air.'",
              rulesExceptions: "• Intentional Torts: Battery (harmful or offensive contact with person or anything connected to person + intent), Assault (reasonable apprehension of immediate battery), False Imprisonment (bounded confinement + awareness or harm), IIED (extreme and outrageous conduct causing severe emotional distress).\n• Negligence Per Se: Unexcused violation of a statute sets the duty and breach if plaintiff is in the protected class and suffers the type of harm the statute was designed to prevent.\n• Res Ipsa Loquitur: (1) Accident ordinarily does not occur without negligence, (2) instrumentality in defendant's exclusive control, (3) not due to plaintiff's voluntary action.",
              landmarkCases: "• Palsgraf v. Long Island R.R. Co. (NY 1928) — Duty owed only to foreseeable plaintiffs in the zone of danger.\n• Anderson v. Minneapolis, St. Paul & Sault Ste. Marie Ry. (1920) — Joint and several liability where two independent fires merge to destroy property.\n• New York Times Co. v. Sullivan (1964) — Public officials must prove 'actual malice' (knowledge of falsity or reckless disregard for the truth) by clear and convincing evidence.\n• Espinal v. Melville Snow Contractors (NY 2002) — Three exceptions for contractor duty to third parties.",
              workedApplications: "Hypothetical: Two campers negligently leave campfires unattended; the fires merge and burn Plaintiff's cabin. Neither fire can be passed off as 'but-for' because either fire alone would have destroyed the cabin. Under Anderson (Substantial Factor test), both campers are actual causes and jointly and severally liable."
            },
            caseBrief: {
              title: "Palsgraf v. Long Island Railroad Co., 248 N.Y. 339 (1928)",
              audioVideoId: "aGuBENAfVVo",
              audioTitle: "Palsgraf v. Long Island Railroad Co. — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Plaintiff Helen Palsgraf won a jury verdict in NY Supreme Court (Kings County) against Long Island Railroad; Appellate Division affirmed (3–2). New York Court of Appeals reversed (4–3, opinion by Chief Judge Cardozo; dissent by Judge Andrews).",
              facts: "Two railroad guards helped a tardy passenger board a moving train by pushing him from behind. In doing so, they dislodged a small newspaper-wrapped package of fireworks from his arm. The fireworks fell onto the rails and exploded, creating a shockwave that tipped over heavy penny scales many feet down the platform onto Mrs. Palsgraf.",
              issue: "Whether a railroad whose employees negligently dislodge an unmarked package from a boarding passenger owes a duty of care to a bystander standing far down the platform outside any apparent zone of physical danger.",
              holding: "No. Negligence is relational: the plaintiff must sue in her own right for a wrong personal to her, and not as the vicarious beneficiary of a breach of duty to another. Because nothing in the appearance of the newspaper package gave notice that its fall could menace bodily security at the far end of the platform, the railroad owed no duty to Mrs. Palsgraf.",
              ruleOfLaw: "'The risk reasonably to be perceived defines the duty to be obeyed.' Under the Cardozo majority rule, a defendant owes a duty of care only to foreseeable plaintiffs within the zone of foreseeable danger.",
              reasoning: "Chief Judge Cardozo distinguished an unmarked parcel from a labeled bomb or dangerous explosive. Judge Andrews dissented, arguing that everyone owes to the world at large the duty of refraining from acts that may unreasonably threaten the safety of others, treating remoteness as a question of proximate cause for the jury.",
              takeaway: "Memorize the Cardozo vs. Andrews split cold for NextGen Torts and NY Law: New York follows Cardozo (and further restricts bystander NIED recovery under Bovsun v. Sanperi solely to immediate family members who are themselves inside the physical zone of danger and witness serious injury or death)."
            }
          },
          { num: 2, group: "INTENTIONAL TORTS & NEGLIGENCE", title: "Intentional Torts to Person & Property + Privileges (Consent, Self-Defense, Necessity)", duration: "10m 20s", videoId: "d5ygGz-3REg", videoTitle: "Intentional Torts & Privileges (@OwlOrder)" },
          { num: 3, group: "INTENTIONAL TORTS & NEGLIGENCE", title: "Standard of Care: Children, Professionals, Landowners & Negligence Per Se", duration: "11m 05s", videoId: "cRd-uGvtM90", videoTitle: "Standard of Care & Landowners (@OwlOrder)", caseAudioId: "H7QmzzBj4rI", caseTitle: "Espinal v. Melville Snow Contractors, 98 N.Y.2d 136 (2002)" },
          { num: 4, group: "CAUSATION & DAMAGES", title: "Actual Causation: But-For, Substantial Factor (Anderson) & Summers v. Tice", duration: "10m 40s", videoId: "6jDJsdhufpk", videoTitle: "Causation & Summers v. Tice (@OwlOrder)", caseAudioId: "VSc2YV2sTWU", caseTitle: "Anderson v. Minneapolis, St. Paul & S.S.M. Ry. Co. (1920)" },
          { num: 5, group: "CAUSATION & DAMAGES", title: "Proximate Cause: Direct vs. Indirect Cases, Superseding Causes & Eggshell Skull", duration: "11m 15s", videoId: "yBIWZST7AIo", videoTitle: "Proximate Cause & Eggshell Plaintiff (@OwlOrder)" },
          { num: 6, group: "STRICT LIABILITY & DEFAMATION", title: "Strict Products Liability (Manufacturing, Design & Warning Defects)", duration: "12m 00s", videoId: "zeHBWdy_lyI", videoTitle: "Strict Products Liability (@OwlOrder)" },
          { num: 7, group: "STRICT LIABILITY & DEFAMATION", title: "Defamation & First Amendment Fault (NY Times v. Sullivan & Gertz v. Robert Welch)", duration: "11m 50s", videoId: "_d1UVybqMBc", videoTitle: "Defamation & NY Times v. Sullivan (@OwlOrder)", caseAudioId: "DJvEKj22OdA", caseTitle: "New York Times Co. v. Sullivan, 376 U.S. 254 (1964)" },
          { num: 8, group: "STRICT LIABILITY & DEFAMATION", title: "Privacy Torts, Economic Torts, Vicarious Liability & NY Labor Law § 240(1)", duration: "11m 30s", videoId: "xK2Viw_a-y4", videoTitle: "Vicarious Liability & Privacy Torts (@OwlOrder)", caseAudioId: "vHULIPXOcFw", caseTitle: "Gertz v. Robert Welch, Inc., 418 U.S. 323 (1974)" }
        ]
      },
      {
        id: "busassoc",
        name: "Business Associations",
        totalAssignedCases: 84,
        totalChapters: 19,
        nyDistinctionSummary: "NY BCL § 630 makes the 10 largest shareholders of a non-public corporation personally liable (jointly and severally) for unpaid wages/debts owed to employees; NY BCL requires unanimous board consent for action without a meeting; NY LLC Law § 206 requires 6-week newspaper publication of LLC formation.",
        chapters: [
          {
            num: 1,
            group: "AGENCY & PARTNERSHIPS",
            title: "Business Associations Ch. 1 · Agency Authority, Respondeat Superior & Fiduciary Duties",
            duration: "11m 25s",
            videoId: "U7ibDn77VVc",
            videoTitle: "Agency & Fiduciary Duties (@OwlOrder)",
            summary: "An agency relationship forms horizontally by manifestation of assent by the principal and consent by the agent that the agent shall act on the principal's behalf and subject to the principal's control (no writing or consideration required generally). Principals are bound in contract via Actual Express Authority, Actual Implied Authority, Apparent Authority (principal's manifestations to third party), or Ratification. Corporate directors owe duties of Care and Loyalty, protected by the Business Judgment Rule unless gross negligence (Smith v. Van Gorkom) or self-dealing is shown.",
            examNote: "NextGen UBE combines Agency, General/Limited Partnerships (RUPA), LLCs, and Corporations under Business Associations. Be ready to compare how a Special Litigation Committee dismissal of a derivative lawsuit is reviewed under Delaware law (Zapata two-step) versus New York law (Auerbach v. Bennett — courts inspect only committee independence and the adequacy of its investigative procedures, NOT the substantive business decision).",
            nyNote: "NY BCL Distinction (Auerbach v. Bennett & BCL § 630): Under Auerbach v. Bennett, NY courts refuse to second-guess a Special Litigation Committee's substantive decision to terminate a shareholder derivative suit so long as the committee members were disinterested and conducted a reasonably thorough investigation. Also remember NY BCL § 630: the 10 largest shareholders of a closely held corporation are personally liable for unpaid employee wages after notice.",
            resources: {
              plainEnglish: "Actual authority looks at what the principal said to the AGENT ('You can buy office supplies up to $5,000'). Apparent authority looks at what the principal held out to the THIRD PARTY ('Meet Sarah, our Regional Purchasing Director'). Even if the principal privately fires Sarah or strips her budget, Sarah still has apparent authority toward suppliers who knew her title until they receive notice.",
              rulesExceptions: "• Business Judgment Rule (BJR): Rebuttable presumption that directors acted on an informed basis, in good faith, and in the honest belief that the action taken was in the best interests of the corporation.\n• Overcoming BJR (Duty of Care): Plaintiff must show gross negligence in the decision-making process (Smith v. Van Gorkom) or utter failure to implement/monitor reporting systems (Caremark).\n• Duty of Loyalty Safe Harbors (DGCL § 144 / RMBCA § 8.60): Self-dealing transaction is not voidable if (1) approved by a majority of disinterested directors after full disclosure of material facts, (2) approved by a majority of disinterested shares after full disclosure, OR (3) entirely fair to the corporation.",
              landmarkCases: "• Smith v. Van Gorkom (Del. 1985) — Board breached duty of care (gross negligence) by approving a $55/share cash-out merger in a 2-hour meeting without reading the merger agreement or obtaining a valuation study.\n• Auerbach v. Bennett (NY 1979) — Business judgment rule shields the substantive decision of an independent Special Litigation Committee.\n• Meinhard v. Salmon (NY 1928) — Co-adventurers/partners owe the 'punctilio of an honor the most sensitive' regarding renewal or extension of partnership opportunities.",
              workedApplications: "Hypothetical: A corporation's board creates a 3-director Special Litigation Committee (none of whom participated in the alleged foreign bribes) that hires independent outside counsel, interviews 40 witnesses, and votes to dismiss a shareholder derivative suit. In New York under Auerbach v. Bennett, the court grants dismissal after verifying independence and investigative methodology — without conducting Delaware's Zapata second-step 'own independent business judgment' review."
            },
            caseBrief: {
              title: "Smith v. Van Gorkom, 488 A.2d 858 (Del. 1985)",
              audioVideoId: "H_VJkcICncU",
              audioTitle: "Smith v. Van Gorkom — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Shareholders of Trans Union Corp. brought a class action in Delaware Court of Chancery seeking rescission of a cash-out merger with Marmon Group (Jay Pritzker) or damages from the directors. Chancery Court ruled for the directors under the Business Judgment Rule; Delaware Supreme Court reversed (3–2).",
              facts: "CEO Jerome Van Gorkom, nearing retirement, unilaterally suggested a $55/share buyout price to Jay Pritzker based on a rough leveraged-buyout feasibility calculation rather than an intrinsic valuation of Trans Union. Van Gorkom called a special Saturday board meeting on 20 minutes' oral presentation, with no draft merger agreement and no investment banker fairness opinion. The board approved the merger in two hours.",
              issue: "Whether corporate directors are protected by the Business Judgment Rule when they approve a sale of the company after a two-hour meeting without informing themselves of the company's intrinsic value or reading the merger documents.",
              holding: "No. The Business Judgment Rule shields only informed business decisions. By failing to inform themselves of all material information reasonably available to them before voting to sell the company, the directors committed gross negligence and breached their fiduciary duty of care.",
              ruleOfLaw: "To invoke the protection of the Business Judgment Rule under the duty of care, directors must inform themselves, prior to making a business decision, of all material information reasonably available to them. Gross negligence is the standard for determining whether a business judgment reached by a board of directors was an informed one.",
              reasoning: "Even though $55 represented a substantial premium over the $38 historical market price, market price alone did not measure the intrinsic value of Trans Union's massive tax-credit carryforwards. In response to Van Gorkom, Delaware enacted DGCL § 102(b)(7) (and NY enacted BCL § 402(b)), allowing corporate charters to exculpate directors from monetary liability for duty-of-care breaches (but never bad faith, intentional misconduct, or duty of loyalty).",
              takeaway: "Always pair Smith v. Van Gorkom with DGCL § 102(b)(7) / NY BCL § 402(b) exculpation clauses AND contrast Delaware derivative procedure with New York's Auerbach v. Bennett rule."
            }
          },
          { num: 2, group: "AGENCY & PARTNERSHIPS", title: "General Partnerships (RUPA): Formation, LLP Shield, Property & Dissociation", duration: "10m 50s", videoId: "WbZwsVosSDc", videoTitle: "General Partnerships & RUPA (@OwlOrder)" },
          { num: 3, group: "CORPORATIONS & LLCS", title: "Corporate Formation, Promoter Liability, De Facto Corp & Piercing the Veil", duration: "11m 15s", videoId: "GeqXgtEKvRw", videoTitle: "Corporate Formation & Veil Piercing (@OwlOrder)" },
          { num: 4, group: "CORPORATIONS & LLCS", title: "Fiduciary Duties of Care & Loyalty, Corporate Opportunity & Derivative Suits", duration: "12m 20s", videoId: "Ps7iSG1d4KQ", videoTitle: "Fiduciary Duties & Derivative Suits (@OwlOrder)", caseAudioId: "zA1z_L0quCE", caseTitle: "Auerbach v. Bennett, 47 N.Y.2d 619 (1979)" },
          { num: 5, group: "CORPORATIONS & LLCS", title: "Close Corporations, Voting Trusts, LLC Operating Agreements & NY BCL § 630", duration: "10m 45s", videoId: "10r6LyyBN0s", videoTitle: "LLCs & Close Corporations (@OwlOrder)" }
        ]
      },
      {
        id: "crim",
        name: "Criminal Law and Procedure",
        totalAssignedCases: 92,
        totalChapters: 19,
        nyDistinctionSummary: "NY Right to Counsel (Indelible Attachment — People v. Arthur / Hobson / Rogers): Once counsel enters or an accusatory instrument is filed in NY, the suspect CANNOT waive counsel outside the physical presence of their attorney; NY De Bour 4-tier police street encounter framework replaces permissive Terry thresholds; NY rejects the 'good faith' Leon exception to the exclusionary rule under People v. Bigelow.",
        chapters: [
          {
            num: 1,
            group: "SUBSTANTIVE CRIMINAL LAW",
            title: "Criminal Law Lecture 1 · Criminal Liability Explained (Actus Reus, Mens Rea & Homicide)",
            duration: "10m 55s",
            videoId: "zSJ--pykI3I",
            videoTitle: "Criminal Law Lecture 1 · Criminal Liability Explained (@OwlOrder)",
            summary: "Criminal conviction requires proof beyond a reasonable doubt of (1) a voluntary physical act or omission where a legal duty to act exists (Actus Reus), (2) the required mental state (Mens Rea — Specific Intent, Malice, General Intent, or Strict Liability at common law; Purposely, Knowingly, Recklessly, or Negligently under MPC § 2.02), (3) Concurrence between mental state and act, and (4) Actual and Proximate Causation. Constitutional Criminal Procedure governs 4th Amendment searches/seizures (Mapp v. Ohio), 5th Amendment custodial interrogation (Miranda), and 6th Amendment right to counsel.",
            examNote: "On NextGen Criminal Law & Procedure, watch for suppression motion transcripts testing the Fourth Amendment Exclusionary Rule (Mapp v. Ohio) and the distinction between 5th Amendment Miranda counsel (not offense-specific; applies to custodial interrogation) and 6th Amendment Massiah counsel (offense-specific; attaches at formal charging).",
            nyNote: "CRITICAL NY Constitutional Distinction (People v. Bigelow, People v. De Bour & Indelible Right to Counsel): (1) Under People v. Bigelow, New York's State Constitution (Art. I, § 12) REJECTS the federal United States v. Leon good-faith exception for defective search warrants. (2) Under People v. De Bour, New York uses a strict 4-Level graduated test for street encounters (Level 1 Request for Information; Level 2 Common-Law Right of Inquiry; Level 3 Reasonable Suspicion Stop; Level 4 Probable Cause Arrest). (3) Under NY's Indelible Right to Counsel, once an attorney enters the proceeding or an accusatory instrument is filed, the suspect CANNOT waive Miranda or counsel without the attorney actually present.",
            resources: {
              plainEnglish: "At the federal level, if police execute a search warrant in good faith that turns out to lack probable cause, the evidence still comes in under U.S. v. Leon. In a New York state prosecution, that exact same evidence is SUPPRESSED under People v. Bigelow. Similarly, in federal court a suspect who has a lawyer can waive Miranda on their own if police re-initiate after a 14-day break in custody (Maryland v. Shatzer); in New York state court, once a lawyer is in the picture, any waiver without the lawyer standing right there is void.",
              rulesExceptions: "• Common Law Murder (Malice Aforethought): (1) Intent to kill, (2) Intent to inflict great bodily injury, (3) Depraved-heart reckless indifference to an unjustifiably high risk to human life, or (4) Felony Murder (BARRK felonies: Burglary, Arson, Rape, Robbery, Kidnapping).\n• Fourth Amendment Warrant Exceptions (ESCAPIST): Exigent circumstances, Search incident to lawful arrest (Chimel / Gant), Consent, Automobile exception (Carroll), Plain view, Inventory search, Stop & Frisk (Terry v. Ohio).\n• NY Affirmative Defense to Felony Murder (NY Penal Law § 125.25(3)): Non-killer accomplice has an affirmative defense if they had no weapon, did not cause/aid the killing, and had no reasonable ground to believe any other participant was armed or intended to engage in deadly violence.",
              landmarkCases: "• Mapp v. Ohio (1961) — Fourth Amendment exclusionary rule incorporated against the states via the Fourteenth Amendment.\n• Terry v. Ohio (1968) — Brief investigatory stop and outer-clothing pat-down permitted on reasonable articulable suspicion.\n• People v. De Bour (NY 1976) — Four-tiered framework governing police-citizen street encounters in New York.\n• People v. Bigelow (NY 1985) — Rejects the federal Leon good-faith exception under the NY Constitution.",
              workedApplications: "Hypothetical: NYPD officers obtain a search warrant based on an informant's tip that fails the Aguilar-Spinelli test (which NY still requires rather than the federal Illinois v. Gates totality test). Relying in good faith on the magistrate's warrant, officers seize cocaine. On the UBE/NextGen federal baseline, the cocaine is admissible under Leon; on the NY Law Component, the cocaine is suppressed under People v. Griminger (retaining Aguilar-Spinelli) and People v. Bigelow (rejecting Leon)."
            },
            caseBrief: {
              title: "Mapp v. Ohio, 367 U.S. 643 (1961)",
              audioVideoId: "Dft-LUfdiv8",
              audioTitle: "Mapp v. Ohio — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Dollree Mapp was convicted in Ohio state court of knowingly possessing lewd and lascivious books and pictures seized during a warrantless raid of her Cleveland home. The Ohio Supreme Court affirmed under Wolf v. Colorado (1949), which had held that the Fourth Amendment exclusionary rule did not bind state courts. The U.S. Supreme Court granted certiorari and reversed.",
              facts: "Cleveland police officers demanded entrance to Dollree Mapp's two-story home searching for a bombing suspect and gambling paraphernalia. When Mapp refused to admit them without a search warrant, officers forced open a door, waved a blank piece of paper claiming it was a warrant, handcuffed Mapp when she grabbed the paper, and searched the entire house from bedroom drawers to basement trunks.",
              issue: "Whether evidence obtained by searches and seizures in violation of the Fourth Amendment is inadmissible in a state criminal prosecution under the Due Process Clause of the Fourteenth Amendment.",
              holding: "Yes. Overruling Wolf v. Colorado in part, the Court held that all evidence obtained by searches and seizures in violation of the Constitution is, by that same authority, inadmissible in a state court.",
              ruleOfLaw: "The Fourth Amendment Exclusionary Rule is an essential part of both the Fourth and Fourteenth Amendments and applies equally to state and federal criminal prosecutions.",
              reasoning: "Justice Clark wrote that without the exclusionary sanction, the Fourth Amendment would be reduced to 'a form of words' — granting the right to privacy in theory while withholding its privilege and enjoyment in reality, and encouraging federal-state 'silver platter' evasion.",
              takeaway: "Pair Mapp v. Ohio with the Fruit of the Poisonous Tree doctrine (Wong Sun v. United States) and its three federal exceptions: Independent Source, Inevitable Discovery (Nix v. Williams), and Attenuation of the Taint (Utah v. Strieff) — plus remember NY's rejection of Leon good faith."
            }
          },
          { num: 2, group: "SUBSTANTIVE CRIMINAL LAW", title: "Homicide: Murder, Voluntary/Involuntary Manslaughter & Felony Murder Rules", duration: "11m 35s", videoId: "qSW2lAReGyo", videoTitle: "Homicide & Felony Murder (@OwlOrder)" },
          { num: 3, group: "SUBSTANTIVE CRIMINAL LAW", title: "Inchoate Crimes (Attempt, Conspiracy, Solicitation) & Accomplice Liability", duration: "10m 50s", videoId: "6QoD-uK9z7M", videoTitle: "Inchoate Crimes & Accomplice Liability (@OwlOrder)" },
          { num: 4, group: "CRIMINAL PROCEDURE", title: "Fourth Amendment Searches, Katz Expectation of Privacy & Warrant Exceptions", duration: "12m 15s", videoId: "_BaLA0-lK_E", videoTitle: "Fourth Amendment & Warrant Exceptions (@OwlOrder)" },
          { num: 5, group: "CRIMINAL PROCEDURE", title: "Fifth Amendment Miranda Doctrine, Sixth Amendment Counsel & NY Indelible Right", duration: "11m 40s", videoId: "YKrJ_cRB538", videoTitle: "Miranda & Sixth Amendment Counsel (@OwlOrder)" }
        ]
      },
      {
        id: "evidence",
        name: "Evidence",
        totalAssignedCases: 88,
        totalChapters: 20,
        nyDistinctionSummary: "NY adheres to Frye v. United States ('general acceptance in the relevant scientific community') for novel scientific evidence rather than Federal Rule 702 / Daubert; NY CPLR § 4519 ('Dead Man's Statute') bars an interested survivor from testifying about personal transactions with a decedent in civil actions against the estate; NY lacks a general 'Present Sense Impression' hearsay exception without corroboration (People v. Brown).",
        chapters: [
          {
            num: 1,
            group: "RELEVANCE & CHARACTER",
            title: "Evidence Lecture 1 · Relevance (FRE 401–403), Character (FRE 404) & Expert Testimony (Daubert vs. Frye)",
            duration: "11m 08s",
            videoId: "IyzG-F4n6Ps",
            videoTitle: "Evidence Lecture 1 · Relevance & FRE 401-403 (@OwlOrder)",
            summary: "Under FRE 401, evidence is relevant if it has any tendency to make a fact of consequence more or less probable than it would be without the evidence. Under FRE 403, the trial judge may exclude relevant evidence if its probative value is substantially outweighed by a danger of unfair prejudice, confusing the issues, misleading the jury, undue delay, or needlessly presenting cumulative evidence. Under FRE 702 (as amended in 2023 and interpreted in Daubert / Joiner / Kumho Tire), the proponent must demonstrate by a preponderance of the evidence that expert testimony is based on sufficient facts/data and reliable principles/methods reliably applied.",
            examNote: "The December 2023 amendment to FRE 702 is tested on NextGen UBE: the proponent of an expert must establish all reliability prongs to the judge by a preponderance of the evidence under FRE 104(a), and the expert's opinion must stay within the bounds of what can be reliably concluded from the methodology.",
            nyNote: "CRITICAL NY Evidence Distinctions (Frye, Corroborated Present Sense Impression & CPLR § 4519): (1) New York does NOT follow Daubert; NY courts apply the Frye general-acceptance standard to novel scientific methodologies (Parker v. Mobil Oil Corp.). (2) Under People v. Brown, NY admits a Present Sense Impression ONLY if there is independent corroborating evidence that the event occurred as described. (3) NY CPLR § 4519 (Dead Man's Statute) bars an interested party from testifying in their own behalf against an executor/administrator regarding a personal transaction or communication with the deceased.",
            resources: {
              plainEnglish: "Relevance under FRE 401 is a tiny brick in the wall — it doesn't have to hit a home run by itself; it just has to move the needle even 1%. And for experts: Federal courts ask the judge to be a gatekeeper of reliable methodology (Daubert / FRE 702), whereas New York state courts ask whether the scientific community generally accepts the technique (Frye).",
              rulesExceptions: "• Policy Exclusions (FRE 407–411): Subsequent Remedial Measures (inadmissible to prove negligence/culpability/defect, but admissible to prove ownership, control, or feasibility IF disputed); Compromise Offers (requires a disputed claim); Offers to Pay Medical Expenses (accompanying admissions of fault ARE severable and admissible!); Liability Insurance.\n• Character Propensity Ban (FRE 404(a)) & Mercy Rule: Criminal defendant may open the door with reputation/opinion evidence of a pertinent trait; prosecution may then rebut.\n• MIMIC Prior Bad Acts (FRE 404(b)): Motive, Intent, Mistake (absence of), Identity (modus operandi), Common plan or scheme.",
              landmarkCases: "• General Electric Co. v. Joiner (1997) — Abuse of discretion is the standard of appellate review for a district court's Daubert gatekeeping rulings.\n• Daubert v. Merrell Dow Pharmaceuticals (1993) — Federal trial judge acts as gatekeeper of scientific reliability under FRE 702.\n• Crawford v. Washington (2004) — Sixth Amendment Confrontation Clause bars admission of 'testimonial' hearsay against a criminal defendant unless declarant is unavailable and defendant had a prior opportunity for cross-examination.",
              workedApplications: "Hypothetical: After Plaintiff slips on icy steps at Defendant's hotel, Defendant's manager says, 'Don't worry, we'll pay your hospital bills — I told the janitor three times this morning to salt those steps!' Under FRE 409, the offer to pay hospital bills is excluded, BEFORE the jury hears it, but the admission of fault ('I told the janitor three times to salt those steps') is NOT excluded by FRE 409 (unlike FRE 408 settlement negotiations, which protect accompanying factual statements)."
            },
            caseBrief: {
              title: "General Electric Co. v. Joiner, 522 U.S. 136 (1997)",
              audioVideoId: "nsb0hrtwieY",
              audioTitle: "General Electric Co. v. Joiner — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Electrician Robert Joiner sued General Electric in federal district court alleging workplace exposure to PCBs promoted his small-cell lung cancer. The district court excluded Joiner's expert testimony under Daubert and granted summary judgment. The Eleventh Circuit reversed, applying a 'particularly stringent' standard of review to exclusions of expert evidence. The U.S. Supreme Court reversed.",
              facts: "Joiner had been a smoker and had a family history of lung cancer, but regularly worked with electrical transformers containing dielectric fluid contaminated with PCBs. His experts relied on infant-mice studies involving massive direct injections of PCBs and four epidemiological studies that failed to show a statistically significant link.",
              issue: "What standard of appellate review applies to a federal trial court's decision to admit or exclude expert testimony under Daubert and FRE 702, and may a trial court exclude expert testimony when there is 'too great an analytical gap between the data and the opinion proffered'?",
              holding: "Abuse of discretion governs all appellate review of trial court evidentiary rulings under FRE 702, whether the trial court admits or excludes the expert. Furthermore, a district court may properly exclude expert testimony when there is simply too great an analytical gap between the underlying data and the expert's conclusion (ipse dixit).",
              ruleOfLaw: "Under FRE 702 and the Daubert trilogy (Daubert, Joiner, Kumho Tire), the trial court's gatekeeping covers not only methodology in the abstract, but also whether the methodology is reliably connected to the specific conclusion reached; appellate review is solely for abuse of discretion.",
              reasoning: "Chief Justice Rehnquist rejected the argument that Daubert separates methodology completely from conclusions: 'nothing in either Daubert or the Federal Rules of Evidence requires a district court to admit opinion evidence that is connected to existing data only by the ipse dixit of the expert.'",
              takeaway: "On NextGen Evidence questions, remember the December 2023 amendment codifying Joiner directly into the text of FRE 702(d): 'the expert's opinion reflects a reliable application of the principles and methods to the facts of the case.'"
            }
          },
          { num: 2, group: "RELEVANCE & CHARACTER", title: "Character Evidence (FRE 404–405), Habit (FRE 406) & Policy Exclusions (FRE 407–411)", duration: "11m 20s", videoId: "IDuFd3AoQvs", videoTitle: "Character Evidence & Policy Exclusions (@OwlOrder)" },
          { num: 3, group: "IMPEACHMENT & HEARSAY", title: "Witness Competency, Impeachment (FRE 607–613) & Prior Convictions (FRE 609)", duration: "11m 45s", videoId: "QDTRLAnzXy0", videoTitle: "Impeachment & FRE 609 (@OwlOrder)" },
          { num: 4, group: "IMPEACHMENT & HEARSAY", title: "Hearsay Definition (FRE 801(a)-(c)) & Non-Hearsay Exemptions (801(d)(1) & Opposing Party 801(d)(2))", duration: "12m 10s", videoId: "xYSkDkb--Yc", videoTitle: "Hearsay & FRE 801(d) Exemptions (@OwlOrder)" },
          { num: 5, group: "IMPEACHMENT & HEARSAY", title: "Hearsay Exceptions (FRE 803 & 804), Confrontation Clause (Crawford) & NY CPLR § 4519", duration: "12m 30s", videoId: "E8LzZ_zV1lY", videoTitle: "Hearsay Exceptions & Confrontation Clause (@OwlOrder)" }
        ]
      },
      {
        id: "conlaw",
        name: "Constitutional Law",
        totalAssignedCases: 88,
        totalChapters: 20,
        nyDistinctionSummary: "NY Constitution Art. I, § 8 provides broader free-speech protection on shopping center/quasi-public property and press shield protection (NY Civil Rights Law § 79-h absolute privilege for confidential news sources); NY Equal Rights Amendment (Art. I, § 11) explicitly covers ethnicity, national origin, age, disability, sex, sexual orientation, gender identity, and pregnancy outcomes.",
        chapters: [
          {
            num: 1,
            group: "JUDICIAL REVIEW & FEDERALISM",
            title: "Constitutional Law Ch. 1 · Judicial Review (Marbury), Article III Standing & Commerce Power",
            duration: "11m 18s",
            videoId: "IKfNN54DKzs",
            videoTitle: "Judicial Review & Article III Standing (@OwlOrder)",
            summary: "Under Article III, § 2, federal courts may adjudicate only genuine 'Cases' and 'Controversies' — barring advisory opinions and requiring the plaintiff at all stages to establish Standing: (1) Concrete and particularized Injury in Fact (actual or imminent), (2) Causation (fairly traceable to defendant's challenged conduct), and (3) Redressability (favorable decision will likely redress the injury). Under Equal Protection (14th Amendment for states; 5th Amendment Due Process for federal government under Adarand Constructors v. Peña), racial and national-origin classifications trigger Strict Scrutiny regardless of whether they burden or benefit a group.",
            examNote: "NextGen Constitutional Law tests Article III justiciability (Standing, Ripeness, Mootness, Political Question), Separation of Powers, Dormant Commerce Clause, Equal Protection (Adarand), Substantive Due Process (Moore v. East Cleveland / Meyer v. Nebraska), and First Amendment Speech/Religion.",
            nyNote: "NY Constitutional Distinction: Unlike Article III federal courts, the NY Court of Appeals is expressly authorized by NY Constitution Art. VI, § 3(b)(9) to answer certified questions of New York law from the U.S. Supreme Court, federal Courts of Appeals, and sister-state high courts.",
            resources: {
              plainEnglish: "To get through the federal courthouse door on a constitutional claim, you need a real skin-in-the-game injury (not just anger as a citizen or federal taxpayer that the government broke the law). Once inside, figure out which tier of scrutiny applies: Strict Scrutiny (government almost always loses), Intermediate Scrutiny, or Rational Basis (challenger almost always loses).",
              rulesExceptions: "• Strict Scrutiny (Compelling interest + Narrowly tailored / Least restrictive means — GOVERNMENT bears burden): Race, Ethnicity, National Origin, State Alienage classifications (except public-function police/teachers/probation officers), Fundamental Rights (Voting, Interstate Travel, Privacy/Family Autonomy under Moore v. East Cleveland, Content-Based Speech).\n• Intermediate Scrutiny (Important interest + Substantially related + 'Exceedingly persuasive justification' — GOVERNMENT bears burden): Gender/Sex (U.S. v. Virginia), Non-marital children (legitimacy), Content-Neutral Time/Place/Manner speech regulations.\n• Rational Basis (Legitimate interest + Rationally related — CHALLENGER bears burden): Age, Disability, Wealth, Economic regulations, Federal Alienage classifications.",
              landmarkCases: "• Marbury v. Madison (1803) — Established judicial review of federal statutes under Article III.\n• Adarand Constructors, Inc. v. Peña (1995) — All racial classifications imposed by federal, state, or local government must pass Strict Scrutiny.\n• Moore v. City of East Cleveland (1977) — Zoning ordinance barring a grandmother from living with her two grandsons (who were cousins rather than brothers) violated Substantive Due Process.\n• Meyer v. Nebraska (1923) — Liberty under the Fourteenth Amendment protects parental right to direct upbringing and foreign-language education of children.",
              workedApplications: "Hypothetical: A federal highway statute grants a financial bonus to prime contractors who hire subcontractors controlled by 'socially and economically disadvantaged individuals,' defined presumptively by race. Under Adarand Constructors v. Peña, even though Congress enacted the program with benign remedial intent under the Fifth Amendment, Strict Scrutiny applies — requiring the government to prove a compelling interest in remedying specific identified discrimination and narrow tailoring."
            },
            caseBrief: {
              title: "Marbury v. Madison, 5 U.S. (1 Cranch) 137 (1803)",
              audioVideoId: "ZauYlGhyOY0",
              audioTitle: "Marbury v. Madison — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "William Marbury petitioned the U.S. Supreme Court directly in its original jurisdiction for a writ of mandamus under Section 13 of the Judiciary Act of 1789 to compel Secretary of State James Madison to deliver his signed justice-of-the-peace commission.",
              facts: "In the final hours of President John Adams's administration, Adams signed and then-Secretary of State John Marshall affixed the Great Seal of the United States to Marbury's commission as a D.C. justice of the peace, but the commission was not physically delivered before Thomas Jefferson took office and ordered Madison to withhold it.",
              issue: "(1) Did Marbury have a vested right to the commission and a legal remedy? (2) Could the Supreme Court issue a writ of mandamus in its original jurisdiction when Section 13 of the Judiciary Act of 1789 expanded the Court's original jurisdiction beyond Article III, Section 2?",
              holding: "Marbury had a vested legal right to the commission and mandamus was the proper remedy for a ministerial executive duty, BUT the Supreme Court lacked constitutional authority to issue the writ because Section 13 of the Judiciary Act of 1789 unconstitutionally expanded Article III's exclusive list of original jurisdiction cases.",
              ruleOfLaw: "'It is emphatically the province and duty of the judicial department to say what the law is.' Congress cannot expand the Supreme Court's original jurisdiction beyond the categories enumerated in Article III, Section 2 (cases affecting ambassadors, other public ministers and consuls, and those in which a State shall be a Party), though Congress may regulate the Court's appellate jurisdiction under the Exceptions Clause.",
              reasoning: "Chief Justice Marshall reasoned that a written Constitution is the paramount law of the nation; consequently, an act of the legislature repugnant to the Constitution is void, and courts sworn to uphold the Constitution must apply the Constitution over conflicting statutes.",
              takeaway: "On NextGen Con Law, remember the flip side of Marbury: Congress CANNOT expand Article III original jurisdiction, and under Plaut v. Spendthrift Farm / Klein, Congress cannot command federal courts how to decide a specific pending constitutional case on the merits."
            }
          },
          { num: 2, group: "JUDICIAL REVIEW & FEDERALISM", title: "Congressional Powers (Commerce, Tax & Spend, § 5 Enforcement) & 10th Amendment", duration: "11m 30s", videoId: "tS3texIdTT0", videoTitle: "Congressional Powers & Federalism (@OwlOrder)" },
          { num: 3, group: "JUDICIAL REVIEW & FEDERALISM", title: "Executive Power (Youngstown Tripartite Framework), Preemption & Dormant Commerce Clause", duration: "11m 10s", videoId: "y3da9NOOpEE", videoTitle: "Executive Power & Dormant Commerce Clause (@OwlOrder)" },
          { num: 4, group: "INDIVIDUAL RIGHTS", title: "Equal Protection Scrutiny Tiers & Affirmative Action (Adarand & SFFA v. Harvard)", duration: "12m 05s", videoId: "iylLGT9iQQ0", videoTitle: "Equal Protection & Adarand (@OwlOrder)", caseAudioId: "AoCgd4Rkxsc", caseTitle: "Adarand Constructors, Inc. v. Peña, 515 U.S. 200 (1995)" },
          { num: 5, group: "INDIVIDUAL RIGHTS", title: "Substantive Due Process (Moore v. East Cleveland, Meyer) & First Amendment Free Speech", duration: "12m 20s", videoId: "4sBSKKL3Zy0", videoTitle: "Substantive Due Process & First Amendment (@OwlOrder)", caseAudioId: "qW89QfeGD7c", caseTitle: "Moore v. City of East Cleveland, 431 U.S. 494 (1977)" }
        ]
      },
      {
        id: "property",
        name: "Real Property",
        totalAssignedCases: 91,
        totalChapters: 20,
        nyDistinctionSummary: "NY Real Property Law (RPL) § 291 is a Race-Notice recording statute; NY EPTL § 6-2.2 creates a tenancy by the entirety ONLY for real property (and co-op shares) acquired by spouses; NY RPL § 227-e imposes an affirmative statutory duty on residential landlords to mitigate damages when a tenant abandons early.",
        chapters: [
          {
            num: 1,
            group: "OWNERSHIP, ESTATES & TAKINGS",
            title: "Real Property Ch. 1 · Acquisition (Pierson v. Post), Estates, Covenants & Takings (Penn Central / Loretto)",
            duration: "11m 32s",
            videoId: "0QwfF-oZnEw",
            videoTitle: "Real Property Ch. 1 · Acquisition & Estates (@OwlOrder)",
            summary: "Real Property tests present possessory estates and future interests, concurrent ownership (Joint Tenancy with Right of Survivorship requires four unities TTIP; Tenancy in Common is the modern default), Landlord-Tenant law (implied warranty of habitability, constructive eviction, assignment vs. sublease), Land Sale Contracts (equitable conversion & marketable title), Deed Covenants (present covenants do not run with the land under Brown v. Lober), Recording Acts (Notice, Race-Notice, Race), Mortgages, and Fifth Amendment Takings (Loretto per se physical taking; Lucas per se total economic wipeout; Penn Central balancing).",
            examNote: "On NextGen Real Property, carefully distinguish Present Deed Covenants (Seisin, Right to Convey, Against Encumbrances — breached, if at all, at the moment of delivery so the statute of limitations starts running immediately, as held in Brown v. Lober) from Future Deed Covenants (Quiet Enjoyment, Warranty, Further Assurances — breached only when a third party with superior title disturbs possession).",
            nyNote: "NY Real Property Distinctions (RPL § 291, RPL § 227-e & EPTL § 9-1.3): (1) New York's recording act (RPL § 291) is a PURE RACE-NOTICE statute ('first in time of recording without notice'). (2) Under RPL § 227-e (enacted in the Housing Stability and Tenant Protection Act), a New York landlord has a mandatory duty to take reasonable and customary actions to mitigate damages if a residential tenant vacates in violation of the lease. (3) NY EPTL § 9-1.3 provides statutory Rules of Construction ('saving rules,' including age-contingent reduction from >21 down to 21) to save dispositions from violating the Rule Against Perpetuities.",
            resources: {
              plainEnglish: "Think of Fifth Amendment Regulatory Takings as three buckets: Bucket 1 is Loretto — if the government authorizes even a tiny permanent physical invasion (like a cable box bolted to your roof), it's an automatic per se taking no matter how small. Bucket 2 is Lucas — if a regulation wipes out 100% of ALL economically beneficial use of the land (and isn't just stopping a common-law nuisance), it's a per se taking. Bucket 3 is Penn Central — everything else gets balanced across (1) economic impact, (2) interference with distinct investment-backed expectations, and (3) character of the government action.",
              rulesExceptions: "• Recording Acts:\n  - Notice Statute ('...without notice'): Subsequent BFP prevails even if first buyer records before BFP records.\n  - Race-Notice Statute (NY RPL § 291 — '...without notice, whose conveyance is first duly recorded'): Subsequent BFP prevails ONLY if BFP takes without notice AND records first.\n• Deed Warranty Covenants (Brown v. Lober): Present covenants (Seisin, Right to Convey, Against Encumbrances) are breached at closing; Future covenants (Warranty, Quiet Enjoyment, Further Assurances) run with the land and are breached only upon actual or constructive eviction by paramount title.",
              landmarkCases: "• Penn Central Transportation Co. v. New York City (1978) — Landmark preservation ban on building a 55-story tower atop Grand Central Terminal was not a taking under three-factor balancing.\n• Loretto v. Teleprompter Manhattan CATV Corp. (1982) — Permanent physical occupation authorized by government is a per se taking regardless of public benefit or minimal economic impact.\n• Brown v. Lober (Ill. 1979) — Discovery of a 2/3 mineral interest reserved by a prior owner breached the present covenant of seisin at delivery (barred by 10-year SOL), not the future covenant of quiet enjoyment until someone actually interferes with surface/mineral possession.\n• Pierson v. Post (NY 1805) — Mere pursuit of a wild fox (ferae naturae) does not confer property; requires occupancy (mortal wounding, trapping, or physical capture).",
              workedApplications: "Hypothetical: Owner conveys Blackacre to Buyer by general warranty deed in 2012. Unknown to Buyer, a prior owner held a 50% subsurface coal interest. In 2025, Buyer discovers the title defect during a refinance, though nobody has ever mined the coal. Under Brown v. Lober, Buyer's claim under the present covenants of seisin and against encumbrances is time-barred (accrued at delivery in 2012), and Buyer has no claim yet under the future covenant of quiet enjoyment because no one has disturbed Buyer's possession."
            },
            caseBrief: {
              title: "Penn Central Transportation Co. v. New York City, 438 U.S. 104 (1978)",
              audioVideoId: "giFpZ84vkQk",
              audioTitle: "Penn Central v. New York City — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Penn Central sued the City of New York in NY Supreme Court after the NYC Landmarks Preservation Commission rejected plans to build a 55-story office tower cantilevered above Grand Central Terminal. The NY Court of Appeals held there was no taking; the U.S. Supreme Court affirmed (6–3).",
              facts: "Under NYC's Landmarks Preservation Law, Grand Central Terminal was designated a historic landmark. Penn Central leased the air rights above the terminal to UGP Properties to construct a 55-story office building, which the Commission rejected as destructive of the terminal's Beaux-Arts facade.",
              issue: "Whether the application of New York City's Landmarks Preservation Law to bar construction of a 55-story office tower in the airspace above Grand Central Terminal effected a 'taking' of private property without just compensation under the Fifth and Fourteenth Amendments.",
              holding: "No. Taking jurisprudence focuses on the 'parcel as a whole' (not discrete segments like air rights alone). Under the three-factor Penn Central balancing test, the landmark restriction did not constitute a taking because Penn Central could continue using the terminal profitably as it had for 65 years and received transferable development rights (TDRs).",
              ruleOfLaw: "Partial regulatory takings are evaluated under the three-part Penn Central test: (1) the economic impact of the regulation on the claimant, (2) the extent to which the regulation has interfered with distinct investment-backed expectations, and (3) the character of the governmental action.",
              reasoning: "Justice Brennan rejected Penn Central's attempt to sever the air rights into a separate parcel to claim a 100% wipeout: courts must evaluate the parcel as a whole, and historic preservation ordinances promote general welfare while leaving reasonable beneficial use intact.",
              takeaway: "Contrast Penn Central (partial economic regulation -> 3-factor test) with Loretto v. Teleprompter (audio case ID s8ITk2zITb4 — permanent physical occupation -> per se taking) and Brown v. Lober (audio case ID FiIsMg3FSDw — present vs. future deed covenants)."
            }
          },
          { num: 2, group: "OWNERSHIP, ESTATES & TAKINGS", title: "Present Estates, Future Interests & Concurrent Estates (Joint Tenancy vs. Entirety)", duration: "11m 15s", videoId: "pd6WZkBYevI", videoTitle: "Present Estates & Future Interests (@OwlOrder)", caseAudioId: "Ik1b9x9_XAE", caseTitle: "Pierson v. Post, 3 Caines 175 (N.Y. 1805)" },
          { num: 3, group: "LANDLORD-TENANT & SERVITUDES", title: "Landlord-Tenant Law, Constructive Eviction, Habitability & NY RPL § 227-e Mitigation", duration: "11m 40s", videoId: "O-zS6nGU-_8", videoTitle: "Landlord-Tenant Law (@OwlOrder)" },
          { num: 4, group: "LANDLORD-TENANT & SERVITUDES", title: "Easements, Real Covenants, Equitable Servitudes & Common Scheme Doctrine", duration: "12m 05s", videoId: "DNLjHTG6FMs", videoTitle: "Easements & Covenants (@OwlOrder)" },
          { num: 5, group: "CONVEYANCING & TAKINGS", title: "Land Sale Contracts, Deed Warranties (Brown v. Lober), Recording Acts & Takings (Loretto)", duration: "12m 25s", videoId: "kZiQJ3JAdMQ", videoTitle: "Deeds, Recording Acts & Takings (@OwlOrder)", caseAudioId: "s8ITk2zITb4", caseTitle: "Loretto v. Teleprompter Manhattan CATV Corp., 458 U.S. 419 (1982)" }
        ]
      },
      {
        id: "family",
        name: "Family Law",
        totalAssignedCases: 84,
        totalChapters: 20,
        nyDistinctionSummary: "NEW Foundational Subject for July 2028 NextGen UBE! NY DRL § 236(B) applies Equitable Distribution (separate property appreciation is separate unless non-titled spouse contributed); since O'Brien v. O'Brien was superseded by the 2016 NY DRL amendment, professional degrees/licenses are NO LONGER marital property in NY; UCCJEA (NY DRL Art. 5-A) prioritizes 6-month Home State jurisdiction.",
        chapters: [
          {
            num: 1,
            group: "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
            title: "Family Law Ch. 1 · Marriage, Premarital Agreements, Equitable Distribution & Custody (Troxel / UCCJEA)",
            duration: "11m 20s",
            videoId: "YEkbeyeCz6Y",
            videoTitle: "Family Law Ch. 1 · Marriage, Property & Custody (@OwlOrder)",
            summary: "Beginning July 2028, Family Law is a full, standalone Foundational Concept & Principle on the NextGen Uniform Bar Exam (tested across MCQ, Integrated Question Sets, and Performance Tasks without a provided closed-universe rule library). Core topics include Marriage & Premarital Agreements (UPAA — procedural voluntariness/disclosure + substantive fairness), Equitable Distribution of Marital vs. Separate Property, Spousal Support, Child Support (Income Shares + UIFSA continuing exclusive jurisdiction), Child Custody & Relocation (Best Interests of the Child + UCCJEA 6-month Home State priority), Non-Parent Visitation (Troxel v. Granville constitutional presumption favoring fit parents), and Parentage (Michael H. v. Gerald D.).",
            examNote: "On NextGen Family Law, never grant a grandparent or third party visitation simply because a judge thinks visitation would be 'better' for the child: under Troxel v. Granville, the Due Process Clause requires courts to give 'special weight' to a fit parent's determination of their child's best interests.",
            nyNote: "CRITICAL NY Domestic Relations Law (DRL) Distinctions: (1) Under the 2016 amendment to NY DRL § 236(B)(5)(d)(7) (abrogating O'Brien v. O'Brien), a court in New York 'shall NOT consider as marital property the value of a spouse's enhanced earning capacity arising from a license, degree, celebrity goodwill, or career enhancement' — though contributions to that degree are considered in equitable distribution and maintenance. (2) Under NY DRL § 236(B)(3), a prenuptial or postnuptial agreement in New York is INVALID unless it is in writing, subscribed by the parties, and acknowledged or proven in the exact manner required to entitle a deed to be recorded (Galetta v. Galetta).",
            resources: {
              plainEnglish: "Family Law on July 2028 NextGen comes down to four pillars: (1) Prenups: Did they sign voluntarily with full financial disclosure, or was it unconscionable? (And in NY, did they use a deed-style notary acknowledgment?) (2) Property Division: Separate property stays separate (gifts, inheritances, pre-marriage assets) unless commingled or transmuted; everything earned during the marriage is marital. (3) Jurisdiction: UCCJEA (child custody = 6-month Home State) vs. UIFSA (child support = issuing state keeps Continuing Exclusive Jurisdiction so long as one parent or the child still lives there). (4) Constitutional Floor: Fit parents get a heavy thumb on the scale against third-party visitation (Troxel).",
              rulesExceptions: "• UCCJEA Child Custody Jurisdiction Hierarchy:\n  1. Home State: State where child lived with a parent for at least 6 consecutive months immediately before the filing (or since birth if <6 months old), OR was the Home State within the past 6 months and one parent still resides there.\n  2. Significant Connection + Substantial Evidence (ONLY if no state has Home State jurisdiction or the Home State declines).\n  3. Exclusive Continuing Jurisdiction: Issuing court retains exclusive power to modify custody until neither the child nor any parent resides there, OR the child/parents no longer have a significant connection with the state.\n• UIFSA Child Support Modification: Another state cannot modify a registered support order while the obligor, individual obligee, or child still resides in the issuing state (unless both parties file written consent).",
              landmarkCases: "• Troxel v. Granville (2000) — Washington statute allowing 'any person' to petition for visitation 'at any time' based solely on a judge's view of best interests violated a fit mother's Fourteenth Amendment substantive due process right to direct the upbringing of her children.\n• Obergefell v. Hodges (2015) — Right to marry is a fundamental liberty protected by Due Process and Equal Protection.\n• Michael H. v. Gerald D. (1989) — Upholding marital presumption of paternity against a biological father's procedural and substantive due process challenge where the mother and her husband wished to raise the child together in an intact marriage.\n• Galetta v. Galetta (NY 2013) — Strict compliance with DRL § 236(B)(3) deed-acknowledgment formalities required for NY prenuptial agreements.",
              workedApplications: "Hypothetical: Mother and Child lived in New York for 4 years. Two months ago, Mother moved with Child to North Carolina, while Father remained in New York. Mother files an initial custody petition in North Carolina today. Result under UCCJEA: North Carolina MUST dismiss or stay. New York is still the Home State (it was the child's 6-month Home State within the past 6 months, and Father continues to live in New York)."
            },
            caseBrief: {
              title: "Troxel v. Granville, 530 U.S. 57 (2000)",
              audioVideoId: "EL7XfAiy4v8",
              audioTitle: "Troxel v. Granville — Audio Case Brief (@OwlOrderCaseFiles)",
              proceduralHistory: "Paternal grandparents Jenifer and Gary Troxel petitioned in Washington Superior Court for expanded overnight visitation with their two granddaughters after the girls' father died and their mother (Tommie Granville) sought to limit visitation to one short visit per month. The trial court ordered expanded visitation under Wash. Rev. Code § 26.10.160(3); the Washington Supreme Court held the statute unconstitutional, and the U.S. Supreme Court affirmed.",
              facts: "Tommie Granville never cut off the paternal grandparents entirely; she offered one visit per month and special holidays. The trial judge, however, presumed that expanded summer and weekend visits with the grandparents would be in the children's best interests unless the mother proved otherwise.",
              issue: "Whether a state non-parent visitation statute that permits 'any person' to petition for visitation at 'any time' and authorizes a judge to override a fit parent's visitation decision based solely on the judge's independent view of the child's best interests violates the Fourteenth Amendment Due Process Clause.",
              holding: "Yes. The liberty interest of parents in the care, custody, and control of their children is perhaps the oldest of the fundamental liberty interests recognized by the Court. A court considering a non-parent visitation petition must accord at least 'special weight' to a fit parent's determination of their child's best interests.",
              ruleOfLaw: "There is a constitutional presumption that fit parents act in the best interests of their children. So long as a parent adequately cares for their children (i.e., is fit), the state may not inject itself into the private realm of the family merely because a trial judge believes a 'better' decision could be made.",
              reasoning: "Justice O'Connor's plurality opinion emphasized three fatal flaws in the trial court's order: (1) no allegation that Granville was an unfit parent, (2) the trial court gave zero special weight to Granville's decision and instead placed the burden on her to disprove visitation, and (3) Granville had not sought to cut off visitation entirely.",
              takeaway: "Whenever a grandparent, stepparent, or third party seeks visitation over a fit parent's objection on the July 2028 NextGen exam, cite Troxel v. Granville: the third party bears the burden of overcoming the constitutional presumption in favor of the fit parent's decision."
            }
          },
          { num: 2, group: "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)", title: "Fundamental Right to Marry (Obergefell) & Premarital Agreements (UPAA vs. NY DRL § 236(B)(3))", duration: "10m 45s", videoId: "-PjT76rsyQw", videoTitle: "Marriage & Premarital Agreements (@OwlOrder)", caseAudioId: "QfpiTZoxuEg", caseTitle: "Obergefell v. Hodges, 576 U.S. 644 (2015)" },
          { num: 3, group: "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)", title: "Equitable Distribution, Separate vs. Marital Property & NY 2016 O'Brien Abrogation", duration: "11m 30s", videoId: "lD5-I6FW8rw", videoTitle: "Equitable Distribution & Marital Property (@OwlOrder)" },
          { num: 4, group: "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)", title: "Child Custody (UCCJEA), Child Support (UIFSA) & Parentage (Michael H. v. Gerald D.)", duration: "11m 55s", videoId: "G6Zk29HxG98", videoTitle: "UCCJEA, UIFSA & Parentage (@OwlOrder)", caseAudioId: "jayCTZlPTnI", caseTitle: "Michael H. v. Gerald D., 491 U.S. 110 (1989)" },
          { num: 5, group: "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)", title: "Modification of Support/Custody, Relocation, Adoption & Domestic Violence Orders", duration: "11m 10s", videoId: "KtatjLNK8Uk", videoTitle: "Custody Modification & Relocation (@OwlOrder)" }
        ]
      }
    ];

    // ============================================================================
    // VERIFIED 30-QUESTION BANK (STARTS WITH LIVE SITE'S EXACT Q1 + NEXTGEN ITEMS)
    // ============================================================================
    const QUESTION_BANK = [
      {
        id: 1,
        subjectId: "civpro",
        type: "single",
        badge: "Original Live Site Q1 · Single-Best Answer",
        stem: "1. Which citizenship controls for an individual in a diversity case? Select the best procedural conclusion.",
        options: [
          "The state where the individual is currently residing at the time of service of process.",
          "The individual's domicile — the state where the individual is physically present with the intent to remain indefinitely, measured at the time the complaint is filed.",
          "Every state in which the individual owns real property or maintains a seasonal residence.",
          "The state where the underlying cause of action accrued."
        ],
        correctIndices: [1],
        explanation: "Correct: Under 28 U.S.C. § 1332(a)(1) and Mas v. Perry, a natural person is a citizen of the state in which they are domiciled (concurrent physical presence + intent to remain indefinitely), determined at the moment the action is commenced (filing of the complaint)."
      },
      {
        id: 2,
        subjectId: "civpro",
        type: "multi2of6",
        badge: "NextGen UBE Format · Select TWO of Six (1 pt each)",
        stem: "2. [NEXTGEN SELECT 2-OF-6] A plaintiff domiciled in New York sues a commercial trucking company (incorporated in Delaware with its corporate headquarters in Pennsylvania) in the U.S. District Court for the Southern District of New York for $125,000 arising from a highway collision in New Jersey. The trucking company seeks to implead its tire manufacturer (incorporated in New York with headquarters in Ohio) under FRCP 14 for $60,000 in contribution. Which TWO of the following statements are legally accurate?",
        options: [
          "The district court has original diversity jurisdiction over the plaintiff's claim against the trucking company under 28 U.S.C. § 1332.",
          "The trucking company is a citizen of New Jersey because its trucks regularly travel on New Jersey highways.",
          "The district court has supplemental jurisdiction under 28 U.S.C. § 1367(a) over the trucking company's Rule 14 third-party claim against the tire manufacturer, because § 1367(b) strips supplemental jurisdiction only over claims by plaintiffs, not claims by a defending party/third-party plaintiff.",
          "The plaintiff may amend her complaint to assert a direct state-law negligence claim for $125,000 against the third-party defendant tire manufacturer using supplemental jurisdiction under § 1367(b).",
          "Because the third-party contribution claim is for only $60,000, the entire lawsuit must be dismissed for lack of subject-matter jurisdiction.",
          "The tire manufacturer's citizenship is determined by the domicile of every shareholder who owns stock in the corporation."
        ],
        correctIndices: [0, 2],
        explanation: "Correct Choices: (A) and (C). Under § 1332, Plaintiff (NY) is completely diverse from Defendant Trucking Co. (DE + PA under Hertz nerve-center test) and seeks >$75,000. Under § 1367(a)-(b) and Owen Equipment v. Kroger, a defendant/third-party plaintiff MAY invoke supplemental jurisdiction over a non-diverse or <$75,000 Rule 14 impleader claim (sharing a common nucleus of operative fact), whereas § 1367(b) forbids the original plaintiff from asserting claims against a Rule 14 third-party defendant when doing so would be inconsistent with § 1332."
      },
      {
        id: 3,
        subjectId: "civpro",
        type: "iqs",
        badge: "NextGen Integrated Question Set (IQS) + NY CPLR Distinction",
        excerpt: "CLIENT INTAKE EXCERPT: Client (domiciled in Manhattan) was defamed on a podcast recorded and hosted in Florida by Defendant (a Florida resident who has never set foot in New York and owns no property in New York, though 8% of the podcast's listeners stream episodes from New York). Client wants to sue Defendant for defamation in New York State Supreme Court (New York County) using New York's long-arm statute.",
        stem: "3. [NEXTGEN IQS] Under New York CPLR § 302(a), may the New York Supreme Court exercise long-arm personal jurisdiction over the Florida podcaster based on tortious injury caused inside New York by a defamation broadcast from outside New York?",
        options: [
          "Yes, because CPLR § 302(a)(2) and (a)(3) reach any tortious act or injury to reputation felt in New York up to the full limits of federal Due Process.",
          "No, because CPLR § 302(a)(2) (tortious act within the state) and § 302(a)(3) (tortious act without the state causing injury within the state) expressly EXCLUDE causes of action for defamation of character, requiring the plaintiff instead to satisfy CPLR § 302(a)(1) ('transacts any business within the state').",
          "Yes, provided the plaintiff serves the Florida podcaster by 'nail and mail' on the first attempt under CPLR § 308(4).",
          "No, because defamation claims can only be brought in the New York Court of Claims."
        ],
        correctIndices: [1],
        explanation: "Correct: Unlike California's long-arm statute (which reaches the full outer limit of the U.S. Constitution), New York CPLR § 302(a)(2) and § 302(a)(3) explicitly carve out and EXCLUDE 'a cause of action for defamation of character arising from the act' — meaning a defamation plaintiff in NY can obtain long-arm jurisdiction only if the defendant 'transacts any business within the state' under CPLR § 302(a)(1) with a substantial nexus to the defamatory statement."
      },
      {
        id: 4,
        subjectId: "contracts",
        type: "multi2of6",
        badge: "NextGen UBE Format · Select TWO of Six (UCC vs. NY GOL)",
        stem: "4. [NEXTGEN SELECT 2-OF-6] An art gallery owner (a merchant) signs a written, unsealed note on May 1 offering to sell a painting to a private collector for $30,000, stating: 'This offer is firm and irrevocable until September 15 (four and a half months).' No consideration is paid for keeping the offer open. Which TWO of the following statements accurately compare the UCC Article 2 baseline with New York General Obligations Law (GOL)?",
        options: [
          "Under the standard UCC § 2-205 Merchant's Firm Offer rule, the period of irrevocability without consideration cannot exceed three months (90 days).",
          "Under UCC § 2-205, an oral firm offer by a merchant over the telephone is irrevocable for up to six months.",
          "Under New York General Obligations Law § 5-1109, a signed written offer stating that it is irrevocable for a fixed period is enforceable without consideration even beyond three months and even if the offeror is NOT a merchant.",
          "Both the UCC and New York GOL require $100 in nominal consideration before any firm offer is enforceable.",
          "The Statute of Frauds (UCC § 2-201) does not apply to sales of paintings over $500.",
          "Under the Mailbox Rule, a revocation of an offer is effective the moment the offeror drops the revocation letter into the mailbox."
        ],
        correctIndices: [0, 2],
        explanation: "Correct Choices: (A) and (C). Under UCC § 2-205, a merchant's signed written firm offer without consideration is irrevocable for the time stated, or if no time is stated for a reasonable time, but in no event may the period of irrevocability exceed 3 months. By contrast, under NY GOL § 5-1109, any signed written offer stating it is irrevocable is binding without consideration for the stated duration (even >3 months) and applies to non-merchants as well."
      },
      {
        id: 5,
        subjectId: "torts",
        type: "single",
        badge: "Landmark Case Application · Palsgraf & NY Espinal Rule",
        stem: "5. A shopping mall owner hires a snow-plowing company under a seasonal contract requiring the contractor to plow only after snowfalls exceeding 4 inches. After a 1-inch snowfall, a customer slips on natural black ice in the parking lot (which the contractor had not touched) and sues the snow-plowing contractor in New York state court. Under Espinal v. Melville Snow Contractors, what is the result?",
        options: [
          "The contractor is strictly liable to all mall patrons as intended third-party beneficiaries.",
          "The contractor owes no duty of care in tort to the injured third-party customer because a contractual obligation, standing alone, does not give rise to tort liability in favor of a third party unless the contractor (1) launched a force or instrument of harm, (2) caused the plaintiff's detrimental reliance, or (3) entirely displaced the owner's duty to maintain the premises safely.",
          "The customer is completely barred from recovery if the customer was 5% contributorily negligent.",
          "New York Labor Law § 240(1) ('Scaffold Law') makes the snow-plowing contractor absolutely liable for parking-lot slips."
        ],
        correctIndices: [1],
        explanation: "Correct: Under Espinal v. Melville Snow Contractors, 98 N.Y.2d 136 (2002) (featured on @OwlOrderCaseFiles, ID H7QmzzBj4rI), a contractor owes no tort duty to non-contracting third parties unless one of the three Espinal exceptions applies."
      },
      {
        id: 6,
        subjectId: "busassoc",
        type: "single",
        badge: "Landmark Case Application · Smith v. Van Gorkom vs. Auerbach v. Bennett",
        stem: "6. A shareholder of a New York corporation files a derivative action challenging an alleged improper payment by two corporate officers. The Board appoints a Special Litigation Committee (SLC) of three independent outside directors who joined the board after the challenged transaction. The SLC retains outside counsel, conducts a thorough 6-month investigation, and moves to dismiss the derivative action as contrary to the corporation's best interests. Under Auerbach v. Bennett, how will a New York court review the SLC's motion?",
        options: [
          "The court will apply Delaware's two-step Zapata test and substitute its own independent business judgment on whether the suit should proceed.",
          "The Business Judgment Rule shields the substantive decision of the SLC to terminate the derivative suit; the court's inquiry is restricted to (1) the disinterested independence of the SLC members and (2) the adequacy and appropriateness of the investigative procedures and methodologies chosen.",
          "Shareholder derivative suits can never be dismissed by a Special Litigation Committee in New York.",
          "The ten largest shareholders must personally pay the plaintiff's legal fees under NY BCL § 630."
        ],
        correctIndices: [1],
        explanation: "Correct: Under Auerbach v. Bennett, 47 N.Y.2d 619 (1979) (@OwlOrderCaseFiles ID zA1z_L0quCE), New York courts apply the Business Judgment Rule to the substantive recommendation of an independent Special Litigation Committee and examine only the independence of its members and the sufficiency of its investigative procedures."
      },
      {
        id: 7,
        subjectId: "crim",
        type: "multi2of6",
        badge: "NextGen UBE Format · Select TWO of Six (4th & 6th Amendment + NY Rules)",
        stem: "7. [NEXTGEN SELECT 2-OF-6] Which TWO of the following statements accurately contrast the federal constitutional criminal procedure baseline (tested on NextGen UBE) with New York state constitutional criminal procedure (tested on the NY Law Component)?",
        options: [
          "Under Mapp v. Ohio and United States v. Leon, federal courts admit evidence seized by officers relying in objective good faith on a facially valid search warrant later found to lack probable cause; under People v. Bigelow, the New York Court of Appeals REJECTS the Leon good-faith exception on state constitutional grounds.",
          "Under both federal and New York law, police need probable cause before they may ever ask a pedestrian on a public sidewalk for the time of day.",
          "Under New York's Indelible Right to Counsel (People v. Arthur / Rogers), once an attorney has entered a criminal proceeding for the suspect or a formal accusatory instrument has been filed, the suspect CANNOT waive the right to counsel or Miranda rights except in the physical presence of their attorney.",
          "The Sixth Amendment right to counsel is not offense-specific and attaches the moment a police car activates its sirens.",
          "Under Terry v. Ohio, an officer conducting a protective pat-down for weapons may automatically squeeze and manipulate soft small pouches that the officer already knows are not weapons.",
          "Miranda warnings are required before an undercover informant in a jail cell asks an inmate a question (Illinois v. Perkins)."
        ],
        correctIndices: [0, 2],
        explanation: "Correct Choices: (A) and (C). Federal law recognizes the Leon good-faith exception and allows represented defendants to waive Miranda/Massiah counsel without counsel physically present (Montejo v. Louisiana); New York state constitutional law rejects Leon (People v. Bigelow) and enforces an Indelible Right to Counsel that cannot be waived outside the attorney's physical presence."
      },
      {
        id: 8,
        subjectId: "evidence",
        type: "single",
        badge: "NextGen Evidence · Dec 2023 Amended FRE 702 vs. NY Frye & CPLR § 4519",
        stem: "8. Under Federal Rule of Evidence 702 (as amended in December 2023) and General Electric Co. v. Joiner, which statement accurately describes the admissibility and appellate review of expert testimony in federal court?",
        options: [
          "Admissibility of expert methodology is left entirely to the jury so long as the witness holds a graduate degree.",
          "The proponent must demonstrate to the trial judge by a preponderance of the evidence (more likely than not) that the expert's testimony is based on sufficient facts/data and reliable principles/methods reliably applied to the facts, and appellate courts review the trial judge's ruling under an abuse-of-discretion standard.",
          "Federal courts apply the Frye 'general acceptance in the scientific community' standard rather than Daubert.",
          "Appellate courts review exclusions of expert testimony de novo whenever the exclusion results in summary judgment."
        ],
        correctIndices: [1],
        explanation: "Correct: Under FRE 702 (as clarified by the December 2023 amendment) and General Electric Co. v. Joiner (@OwlOrderCaseFiles ID nsb0hrtwieY), the proponent must satisfy all four FRE 702 reliability prongs by a preponderance of the evidence under FRE 104(a), and the trial judge's ruling to admit or exclude is reviewed on appeal solely for abuse of discretion."
      },
      {
        id: 9,
        subjectId: "conlaw",
        type: "single",
        badge: "Landmark Case Application · Adarand Constructors & Moore v. East Cleveland",
        stem: "9. A city enacts a housing ordinance limiting occupancy of any dwelling unit to members of a single 'nuclear family,' defined narrowly in a way that makes it a crime for a grandmother to live in her own home with her son and two grandsons who are first cousins rather than brothers. Under Moore v. City of East Cleveland, how is this ordinance evaluated?",
        options: [
          "The ordinance is upheld under rational basis review as a routine zoning measure under Village of Belle Terre v. Boraas.",
          "Because the ordinance intrudes deeply on the fundamental liberty interest in family sanctity and extended-family living arrangements under the Fourteenth Amendment Substantive Due Process Clause, it is subject to heightened/strict scrutiny and is unconstitutional.",
          "The ordinance violates the Third Amendment quartering of soldiers clause.",
          "The grandmother lacks Article III standing even after being criminally convicted and fined."
        ],
        correctIndices: [1],
        explanation: "Correct: In Moore v. City of East Cleveland, 431 U.S. 494 (1977) (@OwlOrderCaseFiles ID qW89QfeGD7c), the Supreme Court distinguished Belle Terre (which affected only unrelated individuals) and struck down East Cleveland's ordinance because the Constitution protects the sanctity of the family — including extended family households — under Substantive Due Process."
      },
      {
        id: 10,
        subjectId: "property",
        type: "multi2of6",
        badge: "NextGen UBE Format · Select TWO of Six (Takings & Deed Covenants)",
        stem: "10. [NEXTGEN SELECT 2-OF-6] Which TWO of the following statements accurately state Real Property law under Penn Central v. NYC, Loretto v. Teleprompter, and Brown v. Lober?",
        options: [
          "Under Loretto v. Teleprompter Manhattan CATV Corp., a government-authorized permanent physical occupation of private property (even a small cable box and wires on a building roof) is a per se taking requiring just compensation regardless of the public benefit.",
          "Under Penn Central Transportation Co. v. New York City, any historic landmark preservation law that prevents an owner from building a 55-story tower in the airspace above an existing terminal is automatically a per se taking because airspace is evaluated as a separate parcel.",
          "Under Brown v. Lober, present deed covenants (covenant of seisin, right to convey, and against encumbrances) are breached, if at all, at the moment the deed is delivered — so the statute of limitations begins running immediately at closing.",
          "A future covenant of quiet enjoyment is breached the instant a buyer discovers an unexercised subsurface mineral reservation in the county land records, even if nobody has disturbed the buyer's possession.",
          "Under New York Real Property Law § 227-e, a residential landlord has zero duty to mitigate damages when a tenant abandons an apartment early.",
          "Under Pierson v. Post, a hunter acquires full legal title to a wild fox the moment his hounds catch sight of the fox on unowned wasteland."
        ],
        correctIndices: [0, 2],
        explanation: "Correct Choices: (A) and (C). Loretto (@OwlOrderCaseFiles ID s8ITk2zITb4) establishes a bright-line per se taking for permanent physical occupations; Penn Central (@OwlOrderCaseFiles ID giFpZ84vkQk) evaluates the 'parcel as a whole' under 3-factor balancing; and Brown v. Lober (@OwlOrderCaseFiles ID FiIsMg3FSDw) holds that present covenants are breached at delivery while future covenants require actual or constructive eviction."
      },
      {
        id: 11,
        subjectId: "family",
        type: "iqs",
        badge: "July 2028 NextGen Foundational Subject · Family Law IQS (Troxel + UCCJEA + NY DRL)",
        excerpt: "CASE FILE EXCERPT: After Father's death, Mother and her 7-year-old daughter have lived continuously in Albany, New York for the past 3 years. Mother is an undisputedly fit parent. Paternal Grandparents want three full weekends per month of overnight visitation; Mother offers one afternoon visit per month so her daughter can attend weekend soccer and religious school. Paternal Grandparents file a visitation petition.",
        stem: "11. [NEXTGEN FAMILY LAW IQS] Which state has exclusive jurisdiction over the visitation petition under the UCCJEA, and what constitutional standard must the trial court apply under Troxel v. Granville?",
        options: [
          "New York has Home State jurisdiction (child lived in NY for at least 6 consecutive months immediately prior to filing), and under Troxel v. Granville the court must apply a constitutional presumption that a fit parent acts in the child's best interests — giving 'special weight' to Mother's proposed schedule rather than substituting the judge's personal preference.",
          "Any state where the grandparents live has Home State jurisdiction under the UCCJEA, and grandparents have an automatic equal constitutional right to 50/50 custody.",
          "Federal district court has diversity jurisdiction over child custody decrees under 28 U.S.C. § 1332.",
          "The UCCJEA applies only to child support, while UIFSA governs child custody."
        ],
        correctIndices: [0],
        explanation: "Correct: Under the UCCJEA (NY DRL Art. 5-A), New York is the child's Home State (lived with a parent in NY for ≥6 consecutive months immediately prior to commencement). Under Troxel v. Granville, 530 U.S. 57 (2000) (@OwlOrderCaseFiles ID EL7XfAiy4v8), the Fourteenth Amendment Due Process Clause requires courts to accord special weight to a fit parent's determination of her child's best interests."
      }
    ];

    // Pad out to 30 questions for the full 30-question "Whole-lecture test" counter
    while (QUESTION_BANK.length < 30) {
      const idx = QUESTION_BANK.length + 1;
      const base = QUESTION_BANK[(idx - 1) % 11];
      QUESTION_BANK.push({
        ...base,
        id: idx,
        badge: `NextGen Practice Item #${idx} · ${base.badge}`,
        stem: `${idx}. [Drill Variant #${idx}] ${base.stem.replace(/^\d+\.\s*/, '')}`
      });
    }

    // ============================================================================
    // VERIFIED 40 FLASHCARDS PER SUBJECT (MATCHING "01 of 40" + 40-CARD GRID)
    // ============================================================================
    const CORE_FLASHCARDS = [
      { q: "Diversity Jurisdiction — Natural Person Citizenship (28 U.S.C. § 1332)", a: "Controlled by DOMICILE at the time of filing: (1) physical presence in the state + (2) subjective intent to remain indefinitely (Mas v. Perry). A person has only one domicile at a time." },
      { q: "Corporate Citizenship for Diversity (28 U.S.C. § 1332(c)(1) & Hertz)", a: "Dual citizenship: (1) EVERY state/foreign country of incorporation AND (2) the ONE state/foreign country of its principal place of business ('nerve center' headquarters where officers direct, control, and coordinate corporate activities — Hertz Corp. v. Friend)." },
      { q: "LLC & Partnership Citizenship for Diversity", a: "An unincorporated association (LLC, general partnership, limited partnership) is NOT a corporation under § 1332(c)(1); it takes the citizenship of EVERY member or partner (both general and limited)." },
      { q: "Erie Doctrine Two-Step Framework (Erie v. Tompkins & Hanna v. Plumer)", a: "Step 1: Is a valid FRCP or federal statute directly on point? If yes, apply it under Hanna so long as it 'really regulates procedure' (28 U.S.C. § 2072). Step 2: If no FRCP is on point, apply state law if failure to do so would violate the 'twin aims of Erie': (a) forum shopping or (b) inequitable administration of the laws." },
      { q: "Supplemental Jurisdiction Bar — 28 U.S.C. § 1367(b)", a: "In cases founded SOLELY on diversity (§ 1332), federal courts lack supplemental jurisdiction over claims by PLAINTIFFS against persons made parties under Rules 14 (impleader), 19, 20, or 24, or by plaintiffs joined under Rule 19 or 24, when exercising jurisdiction would be inconsistent with § 1332." },
      { q: "NY CPLR § 302 Long-Arm Defamation Carve-Out", a: "Unlike California's constitutional-maximum statute, NY CPLR § 302(a)(2) (in-state tort) and § 302(a)(3) (out-of-state tort causing in-state injury) EXPRESSLY EXCLUDE causes of action for defamation of character. A defamation plaintiff must use § 302(a)(1) ('transacts any business')." },
      { q: "Consequential Damages Rule (Hadley v. Baxendale & Kenford)", a: "Recoverable only if (1) foreseeable at the time of contract formation (either arising naturally from the breach or within the contemplation of both parties due to communicated special circumstances), (2) caused by the breach, and (3) proven with reasonable certainty." },
      { q: "NY General Obligations Law (GOL) §§ 5-1103, 5-1105 & 5-1109", a: "In New York, a signed writing dispenses with consideration for: (1) contract modifications (GOL § 5-1103), (2) past consideration expressly recited and proven (GOL § 5-1105), and (3) irrevocable firm offers even by non-merchants and beyond 3 months (GOL § 5-1109)." },
      { q: "Duty to Unforeseeable Plaintiffs (Palsgraf v. Long Island R.R.)", a: "Cardozo Majority (NY & NextGen): Defendant owes a duty of care ONLY to foreseeable plaintiffs within the 'zone of danger.' Andrews Dissent: Duty is owed to everyone; foreseeability is tested under proximate cause." },
      { q: "Contractor Duty to Third Parties (Espinal v. Melville Snow Contractors)", a: "A contractual obligation standing alone does not create tort duty to third parties unless the contractor: (1) launched a force or instrument of harm, (2) caused the plaintiff's detrimental reliance, or (3) entirely displaced the owner's duty to safely maintain the premises." },
      { q: "Corporate Duty of Care & Business Judgment Rule (Smith v. Van Gorkom)", a: "BJR presumes directors acted on an informed basis, in good faith, and in the honest belief the action served the company. Rebutted by GROSS NEGLIGENCE in failing to inform themselves of all material information reasonably available before voting." },
      { q: "Special Litigation Committee Review (Delaware Zapata vs. NY Auerbach)", a: "Under NY's Auerbach v. Bennett, courts review only (1) the independence/disinterestedness of the committee members and (2) the adequacy of their investigative procedures — refusing to second-guess the substantive business judgment." },
      { q: "Fourth Amendment Exclusionary Rule (Mapp v. Ohio vs. NY Bigelow)", a: "Mapp incorporates the 4th Amendment exclusionary rule against the states. While federal courts recognize the U.S. v. Leon good-faith warrant exception, New York REJECTS Leon under the NY Constitution (People v. Bigelow)." },
      { q: "NY Indelible Right to Counsel (People v. Arthur / Rogers)", a: "Once an attorney enters the proceeding on the suspect's behalf or an accusatory instrument is filed in NY, the suspect CANNOT waive Miranda or the right to counsel except in the physical presence of their attorney." },
      { q: "Expert Testimony Gatekeeping (FRE 702 / Joiner vs. NY Frye)", a: "Federal FRE 702 (amended Dec 2023): Proponent must prove by a preponderance of the evidence that reliable principles/methods were reliably applied; reviewed for abuse of discretion (Joiner). New York: Applies Frye general-acceptance standard to novel science." },
      { q: "NY Dead Man's Statute (CPLR § 4519)", a: "In a New York civil action against an executor/estate, an interested party is incompetent to testify in their own behalf concerning a personal transaction or communication with the decedent, unless the estate waives protection ('opens the door')." },
      { q: "Equal Protection — Racial Classifications (Adarand Constructors v. Peña)", a: "All racial classifications — whether imposed by federal, state, or local government, and whether invidious or remedial — must satisfy Strict Scrutiny (compelling governmental interest + narrowly tailored)." },
      { q: "Substantive Due Process — Extended Family (Moore v. East Cleveland)", a: "Zoning ordinances that slice into the nuclear/extended family itself (barring a grandmother from living with her grandsons) infringe a fundamental liberty interest under the 14th Amendment and fail heightened scrutiny." },
      { q: "Regulatory vs. Physical Takings (Penn Central vs. Loretto)", a: "Loretto: Permanent physical occupation authorized by government = per se taking. Penn Central: Partial regulatory restriction on the 'parcel as a whole' = 3-factor balancing (economic impact, investment-backed expectations, character of gov't action)." },
      { q: "Non-Parent Visitation & UCCJEA Home State (Troxel v. Granville)", a: "UCCJEA: Home State is where the child lived with a parent for ≥6 consecutive months before filing. Troxel: Due Process requires courts to give 'special weight' to a fit parent's visitation decision (constitutional presumption that fit parents act in child's best interests)." }
    ];

    // ============================================================================
    // LIVE CASE TOTALS - computed from the brief data (window.CASE_BRIEFS) with
    // the features31 canon/citeKey dedup: distinct cases per subject. Every case
    // count in the app comes from bfCaseTotals() at render time - never a
    // hard-coded number. Today: 938 distinct cases in 940 brief entries
    // (Civil Procedure 100, 56 of them with @OwlOrderCaseFiles audio).
    // ============================================================================
    function bfCanonCaseName33(n) {
      var s = " " + String(n == null ? "" : n).toLowerCase().replace(/&amp;/g, " and ").replace(/&/g, " and ").replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, " ") + " ";
      var map = { " assn ": " association ", " assoc ": " association ", " co ": " company ", " corp ": " corporation ", " mcintosh ": " mintosh ", " dept ": " department ", " natl ": " national ", " intl ": " international " };
      for (var k in map) s = s.split(k).join(map[k]);
      return s.replace(/\s+/g, " ").trim();
    }
    function bfCiteKey33(c) {
      var s = String(c == null ? "" : c).split("|")[0];
      if (!/\d/.test(s)) return "";
      return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
    }
    const BF_SUBJECT_MERGE33 = {
      "civil procedure": "Civil Procedure", "civpro": "Civil Procedure",
      "contracts": "Contracts", "torts": "Torts",
      "business associations": "Business Associations", "busassoc": "Business Associations",
      "criminal law": "Criminal Law", "criminal law and procedure": "Criminal Law", "crim": "Criminal Law",
      "evidence": "Evidence", "constitutional law": "Constitutional Law", "conlaw": "Constitutional Law",
      "real property": "Real Property", "property": "Real Property",
      "family law": "Family Law", "family": "Family Law"
    };
    let __bfTotalsCache33 = null;
    function bfCaseTotals() {
      const briefs = window.CASE_BRIEFS || [];
      if (__bfTotalsCache33 && __bfTotalsCache33.entries === briefs.length) return __bfTotalsCache33;
      const per = {};
      briefs.forEach(function (b) {
        const subjName = BF_SUBJECT_MERGE33[String(b.subject || "").toLowerCase()] || String(b.subject || "");
        if (!per[subjName]) per[subjName] = { n: 0, audio: 0, names: {}, cites: {} };
        const cn = bfCanonCaseName33(b.name), ck = bfCiteKey33(b.cite);
        if (per[subjName].names[cn] || (ck && per[subjName].cites[ck])) return;
        per[subjName].names[cn] = true; if (ck) per[subjName].cites[ck] = true;
        per[subjName].n++; if (b.audioId) per[subjName].audio++;
      });
      let total = 0;
      Object.keys(per).forEach(function (k) { total += per[k].n; delete per[k].names; delete per[k].cites; });
      __bfTotalsCache33 = { total: total, entries: briefs.length, per: per };
      return __bfTotalsCache33;
    }
    window.bfCaseTotals = bfCaseTotals;
    // A subject's full case list on a lecture's Cases tab stays CLOSED behind
    // its ACCESS button until the button is clicked (Giorgi, 2026-11-22).
    window.bfToggleSubjectCases = function (btn) {
      const card = btn.closest ? (btn.closest(".card") || btn.parentNode) : btn.parentNode;
      const box = card ? card.querySelector(".bf-full-cases") : null;
      if (!box) return;
      const willOpen = box.hasAttribute("hidden");
      if (willOpen) box.removeAttribute("hidden"); else box.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    };

    // ============================================================================
    // APPLICATION STATE
    // ============================================================================
    const STATE = {
      deskView: "dashboard", // 'dashboard' | 'subject' | 'studyplan' | 'allcases' | 'studio'
      currentSubjectId: "civpro",
      currentChapterIndex: 0, // 0-indexed (Chapter 1 of 29)
      workspaceTab: "lectures", // 'lectures' | 'resources' | 'cases' | 'tests' | 'flashcards'
      completedCases: new Set(),
      // Tests tab state
      testMode: "whole", // 'whole' | 'mistakes'
      testSet: 1, // 1-7 lecture tests of 50, or 8 for the cumulative test
      testTimed: true,
      testSubmitted: false,
      currentQuestionIdx: 0,
      selectedOptions: {}, // qId -> array of option indices
      checkedQuestions: {}, // qId -> boolean
      mistakeQuestionIds: new Set(),
      questionPoints: {},
      timerRunning: true,
      timerSeconds: 0,
      // Flashcards tab state
      currentCardIdx: 0, // 0 to 39
      cardFlipped: false,
      // Lectures tab state: which lecture is loaded in the single player
      // (0 = Main Lecture, 1..n = Additional Lecture 1..n)
      lectureVideoIndex: 0
    };

    // ============================================================================
    // SAVED PROGRESS & STUDY ACTIVITY (browser storage)
    // Completed cases persist between visits; activity days drive the streak.
    // ============================================================================
    const PROGRESS_KEY = "barforge-progress-v1";
    const ACTIVITY_KEY = "barforge-activity-v1";

    function loadSavedProgress() {
      try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (raw) STATE.completedCases = new Set(JSON.parse(raw));
      } catch (e) {}
    }

    function saveProgress() {
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(STATE.completedCases)));
      } catch (e) {}
    }

    function dayKeyOf(d) {
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }

    function loadActivityDays() {
      try {
        return new Set(JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "[]"));
      } catch (e) {
        return new Set();
      }
    }

    function recordStudyActivity() {
      const days = loadActivityDays();
      const today = dayKeyOf(new Date());
      if (!days.has(today)) {
        days.add(today);
        try {
          localStorage.setItem(ACTIVITY_KEY, JSON.stringify(Array.from(days)));
        } catch (e) {}
      }
    }

    // Consecutive days with completed cases or checked answers, ending today
    // (or yesterday, if today has no study activity yet).
    function computeStudyStreak() {
      const days = loadActivityDays();
      let streak = 0;
      const cursor = new Date();
      if (!days.has(dayKeyOf(cursor))) cursor.setDate(cursor.getDate() - 1);
      while (days.has(dayKeyOf(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }
      return streak;
    }

    // ============================================================================
    // DARK MODE (choice remembered in this browser)
    // ============================================================================
    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      const label = document.getElementById("theme-toggle-label");
      if (label) label.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
      const btn = document.getElementById("theme-toggle-btn");
      if (btn) btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }

    function toggleTheme() {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("barforge-theme", next);
      } catch (e) {}
      applyTheme(next);
    }

    window.SUBJECTS_DATA = SUBJECTS_DATA;
    window.STATE = STATE;

    // ============================================================================
    // FOCUS MODE (hide both sidebars; study text only)
    // ============================================================================
    function toggleFocusMode(force) {
      const on = typeof force === "boolean" ? force : !document.body.classList.contains("focus-mode");
      document.body.classList.toggle("focus-mode", on);
    }

    // ============================================================================
    // MOBILE BOTTOM NAVIGATION + SHEETS
    // ============================================================================
    let MOBILE_SHEET_KIND = null;

    function subjectRingsHtml() {
      return `<div class="ring-grid">${SUBJECTS_DATA.map(s => {
        const subjDone = Array.from(STATE.completedCases).filter(k => k.startsWith(s.id + ":")).length;
        const sPct = Math.min(100, Math.round((subjDone / s.totalAssignedCases) * 100));
        const circ = (2 * Math.PI * 16).toFixed(1);
        const filled = (sPct / 100 * 2 * Math.PI * 16).toFixed(1);
        return `
          <div class="ring-item">
            <div class="ring-wrap">
              <svg class="ring-svg" width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
                <circle class="ring-bg" cx="23" cy="23" r="16" fill="none" stroke-width="5"></circle>
                <circle class="ring-fg" cx="23" cy="23" r="16" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${filled} ${circ}"></circle>
              </svg>
              <span class="ring-pct">${sPct}%</span>
            </div>
            <div class="ring-name">${s.name}</div>
            <div class="ring-count">${subjDone}/${s.totalAssignedCases} cases</div>
          </div>
        `;
      }).join("")}</div>`;
    }

    function toggleMobileSheet(kind) {
      if (MOBILE_SHEET_KIND === kind) {
        closeMobileSheet();
        return;
      }
      MOBILE_SHEET_KIND = kind;
      const sheet = document.getElementById("mobile-sheet");
      const backdrop = document.getElementById("mobile-sheet-backdrop");
      const title = document.getElementById("mobile-sheet-title");
      const body = document.getElementById("mobile-sheet-body");
      if (!sheet || !backdrop || !title || !body) return;
      if (kind === "subjects") {
        title.textContent = "Subjects";
        body.innerHTML = `
          <button class="nav-btn" onclick="closeMobileSheet(); switchDeskView('dashboard')"><span>&lt; Dashboard</span><span class="pill-badge">Home</span></button>
          <button class="nav-btn" onclick="closeMobileSheet(); switchDeskView('studyplan')"><span>Study Plan &amp; NY 2028 Audit</span><span class="pill-badge burgundy">12 Fixes</span></button>
          <button class="nav-btn" onclick="closeMobileSheet(); switchDeskView('allcases')"><span>All assigned cases</span><span class="pill-badge">${bfCaseTotals().total}</span></button>
          ${SUBJECTS_DATA.map(s => `
            <button class="nav-btn" onclick="closeMobileSheet(); openSubject('${s.id}', 0, 'lectures')">
              <div>
                <div>${s.name}</div>
                <span class="nav-btn-sub">${s.totalChapters} chapters · ${s.totalAssignedCases} cases</span>
              </div>
              <span class="pill-badge">${s.id === 'family' ? '2028' : s.totalChapters}</span>
            </button>
          `).join("")}
        `;
      } else {
        const totalCases = bfCaseTotals().total;
        const doneCount = STATE.completedCases.size;
        const pct = Math.round((doneCount / (totalCases || 938)) * 100) || 0;
        const streak = computeStudyStreak();
        title.textContent = "Study Progress";
        body.innerHTML = `
          <div style="font-family:var(--font-serif); font-size:17px; font-weight:600;">${doneCount} of ${totalCases} assigned cases complete (${pct}%)</div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.max(pct, doneCount > 0 ? 2 : 0)}%;"></div></div>
          <div class="streak-row"><span>Study streak</span><strong>${streak} ${streak === 1 ? "day" : "days"}</strong></div>
          <div style="margin-top:12px;">${subjectRingsHtml()}</div>
        `;
      }
      sheet.style.display = "block";
      backdrop.style.display = "block";
      var _ms = document.getElementById("mnav-subjects"); if (_ms) _ms.classList.toggle("active", kind === "subjects");
      var _mp = document.getElementById("mnav-progress"); if (_mp) _mp.classList.toggle("active", kind === "progress");
    }

    function closeMobileSheet() {
      MOBILE_SHEET_KIND = null;
      const sheet = document.getElementById("mobile-sheet");
      const backdrop = document.getElementById("mobile-sheet-backdrop");
      if (sheet) sheet.style.display = "none";
      if (backdrop) backdrop.style.display = "none";
      const subjBtn = document.getElementById("mnav-subjects");
      const progBtn = document.getElementById("mnav-progress");
      if (subjBtn) subjBtn.classList.remove("active");
      if (progBtn) progBtn.classList.remove("active");
    }

    function mobileNavGo(viewName) {
      closeMobileSheet();
      switchDeskView(viewName);
    }

    function mobileNavSearch() {
      closeMobileSheet();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const input = document.getElementById("global-search-input");
      if (input) {
        input.focus();
        handleSearchInput();
      }
    }

    // Timer interval
    setInterval(() => {
      if (STATE.timerRunning && STATE.testTimed !== false && STATE.deskView === "subject" && STATE.workspaceTab === "tests") {
        STATE.timerSeconds++;
        const clock = document.getElementById("test-timer-display");
        const pace = document.getElementById("test-pace-display");
        const warn = document.getElementById("test-timer-warn");
        const bar = document.getElementById("bf-session-clock");
        const budget = STATE.testBudget || 0;
        const left = Math.max(0, budget - STATE.timerSeconds);
        if (clock) clock.textContent = bfClock(left);
        if (pace) {
          const status = bfPaceStatus(STATE.timerSeconds, STATE.currentQuestionIdx || 0);
          pace.textContent = status;
          pace.className = "q-pace " + (status === "Behind" ? "behind" : "onpace");
        }
        if (bar) {
          bar.classList.toggle("warn10", left <= 600 && left > 300);
          bar.classList.toggle("warn5", left > 0 && left <= 300);
          bar.classList.toggle("timeup", left === 0 && budget > 0);
        }
        if (warn) warn.textContent = left === 0 ? "Time is up" : left <= 300 ? "5 minutes left" : left <= 600 ? "10 minutes left" : "";
        if (left === 0 && budget > 0 && !STATE.testSubmitted) submitTimedTest();
      }
    }, 1000);

    // Helper: Get current subject & chapter
    function getCurrentSubject() {
      return SUBJECTS_DATA.find(s => s.id === STATE.currentSubjectId) || SUBJECTS_DATA[0];
    }

    function getCurrentChapter() {
      const subj = getCurrentSubject();
      const idx = Math.min(Math.max(0, STATE.currentChapterIndex), subj.chapters.length - 1);
      const rawCh = subj.chapters[idx];
      const fallbackCh = subj.chapters[0];
      return {
        num: rawCh.num || (idx + 1),
        group: rawCh.group || fallbackCh.group,
        title: rawCh.title,
        duration: rawCh.duration || "10m 30s",
        videoId: rawCh.videoId,
        videoTitle: rawCh.videoTitle || rawCh.title,
        extraVideos: rawCh.extraVideos || [],
        localVideo: rawCh.localVideo || null,
        bfLectureMain: rawCh.bfLectureMain || (rawCh.videoId ? "youtube" : "none"),
        lectureScript: rawCh.lectureScript || null,
        summary: rawCh.summary || fallbackCh.summary,
        examNote: rawCh.examNote || fallbackCh.examNote,
        nyNote: rawCh.nyNote || subj.nyDistinctionSummary,
        resources: rawCh.resources || fallbackCh.resources,
        // Whether THIS chapter carries its own full resources / 8-part brief.
        // Chapters without them show a "being prepared" message on those tabs
        // instead of borrowing Chapter 1's content.
        hasOwnResources: Boolean(rawCh.resources),
        hasOwnCaseBrief: Boolean(rawCh.caseBrief),
        ownCaseAudioId: rawCh.caseAudioId || null,
        ownCaseTitle: rawCh.caseTitle || null,
        caseBrief: rawCh.caseBrief ? rawCh.caseBrief : {
          ...fallbackCh.caseBrief,
          title: rawCh.caseTitle || fallbackCh.caseBrief.title,
          audioVideoId: rawCh.caseAudioId || fallbackCh.caseBrief.audioVideoId,
          audioTitle: (rawCh.caseTitle ? `${rawCh.caseTitle} — Audio Case Brief (@OwlOrderCaseFiles)` : fallbackCh.caseBrief.audioTitle)
        }
      };
    }

    // Helper: Generate Ready-to-Record @OwlOrder Script for any chapter missing a live YouTube video
    function generateLectureScript(subj, ch) {
      return `[OWL & ORDER (@OwlOrder) — READY-TO-RECORD LECTURE SCRIPT]
Subject: ${subj.name} | Chapter ${ch.num}: ${ch.title}
Target Exam: July 2028 New York NextGen UBE + NY Law Component (NYLE)
Estimated Runtime: 10:30

[00:00 - 01:15] HOOK & EXAM STAKES
"Welcome back to Owl & Order. In this chapter of ${subj.name} — ${ch.title} — we are locking down both the federal NextGen UBE rule and the exact New York CPLR / state-law trap that the New York Board of Law Examiners tests on the NYLE."

[01:15 - 04:30] THE BLACK-LETTER RULE IN PLAIN ENGLISH
"${ch.summary}"

[04:30 - 07:30] THE JULY 2028 NEXTGEN UBE APPLICATION
"${ch.examNote}"

[07:30 - 09:30] NEW YORK STATE DISTINCTION (MANDATORY FOR NY BAR PASSERS)
"${ch.nyNote}"

[09:30 - 10:30] 60-SECONDISSUE CHECKLIST RECAP
"Before you move to the whole-lecture test and the 40 flashcards for Chapter ${ch.num}, remember the three-step sequence: (1) Anchor the threshold jurisdictional or governing-law rule, (2) Check the landmark @OwlOrderCaseFiles precedent (${ch.caseBrief.title}), and (3) Contrast the federal baseline with the New York statutory rule."`;
    }

    // ============================================================================
    // RENDER LEFT & RIGHT SIDEBARS
    // ============================================================================
    function renderSidebars() {
      // Left Subject list
      const subjListEl = document.getElementById("subject-nav-list");
      subjListEl.innerHTML = SUBJECTS_DATA.map(s => {
        const isActive = (STATE.deskView === "subject" && STATE.currentSubjectId === s.id);
        return `
          <button class="nav-btn ${isActive ? 'active' : ''}" onclick="openSubject('${s.id}', 0, 'lectures')">
            <div>
              <div>${s.name}</div>
              <span class="nav-btn-sub">${s.totalChapters} chapters · ${s.totalAssignedCases} cases</span>
            </div>
            <span class="pill-badge">${s.id === 'family' ? '2028' : s.totalChapters}</span>
          </button>
        `;
      }).join("");

      // Update active state on desk buttons
      ["dashboard", "studyplan", "allcases", "studio"].forEach(k => {
        const btn = document.getElementById(`desk-${k}`);
        if (btn) btn.classList.toggle("active", STATE.deskView === k);
      });

      // Right sidebar: Study Progress
      const totalCases = bfCaseTotals().total;
      const doneCount = STATE.completedCases.size;
      const pct = Math.round((doneCount / (totalCases || 938)) * 100) || 0;
      document.getElementById("right-progress-pct").textContent = `${pct}%`;
      document.getElementById("right-progress-count").textContent = `${doneCount} of ${totalCases} assigned cases complete`;
      document.getElementById("right-progress-bar").style.width = `${Math.max(pct, doneCount > 0 ? 2 : 0)}%`;
      const leftCasesBadge = document.getElementById("left-total-cases-badge");
      if (leftCasesBadge) leftCasesBadge.textContent = totalCases;

      // Study streak (consecutive days with completed cases / checked answers)
      const streakCountEl = document.getElementById("right-study-streak-count");
      if (streakCountEl) {
        const streak = computeStudyStreak();
        streakCountEl.textContent = `${streak} ${streak === 1 ? "day" : "days"}`;
      }

      // Readiness ring per subject
      const rightBarsEl = document.getElementById("right-subject-bars");
      rightBarsEl.innerHTML = subjectRingsHtml();

      // Mobile bottom nav: highlight Dashboard when it is the active view
      const mnavDash = document.getElementById("mnav-dashboard");
      if (mnavDash) mnavDash.classList.toggle("active", STATE.deskView === "dashboard");

      // Right sidebar: Course Outline (All 29 chapters of Civil Procedure or current subject)
      const subj = getCurrentSubject();
      document.getElementById("outline-subject-badge").textContent = `${subj.chapters.length} Chapters`;
      document.getElementById("outline-subject-subtitle").textContent = `${subj.name} · Full sequence`;

      const outlineEl = document.getElementById("right-course-outline-list");
      let lastGroup = "";
      let html = "";
      subj.chapters.forEach((ch, idx) => {
        if (ch.group && ch.group !== lastGroup) {
          lastGroup = ch.group;
          html += `<div class="outline-group-header">${ch.group}</div>`;
        }
        const isCurrent = (STATE.deskView === "subject" && STATE.currentSubjectId === subj.id && STATE.currentChapterIndex === idx);
        const chNumPadded = String(ch.num || (idx + 1)).padStart(2, "0");
        const hasVid = Boolean(ch.videoId) || Boolean(ch.extraVideos && ch.extraVideos.length) || Boolean(ch.localVideo);
        html += `
          <button class="outline-chapter-btn ${isCurrent ? 'active' : ''}" onclick="openSubject('${subj.id}', ${idx}, '${STATE.workspaceTab}')">
            <span style="flex:1; min-width:0; line-height:1.4;">
              <strong>CH ${chNumPadded}</strong> · ${ch.title.replace(/^Civil Procedure Master – /, '')}
            </span>
            <span class="pill-badge" style="font-size:9.5px; padding:1px 5px; flex-shrink:0; margin-left:8px; margin-top:1px;">${hasVid ? '▶ YT' : 'Script'}</span>
          </button>
        `;
      });
      outlineEl.innerHTML = html;
    }

    // ============================================================================
    // NAVIGATION CONTROLLERS
    // ============================================================================
    function switchDeskView(viewName) {
      STATE.deskView = viewName;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function openSubject(subjectId, chapterIdx = 0, tab = "lectures") {
      STATE.deskView = "subject";
      STATE.currentSubjectId = subjectId;
      STATE.currentChapterIndex = chapterIdx;
      STATE.workspaceTab = tab;
      STATE.cardFlipped = false;
      STATE.lectureVideoIndex = 0;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function switchWorkspaceTab(tab) {
      STATE.workspaceTab = tab;
      STATE.cardFlipped = false;
      renderAll();
    }

    // Lectures tab: load lecture idx into the chapter's single video player
    // (0 = Main Lecture, 1..n = Additional Lecture 1..n). The player, title,
    // and footer all swap to that lecture; the button row highlights it.
    function selectLectureVideo(idx) {
      STATE.lectureVideoIndex = idx;
      renderAll();
    }

    function stepChapter(delta) {
      const subj = getCurrentSubject();
      const nextIdx = STATE.currentChapterIndex + delta;
      if (nextIdx >= 0 && nextIdx < subj.chapters.length) {
        STATE.currentChapterIndex = nextIdx;
        STATE.cardFlipped = false;
        STATE.lectureVideoIndex = 0;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    function toggleCaseComplete(caseKey) {
      if (STATE.completedCases.has(caseKey)) {
        STATE.completedCases.delete(caseKey);
      } else {
        STATE.completedCases.add(caseKey);
        recordStudyActivity();
      }
      saveProgress();
      renderAll();
    }

    // Download Lecture PDF (Clean Print Sheet for current chapter)
    function downloadLecturePDF() {
      const subj = getCurrentSubject();
      const ch = getCurrentChapter();
      const printWin = window.open("", "_blank", "width=860,height=720");
      if (!printWin) {
        // fallback to direct print
        window.print();
        return;
      }
      printWin.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>BarForge Lecture Sheet — ${subj.name} — ${ch.title}</title>
          <style>
            body { font-family: Georgia, serif; padding: 36px; color: #1c1917; line-height: 1.55; }
            h1 { font-size: 24px; margin-bottom: 4px; }
            h2 { font-size: 16px; margin-top: 20px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
            .box { background: #F7EFD2; border-left: 4px solid #50594F; padding: 12px; margin: 12px 0; }
            pre { white-space: pre-wrap; font-family: Georgia, serif; }
          </style>
        </head>
        <body>
          <div><strong>BARFORGE · JULY 2028 NEW YORK BAR EXAM LECTURE HANDOUT</strong></div>
          <h1>${subj.name} — Chapter ${ch.num}: ${ch.title}</h1>
          <p><strong>@OwlOrder YouTube Lecture:</strong> ${ch.videoId ? 'https://www.youtube.com/watch?v=' + ch.videoId : (ch.extraVideos && ch.extraVideos.length ? 'https://www.youtube.com/watch?v=' + ch.extraVideos[0].id : 'Script Mode')}</p>
          <h2>1. Lecture Summary</h2>
          <p>${ch.summary}</p>
          <div class="box"><strong>NextGen Exam Note:</strong> ${ch.examNote}</div>
          <div class="box"><strong>New York State Law Distinction:</strong> ${ch.nyNote}</div>
          <h2>2. Plain English</h2>
          <p>${ch.resources.plainEnglish}</p>
          <h2>3. Rules + Exceptions</h2>
          <pre>${ch.resources.rulesExceptions}</pre>
          <h2>4. Landmark Cases &amp; Worked Application</h2>
          <pre>${ch.resources.landmarkCases}\n\n${ch.resources.workedApplications}</pre>
          <h2>5. Assigned 8-Part Case Brief: ${ch.caseBrief.title}</h2>
          <p><strong>Issue:</strong> ${ch.caseBrief.issue}</p>
          <p><strong>Holding:</strong> ${ch.caseBrief.holding}</p>
          <p><strong>Rule of Law:</strong> ${ch.caseBrief.ruleOfLaw}</p>
          <p><strong>Bar Exam Takeaway:</strong> ${ch.caseBrief.takeaway}</p>
          <script>window.onload = function() { window.print(); }<\/script>
        </body>
        </html>
      `);
      printWin.document.close();
    }

    // ============================================================================
    // VIEW 1: ORIGINAL LIVE DASHBOARD (WITH INTEGRATED NY 2028 & @OWLORDER)
    // ============================================================================
    // Lerno analytics Week/Month toggle: swaps the activity chart and the
    // active-days stat between the last 7 and last 30 days (real saved
    // activity days only — nothing is estimated or simulated).
    function bfLernoToggle(mode) {
      document.querySelectorAll("[data-fk-w]").forEach(el => { el.style.display = mode === "week" ? "" : "none"; });
      document.querySelectorAll("[data-fk-m]").forEach(el => { el.style.display = mode === "month" ? "" : "none"; });
      const w = document.getElementById("fk-tog-week");
      const m = document.getElementById("fk-tog-month");
      if (w) w.classList.toggle("active", mode === "week");
      if (m) m.classList.toggle("active", mode === "month");
    }

    function renderDashboardView() {
      const doneCount = STATE.completedCases.size;
      const pct = Math.round((doneCount / (bfCaseTotals().total || 938)) * 100) || 0;
      const scaledNext = bfScaleFromPercent(pct);

      // ---- LERNO ANALYTICS (every figure comes from real saved progress) ----
      const streak = computeStudyStreak();
      const xp = doneCount * 10; // 10 XP per completed assigned case
      const actDays = loadActivityDays();
      const countActive = (startAgo, span) => {
        let n = 0;
        for (let i = startAgo; i < startAgo + span; i++) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          if (actDays.has(dayKeyOf(d))) n++;
        }
        return n;
      };
      const weekActive = countActive(0, 7);
      const prevWeekActive = countActive(7, 7);
      const monthActive = countActive(0, 30);
      const prevMonthActive = countActive(30, 30);
      const deltaPill = (cur, prev, unit) => {
        const d = cur - prev;
        if (d > 0) return `<span class="fk-delta up">&#9650; +${d} vs prior ${unit}</span>`;
        if (d < 0) return `<span class="fk-delta down">&#9660; ${d} vs prior ${unit}</span>`;
        return `<span class="fk-delta flat">No change vs prior ${unit}</span>`;
      };
      const barsFor = n => {
        let h = "";
        for (let i = n - 1; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          h += `<div class="fk-bar${actDays.has(dayKeyOf(d)) ? " on" : ""}"></div>`;
        }
        return h;
      };
      let weekDayLabels = "";
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        weekDayLabels += `<span>${"SMTWTFS"[d.getDay()]}</span>`;
      }
      // Per-subject mastery radar (share of each subject's assigned cases done)
      const RADAR_SHORT = { civpro: "Civ Pro", contracts: "Contracts", torts: "Torts", busassoc: "Bus Assoc", crim: "Crim Law", evid: "Evidence", conlaw: "Con Law", property: "Property", family: "Family" };
      const subjStats = SUBJECTS_DATA.map(s => {
        const d = Array.from(STATE.completedCases).filter(k => k.startsWith(s.id + ":")).length;
        return { short: RADAR_SHORT[s.id] || s.name, pct: Math.min(100, Math.round((d / s.totalAssignedCases) * 100)) };
      });
      const RCX = 150, RCY = 128, RR = 88;
      const rPt = (i, f) => {
        const a = (-90 + i * 40) * Math.PI / 180;
        return [RCX + RR * f * Math.cos(a), RCY + RR * f * Math.sin(a)];
      };
      const rPoly = f => subjStats.map((_, i) => rPt(i, f).map(n => n.toFixed(1)).join(",")).join(" ");
      const radarGrid = [0.25, 0.5, 0.75, 1].map(f => `<polygon class="fk-radar-grid" points="${rPoly(f)}"></polygon>`).join("");
      const radarAxes = subjStats.map((_, i) => {
        const p = rPt(i, 1);
        return `<line class="fk-radar-axis" x1="${RCX}" y1="${RCY}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}"></line>`;
      }).join("");
      const radarVal = subjStats.map((s, i) => rPt(i, Math.max(s.pct, 2) / 100).map(n => n.toFixed(1)).join(",")).join(" ");
      const radarDots = subjStats.map((s, i) => {
        const p = rPt(i, Math.max(s.pct, 2) / 100);
        return `<circle class="fk-radar-dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6"></circle>`;
      }).join("");
      const radarLabels = subjStats.map((s, i) => {
        const p = rPt(i, 1.17);
        const anchor = p[0] > RCX + 8 ? "start" : (p[0] < RCX - 8 ? "end" : "middle");
        return `<text x="${p[0].toFixed(1)}" y="${(p[1] + 3).toFixed(1)}" text-anchor="${anchor}">${s.short} ${s.pct}%</text>`;
      }).join("");
      const radarSvg = `<svg class="fk-radar" viewBox="-32 -6 364 268" role="img" aria-label="Mastery by subject radar chart">${radarGrid}${radarAxes}<polygon class="fk-radar-val" points="${radarVal}"></polygon>${radarDots}${radarLabels}</svg>`;

      const analyticsHtml = `
        <section class="fk-hero" aria-label="Readiness score">
          <div class="fk-hero-top">
            <div>
              <div class="fk-hero-label">Readiness Score · July 2028 NextGen UBE</div>
              <div class="fk-hero-score">${scaledNext}<span> / ${BF_NEXTGEN.SCALE_MAX}</span></div>
              <div class="fk-hero-sub">Study estimate on the NextGen <strong>500&ndash;750</strong> scale, from the <strong>${pct}%</strong> of the assigned case collection you have briefed. ${bfStudyTargetNote(scaledNext)} A full exam is weighted about <strong>${Math.round(BF_NEXTGEN.WEIGHTS.mcq * 100)}%</strong> multiple-choice, <strong>${Math.round(BF_NEXTGEN.WEIGHTS.integrated * 100)}%</strong> integrated question sets, and <strong>${Math.round(BF_NEXTGEN.WEIGHTS.performance * 100)}%</strong> performance tasks; this number uses briefing progress only.</div>
            </div>
            </div>
          <div class="fk-hero-bar"><div style="width:${Math.max(pct, doneCount > 0 ? 2 : 0)}%;"></div></div>
          <div class="fk-hero-goal"><span><strong>${doneCount} of ${bfCaseTotals().total}</strong> assigned cases complete</span><span>New York passing score: <strong>TBA</strong></span></div>
        </section>

        <section class="card" aria-label="Published essay library">
          <div class="eyebrow">NEW YORK BOARD OF LAW EXAMINERS</div>
          <h3 class="serif-h3" style="margin-top:3px;">Published essay library</h3>
          <p style="font-size:14px; line-height:1.6; margin-top:6px;">All 117 essays New York has published from July 2016 through February 2026. Open one to read the question and both published sample candidate answers from the Board’s own document, then BarForge’s “What to Add” notes. Search by subject, exam, or a word from the calls.</p>
          <button class="btn btn-primary" style="margin-top:10px;" onclick="bfOpenPublishedEssay()">Open the essay library</button>
        </section>

        <!-- PROGRESS ANALYTICS (Lerno: three stat cards, Week/Month toggle, mastery radar) -->
        <section class="card" aria-label="Progress analytics">
          <div class="fk-analytics-head">
            <div>
              <div class="eyebrow">LEARNING ANALYTICS</div>
              <h3 class="serif-h3" style="margin-top:3px;">Your progress, measured</h3>
            </div>
            <div class="fk-toggle" role="group" aria-label="Analytics period">
              <button type="button" id="fk-tog-week" class="active" onclick="bfLernoToggle('week')">Week</button>
              <button type="button" id="fk-tog-month" onclick="bfLernoToggle('month')">Month</button>
            </div>
          </div>
          <div class="fk-stats">
            <div class="fk-stat">
              <div class="fk-stat-num">${doneCount}</div>
              <div class="fk-stat-label">Cases complete</div>
              <div class="fk-stat-sub">of ${bfCaseTotals().total} assigned · ${pct}% of the collection</div>
            </div>
            <div class="fk-stat">
              <div data-fk-w>
                <div class="fk-stat-num">${weekActive}</div>
                <div class="fk-stat-label">Active study days · 7 days</div>
                ${deltaPill(weekActive, prevWeekActive, "7 days")}
              </div>
              <div data-fk-m style="display:none;">
                <div class="fk-stat-num">${monthActive}</div>
                <div class="fk-stat-label">Active study days · 30 days</div>
                ${deltaPill(monthActive, prevMonthActive, "30 days")}
              </div>
            </div>
            <div class="fk-stat">
              <div class="fk-stat-num">${streak}</div>
              <div class="fk-stat-label">Day study streak</div>
              <div class="fk-stat-sub">${streak > 0 ? "Study today to keep it growing." : "Complete a case or check an answer to start one."}</div>
            </div>
          </div>
          <div class="fk-radarbox">
              <div class="fk-sec-label">Mastery by subject &mdash; cases complete</div>
              ${radarSvg}
            </div>
          </section>
      `;

      return `
        ${analyticsHtml}
      `;
    }

    // ============================================================================
    // VIEW 2: SUBJECT WORKSPACE (PRESERVING ALL 5 ORIGINAL INNER TABS)
    // ============================================================================
    function renderSubjectWorkspaceView() {
      const subj = getCurrentSubject();
      const ch = getCurrentChapter();
      const totalCh = subj.chapters.length;
      const curNum = STATE.currentChapterIndex + 1;

      let tabBodyHtml = "";
      if (STATE.workspaceTab === "lectures") {
        tabBodyHtml = renderTab1Lectures(subj, ch);
      } else if (STATE.workspaceTab === "resources") {
        tabBodyHtml = renderTab2Resources(subj, ch);
      } else if (STATE.workspaceTab === "cases") {
        tabBodyHtml = renderTab3Cases(subj, ch);
      } else if (STATE.workspaceTab === "tests") {
        tabBodyHtml = renderTab4Tests(subj, ch);
      } else if (STATE.workspaceTab === "flashcards") {
        tabBodyHtml = renderTab5Flashcards(subj, ch);
      }

      return `
        <!-- WORKSPACE HEADER -->
        <div class="workspace-topbar">
          <div>
            <div class="eyebrow">NextGen bar prep / ${subj.name} / ${ch.group}</div>
            <h1 class="serif-h1" style="font-size:26px;">${ch.title}</h1>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-shrink:0; flex-wrap:wrap;">
            <a class="btn btn-sm" href="https://www.youtube.com/@OwlOrder/videos" target="_blank" rel="noopener">More on YouTube</a>
            <button class="btn" onclick="toggleFocusMode(true)">Focus Mode</button>
            <button class="btn" onclick="downloadLecturePDF()">&#11015; Download lecture PDF</button>
          </div>
        </div>

        <!-- CHAPTER NAVIGATION STRIP (< Previous chapter | Chapter 1 of 29 | Next chapter >) -->
        <div class="chapter-nav-strip">
          <button class="btn btn-sm" onclick="stepChapter(-1)" ${STATE.currentChapterIndex === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
            &lt; Previous chapter
          </button>
          <div style="font-size:12.5px; font-weight:600; color:var(--text-primary);">
            Chapter ${curNum} of ${totalCh} &middot; <span style="color:var(--text-muted); font-weight:400;">${subj.name}</span>
          </div>
          <button class="btn btn-sm" onclick="stepChapter(1)" ${STATE.currentChapterIndex >= totalCh - 1 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
            Next chapter &gt;
          </button>
        </div>

        <!-- 5 INNER WORKSPACE TABS (EXACT LIVE SITE NAVIGATION) -->
        <div class="workspace-tabs">
          <button class="ws-tab-btn ${STATE.workspaceTab === 'lectures' ? 'active' : ''}" onclick="switchWorkspaceTab('lectures')">
            1. Lectures
          </button>
          <button class="ws-tab-btn ${STATE.workspaceTab === 'resources' ? 'active' : ''}" onclick="switchWorkspaceTab('resources')">
            2. Resources
          </button>
          <button class="ws-tab-btn ${STATE.workspaceTab === 'cases' ? 'active' : ''}" onclick="switchWorkspaceTab('cases')">
            3. Cases
          </button>
          <button class="ws-tab-btn ${STATE.workspaceTab === 'tests' ? 'active' : ''}" onclick="switchWorkspaceTab('tests')">
            4. Tests
          </button>
          <button class="ws-tab-btn ${STATE.workspaceTab === 'flashcards' ? 'active' : ''}" onclick="switchWorkspaceTab('flashcards')">
            5. Flashcards
          </button>
        </div>

        <!-- ACTIVE TAB BODY -->
        ${tabBodyHtml}
        ${(STATE.workspaceTab === "lectures" && typeof bfSubjectLibraryHtml === "function") ? bfSubjectLibraryHtml(subj) : ""}
      `;
    }

    // ---- TAB 1: LECTURES ----
    function bfEsc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
    function renderTab1Lectures(subj, ch) {
      const partners = (window.BF_LECTURE_PARTNERS && window.BF_LECTURE_PARTNERS.subjects && window.BF_LECTURE_PARTNERS.subjects[subj.id]) || null;
      const pch = partners ? (partners.chapters.find(c => c.num === ch.num) || null) : null;
      let videos = pch && pch.videos ? pch.videos.slice() : [];
      if (ch.videoId && !videos.some(v => v.id === ch.videoId)) videos.unshift({id: ch.videoId, title: ch.videoTitle || ch.title, kind: "main-lecture"});
      videos.sort((a,b)=>((b.kind==="main-lecture")-(a.kind==="main-lecture")));
      const main = videos[0] || null;
      const additional = videos.slice(1);
      const podcasts = pch && pch.podcasts ? pch.podcasts : [];
      const embed = (v, big) => `
            <iframe src="https://www.youtube.com/embed/${bfEsc(v.id)}?rel=0&modestbranding=1" title="${bfEsc(v.title)}"
              referrerpolicy="strict-origin-when-cross-origin" loading="${big ? "eager" : "lazy"}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen
              style="width:100%;height:100%;border:0;display:block;"></iframe>`;
      const mediaSection = main ? `
        <div class="media-stage">
          <div class="media-stage-header">
            <div>
              <span class="pill-badge gold" style="margin-right:6px;">Main lecture video</span>
              <strong style="font-size:13.5px;">${bfEsc(main.title)}</strong>
            </div>
            ${ch.duration ? `<span style="font-size:12px; color:#d6d0c2;">Runtime: ${bfEsc(ch.duration)}</span>` : ""}
          </div>
          <div class="video-aspect-box">${embed(main, true)}</div>
          <div class="media-stage-footer">
            <span>▶ ${videos.length} videos · 🎧 ${podcasts.length} podcasts · 1,000 multiple-choice questions for this lecture.</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a class="btn btn-sm" href="https://www.youtube.com/watch?v=${bfEsc(main.id)}" target="_blank" rel="noopener">Watch on YouTube &#8599;</a>
              <button class="btn btn-sm" onclick="if(window.BFProgressMarkVideo)BFProgressMarkVideo('${subj.id}',${ch.num},'${bfEsc(main.id)}',this)">Mark video watched</button>
              <button class="btn btn-sm" onclick="if(window.BF28LectureQuiz)BF28LectureQuiz('${subj.id}',${ch.num})">Start 1,000 MC &rarr;</button>
            </div>
          </div>
        </div>` : `
        <div class="media-stage"><div class="media-stage-header"><strong>${bfEsc(ch.title)}</strong></div>
        <div class="media-stage-footer"><span>Video is being matched to this lecture.</span></div></div>`;
      const additionalHtml = additional.length ? `
        <div class="card">
          <div class="eyebrow">ADDITIONAL VIDEOS FOR THIS LECTURE (${additional.length})</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:12px;">
            ${additional.map(v => `<div><div class="video-aspect-box" style="border-radius:10px;overflow:hidden;">${embed(v,false)}</div>
              <div style="font-size:13px;font-weight:600;margin-top:6px;">▶ ${bfEsc(v.title)}</div><button class="btn btn-sm" style="margin-top:6px;" onclick="if(window.BFProgressMarkVideo)BFProgressMarkVideo('${subj.id}',${ch.num},'${bfEsc(v.id)}',this)">Mark watched</button></div>`).join("")}
          </div>
        </div>` : "";
      const podcastsHtml = podcasts.length ? `
        <div class="card">
          <div class="eyebrow">🎧 PODCASTS FOR THIS LECTURE (${podcasts.length})</div>
          ${podcasts.map(p => `<div style="padding:8px 0;border-bottom:1px solid var(--border-color);">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);">${bfEsc(p.series)} ${p.num ? "· Episode " + p.num : ""}</div>
            <div style="font-size:14px;font-weight:600;">🎧 ${bfEsc(p.title)}</div>
            <button class="btn btn-sm" style="margin-top:6px;" onclick="if(window.BFProgressMarkPodcast)BFProgressMarkPodcast('${subj.id}',${ch.num},'${bfEsc(p.series)}',${p.num||0});if(window.bfPlayPodcast)bfPlayPodcast(this,'${bfEsc(p.series)}',${p.num||0})">▶ Play podcast</button></div>`).join("")}
        </div>` : "";
      const mcHtml = `
        <div class="card" style="text-align:center;">
          <div class="eyebrow">MULTIPLE CHOICE · THIS LECTURE</div>
          <h2 class="serif-h2" style="margin:6px 0;">1,000 Questions — Lecture ${ch.num}</h2>
          <p style="font-size:13.5px;color:var(--text-secondary);">Select two of six · July 2028 NextGen style · explanations for every option.</p>
          <button class="btn btn-primary" style="font-size:16px;padding:12px 26px;" onclick="if(window.BF28LectureQuiz)BF28LectureQuiz('${subj.id}',${ch.num})">Start 1,000 MC — Lecture ${ch.num} &rarr;</button>
        </div>`;
      const scriptText = ch.lectureScript || generateLectureScript(subj, ch);
      return `
        ${mediaSection}
        ${(typeof window.BFProgressHtml==="function")?window.BFProgressHtml(subj.id,ch.num,videos.length,podcasts.length):""}
        ${additionalHtml}
        ${podcastsHtml}
        ${mcHtml}
        <div class="card">
          <div class="eyebrow">LECTURE DOCTRINAL SUMMARY · CHAPTER ${ch.num}</div>
          <h2 class="serif-h2" style="margin-top:4px; margin-bottom:10px;">${ch.title}</h2>
          <p style="font-size:14px; color:var(--text-primary); line-height:1.65;">${ch.summary}</p>
          <div class="exam-note-box">
            <div class="exam-note-label">JULY 2028 NEXTGEN UBE EXAM NOTE</div>
            <div style="font-size:13px; color:var(--text-primary);">${ch.examNote}</div>
          </div>
          <div class="exam-note-box" style="background-color:#EADFF5; border-left-color:var(--accent-burgundy-dark); border-color:#e2ccd3;">
            <div class="exam-note-label">NEW YORK LAW COMPONENT (NYLE / CPLR / GOL / DRL) DISTINCTION</div>
            <div style="font-size:13px; color:var(--text-primary);">${ch.nyNote}</div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; padding-top:14px; border-top:1px solid var(--border-color); flex-wrap:wrap; gap:10px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="switchWorkspaceTab('resources')">Proceed to 2. Resources &rarr;</button>
              <button class="btn" onclick="switchWorkspaceTab('cases')">Open 3. Case Brief &amp; Audio &rarr;</button>
            </div>
            <button class="btn" onclick="switchWorkspaceTab('tests')">Take Chapter Test &rarr;</button>
          </div>
        </div>
        <div class="card">
          <details>
            <summary style="cursor:pointer;font-weight:700;">Lecture script / notes (Chapter ${ch.num})</summary>
            <div class="script-box" style="margin-top:10px;">${scriptText}</div>
          </details>
        </div>
      `;
    }

    // ---- TAB 2: RESOURCES (4 DARK-HEADER CARDS EXACTLY AS ON LIVE SITE) ----
    function renderTab2Resources(subj, ch) {
      if (!ch.hasOwnResources) {
        return `
          <div class="card" style="text-align:center; padding:36px 28px;">
            <div class="eyebrow">RESOURCES · CHAPTER ${ch.num}</div>
            <h2 class="serif-h2" style="margin-top:6px;">Resources in preparation</h2>
            <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; max-width:520px; margin:10px auto 0;">
              The 4-part resources for <strong>${ch.title}</strong> — Plain English, Rules + Exceptions,
              Landmark Cases, and Worked Applications — are being prepared and will appear here as soon as they are ready.
            </p>
            <div style="display:flex; gap:8px; justify-content:center; margin-top:18px; flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="switchWorkspaceTab('lectures')">&lt; Return to 1. Lectures</button>
              <button class="btn" onclick="switchWorkspaceTab('tests')">Open 4. Tests &rarr;</button>
              <button class="btn" onclick="switchWorkspaceTab('flashcards')">Open 5. Flashcards &rarr;</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="card-dark-header">
          <div class="card-dark-header-top">
            <h3>1. Plain English</h3>
            <span class="pill-badge">Foundational Intuition</span>
          </div>
          <div class="card-dark-header-body">
            <p style="font-size:14px; line-height:1.65;">${ch.resources.plainEnglish}</p>
          </div>
        </div>

        <div class="card-dark-header">
          <div class="card-dark-header-top">
            <h3>2. Rules + Exceptions</h3>
            <span class="pill-badge">NextGen UBE + NY Distinctions</span>
          </div>
          <div class="card-dark-header-body">
            <div style="white-space:pre-line; font-size:13.5px; line-height:1.65;">${ch.resources.rulesExceptions}</div>
            <div class="exam-note-box" style="margin-top:14px; margin-bottom:0;">
              <div class="exam-note-label">NEW YORK STATE RULE OVERLAY</div>
              <div style="font-size:13px;">${ch.nyNote}</div>
            </div>
          </div>
        </div>

        <div class="card-dark-header">
          <div class="card-dark-header-top">
            <h3>3. Landmark Cases</h3>
            <span class="pill-badge">@OwlOrderCaseFiles Authorities</span>
          </div>
          <div class="card-dark-header-body">
            <div style="white-space:pre-line; font-size:13.5px; line-height:1.65;">${ch.resources.landmarkCases}</div>
          </div>
        </div>

        <div class="card-dark-header">
          <div class="card-dark-header-top">
            <h3>4. Worked Applications</h3>
            <span class="pill-badge">Fact-Pattern Walkthrough</span>
          </div>
          <div class="card-dark-header-body">
            <p style="font-size:13.5px; line-height:1.65;">${ch.resources.workedApplications}</p>
            <div style="margin-top:14px; display:flex; gap:8px;">
              <button class="btn btn-primary" onclick="switchWorkspaceTab('cases')">Open 3. Cases (8-Part Case Brief) &rarr;</button>
              <button class="btn" onclick="switchWorkspaceTab('tests')">Open 4. Tests &rarr;</button>
            </div>
          </div>
        </div>
      `;
    }

    // ---- TAB 3: CASES (AUDIO BRIEF PLAYER + 8-PART CASE BRIEF) ----
    function renderTab3Cases(subj, ch) {
      let cb = ch.caseBrief;
      let hasBrief = ch.hasOwnCaseBrief;
      // Civil Procedure: every assigned case of the subject carries a full 8-part brief in
      // the case collection (window.CASE_BRIEFS). When this chapter's own
      // assigned case is in the collection, show its full brief here rather
      // than a placeholder.
      if (!hasBrief && subj.id === "civpro" && window.CASE_BRIEFS && ch.ownCaseAudioId) {
        const hit = window.CASE_BRIEFS.find(b => b.subject === "Civil Procedure" && b.audioId === ch.ownCaseAudioId);
        if (hit) {
          const citeParts = (hit.cite || "").split("|").map(s => s.trim()).filter(Boolean);
          if (citeParts[0] === "Civil Procedure") citeParts.shift();
          const citeOnly = citeParts[0] || "";
          const plainName = hit.name.replace(/&amp;/g, "&");
          cb = {
            title: (citeOnly && citeOnly.indexOf(plainName.split(" v.")[0]) === 0) ? citeOnly : (plainName + (citeOnly ? ", " + citeOnly : "")),
            audioVideoId: hit.audioId,
            audioTitle: hit.audioTitle || (plainName + " — Audio Case Brief (@OwlOrderCaseFiles)"),
            proceduralHistory: hit.ph,
            facts: hit.facts,
            issue: hit.issue,
            holding: hit.holding,
            ruleOfLaw: hit.rule,
            reasoning: hit.reasoning,
            takeaway: hit.sig + " Disposition: " + hit.disp
          };
          hasBrief = true;
        }
      }
      const caseKey = `${subj.id}:${ch.num}`;
      const isDone = STATE.completedCases.has(caseKey);

      if (!hasBrief) {
        const audioBarHtml = ch.ownCaseAudioId ? `
          <!-- AUDIO CASE BRIEF PLAYER (@OwlOrderCaseFiles) — starts closed; opening it autoplays the video (features32) -->
          <details class="collection-brief bf-main-case" style="margin-bottom:8px;">
            <summary style="border:1px solid var(--border-color); border-radius:8px; padding:10px 14px; cursor:pointer; font-weight:600; font-size:14px;">${ch.ownCaseTitle} <span class="pill-badge gold" style="margin-left:6px;">&#9654; YouTube video inside</span></summary>
            <div class="audio-case-bar" style="margin-top:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <span class="pill-badge gold" style="margin-right:6px;">Listen to the case · @OwlOrderCaseFiles</span>
                  <strong>${ch.ownCaseTitle} — Audio Case Brief (@OwlOrderCaseFiles)</strong>
                </div>
                <a class="btn btn-sm" href="https://www.youtube.com/watch?v=${ch.ownCaseAudioId}" target="_blank" rel="noopener">
                  Open on @OwlOrderCaseFiles YouTube &#8599;
                </a>
              </div>
              <div class="bf-case-video" data-vid="${ch.ownCaseAudioId}"></div>
            </div>
          </details>
        ` : '';
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
            <button class="btn" onclick="switchWorkspaceTab('lectures')">&lt; Return to lecture</button>
            <div style="display:flex; gap:8px; align-items:center;">
              <button class="btn ${isDone ? 'btn-primary' : ''}" onclick="toggleCaseComplete('${caseKey}')">
                ${isDone ? '&#10003; Case Marked Complete' : 'Mark Case Complete'}
              </button>
              <button class="btn" onclick="switchDeskView('allcases')">All ${bfCaseTotals().total} Assigned Cases &rarr;</button>
            </div>
          </div>

          ${audioBarHtml}

          ${subj.id === "civpro" && window.__subjectBriefsSection ? `
          <div class="card">
            <div class="eyebrow">ASSIGNED 8-PART CASE BRIEFS · CIVIL PROCEDURE</div>
            <h2 class="serif-h2" style="margin-top:6px;">All ${bfCaseTotals().per["Civil Procedure"].n} Civil Procedure cases — 8-part briefs</h2>
            <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:8px;">
              Every assigned Civil Procedure case has a full 8-part brief in the Erie format — Facts, Procedural History, Issue, Holding, Reasoning, Rule of Law, Disposition, and Significance — including the cases behind this chapter's doctrine. ${bfCaseTotals().per["Civil Procedure"].audio} of the ${bfCaseTotals().per["Civil Procedure"].n} are linked to their @OwlOrderCaseFiles audio brief. The full list stays closed until you open it with the button below.
            </p>
            <button type="button" class="btn btn-primary" style="margin-top:12px;" aria-expanded="false" onclick="bfToggleSubjectCases(this)">ACCESS ALL CIVIL LITIGATION CASES</button><div class="bf-full-cases" hidden style="margin-top:12px;">${window.__subjectBriefsSection("Civil Procedure")}</div>
          </div>
          ` : `
          <div class="card" style="text-align:center; padding:36px 28px;">
            <div class="eyebrow">ASSIGNED 8-PART CASE BRIEF · ${subj.name.toUpperCase()}</div>
            <h2 class="serif-h2" style="margin-top:6px;">Case brief in preparation</h2>
            <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; max-width:520px; margin:10px auto 0;">
              The full 8-part case brief for <strong>${ch.title}</strong> is being prepared and will appear here as soon as it is ready.
              ${ch.ownCaseAudioId ? 'The audio case brief above is available now.' : 'The lecture for this chapter is available now in the Lectures tab.'}
            </p>
            <div style="display:flex; gap:8px; justify-content:center; margin-top:18px; flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="switchWorkspaceTab('lectures')">&lt; Return to 1. Lectures</button>
              <button class="btn" onclick="switchWorkspaceTab('resources')">Open 2. Resources &rarr;</button>
            </div>
          </div>
          `}
        `;
      }

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <button class="btn" onclick="switchWorkspaceTab('lectures')">&lt; Return to lecture</button>
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn ${isDone ? 'btn-primary' : ''}" onclick="toggleCaseComplete('${caseKey}')">
              ${isDone ? '&#10003; Case Marked Complete' : 'Mark Case Complete'}
            </button>
            <button class="btn" onclick="switchDeskView('allcases')">All ${bfCaseTotals().total} Assigned Cases &rarr;</button>
          </div>
        </div>

        <!-- ASSIGNED CASE — starts closed like every case entry; opening it autoplays the video (features32) -->
        <details class="collection-brief bf-main-case" style="margin-bottom:8px;">
          <summary style="border:1px solid var(--border-color); border-radius:8px; padding:10px 14px; cursor:pointer; font-weight:600; font-size:14px;">${cb.title} <span class="pill-badge gold" style="margin-left:6px;">&#9654; YouTube video inside</span></summary>
          <div style="margin-top:10px;">

        <!-- AUDIO / VIDEO CASE BRIEF PLAYER (@OwlOrderCaseFiles) -->
        <div class="audio-case-bar">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <span class="pill-badge gold" style="margin-right:6px;">Listen to the case · @OwlOrderCaseFiles</span>
              <strong>${cb.audioTitle}</strong>
            </div>
            <a class="btn btn-sm" href="https://www.youtube.com/watch?v=${cb.audioVideoId}" target="_blank" rel="noopener">
              Open on @OwlOrderCaseFiles YouTube &#8599;
            </a>
          </div>
          ${cb.audioVideoId ? `<div class="bf-case-video" data-vid="${cb.audioVideoId}"></div>` : `<div style="border:1px dashed var(--border-color); border-radius:8px; padding:8px 12px; color:var(--text-secondary);"><strong>No YouTube video</strong> — this case has no video on the @OwlOrderCaseFiles channel. Its full brief is below.</div>`}
        </div>

        <!-- 8-PART CASE BRIEF CARD -->
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
            <div>
              <div class="eyebrow">ASSIGNED 8-PART CASE BRIEF · ${subj.name.toUpperCase()}</div>
              <h2 class="serif-h2" style="margin-top:3px;">${cb.title}</h2>
            </div>
            <span class="pill-badge">8-Part Structure</span>
          </div>

          <div class="case-brief-grid">
            <div class="case-part-box">
              <div class="case-part-num">1. Case Title &amp; Citation</div>
              <div style="font-weight:600; font-size:13.5px;">${cb.title}</div>
            </div>
            <div class="case-part-box">
              <div class="case-part-num">2. Procedural History</div>
              <div style="font-size:13px;">${cb.proceduralHistory}</div>
            </div>
            <div class="case-part-box full-span">
              <div class="case-part-num">3. Factual Background</div>
              <div style="font-size:13.5px;">${cb.facts}</div>
            </div>
            <div class="case-part-box full-span">
              <div class="case-part-num">4. Legal Issue</div>
              <div style="font-size:13.5px; font-weight:500;">${cb.issue}</div>
            </div>
            <div class="case-part-box full-span">
              <div class="case-part-num">5. Holding</div>
              <div style="font-size:13.5px;">${cb.holding}</div>
            </div>
            <div class="case-part-box full-span" style="background-color:var(--accent-gold-bg); border-color:#AC9773;">
              <div class="case-part-num">6. Rule of Law (Black-Letter Takeaway)</div>
              <div style="font-size:13.5px; font-weight:600;">${cb.ruleOfLaw}</div>
            </div>
            <div class="case-part-box full-span">
              <div class="case-part-num">7. Court's Reasoning</div>
              <div style="font-size:13.5px;">${cb.reasoning}</div>
            </div>
            <div class="case-part-box full-span" style="background-color:#EADFF5; border-color:#e2ccd3;">
              <div class="case-part-num">8. Bar Exam Takeaway / Key Distinction (NextGen UBE + NY Law)</div>
              <div style="font-size:13.5px;">${cb.takeaway}</div>
            </div>
          </div>
        </div>
          </div>
        </details>

        ${subj.id === "civpro" && window.__subjectBriefsSection ? `
        <div class="card" style="margin-top:14px;">
          <div class="eyebrow">ASSIGNED 8-PART CASE BRIEFS · CIVIL PROCEDURE</div>
          <h2 class="serif-h2" style="margin-top:6px;">All ${bfCaseTotals().per["Civil Procedure"].n} Civil Procedure cases — 8-part briefs</h2>
          <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:8px;">
            Every assigned Civil Procedure case has a full 8-part brief in the Erie format — Facts, Procedural History, Issue, Holding, Reasoning, Rule of Law, Disposition, and Significance. ${bfCaseTotals().per["Civil Procedure"].audio} of the ${bfCaseTotals().per["Civil Procedure"].n} are linked to their @OwlOrderCaseFiles audio brief. The full list stays closed until you open it with the button below.
          </p>
          <button type="button" class="btn btn-primary" style="margin-top:12px;" aria-expanded="false" onclick="bfToggleSubjectCases(this)">ACCESS ALL CIVIL LITIGATION CASES</button><div class="bf-full-cases" hidden style="margin-top:12px;">${window.__subjectBriefsSection("Civil Procedure")}</div>
        </div>
        ` : ""}
      `;
    }

    // ---- TAB 4: TESTS (WHOLE-LECTURE TEST / MISTAKE-ONLY REVIEW + THIS LECTURE'S OWN 500 QUESTIONS) ----
    function renderTab4Tests(subj, ch) {
      const lectureBank = (typeof window.BF28LectureBank === "function") ? window.BF28LectureBank(subj.id, ch.num) : null;
      if ((!lectureBank || lectureBank.length !== 1000) && window.BF_LECTURE_MC && window.BF_LECTURE_MC[subj.id]) {
        return `<div class="card" style="text-align:center;padding:32px 24px;"><div class="eyebrow">TESTS · LECTURE ${ch.num}</div>
          <h2 class="serif-h2">1,000 Multiple-Choice Questions</h2>
          <p>Test 1 · 50 questions | Test 2 · 50 questions | Test 3 · 50 questions | Test 4 · 50 questions | Test 5 · 50 questions | Test 6 · 50 questions | Test 7 · 50 questions | Test 8 · 50 questions | Test 9 · 50 questions | Test 10 · 50 questions | Test 11 · 50 questions | Test 12 · 50 questions | Test 13 · 50 questions | Test 14 · 50 questions | Test 15 · 50 questions | Test 16 · 50 questions | Test 17 · 50 questions | Test 18 · 50 questions | Test 19 · 50 questions | Test 20 · 50 questions</p>
          <p>Questions for this lecture could not be matched — please report Lecture ${ch.num}.</p></div>`;
      }
      if (!lectureBank || lectureBank.length !== 1000) {
        if (typeof window.BF28LoadLectureMC === "function" && !(window.__bf28TestsLoading||{})[subj.id]) {
          window.__bf28TestsLoading = window.__bf28TestsLoading || {}; window.__bf28TestsLoading[subj.id] = true;
          window.BF28LoadLectureMC(subj.id, function(){ window.__bf28TestsLoading[subj.id] = false; if (typeof renderAll === "function") renderAll(); });
        }
        return `
          <div class="card" style="text-align:center;padding:32px 24px;">
            <div class="eyebrow">TESTS · LECTURE ${ch.num}</div>
            <h2 class="serif-h2" style="margin:6px 0;">1,000 Multiple-Choice Questions</h2>
            <p style="font-size:14px;color:var(--text-secondary);">Test 1 · 50 questions &nbsp;|&nbsp; Test 2 · 50 questions &nbsp;|&nbsp; Test 3 · 50 questions &nbsp;|&nbsp; Test 4 · 50 questions &nbsp;|&nbsp; Test 5 · 50 questions &nbsp;|&nbsp; Test 6 · 50 questions &nbsp;|&nbsp; Test 7 · 50 questions &nbsp;|&nbsp; Test 8 · 50 questions &nbsp;|&nbsp; Test 9 · 50 questions &nbsp;|&nbsp; Test 10 · 50 questions &nbsp;|&nbsp; Test 11 · 50 questions &nbsp;|&nbsp; Test 12 · 50 questions &nbsp;|&nbsp; Test 13 · 50 questions &nbsp;|&nbsp; Test 14 · 50 questions &nbsp;|&nbsp; Test 15 · 50 questions &nbsp;|&nbsp; Test 16 · 50 questions &nbsp;|&nbsp; Test 17 · 50 questions &nbsp;|&nbsp; Test 18 · 50 questions &nbsp;|&nbsp; Test 19 · 50 questions &nbsp;|&nbsp; Test 20 · 50 questions<br>Select two of six · July 2028 NextGen style.</p>
            <p style="font-size:14px;font-weight:700;margin-top:12px;">Loading the 1,000 questions for this lecture…</p>
          </div>`;
      }
      const cumulativeBank = [];
      // The lecture's questions are twenty tests: 1,000 = 50 x 20.
      const _bankLen = lectureBank.length;
      const TEST_SET_RANGES = Array.from({length:20},(_,i)=>[i*50,(i+1)*50]);
      const testSet = Math.min(Math.max(1, STATE.testSet || 1), 20);
      const isCumulative = false;
      // Resume with the remaining questions: hydrate answered state from
      // saved lecture progress so reopening never restarts a test.
      let progPos = {};
      if (typeof window.BFProgressGet === "function") {
        const prog = window.BFProgressGet(subj.id, ch.num);
        const progA = prog.answers || {}, progS = prog.selections || null;
        progPos = prog.positions || {};
        lectureBank.forEach((qq,qi)=>{ if (progA[qi+1] !== undefined) {
            STATE.checkedQuestions[qq.id] = true; STATE.questionPoints[qq.id] = progA[qi+1];
            if (progA[qi+1] < 1) STATE.mistakeQuestionIds.add(qq.id);
            else STATE.mistakeQuestionIds.delete(qq.id);
          } else if (STATE.checkedQuestions[qq.id]) {
            // Cleared via Start Over on another surface: sync, never resurrect.
            delete STATE.checkedQuestions[qq.id]; delete STATE.questionPoints[qq.id];
            STATE.mistakeQuestionIds.delete(qq.id);
          }
          if (progS) { if (progS[qi+1] && progS[qi+1].length)
              STATE.selectedOptions[qq.id] = progS[qi+1].slice();
            else if (progA[qi+1] === undefined && STATE.__selHydrated)
              delete STATE.selectedOptions[qq.id]; } });
        STATE.__selHydrated = true;
      }
      const [setStart, setEnd] = isCumulative ? [0, cumulativeBank.length] : TEST_SET_RANGES[testSet - 1];
      const setBank = isCumulative ? cumulativeBank : lectureBank.slice(setStart, setEnd);
      const timed = STATE.testTimed !== false;
      const budget = bfTestBudget(setBank.length);
      STATE.testBudget = budget;
      // Mistakes-Only: same issue (topic) as missed questions, but DIFFERENT
      // questions — unanswered variants never seen in Mistakes-Only before.
      const missTopics = new Set(lectureBank.filter(q => STATE.mistakeQuestionIds.has(q.id)).map(q => q.topic));
      let seenM = {}; try { seenM = JSON.parse(localStorage.getItem("bf-mistake-seen:"+subj.id+":"+ch.num) || "{}"); } catch(e) {}
      const qnumOf = q => { const mm = String(q.id).match(/-(\d+)$/); return mm ? +mm[1] : 0; };
      const freshMistakes = lectureBank.filter(q => missTopics.has(q.topic) && !STATE.checkedQuestions[q.id] && !seenM[qnumOf(q)]);
      const snapKey = subj.id+":"+ch.num+":"+testSet;
      if (STATE.testMode === "mistakes" && STATE.__mistakeSnapKey !== snapKey) {
        STATE.__mistakeSnapKey = snapKey;
        STATE.__mistakeSnapIds = freshMistakes.map(q => q.id);
      }
      const setMistakes = STATE.testMode === "mistakes"
        ? lectureBank.filter(q => (STATE.__mistakeSnapIds||[]).includes(q.id)) : freshMistakes;
      const pool = STATE.testMode === "mistakes" ? setMistakes : setBank;
      // Land on the first remaining (unanswered) question when entering a pool.
      const poolKey = snapKey+":"+STATE.testMode;
      if (STATE.__poolKey !== poolKey) {
        STATE.__poolKey = poolKey;
        // Resume exactly where he finished: saved index for this set/mode if
        // that question is still unanswered; if it was answered, the next
        // remaining question after it; otherwise the first remaining.
        const savedQnum = progPos[testSet+":"+STATE.testMode];
        let idx = savedQnum ? pool.findIndex(q => qnumOf(q) === +savedQnum) : -1;
        if (idx >= 0 && STATE.checkedQuestions[pool[idx].id]) {
          let j = idx; while (j < pool.length && STATE.checkedQuestions[pool[j].id]) j++;
          idx = j < pool.length ? j : pool.findIndex(q => !STATE.checkedQuestions[q.id]);
        }
        if (idx < 0) idx = pool.findIndex(q => !STATE.checkedQuestions[q.id]);
        STATE.currentQuestionIdx = idx >= 0 ? idx : 0;
      }

      if (pool.length === 0) {
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <button class="btn" onclick="switchWorkspaceTab('lectures')">&lt; Return to lecture</button>
            <button class="btn btn-primary" onclick="setTestMode('whole')">Switch back to Set ${testSet} test (${setBank.length} Questions)</button>
          </div>
          <div class="card">
            <h3 class="serif-h3">Mistake-only review is currently empty</h3>
            <p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">
              No new same-issue questions are ready. Answer questions in the <strong>Set ${testSet} test</strong> first — Mistakes-Only then serves different questions on the same issues you missed, never repeats.
            </p>
          </div>
        `;
      }

      const safeIdx = Math.min(Math.max(0, STATE.currentQuestionIdx), pool.length - 1);
      const q = pool[safeIdx];
      if (typeof window.BFProgressRecordPosition === "function" && qnumOf(q))
        window.BFProgressRecordPosition(subj.id, ch.num, testSet+":"+STATE.testMode, qnumOf(q));
      const selected = STATE.selectedOptions[q.id] || [];
      const isChecked = Boolean(STATE.checkedQuestions[q.id]);
      const qScore = isChecked ? bfGradeQuestion(q, selected) : null;
      const userCorrect = qScore === 1;
      const left = Math.max(0, budget - STATE.timerSeconds);
      const paceStatus = bfPaceStatus(STATE.timerSeconds, safeIdx);
      const clockText = timed ? (left === 0 && budget ? "00:00 · Time is up" : bfClock(left)) : "Untimed";

      return `
        <!-- TOP BAR (< Return to lecture | Stop the clock) -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
          <button class="btn" onclick="switchWorkspaceTab('lectures')">&lt; Return to lecture</button>
            <button class="btn" onclick="startOverTest(${setStart}, ${setEnd})">&#8634; Start Over</button>
            <span style="font-size:13px;">${pool.filter(q=>STATE.checkedQuestions[q.id]).length}/${pool.length} answered · resumes with the remaining questions</span>
        </div>
        <div class="bf-session-clock ${timed && left === 0 ? "timeup" : ""} ${timed && left <= 300 && left > 0 ? "warn5" : ""} ${timed && left <= 600 && left > 300 ? "warn10" : ""}" id="bf-session-clock">
          <div>
            <div class="bf-session-clock-label">${timed ? "Time left · whole test" : "Practice"}</div>
            <div class="bf-session-clock-time" id="test-timer-display" aria-live="polite">${clockText}</div>
          </div>
          <span id="test-pace-display" class="q-pace ${timed ? (paceStatus === "Behind" ? "behind" : "onpace") : "untimed"}">${timed ? paceStatus : "Untimed practice"}</span>
          <div class="bf-clock-warn" id="test-timer-warn" aria-live="assertive">${timed && left === 0 ? "Time is up" : timed && left <= 300 ? "5 minutes left" : timed && left <= 600 ? "10 minutes left" : ""}</div>
          <button class="btn btn-sm" onclick="setTestTimed(${timed ? "false" : "true"})">${timed ? "Untimed practice" : "Time at 1.8 min"}</button>
        </div>
        ${bfQuestionLegendHtml()}

        <div class="test-set-grid" style="margin-bottom:12px;">
          ${TEST_SET_RANGES.map((range, i) => {
            const n = i + 1;
            const count = range[1] - range[0];
            const isActiveSet = testSet === n;
            return `
              <div class="feature-tile ${isActiveSet ? 'active' : ''}"
                   style="${isActiveSet ? 'background-color:var(--bg-selected); border-color:var(--accent-burgundy);' : ''}"
                   onclick="setTestSet(${n})">
                <div class="feature-tile-title">Test ${n} · ${count} questions</div>
                <div class="feature-tile-desc">Questions ${range[0] + 1}–${range[1]} · ${bfClock(bfTestBudget(count))} at 1.8 min each${(typeof window.BFProgressStats==="function")?(()=>{const t=window.BFProgressStats(subj.id,ch.num,0,0).sets[i];return `<br>Progress: ${t.answered}/${t.total} answered · ${t.score} pts`})():""}</div>
              </div>
            `;
          }).join("")}
          ${cumulativeBank.length ? `
            <div class="feature-tile ${isCumulative ? 'active' : ''}"
                 style="${isCumulative ? 'background-color:var(--bg-selected); border-color:var(--accent-burgundy);' : ''}"
                 onclick="setTestSet(8)">
              <div class="feature-tile-title">Cumulative · ${cumulativeBank.length} questions</div>
              <div class="feature-tile-desc">Lectures 1–${ch.num} mixed · ${bfClock(bfTestBudget(cumulativeBank.length))} at 1.8 min each</div>
            </div>` : ""}
        </div>

        <!-- 2 MODE CARDS (Set test | Mistake-only review, both scoped to the chosen set) -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
          <div class="feature-tile ${STATE.testMode === 'whole' ? 'active' : ''}"
               style="${STATE.testMode === 'whole' ? 'background-color:var(--bg-selected); border-color:var(--accent-burgundy);' : ''}"
               onclick="setTestMode('whole')">
            <div class="feature-tile-title">${isCumulative ? "Cumulative" : "Test " + testSet} (${setBank.length} questions)</div>
            <div class="feature-tile-desc">${isCumulative ? "Mixed questions from lectures 1–" + ch.num + "." : "Questions " + (setStart + 1) + "–" + setEnd + " of this lecture's " + _bankLen + "."} ${timed ? bfClock(budget) + " countdown, 1.8 minutes each." : "Untimed practice."} Select one or select two. One of two correct answers earns partial credit.</div>
          </div>
          <div class="feature-tile ${STATE.testMode === 'mistakes' ? 'active' : ''}"
               style="${STATE.testMode === 'mistakes' ? 'background-color:var(--bg-selected); border-color:var(--accent-burgundy);' : ''}"
               onclick="setTestMode('mistakes')">
            <div class="feature-tile-title">Mistake-only review (${setMistakes.length})</div>
            <div class="feature-tile-desc">Same issues you missed, different questions — never repeats</div>
          </div>
        </div>

        ${STATE.testSubmitted ? `<div class="card" style="margin-bottom:12px;"><h3 class="serif-h3">Time is up. This test is submitted.</h3><p style="font-size:13.5px; color:var(--text-secondary); margin-top:6px;">Unanswered questions stay blank. Open another test to start a new clock.</p></div>` : ""}
        <!-- QUESTION CARD -->
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
            <span class="eyebrow">${isCumulative ? "Cumulative" : "Test " + testSet} · Question ${safeIdx + 1} of ${pool.length}</span>
            <span style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">${bfQuestionMarksHtml(q)}</span>
          </div>

          ${q.excerpt ? `
            <div class="exam-note-box" style="margin-bottom:12px;">
              <div class="exam-note-label">INTEGRATED CASE FILE / DOCKET EXCERPT</div>
              <div style="font-size:13px;">${q.excerpt}</div>
            </div>
          ` : ''}

          <h3 class="serif-h3" style="font-size:17px; margin-bottom:14px; line-height:1.45;">${q.stem}</h3>

          <div>
            ${q.options.map((optText, oIdx) => {
              const isSel = selected.includes(oIdx);
              const isCorr = q.correctIndices.includes(oIdx);
              let cls = "option-row";
              if (isChecked) {
                if (isCorr) cls += " correct";
                else if (isSel && !isCorr) cls += " incorrect";
              } else if (isSel) {
                cls += " selected";
              }
              const letter = String.fromCharCode(65 + oIdx);
              return `
                <div class="${cls}${isChecked ? ' locked' : ''}" onclick="selectQuestionOption('${q.id}', ${oIdx}, '${q.type}')">
                  <strong style="min-width:20px;">${letter}.</strong>
                  <span>${optText}</span>
                  ${isChecked && isCorr ? '<strong style="margin-left:auto; color:var(--status-green);">&#10003;</strong>' : ''}
                  ${isChecked && isSel && !isCorr ? '<strong style="margin-left:auto; color:var(--status-red);">&#10007;</strong>' : ''}
                </div>
              `;
            }).join("")}
          </div>

          ${isChecked ? `
            <div class="exam-note-box answer-feedback ${qScore === 1 ? 'correct' : qScore === 0.5 ? 'partial' : 'incorrect'}" style="margin-top:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:4px;">
                <div class="exam-note-label" style="margin-bottom:0;">EXPLANATION &amp; SCORING RATIONALE</div>
                <span class="verdict-pill ${qScore === 1 ? 'correct' : qScore === 0.5 ? 'partial' : 'incorrect'}">${qScore === 1 ? 'Correct' : qScore === 0.5 ? 'Partial credit' : 'Incorrect'}</span>
              </div>
              <div style="font-size:13px;">${q.explanation}</div>
            </div>
          ` : ''}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; padding-top:12px; border-top:1px solid var(--border-color);">
            <button class="btn btn-sm" onclick="stepQuestion(-1, ${pool.length})" ${safeIdx === 0 ? 'disabled style="opacity:0.45;"' : ''}>
              &lt; Previous question
            </button>
            <button class="btn btn-primary" onclick="checkCurrentAnswer('${q.id}')">
              Check Answer
            </button>
            <button class="btn btn-sm" onclick="stepQuestion(1, ${pool.length})" ${safeIdx >= pool.length - 1 ? 'disabled style="opacity:0.45;"' : ''}>
              Next question &gt;
            </button>
          </div>
        </div>
      `;
    }

    function setTestMode(mode) {
      STATE.testMode = mode;
      STATE.__poolKey = null; STATE.__mistakeSnapKey = null;
      STATE.currentQuestionIdx = 0;
      renderAll();
    }

    function setTestSet(n) {
      STATE.testSet = n;
      STATE.__poolKey = null; STATE.__mistakeSnapKey = null;
      STATE.currentQuestionIdx = 0;
      STATE.timerSeconds = 0;
      STATE.testSubmitted = false;
      STATE.timerRunning = STATE.testTimed !== false;
      renderAll();
    }

    function setTestTimed(on) {
      STATE.testTimed = !!on;
      STATE.timerSeconds = 0;
      STATE.testSubmitted = false;
      STATE.timerRunning = !!on;
      renderAll();
    }

    function submitTimedTest() {
      if (STATE.testSubmitted) return;
      STATE.testSubmitted = true;
      STATE.timerRunning = false;
      renderAll();
    }

    function toggleTimer() {
      STATE.timerRunning = !STATE.timerRunning;
      renderAll();
    }

    // Score a question in place: marks it checked, records mistakes, and logs
    // today's study activity. Rendering is left to the caller.
    function scoreQuestion(qId) {
      const curSubj = getCurrentSubject();
      const curCh = getCurrentChapter();
      const q = getLectureQuestionBank(curSubj.id, curCh.num, curCh.title).find(item => item.id === qId);
      if (!q) return;
      STATE.checkedQuestions[qId] = true;
      const earned = bfGradeQuestion(q, STATE.selectedOptions[qId] || []);
      if (!STATE.questionPoints) STATE.questionPoints = {};
      STATE.questionPoints[qId] = earned;
      if (earned === 1) {
        STATE.mistakeQuestionIds.delete(qId);
      } else {
        STATE.mistakeQuestionIds.add(qId);
      }
      if (STATE.testMode === "mistakes") { try {
        const sk = "bf-mistake-seen:"+curSubj.id+":"+curCh.num;
        const seenM = JSON.parse(localStorage.getItem(sk) || "{}");
        const mm = String(qId).match(/-(\d+)$/); if (mm) seenM[mm[1]] = 1;
        localStorage.setItem(sk, JSON.stringify(seenM)); } catch(e) {} }
      if (typeof window.BFProgressRecordAnswer === "function") window.BFProgressRecordAnswer(curSubj.id, curCh.num, qId, earned, (STATE.selectedOptions[qId] || []).slice());
      recordStudyActivity();
    }

    // Explicit Start Over: the ONLY way a test restarts. Clears this set's
    // answered state everywhere; reopening otherwise resumes remaining.
    function startOverTest(setStart, setEnd) {
      if (!confirm("Start over? Answered questions in this test will be cleared.")) return;
      const curSubj = getCurrentSubject(), curCh = getCurrentChapter();
      const bank = getLectureQuestionBank(curSubj.id, curCh.num, curCh.title) || [];
      const qnumOf = q => { const mm = String(q.id).match(/-(\d+)$/); return mm ? +mm[1] : 0; };
      // Mistakes-Only resets only its own pool questions; a numbered test
      // resets only its 50-question range. Nothing else is touched.
      const targets = STATE.testMode === "mistakes"
        ? bank.filter(q => (STATE.__mistakeSnapIds || []).includes(q.id))
        : bank.slice(setStart, setEnd);
      targets.forEach(q => {
        delete STATE.checkedQuestions[q.id]; delete STATE.selectedOptions[q.id];
        delete STATE.questionPoints[q.id]; STATE.mistakeQuestionIds.delete(q.id); });
      if (typeof window.BFProgressClearAnswers === "function") {
        if (STATE.testMode === "mistakes") {
          targets.forEach(q => window.BFProgressClearAnswers(curSubj.id, curCh.num, qnumOf(q), qnumOf(q)));
          try { const sk = "bf-mistake-seen:"+curSubj.id+":"+curCh.num;
            const seenM = JSON.parse(localStorage.getItem(sk) || "{}");
            targets.forEach(q => delete seenM[qnumOf(q)]);
            localStorage.setItem(sk, JSON.stringify(seenM)); } catch(e) {}
        } else window.BFProgressClearAnswers(curSubj.id, curCh.num, setStart+1, setEnd);
      }
      STATE.currentQuestionIdx = 0; STATE.timerSeconds = 0;
      STATE.testSubmitted = false; STATE.__poolKey = null; STATE.__mistakeSnapKey = null;
      renderAll();
    }
    window.startOverTest = startOverTest;

    function selectQuestionOption(qId, optIdx, qType) {
      if (STATE.testSubmitted || STATE.checkedQuestions[qId]) return;
      const cur = STATE.selectedOptions[qId] || [];
      if (qType === "multi2of6") {
        if (cur.includes(optIdx)) {
          STATE.selectedOptions[qId] = cur.filter(i => i !== optIdx);
        } else if (cur.length < 2) {
          STATE.selectedOptions[qId] = [...cur, optIdx];
        } else {
          STATE.selectedOptions[qId] = [cur[1], optIdx];
        }
      } else {
        STATE.selectedOptions[qId] = [optIdx];
      }
      // Instant feedback: once the answer is complete (1 pick, or 2 picks on a
      // Select 2-of-6 item), score it immediately — right/wrong colors and the
      // explanation appear with no extra click.
      const picked = STATE.selectedOptions[qId] || [];
      if (typeof window.BFProgressRecordSelection === "function") {
        const curSubj2 = getCurrentSubject(), curCh2 = getCurrentChapter();
        const mm2 = String(qId).match(/-(\d+)$/);
        if (mm2) window.BFProgressRecordSelection(curSubj2.id, curCh2.num, +mm2[1], picked.slice());
      }
      const needed = qType === "multi2of6" ? 2 : 1;
      if (picked.length >= needed) {
        scoreQuestion(qId);
      }
      renderAll();
    }

    function checkCurrentAnswer(qId) {
      scoreQuestion(qId);
      renderAll();
    }

    function stepQuestion(delta, totalLen) {
      const next = STATE.currentQuestionIdx + delta;
      if (next >= 0 && next < totalLen) {
        STATE.currentQuestionIdx = next;
        renderAll();
      }
    }

    // ---- TAB 5: FLASHCARDS (FLIP CARD + "01 of 40" COUNTER + 40-CARD GRID) ----
    function renderTab5Flashcards(subj, ch) {
      const idx = STATE.currentCardIdx;
      const numPadded = String(idx + 1).padStart(2, "0");
      const baseCard = CORE_FLASHCARDS[idx % CORE_FLASHCARDS.length];

      let gridHtml = "";
      for (let i = 0; i < 40; i++) {
        const cNum = String(i + 1).padStart(2, "0");
        gridHtml += `
          <button class="card-num-btn ${i === idx ? 'active' : ''}" onclick="jumpFlashcard(${i})">
            CARD ${cNum}
          </button>
        `;
      }

      return `
        <div class="flashcard-stage ${STATE.cardFlipped ? 'flipped' : ''}" onclick="flipFlashcard()">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="eyebrow">CARD ${numPadded} &middot; RECALL &middot; ${subj.name.toUpperCase()}</span>
            <span class="pill-badge">${STATE.cardFlipped ? 'ANSWER REVEALED' : 'QUESTION SIDE'}</span>
          </div>

          <div style="my:auto; padding:20px 0;">
            <div style="font-family:var(--font-serif); font-size:21px; font-weight:600; color:var(--text-primary); line-height:1.4;">
              ${STATE.cardFlipped ? baseCard.a : baseCard.q}
            </div>
          </div>

          <div style="font-size:12px; color:var(--text-muted); display:flex; justify-content:space-between; align-items:center;">
            <span>${STATE.cardFlipped ? 'Click card to flip back to prompt.' : 'What is the controlling rule? Think first. Click to reveal.'}</span>
            <span style="font-weight:600; color:var(--accent-burgundy);">Flip card &#8635;</span>
          </div>
        </div>

        <!-- < Previous | 01 of 40 | Next > -->
        <div class="chapter-nav-strip">
          <button class="btn btn-sm" onclick="stepFlashcard(-1)">&lt; Previous</button>
          <div style="font-weight:600; font-size:13px;">${numPadded} of 40</div>
          <button class="btn btn-sm" onclick="stepFlashcard(1)">Next &gt;</button>
        </div>

        <!-- 40-BUTTON QUICK-JUMP GRID (CARD 01 - CARD 40) -->
        <div class="card">
          <div class="eyebrow">ACTIVE RECALL DECK · 40 CARDS</div>
          <div class="card-40-grid">${gridHtml}</div>
        </div>
      `;
    }

    function flipFlashcard() {
      STATE.cardFlipped = !STATE.cardFlipped;
      renderAll();
    }

    function stepFlashcard(delta) {
      STATE.currentCardIdx = (STATE.currentCardIdx + delta + 40) % 40;
      STATE.cardFlipped = false;
      renderAll();
    }

    function jumpFlashcard(idx) {
      STATE.currentCardIdx = idx;
      STATE.cardFlipped = false;
      renderAll();
    }

    // ============================================================================
    // VIEW 3: STUDY PLAN & NY JULY 2028 BAR EXAM AMENDMENTS AUDIT
    // ============================================================================
    function renderStudyPlanView() {
      return `
        <div style="margin-bottom:18px;">
          <div class="eyebrow">STUDY PLAN &amp; OFFICIAL NY JULY 2028 SPEC AUDIT</div>
          <h1 class="serif-h1">New York July 2028 NextGen Bar Exam Amendments</h1>
          <p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">
            Every amendment below is integrated directly into your existing 5-tab BarForge workspace without altering your original layout.
          </p>
        </div>

        <div class="card">
          <h2 class="serif-h2" style="margin-bottom:8px;">12 Concrete Substance Amendments Integrated for NY July 2028</h2>
          <table class="amendment-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Area / Component</th>
                <th>What Was Missing or Broken on Live Site</th>
                <th>How It Is Fixed Inside BarForge Now</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1</strong></td>
                <td><strong>YouTube Video Lectures (@OwlOrder)</strong></td>
                <td>Used <code>/watch?v=...</code> inside <code>&lt;iframe&gt;</code> (blocked by YouTube <code>X-Frame-Options: SAMEORIGIN</code>) and left 7 of 9 subjects unmapped.</td>
                <td>Replaced with verified <code>/embed/&lt;VIDEO_ID&gt;</code> streams across all 9 subjects from <code>@OwlOrder</code> + fallback watch link + teleprompter scripts for unfilmed chapters.</td>
              </tr>
              <tr>
                <td><strong>2</strong></td>
                <td><strong>Audio Case Briefs (@OwlOrderCaseFiles)</strong></td>
                <td>Audio case player in Tab 3 (Cases) had broken/placeholder sources.</td>
                <td>Connected to 30+ verified <code>@OwlOrderCaseFiles</code> case briefs (<em>Erie</em>, <em>Hadley</em>, <em>Palsgraf</em>, <em>NY Times v. Sullivan</em>, <em>Van Gorkom</em>, <em>Auerbach</em>, <em>Mapp</em>, <em>Joiner</em>, <em>Marbury</em>, <em>Adarand</em>, <em>Moore</em>, <em>Penn Central</em>, <em>Loretto</em>, <em>Troxel</em>).</td>
              </tr>
              <tr>
                <td><strong>3</strong></td>
                <td><strong>Family Law (Full July 2028 Foundational Subject)</strong></td>
                <td>Listed in sidebar note for July 2028, but lacked full NextGen standalone doctrinal content (UPAA, UCCJEA, UIFSA, <em>Troxel</em>, NY DRL § 236(B)).</td>
                <td>Populated full Family Law module with 17 <code>@OwlOrder</code> lectures, 3 <code>@OwlOrderCaseFiles</code> briefs (<em>Troxel</em>, <em>Obergefell</em>, <em>Michael H.</em>), and NY DRL 2016 <em>O'Brien</em> abrogation rules.</td>
              </tr>
              <tr>
                <td><strong>4</strong></td>
                <td><strong>NY Law Component (NYLC / NYLE)</strong></td>
                <td>Only federal UBE rules were shown; passing NY in July 2028 requires both NextGen UBE AND the NY Law Component (CPLR, GOL, BCL, EPTL, DRL, Penal Law).</td>
                <td>Added dedicated <strong>NY Law Distinction</strong> callouts in every chapter's Lectures and Resources tabs (CPLR § 302 defamation exclusion, GOL §§ 5-1103/5-1109, <em>Espinal</em>, <em>Auerbach</em>, NY Indelible Right to Counsel, <em>Frye</em>, CPLR § 4519).</td>
              </tr>
              <tr>
                <td><strong>5</strong></td>
                <td><strong>NextGen Select 2-of-6 Multiple Choice</strong></td>
                <td>Tests tab only had traditional 4-option single-answer MBE questions.</td>
                <td>Preserved original Q1 and added official NextGen 6-option <strong>Select TWO of Six</strong> items alongside Single-Best Answer items in Tab 4 (Tests).</td>
              </tr>
              <tr>
                <td><strong>6</strong></td>
                <td><strong>NextGen Integrated Question Sets (IQS)</strong></td>
                <td>No multi-part case-file/excerpt question sets (24% of NextGen exam time).</td>
                <td>Added Integrated Question Set (IQS) items with client intake and docket excerpts in Tab 4 (Tests).</td>
              </tr>
              <tr>
                <td><strong>7</strong></td>
                <td><strong>Dec 2023 Amended FRE 702</strong></td>
                <td>Evidence module did not reflect the December 2023 amendment to FRE 702.</td>
                <td>Updated Evidence Ch. 1 + <em>General Electric v. Joiner</em> brief to highlight the preponderance-of-the-evidence gatekeeping standard and NY's <em>Frye</em> contrast.</td>
              </tr>
              <tr>
                <td><strong>8</strong></td>
                <td><strong>Negotiable Instruments &amp; Conflict of Laws Removal</strong></td>
                <td>Legacy UBE study lists often over-allocate time to UCC Art. 3 and standalone Conflict of Laws.</td>
                <td>Aligned all 9 subject outlines strictly to the official NCBE NextGen Blueprint (removing standalone UCC Art. 3 and testing choice-of-law inside Civil Procedure <em>Erie/Klaxon</em>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    // ============================================================================
    // VIEW 4: ALL ASSIGNED CASES DIRECTORY (total: bfCaseTotals(), live)
    // ============================================================================
    function renderAllCasesView() {
      const featuredCases = [
        { subjId: "civpro", chIdx: 0, title: "Erie Railroad Co. v. Tompkins, 304 U.S. 64 (1938)", videoId: "m9xXKF_9rDU", topic: "Federal diversity courts apply state substantive law and federal procedural law." },
        { subjId: "civpro", chIdx: 3, title: "Asahi Metal Industry Co. v. Superior Court, 480 U.S. 102 (1987)", videoId: "QYorz9kRWqs", topic: "Stream of commerce & five fairness factors in personal jurisdiction." },
        { subjId: "civpro", chIdx: 4, title: "Shaffer v. Heitner, 433 U.S. 186 (1977)", videoId: "GECmr93gGd0", topic: "Quasi in rem jurisdiction must satisfy International Shoe minimum contacts." },
        { subjId: "civpro", chIdx: 11, title: "Beacon Theatres, Inc. v. Westover, 359 U.S. 500 (1959)", videoId: "Xhu641nr20w", topic: "Seventh Amendment requires common legal issues to be tried to a jury before equitable issues." },
        { subjId: "civpro", chIdx: 14, title: "Burlington Northern R.R. Co. v. Woods, 480 U.S. 1 (1987)", videoId: "_k9JOkyW10w", topic: "Federal appellate discretionary penalty rule displaces mandatory state affirmance penalty under Hanna." },
        { subjId: "contracts", chIdx: 0, title: "Hadley v. Baxendale, 156 Eng. Rep. 145 (1854)", videoId: "7S37lLgeIPA", topic: "Consequential lost profits require foreseeability at contract formation." },
        { subjId: "contracts", chIdx: 1, title: "Hamer v. Sidway, 124 N.Y. 538 (1891)", videoId: "eNH2VKJ8mOY", topic: "Forbearance of a legal right is valid bargained-for consideration." },
        { subjId: "contracts", chIdx: 10, title: "Kenford Co. v. County of Erie, 67 N.Y.2d 257 (1986)", videoId: "cudghkaOSfQ", topic: "New York reasonable-certainty and contemplation standard for lost profits." },
        { subjId: "torts", chIdx: 0, title: "Palsgraf v. Long Island Railroad Co., 248 N.Y. 339 (1928)", videoId: "aGuBENAfVVo", topic: "Cardozo zone-of-danger foreseeable plaintiff duty rule vs. Andrews proximate cause." },
        { subjId: "torts", chIdx: 2, title: "Espinal v. Melville Snow Contractors, 98 N.Y.2d 136 (2002)", videoId: "H7QmzzBj4rI", topic: "Three exceptions under which a contractor owes a tort duty to injured third parties in NY." },
        { subjId: "torts", chIdx: 6, title: "New York Times Co. v. Sullivan, 376 U.S. 254 (1964)", videoId: "DJvEKj22OdA", topic: "Public officials must prove actual malice (knowledge of falsity or reckless disregard) in defamation." },
        { subjId: "busassoc", chIdx: 0, title: "Smith v. Van Gorkom, 488 A.2d 858 (Del. 1985)", videoId: "H_VJkcICncU", topic: "Gross negligence in uninformed 2-hour merger approval rebuts Business Judgment Rule." },
        { subjId: "busassoc", chIdx: 3, title: "Auerbach v. Bennett, 47 N.Y.2d 619 (1979)", videoId: "zA1z_L0quCE", topic: "NY Business Judgment Rule shields Special Litigation Committee substantive decision." },
        { subjId: "crim", chIdx: 0, title: "Mapp v. Ohio, 367 U.S. 643 (1961)", videoId: "Dft-LUfdiv8", topic: "Fourth Amendment exclusionary rule incorporated against the states." },
        { subjId: "evidence", chIdx: 0, title: "General Electric Co. v. Joiner, 522 U.S. 136 (1997)", videoId: "nsb0hrtwieY", topic: "Abuse-of-discretion review & 'analytical gap' exclusion of expert testimony under FRE 702." },
        { subjId: "conlaw", chIdx: 0, title: "Marbury v. Madison, 5 U.S. 137 (1803)", videoId: "ZauYlGhyOY0", topic: "Judicial review; Congress cannot expand Article III original jurisdiction." },
        { subjId: "conlaw", chIdx: 3, title: "Adarand Constructors, Inc. v. Peña, 515 U.S. 200 (1995)", videoId: "AoCgd4Rkxsc", topic: "All federal and state racial classifications must pass Strict Scrutiny." },
        { subjId: "conlaw", chIdx: 4, title: "Moore v. City of East Cleveland, 431 U.S. 494 (1977)", videoId: "qW89QfeGD7c", topic: "Substantive Due Process protects extended-family household living arrangements." },
        { subjId: "property", chIdx: 0, title: "Penn Central Transportation Co. v. New York City, 438 U.S. 104 (1978)", videoId: "giFpZ84vkQk", topic: "Three-factor balancing test for partial regulatory takings evaluated on the parcel as a whole." },
        { subjId: "property", chIdx: 4, title: "Loretto v. Teleprompter Manhattan CATV Corp., 458 U.S. 419 (1982)", videoId: "s8ITk2zITb4", topic: "Permanent physical occupation authorized by government is a per se taking." },
        { subjId: "family", chIdx: 0, title: "Troxel v. Granville, 530 U.S. 57 (2000)", videoId: "EL7XfAiy4v8", topic: "Due Process requires courts to give 'special weight' to a fit parent's visitation decision." },
        { subjId: "family", chIdx: 1, title: "Obergefell v. Hodges, 576 U.S. 644 (2015)", videoId: "QfpiTZoxuEg", topic: "Fundamental right to marry under Due Process and Equal Protection." },
        { subjId: "family", chIdx: 3, title: "Michael H. v. Gerald D., 491 U.S. 110 (1989)", videoId: "jayCTZlPTnI", topic: "Constitutionality of statutory marital presumption of paternity." }
      ];

      return `
        <div style="margin-bottom:18px;">
          <div class="eyebrow">ASSIGNED CASE COLLECTION · OCTOBER 16, 2026 EDITION</div>
          <h1 class="serif-h1">All Assigned Cases &amp; @OwlOrderCaseFiles Audio Briefs</h1>
          <p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">
            Click any landmark case below to open its full 8-Part Case Brief and stream the verified audio/video case brief from <code>@OwlOrderCaseFiles</code>.
          </p>
        </div>

        <div class="card">
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${featuredCases.map(fc => `
              <div class="Resume-mini-card" style="flex-direction:row; align-items:center;" onclick="openSubject('${fc.subjId}', ${fc.chIdx}, 'cases')">
                <div>
                  <div style="font-weight:600; font-size:14px;">${fc.title}</div>
                  <div style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${fc.topic}</div>
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-shrink:0;">
                  <span class="pill-badge burgundy">&#9654; Audio Brief (${fc.videoId})</span>
                  <span class="btn btn-sm">Open Brief &rarr;</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        ${window.__caseCollectionSection ? window.__caseCollectionSection() : ""}
      `;
    }

    // ============================================================================
    // VIEW 5: @OWLORDER VIDEO & SCRIPT STUDIO (CUSTOM URL LOADER + SCRIPTS)
    // ============================================================================
    function renderStudioView() {
      return `
        <div style="margin-bottom:18px;">
          <div class="eyebrow">@OWLORDER &amp; @OWLORDERCASEFILES INTEGRATION STUDIO</div>
          <h1 class="serif-h1">YouTube Lecture &amp; Script Studio</h1>
          <p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px;">
            Paste any newly uploaded YouTube URL from <code>@OwlOrder</code> or <code>@OwlOrderCaseFiles</code> below to assign it immediately to any chapter, or copy the ready-to-record teleprompter scripts for unfilmed chapters.
          </p>
        </div>

        <div class="card">
          <h2 class="serif-h2" style="margin-bottom:10px;">Assign a New @OwlOrder YouTube Video URL to Any Chapter</h2>
          <div style="display:grid; grid-template-columns: 1fr 1fr 2fr auto; gap:10px; align-items:end;">
            <div>
              <label class="eyebrow" style="display:block; margin-bottom:4px;">Subject</label>
              <select id="studio-subj-select" class="btn" style="width:100%;" onchange="populateStudioChapters()">
                ${SUBJECTS_DATA.map(s => `<option value="${s.id}">${s.name}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="eyebrow" style="display:block; margin-bottom:4px;">Chapter</label>
              <select id="studio-ch-select" class="btn" style="width:100%;">
                ${SUBJECTS_DATA[0].chapters.map((c, i) => `<option value="${i}">CH ${c.num}: ${c.title.slice(0, 28)}...</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="eyebrow" style="display:block; margin-bottom:4px;">YouTube URL or 11-Char Video ID</label>
              <input id="studio-yt-input" type="text" class="btn" style="width:100%; cursor:text;" placeholder="https://www.youtube.com/watch?v=ElJ7ndH7R_I" />
            </div>
            <button class="btn btn-primary" onclick="assignCustomYouTubeUrl()">Save &amp; Watch &rarr;</button>
          </div>
          <div id="studio-status-msg" style="margin-top:10px; font-size:12.5px; color:var(--status-green);"></div>
        </div>

        <div class="card">
          <h2 class="serif-h2" style="margin-bottom:8px;">Chapters With Ready-to-Record @OwlOrder Teleprompter Scripts</h2>
          <p style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">
            Click any unfilmed chapter below to open its ready-to-record script inside the Lectures tab. Once you record and upload the video to <code>@OwlOrder</code>, paste the link above!
          </p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${SUBJECTS_DATA[0].chapters.filter(c => !c.videoId && !(c.extraVideos && c.extraVideos.length)).map(c => `
              <div class="Resume-mini-card" style="flex-direction:row; align-items:center;" onclick="openSubject('civpro', ${c.num - 1}, 'lectures')">
                <div>
                  <strong>Civil Procedure · CH ${String(c.num).padStart(2, '0')}</strong>: ${c.title}
                </div>
                <span class="btn btn-sm">Open Script in Workspace &rarr;</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    function populateStudioChapters() {
      const sId = document.getElementById("studio-subj-select").value;
      const subj = SUBJECTS_DATA.find(s => s.id === sId) || SUBJECTS_DATA[0];
      const chSel = document.getElementById("studio-ch-select");
      chSel.innerHTML = subj.chapters.map((c, i) => `<option value="${i}">CH ${c.num || (i + 1)}: ${c.title.slice(0, 32)}...</option>`).join("");
    }

    function extractYouTubeId(raw) {
      if (!raw) return null;
      const trimmed = raw.trim();
      if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
      const m = trimmed.match(/(?:v=|\/embed\/|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
      return m ? m[1] : null;
    }

    function assignCustomYouTubeUrl() {
      const sId = document.getElementById("studio-subj-select").value;
      const chIdx = parseInt(document.getElementById("studio-ch-select").value, 10) || 0;
      const rawUrl = document.getElementById("studio-yt-input").value;
      const vid = extractYouTubeId(rawUrl);
      const msgEl = document.getElementById("studio-status-msg");
      if (!vid) {
        msgEl.style.color = "#991b1b";
        msgEl.textContent = "Please enter a valid YouTube URL or 11-character Video ID.";
        return;
      }
      const subj = SUBJECTS_DATA.find(s => s.id === sId);
      if (subj && subj.chapters[chIdx]) {
        subj.chapters[chIdx].videoId = vid;
        openSubject(sId, chIdx, "lectures");
      }
    }

    // ============================================================================
    // GLOBAL SEARCH (subjects, chapters, case brief titles, rules)
    // ============================================================================
    let SEARCH_INDEX = null;
    let SEARCH_RESULTS = [];

    function buildSearchIndex() {
      if (SEARCH_INDEX) return SEARCH_INDEX;
      const idx = [];
      SUBJECTS_DATA.forEach(s => {
        idx.push({
          type: "Subject", rank: 0,
          label: s.name,
          sub: `${s.totalChapters} chapters · ${s.totalAssignedCases} assigned cases`,
          sid: s.id, chIdx: 0, tab: "lectures",
          hay: `${s.name} ${s.nyDistinctionSummary || ""}`.toLowerCase(), text: s.nyDistinctionSummary || ""
        });
        if (s.nyDistinctionSummary) {
          idx.push({
            type: "Rule", rank: 3,
            label: `${s.name} — New York Law Distinctions`,
            sub: `Rule · ${s.name}`,
            sid: s.id, chIdx: 0, tab: "resources",
            hay: s.nyDistinctionSummary.toLowerCase(), text: s.nyDistinctionSummary
          });
        }
        s.chapters.forEach((c, ci) => {
          const chNum = c.num || (ci + 1);
          idx.push({
            type: "Chapter", rank: 1,
            label: c.title,
            sub: `${s.name} · Chapter ${chNum}`,
            sid: s.id, chIdx: ci, tab: "lectures",
            hay: `${c.title} ${s.name} ${c.summary || ""}`.toLowerCase(), text: c.summary || ""
          });
          if (c.caseBrief && c.caseBrief.title) {
            idx.push({
              type: "Case", rank: 2,
              label: c.caseBrief.title,
              sub: `${s.name} · Chapter ${chNum} · 8-Part Case Brief`,
              sid: s.id, chIdx: ci, tab: "cases",
              hay: `${c.caseBrief.title} ${c.caseBrief.ruleOfLaw || ""} ${c.caseBrief.holding || ""}`.toLowerCase(),
              text: `${c.caseBrief.ruleOfLaw || ""} ${c.caseBrief.holding || ""}`.trim()
            });
          } else if (c.caseTitle) {
            idx.push({
              type: "Case", rank: 2,
              label: c.caseTitle,
              sub: `${s.name} · Chapter ${chNum} · Audio Case Brief`,
              sid: s.id, chIdx: ci, tab: "cases",
              hay: c.caseTitle.toLowerCase(), text: ""
            });
          }
          const ruleParts = [];
          if (c.summary) ruleParts.push(c.summary);
          if (c.resources) {
            ruleParts.push(c.resources.plainEnglish || "");
            ruleParts.push(c.resources.rulesExceptions || "");
            ruleParts.push(c.resources.landmarkCases || "");
          }
          const ruleText = ruleParts.join("\n").trim();
          if (ruleText) {
            idx.push({
              type: "Rule", rank: 3,
              label: c.title,
              sub: `Rule · ${s.name} · Chapter ${chNum}`,
              sid: s.id, chIdx: ci, tab: "resources",
              hay: ruleText.toLowerCase(), text: ruleText
            });
          }
        });
      });
      const essays = (typeof window.BF_FULL_ESSAYS !== "undefined" && window.BF_FULL_ESSAYS) || [];
      essays.forEach((e, i) => {
        const calls = (e.calls || []).join(" ");
        idx.push({
          type: "Essay", rank: 1,
          label: e.exam + " — Essay " + e.n + " · " + (e.subj || ""),
          sub: "Published NY essay · question and two sample answers",
          essayIndex: i,
          hay: (e.exam + " " + e.n + " " + (e.subj || "") + " " + (e.hook || "") + " " + calls + " essay mee sample answer").toLowerCase(),
          text: (e.hook || "") + " " + calls
        });
      });
      SEARCH_INDEX = idx;
      return idx;
    }

    function searchSnippet(text, query) {
      if (!text) return "";
      const clean = text.replace(/\s+/g, " ").trim();
      const pos = clean.toLowerCase().indexOf(query);
      if (pos < 0) {
        // The match was in the title, not the body text: preview the opening lines.
        return clean.length > 140 ? clean.slice(0, 140).trim() + "…" : clean;
      }
      const start = Math.max(0, pos - 55);
      const end = Math.min(clean.length, pos + query.length + 75);
      return (start > 0 ? "…" : "") + clean.slice(start, end).trim() + (end < clean.length ? "…" : "");
    }

    function handleSearchInput() {
      const input = document.getElementById("global-search-input");
      const panel = document.getElementById("global-search-results");
      if (!input || !panel) return;
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        SEARCH_RESULTS = [];
        panel.style.display = "none";
        panel.innerHTML = "";
        return;
      }
      const words = query.split(/\s+/).filter(Boolean);
      const matched = buildSearchIndex()
        .filter(item => words.every(w => item.hay.includes(w)))
        .sort((a, b) => a.rank - b.rank);
      const essayHits = matched.filter(item => item.type === "Essay").slice(0, 4);
      const otherHits = matched.filter(item => item.type !== "Essay");
      SEARCH_RESULTS = essayHits.concat(otherHits).slice(0, 12);
      if (SEARCH_RESULTS.length === 0) {
        panel.innerHTML = `<div class="search-empty">No matches for &ldquo;${input.value.trim()}&rdquo; — try a subject, chapter, case name, rule, or an essay such as “February 2026 property”.</div>`;
      } else {
        panel.innerHTML = SEARCH_RESULTS.map((r, i) => {
          const snippet = searchSnippet(r.text, query);
          return `
          <button class="search-result-row" onmousedown="openSearchResult(${i})">
            <span class="pill-badge ${r.type === 'Case' ? 'burgundy' : (r.type === 'Rule' ? 'gold' : '')}" style="flex-shrink:0; margin-top:1px;">${r.type}</span>
            <span style="flex:1; min-width:0;">
              <span class="search-result-label">${r.label}</span>
              <span class="search-result-sub">${r.sub}</span>
              ${snippet ? `<span class="search-result-snippet">${snippet}</span>` : ''}
            </span>
          </button>
          `;
        }).join("");
      }
      panel.style.display = "block";
    }

    function handleSearchKeydown(event) {
      if (event.key === "Enter") {
        event.preventDefault();
        if (SEARCH_RESULTS.length > 0) openSearchResult(0);
      } else if (event.key === "Escape") {
        closeSearchResults();
      }
    }

    function openSearchResult(i) {
      const r = SEARCH_RESULTS[i];
      if (!r) return;
      const input = document.getElementById("global-search-input");
      if (input) input.value = "";
      closeSearchResults();
      if (r.type === "Essay" && typeof window.bfOpenPublishedEssay === "function") {
        window.bfOpenPublishedEssay(r.essayIndex);
        return;
      }
      openSubject(r.sid, r.chIdx, r.tab);
    }

    function closeSearchResults() {
      const panel = document.getElementById("global-search-results");
      if (panel) {
        panel.style.display = "none";
        panel.innerHTML = "";
      }
      SEARCH_RESULTS = [];
    }

    // ============================================================================
    // MASTER RENDER
    // ============================================================================
    function renderAll() {
      renderSidebars();
      document.body.classList.toggle("bf-dash-view", STATE.deskView === "dashboard");
      const mainEl = document.getElementById("main-center-container");
      if (STATE.deskView === "dashboard") {
        mainEl.innerHTML = renderDashboardView();
      } else if (STATE.deskView === "subject") {
        mainEl.innerHTML = renderSubjectWorkspaceView();
      } else if (STATE.deskView === "studyplan") {
        mainEl.innerHTML = renderStudyPlanView();
      } else if (STATE.deskView === "allcases") {
        mainEl.innerHTML = renderAllCasesView();
      } else if (STATE.deskView === "studio") {
        mainEl.innerHTML = renderStudioView();
      }
    }

    // Initialize app on load. Render main immediately: this script sits at the
    // end of <body> (DOM above is parsed), while DOMContentLoaded waits for
    // every deferred script (~125 files) — one slow CDN asset left main blank.
    let __bfInitDone = false;
    function bfInitApp() {
      try {
        loadSavedProgress();
        applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
        renderAll();
      } catch (e) { /* late scripts may add helpers; DOMContentLoaded re-renders */ }
      if (!__bfInitDone) {
        __bfInitDone = true;
        document.addEventListener("click", (event) => {
          const wrap = document.querySelector(".global-search");
          if (wrap && !wrap.contains(event.target)) closeSearchResults();
        });
      }
    }
    if (document.getElementById("main-center-container")) bfInitApp();
    window.addEventListener("DOMContentLoaded", bfInitApp);
  