/* BarForge service worker — true offline mode.
   Precaches the whole app shell (page, styles, and every script) on install
   and serves it cache-first, so the app opens and runs with no connection.
   YouTube embeds and the narrated lecture videos stream online and are not
   cached; everything else — lectures text, resources, briefs, tests,
   flashcards, simulator — works offline. */
var CACHE_NAME = "barforge-offline-1796616710408";

/* Paths are relative to this file (assets/), so they resolve to the app root. */
var CORE_FILES = [
  "../index.html",
  "css/styles.css",
  "js/question-bank.js",
  "js/app.js",
  "js/expanded-lectures.js",
  "js/video-links.js",
  "js/deep-resources.js",
  "js/civpro-tests.js",
  "js/whole-lectures.js",
  "js/case-briefs.js",
  "js/contracts-rematch.js",
  "js/contracts-deep-resources.js",
  "js/contracts-tests.js",
  "js/contracts-briefs.js",
  "js/contracts-whole-lectures.js",
  "js/torts-rematch.js",
  "js/torts-deep-resources.js",
  "js/torts-deep-resources-2.js",
  "js/torts-deep-resources-3.js",
  "js/torts-tests.js",
  "js/torts-briefs.js",
  "js/torts-whole-lectures.js",
  "js/civpro-tests-2.js",
  "js/contracts-tests-2.js",
  "js/torts-tests-2.js",
  "js/video-links-2.js",
  "js/sim-data.js",
  "js/simulator.js",
  "js/busassoc-rematch.js",
  "js/busassoc-deep-resources.js",
  "js/busassoc-deep-resources-2.js",
  "js/busassoc-briefs.js",
  "js/busassoc-tests.js",
  "js/busassoc-whole-lectures.js",
  "js/crim-rematch.js",
  "js/crim-deep-resources.js",
  "js/crim-deep-resources-2.js",
  "js/crim-tests.js",
  "js/crim-briefs.js",
  "js/crim-whole-lectures.js",
  "js/features.js",
  "js/features2.js"
];

var OFFLINE_PAGE = new URL("../index.html", self.location.href).href;

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(CORE_FILES.map(function (file) {
        return cache.add(file).catch(function () {});
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE_NAME ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var path = new URL(req.url).pathname;
  if (path.indexOf("/assets/video/") !== -1 || path.indexOf("/assets/audio/") !== -1) return;

  /* Page loads: cache-first so a reload with no connection still opens the app. */
  if (req.mode === "navigate") {
    event.respondWith(
      caches.match(OFFLINE_PAGE).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res && res.status === 200) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (c) { c.put(OFFLINE_PAGE, copy); });
          }
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      })
    );
    return;
  }

  /* Everything else: serve from cache instantly, refresh in the background. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.status === 200 || res.type === "opaque")) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
