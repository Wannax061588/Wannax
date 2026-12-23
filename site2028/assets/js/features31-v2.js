/* ============================================================
   BARFORGE — FEATURES 31 (Per-Lecture Cases, 2026-11-22)
   The order (2026-11-22, confirmed twice): every lecture in every
   subject gets its OWN Cases list. NOT a name list: every case entry
   carries its full 8-part brief AND its Case Files YouTube video
   attached inside the entry. A case with no YouTube video is labeled
   plainly inside its entry ("No YouTube video"), and the coverage
   page (More panel: "Cases for Every Lecture") names, per subject,
   every case used on a lecture list that has no video, and flags
   every lecture left with no case — flagged, never filled with an
   unrelated case.

   CORRECTION (2026-11-22, Giorgi's exact order): "THERE SHOULD ONLY
   BE CASES OF THAT LECTURE." The first version of this file also
   matched by doctrine overlap, which put cases on lectures that are
   not theirs (Erie appeared on Civil Procedure Ch. 1; Erie belongs
   to Ch. 15). The doctrine-match tier is REMOVED entirely. A case
   now appears on a lecture ONLY if it is precisely linked with that
   lecture: (1) it is the chapter's own assigned case (its Case
   Files audio id), or (2) the case is named or discussed in the
   lecture's own materials (title, Resources — Plain English, Rules
   + Exceptions, Landmark Cases, Worked Applications — and its
   lecture script). A case is never added only because its doctrine
   matches the lecture's topic. Each lecture's Cases tab also
   carries a button opening the subject's FULL case list — every
   case of that subject, each with its brief and YouTube video
   inside the entry (view "allcases31").

   Also here: each subject's displayed case count (totalAssignedCases)
   is recomputed live from the brief data — distinct cases per
   subject — the same computation Phase 3 verified (100/100/105/100/
   109/100/124/100/100). Features 30 attempted this through
   window.SUBJECTS_DATA, which is never set; this file reads the
   catalog through the bare SUBJECTS_DATA binding the other feature
   files use, so the Subjects screen shows the true totals.

   Additive only. Nothing existing is changed or removed.
   ============================================================ */
