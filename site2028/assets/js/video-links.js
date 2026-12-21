/* BarForge @OwlOrder / @OwlOrderCaseFiles video links.
   Runs after app.js and expanded-lectures.js, before the first render
   (DOMContentLoaded), and patches SUBJECTS_DATA in place. It only ADDS
   YouTube videos matched from the two channels:
   - LECTURE_VIDEOS: @OwlOrder lectures matched to chapters that had no
     lecture video, by subject + lecture topic. Chapters that already had
     a video keep it; chapters with no matching @OwlOrder lecture keep
     their Ready-to-Record Script state.
   - REPLACE_LECTURE: the one chapter whose existing video duplicated
     another chapter's video (Civil Procedure ch. 29 reused ch. 1's);
     the @OwlOrder "Bar Bootcamp" lecture is the on-topic match for the
     final timed simulation.
   - CASE_AUDIO: @OwlOrderCaseFiles audio for a case whose brief names
     that case (Obergefell v. Hodges). Every other case already streams
     the @OwlOrderCaseFiles video for its own case and is left as is.
   Generic review videos that had been matched to specific chapters were
   removed so those chapters keep their Ready-to-Record Script state:
   Contracts ch. 20 ("Active Recall: Bar Exam Review"), Business
   Associations ch. 18 ("Review"), and Evidence ch. 20 ("Master Formula",
   which does not match that chapter's Objections Drill topic).
   - EXTRA_VIDEOS: additional lectures per chapter, after the chapter's
     main lecture. CIVIL PROCEDURE was re-matched BY SUBSTANCE on
     2026-11-13 (the earlier title/topic pass for civpro was removed):
     each chapter's own lecture materials (Resources, summary, case
     brief, rules) were read to fix the doctrine the chapter teaches,
     and the actual transcript (YouTube auto-subtitles via yt-dlp) of
     every one of the 62 @OwlOrder Civil Procedure videos was checked
     for what the video really teaches. A video is listed for a civpro
     chapter ONLY where its transcript substantively teaches that
     chapter's doctrine — e.g. ch. 14 and ch. 23 gain "Claim & Issue
     Preclusion Explained" (4kKCvnvaBNk), whose transcript teaches
     claim/issue preclusion and offensive nonmutual preclusion, while
     neither "Lecture 14" video does (Arbitration & Settlements;
     Pleading Standards — the latter verified into ch. 8 instead);
     "Discovery Disputes and the Erie Doctrine" (BDSPcu8n8w4) sits in
     ch. 15 because its transcript is Erie-dominant despite its title.
     Survey/review lectures and videos whose transcripts only mention a
     doctrine in passing were NOT added, so civpro chs. 13, 16, 22, 24,
     25, 26, 27, 28, and 29 carry no additional lectures. The other
     eight subjects still carry the earlier topic-based pass, untouched.
     Nothing already on a chapter is removed or replaced.
   No existing content is removed or rewritten. */
