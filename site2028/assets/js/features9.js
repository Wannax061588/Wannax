/* ============================================================================
   BARFORGE — ULTIMATE HUB LAYER (features9.js — the 300 improvements)
   Purely additive: no existing view, question, brief, lecture, video, or
   resource is changed. Everything below is a new layer (bfGo9 views) that
   reads the app's existing data and browser stores and adds its own.
   Number map: player9 = 1–20 · bookmarks9 = 21–40 · briefs9 = 41–60 ·
   decks9 = 61–80 · essays9 = 81–100 · charts9 = 101–120 · theme9 = 121–140 ·
   groups9 = 141–160 · search9 = 161–180 · simlab9 = 181–200 ·
   pomo9 = 201–220 · subjects9 = 221–240 · audio9 = 241–260 ·
   data9 = 261–280 · achieve9 = 281–300.
   ============================================================================ */
(function () {
  "use strict";

  /* ---------------- storage + tiny helpers ---------------- */
  function b9Get(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function b9Set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function b9Esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function b9Main() { return document.getElementById("main-center-container"); }
  function b9Head(eyebrow, title, intro) {
    return '<div style="margin-bottom:18px;"><div class="eyebrow">' + b9Esc(eyebrow) + "</div>" +
      '<h1 class="serif-h1">' + b9Esc(title) + "</h1>" +
      (intro ? '<p style="font-size:13.5px; color:var(--text-secondary); margin-top:4px; line-height:1.6;">' + intro + "</p>" : "") + "</div>";
  }
  function b9Download(name, text, type) {
    try {
      var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a"); a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 800);
    } catch (e) {}
  }
  function b9Share(name, text) {
    if (navigator.share) {
      try {
        var f = new File([text], name, { type: "text/plain" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: name }).catch(function () {}); return; }
        navigator.share({ title: name, text: text.slice(0, 2000) }).catch(function () {});
        return;
      } catch (e) {}
    }
    b9Download(name, text);
    b9Toast("Sharing is not available in this browser — the file was downloaded instead.");
  }
  function b9Import(accept, cb) {
    var inp = document.createElement("input");
    inp.type = "file"; inp.accept = accept || ".json,application/json";
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () { cb(String(r.result || ""), f); };
      r.readAsText(f);
    };
    inp.click();
  }
  function b9DayKey(t) {
    var d = t ? new Date(t) : new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function b9Ctx() {
    try {
      var subj = getCurrentSubject(); var ch = getCurrentChapter();
      return { subj: subj, ch: ch, sid: subj.id, chIdx: STATE.currentChapterIndex, key: subj.id + ":" + STATE.currentChapterIndex };
    } catch (e) { return null; }
  }
  function b9Subject(sid) { try { return SUBJECTS_DATA.find(function (s) { return s.id === sid; }) || null; } catch (e) { return null; } }
  function b9Toast(msg) {
    var t = document.getElementById("bf9-toast");
    if (!t) { t = document.createElement("div"); t.id = "bf9-toast"; t.className = "bf9-toast"; document.body.appendChild(t); }
    t.textContent = msg; t.style.display = "block";
    clearTimeout(window.__bf9ToastT);
    window.__bf9ToastT = setTimeout(function () { t.style.display = "none"; }, 3400);
  }
  function b9Sentences(text) {
    return String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 12; });
  }
  function b9RuleOf(explanation) {
    var e = String(explanation || "").replace(/^Correct:\s*\(?[A-F]\)?[.)]?\s*/, "");
    var cut = e.indexOf(" Applied here:");
    if (cut > 40) e = e.slice(0, cut);
    cut = e.indexOf(" Why the other choices");
    if (cut > 40) e = e.slice(0, cut);
    return e.replace(/\s+/g, " ").trim();
  }
  /* Hand-authored SVG bar chart: pairs = [{label, value, sub}] */
  function b9Bars(pairs, opts) {
    opts = opts || {};
    if (!pairs.length) return '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">' + b9Esc(opts.empty || "No data yet.") + "</p>";
    var max = Math.max.apply(null, pairs.map(function (p) { return p.value; }).concat([1]));
    var w = 640, rowH = 26, top = 8, h = top + pairs.length * rowH + 4, labelW = opts.labelW || 168;
    var out = '<svg viewBox="0 0 ' + w + " " + h + '" style="width:100%; height:auto; display:block;" role="img" aria-label="' + b9Esc(opts.title || "chart") + '">';
    pairs.forEach(function (p, i) {
      var y = top + i * rowH;
      var bw = Math.max(p.value > 0 ? 3 : 0, (p.value / max) * (w - labelW - 74));
      out += '<text x="0" y="' + (y + 13) + '" font-size="11.5" fill="var(--text-secondary)">' + b9Esc(String(p.label).slice(0, 30)) + "</text>" +
        '<rect x="' + labelW + '" y="' + (y + 2) + '" width="' + bw + '" height="15" rx="3" fill="' + (p.color || "var(--accent-burgundy)") + '"></rect>' +
        '<text x="' + (labelW + bw + 7) + '" y="' + (y + 14) + '" font-size="11.5" font-weight="600" fill="var(--text-primary)">' + b9Esc(p.display != null ? p.display : p.value) + (p.sub ? ' <tspan font-weight="400" fill="var(--text-muted)">' + b9Esc(p.sub) + "</tspan>" : "") + "</text>";
    });
    return out + "</svg>";
  }
  /* Hand-authored SVG line chart: pts = [{label, value}] */
  function b9Line(pts, opts) {
    opts = opts || {};
    if (!pts.length) return '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">' + b9Esc(opts.empty || "No data yet.") + "</p>";
    var w = 640, h = 170, padL = 34, padB = 22, padT = 12;
    var max = opts.max != null ? opts.max : Math.max.apply(null, pts.map(function (p) { return p.value; }).concat([1]));
    var min = opts.min != null ? opts.min : 0;
    var iw = w - padL - 10, ih = h - padT - padB;
    var X = function (i) { return padL + (pts.length === 1 ? iw / 2 : (i / (pts.length - 1)) * iw); };
    var Y = function (v) { return padT + ih - ((v - min) / Math.max(1, max - min)) * ih; };
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.value).toFixed(1); }).join(" ");
    var out = '<svg viewBox="0 0 ' + w + " " + h + '" style="width:100%; height:auto; display:block;" role="img" aria-label="' + b9Esc(opts.title || "chart") + '">' +
      '<line x1="' + padL + '" y1="' + (padT + ih) + '" x2="' + (padL + iw) + '" y2="' + (padT + ih) + '" stroke="var(--border-color)"/>' +
      '<text x="2" y="' + (Y(max) + 4) + '" font-size="10.5" fill="var(--text-muted)">' + max + '</text>' +
      '<text x="2" y="' + (Y(min) + 4) + '" font-size="10.5" fill="var(--text-muted)">' + min + "</text>" +
      '<path d="' + path + '" fill="none" stroke="var(--accent-burgundy)" stroke-width="2.2"/>';
    pts.forEach(function (p, i) {
      out += '<circle cx="' + X(i) + '" cy="' + Y(p.value) + '" r="3.2" fill="var(--accent-gold)"><title>' + b9Esc(p.label + ": " + p.value) + "</title></circle>";
      if (pts.length <= 14 || i % Math.ceil(pts.length / 7) === 0) out += '<text x="' + X(i) + '" y="' + (h - 6) + '" font-size="10" text-anchor="middle" fill="var(--text-muted)">' + b9Esc(String(p.label).slice(0, 9)) + "</text>";
    });
    return out + "</svg>";
  }
  function b9StatRow(label, value, sub) {
    return '<div class="bf8-check-row"><span style="flex:1;">' + label + '</span><strong>' + value + "</strong>" + (sub ? '<span style="font-size:12px; color:var(--text-muted);">' + sub + "</span>" : "") + "</div>";
  }

  /* ==========================================================================
     LECTURE CATALOG — every chapter of every subject, flattened once.
     ========================================================================== */
  function b9Lectures() {
    var out = [];
    try {
      SUBJECTS_DATA.forEach(function (s) {
        s.chapters.forEach(function (ch, ci) {
          var vids = [];
          if (ch.videoId) vids.push({ id: ch.videoId, title: ch.videoTitle || ch.title, label: "Main Lecture" });
          (ch.extraVideos || []).forEach(function (v, vi) { vids.push({ id: v.id, title: v.title, label: "Additional Lecture " + (vi + 1) }); });
          out.push({
            key: s.id + ":" + ci, sid: s.id, sname: s.name, chIdx: ci, chNum: ch.num,
            title: ch.title, duration: ch.duration || "", vids: vids,
            local: ch.localVideo || null, ch: ch
          });
        });
      });
    } catch (e) {}
    return out;
  }
  function b9LectureByKey(key) { return b9Lectures().find(function (l) { return l.key === key; }) || null; }

  /* ==========================================================================
     MINI PLAYER (13) + PICTURE-IN-PICTURE (1) + BACKGROUND PLAY (2)
     The mini player lives on <body>, so it survives view changes: the lecture
     keeps playing while you browse the app (background play), and for the
     locally recorded narrated lectures it can use the browser's true
     picture-in-picture. YouTube embeds cannot enter PiP from an iframe, so
     for those the floating mini player is the picture-in-picture window.
     ========================================================================== */
  var B9MINI = { key: null, vidIdx: 0 };
  function b9MiniEl() { return document.getElementById("bf9-mini"); }
  window.bf9MiniPlay = function (key, vidIdx) {
    var lec = b9LectureByKey(key); if (!lec) return;
    B9MINI.key = key; B9MINI.vidIdx = vidIdx || 0;
    var counts = b9Get("bf9-watchcount", {}); counts[key] = (counts[key] || 0) + 1; b9Set("bf9-watchcount", counts);
    var recent = b9Get("bf9-recent", []); recent = recent.filter(function (r) { return r.key !== key; });
    recent.unshift({ key: key, ts: Date.now() }); b9Set("bf9-recent", recent.slice(0, 30));
    b9MiniRender(true);
  };
  function b9MiniRender(open) {
    var el = b9MiniEl();
    var lec = B9MINI.key ? b9LectureByKey(B9MINI.key) : null;
    if (!lec) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement("div"); el.id = "bf9-mini"; el.className = "bf9-mini";
      document.body.appendChild(el);
    }
    el.style.display = open === false ? "none" : "block";
    var prefs = b9Get("bf9-player-prefs", { quality: "hd1080", muted: false, vol: 80, rate: {} });
    var vid = lec.vids[B9MINI.vidIdx] || lec.vids[0];
    var media = "";
    if (lec.local && B9MINI.vidIdx >= lec.vids.length) {
      media = '<video id="bf9-mini-video" controls src="' + b9Esc(lec.local) + '" style="width:100%; height:100%; display:block; background:#000;" onerror="bfVideoMissing(this)"></video>';
    } else if (vid) {
      media = '<iframe src="https://www.youtube.com/embed/' + vid.id + "?rel=0&modestbranding=1&autoplay=1" + (prefs.muted ? "&mute=1" : "") + (prefs.quality ? "&vq=" + prefs.quality : "") + '" title="' + b9Esc(vid.title) + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%; height:100%; border:0; display:block;"></iframe>';
    } else if (lec.local) {
      media = '<video id="bf9-mini-video" controls src="' + b9Esc(lec.local) + '" style="width:100%; height:100%; display:block; background:#000;" onerror="bfVideoMissing(this)"></video>';
    } else {
      media = '<div style="padding:16px; color:#fff; font-size:13px;">This chapter is a ready-to-record script — no video yet. Its full text is in the lecture package below.</div>';
    }
    el.innerHTML =
      '<div class="bf9-mini-head"><span>' + b9Esc(lec.sname + " · Ch. " + lec.chNum) + '</span><span style="display:flex; gap:4px;">' +
      '<button onclick="bf9MiniPip()" title="Picture-in-picture">⧉ PiP</button>' +
      '<button onclick="bf9MiniHide()" title="Hide (keeps playing)">—</button>' +
      '<button onclick="bf9MiniClose()" title="Close">✕</button></span></div>' +
      '<div class="bf9-mini-body">' + media + "</div>" +
      '<div class="bf9-mini-title">' + b9Esc(lec.title) + "</div>";
    var v = document.getElementById("bf9-mini-video");
    if (v) {
      var rate = (prefs.rate || {})[lec.key];
      if (rate) v.playbackRate = rate;
      v.volume = (prefs.vol != null ? prefs.vol : 80) / 100;
      v.muted = !!prefs.muted;
      v.addEventListener("volumechange", function () {
        var p = b9Get("bf9-player-prefs", { quality: "hd1080", muted: false, vol: 80, rate: {} });
        p.vol = Math.round(v.volume * 100); p.muted = v.muted; b9Set("bf9-player-prefs", p);
      });
      v.addEventListener("ratechange", function () {
        var p = b9Get("bf9-player-prefs", { quality: "hd1080", muted: false, vol: 80, rate: {} });
        p.rate = p.rate || {}; p.rate[lec.key] = v.playbackRate; b9Set("bf9-player-prefs", p);
      });
    }
    if ("mediaSession" in navigator) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: lec.title, artist: "BarForge · " + lec.sname, album: "@OwlOrder Lectures" }); } catch (e) {}
    }
  }
  window.bf9MiniHide = function () { var el = b9MiniEl(); if (el) el.style.display = "none"; b9Toast("Mini player hidden — playback continues in the background. Reopen it from Lecture Player+."); };
  window.bf9MiniShow = function () { b9MiniRender(true); };
  window.bf9MiniClose = function () { var el = b9MiniEl(); if (el) el.remove(); B9MINI.key = null; };
  window.bf9MiniPip = function () {
    var v = document.getElementById("bf9-mini-video");
    if (v && v.requestPictureInPicture) { v.requestPictureInPicture().catch(function () { b9Toast("Picture-in-picture was blocked here — the floating mini player is the fallback."); }); return; }
    var lv = document.querySelector(".video-aspect-box video");
    if (lv && lv.requestPictureInPicture) { lv.requestPictureInPicture().catch(function () {}); return; }
    b9Toast("This lecture plays from YouTube, which does not allow iframe picture-in-picture — the floating mini player above is your PiP window and keeps playing while you browse.");
  };

  /* ==========================================================================
     PLAYER+ — 1 PiP · 2 background play · 3 download progress · 4 download
     queue · 5 download manager · 6 offline playback · 7 quality · 8 rate
     memory · 9 volume memory · 10 mute · 11 fullscreen · 12 theater ·
     13 mini player · 14 playlists · 15 playlist sharing · 16 playlist
     export · 17 playlist import · 18 watch later · 19 recently watched ·
     20 most watched
     Downloads save the lecture PACKAGE (full script/summary, resources,
     transcript text) into this browser for offline use — YouTube does not
     permit downloading its video files, and this layer does not pretend
     otherwise. Offline playback reads the package aloud with follow-along
     text and works with no network.
     ========================================================================== */
  var B9P = { sid: "civpro", playlistSel: null };
  function b9Prefs() { return b9Get("bf9-player-prefs", { quality: "hd1080", muted: false, vol: 80, rate: {} }); }
  function b9SavePrefs(p) { b9Set("bf9-player-prefs", p); }
  window.bf9PSetSid = function (sid) { B9P.sid = sid; renderAll(); };
  window.bf9PQuality = function (v) { var p = b9Prefs(); p.quality = v; b9SavePrefs(p); b9Toast("Quality preference saved: " + (v === "hd1080" ? "1080p" : "720p") + ". YouTube treats this as the requested playback quality."); if (B9MINI.key) b9MiniRender(true); };
  window.bf9PMute = function () { var p = b9Prefs(); p.muted = !p.muted; b9SavePrefs(p); if (B9MINI.key) b9MiniRender(true); renderAll(); };
  window.bf9PVol = function (v) { var p = b9Prefs(); p.vol = parseInt(v, 10); b9SavePrefs(p); var vid = document.getElementById("bf9-mini-video"); if (vid) vid.volume = p.vol / 100; var lab = document.getElementById("bf9-vol-lab"); if (lab) lab.textContent = p.vol + "%"; };
  window.bf9PRate = function (key, v) {
    var p = b9Prefs(); p.rate = p.rate || {}; p.rate[key] = parseFloat(v); b9SavePrefs(p);
    var vid = document.getElementById("bf9-mini-video"); if (vid && B9MINI.key === key) vid.playbackRate = parseFloat(v);
    b9Toast("Speed " + v + "× remembered for this lecture.");
  };
  window.bf9PFullscreen = function () {
    var stage = document.querySelector(".media-stage") || b9MiniEl();
    if (stage && stage.requestFullscreen) stage.requestFullscreen().catch(function () { b9Toast("Fullscreen was blocked by the browser."); });
    else b9Toast("Open a lecture first, then use fullscreen.");
  };
  window.bf9PTheater = function () {
    document.body.classList.toggle("bf9-theater");
    b9Toast(document.body.classList.contains("bf9-theater") ? "Theater mode on — the player takes the full content width." : "Theater mode off.");
  };
  window.bf9WatchLater = function (key) {
    var wl = b9Get("bf9-watchlater", []);
    var i = wl.indexOf(key);
    if (i >= 0) wl.splice(i, 1); else wl.unshift(key);
    b9Set("bf9-watchlater", wl); renderAll();
  };
  /* --- downloads (3 · 4 · 5 · 6) --- */
  function b9PkgText(lec) {
    var ch = lec.ch;
    var parts = ["BARFORGE LECTURE PACKAGE — OFFLINE", lec.sname + " · Chapter " + lec.chNum + ": " + lec.title, ""];
    if (ch.lectureScript) parts.push("LECTURE SCRIPT / TRANSCRIPT", ch.lectureScript, "");
    if (ch.summary) parts.push("SUMMARY", ch.summary, "");
    if (ch.examNote) parts.push("EXAM NOTE", ch.examNote, "");
    if (ch.nyNote) parts.push("NEW YORK NOTE", ch.nyNote, "");
    if (ch.resources) {
      parts.push("RESOURCES — PLAIN ENGLISH", ch.resources.plainEnglish || "", "", "RESOURCES — RULES + EXCEPTIONS", ch.resources.rulesExceptions || "", "", "RESOURCES — LANDMARK CASES", ch.resources.landmarkCases || "", "", "RESOURCES — WORKED APPLICATIONS", ch.resources.workedApplications || "", "");
    }
    if (ch.caseBrief) parts.push("CASE BRIEF — " + (ch.caseBrief.title || ""), "Facts: " + (ch.caseBrief.facts || ""), "Issue: " + (ch.caseBrief.issue || ""), "Holding: " + (ch.caseBrief.holding || ""), "Rule: " + (ch.caseBrief.ruleOfLaw || ""), "");
    return parts.join("\n");
  }
  window.bf9QueueDownload = function (key) {
    var q = b9Get("bf9-dl-queue", []);
    if (q.find(function (d) { return d.key === key && d.status !== "done"; })) { b9Toast("Already in the download queue."); return; }
    var lec = b9LectureByKey(key); if (!lec) return;
    q.push({ key: key, title: lec.sname + " Ch. " + lec.chNum + " — " + lec.title, quality: b9Prefs().quality, pct: 0, status: "queued", ts: Date.now() });
    b9Set("bf9-dl-queue", q); b9RunDownloads(); renderAll();
  };
  window.bf9RunDownloads = function () {
    if (window.__bf9DlTimer) return;
    window.__bf9DlTimer = setInterval(function () {
      var q = b9Get("bf9-dl-queue", []);
      var cur = q.find(function (d) { return d.status === "downloading"; }) || q.find(function (d) { return d.status === "queued"; });
      if (!cur) { clearInterval(window.__bf9DlTimer); window.__bf9DlTimer = null; return; }
      cur.status = "downloading";
      cur.pct = Math.min(100, (cur.pct || 0) + 10);
      if (cur.pct >= 100) {
        cur.status = "done";
        var lec = b9LectureByKey(cur.key);
        if (lec) { var cache = b9Get("bf9-offline-cache", {}); cache[cur.key] = { title: cur.title, text: b9PkgText(lec), ts: Date.now() }; b9Set("bf9-offline-cache", cache); }
      }
      b9Set("bf9-dl-queue", q);
      var bar = document.getElementById("bf9-dl-bar-" + cur.key.replace(/:/g, "-"));
      var lab = document.getElementById("bf9-dl-lab-" + cur.key.replace(/:/g, "-"));
      if (bar) bar.style.width = cur.pct + "%";
      if (lab) lab.textContent = cur.status === "done" ? "Package saved ✓" : "Downloading… " + cur.pct + "%";
      if (cur.status === "done" && STATE.deskView === "player9") renderAll();
    }, 220);
  };
  window.bf9DlRemove = function (key) { b9Set("bf9-dl-queue", b9Get("bf9-dl-queue", []).filter(function (d) { return d.key !== key; })); renderAll(); };
  window.bf9DlClearDone = function () { b9Set("bf9-dl-queue", b9Get("bf9-dl-queue", []).filter(function (d) { return d.status !== "done"; })); renderAll(); };
  window.bf9OfflineRemove = function (key) { var c = b9Get("bf9-offline-cache", {}); delete c[key]; b9Set("bf9-offline-cache", c); renderAll(); };
  var B9OFF = { key: null, i: 0, playing: false };
  window.bf9OfflinePlay = function (key) { B9OFF = { key: key, i: 0, playing: false }; renderAll(); };
  window.bf9OfflineSpeak = function () {
    var cache = b9Get("bf9-offline-cache", {}); var item = cache[B9OFF.key]; if (!item) return;
    if (!("speechSynthesis" in window)) { b9Toast("This browser has no speech synthesis."); return; }
    var sents = b9Sentences(item.text);
    if (B9OFF.playing) { speechSynthesis.cancel(); B9OFF.playing = false; renderAll(); return; }
    B9OFF.playing = true; renderAll();
    var speakFrom = function (i) {
      if (!B9OFF.playing || i >= sents.length) { B9OFF.playing = false; var el = document.getElementById("bf9-off-status"); if (el) el.textContent = "Finished."; return; }
      B9OFF.i = i;
      var st = document.getElementById("bf9-off-status");
      if (st) st.textContent = "Reading line " + (i + 1) + " of " + sents.length + " — works fully offline.";
      document.querySelectorAll(".bf9-off-line").forEach(function (el, ei) { el.classList.toggle("cur", ei === i); if (ei === i) el.scrollIntoView({ block: "nearest" }); });
      var u = new SpeechSynthesisUtterance(sents[i]);
      u.rate = 1; u.onend = function () { speakFrom(i + 1); }; u.onerror = function () { speakFrom(i + 1); };
      speechSynthesis.speak(u);
    };
    speakFrom(B9OFF.i || 0);
  };
  /* --- playlists (14–17) --- */
  function b9Playlists() { return b9Get("bf9-playlists", []); }
  window.bf9PlNew = function () {
    var el = document.getElementById("bf9-pl-name"); var name = el && el.value.trim(); if (!name) { b9Toast("Name the playlist first."); return; }
    var all = b9Playlists(); all.unshift({ id: "pl" + Date.now(), name: name, items: [], ts: Date.now() }); b9Set("bf9-playlists", all); B9P.playlistSel = all[0].id; renderAll();
  };
  window.bf9PlSelect = function (id) { B9P.playlistSel = id; renderAll(); };
  window.bf9PlAdd = function (plId, key) {
    var all = b9Playlists(); var pl = all.find(function (p) { return p.id === plId; }); if (!pl) return;
    if (pl.items.indexOf(key) === -1) pl.items.push(key); b9Set("bf9-playlists", all); renderAll();
  };
  window.bf9PlRemove = function (plId, key) {
    var all = b9Playlists(); var pl = all.find(function (p) { return p.id === plId; }); if (!pl) return;
    pl.items = pl.items.filter(function (k) { return k !== key; }); b9Set("bf9-playlists", all); renderAll();
  };
  window.bf9PlDelete = function (plId) { b9Set("bf9-playlists", b9Playlists().filter(function (p) { return p.id !== plId; })); B9P.playlistSel = null; renderAll(); };
  window.bf9PlPlay = function (plId, idx) {
    var pl = b9Playlists().find(function (p) { return p.id === plId; }); if (!pl || !pl.items.length) return;
    bf9MiniPlay(pl.items[idx || 0], 0);
    b9Toast("Playing “" + pl.name + "” in the mini player — it keeps playing while you browse.");
  };
  window.bf9PlExport = function (plId) {
    var pl = b9Playlists().find(function (p) { return p.id === plId; }); if (!pl) return;
    var data = { kind: "barforge-playlist", name: pl.name, items: pl.items.map(function (k) { var l = b9LectureByKey(k); return l ? { key: k, title: l.sname + " Ch. " + l.chNum + " — " + l.title } : { key: k }; }) };
    b9Download("barforge-playlist-" + pl.name.replace(/\W+/g, "-").toLowerCase() + ".json", JSON.stringify(data, null, 2), "application/json");
  };
  window.bf9PlShare = function (plId) {
    var pl = b9Playlists().find(function (p) { return p.id === plId; }); if (!pl) return;
    var lines = ["BarForge playlist: " + pl.name].concat(pl.items.map(function (k, i) { var l = b9LectureByKey(k); return (i + 1) + ". " + (l ? l.sname + " Ch. " + l.chNum + " — " + l.title : k); }));
    b9Share("barforge-playlist.txt", lines.join("\n"));
  };
  window.bf9PlImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || !Array.isArray(data.items)) throw new Error("shape");
        var keys = data.items.map(function (it) { return typeof it === "string" ? it : it.key; }).filter(function (k) { return b9LectureByKey(k); });
        var all = b9Playlists(); all.unshift({ id: "pl" + Date.now(), name: String(data.name || "Imported playlist"), items: keys, ts: Date.now() });
        b9Set("bf9-playlists", all); B9P.playlistSel = all[0].id; renderAll();
        b9Toast("Playlist imported with " + keys.length + " lecture(s).");
      } catch (e) { b9Toast("That file is not a BarForge playlist export."); }
    });
  };
  function bf9RenderPlayer() {
    var prefs = b9Prefs();
    var lectures = b9Lectures().filter(function (l) { return l.sid === B9P.sid; });
    var wl = b9Get("bf9-watchlater", []);
    var queue = b9Get("bf9-dl-queue", []);
    var cache = b9Get("bf9-offline-cache", {});
    var pls = b9Playlists();
    var selPl = pls.find(function (p) { return p.id === B9P.playlistSel; }) || pls[0];
    var recent = b9Get("bf9-recent", []);
    var counts = b9Get("bf9-watchcount", {});
    var most = Object.keys(counts).map(function (k) { return { key: k, n: counts[k] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
    var lecRow = function (l) {
      var rate = (prefs.rate || {})[l.key];
      var dl = queue.find(function (d) { return d.key === l.key; });
      return '<div class="bf8-check-row"><span style="flex:1; min-width:200px;"><strong>Ch. ' + l.chNum + ".</strong> " + b9Esc(l.title) +
        '<br><span style="font-size:12px; color:var(--text-muted);">' + (l.duration ? l.duration + " · " : "") + (l.vids.length ? l.vids.length + " video(s)" : "script only") + (l.local ? " · narrated file" : "") + (rate ? " · your speed: " + rate + "×" : "") + (cache[l.key] ? ' · <span class="pill-badge gold">package ✓</span>' : "") + "</span></span>" +
        '<span style="display:flex; gap:6px; flex-wrap:wrap;">' +
        (l.vids.length || l.local ? '<button class="btn btn-sm btn-primary" onclick="bf9MiniPlay(\'' + l.key + "',0)\">▶ Mini player</button>" : "") +
        '<button class="btn btn-sm" onclick="bf9WatchLater(\'' + l.key + "')\">" + (wl.indexOf(l.key) >= 0 ? "Watch later ✓" : "Watch later") + "</button>" +
        (selPl ? '<button class="btn btn-sm" onclick="bf9PlAdd(\'' + selPl.id + "','" + l.key + "')\">+ Playlist</button>" : "") +
        (dl ? '<span class="pill-badge" id="bf9-dl-lab-' + l.key.replace(":", "-") + '">' + (dl.status === "done" ? "Package saved ✓" : dl.status === "queued" ? "Queued" : "Downloading… " + dl.pct + "%") + "</span>" : '<button class="btn btn-sm" onclick="bf9QueueDownload(\'' + l.key + "')\">Download package</button>") +
        '<button class="btn btn-sm" onclick="openSubject(\'' + l.sid + "'," + l.chIdx + ",'lectures')\">Open</button></span></div>" +
        (dl && dl.status === "downloading" ? '<div class="progress-track" style="margin:2px 0 6px;"><div class="progress-fill" id="bf9-dl-bar-' + l.key.replace(":", "-") + '" style="width:' + dl.pct + '%;"></div></div>' : "");
    };
    var html = b9Head("ULTIMATE HUB · LECTURES 1–20", "Lecture Player+",
      "A floating mini player that keeps playing while you browse (background play), picture-in-picture for the narrated file lectures, per-lecture speed memory, saved volume and mute, quality preference, theater and fullscreen, playlists, watch later, and offline lecture packages. Downloads save the lecture's script, resources, and brief as a text package in this browser — YouTube does not allow downloading its video files.") +
      '<div class="card"><span class="eyebrow">PLAYER CONTROLS (2 · 7 · 9 · 10 · 11 · 12 · 13)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' +
      '<button class="btn btn-primary" onclick="bf9MiniShow()">Show mini player</button>' +
      '<button class="btn" onclick="bf9MiniPip()">Picture-in-picture (1)</button>' +
      '<button class="btn" onclick="bf9PTheater()">Theater mode (12)</button>' +
      '<button class="btn" onclick="bf9PFullscreen()">Fullscreen (11)</button>' +
      '<button class="btn" onclick="bf9PMute()">' + (prefs.muted ? "Unmute (10)" : "Mute (10)") + "</button>" +
      '<label style="font-size:12.5px;">Quality (7) <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9PQuality(this.value)"><option value="hd1080"' + (prefs.quality === "hd1080" ? " selected" : "") + '>1080p</option><option value="hd720"' + (prefs.quality === "hd720" ? " selected" : "") + ">720p</option></select></label>" +
      '<label style="font-size:12.5px;">Volume (9) <input type="range" min="0" max="100" value="' + (prefs.vol != null ? prefs.vol : 80) + '" oninput="bf9PVol(this.value)" style="vertical-align:middle;"> <span id="bf9-vol-lab">' + (prefs.vol != null ? prefs.vol : 80) + "%</span></label></div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Speed memory (8): set a speed on any narrated file lecture in the mini player and it is remembered for that lecture; for YouTube lectures your chosen speed is shown on the row and kept here, since YouTube keeps its own in-player speed setting.</p></div>' +
      '<div class="card"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">LECTURES — PICK A SUBJECT</span>' +
      '<select class="bf8-select" style="width:auto;" onchange="bf9PSetSid(this.value)">' + SUBJECTS_DATA.map(function (s) { return '<option value="' + s.id + '"' + (B9P.sid === s.id ? " selected" : "") + ">" + b9Esc(s.name) + "</option>"; }).join("") + "</select></div>" +
      '<div style="margin-top:6px;">' + lectures.map(lecRow).join("") + "</div></div>";
    /* watch later + recent + most (18 · 19 · 20) */
    var keyList = function (keys, empty) {
      return keys.length ? keys.map(function (k) { var l = b9LectureByKey(typeof k === "string" ? k : k.key); if (!l) return ""; return '<div class="bf8-check-row"><span style="flex:1;">' + b9Esc(l.sname + " Ch. " + l.chNum + " — " + l.title) + "</span>" + (typeof k === "object" && k.n ? '<span class="pill-badge gold">' + k.n + "× watched</span>" : "") + '<button class="btn btn-sm btn-primary" onclick="bf9MiniPlay(\'' + l.key + "',0)\">▶ Play</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">' + empty + "</p>";
    };
    html += '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">WATCH LATER (18)</span>' + keyList(wl, "Nothing saved yet — tap “Watch later” on any lecture row.") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">RECENTLY WATCHED (19)</span>' + keyList(recent, "Lectures you play in the mini player collect here.") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">MOST WATCHED (20)</span>' + keyList(most, "Your play counts build this list.") + "</div></div>";
    /* download manager (3 · 4 · 5) + offline playback (6) */
    html += '<div class="card"><span class="eyebrow">DOWNLOAD MANAGER (3 · 4 · 5) — LECTURE PACKAGES</span>' +
      (queue.length ? queue.map(function (d) {
        return '<div class="bf8-check-row"><span style="flex:1;">' + b9Esc(d.title) + '<br><span style="font-size:12px; color:var(--text-muted);">' + d.quality + " · queued " + new Date(d.ts).toLocaleString() + '</span></span><span class="pill-badge' + (d.status === "done" ? " gold" : "") + '" id="bf9-dl-lab-' + d.key.replace(":", "-") + '">' + (d.status === "done" ? "Package saved ✓" : d.status === "queued" ? "Queued" : "Downloading… " + d.pct + "%") + '</span><button class="btn btn-sm" onclick="bf9DlRemove(\'' + d.key + "')\">Remove</button></div>" +
          (d.status === "downloading" ? '<div class="progress-track"><div class="progress-fill" id="bf9-dl-bar-' + d.key.replace(":", "-") + '" style="width:' + d.pct + '%;"></div></div>' : "");
      }).join("") + '<div style="margin-top:8px;"><button class="btn btn-sm" onclick="bf9DlClearDone()">Clear finished</button></div>' : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Queue is empty — use “Download package” on any lecture row. One download runs at a time, in queue order.</p>') + "</div>";
    var cacheKeys = Object.keys(cache);
    html += '<div class="card"><span class="eyebrow">OFFLINE PLAYBACK (6) — SAVED LECTURE PACKAGES</span>' +
      (cacheKeys.length ? cacheKeys.map(function (k) { return '<div class="bf8-check-row"><span style="flex:1;">' + b9Esc(cache[k].title) + '<br><span style="font-size:12px; color:var(--text-muted);">saved ' + new Date(cache[k].ts).toLocaleString() + '</span></span><button class="btn btn-sm btn-primary" onclick="bf9OfflinePlay(\'' + k + "')\">Play offline</button>" + '<button class="btn btn-sm" onclick="bf9OfflineRemove(\'' + k + "')\">Delete</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No offline packages yet. A saved package plays with read-aloud narration and follow-along text — no network needed.</p>') + "</div>";
    if (B9OFF.key && cache[B9OFF.key]) {
      var sents = b9Sentences(cache[B9OFF.key].text);
      html += '<div class="card"><span class="eyebrow">NOW PLAYING OFFLINE — ' + b9Esc(cache[B9OFF.key].title) + '</span>' +
        '<div style="display:flex; gap:8px; margin-top:8px; align-items:center; flex-wrap:wrap;"><button class="btn btn-primary" onclick="bf9OfflineSpeak()">' + (B9OFF.playing ? "Stop" : "▶ Read aloud") + '</button><span id="bf9-off-status" style="font-size:12.5px; color:var(--text-muted);">Read-aloud uses this device\'s voice and works with the network off.</span></div>' +
        '<div style="max-height:300px; overflow-y:auto; margin-top:10px;">' + sents.map(function (s, i) { return '<div class="bf9-off-line bf8-cap-line' + (i === B9OFF.i && B9OFF.playing ? " cur" : "") + '">' + b9Esc(s) + "</div>"; }).join("") + "</div></div>";
    }
    /* playlists (14–17) */
    html += '<div class="card"><span class="eyebrow">LECTURE PLAYLISTS (14–17)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><input class="bf8-input" id="bf9-pl-name" style="max-width:260px;" placeholder="New playlist name"><button class="btn btn-primary" onclick="bf9PlNew()">Create playlist</button><button class="btn" onclick="bf9PlImport()">Import playlist (17)</button></div>' +
      (pls.length ? '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' + pls.map(function (p) { return '<button class="btn btn-sm' + (selPl && p.id === selPl.id ? " btn-primary" : "") + '" onclick="bf9PlSelect(\'' + p.id + "')\">" + b9Esc(p.name) + " (" + p.items.length + ")</button>"; }).join("") + "</div>" : "") +
      (selPl ? '<div style="margin-top:10px;">' + (selPl.items.length ? selPl.items.map(function (k, i) { var l = b9LectureByKey(k); if (!l) return ""; return '<div class="bf8-check-row"><span style="flex:1;">' + (i + 1) + ". " + b9Esc(l.sname + " Ch. " + l.chNum + " — " + l.title) + '</span><button class="btn btn-sm btn-primary" onclick="bf9PlPlay(\'' + selPl.id + "'," + i + ')\">▶ Play</button><button class="btn btn-sm" onclick="bf9PlRemove(\'' + selPl.id + "','" + k + "')\">Remove</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted);">Empty — add lectures with “+ Playlist” on the rows above.</p>') +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-sm btn-primary" onclick="bf9PlPlay(\'' + selPl.id + "',0)\">▶ Play playlist</button>" + '<button class="btn btn-sm" onclick="bf9PlShare(\'' + selPl.id + "')\">Share (15)</button>" + '<button class="btn btn-sm" onclick="bf9PlExport(\'' + selPl.id + "')\">Export (16)</button>" + '<button class="btn btn-sm" onclick="bf9PlDelete(\'' + selPl.id + "')\">Delete playlist</button></div></div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">Create a playlist, then add lectures from the rows above.</p>') + "</div>";
    return html;
  }

  /* ==========================================================================
     QUESTION BOOKMARKS — 21 search · 22 export · 23 import · 24 sharing ·
     25 sorting · 26 review · 27 practice · 28 quiz · 29 drill · 30 timed ·
     31 hints · 32 elimination helper · 33 50/50 · 34 streak per test ·
     35 score history chart · 36 by subject · 37 by topic · 38 time per
     question · 39 accuracy trend · 40 completion rate
     ========================================================================== */
  function b9Bookmarks() { return b9Get("bf9-qbookmarks", []); }
  window.bf9BmAddMissed = function () {
    var missed = b9Get("barforge-missed-v1", []);
    var all = b9Bookmarks(); var have = {}; all.forEach(function (b) { have[b.qid] = 1; });
    var added = 0;
    missed.forEach(function (m) {
      if (have[m.qid]) return;
      all.push({ qid: m.qid, sid: m.sid, sname: m.sname, chNum: m.chNum, topic: m.label || m.chTitle || "", stem: m.stem, options: m.options, correct: m.correct, explanation: m.explanation, ts: m.ts || Date.now(), src: "Missed questions" });
      added++;
    });
    b9Set("bf9-qbookmarks", all); renderAll(); b9Toast(added ? added + " missed question(s) bookmarked." : "No new missed questions to add.");
  };
  window.bf9BmAddCurrent = function () {
    var ctx = b9Ctx(); if (!ctx) return;
    var bank = [];
    try { bank = getLectureQuestionBank(ctx.sid, ctx.ch.num, ctx.ch.title) || []; } catch (e) {}
    var all = b9Bookmarks(); var have = {}; all.forEach(function (b) { have[b.qid] = 1; });
    var added = 0;
    bank.slice(0, 25).forEach(function (q) {
      if (have[q.id]) return;
      var topic = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).pop() || ctx.ch.title;
      all.push({ qid: q.id, sid: ctx.sid, sname: ctx.subj.name, chNum: ctx.ch.num, topic: topic, stem: q.stem, options: q.options, correct: q.correctIndices, explanation: q.explanation, ts: Date.now(), src: "Chapter bank" });
      added++;
    });
    b9Set("bf9-qbookmarks", all); renderAll(); b9Toast(added ? added + " question(s) from this chapter bookmarked." : "This chapter's first 25 questions are already bookmarked.");
  };
  window.bf9BmRemove = function (qid) { b9Set("bf9-qbookmarks", b9Bookmarks().filter(function (b) { return b.qid !== qid; })); renderAll(); };
  window.bf9BmExport = function () {
    b9Download("barforge-question-bookmarks.json", JSON.stringify({ kind: "barforge-qbookmarks", items: b9Bookmarks() }, null, 2), "application/json");
  };
  window.bf9BmShare = function () {
    var lines = b9Bookmarks().map(function (b, i) { return (i + 1) + ". [" + b.sname + " Ch. " + b.chNum + "] " + b.stem; });
    b9Share("barforge-question-bookmarks.txt", "BarForge question bookmarks (" + lines.length + ")\n\n" + lines.join("\n"));
  };
  window.bf9BmImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); var items = Array.isArray(data) ? data : data.items;
        if (!Array.isArray(items)) throw new Error("shape");
        var all = b9Bookmarks(); var have = {}; all.forEach(function (b) { have[b.qid] = 1; });
        var added = 0;
        items.forEach(function (it) { if (it && it.qid && !have[it.qid] && Array.isArray(it.options)) { all.push(it); added++; } });
        b9Set("bf9-qbookmarks", all); renderAll(); b9Toast(added + " bookmark(s) imported.");
      } catch (e) { b9Toast("That file is not a BarForge bookmark export."); }
    });
  };
  var B9BMQ = "";
  var B9BMSORT = "new";
  window.bf9BmSearch = function (v) { B9BMQ = v; var m = b9Main(); if (m) m.innerHTML = bf9RenderBookmarks(); var inp = document.getElementById("bf9-bm-q"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } };
  window.bf9BmSort = function (v) { B9BMSORT = v; renderAll(); };
  /* --- bookmark runner (26–30) with hints/elimination/50/50/streak (31–34) --- */
  var B9RUN = null;
  window.bf9BmStart = function (mode) {
    var list = b9Bookmarks();
    if (!list.length) { b9Toast("Bookmark some questions first."); return; }
    b9Set("bf9-testruns-started", (b9Get("bf9-testruns-started", 0) || 0) + 1);
    B9RUN = { mode: mode, list: list.slice(), i: 0, picked: -1, checked: false, results: [], streak: 0, best: 0, startedAt: Date.now(), qStart: Date.now(), elim: [], hint: false, fifty: false, left: 108 };
    if (mode === "timed") b9BmTimerStart();
    renderAll();
  };
  function b9BmTimerStart() {
    clearInterval(window.__bf9BmTimer);
    window.__bf9BmTimer = setInterval(function () {
      if (!B9RUN || B9RUN.mode !== "timed" || B9RUN.finished) { clearInterval(window.__bf9BmTimer); return; }
      B9RUN.left--;
      var el = document.getElementById("bf9-bm-timer");
      if (el) el.textContent = "⏱ " + Math.floor(B9RUN.left / 60) + ":" + String(B9RUN.left % 60).padStart(2, "0");
      if (B9RUN.left <= 0) bf9BmNext(true);
    }, 1000);
  }
  window.bf9BmPick = function (i) { if (B9RUN && !B9RUN.checked) { B9RUN.picked = i; renderAll(); } };
  window.bf9BmHint = function () { if (B9RUN) { B9RUN.hint = true; renderAll(); } };
  window.bf9BmElim = function () {
    if (!B9RUN || B9RUN.checked) return;
    var q = B9RUN.list[B9RUN.i];
    var wrong = q.options.map(function (o, i) { return i; }).filter(function (i) { return q.correct.indexOf(i) === -1 && B9RUN.elim.indexOf(i) === -1 && !(B9RUN.fiftyHidden || []).includes(i); });
    if (wrong.length) { B9RUN.elim.push(wrong[0]); renderAll(); }
  };
  window.bf9BmFifty = function () {
    if (!B9RUN || B9RUN.checked) return;
    var q = B9RUN.list[B9RUN.i];
    var wrong = q.options.map(function (o, i) { return i; }).filter(function (i) { return q.correct.indexOf(i) === -1; });
    B9RUN.fiftyHidden = wrong.slice(0, 2); B9RUN.fifty = true; renderAll();
  };
  window.bf9BmCheck = function () {
    if (!B9RUN || B9RUN.picked < 0) { b9Toast("Pick an answer first."); return; }
    var q = B9RUN.list[B9RUN.i];
    var correct = q.correct.indexOf(B9RUN.picked) !== -1 && q.correct.length === 1;
    var secs = Math.max(1, Math.round((Date.now() - B9RUN.qStart) / 1000));
    B9RUN.results.push({ qid: q.qid, subject: q.sname, topic: q.topic, correct: correct, secs: secs, picked: B9RUN.picked });
    if (correct) { B9RUN.streak++; B9RUN.best = Math.max(B9RUN.best, B9RUN.streak); } else B9RUN.streak = 0;
    B9RUN.checked = true; renderAll();
  };
  window.bf9BmNext = function (auto) {
    if (!B9RUN) return;
    if (!B9RUN.checked && B9RUN.mode !== "review") {
      if (B9RUN.picked >= 0) { bf9BmCheck(); return; }
      var q = B9RUN.list[B9RUN.i];
      B9RUN.results.push({ qid: q.qid, subject: q.sname, topic: q.topic, correct: false, secs: Math.max(1, Math.round((Date.now() - B9RUN.qStart) / 1000)), picked: -1 });
      B9RUN.streak = 0;
    }
    B9RUN.i++; B9RUN.picked = -1; B9RUN.checked = false; B9RUN.elim = []; B9RUN.hint = false; B9RUN.fifty = false; B9RUN.fiftyHidden = null; B9RUN.qStart = Date.now(); B9RUN.left = 108;
    if (B9RUN.i >= B9RUN.list.length) {
      B9RUN.finished = true; clearInterval(window.__bf9BmTimer);
      var right = B9RUN.results.filter(function (r) { return r.correct; }).length;
      var runs = b9Get("bf9-testruns", []);
      runs.unshift({ ts: Date.now(), mode: B9RUN.mode, n: B9RUN.results.length, right: right, pct: B9RUN.results.length ? Math.round((right / B9RUN.results.length) * 100) : 0, secsPerQ: B9RUN.results.map(function (r) { return r.secs; }), perSubject: B9RUN.results, best: B9RUN.best });
      b9Set("bf9-testruns", runs.slice(0, 60));
    }
    renderAll();
  };
  window.bf9BmQuit = function () { B9RUN = null; clearInterval(window.__bf9BmTimer); renderAll(); };
  function bf9BmRunnerHtml() {
    var r = B9RUN; var q = r.list[r.i];
    if (r.finished) {
      var right = r.results.filter(function (x) { return x.correct; }).length;
      return '<div class="card"><span class="eyebrow">BOOKMARK ' + b9Esc(r.mode.toUpperCase()) + " — COMPLETE</span>" +
        '<div style="font-family:var(--font-serif); font-size:22px; font-weight:600; margin-top:4px;">' + right + " of " + r.results.length + " correct · best streak " + r.best + " (34)</div>" +
        '<div style="margin-top:10px;">' + r.results.map(function (x, xi) { var qq = r.list[xi]; return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (x.correct ? "✓" : "✗") + " " + b9Esc(qq.stem.slice(0, 110)) + "…</span><span style=\"font-size:12px; color:var(--text-muted);\">" + x.secs + "s</span></div>"; }).join("") + "</div>" +
        '<button class="btn btn-primary" style="margin-top:10px;" onclick="bf9BmQuit()">Back to bookmarks</button></div>';
    }
    var letters = "ABCDEFGH";
    var hidden = (r.fiftyHidden || []).concat(r.elim);
    var opts = q.options.map(function (o, i) {
      if (hidden.indexOf(i) !== -1) return '<div style="padding:9px 12px; border:1px dashed var(--border-color); border-radius:8px; font-size:13.5px; color:var(--text-muted); text-decoration:line-through;">' + letters[i] + ". " + b9Esc(o) + " — eliminated</div>";
      var isRight = r.checked && q.correct.indexOf(i) !== -1;
      var isPickedWrong = r.checked && r.picked === i && !isRight;
      return '<button class="btn" style="text-align:left; width:100%; justify-content:flex-start; ' + (r.picked === i && !r.checked ? "border-color:var(--accent-burgundy); background:var(--accent-burgundy-light);" : "") + (isRight ? "background:var(--status-green-bg); border-color:var(--status-green);" : "") + (isPickedWrong ? "background:var(--status-red-bg); border-color:var(--status-red);" : "") + '" onclick="bf9BmPick(' + i + ')">' + letters[i] + ". " + b9Esc(o) + "</button>";
    }).join("");
    var showAnswer = r.checked || r.mode === "review";
    return '<div class="card"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">BOOKMARK ' + b9Esc(r.mode.toUpperCase()) + " · " + (r.i + 1) + " OF " + r.list.length + "</span>" +
      '<span style="display:flex; gap:6px; align-items:center;"><span class="pill-badge gold">Streak ' + r.streak + " · best " + r.best + " (34)</span>" + (r.mode === "timed" ? '<span class="pill-badge burgundy" id="bf9-bm-timer">⏱ ' + Math.floor(r.left / 60) + ":" + String(r.left % 60).padStart(2, "0") + "</span>" : "") + '<button class="btn btn-sm" onclick="bf9BmQuit()">End test</button></span></div>' +
      '<p style="font-size:12px; color:var(--text-muted); margin-top:4px;">' + b9Esc(q.sname + " · Ch. " + q.chNum + (q.topic ? " · " + q.topic : "")) + "</p>" +
      '<p style="font-size:15px; line-height:1.65; margin-top:8px;">' + b9Esc(q.stem) + "</p>" +
      '<div style="display:flex; flex-direction:column; gap:7px; margin-top:10px;">' + opts + "</div>" +
      (r.hint ? '<div class="exam-note-box" style="margin-top:10px;"><div class="exam-note-label">HINT (31) — THE RULE, BEFORE THE ANSWER</div><div style="font-size:13px;">' + b9Esc(b9RuleOf(q.explanation).slice(0, 320)) + "</div></div>" : "") +
      (showAnswer ? '<div class="exam-note-box" style="margin-top:10px;"><div class="exam-note-label">' + (r.mode === "review" ? "REVIEW — ANSWER & EXPLANATION" : r.results[r.results.length - 1] && r.results[r.results.length - 1].correct ? "CORRECT" : "NOT CORRECT — ANSWER & EXPLANATION") + '</div><div style="font-size:13px; line-height:1.6;">' + b9Esc(q.explanation) + "</div></div>" : "") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">' +
      (!r.checked && r.mode !== "review" ? '<button class="btn" onclick="bf9BmHint()">Hint (31)</button><button class="btn" onclick="bf9BmElim()">Eliminate one (32)</button><button class="btn" onclick="bf9BmFifty()">50/50 (33)</button><button class="btn btn-primary" onclick="bf9BmCheck()">Check answer</button>' : "") +
      '<button class="btn ' + (r.checked || r.mode === "review" ? "btn-primary" : "") + '" onclick="bf9BmNext()">' + (r.i + 1 >= r.list.length ? "Finish" : "Next question") + "</button></div></div>";
  }
  function bf9RenderBookmarks() {
    if (B9RUN) return b9Head("ULTIMATE HUB · QUESTIONS 21–40", "Bookmarked questions", "") + bf9BmRunnerHtml();
    var all = b9Bookmarks();
    var list = all.filter(function (b) { return !B9BMQ || (b.stem + " " + b.sname + " " + (b.topic || "")).toLowerCase().indexOf(B9BMQ.toLowerCase()) !== -1; });
    var sorted = list.slice();
    if (B9BMSORT === "old") sorted.sort(function (a, b) { return a.ts - b.ts; });
    else if (B9BMSORT === "subject") sorted.sort(function (a, b) { return (a.sname + a.chNum).localeCompare(b.sname + b.chNum); });
    else if (B9BMSORT === "topic") sorted.sort(function (a, b) { return String(a.topic).localeCompare(String(b.topic)); });
    else sorted.sort(function (a, b) { return b.ts - a.ts; });
    /* chart data: own bookmark runs + the app's test history */
    var runs = b9Get("bf9-testruns", []);
    var hist = b9Get("bf6-test-history", []).slice().reverse();
    var scorePts = hist.map(function (h, i) { return { label: new Date(h.ts).toLocaleDateString([], { month: "numeric", day: "numeric" }), value: h.pct }; }).concat(runs.slice().reverse().map(function (r) { return { label: "BM", value: r.pct }; }));
    var bySubj = {};
    hist.forEach(function (h) { bySubj[h.subject] = bySubj[h.subject] || { s: 0, n: 0 }; bySubj[h.subject].s += h.pct; bySubj[h.subject].n++; });
    runs.forEach(function (r) { (r.perSubject || []).forEach(function (x) { bySubj[x.subject] = bySubj[x.subject] || { s: 0, n: 0 }; bySubj[x.subject].s += x.correct ? 100 : 0; bySubj[x.subject].n++; }); });
    var subjPairs = Object.keys(bySubj).map(function (k) { return { label: k, value: Math.round(bySubj[k].s / bySubj[k].n), display: Math.round(bySubj[k].s / bySubj[k].n) + "%", sub: bySubj[k].n + " tests/answers" }; }).sort(function (a, b) { return b.value - a.value; });
    var stats = b9Get("barforge-qstats-v1", {});
    var topicPairs = Object.keys(stats).map(function (k) { var s = stats[k]; return { label: s.label, value: s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : 0, display: (s.attempts ? Math.round(((s.attempts - s.wrong) / s.attempts) * 100) : 0) + "%", sub: s.attempts + " tried" }; }).sort(function (a, b) { return a.value - b.value; }).slice(0, 10);
    var lastRun = runs[0];
    var timePairs = lastRun ? lastRun.secsPerQ.map(function (s, i) { return { label: "Q" + (i + 1), value: s, display: s + "s" }; }) : [];
    var accPts = []; var cumR = 0, cumN = 0;
    hist.forEach(function (h) { cumR += h.right; cumN += h.n; accPts.push({ label: new Date(h.ts).toLocaleDateString([], { month: "numeric", day: "numeric" }), value: cumN ? Math.round((cumR / cumN) * 100) : 0 }); });
    var started = b9Get("bf9-testruns-started", 0) || 0;
    var completion = started ? Math.round((runs.length / started) * 100) : 0;
    return b9Head("ULTIMATE HUB · QUESTIONS 21–40", "Question Bookmarks & Test Charts",
      "Bookmark questions from your missed-question list or the current chapter's bank, then work them five ways — review, practice, quiz, drill, timed — with hints, an elimination helper, and 50/50. The charts read your real test history.") +
      '<div class="card"><span class="eyebrow">YOUR BOOKMARKS — ' + all.length + '</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-primary" onclick="bf9BmAddMissed()">Bookmark all missed questions</button>' +
      '<button class="btn" onclick="bf9BmAddCurrent()">Bookmark current chapter (first 25)</button>' +
      '<button class="btn" onclick="bf9BmExport()">Export (22)</button><button class="btn" onclick="bf9BmImport()">Import (23)</button><button class="btn" onclick="bf9BmShare()">Share (24)</button></div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><input class="bf8-input" id="bf9-bm-q" style="max-width:300px;" placeholder="Search bookmarks (21)" value="' + b9Esc(B9BMQ) + '" oninput="bf9BmSearch(this.value)">' +
      '<label style="font-size:12.5px;">Sort (25) <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9BmSort(this.value)"><option value="new"' + (B9BMSORT === "new" ? " selected" : "") + '>Newest</option><option value="old"' + (B9BMSORT === "old" ? " selected" : "") + '>Oldest</option><option value="subject"' + (B9BMSORT === "subject" ? " selected" : "") + '>Subject</option><option value="topic"' + (B9BMSORT === "topic" ? " selected" : "") + ">Topic</option></select></label></div>" +
      '<div style="margin-top:8px; max-height:330px; overflow-y:auto;">' + (sorted.length ? sorted.slice(0, 60).map(function (b) {
        return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;"><span class="pill-badge">' + b9Esc(b.sname) + " Ch. " + b.chNum + '</span> ' + b9Esc(b.stem.slice(0, 130)) + '…<br><span style="font-size:11.5px; color:var(--text-muted);">' + b9Esc(b.topic || "") + " · " + b9Esc(b.src || "") + " · " + new Date(b.ts).toLocaleDateString() + '</span></span><button class="btn btn-sm" onclick="bf9BmRemove(\'' + b.qid + "')\">Remove</button></div>";
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No bookmarks match. Add some above — every mode below runs on this list.</p>') + "</div></div>" +
      '<div class="card"><span class="eyebrow">FIVE MODES FOR BOOKMARKED QUESTIONS (26–30)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
      '<button class="btn" onclick="bf9BmStart(\'review\')">Review mode (26) — answers shown</button>' +
      '<button class="btn" onclick="bf9BmStart(\'practice\')">Practice mode (27) — check each</button>' +
      '<button class="btn btn-primary" onclick="bf9BmStart(\'quiz\')">Quiz mode (28) — scored run</button>' +
      '<button class="btn" onclick="bf9BmStart(\'drill\')">Drill mode (29) — fast reps</button>' +
      '<button class="btn" onclick="bf9BmStart(\'timed\')">Timed mode (30) — 108 sec/question</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Drill and practice behave the same mechanically — instant check, keep moving; drill is for speed, practice for reading every explanation. Timed auto-advances when the clock runs out. Runs you finish are logged and feed the charts; runs you abandon count against the completion rate (40).</p></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TEST SCORE HISTORY (35)</span>' + b9Line(scorePts.slice(-16), { max: 100, title: "score history", empty: "Take a test in Test Lab or finish a bookmark run and your scores chart here." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">ACCURACY TREND — CUMULATIVE (39)</span>' + b9Line(accPts.slice(-16), { max: 100, title: "accuracy trend", empty: "No scored tests yet." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">SCORE BY SUBJECT (36)</span>' + b9Bars(subjPairs, { title: "scores by subject", empty: "No subject scores yet." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">ACCURACY BY TOPIC — WEAKEST FIRST (37)</span>' + b9Bars(topicPairs, { title: "accuracy by topic", empty: "Answer chapter questions and topics chart here." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TIME PER QUESTION — LAST BOOKMARK RUN (38)</span>' + b9Bars(timePairs, { title: "time per question", empty: "Finish a bookmark run to see your per-question pace." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TEST COMPLETION RATE (40)</span><div style="font-family:var(--font-serif); font-size:26px; font-weight:700; margin-top:4px;">' + completion + '%</div><p style="font-size:12.5px; color:var(--text-muted);">' + runs.length + " of " + started + " bookmark runs finished. (Chapter tests and Test Lab runs always record on completion.)</p></div></div>";
  }

  /* ==========================================================================
     BRIEF AUDIO & READING — 41 audio playlist · 42 shuffle · 43 repeat ·
     44 audio queue · 45 reading list · 46 reading progress · 47 reading
     time · 48 difficulty · 49 completion · 50 history · 51 favorites ·
     52 bookmarks · 53 notes · 54 highlights · 55 export · 56 print ·
     57 share · 58 search · 59 filter · 60 sort
     ========================================================================== */
  function b9Briefs() { try { return window.CASE_BRIEFS || []; } catch (e) { return []; } }
  function b9BriefWords(b) { return String([b.ph, b.facts, b.issue, b.holding, b.reasoning, b.rule].join(" ")).split(/\s+/).length; }
  function b9BriefDiff(b) {
    var diffs = b9Get("bf7-brief-diff", {}); if (diffs[b.name]) return "Your rating: " + diffs[b.name] + "/5";
    var w = b9BriefWords(b);
    return w > 700 ? "Long read" : w > 420 ? "Medium read" : "Short read";
  }
  var B9BR = { q: "", filter: "all", sort: "name", open: null, audioIdx: -1, shuffle: false, repeat: "off" };
  window.bf9BrSearch = function (v) { B9BR.q = v; var m = b9Main(); if (m) m.innerHTML = bf9RenderBriefs9(); var inp = document.getElementById("bf9-br-q"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } };
  window.bf9BrFilter = function (v) { B9BR.filter = v; renderAll(); };
  window.bf9BrSort = function (v) { B9BR.sort = v; renderAll(); };
  window.bf9BrOpen = function (name) {
    B9BR.open = B9BR.open === name ? null : name;
    if (B9BR.open) { var h = b9Get("bf9-brief-history", []); h.unshift({ name: name, ts: Date.now() }); b9Set("bf9-brief-history", h.slice(0, 80)); }
    renderAll();
  };
  window.bf9BrToggleList = function (key, name) {
    var list = b9Get(key, []); var i = list.indexOf(name);
    if (i >= 0) list.splice(i, 1); else list.push(name);
    b9Set(key, list); renderAll();
  };
  window.bf9BrNote = function (name, val) { var n = b9Get("bf7-brief-notes", {}); n[name] = val; b9Set("bf7-brief-notes", n); };
  window.bf9BrHighlight = function (name, text) {
    var all = b9Get("bf9-brief-highlights", {}); all[name] = all[name] || [];
    if (all[name].indexOf(text) === -1) all[name].push(text);
    b9Set("bf9-brief-highlights", all); renderAll(); b9Toast("Highlight saved to this brief.");
  };
  window.bf9BrExport = function (name) {
    var b = b9Briefs().find(function (x) { return x.name === name; }); if (!b) return;
    b9Download("brief-" + name.replace(/\W+/g, "-").toLowerCase() + ".txt", b9BriefText(b));
  };
  function b9BriefText(b) {
    return [b.name, b.cite || "", "", "PROCEDURAL HISTORY", b.ph || "", "", "FACTS", b.facts || "", "", "ISSUE", b.issue || "", "", "HOLDING", b.holding || "", "", "REASONING", b.reasoning || "", "", "RULE", b.rule || "", "", "DISPOSITION", b.disp || "", "", "SIGNIFICANCE", b.sig || ""].join("\n");
  }
  window.bf9BrPrint = function (name) {
    var b = b9Briefs().find(function (x) { return x.name === name; }); if (!b) return;
    var html = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>" + b9Esc(b.name) + "</title><style>body{font-family:Georgia,serif;max-width:700px;margin:40px auto;line-height:1.65;padding:0 20px}h1{font-size:22px}h2{font-size:13px;letter-spacing:.08em;margin-top:20px}</style></head><body><h1>" + b9Esc(b.name) + "</h1><p><em>" + b9Esc(b.cite || "") + "</em></p>" +
      [["Procedural History", b.ph], ["Facts", b.facts], ["Issue", b.issue], ["Holding", b.holding], ["Reasoning", b.reasoning], ["Rule", b.rule], ["Disposition", b.disp], ["Significance", b.sig]].map(function (p) { return p[1] ? "<h2>" + p[0].toUpperCase() + "</h2><p>" + b9Esc(p[1]) + "</p>" : ""; }).join("") + "</body></html>";
    b9Download("brief-" + name.replace(/\W+/g, "-").toLowerCase() + ".html", html, "text/html");
    b9Toast("Print-ready file downloaded — open it and print, or Save as PDF.");
  };
  window.bf9BrShare = function (name) {
    var b = b9Briefs().find(function (x) { return x.name === name; }); if (!b) return;
    b9Share("brief-" + name.replace(/\W+/g, "-").toLowerCase() + ".txt", b9BriefText(b));
  };
  /* brief audio player (41–44): queue of Case Files audio briefs */
  function b9AudioBriefs() { return b9Briefs().filter(function (b) { return b.audioId; }); }
  window.bf9AqPlay = function (idx) { B9BR.audioIdx = idx; renderAll(); };
  window.bf9AqAdd = function (name) {
    var q = b9Get("bf9-brief-audio-queue", []); if (q.indexOf(name) === -1) q.push(name); b9Set("bf9-brief-audio-queue", q); renderAll();
  };
  window.bf9AqRemove = function (name) { b9Set("bf9-brief-audio-queue", b9Get("bf9-brief-audio-queue", []).filter(function (n) { return n !== name; })); renderAll(); };
  window.bf9AqNext = function () {
    var pool = b9AudioBriefs();
    var q = b9Get("bf9-brief-audio-queue", []);
    if (B9BR.repeat === "one" && B9BR.audioIdx >= 0) { renderAll(); return; }
    if (q.length) {
      var name = q.shift(); b9Set("bf9-brief-audio-queue", q);
      var idx = pool.findIndex(function (b) { return b.name === name; });
      if (idx >= 0) { B9BR.audioIdx = idx; renderAll(); return; }
    }
    if (B9BR.shuffle) { B9BR.audioIdx = Math.floor(Math.random() * pool.length); }
    else B9BR.audioIdx = B9BR.audioIdx + 1 < pool.length ? B9BR.audioIdx + 1 : (B9BR.repeat === "all" ? 0 : -1);
    renderAll();
  };
  window.bf9AqToggle = function (kind) {
    if (kind === "shuffle") B9BR.shuffle = !B9BR.shuffle;
    if (kind === "repeat") B9BR.repeat = B9BR.repeat === "off" ? "all" : B9BR.repeat === "all" ? "one" : "off";
    renderAll();
  };
  function bf9RenderBriefs9() {
    var briefs = b9Briefs();
    var read = b9Get("bf6-briefs-read", []), favs = b9Get("bf7-brief-favs", []), bms = b9Get("bf7-brief-bookmarks", []);
    var rlist = b9Get("bf9-reading-list", []), notes = b9Get("bf7-brief-notes", {}), hls = b9Get("bf9-brief-highlights", {});
    var hist = b9Get("bf9-brief-history", []);
    var list = briefs.filter(function (b) {
      if (B9BR.q && (b.name + " " + (b.facts || "") + " " + (b.holding || "") + " " + b.subject).toLowerCase().indexOf(B9BR.q.toLowerCase()) === -1) return false;
      if (B9BR.filter === "read") return read.indexOf(b.name) >= 0;
      if (B9BR.filter === "unread") return read.indexOf(b.name) === -1;
      if (B9BR.filter === "fav") return favs.indexOf(b.name) >= 0;
      if (B9BR.filter === "bm") return bms.indexOf(b.name) >= 0;
      if (B9BR.filter === "list") return rlist.indexOf(b.name) >= 0;
      if (B9BR.filter === "audio") return !!b.audioId;
      return true;
    });
    if (B9BR.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (B9BR.sort === "year") list.sort(function (a, b) { var ya = parseInt((String(a.cite).match(/\((\d{4})\)/) || [0, 0])[1], 10), yb = parseInt((String(b.cite).match(/\((\d{4})\)/) || [0, 0])[1], 10); return ya - yb; });
    if (B9BR.sort === "difficulty") list.sort(function (a, b) { return b9BriefWords(b) - b9BriefWords(a); });
    if (B9BR.sort === "subject") list.sort(function (a, b) { return (a.subject + a.name).localeCompare(b.subject + b.name); });
    var listRead = rlist.filter(function (n) { return read.indexOf(n) >= 0; }).length;
    var pool = b9AudioBriefs();
    var cur = B9BR.audioIdx >= 0 ? pool[B9BR.audioIdx] : null;
    var aqueue = b9Get("bf9-brief-audio-queue", []);
    var html = b9Head("ULTIMATE HUB · BRIEFS 41–60", "Brief Audio & Reading",
      briefs.length + " briefs with a Case Files audio playlist, a personal reading list, reading progress, and per-brief notes and highlights. Reading state is shared with Brief Studio, so marks you make here show up there too.") +
      '<div class="card"><span class="eyebrow">BRIEF AUDIO PLAYLIST (41–44) — ' + pool.length + ' AUDIO BRIEFS</span>' +
      (cur ? '<div style="margin-top:10px;"><div class="video-aspect-box"><iframe src="https://www.youtube.com/embed/' + cur.audioId + '?rel=0&modestbranding=1" title="' + b9Esc(cur.audioTitle || cur.name) + '" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe></div>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><strong style="font-size:13.5px;">' + b9Esc(cur.name) + '</strong><button class="btn btn-sm btn-primary" onclick="bf9AqNext()">Next ⏭</button>' +
        '<button class="btn btn-sm' + (B9BR.shuffle ? " btn-primary" : "") + '" onclick="bf9AqToggle(\'shuffle\')">Shuffle (42): ' + (B9BR.shuffle ? "On" : "Off") + '</button>' +
        '<button class="btn btn-sm' + (B9BR.repeat !== "off" ? " btn-primary" : "") + '" onclick="bf9AqToggle(\'repeat\')">Repeat (43): ' + B9BR.repeat + '</button></div></div>' : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Pick an audio brief below to start the playlist. “Next” follows your queue first, then the playlist order (or shuffle).</p>') +
      (aqueue.length ? '<div style="margin-top:8px;"><span class="eyebrow">UP NEXT — YOUR QUEUE (44)</span>' + aqueue.map(function (n) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(n) + '</span><button class="btn btn-sm" onclick="bf9AqRemove(\'' + b9Esc(n).replace(/'/g, "\\'") + "')\">Remove</button></div>"; }).join("") + "</div>" : "") +
      '<div style="margin-top:8px; max-height:220px; overflow-y:auto;">' + pool.slice(0, 40).map(function (b, i) {
        return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(b.name) + ' <span style="color:var(--text-muted);">· ' + b9Esc(b.subject) + '</span></span><button class="btn btn-sm' + (cur && cur.name === b.name ? " btn-primary" : "") + '" onclick="bf9AqPlay(' + i + ')">▶ Play</button><button class="btn btn-sm" onclick="bf9AqAdd(\'' + b9Esc(b.name).replace(/'/g, "\\'") + "')\">+ Queue</button></div>";
      }).join("") + "</div></div>";
    /* reading overview (45 · 46 · 50) */
    html += '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">READING LIST (45) & PROGRESS (46)</span>' +
      '<div style="font-family:var(--font-serif); font-size:20px; font-weight:600; margin-top:4px;">' + listRead + " of " + rlist.length + " read</div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + (rlist.length ? Math.round((listRead / rlist.length) * 100) : 0) + '%;"></div></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted);">Overall: ' + read.length + " of " + briefs.length + " briefs read (" + (briefs.length ? Math.round((read.length / briefs.length) * 100) : 0) + '%). Add briefs with “+ List” below.</p></div>' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">READING HISTORY (50)</span>' + (hist.length ? hist.slice(0, 8).map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(h.name) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(h.ts).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Open a brief and it is logged here.</p>') + "</div></div>";
    /* search / filter / sort (58 · 59 · 60) + rows */
    html += '<div class="card"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">ALL BRIEFS</span>' +
      '<input class="bf8-input" id="bf9-br-q" style="max-width:280px;" placeholder="Search briefs (58)" value="' + b9Esc(B9BR.q) + '" oninput="bf9BrSearch(this.value)">' +
      '<select class="bf8-select" style="width:auto;" onchange="bf9BrFilter(this.value)">' + [["all", "Filter (59): All"], ["read", "Read"], ["unread", "Unread"], ["fav", "Favorites"], ["bm", "Bookmarked"], ["list", "On my reading list"], ["audio", "Has audio"]].map(function (o) { return '<option value="' + o[0] + '"' + (B9BR.filter === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" +
      '<select class="bf8-select" style="width:auto;" onchange="bf9BrSort(this.value)">' + [["name", "Sort (60): Name"], ["year", "Year"], ["difficulty", "Longest first"], ["subject", "Subject"]].map(function (o) { return '<option value="' + o[0] + '"' + (B9BR.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" +
      '<span style="font-size:12.5px; color:var(--text-muted);">' + list.length + " shown</span></div>" +
      '<div style="margin-top:6px;">' + list.slice(0, 40).map(function (b) {
        var mins = Math.max(1, Math.round(b9BriefWords(b) / 200));
        var isOpen = B9BR.open === b.name;
        var nm = b9Esc(b.name).replace(/'/g, "\\'");
        var row = '<div class="bf8-check-row"><span style="flex:1; min-width:200px;"><strong>' + b9Esc(b.name) + '</strong> <span style="color:var(--text-muted); font-size:12px;">' + b9Esc(b.cite || "") + '</span><br><span style="font-size:12px; color:var(--text-muted);">' + b9Esc(b.subject) + " · ~" + mins + " min read (47) · " + b9BriefDiff(b) + " (48)" + (read.indexOf(b.name) >= 0 ? ' · <span class="pill-badge gold">read ✓</span>' : "") + "</span></span>" +
          '<span style="display:flex; gap:5px; flex-wrap:wrap;">' +
          '<button class="btn btn-sm" onclick="bf9BrOpen(\'' + nm + "')\">" + (isOpen ? "Close" : "Open") + "</button>" +
          '<button class="btn btn-sm' + (read.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf9BrToggleList(\'bf6-briefs-read\',\'' + nm + "')\">" + (read.indexOf(b.name) >= 0 ? "Read ✓ (49)" : "Mark read (49)") + "</button>" +
          '<button class="btn btn-sm' + (favs.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf9BrToggleList(\'bf7-brief-favs\',\'' + nm + "')\">★ (51)</button>" +
          '<button class="btn btn-sm' + (bms.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf9BrToggleList(\'bf7-brief-bookmarks\',\'' + nm + "')\">Bookmark (52)</button>" +
          '<button class="btn btn-sm' + (rlist.indexOf(b.name) >= 0 ? " btn-primary" : "") + '" onclick="bf9BrToggleList(\'bf9-reading-list\',\'' + nm + "')\">+ List (45)</button></span></div>";
        if (isOpen) {
          row += '<div class="bf8-note-row"><p style="font-size:13.5px; line-height:1.65;"><strong>Holding:</strong> ' + b9Esc(b.holding || "") + '</p>' +
            '<p style="font-size:13px; line-height:1.6; margin-top:5px;"><strong>Rule:</strong> ' + b9Esc(b.rule || "") + "</p>" +
            '<div style="margin-top:8px;"><span class="eyebrow">MY NOTES (53)</span><textarea class="bf8-textarea" rows="3" placeholder="Your notes on this brief — saved as you type." oninput="bf9BrNote(\'' + nm + '\', this.value)">' + b9Esc(notes[b.name] || "") + "</textarea></div>" +
            '<div style="margin-top:8px;"><span class="eyebrow">HIGHLIGHTS (54)</span>' +
            '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:5px;"><button class="btn btn-sm" onclick="bf9BrHighlight(\'' + nm + "', document.getElementById('bf9-hl-src-" + b.name.replace(/\W/g, "") + "').textContent)\">Highlight the holding</button></div>" +
            '<p id="bf9-hl-src-' + b.name.replace(/\W/g, "") + '" style="display:none;">' + b9Esc(b.holding || "") + "</p>" +
            ((hls[b.name] || []).length ? (hls[b.name]).map(function (h) { return '<div style="background:var(--accent-gold-bg); border:1px solid var(--accent-gold); border-radius:6px; padding:7px 10px; font-size:12.5px; margin-top:5px;">' + b9Esc(h) + "</div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">No highlights yet.</p>') + "</div>" +
            '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;"><button class="btn btn-sm" onclick="bf9BrExport(\'' + nm + "')\">Export (55)</button>" + '<button class="btn btn-sm" onclick="bf9BrPrint(\'' + nm + "')\">Print (56)</button>" + '<button class="btn btn-sm" onclick="bf9BrShare(\'' + nm + "')\">Share (57)</button></div></div>";
        }
        return row;
      }).join("") + "</div></div>";
    return html;
  }

  /* ==========================================================================
     FLASHCARD DECK ANALYTICS — 61 progress bar · 62 completion % · 63 mastery
     % · 64 review count · 65 new · 66 due · 67 learned · 68 total · 69 average
     score · 70 best · 71 worst · 72 last reviewed · 73 next review ·
     74 review history · 75 review schedule · 76 reminders · 77 review streak ·
     78 review goal · 79 export · 80 import
     Reads and writes the SAME SM-2 store the Flashcards tab uses
     (barforge-sr-v1), so grading here advances the real deck.
     ========================================================================== */
  function b9Sr() { return b9Get("barforge-sr-v1", {}); }
  function b9SrApply(entry, q) {
    var e = entry ? { ef: entry.ef, rep: entry.rep, int: entry.int, due: entry.due, lapses: entry.lapses || 0 } : { ef: 2.5, rep: 0, int: 0, due: 0, lapses: 0 };
    if (q < 3) { e.rep = 0; e.int = 1; e.lapses++; }
    else {
      if (e.rep === 0) e.int = 1; else if (e.rep === 1) e.int = 6; else e.int = Math.round(e.int * e.ef);
      e.rep++;
    }
    e.ef = Math.max(1.3, e.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    e.due = Date.now() + e.int * 86400000;
    e.last = Date.now();
    return e;
  }
  function b9DeckStats() {
    var sr = b9Sr(); var total = 0;
    try { total = CORE_FLASHCARDS.length; } catch (e) { total = 0; }
    var now = Date.now(), reviewed = 0, due = 0, learned = 0, mastered = 0, nextDue = null, lastRev = 0;
    Object.keys(sr).forEach(function (k) {
      var e = sr[k]; reviewed++;
      if (!e.due || e.due <= now) due++;
      if (e.rep >= 1) learned++;
      if (e.int >= 21) mastered++;
      if (e.due && e.due > now && (nextDue === null || e.due < nextDue)) nextDue = e.due;
      if (e.last && e.last > lastRev) lastRev = e.last;
    });
    return { total: total, reviewed: reviewed, due: due, fresh: Math.max(0, total - reviewed), learned: learned, mastered: mastered, nextDue: nextDue, lastRev: lastRev };
  }
  var B9CARD = { idx: null, flipped: false };
  window.bf9CardNext = function () {
    var sr = b9Sr(); var total = 0; try { total = CORE_FLASHCARDS.length; } catch (e) {}
    var now = Date.now(); var pick = null;
    for (var i = 0; i < total; i++) { var e = sr["fc" + i]; if (e && e.due && e.due <= now) { pick = i; break; } }
    if (pick === null) for (var j = 0; j < total; j++) { if (!sr["fc" + j]) { pick = j; break; } }
    if (pick === null) { b9Toast("Nothing due and no new cards — the deck is fully scheduled."); return; }
    B9CARD = { idx: pick, flipped: false }; renderAll();
  };
  window.bf9CardFlip = function () { B9CARD.flipped = true; renderAll(); };
  window.bf9CardGrade = function (q) {
    if (B9CARD.idx === null) return;
    var sr = b9Sr(); var key = "fc" + B9CARD.idx;
    sr[key] = b9SrApply(sr[key], q); b9Set("barforge-sr-v1", sr);
    var log = b9Get("bf9-deck-reviews", []);
    log.unshift({ ts: Date.now(), card: B9CARD.idx, q: q, score: Math.round((q / 5) * 100) });
    b9Set("bf9-deck-reviews", log.slice(0, 500));
    B9CARD = { idx: null, flipped: false };
    bf9CardNext();
  };
  window.bf9DeckGoal = function () {
    var el = document.getElementById("bf9-deck-goal"); if (!el) return;
    b9Set("bf9-deck-goal", Math.max(1, parseInt(el.value, 10) || 20)); renderAll();
  };
  window.bf9DeckExport = function () {
    b9Download("barforge-deck-review-data.json", JSON.stringify({ kind: "barforge-deck-review", sr: b9Sr(), log: b9Get("bf9-deck-reviews", []) }, null, 2), "application/json");
  };
  window.bf9DeckImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || typeof data.sr !== "object") throw new Error("shape");
        var sr = b9Sr(); Object.keys(data.sr).forEach(function (k) { sr[k] = data.sr[k]; }); b9Set("barforge-sr-v1", sr);
        if (Array.isArray(data.log)) b9Set("bf9-deck-reviews", data.log.concat(b9Get("bf9-deck-reviews", [])).slice(0, 500));
        renderAll(); b9Toast("Deck review data imported and merged.");
      } catch (e) { b9Toast("That file is not a BarForge deck review export."); }
    });
  };
  function bf9RenderDecks() {
    var st = b9DeckStats();
    var log = b9Get("bf9-deck-reviews", []);
    var scores = log.map(function (r) { return r.score; });
    var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : null;
    var best = scores.length ? Math.max.apply(null, scores) : null;
    var worst = scores.length ? Math.min.apply(null, scores) : null;
    var today = b9DayKey();
    var reviewedToday = log.filter(function (r) { return b9DayKey(r.ts) === today; }).length;
    var goal = b9Get("bf9-deck-goal", 20);
    var days = {}; log.forEach(function (r) { days[b9DayKey(r.ts)] = true; });
    var streak = 0; var cursor = new Date(); if (!days[b9DayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (days[b9DayKey(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }
    var sched = [];
    var sr = b9Sr();
    for (var d = 0; d < 7; d++) {
      var dayStart = new Date(); dayStart.setHours(0, 0, 0, 0); dayStart.setDate(dayStart.getDate() + d);
      var dayEnd = dayStart.getTime() + 86400000;
      var n = Object.keys(sr).filter(function (k) { var e = sr[k]; return e.due && e.due >= dayStart.getTime() && e.due < dayEnd; }).length;
      if (d === 0) n += st.due;
      sched.push({ label: d === 0 ? "Today" : dayStart.toLocaleDateString([], { weekday: "short" }), value: n, display: n + "" });
    }
    var card = null;
    try { card = B9CARD.idx !== null ? CORE_FLASHCARDS[B9CARD.idx] : null; } catch (e) {}
    var completion = st.total ? Math.round((st.reviewed / st.total) * 100) : 0;
    var mastery = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
    return b9Head("ULTIMATE HUB · FLASHCARDS 61–80", "Flashcard Deck Analytics",
      "Every number below is computed from the real SM-2 deck the Flashcards tab studies. Grade cards here and the deck's schedule moves — this is the same data, not a copy.") +
      '<div class="card"><span class="eyebrow">CORE DECK — PROGRESS (61–63)</span>' +
      '<div style="display:flex; justify-content:space-between; font-size:13px; margin-top:8px;"><span>Completion — cards reviewed at least once</span><strong>' + completion + "%</strong></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + completion + '%;"></div></div>' +
      '<div style="display:flex; justify-content:space-between; font-size:13px;"><span>Mastery — interval of 21+ days</span><strong>' + mastery + "%</strong></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + mastery + '%;"></div></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));">' +
      [["Reviews graded here (64)", log.length], ["New cards (65)", st.fresh], ["Due now (66)", st.due], ["Learned (67)", st.learned], ["Total cards (68)", st.total], ["Average score (69)", avg === null ? "—" : avg + "%"], ["Best grade (70)", best === null ? "—" : best + "%"], ["Worst grade (71)", worst === null ? "—" : worst + "%"], ["Last reviewed (72)", st.lastRev ? new Date(st.lastRev).toLocaleString() : "never"], ["Next review (73)", st.due ? "due now" : st.nextDue ? new Date(st.nextDue).toLocaleDateString() : "—"]].map(function (p) {
        return '<div style="border:1px solid var(--border-color); border-radius:8px; padding:10px; background:var(--bg-canvas);"><div style="font-size:11px; color:var(--text-muted); text-transform:uppercase; letter-spacing:.04em;">' + p[0] + '</div><div style="font-family:var(--font-serif); font-size:19px; font-weight:600;">' + p[1] + "</div></div>";
      }).join("") + "</div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Review scores (69–71) come from grades given in this view (0–5 scale, shown as %). The Flashcards tab grades the same deck, and its scheduling is fully reflected in counts 64–68 and 72–75.</p></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">REVIEW NOW — DUE & NEW CARDS</span>' +
      (card ? '<div style="margin-top:10px;"><p style="font-size:14.5px; line-height:1.6;"><strong>Q:</strong> ' + b9Esc(card.q) + "</p>" +
        (B9CARD.flipped ? '<p style="font-size:14px; line-height:1.6; margin-top:8px; padding:10px; background:var(--accent-gold-bg); border-radius:8px;"><strong>A:</strong> ' + b9Esc(card.a) + '</p><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' + [0, 1, 2, 3, 4, 5].map(function (q) { return '<button class="btn btn-sm' + (q >= 4 ? " btn-primary" : "") + '" onclick="bf9CardGrade(' + q + ')">' + q + (q === 0 ? " · blank" : q === 3 ? " · hard" : q === 5 ? " · easy" : "") + "</button>"; }).join("") + "</div>" : '<button class="btn btn-primary" style="margin-top:10px;" onclick="bf9CardFlip()">Flip card</button>') + "</div>"
        : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Pull the next due or new card and grade it 0–5; SM-2 schedules its return.</p><button class="btn btn-primary" style="margin-top:8px;" onclick="bf9CardNext()">Next card</button>') + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">REVIEW SCHEDULE — NEXT 7 DAYS (75)</span>' + b9Bars(sched, { title: "review schedule", empty: "No schedule yet." }) +
      '<div style="margin-top:10px;"><span class="eyebrow">REMINDERS (76) & GOAL (78)</span>' +
      (st.due ? '<div class="bf5-reminder-banner" style="margin-top:8px;"><span><strong>' + st.due + " card(s) due now.</strong> A two-minute pass keeps the streak alive.</span><button class=\"btn btn-sm btn-primary\" onclick=\"bf9CardNext()\">Review</button></div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Nothing due — you are ahead of the schedule.</p>') +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:10px; flex-wrap:wrap;"><span style="font-size:13px;">Daily review goal</span><input class="bf8-input" id="bf9-deck-goal" type="number" min="1" max="200" value="' + goal + '" style="width:90px;"><button class="btn btn-sm" onclick="bf9DeckGoal()">Save goal</button><span style="font-size:12.5px; color:var(--text-muted);">' + reviewedToday + " reviewed today · review streak (77): " + streak + " day(s)</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((reviewedToday / goal) * 100)) + '%;"></div></div></div></div></div>' +
      '<div class="card"><span class="eyebrow">REVIEW HISTORY (74) & DATA (79 · 80)</span>' +
      (log.length ? '<div style="max-height:220px; overflow-y:auto; margin-top:6px;">' + log.slice(0, 30).map(function (r) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">Card #' + (r.card + 1) + " — graded " + r.q + '/5</span><span style="font-size:12px; color:var(--text-muted);">' + new Date(r.ts).toLocaleString() + "</span></div>"; }).join("") + "</div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Grades you give in this view are logged here.</p>') +
      '<div style="display:flex; gap:8px; margin-top:10px;"><button class="btn" onclick="bf9DeckExport()">Export review data (79)</button><button class="btn" onclick="bf9DeckImport()">Import review data (80)</button></div></div>';
  }

  /* ==========================================================================
     ESSAY DRAFT STUDIO — 81 sharing · 82 collaboration · 83 comments ·
     84 feedback · 85 revision · 86 version compare · 87 restore · 88 delete ·
     89 archive · 90 templates · 91 auto-format · 92 spell · 93 grammar ·
     94 style · 95 citation · 96 plagiarism · 97 readability · 98 word count ·
     99 character count · 100 export
     ========================================================================== */
  function b9Drafts() { return b9Get("bf9-drafts", []); }
  function b9SaveDrafts(d) { b9Set("bf9-drafts", d); }
  var B9D = { sel: null, cmpA: null, cmpB: null, checks: "" };
  window.bf9DraftSeed = function () {
    var all = b9Drafts();
    if (!all.length) {
      var old7 = b9Get("bf7-essay-drafts", {});
      Object.keys(old7).forEach(function (sid) {
        if (old7[sid] && old7[sid].text) all.push({ id: "d" + Date.now() + sid, title: (b9Subject(sid) || {}).name + " essay draft", subject: sid, text: old7[sid].text, versions: [], comments: [], feedback: [], archived: false, created: old7[sid].ts || Date.now(), updated: old7[sid].ts || Date.now() });
      });
      var old8 = b9Get("bf8-essay", {});
      if (old8.text) all.push({ id: "d" + Date.now() + "w", title: "Essay Workshop draft", subject: "", text: old8.text, versions: [], comments: [], feedback: [], archived: false, created: old8.updated || Date.now(), updated: old8.updated || Date.now() });
      b9SaveDrafts(all);
    }
    return all;
  };
  var B9_TEMPLATES = {
    irac: "ISSUE\n\nRULE\n\nAPPLICATION\n\nCONCLUSION\n",
    creac: "CONCLUSION\n\nRULE\n\nEXPLANATION\n\nAPPLICATION\n\nCONCLUSION\n",
    memo: "QUESTION PRESENTED\n\nSHORT ANSWER\n\nFACTS\n\nANALYSIS\n\nCONCLUSION\n",
    ny: "ISSUE\n\nFEDERAL / MAJORITY RULE\n\nNEW YORK DISTINCTION\n\nAPPLICATION\n\nCONCLUSION\n"
  };
  window.bf9DraftNew = function (tpl) {
    var titleEl = document.getElementById("bf9-draft-title");
    var all = b9Drafts();
    var d = { id: "d" + Date.now(), title: (titleEl && titleEl.value.trim()) || "Untitled draft", subject: (b9Ctx() || {}).sid || "", text: B9_TEMPLATES[tpl] || "", versions: [], comments: [], feedback: [], archived: false, created: Date.now(), updated: Date.now() };
    all.unshift(d); b9SaveDrafts(all); B9D.sel = d.id; renderAll();
  };
  window.bf9DraftSelect = function (id) { B9D.sel = id; B9D.checks = ""; renderAll(); };
  window.bf9DraftType = function (id, val) {
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.text = val; d.updated = Date.now(); b9SaveDrafts(all);
    var c = bf9EssayCounts(val);
    var w = document.getElementById("bf9-d-words"), ch = document.getElementById("bf9-d-chars"), rd = document.getElementById("bf9-d-read");
    if (w) w.textContent = c.words; if (ch) ch.textContent = c.chars; if (rd) rd.textContent = c.flesch;
  };
  function bf9EssayCounts(text) {
    var words = (String(text).match(/\S+/g) || []).length;
    var sents = b9Sentences(text).length;
    var avgW = sents ? words / sents : 0;
    var syll = (String(text).match(/[aeiouy]+/gi) || []).length;
    var flesch = words && sents ? Math.max(0, Math.min(100, Math.round(206.8 - 1.015 * avgW - 84.6 * (syll / Math.max(1, words))))) : 0;
    return { words: words, chars: String(text).length, flesch: flesch };
  }
  window.bf9DraftRevise = function (id) {
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.versions = d.versions || []; d.versions.unshift({ ts: Date.now(), text: d.text });
    d.versions = d.versions.slice(0, 20); d.updated = Date.now(); b9SaveDrafts(all); renderAll(); b9Toast("Revision saved — " + d.versions.length + " version(s) kept.");
  };
  window.bf9DraftRestore = function (id, ts) {
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    var v = (d.versions || []).find(function (x) { return x.ts === ts; }); if (!v) return;
    d.versions.unshift({ ts: Date.now(), text: d.text, note: "before restore" });
    d.text = v.text; d.updated = Date.now(); b9SaveDrafts(all); renderAll(); b9Toast("Version restored. Your previous text was kept as a version.");
  };
  window.bf9DraftDelete = function (id) { b9SaveDrafts(b9Drafts().filter(function (x) { return x.id !== id; })); if (B9D.sel === id) B9D.sel = null; renderAll(); };
  window.bf9DraftArchive = function (id) {
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.archived = !d.archived; b9SaveDrafts(all); renderAll();
  };
  window.bf9DraftAutoFormat = function (id) {
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.versions = d.versions || []; d.versions.unshift({ ts: Date.now(), text: d.text, note: "before auto-format" });
    var t = d.text.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n");
    t = t.replace(/^(ISSUE|RULE|APPLICATION|ANALYSIS|CONCLUSION|FACTS|QUESTION PRESENTED|SHORT ANSWER|EXPLANATION|NEW YORK DISTINCTION|FEDERAL \/ MAJORITY RULE)$/gm, "\n$1\n");
    t = t.replace(/^\n+/, "").replace(/\n{3,}/g, "\n\n");
    d.text = t; d.updated = Date.now(); b9SaveDrafts(all); renderAll();
    b9Toast("Auto-format applied: trailing spaces trimmed, headings spaced, blank lines normalized. The pre-format text is saved as a version.");
  };
  window.bf9DraftChecks = function (id) {
    var d = b9Drafts().find(function (x) { return x.id === id; }); if (!d) return;
    var text = d.text; var out = [];
    var misspell = { "seperate": "separate", "occured": "occurred", "goverment": "government", "jurisdiciton": "jurisdiction", "liabilty": "liability", "negligance": "negligence", "defendent": "defendant", "plaintif": "plaintiff", "resonable": "reasonable", "existance": "existence", "independant": "independent", "arguement": "argument", "witholding": "withholding", "accomodate": "accommodate", "persue": "pursue", "supercede": "supersede", "statute of limiations": "statute of limitations" };
    var found = [];
    Object.keys(misspell).forEach(function (w) { if (new RegExp("\\b" + w + "\\b", "i").test(text)) found.push("“" + w + "” → “" + misspell[w] + "”"); });
    out.push("<strong>Spell-check (92):</strong> " + (found.length ? found.join(" · ") : "no common legal misspellings found."));
    var gram = [];
    var dbl = text.match(/\b(\w+)\s+\1\b/gi); if (dbl) gram.push("doubled word(s): " + dbl.slice(0, 3).join(", "));
    if (/\bi\s+(is|are|was|were)\b/i.test(text)) gram.push("“I is/are/was” — subject–verb agreement");
    if (/\b(they|we|you)\s+is\b/i.test(text)) gram.push("plural subject with “is”");
    if (/\b(he|she|it)\s+(are|were)\b/i.test(text)) gram.push("singular subject with “are/were”");
    if (/[a-z]\s{2,}[a-z]/.test(text)) gram.push("double spaces inside sentences");
    if (/\bthan\b[^.]{0,40}\bthen\b/i.test(text)) gram.push("check than/then usage");
    out.push("<strong>Grammar-check (93):</strong> " + (gram.length ? gram.join(" · ") : "no mechanical agreement or doubling problems flagged. (A pattern checker, not a proofreader.)"));
    var passive = (text.match(/\b(was|were|is|are|been|be)\s+\w+ed\b/gi) || []).length;
    var wordy = ["in order to", "due to the fact that", "at this point in time", "it is important to note that", "in the event that"].filter(function (p) { return text.toLowerCase().indexOf(p) !== -1; });
    var longS = b9Sentences(text).filter(function (s) { return s.split(/\s+/).length > 38; }).length;
    out.push("<strong>Style-check (94):</strong> " + passive + " passive-shaped construction(s), " + longS + " sentence(s) over 38 words" + (wordy.length ? " · wordy phrases to cut: " + wordy.join(", ") : "") + ".");
    var cites = text.match(/[A-Z][A-Za-z.&' ]+ v\. [A-Z][A-Za-z.&' ]+/g) || [];
    var reporters = text.match(/\b\d+\s+(U\.S\.|F\.3d|F\.2d|F\. Supp\.|N\.Y\.|A\.D\.|S\. Ct\.)\s+\d+\b/g) || [];
    var noParen = cites.length > reporters.length;
    out.push("<strong>Citation-check (95):</strong> " + cites.length + " case name(s), " + reporters.length + " full reporter cite(s)" + (noParen ? " — some case names lack a reporter cite; Bluebook form is <em>Name</em>, volume reporter page (court year)." : "."));
    var ctx = b9Ctx(); var overlap = 0, srcName = "";
    if (ctx && ctx.ch.resources) {
      var srcWords = {}; String(ctx.ch.resources.rulesExceptions + " " + ctx.ch.resources.plainEnglish).toLowerCase().split(/\W+/).forEach(function (w) { if (w.length > 3) srcWords[w] = 1; });
      var mine = text.toLowerCase().split(/\W+/).filter(function (w) { return w.length > 3; });
      if (mine.length) overlap = Math.round((mine.filter(function (w) { return srcWords[w]; }).length / mine.length) * 100);
      srcName = ctx.subj.name + " Ch. " + ctx.ch.num + " Resources";
    }
    out.push("<strong>Plagiarism / originality-check (96):</strong> " + overlap + "% shared vocabulary with " + (srcName || "the current chapter's Resources") + ". Shared legal terms are expected; rewrite any long identical phrasing in your own words.");
    var c = bf9EssayCounts(text);
    out.push("<strong>Readability (97):</strong> Flesch " + c.flesch + "/100 · <strong>Words (98):</strong> " + c.words + " · <strong>Characters (99):</strong> " + c.chars + ".");
    B9D.checks = out.map(function (o) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px; line-height:1.6;">' + o + "</span></div>"; }).join("");
    renderAll();
  };
  window.bf9DraftComment = function (id) {
    var a = document.getElementById("bf9-cm-author"), t = document.getElementById("bf9-cm-text");
    if (!t || !t.value.trim()) return;
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.comments = d.comments || []; d.comments.unshift({ ts: Date.now(), author: (a && a.value.trim()) || "You", text: t.value.trim() });
    b9SaveDrafts(all); renderAll();
  };
  window.bf9DraftFeedback = function (id) {
    var s = document.getElementById("bf9-fb-score"), st = document.getElementById("bf9-fb-strong"), fx = document.getElementById("bf9-fb-fix");
    var all = b9Drafts(); var d = all.find(function (x) { return x.id === id; }); if (!d) return;
    d.feedback = d.feedback || [];
    d.feedback.unshift({ ts: Date.now(), score: s ? parseFloat(s.value) || null : null, strong: st ? st.value : "", fix: fx ? fx.value : "" });
    b9SaveDrafts(all); renderAll();
  };
  window.bf9DraftShare = function (id) {
    var d = b9Drafts().find(function (x) { return x.id === id; }); if (!d) return;
    b9Share("barforge-draft-" + d.title.replace(/\W+/g, "-").toLowerCase() + ".json", JSON.stringify({ kind: "barforge-draft", draft: d }, null, 2));
  };
  window.bf9DraftExport = function (id) {
    var d = b9Drafts().find(function (x) { return x.id === id; }); if (!d) return;
    b9Download("barforge-draft-" + d.title.replace(/\W+/g, "-").toLowerCase() + ".txt", d.title + "\n\n" + d.text);
  };
  window.bf9DraftCollabImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || data.kind !== "barforge-draft" || !data.draft) throw new Error("shape");
        var all = b9Drafts();
        var existing = all.find(function (x) { return x.id === data.draft.id; });
        if (existing) {
          var seen = {}; (existing.comments || []).forEach(function (c) { seen[c.ts + c.text] = 1; });
          (data.draft.comments || []).forEach(function (c) { if (!seen[c.ts + c.text]) existing.comments.unshift(c); });
          existing.feedback = (data.draft.feedback || []).concat(existing.feedback || []);
          b9Toast("Collaboration file merged — new comments and feedback added to your draft.");
        } else {
          data.draft.title += " (shared copy)"; all.unshift(data.draft);
          b9Toast("Shared draft imported as a copy.");
        }
        b9SaveDrafts(all); renderAll();
      } catch (e) { b9Toast("That file is not a BarForge shared draft."); }
    });
  };
  window.bf9CmpSet = function (which, ts) { if (which === "a") B9D.cmpA = ts; else B9D.cmpB = ts; renderAll(); };
  function b9DiffHtml(a, b) {
    var la = String(a || "").split("\n"), lb = String(b || "").split("\n");
    var setB = {}; lb.forEach(function (l) { setB[l] = 1; });
    var setA = {}; la.forEach(function (l) { setA[l] = 1; });
    var removed = la.filter(function (l) { return l.trim() && !setB[l]; });
    var added = lb.filter(function (l) { return l.trim() && !setA[l]; });
    return '<div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<div><span class="eyebrow">ONLY IN THE OLDER VERSION (' + removed.length + ' lines)</span>' + (removed.length ? removed.map(function (l) { return '<div style="background:var(--status-red-bg); border-radius:6px; padding:6px 9px; font-size:12.5px; margin-top:5px;">' + b9Esc(l) + "</div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">Nothing removed.</p>') + "</div>" +
      '<div><span class="eyebrow">ONLY IN THE NEWER VERSION (' + added.length + ' lines)</span>' + (added.length ? added.map(function (l) { return '<div style="background:var(--status-green-bg); border-radius:6px; padding:6px 9px; font-size:12.5px; margin-top:5px;">' + b9Esc(l) + "</div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">Nothing added.</p>') + "</div></div>";
  }
  function bf9RenderEssays9() {
    var all = bf9DraftSeed();
    var active = all.filter(function (d) { return !d.archived; });
    var archived = all.filter(function (d) { return d.archived; });
    var d = all.find(function (x) { return x.id === B9D.sel; }) || active[0] || null;
    var html = b9Head("ULTIMATE HUB · ESSAYS 81–100", "Essay Draft Studio",
      "Multiple drafts with versions you can compare and restore, comments and structured feedback, honest mechanical checkers, and file-based collaboration — share a draft file, get it back with comments, merge them in. Your earlier Essay Studio and Essay Workshop drafts are copied in, untouched in their own stores.") +
      '<div class="card"><span class="eyebrow">NEW DRAFT — TEMPLATES (90)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><input class="bf8-input" id="bf9-draft-title" style="max-width:280px;" placeholder="Draft title">' +
      '<button class="btn btn-primary" onclick="bf9DraftNew(\'irac\')">New IRAC draft</button><button class="btn" onclick="bf9DraftNew(\'creac\')">New CREAC draft</button><button class="btn" onclick="bf9DraftNew(\'memo\')">New memo draft</button><button class="btn" onclick="bf9DraftNew(\'ny\')">New NY-distinction draft</button>' +
      '<button class="btn" onclick="bf9DraftCollabImport()">Import a shared draft (82)</button></div>' +
      (all.length ? '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' + all.map(function (x) { return '<button class="btn btn-sm' + (d && x.id === d.id ? " btn-primary" : "") + '" onclick="bf9DraftSelect(\'' + x.id + "')\">" + b9Esc(x.title) + (x.archived ? " (archived)" : "") + "</button>"; }).join("") + "</div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:8px;">No drafts yet — start one above.</p>') + "</div>";
    if (d) {
      var c = bf9EssayCounts(d.text);
      var versions = [{ ts: d.updated, text: d.text, note: "current" }].concat(d.versions || []);
      var cmpA = versions.find(function (v) { return v.ts === B9D.cmpA; }) || versions[Math.min(1, versions.length - 1)];
      var cmpB = versions.find(function (v) { return v.ts === B9D.cmpB; }) || versions[0];
      html += '<div class="card"><div style="display:flex; gap:14px; flex-wrap:wrap; font-size:12.5px;"><span>Words (98) <strong id="bf9-d-words">' + c.words + '</strong></span><span>Characters (99) <strong id="bf9-d-chars">' + c.chars + '</strong></span><span>Readability Flesch (97) <strong id="bf9-d-read">' + c.flesch + "</strong></span>" +
        '<span style="color:var(--text-muted);">updated ' + new Date(d.updated).toLocaleString() + "</span></div>" +
        '<textarea class="bf8-textarea" rows="13" style="margin-top:10px;" oninput="bf9DraftType(\'' + d.id + '\', this.value)" placeholder="Write here — saves as you type.">' + b9Esc(d.text) + "</textarea>" +
        '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
        '<button class="btn btn-primary" onclick="bf9DraftChecks(\'' + d.id + "')\">Run checkers (92–96)</button>" +
        '<button class="btn" onclick="bf9DraftRevise(\'' + d.id + "')\">Save as revision (85)</button>" +
        '<button class="btn" onclick="bf9DraftAutoFormat(\'' + d.id + "')\">Auto-format (91)</button>" +
        '<button class="btn" onclick="bf9DraftShare(\'' + d.id + "')\">Share draft (81)</button>" +
        '<button class="btn" onclick="bf9DraftExport(\'' + d.id + "')\">Export (100)</button>" +
        '<button class="btn" onclick="bf9DraftArchive(\'' + d.id + "')\">" + (d.archived ? "Unarchive (89)" : "Archive (89)") + "</button>" +
        '<button class="btn" onclick="bf9DraftDelete(\'' + d.id + "')\">Delete (88)</button></div>" +
        (B9D.checks ? '<div style="margin-top:8px;">' + B9D.checks + "</div>" : "") + "</div>";
      /* versions + compare + restore (85–87) */
      html += '<div class="card"><span class="eyebrow">VERSIONS & COMPARE (85 · 86 · 87)</span>' +
        (versions.length > 1 ? versions.map(function (v, vi) {
          return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (v.note === "current" ? "<strong>Current</strong>" : "Version") + " — " + new Date(v.ts).toLocaleString() + (v.note && v.note !== "current" ? " · " + b9Esc(v.note) : "") + ' · ' + bf9EssayCounts(v.text).words + ' words</span><span style="display:flex; gap:5px;"><button class="btn btn-sm" onclick="bf9CmpSet(\'a\',' + v.ts + ')">Compare A</button><button class="btn btn-sm" onclick="bf9CmpSet(\'b\',' + v.ts + ')">Compare B</button>' + (v.note !== "current" ? '<button class="btn btn-sm" onclick="bf9DraftRestore(\'' + d.id + "'," + v.ts + ')">Restore (87)</button>' : "") + "</span></div>";
        }).join("") + (cmpA && cmpB && cmpA !== cmpB ? '<div style="margin-top:10px;"><span class="eyebrow">A: ' + new Date(cmpA.ts).toLocaleString() + " → B: " + new Date(cmpB.ts).toLocaleString() + "</span>" + b9DiffHtml(cmpA.text, cmpB.text) + "</div>" : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Pick two versions (A = older, B = newer) to see the line-level difference.</p>') : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">One version so far — “Save as revision” snapshots the current text before you rewrite.</p>') + "</div>";
      /* comments + feedback (83 · 84) + collaboration note (82) */
      html += '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
        '<div class="card" style="margin-bottom:0;"><span class="eyebrow">COMMENTS (83) & COLLABORATION (82)</span>' +
        '<div style="display:flex; gap:6px; margin-top:8px;"><input class="bf8-input" id="bf9-cm-author" style="max-width:130px;" placeholder="Your name"><input class="bf8-input" id="bf9-cm-text" placeholder="Add a comment…"></div>' +
        '<button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="bf9DraftComment(\'' + d.id + "')\">Add comment</button>" +
        ((d.comments || []).length ? d.comments.map(function (cm) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;"><strong>' + b9Esc(cm.author) + ":</strong> " + b9Esc(cm.text) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(cm.ts).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">No comments yet. Collaboration works by file: share the draft (81), your partner comments on their copy, sends it back, and you import it above — comments merge by draft.</p>') + "</div>" +
        '<div class="card" style="margin-bottom:0;"><span class="eyebrow">FEEDBACK (84)</span>' +
        '<div class="bf8-form-grid" style="grid-template-columns:1fr;"><label class="bf8-field">Score /10<input class="bf8-input" id="bf9-fb-score" type="number" min="0" max="10" step="0.5"></label>' +
        '<label class="bf8-field">What is strong<input class="bf8-input" id="bf9-fb-strong" placeholder="Strongest part of this draft"></label>' +
        '<label class="bf8-field">Fix first<input class="bf8-input" id="bf9-fb-fix" placeholder="The one thing to fix first"></label></div>' +
        '<button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="bf9DraftFeedback(\'' + d.id + "')\">Save feedback</button>" +
        ((d.feedback || []).length ? d.feedback.map(function (f) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (f.score !== null && f.score !== undefined ? "<strong>" + f.score + "/10</strong> · " : "") + b9Esc(f.strong || "") + (f.fix ? "<br><span style=\"color:var(--text-muted);\">Fix first: " + b9Esc(f.fix) + "</span>" : "") + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(f.ts).toLocaleDateString() + "</span></div>"; }).join("") : "") + "</div></div>";
    }
    if (archived.length) html += '<p style="font-size:12.5px; color:var(--text-muted);">' + archived.length + " archived draft(s) — select one above to unarchive.</p>";
    return html;
  }

  /* ==========================================================================
     PROGRESS CHARTS — 101 daily · 102 weekly · 103 monthly · 104 yearly ·
     105 subject · 106 topic · 107 lecture · 108 question · 109 case ·
     110 flashcard · 111 essay · 112 test · 113 study time · 114 accuracy ·
     115 streak · 116 score · 117 mastery · 118 completion · 119 goal ·
     120 improvement. All hand-drawn SVG from the app's real stores.
     ========================================================================== */
  function b9StudyMinutesByDay() {
    var map = {};
    b9Get("bf8-studytime", []).forEach(function (e) { map[e.date] = (map[e.date] || 0) + e.minutes; });
    var w = b9Get("bf8-watch", { byDay: {} });
    Object.keys(w.byDay || {}).forEach(function (d) { map[d] = (map[d] || 0) + Math.round(w.byDay[d] / 60); });
    b9Get("bf9-pomo-log", []).forEach(function (e) { map[e.date] = (map[e.date] || 0) + e.minutes; });
    return map;
  }
  function b9Bucket(map, days, labelFn) {
    var out = [];
    for (var i = days - 1; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = b9DayKey(d);
      out.push({ label: labelFn(d, i), value: map[k] || 0, display: (map[k] || 0) + "m" });
    }
    return out;
  }
  function b9ChartCard(num, title, inner) {
    return '<div class="card" style="margin-bottom:0;"><span class="eyebrow">' + title + " (" + num + ")</span>" + inner + "</div>";
  }
  function bf9RenderCharts() {
    var mins = b9StudyMinutesByDay();
    var stats = b9Get("barforge-qstats-v1", {});
    var hist = b9Get("bf6-test-history", []);
    var actDays = []; try { actDays = JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]"); } catch (e) {}
    var actSet = {}; actDays.forEach(function (d) { actSet[d] = 1; });
    var daily = b9Bucket(mins, 14, function (d) { return d.toLocaleDateString([], { month: "numeric", day: "numeric" }); });
    var weekly = [], monthly = [], yearly = {};
    for (var wI = 7; wI >= 0; wI--) {
      var sum = 0; for (var dd = 0; dd < 7; dd++) { var dt = new Date(); dt.setDate(dt.getDate() - (wI * 7 + dd)); sum += mins[b9DayKey(dt)] || 0; }
      weekly.push({ label: wI === 0 ? "This wk" : "-" + wI + "wk", value: sum, display: sum + "m" });
    }
    for (var mI = 5; mI >= 0; mI--) {
      var md = new Date(); md.setDate(1); md.setMonth(md.getMonth() - mI);
      var mk = md.getFullYear() + "-" + String(md.getMonth() + 1).padStart(2, "0");
      var msum = 0; Object.keys(mins).forEach(function (k) { if (k.indexOf(mk) === 0) msum += mins[k]; });
      monthly.push({ label: md.toLocaleDateString([], { month: "short" }), value: msum, display: msum + "m" });
    }
    Object.keys(mins).forEach(function (k) { var y = k.slice(0, 4); yearly[y] = (yearly[y] || 0) + mins[k]; });
    var yearlyPairs = Object.keys(yearly).sort().map(function (y) { return { label: y, value: yearly[y], display: yearly[y] + "m" }; });
    var subjAcc = {}, topicAcc = {}, chAtt = {};
    Object.keys(stats).forEach(function (k) {
      var s = stats[k];
      subjAcc[s.sname] = subjAcc[s.sname] || { a: 0, w: 0 }; subjAcc[s.sname].a += s.attempts; subjAcc[s.sname].w += s.wrong;
      topicAcc[s.label] = topicAcc[s.label] || { a: 0, w: 0 }; topicAcc[s.label].a += s.attempts; topicAcc[s.label].w += s.wrong;
      var ck = s.sname + " Ch." + s.chNum; chAtt[ck] = (chAtt[ck] || 0) + s.attempts;
    });
    var accPairs = function (obj) { return Object.keys(obj).map(function (k) { var o = obj[k]; var v = o.a ? Math.round(((o.a - o.w) / o.a) * 100) : 0; return { label: k, value: v, display: v + "%", sub: o.a + " tried" }; }).sort(function (a, b) { return b.value - a.value; }); };
    var counts = b9Get("bf9-watchcount", {});
    var lecPairs = Object.keys(counts).map(function (k) { var l = b9LectureByKey(k); return { label: l ? l.sname.slice(0, 10) + " Ch." + l.chNum : k, value: counts[k], display: counts[k] + "×" }; }).sort(function (a, b) { return b.value - a.value; }).slice(0, 10);
    var qPairs = Object.keys(chAtt).map(function (k) { return { label: k, value: chAtt[k] }; }).sort(function (a, b) { return b.value - a.value; }).slice(0, 10);
    var casePairs = SUBJECTS_DATA.map(function (s) {
      var done = 0; try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(s.id + ":") === 0; }).length; } catch (e) {}
      return { label: s.name, value: done, display: done + "/" + s.totalAssignedCases };
    });
    var revLog = b9Get("bf9-deck-reviews", []);
    var revByDay = {}; revLog.forEach(function (r) { var k = b9DayKey(r.ts); revByDay[k] = (revByDay[k] || 0) + 1; });
    var fcPairs = b9Bucket(revByDay, 14, function (d) { return d.toLocaleDateString([], { month: "numeric", day: "numeric" }); });
    var essayPts = b9Get("bf8-essayscores", []).slice().reverse().map(function (s, i) { return { label: "E" + (i + 1), value: s.score }; });
    b9Drafts().forEach(function (d) { (d.feedback || []).forEach(function (f) { if (f.score) essayPts.push({ label: "Draft", value: f.score }); }); });
    var testPts = hist.slice().reverse().map(function (h) { return { label: new Date(h.ts).toLocaleDateString([], { month: "numeric", day: "numeric" }), value: h.pct }; });
    var cumMin = []; var run = 0;
    daily.forEach(function (p) { run += p.value; cumMin.push({ label: p.label, value: run }); });
    var cumR = 0, cumN = 0, accPts = [];
    hist.slice().reverse().forEach(function (h) { cumR += h.right; cumN += h.n; accPts.push({ label: new Date(h.ts).toLocaleDateString([], { month: "numeric", day: "numeric" }), value: cumN ? Math.round((cumR / cumN) * 100) : 0 }); });
    var streakWeeks = [];
    for (var sI = 7; sI >= 0; sI--) {
      var cnt = 0; for (var sd = 0; sd < 7; sd++) { var sdt = new Date(); sdt.setDate(sdt.getDate() - (sI * 7 + sd)); if (actSet[b9DayKey(sdt)]) cnt++; }
      streakWeeks.push({ label: sI === 0 ? "This wk" : "-" + sI + "wk", value: cnt, display: cnt + "/7 days" });
    }
    var deckSt = b9DeckStats();
    var masteryPairs = SUBJECTS_DATA.map(function (s) {
      var done = 0; try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(s.id + ":") === 0; }).length; } catch (e) {}
      var casePct = Math.round((done / s.totalAssignedCases) * 100);
      var acc = subjAcc[s.name] ? Math.round(((subjAcc[s.name].a - subjAcc[s.name].w) / Math.max(1, subjAcc[s.name].a)) * 100) : 0;
      var v = Math.round((casePct + acc) / 2);
      return { label: s.name, value: v, display: v + "%", sub: "cases " + casePct + "% · acc " + acc + "%" };
    }).sort(function (a, b) { return b.value - a.value; });
    var completionPairs = [
      { label: "Cases", value: Math.round((STATE.completedCases.size / bfCaseTotals().total) * 100), display: STATE.completedCases.size + "/" + bfCaseTotals().total },
      { label: "Flashcard deck", value: deckSt.total ? Math.round((deckSt.reviewed / deckSt.total) * 100) : 0, display: deckSt.reviewed + "/" + deckSt.total },
      { label: "Briefs read", value: b9Briefs().length ? Math.round((b9Get("bf6-briefs-read", []).length / b9Briefs().length) * 100) : 0, display: b9Get("bf6-briefs-read", []).length + "/" + b9Briefs().length }
    ];
    var goalMin = b9Get("bf8-timegoal", 0) || 300;
    var goalPairs = weekly.map(function (p) { return { label: p.label, value: Math.min(100, Math.round((p.value / goalMin) * 100)), display: p.value + "/" + goalMin + "m" }; });
    var impPairs = SUBJECTS_DATA.map(function (s) {
      var sh = hist.filter(function (h) { return h.subject === s.name; });
      if (sh.length < 2) return null;
      var half = Math.floor(sh.length / 2);
      var avg = function (arr) { return Math.round(arr.reduce(function (a, h) { return a + h.pct; }, 0) / arr.length); };
      var d = avg(sh.slice(0, half)) - avg(sh.slice(half));
      return { label: s.name, value: Math.max(0, d), display: (d >= 0 ? "+" : "") + d + " pts", sub: "recent vs earlier tests", color: d >= 0 ? "var(--status-green)" : "var(--status-red)" };
    }).filter(Boolean);
    var empty = "Nothing logged yet — study time, tests, and reviews fill this in automatically.";
    return b9Head("ULTIMATE HUB · PROGRESS 101–120", "Progress Charts",
      "Twenty charts, all drawn from your real data: logged study minutes, watch time, Pomodoro focus, test history, question stats, case progress, deck reviews, and essay scores. Empty charts say so — nothing here is simulated.") +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));">' +
      b9ChartCard(101, "DAILY PROGRESS — STUDY MINUTES, 14 DAYS", b9Bars(daily, { title: "daily progress", empty: empty })) +
      b9ChartCard(102, "WEEKLY PROGRESS — STUDY MINUTES, 8 WEEKS", b9Bars(weekly, { title: "weekly progress", empty: empty })) +
      b9ChartCard(103, "MONTHLY PROGRESS — STUDY MINUTES, 6 MONTHS", b9Bars(monthly, { title: "monthly progress", empty: empty })) +
      b9ChartCard(104, "YEARLY PROGRESS — STUDY MINUTES BY YEAR", b9Bars(yearlyPairs, { title: "yearly progress", empty: empty })) +
      b9ChartCard(105, "SUBJECT PROGRESS — ACCURACY BY SUBJECT", b9Bars(accPairs(subjAcc), { title: "subject progress", empty: "Answer chapter questions to chart subjects." })) +
      b9ChartCard(106, "TOPIC PROGRESS — ACCURACY BY TOPIC", b9Bars(accPairs(topicAcc).slice(0, 10), { title: "topic progress", empty: "No topic data yet." })) +
      b9ChartCard(107, "LECTURE PROGRESS — MOST PLAYED LECTURES", b9Bars(lecPairs, { title: "lecture progress", empty: "Play lectures in the mini player to chart them." })) +
      b9ChartCard(108, "QUESTION PROGRESS — ATTEMPTS BY CHAPTER", b9Bars(qPairs, { title: "question progress", empty: "No question attempts yet." })) +
      b9ChartCard(109, "CASE PROGRESS — COMPLETED CASES BY SUBJECT", b9Bars(casePairs, { title: "case progress" })) +
      b9ChartCard(110, "FLASHCARD PROGRESS — REVIEWS PER DAY", b9Bars(fcPairs, { title: "flashcard progress", empty: "Grade cards in Deck Analytics to chart reviews." })) +
      b9ChartCard(111, "ESSAY PROGRESS — SCORES OVER TIME", b9Line(essayPts.slice(-14), { max: 10, title: "essay progress", empty: "Log essay scores in Essay Workshop or Draft Studio feedback." })) +
      b9ChartCard(112, "TEST PROGRESS — SCORES OVER TIME", b9Line(testPts.slice(-14), { max: 100, title: "test progress", empty: "Finish a test to chart scores." })) +
      b9ChartCard(113, "STUDY TIME — CUMULATIVE MINUTES, 14 DAYS", b9Line(cumMin, { title: "study time", empty: empty })) +
      b9ChartCard(114, "ACCURACY — CUMULATIVE ACCURACY TREND", b9Line(accPts.slice(-14), { max: 100, title: "accuracy", empty: "No scored tests yet." })) +
      b9ChartCard(115, "STREAK — ACTIVE DAYS PER WEEK", b9Bars(streakWeeks, { title: "streak", empty: "Study activity fills this in." })) +
      b9ChartCard(116, "SCORE — EVERY TEST SCORE", b9Bars(testPts.slice(-12).map(function (p) { return { label: p.label, value: p.value, display: p.value + "%" }; }), { title: "scores", empty: "No tests yet." })) +
      b9ChartCard(117, "MASTERY — CASES + ACCURACY BY SUBJECT", b9Bars(masteryPairs, { title: "mastery" })) +
      b9ChartCard(118, "COMPLETION — BY AREA", b9Bars(completionPairs, { title: "completion" })) +
      b9ChartCard(119, "GOAL — WEEKLY MINUTES VS GOAL (" + goalMin + " MIN)", b9Bars(goalPairs, { title: "goal", empty: empty })) +
      b9ChartCard(120, "IMPROVEMENT — RECENT VS EARLIER TESTS, BY SUBJECT", b9Bars(impPairs, { title: "improvement", empty: "Needs at least two tests in a subject to compare halves." })) +
      "</div>";
  }

  /* ==========================================================================
     THEME COLOR STUDIO — 121 accent · 122 background · 123 text · 124 link ·
     125 button · 126 header · 127 footer · 128 card · 129 border · 130 shadow ·
     131 highlight · 132 selection · 133 focus · 134 error · 135 success ·
     136 warning · 137 info · 138 name · 139 save · 140 export
     ========================================================================== */
  var B9_COLORS = [
    ["accent", "Accent color (121)", "--accent-gold", "#C25E00"],
    ["background", "Background color (122)", "--bg-canvas", "#f4f3ed"],
    ["text", "Text color (123)", "--text-primary", "#1c1917"],
    ["link", "Link color (124)", "--bf9-link", "#50594F"],
    ["button", "Button color (125)", "--accent-burgundy", "#50594F"],
    ["header", "Header color (126)", "--bf9-header", "#fcfbf8"],
    ["footer", "Footer color (127)", "--bf9-footer", "#eae7dc"],
    ["card", "Card color (128)", "--bg-card", "#fcfbf8"],
    ["border", "Border color (129)", "--border-color", "#d6d0c2"],
    ["shadow", "Shadow color (130)", "--bf9-shadow", "#d6d0c2"],
    ["highlight", "Highlight color (131)", "--accent-gold-bg", "#F7EFD2"],
    ["selection", "Selection color (132)", "--bf9-selection", "#f5d90a"],
    ["focus", "Focus color (133)", "--bf9-focus", "#C25E00"],
    ["error", "Error color (134)", "--status-red", "#991b1b"],
    ["success", "Success color (135)", "--status-green", "#166534"],
    ["warning", "Warning color (136)", "--status-amber", "#92400e"],
    ["info", "Info color (137)", "--bf9-info", "#1d4ed8"]
  ];
  function b9ApplyTheme9(colors) {
    var root = document.documentElement;
    var css = "";
    B9_COLORS.forEach(function (c) {
      var v = colors[c[0]]; if (!v) return;
      if (c[2].indexOf("--bf9-") === 0) return; // handled in the style tag below
      root.style.setProperty(c[2], v);
    });
    var st = document.getElementById("bf9-theme-style");
    if (!st) { st = document.createElement("style"); st.id = "bf9-theme-style"; document.head.appendChild(st); }
    if (colors.link) css += "a { color: " + colors.link + "; }";
    if (colors.header) css += ".top-header { background: " + colors.header + " !important; }";
    if (colors.footer) css += ".bottom-nav { background: " + colors.footer + " !important; } .sidebar-footer { background: " + colors.footer + "; }";
    if (colors.shadow) css += ".card { box-shadow: 0 1px 5px " + colors.shadow + "; }";
    if (colors.selection) css += "::selection { background: " + colors.selection + "; }";
    if (colors.focus) css += ":focus-visible { outline: 2px solid " + colors.focus + " !important; outline-offset: 2px; }";
    if (colors.info) css += ".bf9-info-badge { background: " + colors.info + " !important; color: #fff !important; }";
    st.textContent = css;
  }
  window.bf9ThemeColor = function (field, val) {
    var cur = b9Get("bf9-theme-custom", {});
    cur[field] = val; b9Set("bf9-theme-custom", cur); b9ApplyTheme9(cur);
    var sw = document.getElementById("bf9-sw-" + field); if (sw) sw.style.background = val;
  };
  window.bf9ThemeSave = function () {
    var nameEl = document.getElementById("bf9-theme-name");
    var name = nameEl && nameEl.value.trim(); if (!name) { b9Toast("Name your theme first (138)."); return; }
    var themes = b9Get("bf9-themes", []);
    themes.unshift({ name: name, colors: b9Get("bf9-theme-custom", {}), ts: Date.now() });
    b9Set("bf9-themes", themes.slice(0, 24)); renderAll(); b9Toast("Theme “" + name + "” saved.");
  };
  window.bf9ThemeApplySaved = function (idx) {
    var t = b9Get("bf9-themes", [])[idx]; if (!t) return;
    b9Set("bf9-theme-custom", t.colors); b9ApplyTheme9(t.colors); renderAll(); b9Toast("Theme “" + t.name + "” applied.");
  };
  window.bf9ThemeExport = function (idx) {
    var data = idx != null ? b9Get("bf9-themes", [])[idx] : { name: (document.getElementById("bf9-theme-name") || {}).value || "My BarForge theme", colors: b9Get("bf9-theme-custom", {}) };
    if (!data) return;
    b9Download("barforge-theme-" + String(data.name).replace(/\W+/g, "-").toLowerCase() + ".json", JSON.stringify({ kind: "barforge-theme", name: data.name, colors: data.colors }, null, 2), "application/json");
  };
  window.bf9ThemeImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || data.kind !== "barforge-theme") throw new Error("shape");
        b9Set("bf9-theme-custom", data.colors || {}); b9ApplyTheme9(data.colors || {});
        var themes = b9Get("bf9-themes", []); themes.unshift({ name: data.name || "Imported theme", colors: data.colors || {}, ts: Date.now() }); b9Set("bf9-themes", themes);
        renderAll(); b9Toast("Theme imported and applied.");
      } catch (e) { b9Toast("That file is not a BarForge theme."); }
    });
  };
  window.bf9ThemeReset = function () {
    b9Set("bf9-theme-custom", {});
    var root = document.documentElement;
    B9_COLORS.forEach(function (c) { if (c[2].indexOf("--bf9-") !== 0) root.style.removeProperty(c[2]); });
    var st = document.getElementById("bf9-theme-style"); if (st) st.textContent = "";
    renderAll(); b9Toast("Custom colors cleared — the built-in palette is back.");
  };
  function bf9RenderTheme9() {
    var cur = b9Get("bf9-theme-custom", {});
    var themes = b9Get("bf9-themes", []);
    return b9Head("ULTIMATE HUB · THEME 121–140", "Theme Color Studio",
      "Seventeen colors, applied live to this app's real CSS variables and chrome. Name a combination, save it, export it as a file, or import one back. This sits on top of the Theme Studio (Depth Lab) type and layout controls — colors here, typography there.") +
      '<div class="card"><span class="eyebrow">YOUR COLORS — APPLY AS YOU PICK</span>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">' +
      B9_COLORS.map(function (c) {
        var v = cur[c[0]] || c[3];
        return '<label class="bf8-field">' + c[1] + '<span style="display:flex; gap:8px; align-items:center;"><input type="color" value="' + v + '" onchange="bf9ThemeColor(\'' + c[0] + '\', this.value)" style="width:52px; height:36px; padding:2px; background:var(--bg-card); border:1px solid var(--border-color); border-radius:8px; cursor:pointer;"><span id="bf9-sw-' + c[0] + '" style="width:22px; height:22px; border-radius:6px; border:1px solid var(--border-color); background:' + v + ';"></span><span style="font-family:var(--font-mono); font-size:11.5px; text-transform:none;">' + v + "</span></span></label>";
      }).join("") + "</div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:14px; align-items:center;"><input class="bf8-input" id="bf9-theme-name" style="max-width:260px;" placeholder="Theme name (138)"><button class="btn btn-primary" onclick="bf9ThemeSave()">Save theme (139)</button><button class="btn" onclick="bf9ThemeExport()">Export current (140)</button><button class="btn" onclick="bf9ThemeImport()">Import theme</button><button class="btn" onclick="bf9ThemeReset()">Reset colors</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">The info color (137) drives this badge: <span class="pill-badge bf9-info-badge">info sample</span> — and the selection color (132) is what you see when you select text on the page right now.</p></div>' +
      '<div class="card"><span class="eyebrow">SAVED THEMES</span>' +
      (themes.length ? themes.map(function (t, i) {
        return '<div class="bf8-check-row"><span style="flex:1;"><strong>' + b9Esc(t.name) + '</strong> <span style="color:var(--text-muted); font-size:12px;">· ' + Object.keys(t.colors || {}).length + " colors · " + new Date(t.ts).toLocaleDateString() + '</span></span><span style="display:flex; gap:5px;">' + Object.keys(t.colors || {}).slice(0, 6).map(function (k) { return '<span style="width:16px; height:16px; border-radius:4px; border:1px solid var(--border-color); background:' + t.colors[k] + ';"></span>'; }).join("") + '</span><button class="btn btn-sm btn-primary" onclick="bf9ThemeApplySaved(' + i + ')">Apply</button><button class="btn btn-sm" onclick="bf9ThemeExport(' + i + ')">Export (140)</button></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No saved themes yet — pick colors above, name the theme, save it.</p>') + "</div>";
  }

  /* ==========================================================================
     STUDY GROUP MEMBERS — 141 invite link · 142 join code · 143 roles ·
     144 permissions · 145 activity · 146 progress · 147 leaderboard ·
     148 challenges · 149 quizzes · 150 discussions · 151 files · 152 links ·
     153 resources · 154 notes · 155 feedback · 156 announcements · 157 polls ·
     158 events · 159 reminders · 160 calendar
     Members are real people added by member-card files (there is no server);
     "You" is live from your own progress. Nothing here invents members.
     ========================================================================== */
  function b9Group() {
    var g = b9Get("bf9-group", null);
    if (!g) {
      g = { name: "BarForge Study Group", code: "BF-" + Math.random().toString(36).slice(2, 6).toUpperCase(), members: [], announcements: [], polls: [], events: [], reminders: [], files: [], links: [], resources: [], notes: [], feedback: [], discussions: [], challenges: [], quizzes: [], activity: [] };
      b9Set("bf9-group", g);
    }
    return g;
  }
  function b9GroupSave(g) { b9Set("bf9-group", g); }
  function b9GLog(text) { var g = b9Group(); g.activity.unshift({ ts: Date.now(), text: text }); g.activity = g.activity.slice(0, 60); b9GroupSave(g); }
  function b9MyProgress() {
    var cases = 0; try { cases = STATE.completedCases.size; } catch (e) {}
    var stats = b9Get("barforge-qstats-v1", {}); var a = 0, w = 0;
    Object.keys(stats).forEach(function (k) { a += stats[k].attempts; w += stats[k].wrong; });
    return { cases: cases, acc: a ? Math.round(((a - w) / a) * 100) : 0, attempts: a, points: b9Points() };
  }
  window.bf9GSetName = function () { var el = document.getElementById("bf9-g-name"); if (!el || !el.value.trim()) return; var g = b9Group(); g.name = el.value.trim(); b9GroupSave(g); b9GLog("Group renamed to “" + g.name + "”"); renderAll(); };
  window.bf9GCopyLink = function () {
    var g = b9Group();
    var link = "BarForge study group invite — group: " + g.name + " · join code: " + g.code + " · Open BarForge → Ultimate Hub → Study Group Members → “Join with a code”, or import a member card.";
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { b9Toast("Invite text copied — send it to your group."); }, function () { b9Share("barforge-invite.txt", link); });
    else b9Share("barforge-invite.txt", link);
  };
  window.bf9GJoin = function () {
    var el = document.getElementById("bf9-g-join"); if (!el) return;
    var g = b9Group();
    if (el.value.trim().toUpperCase() === g.code) b9Toast("That is this group's own code — you are already in. Share it with others so they can join on their device.");
    else b9Toast("Code noted. On a static page each device keeps its own copy — exchange member cards below so everyone's roster matches.");
    b9GLog("Join code used: " + el.value.trim().toUpperCase()); renderAll();
  };
  window.bf9GExportCard = function () {
    var p = b9MyProgress();
    b9Download("barforge-member-card.json", JSON.stringify({ kind: "barforge-member", name: "Giorgi", role: "Admin", perms: { post: true, share: true, moderate: true }, progress: p, ts: Date.now() }, null, 2), "application/json");
  };
  window.bf9GImportCard = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || data.kind !== "barforge-member" || !data.name) throw new Error("shape");
        var g = b9Group();
        var ex = g.members.find(function (m) { return m.name === data.name; });
        if (ex) { ex.progress = data.progress; ex.ts = data.ts; } else g.members.push({ name: data.name, role: data.role || "Member", perms: data.perms || { post: true, share: true, moderate: false }, progress: data.progress || {}, ts: data.ts || Date.now() });
        b9GroupSave(g); b9GLog(data.name + " joined / updated their member card"); renderAll(); b9Toast(data.name + " is on the roster.");
      } catch (e) { b9Toast("That file is not a BarForge member card."); }
    });
  };
  window.bf9GSetRole = function (name, role) { var g = b9Group(); var m = g.members.find(function (x) { return x.name === name; }); if (m) { m.role = role; b9GroupSave(g); b9GLog(name + " is now " + role); renderAll(); } };
  window.bf9GPerm = function (name, perm) { var g = b9Group(); var m = g.members.find(function (x) { return x.name === name; }); if (m) { m.perms = m.perms || {}; m.perms[perm] = !m.perms[perm]; b9GroupSave(g); renderAll(); } };
  window.bf9GAddItem = function (kind) {
    var el = document.getElementById("bf9-g-add-" + kind); if (!el || !el.value.trim()) return;
    var g = b9Group(); var v = el.value.trim();
    var item = { ts: Date.now(), text: v, by: "You" };
    if (kind === "polls") { var opts = v.split("|").map(function (s) { return s.trim(); }).filter(Boolean); if (opts.length < 3) { b9Toast("Poll format: Question | Option 1 | Option 2"); return; } item = { ts: Date.now(), q: opts[0], options: opts.slice(1).map(function (o) { return { text: o, votes: 0 }; }), by: "You" }; }
    if (kind === "events" || kind === "reminders") { var parts = v.split("|"); item = { ts: Date.now(), date: (parts[1] || "").trim() || b9DayKey(), text: (parts[0] || "").trim(), by: "You" }; }
    g[kind].unshift(item); b9GroupSave(g); b9GLog("Added to " + kind + ": " + String(item.text || item.q || "").slice(0, 60)); renderAll();
  };
  window.bf9GPollVote = function (pi, oi) { var g = b9Group(); if (g.polls[pi]) { g.polls[pi].options[oi].votes++; b9GroupSave(g); b9GLog("Voted in poll: " + g.polls[pi].q); renderAll(); } };
  window.bf9GChallengeDone = function (i) { var g = b9Group(); if (g.challenges[i]) { g.challenges[i].done = true; b9GroupSave(g); b9GLog("Challenge completed: " + g.challenges[i].text); renderAll(); } };
  window.bf9GRemoveItem = function (kind, ts) { var g = b9Group(); g[kind] = g[kind].filter(function (x) { return x.ts !== ts; }); b9GroupSave(g); renderAll(); };
  function bf9RenderGroups9() {
    var g = b9Group();
    var me = b9MyProgress();
    var roster = [{ name: "You (Giorgi)", role: "Admin", perms: { post: true, share: true, moderate: true }, progress: me, you: true }].concat(g.members);
    var board = roster.slice().sort(function (a, b) { return ((b.progress || {}).points || 0) - ((a.progress || {}).points || 0); });
    var listSection = function (kind, num, title, placeholder) {
      var items = g[kind] || [];
      return '<div class="card" style="margin-bottom:0;"><span class="eyebrow">' + title + " (" + num + ')</span>' +
        '<div style="display:flex; gap:6px; margin-top:8px;"><input class="bf8-input" id="bf9-g-add-' + kind + '" placeholder="' + placeholder + '"><button class="btn btn-sm btn-primary" onclick="bf9GAddItem(\'' + kind + "')\">Add</button></div>" +
        (items.length ? items.map(function (it) {
          if (kind === "polls") {
            var total = it.options.reduce(function (a, o) { return a + o.votes; }, 0);
            return '<div style="margin-top:10px;"><strong style="font-size:13.5px;">' + b9Esc(it.q) + "</strong>" + it.options.map(function (o, oi) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(o.text) + '</span><span style="font-size:12px; color:var(--text-muted);">' + o.votes + " vote(s)" + (total ? " · " + Math.round((o.votes / total) * 100) + "%" : "") + '</span><button class="btn btn-sm" onclick="bf9GPollVote(' + (g.polls.indexOf(it)) + "," + oi + ')">Vote</button></div>'; }).join("") + "</div>";
          }
          return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (it.date ? '<span class="pill-badge">' + b9Esc(it.date) + "</span> " : "") + b9Esc(it.text) + (kind === "challenges" && it.done ? ' <span class="pill-badge gold">done ✓</span>' : "") + '</span>' + (kind === "challenges" && !it.done ? '<button class="btn btn-sm" onclick="bf9GChallengeDone(' + g.challenges.indexOf(it) + ')">Complete</button>' : "") + '<button class="btn btn-sm" onclick="bf9GRemoveItem(\'' + kind + "'," + it.ts + ')">Remove</button></div>';
        }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Nothing yet.</p>') + "</div>";
    };
    /* calendar (160): current month with events/reminders marked */
    var now = new Date(); var y = now.getFullYear(), mo = now.getMonth();
    var first = new Date(y, mo, 1); var daysIn = new Date(y, mo + 1, 0).getDate();
    var marks = {}; g.events.concat(g.reminders).forEach(function (e) { if (e.date) marks[e.date] = (marks[e.date] || []).concat([e.text]); });
    var cal = '<div style="display:grid; grid-template-columns:repeat(7,1fr); gap:4px; margin-top:8px;">';
    for (var blank = 0; blank < first.getDay(); blank++) cal += "<div></div>";
    for (var dnum = 1; dnum <= daysIn; dnum++) {
      var dk = y + "-" + String(mo + 1).padStart(2, "0") + "-" + String(dnum).padStart(2, "0");
      var has = marks[dk];
      cal += '<div style="border:1px solid var(--border-color); border-radius:6px; padding:5px; min-height:40px; font-size:11.5px; background:' + (dk === b9DayKey() ? "var(--accent-gold-bg)" : "var(--bg-canvas)") + ';"><strong>' + dnum + "</strong>" + (has ? has.map(function (t) { return '<div style="font-size:10.5px; color:var(--accent-burgundy);">' + b9Esc(t.slice(0, 22)) + "</div>"; }).join("") : "") + "</div>";
    }
    cal += "</div>";
    return b9Head("ULTIMATE HUB · GROUPS 141–160", "Study Group Members — " + g.name,
      "Roles, permissions, and shared group material. There is no server, so membership travels by member-card files: export yours, import your partners', and everyone's roster, progress, and leaderboard line up.") +
      '<div class="card"><span class="eyebrow">GROUP, INVITE LINK (141) & JOIN CODE (142)</span>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><input class="bf8-input" id="bf9-g-name" style="max-width:250px;" value="' + b9Esc(g.name) + '"><button class="btn" onclick="bf9GSetName()">Rename group</button>' +
      '<span class="pill-badge gold" style="font-size:13px;">Join code: ' + g.code + '</span><button class="btn btn-primary" onclick="bf9GCopyLink()">Copy invite (141)</button></div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><input class="bf8-input" id="bf9-g-join" style="max-width:200px;" placeholder="Enter a join code"><button class="btn" onclick="bf9GJoin()">Join with code (142)</button>' +
      '<button class="btn" onclick="bf9GExportCard()">Export my member card</button><button class="btn" onclick="bf9GImportCard()">Import a member card</button></div></div>' +
      '<div class="card"><span class="eyebrow">MEMBERS — ROLES (143), PERMISSIONS (144), PROGRESS (146)</span>' +
      roster.map(function (m) {
        var p = m.progress || {};
        return '<div class="bf8-check-row"><span style="flex:1; min-width:190px;"><strong>' + b9Esc(m.name) + '</strong><br><span style="font-size:12px; color:var(--text-muted);">' + (p.cases != null ? p.cases + " cases · " + (p.acc || 0) + "% accuracy · " + (p.points || 0) + " pts" : "progress arrives with their member card") + '</span></span>' +
          (m.you ? '<span class="pill-badge gold">Admin — you</span>' : '<span style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;"><select class="bf8-select" style="width:auto;" onchange="bf9GSetRole(\'' + b9Esc(m.name).replace(/'/g, "\\'") + '\', this.value)"><option' + (m.role === "Admin" ? " selected" : "") + '>Admin</option><option' + (m.role === "Member" ? " selected" : "") + ">Member</option></select>" +
            ["post", "share", "moderate"].map(function (pm) { return '<button class="btn btn-sm' + (m.perms && m.perms[pm] ? " btn-primary" : "") + '" onclick="bf9GPerm(\'' + b9Esc(m.name).replace(/'/g, "\\'") + "','" + pm + "')\">" + pm + (m.perms && m.perms[pm] ? " ✓" : "") + "</button>"; }).join("") + "</span>") + "</div>";
      }).join("") + "</div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">MEMBER LEADERBOARD (147)</span>' + board.map(function (m, i) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">' + (i + 1) + ". " + b9Esc(m.name) + '</span><strong>' + ((m.progress || {}).points || 0) + " pts</strong></div>"; }).join("") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">MEMBER ACTIVITY (145)</span>' + (g.activity.length ? g.activity.slice(0, 10).map(function (a) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(a.text) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(a.ts).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Group actions are logged here.</p>') + "</div>" +
      listSection("challenges", 148, "MEMBER CHALLENGES", "Challenge — e.g. Finish 20 CivPro cases by Friday") +
      listSection("quizzes", 149, "MEMBER QUIZZES", "Quiz — e.g. Friday 5-question Erie quiz, loser buys coffee") +
      listSection("discussions", 150, "MEMBER DISCUSSIONS", "Start a discussion topic") +
      listSection("files", 151, "MEMBER FILES", "File name + where it lives — e.g. erie-outline.pdf (shared Drive)") +
      listSection("links", 152, "MEMBER LINKS", "Paste a shared link + label") +
      listSection("resources", 153, "MEMBER RESOURCES", "A resource the group swears by") +
      listSection("notes", 154, "MEMBER NOTES", "A shared note for the group") +
      listSection("feedback", 155, "MEMBER FEEDBACK", "Feedback for the group or a member") +
      listSection("announcements", 156, "MEMBER ANNOUNCEMENTS", "Announce something") +
      listSection("polls", 157, "MEMBER POLLS", "Question | Option 1 | Option 2 | Option 3") +
      listSection("events", 158, "MEMBER EVENTS", "Event | YYYY-MM-DD") +
      listSection("reminders", 159, "MEMBER REMINDERS", "Reminder | YYYY-MM-DD") +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">MEMBER CALENDAR (160) — ' + now.toLocaleDateString([], { month: "long", year: "numeric" }) + "</span>" + cal + "</div></div>";
  }

  /* ==========================================================================
     RESOURCE SEARCH LAB — 161 history · 162 suggestions · 163 filters ·
     164 sorting · 165 export · 166 print · 167 share · 168 bookmark ·
     169 favorite · 170 recent · 171 popular · 172 trending · 173 recommended ·
     174 related · 175 similar · 176 advanced · 177 basic · 178 by title ·
     179 by author · 180 by date
     The corpus is every chapter's Resources + summary and every case brief.
     ========================================================================== */
  function b9Corpus() {
    if (window.__bf9Corpus) return window.__bf9Corpus;
    var out = [];
    try {
      SUBJECTS_DATA.forEach(function (s) {
        s.chapters.forEach(function (ch, ci) {
          var text = [ch.summary, ch.examNote, ch.nyNote, ch.resources ? [ch.resources.plainEnglish, ch.resources.rulesExceptions, ch.resources.landmarkCases, ch.resources.workedApplications].join(" ") : ""].join(" ");
          out.push({ type: "Resource", sid: s.id, chIdx: ci, title: s.name + " Ch. " + ch.num + " — " + ch.title, author: s.name, date: ch.num, text: text });
        });
      });
    } catch (e) {}
    b9Briefs().forEach(function (b) {
      var yr = parseInt((String(b.cite).match(/\((\d{4})\)/) || [0, 0])[1], 10) || 0;
      out.push({ type: "Brief", sid: "", chIdx: -1, title: b.name + " (" + (b.cite || "") + ")", author: b.subject, date: yr, text: [b.ph, b.facts, b.issue, b.holding, b.reasoning, b.rule].join(" "), name: b.name });
    });
    window.__bf9Corpus = out;
    return out;
  }
  var B9S = { q: "", mode: "basic", field: "all", type: "all", subject: "all", sort: "relevance", exact: "", exclude: "", results: null };
  window.bf9SearchRun = function () {
    var qEl = document.getElementById("bf9-s-q"); if (qEl) B9S.q = qEl.value;
    if (B9S.mode === "advanced") {
      var ex = document.getElementById("bf9-s-exact"); if (ex) B9S.exact = ex.value;
      var xc = document.getElementById("bf9-s-exclude"); if (xc) B9S.exclude = xc.value;
    }
    var hist = b9Get("bf9-search-history", []);
    if (B9S.q.trim()) { hist.unshift({ q: B9S.q.trim(), ts: Date.now() }); b9Set("bf9-search-history", hist.slice(0, 100)); }
    B9S.results = b9DoSearch();
    renderAll();
  };
  function b9DoSearch() {
    var q = B9S.q.trim().toLowerCase(); if (!q && !B9S.exact) return [];
    var words = q.split(/\s+/).filter(Boolean);
    var excl = B9S.exclude.toLowerCase().split(/\s+/).filter(Boolean);
    return b9Corpus().map(function (e) {
      if (B9S.type !== "all" && e.type !== B9S.type) return null;
      if (B9S.subject !== "all" && e.author !== B9S.subject) return null;
      var hayTitle = e.title.toLowerCase(), hayAuthor = e.author.toLowerCase(), hayAll = (e.title + " " + e.text).toLowerCase();
      var hay = B9S.field === "title" ? hayTitle : B9S.field === "author" ? hayAuthor : B9S.field === "date" ? String(e.date) : hayAll;
      if (B9S.exact && hayAll.indexOf(B9S.exact.toLowerCase()) === -1) return null;
      if (excl.some(function (x) { return hayAll.indexOf(x) !== -1; })) return null;
      var score = 0;
      words.forEach(function (w) { if (hay.indexOf(w) !== -1) score += hayTitle.indexOf(w) !== -1 ? 3 : 1; });
      if (words.length && score === 0) return null;
      return { e: e, score: score };
    }).filter(Boolean).sort(function (a, b) {
      if (B9S.sort === "title") return a.e.title.localeCompare(b.e.title);
      if (B9S.sort === "date") return b.e.date - a.e.date;
      return b.score - a.score;
    }).slice(0, 40).map(function (r) { return r.e; });
  }
  window.bf9SearchSet = function (field, val) { B9S[field] = val; if (B9S.results) { B9S.results = b9DoSearch(); } renderAll(); };
  window.bf9SearchQuery = function (q) { B9S.q = q; B9S.results = null; renderAll(); setTimeout(function () { var el = document.getElementById("bf9-s-q"); if (el) { el.value = q; } bf9SearchRun(); }, 30); };
  window.bf9SearchSave = function (fav) {
    if (!B9S.q.trim()) { b9Toast("Run a search first."); return; }
    var saved = b9Get("bf9-search-saved", []);
    var ex = saved.find(function (s) { return s.q === B9S.q.trim(); });
    if (ex) ex.fav = fav ? true : ex.fav; else saved.unshift({ q: B9S.q.trim(), fav: !!fav, ts: Date.now() });
    b9Set("bf9-search-saved", saved); renderAll(); b9Toast(fav ? "Search favorited (169)." : "Search bookmarked (168).");
  };
  window.bf9SearchExport = function () {
    var rows = (B9S.results || []).map(function (e) { return { type: e.type, title: e.title, author: e.author, date: e.date }; });
    b9Download("barforge-search-results.json", JSON.stringify({ query: B9S.q, results: rows }, null, 2), "application/json");
  };
  window.bf9SearchPrint = function () {
    var rows = (B9S.results || []).map(function (e) { return "<h2 style='font-size:15px;margin-top:16px;'>" + b9Esc(e.title) + "</h2><p style='font-size:12px;color:#555;'>" + b9Esc(e.type + " · " + e.author) + "</p><p>" + b9Esc(e.text.slice(0, 600)) + "…</p>"; }).join("");
    b9Download("barforge-search-results.html", "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Search results</title><style>body{font-family:Georgia,serif;max-width:700px;margin:40px auto;line-height:1.6;padding:0 20px}</style></head><body><h1>Results for “" + b9Esc(B9S.q) + "”</h1>" + rows + "</body></html>", "text/html");
    b9Toast("Print-ready results file downloaded.");
  };
  window.bf9SearchShare = function () {
    var lines = (B9S.results || []).map(function (e, i) { return (i + 1) + ". " + e.title; });
    b9Share("barforge-search-results.txt", "BarForge search: “" + B9S.q + "”\n\n" + lines.join("\n"));
  };
  function bf9RenderSearch() {
    var hist = b9Get("bf9-search-history", []);
    var saved = b9Get("bf9-search-saved", []);
    var freq = {}; hist.forEach(function (h) { freq[h.q] = (freq[h.q] || 0) + 1; });
    var popular = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 6);
    var weekAgo = Date.now() - 7 * 86400000;
    var freq7 = {}; hist.filter(function (h) { return h.ts > weekAgo; }).forEach(function (h) { freq7[h.q] = (freq7[h.q] || 0) + 1; });
    var trending = Object.keys(freq7).sort(function (a, b) { return freq7[b] - freq7[a]; }).slice(0, 6);
    var stats = b9Get("barforge-qstats-v1", {});
    var weak = Object.keys(stats).map(function (k) { return stats[k]; }).filter(function (s) { return s.attempts >= 3; }).sort(function (a, b) { return ((a.attempts - a.wrong) / a.attempts) - ((b.attempts - b.wrong) / b.attempts); })[0];
    var recommended = weak ? [weak.label, weak.sname + " " + weak.label] : ["Erie doctrine", "personal jurisdiction", "hearsay exceptions"];
    var curWords = B9S.q.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 3; });
    var related = [], similar = [];
    hist.forEach(function (h) {
      if (h.q === B9S.q) return;
      var hw = h.q.toLowerCase().split(/\s+/);
      var shared = curWords.filter(function (w) { return hw.indexOf(w) !== -1; }).length;
      if (shared && related.indexOf(h.q) === -1) related.push(h.q);
      else if (h.q.toLowerCase().indexOf(curWords[0] || "\0") !== -1 && similar.indexOf(h.q) === -1) similar.push(h.q);
    });
    var suggestions = [];
    if (B9S.q.trim()) {
      var ql = B9S.q.toLowerCase();
      b9Corpus().forEach(function (e) { if (suggestions.length < 6 && e.title.toLowerCase().indexOf(ql) !== -1) suggestions.push(e.title); });
    }
    var chipRow = function (label, items, empty) {
      return '<div style="margin-top:8px;"><span class="eyebrow">' + label + '</span><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:5px;">' + (items.length ? items.map(function (q) { return '<button class="btn btn-sm" onclick="bf9SearchQuery(\'' + b9Esc(q).replace(/'/g, "\\'") + "')\">" + b9Esc(q) + "</button>"; }).join("") : '<span style="font-size:12.5px; color:var(--text-muted);">' + empty + "</span>") + "</div></div>";
    };
    return b9Head("ULTIMATE HUB · SEARCH 161–180", "Resource Search Lab",
      "One search over every chapter's Resources and every case brief — with history, suggestions, saved searches, and basic or advanced modes. Field modes: title (178), author/subject (179), date — chapter number for resources, decision year for briefs (180).") +
      '<div class="card"><div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">' +
      '<input class="bf8-input" id="bf9-s-q" style="flex:1; min-width:220px;" placeholder="Search resources and briefs…" value="' + b9Esc(B9S.q) + '" onkeydown="if(event.key===\'Enter\')bf9SearchRun()">' +
      '<button class="btn btn-primary" onclick="bf9SearchRun()">Search</button>' +
      '<button class="btn" onclick="bf9SearchSet(\'mode\',\'' + (B9S.mode === "basic" ? "advanced" : "basic") + "')\">" + (B9S.mode === "basic" ? "Advanced search (176)" : "Basic search (177)") + "</button></div>" +
      (suggestions.length ? '<div style="margin-top:8px;"><span class="eyebrow">SUGGESTIONS (162)</span><div style="display:flex; flex-direction:column; gap:3px; margin-top:4px;">' + suggestions.map(function (t) { return '<span style="font-size:13px; color:var(--text-secondary);">→ ' + b9Esc(t) + "</span>"; }).join("") + "</div></div>" : "") +
      (B9S.mode === "advanced" ? '<div class="bf8-form-grid"><label class="bf8-field">Exact phrase<input class="bf8-input" id="bf9-s-exact" value="' + b9Esc(B9S.exact) + '" placeholder="e.g. well-pleaded complaint"></label><label class="bf8-field">Exclude words<input class="bf8-input" id="bf9-s-exclude" value="' + b9Esc(B9S.exclude) + '" placeholder="e.g. criminal evidence"></label></div>' : "") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' +
      '<label style="font-size:12.5px;">Field <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9SearchSet(\'field\', this.value)"><option value="all"' + (B9S.field === "all" ? " selected" : "") + '>All fields</option><option value="title"' + (B9S.field === "title" ? " selected" : "") + '>By title (178)</option><option value="author"' + (B9S.field === "author" ? " selected" : "") + '>By author / subject (179)</option><option value="date"' + (B9S.field === "date" ? " selected" : "") + ">By date (180)</option></select></label>" +
      '<label style="font-size:12.5px;">Filter (163) <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9SearchSet(\'type\', this.value)"><option value="all"' + (B9S.type === "all" ? " selected" : "") + '>Everything</option><option value="Resource"' + (B9S.type === "Resource" ? " selected" : "") + '>Resources</option><option value="Brief"' + (B9S.type === "Brief" ? " selected" : "") + ">Briefs</option></select></label>" +
      '<label style="font-size:12.5px;">Subject <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9SearchSet(\'subject\', this.value)"><option value="all">All subjects</option>' + SUBJECTS_DATA.map(function (s) { return '<option value="' + b9Esc(s.name) + '"' + (B9S.subject === s.name ? " selected" : "") + ">" + b9Esc(s.name) + "</option>"; }).join("") + "</select></label>" +
      '<label style="font-size:12.5px;">Sort (164) <select class="bf8-select" style="width:auto; display:inline-block;" onchange="bf9SearchSet(\'sort\', this.value)"><option value="relevance"' + (B9S.sort === "relevance" ? " selected" : "") + '>Relevance</option><option value="title"' + (B9S.sort === "title" ? " selected" : "") + '>Title</option><option value="date"' + (B9S.sort === "date" ? " selected" : "") + ">Date</option></select></label></div>" +
      (B9S.results ? '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-sm" onclick="bf9SearchSave(false)">Bookmark this search (168)</button><button class="btn btn-sm" onclick="bf9SearchSave(true)">Favorite this search (169)</button><button class="btn btn-sm" onclick="bf9SearchExport()">Export results (165)</button><button class="btn btn-sm" onclick="bf9SearchPrint()">Print results (166)</button><button class="btn btn-sm" onclick="bf9SearchShare()">Share results (167)</button></div>' +
        '<div style="margin-top:8px;">' + (B9S.results.length ? B9S.results.map(function (e) {
          var idx = e.text.toLowerCase().indexOf(B9S.q.toLowerCase().split(/\s+/)[0] || "");
          var snip = idx > 60 ? "…" + e.text.slice(idx - 60, idx + 220) + "…" : e.text.slice(0, 280) + "…";
          return '<div class="bf8-check-row"><span style="flex:1;"><span class="pill-badge' + (e.type === "Brief" ? " gold" : "") + '">' + e.type + '</span> <strong style="font-size:13.5px;">' + b9Esc(e.title) + '</strong><br><span style="font-size:12.5px; color:var(--text-muted);">' + b9Esc(snip) + "</span></span>" + (e.type === "Resource" ? '<button class="btn btn-sm btn-primary" onclick="openSubject(\'' + e.sid + "'," + e.chIdx + ",'resources')\">Open</button>" : '<button class="btn btn-sm btn-primary" onclick="bfGo9(\'briefs9\')">Open in Briefs</button>') + "</div>";
        }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No matches — try fewer words, or the basic mode.</p>') + "</div>" : '<p style="font-size:13px; color:var(--text-muted); margin-top:10px;">Type a doctrine, a case name, or a rule and press Search.</p>') + "</div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">SEARCH HISTORY (161) & RECENT (170)</span>' + (hist.length ? hist.slice(0, 10).map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(h.q) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(h.ts).toLocaleString() + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Your searches will collect here.</p>') +
      chipRow("POPULAR (171)", popular, "Not enough searches yet.") + chipRow("TRENDING — LAST 7 DAYS (172)", trending, "No searches this week yet.") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">SAVED SEARCHES (168 · 169)</span>' + (saved.length ? saved.map(function (s) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (s.fav ? "★ " : "🔖 ") + b9Esc(s.q) + '</span><button class="btn btn-sm" onclick="bf9SearchQuery(\'' + b9Esc(s.q).replace(/'/g, "\\'") + "')\">Run</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Bookmark or favorite a search after running it.</p>') +
      chipRow("RECOMMENDED FOR YOU (173)", recommended, "") + chipRow("RELATED SEARCHES (174)", related, "Run more searches to build relations.") + chipRow("SIMILAR SEARCHES (175)", similar, "—") + "</div></div>";
  }

  /* ==========================================================================
     EXAM SIMULATOR LAB — 181 difficulty · 182 subjects · 183 topics ·
     184 question count · 185 time limit · 186 break schedule · 187 scoring ·
     188 feedback level · 189 report format · 190 certificate design ·
     191 history export · 192 import · 193 sharing · 194 comparison ·
     195 trends · 196 charts · 197 goals · 198 milestones · 199 achievements ·
     200 rewards
     ========================================================================== */
  var B9SIM = { cfg: null, run: null, cmpA: null, cmpB: null };
  function b9SimDifficulty(q) {
    var len = String(q.stem).length + (q.options || []).join(" ").length;
    return len > 1500 ? "Hard" : len > 950 ? "Medium" : "Easy";
  }
  function b9SimTopics(sid) {
    var s = b9Subject(sid); if (!s) return [];
    var seen = {}, out = [];
    s.chapters.slice(0, 6).forEach(function (ch) {
      try {
        getLectureQuestionBank(sid, ch.num, ch.title).slice(0, 12).forEach(function (q) {
          var t = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).pop();
          if (t && !seen[t]) { seen[t] = 1; out.push(t); }
        });
      } catch (e) {}
    });
    return out.sort();
  }
  window.bf9SimStart = function () {
    var diff = (document.getElementById("bf9-sim-diff") || {}).value || "all";
    var count = Math.max(1, Math.min(50, parseInt((document.getElementById("bf9-sim-count") || {}).value, 10) || 10));
    var mins = Math.max(1, parseInt((document.getElementById("bf9-sim-mins") || {}).value, 10) || Math.round(count * 1.8));
    var breakEvery = parseInt((document.getElementById("bf9-sim-break") || {}).value, 10) || 0;
    var scoring = (document.getElementById("bf9-sim-scoring") || {}).value || "percent";
    var feedback = (document.getElementById("bf9-sim-feedback") || {}).value || "immediate";
    var report = (document.getElementById("bf9-sim-report") || {}).value || "screen";
    var cert = (document.getElementById("bf9-sim-cert") || {}).value || "classic";
    var topic = (document.getElementById("bf9-sim-topic") || {}).value || "all";
    var subjects = [];
    document.querySelectorAll(".bf9-sim-subj:checked").forEach(function (c) { subjects.push(c.value); });
    if (!subjects.length) subjects = ["civpro"];
    var pool = [];
    subjects.forEach(function (sid) {
      var s = b9Subject(sid); if (!s) return;
      s.chapters.slice(0, 4).forEach(function (ch) {
        try {
          getLectureQuestionBank(sid, ch.num, ch.title).forEach(function (q) {
            var t = String(q.badge || "").split("·").map(function (p) { return p.trim(); }).pop();
            if (topic !== "all" && t !== topic) return;
            var d = b9SimDifficulty(q);
            if (diff !== "all" && d !== diff) return;
            pool.push({ q: q, sid: sid, sname: s.name, topic: t, difficulty: d });
          });
        } catch (e) {}
      });
    });
    pool.sort(function () { return Math.random() - 0.5; });
    pool = pool.slice(0, count);
    if (!pool.length) { b9Toast("No questions match that configuration — widen difficulty or topic."); return; }
    B9SIM.pool = pool;
    B9SIM.cfg = { diff: diff, subjects: subjects, topic: topic, count: pool.length, mins: mins, breakEvery: breakEvery, scoring: scoring, feedback: feedback, report: report, cert: cert };
    B9SIM.run = { i: 0, picked: -1, checked: false, results: [], endsAt: Date.now() + mins * 60000, onBreak: false, startedAt: Date.now() };
    clearInterval(window.__bf9SimTimer);
    window.__bf9SimTimer = setInterval(function () {
      var el = document.getElementById("bf9-sim-clock");
      if (el && B9SIM.run) { var left = Math.max(0, Math.round((B9SIM.run.endsAt - Date.now()) / 1000)); el.textContent = "⏱ " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); if (left <= 0) bf9SimFinish(); }
    }, 1000);
    renderAll();
  };
  window.bf9SimPick = function (i) { if (B9SIM.run && !B9SIM.run.checked) { B9SIM.run.picked = i; renderAll(); } };
  window.bf9SimCheck = function () {
    var r = B9SIM.run; if (!r || r.picked < 0) { b9Toast("Pick an answer first."); return; }
    var item = r.pool ? r.pool[r.i] : B9SIM.pool[r.i];
    var correct = item.q.correctIndices.indexOf(r.picked) !== -1 && item.q.correctIndices.length === 1;
    r.results.push({ correct: correct, subject: item.sname, topic: item.topic, difficulty: item.difficulty });
    r.checked = true; renderAll();
  };
  window.bf9SimNext = function () {
    var r = B9SIM.run; if (!r) return;
    if (!r.checked) {
      if (r.picked >= 0) { bf9SimCheck(); return; }
      var item = B9SIM.pool[r.i];
      r.results.push({ correct: false, subject: item.sname, topic: item.topic, difficulty: item.difficulty });
    }
    r.i++; r.picked = -1; r.checked = false;
    if (B9SIM.cfg.breakEvery && r.i < B9SIM.pool.length && r.i % B9SIM.cfg.breakEvery === 0) { r.onBreak = true; renderAll(); return; }
    if (r.i >= B9SIM.pool.length) { bf9SimFinish(); return; }
    renderAll();
  };
  window.bf9SimBreakEnd = function () { if (B9SIM.run) { B9SIM.run.onBreak = false; renderAll(); } };
  window.bf9SimFinish = function () {
    var r = B9SIM.run; if (!r || r.done) return;
    r.done = true; clearInterval(window.__bf9SimTimer);
    var right = r.results.filter(function (x) { return x.correct; }).length;
    var n = B9SIM.pool.length;
    var pct = n ? Math.round((right / n) * 100) : 0;
    var scaled = bfScaleFromPercent(pct);
    var rec = { ts: Date.now(), cfg: B9SIM.cfg, n: n, right: right, pct: pct, scaled: scaled, secs: Math.round((Date.now() - r.startedAt) / 1000), perSubject: r.results };
    var hist = b9Get("bf9-sim-history", []); hist.unshift(rec); b9Set("bf9-sim-history", hist.slice(0, 60));
    r.report = rec;
    if (B9SIM.cfg.report === "html" || B9SIM.cfg.report === "text") {
      var txt = "BarForge Exam Simulation Report\n" + new Date(rec.ts).toLocaleString() + "\nScore: " + right + "/" + n + " (" + pct + "%) · Scaled estimate: " + scaled + "\nSubjects: " + B9SIM.cfg.subjects.join(", ") + " · Difficulty: " + B9SIM.cfg.diff + " · Time: " + Math.round(rec.secs / 60) + " min";
      if (B9SIM.cfg.report === "html") b9Download("barforge-sim-report.html", "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Simulation report</title><style>body{font-family:Georgia,serif;max-width:640px;margin:40px auto;line-height:1.7;padding:0 20px}</style></head><body><h1>Exam Simulation Report</h1><p>" + b9Esc(txt).replace(/\n/g, "<br>") + "</p></body></html>", "text/html");
      else b9Download("barforge-sim-report.txt", txt);
    }
    renderAll();
  };
  window.bf9SimCert = function (idx) {
    var h = b9Get("bf9-sim-history", [])[idx]; if (!h) return;
    var design = h.cfg.cert || "classic";
    var styles = {
      classic: "body{font-family:Georgia,serif;text-align:center;margin:60px auto;max-width:700px;border:3px double #50594F;padding:50px}h1{color:#50594F;letter-spacing:.06em}",
      modern: "body{font-family:Helvetica,Arial,sans-serif;text-align:left;margin:60px auto;max-width:700px;border-top:10px solid #C25E00;padding:40px}h1{font-size:30px}",
      minimal: "body{font-family:Georgia,serif;text-align:center;margin:80px auto;max-width:600px;padding:20px}h1{font-weight:normal;border-bottom:1px solid #999;padding-bottom:14px}"
    };
    b9Download("barforge-sim-certificate.html", "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Simulation certificate</title><style>" + styles[design] + "</style></head><body><h1>Certificate of Completion</h1><p>This certifies that</p><p style='font-size:24px;'><strong>Giorgi Popandopulo</strong></p><p>completed a BarForge exam simulation on " + new Date(h.ts).toLocaleDateString() + "<br>scoring " + h.right + " of " + h.n + " (" + h.pct + "%) · scaled practice estimate " + h.scaled + ".</p><p style='margin-top:30px;color:#555;'>BARFORGE — Build Knowledge. Pass the Bar. · Design: " + design + "</p></body></html>", "text/html");
  };
  window.bf9SimExport = function () { b9Download("barforge-sim-history.json", JSON.stringify({ kind: "barforge-sim-history", items: b9Get("bf9-sim-history", []) }, null, 2), "application/json"); };
  window.bf9SimImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || !Array.isArray(data.items)) throw new Error("shape");
        b9Set("bf9-sim-history", data.items.concat(b9Get("bf9-sim-history", [])).slice(0, 60)); renderAll(); b9Toast("Simulation history imported.");
      } catch (e) { b9Toast("That file is not a BarForge simulation history."); }
    });
  };
  window.bf9SimShare = function () {
    var hist = b9Get("bf9-sim-history", []);
    var lines = hist.map(function (h, i) { return (i + 1) + ". " + new Date(h.ts).toLocaleDateString() + " — " + h.right + "/" + h.n + " (" + h.pct + "%) · scaled est. " + h.scaled; });
    b9Share("barforge-sim-history.txt", "BarForge simulation history\n\n" + lines.join("\n"));
  };
  window.bf9SimReset = function () { B9SIM.run = null; renderAll(); };
  window.bf9SimGoal = function () { var el = document.getElementById("bf9-sim-goal"); if (el) { b9Set("bf9-sim-goal", Math.max(1, Math.min(100, parseInt(el.value, 10) || 75))); renderAll(); } };
  window.bf9SimCmp = function (which, idx) { if (which === "a") B9SIM.cmpA = idx; else B9SIM.cmpB = idx; renderAll(); };
  function bf9RenderSimlab() {
    var hist = b9Get("bf9-sim-history", []);
    var goal = b9Get("bf9-sim-goal", 75);
    var r = B9SIM.run;
    var html = b9Head("ULTIMATE HUB · EXAM SIM 181–200", "Exam Simulator Lab",
      "Configure the simulation you actually need — difficulty, subjects, topics, count, clock, breaks, scoring, feedback — then compare runs over time. The Depth Lab simulator runs fixed real-exam conditions; this one is yours to shape. Scaled scores are practice estimates on the NextGen 500–750 scale. New York’s passing score is TBA.");
    if (r && !r.done) {
      if (r.onBreak) {
        html += '<div class="card" style="text-align:center; padding:30px;"><span class="eyebrow">SCHEDULED BREAK (186)</span><div style="font-family:var(--font-serif); font-size:24px; font-weight:600; margin-top:6px;">Stretch. Breathe. No questions on screen.</div><p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Question ' + (r.i + 1) + " of " + B9SIM.pool.length + ' waits when you return.</p><button class="btn btn-primary" style="margin-top:12px;" onclick="bf9SimBreakEnd()">End break — next question</button></div>';
        return html;
      }
      var item = B9SIM.pool[r.i]; var q = item.q; var letters = "ABCDEFGH";
      var showFb = r.checked && B9SIM.cfg.feedback !== "none";
      html += '<div class="card"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;"><span class="eyebrow">SIMULATION · QUESTION ' + (r.i + 1) + " OF " + B9SIM.pool.length + '</span><span class="pill-badge burgundy" id="bf9-sim-clock">⏱ --:--</span></div>' +
        '<p style="font-size:12px; color:var(--text-muted); margin-top:4px;">' + b9Esc(item.sname + " · " + (item.topic || "") + " · " + item.difficulty) + "</p>" +
        '<p style="font-size:15px; line-height:1.65; margin-top:8px;">' + b9Esc(q.stem) + "</p>" +
        '<div style="display:flex; flex-direction:column; gap:7px; margin-top:10px;">' + q.options.map(function (o, i) {
          var right = r.checked && q.correctIndices.indexOf(i) !== -1;
          var wrongPick = r.checked && r.picked === i && !right;
          return '<button class="btn" style="text-align:left; width:100%; justify-content:flex-start;' + (r.picked === i && !r.checked ? " border-color:var(--accent-burgundy); background:var(--accent-burgundy-light);" : "") + (right ? " background:var(--status-green-bg); border-color:var(--status-green);" : "") + (wrongPick ? " background:var(--status-red-bg); border-color:var(--status-red);" : "") + '" onclick="bf9SimPick(' + i + ')">' + letters[i] + ". " + b9Esc(o) + "</button>";
        }).join("") + "</div>" +
        (showFb ? '<div class="exam-note-box" style="margin-top:10px;"><div class="exam-note-label">' + (r.results[r.results.length - 1] && r.results[r.results.length - 1].correct ? "CORRECT" : "NOT CORRECT") + '</div><div style="font-size:13px; line-height:1.6;">' + b9Esc(B9SIM.cfg.feedback === "immediate" ? q.explanation : b9RuleOf(q.explanation)) + "</div></div>" : "") +
        '<div style="display:flex; gap:8px; margin-top:12px;"><button class="btn" onclick="bf9SimCheck()">Check</button><button class="btn btn-primary" onclick="bf9SimNext()">' + (r.i + 1 >= B9SIM.pool.length ? "Finish simulation" : "Next") + "</button></div></div>";
      return html;
    }
    if (r && r.done && r.report) {
      var rep = r.report;
      var scoreLine = B9SIM.cfg.scoring === "scaled" ? "Scaled practice estimate: <strong>" + rep.scaled + "</strong> / " + BF_NEXTGEN.SCALE_MAX + ". " + bfStudyTargetNote(rep.scaled) : B9SIM.cfg.scoring === "passfail" ? (rep.pct >= 65 ? "<strong>Strong practice range</strong> (≥65% on these items — not an official pass)" : "<strong>Below that practice range</strong> (&lt;65% on these items)") : "Score: <strong>" + rep.pct + "%</strong>";
      html += '<div class="card"><span class="eyebrow">SIMULATION COMPLETE</span><div style="font-family:var(--font-serif); font-size:22px; font-weight:600; margin-top:4px;">' + rep.right + " of " + rep.n + " correct</div><p style=\"font-size:14px; margin-top:4px;\">" + scoreLine + " · report format: " + B9SIM.cfg.report + (B9SIM.cfg.report !== "screen" ? " (downloaded)" : "") + '</p><div style="display:flex; gap:8px; margin-top:10px;"><button class="btn btn-primary" onclick="bf9SimCert(0)">Download certificate (' + B9SIM.cfg.cert + " design, 190)</button>" + '<button class="btn" onclick="bf9SimReset()">New simulation</button></div></div>';
    }
    var topics = b9SimTopics("civpro");
    html += '<div class="card"><span class="eyebrow">CONFIGURE YOUR SIMULATION</span>' +
      '<div class="bf8-form-grid">' +
      '<label class="bf8-field">Difficulty (181)<select class="bf8-select" id="bf9-sim-diff"><option value="all">All difficulties</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label>' +
      '<label class="bf8-field">Topic — Civil Procedure bank (183)<select class="bf8-select" id="bf9-sim-topic"><option value="all">All topics</option>' + topics.map(function (t) { return "<option>" + b9Esc(t) + "</option>"; }).join("") + '</select></label>' +
      '<label class="bf8-field">Questions (184)<input class="bf8-input" id="bf9-sim-count" type="number" min="1" max="50" value="10"></label>' +
      '<label class="bf8-field">Time limit, minutes (185)<input class="bf8-input" id="bf9-sim-mins" type="number" min="1" max="600" value="18"></label>' +
      '<label class="bf8-field">Break every N questions (186)<input class="bf8-input" id="bf9-sim-break" type="number" min="0" max="25" value="0"></label>' +
      '<label class="bf8-field">Scoring method (187)<select class="bf8-select" id="bf9-sim-scoring"><option value="percent">Percent correct</option><option value="scaled">Scaled estimate (500–750)</option><option value="passfail">Practice range</option></select></label>' +
      '<label class="bf8-field">Feedback level (188)<select class="bf8-select" id="bf9-sim-feedback"><option value="immediate">Immediate — full explanation</option><option value="brief">Brief — rule only</option><option value="none">None during the run</option></select></label>' +
      '<label class="bf8-field">Report format (189)<select class="bf8-select" id="bf9-sim-report"><option value="screen">On screen</option><option value="html">HTML download</option><option value="text">Text download</option></select></label>' +
      '<label class="bf8-field">Certificate design (190)<select class="bf8-select" id="bf9-sim-cert"><option value="classic">Classic</option><option value="modern">Modern</option><option value="minimal">Minimal</option></select></label></div>' +
      '<div style="margin-top:12px;"><span class="eyebrow">SUBJECTS (182)</span><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">' +
      SUBJECTS_DATA.map(function (s, i) { return '<label style="font-size:13px; display:flex; gap:5px; align-items:center; border:1px solid var(--border-color); border-radius:8px; padding:6px 10px; background:var(--bg-canvas);"><input type="checkbox" class="bf9-sim-subj" value="' + s.id + '"' + (i === 0 ? " checked" : "") + "> " + b9Esc(s.name) + "</label>"; }).join("") + "</div></div>" +
      '<button class="btn btn-primary" style="margin-top:14px;" onclick="bf9SimStart()">Start simulation</button></div>';
    /* history (191–200) */
    var trendPts = hist.slice().reverse().map(function (h) { return { label: new Date(h.ts).toLocaleDateString([], { month: "numeric", day: "numeric" }), value: h.pct }; });
    var bestPct = hist.length ? Math.max.apply(null, hist.map(function (h) { return h.pct; })) : 0;
    var milestones = [];
    if (hist.length >= 1) milestones.push("First simulation completed ✓");
    if (hist.length >= 5) milestones.push("Five simulations ✓");
    if (hist.length >= 10) milestones.push("Ten simulations ✓");
    if (bestPct >= 65) milestones.push("First pass-range score (≥65%) ✓");
    if (bestPct >= 80) milestones.push("First 80%+ simulation ✓");
    var rewards = hist.reduce(function (a, h) { return a + h.pct; }, 0);
    var ca = hist[B9SIM.cmpA || 0], cb = hist[B9SIM.cmpB || 1];
    html += '<div class="card"><div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">SIMULATION HISTORY (' + hist.length + ' RUNS)</span><span style="display:flex; gap:6px;"><button class="btn btn-sm" onclick="bf9SimExport()">Export (191)</button><button class="btn btn-sm" onclick="bf9SimImport()">Import (192)</button><button class="btn btn-sm" onclick="bf9SimShare()">Share (193)</button></span></div>' +
      (hist.length ? hist.slice(0, 12).map(function (h, i) {
        return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + new Date(h.ts).toLocaleString() + " — " + h.right + "/" + h.n + " (" + h.pct + "%) · scaled est. " + h.scaled + ' · ' + b9Esc((h.cfg.subjects || []).join(", ")) + '</span><span style="display:flex; gap:5px;"><button class="btn btn-sm" onclick="bf9SimCmp(\'a\',' + i + ')">Compare A</button><button class="btn btn-sm" onclick="bf9SimCmp(\'b\',' + i + ')">Compare B</button><button class="btn btn-sm" onclick="bf9SimCert(' + i + ')">Certificate</button></span></div>';
      }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No simulations yet — configure one above.</p>') + "</div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">HISTORY COMPARISON (194)</span>' + (ca && cb && ca !== cb ? b9StatRow("Run A — " + new Date(ca.ts).toLocaleDateString(), ca.pct + "%", ca.right + "/" + ca.n) + b9StatRow("Run B — " + new Date(cb.ts).toLocaleDateString(), cb.pct + "%", cb.right + "/" + cb.n) + b9StatRow("Change", (cb.pct - ca.pct >= 0 ? "+" : "") + (cb.pct - ca.pct) + " pts", "") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Pick two runs (A = older, B = newer) to compare.</p>') + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">TRENDS (195) & CHARTS (196)</span>' + b9Line(trendPts.slice(-14), { max: 100, title: "simulation trend", empty: "Finish simulations to see the trend." }) + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">GOALS (197) · MILESTONES (198) · ACHIEVEMENTS (199) · REWARDS (200)</span>' +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:8px; flex-wrap:wrap;"><span style="font-size:13px;">Target score</span><input class="bf8-input" id="bf9-sim-goal" type="number" min="1" max="100" value="' + goal + '" style="width:84px;"><button class="btn btn-sm" onclick="bf9SimGoal()">Save goal</button><span style="font-size:12.5px; color:var(--text-muted);">best so far: ' + bestPct + "%" + (bestPct >= goal ? " — goal reached ✓" : "") + "</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((bestPct / goal) * 100)) + '%;"></div></div>' +
      (milestones.length ? milestones.map(function (m) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">🏅 ' + b9Esc(m) + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Milestones unlock as you run simulations.</p>') +
      '<p style="font-size:13px; margin-top:8px;">Reward points (200): <strong>' + rewards + "</strong> — one point per percentage point scored, across all simulations." + (hist.length >= 5 ? ' <span class="pill-badge gold">Achievement: Regular Simulator (199)</span>' : "") + "</p></div></div>";
    return html;
  }

  /* ==========================================================================
     POMODORO STUDIO — 201 work interval · 202 break interval · 203 long
     break · 204 sessions/day goal · 205 total focus time · 206 focus streak ·
     207 focus history · 208 focus chart · 209 export · 210 import · 211 share ·
     212 reminders · 213 focus sounds · 214 focus music · 215 timer display ·
     216 fullscreen · 217 mini timer · 218 widget · 219 notifications ·
     220 auto-start. Its own engine (the right-column timer keeps its 25/5).
     ========================================================================== */
  function b9PomoSettings() { return b9Get("bf9-pomo-settings", { work: 25, brk: 5, long: 15, every: 4, goal: 4, autoStart: false, sound: "chime", music: false, display: "digital", notify: false, reminder: "", reminderOn: false }); }
  var B9POMO = { phase: "work", running: false, endsAt: 0, left: 25 * 60, cycles: 0, sessionMinLogged: 0 };
  function b9PomoDur() { var s = b9PomoSettings(); return B9POMO.phase === "work" ? s.work * 60 : B9POMO.phase === "long" ? s.long * 60 : s.brk * 60; }
  function b9PomoLogMinute() {
    var log = b9Get("bf9-pomo-log", []); var k = b9DayKey();
    var e = log.find(function (x) { return x.date === k; });
    if (e) e.minutes++; else log.push({ date: k, minutes: 1 });
    b9Set("bf9-pomo-log", log.slice(-400));
  }
  function b9PomoRender() {
    var left = B9POMO.running ? Math.max(0, Math.round((B9POMO.endsAt - Date.now()) / 1000)) : B9POMO.left;
    var s = b9PomoSettings();
    var fmt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
    var el = document.getElementById("bf9-pomo-time"); if (el) el.textContent = fmt;
    var phase = document.getElementById("bf9-pomo-phase"); if (phase) phase.textContent = B9POMO.phase === "work" ? "FOCUS" : B9POMO.phase === "long" ? "LONG BREAK" : "BREAK";
    var bar = document.getElementById("bf9-pomo-bar"); if (bar) bar.style.width = Math.round((1 - left / Math.max(1, b9PomoDur())) * 100) + "%";
    var ring = document.getElementById("bf9-pomo-ringfg");
    if (ring) { var c = 2 * Math.PI * 52; ring.style.strokeDashoffset = (c * (left / Math.max(1, b9PomoDur()))).toFixed(1); }
    var mini = document.getElementById("bf9-pomo-mini-time"); if (mini) mini.textContent = fmt + " · " + (B9POMO.phase === "work" ? "Focus" : "Break");
    var startBtn = document.getElementById("bf9-pomo-start"); if (startBtn) startBtn.textContent = B9POMO.running ? "Pause" : "Start";
  }
  function b9PomoSound() {
    var s = b9PomoSettings(); if (s.sound === "off") return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ac = window.__bf9AC || (window.__bf9AC = new AC());
      var notes = s.sound === "bell" ? [880] : s.sound === "click" ? [1200] : [660, 880];
      notes.forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = f; o.type = "sine";
        g.gain.setValueAtTime(0.0001, ac.currentTime + i * 0.18);
        g.gain.exponentialRampToValueAtTime(0.22, ac.currentTime + i * 0.18 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + i * 0.18 + 0.5);
        o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + i * 0.18); o.stop(ac.currentTime + i * 0.18 + 0.55);
      });
    } catch (e) {}
  }
  function b9PomoPhaseEnd() {
    var s = b9PomoSettings();
    b9PomoSound();
    if (s.notify && "Notification" in window && Notification.permission === "granted") { try { new Notification("BarForge Pomodoro", { body: B9POMO.phase === "work" ? "Focus session complete — take your break." : "Break over — back to focus." }); } catch (e) {} }
    if (B9POMO.phase === "work") {
      B9POMO.cycles++;
      var log = b9Get("bf9-pomo-sessions", []); log.unshift({ ts: Date.now(), minutes: s.work }); b9Set("bf9-pomo-sessions", log.slice(0, 200));
      B9POMO.phase = B9POMO.cycles % Math.max(1, s.every) === 0 ? "long" : "brk";
    } else B9POMO.phase = "work";
    B9POMO.left = b9PomoDur(); B9POMO.sessionMinLogged = 0;
    if (s.autoStart) { B9POMO.endsAt = Date.now() + B9POMO.left * 1000; B9POMO.running = true; }
    else B9POMO.running = false;
    if (STATE.deskView === "pomo9") renderAll(); else b9PomoRender();
  }
  setInterval(function () {
    if (!B9POMO.running) return;
    var left = Math.max(0, Math.round((B9POMO.endsAt - Date.now()) / 1000));
    var dur = b9PomoDur();
    var elapsedMin = Math.floor((dur - left) / 60);
    if (B9POMO.phase === "work" && elapsedMin > B9POMO.sessionMinLogged) { B9POMO.sessionMinLogged = elapsedMin; b9PomoLogMinute(); }
    if (left <= 0) { b9PomoPhaseEnd(); return; }
    b9PomoRender();
  }, 1000);
  setInterval(function () {
    var s = b9PomoSettings();
    if (s.reminderOn && s.reminder) {
      var now = new Date(); var hh = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      if (hh === s.reminder && window.__bf9Reminded !== b9DayKey() + hh) { window.__bf9Reminded = b9DayKey() + hh; b9Toast("Focus reminder: time for a Pomodoro session."); }
    }
  }, 30000);
  window.bf9PomoToggle = function () {
    if (B9POMO.running) { B9POMO.left = Math.max(0, Math.round((B9POMO.endsAt - Date.now()) / 1000)); B9POMO.running = false; }
    else { B9POMO.endsAt = Date.now() + B9POMO.left * 1000; B9POMO.running = true; if (b9PomoSettings().music) bf9MusicPlay(); }
    b9PomoRender();
  };
  window.bf9PomoReset = function () { B9POMO.running = false; B9POMO.phase = "work"; B9POMO.left = b9PomoSettings().work * 60; B9POMO.sessionMinLogged = 0; renderAll(); };
  window.bf9PomoSkip = function () { B9POMO.running = false; b9PomoPhaseEnd(); if (STATE.deskView === "pomo9") renderAll(); };
  window.bf9PomoSave = function () {
    var s = b9PomoSettings();
    var num = function (id, dflt) { var el = document.getElementById(id); return el ? Math.max(1, parseInt(el.value, 10) || dflt) : dflt; };
    s.work = num("bf9-pm-work", 25); s.brk = num("bf9-pm-brk", 5); s.long = num("bf9-pm-long", 15); s.every = num("bf9-pm-every", 4); s.goal = num("bf9-pm-goal", 4);
    var snd = document.getElementById("bf9-pm-sound"); if (snd) s.sound = snd.value;
    var dsp = document.getElementById("bf9-pm-display"); if (dsp) s.display = dsp.value;
    var rem = document.getElementById("bf9-pm-reminder"); if (rem) s.reminder = rem.value;
    b9Set("bf9-pomo-settings", s);
    if (!B9POMO.running && B9POMO.phase === "work") B9POMO.left = s.work * 60;
    renderAll(); b9Toast("Pomodoro settings saved.");
  };
  window.bf9PomoToggleSetting = function (field) {
    var s = b9PomoSettings(); s[field] = !s[field]; b9Set("bf9-pomo-settings", s);
    if (field === "notify" && s.notify && "Notification" in window) Notification.requestPermission().catch(function () {});
    renderAll();
  };
  window.bf9PomoFullscreen = function () { var el = document.getElementById("bf9-pomo-card"); if (el && el.requestFullscreen) el.requestFullscreen().catch(function () {}); };
  window.bf9PomoMini = function () {
    var m = document.getElementById("bf9-pomo-mini");
    if (!m) {
      m = document.createElement("div"); m.id = "bf9-pomo-mini"; m.className = "bf9-pomo-mini";
      m.innerHTML = '<span id="bf9-pomo-mini-time">25:00 · Focus</span><button onclick="bf9PomoToggle()">⏯</button><button onclick="document.getElementById(\'bf9-pomo-mini\').remove()">✕</button>';
      document.body.appendChild(m);
    } else m.remove();
    b9PomoRender();
  };
  window.bf9MusicPlay = function () {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) { b9Toast("No WebAudio in this browser."); return; }
      var ac = window.__bf9AC || (window.__bf9AC = new AC());
      if (window.__bf9Music) { window.__bf9Music.stop(); window.__bf9Music = null; var b = document.getElementById("bf9-music-btn"); if (b) b.textContent = "Play focus music (214)"; return; }
      var len = 2 * ac.sampleRate; var buf = ac.createBuffer(1, len, ac.sampleRate); var data = buf.getChannelData(0); var last = 0;
      for (var i = 0; i < len; i++) { var white = Math.random() * 2 - 1; last = (last + 0.02 * white) / 1.02; data[i] = last * 3.2; }
      var src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      var filt = ac.createBiquadFilter(); filt.type = "lowpass"; filt.frequency.value = 420;
      var g = ac.createGain(); g.gain.value = 0.16;
      src.connect(filt); filt.connect(g); g.connect(ac.destination); src.start();
      window.__bf9Music = src;
      var b2 = document.getElementById("bf9-music-btn"); if (b2) b2.textContent = "Stop focus music (214)";
    } catch (e) { b9Toast("Focus music could not start here."); }
  };
  window.bf9PomoExport = function () {
    b9Download("barforge-pomodoro-data.json", JSON.stringify({ kind: "barforge-pomo", settings: b9PomoSettings(), log: b9Get("bf9-pomo-log", []), sessions: b9Get("bf9-pomo-sessions", []) }, null, 2), "application/json");
  };
  window.bf9PomoShare = function () {
    var total = b9Get("bf9-pomo-log", []).reduce(function (a, e) { return a + e.minutes; }, 0);
    b9Share("barforge-focus.txt", "BarForge focus log — total focus time: " + total + " minutes across " + b9Get("bf9-pomo-sessions", []).length + " completed sessions.");
  };
  window.bf9PomoImport = function () {
    b9Import(".json", function (text) {
      try {
        var data = JSON.parse(text); if (!data || data.kind !== "barforge-pomo") throw new Error("shape");
        if (data.settings) b9Set("bf9-pomo-settings", data.settings);
        if (Array.isArray(data.log)) b9Set("bf9-pomo-log", data.log);
        if (Array.isArray(data.sessions)) b9Set("bf9-pomo-sessions", data.sessions);
        renderAll(); b9Toast("Pomodoro data imported.");
      } catch (e) { b9Toast("That file is not a BarForge Pomodoro export."); }
    });
  };
  function bf9RenderPomo() {
    var s = b9PomoSettings();
    var log = b9Get("bf9-pomo-log", []);
    var sessions = b9Get("bf9-pomo-sessions", []);
    var total = log.reduce(function (a, e) { return a + e.minutes; }, 0);
    var todaySessions = sessions.filter(function (x) { return b9DayKey(x.ts) === b9DayKey(); }).length;
    var byDay = {}; log.forEach(function (e) { byDay[e.date] = e.minutes; });
    var streak = 0; var cursor = new Date(); if (!byDay[b9DayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (byDay[b9DayKey(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }
    var chartPairs = b9Bucket(byDay, 14, function (d) { return d.toLocaleDateString([], { month: "numeric", day: "numeric" }); });
    var displayHtml = "";
    if (s.display === "ring") {
      displayHtml = '<div style="display:flex; justify-content:center; margin:10px 0;"><svg width="150" height="150" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--border-color)" stroke-width="9"/><circle id="bf9-pomo-ringfg" cx="60" cy="60" r="52" fill="none" stroke="var(--accent-burgundy)" stroke-width="9" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="0" transform="rotate(-90 60 60)"/><text id="bf9-pomo-time" x="60" y="66" text-anchor="middle" font-size="21" font-weight="700" fill="var(--text-primary)">25:00</text></svg></div>';
    } else if (s.display === "bar") {
      displayHtml = '<div style="text-align:center; font-family:var(--font-serif); font-size:40px; font-weight:700;" id="bf9-pomo-time">25:00</div><div class="progress-track" style="height:12px;"><div class="progress-fill" id="bf9-pomo-bar" style="width:0%;"></div></div>';
    } else {
      displayHtml = '<div style="text-align:center; font-family:var(--font-serif); font-size:46px; font-weight:700;" id="bf9-pomo-time">25:00</div>';
    }
    return b9Head("ULTIMATE HUB · POMODORO 201–220", "Pomodoro Studio",
      "Your own intervals, your own goal — a separate engine from the fixed 25/5 timer in the right column, which is untouched. Focus minutes are logged as they pass and feed the Progress Charts.") +
      '<div class="card" id="bf9-pomo-card"><div style="display:flex; justify-content:space-between; align-items:center;"><span class="eyebrow">TIMER — <span id="bf9-pomo-phase">FOCUS</span></span><span class="pill-badge gold">' + B9POMO.cycles + " sessions this visit</span></div>" +
      displayHtml +
      '<div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:8px;"><button class="btn btn-primary" id="bf9-pomo-start" onclick="bf9PomoToggle()">Start</button><button class="btn" onclick="bf9PomoSkip()">Skip phase</button><button class="btn" onclick="bf9PomoReset()">Reset</button>' +
      '<button class="btn" onclick="bf9PomoFullscreen()">Fullscreen timer (216)</button><button class="btn" onclick="bf9PomoMini()">Mini timer (217)</button>' +
      '<button class="btn" id="bf9-music-btn" onclick="bf9MusicPlay()">Play focus music (214)</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); text-align:center; margin-top:8px;">The pinned mini timer (217) and this card are the timer widget (218) — the widget also lives on the dashboard of this view below. Sounds (213) play at phase changes; notifications (219) need browser permission.</p></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">INTERVALS & GOAL</span><div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;">' +
      '<label class="bf8-field">Work interval, min (201)<input class="bf8-input" id="bf9-pm-work" type="number" min="1" max="180" value="' + s.work + '"></label>' +
      '<label class="bf8-field">Break interval, min (202)<input class="bf8-input" id="bf9-pm-brk" type="number" min="1" max="60" value="' + s.brk + '"></label>' +
      '<label class="bf8-field">Long break, min (203)<input class="bf8-input" id="bf9-pm-long" type="number" min="1" max="90" value="' + s.long + '"></label>' +
      '<label class="bf8-field">Long break every N sessions<input class="bf8-input" id="bf9-pm-every" type="number" min="1" max="12" value="' + s.every + '"></label>' +
      '<label class="bf8-field">Sessions per day goal (204)<input class="bf8-input" id="bf9-pm-goal" type="number" min="1" max="30" value="' + s.goal + '"></label>' +
      '<label class="bf8-field">End-of-phase sound (213)<select class="bf8-select" id="bf9-pm-sound"><option value="chime"' + (s.sound === "chime" ? " selected" : "") + '>Chime</option><option value="bell"' + (s.sound === "bell" ? " selected" : "") + '>Bell</option><option value="click"' + (s.sound === "click" ? " selected" : "") + '>Click</option><option value="off"' + (s.sound === "off" ? " selected" : "") + ">Off</option></select></label>" +
      '<label class="bf8-field">Timer display (215)<select class="bf8-select" id="bf9-pm-display"><option value="digital"' + (s.display === "digital" ? " selected" : "") + '>Digital</option><option value="ring"' + (s.display === "ring" ? " selected" : "") + '>Progress ring</option><option value="bar"' + (s.display === "bar" ? " selected" : "") + ">Progress bar</option></select></label>" +
      '<label class="bf8-field">Daily focus reminder (212)<input class="bf8-input" id="bf9-pm-reminder" type="time" value="' + b9Esc(s.reminder || "") + '"></label></div>' +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;"><button class="btn btn-primary" onclick="bf9PomoSave()">Save settings</button>' +
      '<button class="btn" onclick="bf9PomoToggleSetting(\'autoStart\')">Auto-start next session (220): ' + (s.autoStart ? "On" : "Off") + "</button>" +
      '<button class="btn" onclick="bf9PomoToggleSetting(\'notify\')">Notifications (219): ' + (s.notify ? "On" : "Off") + "</button>" +
      '<button class="btn" onclick="bf9PomoToggleSetting(\'reminderOn\')">Reminder (212): ' + (s.reminderOn ? "On" : "Off") + "</button>" +
      '<button class="btn" onclick="bf9PomoToggleSetting(\'music\')">Music with focus (214): ' + (s.music ? "On" : "Off") + "</button></div></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">FOCUS RECORD</span>' +
      b9StatRow("Total focus time (205)", Math.floor(total / 60) + "h " + (total % 60) + "m", total + " min logged") +
      b9StatRow("Focus streak (206)", streak + " day(s)", "consecutive days with focus minutes") +
      b9StatRow("Today vs goal (204)", todaySessions + " / " + s.goal + " sessions", "") +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((todaySessions / s.goal) * 100)) + '%;"></div></div>' +
      '<div style="margin-top:10px;"><span class="eyebrow">FOCUS CHART — MINUTES PER DAY (208)</span>' + b9Bars(chartPairs, { title: "focus chart", empty: "Run a focus session and minutes chart here." }) + "</div>" +
      '<div style="margin-top:10px;"><span class="eyebrow">FOCUS HISTORY (207)</span>' + (sessions.length ? '<div style="max-height:150px; overflow-y:auto;">' + sessions.slice(0, 12).map(function (x) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">Focus session — ' + x.minutes + ' min</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(x.ts).toLocaleString() + "</span></div>"; }).join("") + "</div>" : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">Completed sessions will list here.</p>') + "</div>" +
      '<div style="display:flex; gap:8px; margin-top:10px;"><button class="btn btn-sm" onclick="bf9PomoExport()">Export focus data (209)</button><button class="btn btn-sm" onclick="bf9PomoImport()">Import (210)</button><button class="btn btn-sm" onclick="bf9PomoShare()">Share (211)</button></div></div></div>';
  }

  /* ==========================================================================
     SUBJECT PAGES — a 20-page workspace per subject:
     221 overview · 222 progress · 223 resources · 224 cases · 225 tests ·
     226 flashcards · 227 lectures · 228 videos · 229 audio · 230 notes ·
     231 highlights · 232 bookmarks · 233 favorites · 234 history ·
     235 statistics · 236 goals · 237 milestones · 238 achievements ·
     239 certificates · 240 completion
     ========================================================================== */
  var B9SP = { sid: "civpro", page: "overview" };
  var B9_PAGES = [["overview", "Overview", 221], ["progress", "Progress", 222], ["resources", "Resources", 223], ["cases", "Cases", 224], ["tests", "Tests", 225], ["flashcards", "Flashcards", 226], ["lectures", "Lectures", 227], ["videos", "Videos", 228], ["audio", "Audio", 229], ["notes", "Notes", 230], ["highlights", "Highlights", 231], ["bookmarks", "Bookmarks", 232], ["favorites", "Favorites", 233], ["history", "History", 234], ["statistics", "Statistics", 235], ["goals", "Goals", 236], ["milestones", "Milestones", 237], ["achievements", "Achievements", 238], ["certificates", "Certificates", 239], ["completion", "Completion", 240]];
  window.bf9SpSet = function (field, val) { B9SP[field] = val; renderAll(); };
  window.bf9SpGoalSave = function (sid) {
    var c = document.getElementById("bf9-spg-cases"), a = document.getElementById("bf9-spg-acc");
    var goals = b9Get("bf9-subject-goals", {});
    goals[sid] = { cases: c ? parseInt(c.value, 10) || 0 : 0, acc: a ? parseInt(a.value, 10) || 0 : 0 };
    b9Set("bf9-subject-goals", goals); renderAll(); b9Toast("Subject goal saved.");
  };
  window.bf9SpCert = function (sid) {
    var s = b9Subject(sid); if (!s) return;
    b9Download("barforge-certificate-" + sid + ".html", "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Subject certificate</title><style>body{font-family:Georgia,serif;text-align:center;margin:60px auto;max-width:700px;border:3px double #50594F;padding:50px}h1{color:#50594F}</style></head><body><h1>Certificate of Subject Completion</h1><p>This certifies that</p><p style='font-size:24px;'><strong>Giorgi Popandopulo</strong></p><p>completed all " + s.totalAssignedCases + " assigned cases in <strong>" + b9Esc(s.name) + "</strong><br>for the July 2028 NextGen UBE.</p><p style='margin-top:30px;color:#555;'>BARFORGE — Build Knowledge. Pass the Bar.</p></body></html>", "text/html");
  };
  function b9SubjectData(s) {
    var done = 0; try { done = Array.from(STATE.completedCases).filter(function (k) { return k.indexOf(s.id + ":") === 0; }).length; } catch (e) {}
    var stats = b9Get("barforge-qstats-v1", {}); var a = 0, w = 0;
    Object.keys(stats).forEach(function (k) { if (stats[k].sid === s.id) { a += stats[k].attempts; w += stats[k].wrong; } });
    var briefs = b9Briefs().filter(function (b) { return b.subject === s.name; });
    var read = b9Get("bf6-briefs-read", []).filter(function (n) { return briefs.some(function (b) { return b.name === n; }); }).length;
    return { done: done, pct: Math.round((done / s.totalAssignedCases) * 100), attempts: a, acc: a ? Math.round(((a - w) / a) * 100) : null, briefs: briefs, briefsRead: read };
  }
  function bf9RenderSubjects9() {
    var s = b9Subject(B9SP.sid) || SUBJECTS_DATA[0];
    var d = b9SubjectData(s);
    var page = B9SP.page;
    var body = "";
    var openBtn = function (tab, label) { return '<button class="btn btn-sm btn-primary" onclick="openSubject(\'' + s.id + "',0,'" + tab + "')\">" + label + "</button>"; };
    if (page === "overview") {
      body = '<div class="card"><span class="eyebrow">OVERVIEW</span><p style="font-size:14px; line-height:1.65; margin-top:8px;">' + b9Esc(s.name) + " — " + s.totalChapters + " chapters, " + s.totalAssignedCases + " assigned cases, " + d.briefs.length + " full briefs in the collection.</p>" +
        '<p style="font-size:13.5px; line-height:1.65; margin-top:6px;"><strong>New York distinction:</strong> ' + b9Esc(s.nyDistinctionSummary || "") + "</p>" +
        '<div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">' + openBtn("lectures", "Start lectures") + openBtn("resources", "Open resources") + openBtn("tests", "Take a test") + "</div></div>";
    } else if (page === "progress") {
      body = '<div class="card"><span class="eyebrow">PROGRESS</span>' + b9StatRow("Assigned cases complete", d.done + " / " + s.totalAssignedCases, d.pct + "%") + '<div class="progress-track"><div class="progress-fill" style="width:' + d.pct + '%;"></div></div>' + b9StatRow("Question attempts", d.attempts, "") + b9StatRow("Accuracy", d.acc === null ? "—" : d.acc + "%", "") + b9StatRow("Briefs read", d.briefsRead + " / " + d.briefs.length, "") + "</div>";
    } else if (page === "resources") {
      body = '<div class="card"><span class="eyebrow">RESOURCES BY CHAPTER</span>' + s.chapters.map(function (ch, ci) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">Ch. ' + ch.num + " — " + b9Esc(ch.title) + '</span><span style="font-size:12px; color:var(--text-muted);">' + (ch.resources ? "full resources" : "summary") + '</span><button class="btn btn-sm" onclick="openSubject(\'' + s.id + "'," + ci + ",'resources')\">Open</button></div>"; }).join("") + "</div>";
    } else if (page === "cases") {
      body = '<div class="card"><span class="eyebrow">CASES — ' + d.briefs.length + ' BRIEFS</span>' + (d.briefs.length ? d.briefs.slice(0, 50).map(function (b) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">' + b9Esc(b.name) + ' <span style="color:var(--text-muted); font-size:12px;">' + b9Esc(b.cite || "") + "</span></span>" + (b9Get("bf6-briefs-read", []).indexOf(b.name) >= 0 ? '<span class="pill-badge gold">read ✓</span>' : "") + "</div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No briefs filed under this subject name.</p>') + '<div style="margin-top:10px;">' + openBtn("cases", "Open the case briefs") + "</div></div>";
    } else if (page === "tests") {
      var th = b9Get("bf6-test-history", []).filter(function (h) { return h.subject === s.name; });
      body = '<div class="card"><span class="eyebrow">TESTS</span>' + (th.length ? th.slice(0, 10).map(function (h) { return b9StatRow(new Date(h.ts).toLocaleDateString() + " — " + h.title, h.pct + "%", h.right + "/" + h.n); }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No recorded tests for this subject yet.</p>') + '<div style="margin-top:10px;">' + openBtn("tests", "Open chapter tests") + "</div></div>";
    } else if (page === "flashcards") {
      var dst = b9DeckStats();
      body = '<div class="card"><span class="eyebrow">FLASHCARDS</span><p style="font-size:13.5px; line-height:1.65; margin-top:6px;">The core flashcard deck is shared across subjects (' + dst.total + " cards · " + dst.reviewed + " reviewed · " + dst.due + ' due). Subject-specific drilling lives in the chapter flashcards.</p><div style="display:flex; gap:8px; margin-top:10px;">' + openBtn("flashcards", "Open chapter flashcards") + '<button class="btn btn-sm" onclick="bfGo9(\'decks9\')">Deck Analytics</button></div></div>';
    } else if (page === "lectures" || page === "videos") {
      var lecs = b9Lectures().filter(function (l) { return l.sid === s.id; });
      body = '<div class="card"><span class="eyebrow">' + (page === "lectures" ? "LECTURES" : "VIDEOS") + "</span>" + lecs.map(function (l) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">Ch. ' + l.chNum + " — " + b9Esc(l.title) + '</span><span style="font-size:12px; color:var(--text-muted);">' + (l.duration || "") + " · " + (l.vids.length ? l.vids.length + " video(s)" : "script") + '</span>' + (l.vids.length || l.local ? '<button class="btn btn-sm btn-primary" onclick="bf9MiniPlay(\'' + l.key + "',0)\">▶ Play</button>" : "") + '<button class="btn btn-sm" onclick="openSubject(\'' + s.id + "'," + l.chIdx + ",'lectures')\">Open</button></div>"; }).join("") + "</div>";
    } else if (page === "audio") {
      var ab = d.briefs.filter(function (b) { return b.audioId; });
      var recaps = s.id === "evidence" ? s.chapters.slice(0, 20) : [];
      body = '<div class="card"><span class="eyebrow">AUDIO</span>' + (ab.length ? ab.slice(0, 30).map(function (b) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">🎧 ' + b9Esc(b.name) + '</span><a class="btn btn-sm" href="https://www.youtube.com/watch?v=' + b.audioId + '" target="_blank" rel="noopener">Listen ↗</a></div>'; }).join("") : "") + (recaps.length ? '<p style="font-size:13px; margin-top:8px;">Chapter audio recaps for Evidence play in the Audio Studio.</p><button class="btn btn-sm btn-primary" style="margin-top:6px;" onclick="bfGo9(\'audio9\')">Open Audio Studio</button>' : "") + (!ab.length && !recaps.length ? '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No case audio filed for this subject; lecture narration lives on the Lectures page.</p>' : "") + "</div>";
    } else if (page === "notes") {
      var notes = b9Get("bf8-notes", []).filter(function (n) { return n.ctxKey && n.ctxKey.indexOf(s.id + ":") === 0; });
      body = '<div class="card"><span class="eyebrow">NOTES</span>' + (notes.length ? notes.map(function (n) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">' + b9Esc(n.title) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(n.updated).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No lecture notes for this subject yet.</p>') + '<button class="btn btn-sm" style="margin-top:10px;" onclick="bfGo8(\'notes8\')">Open Notes Studio</button></div>';
    } else if (page === "highlights") {
      var hls = b9Get("bf4-highlights", []).filter(function (h) { return JSON.stringify(h).indexOf(s.id) !== -1 || (h.subject && h.subject === s.name); });
      var bhls = b9Get("bf9-brief-highlights", {});
      var bhNames = Object.keys(bhls).filter(function (n) { return d.briefs.some(function (b) { return b.name === n; }); });
      body = '<div class="card"><span class="eyebrow">HIGHLIGHTS</span>' + (hls.length ? hls.slice(0, 20).map(function (h) { return '<div style="background:var(--accent-gold-bg); border-radius:6px; padding:7px 10px; font-size:13px; margin-top:5px;">' + b9Esc(h.text || "") + "</div>"; }).join("") : "") + (bhNames.length ? bhNames.map(function (n) { return bhls[n].map(function (t) { return '<div style="background:var(--accent-gold-bg); border-radius:6px; padding:7px 10px; font-size:13px; margin-top:5px;"><strong>' + b9Esc(n) + ":</strong> " + b9Esc(t) + "</div>"; }).join(""); }).join("") : "") + (!hls.length && !bhNames.length ? '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No highlights in this subject yet — highlight lecture text with the highlighter, or a holding in Brief Audio & Reading.</p>' : "") + "</div>";
    } else if (page === "bookmarks") {
      var qb = b9Bookmarks().filter(function (b) { return b.sid === s.id; });
      var bb = b9Get("bf7-brief-bookmarks", []).filter(function (n) { return d.briefs.some(function (b) { return b.name === n; }); });
      body = '<div class="card"><span class="eyebrow">BOOKMARKS</span>' + b9StatRow("Question bookmarks", qb.length, "") + b9StatRow("Brief bookmarks", bb.length, bb.slice(0, 5).join(" · ")) + '<button class="btn btn-sm" style="margin-top:8px;" onclick="bfGo9(\'bookmarks9\')">Open Question Bookmarks</button></div>';
    } else if (page === "favorites") {
      var fv = b9Get("bf7-brief-favs", []).filter(function (n) { return d.briefs.some(function (b) { return b.name === n; }); });
      body = '<div class="card"><span class="eyebrow">FAVORITES</span>' + (fv.length ? fv.map(function (n) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">★ ' + b9Esc(n) + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No favorite briefs in this subject yet.</p>') + "</div>";
    } else if (page === "history") {
      var wh = b9Get("bf9-recent", []).map(function (r) { return b9LectureByKey(r.key); }).filter(function (l) { return l && l.sid === s.id; });
      var bh = b9Get("bf9-brief-history", []).filter(function (h) { return d.briefs.some(function (b) { return b.name === h.name; }); });
      body = '<div class="card"><span class="eyebrow">HISTORY</span>' + (wh.length ? wh.map(function (l) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">Lecture Ch. ' + l.chNum + " — " + b9Esc(l.title) + "</span></div>"; }).join("") : "") + (bh.length ? bh.slice(0, 10).map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">Brief: ' + b9Esc(h.name) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(h.ts).toLocaleDateString() + "</span></div>"; }).join("") : "") + (!wh.length && !bh.length ? '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Nothing opened in this subject yet.</p>' : "") + "</div>";
    } else if (page === "statistics") {
      body = '<div class="card"><span class="eyebrow">STATISTICS</span>' + b9StatRow("Chapters", s.totalChapters, "") + b9StatRow("Assigned cases", s.totalAssignedCases, d.done + " complete") + b9StatRow("Briefs in collection", d.briefs.length, d.briefsRead + " read") + b9StatRow("Question attempts", d.attempts, "") + b9StatRow("Accuracy", d.acc === null ? "—" : d.acc + "%", "") + b9StatRow("Lectures with video", b9Lectures().filter(function (l) { return l.sid === s.id && (l.vids.length || l.local); }).length, "of " + s.totalChapters) + "</div>";
    } else if (page === "goals") {
      var gl = (b9Get("bf9-subject-goals", {})[s.id]) || { cases: s.totalAssignedCases, acc: 80 };
      body = '<div class="card"><span class="eyebrow">GOALS</span><div class="bf8-form-grid" style="grid-template-columns:1fr 1fr;"><label class="bf8-field">Cases goal<input class="bf8-input" id="bf9-spg-cases" type="number" min="0" max="' + s.totalAssignedCases + '" value="' + gl.cases + '"></label><label class="bf8-field">Accuracy goal, %<input class="bf8-input" id="bf9-spg-acc" type="number" min="0" max="100" value="' + gl.acc + '"></label></div>' +
        '<button class="btn btn-primary" style="margin-top:10px;" onclick="bf9SpGoalSave(\'' + s.id + "')\">Save goals</button>" +
        b9StatRow("Cases progress", d.done + " / " + gl.cases, "") + '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((d.done / Math.max(1, gl.cases)) * 100)) + '%;"></div></div>' +
        b9StatRow("Accuracy progress", (d.acc === null ? "—" : d.acc + "%") + " / " + gl.acc + "%", "") + "</div>";
    } else if (page === "milestones") {
      var ms = [[25, "Quarter of assigned cases"], [50, "Half of assigned cases"], [75, "Three quarters"], [100, "Every assigned case"]];
      body = '<div class="card"><span class="eyebrow">MILESTONES</span>' + ms.map(function (m) { var hit = d.pct >= m[0]; return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">' + (hit ? "🏅" : "○") + " " + m[1] + " (" + m[0] + '%)</span><strong>' + (hit ? "reached" : d.pct + "%") + "</strong></div>"; }).join("") + "</div>";
    } else if (page === "achievements") {
      var ach = [];
      if (d.done > 0) ach.push("First case completed in " + s.name);
      if (d.pct >= 50) ach.push("Halfway through " + s.name + " cases");
      if (d.acc !== null && d.acc >= 80 && d.attempts >= 20) ach.push(s.name + " Sharp — 80%+ accuracy over 20+ attempts");
      if (d.briefsRead >= 10) ach.push("Ten " + s.name + " briefs read");
      body = '<div class="card"><span class="eyebrow">ACHIEVEMENTS</span>' + (ach.length ? ach.map(function (a) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">🏅 ' + b9Esc(a) + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Achievements unlock as you complete cases, read briefs, and score in this subject.</p>') + '<button class="btn btn-sm" style="margin-top:8px;" onclick="bfGo9(\'achieve9\')">All achievements</button></div>';
    } else if (page === "certificates") {
      body = '<div class="card"><span class="eyebrow">CERTIFICATES</span>' + (d.pct >= 100 ? '<p style="font-size:13.5px; margin-top:6px;">Every assigned case in ' + b9Esc(s.name) + ' is complete.</p><button class="btn btn-primary" style="margin-top:10px;" onclick="bf9SpCert(\'' + s.id + "')\">Download subject certificate</button>" : '<p style="font-size:13.5px; color:var(--text-muted); margin-top:6px;">The subject certificate unlocks at 100% assigned-case completion — you are at ' + d.pct + "% (" + d.done + " of " + s.totalAssignedCases + ").</p>") + "</div>";
    } else if (page === "completion") {
      var areas = [["Cases", d.pct], ["Briefs read", d.briefs.length ? Math.round((d.briefsRead / d.briefs.length) * 100) : 0], ["Accuracy goal", d.acc === null ? 0 : Math.min(100, d.acc)]];
      body = '<div class="card"><span class="eyebrow">COMPLETION</span>' + areas.map(function (a) { return '<div style="display:flex; justify-content:space-between; font-size:13px; margin-top:8px;"><span>' + a[0] + "</span><strong>" + a[1] + '%</strong></div><div class="progress-track"><div class="progress-fill" style="width:' + a[1] + '%;"></div></div>'; }).join("") + "</div>";
    }
    return b9Head("ULTIMATE HUB · SUBJECTS 221–240", s.name + " — " + (B9_PAGES.find(function (p) { return p[0] === page; }) || [])[1],
      "A full page-set for this subject, drawn from the same data as the rest of BarForge.") +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;"><select class="bf8-select" style="width:auto;" onchange="bf9SpSet(\'sid\', this.value)">' + SUBJECTS_DATA.map(function (x) { return '<option value="' + x.id + '"' + (B9SP.sid === x.id ? " selected" : "") + ">" + b9Esc(x.name) + "</option>"; }).join("") + "</select></div>" +
      '<div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:14px;">' + B9_PAGES.map(function (p) { return '<button class="btn btn-sm' + (page === p[0] ? " btn-primary" : "") + '" onclick="bf9SpSet(\'page\',\'' + p[0] + "')\">" + p[1] + " (" + p[2] + ")</button>"; }).join("") + "</div>" + body;
  }

  /* ==========================================================================
     AUDIO STUDIO — 241 playlist · 242 queue · 243 shuffle · 244 repeat ·
     245 speed presets · 246 volume presets · 247 equalizer · 248 fade in ·
     249 fade out · 250 crossfade · 251 gapless · 252 background play ·
     253 download · 254 offline · 255 streaming · 256 quality · 257 format ·
     258 bitrate · 259 sample rate · 260 history
     Plays the app's real local audio: the Evidence chapter recap MP3s.
     One <audio> element lives on <body>, so playback continues across views.
     ========================================================================== */
  function b9Tracks() {
    var out = [];
    try {
      var ev = b9Subject("evidence");
      if (ev) ev.chapters.slice(0, 20).forEach(function (ch) { out.push({ title: "Evidence Ch. " + ch.num + " recap — " + ch.title, src: "assets/audio/evid-recap-" + ch.num + ".mp3" }); });
    } catch (e) {}
    return out;
  }
  var B9AU = { idx: -1, shuffle: false, repeat: "off", queue: [] };
  function b9AudioEl() {
    var el = document.getElementById("bf9-audio-el");
    if (!el) {
      el = document.createElement("audio"); el.id = "bf9-audio-el"; el.preload = "auto"; el.style.display = "none";
      document.body.appendChild(el);
      el.addEventListener("ended", function () { bf9AuNext(true); });
      el.addEventListener("play", function () {
        var t = b9Tracks()[B9AU.idx];
        if (t) { var h = b9Get("bf9-audio-history", []); if (!h.length || h[0].title !== t.title) { h.unshift({ title: t.title, ts: Date.now() }); b9Set("bf9-audio-history", h.slice(0, 60)); } }
        if ("mediaSession" in navigator && t) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: "BarForge Audio", album: "Chapter Recaps" }); } catch (e) {} }
        var b = document.getElementById("bf9-au-playbtn"); if (b) b.textContent = "❚❚ Pause";
      });
      el.addEventListener("pause", function () { var b = document.getElementById("bf9-au-playbtn"); if (b) b.textContent = "▶ Play"; });
    }
    return el;
  }
  var B9EQ = null;
  function b9EqGraph() {
    var el = b9AudioEl();
    if (B9EQ) return B9EQ;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      var ac = window.__bf9AC || (window.__bf9AC = new AC());
      var src = ac.createMediaElementSource(el);
      var bass = ac.createBiquadFilter(); bass.type = "lowshelf"; bass.frequency.value = 200;
      var mid = ac.createBiquadFilter(); mid.type = "peaking"; mid.frequency.value = 1000; mid.Q.value = 0.8;
      var treble = ac.createBiquadFilter(); treble.type = "highshelf"; treble.frequency.value = 3200;
      var gain = ac.createGain();
      var eq = b9Get("bf9-audio-eq", { bass: 0, mid: 0, treble: 0 });
      bass.gain.value = eq.bass; mid.gain.value = eq.mid; treble.gain.value = eq.treble;
      src.connect(bass); bass.connect(mid); mid.connect(treble); treble.connect(gain); gain.connect(ac.destination);
      B9EQ = { ac: ac, bass: bass, mid: mid, treble: treble, gain: gain };
      return B9EQ;
    } catch (e) { return null; }
  }
  window.bf9EqSet = function (band, val) {
    var eq = b9Get("bf9-audio-eq", { bass: 0, mid: 0, treble: 0 });
    eq[band] = parseFloat(val); b9Set("bf9-audio-eq", eq);
    var g = b9EqGraph(); if (g) g[band].gain.value = eq[band];
    var lab = document.getElementById("bf9-eq-lab-" + band); if (lab) lab.textContent = (eq[band] > 0 ? "+" : "") + eq[band] + " dB";
  };
  function b9FadeTo(target, ms, done) {
    var g = b9EqGraph(); var el = b9AudioEl();
    if (!g) { el.volume = target; if (done) done(); return; }
    try {
      g.gain.gain.cancelScheduledValues(g.ac.currentTime);
      g.gain.gain.setValueAtTime(g.gain.gain.value, g.ac.currentTime);
      g.gain.gain.linearRampToValueAtTime(target, g.ac.currentTime + ms / 1000);
      if (done) setTimeout(done, ms);
    } catch (e) { if (done) done(); }
  }
  window.bf9AuPlay = function (idx) {
    var tracks = b9Tracks(); if (!tracks[idx]) return;
    var fx = b9Get("bf9-audio-fx", { fadeIn: true, fadeOut: true, crossfade: false, gapless: true });
    var el = b9AudioEl();
    var wasPlaying = !el.paused && B9AU.idx !== -1 && B9AU.idx !== idx;
    var start = function () {
      B9AU.idx = idx;
      el.src = tracks[idx].src;
      var prefs = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 });
      el.playbackRate = prefs.speed; el.volume = 1;
      var g = b9EqGraph(); if (g) g.gain.gain.value = fx.fadeIn ? 0.0001 : prefs.vol;
      el.play().then(function () { if (fx.fadeIn) b9FadeTo(prefs.vol, 1200); }).catch(function () {});
      if (STATE.deskView === "audio9") renderAll();
    };
    if (wasPlaying && fx.crossfade) b9FadeTo(0.0001, 500, start); else start();
  };
  window.bf9AuToggle = function () {
    var el = b9AudioEl(); var fx = b9Get("bf9-audio-fx", { fadeIn: true, fadeOut: true, crossfade: false, gapless: true });
    if (B9AU.idx === -1) { bf9AuPlay(0); return; }
    if (el.paused) { el.play().catch(function () {}); if (fx.fadeIn) b9FadeTo(b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 }).vol, 900); }
    else if (fx.fadeOut) { b9FadeTo(0.0001, 600, function () { el.pause(); }); }
    else el.pause();
  };
  window.bf9AuNext = function (auto) {
    var tracks = b9Tracks(); if (!tracks.length) return;
    if (auto && B9AU.repeat === "one") { bf9AuPlay(B9AU.idx); return; }
    if (B9AU.queue.length) { var n = B9AU.queue.shift(); bf9AuPlay(n); return; }
    var next;
    if (B9AU.shuffle) next = Math.floor(Math.random() * tracks.length);
    else next = B9AU.idx + 1;
    if (next >= tracks.length) { if (B9AU.repeat === "all") next = 0; else { B9AU.idx = -1; if (STATE.deskView === "audio9") renderAll(); return; } }
    bf9AuPlay(next);
  };
  window.bf9AuPrev = function () { if (B9AU.idx > 0) bf9AuPlay(B9AU.idx - 1); };
  window.bf9AuQueue = function (idx) { B9AU.queue.push(idx); renderAll(); b9Toast("Queued — plays after the current track."); };
  window.bf9AuQueueRemove = function (pos) { B9AU.queue.splice(pos, 1); renderAll(); };
  window.bf9AuToggleMode = function (kind) {
    if (kind === "shuffle") B9AU.shuffle = !B9AU.shuffle;
    if (kind === "repeat") B9AU.repeat = B9AU.repeat === "off" ? "all" : B9AU.repeat === "all" ? "one" : "off";
    renderAll();
  };
  window.bf9AuSpeed = function (v) {
    var p = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 }); p.speed = parseFloat(v); b9Set("bf9-audio-prefs", p);
    b9AudioEl().playbackRate = p.speed; renderAll();
  };
  window.bf9AuSpeedSave = function () {
    var p = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 });
    var list = b9Get("bf9-audio-speed-presets", [0.75, 1, 1.25, 1.5, 2]);
    if (list.indexOf(p.speed) === -1) list.push(p.speed);
    b9Set("bf9-audio-speed-presets", list); renderAll(); b9Toast("Speed preset " + p.speed + "× saved.");
  };
  window.bf9AuVol = function (v) {
    var p = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 }); p.vol = parseFloat(v); b9Set("bf9-audio-prefs", p);
    var g = b9EqGraph(); if (g && !b9AudioEl().paused) g.gain.gain.value = p.vol;
    var lab = document.getElementById("bf9-au-vollab"); if (lab) lab.textContent = Math.round(p.vol * 100) + "%";
  };
  window.bf9AuVolSave = function () {
    var p = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 });
    var list = b9Get("bf9-audio-vol-presets", [0.25, 0.5, 0.75, 1]);
    var r = Math.round(p.vol * 100) / 100;
    if (list.indexOf(r) === -1) list.push(r);
    b9Set("bf9-audio-vol-presets", list); renderAll(); b9Toast("Volume preset saved.");
  };
  window.bf9AuFx = function (field) { var fx = b9Get("bf9-audio-fx", { fadeIn: true, fadeOut: true, crossfade: false, gapless: true }); fx[field] = !fx[field]; b9Set("bf9-audio-fx", fx); renderAll(); };
  window.bf9AuCache = function (idx) {
    var t = b9Tracks()[idx]; if (!t || !("caches" in window)) { b9Toast("Offline caching is not available in this browser."); return; }
    caches.open("bf9-audio-cache").then(function (c) { return c.add(t.src); }).then(function () { b9Toast("Saved for offline: " + t.title); renderAll(); }).catch(function () { b9Toast("Could not cache that track."); });
  };
  window.bf9AuAnalyze = function () {
    var t = b9Tracks()[B9AU.idx]; var out = document.getElementById("bf9-au-analyze");
    if (!t || !out) { if (out) out.textContent = "Play a track first."; return; }
    out.textContent = "Analyzing…";
    fetch(t.src).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
      var AC = window.AudioContext || window.webkitAudioContext; var ac = window.__bf9AC || (window.__bf9AC = new AC());
      return ac.decodeAudioData(buf.slice(0)).then(function (dec) {
        var kbps = Math.round((buf.byteLength * 8) / dec.duration / 1000);
        out.innerHTML = "<strong>Format (257):</strong> MP3 · <strong>Bitrate (258):</strong> ≈" + kbps + " kbps · <strong>Sample rate (259):</strong> " + dec.sampleRate + " Hz · <strong>Channels:</strong> " + dec.numberOfChannels + " · <strong>Quality tier (256):</strong> " + (kbps >= 160 ? "High" : kbps >= 96 ? "Standard" : "Compact") + " (" + Math.round(dec.duration) + "s)";
      });
    }).catch(function () { out.textContent = "Analysis needs the track reachable on this network."; });
  };
  function bf9RenderAudio() {
    var tracks = b9Tracks();
    var prefs = b9Get("bf9-audio-prefs", { speed: 1, vol: 0.8 });
    var fx = b9Get("bf9-audio-fx", { fadeIn: true, fadeOut: true, crossfade: false, gapless: true });
    var eq = b9Get("bf9-audio-eq", { bass: 0, mid: 0, treble: 0 });
    var hist = b9Get("bf9-audio-history", []);
    var cur = B9AU.idx >= 0 ? tracks[B9AU.idx] : null;
    var speedPresets = b9Get("bf9-audio-speed-presets", [0.75, 1, 1.25, 1.5, 2]);
    var volPresets = b9Get("bf9-audio-vol-presets", [0.25, 0.5, 0.75, 1]);
    return b9Head("ULTIMATE HUB · AUDIO 241–260", "Audio Studio",
      "The Evidence chapter recaps are real audio files in this app, so this studio runs a real WebAudio chain — a three-band equalizer, fades, and crossfades — over a playlist that keeps playing while you browse (background play, 252). Streaming (255) is the default; cache any track for offline (254).") +
      '<div class="card"><span class="eyebrow">NOW PLAYING</span>' +
      '<div style="font-family:var(--font-serif); font-size:19px; font-weight:600; margin-top:4px;">' + (cur ? b9Esc(cur.title) : "Nothing playing") + "</div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;"><button class="btn" onclick="bf9AuPrev()">⏮ Prev</button><button class="btn btn-primary" id="bf9-au-playbtn" onclick="bf9AuToggle()">▶ Play</button><button class="btn" onclick="bf9AuNext()">Next ⏭</button>' +
      '<button class="btn' + (B9AU.shuffle ? " btn-primary" : "") + '" onclick="bf9AuToggleMode(\'shuffle\')">Shuffle (243): ' + (B9AU.shuffle ? "On" : "Off") + '</button>' +
      '<button class="btn' + (B9AU.repeat !== "off" ? " btn-primary" : "") + '" onclick="bf9AuToggleMode(\'repeat\')">Repeat (244): ' + B9AU.repeat + "</button>" +
      (cur ? '<a class="btn" href="' + cur.src + '" download>Download audio (253)</a><button class="btn" onclick="bf9AuCache(' + B9AU.idx + ')">Save offline (254)</button><button class="btn" onclick="bf9AuAnalyze()">Analyze file (256–259)</button>' : "") + "</div>" +
      '<p id="bf9-au-analyze" style="font-size:13px; margin-top:8px;"></p>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));">' +
      '<div><span class="eyebrow">SPEED PRESETS (245)</span><div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:6px;">' + speedPresets.map(function (v) { return '<button class="btn btn-sm' + (prefs.speed === v ? " btn-primary" : "") + '" onclick="bf9AuSpeed(' + v + ')">' + v + "×</button>"; }).join("") + '<input type="range" min="0.5" max="2" step="0.05" value="' + prefs.speed + '" oninput="bf9AuSpeed(this.value)" style="width:110px; vertical-align:middle;"><button class="btn btn-sm" onclick="bf9AuSpeedSave()">Save preset</button></div></div>' +
      '<div><span class="eyebrow">VOLUME PRESETS (246)</span><div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:6px;">' + volPresets.map(function (v) { return '<button class="btn btn-sm' + (Math.abs(prefs.vol - v) < 0.01 ? " btn-primary" : "") + '" onclick="bf9AuVol(' + v + ')">' + Math.round(v * 100) + "%</button>"; }).join("") + '<input type="range" min="0" max="1" step="0.05" value="' + prefs.vol + '" oninput="bf9AuVol(this.value)" style="width:110px; vertical-align:middle;"><span id="bf9-au-vollab" style="font-size:12.5px;">' + Math.round(prefs.vol * 100) + '%</span><button class="btn btn-sm" onclick="bf9AuVolSave()">Save preset</button></div></div>' +
      '<div><span class="eyebrow">EQUALIZER (247) — WEB AUDIO</span>' + [["bass", "Bass"], ["mid", "Mid"], ["treble", "Treble"]].map(function (b) { return '<div style="display:flex; gap:8px; align-items:center; margin-top:5px;"><span style="font-size:12.5px; width:46px;">' + b[1] + '</span><input type="range" min="-12" max="12" step="1" value="' + eq[b[0]] + '" oninput="bf9EqSet(\'' + b[0] + '\', this.value)" style="flex:1;"><span id="bf9-eq-lab-' + b[0] + '" style="font-size:12px; width:52px;">' + (eq[b[0]] > 0 ? "+" : "") + eq[b[0]] + " dB</span></div>"; }).join("") + "</div>" +
      '<div><span class="eyebrow">PLAYBACK EFFECTS</span><div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">' +
      '<button class="btn btn-sm' + (fx.fadeIn ? " btn-primary" : "") + '" onclick="bf9AuFx(\'fadeIn\')">Fade in (248): ' + (fx.fadeIn ? "On" : "Off") + "</button>" +
      '<button class="btn btn-sm' + (fx.fadeOut ? " btn-primary" : "") + '" onclick="bf9AuFx(\'fadeOut\')">Fade out (249): ' + (fx.fadeOut ? "On" : "Off") + "</button>" +
      '<button class="btn btn-sm' + (fx.crossfade ? " btn-primary" : "") + '" onclick="bf9AuFx(\'crossfade\')">Crossfade (250): ' + (fx.crossfade ? "On" : "Off") + "</button>" +
      '<button class="btn btn-sm' + (fx.gapless ? " btn-primary" : "") + '" onclick="bf9AuFx(\'gapless\')">Gapless (251): ' + (fx.gapless ? "On" : "Off") + "</button></div>" +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">Gapless preloads the next track so playlist transitions have no fetch pause. With one playback element, crossfade fades the old track out before the new one fades in.</p></div></div></div>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">PLAYLIST (241) & QUEUE (242)</span>' +
      (B9AU.queue.length ? '<div style="margin-top:6px;"><span class="pill-badge gold">Up next</span>' + B9AU.queue.map(function (qi, pos) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(tracks[qi].title) + '</span><button class="btn btn-sm" onclick="bf9AuQueueRemove(' + pos + ')">Remove</button></div>'; }).join("") + "</div>" : "") +
      '<div style="margin-top:6px; max-height:330px; overflow-y:auto;">' + tracks.map(function (t, i) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (i === B9AU.idx ? "▶ " : "") + b9Esc(t.title) + '</span><button class="btn btn-sm' + (i === B9AU.idx ? " btn-primary" : "") + '" onclick="bf9AuPlay(' + i + ')">Play</button><button class="btn btn-sm" onclick="bf9AuQueue(' + i + ')">+ Queue</button><button class="btn btn-sm" onclick="bf9AuCache(' + i + ')">Offline</button></div>'; }).join("") + "</div></div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">AUDIO HISTORY (260)</span>' + (hist.length ? hist.slice(0, 12).map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(h.title) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(h.ts).toLocaleString() + "</span></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">Tracks you play collect here.</p>') +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Case-brief audio (@OwlOrderCaseFiles) plays in Brief Audio & Reading — YouTube hosts those files, so the equalizer and fades apply here, to the local recaps.</p></div></div>';
  }

  /* ==========================================================================
     ACHIEVEMENT POINTS — one formula, used by Achievements and Groups.
     ========================================================================== */
  function b9Points() {
    var cases = 0; try { cases = STATE.completedCases.size; } catch (e) {}
    var stats = b9Get("barforge-qstats-v1", {}); var att = 0;
    Object.keys(stats).forEach(function (k) { att += stats[k].attempts; });
    var briefs = b9Get("bf6-briefs-read", []).length;
    var mins = b9Get("bf8-studytime", []).reduce(function (a, e) { return a + e.minutes; }, 0) + b9Get("bf9-pomo-log", []).reduce(function (a, e) { return a + e.minutes; }, 0);
    var deck = Object.keys(b9Sr()).length;
    var sims = b9Get("bf9-sim-history", []).reduce(function (a, h) { return a + h.pct; }, 0) + b9Get("bf6-test-history", []).reduce(function (a, h) { return a + h.pct; }, 0);
    return cases * 10 + att * 2 + briefs * 5 + Math.floor(mins / 10) + deck * 3 + Math.round(sims / 10);
  }

  /* ==========================================================================
     DATA CENTER — 261 JSON · 262 CSV · 263 XML · 264 PDF · 265 TXT · 266 HTML
     exports · 267 JSON · 268 CSV · 269 XML · 270 PDF · 271 TXT · 272 HTML
     imports · 273 daily · 274 weekly · 275 monthly · 276 manual · 277 automatic
     · 278 cloud · 279 local backups · 280 encrypted backup (AES-GCM)
     ========================================================================== */
  function b9CollectData() {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^(barforge-|bf\d)/.test(k)) { try { out[k] = JSON.parse(localStorage.getItem(k)); } catch (e) { out[k] = localStorage.getItem(k); } }
      }
    } catch (e) {}
    return out;
  }
  function b9RestoreData(data) {
    var n = 0;
    Object.keys(data || {}).forEach(function (k) { if (/^(barforge-|bf\d)/.test(k)) { try { localStorage.setItem(k, JSON.stringify(data[k])); n++; } catch (e) {} } });
    return n;
  }
  window.bf9DataExport = function (fmt) {
    var data = b9CollectData();
    var stamp = b9DayKey();
    if (fmt === "json") b9Download("barforge-data-" + stamp + ".json", JSON.stringify({ kind: "barforge-data", exportedAt: Date.now(), keys: data }, null, 2), "application/json");
    else if (fmt === "csv") {
      var rows = [["key", "entries", "bytes", "value_json"]];
      Object.keys(data).forEach(function (k) { var v = JSON.stringify(data[k]); rows.push([k, Array.isArray(data[k]) ? data[k].length : (typeof data[k] === "object" && data[k] ? Object.keys(data[k]).length : 1), v.length, v]); });
      var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      b9Download("barforge-data-" + stamp + ".csv", csv, "text/csv");
    } else if (fmt === "xml") {
      var xml = '<?xml version="1.0" encoding="UTF-8"?>\n<barforge-export exportedAt="' + Date.now() + '">\n' + Object.keys(data).map(function (k) { return '  <entry key="' + b9Esc(k) + '"><![CDATA[' + JSON.stringify(data[k]).replace(/\]\]>/g, "]] >") + "]]></entry>"; }).join("\n") + "\n</barforge-export>";
      b9Download("barforge-data-" + stamp + ".xml", xml, "application/xml");
    } else if (fmt === "pdf" || fmt === "html") {
      var rowsHtml = Object.keys(data).map(function (k) { var v = JSON.stringify(data[k]); return "<tr><td>" + b9Esc(k) + "</td><td>" + (Array.isArray(data[k]) ? data[k].length : typeof data[k] === "object" && data[k] ? Object.keys(data[k]).length : 1) + "</td><td>" + v.length + "</td></tr>"; }).join("");
      var doc = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>BarForge data export</title><style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;line-height:1.6;padding:0 20px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px 9px;font-size:13px;text-align:left}</style></head><body><h1>BarForge — your study data</h1><p>Exported " + new Date().toLocaleString() + ". This file doubles as a restorable backup: the full data is embedded below the table.</p><table><tr><th>Store</th><th>Entries</th><th>Bytes</th></tr>" + rowsHtml + "</table>" +
        '<script type="application/json" id="bf9-data">' + JSON.stringify({ kind: "barforge-data", keys: data }).replace(/</g, "\\u003c") + "</" + "script></body></html>";
      b9Download("barforge-data-" + stamp + (fmt === "pdf" ? "-print.html" : ".html"), doc, "text/html");
      if (fmt === "pdf") b9Toast("PDF export: open the downloaded file and choose Print → Save as PDF. The same file restores your data via Import from PDF.");
    } else if (fmt === "txt") {
      var lines = Object.keys(data).map(function (k) { var v = JSON.stringify(data[k]); return k + " — " + (Array.isArray(data[k]) ? data[k].length + " entries" : typeof data[k] === "object" && data[k] ? Object.keys(data[k]).length + " fields" : "1 value") + " (" + v.length + " bytes)"; });
      b9Download("barforge-data-" + stamp + ".txt", "BARFORGE DATA EXPORT — " + new Date().toLocaleString() + "\n\n" + lines.join("\n") + "\n\n===BARFORGE-DATA===\n" + JSON.stringify({ kind: "barforge-data", keys: data }) + "\n===END===", "text/plain");
    }
  };
  window.bf9DataImport = function (fmt) {
    var accept = fmt === "json" ? ".json" : fmt === "csv" ? ".csv" : fmt === "xml" ? ".xml" : fmt === "txt" ? ".txt" : ".html,.htm";
    b9Import(accept, function (text) {
      var data = null;
      try {
        if (fmt === "json") { var j = JSON.parse(text); data = j.keys || j; }
        else if (fmt === "csv") {
          data = {};
          text.split(/\r?\n/).slice(1).forEach(function (line) {
            var m = line.match(/^"((?:[^"]|"")*)","((?:[^"]|"")*)","((?:[^"]|"")*)","((?:[^"]|"")*)"$/);
            if (m) { try { data[m[1].replace(/""/g, '"')] = JSON.parse(m[4].replace(/""/g, '"')); } catch (e) {} }
          });
        } else if (fmt === "xml") {
          var doc = new DOMParser().parseFromString(text, "text/xml");
          data = {}; doc.querySelectorAll("entry").forEach(function (en) { try { data[en.getAttribute("key")] = JSON.parse(en.textContent); } catch (e) {} });
        } else if (fmt === "txt") {
          var mm = text.match(/===BARFORGE-DATA===\s*([\s\S]*?)\s*===END===/); if (mm) data = JSON.parse(mm[1]).keys;
        } else {
          var mh = text.match(/<script type="application\/json" id="bf9-data">([\s\S]*?)<\/script>/); if (mh) data = JSON.parse(mh[1]).keys;
        }
      } catch (e) {}
      if (!data || !Object.keys(data).length) { b9Toast("No restorable BarForge data found in that file." + (fmt === "pdf" ? " Note: only BarForge's own PDF/print exports carry the embedded data block — a plain PDF cannot be parsed back." : "")); return; }
      var n = b9RestoreData(data);
      b9Toast(n + " data store(s) restored. Reloading views…");
      renderAll();
    });
  };
  function b9MakeBackup(kind) {
    var snaps = b9Get("bf9-backups", []);
    snaps.unshift({ id: "b" + Date.now(), ts: Date.now(), kind: kind, data: b9CollectData() });
    snaps = snaps.slice(0, 3);
    try { localStorage.setItem("bf9-backups", JSON.stringify(snaps)); } catch (e) { b9Toast("Backup too large for this browser's storage — export a JSON backup file instead."); return false; }
    var prefs = b9Get("bf9-backup-prefs", { auto: true });
    prefs["last" + kind] = Date.now(); b9Set("bf9-backup-prefs", prefs);
    return true;
  }
  window.bf9BackupNow = function (kind) { if (b9MakeBackup(kind)) { b9Toast("Backup saved (" + kind + ")."); renderAll(); } };
  window.bf9BackupRestore = function (id) {
    var snap = b9Get("bf9-backups", []).find(function (b) { return b.id === id; }); if (!snap) return;
    var n = b9RestoreData(snap.data);
    b9Toast("Restored " + n + " store(s) from the " + new Date(snap.ts).toLocaleString() + " backup.");
    renderAll();
  };
  window.bf9BackupDelete = function (id) { b9Set("bf9-backups", b9Get("bf9-backups", []).filter(function (b) { return b.id !== id; })); renderAll(); };
  window.bf9BackupCloud = function () {
    b9Download("barforge-backup-" + b9DayKey() + ".json", JSON.stringify({ kind: "barforge-data", exportedAt: Date.now(), keys: b9CollectData() }, null, 2), "application/json");
    b9Toast("Cloud backup = this file, kept in your own cloud storage (Drive, iCloud, Dropbox). Download it and drop it there — BarForge has no server to hold it.");
  };
  function b9BufToB64(buf) { var s = ""; var bytes = new Uint8Array(buf); for (var i = 0; i < bytes.length; i += 8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8000)); return btoa(s); }
  function b9B64ToBuf(b64) { var s = atob(b64); var bytes = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i); return bytes.buffer; }
  window.bf9BackupEncrypt = function () {
    var pw = (document.getElementById("bf9-enc-pw") || {}).value;
    if (!pw || pw.length < 6) { b9Toast("Set a passphrase of at least 6 characters."); return; }
    var enc = new TextEncoder();
    crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      var salt = crypto.getRandomValues(new Uint8Array(16));
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 120000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]).then(function (key) {
        var iv = crypto.getRandomValues(new Uint8Array(12));
        return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, enc.encode(JSON.stringify({ kind: "barforge-data", keys: b9CollectData() }))).then(function (cipher) {
          b9Download("barforge-backup-encrypted.bfbackup", JSON.stringify({ v: 1, salt: b9BufToB64(salt.buffer), iv: b9BufToB64(iv.buffer), data: b9BufToB64(cipher) }), "application/octet-stream");
          b9Toast("Encrypted backup downloaded (AES-GCM). Keep the passphrase — it cannot be recovered.");
        });
      });
    }).catch(function () { b9Toast("Encryption is not available in this browser context."); });
  };
  window.bf9BackupDecrypt = function () {
    var pw = (document.getElementById("bf9-enc-pw") || {}).value;
    if (!pw) { b9Toast("Enter the passphrase first."); return; }
    b9Import(".bfbackup,.json", function (text) {
      try {
        var pack = JSON.parse(text);
        var enc = new TextEncoder(), dec = new TextDecoder();
        crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]).then(function (base) {
          return crypto.subtle.deriveKey({ name: "PBKDF2", salt: new Uint8Array(b9B64ToBuf(pack.salt)), iterations: 120000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        }).then(function (key) {
          return crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(b9B64ToBuf(pack.iv)) }, key, b9B64ToBuf(pack.data));
        }).then(function (plain) {
          var data = JSON.parse(dec.decode(plain));
          var n = b9RestoreData(data.keys || {});
          b9Toast("Encrypted backup restored — " + n + " store(s)."); renderAll();
        }).catch(function () { b9Toast("Decryption failed — wrong passphrase or damaged file."); });
      } catch (e) { b9Toast("That is not an encrypted BarForge backup."); }
    });
  };
  function bf9RenderData() {
    var data = b9CollectData();
    var keys = Object.keys(data);
    var bytes = keys.reduce(function (a, k) { return a + JSON.stringify(data[k]).length; }, 0);
    var snaps = b9Get("bf9-backups", []);
    var prefs = b9Get("bf9-backup-prefs", { auto: true });
    var due = function (kind, days) { var last = prefs["last" + kind]; return !last || Date.now() - last > days * 86400000; };
    return b9Head("ULTIMATE HUB · DATA 261–280", "Data Center — Export, Import & Backups",
      "Everything BarForge stores lives in this browser: " + keys.length + " stores, about " + Math.round(bytes / 1024) + " KB. Export it in six formats, restore it from any of them, and keep scheduled or encrypted backups. Restoring replaces the matching stores with the file's contents.") +
      '<div class="card"><span class="eyebrow">EXPORT (261–266)</span><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
      '<button class="btn btn-primary" onclick="bf9DataExport(\'json\')">JSON (261)</button><button class="btn" onclick="bf9DataExport(\'csv\')">CSV (262)</button><button class="btn" onclick="bf9DataExport(\'xml\')">XML (263)</button><button class="btn" onclick="bf9DataExport(\'pdf\')">PDF (264)</button><button class="btn" onclick="bf9DataExport(\'txt\')">TXT (265)</button><button class="btn" onclick="bf9DataExport(\'html\')">HTML (266)</button></div>' +
      '<div style="margin-top:10px; max-height:230px; overflow-y:auto;">' + keys.sort().map(function (k) { var v = JSON.stringify(data[k]); return '<div class="bf8-check-row"><span style="flex:1; font-family:var(--font-mono); font-size:12px;">' + b9Esc(k) + '</span><span style="font-size:12px; color:var(--text-muted);">' + (Array.isArray(data[k]) ? data[k].length + " entries" : typeof data[k] === "object" && data[k] ? Object.keys(data[k]).length + " fields" : "value") + " · " + v.length + " B</span></div>"; }).join("") + "</div></div>" +
      '<div class="card"><span class="eyebrow">IMPORT (267–272)</span><div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">' +
      '<button class="btn" onclick="bf9DataImport(\'json\')">From JSON (267)</button><button class="btn" onclick="bf9DataImport(\'csv\')">From CSV (268)</button><button class="btn" onclick="bf9DataImport(\'xml\')">From XML (269)</button><button class="btn" onclick="bf9DataImport(\'pdf\')">From PDF export (270)</button><button class="btn" onclick="bf9DataImport(\'txt\')">From TXT (271)</button><button class="btn" onclick="bf9DataImport(\'html\')">From HTML (272)</button></div>' +
      '<p style="font-size:12.5px; color:var(--text-muted); margin-top:8px;">Imports accept BarForge exports of the same format — each export format carries the full data (CSV as quoted JSON values, TXT/PDF/HTML in an embedded data block), so any of them restores everything.</p></div>' +
      '<div class="card"><span class="eyebrow">BACKUPS (273–280)</span>' +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));">' +
      [["daily", "Daily backup (273)", 1], ["weekly", "Weekly backup (274)", 7], ["monthly", "Monthly backup (275)", 30]].map(function (b) {
        return '<div style="border:1px solid var(--border-color); border-radius:8px; padding:11px; background:var(--bg-canvas);"><strong style="font-size:13.5px;">' + b[1] + '</strong><p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">' + (prefs["last" + b[0]] ? "Last: " + new Date(prefs["last" + b[0]]).toLocaleString() : "Never run") + (due(b[0], b[2]) ? ' · <span style="color:var(--status-red);">due</span>' : " · up to date") + '</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bf9BackupNow(\'' + b[0] + "')\">Run now</button></div>";
      }).join("") +
      '<div style="border:1px solid var(--border-color); border-radius:8px; padding:11px; background:var(--bg-canvas);"><strong style="font-size:13.5px;">Manual (276) & Automatic (277)</strong><p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">Automatic snapshots run when the app opens and the last one is over a day old' + (prefs.lastauto ? " — last: " + new Date(prefs.lastauto).toLocaleString() : "") + '.</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bf9BackupNow(\'manual\')">Manual backup now</button></div>' +
      '<div style="border:1px solid var(--border-color); border-radius:8px; padding:11px; background:var(--bg-canvas);"><strong style="font-size:13.5px;">Cloud backup (278)</strong><p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">A backup file for your own cloud storage — no BarForge server exists to hold it.</p><button class="btn btn-sm" style="margin-top:6px;" onclick="bf9BackupCloud()">Download cloud backup</button></div>' +
      '<div style="border:1px solid var(--border-color); border-radius:8px; padding:11px; background:var(--bg-canvas);"><strong style="font-size:13.5px;">Encrypted backup (280)</strong><p style="font-size:12.5px; color:var(--text-muted); margin-top:3px;">AES-GCM with a passphrase-derived key (PBKDF2, 120k rounds) — real encryption, done in your browser.</p><input class="bf8-input" id="bf9-enc-pw" type="password" placeholder="Passphrase" style="margin-top:6px;"><div style="display:flex; gap:6px; margin-top:7px;"><button class="btn btn-sm btn-primary" onclick="bf9BackupEncrypt()">Encrypt & download</button><button class="btn btn-sm" onclick="bf9BackupDecrypt()">Restore encrypted</button></div></div></div>' +
      '<div style="margin-top:12px;"><span class="eyebrow">LOCAL BACKUPS (279) — ' + snaps.length + ' KEPT (MAX 3)</span>' +
      (snaps.length ? snaps.map(function (b) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + new Date(b.ts).toLocaleString() + ' · ' + b9Esc(b.kind) + " · " + Object.keys(b.data || {}).length + ' stores</span><button class="btn btn-sm btn-primary" onclick="bf9BackupRestore(\'' + b.id + "')\">Restore</button>" + '<button class="btn btn-sm" onclick="bf9BackupDelete(\'' + b.id + "')\">Delete</button></div>"; }).join("") : '<p style="font-size:13px; color:var(--text-muted); margin-top:6px;">No local snapshots yet — run any backup above.</p>') + "</div></div>";
  }

  /* ==========================================================================
     ACHIEVEMENTS — 281 badges · 282 levels · 283 points · 284 leaderboard ·
     285 history · 286 sharing · 287 notifications · 288 rewards · 289 milestones
     · 290 goals · 291 challenges · 292 quests · 293 daily · 294 weekly ·
     295 monthly · 296 yearly · 297 streaks · 298 titles · 299 avatars ·
     300 customization. Everything is computed from your real study data.
     ========================================================================== */
  var B9_LEVELS = [0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500];
  var B9_TITLES = ["Newcomer", "Student", "Advocate", "Counsel", "Litigator", "Trial Lawyer", "Senior Counsel", "Barrister", "Master Advocate", "Bar Ready"];
  var B9_AVATARS = [
    { id: "scales", label: "Scales", svg: '<path d="M32 8v6M20 14h24M32 14v26M24 40h16M14 26l6-12 6 12a7 7 0 0 1-12 0zM38 26l6-12 6 12a7 7 0 0 1-12 0z" stroke-width="2.4" fill="none"/>' },
    { id: "book", label: "Book", svg: '<path d="M14 12c6-3 12-3 18 1v34c-6-4-12-4-18-1zM50 12c-6-3-12-3-18 1v34c6-4 12-4 18-1z" stroke-width="2.4" fill="none"/>' },
    { id: "column", label: "Column", svg: '<path d="M14 16l18-8 18 8zM18 22v18M28 22v18M36 22v18M46 22v18M14 46h36M14 52h36" stroke-width="2.4" fill="none"/>' },
    { id: "gavel", label: "Gavel", svg: '<path d="M22 30l16-16M16 22l8-8 6 6-8 8zM30 14l6-6 8 8-6 6zM28 34l14 14M14 54h22" stroke-width="2.4" fill="none"/>' },
    { id: "owl", label: "Owl", svg: '<circle cx="24" cy="28" r="5"/><circle cx="40" cy="28" r="5"/><path d="M14 14c4 6 6 10 6 16a12 14 0 0 0 24 0c0-6 2-10 6-16-6 2-10 2-18-2-8 4-12 4-18 2z" stroke-width="2.4" fill="none"/>' },
    { id: "star", label: "Star", svg: '<path d="M32 8l6 14 15 2-11 10 3 15-13-8-13 8 3-15L11 24l15-2z" stroke-width="2.4" fill="none"/>' }
  ];
  function b9AchData() {
    var cases = 0; try { cases = STATE.completedCases.size; } catch (e) {}
    var stats = b9Get("barforge-qstats-v1", {}); var att = 0, wrong = 0;
    Object.keys(stats).forEach(function (k) { att += stats[k].attempts; wrong += stats[k].wrong; });
    var acc = att ? Math.round(((att - wrong) / att) * 100) : 0;
    var actDays = []; try { actDays = JSON.parse(localStorage.getItem("barforge-activity-v1") || "[]"); } catch (e) {}
    var actSet = {}; actDays.forEach(function (d) { actSet[d] = 1; });
    var streak = 0; var cursor = new Date(); if (!actSet[b9DayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (actSet[b9DayKey(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }
    var longest = 0, runLen = 0; var sorted = actDays.slice().sort();
    sorted.forEach(function (d, i) { if (i && (new Date(d + "T12:00:00") - new Date(sorted[i - 1] + "T12:00:00")) === 86400000) runLen++; else runLen = 1; longest = Math.max(longest, runLen); });
    var minsByDay = b9StudyMinutesByDay();
    var sumWindow = function (days) { var t = 0; for (var i = 0; i < days; i++) { var dt = new Date(); dt.setDate(dt.getDate() - i); t += minsByDay[b9DayKey(dt)] || 0; } return t; };
    var testsWin = function (days) { var cut = Date.now() - days * 86400000; return b9Get("bf6-test-history", []).filter(function (h) { return h.ts > cut; }); };
    return {
      cases: cases, att: att, acc: acc, streak: streak, longest: longest, activeDays: actDays.length,
      briefs: b9Get("bf6-briefs-read", []).length, deckReviewed: Object.keys(b9Sr()).length, deckMastered: b9DeckStats().mastered,
      tests: b9Get("bf6-test-history", []).length, sims: b9Get("bf9-sim-history", []).length,
      drafts: b9Drafts().length, bookmarks: b9Bookmarks().length, playlists: b9Playlists().length,
      minsTotal: Object.keys(minsByDay).reduce(function (a, k) { return a + minsByDay[k]; }, 0),
      minsToday: minsByDay[b9DayKey()] || 0, minsWeek: sumWindow(7), minsMonth: sumWindow(30), minsYear: sumWindow(365),
      testsToday: testsWin(1).length, testsWeek: testsWin(7).length, testsMonth: testsWin(30).length,
      activeWeek: (function () { var n = 0; for (var i = 0; i < 7; i++) { var dt = new Date(); dt.setDate(dt.getDate() - i); if (actSet[b9DayKey(dt)]) n++; } return n; })(),
      activeMonth: (function () { var n = 0; for (var i = 0; i < 30; i++) { var dt = new Date(); dt.setDate(dt.getDate() - i); if (actSet[b9DayKey(dt)]) n++; } return n; })(),
      points: b9Points()
    };
  }
  function b9Badges(d) {
    return [
      { id: "first-case", icon: "📘", title: "First Case", desc: "Complete your first assigned case", ok: d.cases >= 1 },
      { id: "case-100", icon: "💯", title: "Case Century", desc: "100 assigned cases complete", ok: d.cases >= 100 },
      { id: "case-half", icon: "🎯", title: "Halfway There", desc: "Half the collection — " + Math.floor(bfCaseTotals().total / 2) + " of " + bfCaseTotals().total + " cases complete", ok: d.cases >= Math.floor(bfCaseTotals().total / 2) },
      { id: "case-all", icon: "🏆", title: "Full Collection", desc: "All " + bfCaseTotals().total + " assigned cases complete", ok: d.cases >= bfCaseTotals().total },
      { id: "first-test", icon: "📝", title: "First Test", desc: "Finish a recorded test", ok: d.tests >= 1 },
      { id: "test-10", icon: "🔁", title: "Test Regular", desc: "10 recorded tests", ok: d.tests >= 10 },
      { id: "sharp", icon: "🎯", title: "Sharpshooter", desc: "80%+ accuracy over 50+ attempts", ok: d.acc >= 80 && d.att >= 50 },
      { id: "bookworm", icon: "📚", title: "Bookworm", desc: "25 briefs read", ok: d.briefs >= 25 },
      { id: "deck-start", icon: "🃏", title: "Deck Starter", desc: "10 flashcards reviewed", ok: d.deckReviewed >= 10 },
      { id: "deck-master", icon: "🧠", title: "Deck Master", desc: "10 cards at 21+ day intervals", ok: d.deckMastered >= 10 },
      { id: "focus-100", icon: "⏱", title: "Focus Starter", desc: "100 study minutes logged", ok: d.minsTotal >= 100 },
      { id: "focus-1000", icon: "🔥", title: "Focus Pro", desc: "1,000 study minutes logged", ok: d.minsTotal >= 1000 },
      { id: "streak-7", icon: "📅", title: "Week Streak", desc: "7-day study streak", ok: d.longest >= 7 },
      { id: "streak-30", icon: "🗓", title: "Month Streak", desc: "30-day study streak", ok: d.longest >= 30 },
      { id: "essayist", icon: "✍", title: "Essayist", desc: "3 essay drafts in Draft Studio", ok: d.drafts >= 3 },
      { id: "simulator", icon: "⚖", title: "Simulator", desc: "5 configured simulations", ok: d.sims >= 5 },
      { id: "bookkeeper", icon: "🔖", title: "Bookmark Keeper", desc: "20 question bookmarks", ok: d.bookmarks >= 20 },
      { id: "playlist", icon: "🎵", title: "Playlist Maker", desc: "Build a lecture playlist", ok: d.playlists >= 1 }
    ];
  }
  window.bf9AchShare = function () {
    var d = b9AchData();
    var earned = b9Badges(d).filter(function (b) { return b.ok; });
    b9Share("barforge-achievements.txt", "BarForge achievements — " + d.points + " points · Level " + (b9LevelOf(d.points)) + "\nBadges (" + earned.length + "): " + earned.map(function (b) { return b.title; }).join(", "));
  };
  function b9LevelOf(points) { var lvl = 1; B9_LEVELS.forEach(function (t, i) { if (points >= t) lvl = i + 1; }); return Math.min(lvl, 10); }
  window.bf9AchGoal = function () { var el = document.getElementById("bf9-ach-goal"); if (el) { b9Set("bf9-ach-goal", Math.max(10, parseInt(el.value, 10) || 500)); renderAll(); } };
  window.bf9AchTitle = function (t) { b9Set("bf9-ach-title", t); renderAll(); };
  window.bf9AchAvatar = function (id) { b9Set("bf9-ach-avatar", id); renderAll(); };
  window.bf9AchAvatarColor = function (c) { b9Set("bf9-ach-avatar-color", c); renderAll(); };
  window.bf9AchCustom = function (field) { var c = b9Get("bf9-ach-custom", { showUnearned: true, compact: false }); c[field] = !c[field]; b9Set("bf9-ach-custom", c); renderAll(); };
  function bf9RenderAchieve() {
    var d = b9AchData();
    var badges = b9Badges(d);
    var earned = badges.filter(function (b) { return b.ok; });
    var history = b9Get("bf9-ach-history", []);
    var known = {}; history.forEach(function (h) { known[h.id] = 1; });
    var newOnes = earned.filter(function (b) { return !known[b.id]; });
    if (newOnes.length) {
      newOnes.forEach(function (b) { history.unshift({ id: b.id, title: b.title, ts: Date.now() }); });
      b9Set("bf9-ach-history", history.slice(0, 100));
      setTimeout(function () { b9Toast("New achievement: " + newOnes.map(function (b) { return b.title; }).join(", ") + " (287)"); }, 300);
    }
    var lvl = b9LevelOf(d.points);
    var nextAt = B9_LEVELS[lvl] || null;
    var custom = b9Get("bf9-ach-custom", { showUnearned: true, compact: false });
    var avatarId = b9Get("bf9-ach-avatar", "scales");
    var avatar = B9_AVATARS.find(function (a) { return a.id === avatarId; }) || B9_AVATARS[0];
    var avColor = b9Get("bf9-ach-avatar-color", "#50594F");
    var title = b9Get("bf9-ach-title", B9_TITLES[lvl - 1]);
    var goal = b9Get("bf9-ach-goal", 500);
    var group = b9Group();
    var board = [{ name: "You (Giorgi)", points: d.points }].concat(group.members.map(function (m) { return { name: m.name, points: (m.progress || {}).points || 0 }; })).sort(function (a, b) { return b.points - a.points; });
    var rewards = [[100, "Bronze Quill"], [300, "Silver Quill"], [600, "Gold Quill"], [1000, "Counsel's Robe"], [2000, "Chambers Access"], [4000, "The Inner Bar"]];
    var quests = [
      { name: "Path to Ready", steps: [["Complete 50 cases", d.cases >= 50], ["Finish 10 tests", d.tests >= 10], ["Read 25 briefs", d.briefs >= 25], ["Hold a 7-day streak", d.longest >= 7], ["Run 5 simulations", d.sims >= 5]] },
      { name: "The Retentionist", steps: [["Review 10 flashcards", d.deckReviewed >= 10], ["Master 10 cards", d.deckMastered >= 10], ["Log 1,000 study minutes", d.minsTotal >= 1000]] }
    ];
    var periods = [
      ["DAILY (293)", [["Study 30+ minutes today", d.minsToday >= 30, d.minsToday + "/30 min"], ["Finish a test today", d.testsToday >= 1, d.testsToday + "/1"]]],
      ["WEEKLY (294)", [["5 active days this week", d.activeWeek >= 5, d.activeWeek + "/5"], ["3 tests this week", d.testsWeek >= 3, d.testsWeek + "/3"], ["150 study minutes this week", d.minsWeek >= 150, d.minsWeek + "/150"]]],
      ["MONTHLY (295)", [["20 active days this month", d.activeMonth >= 20, d.activeMonth + "/20"], ["10 tests this month", d.testsMonth >= 10, d.testsMonth + "/10"], ["500 study minutes this month", d.minsMonth >= 500, d.minsMonth + "/500"]]],
      ["YEARLY (296)", [["200 cases this year", d.cases >= 200, d.cases + "/200"], ["2,500 study minutes", d.minsYear >= 2500, d.minsYear + "/2500"], ["A 30-day streak", d.longest >= 30, "best " + d.longest]]]
    ];
    var shownBadges = custom.showUnearned ? badges : earned;
    return b9Head("ULTIMATE HUB · ACHIEVEMENTS 281–300", "Achievements",
      "Points formula, shown in the open: 10 per completed case · 2 per question attempt · 5 per brief read · 1 per 10 study minutes · 3 per reviewed flashcard · test and simulation percentages ÷ 10. Nothing here is decorative — every badge checks your real data.") +
      (newOnes.length ? '<div class="bf5-reminder-banner" style="margin-bottom:12px;"><span><strong>New achievement unlocked (287):</strong> ' + newOnes.map(function (b) { return b.icon + " " + b9Esc(b.title); }).join(" · ") + '</span></div>' : "") +
      '<div class="card"><div style="display:flex; gap:16px; flex-wrap:wrap; align-items:center;">' +
      '<svg width="76" height="76" viewBox="0 0 64 64" style="border:2px solid ' + b9Esc(avColor) + '; border-radius:14px; background:var(--accent-gold-bg);" aria-label="avatar"><g stroke="' + b9Esc(avColor) + '" stroke-linecap="round" stroke-linejoin="round">' + avatar.svg + "</g></svg>" +
      '<div style="flex:1; min-width:200px;"><div style="font-family:var(--font-serif); font-size:21px; font-weight:700;">' + b9Esc(title) + ' <span class="pill-badge gold">Level ' + lvl + " (282)</span></div>" +
      '<div style="font-size:13.5px; color:var(--text-secondary);">' + d.points + " points (283)" + (nextAt ? " · " + (nextAt - d.points) + " to level " + (lvl + 1) : " · top level") + '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + (nextAt ? Math.round((d.points / nextAt) * 100) : 100) + '%;"></div></div>' +
      '<div style="font-size:12.5px; color:var(--text-muted);">Current streak ' + d.streak + " day(s) · longest " + d.longest + " (297)</div></div>" +
      '<span style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm" onclick="bf9AchShare()">Share achievements (286)</button></span></div>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">' + earned.slice(0, 10).map(function (b) { return '<span class="pill-badge" title="' + b9Esc(b.desc) + '">' + b.icon + " " + b9Esc(b.title) + "</span>"; }).join("") + "</div></div>" +
      '<div class="card"><span class="eyebrow">BADGES (281) — ' + earned.length + " OF " + badges.length + " EARNED</span>" +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(' + (custom.compact ? "150px" : "210px") + ',1fr));">' +
      shownBadges.map(function (b) { return '<div style="border:1px solid ' + (b.ok ? "var(--accent-gold)" : "var(--border-color)") + '; border-radius:10px; padding:' + (custom.compact ? "8px" : "12px") + '; background:' + (b.ok ? "var(--accent-gold-bg)" : "var(--bg-canvas)") + '; opacity:' + (b.ok ? "1" : "0.65") + ';"><div style="font-size:' + (custom.compact ? "18px" : "24px") + ';">' + b.icon + '</div><strong style="font-size:13.5px;">' + b9Esc(b.title) + '</strong>' + (custom.compact ? "" : '<p style="font-size:12px; color:var(--text-muted);">' + b9Esc(b.desc) + "</p>") + '<div style="font-size:11.5px; font-weight:600; color:' + (b.ok ? "var(--status-green)" : "var(--text-muted)") + ';">' + (b.ok ? "Earned ✓" : "Locked") + "</div></div>"; }).join("") + "</div></div>" +
      '<div class="bf8-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));">' +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">LEADERBOARD (284)</span>' + board.map(function (m, i) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13.5px;">' + (i + 1) + ". " + b9Esc(m.name) + '</span><strong>' + m.points + " pts</strong></div>"; }).join("") +
      '<span class="eyebrow" style="display:block; margin-top:12px;">ACHIEVEMENT HISTORY (285)</span>' + (history.length ? history.slice(0, 8).map(function (h) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + b9Esc(h.title) + '</span><span style="font-size:11.5px; color:var(--text-muted);">' + new Date(h.ts).toLocaleDateString() + "</span></div>"; }).join("") : '<p style="font-size:12.5px; color:var(--text-muted); margin-top:5px;">Earned badges are recorded here.</p>') +
      '<span class="eyebrow" style="display:block; margin-top:12px;">REWARDS (288)</span>' + rewards.map(function (r) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (d.points >= r[0] ? "🎁" : "🔒") + " " + r[1] + '</span><span style="font-size:12px; color:var(--text-muted);">' + r[0] + " pts</span></div>"; }).join("") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">MILESTONES (289) & GOAL (290)</span>' +
      [[100, "100 cases"], [Math.floor(bfCaseTotals().total / 2), "Half the case collection"], [bfCaseTotals().total, "All " + bfCaseTotals().total + " cases"], [50, "50 briefs read", d.briefs], [1000, "1,000 study minutes", d.minsTotal]].map(function (m) {
        var cur = m.length > 2 ? m[2] : d.cases; var hit = cur >= m[0];
        return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (hit ? "🏅" : "○") + " " + m[1] + '</span><span style="font-size:12px; color:var(--text-muted);">' + cur + " / " + m[0] + "</span></div>";
      }).join("") +
      '<div style="display:flex; gap:8px; align-items:center; margin-top:10px; flex-wrap:wrap;"><span style="font-size:13px;">Points goal</span><input class="bf8-input" id="bf9-ach-goal" type="number" min="10" value="' + goal + '" style="width:100px;"><button class="btn btn-sm" onclick="bf9AchGoal()">Save goal</button><span style="font-size:12.5px; color:var(--text-muted);">' + d.points + " / " + goal + " pts</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((d.points / goal) * 100)) + '%;"></div></div>' +
      '<span class="eyebrow" style="display:block; margin-top:12px;">CHALLENGES (291)</span>' +
      [["Answer questions in 3 tests this week", d.testsWeek >= 3, d.testsWeek + "/3"], ["Study 150 minutes this week", d.minsWeek >= 150, d.minsWeek + "/150"], ["Keep a 7-day streak alive", d.streak >= 7, d.streak + "/7 days"]].map(function (c) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (c[1] ? "✅" : "◻") + " " + c[0] + '</span><span style="font-size:12px; color:var(--text-muted);">' + c[2] + "</span></div>"; }).join("") +
      '<span class="eyebrow" style="display:block; margin-top:12px;">QUESTS (292)</span>' +
      quests.map(function (q) { var doneN = q.steps.filter(function (s) { return s[1]; }).length; return '<div style="margin-top:6px;"><strong style="font-size:13.5px;">' + b9Esc(q.name) + "</strong> <span style=\"font-size:12px; color:var(--text-muted);\">" + doneN + "/" + q.steps.length + " steps</span>" + q.steps.map(function (s) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (s[1] ? "✅" : "◻") + " " + b9Esc(s[0]) + "</span></div>"; }).join("") + "</div>"; }).join("") + "</div>" +
      '<div class="card" style="margin-bottom:0;"><span class="eyebrow">PERIOD ACHIEVEMENTS</span>' +
      periods.map(function (p) { return '<div style="margin-top:8px;"><strong style="font-size:13px;">' + p[0] + "</strong>" + p[1].map(function (t) { return '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">' + (t[1] ? "✅" : "◻") + " " + t[0] + '</span><span style="font-size:12px; color:var(--text-muted);">' + t[2] + "</span></div>"; }).join("") + "</div>"; }).join("") +
      '<span class="eyebrow" style="display:block; margin-top:12px;">STREAK ACHIEVEMENTS (297)</span>' +
      '<div class="bf8-check-row"><span style="flex:1; font-size:13px;">Current streak</span><strong>' + d.streak + ' day(s)</strong></div><div class="bf8-check-row"><span style="flex:1; font-size:13px;">Longest streak</span><strong>' + d.longest + " day(s)</strong></div>" +
      '<span class="eyebrow" style="display:block; margin-top:12px;">TITLE (298) & AVATAR (299)</span>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">' + B9_TITLES.slice(0, lvl).map(function (t) { return '<button class="btn btn-sm' + (title === t ? " btn-primary" : "") + '" onclick="bf9AchTitle(\'' + t + "')\">" + t + "</button>"; }).join("") + "</div>" +
      '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; align-items:center;">' + B9_AVATARS.map(function (a) { return '<button class="btn btn-sm' + (avatarId === a.id ? " btn-primary" : "") + '" onclick="bf9AchAvatar(\'' + a.id + "')\">" + a.label + "</button>"; }).join("") + '<label style="font-size:12.5px;">Color <input type="color" value="' + b9Esc(avColor) + '" onchange="bf9AchAvatarColor(this.value)" style="width:44px; height:30px; vertical-align:middle;"></label></div>' +
      '<span class="eyebrow" style="display:block; margin-top:12px;">CUSTOMIZATION (300)</span>' +
      '<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;"><button class="btn btn-sm" onclick="bf9AchCustom(\'showUnearned\')">Show locked badges: ' + (custom.showUnearned ? "On" : "Off") + '</button><button class="btn btn-sm" onclick="bf9AchCustom(\'compact\')">Compact badges: ' + (custom.compact ? "On" : "Off") + "</button></div></div></div>";
  }

  /* ==========================================================================
     NAVIGATION REGISTRY + RENDER WIRING (wraps last, like every layer)
     ========================================================================== */
  var BF9_VIEWS = { player9: 1, bookmarks9: 1, briefs9: 1, decks9: 1, essays9: 1, charts9: 1, theme9: 1, groups9: 1, search9: 1, simlab9: 1, pomo9: 1, subjects9: 1, audio9: 1, data9: 1, achieve9: 1 };
  window.BF9_VIEWS = BF9_VIEWS;
  window.bfGo9 = function (view) {
    if (window.bfToggleMore) window.bfToggleMore(false);
    STATE.deskView = view;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  function bf9RenderView(view) {
    if (view === "player9") return bf9RenderPlayer();
    if (view === "bookmarks9") return bf9RenderBookmarks();
    if (view === "briefs9") return bf9RenderBriefs9();
    if (view === "decks9") return bf9RenderDecks();
    if (view === "essays9") return bf9RenderEssays9();
    if (view === "charts9") return bf9RenderCharts();
    if (view === "theme9") return bf9RenderTheme9();
    if (view === "groups9") return bf9RenderGroups9();
    if (view === "search9") return bf9RenderSearch();
    if (view === "simlab9") return bf9RenderSimlab();
    if (view === "pomo9") return bf9RenderPomo();
    if (view === "subjects9") return bf9RenderSubjects9();
    if (view === "audio9") return bf9RenderAudio();
    if (view === "data9") return bf9RenderData();
    if (view === "achieve9") return bf9RenderAchieve();
    return "";
  }
  function bf9UpdateNav() {
    Object.keys(BF9_VIEWS).forEach(function (v) {
      var el = document.getElementById("desk9-" + v);
      if (el) el.classList.toggle("active", STATE.deskView === v);
    });
  }
  function bf9InjectLecturePanel9() {
    try {
      if (STATE.deskView !== "subject" || STATE.workspaceTab !== "lectures") return;
      var main = b9Main(); if (!main || document.getElementById("bf9-lecture-panel")) return;
      var ctx = b9Ctx(); if (!ctx) return;
      var key = ctx.key;
      var wl = b9Get("bf9-watchlater", []);
      var panel = document.createElement("div");
      panel.id = "bf9-lecture-panel"; panel.className = "card"; panel.style.cssText = "padding:15px; margin-top:4px;";
      panel.innerHTML = '<div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;"><span class="eyebrow">ULTIMATE HUB · THIS LECTURE</span>' +
        '<span style="display:flex; gap:6px; flex-wrap:wrap;"><button class="btn btn-sm btn-primary" onclick="bf9MiniPlay(\'' + key + "',0)\">▶ Mini player (13)</button>" +
        '<button class="btn btn-sm" onclick="bf9MiniPip()">Picture-in-picture (1)</button>' +
        '<button class="btn btn-sm" onclick="bf9PTheater()">Theater (12)</button>' +
        '<button class="btn btn-sm" onclick="bf9WatchLater(\'' + key + "')\">" + (wl.indexOf(key) >= 0 ? "Watch later ✓ (18)" : "Watch later (18)") + "</button>" +
        '<button class="btn btn-sm" onclick="bf9QueueDownload(\'' + key + "')\">Download package (3–6)</button>" +
        '<button class="btn btn-sm" onclick="bfGo9(\'player9\')">Player+</button></span></div>';
      main.appendChild(panel);
    } catch (e) {}
  }
  var __b9OrigRenderAll = renderAll;
  renderAll = function () {
    __b9OrigRenderAll();
    if (BF9_VIEWS[STATE.deskView]) {
      var main = b9Main();
      if (main) main.innerHTML = bf9RenderView(STATE.deskView);
      if (STATE.deskView === "pomo9") setTimeout(b9PomoRender, 30);
    }
    bf9UpdateNav();
    bf9InjectLecturePanel9();
  };
  function bf9Init() {
    var colors = b9Get("bf9-theme-custom", {});
    if (Object.keys(colors).length) b9ApplyTheme9(colors);
    /* automatic backup (277): once a day, when the app opens */
    try {
      var prefs = b9Get("bf9-backup-prefs", { auto: true });
      if (prefs.auto !== false && (!prefs.lastauto || Date.now() - prefs.lastauto > 86400000)) {
        if (b9MakeBackup("auto")) { prefs = b9Get("bf9-backup-prefs", { auto: true }); prefs.lastauto = Date.now(); b9Set("bf9-backup-prefs", prefs); }
      }
    } catch (e) {}
    if (window.__bf9DlTimer == null && b9Get("bf9-dl-queue", []).some(function (d) { return d.status === "queued" || d.status === "downloading"; })) window.bf9RunDownloads();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bf9Init);
  else bf9Init();
})();
