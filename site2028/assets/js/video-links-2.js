/* BarForge @OwlOrder video links — second pass (2026-11-13).
   Links the 22 @OwlOrder lecture videos that were not linked to any
   chapter. Every placement was verified BY SUBSTANCE: the chapter's own
   lecture materials were read first, then the video's actual transcript
   (YouTube auto-subtitles via yt-dlp) was read to fix what the video
   really teaches. A video is linked ONLY where its transcript
   substantively teaches that chapter's doctrine:
   - 9nNCTlcLE1A is titled a "Lawsuit Roadmap," but its transcript is a
     deep session on discovery, privilege, and sanctions -> CivPro ch. 11.
   - n-EftmuS6rA ("From Discovery to Trial") is in substance about
     multi-party complex litigation and class actions -> CivPro ch. 10.
   - HgYitm74DgI ("Active Recall: Bar Exam Review") was previously
     removed as a generic review; its transcript teaches consideration,
     reliance (promissory estoppel), and restitution in depth -> it is
     re-added to Contracts ch. 4, whose doctrine that is.
   - lnfWJiftLmE ("Master Formula") does NOT match Evidence ch. 20's
     Objections Drill topic (the reason it was removed); its transcript
     teaches a method for mixed, multi-doctrine evidence problems, which
     is the doctrine of Evidence ch. 19 (Synthesis Capstone) -> ch. 19.
   - C4VZ3V6ic2A (Contracts: Limits of Freedom of Contract — Public
     Policy): YouTube refused its transcript on three attempts, so it is
     matched on the lecture's own stated subject against Contracts ch. 6,
     the chapter whose materials teach enforcement defenses including
     illegality and public policy.
   - CwdeDFtiReM (Torts Exam Technique) is already linked to Torts ch. 20
     by torts-rematch.js; it is repeated in the extras map below only as a
     dedupe-safe no-op (the applier skips IDs already present).
   Two videos teach doctrine no existing chapter covers, so the chapter
   pages are CREATED here with full Resources: Criminal Law ch. 20
   (Theft Offenses: Larceny, Embezzlement & False Pretenses — the
   ydTiCByrDps larceny lecture is the main lecture and y19plz9tBRE,
   theft offenses by acquisition pathway, is its additional lecture) and
   Real Property ch. 21 (Fair Housing — PKHj5byeheM).
   Nothing already on a chapter is removed or replaced. */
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

  /* ---------- NEW CHAPTERS (doctrine no existing chapter teaches) ---------- */
  var NEW_CHAPTERS = {
    "crim": [
      {
        "num": 20,
        "group": "SUBSTANTIVE CRIMINAL LAW",
        "title": "Theft Offenses: Common Law Larceny, Embezzlement, False Pretenses & Receiving Stolen Property",
        "duration": "1h 30m",
        "videoId": "ydTiCByrDps",
        "videoTitle": "Common Law Larceny (@OwlOrder)",
        "summary": "The theft family, organized the way the cases are actually decided: by HOW the defendant came into possession or title. Larceny takes possession from another by trespass; embezzlement converts property the defendant already lawfully possesses; false pretenses obtains TITLE by a lie; larceny by trick obtains only possession by a lie; receiving stolen property punishes the market that makes theft pay.",
        "examNote": "Theft questions are classification questions. Find the moment of the taking and ask two things: did the defendant already have lawful possession, and did the victim part with title or only possession? Those two answers name the crime. Watch the merger rules: a defendant is not convicted of both larceny by trick and false pretenses for one taking, and a thief generally cannot also be the receiver of the same goods.",
        "nyNote": "New York consolidates the family in Penal Law Article 155: larceny includes wrongfully taking, obtaining, or withholding property, and expressly covers larceny by trick, embezzlement, false pretenses, and obtaining property by false promise (PL 155.05). Degrees turn on value (PL 155.25-155.45), and criminal possession of stolen property is PL Article 165. The common-law boundaries still matter in New York for the obtaining-by-false-promise and withholding variants and for claim-of-right (PL 155.15(1): an honest claim of right is a defense).",
        "resources": {
          "plainEnglish": "Start with the map. All theft crimes are about taking someone else's property with the intent to keep it (or to deprive the owner of it). The family splits by the defendant's starting position and by what the victim handed over. (1) LARCENY is the trespassory taking and carrying away (asportation) of the tangible personal property of another, with intent to permanently deprive. 'Trespassory' means the taking itself was wrongful — from the possession of someone entitled to possess it. Even a tiny movement counts as carrying away. (2) EMMBEZZLEMENT covers the gap larceny could not reach: the defendant ALREADY has lawful possession (a bank teller, a bailee, an employee holding receipts) and then converts the property to his own use — no trespassory taking is needed because possession was lawful at the start. (3) FALSE PRETENSES: the defendant obtains TITLE (ownership), not just possession, by a knowingly false representation of a past or existing fact, intending to defraud, and the victim relies and passes title. (4) LARCENY BY TRICK: the lie obtains only POSSESSION (the victim intends a temporary hand-over), so title stays with the victim and the taking is still trespassory — larceny. (5) RECEIVING STOLEN PROPERTY: knowingly receiving, buying, or concealing goods the defendant knows are stolen, with intent to benefit himself or impede recovery. Modern statutes (and New York's Penal Law) merge most of this into a single larceny offense graded by value, but the bar exam still tests the common-law seams, because the seams are where the traps live.",
          "rulesExceptions": "LARCENY ELEMENTS: (a) a trespassory (b) taking and carrying away (asportation — slight movement suffices) (c) of tangible personal property (d) of another (the victim must have a possessory interest superior to the defendant's; a co-owner with a superior right to possession can be the victim) (e) with intent to permanently deprive at the time of the taking. Traps: (i) Taking your OWN property from someone with a lawful right to hold it (a mechanic's lien) can be larceny. (ii) If the intent to deprive forms AFTER a lawful taking (borrowing a car, then deciding to keep it), common-law larceny fails on the trespassory-taking element — the continuing-trespass doctrine rescues it where the original taking was itself wrongful (taking by mistake from the wrong locker), and embezzlement statutes cover the trusted-possessor case. (iii) A bona fide claim of right — even an unreasonable one, honestly held — negates the intent to steal and defeats larceny (and is a statutory defense in New York, PL 155.15(1)); claim of right does NOT defend against robbery (taking by force) in most courts. (iv) Intent to return: borrowing with intent to return is not larceny, but taking with intent to return only on payment (holding for ransom), or taking a thing and recklessly risking its loss (joyriding statutes aside), can qualify — the intent is to deprive the owner of the property's value or to treat it as one's own. (v) Services and intangible rights (electricity at common law, labor, ideas) are not 'tangible personal property' at common law; statutes expand the definition. EMBEZZLEMENT: (a) the defendant has lawful possession or custody of another's property (b) by virtue of a position of trust, and (c) fraudulently converts it. Mere failure to return on demand is evidence of conversion, not conversion itself. FALSE PRETENSES vs. LARCENY BY TRICK: the victim's intent controls — if the victim intended to pass TITLE (sell, give ownership), it is false pretenses; if only possession (rent, lend, hold), it is larceny by trick. The representation must be of a past or existing MATERIAL fact (a false promise of future conduct is not common-law false pretenses; many statutes and New York's 'false promise' larceny, PL 155.05(2)(d), require proof of intent not to perform). Reliance must be causal: the lie must be a substantial reason the victim parted with the property. RECEIVING: knowledge the property is stolen is required (willful blindness satisfies it in most courts); the property must actually be stolen at receipt (goods recovered by police and then delivered in a sting are, under the majority and federal approach, still 'stolen' for attempt/receiving statutes — but where the statute requires actually-stolen goods, a completed receiving charge fails and attempt lies). MERGER: the thief and the receiver are traditionally different people — the thief cannot 'receive' from himself, though he may be guilty of both larceny and possession offenses under consolidated statutes.",
          "landmarkCases": "The classic boundary cases recur across the outlines: The Carrier's Case (1473) — a bailee who 'breaks bulk' and takes from a bale commits larceny because breaking bulk ended the bailment as to the contents; it is the ancestor of the embezzlement statutes, which were enacted precisely because lawful possessors fell outside larceny. Pear's Case (1779) — a defendant who hired a horse under a false name and address and sold it committed larceny by trick: the fraud made the taking trespassory even though the owner voluntarily handed over the reins, because only possession (not title) was meant to pass. Rex v. Bazeley (1799) — a bank teller who pocketed a deposited note was acquitted of larceny because the bank never had possession of that note before him; Parliament answered with the first embezzlement statute within the year — the cleanest illustration of why embezzlement exists. On claim of right and mistake, the modern teaching point is the mistaken-delivery line: a defendant who receives property delivered by mistake and, knowing the mistake, keeps it commits larceny (the taking becomes trespassory when he forms the intent with knowledge), while one who honestly believes the property is his lacks the intent to steal. For receiving, the knowledge element is tested through the 'unexplained possession of recently stolen goods' inference, which permits (never compels) a jury to infer knowledge.",
          "workedApplications": "Example 1 — A valet takes a guest's car from the hotel lot at night and drives it to another city, abandoning it there. RULING: larceny. As an employee with custody for parking only, his taking exceeded the scope of possession (and even simple 'custody' is not the 'possession' that defeats trespass): the driving away is a trespassory taking with intent shown by abandonment far from the owner's reach. Contrast: if the hotel's manager, entrusted with the day's cash receipts, pockets them — embezzlement (lawful possession through trust, then conversion), not larceny. Example 2 — D tells V, falsely, that he is collecting for a real charity's disaster fund; V hands D a check made out to D personally 'to pass on.' RULING: false pretenses if V intended D to become the owner of the funds (title to the check/funds passed by the fraud); if V intended D to hold the money strictly as an agent for delivery (possession only), larceny by trick. The examiner's hinge is always the victim's intent about title. Example 3 — D buys a laptop from a stranger in a parking lot at one-tenth of retail, serial numbers scratched off, no receipt, cash only. RULING: receiving stolen property is provable — knowledge may be inferred from the price, the defaced serials, and the circumstances; D's 'I never asked' is willful blindness, not innocence. Example 4 — D 'borrows' a neighbor's ladder without asking, planning to return it in an hour, and does. RULING: no larceny at common law — the intent to permanently deprive is absent (unauthorized use statutes may punish the borrowing, but the theft element fails)."
        }
      }
    ],
    "property": [
      {
        "num": 21,
        "group": "LAND USE & SERVITUDES",
        "title": "Fair Housing: The Fair Housing Act, Housing Discrimination & Reasonable Accommodation",
        "duration": "1h 00m",
        "videoId": "PKHj5byeheM",
        "videoTitle": "Fair Housing (@OwlOrder)",
        "summary": "The owner's right to exclude — the core stick in the property bundle — is sharply limited in housing by the Fair Housing Act, the Civil Rights Act of 1866 (42 U.S.C. 1982), and state and local law. This chapter covers protected classes, the two liability theories (disparate treatment and disparate impact), exemptions and their limits, disability accommodation and modification, familial status, and remedies.",
        "examNote": "Work in layers. First ask whether a statute applies at all (is the property covered, or inside the narrow owner-occupied/Mrs. Murphy or single-family-owner exemptions?). Then ask which theory fits: intentional discrimination (disparate treatment) or a neutral rule with a discriminatory effect (disparate impact, Texas Department of Housing v. Inclusive Communities). Remember the two ceilings on the exemptions: the advertising ban has no exemption, and 1982's race protection has no exemption at all.",
        "nyNote": "The New York State Human Rights Law (Executive Law 296) and the New York City Human Rights Law protect MORE classes than the federal Act — including lawful source of income (a landlord may not refuse Section 8 or other lawful vouchers), marital status, military status, arrest record (limited), and caregiver status (NYC) — and New York law has no Mrs. Murphy or single-family-owner exemptions for most covered conduct. Source-of-income discrimination is the most-tested New York distinction: refusing a tenant 'because we do not take vouchers' is unlawful statewide. NYC's law is construed independently and more liberally than its federal counterpart.",
        "resources": {
          "plainEnglish": "The right to exclude is the heart of ownership — but in housing, Congress and the states have cut deeply into it. The FAIR HOUSING ACT (FHA), 42 U.S.C. 3601-3619, makes it unlawful to refuse to sell or rent, to discriminate in terms or services, or to advertise a preference, because of race, color, religion, sex (read to include sexual orientation and gender identity), national origin, DISABILITY ('handicap'), or FAMILIAL STATUS (children under 18 living with a parent or designee, and pregnant people). Three ideas organize everything. (1) DISPARATE TREATMENT: intentional discrimination — treating a person worse BECAUSE OF a protected trait. It can be proved by direct evidence ('we don't rent to families') or by the McDonnell Douglas circumstantial framework. (2) DISPARATE IMPACT: a neutral rule (a minimum-income formula, a blanket criminal-history ban, an occupancy cap) that falls much harder on a protected class and is not justified by a legitimate, substantial need that no less-discriminatory rule can serve (Inclusive Communities Project, 2015). (3) The EXEMPTIONS are narrow and are the favorite exam trap: an owner-occupied building of four or fewer units (the 'Mrs. Murphy' exemption) and a private single-family owner who owns no more than three houses, sells without a broker, and does not advertise discriminatorily. But NO exemption permits discriminatory ADVERTISING, and NO exemption applies to race discrimination under 42 U.S.C. 1982, which reaches all property transactions, private and public, with no exemptions at all (Jones v. Alfred H. Mayer). Add two disability rules: housing providers must make REASONABLE ACCOMMODATIONS in rules and services (an assistance animal in a no-pets building is the classic), and must allow reasonable MODIFICATIONS of the unit at the tenant's expense. Familial-status law bans 'adults-only' buildings, subject to the housing-for-older-persons exemptions (55+/62+ communities).",
          "rulesExceptions": "(a) COVERED CONDUCT (42 U.S.C. 3604): refusing to sell/rent or to negotiate; discriminating in terms, conditions, privileges, or services; advertising or statements indicating a preference or limitation; falsely representing that a dwelling is unavailable (steering and its testing evidence live here); and blockbusting (3604(e)) — inducing sales by representations about a protected class's entry into a neighborhood. Section 3605 covers residential real-estate transactions (lending — redlining), 3606 brokerage services, 3617 interference, coercion, or retaliation against anyone exercising fair-housing rights. (b) DISPARATE IMPACT (Inclusive Communities): a prima facie case requires a robust causal link between the specific challenged policy and the statistical disparity; the defendant may then show the policy is necessary to achieve a substantial, legitimate, nondiscriminatory interest; the plaintiff may still prevail by showing a less discriminatory alternative that serves that interest. Impact liability does NOT require intent — that is the point — but the causation screen is real: a general racial imbalance is not enough. (c) DISABILITY: 'handicap' means a physical or mental impairment that substantially limits a major life activity, a record of one, or being regarded as having one (recovering addicts are protected; current illegal drug users are not). Accommodation: necessary, reasonable changes to rules/policies (assistance animals are not 'pets'; no pet deposit may be charged for them; breed/weight rules used for pets do not control). Modification: physical changes to the premises at the TENANT's expense in private housing (landlord's expense in federally assisted housing), with restoration of the interior on departure where reasonable. New construction of multifamily buildings (4+ units, first occupancy after March 13, 1991) must meet the FHA's accessibility design requirements. (d) FAMILIAL STATUS exemptions: housing for older persons — 62+ communities; 55+ communities where at least 80% of units have one occupant 55+ and the community holds itself out as such. (e) REMEDIES: HUD administrative complaints (1-year deadline) or a federal suit (2 years); actual damages, injunctions, civil penalties in HUD/DOJ pattern-or-practice cases, and punitive damages in court — uncapped under the FHA (unlike Title VII). Testers have standing (Havens Realty v. Coleman): a fair-housing organization and its testers may sue on falsified availability information. (f) 42 U.S.C. 1982 (Jones v. Mayer): race only, no exemptions, no administrative exhaustion, reaches purely private refusals to sell — plead it alongside the FHA in every race case.",
          "landmarkCases": "Jones v. Alfred H. Mayer Co., 392 U.S. 409 (1968) — 42 U.S.C. 1982 bars all racial discrimination, private as well as public, in the sale or rental of property, and Congress may enforce it under the Thirteenth Amendment's badges-of-slavery power; the case is why 'the exemptions' never save race discrimination. Texas Department of Housing & Community Affairs v. Inclusive Communities Project, 576 U.S. 519 (2015) — disparate-impact claims are cognizable under the FHA, with the safeguards described above (robust causality; no liability for valid priorities; remedial orders should aim to eliminate the disparity through race-neutral means). Havens Realty Corp. v. Coleman, 455 U.S. 363 (1982) — tester standing and organizational standing: a tester who is given false information about availability has suffered the precise injury 3604(d) targets, even though she never intended to rent. Village of Arlington Heights v. Metropolitan Housing, 429 U.S. 252 (1977) — in the CONSTITUTIONAL (Equal Protection) lane, a zoning refusal with discriminatory effect but no proven discriminatory purpose fails; the FHA's statutory disparate-impact route is the contrast to plead. Gladstone Realtors v. Village of Bellwood, 441 U.S. 91 (1979) — a village and its residents may sue over racial steering that robbed them of the benefits of an integrated community; standing extends to the community-level injury.",
          "workedApplications": "Example 1 — A landlord who owns and lives in one unit of her three-unit building refuses to rent to a Muslim family 'because I live here too and I choose who I live with.' RULING: the Mrs. Murphy exemption (owner-occupied, four or fewer units) applies to the FHA claim — but analyze the rest: her ADVERTISING may not state the preference (3604(c) has no exemption), and if the refusal were because of RACE, 1982 would apply with no exemption at all; New York's Human Rights Law, which has no Mrs. Murphy exemption for religion, would also reach her. Example 2 — A large landlord uses a blanket rule: no applicant with ANY criminal conviction, ever. Black applicants are rejected at several times the rate of white applicants with identical files. RULING: a textbook disparate-impact attack — the policy is specific, the disparity is statistically robust, and a legitimate safety interest can be served by a less discriminatory alternative (individualized assessment of the offense's nature, age, and the applicant's record since — the approach of HUD's guidance on criminal-history screening). Example 3 — A tenant with depression asks to keep an emotional-support dog in a no-pets building and offers medical documentation. RULING: reasonable accommodation required unless the landlord can show an undue burden or a direct threat based on THIS animal; the dog is an assistance animal, not a pet — no pet fee or deposit, and the request may not be denied because of breed or size policies written for pets. Example 4 — A broker tells a Black buyer that a listed house 'just went under contract' while telling a white tester, an hour later, that it is available for a Saturday showing. RULING: disparate treatment proved by tester evidence (Havens Realty); the false statement of unavailability independently violates 3604(d), and the brokerage faces 3606 exposure."
        }
      }
    ]
  };

  /* ---------- Create the new chapters (skip if already present) ---------- */
  Object.keys(NEW_CHAPTERS).forEach(function (sid) {
    var subj = findSubject(sid);
    if (!subj) return;
    NEW_CHAPTERS[sid].forEach(function (nc) {
      if (findChapter(sid, nc.num)) return;
      subj.chapters.push(nc);
    });
    subj.chapters.sort(function (a, b) { return a.num - b.num; });
  });

  /* ---------- MAIN lectures for chapters that had none ---------- */
  var MAIN_VIDEOS = {
    "conlaw": { "17": { "id": "AQ4DLQ4T5F0", "title": "Fundamental Rights II: Voting, Elections & Access to Courts (@OwlOrder)" } },
    "evidence": { "20": { "id": "Oxv4-Q9CAek", "title": "Preservation: Objections, Rulings & the Record (@OwlOrder)" } }
  };
  Object.keys(MAIN_VIDEOS).forEach(function (sid) {
    Object.keys(MAIN_VIDEOS[sid]).forEach(function (num) {
      var ch = findChapter(sid, parseInt(num, 10));
      if (!ch || ch.videoId) return;
      ch.videoId = MAIN_VIDEOS[sid][num].id;
      ch.videoTitle = MAIN_VIDEOS[sid][num].title;
    });
  });

  /* ---------- ADDITIONAL lectures (transcript-verified substance) ---------- */
  var EXTRA_VIDEOS = {
    "civpro": {
      "1": [
        { "id": "nG-tK3K3k8E", "title": "State and Federal Court Structures (@OwlOrder)" }
      ],
      "10": [
        { "id": "n-EftmuS6rA", "title": "Complex Litigation: Multi-Party Cases & Class Actions (@OwlOrder)" }
      ],
      "11": [
        { "id": "9nNCTlcLE1A", "title": "Discovery, Privilege & Sanctions Deep Dive (@OwlOrder)" },
        { "id": "pjWyppCPiSY", "title": "Discovery: Depositions and Physical Exams (@OwlOrder)" }
      ],
      "12": [
        { "id": "Qm-3-hBDXXw", "title": "Pretrial Conferences and Rule 41 Dismissals (@OwlOrder)" }
      ],
      "24": [
        { "id": "AjygQ9RYJo0", "title": "Civil Litigation Master Blueprint (@OwlOrder)" },
        { "id": "aIQCMiecRW0", "title": "Civil Litigation Review: Everything in One Place (@OwlOrder)" },
        { "id": "zrlorTa3Jl0", "title": "Civil Procedure Masterclass (@OwlOrder)" },
        { "id": "kcHlHG9Pzcw", "title": "Advanced Topics I (@OwlOrder)" },
        { "id": "vU7RtKvhGFU", "title": "Advanced Topics II (@OwlOrder)" },
        { "id": "aGHh3SnP1VA", "title": "Litigation Roadblocks: What Can Kill Your Case Early (@OwlOrder)" }
      ]
    },
    "conlaw": {
      "5": [
        { "id": "ZtLQhlhFh64", "title": "Fundamental Rights I: Privacy, Family, Marriage & Autonomy (@OwlOrder)" }
      ]
    },
    "contracts": {
      "4": [
        { "id": "HgYitm74DgI", "title": "Active Recall: Consideration, Reliance & Restitution (@OwlOrder)" }
      ],
      "6": [
        { "id": "C4VZ3V6ic2A", "title": "Limits of Freedom of Contract: Public Policy (@OwlOrder)" }
      ]
    },
    "evidence": {
      "19": [
        { "id": "lnfWJiftLmE", "title": "Master Formula: Mixed Evidence Problems (@OwlOrder)" }
      ]
    },
    "busassoc": {
      "2": [
        { "id": "fxpRoKXP2OQ", "title": "Partnership Fiduciary Duties (@OwlOrder)" }
      ]
    },
    "crim": {
      "20": [
        { "id": "y19plz9tBRE", "title": "Theft Offenses (@OwlOrder)" }
      ]
    },
    "torts": {
      "20": [
        { "id": "CwdeDFtiReM", "title": "Torts Exam Technique: Issue-Spotting and Analysis (@OwlOrder)" }
      ]
    }
  };
  Object.keys(EXTRA_VIDEOS).forEach(function (sid) {
    Object.keys(EXTRA_VIDEOS[sid]).forEach(function (num) {
      var ch = findChapter(sid, parseInt(num, 10));
      if (!ch) return;
      var seen = {};
      if (ch.videoId) seen[ch.videoId] = true;
      var extras = (ch.extraVideos || []).slice();
      extras.forEach(function (v) { seen[v.id] = true; });
      EXTRA_VIDEOS[sid][num].forEach(function (v) {
        if (seen[v.id]) return;
        seen[v.id] = true;
        extras.push({ id: v.id, title: v.title });
      });
      if (extras.length) ch.extraVideos = extras;
    });
  });
})();
