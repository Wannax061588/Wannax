BarForge site source (snapshot of https://barforge.surge.sh/)
=============================================================
This is a plain static site: no build step, no minification, no node_modules.
The JS/CSS/HTML here is the original, human-readable source AND exactly what is deployed.
Open index.html (or serve the folder, e.g. "python3 -m http.server") to run it.

  index.html, 404.html, robots.txt, _redirects, CNAME
  assets/js/            application + lecture/case/test data (data lives in JS files, no separate JSON/DB)
  assets/js/banks/      NextGen question banks, 100 questions per lecture (civpro-01.js, civpro-02.js = what is live)
  assets/css/           stylesheets
  assets/img/           images
  assets/audio/         30 MP3 lecture audio files
  assets/sw.js          service worker
  assets/video/         manifest.json only (the 44 MP4 lecture videos, ~295 MB, were left out for size)

Note: banks for Civil Procedure lectures 3-18 are not in this snapshot (not yet deployed/exported).
No passwords, API keys, or .env files are included.
