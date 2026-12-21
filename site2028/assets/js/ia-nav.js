/* Shell navigation. Every existing More button stays in the page and keeps
   its onclick. Landing pages only point at those buttons. */
(function () {
  var IA = { view: null, subjectId: null, last: null };
  window.BF_IA = IA;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function buttons() {
    return Array.prototype.slice.call(document.querySelectorAll("#more-panel .nav-btn"));
  }
  function labelOf(btn) {
    var s = btn.querySelector("span");
    return s ? s.textContent.replace(/\s+/g, " ").trim() : btn.id;
  }
  function taskOf(btn) {
    var task = btn.closest(".bf25-task");
    if (!task) return "(top)";
    var t = task.querySelector(".bf25-task-head .t");
    return t ? t.textContent.trim() : "(top)";
  }
  function items() {
    return buttons().map(function (btn) {
      var label = labelOf(btn);
      var task = taskOf(btn);
      var group = window.bfIaClassify(btn.id, label, task);
      var parts = label.split(/\s+[—–]\s+/);
      return {
        id: btn.id, label: label, task: task, group: group,
        title: parts[0],
        desc: parts.length > 1 ? parts.slice(1).join(" — ") : "Opens this section."
      };
    });
  }
  function groupMeta(id) {
    return (window.BF_IA_GROUPS || []).filter(function (g) { return g.id === id; })[0] || { id: id, name: id, blurb: "" };
  }

  function openButton(id) {
    var btn = $(id);
    if (!btn) return;
    var item = items().filter(function (it) { return it.id === id; })[0];
    IA.view = null;
    IA.subjectId = null;
    IA.last = item || { id: id, label: labelOf(btn), group: "tools", title: labelOf(btn) };
    try { if (window.bfToggleMore) window.bfToggleMore(false); } catch (e) {}
    btn.click();
    paintChrome();
  }
  window.bfIaOpen = openButton;

  window.bfIaHome = function () {
    IA.view = null;
    IA.subjectId = null;
    IA.last = null;
    try { if (window.bfToggleMore) window.bfToggleMore(false); } catch (e) {}
    if (typeof switchDeskView === "function") switchDeskView("dashboard");
    else if (typeof window.bfNavGo === "function") window.bfNavGo("dashboard");
    paintChrome();
  };
  window.bfIaGroup = function (id) {
    IA.view = id;
    IA.subjectId = null;
    IA.last = null;
    try { if (window.bfToggleMore) window.bfToggleMore(false); } catch (e) {}
    if (typeof renderAll === "function") renderAll();
    else paintLanding();
    window.scrollTo({ top: 0 });
  };
  window.bfIaSubjects = function () {
    IA.view = "subjects";
    IA.subjectId = null;
    IA.last = null;
    if (typeof renderAll === "function") renderAll();
    window.scrollTo({ top: 0 });
  };
  window.bfIaSubject = function (sid) {
    IA.view = "subject";
    IA.subjectId = sid;
    IA.last = null;
    if (typeof renderAll === "function") renderAll();
    window.scrollTo({ top: 0 });
  };

  function card(title, desc, action) {
    return '<button type="button" class="bf-ia-card" onclick="' + action + '"><b>' + esc(title) + '</b><span>' + esc(desc) + '</span></button>';
  }

  function landing(groupId) {
    var meta = groupMeta(groupId);
    var list = items().filter(function (it) { return it.group === groupId; });
    var extra = "";
    if (groupId === "learn") {
      extra = card("All nine subjects", "Lectures, cases, tests, and review for one subject, in one place.", "bfIaSubjects()");
    }
    if (groupId === "practice") {
      extra = card("Essays", "117 New York essays, July 2016–February 2026. Search by exam date, subject, or a word from the question. Each one opens the Board’s document: the question and both published sample answers.", "bfOpenPublishedEssay()");
    }
    if (groupId === "plan") {
      extra = card("Readiness dashboard", "The 500–750 study estimate, streaks, and what you have finished.", "bfIaHome()");
    }
    if (groupId === "tools") {
      extra = card("Original full list", "Every section in the long list, if you already know its old name.", "bfToggleMore(true)");
    }
    return '<section class="bf-ia-landing">'
      + '<p class="bf-ia-kicker">' + esc(meta.name) + '</p>'
      + '<h1 class="bf-ia-title">' + esc(meta.name) + '</h1>'
      + '<p class="bf-ia-blurb">' + esc(meta.blurb) + '</p>'
      + '<input class="bf-ia-filter" type="search" placeholder="Filter ' + esc(meta.name.toLowerCase()) + '…" oninput="bfIaFilter(this)">'
      + '<div class="bf-ia-grid">' + extra + list.map(function (it) {
        return card(it.title, it.desc, "bfIaOpen('" + it.id + "')");
      }).join("") + '</div></section>';
  }

  function subjectsLanding() {
    var data = window.SUBJECTS_DATA || (typeof SUBJECTS_DATA !== "undefined" ? SUBJECTS_DATA : []);
    return '<section class="bf-ia-landing"><p class="bf-ia-kicker">Learn</p><h1 class="bf-ia-title">Subjects</h1>'
      + '<p class="bf-ia-blurb">Pick a subject to see its lectures, cases, tests, and review together.</p>'
      + '<div class="bf-ia-grid">' + data.map(function (s) {
        return card(s.name, s.totalChapters + " lectures · " + s.totalAssignedCases + " assigned cases", "bfIaSubject('" + s.id + "')");
      }).join("") + '</div>'
      + (typeof bfUnparsedCaseHtml === "function" ? bfUnparsedCaseHtml() : "")
      + '</section>';
  }

  function subjectLanding(sid) {
    var data = window.SUBJECTS_DATA || (typeof SUBJECTS_DATA !== "undefined" ? SUBJECTS_DATA : []);
    var s = data.filter(function (x) { return x.id === sid; })[0];
    if (!s) return subjectsLanding();
    var actions = [
      ["Lectures", "Whole lectures and the chapter list.", "lectures"],
      ["Cases", "Assigned case briefs for this subject.", "cases"],
      ["Tests", "This subject’s lecture tests.", "tests"],
      ["Review", "Resources, rules, and what to revisit.", "resources"]
    ];
    var chapters = (s.chapters || []).map(function (c, i) {
      return '<button type="button" class="bf-ia-chapter" onclick="bfIaChapter(\'' + s.id + '\',' + i + ')">'
        + '<b>' + (c.num || (i + 1)) + '</b><span>' + esc(c.title) + '</span></button>';
    }).join("");
    return '<section class="bf-ia-landing"><p class="bf-ia-kicker">Learn · Subjects</p><h1 class="bf-ia-title">' + esc(s.name) + '</h1>'
      + '<p class="bf-ia-blurb">' + s.totalChapters + ' lectures and ' + s.totalAssignedCases + ' assigned cases. Everything for this subject starts here. <a href="https://www.youtube.com/@OwlOrder/videos" target="_blank" rel="noopener">More on YouTube</a></p>'
      + '<div class="bf-ia-grid">' + actions.map(function (a) {
        return card(a[0], a[1], "bfIaChapter('" + s.id + "',0,'" + a[2] + "')");
      }).join("") + '</div>'
      + '<h2 class="bf-ia-subhead">Lectures</h2><div class="bf-ia-chapters">' + chapters + '</div>'
      + (typeof bfSubjectLibraryHtml === "function" ? bfSubjectLibraryHtml(s) : "")
      + '</section>';
  }
  window.bfIaChapter = function (sid, idx, tab) {
    var data = window.SUBJECTS_DATA || [];
    var s = data.filter(function (x) { return x.id === sid; })[0];
    IA.view = null;
    IA.last = { group: "learn", title: (s ? s.name + " · " : "") + (tab || "lecture") };
    if (typeof openSubject === "function") openSubject(sid, idx || 0, tab || "lectures");
    paintChrome();
  };
  window.bfIaFilter = function (input) {
    var q = input.value.toLowerCase().trim();
    var cards = input.parentNode.querySelectorAll(".bf-ia-card");
    Array.prototype.forEach.call(cards, function (el) {
      el.style.display = !q || el.textContent.toLowerCase().indexOf(q) !== -1 ? "" : "none";
    });
  };

  function paintLanding() {
    var main = $("main-center-container");
    if (!main || !IA.view) return;
    var html = IA.view === "subjects" ? subjectsLanding() : IA.view === "subject" ? subjectLanding(IA.subjectId) : landing(IA.view);
    main.innerHTML = html;
  }

  function crumbButton(label, action) {
    if (!action) return '<span class="bf-ia-crumb-current">' + esc(label) + '</span>';
    return '<button type="button" class="bf-ia-crumb-btn" onclick="' + action + '">' + esc(label) + '</button>';
  }
  function paintChrome() {
    var bar = $("bf-ia-crumb");
    var parts = [crumbButton("Home", "bfIaHome()")];
    if (IA.view === "subjects") {
      parts.push(crumbButton("Learn", "bfIaGroup('learn')"));
      parts.push(crumbButton("Subjects"));
    } else if (IA.view === "subject") {
      var data = window.SUBJECTS_DATA || (typeof SUBJECTS_DATA !== "undefined" ? SUBJECTS_DATA : []);
      var s = data.filter(function (x) { return x.id === IA.subjectId; })[0];
      parts.push(crumbButton("Learn", "bfIaGroup('learn')"));
      parts.push(crumbButton("Subjects", "bfIaSubjects()"));
      parts.push(crumbButton(s ? s.name : "Subject"));
    } else if (IA.view && groupMeta(IA.view).name) {
      parts.push(crumbButton(groupMeta(IA.view).name));
    } else if (IA.last) {
      parts.push(crumbButton(groupMeta(IA.last.group).name || "Section", "bfIaGroup('" + (IA.last.group || "learn") + "')"));
      parts.push(crumbButton(IA.last.title || IA.last.label));
    } else if (typeof STATE !== "undefined" && STATE.deskView === "subject") {
      parts.push(crumbButton("Learn", "bfIaGroup('learn')"));
      try {
        var sub = (typeof getCurrentSubject === "function") ? getCurrentSubject() : null;
        if (sub) parts.push(crumbButton(sub.name, "bfIaSubject('" + sub.id + "')"));
      } catch (e) {}
      parts.push(crumbButton("This lecture"));
    }
    if (bar) bar.innerHTML = parts.join('<span class="bf-ia-crumb-sep" aria-hidden="true">/</span>');
    document.querySelectorAll("[data-ia]").forEach(function (el) {
      var on = (IA.view && el.getAttribute("data-ia") === IA.view) || (!IA.view && el.getAttribute("data-ia") === "home" && typeof STATE !== "undefined" && STATE.deskView === "dashboard");
      el.classList.toggle("active", !!on);
    });
    var side = $("bf-ia-side");
    if (side && !side.childElementCount) buildSide(side);
  }

  function buildSide(side) {
    var html = '<button type="button" class="bf-ia-side-brand" onclick="bfIaHome()">BarForge</button>';
    html += '<button type="button" data-ia="home" onclick="bfIaHome()">Home</button>';
    (window.BF_IA_GROUPS || []).forEach(function (g) {
      html += '<button type="button" data-ia="' + g.id + '" onclick="bfIaGroup(\'' + g.id + '\')">' + esc(g.name) + '</button>';
    });
    html += '<button type="button" class="bf-ia-side-theme" onclick="toggleTheme()">Theme</button>';
    side.innerHTML = html;
  }

  function homeStrip() {
    if (IA.view) return;
    if (typeof STATE === "undefined" || STATE.deskView !== "dashboard") return;
    var main = $("main-center-container");
    if (!main || main.querySelector(".bf-ia-home-groups")) return;
    var wrap = document.createElement("div");
    wrap.className = "bf-ia-home-groups";
    wrap.innerHTML = (window.BF_IA_GROUPS || []).map(function (g) {
      return card(g.name, g.blurb, "bfIaGroup('" + g.id + "')");
    }).join("");
    var hero = main.querySelector(".fk-hero");
    if (hero) hero.insertAdjacentElement("afterend", wrap);
    else main.insertBefore(wrap, main.firstChild);
  }

  function extendSearch() {
    if (window.__bfIaSearch) return;
    window.__bfIaSearch = true;
    var origBuild = window.buildSearchIndex;
    if (typeof origBuild === "function") {
      window.buildSearchIndex = function () {
        var idx = origBuild();
        if (idx.__iaFeatures) return idx;
        items().forEach(function (it) {
          idx.push({
            type: "Feature", rank: 0,
            label: it.title,
            sub: groupMeta(it.group).name + " · " + it.desc,
            featureId: it.id,
            hay: (it.label + " " + it.group + " " + groupMeta(it.group).name).toLowerCase(),
            text: it.desc
          });
        });
        idx.__iaFeatures = true;
        return idx;
      };
    }
    var origOpen = window.openSearchResult;
    window.openSearchResult = function (i) {
      var row = (typeof SEARCH_RESULTS !== "undefined") ? SEARCH_RESULTS[i] : null;
      if (row && row.type === "Feature" && row.featureId) {
        try { if (typeof closeSearchResults === "function") closeSearchResults(); } catch (e) {}
        var input = $("global-search-input");
        if (input) input.value = "";
        openButton(row.featureId);
        return;
      }
      if (typeof origOpen === "function") origOpen(i);
    };
  }

  function boot() {
    var side = document.createElement("nav");
    side.id = "bf-ia-side";
    side.setAttribute("aria-label", "Main sections");
    document.body.insertBefore(side, document.body.firstChild);
    buildSide(side);
    if (typeof window.renderAll === "function") {
      var prev = window.renderAll;
      window.renderAll = function () {
        prev();
        if (IA.view) paintLanding();
        else homeStrip();
        paintChrome();
      };
    }
    extendSearch();
    paintChrome();
    if (typeof renderAll === "function") {
      try { renderAll(); } catch (e) { homeStrip(); }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
