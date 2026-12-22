(function(){var d=document;function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var css='.bf28-btn{position:fixed;right:14px;bottom:14px;z-index:9999;background:#c9a227;color:#0a1e3f;border:0;border-radius:999px;padding:13px 18px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}'
+'.bf28{position:fixed;inset:0;z-index:9998;background:#0a1e3f;color:#fff;overflow:auto;padding:18px;font-family:system-ui;box-sizing:border-box}'
+'.bf28 h1{color:#c9a227;margin:.2em 0}.bf28 h2{color:#ffd95e;margin:1.2em 0 .4em}.bf28 h3{margin:.2em 0}'
+'.bf28 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}'
+'.bf28 .card{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:14px;box-sizing:border-box;overflow-wrap:anywhere}'
+'.bf28 button{background:#c9a227;color:#0a1e3f;border:0;border-radius:10px;padding:10px 14px;font-weight:700;margin:4px;cursor:pointer}'
+'.bf28 a{color:#ffd95e}.bf28 label{display:block;background:#ffffff14;padding:10px;border-radius:10px;margin:8px 0}'
+'.bf28 .pill{display:inline-block;background:#c9a227;color:#0a1e3f;border-radius:999px;padding:2px 10px;font-weight:800;font-size:.85em;margin:2px}'
+'.bf28 .kind{opacity:.75;font-size:.85em;text-transform:uppercase;letter-spacing:.04em}'
+'.bf28 .group{border-top:2px solid #c9a22766;margin-top:18px;padding-top:6px}';
var s=el('style');s.textContent=css;d.head.appendChild(s);

function bf28MapBank(k,num){var raw=window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k]&&window.BF_LECTURE_MC[k][String(num)];if(!raw)return null;
 return raw.map(function(q,i){return{id:'bf28-'+k+'-'+num+'-'+(i+1),subjectId:k,stem:q[0],options:q[1],correctIndices:q[2],explanation:q[3],topic:q[4],type:'multi2of6'}})}
window.BF28LectureBank=bf28MapBank;
window.BF28LoadLectureMC=function(k,cb){if(window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k])return setTimeout(function(){cb(true)},0);
 if(!window.__bf28McLoading)window.__bf28McLoading={};
 if(!window.__bf28McLoading[k]){window.__bf28McLoading[k]=true;var sc=d.createElement('script');sc.src='assets/js/lecture-mc-'+k+'.js';d.head.appendChild(sc)}
 var t0=Date.now();(function poll(){if(window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k])return cb(true);
  if(Date.now()-t0>20000)return cb(false);setTimeout(poll,150)})()};
(function(){var prev=window.getLectureQuestionBank;window.getLectureQuestionBank=function(k,num,title){
 var b=bf28MapBank(k,num);if(b&&b.length===100)return b;
 return typeof prev==='function'?prev(k,num,title):[]}})();

window.bfPlayPodcast=function(btn,series,num){var url=window.BF_PODCAST_AUDIO&&window.BF_PODCAST_AUDIO[series+'|'+num];
 if(!url){btn.textContent='Audio unavailable';return}
 btn.disabled=true;btn.textContent='Loading audio…';
 fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).then(function(t){
  var bin=atob(t.replace(/\s/g,''));var u=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  var a=document.createElement('audio');a.controls=true;a.autoplay=true;a.style.width='100%';a.style.marginTop='6px';
  a.src=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));btn.replaceWith(a);a.play().catch(function(){});
 }).catch(function(){btn.disabled=false;btn.textContent='▶ Play podcast (retry)'})};
