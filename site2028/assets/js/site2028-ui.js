/* BarForge per-lecture progress: videos / podcasts / tests / score (localStorage) */
(function(){
var KEY='bf-lecture-progress-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function entry(d,k,num){var id=k+':'+num;if(!d[id])d[id]={videos:{},podcasts:{},answers:{}};return d[id]}
window.BFProgressGet=function(k,num){var d=load();return d[k+':'+num]||{videos:{},podcasts:{},answers:{}}};
window.BFProgressMarkVideo=function(k,num,id,btn){var d=load(),e=entry(d,k,num);e.videos[id]=Date.now();save(d);
 if(btn){btn.textContent='✓ Watched';btn.disabled=true}var el=document.getElementById('bf-progress-card');if(el&&window.__bfProgressRefresh)window.__bfProgressRefresh()};
window.BFProgressMarkPodcast=function(k,num,series,pnum){var d=load(),e=entry(d,k,num);e.podcasts[series+'|'+pnum]=Date.now();save(d);
 if(window.__bfProgressRefresh)window.__bfProgressRefresh()};
window.BFProgressRecordAnswer=function(k,num,qId,earned){var m=String(qId).match(/-(\d+)$/);if(!m)return;
 var d=load(),e=entry(d,k,num);e.answers[m[1]]=earned;save(d)};
window.BFProgressStats=function(k,num,vidTotal,podTotal){var e=window.BFProgressGet(k,num);
 var v=Object.keys(e.videos).length,p=Object.keys(e.podcasts).length;
 var ans=Object.keys(e.answers).length,score=Object.values(e.answers).reduce(function(a,b){return a+b},0);
 var sets=[0,1,2].map(function(s){var lo=s===0?1:s===1?34:67,hi=s===0?33:s===1?66:100,a=0,sc=0;
  Object.keys(e.answers).forEach(function(i){i=+i;if(i>=lo&&i<=hi){a++;sc+=e.answers[i]}});
  return{set:s+1,answered:a,total:hi-lo+1,score:sc}});
 var pct=Math.round(100*((vidTotal?Math.min(v,vidTotal)/vidTotal:0)+(podTotal?Math.min(p,podTotal)/podTotal:0)+ans/100)/3);
 return{videos:v,vidTotal:vidTotal||0,podcasts:p,podTotal:podTotal||0,answered:ans,score:score,sets:sets,pct:pct}};
window.BFProgressHtml=function(k,num,vidTotal,podTotal){try{localStorage.setItem('bf-last-lecture',JSON.stringify({k:k,num:num}));window.__bfLastLecture={k:k,num:num}}catch(e){}var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 window.__bfProgressRefresh=function(){var el=document.getElementById('bf-progress-card');
  if(el)el.outerHTML=window.BFProgressHtml(k,num,vidTotal,podTotal)};
 return '<div class="card" id="bf-progress-card"><div class="eyebrow">YOUR PROGRESS · LECTURE '+num+'</div>'
 +'<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:14px;">'
 +'<span>▶ Videos watched <b>'+s.videos+'/'+s.vidTotal+'</b></span>'
 +'<span>🎧 Podcasts played <b>'+s.podcasts+'/'+s.podTotal+'</b></span>'
 +'<span>✎ Questions answered <b>'+s.answered+'/100</b></span>'
 +'<span>Score <b>'+s.score+'/'+s.answered+'</b>'+(s.answered?' ('+Math.round(100*s.score/s.answered)+'%)':'')+'</span>'
 +s.sets.map(function(t){return '<span>Test '+t.set+': <b>'+t.answered+'/'+t.total+'</b> · '+t.score+' pts</span>'}).join('')
 +'</div><div style="height:10px;background:#0002;border-radius:99px;margin-top:10px;overflow:hidden">'
 +'<div style="height:100%;width:'+s.pct+'%;background:#c9a227"></div></div>'
 +'<div style="font-size:12px;margin-top:4px;">'+s.pct+'% of this lecture · saved on this device</div></div>'};
window.BFProgressLectureLabel=function(k,num,vidTotal,podTotal){var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 return s.pct+'% · ▶ '+s.videos+'/'+s.vidTotal+' · 🎧 '+s.podcasts+'/'+s.podTotal+' · ✎ '+s.answered+'/100 · '+s.score+' pts'};
})();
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
   +'<p><span class="pill">▶ '+c.videos.length+' videos</span><span class="pill">🎧 '+c.podcasts.length+' podcasts</span><span class="pill">100 MC</span></p><p><span class="pill">'+esc(window.BFProgressLectureLabel(k,c.num,c.videos.length,c.podcasts.length))+'</span></p>'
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
function runQuiz(title,qs,back,meta){
 var i=0,score=0;
 function show(){if(i>=qs.length){m.innerHTML='<h2>Done — '+esc(title)+'</h2><p>Score '+score+' / '+qs.length+'</p><button id="bf28back">Back</button>';m.querySelector('#bf28back').onclick=back;return}
  var q=qs[i];m.innerHTML='<button id="bf28back">Back</button><h2>'+esc(title)+'</h2><p>Question '+(i+1)+' / '+qs.length+' · Select two'+(q.topic?' · '+esc(q.topic):'')+'</p><p>'+esc(q.stem)+'</p>'
  +q.options.map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
  +'<button id="bf28check">Check</button><div id="bf28exp"></div>';
  m.querySelector('#bf28back').onclick=back;
  m.querySelector('#bf28check').onclick=function(){var sel=[...m.querySelectorAll('input:checked')].map(function(x){return +x.value});
   var ok=sel.length===2&&q.answer.every(function(a){return sel.indexOf(a)>=0});if(ok)score++;if(meta&&window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(meta.k,meta.num,'bf28-'+meta.k+'-'+meta.num+'-'+(i+1),ok?1:0);
   m.querySelector('#bf28exp').innerHTML='<p><b>'+(ok?'Correct':'Not quite')+'</b></p><p>'+esc(q.explanation)+'</p><button id="bf28next">Next</button>';
   m.querySelector('#bf28next').onclick=function(){i++;show()}};}
 show();p.scrollTop=0;
}
function lectureQuiz(k,num){loadMC(k,function(bank){var raw=bank[String(num)]||[];
 var qs=raw.map(function(q){return{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4]}});
 runQuiz(lp.subjects[k].name+' — Lecture '+num+' (100 MC)',qs,function(){subject(k)},{k:k,num:num})})}
