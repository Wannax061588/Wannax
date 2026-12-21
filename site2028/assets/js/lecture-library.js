/* Applies the owner's lecture map after every other video script.
   Mains, additional lectures, subject More lectures, Shorts, and the
   untied Case Files library. Does not write localStorage. */
(function () {
  var map = window.BF_LECTURE_MAP;
  var data = window.SUBJECTS_DATA;
  if (!map || !data) return;

  function wiredIds() {
    var ids = {};
    (window.CASE_BRIEFS || []).forEach(function (b) {
      if (b && b.audioId) ids[b.audioId] = true;
    });
    return ids;
  }

  var wired = wiredIds();
  var applied = 0;
  data.forEach(function (s) {
    var pack = map[s.id];
    if (!pack) return;
    (s.chapters || []).forEach(function (ch) {
      var row = pack.chapters[String(ch.num)];
      if (!row) return;
      var main = row.main;
      if (main && main.local) {
        ch.videoId = null;
        ch.localVideo = main.local;
        ch.videoTitle = main.title;
        if (main.duration) ch.duration = main.duration;
        ch.bfLectureMain = "local";
      } else if (main && main.id) {
        ch.videoId = main.id;
        ch.videoTitle = main.title;
        if (main.duration) ch.duration = main.duration;
        ch.bfLectureMain = "youtube";
      } else {
        ch.videoId = null;
        ch.bfLectureMain = "none";
      }
      ch.extraVideos = (row.additional || []).map(function (a) {
        return { id: a.id, title: a.title, duration: a.duration || "" };
      });
      applied++;
    });
    s.moreLectures = pack.more || [];
    s.shorts = pack.shorts || [];
    s.caseVideoLibrary = (pack.cases || []).filter(function (c) { return c.id && !wired[c.id]; });
  });
  window.BF_UNPARSED_CASE_VIDEOS = ((map.unparsed && map.unparsed.cases) || []).filter(function (c) {
    return c.id && !wired[c.id];
  });
  window.__bfLectureLibrary = { applied: applied };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  window.bfPlayClip = function (btn, slotId) {
    var slot = document.getElementById(slotId);
    if (!slot || !btn) return;
    var id = btn.getAttribute("data-vid");
    var title = btn.getAttribute("data-title") || "Lecture";
    if (!id) return;
    slot.innerHTML = "";
    var box = document.createElement("div");
    box.className = "video-aspect-box";
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube.com/embed/" + encodeURIComponent(id) + "?rel=0&modestbranding=1";
    frame.title = title;
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.setAttribute("allowfullscreen", "");
    box.appendChild(frame);
    var cap = document.createElement("p");
    cap.className = "bf-clip-caption";
    cap.textContent = title;
    var link = document.createElement("a");
    link.className = "btn btn-sm";
    link.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Open on YouTube";
    slot.appendChild(box);
    slot.appendChild(cap);
    slot.appendChild(link);
  };

  function button(v, slot) {
    return '<button type="button" class="bf-clip" data-vid="' + esc(v.id) + '" data-title="' + esc(v.title) + '" onclick="bfPlayClip(this,\'' + slot + '\')">'
      + '<b>' + esc(v.title) + '</b>'
      + (v.duration ? '<span>' + esc(v.duration) + '</span>' : '')
      + '</button>';
  }

  function block(eyebrow, title, blurb, items, slot, listClass) {
    if (!items || !items.length) return "";
    return '<section class="card bf-lib">'
      + '<div class="eyebrow">' + esc(eyebrow) + '</div>'
      + '<h3 class="serif-h3" style="margin-top:4px;">' + esc(title) + '</h3>'
      + (blurb ? '<p class="bf-lib-blurb">' + esc(blurb) + '</p>' : '')
      + '<div class="' + listClass + '">' + items.map(function (v) { return button(v, slot); }).join("") + '</div>'
      + '<div class="bf-clip-slot" id="' + slot + '"></div>'
      + '</section>';
  }

  window.bfAdditionalLecturesHtml = function (ch) {
    var items = (ch && ch.extraVideos) || [];
    if (!items.length) return "";
    var clips = items.map(function (v) {
      return { id: v.id || v.videoId, title: v.title, duration: v.duration || "" };
    }).filter(function (v) { return v.id; });
    return block(
      "Additional lectures",
      "Additional lectures",
      "Other @OwlOrder lectures on this chapter, oldest first. The main lecture stays above.",
      clips,
      "bf-add-slot",
      "bf-clip-list"
    );
  };

  window.bfSubjectLibraryHtml = function (s) {
    if (!s) return "";
    return block(
      "More lectures",
      "More lectures",
      "Subject-wide reviews and surveys. These are not the main lecture of one chapter.",
      s.moreLectures || [],
      "bf-more-slot-" + s.id,
      "bf-clip-list"
    ) + block(
      "Quick reviews",
      "Quick reviews (Shorts)",
      "Short reviews for this subject.",
      s.shorts || [],
      "bf-shorts-slot-" + s.id,
      "bf-shorts-strip"
    ) + block(
      "Case Files",
      "Case video library",
      "Case Files videos that are not attached to a brief. Briefs that already have a video keep it.",
      s.caseVideoLibrary || [],
      "bf-case-slot-" + s.id,
      "bf-clip-list"
    );
  };

  window.bfUnparsedCaseHtml = function () {
    return block(
      "Case Files",
      "Case videos not filed under a subject",
      "These Case Files videos are not attached to a brief and did not parse to one subject.",
      window.BF_UNPARSED_CASE_VIDEOS || [],
      "bf-case-slot-unparsed",
      "bf-clip-list"
    );
  };
})();