(function () {
  "use strict";

  var S31 = { view: null, allSubject: null, briefCache: null, matchCache: {}, dfCache: {}, countsDone: false };

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function main() { return document.getElementById("main-center-container"); }
  function subjectsData() { try { return SUBJECTS_DATA || []; } catch (e) { return []; } }

  var MERGE = {
    "civil procedure": "Civil Procedure", "civpro": "Civil Procedure",
    "contracts": "Contracts", "torts": "Torts",
    "business associations": "Business Associations", "busassoc": "Business Associations",
    "criminal law": "Criminal Law", "criminal law and procedure": "Criminal Law", "crim": "Criminal Law",
    "evidence": "Evidence", "constitutional law": "Constitutional Law", "conlaw": "Constitutional Law",
    "real property": "Real Property", "property": "Real Property",
    "family law": "Family Law", "family": "Family Law"
  };
  var ORDER = ["Civil Procedure", "Contracts", "Torts", "Business Associations", "Criminal Law", "Evidence", "Constitutional Law", "Real Property", "Family Law"];

  /* ---------- canonical names / citations (same rules as Phases 1–3) ---------- */
  function canon(n) {
    var s = " " + String(n == null ? "" : n).toLowerCase().replace(/&amp;/g, " and ").replace(/&/g, " and ").replace(/['\u2019]/g, "").replace(/[^a-z0-9]+/g, " ") + " ";
    var map = { " assn ": " association ", " assoc ": " association ", " co ": " company ", " corp ": " corporation ", " mcintosh ": " mintosh ", " dept ": " department ", " natl ": " national ", " intl ": " international " };
    for (var k in map) s = s.split(k).join(map[k]);
    return s.replace(/\s+/g, " ").trim();
  }
  function citeKey(c) {
    var s = String(c == null ? "" : c).split("|")[0];
    if (!/\d/.test(s)) return "";
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  }
  function cleanCite(b) {
    var parts = String(b.cite || "").split("|").map(function (x) { return x.trim(); }).filter(Boolean);
    if (parts.length && MERGE[parts[0].toLowerCase()]) parts.shift();
    return { cite: parts[0] || "", note: parts.slice(1).join(" · ") };
  }

  /* ---------- the distinct brief collection, per subject ---------- */
  function briefCollection() {
    if (S31.briefCache) return S31.briefCache;
    var per = {};
    (window.CASE_BRIEFS || []).forEach(function (b) {
      var s = MERGE[String(b.subject || "").toLowerCase()] || String(b.subject || "");
      if (!per[s]) per[s] = { list: [], names: {}, cites: {} };
      var cn = canon(b.name), ck = citeKey(b.cite);
      if (per[s].names[cn] || (ck && per[s].cites[ck])) return;
      per[s].names[cn] = true; if (ck) per[s].cites[ck] = true;
      per[s].list.push(b);
    });
    S31.briefCache = per;
    return per;
  }

  /* ---------- fix the Subjects-screen case counts from live data ---------- */
  function patchCounts31() {
    if (S31.countsDone) return;
    try {
      var per = briefCollection();
      subjectsData().forEach(function (s) {
        var key = MERGE[String(s.name || "").toLowerCase()] || s.name;
        if (per[key]) s.totalAssignedCases = per[key].list.length;
      });
      S31.countsDone = true;
    } catch (e) {}
  }

  /* ---------- token machinery for substance matching ---------- */
  var STOP = {};
  ("the of and or a an to in on for by with as at from is are was were be been it its this that these those " +
   "v vs in re ex parte et al the state states united people city county board commission department secretary " +
   "inc corp co company llc ltd national american general new " +
   "case cases court courts law laws rule rules lecture chapter doctrine doctrines question questions " +
   "plaintiff defendant appellant appellee petitioner respondent claimant " +
   "when where which who whom what how why under over after before between against during " +
   "one two first second may must shall can not no yes if then than so such other another any all each").split(" ").forEach(function (w) { STOP[w] = 1; });
  var SURNAME_BLOCK = { york: 1, washington: 1, johnson: 1, smith: 1, brown: 1, jones: 1, williams: 1, taylor: 1, miller: 1, davis: 1, wilson: 1, anderson: 1, thomas: 1, moore: 1, martin: 1, jackson: 1, thompson: 1, white: 1, harris: 1, clark: 1, lewis: 1, walker: 1, hall: 1, young: 1, king: 1, wright: 1, scott: 1, green: 1, baker: 1, adams: 1, hill: 1, nelson: 1, carter: 1, mitchell: 1, perez: 1, roberts: 1, turner: 1, phillips: 1, campbell: 1, parker: 1, evans: 1, edwards: 1, collins: 1 };

  function tokset(text) {
    var out = {}, parts = String(text == null ? "" : text).toLowerCase().replace(/&amp;/g, " and ").replace(/[^a-z0-9]+/g, " ").split(" ");
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (w.length >= 3 && !STOP[w]) out[w] = 1;
    }
    return out;
  }
  function firstChars(s, n) { return String(s == null ? "" : s).slice(0, n); }

  /* Per-subject document frequency for name tokens and doctrine tokens,
     so a token that appears in many briefs counts for little and a rare
     token counts as a real substance signal. */
  function subjectFreq(subjectName) {
    var per = briefCollection();
    var entry = per[subjectName];
    var f = { name: {}, doc: {}, ready: false };
    if (!entry) return f;
    entry.list.forEach(function (b) {
      var nt = tokset(b.name), i;
      for (i in nt) f.name[i] = (f.name[i] || 0) + 1;
      var dn = tokset(cleanCite(b).note + " " + firstChars(b.issue, 160) + " " + firstChars(b.rule, 160));
      for (i in dn) f.doc[i] = (f.doc[i] || 0) + 1;
    });
    f.ready = true;
    return f;
  }

  function chapterText(ch) {
    var r = ch.resources || {};
    return {
      titleLand: [ch.title || "", ch.group || "", r.landmarkCases || ""].join(" "),
      body: [ch.title || "", ch.group || "", ch.summary || "", ch.examNote || "",
             r.plainEnglish || "", r.rulesExceptions || "", r.landmarkCases || "",
             r.workedApplications || "", firstChars(ch.lectureScript || "", 6000)].join(" ")
    };
  }

  /* ---------- precise "named in the lecture" tests ---------- */
  /* Ordered name tokens of a case name (stopwords and "v." removed). */
  function nameTokens(name) {
    var parts = String(name == null ? "" : name).toLowerCase().replace(/&amp;/g, " and ").replace(/[^a-z0-9]+/g, " ").split(" ");
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (w.length >= 3 && !STOP[w]) out.push(w);
    }
    return out;
  }
  /* Canon name with trailing corporate suffixes stripped, so the
     containment test still hits when the lecture text names the case
     without its ", Inc." / "Corp." tail. */
  var CORP_SUFFIX = { inc: 1, llc: 1, ltd: 1, corp: 1, corporation: 1, company: 1, co: 1 };
  function coreCanonName(name) {
    var c = canon(name).split(" ").filter(Boolean);
    while (c.length > 1 && CORP_SUFFIX[c[c.length - 1]]) c.pop();
    return c.join(" ");
  }
  /* In how many of the subject's lectures does a word appear at all?
     A word that shows up in lecture after lecture ("standard",
     "district", "trust") is ordinary English in this corpus, never a
     case-name signal — no matter how rare it is among case names. */
  function subjectDF(subj) {
    if (S31.dfCache[subj.id]) return S31.dfCache[subj.id];
    var df = {}, n = 0;
    (subj.chapters || []).forEach(function (c) {
      n++;
      var t = tokset(chapterText(c).body), k;
      for (k in t) df[k] = (df[k] || 0) + 1;
    });
    var out = { df: df, cap: Math.max(2, Math.floor(n / 5)) };
    S31.dfCache[subj.id] = out;
    return out;
  }
  function isDistinctive(tok, freq, dfInfo) {
    return tok.length >= 4 && !SURNAME_BLOCK[tok]
      && (freq.name[tok] || 0) <= 3
      && (dfInfo.df[tok] || 0) <= dfInfo.cap;
  }

  /* STRICT matching (correction 2026-11-22): which of the subject's
     briefs are precisely linked with THIS lecture — (1) its own
     assigned case (the chapter's Case Files audio id / case title, or
     its own brief where the app itself marks it as the chapter's
     own), or (2) a case NAMED in the lecture's own materials: its
     full name appears in the lecture's text, or the lecture refers
     to it by its distinctive lead name word together with another of
     its name words (the "Cohen v. Beneficial" short form). Stray
     single words never count, and there is NO doctrine-overlap tier:
     a case is never added only because its doctrine matches the
     lecture's topic. The one sample caseBrief object each subject's
     first chapter carries in the raw data is NOT an assignment (the
     app itself ignores it — hasOwnCaseBrief is never set); it put
     Erie on Civil Procedure Ch. 1, and it no longer counts. */
  function casesForLecture(subj, ch) {
    var key = subj.id + ":" + ch.num;
    if (S31.matchCache[key]) return S31.matchCache[key];
    var subjectName = MERGE[String(subj.name || "").toLowerCase()] || subj.name;
    var per = briefCollection();
    var entry = per[subjectName];
    var out = [];
    if (entry) {
      var freq = subjectFreq(subjectName);
      var dfInfo = subjectDF(subj);
      var txt = chapterText(ch);
      var bodyCanon = " " + canon(txt.body) + " ";
      var bodyToks = tokset(txt.body);
      var ownAudio = ch.caseAudioId || ch.ownCaseAudioId || null;
      var ownTitle = ch.caseTitle || ch.ownCaseTitle || "";
      var ownBriefCanon = "";
      if (ch.hasOwnCaseBrief && ch.caseBrief && ch.caseBrief.title) ownBriefCanon = canon(String(ch.caseBrief.title).split(", ").slice(0, 1)[0]);

      entry.list.forEach(function (b) {
        var score = 0, own = false;
        if (ownAudio && b.audioId && b.audioId === ownAudio) own = true;
        if (!own && ownTitle && canon(ownTitle) === canon(b.name)) own = true;
        if (!own && ownBriefCanon && ownBriefCanon === canon(b.name)) own = true;
        if (own) score += 1000;

        /* (2) the case is named / discussed in the lecture's own text */
        var core = coreCanonName(b.name);
        if (core && bodyCanon.indexOf(" " + core + " ") !== -1) {
          score += 120;
        } else {
          var ntoks = nameTokens(b.name), lead = null, present = 0, i2;
          for (i2 = 0; i2 < ntoks.length; i2++) {
            if (bodyToks[ntoks[i2]]) present++;
            if (lead === null && isDistinctive(ntoks[i2], freq, dfInfo)) lead = ntoks[i2];
          }
          if (lead !== null && bodyToks[lead] && (present >= 2 || ntoks.length === 1)) score += 40;
        }

        if (own || score >= 40) {
          out.push({ b: b, score: score, own: own });
        }
      });
      out.sort(function (a, z) { return z.score - a.score; });
    }
    S31.matchCache[key] = out;
    return out;
  }

  /* ---------- one case entry: brief + YouTube video inside ---------- */
  window.bf31Play = function (btn, id) {
    var box = btn.parentNode;
    if (!box) return;
    box.innerHTML = '<div class="video-aspect-box" style="padding-bottom:56.25%;">'
      + '<iframe src="https://www.youtube.com/embed/' + id + '?rel=0&modestbranding=1" '
      + 'title="Case Files video" referrerpolicy="strict-origin-when-cross-origin" '
      + 'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
  };

  function briefEntry31(b) {
    var cc = cleanCite(b);
    var badge = b.audioId
      ? ' <span class="pill-badge gold" style="margin-left:6px;">&#9654; YouTube video inside</span>'
      : ' <span class="pill-badge" style="margin-left:6px;">No YouTube video</span>';
    var h = '<details class="collection-brief" style="border:1px solid var(--border-color); border-radius:8px; padding:10px 14px; margin-bottom:8px;">'
      + '<summary style="cursor:pointer; font-weight:600; font-size:14px;">' + esc(b.name)
      + (cc.cite ? ' <span style="font-weight:400; color:var(--text-secondary); font-size:12.5px;">' + esc(cc.cite) + '</span>' : '')
      + badge + '</summary>'
      + '<div style="margin-top:10px; display:flex; flex-direction:column; gap:8px; font-size:13px; line-height:1.6;">';
    if (cc.note) h += '<div style="font-size:12.5px; color:var(--text-secondary);"><strong>Doctrine:</strong> ' + esc(cc.note) + '</div>';
    if (b.audioId) {
      h += '<div><div style="font-weight:600; margin-bottom:6px;">&#127911; ' + esc(b.audioTitle || (b.name + ' — Audio Case Brief')) + ' (@OwlOrderCaseFiles)</div>'
        + '<div class="bf-case-video" data-vid="' + b.audioId + '"></div>'
        + '<div style="margin-top:6px;"><a class="btn btn-sm" href="https://www.youtube.com/watch?v=' + b.audioId + '" target="_blank" rel="noopener">Open on YouTube &#8599;</a></div></div>';
    } else {
      h += '<div style="border:1px dashed var(--border-color); border-radius:8px; padding:8px 12px; color:var(--text-secondary);"><strong>No YouTube video</strong> — this case has no video on the @OwlOrderCaseFiles channel. Its full brief is below.</div>';
    }
    h += '<div><strong>1. Facts.</strong> ' + esc(b.facts) + '</div>'
      + '<div><strong>2. Procedural History.</strong> ' + esc(b.ph) + '</div>'
      + '<div><strong>3. Issue.</strong> ' + esc(b.issue) + '</div>'
      + '<div><strong>4. Holding.</strong> ' + esc(b.holding) + '</div>'
      + '<div><strong>5. Reasoning.</strong> ' + esc(b.reasoning) + '</div>'
      + '<div><strong>6. Rule of Law.</strong> ' + esc(b.rule) + '</div>'
      + '<div><strong>7. Disposition.</strong> ' + esc(b.disp) + '</div>'
      + '<div><strong>8. Significance.</strong> ' + esc(b.sig) + '</div>'
      + (b.src ? '<div style="font-size:11.5px; color:var(--text-muted);">Source: ' + esc(b.src) + '</div>' : '')
      + '</div></details>';
    return h;
  }

  /* ---------- the button to the subject's FULL case list ---------- */
  function jsStr(s) { return String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/'/g, "\\'"); }

  /* Short label for the ACCESS button (Giorgi's wording, 2026-11-22:
     Civil Procedure is "CIVIL LITIGATION"). */
  var ACCESS_SHORT = {
    "Civil Procedure": "CIVIL LITIGATION", "Contracts": "CONTRACTS", "Torts": "TORTS",
    "Business Associations": "BUSINESS ASSOCIATIONS", "Criminal Law": "CRIMINAL LAW",
    "Evidence": "EVIDENCE", "Constitutional Law": "CONSTITUTIONAL LAW",
    "Real Property": "REAL PROPERTY", "Family Law": "FAMILY LAW"
  };

  function allCasesButton31(subj) {
    var subjectName = MERGE[String(subj.name || "").toLowerCase()] || subj.name;
    var per = briefCollection();
    var entry = per[subjectName];
    var n = entry ? entry.list.length : 0;
    /* Civil Procedure and Criminal Law lectures carry their ACCESS button in
       the briefs card lower on the same Cases tab (app.js / features2), so
       this section keeps its plain full-list button for those two — exactly
       one ACCESS button per lecture. Every other subject gets its ACCESS
       button here: the full list sits CLOSED behind it and opens in place
       on click (Giorgi, 2026-11-22: "for every lecture and every subject"). */
    if (subjectName === "Civil Procedure" || subjectName === "Criminal Law") {
      return '<div style="margin-top:14px; border-top:1px solid var(--border-color); padding-top:12px;">'
        + '<button type="button" class="btn btn-primary" onclick="bf31AllCases(\'' + jsStr(subjectName) + '\')">'
        + 'All ' + n + ' ' + esc(subjectName) + ' cases — full list, briefs + YouTube &rarr;</button>'
        + '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:6px;">Opens the complete ' + esc(subjectName)
        + ' case list: every case with its full 8-part brief and its YouTube video inside the entry.</div></div>';
    }
    var list = entry ? entry.list.slice() : [];
    list.sort(function (a, z) {
      var an = String(a.name || "").replace(/&amp;/g, "&"), zn = String(z.name || "").replace(/&amp;/g, "&");
      return an < zn ? -1 : (an > zn ? 1 : 0);
    });
    var withV = 0;
    list.forEach(function (b) { if (b.audioId) withV++; });
    var h = '<div style="margin-top:14px; border-top:1px solid var(--border-color); padding-top:12px;">'
      + '<button type="button" class="btn btn-primary" aria-expanded="false" onclick="bfToggleSubjectCases(this)">'
      + 'ACCESS ALL ' + (ACCESS_SHORT[subjectName] || esc(subjectName.toUpperCase())) + ' CASES</button>'
      + '<div style="font-size:12.5px; color:var(--text-secondary); margin-top:6px;">The complete ' + esc(subjectName)
      + ' case list stays closed until you open it with this button: every case with its full 8-part brief and its YouTube video inside the entry.</div>'
      + '<div class="bf-full-cases" hidden style="margin-top:12px;">'
      + '<div style="font-size:12px; color:var(--text-secondary); margin-bottom:8px;">'
      + list.length + ' briefs &middot; ' + withV + ' with @OwlOrderCaseFiles audio</div>';
    list.forEach(function (b) { h += briefEntry31(b); });
    h += '</div></div>';
    return h;
  }

  function lectureCasesSection(subj, ch) {
    var list = casesForLecture(subj, ch);
    var withV = 0;
    list.forEach(function (x) { if (x.b.audioId) withV++; });
    var h = '<div class="card" style="margin-bottom:14px;">'
      + '<div class="eyebrow">CASES FOR THIS LECTURE · ' + esc(subj.name.toUpperCase()) + ' · CHAPTER ' + esc(ch.num) + '</div>'
      + '<h2 class="serif-h2" style="margin-top:6px;">The cases of this lecture</h2>'
      + '<p style="font-size:13.5px; color:var(--text-secondary); line-height:1.65; margin-top:8px;">'
      + 'Only the cases linked with this precise lecture: this chapter&rsquo;s own assigned case, and the cases named or discussed in this lecture&rsquo;s own materials. '
      + 'No case is added just because its topic is similar. Every entry carries its full 8-part brief and, where one exists, its Case Files YouTube video inside the entry. Every case starts closed — tap a case name to open it: its video starts playing automatically, and opening another case closes the one before it.</p>';
    if (!list.length) {
      h += '<div style="border:1px dashed var(--border-color); border-radius:8px; padding:14px 16px; margin-top:12px;">'
        + '<strong>No case is linked with this precise lecture.</strong>'
        + '<div style="font-size:13px; color:var(--text-secondary); line-height:1.6; margin-top:6px;">No unrelated case has been substituted. This lecture is named on the '
        + '<a href="#" onclick="bfGo31(\'leccases31\'); return false;">Cases for Every Lecture</a> coverage page. '
        + 'The full ' + esc(subj.name) + ' case list is one tap away on the button below.</div></div>';
    } else {
      h += '<div style="font-size:12.5px; color:var(--text-secondary); margin:10px 0 8px;">'
        + list.length + ' cases · ' + withV + ' with YouTube video · ' + (list.length - withV) + ' brief only — no YouTube video</div>';
      list.forEach(function (x) { h += briefEntry31(x.b); });
    }
    h += allCasesButton31(subj);
    h += '</div>';
    return h;
  }

  /* ---------- Cases tab: this lecture's cases lead the tab ---------- */
  var __b31OrigCases = window.renderTab3Cases;
  if (typeof __b31OrigCases === "function") {
    window.renderTab3Cases = function (subj, ch) {
      var html = __b31OrigCases(subj, ch);
      try { html = lectureCasesSection(subj, ch) + html; } catch (e) {}
      return html;
    };
  }

  /* ---------- the subject's FULL case list: every case, brief + YouTube inside ---------- */
  function renderAllCases31(subjectName) {
    var per = briefCollection();
    var entry = per[subjectName];
    var list = entry ? entry.list.slice() : [];
    list.sort(function (a, z) {
      var an = String(a.name || "").replace(/&amp;/g, "&"), zn = String(z.name || "").replace(/&amp;/g, "&");
      return an < zn ? -1 : (an > zn ? 1 : 0);
    });
    var withV = 0;
    list.forEach(function (b) { if (b.audioId) withV++; });
    var h = '<div class="bf31-wrap">';
    h += '<div class="bf31-card"><b>All ' + list.length + ' ' + esc(subjectName) + ' cases — the full list</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Every ' + esc(subjectName) + ' case in the collection, in alphabetical order. '
      + 'Each entry carries its full 8-part brief and, where one exists, its Case Files YouTube video inside the entry. Every case starts closed — tap the case name to open it and its video starts playing automatically; opening another case closes the one before it and stops its video. '
      + withV + ' of the ' + list.length + ' have a YouTube video; the other ' + (list.length - withV) + ' are labeled &ldquo;No YouTube video&rdquo; in their entry. '
      + 'A lecture&rsquo;s own Cases tab shows only that lecture&rsquo;s own cases — this page is the whole subject.</div></div>';
    list.forEach(function (b) { h += briefEntry31(b); });
    h += '</div>';
    return h;
  }

  window.bf31AllCases = function (subjectName) {
    S31.view = "allcases31";
    S31.allSubject = subjectName;
    try { STATE.deskView = "allcases31"; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };

  /* ---------- coverage page: every lecture, flagged lectures, no-video names ---------- */
  function coverageData() {
    var subs = subjectsData();
    var rows = [];
    var tot = { lectures: 0, withCases: 0, flagged: 0 };
    subs.forEach(function (s) {
      var subjectName = MERGE[String(s.name || "").toLowerCase()] || s.name;
      var r = { subject: subjectName, lectures: 0, withCases: 0, flagged: [], noVideo: {}, noVideoList: [] };
      (s.chapters || []).forEach(function (ch) {
        r.lectures++;
        var list = casesForLecture(s, ch);
        if (list.length) {
          r.withCases++;
          list.forEach(function (x) {
            if (!x.b.audioId) {
              var cn = canon(x.b.name);
              if (!r.noVideo[cn]) { r.noVideo[cn] = true; r.noVideoList.push(x.b.name); }
            }
          });
        } else {
          r.flagged.push('Ch. ' + ch.num + ' — ' + ch.title);
        }
      });
      r.noVideoList.sort();
      rows.push(r);
      tot.lectures += r.lectures; tot.withCases += r.withCases; tot.flagged += r.flagged.length;
    });
    return { rows: rows, tot: tot };
  }

  function render31() {
    var d = coverageData();
    var h = '<div class="bf31-wrap">';
    h += '<div class="bf31-card"><b>Cases for Every Lecture — coverage</b>'
      + '<div style="font-size:14.5px;line-height:1.65;margin-top:5px;">Every one of the ' + d.tot.lectures + ' lectures carries its own Cases list on its Cases tab — <b>only that lecture&rsquo;s own cases</b>: its assigned case and the cases named or discussed in its own materials. No case is placed on a lecture just because its doctrine matches the lecture&rsquo;s topic. Each entry carries its full 8-part brief and its Case Files YouTube video inside the entry, and every Cases tab has a button opening the subject&rsquo;s full case list. '
      + d.tot.withCases + ' lectures have at least one precisely-linked case. ' + d.tot.flagged + ' lectures are flagged below: no case is precisely linked with them, and no unrelated case was substituted. '
      + 'The lists under each subject name every case that appears on a lecture list <b>without</b> a YouTube video. The collection-wide list of all 474 briefed cases with no channel video is on the YouTube Channel Audit &amp; Repair page.</div></div>';
    d.rows.forEach(function (r) {
      h += '<div class="bf31-card"><b>' + esc(r.subject) + '</b> <span style="opacity:.75;">(' + r.withCases + ' of ' + r.lectures + ' lectures have cases · ' + r.noVideoList.length + ' lecture-list cases have no YouTube video)</span>';
      if (r.flagged.length) {
        h += '<div style="margin-top:8px;"><b>Flagged lectures — no precisely-linked case:</b>'
          + r.flagged.map(function (t) { return '<div class="bf31-line">' + esc(t) + '</div>'; }).join("") + '</div>';
      } else {
        h += '<div style="margin-top:8px;">No flagged lectures — every lecture in this subject has at least one precisely-linked case.</div>';
      }
      if (r.noVideoList.length) {
        h += '<div style="margin-top:8px;"><b>Cases on this subject&rsquo;s lecture lists with NO YouTube video (' + r.noVideoList.length + '):</b>'
          + '<div style="font-size:13.5px;line-height:1.65;margin-top:4px;">' + r.noVideoList.map(esc).join("; ") + '</div></div>';
      }
      h += '</div>';
    });
    h += '</div>';
    return h;
  }

  window.bfGo31 = function (view) {
    S31.view = view;
    try { STATE.deskView = view; } catch (e) {}
    try { if (window.bfToggleMore) bfToggleMore(false); } catch (e) {}
    if (window.renderAll) window.renderAll();
    window.scrollTo({ top: 0 });
  };

  var __b31OrigRenderAll = window.renderAll;
  window.renderAll = function () {
    if (__b31OrigRenderAll) __b31OrigRenderAll();
    try {
      patchCounts31();
      if (S31.view && STATE.deskView === S31.view) {
        var m = main();
        if (m) m.innerHTML = (S31.view === "leccases31") ? render31() : renderAllCases31(S31.allSubject);
      } else if (STATE.deskView !== "leccases31" && STATE.deskView !== "allcases31") {
        S31.view = null;
      }
      var el = document.getElementById("desk31-leccases31");
      if (el) el.classList.toggle("active", STATE.deskView === "leccases31");
    } catch (e) {}
  };

  patchCounts31();
})();