var btn=el('button','bf28-btn','2028 Tests + Lectures');d.body.appendChild(btn);
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
function openPanel(){var old=d.querySelector('.bf28');if(old)old.remove();
var p=el('div','bf28');p.innerHTML='<button id="bf28x">Close</button><h1>BarForge 2028</h1><p>Grouped by <b>subject → group → lecture</b>. Every lecture has its own YouTube videos, podcasts, and 100 multiple-choice questions (select two of six, July 2028 NextGen style). Combined subject tests cover every lecture.</p><div id="bf28main"></div>';d.body.appendChild(p);
p.querySelector('#bf28x').onclick=function(){p.remove()};var m=p.querySelector('#bf28main');
var lp=window.BF_LECTURE_PARTNERS||{subjects:{}};
function counts(v){var vid=0,pod=0;v.chapters.forEach(function(c){vid+=c.videos.length;pod+=c.podcasts.length});return{vid:vid,pod:pod}}
function home(){
 var cards=ORDER.filter(function(k){return lp.subjects[k]}).map(function(k){var v=lp.subjects[k],c=counts(v);
  return '<div class="card"><h3>'+esc(v.name)+'</h3><p><span class="pill">'+v.chapters.length+' lectures</span><span class="pill">▶ '+c.vid+' videos</span><span class="pill">🎧 '+c.pod+' podcasts</span><span class="pill">'+(v.chapters.length*100)+' MC</span></p>'
  +'<button data-subj="'+k+'">Open lectures</button><button data-combined="'+k+'">Combined subject test</button></div>'}).join('');
 var tests=window.BF_SITE_TESTS_2028||[];
 m.innerHTML='<h2>Subjects</h2><div class="grid">'+cards+'</div>'
 +'<h2>Whole-subject tests (100 per subject)</h2><div class="grid">'+[...new Set(tests.map(function(q){return q.subject}))].map(function(x){return '<div class="card"><h3>'+esc(x)+'</h3><p>'+tests.filter(function(q){return q.subject==x}).length+' questions</p><button data-s="'+esc(x)+'">Start</button></div>'}).join('')
 +'<div class="card"><h3>Combined — All Subjects</h3><p>'+tests.length+' questions</p><button data-s="__all">Start</button></div></div>'
 +'<h2>Resource Gaps Covered</h2><div class="grid">'+(window.BF_RESOURCE_GAPS_2028||[]).map(function(g){return '<div class="card"><h3>'+esc(g.subject)+': '+esc(g.topic)+'</h3><p><b>Rule:</b> '+esc(g.rule)+'</p><p><b>Trap:</b> '+esc(g.trap)+'</p><p>'+esc(g.example)+'</p></div>'}).join('')+'</div>';
 m.querySelectorAll('[data-subj]').forEach(function(b){b.onclick=function(){subject(b.dataset.subj)}});
 m.querySelectorAll('[data-combined]').forEach(function(b){b.onclick=function(){combined(b.dataset.combined)}});
 m.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){quizTests(b.dataset.s)}});
}
function subject(k){var v=lp.subjects[k];var groups=[];v.chapters.forEach(function(c){if(groups.indexOf(c.group)<0)groups.push(c.group)});
 m.innerHTML='<button id="bf28home">← All subjects</button><h2>'+esc(v.name)+' — '+v.chapters.length+' lectures</h2>'
 +'<p><button id="bf28comb">Combined '+esc(v.name)+' test (every lecture)</button></p>'
 +groups.map(function(g){return '<div class="group"><h2>'+esc(g)+'</h2><div class="grid">'
  +v.chapters.filter(function(c){return c.group===g}).map(function(c){
   return '<div class="card"><p class="kind">Lecture '+c.num+'</p><h3>'+esc(c.topic)+'</h3>'
   +'<p><span class="pill">▶ '+c.videos.length+' videos</span><span class="pill">🎧 '+c.podcasts.length+' podcasts</span><span class="pill">100 MC</span></p>'
   +c.videos.map(function(x){return '<p>▶ <span class="kind">'+esc(x.kind)+'</span><br><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.title)+'</a></p>'}).join('')
   +c.podcasts.map(function(x){return '<p>🎧 <span class="kind">'+esc(x.series)+' '+x.num+'</span><br>'+esc(x.title)+'</p>'}).join('')
   +'<button data-lecture="'+c.num+'">Start 100 MC — Lecture '+c.num+'</button></div>'}).join('')
  +'</div></div>'}).join('');
 m.querySelector('#bf28home').onclick=home;
 m.querySelector('#bf28comb').onclick=function(){combined(k)};
 m.querySelectorAll('[data-lecture]').forEach(function(b){b.onclick=function(){lectureQuiz(k,+b.dataset.lecture)}});
 p.scrollTop=0;
}
function loadMC(k,cb){window.BF28LoadLectureMC(k,function(ok){
 if(ok)return cb(window.BF_LECTURE_MC[k]);
 m.innerHTML='<button id="bf28home">← Back</button><p>Lecture questions could not load — check connection and try again.</p>';m.querySelector('#bf28home').onclick=home})}
function runQuiz(title,qs,back){
 var i=0,score=0;
 function show(){if(i>=qs.length){m.innerHTML='<h2>Done — '+esc(title)+'</h2><p>Score '+score+' / '+qs.length+'</p><button id="bf28back">Back</button>';m.querySelector('#bf28back').onclick=back;return}
  var q=qs[i];m.innerHTML='<button id="bf28back">Back</button><h2>'+esc(title)+'</h2><p>Question '+(i+1)+' / '+qs.length+' · Select two'+(q.topic?' · '+esc(q.topic):'')+'</p><p>'+esc(q.stem)+'</p>'
  +q.options.map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
  +'<button id="bf28check">Check</button><div id="bf28exp"></div>';
  m.querySelector('#bf28back').onclick=back;
  m.querySelector('#bf28check').onclick=function(){var sel=[...m.querySelectorAll('input:checked')].map(function(x){return +x.value});
   var ok=sel.length===2&&q.answer.every(function(a){return sel.indexOf(a)>=0});if(ok)score++;
   m.querySelector('#bf28exp').innerHTML='<p><b>'+(ok?'Correct':'Not quite')+'</b></p><p>'+esc(q.explanation)+'</p><button id="bf28next">Next</button>';
   m.querySelector('#bf28next').onclick=function(){i++;show()}};}
 show();p.scrollTop=0;
}
function lectureQuiz(k,num){loadMC(k,function(bank){var raw=bank[String(num)]||[];
 var qs=raw.map(function(q){return{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4]}});
 runQuiz(lp.subjects[k].name+' — Lecture '+num+' (100 MC)',qs,function(){subject(k)})})}
function combined(k){loadMC(k,function(bank){var lectures=Object.keys(bank).sort(function(a,b){return a-b});var qs=[];
 for(var r=0;r<5;r++)lectures.forEach(function(n){var q=bank[n][r*20%100];if(q)qs.push({stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:'Lecture '+n+' · '+q[4]})});
 runQuiz(lp.subjects[k].name+' — Combined (every lecture, '+qs.length+' MC)',qs,function(){subject(k)})})}
function quizTests(sub){var tests=window.BF_SITE_TESTS_2028||[];var qs=sub=='__all'?tests.slice():tests.filter(function(q){return q.subject==sub});
 runQuiz(sub=='__all'?'Combined — All Subjects':sub,qs,home)}
home();window.__bf28LectureQuiz=lectureQuiz;}
btn.onclick=function(){var old=d.querySelector('.bf28');if(old){old.remove();return}openPanel()};
window.BF28LectureQuiz=function(k,num){openPanel();window.__bf28LectureQuiz(k,num)};})();
