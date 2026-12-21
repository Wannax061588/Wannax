/* BarForge lecture partners - audit 2026-12-20 vs July 2028 NY NextGen (9 subjects, 433 topics, 187 starred).
   Per chapter/topic: YouTube videos (ids copied from lecture-library-data.js / youtube-wire.js / app.js only,
   keyword-matched extras labelled) + podcast episodes from ~/workspace/barforge-pages/assets/bf-p.js (189).
   Gap-cover text for thin topics: assets/js/resource-gaps-2028.js. No invented video ids. */
window.BF_LECTURE_PARTNERS = {
 "generated": "2026-12-20",
 "audit": {
  "exam": "New York July 2028 NextGen UBE, 9 foundational subjects (Family Law first tested July 2028)",
  "nextgenTopics": 433,
  "nextgenStarredRecallOnly": 187,
  "topicCounts": {
   "busassoc": 39,
   "civpro": 35,
   "conlaw": 46,
   "contracts": 56,
   "crim": 53,
   "evidence": 64,
   "family": 35,
   "property": 65,
   "torts": 40
  },
  "chaptersTotal": 187,
  "assignedCasesTotal": 809,
  "lectureLibraryDistinctYouTubeIds": 679,
  "youtubeWireCaseIds": 72,
  "channelRefreshIds": 66,
  "channelRefresh2Ids": 21,
  "manifestLocalVideos": 44,
  "manifestFilesPresentOnDisk": 0,
  "audioMp3OnDisk": 30,
  "podcastsInAppData": 189,
  "podcastBreakdown": {
   "briefingsEssentials": 66,
   "deepDive": 90,
   "officialEssaysAndQuestions": 24,
   "mistakeDriven": 9
  },
  "perSubject": {
   "civpro": {
    "chapters": 29,
    "withYouTubeMain": 22,
    "withLocalMainMissing": 4,
    "withNoMain": 3,
    "with2PlusVideos": 17,
    "withPodcast": 28,
    "videoLinksMapped": 78,
    "podcastLinksMapped": 98
   },
   "contracts": {
    "chapters": 20,
    "withYouTubeMain": 14,
    "withLocalMainMissing": 3,
    "withNoMain": 3,
    "with2PlusVideos": 11,
    "withPodcast": 20,
    "videoLinksMapped": 48,
    "podcastLinksMapped": 63
   },
   "torts": {
    "chapters": 20,
    "withYouTubeMain": 16,
    "withLocalMainMissing": 0,
    "withNoMain": 4,
    "with2PlusVideos": 16,
    "withPodcast": 19,
    "videoLinksMapped": 56,
    "podcastLinksMapped": 65
   },
   "busassoc": {
    "chapters": 19,
    "withYouTubeMain": 10,
    "withLocalMainMissing": 5,
    "withNoMain": 4,
    "with2PlusVideos": 7,
    "withPodcast": 17,
    "videoLinksMapped": 35,
    "podcastLinksMapped": 62
   },
   "crim": {
    "chapters": 19,
    "withYouTubeMain": 11,
    "withLocalMainMissing": 7,
    "withNoMain": 1,
    "with2PlusVideos": 7,
    "withPodcast": 16,
    "videoLinksMapped": 28,
    "podcastLinksMapped": 45
   },
   "evidence": {
    "chapters": 20,
    "withYouTubeMain": 8,
    "withLocalMainMissing": 6,
    "withNoMain": 6,
    "with2PlusVideos": 7,
    "withPodcast": 18,
    "videoLinksMapped": 24,
    "podcastLinksMapped": 52
   },
   "conlaw": {
    "chapters": 20,
    "withYouTubeMain": 18,
    "withLocalMainMissing": 2,
    "withNoMain": 0,
    "with2PlusVideos": 14,
    "withPodcast": 19,
    "videoLinksMapped": 56,
    "podcastLinksMapped": 72
   },
   "property": {
    "chapters": 20,
    "withYouTubeMain": 17,
    "withLocalMainMissing": 1,
    "withNoMain": 2,
    "with2PlusVideos": 11,
    "withPodcast": 16,
    "videoLinksMapped": 54,
    "podcastLinksMapped": 53
   },
   "family": {
    "chapters": 20,
    "withYouTubeMain": 16,
    "withLocalMainMissing": 4,
    "withNoMain": 0,
    "with2PlusVideos": 10,
    "withPodcast": 17,
    "videoLinksMapped": 42,
    "podcastLinksMapped": 52
   }
  },
  "notes": [
   "Video ids copied only from lecture-library-data.js, youtube-wire.js, channel-refresh*.js/app.js; none invented. Keyword-matched extras are labelled as such and need human spot-check before treating as doctrine-verified.",
   "lecture-library-data.js has 20 crim chapter entries and 21 property entries vs 19/20 chapters in the site data - extra entries not mapped to a chapter here.",
   "All 44 manifest local videos are absent as files (assets/video holds only manifest.json), so those chapters show 'not uploaded yet' unless a YouTube main also exists.",
   "Gap flags mean thin partner coverage (video/podcast), not necessarily absent written Resources - expanded-lectures.js/deep-resources carry text for most chapters."
  ]
 },
 "subjects": {
  "civpro": {
   "name": "Civil Procedure",
   "chapters": [
    {
     "num": 1,
     "topic": "Civil Procedure Master \u2013 Part I (Subject Matter Jurisdiction & Diversity)",
     "group": "FOUNDATIONS AND SEQUENCE",
     "videos": [
      {
       "id": "yPx5nT4tXBM",
       "title": "Civil Procedure: Lecture 10: Is There Federal Jurisdiction? Subject-Matter Jurisdiction Explained",
       "url": "https://www.youtube.com/watch?v=yPx5nT4tXBM",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lH1qOk96GcU",
       "title": "Civil Procedure: Lecture 2: Subject-Matter Jurisdiction: The Federal Court Power Test (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lH1qOk96GcU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "GGi9kZij6uI",
       "title": "Civil Procedure: Additional Lecture 3: Corporate Citizenship and Amount in Controversy (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=GGi9kZij6uI",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "k4qvxncLRoQ",
       "title": "Civil Procedure: Additional Lecture 2: Diversity Jurisdiction Basics (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=k4qvxncLRoQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ElJ7ndH7R_I",
       "title": "Civil Procedure Master \u2013 Part I (Subject Matter Jurisdiction & Diversity)",
       "url": "https://www.youtube.com/watch?v=ElJ7ndH7R_I",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "NOFU1BtrmdI",
       "title": "Civil Procedure: Subject-Matter Jurisdiction | #Shorts",
       "url": "https://www.youtube.com/watch?v=NOFU1BtrmdI",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "LRyKeODEoaI",
       "title": "Civil Procedure: Subject Matter Jurisdiction in 60 Seconds | #Shorts",
       "url": "https://www.youtube.com/watch?v=LRyKeODEoaI",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "DxYU4WsAr0k",
       "title": "Mas v. Perry: Diversity Jurisdiction | Bar Exam Audio \u2014 Civil Procedure",
       "url": "https://www.youtube.com/watch?v=DxYU4WsAr0k",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 1,
       "title": "Jurisdiction, Venue, Removal, and Erie",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 2,
       "title": "Civil Procedure: Removal, Judgment, Appeal, and Preclusion in the Official Essays",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 2,
     "topic": "Civil Procedure Master \u2013 Part II (Removal & Supplemental Jurisdiction)",
     "group": "FOUNDATIONS AND SEQUENCE",
     "videos": [
      {
       "id": "_DL4yFAq804",
       "title": "Civil Procedure: Additional Lecture 5: Removal, Remand, and Personal Jurisdiction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_DL4yFAq804",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Aq6inZI17TM",
       "title": "Civil Procedure: Additional Lecture 23: Supplemental Jurisdiction and Discovery (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Aq6inZI17TM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lH1qOk96GcU",
       "title": "Civil Procedure Master \u2013 Part II (Removal & Supplemental Jurisdiction)",
       "url": "https://www.youtube.com/watch?v=lH1qOk96GcU",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 1,
       "title": "Jurisdiction, Venue, Removal, and Erie",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 1,
       "title": "Part I \u2014 Choosing a Proper Court",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Civil Procedure Master \u2013 Part III (Federal Question & Well-Pleaded Complaint)",
     "group": "FOUNDATIONS AND SEQUENCE",
     "videos": [
      {
       "id": "Ul6AhGR6LG8",
       "title": "Civil Procedure: Additional Lecture 4: Federal-Question Jurisdiction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Ul6AhGR6LG8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "9O4HYlXj4xo",
       "title": "Civil Procedure Master \u2013 Part III (Federal Question & Well-Pleaded Complaint)",
       "url": "https://www.youtube.com/watch?v=9O4HYlXj4xo",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 1,
       "title": "Jurisdiction, Venue, Removal, and Erie",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 1,
       "title": "Part I \u2014 Choosing a Proper Court",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Personal Jurisdiction: Minimum Contacts & International Shoe",
     "group": "FORUM, POWER, AND NOTICE",
     "videos": [
      {
       "id": "9O4HYlXj4xo",
       "title": "Civil Procedure: Lecture 3: Personal Jurisdiction: The 3-Step Funnel (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=9O4HYlXj4xo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "eVjwjvvrieQ",
       "title": "Civil Procedure: Additional Lecture 10: Transient Jurisdiction and Long-Arm Statutes (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=eVjwjvvrieQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Fb3QibjhneU",
       "title": "Civil Procedure: Additional Lecture 6: Evolution of Personal Jurisdiction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Fb3QibjhneU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "CqIelVhIPf4",
       "title": "Civil Procedure: Additional Lecture 8: Specific Jurisdiction: Relatedness, Internet (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=CqIelVhIPf4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "HZw_4BOoSDc",
       "title": "Civil Procedure: Additional Lecture 7: Specific Jurisdiction and Stream of Commerce (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HZw_4BOoSDc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "3AmYvZ1u_vU",
       "title": "Personal Jurisdiction: Minimum Contacts & International Shoe",
       "url": "https://www.youtube.com/watch?v=3AmYvZ1u_vU",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "9L9hIib1rXo",
       "title": "McGee v. International Life: Minimum Contacts | Bar Exam Audio \u2014 Civil Procedure",
       "url": "https://www.youtube.com/watch?v=9L9hIib1rXo",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "RNP1bYqy_TM",
       "title": "Civil Procedure: Personal Jurisdiction in 60 Seconds | #Shorts",
       "url": "https://www.youtube.com/watch?v=RNP1bYqy_TM",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 1,
       "title": "Jurisdiction, Venue, Removal, and Erie",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 1,
       "title": "Part I \u2014 Choosing a Proper Court",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Personal Jurisdiction",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Specific vs. General Jurisdiction (Daimler, Ford Motor & Mallory)",
     "group": "FORUM, POWER, AND NOTICE",
     "videos": [
      {
       "id": "AkQMAUM3bYk",
       "title": "Civil Procedure: Additional Lecture 9: Internet Contacts, General Jurisdiction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AkQMAUM3bYk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uIjqL01JoJc",
       "title": "Specific vs. General Jurisdiction (Daimler, Ford Motor & Mallory)",
       "url": "https://www.youtube.com/watch?v=uIjqL01JoJc",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "um0FlYAyGt4",
       "title": "Mallory v. Norfolk Southern: Consent Jurisdiction | Bar Exam Audio \u2014 Civil Procedure",
       "url": "https://www.youtube.com/watch?v=um0FlYAyGt4",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 6,
       "title": "Drafting and Editing: Finding Five Mistakes in a Complaint",
       "subject": "Civil Procedure \u2014 Drafting"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Constitutional Notice (Mullane) & Rule 4 Service of Process",
     "group": "FORUM, POWER, AND NOTICE",
     "videos": [
      {
       "id": "TSh4BFol1Rs",
       "title": "Civil Procedure: Additional Lecture 11: Rule 4(k) and Service of Process (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TSh4BFol1Rs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uIjqL01JoJc",
       "title": "Civil Procedure: Lecture 5: Service of Process: How Notice Makes a Lawsuit Valid",
       "url": "https://www.youtube.com/watch?v=uIjqL01JoJc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "q2AJINPX4ac",
       "title": "Civil Procedure: Additional Lecture 12: Service of Process and Venue (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=q2AJINPX4ac",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "J7EpjRhcU5k",
       "title": "Constitutional Notice (Mullane) & Rule 4 Service of Process",
       "url": "https://www.youtube.com/watch?v=J7EpjRhcU5k",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "fWGXbnDeAps",
       "title": "No Proper Notice, No Lawsuit \u2014 Service of Process Explained | #Shorts",
       "url": "https://www.youtube.com/watch?v=fWGXbnDeAps",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "f4Cnh3GTyD4",
       "title": "Civil Procedure: Service of Process in 60 Seconds | #Shorts",
       "url": "https://www.youtube.com/watch?v=f4Cnh3GTyD4",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Notice, Service, and Venue",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Venue (\u00a7 1391), Transfer (\u00a7 1404 / \u00a7 1406) & Forum Non Conveniens",
     "group": "FORUM, POWER, AND NOTICE",
     "videos": [
      {
       "id": "IekLT67WjcQ",
       "title": "Civil Procedure: Additional Lecture 13: Venue Transfers and Notice Pleading (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=IekLT67WjcQ",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "3AmYvZ1u_vU",
       "title": "Civil Procedure: Lecture 4: Venue Blueprint: Where Can a Federal Lawsuit Be Filed? (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=3AmYvZ1u_vU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "PSO9GCEyH7o",
       "title": "Venue (\u00a7 1391), Transfer (\u00a7 1404 / \u00a7 1406) & Forum Non Conveniens",
       "url": "https://www.youtube.com/watch?v=PSO9GCEyH7o",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "iNhgtNKPHDU",
       "title": "Gulf Oil v. Gilbert: Forum Non Conveniens | Bar Exam Audio \u2014 Civil Procedure",
       "url": "https://www.youtube.com/watch?v=iNhgtNKPHDU",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 9,
       "title": "Erie, Choice of Law, Venue, Transfer, and Forum Non Conveniens",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 1,
       "title": "Jurisdiction, Venue, Removal, and Erie",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 8,
     "topic": "Pleadings (Twombly/Iqbal), Rule 11 Sanctions & Rule 15 Amendments",
     "group": "FORUM, POWER, AND NOTICE",
     "videos": [
      {
       "id": "6fZdgtepdvA",
       "title": "Civil Procedure: Additional Lecture 17: Rule 11 Sanctions and Rule 15 Amendments (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6fZdgtepdvA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "J7EpjRhcU5k",
       "title": "Civil Procedure: Lecture 6: Federal Pleading Lifecycle: From Complaint to Answer | FRCP",
       "url": "https://www.youtube.com/watch?v=J7EpjRhcU5k",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "-nZqVC5wMX4",
       "title": "Civil Procedure: Additional Lecture 14: Pleading Standards: The Plausibility Threshold (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=-nZqVC5wMX4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "x2aFbZDDi1I",
       "title": "Pleadings (Twombly/Iqbal), Rule 11 Sanctions & Rule 15 Amendments",
       "url": "https://www.youtube.com/watch?v=x2aFbZDDi1I",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 6,
       "title": "Part VI \u2014 Federal Rules & Advanced Topics",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 4,
       "title": "Discovery, ESI, Privilege, and Sanctions",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "Joinder of Parties & Claims (Rules 13, 14, 18, 19, 20, 22, 24)",
     "group": "DISCOVERY AND TRIAL",
     "videos": [
      {
       "id": "ksSLvwu7_7E",
       "title": "Civil Procedure: Additional Lecture 19: Joinder of Claims and Parties (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ksSLvwu7_7E",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "x2aFbZDDi1I",
       "title": "Civil Procedure: Lecture 8: Impleader & Intervention Explained: Rules 14 and 24 | Civil Procedure",
       "url": "https://www.youtube.com/watch?v=x2aFbZDDi1I",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "PSO9GCEyH7o",
       "title": "Civil Procedure: Lecture 7: Joinder of Parties and Claims (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=PSO9GCEyH7o",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "nrCiiqd2UF0",
       "title": "Civil Procedure: Additional Lecture 20: Complex Joinder: Rules 14, 19, and 24 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=nrCiiqd2UF0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "r1AvGgGObYk",
       "title": "Joinder of Parties & Claims (Rules 13, 14, 18, 19, 20, 22, 24)",
       "url": "https://www.youtube.com/watch?v=r1AvGgGObYk",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "lk3Pk1JnIuE",
       "title": "Who Else Can You Drag Into Your Lawsuit? Joinder Rules | #Shorts",
       "url": "https://www.youtube.com/watch?v=lk3Pk1JnIuE",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 3,
       "title": "Part III \u2014 The Scope of the Action",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Class Actions (Rule 23(a) Prerequisites & 23(b) Categories)",
     "group": "DISCOVERY AND TRIAL",
     "videos": [
      {
       "id": "fuxBUSYGdQk",
       "title": "Civil Procedure: Additional Lecture 22: Class Actions and Supplemental Jurisdiction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=fuxBUSYGdQk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yWFiDqbnur4",
       "title": "Class Actions (Rule 23(a) Prerequisites & 23(b) Categories)",
       "url": "https://www.youtube.com/watch?v=yWFiDqbnur4",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Joinder, Supplemental Jurisdiction, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 10,
       "title": "Injunctions, Default, Settlement, Offers of Judgment, and Judgment Enforcement",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Discovery Scope (Rule 26), Work Product (Hickman) & Sanctions (Rule 37)",
     "group": "DISCOVERY AND TRIAL",
     "videos": [
      {
       "id": "accysPM745w",
       "title": "Civil Procedure: Additional Lecture 24: Discovery Scope, Privilege, and Hickman (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=accysPM745w",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "pjWyppCPiSY",
       "title": "Civil Procedure: Additional Lecture 26: Discovery: Depositions and Physical Exams (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=pjWyppCPiSY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "S3IpJmhz--o",
       "title": "Discovery Scope (Rule 26), Work Product (Hickman) & Sanctions (Rule 37)",
       "url": "https://www.youtube.com/watch?v=S3IpJmhz--o",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "clDNTn7WVXw",
       "title": "Hickman v. Taylor: The Work Product Doctrine | #Shorts",
       "url": "https://www.youtube.com/watch?v=clDNTn7WVXw",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 4,
       "title": "Discovery, ESI, Privilege, and Sanctions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 6,
       "title": "Part VI \u2014 Federal Rules & Advanced Topics",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Summary Judgment (Rule 56), Seventh Amendment (Beacon Theatres) & JMOL (Rule 50)",
     "group": "DISCOVERY AND TRIAL",
     "videos": [
      {
       "id": "LuDP7lk3dp4",
       "title": "Civil Procedure: Lecture 12: Jury Instructions & Rule 50 JMOL Explained | Civil Trials",
       "url": "https://www.youtube.com/watch?v=LuDP7lk3dp4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "S3IpJmhz--o",
       "title": "Civil Procedure: Lecture 11: Summary Judgment Explained: Rule 56 & Pretrial | Civil Procedure",
       "url": "https://www.youtube.com/watch?v=S3IpJmhz--o",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "6OvAaCGnwRQ",
       "title": "Civil Procedure: Additional Lecture 33: The Civil Jury: Selection Through Rule 50 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6OvAaCGnwRQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "KeHEqZMMeJY",
       "title": "Civil Procedure: Additional Lecture 31: Dismissals and Summary Judgment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=KeHEqZMMeJY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 5,
       "title": "Motions, Trial, Jury Rights, and Post-Judgment Relief",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 13,
     "topic": "Final Judgment Rule (\u00a7 1291), Interlocutory Appeals & Collateral Order Doctrine",
     "group": "JUDGMENTS, APPEALS, AND CHOICE OF LAW",
     "videos": [
      {
       "id": "Bl9g5HvkSAc",
       "title": "Civil Procedure: Lecture 13: Appeals & Post-Trial Motions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Bl9g5HvkSAc",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch13.mp4",
       "path": "assets/video/civpro-ch13.mp4",
       "title": "Civil Procedure Chapter Thirteen: the Final Judgment Rule, interlocutory appeals, and the collateral order doctrine",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 6,
       "title": "Appeals, Preclusion, Arbitration, and Enforcement",
       "subject": "Civil Procedure"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 2,
       "title": "Civil Procedure: Removal, Judgment, Appeal, and Preclusion in the Official Essays",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 10,
       "title": "Injunctions, Default, Settlement, Offers of Judgment, and Judgment Enforcement",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 14,
     "topic": "Claim Preclusion (Res Judicata) & Issue Preclusion (Collateral Estoppel)",
     "group": "JUDGMENTS, APPEALS, AND CHOICE OF LAW",
     "videos": [
      {
       "id": "4kKCvnvaBNk",
       "title": "Civil Procedure: Lecture 15: Claim & Issue Preclusion Explained: Res Judicata | Civil Procedure",
       "url": "https://www.youtube.com/watch?v=4kKCvnvaBNk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 5,
       "title": "Part V \u2014 Effect of Judgment",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 6,
       "title": "Appeals, Preclusion, Arbitration, and Enforcement",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 15,
     "topic": "Erie Doctrine Deep Dive (Hanna v. Plumer, Byrd, Shady Grove)",
     "group": "JUDGMENTS, APPEALS, AND CHOICE OF LAW",
     "videos": [
      {
       "id": "0EDwn0jl6e8",
       "title": "Civil Procedure: Lecture 17: Erie Doctrine: When Federal Courts Must Apply State Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=0EDwn0jl6e8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "W-p3rcRdPk4",
       "title": "Civil Procedure: Additional Lecture 28: The Erie Doctrine and Its Progeny (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=W-p3rcRdPk4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "SwgdXXI-rgQ",
       "title": "Civil Procedure: Additional Lecture 29: Erie, Hanna, and the Rules Enabling Act (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=SwgdXXI-rgQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "BDSPcu8n8w4",
       "title": "Civil Procedure: Additional Lecture 27: Discovery Disputes and the Erie Doctrine (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=BDSPcu8n8w4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "4kKCvnvaBNk",
       "title": "Erie Doctrine Deep Dive (Hanna v. Plumer, Byrd, Shady Grove)",
       "url": "https://www.youtube.com/watch?v=4kKCvnvaBNk",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "eULgCBB62FQ",
       "title": "Hanna v. Plumer \u2014 Trailer",
       "url": "https://www.youtube.com/watch?v=eULgCBB62FQ",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 2,
       "title": "Part II \u2014 State Law in Federal Courts",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Discovery and the Erie Doctrine",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 9,
       "title": "Erie, Choice of Law, Venue, Transfer, and Forum Non Conveniens",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 16,
     "topic": "Rule 60(b) Relief from Judgment & Provisional Remedies (Rule 65 TRO/PI)",
     "group": "JUDGMENTS, APPEALS, AND CHOICE OF LAW",
     "videos": [
      {
       "id": "NUaVNVkPXzo",
       "title": "Civil Procedure: Additional Lecture 35: Post-Trial Procedure: Rules 50, 59, 60 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=NUaVNVkPXzo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch16.mp4",
       "path": "assets/video/civpro-ch16.mp4",
       "title": "Civil Procedure Chapter Sixteen: Rule 60(b) relief from judgment, and provisional remedies under Rule 65, temporary restraining orders and preliminary injunctions",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 5,
       "title": "Motions, Trial, Jury Rights, and Post-Judgment Relief",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 10,
       "title": "Injunctions, Default, Settlement, Offers of Judgment, and Judgment Enforcement",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 17,
     "topic": "Multiparty Jurisdiction Traps (Rule 14 Third-Party Practice vs. \u00a7 1367(b))",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "0EDwn0jl6e8",
       "title": "Multiparty Jurisdiction Traps (Rule 14 Third-Party Practice vs. \u00a7 1367(b))",
       "url": "https://www.youtube.com/watch?v=0EDwn0jl6e8",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Official Essays Deep Dive",
       "num": 2,
       "title": "Civil Procedure: Removal, Judgment, Appeal, and Preclusion in the Official Essays",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 6,
       "title": "Drafting and Editing: Finding Five Mistakes in a Complaint",
       "subject": "Civil Procedure \u2014 Drafting"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 1,
       "title": "Part I \u2014 Choosing a Proper Court",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 18,
     "topic": "E-Discovery (Rule 37(e) ESI Spoliation) & Expert Disclosures (Rule 26(a)(2))",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "r1AvGgGObYk",
       "title": "Civil Procedure: Lecture 9: E-Discovery & Spoliation Explained | Civil Discovery System",
       "url": "https://www.youtube.com/watch?v=r1AvGgGObYk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "wMPNkld7vmg",
       "title": "Civil Procedure: Additional Lecture 25: Discovery: Experts, Disclosures, E-Discovery (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=wMPNkld7vmg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yPx5nT4tXBM",
       "title": "E-Discovery (Rule 37(e) ESI Spoliation) & Expert Disclosures (Rule 26(a)(2))",
       "url": "https://www.youtube.com/watch?v=yPx5nT4tXBM",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 4,
       "title": "Discovery, ESI, Privilege, and Sanctions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Discovery and the Erie Doctrine",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 19,
     "topic": "Rule 12 Defenses Waiver Matrix (12(b)(2)-(5) vs. 12(b)(6) vs. 12(b)(1))",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "P4lvAkLi7Gs",
       "title": "Civil Procedure: Additional Lecture 16: Rules 12, 8, and 11 Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=P4lvAkLi7Gs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "WmanGXnYlVU",
       "title": "Civil Procedure: Additional Lecture 15: Pleading, Default, and Rule 12 Motions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WmanGXnYlVU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 4,
       "title": "Discovery, ESI, Privilege, and Sanctions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 20,
     "topic": "Relation Back of Amendments (Rule 15(c) \u2014 Krupski v. Costa Crociere)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "iKb3yKSxNKs",
       "title": "Civil Procedure: Additional Lecture 18: Amending Pleadings and Relation Back (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=iKb3yKSxNKs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 21,
     "topic": "Class Action Fairness Act (CAFA \u2014 100 Members, $5M, Minimal Diversity)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "aqRrtQVqwj4",
       "title": "Eisen v. Carlisle: Class Action Notice | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=aqRrtQVqwj4",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 22,
     "topic": "Statutory vs. Rule Interpleader (28 U.S.C. \u00a7 1335 vs. Rule 22)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "4N7qaIhlBYk",
       "title": "Civil Procedure: Additional Lecture 21: Interpleader and Class Actions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4N7qaIhlBYk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch22.mp4",
       "path": "assets/video/civpro-ch22.mp4",
       "title": "Civil Procedure Chapter Twenty-Two: statutory interpleader under 28 U",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Procedure Deep Dive",
       "num": 3,
       "title": "Pleading, Amendments, Joinder, and Class Actions",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 8,
       "title": "Subject-Matter Jurisdiction Deep: Diversity, Federal Question, Supplemental, CAFA, and Removal",
       "subject": "Civil Procedure"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 2,
       "title": "Priority, Pleading, and Researching a Boundary Dispute",
       "subject": "Real Property / Civil Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 23,
     "topic": "Nonmutual Offensive Issue Preclusion (Parklane Hosiery Factors)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 5,
       "title": "Part V \u2014 Effect of Judgment",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 6,
       "title": "Appeals, Preclusion, Arbitration, and Enforcement",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Gates, Citizenship, Removal, and Burden",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 24,
     "topic": "Civil Procedure Full Synthesis & NextGen IQS Drafting Lab",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "b4TWyqyK2sU",
       "title": "Civil Procedure: Lecture 24: Practice Bank: Bar Exam Drills (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=b4TWyqyK2sU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch24.mp4",
       "path": "assets/video/civpro-ch24.mp4",
       "title": "Civil Procedure Chapter Twenty-Four: the full synthesis lecture and the NextGen Integrated Question Set drafting lab",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Official Questions Deep Dive",
       "num": 6,
       "title": "Drafting and Editing: Finding Five Mistakes in a Complaint",
       "subject": "Civil Procedure \u2014 Drafting"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 25,
     "topic": "NY CPLR Distinctions I: Statutes of Limitations, Borrowing Statute (\u00a7 202) & Tolls",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "civpro-ch25.mp4",
       "path": "assets/video/civpro-ch25.mp4",
       "title": "Civil Procedure Chapter Twenty-Five, the first of the four New York distinctions chapters: New York statutes of limitations, the borrowing statute, CPLR 202, and the tolls",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Choosing the Court",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Personal Jurisdiction",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Notice, Service, and Venue",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 26,
     "topic": "NY CPLR Distinctions II: Personal Jurisdiction (\u00a7 301 & \u00a7 302 Long-Arm)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "RNP1bYqy_TM",
       "title": "Civil Procedure: Personal Jurisdiction in 60 Seconds | #Shorts",
       "url": "https://www.youtube.com/watch?v=RNP1bYqy_TM",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch26.mp4",
       "path": "assets/video/civpro-ch26.mp4",
       "title": "Civil Procedure Chapter Twenty-Six, the second New York distinctions chapter: New York personal jurisdiction under CPLR 301 and the long-arm statute, CPLR 302",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Procedure Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Personal Jurisdiction",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 1,
       "title": "Part I \u2014 Choosing a Proper Court",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 27,
     "topic": "NY CPLR Distinctions III: Service of Process (\u00a7 308) & Filing by Summons with Notice",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "fWGXbnDeAps",
       "title": "No Proper Notice, No Lawsuit \u2014 Service of Process Explained | #Shorts",
       "url": "https://www.youtube.com/watch?v=fWGXbnDeAps",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "f4Cnh3GTyD4",
       "title": "Civil Procedure: Service of Process in 60 Seconds | #Shorts",
       "url": "https://www.youtube.com/watch?v=f4Cnh3GTyD4",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch27.mp4",
       "path": "assets/video/civpro-ch27.mp4",
       "title": "Civil Procedure Chapter Twenty-Seven, the third New York distinctions chapter: service of process under CPLR 308 and commencement by summons with notice",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Procedure Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Notice, Service, and Venue",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 7,
       "title": "Personal Jurisdiction Deep: Contacts, Consent, Service, and New York Long-Arm",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 4,
       "title": "Part IV \u2014 Steps in Litigation",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Litigation Briefings",
       "num": 7,
       "title": "Bonus \u2014 New York CPLR",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 28,
     "topic": "NY CPLR Distinctions IV: CPLR \u00a7 3211 Motions & Interlocutory Appeals to Appellate Division",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "civpro-ch28.mp4",
       "path": "assets/video/civpro-ch28.mp4",
       "title": "Civil Procedure Chapter Twenty-Eight, the fourth New York distinctions chapter: CPLR 3211 motions to dismiss and interlocutory appeals to the Appellate Division",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Civil Procedure Briefings",
       "num": 8,
       "title": "Part 8 \u2014 Appeals and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 2,
       "title": "Pleading, Discovery, Dispositive Motions, Appeals, and Preclusion",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Deep Dive",
       "num": 6,
       "title": "Appeals, Preclusion, Arbitration, and Enforcement",
       "subject": "Civil Procedure"
      },
      {
       "series": "Civil Procedure Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Choosing the Court",
       "subject": "Civil Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 29,
     "topic": "Civil Procedure Final Timed NextGen Simulation (Select 2-of-6 + IQS)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [
      {
       "id": "Fh0qwEkm_KA",
       "title": "Civil Procedure: Lecture 27: Bar Bootcamp (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Fh0qwEkm_KA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ElJ7ndH7R_I",
       "title": "Civil Procedure Final Timed NextGen Simulation (Select 2-of-6 + IQS)",
       "url": "https://www.youtube.com/watch?v=ElJ7ndH7R_I",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [
      {
       "file": "civpro-ch29.mp4",
       "path": "assets/video/civpro-ch29.mp4",
       "title": "Civil Procedure Chapter Twenty-Nine: the final timed NextGen simulation walkthrough",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  },
  "contracts": {
   "name": "Contracts",
   "chapters": [
    {
     "num": 1,
     "topic": "Contracts Lesson 1 \u00b7 The Legal Blueprint (Common Law vs. UCC Article 2)",
     "group": "FORMATION & AUTHORITY",
     "videos": [
      {
       "id": "hb9MbFuhdCs",
       "title": "Contracts: Lecture 1: The Legal Blueprint (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=hb9MbFuhdCs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 3,
       "title": "Offer, Acceptance, Revocation, and Battle of the Forms",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 2,
     "topic": "Mutual Assent: Objective Theory, Offers & Termination of Power of Acceptance",
     "group": "FORMATION & AUTHORITY",
     "videos": [
      {
       "id": "BvUSJCs41MU",
       "title": "Contracts: Restatement Lecture 2: Anatomy of a Contract: Mutual Assent (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=BvUSJCs41MU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "YVHPynzFc3E",
       "title": "Contracts: Additional Lecture 2: Contract Formation and Mutual Assent (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YVHPynzFc3E",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "QsRyc1fn0Hw",
       "title": "Mutual Assent: Objective Theory, Offers & Termination of Power of Acceptance",
       "url": "https://www.youtube.com/watch?v=QsRyc1fn0Hw",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Formation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 3,
       "title": "Offer, Acceptance, Revocation, and Battle of the Forms",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 6,
       "title": "Contracts: Performance, Breach, and Remedies in the Official Essays",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Acceptance, Mailbox Rule, Option Contracts & UCC \u00a7 2-207 Battle of Forms",
     "group": "FORMATION & AUTHORITY",
     "videos": [
      {
       "id": "xkJ8kc1ggI4",
       "title": "Contracts: Lecture 17: UCC Article 2 I: Formation & Battle of the Forms (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=xkJ8kc1ggI4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "f0CHB9MkyCU",
       "title": "Contracts: Additional Lecture 3: Standard Form Contracts and UCC 2-207 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=f0CHB9MkyCU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "9Y9ThuM06cQ",
       "title": "Acceptance, Mailbox Rule, Option Contracts & UCC \u00a7 2-207 Battle of Forms",
       "url": "https://www.youtube.com/watch?v=9Y9ThuM06cQ",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 3,
       "title": "Offer, Acceptance, Revocation, and Battle of the Forms",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Formation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Governing Law, Formation, Writings, and Remedies",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Consideration, Pre-Existing Duty Rule & Promissory Estoppel (\u00a7 90)",
     "group": "FORMATION & AUTHORITY",
     "videos": [
      {
       "id": "hNSBKFMa66Q",
       "title": "Contracts: Lecture 13: Consideration, Promissory Estoppel & Quasi-Contract (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=hNSBKFMa66Q",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Ntszk8wcItQ",
       "title": "Contracts: Additional Lecture 5: Promissory Estoppel (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Ntszk8wcItQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "DBSTWUNbVlI",
       "title": "Contracts: Additional Lecture 4: Consideration (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=DBSTWUNbVlI",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "C-57Lf0epm0",
       "title": "Contracts: Restatement Lecture 3: Consideration and Bargained-for Exchange (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=C-57Lf0epm0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "aSCT333Z0rg",
       "title": "Consideration, Pre-Existing Duty Rule & Promissory Estoppel (\u00a7 90)",
       "url": "https://www.youtube.com/watch?v=aSCT333Z0rg",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Consideration and Promises Binding Without It",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 4,
       "title": "Consideration, Estoppel, Modification, Statute of Frauds, and Parol Evidence",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 10,
       "title": "Remedies Deep: Expectation, Reliance, Restitution, Liquidated Damages, and Specific Performance",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Statute of Frauds (MYLEGS) & UCC \u00a7 2-201 Merchant Confirmation Exception",
     "group": "STATUTE OF FRAUDS & DEFENSES",
     "videos": [
      {
       "id": "aSCT333Z0rg",
       "title": "Contracts: Lecture 4: Statute of Frauds: Bar Exam Prep (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=aSCT333Z0rg",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "SktzMbJbXA4",
       "title": "Contracts: Additional Lecture 8: The Statute of Frauds (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=SktzMbJbXA4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "k1aZW3pKuHQ",
       "title": "Contracts: Restatement Lecture 4: The Statute of Frauds (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=k1aZW3pKuHQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "CBd1IOFeXpk",
       "title": "Statute of Frauds (MYLEGS) & UCC \u00a7 2-201 Merchant Confirmation Exception",
       "url": "https://www.youtube.com/watch?v=CBd1IOFeXpk",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Governing Law, Formation, Writings, and Remedies",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Statute of Frauds, Remedies, Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 4,
       "title": "Consideration, Estoppel, Modification, Statute of Frauds, and Parol Evidence",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Formation Defenses: Mistake, Misrepresentation, Duress & Unconscionability",
     "group": "STATUTE OF FRAUDS & DEFENSES",
     "videos": [
      {
       "id": "_0CpFlnTF8Q",
       "title": "Contracts: Lecture 14: Defenses I: Mistake, Fraud & Misrepresentation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_0CpFlnTF8Q",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "9Y9ThuM06cQ",
       "title": "Contracts: Lecture 3: Assent & Capacity in Contract Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=9Y9ThuM06cQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "UYrtlc7MEA0",
       "title": "Contracts: Lecture 15: Defenses II: Duress, Undue Influence & Unconscionability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=UYrtlc7MEA0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "sRSRW1pTPik",
       "title": "Contracts: Restatement Lecture 6: Misrepresentation and Contract Defenses (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=sRSRW1pTPik",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "umGnGKBrQDU",
       "title": "Contracts: Restatement Lecture 5: Mistake (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=umGnGKBrQDU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "C8zaZEPZmcs",
       "title": "Formation Defenses: Mistake, Misrepresentation, Duress & Unconscionability",
       "url": "https://www.youtube.com/watch?v=C8zaZEPZmcs",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 7,
       "title": "Contract Defenses Deep: Mistake, Misrepresentation, Duress, Unconscionability, Illegality, and Capacity",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Excuse, Defenses, Warranties, Discharge",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 6,
       "title": "Contracts: Performance, Breach, and Remedies in the Official Essays",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Parol Evidence Rule (Total vs. Partial Integration) & Course of Dealing",
     "group": "INTERPRETATION & PERFORMANCE",
     "videos": [
      {
       "id": "CBd1IOFeXpk",
       "title": "Contracts: Lecture 5: Parol Evidence Rule Blueprint (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=CBd1IOFeXpk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uhZEindJMOE",
       "title": "Contracts: Additional Lecture 9: The Parol Evidence Rule (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=uhZEindJMOE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "hNSBKFMa66Q",
       "title": "Parol Evidence Rule (Total vs. Partial Integration) & Course of Dealing",
       "url": "https://www.youtube.com/watch?v=hNSBKFMa66Q",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 9,
       "title": "Interpretation, Good Faith, Assignment, and Delegation Deep",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Mistake, Parol Evidence, Interpretation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 4,
       "title": "Consideration, Estoppel, Modification, Statute of Frauds, and Parol Evidence",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 8,
     "topic": "Conditions, Substantial Performance (Jacob & Youngs v. Kent) & UCC Perfect Tender",
     "group": "INTERPRETATION & PERFORMANCE",
     "videos": [
      {
       "id": "362Z5tNeU_o",
       "title": "Contracts: Lecture 16: Conditions, Substantial Performance & Excuse (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=362Z5tNeU_o",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "XiumeDIG2-M",
       "title": "Contracts: Additional Lecture 13: Contract Architecture: Promises and Conditions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=XiumeDIG2-M",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_0CpFlnTF8Q",
       "title": "Conditions, Substantial Performance (Jacob & Youngs v. Kent) & UCC Perfect Tender",
       "url": "https://www.youtube.com/watch?v=_0CpFlnTF8Q",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Conditions, Breach, Anticipatory Repudiation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 5,
       "title": "Conditions, Excuse, Repudiation, and Substantial Performance",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "Anticipatory Repudiation (Hochster v. De La Tour) & Adequate Assurances (\u00a7 2-609)",
     "group": "BREACH & REMEDIES",
     "videos": [
      {
       "id": "B-yz4q4JMPY",
       "title": "Contracts: Lecture 7: Breach & Repudiation in Contract Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=B-yz4q4JMPY",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "T-0EAIB4FDg",
       "title": "Contracts: Additional Lecture 14: Breach and Repudiation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=T-0EAIB4FDg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "362Z5tNeU_o",
       "title": "Anticipatory Repudiation (Hochster v. De La Tour) & Adequate Assurances (\u00a7 2-609)",
       "url": "https://www.youtube.com/watch?v=362Z5tNeU_o",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "L6rlbDWttgU",
       "title": "Backing Out Before Closing Is Anticipatory Repudiation | #Shorts",
       "url": "https://www.youtube.com/watch?v=L6rlbDWttgU",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Conditions, Breach, Anticipatory Repudiation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 5,
       "title": "Conditions, Excuse, Repudiation, and Substantial Performance",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Excuse of Performance: Impossibility, Impracticability & Frustration of Purpose",
     "group": "BREACH & REMEDIES",
     "videos": [
      {
       "id": "D6BzHWmHHZ8",
       "title": "Contracts: Lecture 8: Impossibility, Impracticability & Discharge (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=D6BzHWmHHZ8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "B8ZqlvrRNQs",
       "title": "Contracts: Additional Lecture 12: Mistake, Impracticability, and Frustration of Purpose (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=B8ZqlvrRNQs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uqTNNZuGTMg",
       "title": "Contracts: Restatement Lecture 10: Impracticability and Frustration of Purpose (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=uqTNNZuGTMg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "xkJ8kc1ggI4",
       "title": "Excuse of Performance: Impossibility, Impracticability & Frustration of Purpose",
       "url": "https://www.youtube.com/watch?v=xkJ8kc1ggI4",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 5,
       "title": "Conditions, Excuse, Repudiation, and Substantial Performance",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Excuse, Defenses, Warranties, Discharge",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Expectation, Reliance, Restitution & Liquidated Damages",
     "group": "BREACH & REMEDIES",
     "videos": [
      {
       "id": "KMVWHvI2ehs",
       "title": "Contracts: Restatement Lecture 15: Remedies for Breach (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=KMVWHvI2ehs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "p_GsPGNaVV4",
       "title": "Contracts: Lecture 19: UCC Remedies & Restitution (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=p_GsPGNaVV4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "B3W2ZgP-v0o",
       "title": "Contracts: Additional Lecture 6: Unjust Enrichment and Restitution (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=B3W2ZgP-v0o",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "1uiKUVNmMGQ",
       "title": "Expectation, Reliance, Restitution & Liquidated Damages",
       "url": "https://www.youtube.com/watch?v=1uiKUVNmMGQ",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 10,
       "title": "Remedies Deep: Expectation, Reliance, Restitution, Liquidated Damages, and Specific Performance",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 6,
       "title": "Remedies, UCC Remedies, and Third-Party Rights",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Statute of Frauds, Remedies, Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Third-Party Beneficiaries (Lawrence v. Fox), Assignment & Delegation",
     "group": "BREACH & REMEDIES",
     "videos": [
      {
       "id": "G8fGgj_nxcw",
       "title": "Contracts: Lecture 10: Third-Party Rights Bootcamp (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=G8fGgj_nxcw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "UU2Rmq-1BlM",
       "title": "Contracts: Additional Lecture 16: Third-Party Contract Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=UU2Rmq-1BlM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ia5qVFIwTVs",
       "title": "Contracts: Restatement Lecture 14: Assignment and Delegation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ia5qVFIwTVs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "pZSdgrpSJvg",
       "title": "Contracts: Restatement Lecture 13: Third-Party Beneficiaries (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=pZSdgrpSJvg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "p_GsPGNaVV4",
       "title": "Third-Party Beneficiaries (Lawrence v. Fox), Assignment & Delegation",
       "url": "https://www.youtube.com/watch?v=p_GsPGNaVV4",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Statute of Frauds, Remedies, Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 6,
       "title": "Remedies, UCC Remedies, and Third-Party Rights",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 9,
       "title": "Interpretation, Good Faith, Assignment, and Delegation Deep",
       "subject": "Contracts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 13,
     "topic": "Contracts Integrated Synthesis & NY GOL Distinctions Drill",
     "group": "BREACH & REMEDIES",
     "videos": [
      {
       "id": "L__15hLGndU",
       "title": "Contracts Integrated Synthesis & NY GOL Distinctions Drill",
       "url": "https://www.youtube.com/watch?v=L__15hLGndU",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Governing Law, Formation, Writings, and Remedies",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 14,
     "topic": "UCC Article 2 Deep Dive: Merchant Rules, Firm Offers (Section 2-205) & Entrusting (Section 2-403)",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [],
     "localVideos": [
      {
       "file": "contracts-ch14.mp4",
       "path": "assets/video/contracts-ch14.mp4",
       "title": "Contracts Chapter Fourteen: the UCC Article Two deep dive \u00e2\u0080\u0094 merchant rules, firm offers under Section 2-205, and entrusting under Section 2-403",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 3,
       "title": "Offer, Acceptance, Revocation, and Battle of the Forms",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 8,
       "title": "UCC Article 2 Deep: Risk of Loss, Title, Rejection, Cure, and Warranties",
       "subject": "Contracts"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 5,
       "title": "Contracts: Formation and Enforceability in the Official Essays",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 15,
     "topic": "Warranties: Express & Implied (Sections 2-313 to 2-315), Disclaimer (Section 2-316) & Magnuson-Moss",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [
      {
       "id": "1uiKUVNmMGQ",
       "title": "Contracts: Lecture 18: UCC Article 2 II: Warranties & Risk of Loss (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=1uiKUVNmMGQ",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 8,
       "title": "UCC Article 2 Deep: Risk of Loss, Title, Rejection, Cure, and Warranties",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 16,
     "topic": "Performance & Risk: Risk of Loss (Section 2-509), Rejection, Cure (Section 2-508) & Revocation (Section 2-608)",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 8,
       "title": "UCC Article 2 Deep: Risk of Loss, Title, Rejection, Cure, and Warranties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 3,
       "title": "Offer, Acceptance, Revocation, and Battle of the Forms",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 6,
       "title": "Remedies, UCC Remedies, and Third-Party Rights",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 17,
     "topic": "Remedies Deep Dive: Cover (Section 2-712), Market Damages & Seller's Remedies (Section 2-703) + Lost-Volume Sellers",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 10,
       "title": "Remedies Deep: Expectation, Reliance, Restitution, Liquidated Damages, and Specific Performance",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 6,
       "title": "Remedies, UCC Remedies, and Third-Party Rights",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Statute of Frauds, Remedies, Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 18,
     "topic": "Modification & Discharge: Waiver, Accord & Satisfaction, Novation & Section 2-209",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [
      {
       "id": "pbD0wbQyKzA",
       "title": "Contracts: Restatement Lecture 11: Discharge By Assent (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=pbD0wbQyKzA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 2,
       "title": "Interpretation, Conditions, Breach, Remedies, and Third Parties",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 1,
       "title": "Formation, Consideration, Defenses, and UCC Article 2 \u2014 Sales",
       "subject": "Contracts"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 1,
       "title": "Research-First Select-Two and Single-Answer Method",
       "subject": "Criminal Law & Procedure / Contracts / Evidence"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 19,
     "topic": "Requirements & Output Contracts (Section 2-306), Insecurity & Retraction of Repudiation",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [],
     "localVideos": [
      {
       "file": "contracts-ch19.mp4",
       "path": "assets/video/contracts-ch19.mp4",
       "title": "Contracts Chapter Nineteen: requirements and output contracts under Section 2-306, insecurity and adequate assurance under Section 2-609, and the retraction of a repudiation",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Contracts Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Conditions, Breach, Anticipatory Repudiation",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Deep Dive",
       "num": 9,
       "title": "Interpretation, Good Faith, Assignment, and Delegation Deep",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 20,
     "topic": "Contracts Final Master Synthesis: Mixed Common Law/UCC Problem Lab & NY GOL Drill",
     "group": "ADVANCED CONTRACTS & UCC ARTICLE 2",
     "videos": [],
     "localVideos": [
      {
       "file": "contracts-ch20.mp4",
       "path": "assets/video/contracts-ch20.mp4",
       "title": "Contracts Chapter Twenty: the final master synthesis \u00e2\u0080\u0094 a mixed common-law and UCC problem lab, with the New York General Obligations Law drill",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Contracts Deep Dive",
       "num": 4,
       "title": "Consideration, Estoppel, Modification, Statute of Frauds, and Parol Evidence",
       "subject": "Contracts"
      },
      {
       "series": "Contracts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Governing Law, Formation, Writings, and Remedies",
       "subject": "Contracts"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  },
  "torts": {
   "name": "Torts",
   "chapters": [
    {
     "num": 1,
     "topic": "Torts Lecture 1 \u00b7 Intentional Torts, Duty & Palsgraf Foreseeable Plaintiff Zone",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "qLWB7d8b5Ms",
       "title": "Torts: Lecture 1: Intentional Torts Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=qLWB7d8b5Ms",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "xK2Viw_a-y4",
       "title": "Torts: Lecture 8: Breach of Duty in Negligence (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=xK2Viw_a-y4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_d1UVybqMBc",
       "title": "Torts: Lecture 7: Duty & Land Entrants in Negligence (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_d1UVybqMBc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "N7nmuxo02AE",
       "title": "Torts: Additional Lecture 7: The Element of Duty in Tort Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=N7nmuxo02AE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Co80EryXHqc",
       "title": "Torts: Restatement Lecture 5: Legal Duty (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Co80EryXHqc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Negligence: Duty, Breach, Cause",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 7,
       "title": "Duty Frontiers: Rescue, Special Relationships, Emotional Harm, and Wrongful Death",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 2,
     "topic": "Intentional Torts to Person & Property + Privileges (Consent, Self-Defense, Necessity)",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "d5ygGz-3REg",
       "title": "Torts: Lecture 2: Intentional Torts Part 2 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=d5ygGz-3REg",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yBIWZST7AIo",
       "title": "Torts: Lecture 5: Property Torts Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yBIWZST7AIo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "cRd-uGvtM90",
       "title": "Torts: Lecture 3: Mastering Intentional Torts (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=cRd-uGvtM90",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yZlj9TamIo0",
       "title": "Torts: Additional Lecture 1: Intentional Torts: Battery and Assault (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yZlj9TamIo0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Property Torts and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 3,
       "title": "Intentional Torts, Transferred Intent, and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Standard of Care: Children, Professionals, Landowners & Negligence Per Se",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "cVad3EQzcM0",
       "title": "Torts: Restatement Lecture 3: Negligence: The Standard of Care (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=cVad3EQzcM0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "6fcRnNLBx6o",
       "title": "Torts: Additional Lecture 4: Negligence Per Se and Res Ipsa Loquitur (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6fcRnNLBx6o",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "bB2dfEzWoEU",
       "title": "Torts: Additional Lecture 3: Tort Defenses and the Negligence Standard (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=bB2dfEzWoEU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "cRd-uGvtM90",
       "title": "Standard of Care: Children, Professionals, Landowners & Negligence Per Se",
       "url": "https://www.youtube.com/watch?v=cRd-uGvtM90",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Actual Causation: But-For, Substantial Factor (Anderson) & Summers v. Tice",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "6jDJsdhufpk",
       "title": "Actual Causation: But-For, Substantial Factor (Anderson) & Summers v. Tice",
       "url": "https://www.youtube.com/watch?v=6jDJsdhufpk",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "f2LGVVIhYl8",
       "title": "Summers v. Tice: Alternative Liability | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=f2LGVVIhYl8",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 8,
       "title": "Causation, Multiple Tortfeasors, Contribution, Settlement, and Damages Proof",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Torts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Intent, Duty, Causation, and Fault Systems",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library"
     ]
    },
    {
     "num": 5,
     "topic": "Proximate Cause: Direct vs. Indirect Cases, Superseding Causes & Eggshell Skull",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "USFBxVL1cvw",
       "title": "Torts: Additional Lecture 6: Proximate Cause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=USFBxVL1cvw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yBIWZST7AIo",
       "title": "Proximate Cause: Direct vs. Indirect Cases, Superseding Causes & Eggshell Skull",
       "url": "https://www.youtube.com/watch?v=yBIWZST7AIo",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 8,
       "title": "Causation, Multiple Tortfeasors, Contribution, Settlement, and Damages Proof",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Negligence: Scope, Defenses, Duties",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Strict Products Liability (Manufacturing, Design & Warning Defects)",
     "group": "STRICT LIABILITY & DEFAMATION",
     "videos": [
      {
       "id": "NwCKB0TKEsE",
       "title": "Torts: Additional Lecture 8: Products Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=NwCKB0TKEsE",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "zeHBWdy_lyI",
       "title": "Strict Products Liability (Manufacturing, Design & Warning Defects)",
       "url": "https://www.youtube.com/watch?v=zeHBWdy_lyI",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "VvKuC_pmvvM",
       "title": "Cronin v. J.B.E. Olson: Strict Products Liability | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=VvKuC_pmvvM",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "5-dov7HVnAA",
       "title": "Elmore v. American Motors: Strict Liability to Bystanders | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=5-dov7HVnAA",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "9yHulxYS6gs",
       "title": "Escola v. Coca-Cola: Strict Liability | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=9yHulxYS6gs",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "Fh4avXXhcOk",
       "title": "Rylands v. Fletcher: Strict Liability for Escapes | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Fh4avXXhcOk",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "DhFh9h2G0JM",
       "title": "Beshada v. Johns-Manville: Liability for Unknowable Dangers | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=DhFh9h2G0JM",
       "kind": "case-audio",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 2,
       "title": "Strict Liability, Products Liability, Nuisance, Defamation, Privacy and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 5,
       "title": "Strict Liability, Products Liability, and Abnormally Dangerous Activities",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 9,
       "title": "Products and Commercial Torts in Litigation: Defects, Warnings, Successors, and Economic Loss",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Emotional Harm, Employers, and Strict Liability",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Defamation & First Amendment Fault (NY Times v. Sullivan & Gertz v. Robert Welch)",
     "group": "STRICT LIABILITY & DEFAMATION",
     "videos": [
      {
       "id": "nzoPPyMOB0E",
       "title": "Torts: Lecture 11: Defamation & Privacy Torts (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=nzoPPyMOB0E",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_d1UVybqMBc",
       "title": "Defamation & First Amendment Fault (NY Times v. Sullivan & Gertz v. Robert Welch)",
       "url": "https://www.youtube.com/watch?v=_d1UVybqMBc",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "t6i2xciLh_Y",
       "title": "Gertz v. Robert Welch, Inc.: The Legal Fight for Your Reputation | #Shorts",
       "url": "https://www.youtube.com/watch?v=t6i2xciLh_Y",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 6,
       "title": "Defamation, Privacy, Nuisance, Economic Torts, and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 10,
       "title": "Reputation, Privacy, Process Abuse, Fraud, and the Limitations Clock",
       "subject": "Torts"
      },
      {
       "series": "Torts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Intent, Duty, Causation, and Fault Systems",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 8,
     "topic": "Privacy Torts, Economic Torts, Vicarious Liability & NY Labor Law \u00a7 240(1)",
     "group": "STRICT LIABILITY & DEFAMATION",
     "videos": [
      {
       "id": "o5y4K2676m0",
       "title": "Torts: Lecture 14: Vicarious Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=o5y4K2676m0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "xK2Viw_a-y4",
       "title": "Privacy Torts, Economic Torts, Vicarious Liability & NY Labor Law \u00a7 240(1)",
       "url": "https://www.youtube.com/watch?v=xK2Viw_a-y4",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Emotional Harm, Employers, and Strict Liability",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 2,
       "title": "Strict Liability, Products Liability, Nuisance, Defamation, Privacy and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 5,
       "title": "Strict Liability, Products Liability, and Abnormally Dangerous Activities",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 6,
       "title": "Defamation, Privacy, Nuisance, Economic Torts, and Damages",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "Negligent Infliction of Emotional Distress: Impact Rule, Zone of Danger & Bystander Recovery (Bovsun)",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "Fp_hjcUebD0",
       "title": "Bovsun v. Sanperi: The Zone of Danger Rule | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Fp_hjcUebD0",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "Jc1kmgCmqP0",
       "title": "Portee v. Jaffee: Bystander Emotional Distress | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Jc1kmgCmqP0",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Emotional Harm, Employers, and Strict Liability",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 7,
       "title": "Duty Frontiers: Rescue, Special Relationships, Emotional Harm, and Wrongful Death",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Intentional Torts",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 3,
       "title": "Intentional Torts, Transferred Intent, and Defenses",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library"
     ]
    },
    {
     "num": 10,
     "topic": "Wrongful Death, Survival Actions & Loss of Consortium",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "VIWihJdQ7wo",
       "title": "Torts: Additional Lecture 10: Survival Actions and Wrongful Death (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=VIWihJdQ7wo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "fiC7D_XaSaA",
       "title": "Torts: Lecture 19: Survival, Wrongful Death & Immunities (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=fiC7D_XaSaA",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "CEz4c243nw8",
       "title": "Torts: Additional Lecture 9: Personal Injury and Wrongful Death Damages (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=CEz4c243nw8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 7,
       "title": "Duty Frontiers: Rescue, Special Relationships, Emotional Harm, and Wrongful Death",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 6,
       "title": "Defamation, Privacy, Nuisance, Economic Torts, and Damages",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Joint & Several Liability, Contribution, Indemnity & Settlement (Mary Carter)",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "NgPWFopoKj4",
       "title": "Torts: Lecture 17: Joint Tortfeasors: Contribution, Indemnity & Release (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=NgPWFopoKj4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "xJfycSIPR-Q",
       "title": "Torts: Additional Lecture 11: Contribution and Indemnity Among Joint Tortfeasors (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=xJfycSIPR-Q",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 8,
       "title": "Causation, Multiple Tortfeasors, Contribution, Settlement, and Damages Proof",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 13,
       "title": "Torts: Negligence: Duty, Breach, Causation in the Official Essays",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Comparative Fault Deep Dive: Pure vs. Modified Systems & Assumption of Risk",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "cl-9o5vKl8g",
       "title": "Torts: Lecture 16: Negligence Defenses: Comparative Fault & Assumption of Risk (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=cl-9o5vKl8g",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "KCgV3EyUuV4",
       "title": "Torts: Additional Lecture 13: Comparative Negligence and Loss Allocation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=KCgV3EyUuV4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "QLZjdRxYqEQ",
       "title": "Torts: Additional Lecture 12: Assumption of Risk (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=QLZjdRxYqEQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Negligence: Scope, Defenses, Duties",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 5,
       "title": "Strict Liability, Products Liability, and Abnormally Dangerous Activities",
       "subject": "Torts"
      },
      {
       "series": "Torts Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Intent, Duty, Causation, and Fault Systems",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 13,
     "topic": "Strict Liability for Animals & Abnormally Dangerous Activities (Rylands)",
     "group": "STRICT LIABILITY & DEFAMATION",
     "videos": [
      {
       "id": "nI1voVO6qwA",
       "title": "Torts: Lecture 13: Strict & Products Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=nI1voVO6qwA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Fh4avXXhcOk",
       "title": "Rylands v. Fletcher: Strict Liability for Escapes | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Fh4avXXhcOk",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "VvKuC_pmvvM",
       "title": "Cronin v. J.B.E. Olson: Strict Products Liability | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=VvKuC_pmvvM",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "5-dov7HVnAA",
       "title": "Elmore v. American Motors: Strict Liability to Bystanders | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=5-dov7HVnAA",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "9yHulxYS6gs",
       "title": "Escola v. Coca-Cola: Strict Liability | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=9yHulxYS6gs",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "torts-ch13.mp4",
       "path": "assets/video/torts-ch13.mp4",
       "title": "Torts Chapter Thirteen: strict liability for animals and abnormally dangerous activities",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Emotional Harm, Employers, and Strict Liability",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 2,
       "title": "Strict Liability, Products Liability, Nuisance, Defamation, Privacy and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 5,
       "title": "Strict Liability, Products Liability, and Abnormally Dangerous Activities",
       "subject": "Torts"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 14,
       "title": "Torts: Intentional Torts, Strict Liability, and Remedies in the Official Essays",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 14,
     "topic": "Nuisance: Private vs. Public, Trespass to Land & Chattels/Conversion",
     "group": "PROPERTY & ECONOMIC TORTS",
     "videos": [
      {
       "id": "HSjYrfXpnAo",
       "title": "Torts: Restatement Lecture 7: Nuisance and Apportionment of Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HSjYrfXpnAo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "zeHBWdy_lyI",
       "title": "Torts: Lecture 6: Nuisance in Tort Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=zeHBWdy_lyI",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "leHvS3_wURg",
       "title": "Torts: Additional Lecture 2: Property Torts: Trespass and Conversion (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=leHvS3_wURg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "hR7cFbIfuKo",
       "title": "Torts: Restatement Lecture 2: Intentional Harm: Trespass and Conversion (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=hR7cFbIfuKo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Property Torts and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 3,
       "title": "Intentional Torts, Transferred Intent, and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Products, Nuisance, Apportionment, Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 2,
       "title": "Strict Liability, Products Liability, Nuisance, Defamation, Privacy and Damages",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 15,
     "topic": "Business & Economic Torts: Inducing Breach, Fraud & Negligent Misrepresentation",
     "group": "PROPERTY & ECONOMIC TORTS",
     "videos": [
      {
       "id": "JVeXkSj9V_I",
       "title": "Torts: Lecture 12: Fraud & Misrepresentation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=JVeXkSj9V_I",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 6,
       "title": "Defamation, Privacy, Nuisance, Economic Torts, and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 9,
       "title": "Products and Commercial Torts in Litigation: Defects, Warnings, Successors, and Economic Loss",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 10,
       "title": "Reputation, Privacy, Process Abuse, Fraud, and the Limitations Clock",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 16,
     "topic": "False Imprisonment, Malicious Prosecution & Abuse of Process",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "WAfq27iDkH0",
       "title": "Torts: Lecture 20: Economic Torts: Interference & Malicious Prosecution (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WAfq27iDkH0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 10,
       "title": "Reputation, Privacy, Process Abuse, Fraud, and the Limitations Clock",
       "subject": "Torts"
      },
      {
       "series": "Torts Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Intentional Torts",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 3,
       "title": "Intentional Torts, Transferred Intent, and Defenses",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 17,
     "topic": "Landowner Liability Deep Dive: Attractive Nuisance & Firefighter's Rule",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "fvWa7XiL1-U",
       "title": "Lawful Doesn't Mean Immune From Nuisance Liability | #Shorts",
       "url": "https://www.youtube.com/watch?v=fvWa7XiL1-U",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Products, Nuisance, Apportionment, Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 2,
       "title": "Strict Liability, Products Liability, Nuisance, Defamation, Privacy and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 5,
       "title": "Strict Liability, Products Liability, and Abnormally Dangerous Activities",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 18,
     "topic": "Medical Malpractice: Standard, Informed Consent & Res Ipsa",
     "group": "INTENTIONAL TORTS & NEGLIGENCE",
     "videos": [
      {
       "id": "ERa3WbGlEm8",
       "title": "Torts: Lecture 18: Negligence Per Se & Res Ipsa Loquitur (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ERa3WbGlEm8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "PvjockVK1Us",
       "title": "Canterbury v. Spence: Informed Consent | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=PvjockVK1Us",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "nqEGk5uob7A",
       "title": "Cobbs v. Grant: Informed Consent | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=nqEGk5uob7A",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "torts-ch18.mp4",
       "path": "assets/video/torts-ch18.mp4",
       "title": "Torts Chapter Eighteen: medical malpractice \u00e2\u0080\u0094 the professional standard, informed consent, and res ipsa loquitur",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 1,
       "title": "Intentional Torts, Negligence, Causation and Defenses",
       "subject": "Torts"
      }
     ],
     "gapFlags": [
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 19,
     "topic": "Damages Deep Dive: Compensatory, Punitive (BMW v. Gore limits), Nominal & Collateral Source",
     "group": "CAUSATION & DAMAGES",
     "videos": [
      {
       "id": "Pt8XNnk101Q",
       "title": "Torts: Lecture 10: Tort Damages & Remedies (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Pt8XNnk101Q",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "HtitEQwEiaQ",
       "title": "TXO v. Alliance Resources: Punitive Damages | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=HtitEQwEiaQ",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Torts Deep Dive",
       "num": 6,
       "title": "Defamation, Privacy, Nuisance, Economic Torts, and Damages",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 8,
       "title": "Causation, Multiple Tortfeasors, Contribution, Settlement, and Damages Proof",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 4,
       "title": "Negligence: Duty, Breach, Causation, and Comparative Fault",
       "subject": "Torts"
      },
      {
       "series": "Torts Deep Dive",
       "num": 10,
       "title": "Reputation, Privacy, Process Abuse, Fraud, and the Limitations Clock",
       "subject": "Torts"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 20,
     "topic": "Torts Full Synthesis & Damages Calculation Lab",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    }
   ]
  },
  "busassoc": {
   "name": "Business Associations",
   "chapters": [
    {
     "num": 1,
     "topic": "Business Associations Ch. 1 \u00b7 Agency Authority, Respondeat Superior & Fiduciary Duties",
     "group": "AGENCY & PARTNERSHIPS",
     "videos": [
      {
       "id": "WbZwsVosSDc",
       "title": "Business Associations: Lecture 2: Actual Authority in Agency Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WbZwsVosSDc",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "fxpRoKXP2OQ",
       "title": "Business Associations: Lecture 8: Partnership Fiduciary Duties (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=fxpRoKXP2OQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "GeqXgtEKvRw",
       "title": "Business Associations: Lecture 3: Apparent Authority & Ratification (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=GeqXgtEKvRw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "7KRlv8RK-I0",
       "title": "Business Associations: Lecture 9: Fiduciary Duties (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=7KRlv8RK-I0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "U7ibDn77VVc",
       "title": "Business Associations Ch. 1 \u00b7 Agency Authority, Respondeat Superior & Fiduciary Duties",
       "url": "https://www.youtube.com/watch?v=U7ibDn77VVc",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 3,
       "title": "Agency: Authority, Liability, and Ratification",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 16,
       "title": "Business Associations: Corporations, Fiduciary Duties, and Priority Fights in the Official Essays",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 2,
     "topic": "General Partnerships (RUPA): Formation, LLP Shield, Property & Dissociation",
     "group": "AGENCY & PARTNERSHIPS",
     "videos": [
      {
       "id": "WbZwsVosSDc",
       "title": "General Partnerships (RUPA): Formation, LLP Shield, Property & Dissociation",
       "url": "https://www.youtube.com/watch?v=WbZwsVosSDc",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 3,
     "topic": "Corporate Formation, Promoter Liability, De Facto Corp & Piercing the Veil",
     "group": "CORPORATIONS & LLCS",
     "videos": [
      {
       "id": "3zpfmFAn8bA",
       "title": "Business Associations: Lecture 14: Corporate Formation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=3zpfmFAn8bA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "vdugOklQ74c",
       "title": "Business Associations: Lecture 4: Incorporation and the Internal Affairs Doctrine (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=vdugOklQ74c",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "o_KB6zJ-HFo",
       "title": "Business Associations: Lecture 22: Piercing the Corporate Veil (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=o_KB6zJ-HFo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "GeqXgtEKvRw",
       "title": "Corporate Formation, Promoter Liability, De Facto Corp & Piercing the Veil",
       "url": "https://www.youtube.com/watch?v=GeqXgtEKvRw",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Corporate Formation and Capitalization",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 7,
       "title": "Formation, Capital, Distributions, and Piercing the Veil",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Authority, Entity Form, Fiduciary Process, and Derivative Claims",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Fiduciary Duties of Care & Loyalty, Corporate Opportunity & Derivative Suits",
     "group": "CORPORATIONS & LLCS",
     "videos": [
      {
       "id": "QU7QdufGR7M",
       "title": "Business Associations: Lecture 18: Duty of Loyalty Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=QU7QdufGR7M",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "TRHbPAJ0OR8",
       "title": "Business Associations: Lecture 17: Business Judgment Rule (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TRHbPAJ0OR8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ay51I4ObBDU",
       "title": "Business Associations: Lecture 13: Shareholder Litigation: Direct and Derivative Suits (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ay51I4ObBDU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Zpus25DJ6L0",
       "title": "Business Associations: Lecture 12: Corporate Liability and Duties (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Zpus25DJ6L0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "KFbeWdUyzh4",
       "title": "Business Associations: Lecture 10: Duty of Care and the Business Judgment Rule (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=KFbeWdUyzh4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Ps7iSG1d4KQ",
       "title": "Fiduciary Duties of Care & Loyalty, Corporate Opportunity & Derivative Suits",
       "url": "https://www.youtube.com/watch?v=Ps7iSG1d4KQ",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "_-NylG0XSeg",
       "title": "Lewis v. Anderson: Mergers Kill Derivative Suits | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=_-NylG0XSeg",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 5,
       "title": "Corporate Governance, Directors, Officers, and Derivative Suits",
       "subject": "Business Associations"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 16,
       "title": "Business Associations: Corporations, Fiduciary Duties, and Priority Fights in the Official Essays",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Directors and Officers",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Close Corporations, Voting Trusts, LLC Operating Agreements & NY BCL \u00a7 630",
     "group": "CORPORATIONS & LLCS",
     "videos": [
      {
       "id": "SuckWLUbuHw",
       "title": "Business Associations: Lecture 11: LLC Formation & Operating Agreements (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=SuckWLUbuHw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "UjcDwLMR_Fg",
       "title": "Business Associations: Lecture 19: Close Corporation Oppression (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=UjcDwLMR_Fg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "cbAgZi76W4A",
       "title": "Business Associations: Lecture 18: Close Corporation Planning (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=cbAgZi76W4A",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "10r6LyyBN0s",
       "title": "Close Corporations, Voting Trusts, LLC Operating Agreements & NY BCL \u00a7 630",
       "url": "https://www.youtube.com/watch?v=10r6LyyBN0s",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 8,
       "title": "Control Fights: Voting, Deadlock, Oppression, Inspection, and Derivative Litigation",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 6,
       "title": "Shareholders, Mergers, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Limited Partnerships & LLPs: Formation, Liability Shields & the Control Rule",
     "group": "ENTITY FORMS & FORMATION",
     "videos": [
      {
       "id": "aJTs9WFosWQ",
       "title": "Business Associations: Lecture 10: LPs & LLPs Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=aJTs9WFosWQ",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "X_My1wWynwA",
       "title": "Business Associations: Lecture 20: Limited Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=X_My1wWynwA",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Agency, Partnership, and Choice of Entity",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Corporate Formation and Capitalization",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Agency Deep Dive: Undisclosed Principals, Termination & Estoppel",
     "group": "ENTITY FORMS & FORMATION",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 3,
       "title": "Agency: Authority, Liability, and Ratification",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 8,
     "topic": "Partnership Dissolution, Winding Up & Buyout under RUPA",
     "group": "ENTITY FORMS & FORMATION",
     "videos": [],
     "localVideos": [
      {
       "file": "busassoc-ch8.mp4",
       "path": "assets/video/busassoc-ch8.mp4",
       "title": "Business Associations Chapter Eight: partnership dissolution, winding up, and the buyout of a dissociated partner under the Revised Uniform Partnership Act \u00e2\u0080\u0094 RUPA",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 9,
     "topic": "Corporate Governance: Shareholder Voting, Proxies, Quorum & Director Elections",
     "group": "CORPORATE GOVERNANCE & FINANCE",
     "videos": [
      {
       "id": "LsZKNsZ3BQ8",
       "title": "Business Associations: Lecture 6: Shareholder Voting and the Proxy Machine (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=LsZKNsZ3BQ8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "us2-b1eht8E",
       "title": "Business Associations: Lecture 7: Judicial Protection of Shareholder Voting (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=us2-b1eht8E",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "bs8_rhrRrBs",
       "title": "Business Associations: Lecture 8: Proxy Regulation and Fraud (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=bs8_rhrRrBs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Shareholder Rights",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 5,
       "title": "Corporate Governance, Directors, Officers, and Derivative Suits",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 6,
       "title": "Shareholders, Mergers, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Dividends, Distributions & Share Repurchases: Surplus Tests and Director Liability",
     "group": "CORPORATE GOVERNANCE & FINANCE",
     "videos": [
      {
       "id": "TCDePxtHKYs",
       "title": "Business Associations: Lecture 21: Corporate Distributions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TCDePxtHKYs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "busassoc-ch10.mp4",
       "path": "assets/video/busassoc-ch10.mp4",
       "title": "Business Associations Chapter Ten: dividends, distributions, and share repurchases \u00e2\u0080\u0094 the rules that decide when directors may hand the corporation's money back to its shareholders, and who pays when they hand back too much",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 7,
       "title": "Formation, Capital, Distributions, and Piercing the Veil",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Corporate Formation and Capitalization",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 5,
       "title": "Corporate Governance, Directors, Officers, and Derivative Suits",
       "subject": "Business Associations"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 15,
       "title": "Business Associations: Agency, Partnerships, LLCs, and Secured Credit in the Official Essays",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 11,
     "topic": "Mergers, Acquisitions & Appraisal Rights: Structures and the Dissenters' Remedy",
     "group": "TRANSACTIONS & CONTROL",
     "videos": [
      {
       "id": "BN1BnKfz_6c",
       "title": "Business Associations: Lecture 24: Appraisal Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=BN1BnKfz_6c",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "busassoc-ch11.mp4",
       "path": "assets/video/busassoc-ch11.mp4",
       "title": "Business Associations Chapter Eleven: mergers, acquisitions, and appraisal rights \u00e2\u0080\u0094 the machinery by which whole companies are combined or sold, and the dissenting shareholder's right to be bought out at a judicially determined fair value",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Mergers and Acquisitions",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 6,
       "title": "Shareholders, Mergers, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 9,
       "title": "Fundamental Changes, Sale of Control, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 12,
     "topic": "Derivative Actions: Demand, Special Litigation Committees & the Tooley Direct/D derivative Line",
     "group": "CORPORATE GOVERNANCE & FINANCE",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 5,
       "title": "Corporate Governance, Directors, Officers, and Derivative Suits",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 8,
       "title": "Control Fights: Voting, Deadlock, Oppression, Inspection, and Derivative Litigation",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Shareholder Rights",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 13,
     "topic": "Control Transactions: Revlon, Unocal & Entire Fairness in the Sale of the Company",
     "group": "TRANSACTIONS & CONTROL",
     "videos": [
      {
       "id": "5cmAVB2ufUw",
       "title": "Weinberger v. UOP: Entire Fairness | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=5cmAVB2ufUw",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "busassoc-ch13.mp4",
       "path": "assets/video/busassoc-ch13.mp4",
       "title": "Business Associations Chapter Thirteen: control transactions \u00e2\u0080\u0094 what happens to the board's duties when the company is defended, sold, or bought out by its own controller",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 9,
       "title": "Fundamental Changes, Sale of Control, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Mergers and Acquisitions",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 5,
       "title": "Corporate Governance, Directors, Officers, and Derivative Suits",
       "subject": "Business Associations"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 15,
       "title": "Business Associations: Agency, Partnerships, LLCs, and Secured Credit in the Official Essays",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 14,
     "topic": "Insider Trading & Rule 10b-5, Section 16 Short-Swing Profits",
     "group": "TRANSACTIONS & CONTROL",
     "videos": [
      {
       "id": "8RFje60tYI8",
       "title": "Business Associations: Lecture 5: Federal Securities Regulation and Exemptions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8RFje60tYI8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "eTCPa4WKzPs",
       "title": "Business Associations: Lecture 17: Section 16(b) and Short-Swing Profits (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=eTCPa4WKzPs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "YQSmoNDa-Vo",
       "title": "Business Associations: Lecture 16: Insider Trading (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YQSmoNDa-Vo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "rlMVS--ul8s",
       "title": "Business Associations: Lecture 15: Securities Fraud and Rule 10b-5 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=rlMVS--ul8s",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 6,
       "title": "Shareholders, Mergers, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Securities Basics",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 9,
       "title": "Fundamental Changes, Sale of Control, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 5,
       "title": "Short Answers II: Building the Record and Piercing the Veil",
       "subject": "Real Property / Business Associations"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 15,
     "topic": "Corporate Dissolution, Winding Up & Receiverships",
     "group": "ENTITY FORMS & FORMATION",
     "videos": [],
     "localVideos": [
      {
       "file": "busassoc-ch15.mp4",
       "path": "assets/video/busassoc-ch15.mp4",
       "title": "Business Associations Chapter Fifteen: corporate dissolution, winding up, and receiverships \u00e2\u0080\u0094 how corporations end, who conducts the ending, and what duties govern the people who hold the assets while the creditors are paid",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 1,
       "title": "Agency, Partnership, LLC and Corporate Formation and Governance",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 16,
     "topic": "LLC Advanced: Series LLCs, Charging Orders & Member Oppression",
     "group": "LLC & ALTERNATIVE ENTITIES",
     "videos": [
      {
       "id": "aiv91GBG0gI",
       "title": "Business Associations: Lecture 12: LLC Management & Member Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=aiv91GBG0gI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Business Associations Deep Dive",
       "num": 10,
       "title": "Agency, Partnership, and LLCs in Integrated Deals: Authority, Fiduciaries, Exit, and Entity Choice",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 4,
       "title": "Partnerships and LLCs: Formation, Fiduciary Duties, Dissolution",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 17,
     "topic": "Shareholder Inspection Rights: DGCL Section 220 & BCL Section 624",
     "group": "CORPORATE GOVERNANCE & FINANCE",
     "videos": [
      {
       "id": "EpUOlsVP59Y",
       "title": "Donahue v. Rodd: Minority Shareholder Rights | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=EpUOlsVP59Y",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [
      {
       "file": "busassoc-ch17.mp4",
       "path": "assets/video/busassoc-ch17.mp4",
       "title": "Business Associations Chapter Seventeen: shareholder inspection rights \u00e2\u0080\u0094 Delaware General Corporation Law section 220 and New York Business Corporation Law section 624",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Business Associations Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Shareholder Rights",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 2,
       "title": "Fiduciary Duties, Shareholders, Mergers and Securities",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 6,
       "title": "Shareholders, Mergers, Appraisal, and Securities Fraud",
       "subject": "Business Associations"
      },
      {
       "series": "Business Associations Deep Dive",
       "num": 8,
       "title": "Control Fights: Voting, Deadlock, Oppression, Inspection, and Derivative Litigation",
       "subject": "Business Associations"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 18,
     "topic": "Business Associations Synthesis Capstone & Entity-Selection Lab",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 19,
     "topic": "Benefit Corporations, Nonprofit Corporations & Social Enterprise Forms",
     "group": "LLC & ALTERNATIVE ENTITIES",
     "videos": [],
     "localVideos": [
      {
       "file": "busassoc-ch19.mp4",
       "path": "assets/video/busassoc-ch19.mp4",
       "title": "Business Associations Chapter Nineteen: benefit corporations, nonprofit corporations, and the social enterprise forms \u00e2\u0080\u0094 the entities that organize business around a mission as well as, or instead of, profit",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  },
  "crim": {
   "name": "Criminal Law and Procedure",
   "chapters": [
    {
     "num": 1,
     "topic": "Criminal Law Lecture 1 \u00b7 Criminal Liability Explained (Actus Reus, Mens Rea & Homicide)",
     "group": "SUBSTANTIVE CRIMINAL LAW",
     "videos": [
      {
       "id": "zSJ--pykI3I",
       "title": "Criminal Law: Lecture 1: Criminal Liability Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=zSJ--pykI3I",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 1,
       "title": "Homicide, Inchoate Crimes, and Defenses",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 3,
       "title": "Mens Rea, Causation, and Homicide Degrees",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 2,
     "topic": "Homicide: Murder, Voluntary/Involuntary Manslaughter & Felony Murder Rules",
     "group": "SUBSTANTIVE CRIMINAL LAW",
     "videos": [
      {
       "id": "qSW2lAReGyo",
       "title": "Criminal Law: Lecture 2: Homicide: Murder & Malice (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=qSW2lAReGyo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_BaLA0-lK_E",
       "title": "Criminal Law: Lecture 4: Homicide Legal Structures (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_BaLA0-lK_E",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "6QoD-uK9z7M",
       "title": "Criminal Law: Lecture 3: Homicide II: Degrees & Doctrines (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6QoD-uK9z7M",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "QW9BvJdSpMw",
       "title": "Criminal Law: Additional Lecture 6: Homicide Law Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=QW9BvJdSpMw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Homicide, Rape, and Theft",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 1,
       "title": "Homicide, Inchoate Crimes, and Defenses",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 3,
       "title": "Mens Rea, Causation, and Homicide Degrees",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 5,
       "title": "Defenses: Insanity, Intoxication, Self-Defense, Duress, Entrapment",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Inchoate Crimes (Attempt, Conspiracy, Solicitation) & Accomplice Liability",
     "group": "SUBSTANTIVE CRIMINAL LAW",
     "videos": [
      {
       "id": "YuuBJA1x8Bw",
       "title": "Criminal Law: Lecture 6: Inchoate Crimes Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YuuBJA1x8Bw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "DPu-N6-zNt4",
       "title": "Criminal Law: Lecture 7: Accomplice Liability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=DPu-N6-zNt4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "YKrJ_cRB538",
       "title": "Criminal Law: Lecture 5: Criminal Attempt (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YKrJ_cRB538",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "6QoD-uK9z7M",
       "title": "Inchoate Crimes (Attempt, Conspiracy, Solicitation) & Accomplice Liability",
       "url": "https://www.youtube.com/watch?v=6QoD-uK9z7M",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Inchoate Crimes",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 1,
       "title": "Homicide, Inchoate Crimes, and Defenses",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 4,
       "title": "Accomplice Liability, Conspiracy, Attempt, and Solicitation",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Mental State, Causation, Search, and Counsel Triggers",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Fourth Amendment Searches, Katz Expectation of Privacy & Warrant Exceptions",
     "group": "CRIMINAL PROCEDURE",
     "videos": [
      {
       "id": "6SnvFNAMYbw",
       "title": "Criminal Law: Lecture 12: Fourth Amendment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6SnvFNAMYbw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "SeZtNkWQNQE",
       "title": "Criminal Procedure: Lecture 2: The Fourth Amendment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=SeZtNkWQNQE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_BaLA0-lK_E",
       "title": "Fourth Amendment Searches, Katz Expectation of Privacy & Warrant Exceptions",
       "url": "https://www.youtube.com/watch?v=_BaLA0-lK_E",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "XI0aphAXCP8",
       "title": "Katz v. United States: How a Phone Booth Redefined Privacy | #Shorts",
       "url": "https://www.youtube.com/watch?v=XI0aphAXCP8",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 6,
       "title": "Search, Seizure, Miranda, Identification, Counsel, and Double Jeopardy",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 8,
       "title": "Criminal Law & Procedure: Offences, Defences, and Double Jeopardy in the Official Essays",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 9,
       "title": "Stops, Arrests, Suspicionless Searches, Standing, and Exclusion Limits",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Fifth Amendment Miranda Doctrine, Sixth Amendment Counsel & NY Indelible Right",
     "group": "CRIMINAL PROCEDURE",
     "videos": [
      {
       "id": "aMPNWGw036w",
       "title": "Criminal Law: Lecture 16: Miranda & Interrogation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=aMPNWGw036w",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "tk22YLlvgc8",
       "title": "Criminal Procedure: Lecture 11: The Sixth Amendment Right to Counsel (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tk22YLlvgc8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "8b351sjNCms",
       "title": "Criminal Procedure: Lecture 3: Miranda, Lineups, and the Right to Counsel (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8b351sjNCms",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "YKrJ_cRB538",
       "title": "Fifth Amendment Miranda Doctrine, Sixth Amendment Counsel & NY Indelible Right",
       "url": "https://www.youtube.com/watch?v=YKrJ_cRB538",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 6,
       "title": "Search, Seizure, Miranda, Identification, Counsel, and Double Jeopardy",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 10,
       "title": "Miranda Invocation and Waiver, Counsel, Brady Disclosure, Identification, and Jury Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 7,
       "title": "Part 7 \u2014 Interrogation Through Trial",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Defenses I: Self-Defense, Defense of Others & Defense of Property",
     "group": "DEFENSES",
     "videos": [
      {
       "id": "Dfe3vCq5ZA4",
       "title": "Criminal Law: Lecture 10: Justifications & Excuses (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Dfe3vCq5ZA4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Defenses",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 5,
       "title": "Defenses: Insanity, Intoxication, Self-Defense, Duress, Entrapment",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 1,
       "title": "Homicide, Inchoate Crimes, and Defenses",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 7,
     "topic": "Defenses II: Necessity, Duress, Intoxication, Insanity & Diminished Capacity",
     "group": "DEFENSES",
     "videos": [
      {
       "id": "GUFA9TRHh_0",
       "title": "Criminal Law: Lecture 11: Mental Condition Defenses (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=GUFA9TRHh_0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Defenses",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 5,
       "title": "Defenses: Insanity, Intoxication, Self-Defense, Duress, Entrapment",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 8,
     "topic": "Exclusionary Rule & Its Exceptions: Standing, Inevitable Discovery, Independent Source, Attenuation & Good Faith",
     "group": "CRIMINAL PROCEDURE - INVESTIGATION",
     "videos": [
      {
       "id": "C6m1YDlclPQ",
       "title": "Mapp v. Ohio: The Illegal Search That Created the Exclusionary Rule | #Shorts",
       "url": "https://www.youtube.com/watch?v=C6m1YDlclPQ",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 9,
       "title": "Stops, Arrests, Suspicionless Searches, Standing, and Exclusion Limits",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 6,
       "title": "Search, Seizure, Miranda, Identification, Counsel, and Double Jeopardy",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 7,
       "title": "Part 7 \u2014 Interrogation Through Trial",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 1,
       "title": "Research-First Select-Two and Single-Answer Method",
       "subject": "Criminal Law & Procedure / Contracts / Evidence"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 9,
     "topic": "Stop and Frisk, Arrest & Seizures of Persons (Terry)",
     "group": "CRIMINAL PROCEDURE - INVESTIGATION",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch9.mp4",
       "path": "assets/video/crim-ch9.mp4",
       "title": "Criminal Law and Procedure, Chapter Nine: stop and frisk, arrest, and seizures of the person",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Investigation",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 10,
     "topic": "Searches of Homes, Cars & Persons: Warrant Exceptions & Consent",
     "group": "CRIMINAL PROCEDURE - INVESTIGATION",
     "videos": [
      {
       "id": "K2DKGIoVs_U",
       "title": "Criminal Law: Lecture 14: Warrant Exceptions I (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=K2DKGIoVs_U",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "EsQqXIsMj_c",
       "title": "Criminal Law: Lecture 15: Warrant Exceptions II (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=EsQqXIsMj_c",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 9,
       "title": "Stops, Arrests, Suspicionless Searches, Standing, and Exclusion Limits",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Electronic Surveillance, Cell Phone Data & Carpenter",
     "group": "CRIMINAL PROCEDURE - INVESTIGATION",
     "videos": [
      {
       "id": "zgOdHa0gUEU",
       "title": "Criminal Procedure: Lecture 9: Covert Surveillance and Interrogation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=zgOdHa0gUEU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yxSYU4PkQPw",
       "title": "Criminal Procedure: Lecture 5: Defining a Search and Digital Privacy (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yxSYU4PkQPw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "crim-ch11.mp4",
       "path": "assets/video/crim-ch11.mp4",
       "title": "Criminal Law and Procedure, Chapter Eleven: electronic surveillance, cell phone data, and the third-party doctrine after Carpenter",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 9,
       "title": "Stops, Arrests, Suspicionless Searches, Standing, and Exclusion Limits",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 12,
     "topic": "Confessions Deep Dive: Voluntariness, Interrogation & the Sixth Amendment",
     "group": "CRIMINAL PROCEDURE - INVESTIGATION",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch12.mp4",
       "path": "assets/video/crim-ch12.mp4",
       "title": "Criminal Law and Procedure, Chapter Twelve: confessions in depth \u2014 voluntariness, interrogation, and the Sixth Amendment",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 10,
       "title": "Miranda Invocation and Waiver, Counsel, Brady Disclosure, Identification, and Jury Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 6,
       "title": "Search, Seizure, Miranda, Identification, Counsel, and Double Jeopardy",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 7,
       "title": "Part 7 \u2014 Interrogation Through Trial",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 13,
     "topic": "Pretrial Identification: Lineups, Showups & the Suggestiveness Doctrine (Wade/Manson)",
     "group": "CRIMINAL PROCEDURE - ADJUDICATION",
     "videos": [
      {
       "id": "QkH9BlnEa5Y",
       "title": "Criminal Procedure: Lecture 10: Identification and the Exclusionary Rule (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=QkH9BlnEa5Y",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "crim-ch13.mp4",
       "path": "assets/video/crim-ch13.mp4",
       "title": "Criminal Law and Procedure, Chapter Thirteen: pretrial identification \u2014 lineups, showups, and the suggestiveness doctrine",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 7,
       "title": "Part 7 \u2014 Interrogation Through Trial",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 7,
       "title": "Criminal Law & Procedure: Search, Seizure, and Identification in the Official Essays",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 14,
     "topic": "Grand Jury, Charging & Pretrial Process: Speedy Trial, Venue & Joinder",
     "group": "CRIMINAL PROCEDURE - ADJUDICATION",
     "videos": [
      {
       "id": "bp1BR2RjidY",
       "title": "Criminal Law: Lecture 18: From Accusation to Trial (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=bp1BR2RjidY",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "FxZoSXcs-T8",
       "title": "Criminal Procedure: Lecture 12: Formal Proceedings (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=FxZoSXcs-T8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 10,
       "title": "Miranda Invocation and Waiver, Counsel, Brady Disclosure, Identification, and Jury Rights",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 15,
     "topic": "Double Jeopardy: Same Offense, Dual Sovereignty & Mistrials",
     "group": "CRIMINAL PROCEDURE - ADJUDICATION",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch15.mp4",
       "path": "assets/video/crim-ch15.mp4",
       "title": "Criminal Law and Procedure, Chapter Fifteen: double jeopardy \u2014 same offense, dual sovereignty, and mistrials",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 6,
       "title": "Search, Seizure, Miranda, Identification, Counsel, and Double Jeopardy",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 8,
       "title": "Criminal Law & Procedure: Offences, Defences, and Double Jeopardy in the Official Essays",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 16,
     "topic": "The Trial: Jury Rights, Burdens of Proof & Proof Beyond a Reasonable Doubt",
     "group": "CRIMINAL PROCEDURE - ADJUDICATION",
     "videos": [
      {
       "id": "_DsGI8KtRRI",
       "title": "Criminal Law: Lecture 19: Trial, Proof & Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_DsGI8KtRRI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Criminal Law & Procedure Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Foundations",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 2,
       "title": "Investigation, Interrogation, and Trial Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 10,
       "title": "Miranda Invocation and Waiver, Counsel, Brady Disclosure, Identification, and Jury Rights",
       "subject": "Criminal Law & Procedure"
      },
      {
       "series": "Criminal Law & Procedure Deep Dive",
       "num": 8,
       "title": "Assault, Possession, Impaired Driving, Omissions, Jurisdiction, and Burdens",
       "subject": "Criminal Law & Procedure"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 17,
     "topic": "Plea Bargaining & Guilty Pleas: Negotiation, Waiver & Withdrawal",
     "group": "CRIMINAL PROCEDURE - ADJUDICATION",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch17.mp4",
       "path": "assets/video/crim-ch17.mp4",
       "title": "Criminal Law and Procedure, Chapter Seventeen: plea bargaining and guilty pleas \u2014 negotiation, waiver, and withdrawal",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 18,
     "topic": "Sentencing: Guidelines, Enhancements, Apprendi & the Eighth Amendment",
     "group": "SENTENCING & NEW YORK PRACTICE",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch18.mp4",
       "path": "assets/video/crim-ch18.mp4",
       "title": "Criminal Law and Procedure, Chapter Eighteen: sentencing \u2014 guidelines, enhancements, Apprendi, and the Eighth Amendment",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 19,
     "topic": "NY Criminal Procedure: Accusatory Instruments, Suppression Practice (Mapp/Wade/Huntley) & CPL 245 Discovery",
     "group": "SENTENCING & NEW YORK PRACTICE",
     "videos": [],
     "localVideos": [
      {
       "file": "crim-ch19.mp4",
       "path": "assets/video/crim-ch19.mp4",
       "title": "Criminal Law and Procedure, Chapter Nineteen: New York criminal procedure \u2014 accusatory instruments, suppression practice, and CPL section two forty-five discovery",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  },
  "evidence": {
   "name": "Evidence",
   "chapters": [
    {
     "num": 1,
     "topic": "Evidence Lecture 1 \u00b7 Relevance (FRE 401\u2013403), Character (FRE 404) & Expert Testimony (Daubert vs. Frye)",
     "group": "RELEVANCE & CHARACTER",
     "videos": [
      {
       "id": "IyzG-F4n6Ps",
       "title": "Evidence Lecture 1 \u00b7 Relevance (FRE 401\u2013403), Character (FRE 404) & Expert Testimony (Daubert vs. Frye)",
       "url": "https://www.youtube.com/watch?v=IyzG-F4n6Ps",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "FKAGJZnOpvs",
       "title": "Daubert v. Merrell Dow Pharmaceuticals: When Can a Judge Reject an Expert? | Bar Exam Short",
       "url": "https://www.youtube.com/watch?v=FKAGJZnOpvs",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 1,
       "title": "Relevance, Character, Impeachment, and Experts",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 4,
       "title": "Impeachment, Prior Convictions, Lay and Expert Opinion",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Opinions, Experts, Burdens, Presumptions, and Judicial Notice",
       "subject": "Evidence"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 9,
       "title": "Evidence: Relevance, Character, and Other Acts in the Official Essays",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library"
     ]
    },
    {
     "num": 2,
     "topic": "Character Evidence (FRE 404\u2013405), Habit (FRE 406) & Policy Exclusions (FRE 407\u2013411)",
     "group": "RELEVANCE & CHARACTER",
     "videos": [
      {
       "id": "QDTRLAnzXy0",
       "title": "Evidence: Lecture 3: Character, Acts & Habit (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=QDTRLAnzXy0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "1jT9fF1qDfM",
       "title": "Evidence: Lecture 19: Policy Exclusions in Evidence (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=1jT9fF1qDfM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "nI5HY5K3Jr4",
       "title": "Evidence: Additional Lecture 12: Character Evidence vs Habit (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=nI5HY5K3Jr4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "IDuFd3AoQvs",
       "title": "Character Evidence (FRE 404\u2013405), Habit (FRE 406) & Policy Exclusions (FRE 407\u2013411)",
       "url": "https://www.youtube.com/watch?v=IDuFd3AoQvs",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Character, Habit, and Other Exclusions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 1,
       "title": "Relevance, Character, Impeachment, and Experts",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 3,
       "title": "Relevance, Character, Habit, and Subsequent Remedial Measures",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 10,
       "title": "Privileges in Depth, Policy Exclusions, Electronic Authentication, and Best Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Witness Competency, Impeachment (FRE 607\u2013613) & Prior Convictions (FRE 609)",
     "group": "IMPEACHMENT & HEARSAY",
     "videos": [
      {
       "id": "jr-7PLRIWvw",
       "title": "Evidence: Lecture 12: Impeachment & Credibility (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=jr-7PLRIWvw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "7r-MbYBBRzc",
       "title": "Evidence: Additional Lecture 13: Impeachment and Rule 609 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=7r-MbYBBRzc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "QDTRLAnzXy0",
       "title": "Witness Competency, Impeachment (FRE 607\u2013613) & Prior Convictions (FRE 609)",
       "url": "https://www.youtube.com/watch?v=QDTRLAnzXy0",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 4,
       "title": "Impeachment, Prior Convictions, Lay and Expert Opinion",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Witnesses: Examination and Impeachment",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 7,
       "title": "Presentation of Evidence: Competency, Refreshing, Objections, Judicial Notice, and Presumptions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 9,
       "title": "Hearsay Records, Residual Exceptions, Prior Statements, and Declarant Impeachment",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Hearsay Definition (FRE 801(a)-(c)) & Non-Hearsay Exemptions (801(d)(1) & Opposing Party 801(d)(2))",
     "group": "IMPEACHMENT & HEARSAY",
     "videos": [
      {
       "id": "xYSkDkb--Yc",
       "title": "Hearsay Definition (FRE 801(a)-(c)) & Non-Hearsay Exemptions (801(d)(1) & Opposing Party 801(d)(2))",
       "url": "https://www.youtube.com/watch?v=xYSkDkb--Yc",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 5,
       "title": "Hearsay, Exemptions, Exceptions, and Confrontation",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 9,
       "title": "Hearsay Records, Residual Exceptions, Prior Statements, and Declarant Impeachment",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Hearsay and Its Exceptions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 2,
       "title": "Hearsay, Privileges, Authentication, and Best Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 5,
     "topic": "Hearsay Exceptions (FRE 803 & 804), Confrontation Clause (Crawford) & NY CPLR \u00a7 4519",
     "group": "IMPEACHMENT & HEARSAY",
     "videos": [
      {
       "id": "--G3MDb50gw",
       "title": "Evidence: Lecture 6: Hearsay Exceptions: FRE 803 (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=--G3MDb50gw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "NxPm41zSENs",
       "title": "Evidence: Additional Lecture 4: Hearsay Exceptions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=NxPm41zSENs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "4ZM_waOYQXs",
       "title": "Evidence: Additional Lecture 14: Hearsay Exceptions and Availability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4ZM_waOYQXs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "E8LzZ_zV1lY",
       "title": "Hearsay Exceptions (FRE 803 & 804), Confrontation Clause (Crawford) & NY CPLR \u00a7 4519",
       "url": "https://www.youtube.com/watch?v=E8LzZ_zV1lY",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "Umg6PGrHQn0",
       "title": "White v. Illinois: Confrontation Clause | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Umg6PGrHQn0",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 5,
       "title": "Hearsay, Exemptions, Exceptions, and Confrontation",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 2,
       "title": "Hearsay, Privileges, Authentication, and Best Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Hearsay and Its Exceptions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Confrontation, Privileges, and Real and Demonstrative Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Privileges: Attorney-Client, Spousal & the Privilege Architecture",
     "group": "PRIVILEGES & PROOF",
     "videos": [
      {
       "id": "TbZKvdvFIDo",
       "title": "Evidence: Lecture 16: Evidentiary Privileges (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TbZKvdvFIDo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "WNlOIXPWFRo",
       "title": "Evidence: Additional Lecture 11: Spousal Privileges and the Fifth Amendment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WNlOIXPWFRo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "rtQTeYeX6M0",
       "title": "Evidence: Additional Lecture 6: Evidentiary Privileges (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=rtQTeYeX6M0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 10,
       "title": "Privileges in Depth, Policy Exclusions, Electronic Authentication, and Best Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Confrontation, Privileges, and Real and Demonstrative Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Authentication, the Original-Writing Rule & Self-Authenticating Documents",
     "group": "TRIAL EVIDENCE MECHANICS",
     "videos": [
      {
       "id": "fWGxJhySAIs",
       "title": "Evidence: Additional Lecture 7: Authentication and Best Evidence (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=fWGxJhySAIs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_TarMvYqwm0",
       "title": "A $400,000 Handshake Deal? The Writing Rule Says No | #Shorts",
       "url": "https://www.youtube.com/watch?v=_TarMvYqwm0",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 2,
       "title": "Hearsay, Privileges, Authentication, and Best Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 10,
       "title": "Privileges in Depth, Policy Exclusions, Electronic Authentication, and Best Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Confrontation, Privileges, and Real and Demonstrative Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 6,
       "title": "Privileges, Authentication, Best Evidence, and Presumptions",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 8,
     "topic": "The Confrontation Clause Deep Dive: Crawford & Its Progeny",
     "group": "HEARSAY & CONFRONTATION",
     "videos": [
      {
       "id": "bn_-Cnv5QC0",
       "title": "Evidence: Lecture 9: Confrontation Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=bn_-Cnv5QC0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Umg6PGrHQn0",
       "title": "White v. Illinois: Confrontation Clause | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Umg6PGrHQn0",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Confrontation, Privileges, and Real and Demonstrative Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 5,
       "title": "Hearsay, Exemptions, Exceptions, and Confrontation",
       "subject": "Evidence"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "Judicial Notice, Presumptions & Burdens of Proof",
     "group": "PRIVILEGES & PROOF",
     "videos": [
      {
       "id": "tZOhMEVvBzA",
       "title": "Evidence: Lecture 17: Architecture of Proof (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tZOhMEVvBzA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Opinions, Experts, Burdens, Presumptions, and Judicial Notice",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 7,
       "title": "Presentation of Evidence: Competency, Refreshing, Objections, Judicial Notice, and Presumptions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 6,
       "title": "Privileges, Authentication, Best Evidence, and Presumptions",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 10,
     "topic": "Privileges II: Psychotherapist, Clergy, Journalist & Governmental Privileges",
     "group": "PRIVILEGES & PROOF",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch10.mp4",
       "path": "assets/video/evid-ch10.mp4",
       "title": "Evidence, Chapter Ten: the second half of the privilege system \u00e2\u0080\u0094 psychotherapist, clergy, journalist, and governmental privileges",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 10,
       "title": "Privileges in Depth, Policy Exclusions, Electronic Authentication, and Best Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 11,
     "topic": "Hearsay Deep Dive I: Present Sense Impression, Excited Utterance & State of Mind",
     "group": "HEARSAY & CONFRONTATION",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Hearsay and Its Exceptions",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 12,
     "topic": "Hearsay Deep Dive II: Business Records, Public Records & Learned Treatises",
     "group": "HEARSAY & CONFRONTATION",
     "videos": [
      {
       "id": "FZX1TCQpnTg",
       "title": "Evidence: Lecture 7: Records & Residual Hearsay (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=FZX1TCQpnTg",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 9,
       "title": "Hearsay Records, Residual Exceptions, Prior Statements, and Declarant Impeachment",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Hearsay and Its Exceptions",
       "subject": "Evidence"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 10,
       "title": "Evidence: Hearsay, Records, and Confrontation in the Official Essays",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 13,
     "topic": "Hearsay Deep Dive III: Former Testimony, Dying Declarations & the Residual Exception",
     "group": "HEARSAY & CONFRONTATION",
     "videos": [],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Hearsay and Its Exceptions",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 9,
       "title": "Hearsay Records, Residual Exceptions, Prior Statements, and Declarant Impeachment",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Opinions, Experts, Burdens, Presumptions, and Judicial Notice",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 2,
       "title": "Hearsay, Privileges, Authentication, and Best Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 14,
     "topic": "Character Deep Dive: Propensity, Other Acts (404(b)) & the Sexual-Offence Rules (412-415)",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch14.mp4",
       "path": "assets/video/evid-ch14.mp4",
       "title": "Evidence, Chapter Fourteen: the character deep dive \u00e2\u0080\u0094 propensity, other acts under Rule 404(b), and the sexual-offence rules, Rules 412 through 415",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 8,
       "title": "Character Methods, Other Acts Notice, and Sexual-Assault Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 1,
       "title": "Relevance, Character, Impeachment, and Experts",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 3,
       "title": "Relevance, Character, Habit, and Subsequent Remedial Measures",
       "subject": "Evidence"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 9,
       "title": "Evidence: Relevance, Character, and Other Acts in the Official Essays",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 15,
     "topic": "Scientific & Technical Evidence: Daubert Gatekeeping & Forensic Proof",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch15.mp4",
       "path": "assets/video/evid-ch15.mp4",
       "title": "Evidence, Chapter Fifteen: scientific and technical evidence \u00e2\u0080\u0094 Daubert gatekeeping and forensic proof",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Opinions, Experts, Burdens, Presumptions, and Judicial Notice",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 16,
     "topic": "Demonstrative Evidence, Summaries & the Rule of Completeness",
     "group": "TRIAL EVIDENCE MECHANICS",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch16.mp4",
       "path": "assets/video/evid-ch16.mp4",
       "title": "Evidence, Chapter Sixteen: demonstrative evidence, summaries, and the rule of completeness",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Confrontation, Privileges, and Real and Demonstrative Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 10,
       "title": "Privileges in Depth, Policy Exclusions, Electronic Authentication, and Best Evidence",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 17,
     "topic": "New York Evidence I: CPLR Article 45 & the Dead Man's Statute in Practice",
     "group": "NEW YORK EVIDENCE",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch17.mp4",
       "path": "assets/video/evid-ch17.mp4",
       "title": "Evidence, Chapter Seventeen: New York Evidence One \u00e2\u0080\u0094 CPLR Article 45 and the Dead Man's Statute in practice",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 3,
       "title": "Relevance, Character, Habit, and Subsequent Remedial Measures",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 18,
     "topic": "New York Evidence II: Sandoval, Molineux & Ventimiglia Practice",
     "group": "NEW YORK EVIDENCE",
     "videos": [],
     "localVideos": [
      {
       "file": "evid-ch18.mp4",
       "path": "assets/video/evid-ch18.mp4",
       "title": "Evidence, Chapter Eighteen: New York Evidence Two \u00e2\u0080\u0094 Sandoval, Molineux, and Ventimiglia practice",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Evidence Deep Dive",
       "num": 8,
       "title": "Character Methods, Other Acts Notice, and Sexual-Assault Evidence",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 1,
       "title": "Relevance, Character, Impeachment, and Experts",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 3,
       "title": "Relevance, Character, Habit, and Subsequent Remedial Measures",
       "subject": "Evidence"
      },
      {
       "series": "Evidence Deep Dive",
       "num": 4,
       "title": "Impeachment, Prior Convictions, Lay and Expert Opinion",
       "subject": "Evidence"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 19,
     "topic": "Evidence Synthesis Capstone: The Trial Evidence Lab",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 20,
     "topic": "Evidence Final Timed Simulation: The Objections Drill",
     "group": "ADVANCED & INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    }
   ]
  },
  "conlaw": {
   "name": "Constitutional Law",
   "chapters": [
    {
     "num": 1,
     "topic": "Constitutional Law Ch. 1 \u00b7 Judicial Review (Marbury), Article III Standing & Commerce Power",
     "group": "JUDICIAL REVIEW & FEDERALISM",
     "videos": [
      {
       "id": "2OyrjpmdZ3M",
       "title": "Constitutional Law: Lecture 2: Judicial Review and Justiciability (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=2OyrjpmdZ3M",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "IKfNN54DKzs",
       "title": "Constitutional Law Ch. 1 \u00b7 Judicial Review (Marbury), Article III Standing & Commerce Power",
       "url": "https://www.youtube.com/watch?v=IKfNN54DKzs",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Judicial Power",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 8,
       "title": "Judicial Power Deep: Standing, Ripeness, Mootness, Political Questions, and Sovereign Immunity",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 3,
       "title": "Commerce, Spending, Taxing, Preemption, and Dormant Commerce",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 2,
     "topic": "Congressional Powers (Commerce, Tax & Spend, \u00a7 5 Enforcement) & 10th Amendment",
     "group": "JUDICIAL REVIEW & FEDERALISM",
     "videos": [
      {
       "id": "y3da9NOOpEE",
       "title": "Constitutional Law: Lecture 3: Congressional Power (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=y3da9NOOpEE",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "AY7x_PoOmMs",
       "title": "Constitutional Law: Lecture 7: Sovereign Immunity and the Tenth Amendment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AY7x_PoOmMs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "tS3texIdTT0",
       "title": "Congressional Powers (Commerce, Tax & Spend, \u00a7 5 Enforcement) & 10th Amendment",
       "url": "https://www.youtube.com/watch?v=tS3texIdTT0",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 3,
       "title": "Commerce, Spending, Taxing, Preemption, and Dormant Commerce",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Other Rights, State Action, and Congressional Enforcement",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Federalism and Federal Powers",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Executive Power (Youngstown Tripartite Framework), Preemption & Dormant Commerce Clause",
     "group": "JUDICIAL REVIEW & FEDERALISM",
     "videos": [
      {
       "id": "5gE80JElbhw",
       "title": "Constitutional Law: Lecture 8: Executive Power and the Presidency (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=5gE80JElbhw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "krr05_suLCc",
       "title": "Constitutional Law: Lecture 9: Preemption of State Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=krr05_suLCc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "weXVy38qllw",
       "title": "Constitutional Law: Additional Lecture 6: The Dormant Commerce Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=weXVy38qllw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "gEAqRW6gzYc",
       "title": "Constitutional Law: Additional Lecture 5: McCulloch and the Commerce Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=gEAqRW6gzYc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "y3da9NOOpEE",
       "title": "Executive Power (Youngstown Tripartite Framework), Preemption & Dormant Commerce Clause",
       "url": "https://www.youtube.com/watch?v=y3da9NOOpEE",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "Z2Nj78q_7No",
       "title": "Wickard v. Filburn: Commerce Clause | Bar Exam Audio",
       "url": "https://www.youtube.com/watch?v=Z2Nj78q_7No",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Limits on State Power and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 3,
       "title": "Commerce, Spending, Taxing, Preemption, and Dormant Commerce",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 7,
       "title": "Executive and Legislative Power Deep: Appointment, Removal, Youngstown, and Nondelegation",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Equal Protection Scrutiny Tiers & Affirmative Action (Adarand & SFFA v. Harvard)",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "lDfgjzyCKOs",
       "title": "Constitutional Law: Lecture 11: Equal Protection & Race (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lDfgjzyCKOs",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "2VENPCrp7sE",
       "title": "Constitutional Law: Lecture 15: Equal Protection and the Tiers of Scrutiny (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=2VENPCrp7sE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "RL4xvkm9wlQ",
       "title": "Constitutional Law: Additional Lecture 10: Equal Protection in Action (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=RL4xvkm9wlQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "icWXTjOlNZ0",
       "title": "Constitutional Law: Additional Lecture 9: Decoding Equal Protection (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=icWXTjOlNZ0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "iylLGT9iQQ0",
       "title": "Equal Protection Scrutiny Tiers & Affirmative Action (Adarand & SFFA v. Harvard)",
       "url": "https://www.youtube.com/watch?v=iylLGT9iQQ0",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Due Process and Equal Protection",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 5,
       "title": "Equal Protection, Fundamental Rights, and Voting",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 4,
       "title": "Substantive Due Process, Takings, Contracts Clause, and Privileges",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Substantive Due Process (Moore v. East Cleveland, Meyer) & First Amendment Free Speech",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "ty_MIQvl2Tg",
       "title": "Constitutional Law: Lecture 10: Substantive Due Process (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ty_MIQvl2Tg",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "LWGEkdsFKjc",
       "title": "Constitutional Law: Lecture 15: First Amendment: Speech (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=LWGEkdsFKjc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "TlGPms_OwAA",
       "title": "Constitutional Law: Lecture 16: First Amendment Matrix (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TlGPms_OwAA",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "vQEB8EsUrIU",
       "title": "Constitutional Law: Lecture 18: Free Speech: Content-Based and Content-Neutral Laws (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=vQEB8EsUrIU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_WAwSTjf2Fw",
       "title": "Constitutional Law: Additional Lecture 4: The First Amendment Explained (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_WAwSTjf2Fw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "4sBSKKL3Zy0",
       "title": "Substantive Due Process (Moore v. East Cleveland, Meyer) & First Amendment Free Speech",
       "url": "https://www.youtube.com/watch?v=4sBSKKL3Zy0",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 6,
       "title": "Part 6 \u2014 First Amendment, Expression and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 10,
       "title": "First Amendment Deep: Compelled Speech, Prior Restraint, Unprotected Categories, and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 4,
       "title": "Constitutional Law: Rights: Speech, Equality, and Due Process in the Official Essays",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Separation of Powers Deep Dive: Delegation, the Legislative Veto & Presidential Control",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "itRCkDlySI8",
       "title": "Constitutional Law: Lecture 7: Administrative Action (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=itRCkDlySI8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "4sBSKKL3Zy0",
       "title": "Constitutional Law: Lecture 5: Separation of Powers (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4sBSKKL3Zy0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "tAb6H8NBwTk",
       "title": "Constitutional Law: Additional Lecture 7: Separation of Powers (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tAb6H8NBwTk",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Limits on State Power and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 7,
       "title": "Executive and Legislative Power Deep: Appointment, Removal, Youngstown, and Nondelegation",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Federalism: Preemption, Intergovernmental Immunity & Anti-Commandeering",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "iylLGT9iQQ0",
       "title": "Constitutional Law: Lecture 4: Federalism Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=iylLGT9iQQ0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Federalism and Federal Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Limits on State Power and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 4,
       "title": "Constitutional Law: Rights: Speech, Equality, and Due Process in the Official Essays",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 8,
     "topic": "The Commerce Power Deep Dive: Substantial Effects, Aggregation & the Modern Limits",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "Pvyg9mBpQJQ",
       "title": "Constitutional Law: Lecture 19: Limits (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Pvyg9mBpQJQ",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "0uLvqL3VPGM",
       "title": "Constitutional Law: Lecture 6: The Commerce Clause and Federal Power (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=0uLvqL3VPGM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Limits on State Power and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 3,
       "title": "Commerce, Spending, Taxing, Preemption, and Dormant Commerce",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Federalism and Federal Powers",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "The Fourteenth Amendment: Incorporation, State Action & Section 5 Power",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "tiCTjdoSIbo",
       "title": "Constitutional Law: Lecture 8: State Action & Incorporation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tiCTjdoSIbo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lucU73DbxvA",
       "title": "Constitutional Law: Lecture 11: Incorporation and the State Action Doctrine (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lucU73DbxvA",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "_LyIa9loNFQ",
       "title": "Constitutional Law: Lecture 27: Decoding the Constitution: State Action and Scrutiny (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=_LyIa9loNFQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "8B-u7NQ54Bo",
       "title": "Constitutional Law: Additional Lecture 12: State Action and Civil Rights Enforcement (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8B-u7NQ54Bo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 3,
       "title": "Commerce, Spending, Taxing, Preemption, and Dormant Commerce",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Other Rights, State Action, and Congressional Enforcement",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 4,
       "title": "Substantive Due Process, Takings, Contracts Clause, and Privileges",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 9,
       "title": "Procedural Due Process, Incorporation, and Liberty Interests Deep",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Equal Protection Deep Dive: Suspect Classes, Fundamental Rights & Rational Basis with Bite",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "n3zjKkcKqiU",
       "title": "Constitutional Law: Lecture 12: Equal Protection II (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=n3zjKkcKqiU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "AQ4DLQ4T5F0",
       "title": "Constitutional Law: Lecture 14: Fundamental Rights II (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AQ4DLQ4T5F0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ZtLQhlhFh64",
       "title": "Constitutional Law: Lecture 13: Fundamental Rights I (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ZtLQhlhFh64",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "isQ9NHbIarY",
       "title": "Constitutional Law: Lecture 16: Fundamental Rights and Unwritten Liberties (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=isQ9NHbIarY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "t3njxCFgXVY",
       "title": "Constitutional Law: Lecture 14: The 14th Amendment and Rational Basis Review (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=t3njxCFgXVY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Due Process and Equal Protection",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 5,
       "title": "Equal Protection, Fundamental Rights, and Voting",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 4,
       "title": "Substantive Due Process, Takings, Contracts Clause, and Privileges",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Free Speech Deep Dive I: Content Regulation, Prior Restraints & the Unprotected Categories",
     "group": "SPEECH & RELIGION",
     "videos": [
      {
       "id": "2XHnA11Hoog",
       "title": "Constitutional Law: Lecture 19: Free Speech Limits: Incitement and Fighting Words (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=2XHnA11Hoog",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yVMh9aXipIo",
       "title": "Constitutional Law: Lecture 21: Public Forums and Prior Restraint (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yVMh9aXipIo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "HqqsirKS0jE",
       "title": "Constitutional Law: Additional Lecture 14: Defamation, False Speech, and Obscenity (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HqqsirKS0jE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "c_1Qraa1Rq0",
       "title": "Constitutional Law: Additional Lecture 13: Content-Based Speech Restrictions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=c_1Qraa1Rq0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 10,
       "title": "First Amendment Deep: Compelled Speech, Prior Restraint, Unprotected Categories, and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 6,
       "title": "Part 6 \u2014 First Amendment, Expression and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 6,
       "title": "Speech, Forums, Association, and Religion",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Free Speech Deep Dive II: Forums, Compelled Speech & Commercial Speech",
     "group": "SPEECH & RELIGION",
     "videos": [
      {
       "id": "HkA8xIsPkZU",
       "title": "Constitutional Law: Additional Lecture 15: Compelled Speech and Public Employees (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HkA8xIsPkZU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 6,
       "title": "Part 6 \u2014 First Amendment, Expression and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 6,
       "title": "Speech, Forums, Association, and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 10,
       "title": "First Amendment Deep: Compelled Speech, Prior Restraint, Unprotected Categories, and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 13,
     "topic": "Freedom of Religion: Free Exercise & Establishment after Kennedy v. Bremerton",
     "group": "SPEECH & RELIGION",
     "videos": [
      {
       "id": "UpxooE2QunQ",
       "title": "Constitutional Law: Lecture 17: The Establishment Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=UpxooE2QunQ",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lhWaaIdij0E",
       "title": "Constitutional Law: Lecture 18: The Free Exercise Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lhWaaIdij0E",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "qWJ88gQcGxc",
       "title": "Constitutional Law: Lecture 24: Free Exercise: Sherbert, Smith, and RFRA (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=qWJ88gQcGxc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "S5OmuAa6tQU",
       "title": "Constitutional Law: Lecture 23: Religion and the First Amendment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=S5OmuAa6tQU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "sfS3cIPcDCg",
       "title": "Constitutional Law: Additional Lecture 16: The Shifting Wall: Religion Clauses (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=sfS3cIPcDCg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 10,
       "title": "First Amendment Deep: Compelled Speech, Prior Restraint, Unprotected Categories, and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 6,
       "title": "Part 6 \u2014 First Amendment, Expression and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 6,
       "title": "Speech, Forums, Association, and Religion",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 14,
     "topic": "The Second Amendment: Heller, McDonald & the Bruen Text-History Method",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [],
     "localVideos": [
      {
       "file": "conlaw-ch14.mp4",
       "path": "assets/video/conlaw-ch14.mp4",
       "title": "Constitutional Law, Chapter Fourteen: the Second Amendment \u00e2\u0080\u0094 Heller, McDonald, and the Bruen text-and-history method",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Other Rights, State Action, and Congressional Enforcement",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 10,
       "title": "First Amendment Deep: Compelled Speech, Prior Restraint, Unprotected Categories, and Religion",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 15,
     "topic": "The Takings Clause & the Property Side of Due Process",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "PnVcG1_n4xo",
       "title": "Constitutional Law: Additional Lecture 11: Takings and the Contract Clause (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=PnVcG1_n4xo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "93moD7U2ik0",
       "title": "Constitutional Law: Additional Lecture 8: The Evolution of Due Process (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=93moD7U2ik0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 4,
       "title": "Substantive Due Process, Takings, Contracts Clause, and Privileges",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Other Rights, State Action, and Congressional Enforcement",
       "subject": "Constitutional Law"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 3,
       "title": "Constitutional Law: Federal Power and Its Limits in the Official Essays",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 16,
     "topic": "Procedural Due Process: Property, Liberty & the Mathews Balance",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "OT-638loNBA",
       "title": "Constitutional Law: Lecture 9: Procedural Due Process (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=OT-638loNBA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "tP9fkHZmUL0",
       "title": "Constitutional Law: Lecture 12: Procedural Due Process and Substantive Due Process (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tP9fkHZmUL0",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Deep Dive",
       "num": 9,
       "title": "Procedural Due Process, Incorporation, and Liberty Interests Deep",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Due Process and Equal Protection",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Official Questions Deep Dive",
       "num": 3,
       "title": "Public Employment, Holdover Tenants, and Applying a Habitability Statute",
       "subject": "Constitutional Law / Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 17,
     "topic": "Voting Rights, Elections & the Political Process",
     "group": "INDIVIDUAL RIGHTS",
     "videos": [
      {
       "id": "tk5wcpI8bD4",
       "title": "Constitutional Law: Lecture 17: Voting Rights and One Person, One Vote (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tk5wcpI8bD4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "conlaw-ch17.mp4",
       "path": "assets/video/conlaw-ch17.mp4",
       "title": "Constitutional Law, Chapter Seventeen: voting rights, elections, and the political process",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Due Process and Equal Protection",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 2,
       "title": "Rights, Equal Protection, and Free Speech and Religion",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 4,
       "title": "Substantive Due Process, Takings, Contracts Clause, and Privileges",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 5,
       "title": "Equal Protection, Fundamental Rights, and Voting",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 18,
     "topic": "Presidential Power, Immunity & Foreign Affairs",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "WDFm1n39RFk",
       "title": "Constitutional Law: Lecture 6: Presidential Power (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WDFm1n39RFk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Federalism and Federal Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Limits on State Power and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 7,
       "title": "Executive and Legislative Power Deep: Appointment, Removal, Youngstown, and Nondelegation",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 19,
     "topic": "Standing, Justiciability & the Political Question Doctrine Deep Dive",
     "group": "STRUCTURE & FEDERALISM",
     "videos": [
      {
       "id": "tS3texIdTT0",
       "title": "Constitutional Law: Lecture 2: The Gatekeeper's Gauntlet (Judicial Power) (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=tS3texIdTT0",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ICDUPBAKc-I",
       "title": "Constitutional Law: Lecture 3: Ripeness, Mootness, and Political Questions (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ICDUPBAKc-I",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "ouJzckDom0Y",
       "title": "Constitutional Law: Additional Lecture 17: Standing, Ripeness, and Mootness (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ouJzckDom0Y",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Constitutional Law Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Judicial Power",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 1,
       "title": "Judicial Power, Federalism, and Separation of Powers",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Deep Dive",
       "num": 8,
       "title": "Judicial Power Deep: Standing, Ripeness, Mootness, Political Questions, and Sovereign Immunity",
       "subject": "Constitutional Law"
      },
      {
       "series": "Constitutional Law Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: State Action, Scrutiny, Speech, and Federalism",
       "subject": "Constitutional Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 20,
     "topic": "Constitutional Law Final Synthesis & Timed Simulation",
     "group": "INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "conlaw-ch20.mp4",
       "path": "assets/video/conlaw-ch20.mp4",
       "title": "Constitutional Law, Chapter Twenty: the final synthesis",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  },
  "property": {
   "name": "Real Property",
   "chapters": [
    {
     "num": 1,
     "topic": "Real Property Ch. 1 \u00b7 Acquisition (Pierson v. Post), Estates, Covenants & Takings (Penn Central / Loretto)",
     "group": "OWNERSHIP, ESTATES & TAKINGS",
     "videos": [
      {
       "id": "0QwfF-oZnEw",
       "title": "Real Property Ch. 1 \u00b7 Acquisition (Pierson v. Post), Estates, Covenants & Takings (Penn Central / Loretto)",
       "url": "https://www.youtube.com/watch?v=0QwfF-oZnEw",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "4VMVcRedV3w",
       "title": "Real Property: Additional Lecture 3: Common Law Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4VMVcRedV3w",
       "kind": "more-lecture",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "z10Dm0Li0Wc",
       "title": "Real Property: Additional Lecture 14: Zoning & Takings Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=z10Dm0Li0Wc",
       "kind": "more-lecture",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "l8V0livMiSA",
       "title": "Pierson v. Post: Who Owns the Fox? The Rule of Capture #Shorts",
       "url": "https://www.youtube.com/watch?v=l8V0livMiSA",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "v2R3-mHDZ-s",
       "title": "Penn Central Transportation Co. v. New York City: Who Owns the Air Above Grand Central | #Shorts",
       "url": "https://www.youtube.com/watch?v=v2R3-mHDZ-s",
       "kind": "case-video",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Easements, Covenants and Servitudes",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Zoning, Takings, Rights Incident to Land",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 5,
       "title": "Easements, Covenants, Servitudes, and Adverse Possession",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "no-main-lecture-in-lecture-library"
     ]
    },
    {
     "num": 2,
     "topic": "Present Estates, Future Interests & Concurrent Estates (Joint Tenancy vs. Entirety)",
     "group": "OWNERSHIP, ESTATES & TAKINGS",
     "videos": [
      {
       "id": "pd6WZkBYevI",
       "title": "Real Property: Lecture 2: Present Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=pd6WZkBYevI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "DNLjHTG6FMs",
       "title": "Real Property: Lecture 4: Co-Ownership (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=DNLjHTG6FMs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "yOLdTjAmzbY",
       "title": "Real Property: Lecture 6: Marital Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yOLdTjAmzbY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "LoRw3-Da7cs",
       "title": "Real Property: Lecture 7: Concurrent Ownership (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=LoRw3-Da7cs",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "hULO-O1SrWU",
       "title": "Real Property: Lecture 4: Freehold Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=hULO-O1SrWU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "1mgF_HSNbpQ",
       "title": "Real Property: Additional Lecture 5: Concurrent Ownership and Marital Property (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=1mgF_HSNbpQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "2vIeSGfsTWw",
       "title": "Real Property: Lecture 23: Future Interests (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=2vIeSGfsTWw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "65Eibu004h4",
       "title": "Real Property: Lecture 22: Freehold Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=65Eibu004h4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 1,
       "title": "Estates, Future Interests, Concurrent Ownership, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Possession, Adverse Possession and Concurrent Ownership",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 3,
       "title": "Present Estates, Future Interests, and the Rule Against Perpetuities",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 4,
       "title": "Concurrent Ownership, Landlord-Tenant, and Fair Housing",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 3,
     "topic": "Landlord-Tenant Law, Constructive Eviction, Habitability & NY RPL \u00a7 227-e Mitigation",
     "group": "LANDLORD-TENANT & SERVITUDES",
     "videos": [
      {
       "id": "J3IAF2xOlnI",
       "title": "Real Property: Lecture 8: Landlord-Tenant Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=J3IAF2xOlnI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "pRyJswntaAo",
       "title": "Real Property: Additional Lecture 7: Landlord-Tenant Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=pRyJswntaAo",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "O-zS6nGU-_8",
       "title": "Landlord-Tenant Law, Constructive Eviction, Habitability & NY RPL \u00a7 227-e Mitigation",
       "url": "https://www.youtube.com/watch?v=O-zS6nGU-_8",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "Rd3YQWXAaF0",
       "title": "Landlord-Tenant Questions Are Just Remedy Questions | #Shorts",
       "url": "https://www.youtube.com/watch?v=Rd3YQWXAaF0",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Landlord and Tenant",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 8,
       "title": "Landlord-Tenant in Depth: Termination, Eviction, Assignment, Habitability, and Fair Housing",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 4,
       "title": "Concurrent Ownership, Landlord-Tenant, and Fair Housing",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Easements, Real Covenants, Equitable Servitudes & Common Scheme Doctrine",
     "group": "LANDLORD-TENANT & SERVITUDES",
     "videos": [
      {
       "id": "PSQpD1vII54",
       "title": "Real Property: Lecture 9: Easements and Promises (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=PSQpD1vII54",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "p_3lHLdghGc",
       "title": "Real Property: Lecture 8: Real Covenants (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=p_3lHLdghGc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "efMtqLkMZdE",
       "title": "Real Property: Additional Lecture 12: Real Covenants & Servitudes (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=efMtqLkMZdE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "YEdSp_H2mZY",
       "title": "Real Property: Lecture 24: Easements and Promises (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YEdSp_H2mZY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "DNLjHTG6FMs",
       "title": "Easements, Real Covenants, Equitable Servitudes & Common Scheme Doctrine",
       "url": "https://www.youtube.com/watch?v=DNLjHTG6FMs",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "4VMVcRedV3w",
       "title": "Real Property: Additional Lecture 3: Common Law Estates (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4VMVcRedV3w",
       "kind": "more-lecture",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Easements, Covenants and Servitudes",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 5,
       "title": "Easements, Covenants, Servitudes, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 9,
       "title": "Servitudes in Depth: Scope, Transfer, Termination, Licenses, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 11,
       "title": "Real Property: Ownership, Co-Tenancy, and Future Interests in the Official Essays",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Land Sale Contracts, Deed Warranties (Brown v. Lober), Recording Acts & Takings (Loretto)",
     "group": "CONVEYANCING & TAKINGS",
     "videos": [
      {
       "id": "TTOeOHA-8-E",
       "title": "Real Property: Lecture 11: Land Sale Contracts (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=TTOeOHA-8-E",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "8sL3L3QxBO8",
       "title": "Real Property: Lecture 11: Land Contracts, Mortgages & Deeds (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8sL3L3QxBO8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "LHurQlC_iJc",
       "title": "Real Property: Lecture 25: Land Contracts, Mortgages & Deeds (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=LHurQlC_iJc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "kZiQJ3JAdMQ",
       "title": "Land Sale Contracts, Deed Warranties (Brown v. Lober), Recording Acts & Takings (Loretto)",
       "url": "https://www.youtube.com/watch?v=kZiQJ3JAdMQ",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "XNL0JJU7Iww",
       "title": "'As Is' Never Excuses Fraud \u2014 Land Sale Contracts | #Shorts",
       "url": "https://www.youtube.com/watch?v=XNL0JJU7Iww",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 6,
       "title": "Land Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 10,
       "title": "Sales Contracts, Deeds, Recording Priority, Mortgage Priority, and Foreclosure Remedies",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Land Sales, Mortgages, Deeds and Recording",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Adverse Possession & Prescription Deep Dive",
     "group": "ESTATES & TRANSFERS",
     "videos": [
      {
       "id": "i4U1Ejgv1I4",
       "title": "Real Property: Lecture 15: Adverse Possession (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=i4U1Ejgv1I4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "NWn5KZ--bnI",
       "title": "Real Property: Lecture 3: Adverse Possession (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=NWn5KZ--bnI",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uUUS9iFFjx4",
       "title": "Real Property: Lecture 21: Adverse Possession (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=uUUS9iFFjx4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "FD-hyekay6c",
       "title": "A Minor Owner Pauses the Adverse Possession Clock | #Shorts",
       "url": "https://www.youtube.com/watch?v=FD-hyekay6c",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Possession, Adverse Possession and Concurrent Ownership",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 1,
       "title": "Estates, Future Interests, Concurrent Ownership, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 5,
       "title": "Easements, Covenants, Servitudes, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 9,
       "title": "Servitudes in Depth: Scope, Transfer, Termination, Licenses, and Adverse Possession",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Future Interests Deep Dive: Vested & Contingent Remainders, Executory Interests",
     "group": "ESTATES & TRANSFERS",
     "videos": [
      {
       "id": "wmUqrVbnkvw",
       "title": "Real Property: Lecture 5: Future Interests (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=wmUqrVbnkvw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Estates and Future Interests",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 1,
       "title": "Estates, Future Interests, Concurrent Ownership, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 3,
       "title": "Present Estates, Future Interests, and the Rule Against Perpetuities",
       "subject": "Real Property"
      },
      {
       "series": "Official Essays Deep Dive",
       "num": 11,
       "title": "Real Property: Ownership, Co-Tenancy, and Future Interests in the Official Essays",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 8,
     "topic": "The Rule Against Perpetuities: Lives in Being, Cy Pres & the Wait-and-See Reforms",
     "group": "ESTATES & TRANSFERS",
     "videos": [
      {
       "id": "O-zS6nGU-_8",
       "title": "Real Property: Lecture 3: Future Interests & RAP (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=O-zS6nGU-_8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 1,
       "title": "Part 1 \u2014 Estates and Future Interests",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 3,
       "title": "Present Estates, Future Interests, and the Rule Against Perpetuities",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 1,
       "title": "Estates, Future Interests, Concurrent Ownership, and Adverse Possession",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 9,
     "topic": "Landlord-Tenant Deep Dive: Assignments, Subleases & Holdover Tenancies",
     "group": "LAND USE & SERVITUDES",
     "videos": [
      {
       "id": "-XLDhIasuRY",
       "title": "Real Property: Lecture 6: Landlord-Tenant Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=-XLDhIasuRY",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Rd3YQWXAaF0",
       "title": "Landlord-Tenant Questions Are Just Remedy Questions | #Shorts",
       "url": "https://www.youtube.com/watch?v=Rd3YQWXAaF0",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Official Essays Deep Dive",
       "num": 12,
       "title": "Real Property: Landlord-Tenant, Easements, and Land-Use Money Fights in the Official Essays",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Landlord and Tenant",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 4,
       "title": "Concurrent Ownership, Landlord-Tenant, and Fair Housing",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Easements Deep Dive: Creation, Scope, Transfer & Termination in Practice",
     "group": "LAND USE & SERVITUDES",
     "videos": [
      {
       "id": "fMaoQevT8wM",
       "title": "Real Property: Lecture 7: Easements (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=fMaoQevT8wM",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 9,
       "title": "Servitudes in Depth: Scope, Transfer, Termination, Licenses, and Adverse Possession",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 4,
       "title": "Part 4 \u2014 Easements, Covenants and Servitudes",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 11,
     "topic": "Nuisance & Land-Use Conflicts: Trespass Remedies & Zoning Basics",
     "group": "LAND USE & SERVITUDES",
     "videos": [
      {
       "id": "4ifw9iES-fI",
       "title": "Real Property: Lecture 10: Nuisance, Trespass & Natural Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=4ifw9iES-fI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "k0VMnFPUQnk",
       "title": "Real Property: Lecture 10: Zoning & Property Rights (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=k0VMnFPUQnk",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "PN-ibdA_lNQ",
       "title": "Real Property: Additional Lecture 13: DNA of Municipal Zoning (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=PN-ibdA_lNQ",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "XXvWxy9yNTE",
       "title": "Real Property: Additional Lecture 11: Nuisance & Easements (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=XXvWxy9yNTE",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 6,
       "title": "Part 6 \u2014 Zoning, Takings, Rights Incident to Land",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 6,
       "title": "Land Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 10,
       "title": "Sales Contracts, Deeds, Recording Priority, Mortgage Priority, and Foreclosure Remedies",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Mortgages & Foreclosure: Lien Theory, Equity of Redemption & Deficiency Judgments",
     "group": "FINANCE & TITLE",
     "videos": [
      {
       "id": "2llL6571Uss",
       "title": "Real Property: Lecture 16: Mortgages (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=2llL6571Uss",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "WEfXPMsMqWI",
       "title": "Real Property: Lecture 17: Foreclosure (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=WEfXPMsMqWI",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "hltrWGlZFRI",
       "title": "Lien Theory vs Title Theory: Who Really Holds Title? | #Shorts",
       "url": "https://www.youtube.com/watch?v=hltrWGlZFRI",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 10,
       "title": "Sales Contracts, Deeds, Recording Priority, Mortgage Priority, and Foreclosure Remedies",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Land Sales, Mortgages, Deeds and Recording",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 6,
       "title": "Land Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 13,
     "topic": "Recording Deep Dive: Priority Contests, Wild Deeds & Marketable Title",
     "group": "FINANCE & TITLE",
     "videos": [
      {
       "id": "Mk9p2l89kas",
       "title": "Real Property: Lecture 14: Recording Acts (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Mk9p2l89kas",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "GMXkMoMUHTM",
       "title": "Real Property: Lecture 13: Deeds (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=GMXkMoMUHTM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "DdtodPw46Cw",
       "title": "Real Property: Lecture 12: Recording Acts and Bona Fide Purchasers (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=DdtodPw46Cw",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "sge4jBqvXuU",
       "title": "Real Property: Additional Lecture 10: Title & Recording Systems (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=sge4jBqvXuU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 10,
       "title": "Sales Contracts, Deeds, Recording Priority, Mortgage Priority, and Foreclosure Remedies",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Land Sales, Mortgages, Deeds and Recording",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Possession, Adverse Possession and Concurrent Ownership",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 14,
     "topic": "Title Assurance: Title Insurance, Marketable Title Acts & Curative Doctrines",
     "group": "FINANCE & TITLE",
     "videos": [
      {
       "id": "VQQtaamF5bU",
       "title": "Real Property: Lecture 12: Real Estate Closings (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=VQQtaamF5bU",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Ui4hBUQ_Ilg",
       "title": "Real Property: Additional Lecture 9: Real Estate Closings (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=Ui4hBUQ_Ilg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 5,
       "title": "Part 5 \u2014 Land Sales, Mortgages, Deeds and Recording",
       "subject": "Real Property"
      },
      {
       "series": "Real Property Deep Dive",
       "num": 10,
       "title": "Sales Contracts, Deeds, Recording Priority, Mortgage Priority, and Foreclosure Remedies",
       "subject": "Real Property"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 15,
     "topic": "Water Rights, Support & Shared Resources: Riparian, Prior Appropriation & the Support Doctrines",
     "group": "LAND USE & SERVITUDES",
     "videos": [
      {
       "id": "BIBWUpcpclA",
       "title": "Real Property: Lecture 13: Rights Incident to Land (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=BIBWUpcpclA",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 16,
     "topic": "Condominiums, Cooperatives & Homeowners' Associations",
     "group": "FINANCE & TITLE",
     "videos": [
      {
       "id": "E-WlnweiKDo",
       "title": "Real Property: Lecture 9: Private Communities & HOAs (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=E-WlnweiKDo",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 17,
     "topic": "Eminent Domain & Regulatory Takings in Property Practice",
     "group": "FINANCE & TITLE",
     "videos": [
      {
       "id": "xKgyWM5IRlE",
       "title": "Real Property: Lecture 18: Zoning & Takings (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=xKgyWM5IRlE",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Real Property Deep Dive",
       "num": 2,
       "title": "Landlord-Tenant, Servitudes, Sales, Mortgages, Recording, Zoning, and Takings",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 18,
     "topic": "Personal Property Foundations: Gifts, Bailments & Finders",
     "group": "ESTATES & TRANSFERS",
     "videos": [],
     "localVideos": [
      {
       "file": "property-ch18.mp4",
       "path": "assets/video/property-ch18.mp4",
       "title": "Real Property, Chapter Eighteen: Personal Property Foundations \u00e2\u0080\u0094 gifts, bailments, and finders",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Real Property Briefings",
       "num": 2,
       "title": "Part 2 \u2014 Possession, Adverse Possession and Concurrent Ownership",
       "subject": "Real Property"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 19,
     "topic": "Real Property Synthesis Capstone: The Full Transaction Lab",
     "group": "INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "no-main-lecture-in-lecture-library",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 20,
     "topic": "Real Property Final Timed Simulation",
     "group": "INTEGRATED REVIEW",
     "videos": [
      {
       "id": "yk_LD0oBp8Q",
       "title": "Real Property: Lecture 20: Real Property Exam Method (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yk_LD0oBp8Q",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    }
   ]
  },
  "family": {
   "name": "Family Law",
   "chapters": [
    {
     "num": 1,
     "topic": "Family Law Ch. 1 \u00b7 Marriage, Premarital Agreements, Equitable Distribution & Custody (Troxel / UCCJEA)",
     "group": "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
     "videos": [
      {
       "id": "YEkbeyeCz6Y",
       "title": "Family Law: Lecture 1: Mechanics of Marriage (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=YEkbeyeCz6Y",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "wodPzud749o",
       "title": "Family Law: Additional Lecture 2: Entering Marriage (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=wodPzud749o",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "uH5R5qcC9Sg",
       "title": "Family Law: Additional Lecture 1: Evolution of Family Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=uH5R5qcC9Sg",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Official Essays Deep Dive",
       "num": 17,
       "title": "Family Law: Marriage, Divorce, Custody, and Support in the Official Essays",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 1,
       "title": "Marriage, Divorce, Property and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 3,
       "title": "Marriage Validity, Premarital Agreements, and Divorce",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 7,
       "title": "Getting In and Out: Marriage Validity, Annulment, Agreements, and New York Divorce",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 2,
     "topic": "Fundamental Right to Marry (Obergefell) & Premarital Agreements (UPAA vs. NY DRL \u00a7 236(B)(3))",
     "group": "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
     "videos": [
      {
       "id": "-PjT76rsyQw",
       "title": "Family Law: Lecture 2: Premarital & Marital Agreements (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=-PjT76rsyQw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 3,
       "title": "Marriage Validity, Premarital Agreements, and Divorce",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 7,
       "title": "Getting In and Out: Marriage Validity, Annulment, Agreements, and New York Divorce",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 3,
     "topic": "Equitable Distribution, Separate vs. Marital Property & NY 2016 O'Brien Abrogation",
     "group": "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
     "videos": [
      {
       "id": "KtatjLNK8Uk",
       "title": "Family Law: Lecture 5: Property Classification (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=KtatjLNK8Uk",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lD5-I6FW8rw",
       "title": "Equitable Distribution, Separate vs. Marital Property & NY 2016 O'Brien Abrogation",
       "url": "https://www.youtube.com/watch?v=lD5-I6FW8rw",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 1,
       "title": "Marriage, Divorce, Property and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 4,
       "title": "Equitable Distribution and Spousal Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 8,
       "title": "Equitable Distribution and Maintenance in Depth: Classification, Valuation, Pensions, and Modification",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 4,
     "topic": "Child Custody (UCCJEA), Child Support (UIFSA) & Parentage (Michael H. v. Gerald D.)",
     "group": "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
     "videos": [
      {
       "id": "bA9w1UNhzfI",
       "title": "Family Law: Lecture 13: Custody Jurisdiction (UCCJEA) (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=bA9w1UNhzfI",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "F0w-HJ4dOAY",
       "title": "Family Law: Lecture 8: Child Custody (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=F0w-HJ4dOAY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "6T42qV1bBf8",
       "title": "Family Law: Additional Lecture 5: Demystifying Child Custody (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=6T42qV1bBf8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "G6Zk29HxG98",
       "title": "Child Custody (UCCJEA), Child Support (UIFSA) & Parentage (Michael H. v. Gerald D.)",
       "url": "https://www.youtube.com/watch?v=G6Zk29HxG98",
       "kind": "app-lecture",
       "source": "app.js"
      },
      {
       "id": "AzTEWh6Vfgk",
       "title": "Family Law: Additional Lecture 10: Child Support Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AzTEWh6Vfgk",
       "kind": "more-lecture",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "S4mTa_p7Ams",
       "title": "Child Support Belongs to the Child \u2014 Not the Parents | #Shorts",
       "url": "https://www.youtube.com/watch?v=S4mTa_p7Ams",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "Vwi2fXJiW9s",
       "title": "Parentage Always Comes Before Custody | #Shorts",
       "url": "https://www.youtube.com/watch?v=Vwi2fXJiW9s",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Status, Jurisdiction, Property, Custody, and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 5,
       "title": "Child Custody, Visitation, and Relocation",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 9,
       "title": "Custody, Relocation, Nonparents, and Interstate Jurisdiction",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 5,
     "topic": "Modification of Support/Custody, Relocation, Adoption & Domestic Violence Orders",
     "group": "MARRIAGE, PROPERTY & CUSTODY (JULY 2028 NEXTGEN)",
     "videos": [
      {
       "id": "mU6FU7lFQD4",
       "title": "Family Law: Lecture 10: Relocation & Custody Modification (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=mU6FU7lFQD4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "HD3jKq8d7iY",
       "title": "Family Law: Additional Lecture 6: Custody and Relocation (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HD3jKq8d7iY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "kPbx7UcHXHM",
       "title": "Family Law: Additional Lecture 17: Lifecycle of Adoption (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=kPbx7UcHXHM",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "KtatjLNK8Uk",
       "title": "Modification of Support/Custody, Relocation, Adoption & Domestic Violence Orders",
       "url": "https://www.youtube.com/watch?v=KtatjLNK8Uk",
       "kind": "app-lecture",
       "source": "app.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 2,
       "title": "Custody, Visitation, Parentage, Adoption and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 5,
       "title": "Child Custody, Visitation, and Relocation",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 9,
       "title": "Custody, Relocation, Nonparents, and Interstate Jurisdiction",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Status, Jurisdiction, Property, Custody, and Support",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 6,
     "topic": "Divorce Grounds & Procedure: No-Fault, Annulment, Separation & the Action's Architecture",
     "group": "MARRIAGE & DIVORCE",
     "videos": [
      {
       "id": "lD5-I6FW8rw",
       "title": "Family Law: Lecture 3: Divorce Process & Interim Relief (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lD5-I6FW8rw",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "G6Zk29HxG98",
       "title": "Family Law: Lecture 4: Divorce Jurisdiction & Divisible Divorce (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=G6Zk29HxG98",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "AqBpaVK7Bzc",
       "title": "Family Law: Additional Lecture 4: Evolution of Divorce Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AqBpaVK7Bzc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "mSwjxOWWLgk",
       "title": "Family Law: Additional Lecture 3: Anatomy of Annulment (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=mSwjxOWWLgk",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "Ctkbbxc2Tgo",
       "title": "Annulment Is a Time Machine \u2014 Divorce Isn't | #Shorts",
       "url": "https://www.youtube.com/watch?v=Ctkbbxc2Tgo",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 3,
       "title": "Marriage Validity, Premarital Agreements, and Divorce",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 1,
       "title": "Marriage, Divorce, Property and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 7,
       "title": "Getting In and Out: Marriage Validity, Annulment, Agreements, and New York Divorce",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 7,
     "topic": "Property Division Deep Dive: Classification, Valuation & Distribution in Practice",
     "group": "ECONOMICS OF DIVORCE",
     "videos": [
      {
       "id": "BprOiHFRBqg",
       "title": "Family Law: Lecture 6: Equitable Distribution (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=BprOiHFRBqg",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 8,
       "title": "Equitable Distribution and Maintenance in Depth: Classification, Valuation, Pensions, and Modification",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 4,
       "title": "Equitable Distribution and Spousal Support",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 8,
     "topic": "Spousal Support & Maintenance: Formulas, Duration & Modification",
     "group": "ECONOMICS OF DIVORCE",
     "videos": [
      {
       "id": "ccVlQo29GOM",
       "title": "Family Law: Lecture 7: Spousal Maintenance (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=ccVlQo29GOM",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "B_Lfo6CXCCA",
       "title": "Family Law: Additional Lecture 11: Establishing Alimony (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=B_Lfo6CXCCA",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "vGq6S1B1gKc",
       "title": "Family Law: Additional Lecture 12: Alimony Modification (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=vGq6S1B1gKc",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "oVP1W1HzDGw",
       "title": "Support Duration Isn't Set by Marriage Length Alone | #Shorts",
       "url": "https://www.youtube.com/watch?v=oVP1W1HzDGw",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 4,
       "title": "Equitable Distribution and Spousal Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 8,
       "title": "Equitable Distribution and Maintenance in Depth: Classification, Valuation, Pensions, and Modification",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Mistake-Driven",
       "num": 1,
       "title": "Wrong-Answer Patterns: Status, Jurisdiction, Property, Custody, and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 1,
       "title": "Marriage, Divorce, Property and Support",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 9,
     "topic": "Child Support Deep Dive: The Guidelines Calculation, Deviation & Imputed Income",
     "group": "ECONOMICS OF DIVORCE",
     "videos": [
      {
       "id": "8VnnxE4lIrc",
       "title": "Family Law: Lecture 11: Child Support Guidelines (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8VnnxE4lIrc",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "lNb6YMZvwjU",
       "title": "Family Law: Lecture 12: Child Support Modification & Enforcement (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lNb6YMZvwjU",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "9dStNuqq2-8",
       "title": "Family Law: Additional Lecture 9: Child Support Lifecycle (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=9dStNuqq2-8",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "AzTEWh6Vfgk",
       "title": "Family Law: Additional Lecture 10: Child Support Masterclass (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AzTEWh6Vfgk",
       "kind": "more-lecture",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      },
      {
       "id": "S4mTa_p7Ams",
       "title": "Child Support Belongs to the Child \u2014 Not the Parents | #Shorts",
       "url": "https://www.youtube.com/watch?v=S4mTa_p7Ams",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 1,
       "title": "Marriage, Divorce, Property and Support",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 4,
       "title": "Equitable Distribution and Spousal Support",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 10,
     "topic": "Custody Deep Dive: Best Interests, Joint Custody & Parenting Plans",
     "group": "CHILDREN",
     "videos": [
      {
       "id": "xLe5w9JbI6g",
       "title": "Family Law: Lecture 9: Custody: Best Interests & Emergency Orders (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=xLe5w9JbI6g",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "KPNvAd6Tka0",
       "title": "Never Argue Best Interests Before Jurisdiction | #Shorts",
       "url": "https://www.youtube.com/watch?v=KPNvAd6Tka0",
       "kind": "short",
       "source": "lecture-library-data.js/youtube-wire.js (keyword match)"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 5,
       "title": "Child Custody, Visitation, and Relocation",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 9,
       "title": "Custody, Relocation, Nonparents, and Interstate Jurisdiction",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 2,
       "title": "Custody, Visitation, Parentage, Adoption and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 11,
     "topic": "Parentage & Paternity Deep Dive: Presumptions, Estoppel & Assisted Reproduction",
     "group": "CHILDREN",
     "videos": [
      {
       "id": "AXvIftFoqE4",
       "title": "Family Law: Lecture 15: Parentage (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AXvIftFoqE4",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "HNLD2dEiLA4",
       "title": "Family Law: Lecture 16: Assisted Reproduction (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=HNLD2dEiLA4",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 2,
       "title": "Custody, Visitation, Parentage, Adoption and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Briefings",
       "num": 8,
       "title": "Part 8 \u2014 Parentage",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 12,
     "topic": "Adoption Deep Dive: Consent, Termination of Parental Rights & the ICPC",
     "group": "CHILDREN",
     "videos": [
      {
       "id": "yk6XZe-zp0s",
       "title": "Family Law: Lecture 19: Adoption (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=yk6XZe-zp0s",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      },
      {
       "id": "-uwA4nDtyuY",
       "title": "Family Law: Lecture 18: Termination of Parental Rights & ICWA (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=-uwA4nDtyuY",
       "kind": "additional-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 5,
       "title": "Child Custody, Visitation, and Relocation",
       "subject": "Family Law"
      }
     ],
     "gapFlags": []
    },
    {
     "num": 13,
     "topic": "Family Offenses & Orders of Protection: The Deep Dive",
     "group": "PROTECTION & PROCEDURE",
     "videos": [],
     "localVideos": [
      {
       "file": "family-ch13.mp4",
       "path": "assets/video/family-ch13.mp4",
       "title": "Family Law, Chapter Thirteen: Family Offenses and Orders of Protection \u00e2\u0080\u0094 the deep dive",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 2,
       "title": "Custody, Visitation, Parentage, Adoption and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 14,
     "topic": "Child Abuse & Neglect, Foster Care & Permanency: The Protection System",
     "group": "PROTECTION & PROCEDURE",
     "videos": [
      {
       "id": "zrL3HAPPbM8",
       "title": "Family Law: Additional Lecture 20: Threshold to Permanency (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=zrL3HAPPbM8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 10,
       "title": "Child Support, Parentage, Adoption, Assisted Reproduction, and Protection",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 6,
       "title": "Child Support, Parentage, Adoption, and Protection Orders",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 15,
     "topic": "Nonmarital Families: Cohabitation, Putative Spouses & the Rights Between Marriage and Strangers",
     "group": "MARRIAGE & DIVORCE",
     "videos": [
      {
       "id": "AP0OJ-dlpR8",
       "title": "Family Law: Additional Lecture 15: Non-Marital Cohabitation Law (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=AP0OJ-dlpR8",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [
      {
       "file": "family-ch15.mp4",
       "path": "assets/video/family-ch15.mp4",
       "title": "Family Law, Chapter Fifteen: Nonmarital Families \u00e2\u0080\u0094 cohabitation, putative spouses, and the rights between marriage and strangers",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 3,
       "title": "Marriage Validity, Premarital Agreements, and Divorce",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Briefings",
       "num": 3,
       "title": "Part 3 \u2014 Nonmarital Families",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 16,
     "topic": "Premarital & Separation Agreements Deep Dive: Drafting, Challenges & the Merger Election",
     "group": "PROTECTION & PROCEDURE",
     "videos": [],
     "localVideos": [
      {
       "file": "family-ch16.mp4",
       "path": "assets/video/family-ch16.mp4",
       "title": "Family Law, Chapter Sixteen: Premarital and Separation Agreements \u00e2\u0080\u0094 the deep dive on drafting, challenges, and the merger election",
       "presentOnDisk": false
      }
     ],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 3,
       "title": "Marriage Validity, Premarital Agreements, and Divorce",
       "subject": "Family Law"
      },
      {
       "series": "Family Law Deep Dive",
       "num": 7,
       "title": "Getting In and Out: Marriage Validity, Annulment, Agreements, and New York Divorce",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 17,
     "topic": "Interstate & International Family Law: Full Faith, the PKPA, UIFSA Conflicts & the Hague Abduction Convention",
     "group": "PROTECTION & PROCEDURE",
     "videos": [
      {
       "id": "lUAIQt-Zg28",
       "title": "Family Law: Lecture 14: Interstate Enforcement (UIFSA) (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=lUAIQt-Zg28",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [
      {
       "series": "Family Law Deep Dive",
       "num": 9,
       "title": "Custody, Relocation, Nonparents, and Interstate Jurisdiction",
       "subject": "Family Law"
      }
     ],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped"
     ]
    },
    {
     "num": 18,
     "topic": "Matrimonial Procedure & Temporary Relief: Pendente Lite, Disclosure & Fees",
     "group": "PROTECTION & PROCEDURE",
     "videos": [],
     "localVideos": [
      {
       "file": "family-ch18.mp4",
       "path": "assets/video/family-ch18.mp4",
       "title": "Family Law, Chapter Eighteen: Matrimonial Procedure and Temporary Relief \u00e2\u0080\u0094 pendente lite, disclosure, and fees",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    },
    {
     "num": 19,
     "topic": "Family Law Synthesis Capstone: One Family, Every Doctrine",
     "group": "INTEGRATED REVIEW",
     "videos": [
      {
       "id": "8ot5M2zOa5o",
       "title": "Family Law: Lecture 20: Family Law Exam Method (Bar Exam)",
       "url": "https://www.youtube.com/watch?v=8ot5M2zOa5o",
       "kind": "main-lecture",
       "source": "lecture-library-data.js"
      }
     ],
     "localVideos": [],
     "podcasts": [],
     "gapFlags": [
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match"
     ]
    },
    {
     "num": 20,
     "topic": "Family Law Final Timed Simulation",
     "group": "INTEGRATED REVIEW",
     "videos": [],
     "localVideos": [
      {
       "file": "family-ch20.mp4",
       "path": "assets/video/family-ch20.mp4",
       "title": "Family Law, Chapter Twenty: the Final Timed Simulation",
       "presentOnDisk": false
      }
     ],
     "podcasts": [],
     "gapFlags": [
      "main-lecture-is-local-file-missing",
      "fewer-than-2-youtube-videos-mapped",
      "no-podcast-keyword-match",
      "local-video-in-manifest-but-file-missing"
     ]
    }
   ]
  }
 }
};
if (typeof module !== 'undefined') module.exports = window.BF_LECTURE_PARTNERS;
