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
 var sets=[0,1,2].map(function(s){var lo=s*50+1,hi=s*50+50,a=0,sc=0;
  Object.keys(e.answers).forEach(function(i){i=+i;if(i>=lo&&i<=hi){a++;sc+=e.answers[i]}});
  return{set:s+1,answered:a,total:hi-lo+1,score:sc}});
 var pct=Math.round(100*((vidTotal?Math.min(v,vidTotal)/vidTotal:0)+(podTotal?Math.min(p,podTotal)/podTotal:0)+ans/150)/3);
 return{videos:v,vidTotal:vidTotal||0,podcasts:p,podTotal:podTotal||0,answered:ans,score:score,sets:sets,pct:pct}};
window.BFProgressHtml=function(k,num,vidTotal,podTotal){try{localStorage.setItem('bf-last-lecture',JSON.stringify({k:k,num:num}));window.__bfLastLecture={k:k,num:num};var rec=JSON.parse(localStorage.getItem('bf-recent-lectures')||'[]').filter(function(x){return !(x.k===k&&x.num===num)});rec.unshift({k:k,num:num});localStorage.setItem('bf-recent-lectures',JSON.stringify(rec.slice(0,8)))}catch(e){}var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 window.__bfProgressRefresh=function(){var el=document.getElementById('bf-progress-card');
  if(el)el.outerHTML=window.BFProgressHtml(k,num,vidTotal,podTotal)};
 return '<div class="card" id="bf-progress-card"><div class="eyebrow">YOUR PROGRESS · LECTURE '+num+'</div>'
 +'<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:14px;">'
 +'<span>▶ Videos watched <b>'+s.videos+'/'+s.vidTotal+'</b></span>'
 +'<span>🎧 Podcasts played <b>'+s.podcasts+'/'+s.podTotal+'</b></span>'
 +'<span>✎ Questions answered <b>'+s.answered+'/150</b></span>'
 +'<span>Score <b>'+s.score+'/'+s.answered+'</b>'+(s.answered?' ('+Math.round(100*s.score/s.answered)+'%)':'')+'</span>'
 +s.sets.map(function(t){return '<span>Test '+t.set+': <b>'+t.answered+'/'+t.total+'</b> · '+t.score+' pts</span>'}).join('')
 +'</div><div style="height:10px;background:#0002;border-radius:99px;margin-top:10px;overflow:hidden">'
 +'<div style="height:100%;width:'+s.pct+'%;background:#c9a227"></div></div>'
 +'<div style="font-size:12px;margin-top:4px;">'+s.pct+'% of this lecture · saved on this device</div></div>'};
window.BFProgressLectureLabel=function(k,num,vidTotal,podTotal){var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 return s.pct+'% · ▶ '+s.videos+'/'+s.vidTotal+' · 🎧 '+s.podcasts+'/'+s.podTotal+' · ✎ '+s.answered+'/150 · '+s.score+' pts'};
window.BFSubjectProgressLabel=function(k,chapters){var a=0,sc=0,tot=chapters.length*150;chapters.forEach(function(c){var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);a+=s.answered;sc+=s.score});return '✎ '+a+'/'+tot+' answered · '+sc+' pts'+(a?' · '+Math.round(100*sc/a)+'%':'')};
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
 if(!window.__bf28McLoading[k]){window.__bf28McLoading[k]=true;var sc=d.createElement('script');sc.src=(function(){var me=[...document.scripts].filter(function(x){return /site2028-ui\.js/.test(x.src)})[0];return me?me.src.replace(/site2028-ui\.js.*$/,'lecture-mc-'+k+'.js'):'assets/js/lecture-mc-'+k+'.js'})();d.head.appendChild(sc)}
 var t0=Date.now();(function poll(){if(window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k])return cb(true);
  if(Date.now()-t0>20000)return cb(false);setTimeout(poll,150)})()};