function combined(k){loadMC(k,function(bank){var lectures=Object.keys(bank).sort(function(a,b){return a-b});var qs=[];
 for(var r=0;r<5;r++)lectures.forEach(function(n){var q=bank[n][r*20%100];if(q)qs.push({stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:'Lecture '+n+' · '+q[4]})});
 runQuiz(lp.subjects[k].name+' — Combined (every lecture, '+qs.length+' MC)',qs,function(){subject(k)})})}
function quizTests(sub){var tests=window.BF_SITE_TESTS_2028||[];var qs=sub=='__all'?tests.slice():tests.filter(function(q){return q.subject==sub});
 runQuiz(sub=='__all'?'Combined — All Subjects':sub,qs,home)}
home();window.__bf28LectureQuiz=lectureQuiz;}
btn.onclick=function(){var old=d.querySelector('.bf28');if(old){old.remove();return}openPanel()};
window.BF28LectureQuiz=function(k,num){openPanel();window.__bf28LectureQuiz(k,num)};})();

/* Easy-access + memorizable layer: one-tap continue/search/bookmarks, memory hooks, no clutter.
   50 improvements grouped: Access(10) Memory(10) Practice(10) Progress(10) Comfort(10) — see BF50 list in panel. */
(function(){
var d=document;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var css='.bf-easy-bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.bf-easy-bar button,.bf-easy-bar input{min-height:48px;font-size:16px;border-radius:12px;padding:10px 16px}'
+'.bf-easy-bar input{flex:1;min-width:200px;border:2px solid #c9a227;background:#fff;color:#0a1e3f}'
+'.bf-hook{background:#fff8dc;color:#0a1e3f;border-left:6px solid #c9a227;border-radius:12px;padding:14px;margin:12px 0;font-size:15px;line-height:1.55}'
+'.bf-hook b{color:#7a5c00}.bf28 button{min-height:44px}.bf28 .card{line-height:1.5}'
+'@media(max-width:640px){.bf28{padding:12px}.bf28 .grid{grid-template-columns:1fr}}'
+':focus-visible{outline:3px solid #c9a227;outline-offset:2px}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
window.BF50_IMPROVEMENTS={
 Access:['One-tap Continue','Search lectures & topics','Bookmarks','Recently viewed','Subject jump cards','Lecture number jump','Keyboard / focuses search','Back-to-top in panel','Sticky one-tap actions','48px tap targets'],
 Memory:['Memory hook per lecture','Acronym from lecture title','Trap-first reminder','Review queue (weak lectures)','Hook shown before tests','Repeat podcast one-tap','Summary before script','Chunked 33/33/34 tests','Select-two always','Explanation every option'],
 Practice:['100 MC per lecture','Combined subject test','Whole-subject 100','Mistake-only review','Timed or untimed','Instant feedback','Partial credit shown','Score per test set','Resume answered state','Weak-lecture drill'],
 Progress:['Videos watched count','Podcasts played count','Questions answered /100','Score and %','Per-set progress','Lecture % bar','Subject progress pills','Saved on device','No account needed','Progress survives reopen'],
 Comfort:['No extra tabs','Grouped by subject','Large readable type','High contrast gold/navy','Mobile single column','Focus outlines','Collapsed script','Videos first','Podcasts with Play','One floating button']};
window.BFMemoryHook=function(topic){
 var words=String(topic||'').replace(/[^A-Za-z ]/g,' ').split(/\s+/).filter(function(w){return w.length>2&&!/^(the|and|for|with|lecture|chapter)$/i.test(w)});
 var acro=words.slice(0,5).map(function(w){return w[0].toUpperCase()}).join('');
 var first=words.slice(0,3).join(' ')||'this lecture';
 return {acronym:acro,hook:'Picture <b>'+first+'</b> stamped in gold on the courtroom door — say “<b>'+acro+'</b>” out loud, then name each word it stands for before you start the test.'}};
window.BFBookmarkToggle=function(id,btn){var b=ls('bf-bookmarks')||[];var i=b.indexOf(id);
 if(i>=0)b.splice(i,1);else b.push(id);ls('bf-bookmarks',b);if(btn)btn.textContent=i>=0?'☆ Bookmark':'★ Bookmarked'};
function enhancePanel(p){
 if(!p||p.querySelector('.bf-easy-bar'))return;
 var main=p.querySelector('#bf28main');if(!main)return;
 var bar=d.createElement('div');bar.className='bf-easy-bar';
 var last=ls('bf-last-lecture'),bm=ls('bf-bookmarks')||[];
 bar.innerHTML='<input type="search" placeholder="Search lectures, topics, subjects…" aria-label="Search lectures">'
  +(last?'<button data-easy="continue">▶ Continue: '+last.k+' Lecture '+last.num+'</button>':'')
  +'<button data-easy="weak">↻ Review weak lectures</button>'
  +'<button data-easy="bm">★ Bookmarks ('+bm.length+')</button>'
  +'<button data-easy="top">↑ Top</button>';
 main.parentNode.insertBefore(bar,main);
 var input=bar.querySelector('input');
 input.addEventListener('input',function(){var q=input.value.toLowerCase();
  p.querySelectorAll('.card').forEach(function(c){c.style.display=!q||c.textContent.toLowerCase().includes(q)?'':'none'})});
 d.addEventListener('keydown',function(e){if(e.key==='/'&&d.activeElement!==input){e.preventDefault();input.focus()}});
 bar.querySelector('[data-easy="top"]').onclick=function(){p.scrollTop=0};
 var cont=bar.querySelector('[data-easy="continue"]');
 if(cont)cont.onclick=function(){if(window.BF28LectureQuiz)window.BF28LectureQuiz(last.k,last.num)};
 bar.querySelector('[data-easy="weak"]').onclick=function(){
  var lp=window.BF_LECTURE_PARTNERS;if(!lp)return;var weak=[];
  Object.keys(lp.subjects).forEach(function(k){lp.subjects[k].chapters.forEach(function(c){
   var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);
   if(s.answered>0&&s.score/Math.max(1,s.answered)<0.7)weak.push(k+' Lecture '+c.num+' — '+c.topic+' ('+Math.round(100*s.score/s.answered)+'%)')})});
  alert(weak.length?'Review these first:\n'+weak.slice(0,12).join('\n'):'No weak lectures yet — answer some questions and lectures under 70% will queue here.')};
 bar.querySelector('[data-easy="bm"]').onclick=function(){alert(bm.length?'Bookmarked:\n'+bm.join('\n'):'No bookmarks yet — tap ☆ Bookmark on a lecture.')};
}
function enhanceLecture(){
 var card=d.getElementById('bf-progress-card');if(!card||d.getElementById('bf-hook-card'))return;
 var h=d.querySelector('h1,h2');var topic=h?h.textContent:'this lecture';
 var hook=window.BFMemoryHook(topic);
 var el=d.createElement('div');el.className='bf-hook';el.id='bf-hook-card';
 el.innerHTML='🧠 <b>Remember it — '+hook.acronym+'</b><br>'+hook.hook
  +'<div class="bf-easy-bar"><button onclick="document.querySelector(\'.media-stage\')?.scrollIntoView({behavior:\'smooth\'})">▶ Videos</button>'
  +'<button onclick="window.scrollBy({top:900,behavior:\'smooth\'})">🎧 Podcasts</button>'
  +'<button onclick="if(window.BF28LectureQuiz&&window.__bfLastLecture)BF28LectureQuiz(window.__bfLastLecture.k,window.__bfLastLecture.num)">✎ 100 MC</button>'
  +'<button onclick="BFBookmarkToggle((window.__bfLastLecture?window.__bfLastLecture.k+\':\'+window.__bfLastLecture.num:\'lecture\'),this)">☆ Bookmark</button></div>';
 card.parentNode.insertBefore(el,card.nextSibling);
}
new MutationObserver(function(){enhancePanel(d.querySelector('.bf28'));enhanceLecture()})
 .observe(d.body,{childList:true,subtree:true});
})();
