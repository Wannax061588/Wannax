/* BarForge YouTube audit repair — 2026-11-22 (additive only).
   Sources: fresh channel pulls of 2026-11-22 (~/workspace/
   owlorder_videos_audit.txt: 383 @OwlOrder videos;
   owlorder_casefiles_videos_audit.txt: 456 @OwlOrderCaseFiles
   videos; 839 total, +40 since the 2026-11-19 lists, 0 removed).

   THE AUDIT (full extraction, run 2026-11-22 for this repair):
   every YouTube ID in the app was extracted and diffed against
   both channel lists, in both directions.
   - App -> channel: 788 distinct IDs are used by chapters and
     briefs; ALL 788 exist on the two channels. No dead or
     mistyped lecture/audio link was found.
   - Channel -> app: 51 channel videos were not linked anywhere
     in the app: the 40 new uploads of Nov 20-22 (20 lectures,
     20 case audios) AND 11 older videos that earlier passes
     missed — 10 @OwlOrderCaseFiles audios (Caremark, First
     English, Dartmouth College, Bennett v. Jeffreys, NFIB v.
     Sebelius, Melendez-Diaz, Belle Terre, Bethlehem Steel,
     Trados, and a second Kenford episode) AND 1 older
     @OwlOrder lecture (Contracts Restatement Lecture 12,
     hQ_e9rqG9H8 — see the FOLLOW-UP FIX under LECTURES below).
   THIS FILE REPAIRS 50 OF THE 51: 49 in the Nov 22 repair,
   plus the Contracts lecture in the follow-up fix documented
   below (see RESIDUAL for the 1 deliberately not linked).

   LECTURES (21). Each lecture was matched BY SUBSTANCE: the
   chapter's doctrine was read first, and the lecture's own
   channel description was read to confirm what it teaches (the
   Nov 22 caption check again returned zero bytes, so matches
   stay 'unverified by transcript', as before). No main lecture
   is touched — every lecture is appended to extraVideos, which
   the Lectures tab renders as Additional Lecture buttons.
   Placements:
   - Family Law Additional 1 'Evolution of Family Law'
     (coverture -> married women's acts -> modern family) ->
     ch. 1, the survey chapter.
   - Family Law Additional 2 'Entering Marriage' (capacity,
     license, solemnization, strict vs substantial compliance)
     -> ch. 2 (marriage and premarital agreements).
   - Family Law Additional 3 'Anatomy of Annulment' and
     Additional 4 'Evolution of Divorce Law' (fault -> no-fault)
     -> ch. 6 (Divorce Grounds & Procedure: No-Fault, Annulment,
     Separation).
   - Family Law Additional 5 'Demystifying Child Custody'
     (best interests, UMDA factors, the dead presumptions) and
     Additional 7 'Parenting Time Law' -> ch. 10 (Custody Deep
     Dive: Best Interests, Joint Custody & Parenting Plans).
   - Family Law Additional 6 'Custody and Relocation'
     (modification moratorium, nexus test, relocation) ->
     ch. 5 (Modification of Support/Custody, Relocation,
     Adoption) — placed by its modification/relocation
     doctrine, NOT under the ch. 10 custody deep dive.
   - Family Law Additional 8 'Custody Jurisdiction' (PKPA,
     home state) -> ch. 4 (Child Custody (UCCJEA), Child
     Support (UIFSA) & Parentage).
   - Family Law Additional 9 'Child Support Lifecycle'
     (income, imputed income, the support timeline) -> ch. 9
     (Child Support Deep Dive).
   - Criminal Law Additional 3 'Anatomy of a Crime'
     (UpN19X3Ha6A: actus reus, voluntary act, omissions and
     the duty to act), Additional 4 'Criminal Culpability'
     (mens rea, mistake of fact, willful blindness),
     Additional 5 'Criminal Causation' (cause in fact,
     proximate cause, intervening causes), and Additional 13
     'Anatomy of a Crime' (JpGCESa3se0: a master-class map of
     ALL of criminal liability — elements, inchoate crimes,
     complicity, defenses) -> ch. 1 (Criminal Liability:
     Actus Reus, Mens Rea). The two same-titled videos are
     DIFFERENT lectures: No. 3 teaches the act requirement;
     No. 13 surveys the whole liability map. Their button
     titles below say so, so they are never confused.
   - Criminal Law Additional 6 'Homicide Law Explained'
     (Commonwealth v. Malone, depraved-heart murder, degrees)
     -> ch. 2 (Homicide).
   - Criminal Law Additional 7 'Law and Loopholes' (rape-law
     reform from resistance/spousal immunity to affirmative
     consent; the larceny loophole closed by embezzlement and
     false pretenses and the MPC theft consolidation) ->
     ch. 20 (Theft Offenses: Larceny, Embezzlement, False
     Pretenses) — its theft half is ch. 20's exact doctrine,
     and no chapter teaches sexual-assault doctrine as its
     own subject.
   - Criminal Law Additional 8 'Unfinished Crimes'
     (solicitation, attempt, merger) and Additional 9
     'Decoding Group Crime' (conspiracy, Pinkerton,
     accomplice liability) -> ch. 3 (Inchoate Crimes &
     Accomplice Liability).
   - Criminal Law Additional 10 'Decoding Defenses'
     (presumptions and inferences, affirmative vs
     failure-of-proof defenses) -> ch. 6 (Defenses I).
   - Criminal Law Additional 11 'Crimes of Emergency'
     (duress, necessity, choice of evils) and Additional 12
     'Defenses of the Mind' (competency, insanity, M'Naghten
     vs MPC) -> ch. 7 (Defenses II: Necessity, Duress,
     Intoxication, Insanity & Diminished Capacity).

   FOLLOW-UP FIX (Nov 22, after this file's own final probe
   found one more residual the first version of this page did
   not disclose — the 51st video above):
   - Contracts Restatement Lecture 12 'Joint and Several
     Promisors' (hQ_e9rqG9H8) -> Contracts ch. 12 (Third-Party
     Beneficiaries, Assignment & Delegation), appended to
     extraVideos in LECTURE_EXTRAS below as the 21st repaired
     lecture. Placement BY SUBSTANCE: the lecture's own
     channel description says it teaches joint and several
     promisors under Restatement Chapter 13 — 'when several
     people promise the same performance, who owes what': the
     presumption of a joint duty, the words of severance that
     create several or joint and several duties, joining all
     joint promisors when suing, and the modern rules on
     judgments and survivorship under Sections 291, 292 and
     296. That is the Restatement's multiple-promisors unit
     (Sections 289-297), which sits in the same
     multiple-parties block as the doctrines ch. 12 teaches —
     third-party beneficiaries (Sections 302+) and assignment
     and delegation (Sections 317+): the one chapter whose
     whole subject is who is bound on a promise and who may
     enforce it, beyond a single promisor-promisee pair.
     Ch. 12's Additional Lectures already carry the two
     neighbouring Restatement lectures of that block
     (Lecture 13, Third-Party Beneficiaries; Lecture 14,
     Assignment and Delegation); Lecture 12 is their missing
     first part. No other chapter teaches multi-promisor
     duties — ch. 18's materials reach joint obligors only
     through the discharge sub-point of releases (GOL 15-108),
     which is not this lecture's doctrine. History, stated
     plainly: video-links.js had this lecture on ch. 12, and
     the Nov 13 substance rematch (contracts-rematch.js)
     removed it from ch. 12 — 'joint-and-several promisors is
     not the beneficiaries / assignment doctrine' — without
     re-homing it anywhere, which is how it came to be
     unlinked. The doctrines ARE distinct; they are also the
     Restatement's contiguous multiple-parties doctrines, and
     ch. 12 is their only home in this app's chapter map.
     Because contracts-rematch.js loads before this file and
     strips the video from ch. 12, the link is (re)applied
     here, after the rematch. No main lecture is touched.

   CASE AUDIO (29 of 30 repaired here).
   - 11 audios belong to cases whose briefs already exist in
     the collection; only the audio link (audioId/audioTitle)
     is set, and only where the brief had none: Webb v.
     McGowin, United States v. Inadi, In re Caremark, First
     English, Dartmouth College, Bennett v. Jeffreys, NFIB v.
     Sebelius, Melendez-Diaz, Belle Terre, Bethlehem Steel,
     In re Trados. Chapter case briefs naming the same cases
     are linked the same way (CHAPTER_CASE_AUDIO below).
   - 18 audios belong to cases with no brief in the app. A
     full 8-part Erie-format brief (Facts, Procedural History,
     Issue, Holding, Reasoning, Rule of Law, Disposition,
     Significance) was built for each from the reported
     opinion, in Bluebook citation form, carrying its Case
     Files audio: White v. Brown; Western Union Telegraph Co.
     v. Hill; Western Land Co. v. Truskolaski; Weisgram v.
     Marley Co.; Washington v. Texas; United States v.
     Miller; United States v. McGowan, 478 F.3d 800 (7th Cir.
     2007) (the relevant-conduct case — Alfred McGowan);
     United States v. Marcus; United States v. MacDonald;
     United States v. Laster; United States v. Jackson;
     United States v. Iron Shell; United States v. Hynes;
     United States v. Hemphill, 748 F.3d 666 (5th Cir. 2014)
     (the Rule 11 case — NOT Hemphill v. New York, 595 U.S.
     140, a different case); United States v. Hasting;
     United States v. Hassan; United States v. Haddad, 10
     F.3d 1252 (7th Cir. 1993) (the TEC-9/waterbed case —
     rule of completeness); United States v.
     Gonzales-Benitez, 537 F.2d 1051 (9th Cir. 1976).

   BRIEF-COUNT RECONCILIATION (the 834 vs 875 flag from the
   seventh-500 build): both numbers were real. The base
   collection (case-briefs.js + the subject brief files) holds
   834 briefs; channel-refresh.js (Nov 19) pushes 41 more, for
   875 live. Any count taken without the refresh file loaded
   reads 834; the app's own counters read CASE_BRIEFS live and
   show 875. Nothing was missing. This repair adds 18 briefs:
   the collection now holds 893.

   RESIDUAL (1 of 51, deliberately NOT linked):
   Hgtb1D3yszA 'Kenford Case: When Does Assumption of Risk Bar
   Recovery?' — its own channel description shows it is a
   generic assumption-of-risk explainer, not a brief of
   Kenford Co. v. County of Erie (a consequential-damages
   case that has nothing to do with assumption of risk).
   Kenford's brief and its Contracts ch. 11 chapter case
   already carry the case's real episode (cudghkaOSfQ).
   Linking this audio to the Kenford brief would misfile it,
   so it stays unlinked and is reported here and in the
   in-app audit view rather than force-matched by title.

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
  function normName(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  /* ================= NEW LECTURES -> ADDITIONAL LECTURES ================= */
  var LECTURE_EXTRAS = {
    "contracts": {
      "12": [
        { id: "hQ_e9rqG9H8", title: "Joint and Several Promisors (@OwlOrder)" }
      ]
    },
    "family": {
      "1": [
        { id: "uH5R5qcC9Sg", title: "Evolution of Family Law (@OwlOrder)" }
      ],
      "2": [
        { id: "wodPzud749o", title: "Entering Marriage (@OwlOrder)" }
      ],
      "4": [
        { id: "RfyYMl4oJrs", title: "Custody Jurisdiction (@OwlOrder)" }
      ],
      "5": [
        { id: "HD3jKq8d7iY", title: "Custody and Relocation (@OwlOrder)" }
      ],
      "6": [
        { id: "mSwjxOWWLgk", title: "Anatomy of Annulment (@OwlOrder)" },
        { id: "AqBpaVK7Bzc", title: "Evolution of Divorce Law (@OwlOrder)" }
      ],
      "9": [
        { id: "9dStNuqq2-8", title: "Child Support Lifecycle (@OwlOrder)" }
      ],
      "10": [
        { id: "6T42qV1bBf8", title: "Demystifying Child Custody (@OwlOrder)" },
        { id: "8gWuD89Z1Ws", title: "Parenting Time Law (@OwlOrder)" }
      ]
    },
    "crim": {
      "1": [
        { id: "UpN19X3Ha6A", title: "Anatomy of a Crime: Actus Reus & Omissions (@OwlOrder)" },
        { id: "4Wtvu-zv3nk", title: "Criminal Culpability (@OwlOrder)" },
        { id: "jZRF7XzbR7Q", title: "Criminal Causation (@OwlOrder)" },
        { id: "JpGCESa3se0", title: "Anatomy of a Crime: The Full Map of Liability (@OwlOrder)" }
      ],
      "2": [
        { id: "QW9BvJdSpMw", title: "Homicide Law Explained (@OwlOrder)" }
      ],
      "3": [
        { id: "uBBllTCIPxQ", title: "Unfinished Crimes (@OwlOrder)" },
        { id: "hMMIxBgpMeY", title: "Decoding Group Crime (@OwlOrder)" }
      ],
      "6": [
        { id: "XGhgyarxPVM", title: "Decoding Defenses (@OwlOrder)" }
      ],
      "7": [
        { id: "H31BrHbojZM", title: "Crimes of Emergency (@OwlOrder)" },
        { id: "ehsYhoehNIE", title: "Defenses of the Mind (@OwlOrder)" }
      ],
      "20": [
        { id: "-mBuj1nEsR4", title: "Law and Loopholes (@OwlOrder)" }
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
      "name": "White v. Brown",
      "cite": "559 S.W.2d 938 (Tenn. 1977)",
      "subject": "Real Property",
      "audioId": "7waT-3Czyyk",
      "audioTitle": "White v. Brown: Fee Simple or Life Estate",
      "ph": "Jessie Lide died leaving a holographic will; the Chancellor construed it to pass only a life estate to Evelyn White, with the remainder going to Lide's heirs at law, and the Tennessee Court of Appeals affirmed. White appealed to the Supreme Court of Tennessee.",
      "facts": "Lide's handwritten will read, in full: 'I wish Evelyn White to have my home to live in and not to be sold,' and later, 'My house is not to be sold.' White — Lide's niece by marriage — had lived with Lide as one family for some twenty-five years and cared for her until her death at 88. Lide's heirs at law (nieces and nephews) argued the words gave White only a life estate, leaving the remainder to them by intestacy.",
      "issue": "Did the will convey a fee simple to Evelyn White, or only a life estate?",
      "holding": "A fee simple. The will did not clearly express an intent to pass only a life estate, so the statutory presumption in favor of a fee simple controlled; the words 'not to be sold' were a void restraint on alienation, not a limitation cutting the estate down to a life estate.",
      "reasoning": "A testator's intent is gathered from the whole instrument read in light of surrounding circumstances. Tennessee's statute (Tenn. Code Ann. §§ 64-101, 64-501) reversed the old common-law presumption: a conveyance now passes a fee simple unless a lesser estate is clearly expressed. Nothing in the will spoke of White's lifetime or created a remainder; 'to live in' stated the testatrix's purpose for the gift, and a total prohibition on selling a fee simple is repugnant to the estate granted and void.",
      "rule": "An ambiguous will is construed to pass a fee simple unless the intent to pass a lesser estate is clearly expressed; a direction that the property 'not be sold' is a void restraint on alienation and does not reduce a fee simple to a life estate.",
      "disp": "Reversed (fee simple absolute in Evelyn White).",
      "sig": "The standard estates case on the fee-simple presumption and on restraints on alienation in will construction."
    },
    {
      "name": "Western Union Telegraph Co. v. Hill",
      "cite": "236 Ala. 139, 180 So. 711 (1936)",
      "subject": "Torts",
      "audioId": "RrHRUblpou8",
      "audioTitle": "Western Union Telegraph Co. v. Hill: Assault",
      "ph": "Mrs. Hill sued Western Union for an assault by Sapp, the clerk on duty at its Huntsville office; a jury found for Hill, and Western Union appealed to the Supreme Court of Alabama.",
      "facts": "Hill brought an electric clock to the Western Union office for repair. Sapp, the manager on duty, told her to 'come behind the counter and let me love and pet you,' and reached across the four-foot counter toward her breast, his hand coming within a few inches of her body. She stepped back and left. Sapp never touched her.",
      "issue": "(1) Can there be an assault without any touching? (2) Is the employer liable for the clerk's act?",
      "holding": "(1) Yes — assault turns on apparent present ability, and Sapp's reach across the counter, close enough to force Hill to retreat, supplied it. (2) No — Western Union is not liable: Sapp had stepped aside from his employment for a purely personal purpose, so his act was outside the scope of employment.",
      "reasoning": "Apparent ability, judged from the victim's position, is what creates the apprehension the tort protects; actual ability to complete the touching is unnecessary. On liability, respondeat superior reaches only acts done in furtherance of the employer's business; a clerk who abandons his duties to make a personal advance is on a frolic of his own, and the chain of vicarious liability breaks.",
      "rule": "Assault requires intent to cause a harmful or offensive contact (or the apprehension of one) plus the victim's reasonable apprehension of imminent contact, measured by the actor's apparent ability. An employer is not vicariously liable for an employee's purely personal act outside the scope of employment.",
      "disp": "Reversed as to Western Union (the company was entitled to judgment; the assault was Sapp's alone).",
      "sig": "A staple of the torts canon twice over: apparent ability for assault, and the stepping-aside limit on scope of employment."
    },
    {
      "name": "Western Land Co. v. Truskolaski",
      "cite": "88 Nev. 200, 495 P.2d 624 (1972)",
      "subject": "Real Property",
      "audioId": "KRGHeBkKMB0",
      "audioTitle": "Western Land Co. v. Truskolaski: Changed Conditions",
      "ph": "Western Land Co., the original developer, sued for a declaratory judgment that the single-family restrictions on its retained parcel were no longer enforceable because conditions had changed; the trial court upheld the restrictions, and Western Land appealed to the Supreme Court of Nevada.",
      "facts": "In 1941 Western Land subdivided some 40 acres outside Reno and sold lots under a uniform scheme restricting use to single-family residences, keeping one parcel for itself. Thirty years later a four-lane highway ran past the tract and commercial development had grown up around it. Western Land wanted to build a shopping center on its retained parcel and argued the restriction's purpose had been destroyed.",
      "issue": "Had conditions changed so radically that the residential restrictive covenant could no longer accomplish its purpose?",
      "holding": "No. The covenant remained enforceable. Inside the subdivision the residential character was intact and the restriction still substantially served its purpose of protecting the lot owners; change outside the tract did not thwart it.",
      "reasoning": "Under the changed-conditions doctrine, equity withholds enforcement only when the change is so radical that the covenant's essential purpose is defeated. The court looked at the neighborhood the covenant actually protects: the homes remained homes, the interior was still quiet and residential, and the hardship came from the developer's own desire to break the scheme it had created and sold.",
      "rule": "Changed conditions defeat a restrictive covenant only when the change is so radical that the restriction can no longer accomplish its original purpose; growth and traffic outside a subdivision whose internal residential character survives are not enough.",
      "disp": "Affirmed (restrictions enforceable; the shopping center was barred).",
      "sig": "A leading changed-conditions case — the doctrine's high bar, applied against the original developer itself."
    },
    {
      "name": "Weisgram v. Marley Co.",
      "cite": "528 U.S. 440 (2000)",
      "subject": "Civil Procedure",
      "audioId": "AvLzQJRUFTo",
      "audioTitle": "Weisgram v. Marley Co.: Junk Science",
      "ph": "A jury returned a verdict against Marley Co. in a fire-death products case; the Eighth Circuit held the plaintiffs' expert testimony inadmissible and directed judgment for Marley; the Supreme Court granted certiorari on the appellate court's authority to enter judgment rather than order a new trial.",
      "facts": "Bonnie Weisgram died in a December 1993 fire in her North Dakota home. Her estate sued Marley, maker of the electric baseboard heater in the room, and proved defect and causation entirely through three expert witnesses. Marley challenged the experts under Daubert throughout the case. The Eighth Circuit found the testimony speculative and inadmissible, leaving no competent evidence of defect.",
      "issue": "When an appellate court holds the evidence supporting a verdict inadmissible, may it direct entry of judgment as a matter of law for the defendant instead of remanding for a new trial?",
      "holding": "Yes. Federal Rule of Civil Procedure 50 permits the court of appeals to direct judgment as a matter of law. The Weisgrams had fair notice from the outset that their expert proof was contested and a full opportunity to meet their burden of proof, so a new trial was not required.",
      "reasoning": "Since Baltimore & Carolina Line v. Redman (1935), appellate courts may order judgment notwithstanding the verdict when the proof is insufficient. A party that stakes its case on evidence it knows is under a Daubert challenge cannot demand a second chance to build a different record; evidentiary insufficiency after proper exclusion is a failure of proof like any other under Rule 50.",
      "rule": "If excluding inadmissible evidence leaves a verdict without legally sufficient support, the appellate court may direct judgment as a matter of law under Rule 50 rather than order a new trial, where the losing party had a fair opportunity to present admissible proof.",
      "disp": "Affirmed (judgment for Marley Co.).",
      "sig": "The bridge between Daubert gatekeeping and Rule 50: junk-science experts do not just lose their testimony — they can lose the case outright."
    },
    {
      "name": "Washington v. Texas",
      "cite": "388 U.S. 14 (1967)",
      "subject": "Criminal Law",
      "audioId": "3y9tVsAit9Q",
      "audioTitle": "Washington v. Texas: Compulsory Process",
      "ph": "Jackie Washington was convicted of murder in Texas after the trial court barred his chief witness from testifying; the Texas Court of Criminal Appeals affirmed, and the U.S. Supreme Court reversed.",
      "facts": "Washington maintained that Charles Fuller — already convicted for the same killing — was the one who fired the fatal shot. Texas statutes provided that persons charged or convicted as coparticipants in a crime could testify for the State but could not testify for one another. Relying on that rule, the trial court refused to let Fuller testify for the defense.",
      "issue": "Does the Sixth Amendment's Compulsory Process Clause, applied to the states by the Fourteenth Amendment, forbid a state rule that categorically disqualifies coparticipants from testifying for the defense?",
      "holding": "Yes. The right to present the defendant's version of the facts through witnesses of his own choosing is fundamental. Texas's blanket disqualification was arbitrary: the State trusted coparticipant testimony when it served the prosecution, and the fear of perjury cannot justify silencing a whole class of defense witnesses — credibility is for the jury.",
      "reasoning": "Compulsory process is 'in plain terms the right to present a defense,' as fundamental as confrontation and the assistance of counsel, and so obligatory on the states. A rule that assumes an entire category of witnesses is unworthy of belief, while letting the State use the same witnesses, denies the defendant the means of establishing his innocence that the Sixth Amendment guarantees.",
      "rule": "The Sixth Amendment right to compulsory process — to obtain witnesses in the defendant's favor — applies to the states and invalidates arbitrary state rules disqualifying whole categories of competent defense witnesses.",
      "disp": "Reversed (conviction overturned).",
      "sig": "The case that incorporated the Compulsory Process Clause and constitutionalized the right to present a defense."
    },
    {
      "name": "United States v. Miller",
      "cite": "307 U.S. 174 (1939)",
      "subject": "Constitutional Law",
      "audioId": "ICcUw_xB_6Y",
      "audioTitle": "United States v. Miller: The Second Amendment",
      "ph": "Miller and Layton were indicted under the National Firearms Act for transporting an unregistered sawed-off shotgun in interstate commerce; the district court sustained a demurrer and quashed the indictment on Second Amendment grounds, and the United States appealed directly to the Supreme Court. The defendants filed no brief and made no argument.",
      "facts": "The indictment charged that the two men transported a double-barrel 12-gauge shotgun with barrels shorter than eighteen inches from Oklahoma to Arkansas without having registered it or paid the tax the National Firearms Act required. No evidence was offered about the weapon's character, use, or relationship to any militia.",
      "issue": "Does applying the National Firearms Act to a sawed-off shotgun violate the Second Amendment?",
      "holding": "No violation was shown. In the absence of any evidence that possession of a short-barreled shotgun 'has some reasonable relationship to the preservation or efficiency of a well regulated militia,' the Second Amendment does not guarantee the right to keep and bear such a weapon.",
      "reasoning": "The Amendment's declared purpose — the security of a free state through a well-regulated militia — frames the right it protects. Historically the militia consisted of men expected to appear bearing arms supplied by themselves and of the kind in common use at the time. A sawed-off shotgun was not shown to be ordinary military equipment or a weapon useful to the common defense, so the indictment could stand.",
      "rule": "Under Miller, the Second Amendment protects weapons bearing a reasonable relationship to a well-regulated militia — arms in common use — and on an empty record it does not protect a sawed-off shotgun.",
      "disp": "Reversed (indictment reinstated).",
      "sig": "The Supreme Court's only Second Amendment framework for nearly seventy years, until District of Columbia v. Heller (2008) recast it."
    },
    {
      "name": "United States v. McGowan",
      "cite": "478 F.3d 800 (7th Cir. 2007)",
      "subject": "Criminal Law",
      "audioId": "yjX611LBvhQ",
      "audioTitle": "United States v. McGowan: Relevant Conduct",
      "ph": "Alfred McGowan was convicted of two cocaine distributions; at sentencing the district court counted, as relevant conduct, hundreds of grams he had bought from a drug ring, which raised his guideline range roughly fourfold. The Seventh Circuit vacated the sentence.",
      "facts": "An informant's two controlled buys (about 12 grams of cocaine) supported McGowan's distribution convictions. The presentence report also attributed to him nearly 500 grams he had purchased over an earlier period from a conspiracy's supplier. A separate conspiracy charge against him had failed — the district court found only a buyer-seller relationship — yet the purchases were still counted, lifting his range from roughly 27–33 months to 110–137 months.",
      "issue": "May drugs a defendant merely bought from a conspiracy — without being a member of it — be counted as relevant conduct for his later distribution convictions under U.S.S.G. § 1B1.3?",
      "holding": "No. Relevant conduct under § 1B1.3(a)(2) must be part of the same course of conduct or a common scheme or plan as the offense of conviction. McGowan's purchases were a distinct course of dealing — separated in time, parties, and circumstance from the two sales of conviction — and a buyer-seller relationship alone does not merge them.",
      "reasoning": "The same-course-of-conduct test weighs similarity, regularity, and temporal proximity. The purchases had ended months before the controlled buys and were not steps toward them; treating every customer's buying history with a supplier as relevant conduct to every later sale would let uncharged, unproved dealing swamp the offense of conviction.",
      "rule": "Relevant conduct is limited to acts forming part of the same course of conduct or common scheme or plan as the offense of conviction; a mere buyer-seller relationship with a conspiracy does not make the quantities the buyer purchased into his relevant conduct.",
      "disp": "Sentence vacated; remanded for resentencing.",
      "sig": "The Seventh Circuit's leading limit on relevant-conduct inflation at sentencing — the case students cite when the PSR reaches beyond the counts of conviction."
    },
    {
      "name": "United States v. Marcus",
      "cite": "560 U.S. 258 (2010)",
      "subject": "Criminal Law",
      "audioId": "Ygdt8pdD9tk",
      "audioTitle": "United States v. Marcus: Plain Error",
      "ph": "Glenn Marcus was convicted of forced labor and sex trafficking; the Second Circuit rejected his unpreserved ex post facto challenge under its own plain-error approach, and the Supreme Court granted certiorari to correct the standard.",
      "facts": "Marcus's trafficking and forced-labor conduct ran from 1999 to 2001. He was prosecuted under the Trafficking Victims Protection Act — a statute enacted in October 2000, midway through the charged conduct — and never objected at trial that applying the Act to his pre-enactment conduct violated the Ex Post Facto Clause. The Second Circuit denied plain-error relief, reasoning in part that the jury could have based its verdict on post-enactment conduct.",
      "issue": "What must a defendant show to win plain-error relief for an unpreserved ex post facto error, and did the Second Circuit demand too much?",
      "holding": "The Second Circuit's standard was too demanding. Under Federal Rule of Criminal Procedure 52(b), the effect-on-substantial-rights prong asks whether there is a reasonable probability that the error affected the outcome; a court may not deny relief simply because the jury could have convicted on properly chargeable conduct, if there is a reasonable probability the verdict in fact rested on conduct the statute did not yet reach.",
      "reasoning": "Plain error requires (1) error, (2) that is plain, (3) that affects substantial rights, and (4) that seriously affects the fairness or integrity of judicial proceedings. The third prong is a probability inquiry, not a certainty inquiry: where a general verdict may rest on pre-enactment conduct, the reasonable-probability standard — the same one used in the Court's other prejudice contexts — governs.",
      "rule": "On plain-error review, an unpreserved ex post facto error satisfies the substantial-rights prong if there is a reasonable probability it affected the outcome of the proceedings; appellate courts may not impose a stricter standard.",
      "disp": "Vacated and remanded.",
      "sig": "The Supreme Court's calibration of plain error — reasonable probability, not near-certainty — for unpreserved constitutional timing errors."
    },
    {
      "name": "United States v. MacDonald",
      "cite": "435 U.S. 850 (1978)",
      "subject": "Criminal Law",
      "audioId": "3IDqF7vjF7Q",
      "audioTitle": "United States v. MacDonald: Speedy Trial Appeals",
      "ph": "Jeffrey MacDonald moved before trial to dismiss his indictment on speedy-trial grounds; the district court denied the motion, the Fourth Circuit entertained an interlocutory appeal, and the Supreme Court held the court of appeals had no jurisdiction to hear it.",
      "facts": "MacDonald's wife and two young daughters were murdered at Fort Bragg in February 1970. The Army charged and then cleared him; a federal grand jury did not indict him until January 1975. He moved to dismiss for violation of his Sixth Amendment speedy trial right and, when the district court denied the motion, appealed immediately rather than awaiting trial.",
      "issue": "Is the denial of a pretrial motion to dismiss on speedy-trial grounds immediately appealable under the collateral-order doctrine?",
      "holding": "No. A speedy-trial claim, unlike a double-jeopardy claim, is not a right not to be tried at all; it can be fully vindicated on appeal after final judgment. The order denying dismissal is therefore not an appealable collateral order under Cohen v. Beneficial Industrial Loan Corp.",
      "reasoning": "The collateral-order doctrine is a narrow exception to the final-judgment rule. Abney v. United States allowed immediate appeal of double-jeopardy denials because that right is lost if the trial goes forward at all. The speedy-trial right protects different interests — against delay's oppressive effects — and interlocutory appeals in its name would themselves manufacture the delay the Clause condemns.",
      "rule": "Denial of a motion to dismiss on speedy-trial grounds is not immediately appealable; review must await final judgment, unlike the denial of a double-jeopardy claim.",
      "disp": "Vacated and remanded with instructions to dismiss the appeal.",
      "sig": "The boundary of Abney: double jeopardy appeals now; speedy trial appeals after the verdict."
    }
  ];
  NEW_BRIEFS.push(
    {
      "name": "United States v. Laster",
      "cite": "258 F.3d 525 (6th Cir. 2001)",
      "subject": "Evidence",
      "audioId": "zWNOpnoeryk",
      "audioTitle": "United States v. Laster: The Dead Man's Invoices",
      "ph": "James Laster and Jerry Lear were convicted of methamphetamine conspiracy and attempt offenses; they appealed to the Sixth Circuit, challenging the admission of the chemical-purchase invoices that tied them to the drug lab, and their sentences.",
      "facts": "Working for a testing company, Laster used his employer's name without permission to order hydriodic acid — a methamphetamine ingredient — from Wilson Oil Company. At trial the government proved the purchases through Wilson Oil's invoices, sponsored by a drug-task-force detective. The detective had never worked at Wilson Oil and knew almost nothing about its record-keeping; the company's owner had died before trial, so no custodian could vouch for the records. The district court admitted them under Rule 803(6) or, alternatively, Rule 807.",
      "issue": "Were the invoices admissible — under the business-records exception, Rule 803(6), or under the residual exception, Rule 807?",
      "holding": "Not under Rule 803(6): the foundation failed because the sponsoring witness was not familiar with Wilson Oil's record-keeping system. But the district court did not err in admitting the records under the residual exception — they carried equivalent circumstantial guarantees of trustworthiness and were material and more probative than other reasonably available evidence. Convictions and sentences affirmed (Moore, J., dissenting on the residual-exception ruling).",
      "reasoning": "Rule 803(6) requires a custodian or other qualified witness familiar with how the records are made and kept; an outside agent's testimony cannot supply that familiarity. Rule 807 is a separate gate, not a dead end: a statement that nearly fits an enumerated exception is not for that reason 'specifically covered' by it, and where nothing suggests the records are unreliable, the residual exception's conditions — trustworthiness, materiality, superior probativeness, and the interests of justice — were met.",
      "rule": "A business-records foundation must be laid by a witness familiar with the record-keeping system; records that fail Rule 803(6) may still be admitted under Rule 807's residual exception if they bear equivalent guarantees of trustworthiness and satisfy its materiality and probativeness conditions.",
      "disp": "Affirmed.",
      "sig": "The near-miss case for hearsay: failing Rule 803(6) does not bar Rule 807. The 'dead man' of the episode's title is Wilson Oil's owner, whose death left no one to lay the foundation."
    },
    {
      "name": "United States v. Jackson",
      "cite": "390 U.S. 570 (1968)",
      "subject": "Criminal Law",
      "audioId": "Di2NXS4Dcb4",
      "audioTitle": "United States v. Jackson: Trial by Jury or Death",
      "ph": "Jackson was indicted under the Federal Kidnapping Act and moved to dismiss, attacking the Act's death-penalty provision; the district court dismissed the indictment, and the United States appealed to the Supreme Court.",
      "facts": "The Federal Kidnapping Act, 18 U.S.C. § 1201(a), authorized a death sentence only 'if the verdict of the jury shall so recommend.' The practical result: a defendant who pleaded guilty or waived a jury could not be executed, while a defendant who insisted on a jury trial faced death if the jury recommended it.",
      "issue": "Does a scheme that reserves the death penalty for defendants who demand a jury trial unconstitutionally burden the Sixth Amendment right to a jury trial and the right to plead not guilty?",
      "holding": "Yes. The death-penalty provision is unconstitutional because it needlessly chills the exercise of the jury-trial right — it puts a price, possible execution, on insisting on a jury. The provision is severable, however, so the rest of the Kidnapping Act stands and the indictment could proceed without the death clause.",
      "reasoning": "Congress's aim — entrusting capital punishment to juries — was legitimate, but it could be achieved without penalizing the choice of a jury. A penalty structure whose only function and effect is to discourage defendants from exercising a constitutional right cannot stand, any more than a tax on demanding a jury could.",
      "rule": "A statute that materially increases the penalty risk solely for defendants who exercise the right to a jury trial unconstitutionally burdens that right; the offending penalty provision may be severed from the rest of the statute.",
      "disp": "Death-penalty provision held unconstitutional and severed; dismissal of the indictment reversed and the case remanded.",
      "sig": "The foundational 'price tag on a constitutional right' case — the ancestor of every later rule against penalizing the exercise of trial rights."
    },
    {
      "name": "United States v. Iron Shell",
      "cite": "633 F.2d 77 (8th Cir. 1980)",
      "subject": "Evidence",
      "audioId": "FX1aEOKlXH0",
      "audioTitle": "United States v. Iron Shell: Hearsay and Trauma",
      "ph": "John Louis Iron Shell was convicted of assault with intent to commit rape on the Rosebud Indian Reservation; he appealed to the Eighth Circuit, challenging the admission of the young victim's out-of-court statements.",
      "facts": "Roughly an hour after the assault, a tribal police officer questioned Lucy, the nine-year-old victim, while she was still frightened and upset; she described the attack. A physician who examined her also testified to her account of what had happened. The statements were admitted under Rule 803(2) (excited utterance) and Rule 803(4) (statements for medical diagnosis or treatment).",
      "issue": "Were the child's statements properly admitted under the excited-utterance and medical-statement exceptions to the hearsay rule?",
      "holding": "Yes. The trial court did not abuse its discretion. For Rule 803(2), the lapse of time between the event and the statement is a factor, not a bar; the child's age, her physical and mental condition, and the trauma of the event supported the finding that she was still under the stress of excitement, so her statements were spontaneous rather than reflective. The statements to the examining physician fit Rule 803(4). In any event, the evidence was at most cumulative, so any error was harmless.",
      "reasoning": "An excited utterance must appear to be the product of stress, not reflection; courts weigh the time lapse, whether the statement answered an inquiry, the declarant's age and condition, the character of the event, and the statement's subject matter. Statements made for medical diagnosis or treatment — including how an injury came about, insofar as pertinent to treatment — carry their own guarantee of candor.",
      "rule": "Under Rule 803(2) there is no fixed time limit: admissibility turns on continuing stress and spontaneity, weighed with the declarant's age and condition; statements pertinent to medical diagnosis or treatment are admissible under Rule 803(4).",
      "disp": "Affirmed.",
      "sig": "The Eighth Circuit's factor test for excited utterances — the citation courts reach for when a traumatized child's words come in well after the event."
    },
    {
      "name": "United States v. Hynes",
      "cite": "467 F.3d 951 (6th Cir. 2006)",
      "subject": "Criminal Law",
      "audioId": "QAuI_3lUnaI",
      "audioTitle": "United States v. Hynes: The Detroit Cocaine Heist",
      "ph": "Donald Hynes, a Detroit police officer, was convicted on six counts arising from the theft of seized cocaine from his department's property room; he appealed to the Sixth Circuit, attacking the trial judge's conduct, the fit between proof and indictment, and the sufficiency of the evidence.",
      "facts": "Hynes worked in the Detroit Police Department's Evidence and Property Room, where large quantities of seized cocaine were stored. An audit discovered 101 kilograms of cocaine and some 10,000 other evidence items missing. Hynes had altered property-room records to conceal the thefts; his spending far exceeded his salary, with about $129,910 in unexplained cash deposits. Cooperating witnesses testified that he helped remove the cocaine and sell it for profit.",
      "issue": "Did the district judge's remarks and interventions deprive Hynes of a fair trial, did the government's proof constructively amend the indictment, and was the evidence sufficient to convict?",
      "holding": "No reversible error. The judge's comments, read in context and with the jury instructions, did not exhibit the bias or partiality a fair-trial claim requires. The proof stayed within the indictment's charges — at most a permissible variance, not a constructive amendment. And the evidence, viewed in the light most favorable to the verdict, amply supported the convictions. The ineffective-assistance claim was left for collateral review.",
      "reasoning": "Judicial-conduct claims are assessed on the whole record, not isolated remarks; variance doctrine asks whether the indictment still fairly informed the defendant of the charges and protects him against a second prosecution; sufficiency review asks whether any rational juror could find the elements proved.",
      "rule": "A fair-trial claim based on judicial conduct requires a showing, on the full record, of bias or intervention that made the trial unfair; proof that remains within the indictment's core charges is a permissible variance, not a constructive amendment.",
      "disp": "Affirmed.",
      "sig": "A full-dress Sixth Circuit treatment of judicial-conduct, variance, and sufficiency challenges in a public-corruption drug case."
    },
    {
      "name": "United States v. Hemphill",
      "cite": "748 F.3d 666 (5th Cir. 2014)",
      "subject": "Criminal Law",
      "audioId": "g4hvVwhqxNc",
      "audioTitle": "United States v. Hemphill: When the Judge Pushes a Plea",
      "ph": "Emmanuel Hemphill pleaded guilty to crack-cocaine conspiracy and possession charges and was sentenced in line with his plea agreement; he appealed, arguing the district judge had improperly taken part in the plea negotiations. The Fifth Circuit agreed and vacated the conviction.",
      "facts": "Before trial, the district judge addressed Hemphill personally and at length about whether to plead. The judge compared Hemphill's position to another defendant who had rejected a five-year plea offer and faced twenty years, walked through the strength of the evidence and the sentencing guidelines, and pressed the advantages of accepting a deal. Days later, Hemphill pleaded guilty.",
      "issue": "Did the district court's comments violate Federal Rule of Criminal Procedure 11(c)(1), which forbids the court to participate in plea discussions — and was any violation harmless?",
      "holding": "Yes, and it was not harmless on this record. The judge's remarks went far beyond explaining the process: comparing other defendants' outcomes, evaluating the evidence, and steering Hemphill toward a plea made the court a participant in the negotiations. The conviction was vacated and the case remanded for further proceedings before a different district judge.",
      "reasoning": "Rule 11(c)(1) states a bright-line, prophylactic rule. Judicial participation risks coercing the defendant, compromises the judge's apparent impartiality, and taints the voluntariness of the plea itself. Comments that predict outcomes, weigh the proof, or commend a preferred course cross the line even when the judge means well; reassignment on remand protects both the defendant and the court's neutrality.",
      "rule": "A district court must not participate in plea negotiations, Fed. R. Crim. P. 11(c)(1); judicial comments that compare plea outcomes, assess the evidence, or steer the defendant toward pleading require vacatur unless the government proves the error harmless.",
      "disp": "Vacated and remanded (for proceedings before a different district judge).",
      "sig": "The Fifth Circuit's leading Rule 11(c)(1) case — the bright line between informing a defendant and selling him a plea. (Not to be confused with Hemphill v. New York, 595 U.S. 140 (2022), a Confrontation Clause case.)"
    },
    {
      "name": "United States v. Hasting",
      "cite": "461 U.S. 499 (1983)",
      "subject": "Criminal Law",
      "audioId": "S9JMYKA3v8g",
      "audioTitle": "United States v. Hasting: Harmless Error",
      "ph": "Hasting and his codefendants were convicted of kidnapping and related federal offenses; the court of appeals reversed because the prosecutor had commented on the defendants' silence, invoking its supervisory power without conducting harmless-error review. The Supreme Court reversed the court of appeals.",
      "facts": "The evidence of guilt was overwhelming. In closing argument, however, the prosecutor repeatedly commented on the defendants' failure to testify and on their failure to explain incriminating evidence — comments forbidden by Griffin v. California. The court of appeals, rather than asking whether the error was harmless, reversed the convictions outright as an exercise of supervisory authority over prosecutors.",
      "issue": "Must a federal court of appeals apply Chapman harmless-error analysis to a prosecutor's comment on the defendant's silence before reversing, instead of reversing automatically under its supervisory power?",
      "holding": "Yes. The harmless-error rule of Chapman v. California applies to Griffin violations, and supervisory power does not authorize reversal without that analysis. Applying Chapman here, the comments — improper as they were — were harmless beyond a reasonable doubt given the overwhelming evidence and the trial court's instructions.",
      "reasoning": "Harmless-error review respects the jury's verdict where the error plainly did not contribute to it, and conserves judicial resources for errors that matter. Supervisory power exists to govern the federal courts' own processes; it is not a roving commission to punish prosecutorial misconduct by setting aside convictions the error did not affect.",
      "rule": "Constitutional trial errors, including prosecutorial comment on the defendant's silence, are subject to Chapman harmless-error review; a court of appeals may not use its supervisory power to reverse a conviction without deciding whether the error was harmless beyond a reasonable doubt.",
      "disp": "Reversed (the court of appeals' reversal of the convictions was undone; the convictions stand).",
      "sig": "The case that subordinated supervisory-power reversals to harmless-error doctrine — a prosecutor's misconduct is not a windfall acquittal when the proof is overwhelming."
    },
    {
      "name": "United States v. Hassan",
      "cite": "742 F.3d 104 (4th Cir. 2014)",
      "subject": "Criminal Law",
      "audioId": "dmx8tk-Qt_Y",
      "audioTitle": "United States v. Hassan: The Raleigh Terror Plot",
      "ph": "Mohammad Omar Aly Hassan, Ziyad Yaghi, and Hysen Sherifi were convicted in the Eastern District of North Carolina of terrorism conspiracies organized by Daniel Boyd; they appealed their convictions and sentences to the Fourth Circuit, which affirmed.",
      "facts": "Around Raleigh, North Carolina, Daniel Boyd gathered a group preparing for violent jihad abroad: stockpiling weapons, training, raising money, and traveling overseas. The appellants were convicted of conspiring to provide material support and resources for violent crimes (18 U.S.C. § 2339A) and conspiring to murder, kidnap, and maim abroad (18 U.S.C. § 956), with firearms counts against Sherifi. The proof included FISA surveillance, recordings, and cooperating witnesses; the group met at, among other places, a halal grocery store in Raleigh.",
      "issue": "Did the First Amendment, the admission of FISA-derived evidence and expert testimony, or the sufficiency of the evidence require reversal of the material-support conspiracy convictions?",
      "holding": "No. Speech that is part of an agreement to commit violent crimes is not protected advocacy; the FISA evidence and expert testimony were properly admitted; and the evidence amply proved the appellants' knowing participation in the conspiracies. The convictions and sentences — including Sherifi's 540 months — were affirmed.",
      "reasoning": "Following Holder v. Humanitarian Law Project, the court held that the First Amendment does not shield speech integral to a conspiracy to provide material support for violence; the defendants were punished for agreement and overt acts, not belief. The court also sustained the district court's FISA rulings, its handling of a complex joint trial, and the guidelines analysis.",
      "rule": "Conspiracies to provide material support for violent crimes abroad may be prosecuted consistent with the First Amendment: advocacy loses protection when it forms part of an agreement to commit violent acts, proved by agreement plus overt acts.",
      "disp": "Affirmed.",
      "sig": "The Fourth Circuit's comprehensive material-support precedent — First Amendment, FISA surveillance, and conspiracy proof in a single opinion."
    },
    {
      "name": "United States v. Haddad",
      "cite": "10 F.3d 1252 (7th Cir. 1993)",
      "subject": "Evidence",
      "audioId": "FJnUfI-tLXk",
      "audioTitle": "United States v. Haddad: The Waterbed Gun Confession",
      "ph": "Roger Haddad was convicted in the Northern District of Illinois of being a felon in possession of a TEC-9 pistol; he appealed to the Seventh Circuit, challenging the use of his state guilty plea, the partial admission of his statement to an officer, and a two-level obstruction-of-justice enhancement.",
      "facts": "On March 14, 1991, agents executing a search warrant at Haddad's Elgin, Illinois apartment found an Intratec TEC-9 pistol under a waterbed, inches from a stash of marijuana. Haddad told a local officer the marijuana was his — and in the same statement denied knowing anything about the gun. At his federal trial, the government introduced his state-court guilty plea to possessing the same weapon, and the jury heard the marijuana admission; the denial about the gun was excluded.",
      "issue": "(1) Was the state guilty plea admissible? (2) Did the rule of completeness require the jury to hear the rest of the statement? (3) Was the obstruction enhancement supported?",
      "holding": "The conviction was affirmed: the guilty plea was admissible as the defendant's own admission, and the completeness challenge did not warrant reversal on this record. But the obstruction enhancement was reversed — the sentencing findings did not show willful conduct undertaken to avoid responsibility for the offense of conviction — and the case was remanded for resentencing at the lower offense level.",
      "reasoning": "On completeness, the court applied the principle of Rule 106 — extended to oral statements through the trial court's Rule 611(a) authority — using the Seventh Circuit's four-part fairness test: an omitted portion must be required to explain the admitted evidence, place it in context, avoid misleading the jury, or protect the statement's integrity. On sentencing, an enhancement under U.S.S.G. § 3C1.1 requires specific findings, on an adequate evidentiary basis, of willful obstruction aimed at the offense of conviction; courtroom outbursts and unproved coaching claims, on this record, did not qualify.",
      "rule": "The rule of completeness (Rule 106, applied to oral statements via Rule 611(a)) requires admission of the remainder of a statement when fairness demands context under the four-part test; and a § 3C1.1 obstruction enhancement requires findings of willful conduct intended to avoid responsibility for the offense of conviction.",
      "disp": "Affirmed in part and reversed in part; remanded for resentencing.",
      "sig": "The Seventh Circuit's completeness-doctrine framework — and the case the channel's episode teaches for the half-a-confession problem."
    },
    {
      "name": "United States v. Gonzales-Benitez",
      "cite": "537 F.2d 1051 (9th Cir. 1976)",
      "subject": "Criminal Law",
      "audioId": "bPplk7qaNls",
      "audioTitle": "United States v. Gonzales-Benitez: Entrapment and Heroin",
      "ph": "Aida Gonzales-Benitez and Ambrosio Hernandez-Coronel were convicted in the District of Arizona of importing and distributing heroin; they appealed to the Ninth Circuit, challenging the entrapment instructions and other rulings. Judge Kennedy wrote the opinion.",
      "facts": "Ana Maria Gutierrez, a paid DEA informant, telephoned Gonzales-Benitez in Culiacán, Mexico, posing as a would-be buyer. Gonzales readily offered to supply heroin, met with the informant, and arranged the delivery: thirteen ounces were carried across the border at Nogales hidden in a grocery bag — with cheese packed in to mask the smell — and delivered at a motel to an undercover buyer, where the defendants were arrested.",
      "issue": "Were the jury instructions on entrapment proper — in particular, where an informant proposed the deal, does the government's role defeat the prosecution regardless of the defendants' readiness to deal?",
      "holding": "The instructions were proper and the convictions stand. Entrapment turns on the defendant's predisposition: the evidence showed ready, willing dealers who seized an opportunity the informant merely provided. Under United States v. Hampton, a predisposed defendant cannot win acquittal on the theory that the government supplied or solicited the contraband.",
      "reasoning": "Under Sorrells v. United States and Sherman v. United States, the defense protects the otherwise innocent person lured into crime by government persuasion; it does not protect the ready criminal who simply takes the bait. The jury was correctly instructed to ask whether the defendants were predisposed, and the record of eager dealing supported its verdict.",
      "rule": "Entrapment requires government inducement of a defendant who was not predisposed to commit the offense; a predisposed defendant is not entrapped merely because an informant proposed the crime or the government facilitated it.",
      "disp": "Affirmed.",
      "sig": "Judge Kennedy's Ninth Circuit synthesis of entrapment after Hampton: predisposition, not government involvement alone, decides the defense."
    }
  );
  if (typeof window !== "undefined" && window.CASE_BRIEFS) {
    var have = {};
    window.CASE_BRIEFS.forEach(function (b) { have[normName(b.name)] = true; });
    NEW_BRIEFS.forEach(function (b) {
      if (have[normName(b.name)]) return;
      have[normName(b.name)] = true;
      window.CASE_BRIEFS.push(b);
    });
  }

  /* ================= AUDIO LINKS FOR BRIEFS THAT ALREADY EXIST ============
     Keys are the collection's stored brief names (normalized). Only sets
     audioId / audioTitle where the brief has none — never overwrites. */
  var CASE_AUDIO_LINKS = {
    "webbvmcgowin": ["l3K3oYESOk4", "Webb v. McGowin: The Promise After the Rescue"],
    "unitedstatesvinadi": ["1cI6JPQQcqo", "United States v. Inadi: Wiretaps and Confrontation"],
    "inrecaremarkinternationalincderivativelitigation": ["pBTl_vQ1c1U", "In re Caremark (1996): Director Oversight Duties"],
    "firstenglishevangelicallutheranchurchofglendalevcountyoflosangeles": ["a7xh72DplIQ", "First English v. Los Angeles County (1987): Temporary Takings Must Be Compensated"],
    "trusteesofdartmouthcollegevwoodward": ["eYrygHMIh20", "Dartmouth College v. Woodward (1819): Birth of Corporate Law"],
    "matterofbennettvjeffreys": ["JNutYygYIVs", "Bennett v. Jeffreys (1976): Biological Rights vs. Best Interests"],
    "nationalfederationofindependentbusinessvsebelius": ["2bYqp5e5xn8", "NFIB v. Sebelius (2012): How Obamacare Survived"],
    "melendezdiazvmassachusetts": ["Ujy7zuVWT3w", "Melendez-Diaz (2009): Why Lab Analysts Must Testify"],
    "villageofbelleterrevboraas": ["4rWHQ6ssuEk", "Belle Terre v. Boraas (1974): The Town That Banned Roommates"],
    "unitedstatesvbethlehemsteelco": ["YqFYSmGSu3s", "U.S. v. Bethlehem Steel (1907): Fines Without Harm"],
    "inretradosincorporatedshareholderlitigation": ["B_cvEodZiZk", "In re Trados (2013): How VCs Wiped Out the Founders"]
  };
  if (typeof window !== "undefined" && window.CASE_BRIEFS) {
    window.CASE_BRIEFS.forEach(function (b) {
      var row = CASE_AUDIO_LINKS[normName(b.name)];
      if (row && !b.audioId) { b.audioId = row[0]; b.audioTitle = row[1]; }
    });
  }

  /* ================= CHAPTER CASE AUDIO (same matcher as Nov 19) ==========
     Links a chapter's own case brief / chapter case to its Case Files
     audio when the names match. Only sets fields that are empty. */
  var CHAPTER_CASE_AUDIO = [
    ["White v. Brown", "7waT-3Czyyk", "White v. Brown: Fee Simple or Life Estate"],
    ["Western Union Telegraph Co. v. Hill", "RrHRUblpou8", "Western Union Telegraph Co. v. Hill: Assault"],
    ["Western Land Co. v. Truskolaski", "KRGHeBkKMB0", "Western Land Co. v. Truskolaski: Changed Conditions"],
    ["Weisgram v. Marley Co.", "AvLzQJRUFTo", "Weisgram v. Marley Co.: Junk Science"],
    ["Washington v. Texas", "3y9tVsAit9Q", "Washington v. Texas: Compulsory Process"],
    ["Webb v. McGowin", "l3K3oYESOk4", "Webb v. McGowin: The Promise After the Rescue"],
    ["United States v. Miller", "ICcUw_xB_6Y", "United States v. Miller: The Second Amendment"],
    ["United States v. McGowan", "yjX611LBvhQ", "United States v. McGowan: Relevant Conduct"],
    ["United States v. Marcus", "Ygdt8pdD9tk", "United States v. Marcus: Plain Error"],
    ["United States v. MacDonald", "3IDqF7vjF7Q", "United States v. MacDonald: Speedy Trial Appeals"],
    ["United States v. Laster", "zWNOpnoeryk", "United States v. Laster: The Dead Man's Invoices"],
    ["United States v. Jackson", "Di2NXS4Dcb4", "United States v. Jackson: Trial by Jury or Death"],
    ["United States v. Iron Shell", "FX1aEOKlXH0", "United States v. Iron Shell: Hearsay and Trauma"],
    ["United States v. Inadi", "1cI6JPQQcqo", "United States v. Inadi: Wiretaps and Confrontation"],
    ["United States v. Hynes", "QAuI_3lUnaI", "United States v. Hynes: The Detroit Cocaine Heist"],
    ["United States v. Hemphill", "g4hvVwhqxNc", "United States v. Hemphill: When the Judge Pushes a Plea"],
    ["United States v. Hasting", "S9JMYKA3v8g", "United States v. Hasting: Harmless Error"],
    ["United States v. Hassan", "dmx8tk-Qt_Y", "United States v. Hassan: The Raleigh Terror Plot"],
    ["United States v. Haddad", "FJnUfI-tLXk", "United States v. Haddad: The Waterbed Gun Confession"],
    ["United States v. Gonzales-Benitez", "bPplk7qaNls", "United States v. Gonzales-Benitez: Entrapment and Heroin"],
    ["In re Caremark", "pBTl_vQ1c1U", "In re Caremark (1996): Director Oversight Duties"],
    ["First English Evangelical Lutheran Church", "a7xh72DplIQ", "First English v. Los Angeles County (1987): Temporary Takings Must Be Compensated"],
    ["Trustees of Dartmouth College v. Woodward", "eYrygHMIh20", "Dartmouth College v. Woodward (1819): Birth of Corporate Law"],
    ["Bennett v. Jeffreys", "JNutYygYIVs", "Bennett v. Jeffreys (1976): Biological Rights vs. Best Interests"],
    ["National Federation of Independent Business v. Sebelius", "2bYqp5e5xn8", "NFIB v. Sebelius (2012): How Obamacare Survived"],
    ["Melendez-Diaz v. Massachusetts", "Ujy7zuVWT3w", "Melendez-Diaz (2009): Why Lab Analysts Must Testify"],
    ["Village of Belle Terre v. Boraas", "4rWHQ6ssuEk", "Belle Terre v. Boraas (1974): The Town That Banned Roommates"],
    ["United States v. Bethlehem Steel", "YqFYSmGSu3s", "U.S. v. Bethlehem Steel (1907): Fines Without Harm"],
    ["In re Trados", "B_cvEodZiZk", "In re Trados (2013): How VCs Wiped Out the Founders"]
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

/* =====================================================================
   YouTube audit view (bf28) — the repair report, rendered from the
   app's live data. Opened from the More panel: "YouTube Channel
   Audit & Repair". Purely additive; changes nothing else.
   ===================================================================== */
(function () {
  var S28 = { view: null };
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function main() { return document.getElementById("main-center-container"); }

  var LEC_FIX = [
    ["family", 1, "uH5R5qcC9Sg", "Family Law Additional Lecture 1 — Evolution of Family Law"],
    ["family", 2, "wodPzud749o", "Family Law Additional Lecture 2 — Entering Marriage"],
    ["family", 4, "RfyYMl4oJrs", "Family Law Additional Lecture 8 — Custody Jurisdiction"],
    ["family", 5, "HD3jKq8d7iY", "Family Law Additional Lecture 6 — Custody and Relocation"],
    ["family", 6, "mSwjxOWWLgk", "Family Law Additional Lecture 3 — Anatomy of Annulment"],
    ["family", 6, "AqBpaVK7Bzc", "Family Law Additional Lecture 4 — Evolution of Divorce Law"],
    ["family", 9, "9dStNuqq2-8", "Family Law Additional Lecture 9 — Child Support Lifecycle"],
    ["family", 10, "6T42qV1bBf8", "Family Law Additional Lecture 5 — Demystifying Child Custody"],
    ["family", 10, "8gWuD89Z1Ws", "Family Law Additional Lecture 7 — Parenting Time Law"],
    ["crim", 1, "UpN19X3Ha6A", "Criminal Law Additional Lecture 3 — Anatomy of a Crime (actus reus & omissions)"],
    ["crim", 1, "4Wtvu-zv3nk", "Criminal Law Additional Lecture 4 — Criminal Culpability"],
    ["crim", 1, "jZRF7XzbR7Q", "Criminal Law Additional Lecture 5 — Criminal Causation"],
    ["crim", 1, "JpGCESa3se0", "Criminal Law Additional Lecture 13 — Anatomy of a Crime (the full liability map)"],
    ["crim", 2, "QW9BvJdSpMw", "Criminal Law Additional Lecture 6 — Homicide Law Explained"],
    ["crim", 3, "uBBllTCIPxQ", "Criminal Law Additional Lecture 8 — Unfinished Crimes"],
    ["crim", 3, "hMMIxBgpMeY", "Criminal Law Additional Lecture 9 — Decoding Group Crime"],
    ["crim", 6, "XGhgyarxPVM", "Criminal Law Additional Lecture 10 — Decoding Defenses"],
    ["crim", 7, "H31BrHbojZM", "Criminal Law Additional Lecture 11 — Crimes of Emergency"],
    ["crim", 7, "ehsYhoehNIE", "Criminal Law Additional Lecture 12 — Defenses of the Mind"],
    ["crim", 20, "-mBuj1nEsR4", "Criminal Law Additional Lecture 7 — Law and Loopholes"],
    ["contracts", 12, "hQ_e9rqG9H8", "Contracts Restatement Lecture 12 — Joint and Several Promisors (follow-up fix)"]
  ];
  var NEW_BRIEF_FIX = [
    ["White v. Brown", "559 S.W.2d 938 (Tenn. 1977)", "7waT-3Czyyk"],
    ["Western Union Telegraph Co. v. Hill", "236 Ala. 139, 180 So. 711 (1936)", "RrHRUblpou8"],
    ["Western Land Co. v. Truskolaski", "88 Nev. 200, 495 P.2d 624 (1972)", "KRGHeBkKMB0"],
    ["Weisgram v. Marley Co.", "528 U.S. 440 (2000)", "AvLzQJRUFTo"],
    ["Washington v. Texas", "388 U.S. 14 (1967)", "3y9tVsAit9Q"],
    ["United States v. Miller", "307 U.S. 174 (1939)", "ICcUw_xB_6Y"],
    ["United States v. McGowan", "478 F.3d 800 (7th Cir. 2007)", "yjX611LBvhQ"],
    ["United States v. Marcus", "560 U.S. 258 (2010)", "Ygdt8pdD9tk"],
    ["United States v. MacDonald", "435 U.S. 850 (1978)", "3IDqF7vjF7Q"],
    ["United States v. Laster", "258 F.3d 525 (6th Cir. 2001)", "zWNOpnoeryk"],
    ["United States v. Jackson", "390 U.S. 570 (1968)", "Di2NXS4Dcb4"],
    ["United States v. Iron Shell", "633 F.2d 77 (8th Cir. 1980)", "FX1aEOKlXH0"],
    ["United States v. Hynes", "467 F.3d 951 (6th Cir. 2006)", "QAuI_3lUnaI"],
    ["United States v. Hemphill", "748 F.3d 666 (5th Cir. 2014)", "g4hvVwhqxNc"],
    ["United States v. Hasting", "461 U.S. 499 (1983)", "S9JMYKA3v8g"],
    ["United States v. Hassan", "742 F.3d 104 (4th Cir. 2014)", "dmx8tk-Qt_Y"],
    ["United States v. Haddad", "10 F.3d 1252 (7th Cir. 1993)", "FJnUfI-tLXk"],
    ["United States v. Gonzales-Benitez", "537 F.2d 1051 (9th Cir. 1976)", "bPplk7qaNls"]
  ];
  var LINK_FIX = [
    ["Webb v. McGowin", "l3K3oYESOk4"],
    ["United States v. Inadi", "1cI6JPQQcqo"],
    ["In re Caremark International Inc. Derivative Litigation", "pBTl_vQ1c1U"],
    ["First English Evangelical Lutheran Church of Glendale v. County of Los Angeles", "a7xh72DplIQ"],
    ["Trustees of Dartmouth College v. Woodward", "eYrygHMIh20"],
    ["Matter of Bennett v. Jeffreys", "JNutYygYIVs"],
    ["National Federation of Independent Business v. Sebelius", "2bYqp5e5xn8"],
    ["Melendez-Diaz v. Massachusetts", "Ujy7zuVWT3w"],
    ["Village of Belle Terre v. Boraas", "4rWHQ6ssuEk"],
    ["United States v. Bethlehem Steel Co.", "YqFYSmGSu3s"],
    ["In re Trados Incorporated Shareholder Litigation", "B_cvEodZiZk"]
  ];

  function lecPresent(sid, num, id) {
    try {
      var s = null;
      for (var i = 0; i < SUBJECTS_DATA.length; i++) if (SUBJECTS_DATA[i].id === sid) s = SUBJECTS_DATA[i];
      if (!s) return false;
      for (var j = 0; j < s.chapters.length; j++) {
        var ch = s.chapters[j];
        if (ch.num !== num) continue;
        if (ch.videoId === id) return true;
        var ex = ch.extraVideos || [];
        for (var k = 0; k < ex.length; k++) if (ex[k].id === id) return true;
        return false;
      }
    } catch (e) {}
    return false;
  }
  function audioPresent(id) {
    try {
      var CB = window.CASE_BRIEFS || [];
      for (var i = 0; i < CB.length; i++) if (CB[i].audioId === id) return true;
    } catch (e) {}
    return false;
  }
  function subjName(sid) { return sid === "family" ? "Family Law" : sid === "crim" ? "Criminal Law and Procedure" : sid === "contracts" ? "Contracts" : sid; }

  function render28() {
    var CB = [];
    try { CB = window.CASE_BRIEFS || []; } catch (e) {}
    var withAudio = CB.filter(function (b) { return b.audioId; }).length;
    var lecOk = LEC_FIX.filter(function (r) { return lecPresent(r[0], r[1], r[2]); }).length;
    var nbOk = NEW_BRIEF_FIX.filter(function (r) { return audioPresent(r[2]); }).length;
    var lkOk = LINK_FIX.filter(function (r) { return audioPresent(r[1]); }).length;

    var h = '<div style="margin-bottom:14px;"><div style="font-size:22px;font-weight:800;line-height:1.25;">YouTube Channel Audit &amp; Repair</div>'
      + '<div style="font-size:14px;opacity:.8;margin-top:4px;">Both channels (@OwlOrder and @OwlOrderCaseFiles) checked against everything linked in this app — November 22, 2026. Fresh channel pull: <b>839 videos</b> (383 lectures channel + 456 case-audio channel), 40 more than on November 19, none removed.</div></div>';

    h += '<div class="bf28-card"><b>The verdict: staleness, not breakage.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Every YouTube ID the app uses was extracted and checked against the channels: before this repair the app linked <b>788 distinct IDs, and every one of them is live on the channels</b> — no dead or mistyped lecture or audio link anywhere. The problem was the other direction: <b>51 channel videos were not linked in the app at all</b>. 40 were the new uploads of November 20–22. The other 11 were older videos earlier passes missed: 10 case audios and 1 Contracts lecture. <b>50 of the 51 are now linked</b> (live check below); one was deliberately left unlinked, for the reason given at the bottom of this page.</div>'
      + '<div style="margin-top:8px;"><span class="bf28-chip">Lectures linked: ' + lecOk + ' of ' + LEC_FIX.length + '</span> <span class="bf28-chip">New briefs written: ' + nbOk + ' of ' + NEW_BRIEF_FIX.length + '</span> <span class="bf28-chip">Audios linked to existing briefs: ' + lkOk + ' of ' + LINK_FIX.length + '</span> <span class="bf28-chip">Briefs in the collection now: ' + CB.length + '</span> <span class="bf28-chip">Briefs with a Case Files audio: ' + withAudio + '</span></div></div>';

    h += '<div class="bf28-card"><b>21 lectures added as Additional Lectures</b> — placed by substance (each lecture\'s channel description read against each chapter\'s doctrine), never by title alone, and never replacing a main lecture. Open any of these chapters and use the Additional Lecture buttons under the player.'
      + '<div style="font-size:14px;line-height:1.6;margin-top:6px;">'
      + LEC_FIX.map(function (r) {
          return '<div style="margin:3px 0;">' + (lecPresent(r[0], r[1], r[2]) ? '✓' : '✗') + ' <b>' + esc(subjName(r[0])) + ' ch. ' + r[1] + '</b> — ' + esc(r[3]) + '</div>';
        }).join("")
      + '</div><div style="font-size:13.5px;opacity:.85;margin-top:7px;">Two traps, handled: Criminal Law Additional Lectures 3 and 13 are both titled "Anatomy of a Crime" but are different videos — No. 3 teaches actus reus and omissions; No. 13 maps all of criminal liability. Both sit on ch. 1 with button titles that say which is which. Family Law Additional 6, "Custody and Relocation," went to ch. 5 (modification &amp; relocation), not the ch. 10 custody deep dive, because modification and relocation are what it teaches.</div><div style="font-size:13.5px;opacity:.85;margin-top:7px;">The 21st lecture is the follow-up fix: Contracts Restatement Lecture 12, <b>Joint and Several Promisors</b>, now sits on Contracts ch. 12 (Third-Party Beneficiaries, Assignment &amp; Delegation). Its own channel description says it teaches Restatement Chapter 13 — when several people promise the same performance, who owes what: the presumption of a joint duty, the words of severance that create several or joint and several duties, joining all joint promisors when suing, and judgments and survivorship under §§ 291, 292 and 296. That multiple-promisors unit (Restatement §§ 289–297) is the block immediately beside the beneficiaries (§§ 302+) and assignment/delegation (§§ 317+) doctrines ch. 12 teaches — the chapter about who is bound on a promise and who may enforce it — and ch. 12 already carried its neighbouring Restatement Lectures 13 and 14; Lecture 12 is their missing first part. The November 13 substance rematch had removed it from ch. 12 without re-homing it anywhere; that undisclosed removal is how it stayed unlinked.</div></div>';

    h += '<div class="bf28-card"><b>18 case audios had no brief — full 8-part briefs were written</b> from the reported opinions, in Bluebook form, each carrying its Case Files audio. Find them in Cases:'
      + '<div style="font-size:14px;line-height:1.6;margin-top:6px;">'
      + NEW_BRIEF_FIX.map(function (r) {
          return '<div style="margin:3px 0;">' + (audioPresent(r[2]) ? '✓' : '✗') + ' <b>' + esc(r[0]) + '</b>, ' + esc(r[1]) + '</div>';
        }).join("")
      + '</div><div style="font-size:13.5px;opacity:.85;margin-top:7px;">Two identity traps, checked against the opinions: the Hemphill audio is United States v. Hemphill, 748 F.3d 666 (5th Cir. 2014) — the Rule 11 plea case — not Hemphill v. New York, 595 U.S. 140 (2022). The McGowan audio is the relevant-conduct case, 478 F.3d 800 (7th Cir. 2007).</div></div>';

    h += '<div class="bf28-card"><b>11 case audios only needed their link</b> — the briefs already existed; the audio is now attached:'
      + '<div style="font-size:14px;line-height:1.6;margin-top:6px;">'
      + LINK_FIX.map(function (r) {
          return '<div style="margin:3px 0;">' + (audioPresent(r[1]) ? '✓' : '✗') + ' ' + esc(r[0]) + '</div>';
        }).join("")
      + '</div><div style="font-size:13.5px;opacity:.85;margin-top:7px;">Nine of these eleven are the older audios the November 19 refresh missed (Caremark, First English, Dartmouth College, Bennett v. Jeffreys, NFIB v. Sebelius, Melendez-Diaz, Belle Terre, Bethlehem Steel, Trados). Webb v. McGowin and United States v. Inadi are from the new November 20–22 batch. Chapter case pages naming the same cases were linked the same way.</div></div>';

    h += '<div class="bf28-card"><b>The brief count, reconciled (834 vs 875).</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Both numbers were real; nothing was missing. The base brief files hold <b>834</b> briefs. The November 19 channel refresh adds <b>41</b> more when it loads, so the live collection was <b>875</b>. A count taken without the refresh file reads 834 — that is all the discrepancy ever was. With the 18 briefs written for this repair, the collection now holds <b>' + CB.length + '</b> briefs (counted live, just now, from the app\'s own data).</div></div>';

    h += '<div class="bf28-card"><b>Left unlinked on purpose — 1 of 51, and the only one left.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">"Kenford Case: When Does Assumption of Risk Bar Recovery?" (@OwlOrderCaseFiles). Its own description shows it is a general assumption-of-risk explainer, not a brief of Kenford Co. v. County of Erie — a consequential-damages case that has nothing to do with assumption of risk. Kenford\'s brief, and the Contracts ch. 11 chapter case, already carry the case\'s real episode. Filing an assumption-of-risk lecture as that brief\'s audio would be a wrong match, so it stays unlinked rather than force-matched by title. After the follow-up fix, this is the <b>only</b> video on either channel that is not linked in the app — every other channel video is linked.</div></div>';

    h += '<div class="bf28-card"><b>Honest limits.</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Lecture and audio matches were verified against the channels\' own descriptions and, for the new briefs, against the reported opinions. YouTube still returns zero bytes of caption content to automated checks, so — as before — no match is labeled "verified by transcript." Channel counts are the November 22, 2026 pull; videos uploaded after that date are not covered by this audit. <b>Correction:</b> the first version of this page said 50 unlinked and 49 fixed. The true pre-repair count was 51 — this page\'s own final check found the Contracts lecture above after the page was written. That lecture has since been linked and this page corrected in a follow-up fix; the full extraction diff was re-run after the fix and shows exactly one unlinked channel video: the Kenford explainer documented above.</div></div>';

    return h;
  }

  window.bfGo28 = function (view) {
    S28.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };

  var __b28OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    if (__b28OrigRenderAll) __b28OrigRenderAll();
    try {
      if (S28.view === "ytaudit28" && STATE.deskView === "ytaudit28") {
        var m = main();
        if (m) m.innerHTML = render28();
      } else if (STATE.deskView !== "ytaudit28") {
        S28.view = null;
      }
      var el = document.getElementById("desk28-ytaudit28");
      if (el) el.classList.toggle("active", STATE.deskView === "ytaudit28");
    } catch (e) {}
  };
})();