(function(){var prev=window.getLectureQuestionBank;window.getLectureQuestionBank=function(k,num,title){
 var b=bf28MapBank(k,num);if(b&&b.length===150)return b;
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
var p=el('div','bf28');p.innerHTML='<button id="bf28x">Close</button><h1>BarForge 2028</h1><p>Grouped by <b>subject → group → lecture</b>. Every lecture has its own YouTube videos, podcasts, and 150 multiple-choice questions (select two of six, July 2028 NextGen style). Combined subject tests cover every lecture.</p><div id="bf28main"></div>';d.body.appendChild(p);
p.querySelector('#bf28x').onclick=function(){p.remove()};var m=p.querySelector('#bf28main');
var lp=window.BF_LECTURE_PARTNERS||{subjects:{}};
function counts(v){var vid=0,pod=0;v.chapters.forEach(function(c){vid+=c.videos.length;pod+=c.podcasts.length});return{vid:vid,pod:pod}}
function home(){
 var cards=ORDER.filter(function(k){return lp.subjects[k]}).map(function(k){var v=lp.subjects[k],c=counts(v);
  return '<div class="card"><h3>'+esc(v.name)+'</h3><p><span class="pill">'+v.chapters.length+' lectures</span><span class="pill">▶ '+c.vid+' videos</span><span class="pill">🎧 '+c.pod+' podcasts</span><span class="pill">'+(v.chapters.length*150)+' MC</span></p>'
  +'<p><span class="pill">30 topics / lecture</span><span class="pill">'+esc(window.BFSubjectProgressLabel(k,v.chapters))+'</span></p><button data-subj="'+k+'">Open lectures</button><button data-combined="'+k+'">Combined subject test</button></div>'}).join('');
 var tests=window.BF_SITE_TESTS_2028||[];
 m.innerHTML='<p><span class="pill">189 lectures</span><span class="pill">28,350 MC</span><span class="pill">150 MC / lecture</span><span class="pill">30 topics / lecture</span></p><h2>Subjects</h2><div class="grid">'+cards+'</div>'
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
   +'<p><span class="pill">▶ '+c.videos.length+' videos</span><span class="pill">🎧 '+c.podcasts.length+' podcasts</span><span class="pill">150 MC</span><span class="pill">30 topics</span></p><p><span class="pill">'+esc(window.BFProgressLectureLabel(k,c.num,c.videos.length,c.podcasts.length))+'</span></p>'
   +c.videos.map(function(x){return '<p>▶ <span class="kind">'+esc(x.kind)+'</span><br><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.title)+'</a></p>'}).join('')
   +c.podcasts.map(function(x){return '<p>🎧 <span class="kind">'+esc(x.series)+' '+x.num+'</span><br>'+esc(x.title)+'</p>'}).join('')
   +'<button data-lecture="'+c.num+'">Start 150 MC — Lecture '+c.num+'</button><button onclick="BFBookmarkToggle(\''+k+':'+c.num+'\',this)">☆ Bookmark</button></div>'}).join('')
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
 // 42 dedupe stems, 30 chunk info, 35 hook, 36 timer, 37 resume, 31 select-two, 32 partial, 26 trap-first, 40 NY badge
 var seen={},uniq=[];qs.forEach(function(q){if(!seen[q.stem]){seen[q.stem]=1;uniq.push(q)}});qs=uniq;
 var rkey='bf-quiz-resume:'+title,state=null;try{state=JSON.parse(localStorage.getItem(rkey)||'null')}catch(e){}
 var i=state&&state.i<qs.length?state.i:0,score=state?state.score:0,misses=state?state.misses||[]:[];
 var timed=false,t0=Date.now(),timer=null;
 function save(){try{localStorage.setItem(rkey,JSON.stringify({i:i,score:score,misses:misses}))}catch(e){}}
 function hook(){if(!meta||!window.BFMemoryHook)return '';var c=(lp.subjects[meta.k].chapters||[]).filter(function(x){return x.num===meta.num})[0];
  var h=window.BFMemoryHook(c?c.topic:title);return '<div class="card"><b>🧠 Remember it — '+h.acronym+'</b><br>'+h.hook+'</div>'}
 function show(){clearInterval(timer);
  if(i>=qs.length){try{localStorage.removeItem(rkey)}catch(e){}
   m.innerHTML='<h2>Done — '+esc(title)+'</h2><p>Score '+score+' / '+qs.length+' ('+Math.round(100*score/Math.max(1,qs.length))+'%) · partial credit: one of two correct = 0.5</p>'
   +(meta?'<p>'+window.BFProgressStats(meta.k,meta.num,0,0).sets.map(function(t){return 'Test '+t.set+': '+t.answered+'/'+t.total+' · '+t.score+' pts'}).join(' · ')+'</p>':'')
   +(misses.length?'<button id="bf28mist">↻ Mistake-only review ('+misses.length+')</button>':'')
   +'<button id="bf28back">Back</button>';
   m.querySelector('#bf28back').onclick=back;
   var mb=m.querySelector('#bf28mist');if(mb)mb.onclick=function(){runQuiz(title+' — mistakes only',misses,back,meta)};return}
  var q=qs[i],ny=/New York|\bNY\b|CPLR|Penal Law|\bDRL\b|EPTL|RPAPL|\bBCL\b/.test(q.stem+' '+q.explanation+' '+(q.topic||''));
  var setNo=meta?Math.floor(((q.qnum||i+1)-1)/50)+1:0;
  m.innerHTML='<button id="bf28back">Back</button><h2>'+esc(title)+'</h2>'+hook()
  +'<p>Question '+(i+1)+' / '+qs.length+(setNo?' · Test set '+setNo+' (50/50/50)':'')+' · <b>Select exactly two</b>'+(q.topic?' · '+esc(q.topic):'')+(ny?' <span class="pill">NY distinction</span>':'')
  +' <label style="display:inline;background:none;padding:0"><input type="checkbox" id="bf28timed" '+(timed?'checked':'')+'> Timed</label> <span id="bf28clock"></span></p>'
  +'<p style="line-height:1.6">'+esc(q.stem)+'</p>'
  +q.options.map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
  +'<button id="bf28check" disabled>Check (pick 2)</button><div id="bf28exp"></div>';
  m.querySelector('#bf28back').onclick=function(){save();back()};
  var tc=m.querySelector('#bf28timed');tc.onchange=function(){timed=tc.checked;t0=Date.now();show()};
  if(timed){var clock=m.querySelector('#bf28clock');timer=setInterval(function(){var sec=Math.floor((Date.now()-t0)/1000);clock.textContent='⏱ '+Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)+' · pace 1.8 min/q'},500)}
  var boxes=[...m.querySelectorAll('input[type=checkbox][value]')],check=m.querySelector('#bf28check');
  boxes.forEach(function(b){b.onchange=function(){var n=boxes.filter(function(x){return x.checked}).length;
   if(n>2)b.checked=false;n=boxes.filter(function(x){return x.checked}).length;
   check.disabled=n!==2;check.textContent=n===2?'Check':'Check (pick 2)'}});
  check.onclick=function(){var sel=boxes.filter(function(x){return x.checked}).map(function(x){return +x.value});
   var hits=q.answer.filter(function(a){return sel.indexOf(a)>=0}).length,earned=hits===2?1:hits===1?0.5:0;
   score+=earned;if(earned<1)misses.push(q);
   if(meta&&window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(meta.k,meta.num,'bf28-'+meta.k+'-'+meta.num+'-'+(q.qnum||i+1),earned);
   var trap=(q.explanation.match(/[^.]*\bTrap\b[^.]*\./i)||[''])[0];
   m.querySelector('#bf28exp').innerHTML='<p><b>'+(earned===1?'Correct — 1 pt':earned===0.5?'Partial credit — 0.5 pt (one of two)':'Not quite — 0 pts')+'</b></p>'
   +(trap?'<p>⚠️ <b>Trap first:</b> '+esc(trap)+'</p>':'')+'<p style="line-height:1.6">'+esc(q.explanation)+'</p><button id="bf28next">Next</button>';
   check.disabled=true;m.querySelector('#bf28next').onclick=function(){i++;save();show()}};}
 show();p.scrollTop=0;
}
function lectureQuiz(k,num){loadMC(k,function(bank){var raw=bank[String(num)]||[];
 var all=raw.map(function(q,idx){return{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4],qnum:idx+1}});
 var st=window.BFProgressStats(k,num,0,0),prog=window.BFProgressGet(k,num);
 var miss=all.filter(function(q){return prog.answers[q.qnum]!==undefined&&prog.answers[q.qnum]<1});
 var c=(lp.subjects[k].chapters||[]).filter(function(x){return x.num===num})[0];
 var h=window.BFMemoryHook?window.BFMemoryHook(c?c.topic:''):null;
 m.innerHTML='<button id="bf28back">← Lectures</button><h2>'+esc(lp.subjects[k].name)+' — Lecture '+num+'</h2>'
 +(c?'<p>'+esc(c.topic)+'</p>':'')+(h?'<div class="card"><b>🧠 Remember it — '+h.acronym+'</b><br>'+h.hook+'</div>':'')
 +'<p>150 MC · 30 topics · select two of six · answered '+st.answered+'/150 · '+st.score+' pts</p>'
 +'<div class="grid">'
 +'<div class="card"><h3>All 100</h3><p>Full lecture test</p><button data-set="all">Start</button></div>'
 +st.sets.map(function(t){return '<div class="card"><h3>Test '+t.set+' · '+t.total+' questions</h3><p>'+t.answered+'/'+t.total+' answered · '+t.score+' pts</p><button data-set="'+t.set+'">Start / resume</button></div>'}).join('')
 +'<div class="card"><h3>Mistake-only</h3><p>'+miss.length+' missed questions</p><button data-set="miss" '+(miss.length?'':'disabled')+'>Re-drill misses</button></div>'
 +'</div>';
 m.querySelector('#bf28back').onclick=function(){subject(k)};
 m.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){var v=b.dataset.set;
  var qs=v==='all'?all:v==='miss'?miss:all.slice(v==='1'?0:v==='2'?50:100,v==='1'?50:v==='2'?100:150);
  runQuiz(lp.subjects[k].name+' — Lecture '+num+(v==='all'?' (150 MC)':v==='miss'?' — mistakes only':' — Test '+v),qs,function(){lectureQuiz(k,num)},{k:k,num:num})}});
 p.scrollTop=0})}