(function () {
  var LECTURE_VIDEOS = {
  "civpro": {
    "16": {
      "id": "NUaVNVkPXzo",
      "title": "Post-Trial Procedure: Rules 50, 59, 60 (@OwlOrder)"
    },
    "19": {
      "id": "P4lvAkLi7Gs",
      "title": "Rules 12, 8, and 11 Explained (@OwlOrder)"
    },
    "20": {
      "id": "iKb3yKSxNKs",
      "title": "Amending Pleadings and Relation Back (@OwlOrder)"
    },
    "21": {
      "id": "fuxBUSYGdQk",
      "title": "Class Actions and Supplemental Jurisdiction (@OwlOrder)"
    },
    "22": {
      "id": "4N7qaIhlBYk",
      "title": "Interpleader and Class Actions (@OwlOrder)"
    },
    "26": {
      "id": "eVjwjvvrieQ",
      "title": "Transient Jurisdiction and Long-Arm Statutes (@OwlOrder)"
    },
    "27": {
      "id": "q2AJINPX4ac",
      "title": "Service of Process and Venue (@OwlOrder)"
    },
    "28": {
      "id": "WmanGXnYlVU",
      "title": "Pleading, Default, and Rule 12 Motions (@OwlOrder)"
    }
  },
  "contracts": {
    "14": {
      "id": "f0CHB9MkyCU",
      "title": "Standard Form Contracts and UCC 2-207 (@OwlOrder)"
    },
    "16": {
      "id": "CvflN8Us1xc",
      "title": "Contract Performance Explained (@OwlOrder)"
    },
    "17": {
      "id": "4hPkK7as2bo",
      "title": "Contract Remedies & UCC Explained (@OwlOrder)"
    },
    "18": {
      "id": "pbD0wbQyKzA",
      "title": "Discharge By Assent (@OwlOrder)"
    },
    "19": {
      "id": "T-0EAIB4FDg",
      "title": "Breach and Repudiation (@OwlOrder)"
    }
  },
  "torts": {
    "9": {
      "id": "VhvZHQzkvxg",
      "title": "Liability for Emotional Harm (@OwlOrder)"
    },
    "10": {
      "id": "VIWihJdQ7wo",
      "title": "Survival Actions and Wrongful Death (@OwlOrder)"
    },
    "11": {
      "id": "NgPWFopoKj4",
      "title": "Joint Tortfeasors: Contribution, Indemnity & Release (@OwlOrder)"
    },
    "12": {
      "id": "cl-9o5vKl8g",
      "title": "Negligence Defenses: Comparative Fault & Assumption of Risk (@OwlOrder)"
    },
    "13": {
      "id": "nI1voVO6qwA",
      "title": "Strict & Products Liability (@OwlOrder)"
    },
    "14": {
      "id": "HSjYrfXpnAo",
      "title": "Nuisance and Apportionment of Liability (@OwlOrder)"
    },
    "15": {
      "id": "JVeXkSj9V_I",
      "title": "Fraud & Misrepresentation (@OwlOrder)"
    },
    "16": {
      "id": "WAfq27iDkH0",
      "title": "Economic Torts: Interference & Malicious Prosecution (@OwlOrder)"
    },
    "17": {
      "id": "N7nmuxo02AE",
      "title": "The Element of Duty in Tort Law (@OwlOrder)"
    },
    "18": {
      "id": "ERa3WbGlEm8",
      "title": "Negligence Per Se & Res Ipsa Loquitur (@OwlOrder)"
    },
    "19": {
      "id": "Pt8XNnk101Q",
      "title": "Tort Damages & Remedies (@OwlOrder)"
    },
    "20": {
      "id": "V7AXA-UPa4k",
      "title": "The Restatement of Torts in Review (@OwlOrder)"
    }
  },
  "busassoc": {
    "6": {
      "id": "aJTs9WFosWQ",
      "title": "LPs & LLPs Explained (@OwlOrder)"
    },
    "7": {
      "id": "MSgYX-Ez6DM",
      "title": "Agency and Business Forms (@OwlOrder)"
    },
    "8": {
      "id": "V7L0Q3a5euA",
      "title": "Partnership Authority & Management (@OwlOrder)"
    },
    "9": {
      "id": "LsZKNsZ3BQ8",
      "title": "Shareholder Voting and the Proxy Machine (@OwlOrder)"
    },
    "12": {
      "id": "dspk32zSLEo",
      "title": "Shareholder Litigation (@OwlOrder)"
    },
    "14": {
      "id": "8RFje60tYI8",
      "title": "Federal Securities Regulation and Exemptions (@OwlOrder)"
    },
    "16": {
      "id": "aiv91GBG0gI",
      "title": "LLC Management & Member Rights (@OwlOrder)"
    }
  },
  "crim": {
    "6": {
      "id": "Dfe3vCq5ZA4",
      "title": "Justifications & Excuses (@OwlOrder)"
    },
    "7": {
      "id": "GUFA9TRHh_0",
      "title": "Mental Condition Defenses (@OwlOrder)"
    },
    "8": {
      "id": "SIoWmtPTv9s",
      "title": "Suppression & Remedies (@OwlOrder)"
    },
    "9": {
      "id": "6SnvFNAMYbw",
      "title": "Fourth Amendment (@OwlOrder)"
    },
    "10": {
      "id": "K2DKGIoVs_U",
      "title": "Warrant Exceptions I (@OwlOrder)"
    },
    "11": {
      "id": "B_yImlulngg",
      "title": "Warrants Demystified (@OwlOrder)"
    },
    "12": {
      "id": "aMPNWGw036w",
      "title": "Miranda & Interrogation (@OwlOrder)"
    },
    "14": {
      "id": "bp1BR2RjidY",
      "title": "From Accusation to Trial (@OwlOrder)"
    },
    "16": {
      "id": "_DsGI8KtRRI",
      "title": "Trial, Proof & Rights (@OwlOrder)"
    },
    "19": {
      "id": "cZQBIu3kmCA",
      "title": "Criminal Procedure Masterclass (@OwlOrder)"
    }
  },
  "evidence": {
    "6": {
      "id": "TbZKvdvFIDo",
      "title": "Evidentiary Privileges (@OwlOrder)"
    },
    "7": {
      "id": "l7c0oO0fIAM",
      "title": "Article X Masterclass (@OwlOrder)"
    },
    "8": {
      "id": "bn_-Cnv5QC0",
      "title": "Confrontation Clause (@OwlOrder)"
    },
    "9": {
      "id": "tZOhMEVvBzA",
      "title": "Architecture of Proof (@OwlOrder)"
    },
    "11": {
      "id": "--G3MDb50gw",
      "title": "Hearsay Exceptions: FRE 803 (@OwlOrder)"
    },
    "12": {
      "id": "FZX1TCQpnTg",
      "title": "Records & Residual Hearsay (@OwlOrder)"
    },
    "13": {
      "id": "WaHqNwTq4Kw",
      "title": "FRE 804 Masterclass (@OwlOrder)"
    },
    "18": {
      "id": "jr-7PLRIWvw",
      "title": "Impeachment & Credibility (@OwlOrder)"
    },
    "19": {
      "id": "dHZztUxI_xM",
      "title": "Masterclass: Trial Practice (@OwlOrder)"
    }
  },
  "conlaw": {
    "6": {
      "id": "itRCkDlySI8",
      "title": "Administrative Action (@OwlOrder)"
    },
    "9": {
      "id": "tiCTjdoSIbo",
      "title": "State Action & Incorporation (@OwlOrder)"
    },
    "10": {
      "id": "lDfgjzyCKOs",
      "title": "Equal Protection & Race (@OwlOrder)"
    },
    "11": {
      "id": "LWGEkdsFKjc",
      "title": "First Amendment: Speech (@OwlOrder)"
    },
    "12": {
      "id": "TlGPms_OwAA",
      "title": "First Amendment Matrix (@OwlOrder)"
    },
    "13": {
      "id": "lhWaaIdij0E",
      "title": "The Free Exercise Clause (@OwlOrder)"
    },
    "16": {
      "id": "OT-638loNBA",
      "title": "Procedural Due Process (@OwlOrder)"
    },
    "18": {
      "id": "WDFm1n39RFk",
      "title": "Presidential Power (@OwlOrder)"
    },
    "19": {
      "id": "Pvyg9mBpQJQ",
      "title": "Limits (@OwlOrder)"
    },
    "20": {
      "id": "dCk5ASeNNvc",
      "title": "Constitutional Remedies (@OwlOrder)"
    }
  },
  "property": {
    "6": {
      "id": "i4U1Ejgv1I4",
      "title": "Adverse Possession (@OwlOrder)"
    },
    "7": {
      "id": "wmUqrVbnkvw",
      "title": "Future Interests (@OwlOrder)"
    },
    "9": {
      "id": "-XLDhIasuRY",
      "title": "Landlord-Tenant Law (@OwlOrder)"
    },
    "10": {
      "id": "fMaoQevT8wM",
      "title": "Easements (@OwlOrder)"
    },
    "11": {
      "id": "4ifw9iES-fI",
      "title": "Nuisance, Trespass & Natural Rights (@OwlOrder)"
    },
    "12": {
      "id": "2llL6571Uss",
      "title": "Mortgages (@OwlOrder)"
    },
    "13": {
      "id": "Mk9p2l89kas",
      "title": "Recording Acts (@OwlOrder)"
    },
    "14": {
      "id": "VQQtaamF5bU",
      "title": "Real Estate Closings (@OwlOrder)"
    },
    "15": {
      "id": "BIBWUpcpclA",
      "title": "Rights Incident to Land (@OwlOrder)"
    },
    "16": {
      "id": "E-WlnweiKDo",
      "title": "Private Communities & HOAs (@OwlOrder)"
    },
    "17": {
      "id": "xKgyWM5IRlE",
      "title": "Zoning & Takings (@OwlOrder)"
    },
    "19": {
      "id": "md180Fc4GoM",
      "title": "Property Law Crash Course (@OwlOrder)"
    },
    "20": {
      "id": "yk_LD0oBp8Q",
      "title": "Real Property Exam Method (@OwlOrder)"
    }
  },
  "family": {
    "7": {
      "id": "BprOiHFRBqg",
      "title": "Equitable Distribution (@OwlOrder)"
    },
    "8": {
      "id": "ccVlQo29GOM",
      "title": "Spousal Maintenance (@OwlOrder)"
    },
    "9": {
      "id": "8VnnxE4lIrc",
      "title": "Child Support Guidelines (@OwlOrder)"
    },
    "10": {
      "id": "xLe5w9JbI6g",
      "title": "Custody: Best Interests & Emergency Orders (@OwlOrder)"
    },
    "11": {
      "id": "AXvIftFoqE4",
      "title": "Parentage (@OwlOrder)"
    },
    "12": {
      "id": "yk6XZe-zp0s",
      "title": "Adoption (@OwlOrder)"
    },
    "14": {
      "id": "-uwA4nDtyuY",
      "title": "Termination of Parental Rights & ICWA (@OwlOrder)"
    },
    "17": {
      "id": "lUAIQt-Zg28",
      "title": "Interstate Enforcement (UIFSA) (@OwlOrder)"
    },
    "20": {
      "id": "8ot5M2zOa5o",
      "title": "Family Law Exam Method (@OwlOrder)"
    }
  }
};
  var REPLACE_LECTURE = {
  "civpro": {
    "29": {
      "id": "Fh0qwEkm_KA",
      "title": "Bar Bootcamp (@OwlOrder)"
    }
  }
};
  var CASE_AUDIO = { "family": { "2": "QfpiTZoxuEg" } };

  function findSubject(id) {
    for (var i = 0; i < SUBJECTS_DATA.length; i++) {
      if (SUBJECTS_DATA[i].id === id) return SUBJECTS_DATA[i];
    }
    return null;
  }
  function applyMap(map, onlyEmpty) {
    Object.keys(map).forEach(function (sid) {
      var subj = findSubject(sid);
      if (!subj) return;
      subj.chapters.forEach(function (ch) {
        var m = map[sid][ch.num];
        if (!m) return;
        if (onlyEmpty && ch.videoId) return;
        ch.videoId = m.id;
        ch.videoTitle = m.title;
      });
    });
  }
  applyMap(LECTURE_VIDEOS, true);
  applyMap(REPLACE_LECTURE, false);
  Object.keys(CASE_AUDIO).forEach(function (sid) {
    var subj = findSubject(sid);
    if (!subj) return;
    subj.chapters.forEach(function (ch) {
      var id = CASE_AUDIO[sid][ch.num];
      if (!id) return;
      if (ch.caseBrief) ch.caseBrief.audioVideoId = id;
      if (ch.caseTitle) ch.caseAudioId = id;
    });
  });

  var EXTRA_VIDEOS = {
  "civpro": {
    "1": [
      { "id": "k4qvxncLRoQ", "title": "Diversity Jurisdiction Basics (@OwlOrder)" },
      { "id": "GGi9kZij6uI", "title": "Corporate Citizenship and Amount in Controversy (@OwlOrder)" },
      { "id": "lH1qOk96GcU", "title": "Subject-Matter Jurisdiction: The Federal Court Power Test (@OwlOrder)" }
    ],
    "2": [
      { "id": "Aq6inZI17TM", "title": "Supplemental Jurisdiction and Discovery (@OwlOrder)" },
      { "id": "_DL4yFAq804", "title": "Removal, Remand, and Personal Jurisdiction (@OwlOrder)" },
      { "id": "fuxBUSYGdQk", "title": "Class Actions and Supplemental Jurisdiction (@OwlOrder)" }
    ],
    "3": [
      { "id": "Ul6AhGR6LG8", "title": "Federal-Question Jurisdiction (@OwlOrder)" }
    ],
    "4": [
      { "id": "Fb3QibjhneU", "title": "Evolution of Personal Jurisdiction (@OwlOrder)" },
      { "id": "HZw_4BOoSDc", "title": "Specific Jurisdiction and Stream of Commerce (@OwlOrder)" },
      { "id": "CqIelVhIPf4", "title": "Specific Jurisdiction: Relatedness, Internet (@OwlOrder)" },
      { "id": "eVjwjvvrieQ", "title": "Transient Jurisdiction and Long-Arm Statutes (@OwlOrder)" }
    ],
    "5": [
      { "id": "AkQMAUM3bYk", "title": "Internet Contacts, General Jurisdiction (@OwlOrder)" },
      { "id": "9O4HYlXj4xo", "title": "Personal Jurisdiction: The 3-Step Funnel (@OwlOrder)" },
      { "id": "eVjwjvvrieQ", "title": "Transient Jurisdiction and Long-Arm Statutes (@OwlOrder)" }
    ],
    "6": [
      { "id": "TSh4BFol1Rs", "title": "Rule 4(k) and Service of Process (@OwlOrder)" },
      { "id": "q2AJINPX4ac", "title": "Service of Process and Venue (@OwlOrder)" },
      { "id": "uIjqL01JoJc", "title": "Service of Process: How Notice Makes a Lawsuit Valid (@OwlOrder)" }
    ],
    "7": [
      { "id": "IekLT67WjcQ", "title": "Venue Transfers and Notice Pleading (@OwlOrder)" },
      { "id": "3AmYvZ1u_vU", "title": "Venue Blueprint: Where Can a Federal Lawsuit Be Filed? (@OwlOrder)" },
      { "id": "q2AJINPX4ac", "title": "Service of Process and Venue (@OwlOrder)" }
    ],
    "8": [
      { "id": "-nZqVC5wMX4", "title": "Pleading Standards: The Plausibility Threshold (@OwlOrder)" },
      { "id": "WmanGXnYlVU", "title": "Pleading, Default, and Rule 12 Motions (@OwlOrder)" },
      { "id": "P4lvAkLi7Gs", "title": "Rules 12, 8, and 11 Explained (@OwlOrder)" },
      { "id": "6fZdgtepdvA", "title": "Rule 11 Sanctions and Rule 15 Amendments (@OwlOrder)" },
      { "id": "J7EpjRhcU5k", "title": "Federal Pleading Lifecycle: From Complaint to Answer (@OwlOrder)" },
      { "id": "iKb3yKSxNKs", "title": "Amending Pleadings and Relation Back (@OwlOrder)" }
    ],
    "9": [
      { "id": "ksSLvwu7_7E", "title": "Joinder of Claims and Parties (@OwlOrder)" },
      { "id": "nrCiiqd2UF0", "title": "Complex Joinder: Rules 14, 19, and 24 (@OwlOrder)" },
      { "id": "x2aFbZDDi1I", "title": "Impleader & Intervention Explained: Rules 14 and 24 (@OwlOrder)" },
      { "id": "PSO9GCEyH7o", "title": "Joinder of Parties and Claims (@OwlOrder)" }
    ],
    "10": [
      { "id": "fuxBUSYGdQk", "title": "Class Actions and Supplemental Jurisdiction (@OwlOrder)" },
      { "id": "4N7qaIhlBYk", "title": "Interpleader and Class Actions (@OwlOrder)" }
    ],
    "11": [
      { "id": "accysPM745w", "title": "Discovery Scope, Privilege, and Hickman (@OwlOrder)" },
      { "id": "wMPNkld7vmg", "title": "Discovery: Experts, Disclosures, E-Discovery (@OwlOrder)" }
    ],
    "12": [
      { "id": "KeHEqZMMeJY", "title": "Dismissals and Summary Judgment (@OwlOrder)" },
      { "id": "S3IpJmhz--o", "title": "Summary Judgment Explained: Rule 56 & Pretrial (@OwlOrder)" },
      { "id": "6OvAaCGnwRQ", "title": "The Civil Jury: Selection Through Rule 50 (@OwlOrder)" },
      { "id": "ESUICcECnds", "title": "Rules 49, 50, and 51: Verdicts (@OwlOrder)" },
      { "id": "bvk-hTvJsF4", "title": "How Lawsuits Actually End (@OwlOrder)" }
    ],
    "14": [
      { "id": "4kKCvnvaBNk", "title": "Claim & Issue Preclusion Explained (@OwlOrder)" }
    ],
    "15": [
      { "id": "SwgdXXI-rgQ", "title": "Erie, Hanna, and the Rules Enabling Act (@OwlOrder)" },
      { "id": "W-p3rcRdPk4", "title": "The Erie Doctrine and Its Progeny (@OwlOrder)" },
      { "id": "0EDwn0jl6e8", "title": "Erie Doctrine: When Federal Courts Must Apply State Law (@OwlOrder)" },
      { "id": "BDSPcu8n8w4", "title": "Discovery Disputes and the Erie Doctrine (@OwlOrder)" }
    ],
    "17": [
      { "id": "Aq6inZI17TM", "title": "Supplemental Jurisdiction and Discovery (@OwlOrder)" },
      { "id": "nrCiiqd2UF0", "title": "Complex Joinder: Rules 14, 19, and 24 (@OwlOrder)" },
      { "id": "x2aFbZDDi1I", "title": "Impleader & Intervention Explained: Rules 14 and 24 (@OwlOrder)" }
    ],
    "18": [
      { "id": "wMPNkld7vmg", "title": "Discovery: Experts, Disclosures, E-Discovery (@OwlOrder)" },
      { "id": "r1AvGgGObYk", "title": "E-Discovery & Spoliation Explained (@OwlOrder)" }
    ],
    "19": [
      { "id": "WmanGXnYlVU", "title": "Pleading, Default, and Rule 12 Motions (@OwlOrder)" },
      { "id": "J7EpjRhcU5k", "title": "Federal Pleading Lifecycle: From Complaint to Answer (@OwlOrder)" }
    ],
    "20": [
      { "id": "J7EpjRhcU5k", "title": "Federal Pleading Lifecycle: From Complaint to Answer (@OwlOrder)" }
    ],
    "21": [
      { "id": "ycANwPaR0nQ", "title": "Advanced Civil Procedure: The Hardest Topics Explained (@OwlOrder)" }
    ],
    "23": [
      { "id": "4kKCvnvaBNk", "title": "Claim & Issue Preclusion Explained (@OwlOrder)" }
    ]
  },
  "contracts": {
    "1": [
      { "id": "nL5zDJP4634", "title": "American Contract Law Foundations (@OwlOrder)" },
      { "id": "ru2VAljQNks", "title": "Formation: What Makes a Promise Binding (@OwlOrder)" }
    ],
    "2": [
      { "id": "BvUSJCs41MU", "title": "Anatomy of a Contract: Mutual Assent (@OwlOrder)" },
      { "id": "YVHPynzFc3E", "title": "Contract Formation and Mutual Assent (@OwlOrder)" },
      { "id": "9Y9ThuM06cQ", "title": "Assent & Capacity in Contract Law (@OwlOrder)" },
      { "id": "C8zaZEPZmcs", "title": "Termination & Revocation of Contracts (@OwlOrder)" }
    ],
    "3": [
      { "id": "f0CHB9MkyCU", "title": "Standard Form Contracts and UCC 2-207 (@OwlOrder)" },
      { "id": "xkJ8kc1ggI4", "title": "UCC Article 2 I: Formation & Battle of the Forms (@OwlOrder)" }
    ],
    "4": [
      { "id": "C-57Lf0epm0", "title": "Consideration and Bargained-for Exchange (@OwlOrder)" },
      { "id": "DBSTWUNbVlI", "title": "Consideration (@OwlOrder)" },
      { "id": "Ntszk8wcItQ", "title": "Promissory Estoppel (@OwlOrder)" },
      { "id": "hNSBKFMa66Q", "title": "Consideration, Promissory Estoppel & Quasi-Contract (@OwlOrder)" }
    ],
    "5": [
      { "id": "aSCT333Z0rg", "title": "Statute of Frauds: Bar Exam Prep (@OwlOrder)" },
      { "id": "k1aZW3pKuHQ", "title": "The Statute of Frauds (@OwlOrder)" },
      { "id": "SktzMbJbXA4", "title": "The Statute of Frauds (@OwlOrder)" }
    ],
    "6": [
      { "id": "_0CpFlnTF8Q", "title": "Defenses I: Mistake, Fraud & Misrepresentation (@OwlOrder)" },
      { "id": "UYrtlc7MEA0", "title": "Defenses II: Duress, Undue Influence & Unconscionability (@OwlOrder)" },
      { "id": "umGnGKBrQDU", "title": "Mistake (@OwlOrder)" },
      { "id": "sRSRW1pTPik", "title": "Misrepresentation and Contract Defenses (@OwlOrder)" },
      { "id": "ABWATLMjI2o", "title": "Defenses to Contract Enforcement (@OwlOrder)" },
      { "id": "4nnRTYqIbB0", "title": "Incapacity in Contract Law (@OwlOrder)" },
      { "id": "B8ZqlvrRNQs", "title": "Mistake, Impracticability, and Frustration of Purpose (@OwlOrder)" }
    ],
    "7": [
      { "id": "CBd1IOFeXpk", "title": "Parol Evidence Rule Blueprint (@OwlOrder)" },
      { "id": "uhZEindJMOE", "title": "The Parol Evidence Rule (@OwlOrder)" },
      { "id": "g1QIUiHU9QM", "title": "Contract Interpretation (@OwlOrder)" },
      { "id": "A55Mm6Sgd-U", "title": "Interpretation and Construction of Agreements (@OwlOrder)" },
      { "id": "L__15hLGndU", "title": "Contract Interpretation: Ambiguity & Construction Rules (@OwlOrder)" }
    ],
    "8": [
      { "id": "362Z5tNeU_o", "title": "Conditions, Substantial Performance & Excuse (@OwlOrder)" },
      { "id": "XiumeDIG2-M", "title": "Contract Architecture: Promises and Conditions (@OwlOrder)" },
      { "id": "CvflN8Us1xc", "title": "Contract Performance Explained (@OwlOrder)" }
    ],
    "9": [
      { "id": "B-yz4q4JMPY", "title": "Breach & Repudiation in Contract Law (@OwlOrder)" },
      { "id": "T-0EAIB4FDg", "title": "Breach and Repudiation (@OwlOrder)" },
      { "id": "d6e0cRYRJLI", "title": "Breach of Contract (@OwlOrder)" }
    ],
    "10": [
      { "id": "D6BzHWmHHZ8", "title": "Impossibility, Impracticability & Discharge (@OwlOrder)" },
      { "id": "uqTNNZuGTMg", "title": "Impracticability and Frustration of Purpose (@OwlOrder)" },
      { "id": "B8ZqlvrRNQs", "title": "Mistake, Impracticability, and Frustration of Purpose (@OwlOrder)" }
    ],
    "11": [
      { "id": "KMVWHvI2ehs", "title": "Remedies for Breach (@OwlOrder)" },
      { "id": "5YaI9_fJ51I", "title": "Contract Remedies: The Expectation Interest (@OwlOrder)" },
      { "id": "B3W2ZgP-v0o", "title": "Unjust Enrichment and Restitution (@OwlOrder)" },
      { "id": "p_GsPGNaVV4", "title": "UCC Remedies & Restitution (@OwlOrder)" },
      { "id": "4hPkK7as2bo", "title": "Contract Remedies & UCC Explained (@OwlOrder)" }
    ],
    "12": [
      { "id": "G8fGgj_nxcw", "title": "Third-Party Rights Bootcamp (@OwlOrder)" },
      { "id": "pZSdgrpSJvg", "title": "Third-Party Beneficiaries (@OwlOrder)" },
      { "id": "ia5qVFIwTVs", "title": "Assignment and Delegation (@OwlOrder)" },
      { "id": "hQ_e9rqG9H8", "title": "Joint and Several Promisors (@OwlOrder)" },
      { "id": "UU2Rmq-1BlM", "title": "Third-Party Contract Rights (@OwlOrder)" }
    ],
    "13": [
      { "id": "4rkAOwbjoXM", "title": "The Lifecycle of a Deal (@OwlOrder)" }
    ],
    "14": [
      { "id": "xkJ8kc1ggI4", "title": "UCC Article 2 I: Formation & Battle of the Forms (@OwlOrder)" }
    ],
    "15": [
      { "id": "1uiKUVNmMGQ", "title": "UCC Article 2 II: Warranties & Risk of Loss (@OwlOrder)" }
    ],
    "16": [
      { "id": "1uiKUVNmMGQ", "title": "UCC Article 2 II: Warranties & Risk of Loss (@OwlOrder)" }
    ],
    "17": [
      { "id": "p_GsPGNaVV4", "title": "UCC Remedies & Restitution (@OwlOrder)" },
      { "id": "KMVWHvI2ehs", "title": "Remedies for Breach (@OwlOrder)" },
      { "id": "5YaI9_fJ51I", "title": "Contract Remedies: The Expectation Interest (@OwlOrder)" }
    ],
    "19": [
      { "id": "B-yz4q4JMPY", "title": "Breach & Repudiation in Contract Law (@OwlOrder)" },
      { "id": "d6e0cRYRJLI", "title": "Breach of Contract (@OwlOrder)" }
    ],
    "20": [
      { "id": "4rkAOwbjoXM", "title": "The Lifecycle of a Deal (@OwlOrder)" },
      { "id": "nL5zDJP4634", "title": "American Contract Law Foundations (@OwlOrder)" }
    ]
  },
  "torts": {
    "1": [
      { "id": "d5ygGz-3REg", "title": "Intentional Torts Part 2 (@OwlOrder)" },
      { "id": "cRd-uGvtM90", "title": "Mastering Intentional Torts (@OwlOrder)" },
      { "id": "yZlj9TamIo0", "title": "Intentional Torts: Battery and Assault (@OwlOrder)" },
      { "id": "hR7cFbIfuKo", "title": "Intentional Harm: Trespass and Conversion (@OwlOrder)" },
      { "id": "Co80EryXHqc", "title": "Legal Duty (@OwlOrder)" },
      { "id": "N7nmuxo02AE", "title": "The Element of Duty in Tort Law (@OwlOrder)" },
      { "id": "_d1UVybqMBc", "title": "Duty & Land Entrants in Negligence (@OwlOrder)" }
    ],
    "2": [
      { "id": "cRd-uGvtM90", "title": "Mastering Intentional Torts (@OwlOrder)" },
      { "id": "yZlj9TamIo0", "title": "Intentional Torts: Battery and Assault (@OwlOrder)" },
      { "id": "6jDJsdhufpk", "title": "Affirmative Defenses in Torts (@OwlOrder)" },
      { "id": "bB2dfEzWoEU", "title": "Tort Defenses and the Negligence Standard (@OwlOrder)" }
    ],
    "3": [
      { "id": "cVad3EQzcM0", "title": "Negligence: The Standard of Care (@OwlOrder)" },
      { "id": "xK2Viw_a-y4", "title": "Breach of Duty in Negligence (@OwlOrder)" },
      { "id": "bB2dfEzWoEU", "title": "Tort Defenses and the Negligence Standard (@OwlOrder)" },
      { "id": "ERa3WbGlEm8", "title": "Negligence Per Se & Res Ipsa Loquitur (@OwlOrder)" },
      { "id": "6fcRnNLBx6o", "title": "Negligence Per Se and Res Ipsa Loquitur (@OwlOrder)" }
    ],
    "4": [
      { "id": "W1ENqUvTIVA", "title": "Causation in Tort Law (@OwlOrder)" },
      { "id": "xGAfA2gVCgU", "title": "Causation in Fact (@OwlOrder)" },
      { "id": "EbYN7b7kYNY", "title": "Causation and Liability (@OwlOrder)" }
    ],
    "5": [
      { "id": "USFBxVL1cvw", "title": "Proximate Cause (@OwlOrder)" },
      { "id": "W1ENqUvTIVA", "title": "Causation in Tort Law (@OwlOrder)" },
      { "id": "EbYN7b7kYNY", "title": "Causation and Liability (@OwlOrder)" }
    ],
    "6": [
      { "id": "nI1voVO6qwA", "title": "Strict & Products Liability (@OwlOrder)" },
      { "id": "NwCKB0TKEsE", "title": "Products Liability (@OwlOrder)" }
    ],
    "7": [
      { "id": "nzoPPyMOB0E", "title": "Defamation & Privacy Torts (@OwlOrder)" }
    ],
    "8": [
      { "id": "nzoPPyMOB0E", "title": "Defamation & Privacy Torts (@OwlOrder)" },
      { "id": "WAfq27iDkH0", "title": "Economic Torts: Interference & Malicious Prosecution (@OwlOrder)" },
      { "id": "o5y4K2676m0", "title": "Vicarious Liability (@OwlOrder)" }
    ],
    "10": [
      { "id": "fiC7D_XaSaA", "title": "Survival, Wrongful Death & Immunities (@OwlOrder)" },
      { "id": "CEz4c243nw8", "title": "Personal Injury and Wrongful Death Damages (@OwlOrder)" }
    ],
    "11": [
      { "id": "xJfycSIPR-Q", "title": "Contribution and Indemnity Among Joint Tortfeasors (@OwlOrder)" },
      { "id": "HSjYrfXpnAo", "title": "Nuisance and Apportionment of Liability (@OwlOrder)" }
    ],
    "12": [
      { "id": "KCgV3EyUuV4", "title": "Comparative Negligence and Loss Allocation (@OwlOrder)" },
      { "id": "QLZjdRxYqEQ", "title": "Assumption of Risk (@OwlOrder)" }
    ],
    "14": [
      { "id": "zeHBWdy_lyI", "title": "Nuisance in Tort Law (@OwlOrder)" },
      { "id": "yBIWZST7AIo", "title": "Property Torts Explained (@OwlOrder)" },
      { "id": "leHvS3_wURg", "title": "Property Torts: Trespass and Conversion (@OwlOrder)" },
      { "id": "hR7cFbIfuKo", "title": "Intentional Harm: Trespass and Conversion (@OwlOrder)" }
    ],
    "15": [
      { "id": "WAfq27iDkH0", "title": "Economic Torts: Interference & Malicious Prosecution (@OwlOrder)" }
    ],
    "17": [
      { "id": "_d1UVybqMBc", "title": "Duty & Land Entrants in Negligence (@OwlOrder)" }
    ],
    "18": [
      { "id": "6fcRnNLBx6o", "title": "Negligence Per Se and Res Ipsa Loquitur (@OwlOrder)" }
    ],
    "19": [
      { "id": "CEz4c243nw8", "title": "Personal Injury and Wrongful Death Damages (@OwlOrder)" }
    ],
    "20": [
      { "id": "W4FEMvV4y0M", "title": "Introduction to the Restatement of Torts (@OwlOrder)" },
      { "id": "LBD2xr1OrZ8", "title": "Trial Advocate's War Room: Torts (@OwlOrder)" }
    ]
  },
  "busassoc": {
    "1": [
      { "id": "WbZwsVosSDc", "title": "Actual Authority in Agency Law (@OwlOrder)" },
      { "id": "GeqXgtEKvRw", "title": "Apparent Authority & Ratification (@OwlOrder)" },
      { "id": "Ps7iSG1d4KQ", "title": "Agent & Principal Liability (@OwlOrder)" },
      { "id": "10r6LyyBN0s", "title": "Vicarious Liability in Agency (@OwlOrder)" },
      { "id": "MSgYX-Ez6DM", "title": "Agency and Business Forms (@OwlOrder)" }
    ],
    "2": [
      { "id": "196kg3ceqNM", "title": "Partnership Formation (@OwlOrder)" },
      { "id": "V7L0Q3a5euA", "title": "Partnership Authority & Management (@OwlOrder)" },
      { "id": "zTQ0XBhza6g", "title": "Partnership Liability (@OwlOrder)" }
    ],
    "3": [
      { "id": "3zpfmFAn8bA", "title": "Corporate Formation (@OwlOrder)" },
      { "id": "vdugOklQ74c", "title": "Incorporation and the Internal Affairs Doctrine (@OwlOrder)" },
      { "id": "_UvD7EyUdkM", "title": "Introduction to Corporate Law (@OwlOrder)" },
      { "id": "RWarc3iIZB8", "title": "Corporate Foundations and Agency Costs (@OwlOrder)" }
    ],
    "4": [
      { "id": "5Ri0DW5Z5wo", "title": "Corporate Decision-Making (@OwlOrder)" },
      { "id": "TRHbPAJ0OR8", "title": "Business Judgment Rule (@OwlOrder)" },
      { "id": "QU7QdufGR7M", "title": "Duty of Loyalty Masterclass (@OwlOrder)" },
      { "id": "dspk32zSLEo", "title": "Shareholder Litigation (@OwlOrder)" }
    ],
    "5": [
      { "id": "SuckWLUbuHw", "title": "LLC Formation & Operating Agreements (@OwlOrder)" },
      { "id": "LsZKNsZ3BQ8", "title": "Shareholder Voting and the Proxy Machine (@OwlOrder)" },
      { "id": "us2-b1eht8E", "title": "Judicial Protection of Shareholder Voting (@OwlOrder)" }
    ],
    "7": [
      { "id": "U7ibDn77VVc", "title": "Agency Relationships Explained (@OwlOrder)" },
      { "id": "GeqXgtEKvRw", "title": "Apparent Authority & Ratification (@OwlOrder)" },
      { "id": "Ps7iSG1d4KQ", "title": "Agent & Principal Liability (@OwlOrder)" }
    ],
    "8": [
      { "id": "zTQ0XBhza6g", "title": "Partnership Liability (@OwlOrder)" }
    ],
    "9": [
      { "id": "us2-b1eht8E", "title": "Judicial Protection of Shareholder Voting (@OwlOrder)" },
      { "id": "59e_7qCJg1c", "title": "Corporate Structure (@OwlOrder)" },
      { "id": "5Ri0DW5Z5wo", "title": "Corporate Decision-Making (@OwlOrder)" }
    ],
    "16": [
      { "id": "SuckWLUbuHw", "title": "LLC Formation & Operating Agreements (@OwlOrder)" },
      { "id": "N2DsZRhBHjE", "title": "LLC Duties & Liability (@OwlOrder)" }
    ],
    "18": [
      { "id": "Rak9EDMnCdU", "title": "Review (@OwlOrder)" }
    ]
  },
  "crim": {
    "1": [
      { "id": "qSW2lAReGyo", "title": "Homicide: Murder & Malice (@OwlOrder)" },
      { "id": "_BaLA0-lK_E", "title": "Homicide Legal Structures (@OwlOrder)" }
    ],
    "2": [
      { "id": "6QoD-uK9z7M", "title": "Homicide II: Degrees & Doctrines (@OwlOrder)" },
      { "id": "_BaLA0-lK_E", "title": "Homicide Legal Structures (@OwlOrder)" }
    ],
    "3": [
      { "id": "YKrJ_cRB538", "title": "Criminal Attempt (@OwlOrder)" },
      { "id": "YuuBJA1x8Bw", "title": "Inchoate Crimes Masterclass (@OwlOrder)" },
      { "id": "DPu-N6-zNt4", "title": "Accomplice Liability (@OwlOrder)" }
    ],
    "4": [
      { "id": "6SnvFNAMYbw", "title": "Fourth Amendment (@OwlOrder)" },
      { "id": "B_yImlulngg", "title": "Warrants Demystified (@OwlOrder)" },
      { "id": "K2DKGIoVs_U", "title": "Warrant Exceptions I (@OwlOrder)" },
      { "id": "EsQqXIsMj_c", "title": "Warrant Exceptions II (@OwlOrder)" }
    ],
    "5": [
      { "id": "aMPNWGw036w", "title": "Miranda & Interrogation (@OwlOrder)" }
    ],
    "7": [
      { "id": "Dfe3vCq5ZA4", "title": "Justifications & Excuses (@OwlOrder)" }
    ],
    "10": [
      { "id": "EsQqXIsMj_c", "title": "Warrant Exceptions II (@OwlOrder)" },
      { "id": "B_yImlulngg", "title": "Warrants Demystified (@OwlOrder)" }
    ],
    "11": [
      { "id": "6SnvFNAMYbw", "title": "Fourth Amendment (@OwlOrder)" }
    ],
    "14": [
      { "id": "cZQBIu3kmCA", "title": "Criminal Procedure Masterclass (@OwlOrder)" }
    ],
    "16": [
      { "id": "cZQBIu3kmCA", "title": "Criminal Procedure Masterclass (@OwlOrder)" }
    ],
    "19": [
      { "id": "SIoWmtPTv9s", "title": "Suppression & Remedies (@OwlOrder)" },
      { "id": "bp1BR2RjidY", "title": "From Accusation to Trial (@OwlOrder)" }
    ]
  },
  "evidence": {
    "1": [
      { "id": "IDuFd3AoQvs", "title": "Masterclass: Foundations (@OwlOrder)" },
      { "id": "mlVfvUuvfeQ", "title": "Core Doctrines (@OwlOrder)" },
      { "id": "tZOhMEVvBzA", "title": "Architecture of Proof (@OwlOrder)" }
    ],
    "2": [
      { "id": "QDTRLAnzXy0", "title": "Character, Acts & Habit (@OwlOrder)" },
      { "id": "1jT9fF1qDfM", "title": "Policy Exclusions in Evidence (@OwlOrder)" }
    ],
    "3": [
      { "id": "jr-7PLRIWvw", "title": "Impeachment & Credibility (@OwlOrder)" },
      { "id": "Zn-pP0bpnac", "title": "Witness Testimony Masterclass (@OwlOrder)" }
    ],
    "4": [
      { "id": "E8LzZ_zV1lY", "title": "FRE 801(d) Masterclass (@OwlOrder)" },
      { "id": "lIEtcJaC02g", "title": "Advanced Hearsay (@OwlOrder)" }
    ],
    "5": [
      { "id": "--G3MDb50gw", "title": "Hearsay Exceptions: FRE 803 (@OwlOrder)" },
      { "id": "WaHqNwTq4Kw", "title": "FRE 804 Masterclass (@OwlOrder)" },
      { "id": "bn_-Cnv5QC0", "title": "Confrontation Clause (@OwlOrder)" },
      { "id": "FZX1TCQpnTg", "title": "Records & Residual Hearsay (@OwlOrder)" },
      { "id": "lIEtcJaC02g", "title": "Advanced Hearsay (@OwlOrder)" }
    ],
    "7": [
      { "id": "IDuFd3AoQvs", "title": "Masterclass: Foundations (@OwlOrder)" }
    ],
    "10": [
      { "id": "TbZKvdvFIDo", "title": "Evidentiary Privileges (@OwlOrder)" }
    ],
    "11": [
      { "id": "lIEtcJaC02g", "title": "Advanced Hearsay (@OwlOrder)" }
    ],
    "12": [
      { "id": "lIEtcJaC02g", "title": "Advanced Hearsay (@OwlOrder)" }
    ],
    "13": [
      { "id": "FZX1TCQpnTg", "title": "Records & Residual Hearsay (@OwlOrder)" }
    ],
    "14": [
      { "id": "QDTRLAnzXy0", "title": "Character, Acts & Habit (@OwlOrder)" }
    ],
    "18": [
      { "id": "QDTRLAnzXy0", "title": "Character, Acts & Habit (@OwlOrder)" }
    ],
    "19": [
      { "id": "mlVfvUuvfeQ", "title": "Core Doctrines (@OwlOrder)" }
    ]
  },
  "conlaw": {
    "1": [
      { "id": "tS3texIdTT0", "title": "The Gatekeeper's Gauntlet (Judicial Power) (@OwlOrder)" },
      { "id": "y3da9NOOpEE", "title": "Congressional Power (@OwlOrder)" }
    ],
    "2": [
      { "id": "y3da9NOOpEE", "title": "Congressional Power (@OwlOrder)" }
    ],
    "3": [
      { "id": "WDFm1n39RFk", "title": "Presidential Power (@OwlOrder)" },
      { "id": "iylLGT9iQQ0", "title": "Federalism Masterclass (@OwlOrder)" }
    ],
    "4": [
      { "id": "lDfgjzyCKOs", "title": "Equal Protection & Race (@OwlOrder)" },
      { "id": "n3zjKkcKqiU", "title": "Equal Protection II (@OwlOrder)" }
    ],
    "5": [
      { "id": "ty_MIQvl2Tg", "title": "Substantive Due Process (@OwlOrder)" },
      { "id": "LWGEkdsFKjc", "title": "First Amendment: Speech (@OwlOrder)" }
    ],
    "6": [
      { "id": "4sBSKKL3Zy0", "title": "Separation of Powers (@OwlOrder)" },
      { "id": "WDFm1n39RFk", "title": "Presidential Power (@OwlOrder)" }
    ],
    "7": [
      { "id": "iylLGT9iQQ0", "title": "Federalism Masterclass (@OwlOrder)" }
    ],
    "8": [
      { "id": "y3da9NOOpEE", "title": "Congressional Power (@OwlOrder)" }
    ],
    "10": [
      { "id": "n3zjKkcKqiU", "title": "Equal Protection II (@OwlOrder)" }
    ],
    "11": [
      { "id": "TlGPms_OwAA", "title": "First Amendment Matrix (@OwlOrder)" }
    ],
    "12": [
      { "id": "LWGEkdsFKjc", "title": "First Amendment: Speech (@OwlOrder)" }
    ],
    "13": [
      { "id": "UpxooE2QunQ", "title": "The Establishment Clause (@OwlOrder)" }
    ],
    "19": [
      { "id": "tS3texIdTT0", "title": "The Gatekeeper's Gauntlet (Judicial Power) (@OwlOrder)" }
    ],
    "20": [
      { "id": "IKfNN54DKzs", "title": "Constitutional Architecture (@OwlOrder)" },
      { "id": "Pvyg9mBpQJQ", "title": "Limits (@OwlOrder)" }
    ]
  },
  "property": {
    "1": [
      { "id": "zLwmUox_Q_I", "title": "Bundle of Sticks (@OwlOrder)" },
      { "id": "hULO-O1SrWU", "title": "Freehold Estates (@OwlOrder)" },
      { "id": "pd6WZkBYevI", "title": "Present Estates (@OwlOrder)" },
      { "id": "xKgyWM5IRlE", "title": "Zoning & Takings (@OwlOrder)" }
    ],
    "2": [
      { "id": "O-zS6nGU-_8", "title": "Future Interests & RAP (@OwlOrder)" },
      { "id": "wmUqrVbnkvw", "title": "Future Interests (@OwlOrder)" },
      { "id": "DNLjHTG6FMs", "title": "Co-Ownership (@OwlOrder)" },
      { "id": "LoRw3-Da7cs", "title": "Concurrent Ownership (@OwlOrder)" },
      { "id": "yOLdTjAmzbY", "title": "Marital Estates (@OwlOrder)" }
    ],
    "3": [
      { "id": "-XLDhIasuRY", "title": "Landlord-Tenant Law (@OwlOrder)" },
      { "id": "J3IAF2xOlnI", "title": "Landlord-Tenant Law (@OwlOrder)" },
      { "id": "kZiQJ3JAdMQ", "title": "Lease Formation (@OwlOrder)" }
    ],
    "4": [
      { "id": "fMaoQevT8wM", "title": "Easements (@OwlOrder)" },
      { "id": "p_3lHLdghGc", "title": "Real Covenants (@OwlOrder)" },
      { "id": "PSQpD1vII54", "title": "Easements and Promises (@OwlOrder)" }
    ],
    "5": [
      { "id": "TTOeOHA-8-E", "title": "Land Sale Contracts (@OwlOrder)" },
      { "id": "GMXkMoMUHTM", "title": "Deeds (@OwlOrder)" },
      { "id": "Mk9p2l89kas", "title": "Recording Acts (@OwlOrder)" },
      { "id": "8sL3L3QxBO8", "title": "Land Contracts, Mortgages & Deeds (@OwlOrder)" },
      { "id": "DdtodPw46Cw", "title": "Recording Acts and Bona Fide Purchasers (@OwlOrder)" },
      { "id": "VQQtaamF5bU", "title": "Real Estate Closings (@OwlOrder)" }
    ],
    "6": [
      { "id": "NWn5KZ--bnI", "title": "Adverse Possession (@OwlOrder)" }
    ],
    "7": [
      { "id": "O-zS6nGU-_8", "title": "Future Interests & RAP (@OwlOrder)" }
    ],
    "8": [
      { "id": "O-zS6nGU-_8", "title": "Future Interests & RAP (@OwlOrder)" }
    ],
    "9": [
      { "id": "J3IAF2xOlnI", "title": "Landlord-Tenant Law (@OwlOrder)" },
      { "id": "kZiQJ3JAdMQ", "title": "Lease Formation (@OwlOrder)" }
    ],
    "10": [
      { "id": "PSQpD1vII54", "title": "Easements and Promises (@OwlOrder)" }
    ],
    "11": [
      { "id": "xKgyWM5IRlE", "title": "Zoning & Takings (@OwlOrder)" },
      { "id": "k0VMnFPUQnk", "title": "Zoning & Property Rights (@OwlOrder)" }
    ],
    "12": [
      { "id": "WEfXPMsMqWI", "title": "Foreclosure (@OwlOrder)" },
      { "id": "8sL3L3QxBO8", "title": "Land Contracts, Mortgages & Deeds (@OwlOrder)" }
    ],
    "13": [
      { "id": "DdtodPw46Cw", "title": "Recording Acts and Bona Fide Purchasers (@OwlOrder)" }
    ],
    "14": [
      { "id": "GMXkMoMUHTM", "title": "Deeds (@OwlOrder)" }
    ],
    "15": [
      { "id": "4ifw9iES-fI", "title": "Nuisance, Trespass & Natural Rights (@OwlOrder)" }
    ],
    "17": [
      { "id": "k0VMnFPUQnk", "title": "Zoning & Property Rights (@OwlOrder)" }
    ],
    "19": [
      { "id": "QN7kbKOSUxA", "title": "Property Law in Review (@OwlOrder)" }
    ],
    "20": [
      { "id": "QN7kbKOSUxA", "title": "Property Law in Review (@OwlOrder)" }
    ]
  },
  "family": {
    "1": [
      { "id": "-PjT76rsyQw", "title": "Premarital & Marital Agreements (@OwlOrder)" },
      { "id": "BprOiHFRBqg", "title": "Equitable Distribution (@OwlOrder)" },
      { "id": "F0w-HJ4dOAY", "title": "Child Custody (@OwlOrder)" }
    ],
    "2": [
      { "id": "YEkbeyeCz6Y", "title": "Mechanics of Marriage (@OwlOrder)" }
    ],
    "3": [
      { "id": "KtatjLNK8Uk", "title": "Property Classification (@OwlOrder)" },
      { "id": "BprOiHFRBqg", "title": "Equitable Distribution (@OwlOrder)" }
    ],
    "4": [
      { "id": "bA9w1UNhzfI", "title": "Custody Jurisdiction (UCCJEA) (@OwlOrder)" },
      { "id": "lUAIQt-Zg28", "title": "Interstate Enforcement (UIFSA) (@OwlOrder)" },
      { "id": "AXvIftFoqE4", "title": "Parentage (@OwlOrder)" },
      { "id": "F0w-HJ4dOAY", "title": "Child Custody (@OwlOrder)" }
    ],
    "5": [
      { "id": "mU6FU7lFQD4", "title": "Relocation & Custody Modification (@OwlOrder)" },
      { "id": "lNb6YMZvwjU", "title": "Child Support Modification & Enforcement (@OwlOrder)" },
      { "id": "yk6XZe-zp0s", "title": "Adoption (@OwlOrder)" }
    ],
    "6": [
      { "id": "lD5-I6FW8rw", "title": "Divorce Process & Interim Relief (@OwlOrder)" },
      { "id": "G6Zk29HxG98", "title": "Divorce Jurisdiction & Divisible Divorce (@OwlOrder)" }
    ],
    "7": [
      { "id": "KtatjLNK8Uk", "title": "Property Classification (@OwlOrder)" }
    ],
    "9": [
      { "id": "lNb6YMZvwjU", "title": "Child Support Modification & Enforcement (@OwlOrder)" }
    ],
    "10": [
      { "id": "F0w-HJ4dOAY", "title": "Child Custody (@OwlOrder)" },
      { "id": "bA9w1UNhzfI", "title": "Custody Jurisdiction (UCCJEA) (@OwlOrder)" },
      { "id": "mU6FU7lFQD4", "title": "Relocation & Custody Modification (@OwlOrder)" }
    ],
    "11": [
      { "id": "HNLD2dEiLA4", "title": "Assisted Reproduction (@OwlOrder)" },
      { "id": "vSOwBiKVeuA", "title": "Nonparent Rights (@OwlOrder)" }
    ],
    "12": [
      { "id": "-uwA4nDtyuY", "title": "Termination of Parental Rights & ICWA (@OwlOrder)" }
    ],
    "16": [
      { "id": "-PjT76rsyQw", "title": "Premarital & Marital Agreements (@OwlOrder)" }
    ],
    "17": [
      { "id": "bA9w1UNhzfI", "title": "Custody Jurisdiction (UCCJEA) (@OwlOrder)" }
    ],
    "18": [
      { "id": "lD5-I6FW8rw", "title": "Divorce Process & Interim Relief (@OwlOrder)" }
    ],
    "19": [
      { "id": "8ot5M2zOa5o", "title": "Family Law Exam Method (@OwlOrder)" }
    ]
  }
  };
  Object.keys(EXTRA_VIDEOS).forEach(function (sid) {
    var subj = findSubject(sid);
    if (!subj) return;
    subj.chapters.forEach(function (ch) {
      var list = EXTRA_VIDEOS[sid][ch.num];
      if (!list) return;
      var seen = {};
      if (ch.videoId) seen[ch.videoId] = true;
      var extras = (ch.extraVideos || []).slice();
      extras.forEach(function (v) { seen[v.id] = true; });
      list.forEach(function (v) {
        if (seen[v.id]) return;
        seen[v.id] = true;
        extras.push({ id: v.id, title: v.title });
      });
      if (extras.length) ch.extraVideos = extras;
    });
  });
})();