function combined(k){loadMC(k,function(bank){var lectures=Object.keys(bank).sort(function(a,b){return a-b});var qs=[];
 for(var r=0;r<5;r++)lectures.forEach(function(n){var q=bank[n][r*30%150];if(q)qs.push({stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:'Lecture '+n+' · '+q[4]})});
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
+'.bf-hook b{color:#7a5c00}.bf28 button{min-height:44px}.bf28 .card{line-height:1.6}.bf-hook .bf-easy-bar{position:sticky;bottom:8px;background:#fff8dc;padding:6px;border-radius:12px;z-index:50}.bf-easy-bar select,.bf-easy-bar input[type=number]{min-height:48px;font-size:16px;border-radius:12px;padding:10px}'
+'@media(max-width:640px){.bf28{padding:12px}.bf28 .grid{grid-template-columns:1fr}}'
+':focus-visible{outline:3px solid #c9a227;outline-offset:2px}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
window.BF50_IMPROVEMENTS={
 Access:['One-tap Continue','Search lectures & topics','Bookmarks','Recently viewed','Subject jump cards','Lecture number jump','Keyboard / focuses search','Back-to-top in panel','Sticky one-tap actions','48px tap targets'],
 Memory:['Memory hook per lecture','Acronym from lecture title','Trap-first reminder','Review queue (weak lectures)','Hook shown before tests','Repeat podcast one-tap','Summary before script','Chunked 50/50/50 tests','Select-two always','Explanation every option'],
 Practice:['150 MC per lecture','Combined subject test','Whole-subject 100','Mistake-only review','Timed or untimed','Instant feedback','Partial credit shown','Score per test set','Resume answered state','Weak-lecture drill'],
 Progress:['Videos watched count','Podcasts played count','Questions answered /150','Score and %','Per-set progress','Lecture % bar','Subject progress pills','Saved on device','No account needed','Progress survives reopen'],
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
 var last=ls('bf-last-lecture'),bm=ls('bf-bookmarks')||[],recent=ls('bf-recent-lectures')||[];
 bar.innerHTML='<input type="search" placeholder="Search lectures, topics, subjects…" aria-label="Search lectures">'
  +(last?'<button data-easy="continue">▶ Continue: '+last.k+' Lecture '+last.num+'</button>':'')
  +'<button data-easy="weak">↻ Review weak lectures</button>'
  +'<button data-easy="bm">★ Bookmarks ('+bm.length+')</button>'
  +'<button data-easy="top">↑ Top</button>'
  +'<select data-easy="jump-subj" aria-label="Jump subject">'+Object.keys((window.BF_LECTURE_PARTNERS||{subjects:{}}).subjects).map(function(k){return '<option value="'+k+'">'+k+'</option>'}).join('')+'</select><input type="number" min="1" max="29" placeholder="Lecture #" data-easy="jump-num" style="width:110px"><button data-easy="jump">Go</button>'
  +recent.slice(0,4).map(function(r){return '<button data-recent="'+r.k+':'+r.num+'">↩ '+r.k+' L'+r.num+'</button>'}).join('');
 main.parentNode.insertBefore(bar,main);
 var input=bar.querySelector('input');
 input.addEventListener('input',function(){var q=input.value.toLowerCase();
  p.querySelectorAll('.card').forEach(function(c){c.style.display=!q||c.textContent.toLowerCase().includes(q)?'':'none'})});
 d.addEventListener('keydown',function(e){if(e.key==='/'&&d.activeElement!==input){e.preventDefault();input.focus()}});
 bar.querySelector('[data-easy="top"]').onclick=function(){p.scrollTop=0;window.scrollTo({top:0,behavior:'smooth'})};
 bar.querySelector('[data-easy="jump"]').onclick=function(){var k=bar.querySelector('[data-easy="jump-subj"]').value,n=+bar.querySelector('[data-easy="jump-num"]').value;if(k&&n&&window.BF28LectureQuiz)BF28LectureQuiz(k,n)};
 bar.querySelectorAll('[data-recent]').forEach(function(b){b.onclick=function(){var a=b.dataset.recent.split(':');BF28LectureQuiz(a[0],+a[1])}});
 d.addEventListener('keydown',function(e){if(e.key==='Escape')p.remove()});
 var cont=bar.querySelector('[data-easy="continue"]');
 if(cont)cont.onclick=function(){if(window.BF28LectureQuiz)window.BF28LectureQuiz(last.k,last.num)};
 bar.querySelector('[data-easy="weak"]').onclick=function(){
  var lp=window.BF_LECTURE_PARTNERS;if(!lp)return;var weak=[];
  Object.keys(lp.subjects).forEach(function(k){lp.subjects[k].chapters.forEach(function(c){
   var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);
   if(s.answered>0&&s.score/Math.max(1,s.answered)<0.7)weak.push({k:k,num:c.num,topic:c.topic,pct:Math.round(100*s.score/s.answered)})})});
  main.innerHTML='<h2>↻ Review weak lectures (&lt;70%)</h2>'+(weak.length?'<div class="grid">'+weak.slice(0,24).map(function(w){
   return '<div class="card"><h3>'+w.k+' Lecture '+w.num+' — '+w.pct+'%</h3><p>'+w.topic+'</p><button data-weak="'+w.k+':'+w.num+'">Drill 150 MC</button></div>'}).join('')+'</div>'
   :'<p>No weak lectures yet — answer questions and lectures under 70% queue here for targeted repair.</p>');
  main.querySelectorAll('[data-weak]').forEach(function(b){b.onclick=function(){var a=b.dataset.weak.split(':');BF28LectureQuiz(a[0],+a[1])}})};
 bar.querySelector('[data-easy="bm"]').onclick=function(){var list=ls('bf-bookmarks')||[];
  main.innerHTML='<h2>★ Bookmarks</h2>'+(list.length?'<div class="grid">'+list.map(function(id){
   return '<div class="card"><h3>'+id+'</h3><button data-bm="'+id+'">Open 150 MC</button></div>'}).join('')+'</div>'
   :'<p>No bookmarks yet — tap ☆ Bookmark on a lecture.</p>');
  main.querySelectorAll('[data-bm]').forEach(function(b){b.onclick=function(){var a=b.dataset.bm.split(':');BF28LectureQuiz(a[0],+a[1])}})};
}
function enhanceLecture(){
 var card=d.getElementById('bf-progress-card');if(!card||d.getElementById('bf-hook-card'))return;
 var h=d.querySelector('h1,h2');var topic=h?h.textContent:'this lecture';
 var hook=window.BFMemoryHook(topic);
 var el=d.createElement('div');el.className='bf-hook';el.id='bf-hook-card';
 el.innerHTML='🧠 <b>Remember it — '+hook.acronym+'</b><br>'+hook.hook
  +'<div class="bf-easy-bar"><button onclick="document.querySelector(\'.media-stage\')?.scrollIntoView({behavior:\'smooth\'})">▶ Videos</button>'
  +'<button onclick="window.scrollBy({top:900,behavior:\'smooth\'})">🎧 Podcasts</button>'
  +'<button onclick="if(window.BF28LectureQuiz&&window.__bfLastLecture)BF28LectureQuiz(window.__bfLastLecture.k,window.__bfLastLecture.num)">✎ 150 MC</button>'
  +'<button onclick="BFBookmarkToggle((window.__bfLastLecture?window.__bfLastLecture.k+\':\'+window.__bfLastLecture.num:\'lecture\'),this)">☆ Bookmark</button></div>';
 card.parentNode.insertBefore(el,card.nextSibling);
}
new MutationObserver(function(){enhancePanel(d.querySelector('.bf28'));enhanceLecture()})
 .observe(d.body,{childList:true,subtree:true});
})();
