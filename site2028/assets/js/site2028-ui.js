/* BarForge per-lecture progress: videos / podcasts / tests / score (localStorage) */
(function(){
var KEY='bf-lecture-progress-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function entry(d,k,num){var id=k+':'+num;if(!d[id])d[id]={videos:{},podcasts:{},answers:{}};return d[id]}
window.BFProgressGet=function(k,num){var d=load();return d[k+':'+num]||{videos:{},podcasts:{},answers:{},selections:{},positions:{}}};
window.BFProgressMarkVideo=function(k,num,id,btn){var d=load(),e=entry(d,k,num);e.videos[id]=Date.now();save(d);
 if(btn){btn.textContent='✓ Watched';btn.disabled=true}var el=document.getElementById('bf-progress-card');if(el&&window.__bfProgressRefresh)window.__bfProgressRefresh()};
window.BFProgressMarkPodcast=function(k,num,series,pnum){var d=load(),e=entry(d,k,num);e.podcasts[series+'|'+pnum]=Date.now();save(d);
 if(window.__bfProgressRefresh)window.__bfProgressRefresh()};
window.BFProgressRecordAnswer=function(k,num,qId,earned,sel){var m=String(qId).match(/-(\d+)$/);if(!m)return;
 var d=load(),e=entry(d,k,num);e.answers[m[1]]=earned;
 if(sel&&sel.length){if(!e.selections)e.selections={};e.selections[m[1]]=sel.slice()}save(d)};
window.BFProgressRecordSelection=function(k,num,qnum,sel){var d=load(),e=entry(d,k,num);
 if(!e.selections)e.selections={};if(sel&&sel.length)e.selections[qnum]=sel.slice();else delete e.selections[qnum];save(d)};
window.BFProgressRecordPosition=function(k,num,key,qnum){var d=load(),e=entry(d,k,num);
 if(!e.positions)e.positions={};e.positions[key]=qnum;save(d)};
// Start Over scope: prune ONLY this lecture's panel resume states, ONLY the
// cleared range (All/Test/Mistakes overlap) — never other lectures or sets.
window.BFProgressPruneResume=function(k,num,lo,hi){try{Object.keys(localStorage)
 .filter(function(x){return x.indexOf('bf-quiz-resume:')===0}).forEach(function(x){
  var st;try{st=JSON.parse(localStorage.getItem(x)||'null')}catch(e){return}
  if(!st||st.metaK!==k||st.metaNum!==num)return;
  ['answered','selections'].forEach(function(f){if(st[f])Object.keys(st[f]).forEach(function(q){
   var n=+q;if(n>=lo&&n<=hi)delete st[f][q]})});
  if(st.pending&&+st.pending.key>=lo&&+st.pending.key<=hi)st.pending=null;
  if(st.range&&lo<=st.range[1]&&hi>=st.range[0]&&typeof st.i==='number'
   &&lo<=st.range[0]+st.i)st.i=Math.max(0,lo-st.range[0]);
  else if(!st.range)st.i=0;
  localStorage.setItem(x,JSON.stringify(st))})}catch(e){}};
window.BFProgressClearAnswers=function(k,num,lo,hi){var d=load(),e=entry(d,k,num);
 Object.keys(e.answers).forEach(function(i){i=+i;if(i>=lo&&i<=hi)delete e.answers[i]});
 if(e.selections)Object.keys(e.selections).forEach(function(i){i=+i;if(i>=lo&&i<=hi)delete e.selections[i]});
 if(e.positions)Object.keys(e.positions).forEach(function(key){var v=+e.positions[key];
  if(v>=lo&&v<=hi)delete e.positions[key]});
 save(d);window.BFProgressPruneResume(k,num,lo,hi)};
window.BFProgressStats=function(k,num,vidTotal,podTotal){var e=window.BFProgressGet(k,num);
 var v=Object.keys(e.videos).length,p=Object.keys(e.podcasts).length;
 var ans=Object.keys(e.answers).length,score=Object.values(e.answers).reduce(function(a,b){return a+b},0);
 var sets=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(function(s){var lo=s*50+1,hi=s*50+50,a=0,sc=0;
  Object.keys(e.answers).forEach(function(i){i=+i;if(i>=lo&&i<=hi){a++;sc+=e.answers[i]}});
  return{set:s+1,answered:a,total:hi-lo+1,score:sc}});
 var pct=Math.round(100*((vidTotal?Math.min(v,vidTotal)/vidTotal:0)+(podTotal?Math.min(p,podTotal)/podTotal:0)+ans/1000)/3);
 return{videos:v,vidTotal:vidTotal||0,podcasts:p,podTotal:podTotal||0,answered:ans,score:score,sets:sets,pct:pct}};
window.BFProgressHtml=function(k,num,vidTotal,podTotal){try{localStorage.setItem('bf-last-lecture',JSON.stringify({k:k,num:num}));window.__bfLastLecture={k:k,num:num};var rec=JSON.parse(localStorage.getItem('bf-recent-lectures')||'[]').filter(function(x){return !(x.k===k&&x.num===num)});rec.unshift({k:k,num:num});localStorage.setItem('bf-recent-lectures',JSON.stringify(rec.slice(0,8)))}catch(e){}var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 window.__bfProgressRefresh=function(){var el=document.getElementById('bf-progress-card');
  if(el)el.outerHTML=window.BFProgressHtml(k,num,vidTotal,podTotal)};
 return '<div class="card" id="bf-progress-card"><div class="eyebrow">YOUR PROGRESS · LECTURE '+num+'</div>'
 +'<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font-size:14px;">'
 +'<span>▶ Videos watched <b>'+s.videos+'/'+s.vidTotal+'</b></span>'
 +'<span>🎧 Podcasts played <b>'+s.podcasts+'/'+s.podTotal+'</b></span>'
 +'<span>✎ Questions answered <b>'+s.answered+'/1000</b></span>'
 +'<span>Score <b>'+s.score+'/'+s.answered+'</b>'+(s.answered?' ('+Math.round(100*s.score/s.answered)+'%)':'')+'</span>'
 +s.sets.map(function(t){return '<span>Test '+t.set+': <b>'+t.answered+'/'+t.total+'</b> · '+t.score+' pts</span>'}).join('')
 +'</div><div style="height:10px;background:#0002;border-radius:99px;margin-top:10px;overflow:hidden">'
 +'<div style="height:100%;width:'+s.pct+'%;background:#c9a227"></div></div>'
 +'<div style="font-size:12px;margin-top:4px;">'+s.pct+'% of this lecture · saved on this device</div></div>'};
window.BFProgressLectureLabel=function(k,num,vidTotal,podTotal){var s=window.BFProgressStats(k,num,vidTotal,podTotal);
 return s.pct+'% · ▶ '+s.videos+'/'+s.vidTotal+' · 🎧 '+s.podcasts+'/'+s.podTotal+' · ✎ '+s.answered+'/1000 · '+s.score+' pts'};
window.BFSubjectProgressLabel=function(k,chapters){var a=0,sc=0,tot=chapters.length*1000;chapters.forEach(function(c){var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);a+=s.answered;sc+=s.score});return '✎ '+a+'/'+tot+' answered · '+sc+' pts'+(a?' · '+Math.round(100*sc/a)+'%':'')};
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
window.BF28_MC_SPLIT={civpro:4,contracts:4,torts:4,busassoc:4,crim:4,evidence:4,conlaw:4,property:4,family:4};
window.BF28LoadLectureMC=function(k,cb){var need=(window.BF_LECTURE_PARTNERS&&window.BF_LECTURE_PARTNERS.subjects[k])?window.BF_LECTURE_PARTNERS.subjects[k].chapters.length:0;
 function ready(){var b=window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k];return b&&(!need||Object.keys(b).length>=need)}
 if(ready())return setTimeout(function(){cb(true)},0);
 if(!window.__bf28McLoading)window.__bf28McLoading={};
 if(!window.__bf28McLoading[k]){window.__bf28McLoading[k]=true;
  var me=[...document.scripts].filter(function(x){return /site2028-ui\.js/.test(x.src)})[0];
  var base=me?me.src.replace(/site2028-ui\.js.*$/,''):'assets/js/';
  var files=['lecture-mc-'+k+'.js'];for(var pi=2;pi<=(window.BF28_MC_SPLIT[k]||1);pi++)files.push('lecture-mc-'+k+pi+'.js');
  files.forEach(function(f){var sc=d.createElement('script');sc.src=base+f;d.head.appendChild(sc)})}
 var t0=Date.now();(function poll(){if(ready())return cb(true);
  if(Date.now()-t0>20000)return cb(false);setTimeout(poll,150)})()};
(function(){var prev=window.getLectureQuestionBank;window.getLectureQuestionBank=function(k,num,title){
 var b=bf28MapBank(k,num);if(b&&b.length===1000)return b;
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
var p=el('div','bf28');p.innerHTML='<button id="bf28x">Close</button><h1>BarForge 2028</h1><p>Grouped by <b>subject → group → lecture</b>. Every lecture has its own YouTube videos, podcasts, and 1,000 multiple-choice questions (select two of six, July 2028 NextGen style). Combined subject tests cover every lecture.</p><div id="bf28main"></div>';d.body.appendChild(p);
p.querySelector('#bf28x').onclick=function(){p.remove()};var m=p.querySelector('#bf28main');
var lp=window.BF_LECTURE_PARTNERS||{subjects:{}};
function counts(v){var vid=0,pod=0;v.chapters.forEach(function(c){vid+=c.videos.length;pod+=c.podcasts.length});return{vid:vid,pod:pod}}
function home(){
 var cards=ORDER.filter(function(k){return lp.subjects[k]}).map(function(k){var v=lp.subjects[k],c=counts(v);
  return '<div class="card"><h3>'+esc(v.name)+'</h3><p><span class="pill">'+v.chapters.length+' lectures</span><span class="pill">▶ '+c.vid+' videos</span><span class="pill">🎧 '+c.pod+' podcasts</span><span class="pill">'+(v.chapters.length*1000)+' MC</span></p>'
  +'<p><span class="pill">200 topics / lecture</span><span class="pill">'+esc(window.BFSubjectProgressLabel(k,v.chapters))+'</span></p><button data-subj="'+k+'">Open lectures</button><button data-combined="'+k+'">Combined subject test</button><button data-comp="'+k+'">Subject comprehensive · 50 MC</button></div>'}).join('');
 var tests=window.BF_SITE_TESTS_2028||[];
 m.innerHTML='<p><span class="pill">189 lectures</span><span class="pill">189,000 MC</span><span class="pill">+450 subject comprehensive</span><span class="pill">1,000 MC / lecture</span><span class="pill">200 topics / lecture</span></p><h2>Subjects</h2><div class="grid">'+cards+'</div>'
 +'<h2>Whole-subject tests (100 per subject)</h2><div class="grid">'+[...new Set(tests.map(function(q){return q.subject}))].map(function(x){return '<div class="card"><h3>'+esc(x)+'</h3><p>'+tests.filter(function(q){return q.subject==x}).length+' questions</p><button data-s="'+esc(x)+'">Start</button></div>'}).join('')
 +'<div class="card"><h3>Combined — All Subjects</h3><p>'+tests.length+' questions</p><button data-s="__all">Start</button></div></div>'
 +'<h2>Resource Gaps Covered</h2><div class="grid">'+(window.BF_RESOURCE_GAPS_2028||[]).map(function(g){return '<div class="card"><h3>'+esc(g.subject)+': '+esc(g.topic)+'</h3><p><b>Rule:</b> '+esc(g.rule)+'</p><p><b>Trap:</b> '+esc(g.trap)+'</p><p>'+esc(g.example)+'</p></div>'}).join('')+'</div>';
 m.querySelectorAll('[data-subj]').forEach(function(b){b.onclick=function(){subject(b.dataset.subj)}});
 m.querySelectorAll('[data-combined]').forEach(function(b){b.onclick=function(){combined(b.dataset.combined)}});
 m.querySelectorAll('[data-comp]').forEach(function(b){b.onclick=function(){compTest(b.dataset.comp)}});
 m.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){quizTests(b.dataset.s)}});
}
function subject(k){var v=lp.subjects[k];var groups=[];v.chapters.forEach(function(c){if(groups.indexOf(c.group)<0)groups.push(c.group)});
 m.innerHTML='<button id="bf28home">← All subjects</button><h2>'+esc(v.name)+' — '+v.chapters.length+' lectures</h2>'
 +'<p><button id="bf28comb">Combined '+esc(v.name)+' test (every lecture)</button><button id="bf28comp">Subject comprehensive · 50 MC (whole subject)</button></p>'
 +groups.map(function(g){return '<div class="group"><h2>'+esc(g)+'</h2><div class="grid">'
  +v.chapters.filter(function(c){return c.group===g}).map(function(c){
   return '<div class="card"><p class="kind">Lecture '+c.num+'</p><h3>'+esc(c.topic)+'</h3>'
   +'<p><span class="pill">▶ '+c.videos.length+' videos</span><span class="pill">🎧 '+c.podcasts.length+' podcasts</span><span class="pill">1,000 MC</span><span class="pill">200 topics</span></p><p><span class="pill">'+esc(window.BFProgressLectureLabel(k,c.num,c.videos.length,c.podcasts.length))+'</span></p>'
   +c.videos.map(function(x){return '<p>▶ <span class="kind">'+esc(x.kind)+'</span><br><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.title)+'</a></p>'}).join('')
   +c.podcasts.map(function(x){return '<p>🎧 <span class="kind">'+esc(x.series)+' '+x.num+'</span><br>'+esc(x.title)+'</p>'}).join('')
   +'<button data-lecture="'+c.num+'">Start 1,000 MC — Lecture '+c.num+'</button><button onclick="BFBookmarkToggle(\''+k+':'+c.num+'\',this)">☆ Bookmark</button></div>'}).join('')
  +'</div></div>'}).join('');
 m.querySelector('#bf28home').onclick=home;
 m.querySelector('#bf28comb').onclick=function(){combined(k)};
 m.querySelector('#bf28comp').onclick=function(){compTest(k)};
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
 var answered=(state&&state.answered)||{},misses=(state&&state.misses)||[];
 var selections=(state&&state.selections)||{},pending=(state&&state.pending)||null;
 // Resume EXACTLY where he finished: saved index + answers + selections.
 // Lecture quizzes take answers/selections authoritatively from lecture
 // progress (shared with the Tests tab), so a Start Over in either surface
 // can never be resurrected by a stale resume state in the other.
 if(meta&&window.BFProgressGet){var prog=window.BFProgressGet(meta.k,meta.num);
  var progA=prog.answers||{},progS=prog.selections||{};answered={};
  qs.forEach(function(q){if(q.qnum&&progA[q.qnum]!==undefined)answered[q.qnum]=progA[q.qnum];
   if(q.qnum&&progS[q.qnum])selections[q.qnum]=progS[q.qnum].slice()});
  if(pending&&answered[pending.key]!==undefined)pending=null}
 function keyOf(q){return q.qnum||q.stem}
 var i=(state&&typeof state.i==='number')?state.i:0;
 if(i<0||i>=qs.length)i=0;
 if(qs.length&&answered[keyOf(qs[i])]!==undefined){var j=i;
  while(j<qs.length&&answered[keyOf(qs[j])]!==undefined)j++;
  if(j<qs.length)i=j;else{i=0;while(i<qs.length&&answered[keyOf(qs[i])]!==undefined)i++}}
 if(!pending&&qs[i]&&answered[keyOf(qs[i])]===undefined&&selections[keyOf(qs[i])])
  pending={key:keyOf(qs[i]),sel:selections[keyOf(qs[i])].slice()};
 var score=Object.keys(answered).reduce(function(a,k2){return a+answered[k2]},0);
 var timed=false,t0=Date.now(),timer=null;
 function save(){try{localStorage.setItem(rkey,JSON.stringify({i:i,score:score,misses:misses,
  answered:answered,selections:selections,pending:pending,
  metaK:meta?meta.k:null,metaNum:meta?meta.num:null,range:meta?meta.range:null}))}catch(e){}}
 function startOver(){if(!confirm('Start over? Your answered questions in this test will be cleared.'))return;
  if(meta&&window.BFProgressClearAnswers){if(meta.range)
    window.BFProgressClearAnswers(meta.k,meta.num,meta.range[0],meta.range[1]);
   else qs.forEach(function(q){if(q.qnum)window.BFProgressClearAnswers(meta.k,meta.num,q.qnum,q.qnum)});
   if(meta.mistakesOnly){try{var sk='bf-mistake-seen:'+meta.k+':'+meta.num;
    var seenM=JSON.parse(localStorage.getItem(sk)||'{}');
    qs.forEach(function(q){delete seenM[q.qnum]});localStorage.setItem(sk,JSON.stringify(seenM))}catch(e){}}}
  answered={};selections={};pending=null;misses=[];score=0;i=0;save();show()}
 function hook(){if(!meta||!window.BFMemoryHook)return '';var c=(lp.subjects[meta.k].chapters||[]).filter(function(x){return x.num===meta.num})[0];
  var h=window.BFMemoryHook(c?c.topic:title);return '<div class="card"><b>🧠 Remember it — '+h.acronym+'</b><br>'+h.hook+'</div>'}
 function show(){clearInterval(timer);
  if(i>=qs.length){save();
   m.innerHTML='<h2>Done — '+esc(title)+'</h2><p>Score '+score+' / '+qs.length+' ('+Math.round(100*score/Math.max(1,qs.length))+'%) · partial credit: one of two correct = 0.5</p>'
   +(meta?'<p>'+window.BFProgressStats(meta.k,meta.num,0,0).sets.map(function(t){return 'Test '+t.set+': '+t.answered+'/'+t.total+' · '+t.score+' pts'}).join(' · ')+'</p>':'')
   +(meta&&meta.mistakePool?'<button id="bf28mist">↻ Mistakes-Only — same issues, new questions</button>':'')
   +'<button id="bf28again">↺ Start Over</button><button id="bf28back">Back</button>';
   m.querySelector('#bf28back').onclick=back;
   m.querySelector('#bf28again').onclick=startOver;
   var mb=m.querySelector('#bf28mist');if(mb)mb.onclick=function(){var pool=meta.mistakePool();
    if(!pool.length){alert('No new same-issue questions left — every variant has been answered.');return}
    runQuiz(title+' — Mistakes-Only (same issue, new questions)',pool,back,meta)};return}
  var q=qs[i],ny=/New York|\bNY\b|CPLR|Penal Law|\bDRL\b|EPTL|RPAPL|\bBCL\b/.test(q.stem+' '+q.explanation+' '+(q.topic||''));
  var setNo=meta?Math.floor(((q.qnum||i+1)-1)/50)+1:0;
  var doneN=Object.keys(answered).length;
  m.innerHTML='<button id="bf28back">Back</button><button id="bf28again">↺ Start Over</button><h2>'+esc(title)+'</h2>'+hook()
  +'<p>'+(doneN?'Resumed — '+doneN+' already answered, '+(qs.length-doneN)+' remaining. ':'')
  +'Question '+(i+1)+' / '+qs.length+(setNo?' · Test set '+setNo+' (50×20)':'')+' · <b>Select exactly two</b>'+(q.topic?' · '+esc(q.topic):'')+(ny?' <span class="pill">NY distinction</span>':'')
  +' <label style="display:inline;background:none;padding:0"><input type="checkbox" id="bf28timed" '+(timed?'checked':'')+'> Timed</label> <span id="bf28clock"></span></p>'
  +'<p style="line-height:1.6">'+esc(q.stem)+'</p>'
  +q.options.map(function(o,j){var on=pending&&String(pending.key)===String(keyOf(q))&&pending.sel.indexOf(j)>=0;
   return '<label><input type="checkbox" value="'+j+'"'+(on?' checked':'')+'> '+esc(o)+'</label>'}).join('')
  +'<button id="bf28check"'+(pending&&String(pending.key)===String(keyOf(q))&&pending.sel.length===2?'':' disabled')+'>'
  +(pending&&String(pending.key)===String(keyOf(q))&&pending.sel.length===2?'Check':'Check (pick 2)')+'</button><div id="bf28exp"></div>';
  m.querySelector('#bf28back').onclick=function(){save();back()};
  m.querySelector('#bf28again').onclick=startOver;
  var tc=m.querySelector('#bf28timed');tc.onchange=function(){timed=tc.checked;t0=Date.now();show()};
  if(timed){var clock=m.querySelector('#bf28clock');timer=setInterval(function(){var sec=Math.floor((Date.now()-t0)/1000);clock.textContent='⏱ '+Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)+' · pace 1.8 min/q'},500)}
  var boxes=[...m.querySelectorAll('input[type=checkbox][value]')],check=m.querySelector('#bf28check');
  boxes.forEach(function(b){b.onchange=function(){var n=boxes.filter(function(x){return x.checked}).length;
   if(n>2)b.checked=false;n=boxes.filter(function(x){return x.checked}).length;
   check.disabled=n!==2;check.textContent=n===2?'Check':'Check (pick 2)';
   var sel=boxes.filter(function(x){return x.checked}).map(function(x){return +x.value});
   pending=sel.length?{key:keyOf(q),sel:sel}:null;save();
   if(meta&&q.qnum&&window.BFProgressRecordSelection)window.BFProgressRecordSelection(meta.k,meta.num,q.qnum,sel)}});
  check.onclick=function(){var sel=boxes.filter(function(x){return x.checked}).map(function(x){return +x.value});
   var hits=q.answer.filter(function(a){return sel.indexOf(a)>=0}).length,earned=hits===2?1:hits===1?0.5:0;
   if(answered[q.qnum||q.stem]===undefined){score+=earned;answered[q.qnum||q.stem]=earned;
    if(earned<1&&misses.indexOf(q.topic)<0)misses.push(q.topic)}
   selections[keyOf(q)]=sel.slice();pending=null;
   if(meta&&meta.mistakesOnly&&q.qnum){try{var sk='bf-mistake-seen:'+meta.k+':'+meta.num;
    var seenM=JSON.parse(localStorage.getItem(sk)||'{}');seenM[q.qnum]=1;localStorage.setItem(sk,JSON.stringify(seenM))}catch(e){}}
   save();
   if(meta&&window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(meta.k,meta.num,'bf28-'+meta.k+'-'+meta.num+'-'+(q.qnum||i+1),earned,sel);
   var trap=(q.explanation.match(/[^.]*\bTrap\b[^.]*\./i)||[''])[0];
   m.querySelector('#bf28exp').innerHTML='<p><b>'+(earned===1?'Correct — 1 pt':earned===0.5?'Partial credit — 0.5 pt (one of two)':'Not quite — 0 pts')+'</b></p>'
   +(trap?'<p>⚠️ <b>Trap first:</b> '+esc(trap)+'</p>':'')+'<p style="line-height:1.6">'+esc(q.explanation)+'</p><button id="bf28next">Next</button>';
   check.disabled=true;m.querySelector('#bf28next').onclick=function(){i++;
    while(i<qs.length&&answered[qs[i].qnum||qs[i].stem]!==undefined)i++;save();show()}};}
 show();p.scrollTop=0;
}
function lectureQuiz(k,num){loadMC(k,function(bank){var raw=bank[String(num)]||[];
 var all=raw.map(function(q,idx){return{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4],qnum:idx+1}});
 var st=window.BFProgressStats(k,num,0,0),prog=window.BFProgressGet(k,num);
 // Mistakes-Only: same issue (topic) as a missed question, but DIFFERENT
 // questions — unanswered variants only, never a question already seen in
 // Mistakes-Only, so tests do not repeat.
 function mistakePool(){var p=window.BFProgressGet(k,num),seenM={};
  try{seenM=JSON.parse(localStorage.getItem('bf-mistake-seen:'+k+':'+num)||'{}')}catch(e){}
  var topics={};all.forEach(function(q){if(p.answers[q.qnum]!==undefined&&p.answers[q.qnum]<1)topics[q.topic]=1});
  return all.filter(function(q){return topics[q.topic]&&p.answers[q.qnum]===undefined&&!seenM[q.qnum]})}
 var missPool=mistakePool();
 var missTopics={};all.forEach(function(q){if(prog.answers[q.qnum]!==undefined&&prog.answers[q.qnum]<1)missTopics[q.topic]=1});
 var c=(lp.subjects[k].chapters||[]).filter(function(x){return x.num===num})[0];
 var h=window.BFMemoryHook?window.BFMemoryHook(c?c.topic:''):null;
 function setBtn(v,answered,total){var rem=total-answered;
  return '<button data-set="'+v+'">'+(answered===0?'Start':rem>0?'Resume · '+rem+' remaining':'Review')+'</button>'
   +(answered?'<button data-over="'+v+'">↺ Start Over</button>':'')}
 m.innerHTML='<button id="bf28back">← Lectures</button><h2>'+esc(lp.subjects[k].name)+' — Lecture '+num+'</h2>'
 +(c?'<p>'+esc(c.topic)+'</p>':'')+(h?'<div class="card"><b>🧠 Remember it — '+h.acronym+'</b><br>'+h.hook+'</div>':'')
 +'<p>1,000 MC · 200 topics · select two of six · answered '+st.answered+'/1000 · '+st.score+' pts · reopening resumes with the remaining questions</p>'
 +'<div class="grid">'
 +'<div class="card"><h3>All 1,000</h3><p>Full lecture test · '+st.answered+'/1000 answered</p>'+setBtn('all',st.answered,1000)+'</div>'
 +st.sets.map(function(t){return '<div class="card"><h3>Test '+t.set+' · '+t.total+' questions</h3><p>'+t.answered+'/'+t.total+' answered · '+t.score+' pts</p>'+setBtn(t.set,t.answered,t.total)+'</div>'}).join('')
 +'<div class="card"><h3>Mistakes-Only</h3><p>Same issues you missed ('+Object.keys(missTopics).length+' topics), different questions — never repeats. '+missPool.length+' new questions ready.</p><button data-set="miss" '+(missPool.length?'':'disabled')+'>Start Mistakes-Only</button></div>'
 +'</div>';
 m.querySelector('#bf28back').onclick=function(){subject(k)};
 m.querySelectorAll('[data-over]').forEach(function(b){b.onclick=function(){var v=b.dataset.over;
  if(!confirm('Start over? Answered questions in '+(v==='all'?'this lecture':'Test '+v)+' will be cleared.'))return;
  var lo=v==='all'?1:(+v-1)*50+1,hi=v==='all'?1000:(+v)*50;
  window.BFProgressClearAnswers(k,num,lo,hi);
  lectureQuiz(k,num)}});
 m.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){var v=b.dataset.set;
  var qs=v==='all'?all:v==='miss'?mistakePool():all.slice((+v-1)*50,(+v)*50);
  var range=v==='all'?[1,1000]:v==='miss'?null:[(+v-1)*50+1,(+v)*50];
  runQuiz(lp.subjects[k].name+' — Lecture '+num+(v==='all'?' (1,000 MC)':v==='miss'?' — Mistakes-Only (same issue, new questions)':' — Test '+v),
   qs,function(){lectureQuiz(k,num)},{k:k,num:num,range:range,mistakesOnly:v==='miss',mistakePool:mistakePool})}});
 p.scrollTop=0})}
function combined(k){loadMC(k,function(bank){var lectures=Object.keys(bank).sort(function(a,b){return a-b});var qs=[];
 for(var r=0;r<20;r++)lectures.forEach(function(n){var q=bank[n][r*50%1000];if(q)qs.push({stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:'Lecture '+n+' · '+q[4]})});
 runQuiz(lp.subjects[k].name+' — Combined (every lecture, '+qs.length+' MC)',qs,function(){subject(k)})})}
function compTest(k){loadMC(k,function(){var raw=(window.BF_SUBJECT_COMP||{})[k]||[];
 var qs=raw.map(function(q,i){return{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4],qnum:i+1}});
 runQuiz(lp.subjects[k].name+' — Subject comprehensive (50 MC, whole subject)',qs,function(){subject(k)})})}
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
 Memory:['Memory hook per lecture','Acronym from lecture title','Trap-first reminder','Review queue (weak lectures)','Hook shown before tests','Repeat podcast one-tap','Summary before script','Chunked 50×20 tests','Select-two always','Explanation every option'],
 Practice:['1,000 MC per lecture','Combined subject test','Whole-subject 100','Mistake-only review','Timed or untimed','Instant feedback','Partial credit shown','Score per test set','Resume answered state','Weak-lecture drill'],
 Progress:['Videos watched count','Podcasts played count','Questions answered /1000','Score and %','Per-set progress','Lecture % bar','Subject progress pills','Saved on device','No account needed','Progress survives reopen'],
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
   return '<div class="card"><h3>'+w.k+' Lecture '+w.num+' — '+w.pct+'%</h3><p>'+w.topic+'</p><button data-weak="'+w.k+':'+w.num+'">Drill 1,000 MC</button></div>'}).join('')+'</div>'
   :'<p>No weak lectures yet — answer questions and lectures under 70% queue here for targeted repair.</p>');
  main.querySelectorAll('[data-weak]').forEach(function(b){b.onclick=function(){var a=b.dataset.weak.split(':');BF28LectureQuiz(a[0],+a[1])}})};
 bar.querySelector('[data-easy="bm"]').onclick=function(){var list=ls('bf-bookmarks')||[];
  main.innerHTML='<h2>★ Bookmarks</h2>'+(list.length?'<div class="grid">'+list.map(function(id){
   return '<div class="card"><h3>'+id+'</h3><button data-bm="'+id+'">Open 1,000 MC</button></div>'}).join('')+'</div>'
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
  +'<button onclick="if(window.BF28LectureQuiz&&window.__bfLastLecture)BF28LectureQuiz(window.__bfLastLecture.k,window.__bfLastLecture.num)">✎ 1,000 MC</button>'
  +'<button onclick="BFBookmarkToggle((window.__bfLastLecture?window.__bfLastLecture.k+\':\'+window.__bfLastLecture.num:\'lecture\'),this)">☆ Bookmark</button></div>';
 card.parentNode.insertBefore(el,card.nextSibling);
}
new MutationObserver(function(){enhancePanel(d.querySelector('.bf28'));enhanceLecture()})
 .observe(d.body,{childList:true,subtree:true});
})();

/* Top-10 improvements: mistake notebook, spaced repetition, weak drill, mistake flashcards,
   audio recap (existing podcasts), NY-vs-federal drill, confidence, exam timer,
   search explanations, 189-lecture heat map. */
(function(){
var d=document;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var css='.bf-top10{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.bf-top10 button{min-height:48px;font-size:15px}'
+'.bf-heat{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px}'
+'.bf-heat button{min-height:44px;border-radius:10px;font-weight:800}'
+'.bf-flash{background:#fff8dc;color:#0a1e3f;border-radius:14px;padding:18px;line-height:1.6;cursor:pointer}'
+'.bf-conf{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.bf-conf button[aria-pressed="true"]{outline:3px solid #fff}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
window.BF_TOP10=['Mistake notebook per lecture','Spaced repetition due queue','Weak-topic drill','Mistake flashcards','Audio recap per lecture (podcasts)','NY vs federal drill','Confidence rating','Exam timer (1.8 min/q)','Search explanations','189-lecture heat map'];
/* 2. Spaced repetition: wrap answer recording; misses due in 1d, correct doubles interval (1/3/7/21 cap) */
var origRecord=window.BFProgressRecordAnswer;
window.BFProgressRecordAnswer=function(k,num,qId,earned,sel){
 if(origRecord)origRecord(k,num,qId,earned,sel);
 var m=String(qId).match(/-(\d+)$/);if(!m)return;
 var srs=ls('bf-srs')||{},id=k+':'+num+':'+m[1],e=srs[id]||{interval:0};
 var conf=window.__bfConfidence||null;
 if(earned<1||conf==='guessed'){e.interval=1}
 else{e.interval=e.interval?Math.min(21,e.interval*3):3}
 e.due=Date.now()+e.interval*86400000;e.earned=earned;e.confidence=conf;srs[id]=e;ls('bf-srs',srs)};
function mistakes(){var prog=ls('bf-lecture-progress-v1')||{},out=[];
 Object.keys(prog).forEach(function(id){var a=prog[id].answers||{};
  Object.keys(a).forEach(function(q){if(a[q]<1){var p=id.split(':');out.push({k:p[0],num:+p[1],qnum:+q,earned:a[q]})}})});return out}
function loadAll(cb){var lp=window.BF_LECTURE_PARTNERS;if(!lp)return cb({});
 var keys=Object.keys(lp.subjects),i=0;
 (function next(){if(i>=keys.length)return cb(window.BF_LECTURE_MC||{});
  window.BF28LoadLectureMC(keys[i++],function(){next()})})()}
function qOf(banks,m){var raw=(banks[m.k]||{})[String(m.num)]||[];var q=raw[m.qnum-1];
 return q?{stem:q[0],options:q[1],answer:q[2],explanation:q[3],topic:q[4]}:null}
function panelMain(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function openLecture(k,num){if(window.BF28LectureQuiz)window.BF28LectureQuiz(k,num)}
/* 1. Mistake notebook per lecture */
function notebook(){var main=panelMain();if(!main)return;var miss=mistakes();
 main.innerHTML='<h2>📓 Mistake notebook</h2><p>'+miss.length+' missed questions, grouped by lecture. Tap a lecture to re-drill its 1,000 MC.</p><div class="grid" id="bf-nb">Loading explanations…</div>';
 loadAll(function(banks){var by={};miss.forEach(function(m){var id=m.k+' Lecture '+m.num;(by[id]=by[id]||[]).push(m)});
  var el=d.getElementById('bf-nb');if(!el)return;
  el.innerHTML=Object.keys(by).length?Object.keys(by).sort().map(function(id){
   return '<div class="card"><h3>'+esc(id)+' — '+by[id].length+' misses</h3>'+by[id].slice(0,8).map(function(m){var q=qOf(banks,m);
    return q?'<p><b>Q'+m.qnum+' · '+esc(q.topic)+'</b><br>'+esc(q.explanation)+'</p>':''}).join('')
   +'<button data-nb="'+by[id][0].k+':'+by[id][0].num+'">Drill this lecture</button></div>'}).join('')
  :'<p>No mistakes yet — answer questions and misses collect here with explanations.</p>';
  el.querySelectorAll('[data-nb]').forEach(function(b){b.onclick=function(){var a=b.dataset.nb.split(':');openLecture(a[0],+a[1])}})})}
/* 2. Due queue */
function dueQueue(){var main=panelMain();if(!main)return;var srs=ls('bf-srs')||{},now=Date.now();
 var due=Object.keys(srs).filter(function(id){return srs[id].due<=now});
 main.innerHTML='<h2>⏰ Spaced repetition — due now ('+due.length+')</h2>'
 +(due.length?'<div class="grid">'+due.slice(0,60).map(function(id){var p=id.split(':');
   return '<div class="card"><h3>'+esc(p[0])+' Lecture '+p[1]+' · Q'+p[2]+'</h3><p>Interval '+srs[id].interval+'d'+(srs[id].confidence?' · confidence: '+esc(srs[id].confidence):'')+'</p><button data-due="'+p[0]+':'+p[1]+'">Review lecture</button></div>'}).join('')+'</div>'
 :'<p>Nothing due. Misses return in 1 day; correct answers return in 3 → 9 → 21 days. Guessed-correct also returns in 1 day.</p>');
 main.querySelectorAll('[data-due]').forEach(function(b){b.onclick=function(){var a=b.dataset.due.split(':');openLecture(a[0],+a[1])}})}
/* 3. Weak-topic drill */
function weakDrill(){var main=panelMain();if(!main)return;var miss=mistakes(),by={};
 miss.forEach(function(m){var id=m.k+':'+m.num;by[id]=(by[id]||0)+1});
 var rows=Object.keys(by).sort(function(a,b){return by[b]-by[a]});
 main.innerHTML='<h2>🎯 Weak-topic drill</h2>'+(rows.length?'<div class="grid">'+rows.slice(0,24).map(function(id){var p=id.split(':');
  return '<div class="card"><h3>'+esc(p[0])+' Lecture '+p[1]+'</h3><p>'+by[id]+' missed questions</p><button data-wd="'+id+'">Drill 1,000 MC</button></div>'}).join('')+'</div>'
 :'<p>No weak topics yet — misses will rank lectures here, most-missed first.</p>');
 main.querySelectorAll('[data-wd]').forEach(function(b){b.onclick=function(){var a=b.dataset.wd.split(':');openLecture(a[0],+a[1])}})}
/* 4. Mistake flashcards */
function flashcards(){var main=panelMain();if(!main)return;var miss=mistakes();
 main.innerHTML='<h2>🃏 Mistake flashcards</h2><div id="bf-fc">Loading…</div>';
 loadAll(function(banks){var cards=miss.map(function(m){return{m:m,q:qOf(banks,m)}}).filter(function(x){return x.q});
  var el=d.getElementById('bf-fc');if(!el)return;
  if(!cards.length){el.innerHTML='<p>No mistake flashcards yet.</p>';return}
  var i=0,flip=false;
  function show(){var c=cards[i];
   el.innerHTML='<p>Card '+(i+1)+' / '+cards.length+' · '+esc(c.m.k)+' Lecture '+c.m.num+'</p>'
   +'<div class="bf-flash" id="bf-flip"><b>'+esc(c.q.topic)+'</b><br>'+(flip?esc(c.q.explanation):esc(c.q.stem)+'<br><i>Tap to reveal rule + trap</i>')+'</div>'
   +'<div class="bf-top10"><button id="bf-prev">← Prev</button><button id="bf-next">Next →</button><button data-fc="'+c.m.k+':'+c.m.num+'">Drill lecture</button></div>';
   el.querySelector('#bf-flip').onclick=function(){flip=!flip;show()};
   el.querySelector('#bf-prev').onclick=function(){i=(i-1+cards.length)%cards.length;flip=false;show()};
   el.querySelector('#bf-next').onclick=function(){i=(i+1)%cards.length;flip=false;show()};
   el.querySelector('[data-fc]').onclick=function(){openLecture(c.m.k,c.m.num)}}
  show()})}
/* 5. Audio recap per lecture (existing podcasts) */
function audioRecap(){var main=panelMain();if(!main)return;var lp=window.BF_LECTURE_PARTNERS;if(!lp)return;
 var last=ls('bf-last-lecture');
 main.innerHTML='<h2>🎧 Audio recap per lecture</h2><p>Existing lecture podcasts — one tap to play, no leaving the page.</p>'
 +Object.keys(lp.subjects).map(function(k){var v=lp.subjects[k];
  return '<h3>'+esc(v.name)+'</h3><div class="grid">'+v.chapters.map(function(c){
   return '<div class="card"><h3>Lecture '+c.num+'</h3><p>'+esc(c.topic)+'</p>'
   +c.podcasts.slice(0,3).map(function(pod){return '<button onclick="bfPlayPodcast(this,\''+esc(pod.series)+'\','+pod.num+')">▶ '+esc(pod.series)+' '+pod.num+'</button>'}).join('')
   +'</div>'}).join('')+'</div>'}).join('');
 if(last)main.insertAdjacentHTML('afterbegin','<p><span class="pill">Last lecture: '+esc(last.k)+' '+last.num+'</span></p>')}
/* 6. NY vs federal drill */
function nyDrill(){var main=panelMain();if(!main)return;
 main.innerHTML='<h2>⚖️ NY vs federal drill</h2><div id="bf-ny">Loading NY-distinction questions…</div>';
 loadAll(function(banks){var el=d.getElementById('bf-ny');if(!el)return;var rows=[];
  Object.keys(banks).forEach(function(k){Object.keys(banks[k]).forEach(function(num){
   banks[k][num].forEach(function(q,i){if(/New York|\bNY\b|CPLR|Penal Law|\bDRL\b|EPTL|RPAPL|\bBCL\b|RPL §/.test(q[0]+' '+q[3]+' '+q[4]))
    rows.push({k:k,num:+num,qnum:i+1,topic:q[4]})})})});
  el.innerHTML='<p>'+rows.length+' NY-distinction questions across all lectures. Tap a lecture to drill.</p><div class="grid">'
  +rows.filter(function(r,i){return i%37===0}).slice(0,36).map(function(r){
   return '<div class="card"><h3>'+esc(r.k)+' Lecture '+r.num+' · Q'+r.qnum+'</h3><p>'+esc(r.topic)+'</p><button data-ny="'+r.k+':'+r.num+'">Drill lecture</button></div>'}).join('')+'</div>';
  el.querySelectorAll('[data-ny]').forEach(function(b){b.onclick=function(){var a=b.dataset.ny.split(':');openLecture(a[0],+a[1])}})})}
/* 9. Search explanations */
function searchExpl(){var main=panelMain();if(!main)return;
 main.innerHTML='<h2>🔎 Search explanations</h2><div class="bf-top10"><input id="bf-sx" type="search" placeholder="e.g. Erie, hearsay, CPLR 3211…" style="flex:1;min-height:48px;font-size:16px;border-radius:12px;padding:10px"><button id="bf-sxb">Search all 189,000</button></div><div id="bf-sxr"></div>';
 function go(){var q=d.getElementById('bf-sx').value.toLowerCase().trim();var el=d.getElementById('bf-sxr');
  if(!q){el.innerHTML='';return}el.innerHTML='Searching…';
  loadAll(function(banks){var rows=[];
   Object.keys(banks).forEach(function(k){Object.keys(banks[k]).forEach(function(num){
    banks[k][num].forEach(function(x,i){if((x[3]+' '+x[4]).toLowerCase().includes(q)&&rows.length<40)
     rows.push({k:k,num:+num,qnum:i+1,topic:x[4],exp:x[3]})})})});
   el.innerHTML=rows.length?'<div class="grid">'+rows.map(function(r){
    return '<div class="card"><h3>'+esc(r.k)+' Lecture '+r.num+' · Q'+r.qnum+'</h3><p><b>'+esc(r.topic)+'</b><br>'+esc(r.exp)+'</p><button data-sx="'+r.k+':'+r.num+'">Drill lecture</button></div>'}).join('')+'</div>'
   :'<p>No explanation matches “'+esc(q)+'”.</p>';
   el.querySelectorAll('[data-sx]').forEach(function(b){b.onclick=function(){var a=b.dataset.sx.split(':');openLecture(a[0],+a[1])}})})}
 d.getElementById('bf-sxb').onclick=go;
 d.getElementById('bf-sx').addEventListener('keydown',function(e){if(e.key==='Enter')go()})}
/* 10. Heat map 189 */
function heatMap(){var main=panelMain();if(!main)return;var lp=window.BF_LECTURE_PARTNERS;if(!lp)return;
 main.innerHTML='<h2>🗺️ Heat map — all 189 lectures</h2><p>Gold = strong · red = weak · grey = not started. Tap any lecture.</p>'
 +Object.keys(lp.subjects).map(function(k){var v=lp.subjects[k];
  return '<h3>'+esc(v.name)+' ('+v.chapters.length+')</h3><div class="bf-heat">'+v.chapters.map(function(c){
   var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);
   var pct=s.answered?Math.round(100*s.score/s.answered):null;
   var bg=pct===null?'#445':pct>=80?'#c9a227':pct>=60?'#b7791f':'#a33';
   return '<button data-heat="'+k+':'+c.num+'" title="'+esc(c.topic)+' — '+(pct===null?'not started':pct+'%, '+s.answered+'/1000')+'" style="background:'+bg+';color:#fff">'+c.num+'</button>'}).join('')+'</div>'}).join('');
 main.querySelectorAll('[data-heat]').forEach(function(b){b.onclick=function(){var a=b.dataset.heat.split(':');openLecture(a[0],+a[1])}})}
function enhanceTop10(p){if(!p||p.querySelector('.bf-top10-bar'))return;
 var main=p.querySelector('#bf28main');if(!main)return;
 var srs=ls('bf-srs')||{},due=Object.keys(srs).filter(function(id){return srs[id].due<=Date.now()}).length;
 var bar=d.createElement('div');bar.className='bf-top10 bf-top10-bar';
 bar.innerHTML='<button data-t10="nb">📓 Mistake notebook</button>'
 +'<button data-t10="due">⏰ Due review ('+due+')</button>'
 +'<button data-t10="weak">🎯 Weak drill</button>'
 +'<button data-t10="fc">🃏 Mistake flashcards</button>'
 +'<button data-t10="audio">🎧 Audio recap</button>'
 +'<button data-t10="ny">⚖️ NY vs federal</button>'
 +'<button data-t10="search">🔎 Search explanations</button>'
 +'<button data-t10="heat">🗺️ Heat map 189</button>';
 main.parentNode.insertBefore(bar,main);
 var fn={nb:notebook,due:dueQueue,weak:weakDrill,fc:flashcards,audio:audioRecap,ny:nyDrill,search:searchExpl,heat:heatMap};
 bar.querySelectorAll('[data-t10]').forEach(function(b){b.onclick=function(){fn[b.dataset.t10]()}})}
/* 7+8. Confidence + exam timer inside every quiz question */
function enhanceQuiz(){var check=d.getElementById('bf28check');
 if(!check||d.getElementById('bf-conf'))return;
 window.__bfConfidence=null;
 var wrap=d.createElement('div');wrap.className='bf-conf';wrap.id='bf-conf';
 wrap.innerHTML='<span><b>Confidence:</b></span>'
 +'<button data-conf="sure" aria-pressed="false">Sure</button>'
 +'<button data-conf="unsure" aria-pressed="false">Unsure</button>'
 +'<button data-conf="guessed" aria-pressed="false">Guessed</button>'
 +'<span id="bf-exam-clock" aria-live="polite">⏱ Exam pace: 1.8 min/question</span>';
 check.parentNode.insertBefore(wrap,check);
 wrap.querySelectorAll('[data-conf]').forEach(function(b){b.onclick=function(){
  window.__bfConfidence=b.dataset.conf;
  wrap.querySelectorAll('[data-conf]').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})}});
 var t0=Date.now(),clock=wrap.querySelector('#bf-exam-clock');
 var iv=setInterval(function(){if(!d.body.contains(clock)){clearInterval(iv);return}
  var sec=Math.floor((Date.now()-t0)/1000),left=108-sec;
  clock.textContent='⏱ '+Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)+(left>=0?' · '+left+'s of exam pace left':' · '+(-left)+'s over exam pace')},500)}
new MutationObserver(function(){enhanceTop10(d.querySelector('.bf28'));enhanceQuiz()})
 .observe(d.body,{childList:true,subtree:true});
})();

/* Next-10 improvements: elimination strike-out, distractor autopsy by error type,
   interleaved 10-question mixed sprint, video timestamp chapters (best effort),
   teach-back voice note, second-chance hint, highlight-to-flashcard,
   transcript/topic search, keyboard shortcuts, offline cache (best effort). */
(function(){
var d=document;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
window.BF_NEXT10=['Elimination / strike-out mode','Distractor autopsy by error type','Interleaved 10-question mixed sprint','Video timestamp chapters','Teach-back voice note','Second-chance hint','Highlight to flashcard','Transcript / topic search','Keyboard shortcuts','Offline cache (best effort)'];
var css='.bf-next10{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.bf-next10 button{min-height:48px;font-size:15px}'
+'.bf-struck{opacity:.45;text-decoration:line-through}'
+'.bf-strike{margin-left:8px;min-height:36px;padding:4px 10px}'
+'.bf-hl-btn{position:fixed;z-index:10001;background:#c9a227;color:#0a1e3f;border:0;border-radius:999px;padding:10px 16px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
function panelMain(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function loadAll(cb){var lp=window.BF_LECTURE_PARTNERS;if(!lp)return cb({});
 var keys=Object.keys(lp.subjects),i=0;
 (function next(){if(i>=keys.length)return cb(window.BF_LECTURE_MC||{});
  window.BF28LoadLectureMC(keys[i++],function(){next()})})()}
function mistakes(){var prog=ls('bf-lecture-progress-v1')||{},out=[];
 Object.keys(prog).forEach(function(id){var a=prog[id].answers||{};
  Object.keys(a).forEach(function(q){if(a[q]<1){var p=id.split(':');out.push({k:p[0],num:+p[1],qnum:+q,earned:a[q]})}})});return out}
/* 2. Distractor autopsy: classify each missed question's trap by error type */
function errorType(q){
 var t=(q[3]+' '+q[4]).toLowerCase();
 if(/new york|\bny\b|cplr|penal law|drl|eptl|rpapl|bcl|rpl/.test(t)&&/federal|fre\b|fr\.|u\.s\.c/.test(t))return 'NY-vs-federal swap';
 if(/\b(days|months|years|deadline|timely|limitations|notice period)\b/.test(t))return 'Timing / deadline';
 if(/\b(standard|scrutiny|reasonable|preponderance|clear and convincing|beyond a reasonable)\b/.test(t))return 'Wrong standard';
 if(/\b(always|never|only|every|none)\b/.test(t))return 'Absolute-word trap';
 if(/\b(plaintiff|defendant|movant|nonmovant|proponent|opponent|buyer|seller|landlord|tenant)\b/.test(t))return 'Wrong party / burden';
 return 'Rule misstatement'}
function autopsy(){var main=panelMain();if(!main)return;var miss=mistakes();
 main.innerHTML='<h2>🔬 Distractor autopsy</h2><p>Your misses grouped by error type — drill the type, not just the topic.</p><div id="bf-au">Loading…</div>';
 loadAll(function(banks){var el=d.getElementById('bf-au');if(!el)return;var by={};
  miss.forEach(function(m){var raw=(banks[m.k]||{})[String(m.num)]||[];var q=raw[m.qnum-1];if(!q)return;
   var ty=errorType(q);(by[ty]=by[ty]||[]).push({m:m,q:q})});
  var types=Object.keys(by).sort(function(a,b){return by[b].length-by[a].length});
  el.innerHTML=types.length?'<div class="grid">'+types.map(function(ty){
   return '<div class="card"><h3>'+esc(ty)+' — '+by[ty].length+'</h3>'+by[ty].slice(0,5).map(function(x){
    return '<p><b>'+esc(x.m.k)+' L'+x.m.num+' Q'+x.m.qnum+' · '+esc(x.q[4])+'</b><br>'+esc(x.q[3])+'</p>'}).join('')
   +'<button data-au="'+by[ty][0].m.k+':'+by[ty][0].m.num+'">Drill lecture</button></div>'}).join('')+'</div>'
  :'<p>No misses yet — autopsy groups your wrong answers by error type once you have some.</p>';
  el.querySelectorAll('[data-au]').forEach(function(b){b.onclick=function(){var a=b.dataset.au.split(':');
   if(window.BF28LectureQuiz)window.BF28LectureQuiz(a[0],+a[1])}})})}
/* 3. Interleaved mixed sprint: 10 questions across subjects */
function sprint(){var main=panelMain();if(!main)return;
 main.innerHTML='<h2>⚡ Mixed sprint — 10 questions, all subjects</h2><div id="bf-sp">Loading…</div>';
 loadAll(function(banks){var el=d.getElementById('bf-sp');if(!el)return;
  var pool=[];Object.keys(banks).forEach(function(k){Object.keys(banks[k]).forEach(function(num){
   banks[k][num].forEach(function(q,i){pool.push({k:k,num:+num,qnum:i+1,q:q})})})});
  var qs=[],used={};while(qs.length<10&&pool.length){var x=pool[Math.floor(Math.random()*pool.length)];
   var id=x.k+':'+x.num+':'+x.qnum;if(!used[id]){used[id]=1;qs.push(x)}}
  var i=0,score=0;
  function show(){if(i>=qs.length){el.innerHTML='<h3>Sprint done — '+score+' / 10</h3><button id="bf-sp-again">Another sprint</button>';
    el.querySelector('#bf-sp-again').onclick=sprint;return}
   var x=qs[i],q=x.q;
   el.innerHTML='<p>Question '+(i+1)+' / 10 · '+esc(x.k)+' Lecture '+x.num+' · <b>Select exactly two</b> · '+esc(q[4])+'</p>'
   +'<p style="line-height:1.6">'+esc(q[0])+'</p>'
   +q[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
   +'<button id="bf-sp-check" disabled>Check (pick 2)</button><div id="bf-sp-exp"></div>';
   var boxes=[].slice.call(el.querySelectorAll('input[type=checkbox][value]')),check=el.querySelector('#bf-sp-check');
   boxes.forEach(function(b){b.onchange=function(){var n=boxes.filter(function(y){return y.checked}).length;
    if(n>2)b.checked=false;n=boxes.filter(function(y){return y.checked}).length;check.disabled=n!==2}});
   check.onclick=function(){var sel=boxes.filter(function(y){return y.checked}).map(function(y){return +y.value});
    var hits=q[2].filter(function(a){return sel.indexOf(a)>=0}).length,earned=hits===2?1:hits===1?0.5:0;
    score+=earned;if(window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(x.k,x.num,'bf28-'+x.k+'-'+x.num+'-'+x.qnum,earned);
    el.querySelector('#bf-sp-exp').innerHTML='<p><b>'+(earned===1?'Correct — 1 pt':earned===0.5?'Partial — 0.5 pt':'Not quite — 0 pts')+'</b></p><p style="line-height:1.6">'+esc(q[3])+'</p><button id="bf-sp-next">Next</button>';
    check.disabled=true;el.querySelector('#bf-sp-next').onclick=function(){i++;show()}}}
  show()})}
/* 4. Video timestamp chapters (best effort: doctrine segments of the main video) */
function timestamps(){var main=panelMain();if(!main)return;var lp=window.BF_LECTURE_PARTNERS;if(!lp)return;
 var last=ls('bf-last-lecture');
 main.innerHTML='<h2>🎬 Video timestamp chapters</h2><p>Jump into the main lecture video by segment (estimated chapters — YouTube opens at that time).</p>'
 +Object.keys(lp.subjects).map(function(k){var v=lp.subjects[k];
  return '<h3>'+esc(v.name)+'</h3><div class="grid">'+v.chapters.map(function(c){
   var vid=c.videos&&c.videos[0];if(!vid)return '';
   var segs=[['0:00 Intro & roadmap',0],['2:00 Governing rule',120],['5:00 Elements / test',300],['8:00 NY distinction & traps',480],['11:00 Worked example',660],['14:00 Recap',840]];
   return '<div class="card"><h3>Lecture '+c.num+'</h3><p>'+esc(c.topic)+'</p>'
   +segs.map(function(s){return '<p><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+esc(vid.id)+'&t='+s[1]+'s">▶ '+s[0]+'</a></p>'}).join('')
   +'</div>'}).join('')+'</div>'}).join('');
 if(last)main.insertAdjacentHTML('afterbegin','<p><span class="pill">Last lecture: '+esc(last.k)+' '+last.num+'</span></p>')}
/* 5. Teach-back voice note */
function teachBack(){var main=panelMain();if(!main)return;var notes=ls('bf-teachback')||[];
 main.innerHTML='<h2>🎙️ Teach-back</h2><p>Explain a rule out loud in your own words — record, listen back, save the note. Teaching it is memorizing it.</p>'
 +'<div class="bf-next10"><button id="bf-tb-rec">● Record</button><button id="bf-tb-stop" disabled>■ Stop</button></div>'
 +'<div id="bf-tb-audio"></div>'
 +'<p><textarea id="bf-tb-text" rows="4" style="width:100%;font-size:16px;border-radius:12px;padding:10px" placeholder="Or type your teach-back here…"></textarea></p>'
 +'<div class="bf-next10"><button id="bf-tb-save">Save note</button><button id="bf-tb-listen">🔊 Listen to my text</button></div>'
 +'<div id="bf-tb-list">'+notes.slice().reverse().map(function(n){return '<div class="card"><p>'+esc(n.when)+'</p><p>'+esc(n.text)+'</p></div>'}).join('')+'</div>';
 var rec=null,chunks=[];
 d.getElementById('bf-tb-rec').onclick=function(){
  if(!navigator.mediaDevices||!window.MediaRecorder){d.getElementById('bf-tb-audio').innerHTML='<p>Recording not supported in this browser — type your teach-back instead.</p>';return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
   rec=new MediaRecorder(stream);chunks=[];
   rec.ondataavailable=function(e){chunks.push(e.data)};
   rec.onstop=function(){stream.getTracks().forEach(function(t){t.stop()});
    var url=URL.createObjectURL(new Blob(chunks,{type:'audio/webm'}));
    d.getElementById('bf-tb-audio').innerHTML='<audio controls src="'+url+'" style="width:100%"></audio><p><a download="teach-back.webm" href="'+url+'">Download voice note</a></p>'};
   rec.start();d.getElementById('bf-tb-stop').disabled=false;
  }).catch(function(){d.getElementById('bf-tb-audio').innerHTML='<p>Microphone blocked — type your teach-back instead.</p>'})};
 d.getElementById('bf-tb-stop').onclick=function(){if(rec)rec.stop();this.disabled=true};
 d.getElementById('bf-tb-save').onclick=function(){var t=d.getElementById('bf-tb-text').value.trim();if(!t)return;
  notes.push({when:new Date().toLocaleString(),text:t});ls('bf-teachback',notes);teachBack()};
 d.getElementById('bf-tb-listen').onclick=function(){var t=d.getElementById('bf-tb-text').value.trim();
  if(t&&window.speechSynthesis)speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}
/* 7. Highlight to flashcard */
function highlightCards(){var main=panelMain();if(!main)return;var cards=ls('bf-highlight-cards')||[];
 main.innerHTML='<h2>🖍️ Highlight flashcards</h2><p>Select any text on the site, tap “Make flashcard”. Cards: '+cards.length+'</p><div id="bf-hc"></div>';
 var el=d.getElementById('bf-hc');if(!cards.length){el.innerHTML='<p>No highlight cards yet.</p>';return}
 var i=0,flip=false;
 function show(){var c=cards[i];
  el.innerHTML='<p>Card '+(i+1)+' / '+cards.length+'</p><div class="bf-flash" id="bf-hc-flip">'
  +(flip?esc(c.text):'<b>'+esc(c.text.slice(0,60))+'…</b><br><i>Tap to reveal full highlight</i>')+'</div>'
  +'<div class="bf-next10"><button id="bf-hc-prev">← Prev</button><button id="bf-hc-next">Next →</button><button id="bf-hc-del">Delete</button></div>';
  el.querySelector('#bf-hc-flip').onclick=function(){flip=!flip;show()};
  el.querySelector('#bf-hc-prev').onclick=function(){i=(i-1+cards.length)%cards.length;flip=false;show()};
  el.querySelector('#bf-hc-next').onclick=function(){i=(i+1)%cards.length;flip=false;show()};
  el.querySelector('#bf-hc-del').onclick=function(){cards.splice(i,1);ls('bf-highlight-cards',cards);highlightCards()}}
 show()}
d.addEventListener('mouseup',function(){setTimeout(function(){
 var sel=window.getSelection(),txt=sel?String(sel).trim():'';
 var old=d.getElementById('bf-hl-btn');if(old)old.remove();
 if(txt.length<12)return;
 var b=d.createElement('button');b.id='bf-hl-btn';b.className='bf-hl-btn';b.textContent='🖍️ Make flashcard';
 var r=sel.getRangeAt(0).getBoundingClientRect();
 b.style.left=Math.max(8,r.left)+'px';b.style.top=Math.max(8,r.top-52)+'px';
 b.onclick=function(){var cards=ls('bf-highlight-cards')||[];
  cards.push({text:txt,when:Date.now()});ls('bf-highlight-cards',cards);
  b.textContent='✓ Saved to highlight flashcards';setTimeout(function(){b.remove()},1200)};
 d.body.appendChild(b)},10)});
/* 8. Transcript / topic search across lectures, podcasts, explanations */
function transcriptSearch(){var main=panelMain();if(!main)return;
 main.innerHTML='<h2>📜 Transcript / topic search</h2><div class="bf-next10"><input id="bf-ts" type="search" placeholder="Search lecture topics, podcast titles, explanations…" style="flex:1;min-height:48px;font-size:16px;border-radius:12px;padding:10px"><button id="bf-tsb">Search</button></div><div id="bf-tsr"></div>';
 function go(){var q=d.getElementById('bf-ts').value.toLowerCase().trim(),el=d.getElementById('bf-tsr');
  if(!q){el.innerHTML='';return}var rows=[],lp=window.BF_LECTURE_PARTNERS;
  if(lp)Object.keys(lp.subjects).forEach(function(k){lp.subjects[k].chapters.forEach(function(c){
   if(c.topic.toLowerCase().includes(q))rows.push({k:k,num:c.num,label:'Lecture topic',text:c.topic});
   (c.podcasts||[]).forEach(function(p){if((p.title||'').toLowerCase().includes(q))
    rows.push({k:k,num:c.num,label:'Podcast · '+p.series+' '+p.num,text:p.title})});
   (c.videos||[]).forEach(function(v){if((v.title||'').toLowerCase().includes(q))
    rows.push({k:k,num:c.num,label:'Video',text:v.title})})})});
  el.innerHTML='Searching explanations too…';
  loadAll(function(banks){Object.keys(banks).forEach(function(k){Object.keys(banks[k]).forEach(function(num){
    banks[k][num].forEach(function(x,i){if(rows.length<60&&(x[3]+' '+x[4]).toLowerCase().includes(q))
     rows.push({k:k,num:+num,label:'Explanation Q'+(i+1)+' · '+x[4],text:x[3]})})})});
   el.innerHTML=rows.length?'<div class="grid">'+rows.slice(0,60).map(function(r){
    return '<div class="card"><h3>'+esc(r.k)+' Lecture '+r.num+'</h3><p><span class="pill">'+esc(r.label)+'</span></p><p>'+esc(r.text)+'</p><button data-ts="'+r.k+':'+r.num+'">Open lecture</button></div>'}).join('')+'</div>'
   :'<p>No matches for “'+esc(q)+'”.</p>';
   el.querySelectorAll('[data-ts]').forEach(function(b){b.onclick=function(){var a=b.dataset.ts.split(':');
    if(window.BF28LectureQuiz)window.BF28LectureQuiz(a[0],+a[1])}})})}
 d.getElementById('bf-tsb').onclick=go;
 d.getElementById('bf-ts').addEventListener('keydown',function(e){if(e.key==='Enter')go()})}
/* 10. Offline cache (best effort) */
function offline(){var main=panelMain();if(!main)return;
 main.innerHTML='<h2>📴 Offline</h2><p>Save the site shell and question banks to this device cache (best effort — videos/podcast audio still stream).</p>'
 +'<div class="bf-next10"><button id="bf-off-save">Save for offline</button></div><div id="bf-off-status"></div>';
 d.getElementById('bf-off-save').onclick=function(){var el=d.getElementById('bf-off-status');
  if(!window.caches){el.innerHTML='<p>Cache API not available in this browser.</p>';return}
  el.innerHTML='Caching…';
  var urls=[location.href];
  [].slice.call(d.scripts).forEach(function(s){if(s.src)urls.push(s.src)});
  var lp=window.BF_LECTURE_PARTNERS;
  if(lp)Object.keys(lp.subjects).forEach(function(k){
   var me=[].slice.call(d.scripts).filter(function(x){return /site2028-ui\.js/.test(x.src)})[0];
   if(me){urls.push(me.src.replace(/site2028-ui\.js.*$/,'lecture-mc-'+k+'.js'));if(window.BF28_MC_SPLIT&&window.BF28_MC_SPLIT[k])urls.push(me.src.replace(/site2028-ui\.js.*$/,'lecture-mc-'+k+'2.js'))}});
  caches.open('barforge-website-offline-v1').then(function(cache){
   var done=0,failed=0;
   return Promise.all(urls.map(function(u){return cache.add(u).then(function(){done++}).catch(function(){failed++})}))
    .then(function(){el.innerHTML='<p>✓ Cached '+done+' files for offline'+(failed?' ('+failed+' could not cache)':'')+'. Progress stays on this device.</p>'});
  }).catch(function(e){el.innerHTML='<p>Offline save failed: '+esc(e.message||e)+'</p>'})}}
/* 1+6+9. In-quiz: elimination strike-out, hint/second-chance, keyboard shortcuts */
function enhanceQuizNext(){var check=d.getElementById('bf28check');
 if(!check||d.getElementById('bf-next10-quiz'))return;
 var labels=[].slice.call(check.parentNode.querySelectorAll('label')).filter(function(l){return l.querySelector('input[type=checkbox][value]')});
 var boxes=labels.map(function(l){return l.querySelector('input[type=checkbox][value]')}).filter(Boolean);
 if(boxes.length!==6)return;
 var wrap=d.createElement('div');wrap.className='bf-next10';wrap.id='bf-next10-quiz';
 wrap.innerHTML='<button id="bf-hint">💡 Hint (second chance)</button><span>Keys: 1–6 pick · X strike · Enter check/next · H hint</span><span id="bf-hint-out"></span>';
 check.parentNode.insertBefore(wrap,check);
 labels.forEach(function(l,j){var b=d.createElement('button');b.className='bf-strike';b.textContent='✕ Strike';
  b.setAttribute('aria-label','Strike out option '+(j+1));
  b.onclick=function(ev){ev.preventDefault();l.classList.toggle('bf-struck');
   if(l.classList.contains('bf-struck')&&boxes[j].checked){boxes[j].checked=false;
    boxes[j].dispatchEvent(new Event('change'))}};
  l.appendChild(b)});
 var hintUsed=false;
 function hint(){if(hintUsed)return;hintUsed=true;
  var exp=d.getElementById('bf28exp');
  d.getElementById('bf-hint-out').textContent='Think: which two statements state the governing rule — and which options swap the standard, party, timing, or NY/federal rule? Strike those first.';
  d.getElementById('bf-hint').disabled=true}
 d.getElementById('bf-hint').onclick=hint;
 wrap.__bfHint=hint;wrap.__bfLabels=labels;wrap.__bfBoxes=boxes}
d.addEventListener('keydown',function(e){
 var tag=(e.target&&e.target.tagName)||'';
 if(tag==='INPUT'&&e.target.type!=='checkbox'||tag==='TEXTAREA'||tag==='SELECT')return;
 var wrap=d.getElementById('bf-next10-quiz');if(!wrap)return;
 var boxes=wrap.__bfBoxes||[],labels=wrap.__bfLabels||[];
 if(/^[1-6]$/.test(e.key)){var b=boxes[+e.key-1];
  if(b&&!labels[+e.key-1].classList.contains('bf-struck')){b.checked=!b.checked;
   b.dispatchEvent(new Event('change'))}e.preventDefault()}
 else if(e.key==='Enter'){var next=d.getElementById('bf28next'),check=d.getElementById('bf28check');
  if(next)next.click();else if(check&&!check.disabled)check.click();e.preventDefault()}
 else if(e.key.toLowerCase()==='h'){if(wrap.__bfHint)wrap.__bfHint()}
 else if(e.key.toLowerCase()==='x'){var sel=boxes.findIndex(function(b){return b.checked});
  if(sel>=0)labels[sel].classList.toggle('bf-struck')}});
function enhanceNext10(p){if(!p||p.querySelector('.bf-next10-bar'))return;
 var main=p.querySelector('#bf28main');if(!main)return;
 var bar=d.createElement('div');bar.className='bf-next10 bf-next10-bar';
 bar.innerHTML='<button data-n10="sprint">⚡ Mixed sprint 10</button>'
 +'<button data-n10="autopsy">🔬 Distractor autopsy</button>'
 +'<button data-n10="ts">🎬 Video chapters</button>'
 +'<button data-n10="teach">🎙️ Teach-back</button>'
 +'<button data-n10="hl">🖍️ Highlight cards</button>'
 +'<button data-n10="search">📜 Transcript search</button>'
 +'<button data-n10="offline">📴 Offline</button>';
 main.parentNode.insertBefore(bar,main);
 var fn={sprint:sprint,autopsy:autopsy,ts:timestamps,teach:teachBack,hl:highlightCards,search:transcriptSearch,offline:offline};
 bar.querySelectorAll('[data-n10]').forEach(function(b){b.onclick=function(){fn[b.dataset.n10]()}})}
new MutationObserver(function(){enhanceNext10(d.querySelector('.bf28'));enhanceQuizNext()})
 .observe(d.body,{childList:true,subtree:true});
})();

/* Combined every-subject 100 MC (distinct website mixed test, 20 cores x 5 variants). */
(function(){var d=document,b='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';
var bin=atob(b),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).text()
.then(function(t){window.BF_COMBINED100=JSON.parse(t)}).catch(function(e){console.error('combined100',e)});
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function run(){var main=d.querySelector('.bf28 #bf28main');if(!main||!window.BF_COMBINED100)return;
 var qs=window.BF_COMBINED100,i=0,score=0;
 function show(){if(i>=qs.length){main.innerHTML='<h2>Combined 100 done — '+score+' / 100</h2><button id="bf-c100-again">Retake</button>';
   main.querySelector('#bf-c100-again').onclick=run;return}
  var q=qs[i];
  main.innerHTML='<h2>🌐 Combined every-subject · 100 MC</h2><p>Question '+(i+1)+' / 100 · <b>Select exactly two</b> · '+esc(q[4])+'</p>'
  +'<p style="line-height:1.6">'+esc(q[0])+'</p>'
  +q[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
  +'<button id="bf-c100-check" disabled>Check (pick 2)</button><div id="bf-c100-exp"></div>';
  var boxes=[].slice.call(main.querySelectorAll('input[type=checkbox][value]')),check=main.querySelector('#bf-c100-check');
  boxes.forEach(function(x){x.onchange=function(){var n=boxes.filter(function(y){return y.checked}).length;
   if(n>2)x.checked=false;n=boxes.filter(function(y){return y.checked}).length;check.disabled=n!==2}});
  check.onclick=function(){var sel=boxes.filter(function(y){return y.checked}).map(function(y){return +y.value});
   var hits=q[2].filter(function(a){return sel.indexOf(a)>=0}).length,earned=hits===2?1:hits===1?0.5:0;score+=earned;
   main.querySelector('#bf-c100-exp').innerHTML='<p><b>'+(earned===1?'Correct — 1 pt':earned===0.5?'Partial — 0.5 pt':'Not quite — 0 pts')+'</b></p><p style="line-height:1.6">'+esc(q[3])+'</p><button id="bf-c100-next">Next</button>';
   check.disabled=true;main.querySelector('#bf-c100-next').onclick=function(){i++;show()}}}
 show()}
function enhance(p){if(!p||p.querySelector('[data-c100]'))return;var bar=p.querySelector('.bf-next10-bar');if(!bar)return;
 var b=d.createElement('button');b.setAttribute('data-c100','1');b.textContent='🌐 Combined 100 (all subjects)';
 b.onclick=run;bar.appendChild(b)}
new MutationObserver(function(){enhance(d.querySelector('.bf28'))}).observe(d.body,{childList:true,subtree:true});
})();

/* Next-10 (2028 set): daily weak-topic queue, rule-map diagrams per lecture,
   essay issue-spotting drill, flashcard audio quiz, trap-pattern report,
   prerequisite arrows, print/PDF test, progress export/import,
   mastery certificate per subject (80%+), exam simulation (timed, no feedback). */
(function(){
var d=document;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
window.BF_NEXT10_V2=['Daily weak-topic queue','Rule-map diagrams per lecture','Essay issue-spotting drill','Flashcard audio quiz','Trap-pattern report','Prerequisite arrows','Print / PDF test','Progress export / import','Mastery certificate per subject (80%+)','Exam simulation (full, timed, no feedback until end)'];
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
var css='.bf-n10v2{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.bf-n10v2 button{min-height:48px;font-size:15px}'
+'.bf-map-node{display:inline-block;background:#123a6e;border:2px solid #c9a22788;border-radius:10px;padding:8px 10px;margin:4px;max-width:230px;vertical-align:top;font-size:13px;line-height:1.35;cursor:pointer;color:#fff;text-align:left}'
+'.bf-map-node.weak{border-color:#ff7b72}.bf-map-node.strong{border-color:#3fb950}.bf-arrow{color:#ffd95e;font-weight:800;margin:0 2px}'
+'.bf-bar{height:12px;background:#0004;border-radius:99px;overflow:hidden}.bf-bar>div{height:100%;background:#c9a227}'
+'.bf-cert{background:#fff8dc;color:#0a1e3f;border:6px double #c9a227;border-radius:16px;padding:28px;text-align:center;margin:14px 0}'
+'.bf-n10v2 select,.bf-n10v2 input,.bf-n10v2 textarea{font-size:16px;border-radius:10px;padding:10px;margin:4px}'
+'@media print{body>*{display:none!important}.bf28{display:block!important;position:static!important;background:#fff!important;color:#000!important}.bf28 button,.bf-n10v2,.bf-top10,.bf-next10,.bf-easy-bar{display:none!important}.bf28 .card{background:#fff!important;color:#000!important;border:1px solid #999}}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
function panelMain(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function subjects(){return (window.BF_LECTURE_PARTNERS||{subjects:{}}).subjects}
function subjOptions(sel){return ORDER.filter(function(k){return subjects()[k]}).map(function(k){
 return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(subjects()[k].name)+'</option>'}).join('')}
function lastLecture(){return ls('bf-last-lecture')||{k:'civpro',num:1}}
function loadOne(k,cb){window.BF28LoadLectureMC(k,function(){cb((window.BF_LECTURE_MC||{})[k]||{})})}
function loadAll(cb){var keys=ORDER.filter(function(k){return subjects()[k]}),i=0;
 (function next(){if(i>=keys.length)return cb(window.BF_LECTURE_MC||{});
  window.BF28LoadLectureMC(keys[i++],function(){next()})})()}
function progress(){return ls('bf-lecture-progress-v1')||{}}
function lecturePicker(id,sel){var last=lastLecture();sel=sel||last;
 return '<div class="bf-n10v2"><select id="'+id+'-subj" aria-label="Subject">'+subjOptions(sel.k)+'</select>'
 +'<input id="'+id+'-num" type="number" min="1" max="29" value="'+sel.num+'" style="width:90px" aria-label="Lecture number">'
 +'<button id="'+id+'-go">Open</button></div>'}
function pickerVal(id){return{k:d.getElementById(id+'-subj').value,num:Math.max(1,+d.getElementById(id+'-num').value||1)}}
function uniqueTopics(raw){var seen={},out=[];raw.forEach(function(q,i){if(!seen[q[4]]){seen[q[4]]=1;out.push({topic:q[4],q:q,qnum:i+1})}});return out}
function topicStats(k,num,raw){var ans=(progress()[k+':'+num]||{}).answers||{},by={};
 raw.forEach(function(q,i){var t=by[q[4]]=by[q[4]]||{topic:q[4],answered:0,score:0,misses:0};
  if(ans[i+1]!==undefined){t.answered++;t.score+=ans[i+1];if(ans[i+1]<1)t.misses++}});return by}
/* generic select-two quiz with immediate feedback (weak queue) */
function runQs(title,qs,back){
 var main=panelMain();if(!main)return;var i=0,score=0;
 function show(){
  if(i>=qs.length){main.innerHTML='<h2>Done — '+esc(title)+'</h2><p>Score '+score+' / '+qs.length+' ('+Math.round(100*score/Math.max(1,qs.length))+'%)</p><button id="bf-v2-back">Back</button>';
   main.querySelector('#bf-v2-back').onclick=back;return}
  var x=qs[i],q=x.q;
  main.innerHTML='<button id="bf-v2-back">Back</button><h2>'+esc(title)+'</h2><p>Question '+(i+1)+' / '+qs.length+' · <b>Select exactly two</b> · '+esc(x.k)+' Lecture '+x.num+' · '+esc(q[4])+'</p>'
  +'<p style="line-height:1.6">'+esc(q[0])+'</p>'
  +q[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
  +'<button id="bf-v2-check" disabled>Check (pick 2)</button><div id="bf-v2-exp"></div>';
  main.querySelector('#bf-v2-back').onclick=back;
  var boxes=[].slice.call(main.querySelectorAll('input[type=checkbox][value]')),check=main.querySelector('#bf-v2-check');
  boxes.forEach(function(b){b.onchange=function(){var n=boxes.filter(function(y){return y.checked}).length;
   if(n>2)b.checked=false;n=boxes.filter(function(y){return y.checked}).length;check.disabled=n!==2}});
  check.onclick=function(){var sel=boxes.filter(function(y){return y.checked}).map(function(y){return +y.value});
   var hits=q[2].filter(function(a){return sel.indexOf(a)>=0}).length,earned=hits===2?1:hits===1?0.5:0;score+=earned;
   if(window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(x.k,x.num,'bf28-'+x.k+'-'+x.num+'-'+x.qnum,earned);
   main.querySelector('#bf-v2-exp').innerHTML='<p><b>'+(earned===1?'Correct — 1 pt':earned===0.5?'Partial — 0.5 pt':'Not quite — 0 pts')+'</b></p><p style="line-height:1.6">'+esc(q[3])+'</p><button id="bf-v2-next">Next</button>';
   check.disabled=true;main.querySelector('#bf-v2-next').onclick=function(){i++;show()}};}
 show();}
/* 1. Daily weak-topic queue */
function weakQueue(){
 var main=panelMain();if(!main)return;
 var today=new Date().toISOString().slice(0,10);
 main.innerHTML='<h2>📅 Daily weak-topic queue — '+today+'</h2><p>Your weakest topics first (misses and low scores), refreshed from your saved answers. Start today\'s 20-question queue or drill a topic\'s lecture.</p><div id="bf-wq">Loading all subjects…</div>';
 loadAll(function(banks){var el=d.getElementById('bf-wq');if(!el)return;
  var prog=progress(),rows=[],missQs=[];
  ORDER.forEach(function(k){var bank=banks[k]||{};
   Object.keys(bank).forEach(function(num){var raw=bank[num],by=topicStats(k,+num,raw),ans=(prog[k+':'+num]||{}).answers||{};
    Object.keys(by).forEach(function(t){var s=by[t];
     if(s.answered>0)rows.push({k:k,num:+num,topic:t,answered:s.answered,score:s.score,misses:s.misses,pct:Math.round(100*s.score/s.answered)})});
    raw.forEach(function(q,i){if(ans[i+1]!==undefined&&ans[i+1]<1)missQs.push({k:k,num:+num,qnum:i+1,q:q,earned:ans[i+1]})})})});
  rows.sort(function(a,b){return a.pct-b.pct||b.misses-a.misses});
  var top=rows.slice(0,20);
  if(!rows.length){el.innerHTML='<p>No answered questions yet — answer a lecture test first and your weak topics will queue here daily.</p>';return}
  el.innerHTML='<p><button id="bf-wq-start">▶ Start today\'s queue ('+Math.min(20,missQs.length)+' missed questions)</button></p>'
  +'<div class="grid">'+top.map(function(r){
   return '<div class="card"><h3>'+esc(r.topic)+'</h3><p>'+esc(subjects()[r.k].name)+' · Lecture '+r.num+' · '+r.pct+'% ('+r.score+'/'+r.answered+') · '+r.misses+' misses</p>'
   +'<div class="bf-bar"><div style="width:'+r.pct+'%"></div></div>'
   +'<button data-wq="'+r.k+':'+r.num+'">Drill lecture</button></div>'}).join('')+'</div>';
  el.querySelectorAll('[data-wq]').forEach(function(b){b.onclick=function(){var a=b.dataset.wq.split(':');
   if(window.BF28LectureQuiz)window.BF28LectureQuiz(a[0],+a[1])}});
  var sb=el.querySelector('#bf-wq-start');
  if(sb)sb.onclick=function(){missQs.sort(function(a,b){return a.earned-b.earned});
   runQs('Daily weak-topic queue — '+today,missQs.slice(0,20),weakQueue)};});}
/* 2. Rule-map diagrams per lecture */
function ruleMap(sel){
 var main=panelMain();if(!main)return;sel=sel||lastLecture();
 main.innerHTML='<h2>🗺️ Rule map — diagram per lecture</h2><p>200 topic nodes in doctrine order, grouped by test (50×20). '
 +'Green = strong, red = weak, gold = not started. Tap a node to drill its lecture; hover/tap title shows the governing rule.</p>'
 +lecturePicker('bf-rm',sel)+'<div id="bf-rm-body">Loading…</div>';
 d.getElementById('bf-rm-go').onclick=function(){ruleMap(pickerVal('bf-rm'))};
 loadOne(sel.k,function(bank){var el=d.getElementById('bf-rm-body');if(!el)return;
  var raw=bank[String(sel.num)]||[];
  if(!raw.length){el.innerHTML='<p>No questions found for that lecture — check the lecture number.</p>';return}
  var topics=uniqueTopics(raw),by=topicStats(sel.k,sel.num,raw);
  var chap=(subjects()[sel.k].chapters||[]).filter(function(c){return c.num===sel.num})[0];
  var html='<h3>'+esc(subjects()[sel.k].name)+' — Lecture '+sel.num+(chap?': '+esc(chap.topic):'')+'</h3>';
  for(var t=0;t<10;t++){
   html+='<div class="group"><h3>Test '+(t+1)+' · topics '+(t*10+1)+'–'+(t*10+10)+'</h3><div>';
   topics.slice(t*10,t*10+10).forEach(function(x,j){
    var s=by[x.topic]||{answered:0,score:0};
    var cls=s.answered?(s.score/s.answered>=0.8?'strong':s.score/s.answered<0.6?'weak':''):'';
    var rule=(x.q[3].split('. Trap:')[0]||'').replace(/^Governing rule — /,'');
    html+=(j?'<span class="bf-arrow">→</span>':'')
     +'<button class="bf-map-node '+cls+'" data-rm-drill="1" title="'+esc(rule)+'"><b>'+(t*10+j+1)+'. '+esc(x.topic)+'</b>'
     +(s.answered?'<br>'+Math.round(100*s.score/s.answered)+'% ('+s.score+'/'+s.answered+')':'<br>not started')+'</button>'});
   html+='</div>'+(t<9?'<p class="bf-arrow">⬇ builds into Test '+(t+2)+'</p>':'')+'</div>';}
  el.innerHTML=html;
  el.querySelectorAll('[data-rm-drill]').forEach(function(b){b.onclick=function(){
   if(window.BF28LectureQuiz)window.BF28LectureQuiz(sel.k,sel.num)}});});}
/* 3. Essay issue-spotting drill */
function essayDrill(sel){
 var main=panelMain();if(!main)return;sel=sel||lastLecture();
 main.innerHTML='<h2>✍️ Essay issue-spotting drill</h2><p>Read the prompt, list every issue you spot (one per line), then reveal the checklist and self-grade. BarForge-created drill — not an official essay.</p>'
 +lecturePicker('bf-es',sel)+'<div id="bf-es-body">Loading…</div>';
 d.getElementById('bf-es-go').onclick=function(){essayDrill(pickerVal('bf-es'))};
 loadOne(sel.k,function(bank){var el=d.getElementById('bf-es-body');if(!el)return;
  var raw=bank[String(sel.num)]||[];if(!raw.length){el.innerHTML='<p>No lecture found — check the number.</p>';return}
  var topics=uniqueTopics(raw),chap=(subjects()[sel.k].chapters||[]).filter(function(c){return c.num===sel.num})[0];
  var daySeed=+new Date().toISOString().slice(0,10).replace(/-/g,'');
  var issues=[];for(var j=0;j<6;j++)issues.push(topics[(daySeed+j*11)%topics.length]);
  el.innerHTML='<div class="card"><h3>Prompt — '+esc(subjects()[sel.k].name)+' Lecture '+sel.num+'</h3>'
  +'<p style="line-height:1.6">A dispute arises in New York touching <b>'+esc(chap?chap.topic:'this lecture')+'</b>. '
  +'Counsel must advise on every doctrine this lecture covers that the facts could raise — elements, standards, '
  +'exceptions, New York distinctions, procedure, and remedies. You have 15 minutes. List the issues before revealing the checklist.</p>'
  +'<textarea id="bf-es-text" rows="8" style="width:100%" placeholder="One issue per line…"></textarea>'
  +'<p><button id="bf-es-reveal">Reveal issue checklist</button> <span id="bf-es-timer"></span></p><div id="bf-es-list"></div></div>';
  var t0=Date.now(),timer=setInterval(function(){var e=d.getElementById('bf-es-timer');
   if(!e){clearInterval(timer);return}
   var sec=Math.floor((Date.now()-t0)/1000);e.textContent='⏱ '+Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)+' / 15:00'},500);
  d.getElementById('bf-es-reveal').onclick=function(){
   var list=d.getElementById('bf-es-list');
   list.innerHTML='<h3>Issue checklist — tick each issue you spotted</h3>'
   +issues.map(function(x,j){var rule=(x.q[3].split('. Trap:')[0]||'').replace(/^Governing rule — /,'');
    return '<label><input type="checkbox" class="bf-es-hit"> <b>'+esc(x.topic)+'</b> — '+esc(rule)+'</label>'}).join('')
   +'<p><button id="bf-es-grade">Grade my spotting</button> <span id="bf-es-score"></span></p>';
   d.getElementById('bf-es-grade').onclick=function(){
    var hits=[].slice.call(list.querySelectorAll('.bf-es-hit')).filter(function(x){return x.checked}).length;
    d.getElementById('bf-es-score').textContent='Spotted '+hits+' / '+issues.length+' issues ('+Math.round(100*hits/issues.length)+'%)'
     +(hits>=5?' — exam-ready spotting.':hits>=3?' — re-drill the missed topics in the rule map.':' — review this lecture, then retry.');};};});}
/* 4. Flashcard audio quiz */
function flashAudio(sel){
 var main=panelMain();if(!main)return;sel=sel||lastLecture();
 main.innerHTML='<h2>🎧 Flashcard audio quiz</h2><p>Listen to the question, say the two correct statements out loud, then flip the card.</p>'
 +lecturePicker('bf-fa',sel)+'<div id="bf-fa-body">Loading…</div>';
 d.getElementById('bf-fa-go').onclick=function(){flashAudio(pickerVal('bf-fa'))};
 loadOne(sel.k,function(bank){var el=d.getElementById('bf-fa-body');if(!el)return;
  var raw=bank[String(sel.num)]||[];if(!raw.length){el.innerHTML='<p>No lecture found — check the number.</p>';return}
  var topics=uniqueTopics(raw),i=0,known=0,seen=0;
  function speak(text){try{if(window.speechSynthesis){speechSynthesis.cancel();
   var u=new SpeechSynthesisUtterance(text);u.rate=0.95;speechSynthesis.speak(u)}}catch(e){}}
  function show(){var x=topics[i%topics.length],q=x.q;
   el.innerHTML='<div class="card"><p class="kind">Card '+(i+1)+' / '+topics.length+' · known '+known+' / '+seen+'</p>'
   +'<h3>'+esc(x.topic)+'</h3><p style="line-height:1.6">'+esc(q[0])+'</p>'
   +q[1].map(function(o,j){return '<p>'+'ABCDEF'[j]+'. '+esc(o)+'</p>'}).join('')
   +'<p><button id="bf-fa-listen">🔊 Listen</button><button id="bf-fa-flip">Flip card</button></p><div id="bf-fa-back"></div></div>';
   d.getElementById('bf-fa-listen').onclick=function(){speak(x.topic+'. '+q[0]+' Options: '+q[1].join('. '))};
   d.getElementById('bf-fa-flip').onclick=function(){
    d.getElementById('bf-fa-back').innerHTML='<p><b>Correct: '+q[2].map(function(a){return 'ABCDEF'[a]}).join(' and ')+'</b></p>'
    +'<p style="line-height:1.6">'+esc(q[3])+'</p>'
    +'<p><button id="bf-fa-know">✓ I knew it</button><button id="bf-fa-learn">↻ Still learning</button></p>';
    d.getElementById('bf-fa-know').onclick=function(){known++;seen++;i++;show()};
    d.getElementById('bf-fa-learn').onclick=function(){seen++;i++;show()};};}
  show();});}
/* 5. Trap-pattern report */
function trapType(q){
 var t=(q[3]+' '+q[4]+' '+q[1].join(' ')).toLowerCase();
 if(/new york|\bny\b|cplr|penal law|\bdrl\b|eptl|rpapl|\bbcl\b|\brpl\b/.test(t)&&/federal|\bfre\b|fr\.|u\.s\.c|constitution/.test(t))return 'NY-vs-federal swap';
 if(/\b(days|months|years|deadline|timely|limitations|notice period|within \d)/.test(t))return 'Timing / deadline trap';
 if(/\b(always|never|only|every|none|automatically|conclusively|regardless)\b/.test(t))return 'Absolute-word / overbreadth trap';
 if(/\b(standard|scrutiny|reasonable|preponderance|clear and convincing|beyond a reasonable|strict|intermediate)\b/.test(t))return 'Wrong standard / scrutiny';
 if(/\b(exception|unless|except|exempt|defense|privilege|waiver|consent)\b/.test(t))return 'Missed exception / defense';
 if(/\b(plaintiff|defendant|movant|nonmovant|proponent|opponent|buyer|seller|landlord|tenant|grantor|grantee)\b/.test(t))return 'Wrong party / burden';
 if(/\b(remedy|damages|injunction|specific performance|rescission|restitution)\b/.test(t))return 'Wrong remedy';
 return 'Rule misstatement'}
function trapReport(){
 var main=panelMain();if(!main)return;
 main.innerHTML='<h2>🪤 Trap-pattern report</h2><p>Your misses grouped by trap pattern — fix the pattern, not just the topic.</p><div id="bf-tr">Loading all subjects…</div>';
 loadAll(function(banks){var el=d.getElementById('bf-tr');if(!el)return;
  var prog=progress(),by={},total=0,topicMiss={};
  ORDER.forEach(function(k){var bank=banks[k]||{};
   Object.keys(bank).forEach(function(num){var ans=(prog[k+':'+num]||{}).answers||{};
    bank[num].forEach(function(q,i){if(ans[i+1]!==undefined&&ans[i+1]<1){total++;
     var ty=trapType(q);by[ty]=(by[ty]||0)+1;
     var tk=k+' L'+num+' · '+q[4];topicMiss[tk]=(topicMiss[tk]||0)+1}})})});
  if(!total){el.innerHTML='<p>No misses yet — your trap patterns will be reported here once you have some.</p>';return}
  var types=Object.keys(by).sort(function(a,b){return by[b]-by[a]});
  var topTopics=Object.keys(topicMiss).sort(function(a,b){return topicMiss[b]-topicMiss[a]}).slice(0,10);
  el.innerHTML='<p><b>'+total+' missed questions</b> · biggest trap: <b>'+esc(types[0])+'</b> ('+Math.round(100*by[types[0]]/total)+'% of misses)</p>'
  +types.map(function(ty){var pct=Math.round(100*by[ty]/total);
   return '<div class="card"><h3>'+esc(ty)+' — '+by[ty]+' ('+pct+'%)</h3><div class="bf-bar"><div style="width:'+pct+'%"></div></div></div>'}).join('')
  +'<h3>Most-missed topics</h3><div class="grid">'+topTopics.map(function(t){
   return '<div class="card"><p><b>'+esc(t)+'</b><br>'+topicMiss[t]+' misses</p></div>'}).join('')+'</div>'
  +'<p><button id="bf-tr-queue">▶ Drill today\'s weak-topic queue</button></p>';
  el.querySelector('#bf-tr-queue').onclick=weakQueue;});}
/* 6. Prerequisite arrows */
var CROSS_PREREQ={busassoc:'contracts',evidence:'civpro',family:'contracts',property:'contracts',crim:'conlaw',conlaw:'civpro'};
function prereq(selK){
 var main=panelMain();if(!main)return;selK=selK||lastLecture().k;
 var v=subjects()[selK];if(!v)return;
 main.innerHTML='<h2>➡️ Prerequisite arrows</h2><p>Lecture order is the prerequisite chain — each lecture builds on the one before it. '
 +'Tap a lecture to open its 1,000 MC. Color shows your progress.</p>'
 +'<div class="bf-n10v2"><select id="bf-pr-subj" aria-label="Subject">'+subjOptions(selK)+'</select><button id="bf-pr-go">Open</button></div>'
 +(CROSS_PREREQ[selK]?'<p>Cross-subject prerequisite: <b>'+esc(subjects()[CROSS_PREREQ[selK]].name)+'</b> <span class="bf-arrow">➜</span> <b>'+esc(v.name)+'</b></p>':'')
 +'<div>'+v.chapters.map(function(c,j){
   var s=window.BFProgressStats?window.BFProgressStats(selK,c.num,c.videos.length,c.podcasts.length):{pct:0,answered:0};
   var cls=s.answered?(s.pct>=60?'strong':s.pct<30?'weak':''):'';
   return (j?'<span class="bf-arrow">➜</span>':'')
   +'<button class="bf-map-node '+cls+'" data-pr="'+c.num+'"><b>L'+c.num+'</b> '+esc(c.topic)+'<br>'+s.pct+'% · '+s.answered+'/1000 answered</button>'}).join('')
 +'</div>';
 d.getElementById('bf-pr-go').onclick=function(){prereq(d.getElementById('bf-pr-subj').value)};
 main.querySelectorAll('[data-pr]').forEach(function(b){b.onclick=function(){
  if(window.BF28LectureQuiz)window.BF28LectureQuiz(selK,+b.dataset.pr)}});}
/* 7. Print / PDF test */
function printTest(sel){
 var main=panelMain();if(!main)return;sel=sel||lastLecture();
 main.innerHTML='<h2>🖨️ Print / PDF test</h2><p>Pick a lecture and test set, generate a printable test with a separate answer key, then Print → Save as PDF.</p>'
 +lecturePicker('bf-pt',sel)
 +'<div class="bf-n10v2"><select id="bf-pt-set" aria-label="Test set">'
 +[1,2,3,4,5,6,7,8,9,10].map(function(n){return '<option value="'+n+'">Test '+n+' (50 questions)</option>'}).join('')
 +'<option value="all">All 1,000 questions</option></select><button id="bf-pt-gen">Generate printable test</button></div>'
 +'<div id="bf-pt-body"></div>';
 d.getElementById('bf-pt-go').onclick=function(){printTest(pickerVal('bf-pt'))};
 d.getElementById('bf-pt-gen').onclick=function(){
  var v=pickerVal('bf-pt'),set=d.getElementById('bf-pt-set').value;
  loadOne(v.k,function(bank){var el=d.getElementById('bf-pt-body');if(!el)return;
   var raw=bank[String(v.num)]||[];if(!raw.length){el.innerHTML='<p>No lecture found — check the number.</p>';return}
   var qs=set==='all'?raw:raw.slice((+set-1)*50,(+set)*50);
   var name=subjects()[v.k].name+' — Lecture '+v.num+(set==='all'?' (all 1,000 MC)':' — Test '+set+' (50 MC)');
   el.innerHTML='<p><button id="bf-pt-print">🖨️ Print / Save as PDF</button></p>'
   +'<div class="card"><h3>'+esc(name)+'</h3><p>Select exactly two of six. BarForge-created, July 2028 NextGen style — not official.</p>'
   +qs.map(function(q,i){return '<p style="line-height:1.55"><b>'+(i+1)+'.</b> '+esc(q[0])+'<br>'
     +q[1].map(function(o,j){return 'ABCDEF'[j]+'. '+esc(o)}).join('<br>')+'</p>'}).join('')
   +'<h3 style="page-break-before:always">Answer key — '+esc(name)+'</h3>'
   +qs.map(function(q,i){return '<p><b>'+(i+1)+': '+q[2].map(function(a){return 'ABCDEF'[a]}).join(', ')+'</b> · '+esc(q[4])+'<br>'+esc(q[3])+'</p>'}).join('')
   +'</div>';
   d.getElementById('bf-pt-print').onclick=function(){window.print()};});};}
/* 8. Progress export / import */
var EXPORT_KEYS=['bf-lecture-progress-v1','bf-bookmarks','bf-recent-lectures','bf-last-lecture','bf-highlight-cards','bf-spaced-repetition'];
function exportImport(){
 var main=panelMain();if(!main)return;
 var data={app:'BarForge website',version:2,exportedAt:new Date().toISOString(),data:{}};
 EXPORT_KEYS.forEach(function(k){var v=ls(k);if(v!==null&&v!==undefined)data.data[k]=v});
 var text=JSON.stringify(data);
 main.innerHTML='<h2>💾 Progress export / import</h2><p>Export saves your answers, bookmarks, and recent lectures from this device. '
 +'Import restores them on another device or browser — it replaces the saved progress listed below.</p>'
 +'<div class="card"><h3>Export</h3><textarea id="bf-ex-text" rows="6" style="width:100%">'+esc(text)+'</textarea>'
 +'<p><button id="bf-ex-dl">⬇ Download progress file</button><button id="bf-ex-copy">Copy export text</button> <span id="bf-ex-msg"></span></p></div>'
 +'<div class="card"><h3>Import</h3><textarea id="bf-im-text" rows="6" style="width:100%" placeholder="Paste exported progress text here…"></textarea>'
 +'<p><input type="file" id="bf-im-file" accept=".json,application/json,text/plain">'
 +'<button id="bf-im-go">Import progress</button> <span id="bf-im-msg"></span></p></div>';
 d.getElementById('bf-ex-dl').onclick=function(){
  var blob=new Blob([text],{type:'application/json'}),a=d.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='barforge-progress-'+new Date().toISOString().slice(0,10)+'.json';
  d.body.appendChild(a);a.click();a.remove();};
 d.getElementById('bf-ex-copy').onclick=function(){
  var ta=d.getElementById('bf-ex-text');ta.select();
  try{navigator.clipboard.writeText(ta.value)}catch(e){try{d.execCommand('copy')}catch(e2){}}
  d.getElementById('bf-ex-msg').textContent='Copied.';};
 var file=d.getElementById('bf-im-file');
 file.onchange=function(){var f=file.files&&file.files[0];if(!f)return;
  var r=new FileReader();r.onload=function(){d.getElementById('bf-im-text').value=String(r.result||'')};r.readAsText(f)};
 d.getElementById('bf-im-go').onclick=function(){
  var msg=d.getElementById('bf-im-msg'),parsed;
  try{parsed=JSON.parse(d.getElementById('bf-im-text').value)}catch(e){msg.textContent='That text is not valid export JSON.';return}
  var payload=parsed&&parsed.data?parsed.data:parsed;
  if(!payload||typeof payload!=='object'||!payload['bf-lecture-progress-v1']){
   msg.textContent='No BarForge progress found in that text.';return}
  var n=0;EXPORT_KEYS.forEach(function(k){if(payload[k]!==undefined){ls(k,payload[k]);n++}});
  msg.textContent='Imported '+n+' progress records — reopen the panel to see your restored progress.';};}
/* 9. Mastery certificate per subject (80%+) */
function certificates(){
 var main=panelMain();if(!main)return;
 var prog=progress();
 var rows=ORDER.filter(function(k){return subjects()[k]}).map(function(k){
  var answered=0,score=0;
  subjects()[k].chapters.forEach(function(c){var a=(prog[k+':'+c.num]||{}).answers||{};
   Object.keys(a).forEach(function(q){answered++;score+=a[q]})});
  var pct=answered?Math.round(100*score/answered):0;
  return{k:k,name:subjects()[k].name,answered:answered,score:score,pct:pct,earned:answered>=50&&pct>=80}});
 main.innerHTML='<h2>🏆 Mastery certificates</h2><p>A subject certificate unlocks at <b>80% or higher</b> across at least 50 answered questions in that subject.</p>'
 +'<div class="bf-n10v2"><input id="bf-cert-name" placeholder="Your name for the certificate" style="min-width:240px"></div>'
 +rows.map(function(r){
  return '<div class="card"><h3>'+esc(r.name)+' — '+r.pct+'%</h3><p>'+r.score+' pts / '+r.answered+' answered'
  +(r.earned?' · <b>Certificate earned</b>':' · '+(r.answered<50?('answer '+(50-r.answered)+' more questions and hold 80%+'):'reach 80% to unlock'))+'</p>'
  +'<div class="bf-bar"><div style="width:'+Math.min(100,r.pct)+'%"></div></div>'
  +(r.earned?'<p><button data-cert="'+r.k+'">🏆 View / print certificate</button></p>':'')+'</div>'}).join('')
 +'<div id="bf-cert-body"></div>';
 main.querySelectorAll('[data-cert]').forEach(function(b){b.onclick=function(){
  var r=rows.filter(function(x){return x.k===b.dataset.cert})[0];
  var name=(d.getElementById('bf-cert-name').value||'').trim()||'BarForge Student';
  d.getElementById('bf-cert-body').innerHTML='<div class="bf-cert"><p>🏆</p><h2>Certificate of Mastery</h2>'
  +'<p>This certifies that</p><h3>'+esc(name)+'</h3>'
  +'<p>has achieved <b>'+r.pct+'% mastery</b> in <b>'+esc(r.name)+'</b><br>'+r.score+' points across '+r.answered+' answered questions</p>'
  +'<p>BarForge 2028 · '+new Date().toISOString().slice(0,10)+'</p>'
  +'<p><button id="bf-cert-print">🖨️ Print / Save as PDF</button></p></div>';
  d.getElementById('bf-cert-print').onclick=function(){window.print()};}});}
/* 10. Exam simulation: full, timed, no feedback until end */
function examSim(){
 var main=panelMain();if(!main)return;
 main.innerHTML='<h2>⏱️ Exam simulation</h2><p>Full timed simulation across every lecture of a subject. '
 +'<b>No feedback until you submit</b> — answers, flags, and the clock only. 1.8 minutes per question.</p>'
 +'<div class="bf-n10v2"><select id="bf-exam-subj" aria-label="Subject">'+subjOptions(lastLecture().k)+'</select>'
 +'<select id="bf-exam-len" aria-label="Length"><option value="50">50 questions · 90 minutes</option>'
 +'<option value="100">100 questions · 180 minutes</option></select>'
 +'<button id="bf-exam-start">Start simulation</button></div><div id="bf-exam-body"></div>';
 d.getElementById('bf-exam-start').onclick=function(){
  var k=d.getElementById('bf-exam-subj').value,len=+d.getElementById('bf-exam-len').value;
  loadOne(k,function(bank){
   var lectures=Object.keys(bank).sort(function(a,b){return a-b}),pool=[];
   lectures.forEach(function(num){bank[num].forEach(function(q,i){pool.push({k:k,num:+num,qnum:i+1,q:q})})});
   if(!pool.length)return;
   /* deterministic spread across lectures and test sets, rotated by date */
   var seed=+new Date().toISOString().slice(0,10).replace(/-/g,''),qs=[];
   for(var j=0;j<len;j++){var idx=Math.floor((j+0.5)*pool.length/len)+seed%97;qs.push(pool[idx%pool.length])}
   var answers=qs.map(function(){return[]}),flags=qs.map(function(){return false}),i=0,done=false;
   var deadline=Date.now()+len*108*1000,timer=null;
   function fmt(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/3600)+':'+('0'+Math.floor(s%3600/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
   function finish(){
    if(done)return;done=true;clearInterval(timer);
    var score=0,rows=qs.map(function(x,j){
     var hits=x.q[2].filter(function(a){return answers[j].indexOf(a)>=0}).length;
     var earned=hits===2?1:hits===1?0.5:0;score+=earned;
     if(window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(x.k,x.num,'bf28-'+x.k+'-'+x.num+'-'+x.qnum,earned);
     return{x:x,sel:answers[j],earned:earned}});
    main.innerHTML='<h2>Exam simulation complete — '+esc(subjects()[k].name)+'</h2>'
    +'<p><b>Score '+score+' / '+len+' ('+Math.round(100*score/len)+'%)</b> · partial credit: one of two correct = 0.5 · answers saved to your progress.</p>'
    +rows.map(function(r,j){
     return '<div class="card"><p><b>'+(j+1)+'. Lecture '+r.x.num+' · '+esc(r.x.q[4])+' — '
     +(r.earned===1?'Correct (1 pt)':r.earned===0.5?'Partial (0.5 pt)':'Incorrect (0 pts)')+'</b></p>'
     +'<p style="line-height:1.55">'+esc(r.x.q[0])+'</p>'
     +r.x.q[1].map(function(o,m){return '<p>'+(r.sel.indexOf(m)>=0?'☑':'☐')+' '+'ABCDEF'[m]+'. '+esc(o)
       +(r.x.q[2].indexOf(m)>=0?' <b>✓ correct</b>':'')+'</p>'}).join('')
     +'<p style="line-height:1.55">'+esc(r.x.q[3])+'</p></div>'}).join('')
    +'<p><button id="bf-exam-again">New simulation</button></p>';
    main.querySelector('#bf-exam-again').onclick=examSim;}
   function show(){
    var x=qs[i],q=x.q,answered=answers.filter(function(a){return a.length===2}).length;
    main.innerHTML='<h2>⏱️ Exam simulation — '+esc(subjects()[k].name)+'</h2>'
    +'<p>Question '+(i+1)+' / '+len+' · answered '+answered+'/'+len+' · <b>time left <span id="bf-exam-clock">'+fmt(deadline-Date.now())+'</span></b> · no feedback until submit</p>'
    +'<p>Lecture '+x.num+' · '+esc(q[4])+' · <b>Select exactly two</b></p>'
    +'<p style="line-height:1.6">'+esc(q[0])+'</p>'
    +q[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"'+(answers[i].indexOf(j)>=0?' checked':'')+'> '+esc(o)+'</label>'}).join('')
    +'<div class="bf-n10v2"><button id="bf-exam-prev"'+(i?'':' disabled')+'>← Prev</button>'
    +'<button id="bf-exam-flag">'+(flags[i]?'🚩 Flagged':'⚐ Flag for review')+'</button>'
    +'<button id="bf-exam-next"'+(i<len-1?'':' disabled')+'>Next →</button>'
    +'<button id="bf-exam-submit">Submit exam</button></div>'
    +'<div>'+qs.map(function(_,j){return '<button data-exam-jump="'+j+'" style="min-width:44px;min-height:44px;margin:2px;'
      +(j===i?'outline:3px solid #ffd95e;':'')+'">'+(j+1)+(flags[j]?'🚩':answers[j].length===2?'✓':'')+'</button>'}).join('')+'</div>';
    var boxes=[].slice.call(main.querySelectorAll('input[type=checkbox][value]'));
    boxes.forEach(function(b){b.onchange=function(){
     var sel=boxes.filter(function(y){return y.checked}).map(function(y){return +y.value});
     if(sel.length>2){b.checked=false;sel=boxes.filter(function(y){return y.checked}).map(function(y){return +y.value})}
     answers[i]=sel;};});
    main.querySelector('#bf-exam-prev').onclick=function(){if(i>0){i--;show()}};
    main.querySelector('#bf-exam-next').onclick=function(){if(i<len-1){i++;show()}};
    main.querySelector('#bf-exam-flag').onclick=function(){flags[i]=!flags[i];show()};
    main.querySelectorAll('[data-exam-jump]').forEach(function(b){b.onclick=function(){i=+b.dataset.examJump;show()}});
    main.querySelector('#bf-exam-submit').onclick=function(){
     var un=answers.filter(function(a){return a.length!==2}).length;
     if(un&&!window.confirm(un+' question(s) do not have exactly two selections. Submit anyway?'))return;
     finish();};
    clearInterval(timer);
    timer=setInterval(function(){var c=d.getElementById('bf-exam-clock');
     if(!c){clearInterval(timer);return}
     var left=deadline-Date.now();c.textContent=fmt(left);
     if(left<=0)finish()},500);}
   show();});};}
function enhanceV2(p){
 if(!p||p.querySelector('.bf-n10v2-bar'))return;
 var main=p.querySelector('#bf28main');if(!main)return;
 var bar=d.createElement('div');bar.className='bf-n10v2 bf-n10v2-bar';
 bar.innerHTML='<button data-v2="weak">📅 Daily weak queue</button>'
 +'<button data-v2="map">🗺️ Rule maps</button>'
 +'<button data-v2="essay">✍️ Essay issue-spotting</button>'
 +'<button data-v2="flash">🎧 Flashcard audio</button>'
 +'<button data-v2="trap">🪤 Trap-pattern report</button>'
 +'<button data-v2="prereq">➡️ Prerequisites</button>'
 +'<button data-v2="print">🖨️ Print / PDF test</button>'
 +'<button data-v2="export">💾 Export / import</button>'
 +'<button data-v2="cert">🏆 Mastery certificates</button>'
 +'<button data-v2="exam">⏱️ Exam simulation</button>';
 main.parentNode.insertBefore(bar,main);
 var fn={weak:weakQueue,map:function(){ruleMap()},essay:function(){essayDrill()},
  flash:function(){flashAudio()},trap:trapReport,prereq:function(){prereq()},
  print:function(){printTest()},export:exportImport,cert:certificates,exam:examSim};
 bar.querySelectorAll('[data-v2]').forEach(function(b){b.onclick=function(){fn[b.dataset.v2]()}});}
new MutationObserver(function(){enhanceV2(d.querySelector('.bf28'))})
 .observe(d.body,{childList:true,subtree:true});
window.BFNext10V2={weakQueue:weakQueue,ruleMap:ruleMap,essayDrill:essayDrill,flashAudio:flashAudio,
 trapReport:trapReport,prereq:prereq,printTest:printTest,exportImport:exportImport,
 certificates:certificates,examSim:examSim};
})();

/* ===== BarForge Quick Tips / Memory Ladders + 10-improvement hub (website, 2026-12-27) =====
   Pattern paraphrased from Gio's Bar_Exam_Quick_Tips_by_Subject.docx (UWorld Legal
   Quick Tips summaries): date chunks, mnemonics, ladders/flowcharts/step tests,
   subject weights. Business Associations + Family Law created in the same pattern
   (not in the source doc). Own storage keys only (bf-qt-*): lecture progress,
   resume state and Mistakes-Only data are never touched. */
(function(){
var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function touch(){var a=ls('bf-qt-activity')||{};a[new Date().toISOString().slice(0,10)]=1;ls('bf-qt-activity',a)}
function speak(text){try{if(!window.speechSynthesis)return false;speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(text);u.rate=0.98;speechSynthesis.speak(u);return true}catch(e){return false}}
function stopSpeak(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}

/* weights: [label, approx % of subject] — MBE outline weights from the source
   doc for the 7 MBE subjects; BusAssoc/Family are BarForge study weights. */
var QT={
civpro:{name:'Civil Procedure',note:'MBE weights: jurisdiction/venue, pretrial and motions are the big three (~22% each).',
 weights:[['Jurisdiction & venue',22],['Pretrial procedures',22],['Motions',22],['Erie / law applied',8],['Jury trials',8],['Verdicts & judgments',8],['Appealability & review',8]],
 chunks:[
  ['Deadline chunks — 14 · 21 · 28 (multiples of 7)',['14 days — answer after a Rule 12 motion is denied; amended pleading after a Rule 12 motion; court-ordered reply to an answer','21 days — answer to the complaint (service not waived); amend as of right after a pleading or Rule 12 motion','28 days — renewed JMOL (Rule 50 — Judgment as a Matter of Law) and new-trial motion (Rule 59 — New Trial) after judgment']],
  ['Deadline chunks — 30 · 60 · 90 (multiples of 30)',['30 days — notice of appeal (civil); answers to interrogatories, document requests, requests for admission','60 days — answer if service was waived; answer by the U.S. government; notice of appeal when the U.S. is a party','90 days — serve summons + complaint after filing']],
  ['Motions by stage — 3 stages',['Pretrial: default judgment, pre-answer (Rule 12) motions, judgment on the pleadings, dismissal, summary judgment (no genuine dispute of material fact + entitled to judgment as a matter of law)','During trial: JMOL — evidence legally insufficient for a reasonable jury','Posttrial: fix trial errors — remember A CRANE']],
  ['A CRANE — posttrial motions',['A — Attorney\u2019s fees','C — Correct a clerical mistake','R — Renewed JMOL','A — Alter or amend the judgment','N — New trial','E — Extraordinary relief (Rule 60(b) — Relief from Judgment)']],
  ['Appellate standards — 3 rungs',['Law \u2192 de novo (no deference)','Fact \u2192 clear error','Discretion \u2192 abuse of discretion']],
  ['Diversity gate — 2 numbers',['Complete diversity: every plaintiff vs every defendant','Amount in controversy: more than $75,000 (exactly $75,000 fails)']]],
 flows:[
  ['Erie flowchart',['Diversity case in federal court? If not, Erie does not apply','Federal law procedural / state law substantive \u2014 if they agree, apply both','Valid federal law directly on point? Apply it if arguably procedural and it does not modify a substantive right','No federal law on point? State law governs if outcome-determinative and no countervailing federal interest (twin aims: no forum-shopping, no inequitable administration)']],
  ['Supplemental jurisdiction — 5 steps',['1. Claim already within original jurisdiction? Hear it on its own','2. Same common nucleus of operative fact as the anchor claim? If not, stop','3. Anchor claim diversity-only? If not, skip to step 5','4. Diversity-only bar (\u00a7 1367(b) — Supplemental Jurisdiction): certain plaintiff claims vs parties joined under Rules 14/19/20/24 that would destroy complete diversity are barred; defendant claims are not (Allapattah: Rule 20 co-plaintiff under $75k OK if complete diversity + one plaintiff meets the amount)','5. Court may still decline (\u00a7 1367(c)): novel/complex state issue, state claim predominates, or all original claims dismissed','Trap: a supplemental claim needs no amount of its own \u2014 $75,000 belongs to diversity']],
  ['Personal jurisdiction ladder',['Long-arm statute first \u2014 does it reach this defendant?','Minimum contacts: purposeful availment of the forum','Relatedness: specific (claim arises from contacts) vs general (at home)','Fairness: burden, forum interest, plaintiff interest, efficiency, shared policies']],
  ['Removal check',['Case could have been filed in federal court originally?','Diversity removal: no defendant is a citizen of the forum state','Clock: 30 days after service; diversity removal generally within 1 year of filing']]],
 ny:'NY flag: CPLR deadlines and service differ from FRCP \u2014 e.g. CPLR 3211 (Motion to Dismiss) practice and CPLR 214 (Personal Injury Limitations, generally 3 years). Do not import federal day-chunks into a CPLR question.'},
contracts:{name:'Contracts',note:'MBE weights: formation and performance/breach/discharge are half the subject. First question always: common law or UCC Article 2 (sale of goods, ~25%)?',
 weights:[['Formation',25],['Performance / breach / discharge',25],['Defenses to enforceability',13],['Content & meaning',13],['Remedies',13],['Third-party rights',13]],
 chunks:[
  ['MYLEGS — Statute of Frauds (signed writing needed)',['M — Marriage (promise in consideration of marriage)','Y — Year (cannot be performed within 1 year)','L — Land (interest in land)','E — Executor (pay estate debts personally)','G — Goods $500 or more (UCC)','S — Suretyship (answer for another\u2019s debt)']],
  ['Formation — 3 elements',['Offer','Acceptance','Consideration (bargained-for exchange)','Mirror-image rule at common law vs UCC 2-207 (Battle of the Forms) for goods']],
  ['Damages — 3 interests',['Expectation: as if performed (the default)','Reliance: as if no contract','Restitution: benefit conferred on the breacher']],
  ['Expectation — 3 parts',['General: value promised \u2212 value received','Consequential: foreseeable special-circumstance loss (Hadley v. Baxendale)','Incidental: reasonable costs of dealing with the breach']],
  ['No contract? — 2 doctrines',['Promise made \u2192 promissory estoppel (promise + reasonable detrimental reliance)','No promise \u2192 quasi-contract (unjust enrichment, restitution of fair value)']],
  ['Mailbox rule — dispatch vs receipt',['Acceptance by mail: effective on dispatch','Rejection by mail: effective only on receipt','Acceptance sent first: contract on dispatch, even if rejection arrives first (estoppel if offeror relied on the rejection)','Rejection sent first: mailbox rule off \u2014 first received controls']]],
 flows:[
  ['Battle of the forms',['Common law: changed terms = rejection + counteroffer (mirror image)','UCC goods: acceptance effective even with changed terms','Conflicting terms between merchants: knock out, UCC gap-fillers fill in','New terms between merchants join the contract unless: offer required assent, material alteration, or timely objection','Nonmerchant involved: changed/new terms are mere proposals']],
  ['Damages ladder',['Valid liquidated-damages clause? Recovery capped at that amount','Otherwise expectation: general + consequential + incidental','Expectation too speculative? Fall back to reliance or restitution']],
  ['Third parties — who can sue?',['Intended beneficiary: can enforce; incidental beneficiary: cannot','Assignment transfers rights; delegation transfers duties (delegator stays liable unless novation)']]],
 ny:'NY flag: General Obligations Law writing requirements and UCC Article 2 in NY \u2014 check NY-specific Statute of Frauds variants before applying MYLEGS mechanically.'},
torts:{name:'Torts',note:'MBE weights: negligence is half the subject \u2014 master duty/breach/causation/damages first.',
 weights:[['Negligence',50],['Intentional torts',17],['Strict / products liability',17],['Other torts (defamation, privacy, nuisance)',17]],
 chunks:[
  ['Negligence — 4 elements',['Duty','Breach','Causation (actual + proximate)','Damages']],
  ['Intentional torts — 7',['Assault','Battery','False imprisonment','Intentional infliction of emotional distress','Trespass to land','Trespass to chattels','Conversion']],
  ['Two kinds of intent',['Purpose: acts to cause the result','Knowledge: substantial certainty the result will follow','Either one satisfies intent \u2014 you never need both']],
  ['Product defects — 3 types',['Manufacturing: deviates from intended design','Design: whole line dangerous (consumer-expectation or risk-utility test)','Failure to warn: no reasonable warning of a foreseeable, unobvious risk (no duty to warn of the obvious)']],
  ['Strict liability — 3 sources',['Abnormally dangerous activities','Animals (wild; domestic with known dangerous propensity)','Defective products']],
  ['Plaintiff fault — 3 regimes',['Pure comparative (MBE default): reduced by fault share, even at 99%','Modified comparative: barred past 50% (some states at 50%)','Contributory: all-or-nothing bar (few jurisdictions left)','Example: $100k, 50/50 fault \u2192 $0 contributory, $50k pure, $50k majority-modified']]],
 flows:[
  ['Negligence step test',['Duty? (foreseeable plaintiff, standard of care)','Breach? (reasonable person / negligence per se)','Actual cause? (but-for / substantial factor)','Proximate cause? (foreseeable type of harm)','Damages + defenses (comparative fault, assumption of risk)']],
  ['Products liability route',['Defect existed when it left the supplier\u2019s control?','Which defect: manufacturing, design, or warning?','Theory: strict liability, negligence, or warranty \u2014 all need a defect']],
  ['Defamation ladder',['False statement of fact about plaintiff','Published to a third party','Fault: negligence (private figure) up to actual malice (public figure/official)','Damages (presumed only in the classic per se categories)']]],
 ny:'NY flag: NY is pure comparative fault (CPLR 1411 — Comparative Negligence) and joint-and-several liability is limited by CPLR Article 16 for noneconomic loss.'},
busassoc:{name:'Business Associations',note:'BarForge-created in the Quick Tips pattern (not an MBE subject; NextGen foundational subject \u2014 agency, partnerships, corporations, LLCs). Study weights below.',
 weights:[['Corporations: formation & governance',30],['Fiduciary duties & litigation',25],['Agency',15],['Partnerships & LLCs',20],['Securities / other',10]],
 chunks:[
  ['Agency — 3 ways authority arises',['Actual authority: express or implied from the principal\u2019s words/conduct to the agent','Apparent authority: principal\u2019s manifestations to the third party','Ratification: principal affirms an unauthorized act with knowledge','Trap: the agent\u2019s own say-so never creates apparent authority']],
  ['Partnership vs corporation vs LLC — liability ladder',['General partnership: partners personally liable, joint and several','LP: limited partners shielded if they stay passive; general partner liable','LLC: members shielded; taxed like a partnership by default','Corporation: shareholders shielded to their investment; double taxation (C corp)']],
  ['Director duties — 2 big ones',['Loyalty: no self-dealing; interested transactions need disinterested approval or fairness','Care: informed, good-faith decision-making (business judgment rule protects it)','Caremark: good-faith oversight systems for mission-critical risks']],
  ['Piercing the veil — checklist',['Alter ego: domination + disregard of formalities (commingling, undercapitalization)','Injustice/fraud if the corporate form is respected','Both prongs needed; mere sole ownership is not enough']],
  ['Shareholder suits — direct vs derivative',['Direct: injury to the shareholder personally (e.g. denied vote/dividend)','Derivative: injury to the corporation; recovery goes to the corporation','Derivative gates: contemporaneous ownership, demand on the board or futility']],
  ['Fundamental changes — vote ladder',['Merger / sale of substantially all assets / dissolution: board + shareholder approval','Dissenters\u2019 appraisal rights for cash-out fundamental changes','Charter amendments: board proposes, shareholders approve']]],
 flows:[
  ['Is the principal bound? — step test',['1. Actual authority? Bound','2. Apparent authority (principal\u2019s manifestations)? Bound','3. Ratification with full knowledge? Bound','4. None: agent personally liable on the contract (breach of implied warranty of authority)','Disclosed vs undisclosed principal decides who else is a party']],
  ['Fiduciary-duty attack ladder',['Business judgment rule presumption first','Rebut: self-interest, bad faith, or grossly uninformed process','Entire fairness if loyalty is breached: fair dealing + fair price','Exculpation clauses can shield care, never loyalty/bad faith']],
  ['Entity choice flowchart',['Need limited liability for all owners? LLC or corporation','Pass-through taxation wanted? LLC / S corp / partnership','Outside investors + stock incentives? Corporation','Default rules you can contract around? LLC operating agreement is king']]],
 ny:'NY flag: BCL (Business Corporation Law) \u2014 e.g. BCL 717 (Director Duty of Care), BCL 720 (Action Against Directors/Officers); NY LLC Law default rules differ from Delaware\u2019s freedom-of-contract model.'},
crim:{name:'Criminal Law & Procedure',note:'MBE weights: constitutional protection of the accused is half the combined subject.',
 weights:[['Constitutional protection of accused',50],['Homicide',13],['Other crimes',13],['Inchoate crimes & parties',13],['General principles',13]],
 chunks:[
  ['Mens rea ladder — 4 levels (MPC)',['Purposely (most culpable)','Knowingly','Recklessly','Negligently (least culpable)']],
  ['Homicide ladder — 5 rungs',['First-degree murder: premeditated/deliberate or enumerated felony murder','Second-degree murder: malice without premeditation','Felony murder: killing during an inherently dangerous felony','Voluntary manslaughter: heat of passion, adequate provocation','Involuntary manslaughter: criminal negligence / misdemeanor-manslaughter']],
  ['Theft crimes — how was it taken?',['Larceny: wrongful taking from another\u2019s possession, intent to permanently deprive','Larceny by trick: misrepresentation gets possession only','False pretenses: misrepresentation gets TITLE','Embezzlement: lawful possession, then conversion','Robbery: larceny + force/intimidation from person or presence (mere snatching is not enough)']],
  ['Inchoate crimes — 3',['Solicitation: asking another to commit a crime','Conspiracy: agreement (+ overt act in most jurisdictions)','Attempt: substantial step toward the crime']],
  ['Warrant exceptions — the big group',['Search incident to lawful arrest','Automobile (probable cause + vehicle)','Plain view','Consent','Exigent circumstances (hot pursuit, emergency, evanescent evidence)','Terry stop and frisk (reasonable suspicion)','Inventory search','Special needs / administrative']],
  ['Exclusionary rule exceptions — 4 + 1',['Good-faith reliance on a warrant','Inevitable discovery','Independent source','Attenuation (taint dissipated)','Plus: impeachment of a testifying defendant']],
  ['Miranda — 2 triggers',['Custody','Interrogation','Both required; invoke silence/counsel unambiguously']],
  ['Search — 2 tests',['Trespass: physical intrusion on a protected area to get information','Katz: violation of a reasonable expectation of privacy']],
  ['Right to counsel — 6th Amendment',['Attaches when formal proceedings begin (indictment, arraignment, initial appearance)','All critical stages','Offense-specific']]],
 flows:[
  ['Conspirator vs accomplice',['Conspiracy IS a crime: agreement (+ overt act); no merger with the target crime','Accomplice liability is NOT a crime: aiding/encouraging with intent = liable as principal','Pinkerton: conspirator liable for co-conspirators\u2019 foreseeable crimes in furtherance','Accomplice: liable for the encouraged crime + foreseeable crimes during it']],
  ['Double jeopardy flowchart',['Same sovereign + same offense + after acquittal/conviction? Barred','Hung jury / most mistrials / defendant-requested mistrial: retrial allowed (unless provoked)','Reversal for insufficient evidence = acquittal: barred','Different sovereign (dual sovereignty), civil penalty, or dismissal before jeopardy attached: no bar','Note: listed on legacy MBE, not a listed NextGen topic']],
  ['4th Amendment step test',['Government action + search/seizure?','Warrant? If not, does an exception fit?','Probable cause / reasonable suspicion at the right level?','Remedy: exclusion, unless an exception saves the evidence']]],
 ny:'NY flag: Penal Law degrees/definitions and CPL procedure (e.g. CPL 710 suppression hearings; NY\u2019s broader right to counsel under People v. Rogers) often beat the federal floor.'},
evidence:{name:'Evidence',note:'MBE weights: relevancy/exclusion is the biggest slice (~33%); hearsay and presentation ~25% each.',
 weights:[['Relevancy & exclusion',33],['Hearsay',25],['Presentation (witnesses, impeachment, opinion)',25],['Privileges & policy exclusions',8],['Writings / recordings / photos',8]],
 chunks:[
  ['Hearsay — 3 steps',['1. Out-of-court statement? (oral, written, or assertive conduct)','2. Offered for the truth of the matter asserted?','3. If yes: exclusion or exception, or it stays out']],
  ['Not hearsay — 2 exclusions',['Opposing party\u2019s statement (admission)','Declarant-witness prior statements: inconsistent under oath, consistent (rebut fabrication / rehabilitate), identification']],
  ['FRE 803 — availability does not matter (core)',['Present sense impression','Excited utterance','Then-existing state of mind','Medical diagnosis/treatment statements','Recorded recollection (FRE 803(5) — Recorded Recollection)','Business records','Public records']],
  ['FRE 804 — declarant must be UNAVAILABLE (4 core)',['Former testimony','Dying declaration (belief of imminent death; cause/circumstances)','Statement against interest','Forfeiture by wrongdoing']],
  ['Unavailability — 5 ways',['Privilege','Refusal despite court order','Lack of memory','Death / illness / infirmity','Absence despite process']],
  ['Refresh vs recorded — memory hook',['Present recollection refreshed (FRE 612 — Writing Used to Refresh Memory): memory returns, witness testifies, record is not the evidence; opponent may inspect/use it','Past recollection recorded (FRE 803(5)): memory does not return; record read in if once known, made/adopted when fresh, and accurate; exhibit only if the adverse party offers it','Hook: cannot refresh in the present \u2192 look to the past']]],
 flows:[
  ['Admissibility ladder',['Relevant? (any tendency to make a fact more/less probable)','FRE 403 — Excluding Relevant Evidence: probative value substantially outweighed by unfair prejudice/confusion/delay?','Character / propensity bar and its exceptions (MIMIC purposes, habit, impeachment)','Hearsay 3-step test','Privilege / policy exclusion (subsequent remedial measures, settlements, plea talks, insurance)','Foundation: authentication, best evidence for writings']],
  ['Impeachment menu',['Prior inconsistent statement','Bias / interest / motive','Sensory or capacity defect','Character for untruthfulness (reputation/opinion; specific acts on cross, no extrinsic proof)','Prior conviction (FRE 609 — Impeachment by Criminal Conviction balancing; crimen falsi automatic)']]],
 ny:'NY flag: NY has no codified evidence code like the FRE \u2014 common-law hearsay exceptions and CPLR Article 45 (Evidence) rules (e.g. CPLR 4518 — Business Records) control.'},
conlaw:{name:'Constitutional Law',note:'MBE weights: individual rights is half the subject; judicial review, separation of powers and federalism ~17% each.',
 weights:[['Individual rights',50],['Judicial review',17],['Separation of powers',17],['Federalism',17]],
 chunks:[
  ['Scrutiny ladder — 3 levels',['Strict: compelling interest + narrowly tailored / least restrictive means (fundamental rights, suspect classes)','Intermediate: important interest + substantially related (quasi-suspect: sex, legitimacy)','Rational basis: legitimate interest + rationally related (everything else)']],
  ['Standing — 3 elements',['Injury in fact (concrete, particularized)','Causation (fairly traceable)','Redressability (ruling likely fixes it)','Plus: no third-party standing, no generalized grievances']],
  ['Commerce power — 3 categories',['Channels of interstate commerce','Instrumentalities (persons/things in commerce)','Activities substantially affecting interstate commerce']],
  ['Speech forums — 4 kinds',['Traditional public + designated public: strict scrutiny for content-based rules','Limited public + nonpublic: reasonable + viewpoint-neutral']],
  ['State action — 2 exceptions',['Public function (traditionally, exclusively a state function)','Significant state involvement / encouragement','Otherwise the Constitution limits government, not private actors']],
  ['FIDO — unprotected speech',['F — Fighting words / true threats','I — Incitement of violence or crime','D — Defamation','O — Obscenity']],
  ['Political question — 2 markers + 8 classics',['Textually committed to another branch, OR no judicially manageable standards \u2192 dismiss','Classics: foreign-government recognition, ambassadors, war/hostilities, partisan gerrymandering, republican-form guarantee, tribal recognition, impeachment rules, amendment ratification']],
  ['11th Amendment immunity — escape routes',['State consents; Congress abrogates under 13th/14th/15th Amendment enforcement (never commerce/copyright powers alone)','Official sued for injunctive/declaratory relief (Ex parte Young)','Damages paid by the official personally; prospective relief from the treasury','No immunity: suits by the U.S. or another state, local governments, bankruptcy']]],
 flows:[
  ['Free speech — 4 steps',['1. Category: unprotected (FIDO), commercial, or protected','2. Unprotected: freely regulated, analysis ends','3. Commercial: fraud/unlawful = unprotected; else intermediate scrutiny (directly advances a substantial interest, narrowly tailored)','4. Protected: content-neutral TPM = intermediate + ample alternatives; content-based = strict scrutiny']],
  ['Equal protection — 4 steps',['1. Government discrimination between similarly situated persons?','2. Actor: federal \u2192 5th Amendment; state/local \u2192 14th Amendment','3. Fundamental right, suspect class, or quasi-suspect class?','4. Matching scrutiny; burden sits with government (strict/intermediate) or challenger (rational basis)']],
  ['Due process ladder',['Life, liberty, or property interest?','Procedural: notice + hearing scaled by Mathews balancing','Substantive: fundamental right \u2192 strict; otherwise rational basis']]],
 ny:'NY flag: NY Constitution Article I rights (speech, search, counsel) are often read more protectively than the federal floor \u2014 flag NY-first analysis in essays.'},
property:{name:'Real Property',note:'MBE weights: five even slices ~20% each \u2014 ownership, rights in land, real-estate contracts, mortgages, titles. Technical vocabulary is the trap.',
 weights:[['Ownership (estates, future interests, cotenancy, landlord-tenant)',20],['Rights in real property (easements, covenants, licenses)',20],['Real estate contracts',20],['Mortgages & security devices',20],['Titles (recording acts, adverse possession)',20]],
 chunks:[
  ['OCEAN — adverse possession (also A-COEH)',['O — Open and notorious','C — Continuous','E — Exclusive','A — Actual','N — Nonpermissive / hostile','For the full statutory period (A-COEH: Actual, Continuous, Open/notorious, Exclusive, Hostile)']],
  ['PING — easement creation (4 ways)',['P — Prescription (use like adverse possession)','I — Implication (prior existing use / quasi-easement)','N — Necessity (landlocked)','G — Grant (express, signed writing)']],
  ['Present estates — the main group',['Fee simple absolute (largest estate)','Defeasible fees (3): determinable; subject to condition subsequent; subject to executory limitation','Life estate','Fee tail (historical)']],
  ['Future interests — 2 holders',['Kept by grantor: reversion, possibility of reverter, right of entry','In a third party: remainder (vested/contingent), executory interest (shifting/springing)']],
  ['Remainders — vested or contingent?',['Vested: no condition precedent + identifiable living holder','Contingent: condition precedent and/or unknown/unborn holder','Grantor keeps what remains = reversion; third party gets it = remainder']],
  ['Recording acts — 3 types, read the statute',['Race: first to record wins (\u201cfirst record\u201d)','Notice: later BFP without notice wins (\u201cwithout notice / in good faith\u201d)','Race-notice: BFP without notice who records first wins (both phrases)','Protects only subsequent purchasers \u2014 gift/will/lien takers fall back to first-in-time']],
  ['Foreclosure proceeds — pay in this order',['1. Expenses of the sale','2. The mortgage being foreclosed','3. Junior liens, in priority order','4. Debtor \u2014 only any surplus','Senior liens survive and stay on the land; foreclosed + junior liens are extinguished','Example: $100k sale, $10k expenses, $60k mortgage, juniors $20k/$15k/$15k \u2192 first junior paid in full, second gets $10k, third and debtor get $0']],
  ['Landlord-tenant — 4 tenancies',['Term of years: fixed end date, no notice needed','Periodic: rolls until proper notice (usually one period)','Tenancy at will: either side ends it','Tenancy at sufferance: holdover; landlord elects eviction or new tenancy','Implied warranty of habitability: residential, generally non-waivable']],
  ['Covenants — real vs equitable servitude',['Real covenant (damages): writing, intent, touch and concern, privity (horizontal + vertical), notice','Equitable servitude (injunction): writing, intent, touch and concern, notice \u2014 no privity needed','Common scheme + notice can imply a reciprocal negative servitude']],
  ['Mortgages — title vs lien theory',['Lien theory (majority/NY): mortgagor keeps title, mortgagee has a lien','Title theory: mortgagee holds title until paid','Equity of redemption: pay off before foreclosure sale; clogging it is void','Purchase-money mortgage beats earlier liens of the buyer']],
  ['RAP — Rule Against Perpetuities',['No interest is good unless it must vest, if at all, within lives in being + 21 years','Watch contingent remainders, executory interests, options, rights of first refusal','Class gifts: all-or-nothing \u2014 one bad member can poison the class','Modern wait-and-see / USRAP reforms soften the common-law rule']],
  ['Real-estate contracts — chunks',['Statute of Frauds: signed writing with parties, land, price (MYLEGS \u201cL\u201d)','Marketable title: free from reasonable doubt; encumbrances/defects breach it','Equitable conversion: risk of loss on the buyer after signing (majority rule)','Time is of the essence only if stated or made so by notice','Remedy: specific performance (land is unique); seller gets damages']],
  ['Ouster of a cotenant',['Ouster: wrongfully refusing a cotenant access to the co-owned property','Needed before a cotenant can adversely possess against the others (+ notice)','Trap: mere sole possession/use is NOT ouster \u2014 living there alone while the other is abroad ousts nobody']]],
 flows:[
  ['Title dispute flowchart',['1. Who took first in time? (common-law baseline)','2. Is the later taker a subsequent purchaser for value? Gift/will/lien \u2192 first-in-time controls','3. Read the recording statute\u2019s words: race, notice, or race-notice','4. Notice check: actual, record (chain of title), inquiry','5. Apply the act: first to record and/or BFP without notice wins']],
  ['Easement scope ladder',['Creation (PING) \u2192 scope set by the grant/prior use','Reasonable use, no unreasonable burden increase','Termination: release, merger, abandonment (act + intent), prescription, necessity ends']],
  ['Foreclosure ladder',['Default \u2192 acceleration (if clause) \u2192 judicial or power-of-sale foreclosure','Proceeds waterfall: expenses \u2192 foreclosed mortgage \u2192 juniors by priority \u2192 debtor surplus','Deficiency judgment vs anti-deficiency statutes; redemption rights vary']]],
 ny:'NY flag: RPL (Real Property Law) \u2014 NY is race-notice (RPL 291 — Recording Act) and lien-theory; RPAPL governs foreclosure/eviction; NY warranty of habitability is RPL 235-b.'},
family:{name:'Family Law',note:'BarForge-created in the Quick Tips pattern (NextGen foundational subject; first tested July 2028 in NY). Study weights below.',
 weights:[['Marriage & divorce grounds/procedure',20],['Property division & support',30],['Child custody & visitation',25],['Child support & parentage',15],['Adoption / assisted reproduction / other',10]],
 chunks:[
  ['Marriage validity — checklist',['License + solemnization (formalities vary; defects often forgiven if parties believed they were married)','Capacity: age, no existing marriage, not too closely related','Common-law marriage: only where recognized, and only if formed there','Void (bigamy, incest) vs voidable (fraud, duress, underage)']],
  ['Divorce — grounds ladder',['No-fault: irretrievable breakdown / living separate and apart (now everywhere)','Fault grounds where retained: adultery, cruelty, desertion, imprisonment','Defenses to fault: condonation, connivance, recrimination, collusion','Jurisdiction: domicile of one spouse for status; personal jurisdiction for money orders']],
  ['Property division — 2 systems',['Equitable distribution (majority/NY): fair, not necessarily equal; marital property split by factors','Community property: 50/50 of community assets','Marital vs separate: acquired during marriage vs gift/inheritance/premarital (commingling/transmutation traps)','Professional licenses/degrees: NY treats enhanced earning capacity as marital (O\u2019Brien)']],
  ['Spousal support — types',['Temporary (pendente lite) during the case','Rehabilitative: time to become self-supporting','Reimbursement: repaid contributions (e.g. put spouse through school)','Permanent/durational: long marriage, limited earning capacity','Ends on death/remarriage; modifiable on substantial change (unless agreed otherwise)']],
  ['Custody — best interests factors',['Child\u2019s wishes (weight by age/maturity), parents\u2019 wishes, relationships, adjustment to home/school','Health, stability, any domestic violence or abuse','Primary caretaker history; willingness to foster the other parent\u2019s relationship','Joint legal vs sole; physical custody and visitation schedules']],
  ['Child support — chunks',['Guidelines: income-shares (majority) or percentage-of-income model','Both parents\u2019 duty; cannot be bargained away by the parents','Modification: substantial change in circumstances; no retroactive modification of arrears','Enforcement: wage withholding, contempt, UIFSA for interstate orders']],
  ['Parentage & adoption',['Presumption of legitimacy for a child born during marriage','Paternity: acknowledgment, genetic testing, estoppel by holding out','Adoption: consent or termination of parental rights (unfitness/abandonment), best interests','Assisted reproduction: intent-based parentage statutes vary']]],
 flows:[
  ['Divorce case flowchart',['1. Jurisdiction: domicile (status) + personal jurisdiction (support/property)','2. Grounds: no-fault waiting period or fault proof','3. Classify property: marital vs separate','4. Divide equitably / 50-50 community','5. Support: spousal factors, then child-support guidelines','6. Custody: best interests; parenting plan']],
  ['Custody modification ladder',['Substantial change in circumstances since the order?','Then best interests anew','Relocation: notice, reason, impact on the other parent\u2019s time','Third parties: parents presumed fit; nonparent needs extraordinary circumstances (NY: Bennett v. Jeffreys)']],
  ['Premarital agreement test',['Voluntary, no duress','Fair disclosure (or valid waiver)','Not unconscionable at signing (some states also at enforcement)','Child custody/support terms never bind the court']]],
 ny:'NY flag: DRL (Domestic Relations Law) \u2014 DRL 170 (Divorce Grounds, incl. no-fault breakdown), DRL 236 (Equitable Distribution), DRL 240 (Custody/Support); NY maintenance guidelines formula.'}
};
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
window.BF_QUICKTIPS=QT;

var css='.bf-qt .ladder{margin:8px 0}.bf-qt .rung{background:#ffffff14;border-left:4px solid #c9a227;border-radius:8px;padding:8px 10px;margin:6px 0}'
+'.bf-qt .arrow{text-align:center;color:#ffd95e;font-weight:800;line-height:1}'
+'.bf-qt .wbar{height:12px;background:#0004;border-radius:99px;overflow:hidden;margin:2px 0 8px}.bf-qt .wfill{height:100%;background:#c9a227}'
+'.bf-qt .flip{min-height:120px;display:flex;flex-direction:column;justify-content:center;text-align:center;cursor:pointer}'
+'.bf-qt input[type=search]{flex:1;min-height:48px;font-size:16px;border-radius:12px;padding:10px;min-width:200px}'
+'.bf-qt .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

function ladder(steps){return '<div class="ladder">'+steps.map(function(s,i){
 return (i?'<div class="arrow">\u2193</div>':'')+'<div class="rung">'+esc(s)+'</div>'}).join('')+'</div>'}
function cardsOf(k){var q=QT[k],out=[];
 q.chunks.forEach(function(c){out.push({front:c[0],back:c[1].join(' \u00b7 ')})});
 q.flows.forEach(function(f){out.push({front:f[0]+' \u2014 step test',back:f[1].join(' \u2192 ')})});
 return out}
function subjectSpeech(k){var q=QT[k];
 return q.name+'. '+q.note+' Memory chunks: '+q.chunks.map(function(c){
  return c[0]+': '+c[1].join('. ')}).join('. ')}

function hubHtml(){
 return '<div class="bf-qt"><h2>\u26a1 Quick Tips / Memory Ladders</h2>'
 +'<p>Date chunks, mnemonics (A CRANE \u00b7 MYLEGS \u00b7 FIDO \u00b7 PING \u00b7 OCEAN), ladders, flowcharts and step tests for all 9 subjects \u2014 paraphrased study pattern; Business Associations + Family Law built the same way. Tap a subject, flip memory cards, run the drill, or listen.</p>'
 +'<div class="row"><input id="bf-qt-search" type="search" placeholder="Global search: tips, ladders, lectures, podcasts\u2026 e.g. PING, Erie, foreclosure" aria-label="Global search"><button id="bf-qt-search-btn">Search</button><button id="bf-qt-stop">\u23f9 Stop audio</button></div>'
 +'<div id="bf-qt-results"></div>'
 +'<h2>Subjects</h2><div class="grid">'+ORDER.map(function(k){var q=QT[k];
   return '<div class="card"><h3>'+esc(q.name)+'</h3><p>'+esc(q.note)+'</p>'
   +'<p><span class="pill">'+q.chunks.length+' memory chunks</span><span class="pill">'+q.flows.length+' flowcharts</span><span class="pill">'+cardsOf(k).length+' memory cards</span></p>'
   +'<button data-qt-subj="'+k+'">Open Quick Tips</button><button data-qt-drill="'+k+'">🃏 Card drill</button><button data-qt-listen="'+k+'">🎧 Listen</button></div>'}).join('')+'</div>'
 +'<h2>10 improvements \u2014 one tap</h2><div class="grid">'
 +[['weakmap','🗺\uFE0F Weakness map'],['sim','\u23F1\uFE0F NextGen simulator'],['weak1','🎯 One-tap weak review'],['essay','\u270D\uFE0F Essay issue drill'],['ny','\u2696\uFE0F NY distinctions'],['hooks','🧠 Memory hooks (Quick Tips)'],['conf','📊 Confidence calibration'],['audioweak','🎧 Audio weak recap'],['gsearch','🔎 Global search'],['streak','🔥 Streak / mastery']]
   .map(function(x){return '<div class="card"><button data-qt-imp="'+x[0]+'">'+x[1]+'</button></div>'}).join('')
 +'</div><div id="bf-qt-imp-body"></div></div>'}

function wireHub(m){
 m.querySelectorAll('[data-qt-subj]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtSubj)}});
 m.querySelectorAll('[data-qt-drill]').forEach(function(b){b.onclick=function(){drillView(b.dataset.qtDrill)}});
 m.querySelectorAll('[data-qt-listen]').forEach(function(b){b.onclick=function(){touch();
   if(!speak(subjectSpeech(b.dataset.qtListen)))b.textContent='Audio unavailable in this browser'}});
 var stop=m.querySelector('#bf-qt-stop');if(stop)stop.onclick=stopSpeak;
 var sb=m.querySelector('#bf-qt-search-btn');if(sb)sb.onclick=function(){globalSearch(m)};
 var si=m.querySelector('#bf-qt-search');if(si)si.addEventListener('keydown',function(e){if(e.key==='Enter')globalSearch(m)});
 m.querySelectorAll('[data-qt-imp]').forEach(function(b){b.onclick=function(){improvement(b.dataset.qtImp,m)}});
}

function openHub(){var m=main();if(!m)return;touch();stopSpeak();
 m.innerHTML=hubHtml();wireHub(m);m.scrollIntoView&&window.scrollTo(0,0)}
window.BFQuickTips=openHub;

function subjectView(k){var m=main();if(!m)return;touch();var q=QT[k];
 m.innerHTML='<div class="bf-qt"><button id="bf-qt-back">\u2190 Quick Tips</button>'
 +'<h2>\u26a1 '+esc(q.name)+' \u2014 Quick Tips / Memory Ladders</h2><p>'+esc(q.note)+'</p>'
 +'<div class="row"><button id="bf-qt-listen">🎧 Listen to this subject</button><button id="bf-qt-stop2">\u23f9 Stop</button>'
 +'<button id="bf-qt-drill">🃏 Flashcard drill ('+cardsOf(k).length+' cards)</button></div>'
 +'<h2>What\u2019s tested \u2014 weights</h2>'+q.weights.map(function(w){
   return '<div><b>'+esc(w[0])+'</b> \u00b7 ~'+w[1]+'%<div class="wbar"><div class="wfill" style="width:'+Math.min(100,w[1]*2)+'%"></div></div></div>'}).join('')
 +'<h2>Chunks to memorize</h2><div class="grid">'+q.chunks.map(function(c){
   return '<div class="card"><h3>'+esc(c[0])+'</h3>'+ladder(c[1])+'</div>'}).join('')+'</div>'
 +'<h2>Ladders / flowcharts / step tests</h2><div class="grid">'+q.flows.map(function(f){
   return '<div class="card"><h3>'+esc(f[0])+'</h3>'+ladder(f[1])+'</div>'}).join('')+'</div>'
 +'<h2>Memory cards \u2014 tap to flip</h2><div class="grid">'+cardsOf(k).map(function(c,i){
   return '<div class="card flip" data-qt-flip="'+i+'" tabindex="0"><h3>'+esc(c.front)+'</h3><p class="kind">tap to reveal</p></div>'}).join('')+'</div>'
 +'<div class="card"><h3>\u2696\uFE0F NY distinction</h3><p>'+esc(q.ny)+'</p></div></div>';
 m.querySelector('#bf-qt-back').onclick=openHub;
 m.querySelector('#bf-qt-drill').onclick=function(){drillView(k)};
 m.querySelector('#bf-qt-listen').onclick=function(e){if(!speak(subjectSpeech(k)))e.target.textContent='Audio unavailable in this browser'};
 m.querySelector('#bf-qt-stop2').onclick=stopSpeak;
 var cards=cardsOf(k);
 m.querySelectorAll('[data-qt-flip]').forEach(function(el){var open=false;
  el.onclick=function(){open=!open;var c=cards[+el.dataset.qtFlip];
   el.innerHTML=open?'<h3>'+esc(c.front)+'</h3><p>'+esc(c.back)+'</p>':'<h3>'+esc(c.front)+'</h3><p class="kind">tap to reveal</p>'}});
 window.scrollTo(0,0)}

function drillView(k){var m=main();if(!m)return;touch();
 var cards=cardsOf(k).slice();
 for(var i=cards.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=cards[i];cards[i]=cards[j];cards[j]=t}
 var idx=0,flip=false,known=ls('bf-qt-known')||{};
 function show(){var c=cards[idx],done=Object.keys(known).filter(function(x){return x.indexOf(k+':')===0}).length;
  m.innerHTML='<div class="bf-qt"><button id="bf-qt-back">\u2190 Quick Tips</button>'
  +'<h2>🃏 '+esc(QT[k].name)+' memory drill</h2>'
  +'<p><span class="pill">Card '+(idx+1)+' / '+cards.length+'</span><span class="pill">Known: '+done+'</span></p>'
  +'<div class="card flip" id="bf-qt-card" style="min-height:180px"><h3>'+esc(c.front)+'</h3>'
  +(flip?'<p>'+esc(c.back)+'</p>':'<p class="kind">say it out loud, then tap to flip</p>')+'</div>'
  +'<div class="row"><button id="bf-qt-flip">Flip</button><button id="bf-qt-know">\u2713 Know it</button>'
  +'<button id="bf-qt-learn">Still learning</button><button id="bf-qt-say">🎧 Hear it</button></div></div>';
  m.querySelector('#bf-qt-back').onclick=openHub;
  m.querySelector('#bf-qt-card').onclick=function(){flip=!flip;show()};
  m.querySelector('#bf-qt-flip').onclick=function(){flip=!flip;show()};
  m.querySelector('#bf-qt-say').onclick=function(){speak(c.front+'. '+c.back)};
  m.querySelector('#bf-qt-know').onclick=function(){known[k+':'+c.front]=1;ls('bf-qt-known',known);touch();
    idx=(idx+1)%cards.length;flip=false;show()};
  m.querySelector('#bf-qt-learn').onclick=function(){delete known[k+':'+c.front];ls('bf-qt-known',known);touch();
    idx=(idx+1)%cards.length;flip=false;show()};}
 show();window.scrollTo(0,0)}

function globalSearch(m){var inp=m.querySelector('#bf-qt-search'),out=m.querySelector('#bf-qt-results');
 if(!inp||!out)return;var q=inp.value.toLowerCase().trim();touch();
 if(!q){out.innerHTML='';return}
 var rows=[];
 ORDER.forEach(function(k){var s=QT[k];
  s.chunks.concat(s.flows).forEach(function(c){
   if((s.name+' '+c[0]+' '+c[1].join(' ')).toLowerCase().indexOf(q)>=0)
    rows.push({t:s.name+': '+c[0],b:c[1].join(' \u00b7 '),k:k})});
  if(s.ny.toLowerCase().indexOf(q)>=0)rows.push({t:s.name+': NY distinction',b:s.ny,k:k})});
 var lp=window.BF_LECTURE_PARTNERS;
 if(lp)Object.keys(lp.subjects).forEach(function(k){lp.subjects[k].chapters.forEach(function(c){
  if((lp.subjects[k].name+' '+c.topic).toLowerCase().indexOf(q)>=0)
   rows.push({t:lp.subjects[k].name+' Lecture '+c.num,b:c.topic,lec:k+':'+c.num});
  c.podcasts.forEach(function(p){if(p.title.toLowerCase().indexOf(q)>=0)
   rows.push({t:'🎧 '+p.series+' '+p.num,b:p.title,lec:k+':'+c.num})})})});
 out.innerHTML='<h2>Search: '+esc(q)+' ('+rows.length+')</h2>'+(rows.length
  ?'<div class="grid">'+rows.slice(0,40).map(function(r){
    return '<div class="card"><h3>'+esc(r.t)+'</h3><p>'+esc(r.b)+'</p>'
    +(r.k?'<button data-qt-open="'+r.k+'">Open Quick Tips</button>':'')
    +(r.lec?'<button data-qt-lec="'+r.lec+'">Open lecture</button>':'')+'</div>'}).join('')+'</div>'
  :'<p>No tip/lecture/podcast matches. Try the Search explanations tool for the 189,000 MC explanations.</p>');
 out.querySelectorAll('[data-qt-open]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtOpen)}});
 out.querySelectorAll('[data-qt-lec]').forEach(function(b){b.onclick=function(){var p=b.dataset.qtLec.split(':');
  if(window.BF28LectureQuiz)BF28LectureQuiz(p[0],+p[1])}})}

function subjectStats(){var lp=window.BF_LECTURE_PARTNERS,out=[];
 if(!lp||!window.BFProgressStats)return out;
 ORDER.forEach(function(k){var v=lp.subjects[k];if(!v)return;var a=0,sc=0,weak=null;
  v.chapters.forEach(function(c){var s=window.BFProgressStats(k,c.num,c.videos.length,c.podcasts.length);
   a+=s.answered;sc+=s.score;
   if(s.answered>=5){var pct=s.score/s.answered;
    if(!weak||pct<weak.pct)weak={k:k,num:c.num,topic:c.topic,pct:pct,answered:s.answered}}});
  out.push({k:k,name:v.name,lectures:v.chapters.length,answered:a,score:sc,
   pct:a?Math.round(100*sc/a):null,weak:weak})});
 return out}

function improvement(id,m){touch();var body=m.querySelector('#bf-qt-imp-body');
 function show(html){if(body){body.innerHTML=html;body.scrollIntoView({behavior:'smooth'})}}
 if(id==='hooks'){openHub();return}
 if(id==='gsearch'){var i=m.querySelector('#bf-qt-search');if(i){i.focus();i.scrollIntoView()}return}
 if(id==='sim'){if(window.BFNext10V2&&BFNext10V2.examSim){BFNext10V2.examSim();return}
  show('<div class="card">Simulator unavailable \u2014 open a subject test instead.</div>');return}
 if(id==='essay'){if(window.BFNext10V2&&BFNext10V2.essayDrill){BFNext10V2.essayDrill();return}
  show('<div class="card">Essay drill unavailable.</div>');return}
 if(id==='ny'){show('<h2>\u2696\uFE0F NY distinctions by subject</h2><div class="grid">'+ORDER.map(function(k){
   return '<div class="card"><h3>'+esc(QT[k].name)+'</h3><p>'+esc(QT[k].ny)+'</p>'
   +'<button data-qt-open="'+k+'">Quick Tips</button></div>'}).join('')
  +'</div><p><button id="bf-qt-nydrill">\u2696\uFE0F NY vs federal MC drill</button></p>');
  body.querySelectorAll('[data-qt-open]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtOpen)}});
  var nd=body.querySelector('#bf-qt-nydrill');if(nd)nd.onclick=function(){
   var t=d.querySelector('[data-t10="ny"]');if(t)t.click()};return}
 if(id==='weakmap'||id==='streak'){
  var stats=subjectStats(),act=ls('bf-qt-activity')||{},days=Object.keys(act).sort();
  var streak=0,cur=new Date();
  for(;;){var key=cur.toISOString().slice(0,10);
   if(act[key]){streak++;cur.setDate(cur.getDate()-1)}
   else if(streak===0&&key===new Date().toISOString().slice(0,10)){cur.setDate(cur.getDate()-1)}
   else break}
  var sorted=stats.slice().sort(function(a,b){
   return (a.pct==null?999:a.pct)-(b.pct==null?999:b.pct)});
  show('<h2>'+(id==='weakmap'?'🗺\uFE0F Weakness map':'🔥 Streak / mastery')+'</h2>'
   +'<p><span class="pill">Quick Tips streak: '+streak+' day(s)</span><span class="pill">Active days: '+days.length+'</span></p>'
   +(sorted.every(function(s){return !s.answered})
     ?'<p>No answered questions yet \u2014 answer any lecture test and this map fills in (weakest first).</p>':'')
   +sorted.map(function(s){return '<div class="card"><h3>'+esc(s.name)+'</h3>'
     +'<p>'+s.answered+' answered \u00b7 '+(s.pct==null?'not started':s.pct+'% mastery')+' \u00b7 '+s.lectures+' lectures</p>'
     +'<div class="wbar"><div class="wfill" style="width:'+(s.pct||0)+'%"></div></div>'
     +(s.weak?'<p>Weakest lecture: '+s.weak.num+' \u2014 '+esc(s.weak.topic)+' ('+Math.round(100*s.weak.pct)+'%)</p>'
       +'<button data-qt-lec="'+s.k+':'+s.weak.num+'">Review it</button>':'')
     +'<button data-qt-open="'+s.k+'">Quick Tips</button></div>'}).join('')
   +(id==='streak'?'<p><button id="bf-qt-cert">🏆 Mastery certificates</button></p>':''));
  body.querySelectorAll('[data-qt-open]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtOpen)}});
  body.querySelectorAll('[data-qt-lec]').forEach(function(b){b.onclick=function(){var p=b.dataset.qtLec.split(':');
   if(window.BF28LectureQuiz)BF28LectureQuiz(p[0],+p[1])}});
  var cert=body.querySelector('#bf-qt-cert');if(cert)cert.onclick=function(){
   if(window.BFNext10V2&&BFNext10V2.certificates)BFNext10V2.certificates()};return}
 if(id==='weak1'){var st2=subjectStats().filter(function(s){return s.weak})
   .sort(function(a,b){return a.weak.pct-b.weak.pct});
  if(st2.length){var w=st2[0].weak;
   show('<div class="card"><h3>🎯 Weakest lecture</h3><p>'+esc(st2[0].name)+' Lecture '+w.num
    +' \u2014 '+esc(w.topic)+' ('+Math.round(100*w.pct)+'% on '+w.answered+' answered). '
    +'Opening it \u2014 use Mistakes-Only for same-issue, new questions.</p></div>');
   setTimeout(function(){if(window.BF28LectureQuiz)BF28LectureQuiz(w.k,w.num)},600);return}
  show('<div class="card"><h3>🎯 One-tap weak review</h3><p>No weak lecture yet (need 5+ answered in a lecture). '
   +'Start with Civil Procedure Quick Tips, then a lecture test.</p><button data-qt-open="civpro">CivPro Quick Tips</button></div>');
  body.querySelectorAll('[data-qt-open]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtOpen)}});return}
 if(id==='conf'){var srs=ls('bf-srs')||{},by={};
  Object.keys(srs).forEach(function(x){var e=srs[x];if(!e.confidence)return;
   by[e.confidence]=by[e.confidence]||{n:0,earned:0};by[e.confidence].n++;by[e.confidence].earned+=(e.earned||0)});
  var keys=Object.keys(by);
  show('<h2>📊 Confidence calibration</h2>'+(keys.length
   ?'<div class="grid">'+keys.map(function(c){var r=by[c];
     return '<div class="card"><h3>'+esc(c)+'</h3><p>'+r.n+' rated answers \u00b7 '
      +Math.round(100*r.earned/r.n)+'% actually earned</p>'
      +'<p>'+(c.toLowerCase().indexOf('high')>=0&&r.earned/r.n<0.7?'Overconfident here \u2014 slow down on these.'
        :c.toLowerCase().indexOf('low')>=0&&r.earned/r.n>0.7?'Underconfident \u2014 you know more than you think.'
        :'Calibration looks honest.')+'</p></div>'}).join('')+'</div>'
   :'<p>No confidence ratings yet. In any lecture quiz, tap Low / Medium / High confidence before checking \u2014 this panel then compares confidence vs actual score.</p>'));return}
 if(id==='audioweak'){var st3=subjectStats().filter(function(s){return s.pct!=null})
   .sort(function(a,b){return a.pct-b.pct}).slice(0,3);
  var text=st3.length?('Audio weak recap. Your weakest subjects: '+st3.map(function(s){
    return s.name+' at '+s.pct+' percent. '+QT[s.k].chunks.slice(0,3).map(function(c){
     return c[0]+': '+c[1].join('. ')}).join('. ')}).join('. '))
   :'Audio weak recap. No answered questions yet, so here is Civil Procedure. '+subjectSpeech('civpro');
  var ok=speak(text);
  show('<div class="card"><h3>🎧 Audio weak recap</h3><p>'
   +(ok?'Playing your weakest subjects + their top memory chunks (device voice).':'Speech is unavailable in this browser.')
   +'</p><button id="bf-qt-stop3">\u23f9 Stop</button></div>');
  var s3=body.querySelector('#bf-qt-stop3');if(s3)s3.onclick=stopSpeak;return}
}

/* Inject: bar button in the 2028 panel + Quick Tips section on panel home +
   per-subject button on subject lecture pages is covered by the home cards. */
function enhance(p){if(!p)return;var m=p.querySelector('#bf28main');if(!m)return;
 if(!p.querySelector('.bf-qt-bar')){var bar=d.createElement('div');
  bar.className='bf-qt-bar';bar.innerHTML='<button data-qt-hub="1">\u26a1 Quick Tips / Memory Ladders (9 subjects)</button>';
  m.parentNode.insertBefore(bar,m);
  bar.querySelector('[data-qt-hub]').onclick=openHub}
 if(m.querySelector('[data-subj]')&&!m.querySelector('.bf-qt-home')){
  var sec=d.createElement('div');sec.className='bf-qt-home bf-qt';
  sec.innerHTML='<h2>\u26a1 Quick Tips / Memory Ladders</h2>'
   +'<p>Date chunks 14-21-28 / 30-60-90 \u00b7 A CRANE \u00b7 MYLEGS \u00b7 FIDO \u00b7 PING \u00b7 OCEAN \u00b7 ladders, flowcharts, weights \u2014 all 9 subjects, with memory-card drills and audio.</p>'
   +'<div class="grid">'+ORDER.map(function(k){return '<div class="card"><h3>'+esc(QT[k].name)+'</h3>'
     +'<p><span class="pill">'+QT[k].chunks.length+' chunks</span><span class="pill">'+cardsOf(k).length+' cards</span></p>'
     +'<button data-qt-subj="'+k+'">Quick Tips</button><button data-qt-drill="'+k+'">🃏 Drill</button></div>'}).join('')+'</div>'
   +'<p><button data-qt-hub="1">Open Quick Tips hub + 10 improvements</button></p>';
  m.appendChild(sec);
  sec.querySelectorAll('[data-qt-subj]').forEach(function(b){b.onclick=function(){subjectView(b.dataset.qtSubj)}});
  sec.querySelectorAll('[data-qt-drill]').forEach(function(b){b.onclick=function(){drillView(b.dataset.qtDrill)}});
  sec.querySelector('[data-qt-hub]').onclick=openHub}}
new MutationObserver(function(){enhance(d.querySelector('.bf28'))})
 .observe(d.body,{childList:true,subtree:true});
window.BF_QUICKTIPS_API={open:openHub,subject:subjectView,drill:drillView,
 cardsOf:cardsOf,subjectStats:subjectStats,order:ORDER};
})();

/* ===== BarForge Daily Retrieval-Repair (website, 2026-12-27) =====
   ONE auto-prioritized daily queue built from existing lecture MC (189x1000),
   Quick Tips rule chunks/flows, and existing progress. Loop per item:
   produce before reveal -> confidence -> choose/write -> elaborated feedback
   (trap, why-wrong, rule chunk, calibration) -> error-cause tag -> same-issue
   repair variant (different question, never a repeat) -> spaced reschedule
   toward the July 25-26, 2028 NextGen exam. Formats rotate inside the queue:
   MC, cloze deletion, teach-back, diagram redraw (order the ladder), blank
   outline reconstruction, short NextGen integrated/performance writing slice,
   explicit confusable pairs, delayed transfer proof. Per-doctrine model
   (mastery, stability/forgetting, errors, confidence) ranks next items by
   expected score gain per minute; mastered doctrines graduate ONLY after a
   delayed transfer success and are not re-served. Own keys only (bf-rr-v1);
   lecture answers are recorded through BFProgressRecordAnswer so resume,
   Start Over and Mistakes-Only stay consistent (answered qnums never re-served).
   BarForge-created study heuristics, not official NCBE material. */
(function(){
var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
var EXAM=new Date(2028,6,25).getTime(), DAY=86400000;
var CONF={guess:{label:'Guessing',pct:50,srs:'guessed'},unsure:{label:'Unsure',pct:70,srs:'unsure'},sure:{label:'Sure',pct:90,srs:'sure'}};
var CAUSES=[['rule','Didn\u2019t know the rule'],['confused','Confused a pair'],['misread','Misread the facts'],['trap','Trap distractor'],['ny','NY distinction'],['guess','Guessed / time']];
var PAIRS={
 civpro:[['Personal jurisdiction','Subject-matter jurisdiction','personal jurisdiction','subject matter','Who can be sued where \u2260 whether this court can hear this kind of case.'],
        ['Claim preclusion','Issue preclusion','claim preclusion','issue preclusion','Whole claim barred \u2260 one actually-litigated issue barred.']],
 contracts:[['Common-law contract','UCC sale of goods','common law','ucc','Services/land \u2260 goods; mirror image vs battle of the forms.'],
        ['Condition precedent','Condition subsequent','condition precedent','condition subsequent','Must happen before duty arises \u2260 cuts off an existing duty.']],
 torts:[['Negligence','Strict liability','negligence','strict liability','Fault + breach \u2260 liability without fault for abnormally dangerous activity/defects.'],
        ['Assault','Battery','assault','battery','Apprehension of imminent contact \u2260 the harmful/offensive contact itself.']],
 busassoc:[['Actual authority','Apparent authority','actual authority','apparent authority','Principal\u2019s words to agent \u2260 principal\u2019s manifestations to the third party.'],
        ['Partnership','Corporation','partnership','corporation','Pass-through + personal liability \u2260 separate entity + limited liability.']],
 crim:[['Attempt','Conspiracy','attempt','conspiracy','Substantial step toward the crime \u2260 agreement (+ overt act in most jurisdictions).'],
        ['Murder','Manslaughter','murder','manslaughter','Malice aforethought \u2260 provocation / criminal negligence negating malice.']],
 evidence:[['Hearsay','Non-hearsay / exclusion','hearsay','nonhearsay','Offered for truth \u2260 party-opponent / prior statement exclusions.'],
        ['Character evidence','Impeachment','character','impeachment','Propensity barred \u2260 attacking credibility is a different door.']],
 conlaw:[['Strict scrutiny','Rational basis','strict scrutiny','rational basis','Compelling + narrowly tailored \u2260 legitimate + rationally related.'],
        ['Procedural due process','Substantive due process','procedural due process','substantive due process','Fair process before deprivation \u2260 some rights government may not burden at all.']],
 property:[['Race statute','Notice statute','race','notice','First to record wins \u2260 later BFP without notice wins; race-notice needs both.'],
        ['Vested remainder','Contingent remainder','vested remainder','contingent remainder','Ascertainable taker + no condition precedent \u2260 condition/unascertainable.']],
 family:[['Equitable distribution','Community property','equitable distribution','community property','Fair (NY/majority) \u2260 50/50 community assets.'],
        ['Child custody','Child support','custody','support','Best interests of the child \u2260 guideline formula; support is not bargained away.']]};
var css='.bf-rr .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}'
+'.bf-rr textarea{width:100%;box-sizing:border-box;min-height:92px;font-size:16px;border-radius:12px;padding:12px;border:2px solid #c9a227;background:#fff;color:#0a1e3f}'
+'.bf-rr input[type=text]{width:100%;box-sizing:border-box;min-height:48px;font-size:16px;border-radius:10px;padding:10px;border:2px solid #c9a227;background:#fff;color:#0a1e3f;margin:4px 0}'
+'.bf-rr .hero{background:linear-gradient(135deg,#123a6e,#1d5c3a);border:2px solid #c9a227;border-radius:16px;padding:16px;margin:12px 0}'
+'.bf-rr .why{background:#fff8dc;color:#0a1e3f;border-left:6px solid #c9a227;border-radius:10px;padding:10px 12px;margin:10px 0;line-height:1.5}'
+'.bf-rr .fb{background:#ffffff14;border:1px solid #c9a22766;border-radius:14px;padding:14px;margin:12px 0;line-height:1.6}'
+'.bf-rr button[aria-pressed="true"]{outline:3px solid #fff;outline-offset:2px}'
+'.bf-rr .step{display:block;width:100%;text-align:left;margin:6px 0}'
+'.bf-rr .bar{height:12px;background:#0004;border-radius:99px;overflow:hidden;margin:2px 0 8px}.bf-rr .fill{height:100%;background:#c9a227}'
+'.bf-rr .prog{height:10px;background:#0004;border-radius:99px;overflow:hidden}.bf-rr .prog>div{height:100%;background:#7ee2a0}'
+'.bf-rr.sleep{filter:brightness(.82) sepia(.25)}'
+'.bf-rr .big{font-size:1.15em;padding:14px 20px}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

/* ---------- store / doctrine model ---------- */
function store(){var s=ls('bf-rr-v1');if(!s||s.v!==1)s={v:1,items:{},log:[],session:null,mode:'standard',doneDays:{},notebook:{}};return s}
function save(s){ls('bf-rr-v1',s)}
function notebookOf(s){if(!s.notebook)s.notebook={};return s.notebook}
function today(){var n=new Date();return n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2)}
function daysToExam(){return Math.max(0,Math.ceil((EXAM-Date.now())/DAY))}
function hash(s){var h=2166136261;for(var i=0;i<String(s).length;i++){h^=String(s).charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function prog(){return ls('bf-lecture-progress-v1')||{}}
function answersOf(k,num){var e=prog()[k+':'+num];return (e&&e.answers)||{}}
function subjName(k){var lp=window.BF_LECTURE_PARTNERS;return (lp&&lp.subjects[k]&&lp.subjects[k].name)||k}
function lectureTopic(k,num){var lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k];
 var c=v&&v.chapters.filter(function(x){return x.num===num})[0];return c?c.topic:('Lecture '+num)}
function examWeight(k){var q=window.BF_QUICKTIPS&&window.BF_QUICKTIPS[k];
 if(!q||!q.weights||!q.weights.length)return 0.1;
 return q.weights.reduce(function(a,w){return a+w[1]},0)/q.weights.length/100} /* mean topic weight */
function retention(it,now){if(!it||!it.last)return 0;
 var stab=Math.max(1,it.stability||it.interval||1);
 return Math.exp(-Math.max(0,(now||Date.now())-it.last)/DAY/stab)}
function phase(){var x=daysToExam();return x>180?'Foundation':x>60?'Consolidation':x>14?'Taper':'Final review'}
function intervalFor(it,earned,conf,kind){
 /* expanding spacing, compressed as the exam approaches; final reviews land
    before July 25, 2028 and never jump past it. */
 var base;
 if(earned<0.5)base=1; else if(earned<1)base=2;
 else if(conf==='guess')base=2; else if(conf==='unsure')base=4;
 else base=Math.min(75,Math.max(7,(it&&it.interval||3)*2.4));
 var cap=daysToExam()>180?75:daysToExam()>60?35:daysToExam()>14?14:5;
 base=Math.min(base,cap);
 var left=daysToExam();
 if(left>2)base=Math.min(base,Math.max(1,left-2));
 return Math.round(base*10)/10}
function schedule(s,key,meta,earned,conf,kind){
 var it=s.items[key]||{k:meta.k,num:meta.num,topic:meta.topic,mastery:0.35,stability:1,interval:0,
   reps:0,lapses:0,seen:[],errors:{},confWrong:0,transferProof:false,graduated:false};
 var prevLast=it.last||0, delayed=prevLast&&(Date.now()-prevLast)>=7*DAY;
 it.k=meta.k;it.num=meta.num;it.topic=meta.topic;
 it.reps++; if(earned<1)it.lapses++;
 if(conf==='sure'&&earned<1)it.confWrong=(it.confWrong||0)+1;
 it.mastery=Math.max(0.02,Math.min(0.98,(it.mastery==null?0.35:it.mastery)*0.65+earned*0.35
   +(conf==='sure'&&earned===1?0.03:conf==='guess'&&earned===1?-0.04:0)));
 it.interval=intervalFor(it,earned,conf,kind);
 it.stability=Math.max(1,it.interval*1.6);
 it.last=Date.now(); it.due=Date.now()+it.interval*DAY;
 it.lastEarned=earned; it.lastConf=conf;
 if(meta.qnum&&it.seen.indexOf(meta.qnum)<0)it.seen.push(meta.qnum);
 /* Graduate ONLY on delayed transfer proof: a transfer/confusable/writing
    success at least 7 days after the previous success, with real reps. */
 if((kind==='transfer'||kind==='confusable'||kind==='writing')&&earned===1&&delayed&&it.reps>=3&&conf!=='guess'){
   it.transferProof=true; it.graduated=true; it.graduatedAt=Date.now()}
 if(earned<1){it.graduated=false;it.transferProof=false}
 s.items[key]=it; return it}
function calibration(s){var by={guess:{n:0,e:0},unsure:{n:0,e:0},sure:{n:0,e:0}},brier=0,n=0;
 (s.log||[]).forEach(function(x){if(!by[x.conf])return;by[x.conf].n++;by[x.conf].e+=x.earned;
  var p=CONF[x.conf].pct/100;brier+=(p-x.earned)*(p-x.earned);n++});
 return {by:by,n:n,brier:n?Math.round(1000*brier/n)/1000:null,
  over:(by.sure.n&&by.sure.e/by.sure.n<0.75),under:(by.guess.n&&by.guess.e/by.guess.n>0.75)}}
function errorReport(s){var by={},tot=0;Object.keys(s.items).forEach(function(k){
 var e=s.items[k].errors||{};Object.keys(e).forEach(function(c){by[c]=(by[c]||0)+e[c];tot+=e[c]})});
 var top=Object.keys(by).sort(function(a,b){return by[b]-by[a]})[0]||null;
 return {by:by,total:tot,top:top}}
function forecast(s){var now=Date.now(),due7=0,due30=0,atRisk=0,grad=0,items=Object.keys(s.items);
 items.forEach(function(k){var it=s.items[k];if(it.graduated)grad++;
  if(it.due&&it.due<=now+7*DAY&&!it.graduated)due7++;
  if(it.due&&it.due<=now+30*DAY&&!it.graduated)due30++;
  if(!it.graduated&&it.last&&retention(it,EXAM)<0.7)atRisk++});
 return {tracked:items.length,due7:due7,due30:due30,atRiskAtExam:atRisk,graduated:grad}}
function dueCount(s){var now=Date.now(),n=0,seen={};
 Object.keys(s.items).forEach(function(k){var it=s.items[k];
  if(!it.graduated&&it.due&&it.due<=now){n++;seen[it.k+':'+it.num]=1}});
 var srs=ls('bf-srs')||{};Object.keys(srs).forEach(function(id){
  if(srs[id].due<=now&&!seen[id.split(':').slice(0,2).join(':')])n++});
 return n}

/* ---------- candidate selection: expected gain / minute ---------- */
function difficulty(q){var stem=q[0]||'',opts=(q[1]||[]).join(' ');
 var score=stem.length/220+opts.length/420+(/not|except|unless|only/i.test(stem)?0.35:0)
  +(/\d/.test(stem)?0.2:0)+(/New York|CPLR|Penal Law|EPTL|RPAPL/i.test(stem)?0.25:0);
 return Math.max(0.4,Math.min(2.2,score))}
function gainScore(meta,s){
 var it=s.items[meta.key],mastery=it?it.mastery:0.35;
 var urg=it&&it.due?Math.min(2,0.6+Math.max(0,(Date.now()-it.due)/DAY)/7+(1-retention(it))):0.7;
 var cw=it&&it.confWrong?1+Math.min(1.2,it.confWrong*0.5):1;
 var weak=meta.weakBoost||1;
 var gain=examWeight(meta.k)*(1-mastery)*urg*cw*weak;
 return gain/Math.max(0.6,meta.minutes||1.2)}
function whyLabel(meta,s){
 var it=s.items[meta.key],bits=[];
 if(meta.kind==='due')bits.push('due for spaced repair');
 if(meta.kind==='confusable')bits.push('explicit confusable pair');
 if(meta.kind==='transfer'||meta.kind==='writing')bits.push('delayed transfer proof');
 if(it&&it.confWrong)bits.push('confident-wrong before (\u00d7'+it.confWrong+')');
 if(meta.weakBoost>1.15)bits.push('weak lecture');
 if(it&&it.last)bits.push('retention ~'+Math.round(100*retention(it))+'%');
 bits.push(subjName(meta.k)+' exam weight');
 bits.push('gain/min '+(Math.round(1000*gainScore(meta,s))/10));
 return 'Why this: '+bits.join(' \u00b7 ')}
function bank(k,num){var b=window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k];return (b&&b[String(num)])||[]}
function qMeta(k,num,qnum,kind,extra){var raw=bank(k,num)[qnum-1];if(!raw)return null;
 var m={kind:kind,format:'mc',k:k,num:num,qnum:qnum,topic:raw[4],minutes:1.2,
   key:k+':'+num+':'+raw[4],qid:k+':'+num+':'+qnum,diff:difficulty(raw)};
 if(extra)Object.keys(extra).forEach(function(x){m[x]=extra[x]});return m}
function variantFor(k,num,topic,exclude,s,rand){
 var raw=bank(k,num),ans=answersOf(k,num),it=s.items[k+':'+num+':'+topic];
 var seen=(it&&it.seen)||[],cands=[];
 raw.forEach(function(q,i){var qn=i+1;
  if(q[4]!==topic||ans[qn]!==undefined||seen.indexOf(qn)>=0)return;
  if(exclude[qid(k,num,qn)])return;cands.push(qn)});
 if(!cands.length)return null;
 /* adaptive difficulty: low mastery -> easier variant, high -> harder */
 var mastery=it?it.mastery:0.35,target=0.7+mastery*1.1;
 cands.sort(function(a,b){return Math.abs(difficulty(raw[a-1])-target)-Math.abs(difficulty(raw[b-1])-target)});
 var pick=cands[Math.floor(rand()*Math.min(3,cands.length))];
 return pick}
function qid(k,num,qn){return k+':'+num+':'+qn}
function newQuestion(k,s,exclude,rand,kind,extra){
 var lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k];if(!v)return null;
 var lectures=v.chapters.map(function(c){var a=answersOf(k,c.num),n=Object.keys(a).length;
   var sc=Object.keys(a).reduce(function(x,q){return x+a[q]},0);
   return {num:c.num,answered:n,pct:n?sc/n:null}});
 lectures.sort(function(a,b){
   var aw=a.answered>=5&&a.pct<0.7?0:a.answered===0?1:2;
   var bw=b.answered>=5&&b.pct<0.7?0:b.answered===0?1:2;
   if(aw!==bw)return aw-bw;
   if(aw===0)return a.pct-b.pct;
   return hash(today()+k+a.num)-hash(today()+k+b.num)});
 for(var li=0;li<lectures.length;li++){var L=lectures[li],raw=bank(k,L.num),ans=answersOf(k,L.num);
  if(!raw.length)continue;
  var start=Math.floor(rand()*raw.length);
  for(var t=0;t<raw.length;t++){var qn=((start+t*37)%raw.length)+1,q=raw[qn-1];
   if(ans[qn]!==undefined||exclude[qid(k,L.num,qn)])continue;
   var key=k+':'+L.num+':'+q[4],it=s.items[key];
   if(it&&it.graduated&&daysToExam()>30)continue; /* no wasted mastered items */
   if(it&&it.seen&&it.seen.indexOf(qn)>=0)continue;
   var m=qMeta(k,L.num,qn,kind||'new',extra);
   m.weakBoost=(L.answered>=5&&L.pct<0.7)?1.6:L.answered===0?1.05:1;
   return m}}
 return null}
function confusablePair(k,s,exclude,rand){
 var pairs=PAIRS[k]||[],lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k];if(!v)return null;
 var pair=pairs[hash(today()+k)%pairs.length]||pairs[0];if(!pair)return null;
 function find(keyword){var kw=keyword.toLowerCase();
  for(var ci=0;ci<v.chapters.length;ci++){var num=v.chapters[ci].num,raw=bank(k,num);
   for(var i=0;i<raw.length;i++){var q=raw[i];
    if((q[4]+' '+q[0]).toLowerCase().indexOf(kw)>=0){
     var qn=variantFor(k,num,q[4],exclude,s,rand);
     if(qn)return qMeta(k,num,qn,'confusable',{pairLabel:pair[0]+' vs '+pair[1],contrast:pair[4]})}}}
  return null}
 var a=find(pair[2]);if(a)exclude[a.qid]=1;
 var b=find(pair[3]);if(b)exclude[b.qid]=1;
 if(a&&b&&a.topic!==b.topic)return [a,b];
 /* fallback: two distinct topics, same lecture */
 var m1=newQuestion(k,s,exclude,rand,'confusable',{pairLabel:pair[0]+' vs '+pair[1],contrast:pair[4]});
 if(m1)exclude[m1.qid]=1;
 var m2=newQuestion(k,s,exclude,rand,'confusable',{pairLabel:pair[0]+' vs '+pair[1],contrast:pair[4]});
 return (m1&&m2)?[m1,m2]:null}
function chunkOf(k,rand){var q=window.BF_QUICKTIPS&&window.BF_QUICKTIPS[k];if(!q)return null;
 var i=Math.floor(rand()*q.chunks.length);return {idx:i,title:q.chunks[i][0],lines:q.chunks[i][1]}}
function flowOf(k,rand){var q=window.BF_QUICKTIPS&&window.BF_QUICKTIPS[k];if(!q||!q.flows.length)return null;
 var i=Math.floor(rand()*q.flows.length);return {idx:i,title:q.flows[i][0],steps:q.flows[i][1]}}
function prereqFor(k,num){var lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k];if(!v)return null;
 var idx=-1;v.chapters.forEach(function(c,i){if(c.num===num)idx=i});
 if(idx<=0)return null;var prev=v.chapters[idx-1];
 /* prerequisite graph edge: previous lecture in the same group first */
 var same=v.chapters.slice(0,idx).filter(function(c){return c.group===v.chapters[idx].group});
 var p=same.length?same[same.length-1]:prev;
 return {k:k,num:p.num,topic:p.topic,group:p.group}}

function chooseSubjects(s){
 var score={},now=Date.now();
 Object.keys(s.items).forEach(function(key){var it=s.items[key];if(it.graduated)return;
  var v=(it.due&&it.due<=now?3:0)+(it.confWrong||0)*2+(1-(it.mastery||0.35))*2;
  score[it.k]=(score[it.k]||0)+v});
 var srs=ls('bf-srs')||{};Object.keys(srs).forEach(function(id){
  if(srs[id].due<=now)score[id.split(':')[0]]=(score[id.split(':')[0]]||0)+2;
  if(srs[id].confidence==='sure'&&srs[id].earned<1)score[id.split(':')[0]]=(score[id.split(':')[0]]||0)+3});
 var p=prog();Object.keys(p).forEach(function(id){var a=p[id].answers||{},n=Object.keys(a).length;
  if(n>=5){var sc=Object.keys(a).reduce(function(x,q){return x+a[q]},0);
   if(sc/n<0.7)score[id.split(':')[0]]=(score[id.split(':')[0]]||0)+2}});
 var rot=Math.floor(Date.now()/DAY)%ORDER.length;
 var ranked=ORDER.slice().sort(function(a,b){
   var dscore=(score[b]||0)-(score[a]||0);if(dscore)return dscore;
   return ((ORDER.indexOf(a)-rot+9)%9)-((ORDER.indexOf(b)-rot+9)%9)});
 return ranked.slice(0,3)}
function loadSubjects(keys,cb){var i=0;(function next(){
 if(i>=keys.length)return cb();
 window.BF28LoadLectureMC(keys[i++],function(){next()})})()}

function buildQueue(s,mode){
 var rand=rng(hash(today()+mode)),subjects=chooseSubjects(s),exclude={},queue=[];
 var duePool=[],now=Date.now();
 /* due doctrines first, ranked by gain/min; serve a NEW variant, never the seen q */
 var dueItems=Object.keys(s.items).map(function(key){return s.items[key]})
  .filter(function(it){return !it.graduated&&it.due&&it.due<=now&&subjects.indexOf(it.k)>=0});
 dueItems.forEach(function(it){
   var qn=variantFor(it.k,it.num,it.topic,exclude,s,rand);if(!qn)return;
   var m=qMeta(it.k,it.num,qn,'due');exclude[m.qid]=1;duePool.push(m)});
 /* legacy bf-srs / progress misses with no doctrine record yet */
 var srs=ls('bf-srs')||{},misses=[];
 Object.keys(srs).forEach(function(id){if(srs[id].due<=now){
   var p=id.split(':');misses.push({k:p[0],num:+p[1],qnum:+p[2],
     confWrong:srs[id].confidence==='sure'&&srs[id].earned<1})}});
 Object.keys(prog()).forEach(function(id){var a=prog()[id].answers||{};
   Object.keys(a).forEach(function(q){if(a[q]<1){var p=id.split(':');
     misses.push({k:p[0],num:+p[1],qnum:+q})}})});
 misses.filter(function(m){return subjects.indexOf(m.k)>=0}).slice(0,40).forEach(function(m){
   var raw=bank(m.k,m.num)[m.qnum-1];if(!raw)return;
   if(duePool.some(function(x){return x.key===m.k+':'+m.num+':'+raw[4]}))return;
   var qn=variantFor(m.k,m.num,raw[4],exclude,s,rand);if(!qn)return;
   var meta=qMeta(m.k,m.num,qn,'due');meta.weakBoost=m.confWrong?1.8:1.3;
   exclude[meta.qid]=1;duePool.push(meta)});
 duePool.sort(function(a,b){return gainScore(b,s)-gainScore(a,s)});
 var sleep=mode==='sleep';
 var slots=sleep?['due','cloze','conf','teach','due','chunk']
   :['due','new','conf','cloze','due','teach','conf','diagram','new','outline','due','writing'];
 var pair=null,pairIdx=0,usedSubj={};
 function nextNew(kind,extra){
   var ks=subjects.slice().sort(function(a,b){return (usedSubj[a]||0)-(usedSubj[b]||0)});
   for(var i=0;i<ks.length;i++){var m=newQuestion(ks[i],s,exclude,rand,kind||'new',extra);
     if(m){exclude[m.qid]=1;usedSubj[m.k]=(usedSubj[m.k]||0)+1;return m}}return null}
 slots.forEach(function(slot){
   var item=null;
   if(slot==='due'){item=duePool.shift()||nextNew('new')}
   else if(slot==='new'){item=nextNew('new')}
   else if(slot==='conf'){
     if(!pair){var pk=subjects[hash(today())%subjects.length];
       pair=confusablePair(pk,s,exclude,rand);pairIdx=0}
     item=pair?pair[pairIdx++]:nextNew('new');
     if(item)usedSubj[item.k]=(usedSubj[item.k]||0)+1}
   else if(slot==='writing'){
     item=nextNew('writing',{format:'writing',minutes:2.5,
       integratedWith:subjName(subjects[(subjects.indexOf(subjects[0])+1)%subjects.length])})}
   else if(slot==='cloze'||slot==='teach'||slot==='diagram'||slot==='outline'||slot==='chunk'){
     var k=subjects[queue.length%subjects.length];
     if(slot==='diagram'){var f=flowOf(k,rand);
       if(f)item={kind:'diagram',format:'diagram',k:k,num:0,topic:f.title,flowIdx:f.idx,minutes:1.2,
         key:k+':flow:'+f.title,qid:'diagram:'+k+':'+f.idx}}
     else if(slot==='outline'){item={kind:'outline',format:'outline',k:k,num:0,
       topic:subjName(k)+' outline',minutes:1.5,key:k+':outline',qid:'outline:'+k}}
     else{var c=chunkOf(k,rand);
       if(c)item={kind:slot,format:slot,k:k,num:0,topic:c.title,chunkIdx:c.idx,
         minutes:slot==='teach'?1.5:0.8,key:k+':chunk:'+c.title,qid:slot+':'+k+':'+c.idx}}}
   if(item){item.why=whyLabel(item,s);queue.push(item)}});
 /* prerequisite repair: if first due doctrine is fragile, prepend its prereq chunk */
 var firstDue=queue.filter(function(x){return x.kind==='due'})[0];
 if(firstDue){var it=s.items[firstDue.key];
   if(it&&it.mastery<0.45){var pre=prereqFor(firstDue.k,firstDue.num);
     if(pre){var pc=chunkOf(firstDue.k,rand);
       queue.unshift({kind:'prereq',format:'teach',k:firstDue.k,num:pre.num,
         topic:'Prerequisite: '+pre.topic,chunkIdx:pc?pc.idx:0,minutes:1.2,
         key:firstDue.k+':prereq:'+pre.num,qid:'prereq:'+firstDue.k+':'+pre.num,
         why:'Why this: prerequisite graph \u00b7 Lecture '+pre.num+' feeds Lecture '+firstDue.num})}}}
 var minutes=queue.reduce(function(a,x){return a+(x.minutes||1.2)},0);
 return {queue:queue,subjects:subjects,minutes:Math.round(minutes)}}

/* ---------- rendering ---------- */
function header(s,session){
 var cal=calibration(s),fc=forecast(s),mins=session?session.minutes:12;
 return '<div class="hero"><h2 style="margin:.1em 0">\u26a1 Daily Retrieval-Repair</h2>'
 +'<p style="margin:.3em 0">One queue \u00b7 due + weak + confident-wrong + exam weight, ranked by expected gain/minute. '
 +'Produce before you reveal. ~'+mins+' min \u00b7 '+daysToExam()+' days to July 25, 2028 \u00b7 '+phase()+' spacing.</p>'
 +'<p><span class="pill">'+dueCount(s)+' due</span><span class="pill">'+fc.tracked+' doctrines tracked</span>'
 +'<span class="pill">'+fc.graduated+' graduated (delayed transfer)</span>'
 +'<span class="pill">calibration n='+cal.n+(cal.brier!=null?' \u00b7 Brier '+cal.brier:'')+'</span></p></div>'}

/* ---------- every MC explanation -> flashcard/outline/black-letter notebook ----------
   Auto-saves wrong/partial (and banks correct) explanations from the daily
   queue, normal panel tests, and the Tests tab. Deduped by question identity:
   re-answering the same question updates one entry, never duplicates it. */
function sentences(t){return String(t||'').replace(/\s+/g,' ')
 .match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[]}
function caseRuleOf(expl){
 var out=[],seen={};
 var pats=[/\b([A-Z][A-Za-z.'-]+ v\. [A-Z][A-Za-z.'-]+)\b/g,
  /\b(Rule \d+(?:\([a-z0-9]+\))?(?:\s*[—-]\s*[A-Z][A-Za-z ]{3,40})?)/g,
  /\b((?:CPLR|FRE|UCC|EPTL|RPAPL|DRL|BCL|Penal Law|GOL|RPL)\s*(?:§|Art\.?|Article)?\s*[\dA-Za-z.-]+)/g,
  /\b(§\s*\d+(?:\.\d+)?(?:\([a-z0-9]+\))?)/g];
 pats.forEach(function(re){var m;while((m=re.exec(expl))&&out.length<6){
   var v=m[1].trim().replace(/\s+/g,' ');
   if(!seen[v.toLowerCase()]){seen[v.toLowerCase()]=1;out.push(v)}}});
 return out}
function blackLetterOf(expl,topic){
 var ss=sentences(expl).map(function(x){return x.trim()}).filter(function(x){return x.length>35});
 var scored=ss.map(function(x){var sc=0;
   if(/\b(must|requires?|is liable|test|elements?|under|only if|unless|bars?|allows?)\b/i.test(x))sc+=2;
   if(/\btrap\b/i.test(x))sc-=3;
   if(topic&&x.toLowerCase().indexOf(String(topic).toLowerCase().split(' ')[0])>=0)sc+=1;
   return {x:x,sc:sc}});
 scored.sort(function(a,b){return b.sc-a.sc});
 return scored.length?scored[0].x:String(expl||'').slice(0,240)}
function transformExplanation(meta){
 if(!meta||!meta.explanation)return null;
 var s=store(),nb=notebookOf(s);
 var id=meta.qid||('x'+hash((meta.stem||'')+'|'+meta.explanation));
 var earned=meta.earned==null?0:meta.earned;
 var existing=nb[id];
 var fp=hash(meta.explanation+'|'+earned+'|'+(meta.source||''));
 if(existing&&existing.fingerprint===fp&&Date.now()-(existing.updated||0)<120000)
   return existing; /* same explanation re-rendered: dedupe, no double count */
 var chunk=meta.k?chunkFor({k:meta.k,topic:meta.topic,chunkIdx:meta.chunkIdx,flowIdx:meta.flowIdx}):null;
 var entry=existing||{id:id,created:Date.now(),seenCount:0};
 entry.k=meta.k||entry.k||null;entry.num=meta.num||entry.num||0;
 entry.qnum=meta.qnum||entry.qnum||0;entry.topic=meta.topic||entry.topic||'Doctrine';
 entry.stem=meta.stem||entry.stem||'';entry.explanation=meta.explanation;
 entry.correctOptions=meta.correctOptions||entry.correctOptions||[];
 entry.selectedOptions=meta.selectedOptions||entry.selectedOptions||[];
 entry.missedCorrect=entry.correctOptions.filter(function(o){
   return entry.selectedOptions.indexOf(o)<0});
 entry.earned=earned;entry.source=meta.source||'test';
 entry.trap=trapOf(meta.explanation);
 entry.blackLetter=blackLetterOf(meta.explanation,entry.topic);
 entry.caseRule=caseRuleOf(meta.explanation);
 entry.chunkTitle=chunk?chunk.title:(entry.chunkTitle||null);
 entry.cardIdx=chunk?chunk.cardIdx:(entry.cardIdx==null?0:entry.cardIdx);
 entry.flashcard={front:entry.topic+' — state the rule, the trap, and the case/rule anchor.',
   back:(entry.missedCorrect.length?'Missed correct: '+entry.missedCorrect.join(' | ')+'. ':'')+entry.blackLetter+' Trap: '+entry.trap
     +(entry.caseRule.length?' Anchor: '+entry.caseRule.join(' · '):'')};
 entry.outline=[subjName(entry.k||'')+(entry.num?' · Lecture '+entry.num:''),
   entry.topic,entry.blackLetter,'Trap: '+entry.trap]
   .concat(entry.caseRule.length?['Case / rule: '+entry.caseRule.join(' · ')]:[]);
 entry.seenCount=(entry.seenCount||0)+1;entry.updated=Date.now();entry.fingerprint=fp;
 /* spaced retest: schedule the doctrine (daily queue already scheduled) */
 if(!meta.skipSchedule&&entry.k&&entry.num&&entry.topic){
   var it=schedule(s,entry.k+':'+entry.num+':'+entry.topic,
     {k:entry.k,num:entry.num,topic:entry.topic,qnum:entry.qnum},
     earned,meta.conf||'unsure','due');
   entry.retestDue=it.due;entry.retestInterval=it.interval}
 else if(entry.k&&entry.num){
   var cur=s.items[entry.k+':'+entry.num+':'+entry.topic];
   if(cur){entry.retestDue=cur.due;entry.retestInterval=cur.interval}}
 nb[id]=entry;save(s);return entry}
function notebookBox(entry){
 if(!entry)return '';
 var due=entry.retestDue?new Date(entry.retestDue).toLocaleDateString():'';
 return '<div class="fb" data-rr-nb-box="'+esc(entry.id)+'"><h3>📓 Auto-saved to notebook'
  +(entry.earned<1?' (wrong/partial)':' (banked)')+' · deduped ×'+entry.seenCount+'</h3>'
  +(entry.missedCorrect.length?'<p><b>Missed correct statement(s):</b> '+esc(entry.missedCorrect.join(' | '))+'</p>':'')
  +'<p><b>Black-letter:</b> '+esc(entry.blackLetter)+'</p>'
  +(entry.caseRule.length?'<p><b>Case / rule:</b> '+esc(entry.caseRule.join(' · '))+'</p>':'')
  +'<p><b>Flashcard:</b> '+esc(entry.flashcard.front)+'</p>'
  +'<p><b>Outline:</b> '+esc(entry.outline.join(' → '))+'</p>'
  +(due?'<p>⏰ Spaced retest due '+esc(due)
    +(entry.retestInterval?' (in '+entry.retestInterval+'d)':'')+' — same issue, new variant.</p>':'')
  +'<div class="row"><button data-rr-nb="notebook" data-id="'+esc(entry.id)+'">📓 Open saved entry</button>'
  +'<button data-rr-nb="flashcard" data-id="'+esc(entry.id)+'">🃏 Saved flashcard</button>'
  +'<button data-rr-nb="outline" data-id="'+esc(entry.id)+'">📋 Outline node</button>'
  +'<button data-rr-nb="blackletter" data-id="'+esc(entry.id)+'">⚖️ Black-letter</button></div></div>'}
function wireNotebookBox(root){
 if(!root)return;
 root.querySelectorAll('[data-rr-nb]').forEach(function(b){
   if(b.__rrWired)return;b.__rrWired=true;
   b.onclick=function(){openNotebook(b.dataset.id,b.dataset.rrNb)}})}
function openNotebook(focusId,mode){
 var panel=d.querySelector('.bf28');
 if(!panel){var btn=d.querySelector('.bf28-btn');if(btn)btn.click();
   setTimeout(function(){openNotebook(focusId,mode)},450);return}
 var m=main();if(!m)return;var s=store(),nb=notebookOf(s);
 var entries=Object.keys(nb).map(function(k){return nb[k]})
   .sort(function(a,b){return (a.earned-b.earned)||(b.updated-a.updated)});
 m.innerHTML='<div class="bf-rr"><div class="row"><button id="bf-rr-nb-home">← Daily hub</button>'
  +'<span class="pill">'+entries.length+' saved explanations</span>'
  +'<span class="pill">'+entries.filter(function(e){return e.earned<1}).length+' wrong/partial</span></div>'
  +'<h2>📓 Explanation notebook — flashcard · outline · black-letter</h2>'
  +'<p>Every MC explanation auto-saves here, deduped by question. Wrong answers schedule a spaced same-issue retest.</p>'
  +(entries.length?entries.map(function(e){
     var focus=e.id===focusId;
     return '<div class="card" data-rr-entry="'+esc(e.id)+'"'
      +(focus?' style="outline:4px solid #7ee2a0" data-rr-landed="notebook-entry"':'')+'>'
      +'<h3>'+(e.earned<1?'✗':'✓')+' '+esc(e.topic)+'</h3>'
      +'<p><span class="pill">'+esc(subjName(e.k||''))+(e.num?' · Lecture '+e.num:'')
      +(e.qnum?' · Q'+e.qnum:'')+'</span><span class="pill">seen ×'+e.seenCount+'</span>'
      +(e.retestDue?'<span class="pill">⏰ retest '+esc(new Date(e.retestDue).toLocaleDateString())+'</span>':'')+'</p>'
      +(mode==='flashcard'&&focus
        ?'<div class="fb" data-rr-landed="saved-flashcard"><h3>🃏 Saved flashcard</h3><p><b>Front:</b> '
          +esc(e.flashcard.front)+'</p><p><b>Back:</b> '+esc(e.flashcard.back)+'</p></div>':'')
      +(mode==='outline'&&focus
        ?'<div class="fb" data-rr-landed="outline-node"><h3>📋 Outline node</h3>'
          +e.outline.map(function(x,i){return '<p>'+'&nbsp;'.repeat(i*3)+'→ '+esc(x)+'</p>'}).join('')+'</div>':'')
      +(mode==='blackletter'&&focus
        ?'<div class="fb" data-rr-landed="saved-blackletter"><h3>⚖️ Black-letter rule</h3><p>'
          +esc(e.blackLetter)+'</p></div>':'')
      +(e.missedCorrect&&e.missedCorrect.length?'<p><b>Missed correct statement(s):</b> '+esc(e.missedCorrect.join(' | '))+'</p>':'')
      +'<p><b>Black-letter:</b> '+esc(e.blackLetter)+'</p>'
      +(e.caseRule.length?'<p><b>Case / rule:</b> '+esc(e.caseRule.join(' · '))+'</p>':'')
      +'<p><b>Trap:</b> '+esc(e.trap)+'</p>'
      +'<details><summary>Full explanation + stem</summary><p>'+esc(e.stem)+'</p><p>'
      +esc(e.explanation)+'</p></details>'
      +'<div class="row"><button data-rr-nb="flashcard" data-id="'+esc(e.id)+'">🃏 Flashcard</button>'
      +'<button data-rr-nb="outline" data-id="'+esc(e.id)+'">📋 Outline</button>'
      +'<button data-rr-nb="blackletter" data-id="'+esc(e.id)+'">⚖️ Black-letter</button>'
      +(e.k?'<button data-rr-nb-memory="'+esc(e.k)+':'+(e.cardIdx||0)+'">🃏 Memory card</button>':'')
      +'</div></div>'}).join('')
    :'<p>No saved explanations yet — answer any MC question and its explanation lands here automatically.</p>')
  +'</div>';
 m.querySelector('#bf-rr-nb-home').onclick=openHub;
 wireNotebookBox(m);
 m.querySelectorAll('[data-rr-nb-memory]').forEach(function(b){b.onclick=function(){
   var p=b.dataset.rrNbMemory.split(':');navMemoryCard(p[0],+p[1])}});
 if(focusId){var el=m.querySelector('[data-rr-entry="'+focusId+'"]');
   if(el)el.scrollIntoView({block:'start'})}
 window.scrollTo(0,0);var _m=main();if(_m)_m.scrollIntoView()}

/* Hook: EVERY recorded MC answer (daily, panel tests, Tests tab, Mistakes-Only)
   transforms its explanation into the notebook. */
(function(){var prev=window.BFProgressRecordAnswer;
 window.BFProgressRecordAnswer=function(k,num,qId,earned,sel){
   if(prev)prev(k,num,qId,earned,sel);
   try{var mm=String(qId).match(/-(\d+)$/);if(!mm)return;
     var qnum=+mm[1],raw=bank(k,num)[qnum-1];if(!raw)return;
     transformExplanation({qid:k+':'+num+':'+qnum,k:k,num:num,qnum:qnum,
       topic:raw[4],stem:raw[0],explanation:raw[3],
       correctOptions:raw[2].map(function(a){return raw[1][a]}),
       selectedOptions:(sel||[]).map(function(a){return raw[1][a]}),
       earned:earned,source:'answer-hook',
       conf:window.__bfConfidence==='guessed'?'guess':window.__bfConfidence||'unsure'});
   }catch(e){}}})();

/* Scan normal-test explanation containers (panel quiz + Tests tab). */
function scanTransforms(){
 var boxes=[];
 var exp=d.getElementById('bf28exp');
 if(exp&&exp.textContent.trim().length>40)boxes.push({el:exp,surface:'panel'});
 d.querySelectorAll('.answer-feedback').forEach(function(el){
   if(el.textContent.trim().length>40)boxes.push({el:el,surface:'tests-tab'})});
 boxes.forEach(function(box){
   var el=box.el;
   if(el.querySelector('[data-rr-nb-box]'))return;
   var meta=null;
   if(box.surface==='tests-tab'){
     var card=el.closest('.card')||el.parentNode;
     var stemEl=card.querySelector('h3');
     var stem=stemEl?stemEl.textContent.trim():'';
     var explEl=[].slice.call(el.querySelectorAll('div')).sort(function(a,b){return b.textContent.length-a.textContent.length})[0]||el;
     var expl=explEl.textContent.replace(/EXPLANATION & SCORING RATIONALE|Correct|Partial credit|Incorrect/g,'').trim();
     var verdict=(el.querySelector('.verdict-pill')||{}).textContent||'';
     var earned=/Partial/.test(verdict)?0.5:/Incorrect/.test(verdict)?0:1;
     var k=window.STATE&&window.STATE.currentSubjectId;
     var chIdx=window.STATE?window.STATE.currentChapterIndex:0;
     var lp=window.BF_LECTURE_PARTNERS;
     var num=lp&&k&&lp.subjects[k]&&lp.subjects[k].chapters[chIdx]
       ?lp.subjects[k].chapters[chIdx].num:chIdx+1;
     var qid=null,qnum=0,correct=[];
     card.querySelectorAll('.option-row').forEach(function(o){
       var oc=o.getAttribute('onclick')||'';
       var mm=oc.match(/selectQuestionOption\('([^']+)'/);
       if(mm)qid=mm[1];
       if(o.classList.contains('correct'))correct.push(o.textContent.trim())});
     if(qid){var qm=String(qid).match(/-(\d+)$/);if(qm)qnum=+qm[1]}
     var raw=k&&num&&qnum?bank(k,num)[qnum-1]:null;
     meta={qid:qid?('tests:'+qid):null,k:k,num:num,qnum:qnum,
       topic:raw?raw[4]:lectureTopic(k,num),stem:stem,explanation:expl,
       correctOptions:correct,earned:earned,source:'tests-tab',
       conf:window.__bfConfidence==='guessed'?'guess':window.__bfConfidence||'unsure'};
   } else {
     var m=main();if(!m)return;
     var title=(m.querySelector('h2')||{}).textContent||'';
     var k2=null;ORDER.forEach(function(k){if(title.indexOf(subjName(k))>=0)k2=k});
     var numM=title.match(/Lecture (\d+)/);var num2=numM?+numM[1]:0;
     var headP=[].slice.call(m.querySelectorAll('p')).filter(function(p){
       return /Select exactly two/.test(p.textContent)})[0];
     var topic2=headP?headP.textContent.split('·').slice(2).join('·')
       .replace(/NY distinction|Timed.*$/g,'').trim():'Doctrine';
     var stemP=[].slice.call(m.querySelectorAll('p')).filter(function(p){
       return p.style&&p.style.lineHeight==='1.6'})[0];
     var verdict2=el.textContent;
     var earned2=/Correct — 1 pt/.test(verdict2)?1:/Partial/.test(verdict2)?0.5:0;
     var expl2=verdict2.replace(/^(Correct — 1 pt|Partial credit — 0\.5 pt \(one of two\)|Not quite — 0 pts)/,'')
       .replace(/⚠️ Trap first:[^.]*\./,'').replace(/Next\s*$/,'').trim();
     meta={qid:null,k:k2,num:num2,qnum:0,topic:topic2||'Doctrine',
       stem:stemP?stemP.textContent.trim():'',explanation:expl2,
       earned:earned2,source:'panel-test',
       conf:window.__bfConfidence==='guessed'?'guess':window.__bfConfidence||'unsure'};
   }
   if(!meta||!meta.explanation||meta.explanation.length<30)return;
   var nb=notebookOf(store()),entry=null;
   Object.keys(nb).forEach(function(id){if(meta.stem&&nb[id].stem===meta.stem)entry=nb[id]});
   if(!entry)entry=transformExplanation(meta);
   if(!entry)return;
   var holder=d.createElement('div');holder.innerHTML=notebookBox(entry);
   el.appendChild(holder);wireNotebookBox(holder)})}

function openHub(){
 var m=main();if(!m)return;var s=store(),sess=s.session;
 var cal=calibration(s),err=errorReport(s),fc=forecast(s);
 var done=sess&&sess.done,left=sess&&!sess.done?sess.queue.length-sess.idx:0;
 m.innerHTML='<div class="bf-rr'+(s.mode==='sleep'?' sleep':'')+'">'+header(s,sess)
 +'<div class="row"><button class="big" id="bf-rr-start">'
 +(done?'\u2713 Done today \u2014 review summary':sess?'\u25b6 Resume \u00b7 '+left+' left':'\u25b6 Start today\u2019s queue (one tap)')
 +'</button>'
 +'<button id="bf-rr-mode">'+(s.mode==='sleep'?'\u263e Sleep-friendly 6 \u00b7 ~7 min':'Standard 12 \u00b7 ~14 min')+' \u2014 tap to switch</button>'
 +(sess&&!done?'<button id="bf-rr-restart">\u21ba Restart today\u2019s queue</button>':'')
 +'<button id="bf-rr-qt">\u26a1 Quick Tips chunks</button>'
 +'<button id="bf-rr-nb">\ud83d\udcd3 Notebook ('+Object.keys(notebookOf(s)).length+' saved)</button></div>'
 +'<div class="card"><h3>How it works (minimum clicks)</h3><p>1. Produce the rule from memory (type or say it). '
 +'2. Tap confidence. 3. Reveal + choose two / write the slice. 4. Trap-first feedback; if you miss, tap ONE error cause '
 +'and a same-issue repair variant auto-loads. Correct + Sure auto-advances. Nothing mastered is re-served; '
 +'graduation needs a delayed transfer success \u22657 days later.</p></div>'
 +'<h2>\ud83d\udcca Calibration dashboard</h2><div class="grid">'
 +Object.keys(CONF).map(function(c){var r=cal.by[c];
   return '<div class="card"><h3>'+CONF[c].label+' (~'+CONF[c].pct+'%)</h3><p>'+r.n+' answers \u00b7 '
   +(r.n?Math.round(100*r.e/r.n)+'% actually earned':'no data yet')+'</p>'
   +(r.n?'<div class="bar"><div class="fill" style="width:'+Math.round(100*r.e/r.n)+'%"></div></div>':'')
   +'</div>'}).join('')+'</div>'
 +'<p>'+(cal.over?'\u26a0\ufe0f Overconfident when Sure \u2014 those doctrines jump the queue.'
   :cal.under?'Underconfident when Guessing \u2014 you know more than you think.'
   :'Calibration '+(cal.n?'looks honest.':'starts with your first queue.'))+'</p>'
 +'<h2>\ud83e\udded Error taxonomy</h2><div class="grid">'
 +CAUSES.map(function(c){return '<div class="card"><h3>'+esc(c[1])+'</h3><p>'+(err.by[c[0]]||0)+' tagged</p></div>'}).join('')
 +'</div><p>'+(err.top?'Top cause: <b>'+esc((CAUSES.filter(function(c){return c[0]===err.top})[0]||[])[1]||err.top)
   +'</b> \u2014 repairs target that cause first.':'Tag one cause after each miss; the report builds itself.')+'</p>'
 +'<h2>\ud83d\udd2e Forgetting forecast</h2><div class="card"><p>'
 +fc.due7+' due within 7 days \u00b7 '+fc.due30+' within 30 days \u00b7 '
 +fc.atRiskAtExam+' tracked doctrines would decay below ~70% by exam day without review \u00b7 '
 +fc.graduated+' graduated. Intervals expand 1\u21922\u21924\u21927\u219216\u219235\u219275 days in Foundation, '
 +'then compress (35/14/5-day caps) so final reviews land before July 25, 2028.</p></div>'
 +'<h2>\u2696\ufe0f Explicit confusable pairs</h2><div class="grid">'
 +ORDER.map(function(k){return '<div class="card"><h3>'+esc(subjName(k))+'</h3>'
   +(PAIRS[k]||[]).map(function(p){return '<p><b>'+esc(p[0])+' vs '+esc(p[1])+'</b><br>'+esc(p[4])+'</p>'}).join('')
   +'</div>'}).join('')+'</div></div>';
 m.querySelector('#bf-rr-start').onclick=function(){if(done)summary();else start(false)};
 m.querySelector('#bf-rr-mode').onclick=function(){var s2=store();
   s2.mode=s2.mode==='sleep'?'standard':'sleep';save(s2);openHub()};
 var rs=m.querySelector('#bf-rr-restart');
 if(rs)rs.onclick=function(){if(confirm('Restart today\u2019s queue? Progress and doctrine history are kept.'))start(true)};
 m.querySelector('#bf-rr-qt').onclick=function(){if(window.BFQuickTips)BFQuickTips()};
 var nbb=m.querySelector('#bf-rr-nb');if(nbb)nbb.onclick=function(){openNotebook(null,null)};
 window.scrollTo(0,0);var _m=main();if(_m)_m.scrollIntoView()}
function start(forceNew){
 var m=main();if(!m)return;var s=store();
 if(!forceNew&&s.session&&!s.session.done&&s.session.queue&&s.session.queue.length){
   loadSubjects(s.session.subjects||chooseSubjects(s),function(){renderItem()});return}
 m.innerHTML='<div class="bf-rr"><h2>\u26a1 Daily Retrieval-Repair</h2><p>Building today\u2019s queue\u2026 loading only the subjects that matter today.</p></div>';
 var subjects=chooseSubjects(s);
 loadSubjects(subjects,function(){
   var s2=store(),built=buildQueue(s2,s2.mode);
   s2.session={date:today(),mode:s2.mode,queue:built.queue,subjects:built.subjects,
     minutes:built.minutes,idx:0,phase:'produce',produced:'',conf:null,sel:[],repairs:0,
     done:false,startedAt:Date.now(),results:[]};
   save(s2);renderItem()})}
function cur(){var s=store();return {s:s,sess:s.session,item:s.session&&s.session.queue[s.session.idx]}}
function itemContent(item){
 if(item.format==='mc'||item.format==='writing'){
   var raw=bank(item.k,item.num)[item.qnum-1];
   return raw?{stem:raw[0],options:raw[1],answer:raw[2],explanation:raw[3],topic:raw[4]}:null}
 if(item.format==='cloze'||item.format==='teach'||item.format==='chunk'){
   var q=window.BF_QUICKTIPS[item.k],c=q.chunks[item.chunkIdx||0];
   return {title:c[0],lines:c[1]}}
 if(item.format==='diagram'){var q2=window.BF_QUICKTIPS[item.k],f=q2.flows[item.flowIdx||0];
   return {title:f[0],steps:f[1]}}
 if(item.format==='outline'){var q3=window.BF_QUICKTIPS[item.k];
   return {headings:q3.chunks.map(function(c){return c[0]}),
           flows:q3.flows.map(function(f){return f[0]})}}
 return null}
function clozeText(lines){
 var text=lines.join(' \u00b7 '),blanks=[];
 var out=text.replace(/\b(\d+(?:[-/]\d+)?(?:\.\d+)?%?|[A-Z]{3,}(?: [A-Z]{2,})*)\b/g,function(m){
   if(blanks.length>=4)return m;blanks.push(m);return '_____('+(blanks.length)+')'});
 if(blanks.length<2){ /* fall back: blank long content words */
   out=text.replace(/\b([A-Za-z]{8,})\b/g,function(m){if(blanks.length>=3)return m;
     blanks.push(m);return '_____('+(blanks.length)+')'})}
 return {text:out,blanks:blanks}}
function renderItem(){
 var m=main();if(!m)return;var c=cur(),s=c.s,sess=c.sess,item=c.item;
 if(!sess||!item){summary();return}
 if(sess.idx>=sess.queue.length){finish();return}
 var content=itemContent(item);
 if(!content){sess.idx++;save(s);renderItem();return}
 var kindLabel={due:'\u23f0 Due repair \u00b7 same issue, new facts',new:'\u2728 Weak / new',
   confusable:'\u2696\ufe0f Confusable pair',transfer:'\ud83c\udf93 Transfer proof',
   writing:'\u270d\ufe0f NextGen writing slice',cloze:'\ud83e\udde9 Cloze deletion',
   teach:'\ud83c\udf99 Teach-back',diagram:'\ud83d\udddc Diagram redraw from memory',
   outline:'\ud83d\udccb Blank outline reconstruction',chunk:'\ud83e\udde0 Rule chunk recall',
   prereq:'\ud83e\ude9c Prerequisite repair',repair:'\ud83d\udd27 Repair variant'}[item.kind]||item.kind;
 var pct=Math.round(100*sess.idx/sess.queue.length);
 var head='<div class="bf-rr'+(sess.mode==='sleep'?' sleep':'')+'">'
  +'<div class="row"><button id="bf-rr-home">\u2190 Daily hub</button>'
  +'<span class="pill">'+kindLabel+'</span><span class="pill">'+esc(subjName(item.k))
  +(item.num?' \u00b7 Lecture '+item.num:'')+'</span>'
  +'<span class="pill">Item '+(sess.idx+1)+' / '+sess.queue.length+'</span>'
  +'<span class="pill">~'+sess.minutes+' min total</span></div>'
  +'<div class="prog"><div style="width:'+pct+'%"></div></div>'
  +'<div class="why">'+esc(item.why||whyLabel(item,s))
  +(item.pairLabel?'<br><b>'+esc(item.pairLabel)+'</b>':'')+'</div>'
  +'<h2>'+esc(item.topic)+'</h2>';
 if(sess.phase==='produce'){
   var prompt,body='';
   if(item.format==='mc'){prompt='Produce before reveal: state the governing rule, why it decides these facts, and the trap \u2014 before you see any options.';
     body='<p style="line-height:1.6">'+esc(content.stem)+'</p>'}
   else if(item.format==='writing'){prompt='NextGen slice: in 3\u20135 sentences \u2014 Issue \u2192 Rule \u2192 Apply these facts \u2192 Conclusion / next step for the client. Integrated with '+esc(item.integratedWith||'another subject')+' thinking.';
     body='<p style="line-height:1.6">'+esc(content.stem)+'</p>'}
   else if(item.format==='cloze'){var cz=clozeText(content.lines);item._blanks=cz.blanks;
     prompt='Cloze deletion: fill each blank from memory.';
     body='<p style="line-height:1.7">'+esc(cz.text)+'</p>'
       +cz.blanks.map(function(b,i){return '<input type="text" data-cloze="'+i+'" placeholder="Blank '+(i+1)+'" aria-label="Blank '+(i+1)+'">'}).join('')}
   else if(item.format==='diagram'){prompt='Redraw the diagram from memory: tap the steps in the correct order.';
     var order=content.steps.map(function(x,i){return i});
     var r=rng(hash(sess.date+item.qid));order.sort(function(){return r()-0.5});
     item._order=order;
     body='<p><b>'+esc(content.title)+'</b></p><div id="bf-rr-steps">'
       +order.map(function(i){return '<button class="step" data-step="'+i+'">'+esc(content.steps[i])+'</button>'}).join('')
       +'</div><p id="bf-rr-picked">Your order: \u2014</p>'}
   else if(item.format==='outline'){prompt='Blank outline: reconstruct this subject\u2019s rule-chunk headings from memory (one per line).';
     body='<p>'+esc(subjName(item.k))+' \u2014 '+(content.headings.length)+' chunks + '+(content.flows.length)+' ladders to recall.</p>'}
   else{prompt='Teach-back: explain this chunk out loud as if teaching it, then type the skeleton (rule \u2192 elements \u2192 trap).';
     body='<p><b>'+esc(content.title||item.topic)+'</b></p>'}
   m.innerHTML=head+'<p><b>1 \u00b7 Produce.</b> '+esc(prompt)+'</p>'+body
    +(item.format==='cloze'||item.format==='diagram'?''
      :'<textarea id="bf-rr-produce" placeholder="Rule \u2192 why these facts \u2192 trap\u2026 (or tap I don\u2019t know yet)">'
       +esc(sess.produced||'')+'</textarea>')
    +'<div class="row"><span><b>2 \u00b7 Confidence:</b></span>'
    +Object.keys(CONF).map(function(cf){return '<button data-conf="'+cf+'" aria-pressed="'+(sess.conf===cf)+'">'
      +CONF[cf].label+' ~'+CONF[cf].pct+'%</button>'}).join('')
    +'<button id="bf-rr-dunno">I don\u2019t know yet</button></div>'
    +'<div class="row"><button class="big" id="bf-rr-reveal">3 \u00b7 Reveal</button>'
    +'<span id="bf-rr-hint">Produce + confidence unlocks reveal.</span></div></div>';
   var picked=[];
   function ready(){
     var s2=store(),se=s2.session;
     var produced=item.format==='cloze'
       ?[].some.call(m.querySelectorAll('[data-cloze]'),function(i){return i.value.trim().length>=1})
       :item.format==='diagram'?picked.length===content.steps.length
       :(se.produced||'').trim().length>=3;
     var btn=m.querySelector('#bf-rr-reveal');
     btn.disabled=!(produced&&se.conf);
     m.querySelector('#bf-rr-hint').textContent=btn.disabled
       ?'Produce + confidence unlocks reveal.':'Ready \u2014 reveal when you are.'}
   var ta=m.querySelector('#bf-rr-produce');
   if(ta)ta.addEventListener('input',function(){var s2=store();s2.session.produced=ta.value;save(s2);ready()});
   m.querySelectorAll('[data-cloze]').forEach(function(i){i.addEventListener('input',ready)});
   m.querySelectorAll('[data-step]').forEach(function(b){b.onclick=function(){
     var i=+b.dataset.step;if(picked.indexOf(i)>=0)return;picked.push(i);b.disabled=true;
     b.textContent=picked.length+'. '+b.textContent;
     m.querySelector('#bf-rr-picked').textContent='Your order: '+picked.map(function(x){return x+1}).join(' \u2192 ');
     var s2=store();s2.session.picked=picked;save(s2);ready()}});
   m.querySelectorAll('[data-conf]').forEach(function(b){b.onclick=function(){
     var s2=store();s2.session.conf=b.dataset.conf;save(s2);
     m.querySelectorAll('[data-conf]').forEach(function(x){
       x.setAttribute('aria-pressed',String(x===b))});ready()}});
   m.querySelector('#bf-rr-dunno').onclick=function(){var s2=store();
     s2.session.produced='I don\u2019t know yet';s2.session.conf='guess';save(s2);
     if(ta)ta.value=s2.session.produced;
     m.querySelectorAll('[data-conf]').forEach(function(x){
       x.setAttribute('aria-pressed',String(x.dataset.conf==='guess'))});ready()};
   m.querySelector('#bf-rr-reveal').onclick=function(){
     var s2=store();
     if(item.format==='cloze'){s2.session.produced=[].map.call(
       m.querySelectorAll('[data-cloze]'),function(i){return i.value}).join(' | ')}
     s2.session.phase='choose';save(s2);renderItem()};
   ready();
 } else if(sess.phase==='choose'){
   if(item.format==='mc'||item.format==='writing'){
     m.innerHTML=head+'<p style="line-height:1.6">'+esc(content.stem)+'</p>'
      +'<p><b>Select exactly two.</b> Your production: <i>'+esc(sess.produced||'')+'</i></p>'
      +content.options.map(function(o,j){var on=(sess.sel||[]).indexOf(j)>=0;
        return '<label><input type="checkbox" value="'+j+'"'+(on?' checked':'')+'> '+esc(o)+'</label>'}).join('')
      +'<div class="row"><button class="big" id="bf-rr-check">Check</button></div></div>';
     var boxes=[].slice.call(m.querySelectorAll('input[type=checkbox][value]'));
     function sync(){var sel=boxes.filter(function(x){return x.checked}).map(function(x){return +x.value});
       var s2=store();s2.session.sel=sel;save(s2);
       var btn=m.querySelector('#bf-rr-check');btn.disabled=sel.length!==2;
       btn.textContent=sel.length===2?'Check':'Check (pick 2)'}
     boxes.forEach(function(b){b.onchange=function(){
       if(boxes.filter(function(x){return x.checked}).length>2)b.checked=false;sync()}});
     sync();
     m.querySelector('#bf-rr-check').onclick=function(){checkMC(content)};
   } else {
     /* reveal + self-grade / auto-grade formats */
     var model='',auto=null;
     if(item.format==='cloze'){var cz2=clozeText(content.lines);
       var given=(sess.produced||'').split(' | ');
       var hits=cz2.blanks.filter(function(b,i){
         return given[i]&&b.toLowerCase().indexOf(given[i].trim().toLowerCase())>=0
           ||given[i]&&given[i].trim().toLowerCase().indexOf(b.toLowerCase())>=0}).length;
       auto=cz2.blanks.length?hits/cz2.blanks.length:0;
       model='<p>'+esc(content.lines.join(' \u00b7 '))+'</p><p>Blanks: <b>'
         +esc(cz2.blanks.join(' \u00b7 '))+'</b> \u00b7 you hit '+hits+'/'+cz2.blanks.length+'</p>'}
     else if(item.format==='diagram'){
       var picked2=sess.picked||[];
       var right=picked2.filter(function(x,i){return x===i}).length;
       auto=content.steps.length?right/content.steps.length:0;
       model='<p><b>'+esc(content.title)+'</b></p>'+content.steps.map(function(x,i){
         return '<p>'+(i+1)+'. '+esc(x)+'</p>'}).join('')
         +'<p>Correct positions: '+right+'/'+content.steps.length+'</p>'}
     else if(item.format==='outline'){
       var text=(sess.produced||'').toLowerCase();
       var hit=content.headings.filter(function(h){
         return h.toLowerCase().split(/[^a-z]+/).filter(function(w){return w.length>4})
           .some(function(w){return text.indexOf(w)>=0})}).length;
       auto=content.headings.length?hit/content.headings.length:0;
       model='<p><b>Chunks:</b></p>'+content.headings.map(function(h){return '<p>\u2022 '+esc(h)+'</p>'}).join('')
         +'<p><b>Ladders:</b></p>'+content.flows.map(function(h){return '<p>\u2022 '+esc(h)+'</p>'}).join('')
         +'<p>You recalled '+hit+'/'+content.headings.length+' chunk headings.</p>'}
     else{model='<p><b>'+esc(content.title)+'</b></p>'
       +content.lines.map(function(l){return '<p>\u2022 '+esc(l)+'</p>'}).join('')}
     m.innerHTML=head+'<p><b>Your production:</b> <i>'+esc(sess.produced||'\u2014')+'</i></p>'
      +'<div class="fb"><h3>Model chunk</h3>'+model+'</div>'
      +'<p><b>Grade honestly</b> (this sets your spacing):</p><div class="row">'
      +'<button data-grade="1">\u2713 Got it</button><button data-grade="0.5">Partly</button>'
      +'<button data-grade="0">Missed it</button></div></div>';
     m.querySelectorAll('[data-grade]').forEach(function(b){b.onclick=function(){
       var earned=auto!=null?Math.round(auto*2)/2:+b.dataset.grade;
       record(item,earned,content);feedback(item,earned,content,null)}});
   }
 } else { /* feedback phase re-render after reload */
   var res=sess.results[sess.idx];
   if(res)feedback(item,res.earned,content,res,true);else{sess.phase='produce';save(s);renderItem()}
 }
 var home=m.querySelector('#bf-rr-home');if(home)home.onclick=openHub;
 window.scrollTo(0,0);var _m=main();if(_m)_m.scrollIntoView()}
function trapOf(expl){var t=(String(expl||'').match(/[^.]*\bTrap\b[^.]*\./i)||[''])[0];
 return t||'Trap: the attractive wrong options state a real rule for different facts \u2014 check the trigger words before the rule.'}
function chunkFor(item){var q=window.BF_QUICKTIPS&&window.BF_QUICKTIPS[item.k];if(!q)return null;
 if(item.chunkIdx!=null&&q.chunks[item.chunkIdx])
   return {title:q.chunks[item.chunkIdx][0],lines:q.chunks[item.chunkIdx][1],
     cardIdx:item.chunkIdx,isFlow:false};
 if(item.flowIdx!=null&&q.flows[item.flowIdx])
   return {title:q.flows[item.flowIdx][0],lines:q.flows[item.flowIdx][1],
     cardIdx:q.chunks.length+item.flowIdx,isFlow:true};
 var words=String(item.topic||'').toLowerCase().split(/[^a-z]+/).filter(function(w){return w.length>4});
 var best=null,bestScore=-1;
 q.chunks.forEach(function(c,i){
   var text=(c[0]+' '+c[1].join(' ')).toLowerCase();
   var sc=words.filter(function(w){return text.indexOf(w)>=0}).length;
   if(sc>bestScore){bestScore=sc;best={title:c[0],lines:c[1],cardIdx:i,isFlow:false}}});
 q.flows.forEach(function(c,i){
   var text=(c[0]+' '+c[1].join(' ')).toLowerCase();
   var sc=words.filter(function(w){return text.indexOf(w)>=0}).length;
   if(sc>bestScore){bestScore=sc;best={title:c[0],lines:c[1],
     cardIdx:q.chunks.length+i,isFlow:true}}});
 return best}
/* Direct navigation from feedback to the exact study objects. */
function navMemoryCard(k,cardIdx){
 if(!window.BF_QUICKTIPS_API)return;
 window.BF_QUICKTIPS_API.subject(k);
 setTimeout(function(){var m=main();if(!m)return;
   var card=m.querySelector('[data-qt-flip="'+cardIdx+'"]');
   if(card){card.scrollIntoView({block:'center'});
     card.style.outline='4px solid #7ee2a0';card.click();
     card.setAttribute('data-rr-landed','memory-card')}},350)}
function navFlashcards(k){if(window.BF_QUICKTIPS_API)window.BF_QUICKTIPS_API.drill(k)}
function navOutline(k){
 if(!window.BF_QUICKTIPS_API)return;
 window.BF_QUICKTIPS_API.subject(k);
 setTimeout(function(){var m=main();if(!m)return;
   var heads=[].slice.call(m.querySelectorAll('h2'));
   var h=heads.filter(function(x){return /Chunks to memorize/.test(x.textContent)})[0];
   if(h){h.scrollIntoView({block:'start'});h.setAttribute('data-rr-landed','outline');
     h.style.outline='4px solid #7ee2a0'}},350)}
function navBlackLetter(){
 var el=d.getElementById('bf-rr-blackletter');
 if(el){el.scrollIntoView({block:'center'});el.style.outline='4px solid #7ee2a0';
   el.setAttribute('data-rr-landed','black-letter')}}
function checkMC(content){
 var c=cur(),item=c.item,sess=c.sess,sel=sess.sel||[];
 var hits=content.answer.filter(function(a){return sel.indexOf(a)>=0}).length;
 var earned=hits===2?1:hits===1?0.5:0;
 record(item,earned,content);feedback(item,earned,content,null)}
function record(item,earned,content){
 var s=store(),sess=s.session;
 if(sess.results[sess.idx])return; /* never double-record */
 var conf=sess.conf||'guess';
 var it=schedule(s,item.key,item,earned,conf,item.kind);
 s.log.push({t:Date.now(),conf:conf,earned:earned,k:item.k,kind:item.kind,format:item.format});
 if(s.log.length>2000)s.log=s.log.slice(-2000);
 sess.results[sess.idx]={earned:earned,conf:conf,sel:(sess.sel||[]).slice(),
   produced:sess.produced||'',interval:it.interval,due:it.due,graduated:!!it.graduated};
 sess.phase='feedback';save(s);
 if(item.qnum&&window.BFProgressRecordAnswer){
   window.__bfConfidence=CONF[conf].srs;
   window.BFProgressRecordAnswer(item.k,item.num,
     'bf28-'+item.k+'-'+item.num+'-'+item.qnum,earned,sess.sel||[]);
   window.__bfConfidence=null}
 if(window.BF_QUICKTIPS_API)try{ /* keep streak/activity alive */
   var a=ls('bf-qt-activity')||{};a[today()]=1;ls('bf-qt-activity',a)}catch(e){}}
function feedback(item,earned,content,res,rerender){
 var m=main();if(!m)return;var s=store(),sess=s.session;
 res=res||sess.results[sess.idx]||{earned:earned,conf:sess.conf,sel:sess.sel||[]};
 var conf=res.conf||'guess';
 var verdict=earned===1?'\u2713 Correct \u2014 1 pt':earned===0.5?'Partial \u2014 0.5 pt':'\u2717 Not yet \u2014 0 pts';
 var calib=conf==='sure'&&earned<1?'\u26a0\ufe0f Confident-wrong: this doctrine jumps tomorrow\u2019s queue.'
   :conf==='guess'&&earned===1?'Fragile correct: guessed right still returns soon.'
   :conf==='sure'&&earned===1?'Well calibrated: sure and right \u2014 interval expands.'
   :'Calibration logged ('+CONF[conf].label+' ~'+CONF[conf].pct+'%).';
 var chunk=chunkFor(item);
 var hook=window.BFMemoryHook?window.BFMemoryHook(item.topic):null;
 var optsHtml='';
 if(content&&content.options){
   optsHtml='<p><b>Correct two:</b></p>'+content.answer.map(function(a){
     return '<p>\u2713 '+esc(content.options[a])+'</p>'}).join('')
    +(res.sel||[]).filter(function(x){return content.answer.indexOf(x)<0}).map(function(x){
      return '<p>\u2717 Your pick: '+esc(content.options[x])
        +'<br><i>Why it fails: it does not satisfy the '+esc(item.topic)
        +' rule on these facts \u2014 compare its trigger with the correct two above.</i></p>'}).join('')}
 var writingHtml=item.format==='writing'
   ?'<div class="fb"><h3>Performance checklist</h3><p>\u2610 Issue spotted \u00b7 \u2610 Rule stated as a chunk \u00b7 '
    +'\u2610 Facts applied both ways \u00b7 \u2610 Conclusion + client next step \u00b7 \u2610 NY distinction checked</p>'
    +'<p>Your slice: <i>'+esc(res.produced||'')+'</i></p></div>':'';
 m.innerHTML='<div class="bf-rr'+(sess.mode==='sleep'?' sleep':'')+'">'
  +'<div class="row"><button id="bf-rr-home">\u2190 Daily hub</button>'
  +'<span class="pill">Item '+(sess.idx+1)+' / '+sess.queue.length+'</span>'
  +'<span class="pill">Next review in '+res.interval+'d</span>'
  +(res.graduated?'<span class="pill">\ud83c\udf93 Graduated \u2014 delayed transfer proof</span>':'')+'</div>'
  +'<h2>'+verdict+' \u00b7 '+esc(item.topic)+'</h2>'
  +'<p>'+esc(calib)+'</p>'+optsHtml
  +(content&&content.explanation?'<p>\u26a0\ufe0f <b>Trap first:</b> '+esc(trapOf(content.explanation))+'</p>'
    +'<div class="fb"><h3>Elaborated feedback</h3><p style="line-height:1.6">'+esc(content.explanation)+'</p></div>':'')
  +(item.contrast?'<div class="why"><b>Don\u2019t confuse:</b> '+esc(item.pairLabel)+' \u2014 '+esc(item.contrast)+'</div>':'')
  +(chunk?'<div class="fb" id="bf-rr-blackletter"><h3>\u2696\ufe0f Black-letter rule chunk \u2014 '+esc(chunk.title)+'</h3>'
    +chunk.lines.map(function(l){return '<p>\u2022 '+esc(l)+'</p>'}).join('')
    +'<div class="row"><button data-rr-nav="memory">\ud83c\udccf Memory card</button>'
    +'<button data-rr-nav="flash">\ud83c\udccf Flashcard drill</button>'
    +'<button data-rr-nav="outline">\ud83d\udccb Outline</button>'
    +'<button data-rr-nav="blackletter">\u2696\ufe0f Black-letter rule</button></div></div>':'')
  +(hook?'<p>\ud83e\udde0 Remember it \u2014 <b>'+esc(hook.acronym)+'</b>: '+hook.hook+'</p>':'')
  +writingHtml
  +(content&&content.explanation?notebookBox(notebookOf(store())[item.qid]||transformExplanation({qid:item.qid,k:item.k,num:item.num,qnum:item.qnum,topic:item.topic,stem:content.stem,explanation:content.explanation,correctOptions:content.answer?content.answer.map(function(a){return content.options[a]}):[],selectedOptions:(res.sel||[]).map(function(a){return content.options[a]}),earned:earned,source:'daily',conf:conf,skipSchedule:true,chunkIdx:item.chunkIdx,flowIdx:item.flowIdx})):'')
  +(earned<1||conf==='guess'
    ?'<p><b>Tag the cause (one tap \u2192 repair variant loads):</b></p><div class="row">'
     +CAUSES.map(function(c){return '<button data-cause="'+c[0]+'">'+esc(c[1])+'</button>'}).join('')+'</div>'
    :'')
  +'<div class="row"><button class="big" id="bf-rr-next">'
  +(sess.idx+1>=sess.queue.length?'Finish \u2192 summary':'Next \u2192')+'</button>'
  +(earned===1&&conf==='sure'?'<span id="bf-rr-auto">Auto-advancing in 4s \u2014 tap Next to go now.</span>':'')
  +'</div></div>';
 m.querySelector('#bf-rr-home').onclick=openHub;
 m.querySelectorAll('[data-rr-nav]').forEach(function(b){b.onclick=function(){
   var t=b.dataset.rrNav;
   if(t==='memory')navMemoryCard(item.k,chunk?chunk.cardIdx:0);
   else if(t==='flash')navFlashcards(item.k);
   else if(t==='outline')navOutline(item.k);
   else navBlackLetter()}});
 wireNotebookBox(m);
 m.querySelector('#bf-rr-next').onclick=function(){advance(null)};
 m.querySelectorAll('[data-cause]').forEach(function(b){b.onclick=function(){
   advance(b.dataset.cause)}});
 if(earned===1&&conf==='sure'&&!rerender){
   var idxAt=sess.idx;
   setTimeout(function(){var s2=store();
     if(s2.session&&s2.session.idx===idxAt&&s2.session.phase==='feedback'
       &&d.querySelector('#bf-rr-auto'))advance(null)},4000)}
 window.scrollTo(0,0);var _m=main();if(_m)_m.scrollIntoView()}
function advance(cause){
 var s=store(),sess=s.session,item=sess.queue[sess.idx],res=sess.results[sess.idx];
 if(cause&&item){var it=s.items[item.key];
   if(it){it.errors=it.errors||{};it.errors[cause]=(it.errors[cause]||0)+1;s.items[item.key]=it}
   /* same-issue repair variant: different question, inserted next (max 4/day) */
   if(!item.qnum&&sess.repairs<4){
     var rep2=null;
     if(item.format==='cloze'||item.format==='teach'||item.format==='chunk'){
       rep2={kind:'repair',format:item.format==='teach'?'cloze':'teach',k:item.k,num:item.num||0,
         topic:item.topic,chunkIdx:item.chunkIdx||0,minutes:1,
         key:item.key,qid:'repair:'+item.qid+':'+sess.repairs,
         why:'Why this: error-cause repair ('+cause+') \u00b7 same chunk, different format'}}
     else if(item.format==='diagram'||item.format==='outline'){
       var rc=chunkOf(item.k,rng(hash(today()+item.qid)));
       rep2={kind:'repair',format:'cloze',k:item.k,num:0,topic:rc?rc.title:item.topic,
         chunkIdx:rc?rc.idx:0,minutes:0.8,key:item.k+':chunk:'+(rc?rc.title:item.topic),
         qid:'repair:'+item.qid+':'+sess.repairs,
         why:'Why this: error-cause repair ('+cause+') \u00b7 cloze the same subject chunk'}}
     if(rep2){sess.queue.splice(sess.idx+1,0,rep2);sess.repairs++}}
   if(item.qnum&&sess.repairs<4){
     var exclude={};sess.queue.forEach(function(x){if(x.qid)exclude[x.qid]=1});
     var rand=rng(hash(today()+item.qid+sess.repairs));
     var qn=variantFor(item.k,item.num,item.topic,exclude,s,rand);
     if(qn){var rep=qMeta(item.k,item.num,qn,'repair');
       rep.why='Why this: error-cause repair ('+cause+') \u00b7 same issue, new facts, never a repeat';
       sess.queue.splice(sess.idx+1,0,rep);sess.repairs++}}}
 sess.idx++;sess.phase='produce';sess.produced='';sess.conf=null;sess.sel=[];sess.picked=[];
 save(s);
 if(sess.idx>=sess.queue.length)finish();else renderItem()}
function finish(){
 var s=store(),sess=s.session;if(!sess)return;
 sess.done=true;sess.doneAt=Date.now();s.doneDays[today()]=1;save(s);summary()}
function summary(){
 var m=main();if(!m)return;var s=store(),sess=s.session;
 var res=sess?sess.results.filter(Boolean):[];
 var score=res.reduce(function(a,r){return a+r.earned},0);
 var cal=calibration(s),err=errorReport(s),fc=forecast(s);
 var streak=0,day=new Date();day.setHours(0,0,0,0);
 while(true){var key=day.getFullYear()+'-'+('0'+(day.getMonth()+1)).slice(-2)+'-'+('0'+day.getDate()).slice(-2);
   if(s.doneDays[key]){streak++;day=new Date(day.getTime()-DAY)}else break}
 m.innerHTML='<div class="bf-rr'+(s.mode==='sleep'?' sleep':'')+'">'+header(s,sess)
  +'<div class="card"><h2>\u2713 Done'+(sess&&sess.date?' \u00b7 '+esc(sess.date):'')+'</h2>'
  +'<p>Score '+score+' / '+res.length+(res.length?' ('+Math.round(100*score/res.length)+'%)':'')
  +' \u00b7 streak '+streak+' day(s) \u00b7 '+(sess?sess.repairs:0)+' repair variant(s)</p>'
  +'<p>Calibration: '+Object.keys(CONF).map(function(c){var r=cal.by[c];
     return CONF[c].label+' '+(r.n?Math.round(100*r.e/r.n)+'% of '+r.n:'\u2014')}).join(' \u00b7 ')
  +(cal.brier!=null?' \u00b7 Brier '+cal.brier:'')+'</p>'
  +'<p>Errors: '+(err.total?CAUSES.filter(function(c){return err.by[c[0]]})
     .map(function(c){return esc(c[1])+' \u00d7'+err.by[c[0]]}).join(' \u00b7 '):'none tagged yet')+'</p>'
  +'<p>Tomorrow\u2019s queue is already forming: '+fc.due7+' due within 7 days, '
  +fc.graduated+' graduated, '+fc.atRiskAtExam+' at risk by exam day without review.</p>'
  +(s.mode==='sleep'?'<p>\u263e Sleep-friendly finish: one chunk to carry into sleep \u2014 '
     +esc((chunkFor({k:(sess&&sess.subjects[0])||'civpro',topic:''})||{title:''}).title)+'.</p>':'')
  +'<div class="row"><button id="bf-rr-again">\u21ba New queue (extra reps)</button>'
  +'<button id="bf-rr-hub">Daily hub</button>'
  +'<button id="bf-rr-qt2">\u26a1 Quick Tips</button></div></div></div>';
 m.querySelector('#bf-rr-again').onclick=function(){start(true)};
 m.querySelector('#bf-rr-hub').onclick=openHub;
 m.querySelector('#bf-rr-qt2').onclick=function(){if(window.BFQuickTips)BFQuickTips()};
 window.scrollTo(0,0);var _m=main();if(_m)_m.scrollIntoView()}

/* ---------- prominent injection: home hero + panel bar ---------- */
function enhance(p){
 if(!p)return;var m=p.querySelector('#bf28main');if(!m)return;
 if(!p.querySelector('.bf-rr-bar')){
   var bar=d.createElement('div');bar.className='bf-rr-bar';
   bar.innerHTML='<button data-rr-hub="1" style="font-size:1.05em">\u26a1 Daily Retrieval-Repair \u00b7 one queue</button>';
   var firstBar=m.parentNode.querySelector('.bf-easy-bar,.bf-top10,.bf-qt-bar');
   m.parentNode.insertBefore(bar,firstBar||m);
   bar.querySelector('[data-rr-hub]').onclick=openHub}
 if(m.querySelector('[data-subj]')&&!m.querySelector('.bf-rr-home')){
   var s=store(),sess=s.session,sec=d.createElement('div');
   sec.className='bf-rr bf-rr-home';
   sec.innerHTML=header(s,sess)
    +'<div class="row"><button class="big" data-rr-start="1">'
    +(sess&&sess.done?'\u2713 Done today \u2014 summary'
      :sess?'\u25b6 Resume \u00b7 '+(sess.queue.length-sess.idx)+' left'
      :'\u25b6 Start today\u2019s queue (one tap)')+'</button>'
    +'<button data-rr-hub="1">Calibration \u00b7 errors \u00b7 forecast</button></div>'
    +'<p>Produce \u2192 confidence \u2192 reveal \u2192 trap feedback \u2192 repair variant \u2192 spaced toward July 2028. '
    +'Cloze, teach-back, diagram redraw, blank outline, confusable pairs and a writing slice ride inside the same queue.</p>';
   m.insertBefore(sec,m.firstChild);
   sec.querySelector('[data-rr-start]').onclick=function(){
     var s2=store();if(s2.session&&s2.session.done)summary();else start(false)};
   sec.querySelector('[data-rr-hub]').onclick=openHub}}
new MutationObserver(function(){enhance(d.querySelector('.bf28'));scanTransforms()})
 .observe(d.body,{childList:true,subtree:true});
window.BFDailyRepair=openHub;
window.BF_RR_API={open:openHub,start:start,summary:summary,store:store,
 calibration:function(){return calibration(store())},
 errors:function(){return errorReport(store())},
 forecast:function(){return forecast(store())},
 pairs:PAIRS,causes:CAUSES,daysToExam:daysToExam,phase:phase,
 buildQueue:buildQueue,chooseSubjects:chooseSubjects,chunkFor:chunkFor,
 navMemoryCard:navMemoryCard,navFlashcards:navFlashcards,navOutline:navOutline,navBlackLetter:navBlackLetter,
 transformExplanation:transformExplanation,openNotebook:openNotebook,scanTransforms:scanTransforms,
 notebook:function(){return notebookOf(store())}};
})();

/* ===== BarForge Study System — the 100 improvements, grouped (website, 2026-12-27) =====
   ONE integrated hub in the 189-lecture panel, six groups only:
   Today queue / Learn chunk / Practice / Repair mistakes / Exam simulator / Progress.
   It does NOT duplicate existing mechanics: daily queue, cloze, teach-back, diagram
   redraw, blank outline, confusable pairs, calibration, notebook transforms and
   Quick Tips ladders are the Retrieval-Repair / Quick Tips flows, routed to here.
   New genuine mechanics added by this layer: one-screen learn chunk (gist -> black
   letter -> trap -> why -> worked -> completion -> independent), element grids,
   non-examples, flip-one-fact, trigger-fact highlighting + controlling fact,
   contrast tables, timelines, exception/burden/remedy/defense/estates/damages/
   formation maps, federal-vs-NY toggle, timed interleaved/blocked MCQ with
   why-each-option-fails, short/medium/IRAC/issue-speed/research/drafting/
   counseling/essay-outline writing drills with rubric checklists, evening recap,
   voice answer, high-yield-first + low-yield suppression, delayed-recall progress,
   predicted-vs-actual, prerequisite graph, streak without guilt, export/import,
   offline status. Own key only (bf-ss-v1); lecture answers go through
   BFProgressRecordAnswer so resume / Start Over / Mistakes-Only stay consistent
   and answered questions are never re-served. BarForge-created study content,
   not official NCBE material. */
(function(){
var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
var DAY=86400000;
function store(){var s=ls('bf-ss-v1');if(!s||s.v!==1)s={v:1,log:[],seen:{},prefs:{suppressLow:false,nyMode:'both'},writing:{},days:{},draft:null};return s}
function save(s){ls('bf-ss-v1',s)}
function today(){var n=new Date();return n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2)}
function log(kind,k,score){var s=store();s.log.push({t:Date.now(),kind:kind,k:k||'',score:score==null?null:score});
 if(s.log.length>600)s.log=s.log.slice(-600);s.days[today()]=1;save(s)}
function qt(k){return (window.BF_QUICKTIPS||{})[k]}
function subjName(k){var q=qt(k);return q?q.name:k}
function rr(){return window.BF_RR_API||null}
function speak(text){try{if(!window.speechSynthesis)return false;speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(text);u.rate=0.98;speechSynthesis.speak(u);return true}catch(e){return false}}
function hash(s){var h=2166136261;for(var i=0;i<String(s).length;i++){h^=String(s).charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function prog(){return ls('bf-lecture-progress-v1')||{}}
function answersOf(k,num){var e=prog()[k+':'+num];return (e&&e.answers)||{}}
function bank(k,num){var b=window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k];return (b&&b[String(num)])||[]}
function loadSubjects(keys,cb){var i=0;(function next(){if(i>=keys.length)return cb();
 window.BF28LoadLectureMC(keys[i++],function(){next()})})()}

var css='.bf-ss .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}'
+'.bf-ss textarea{width:100%;box-sizing:border-box;min-height:110px;font-size:16px;border-radius:12px;padding:12px;border:2px solid #c9a227;background:#fff;color:#0a1e3f}'
+'.bf-ss input[type=text]{width:100%;box-sizing:border-box;min-height:48px;font-size:16px;border-radius:10px;padding:10px;border:2px solid #c9a227;background:#fff;color:#0a1e3f;margin:4px 0}'
+'.bf-ss .why{background:#fff8dc;color:#0a1e3f;border-left:6px solid #c9a227;border-radius:10px;padding:10px 12px;margin:10px 0;line-height:1.55}'
+'.bf-ss .fb{background:#ffffff14;border:1px solid #c9a22766;border-radius:14px;padding:14px;margin:12px 0;line-height:1.6}'
+'.bf-ss .bar{height:12px;background:#0004;border-radius:99px;overflow:hidden;margin:2px 0 8px}.bf-ss .fill{height:100%;background:#c9a227}'
+'.bf-ss .egrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:8px 0}'
+'.bf-ss .ecell{background:#ffffff14;border:1px solid #c9a22766;border-radius:10px;padding:10px;min-height:64px;text-align:left;color:inherit;width:100%}'
+'.bf-ss table{width:100%;border-collapse:collapse;margin:8px 0}.bf-ss td,.bf-ss th{border:1px solid #c9a22766;padding:8px;text-align:left;vertical-align:top}'
+'.bf-ss .sent{display:block;width:100%;text-align:left;margin:6px 0;background:#ffffff14;color:inherit}'
+'.bf-ss .sent[aria-pressed="true"]{background:#c9a227;color:#0a1e3f}'
+'.bf-ss .timer{font-variant-numeric:tabular-nums;font-weight:800}'
+'.bf-ss .big{font-size:1.1em;padding:14px 20px}'
+'.bf-ss .grp{border-top:3px solid #c9a227;margin-top:22px;padding-top:6px}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

/* ---------- authored study data (BarForge-created, paraphrased doctrine) ---------- */
var WHY={
 civpro:'Procedure exists so cases are decided on the merits, in a court with power over the parties and the claim, with fair notice and one full chance to be heard — every deadline and gate serves notice, finality, or federalism.',
 contracts:'Contract law protects bargained-for expectations so people can plan and trade: formation rules find real assent, writing rules prevent fraud, and remedies put the promisee where performance would have.',
 torts:'Tort law shifts the cost of unreasonable harm to the person who created the risk, deters carelessness, and compensates victims — fault rules are about who should bear a loss, not just who caused it.',
 busassoc:'Entity law lets people pool capital and take business risk without betting their house, while fiduciary duties police the insiders who control other people\u2019s money.',
 crim:'Criminal law punishes culpable choices and deters harm; constitutional procedure limits the state\u2019s power so convictions are reliable and rights survive accusation.',
 evidence:'Evidence rules keep the fact-finder focused on reliable proof: relevance admits what helps, hearsay and character rules exclude what misleads, privileges protect relationships the law values.',
 conlaw:'The Constitution allocates power (who may act) and limits it (rights no majority may override); scrutiny levels calibrate how suspicious courts are of the government\u2019s reason.',
 property:'Property rules make ownership predictable so land can be bought, financed, and improved: recording acts reward diligence, estates rules honor intent within limits, and possession rules settle stale claims.',
 family:'Family law protects children first and dependent spouses second: status rules are formal because marriage/divorce change legal identity, and money rules prevent one spouse\u2019s unpaid work from becoming poverty.'};
var FLIP=[
 ['civpro','Diversity: plaintiff NY, defendant NJ, $80,000 claimed. Federal court OK on diversity.','Flip one fact: the claim is exactly $75,000.','Now it fails — amount must be MORE than $75,000.'],
 ['civpro','Defendant waived service. Answer due in 60 days.','Flip: no waiver, served personally.','Answer due in 21 days. Waiver buys time.'],
 ['contracts','Seller ships nonconforming goods; buyer rejects. UCC perfect-tender rule helps the buyer.','Flip: it is a services contract (common law).','Substantial performance may suffice; minor breach = damages, not rejection.'],
 ['contracts','Oral promise to sell land for $50,000. Statute of Frauds (MYLEGS \u201cL\u201d) bars enforcement.','Flip: signed writing with parties, land, price.','Enforceable — the writing is the whole ballgame.'],
 ['torts','Driver runs a red light, hits a pedestrian. Negligence per se.','Flip: pedestrian darted out against the light, driver careful.','No breach; and comparative fault cuts any recovery.'],
 ['torts','Defendant intends to frighten (assault) and the swing lands.','Flip: no contact, only apprehension.','Assault only — battery needs the contact itself.'],
 ['busassoc','Agent signs for a disclosed principal with actual authority. Principal bound, agent not.','Flip: principal undisclosed.','Agent is a party too; third party can hold either (election).'],
 ['busassoc','Director approves a deal with her own company after full disclosure + disinterested board vote.','Flip: no disclosure, she dominates the vote.','Loyalty breach; entire-fairness review, BJR gone.'],
 ['crim','Police question a suspect in custody without Miranda warnings; statement suppressed.','Flip: suspect not in custody (free to leave).','No Miranda trigger — custody AND interrogation are both required.'],
 ['crim','Killing in heat of passion after adequate provocation: voluntary manslaughter.','Flip: defendant cooled off and planned it overnight.','Malice returns — murder, likely first-degree.'],
 ['evidence','Witness testifies: \u201cShe told me the light was red,\u201d offered to prove the light was red. Hearsay.','Flip: offered only to show the listener had notice.','Not for truth = not hearsay. Purpose decides.'],
 ['evidence','Dying declaration about the cause of death, declarant unavailable. FRE 804 exception.','Flip: declarant survives and can testify.','804 exceptions die with availability — need another door.'],
 ['conlaw','Content-based speech restriction: strict scrutiny.','Flip: content-neutral time/place/manner rule with ample alternatives.','Intermediate scrutiny — much easier for the government.'],
 ['conlaw','Sex-based classification: intermediate scrutiny, government burden.','Flip: age-based classification.','Rational basis, challenger\u2019s burden — government almost always wins.'],
 ['property','Later buyer pays value, no notice, in a notice state: wins over earlier unrecorded deed.','Flip: buyer had record notice in the chain of title.','Not a BFP — earlier deed wins.'],
 ['property','Grant \u201cto A for life, then to B if B survives A.\u201d B: contingent remainder.','Flip: \u201cto A for life, then to B.\u201d','B has a vested remainder — no condition precedent.'],
 ['family','Marital home bought during marriage, titled in one name: marital property in NY.','Flip: inherited by one spouse, kept separate.','Separate property — excluded from equitable distribution.'],
 ['family','Parents agree to waive child support in their divorce deal. Court rejects it.','Flip: they agree on a parenting schedule.','Custody agreements get deference if in the child\u2019s best interests; support can never be bargained away.']];
var MAPS=[
 ['Exception ladder — when the general rule gives way',[
  ['Start','State the general rule first. Examiners award the rule before the exception.'],
  ['Rung 1','Named exceptions in the rule itself (e.g. hearsay exclusions before FRE 803/804).'],
  ['Rung 2','Defenses that excuse even if elements are met (consent, privilege, impossibility).'],
  ['Rung 3','Policy overrides (public policy, unclean hands, exclusionary-rule exceptions).'],
  ['Trap','An exception to an exception restores the rule (e.g. FRE 403 can still exclude admissible hearsay).']]],
 ['Burden & standard chart',[
  ['Civil liability','Preponderance of the evidence — plaintiff, element by element.'],
  ['Fraud / punitive / termination of parental rights','Clear and convincing evidence.'],
  ['Criminal guilt','Beyond a reasonable doubt — prosecution, every element.'],
  ['Affirmative defenses (civil)','Defendant, usually preponderance.'],
  ['Appellate review','Law: de novo. Fact: clear error. Discretion: abuse of discretion.'],
  ['Scrutiny burdens','Strict/intermediate: government. Rational basis: challenger.']]],
 ['Remedy map — what the winner gets',[
  ['Contracts','Expectation (default) \u2192 reliance / restitution if expectation fails; specific performance for unique goods/land.'],
  ['Torts','Compensatory (economic + noneconomic), punitive for malice/recklessness, injunction for ongoing nuisance/trespass.'],
  ['Property','Specific performance (land is unique), ejectment, quiet title, partition, damages for waste.'],
  ['Constitutional','Injunction/declaratory relief vs officials (Ex parte Young), damages vs persons, exclusion of evidence.'],
  ['Family','Equitable distribution, maintenance, child support guidelines, custody/visitation orders.'],
  ['Equity gates','Inadequate legal remedy, feasibility, balance of hardships, unclean hands/laches.']]],
 ['Defense map — how liability is defeated',[
  ['Contracts','No formation, Statute of Frauds, illegality, unconscionability, mistake, duress/undue influence, impossibility/frustration.'],
  ['Torts','No duty/breach/causation, comparative fault, assumption of risk, consent, privilege, statute of limitations.'],
  ['Criminal','No mens rea/actus reus, self-defense, necessity, duress, insanity, entrapment, limitations.'],
  ['Procedure','No jurisdiction/venue, improper service, claim/issue preclusion, limitations, failure to state a claim.'],
  ['Evidence','Irrelevant, FRE 403 prejudice, hearsay, character bar, privilege, lack of foundation/authentication.']]],
 ['Estates diagram — present \u2192 future',[
  ['Fee simple absolute','Largest estate; no future interest follows.'],
  ['Fee simple determinable','\u201cSo long as\u2026\u201d \u2192 possibility of reverter (automatic).'],
  ['Fee simple subject to condition subsequent','\u201cBut if\u2026 grantor may reenter\u201d \u2192 right of entry (must act).'],
  ['Fee simple subject to executory limitation','Shifts to a third party \u2192 executory interest (shifting/springing).'],
  ['Life estate','\u2192 reversion (grantor) or remainder (third party: vested vs contingent).'],
  ['RAP check','Contingent remainders, executory interests, options: must vest within lives in being + 21 years.']]],
 ['Damages formula — contracts',[
  ['Expectation','Value promised \u2212 value received + consequential (foreseeable, Hadley) + incidental \u2212 costs saved / mitigation.'],
  ['Goods (UCC)','Cover price \u2212 contract price (buyer) or contract \u2212 resale/market (seller), + incidental/consequential.'],
  ['Reliance','Expenses in reliance on the contract, capped by expectation.'],
  ['Restitution','Fair value of benefit conferred on the breacher.'],
  ['Limits','Foreseeability, certainty, mitigation (avoidable consequences); no punitive/emotional-distress damages ordinarily.'],
  ['Liquidated damages','Valid if reasonable forecast of hard-to-estimate loss; penalty = unenforceable.']]],
 ['Formation checklist — contracts',[
  ['1. Which law?','Goods \u2192 UCC Article 2. Services/land \u2192 common law. Predominant purpose for mixed deals.'],
  ['2. Offer','Manifestation of willingness + definite terms (UCC: quantity is the key term).'],
  ['3. Acceptance','Mirror image (common law) vs UCC 2-207 battle of the forms (goods). Mailbox rule for dispatch.'],
  ['4. Consideration','Bargained-for exchange; past consideration / preexisting duty fails (UCC modification needs only good faith).'],
  ['5. Defenses','Capacity, Statute of Frauds (MYLEGS), illegality, unconscionability, mistake/misrepresentation.'],
  ['6. Terms','Parol evidence, interpretation, gap-fillers (UCC), conditions.']]]];
var WRITING={
 short:{label:'Short-answer drill (NextGen)',mins:6,words:[60,140],
  prompt:'A store\u2019s employee mops an aisle, puts up no sign, and a customer slips on the wet floor, breaking a wrist. In 3\u20135 sentences: who wins a negligence claim, and what single fact most controls?',
  rubric:['Names the rule (duty/breach/causation/damages)','Applies the no-sign fact','States a conclusion','Flags comparative fault or notice']},
 medium:{label:'Medium-answer drill (NextGen)',mins:15,words:[220,420],
  prompt:'Seller agrees in a signed writing to sell Buyer a warehouse for $900,000, closing in 60 days. A week later the warehouse burns down through no fault of either party; Seller had no insurance. Buyer demands the land at a reduced price; Seller says the deal is off. Analyze under the common law (equitable conversion, risk of loss, impossibility, remedies) and note any NY flag.',
  rubric:['Issue list up front','Equitable conversion / risk on buyer (majority)','Impossibility vs destruction of subject matter','Remedy: specific performance with abatement vs rescission','NY flag (General Obligations Law vendor-purchaser risk)','Conclusion per issue']},
 research:{label:'Legal-research drill',mins:12,words:[150,320],
  prompt:'Client, a NY tenant, was locked out by her landlord without a court order and her belongings are inside. Draft your research plan: issues, primary NY authorities you would check first (statute names + numbers with names), secondary sources, and how you would verify currency. Do not invent case holdings.',
  rubric:['Issues framed as questions','NY primary sources named (RPAPL, RPL) with number + name','Secondary source step','Currency/citator verification step','No invented holdings']},
 drafting:{label:'Drafting drill',mins:15,words:[180,380],
  prompt:'Draft the operative clauses (not boilerplate) of a one-page settlement term sheet: payment, release scope, confidentiality with a carve-out, no-admission, governing law (NY), and what happens on default. Number each clause.',
  rubric:['Payment amount/timing/mechanics','Release scope + carve-outs','Confidentiality carve-out (legal process)','Default consequence','NY governing law','Plain, unambiguous sentences']},
 counseling:{label:'Counseling drill',mins:12,words:[150,320],
  prompt:'Your client wants to sue a former business partner but the claim is likely time-barred and the partner is judgment-proof. Write what you would say: options, risks, costs, alternatives (negotiation/mediation), and the decision you need from the client. No guarantees.',
  rubric:['Plain-English risk explanation','Limitations problem stated honestly','Collectability addressed','Alternatives offered','Client decision requested','No outcome guarantee']},
 performance:{label:'Performance task (NextGen)',mins:30,words:[400,800],
  prompt:'You represent a small bakery sued by a former employee for unpaid overtime. Using only these facts: employee worked 50 hrs/week for 10 weeks at $20/hr, paid straight time for all hours; no written exemption; employer kept no time records. Draft a memo: (1) governing rule, (2) application with the damages math, (3) defenses/exposure, (4) next steps and settlement range logic.',
  rubric:['Rule stated before application','Damages math shown (10 OT hrs \u00d7 $10 premium \u00d7 10 weeks = $1,000 base)','Record-keeping burden addressed','Liquidated/fee exposure flagged','Next steps concrete','Settlement logic, not a made-up number']},
 irac:{label:'IRAC builder',mins:15,words:[200,420],
  prompt:'Police stop a car for a broken taillight, order the driver out, and see a pistol on the back seat in plain view; they seize it and arrest the driver, who then, unwarned in the patrol car, says \u201cIt\u2019s mine.\u201d Build Issue \u2192 Rule \u2192 Application \u2192 Conclusion for (a) the seizure and (b) the statement.',
  rubric:['Separate IRAC per issue','Plain view elements','Miranda custody + interrogation analysis','Volunteered-statement distinction','Conclusion per issue']},
 issue:{label:'Issue-spotting speed drill',mins:5,words:[60,200],
  prompt:'SPEED: list every issue you can spot, one line each, no analysis. Facts: A offers B $500 by mail to paint A\u2019s house; B mails an acceptance, then emails a rejection that arrives first; A hires C; B shows up with paint bought for the job and demands to perform or be paid.',
  rubric:['Mailbox rule','Rejection effective on receipt','Acceptance-first sequence','Reliance / promissory estoppel','Mitigation / cover','Damages measure']},
 essayoutline:{label:'Essay outline recall',mins:8,words:[80,260],
  prompt:'From memory, outline a full essay answer skeleton for: \u201cDiscuss all issues raised by a warrantless search of a home after police knock, hear flushing, enter, and find drugs; the homeowner is arrested and, after Miranda warnings, confesses.\u201d Headings + rule triggers only.',
  rubric:['4th Amendment home presumption','Exigent circumstances','Knock-and-announce','Exclusionary rule + exceptions','Miranda waiver','Fruit of the poisonous tree / attenuation']}};

/* ---------- hub: six groups, every row runs a real flow ---------- */
function head(title,sub){return '<div class="bf-ss"><div class="row"><button id="bf-ss-home">\u2190 Study System</button>'
 +'<span class="pill">'+esc(title)+'</span></div>'+(sub?'<p>'+esc(sub)+'</p>':'')}
function wireHome(m){var b=m.querySelector('#bf-ss-home');if(b)b.onclick=openHub;
 window.scrollTo(0,0)}
function row(label,desc,act){return '<div class="card"><h3>'+esc(label)+'</h3><p>'+esc(desc)+'</p>'
 +'<button data-ss="'+act+'">Open</button></div>'}
function openHub(){var m=main();if(!m)return;var s=store();
 var r=rr(),cal=r?r.calibration():null,fc=r?r.forecast():null;
 m.innerHTML='<div class="bf-ss"><h2>🧭 Study System \u2014 one queue, zero decisions</h2>'
 +'<p>All 100 improvements, grouped. Start at Today; everything else is here when you want it. '
 +(r?('Exam in <b>'+r.daysToExam()+' days</b> ('+r.phase()+'). '):'')
 +(fc?('Due next 7 days: <b>'+fc.due7+'</b> \u00b7 graduated: <b>'+fc.graduated+'</b>.'):'')+'</p>'
 +'<h2 class="grp">1 \u00b7 Today queue</h2><div class="grid">'
 +row('Daily highest-gain queue','Due + weak + confident-wrong, ranked by gain/minute. Produce \u2192 confidence \u2192 reveal \u2192 repair. Cloze, teach-back, diagram redraw, blank outline, confusable pairs inside.','today')
 +row('Sleep-friendly session','6 items, dimmed, no timer \u2014 evening recap built in at the end.','sleep')
 +row('Audio recall','Listen to today\u2019s weak chunks read aloud; answer out loud before each reveal.','audio')
 +row('One-tap continue','Resume exactly where you left \u2014 queue, lecture test, or writing draft. Start Over lives inside each set.','continue')
 +'</div><h2 class="grp">2 \u00b7 Learn chunk</h2><div class="grid">'
 +row('One-screen rule chunk','Gist first \u2192 black letter \u2192 trap line \u2192 why the rule exists \u2192 worked \u2192 completion \u2192 independent hypo. Element grid + anchors.','learn')
 +row('Quick Tips ladders','Number chunks, mnemonics, flowcharts, what\u2019s-tested weights \u2014 all 9 subjects, flip cards + drill.','quicktips')
 +row('Maps & charts','Exception ladder, burden/standard chart, remedy map, defense map, estates diagram, damages formula, formation checklist + jurisdiction/hearsay/scrutiny/mens rea/recording/foreclosure/warrant/Miranda in Quick Tips.','maps')
 +row('Contrast tables & timelines','Confusable pairs side-by-side; deadline/sequence timelines you rebuild from memory.','contrast')
 +'</div><h2 class="grp">3 \u00b7 Practice</h2><div class="grid">'
 +row('Timed MCQ \u2014 interleaved','Mixed subjects, per-question clock, why each option fails, controlling fact. Never a repeated question.','timed-mixed')
 +row('Blocked first learning','Learn the chunk first, then a same-subject set while it is fresh.','blocked')
 +row('Flip-one-fact + non-example','Change one fact, outcome flips. Spot the item that does NOT belong.','flip')
 +row('Trigger-fact highlighting','Tap the facts that trigger the rule before you see options; controlling fact revealed after.','trigger')
 +row('Writing drills','Short-answer, medium-answer, IRAC builder, issue-spotting speed, essay outline recall \u2014 rubric feedback, drafts saved.','writing')
 +row('Skills drills','Legal-research, drafting, counseling \u2014 NextGen lawyering tasks with checklists.','skills')
 +'</div><h2 class="grp">4 \u00b7 Repair mistakes</h2><div class="grid">'
 +row('Mistake notebook','Every miss auto-saved: flashcard, outline node, black-letter sentence, case/statute anchors, spaced retest date.','notebook')
 +row('Mistakes-Only variants','Same issue, different questions, never the same question twice \u2014 per lecture.','mistakes')
 +row('Confident-wrong repair','Sure-but-wrong doctrines first, with error-cause tags and root-cause repair variants.','confwrong')
 +row('Evening recap','Today\u2019s wins, misses, top error cause, tomorrow\u2019s due \u2014 read it or hear it.','recap')
 +'</div><h2 class="grp">5 \u00b7 Exam simulator</h2><div class="grid">'
 +row('NextGen integrated set','MC + writing slices alternating, timed, subjects interleaved like the real thing.','integrated')
 +row('Performance task','30-minute memo task with rubric \u2014 rule, math, exposure, next steps.','performance')
 +row('Search everything','Tips, ladders, lectures, podcasts, notebook \u2014 one search box.','search')
 +'</div><h2 class="grp">6 \u00b7 Progress</h2><div class="grid">'
 +row('Weakness map + mastery','Mastery by doctrine, weakness by subject/lecture, prerequisite graph, forgetting forecast.','progress')
 +row('Calibration: predicted vs actual','Your confidence vs your real score, by confidence level. '+(cal&&cal.n?('Brier '+cal.brier+' over '+cal.n+' items.'):'No data yet \u2014 run today\u2019s queue.'),'calibration')
 +row('Yield control','High-yield first; low-yield suppression toggle for the queue. Currently: '+(s.prefs.suppressLow?'ON':'OFF')+'.','yield')
 +row('Streak without guilt','Study days count; rest days never break anything. No red X, ever.','streak')
 +row('Export / import + offline','Take your progress with you (JSON). Offline status checked live.','export')
 +'</div></div>';
 var acts={today:function(){if(r)r.start(false)},sleep:function(){if(r)r.start(true)},
  audio:audioRecall,continue:continueWhere,learn:function(){learnPick()},
  quicktips:function(){if(window.BF_QUICKTIPS_API)window.BF_QUICKTIPS_API.open()},
  maps:mapsView,contrast:contrastView,'timed-mixed':function(){mcRunner({mode:'interleaved',n:10,timed:true})},
  blocked:function(){learnPick(true)},flip:flipView,trigger:triggerView,
  writing:function(){writingPick(['short','medium','irac','issue','essayoutline'])},
  skills:function(){writingPick(['research','drafting','counseling'])},
  notebook:function(){if(r)r.openNotebook()},mistakes:mistakesPick,confwrong:confWrongView,
  recap:recapView,integrated:function(){mcRunner({mode:'integrated',n:8,timed:true})},
  performance:function(){writingView('performance')},
  search:function(){if(window.BF_QUICKTIPS_API){window.BF_QUICKTIPS_API.open();
    setTimeout(function(){var i=d.querySelector('#bf-qt-search');if(i)i.focus()},350)}},
  progress:progressView,calibration:calibrationView,yield:yieldView,streak:streakView,export:exportView};
 m.querySelectorAll('[data-ss]').forEach(function(b){b.onclick=function(){var f=acts[b.dataset.ss];if(f)f()}});
 window.scrollTo(0,0)}

function continueWhere(){var m=main();if(!m)return;var s=store(),r=rr();
 var sess=r?r.store().session:null,last=ls('bf-last-lecture');
 m.innerHTML=head('One-tap continue','Resume exactly \u2014 nothing restarts unless you tap Start Over inside a set.')
 +'<div class="grid">'
 +(sess&&!sess.done?'<div class="card"><h3>Daily queue</h3><p>'+(sess.queue.length-sess.idx)+' items left, mid-item state saved.</p><button id="bf-ss-c1">\u25b6 Resume queue</button></div>':'')
 +(last?'<div class="card"><h3>Last lecture</h3><p>'+esc(subjName(last.k))+' \u00b7 Lecture '+last.num+'</p><button id="bf-ss-c2">\u25b6 Resume lecture test</button></div>':'')
 +(s.draft?'<div class="card"><h3>Writing draft</h3><p>'+esc(WRITING[s.draft.kind]?WRITING[s.draft.kind].label:s.draft.kind)+' \u00b7 '+esc(s.draft.words||0)+' words saved.</p><button id="bf-ss-c3">\u25b6 Resume draft</button></div>':'')
 +'</div>'+(!sess&&!last&&!s.draft?'<p>Nothing in progress yet \u2014 start today\u2019s queue.</p><button id="bf-ss-c1">\u25b6 Start today</button>':'')
 +'</div>';wireHome(m);
 var c1=m.querySelector('#bf-ss-c1');if(c1)c1.onclick=function(){if(r)r.start(false)};
 var c2=m.querySelector('#bf-ss-c2');if(c2)c2.onclick=function(){if(window.BF28LectureQuiz)window.BF28LectureQuiz(last.k,last.num)};
 var c3=m.querySelector('#bf-ss-c3');if(c3)c3.onclick=function(){writingView(s.draft.kind)}}

function audioRecall(){var m=main();if(!m)return;var r=rr();
 var items=r?Object.keys(r.store().items).map(function(k){return r.store().items[k]})
  .filter(function(it){return !it.graduated}).sort(function(a,b){return (a.mastery||0)-(b.mastery||0)}).slice(0,5):[];
 var chunks=items.length?items.map(function(it){var c=r.chunkFor(it);return c?{k:it.k,title:c.title,lines:c.lines}:null}).filter(Boolean)
  :ORDER.slice(0,3).map(function(k){var q=qt(k);return {k:k,title:q.chunks[0][0],lines:q.chunks[0][1]}});
 m.innerHTML=head('Audio recall','Listen, say the rule out loud (voice answer), then reveal. Weakest chunks first.')
 +chunks.map(function(c,i){return '<div class="card"><h3>'+esc(subjName(c.k))+' \u2014 '+esc(c.title)+'</h3>'
  +'<div class="row"><button data-listen="'+i+'">🔊 Listen (prompt only)</button>'
  +'<button data-voice="'+i+'">🎙 Voice answer</button>'
  +'<button data-reveal="'+i+'">Reveal chunk</button></div>'
  +'<p id="bf-ss-voice-'+i+'"></p><div id="bf-ss-rev-'+i+'" style="display:none">'
  +c.lines.map(function(l){return '<p>\u2022 '+esc(l)+'</p>'}).join('')+'</div></div>'}).join('')+'</div>';
 wireHome(m);
 m.querySelectorAll('[data-listen]').forEach(function(b){b.onclick=function(){var c=chunks[+b.dataset.listen];
  speak(subjName(c.k)+'. '+c.title+'. Say the rule, the elements, and the trap out loud. Then tap Reveal.')}});
 m.querySelectorAll('[data-reveal]').forEach(function(b){b.onclick=function(){
  m.querySelector('#bf-ss-rev-'+b.dataset.reveal).style.display='block';
  log('audio-recall',chunks[+b.dataset.reveal].k,1)}});
 m.querySelectorAll('[data-voice]').forEach(function(b){b.onclick=function(){
  var out=m.querySelector('#bf-ss-voice-'+b.dataset.voice);
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){out.textContent='Voice input is not available in this browser \u2014 say it out loud anyway, then reveal. (Typed teach-back lives in today\u2019s queue.)';return}
  var rec=new SR();rec.lang='en-US';out.textContent='Listening\u2026 speak your rule.';
  rec.onresult=function(e){out.textContent='You said: \u201c'+e.results[0][0].transcript+'\u201d \u2014 now reveal and compare.'};
  rec.onerror=function(){out.textContent='Mic unavailable \u2014 say it out loud, then reveal.'};
  try{rec.start()}catch(e){out.textContent='Mic unavailable \u2014 say it out loud, then reveal.'}}})}

/* ---------- Learn chunk: one screen, gist -> black letter -> trap -> why ---------- */
function learnPick(blocked){var m=main();if(!m)return;
 m.innerHTML=head(blocked?'Blocked first learning':'Learn chunk','Pick a subject. High-yield topics first; low-yield suppressed only if you turned that on in Progress.')
 +'<div class="grid">'+ORDER.map(function(k){var q=qt(k);
  var top=q.weights.slice().sort(function(a,b){return b[1]-a[1]})[0];
  return '<div class="card"><h3>'+esc(q.name)+'</h3><p>Top weight: '+esc(top[0])+' ~'+top[1]+'% \u00b7 '+q.chunks.length+' chunks \u00b7 '+q.flows.length+' ladders</p>'
  +'<button data-learn="'+k+'">'+(blocked?'Learn, then test':'Open chunks')+'</button></div>'}).join('')+'</div></div>';
 wireHome(m);
 m.querySelectorAll('[data-learn]').forEach(function(b){b.onclick=function(){chunkList(b.dataset.learn,blocked)}})}
function chunkList(k,blocked){var m=main();if(!m)return;var q=qt(k),s=store();
 m.innerHTML=head(q.name+' chunks','One screen each: gist \u2192 black letter \u2192 trap \u2192 why \u2192 worked \u2192 completion \u2192 independent.')
 +'<div class="row"><span>Federal vs NY:</span>'
 +['both','federal','ny'].map(function(v){return '<button data-nymode="'+v+'" aria-pressed="'+(s.prefs.nyMode===v)+'">'
  +(v==='both'?'Both':v==='federal'?'Federal':'NY only')+'</button>'}).join('')+'</div>'
 +(s.prefs.nyMode!=='federal'?'<div class="why"><b>NY distinction:</b> '+esc(q.ny)+'</div>':'')
 +q.chunks.map(function(c,i){return '<div class="card"><h3>'+esc(c[0])+'</h3><p>'+esc(c[1][0])+'</p>'
  +'<button data-chunk="'+i+'">Learn this chunk</button></div>'}).join('')
 +q.flows.map(function(f,i){return '<div class="card"><h3>📊 '+esc(f[0])+'</h3><p>'+f[1].length+'-step ladder / flowchart</p>'
  +'<button data-flow="'+i+'">Redraw from memory</button></div>'}).join('')+'</div>';
 wireHome(m);
 m.querySelectorAll('[data-nymode]').forEach(function(b){b.onclick=function(){var s2=store();
  s2.prefs.nyMode=b.dataset.nymode;save(s2);chunkList(k,blocked)}});
 m.querySelectorAll('[data-chunk]').forEach(function(b){b.onclick=function(){learnChunk(k,+b.dataset.chunk,blocked)}});
 m.querySelectorAll('[data-flow]').forEach(function(b){b.onclick=function(){flowRedraw(k,+b.dataset.flow)}})}
function trapOf(lines){var t=lines.filter(function(l){return /trap|never|only|exactly|fails|not /i.test(l)})[0];
 return t||lines[lines.length-1]}
function anchorsOf(lines){var txt=lines.join(' '),out=[];
 var cases=txt.match(/[A-Z][A-Za-z]+ v\. [A-Z][A-Za-z]+/g)||[];
 cases.forEach(function(c){if(out.indexOf('Case anchor: '+c)<0)out.push('Case anchor: '+c)});
 var rules=txt.match(/(Rule \d+(?:\([a-z0-9]+\))?|FRE \d+(?:\(\d+\))?|CPLR \d+|UCC [0-9-]+|RPL \d+(?:-[a-z])?|DRL \d+|BCL \d+|\u00a7 ?\d+[a-z]?(?:\([a-z]\))?)/g)||[];
 rules.forEach(function(c){var label=/Rule|FRE|CPLR|UCC|RPL|DRL|BCL/.test(c)?'Statute/rule anchor: ':'Anchor: ';
  if(out.indexOf(label+c)<0)out.push(label+c)});
 return out.slice(0,6)}
function learnChunk(k,idx,blocked){var m=main();if(!m)return;var q=qt(k),c=q.chunks[idx],s=store();
 var gist=c[1][0].split(/[:\u2014-]/)[0];
 var completion=c[1].map(function(l){return l.replace(/\b(\d+(?:[-/]\d+)?%?|[A-Z]{3,})\b/,'_____')});
 m.innerHTML=head(subjName(k)+' \u00b7 Learn chunk','')
 +'<h2>'+esc(c[0])+'</h2>'
 +'<div class="fb"><p class="kind">1 \u00b7 Gist first</p><p><b>'+esc(gist)+'</b> \u2014 '+esc(q.note)+'</p></div>'
 +'<div class="fb"><p class="kind">2 \u00b7 Black letter second</p>'
 +c[1].map(function(l){return '<p>\u2022 '+esc(l)+'</p>'}).join('')+'</div>'
 +'<div class="why"><b>3 \u00b7 Trap line:</b> '+esc(trapOf(c[1]))+'</div>'
 +'<div class="fb"><p class="kind">4 \u00b7 Why this rule exists</p><p>'+esc(WHY[k])+'</p></div>'
 +(s.prefs.nyMode!=='federal'?'<div class="why"><b>NY distinction:</b> '+esc(q.ny)+'</div>':'')
 +'<h3>Element grid \u2014 tap each element, say it before it opens</h3><div class="egrid">'
 +c[1].map(function(l,i){return '<button class="ecell" data-el="'+i+'">Element '+(i+1)+' \u2014 tap to reveal</button>'}).join('')+'</div>'
 +'<div class="fb"><p class="kind">5 \u00b7 Worked example</p><p>Walk the chunk top to bottom on these facts: <b>'+esc(c[1][0])+'</b> '
 +'Ask at each element: is it satisfied, and what fact proves it? The first element that fails ends the analysis \u2014 that is the controlling fact.</p></div>'
 +'<div class="fb"><p class="kind">6 \u00b7 Completion example (fill the blanks aloud)</p>'
 +completion.map(function(l){return '<p>\u2022 '+esc(l)+'</p>'}).join('')
 +'<button id="bf-ss-comp-reveal">Reveal completed chunk</button><div id="bf-ss-comp" style="display:none">'
 +c[1].map(function(l){return '<p>\u2713 '+esc(l)+'</p>'}).join('')+'</div></div>'
 +'<div class="fb"><p class="kind">7 \u00b7 Independent hypo \u2014 teach it back</p>'
 +'<textarea id="bf-ss-teach" placeholder="Teach this chunk: rule \u2192 elements \u2192 trap \u2192 one example\u2026"></textarea>'
 +'<div class="row"><button id="bf-ss-teach-check">Check my teach-back</button>'
 +'<button id="bf-ss-listen">🔊 Listen to chunk</button></div><p id="bf-ss-teach-out"></p></div>'
 +(anchorsOf(c[1]).length?'<div class="fb"><p class="kind">Anchors</p>'
  +anchorsOf(c[1]).map(function(a){return '<p>\u2693 '+esc(a)+'</p>'}).join('')+'</div>':'')
 +'<div class="row"><button id="bf-ss-next-chunk">Next chunk \u2192</button>'
 +(blocked?'<button class="big" id="bf-ss-blocked-test">Now test this subject (blocked set)</button>':'')
 +'<button id="bf-ss-qt">Quick Tips: '+esc(subjName(k))+'</button></div></div>';
 wireHome(m);log('learn-chunk',k,1);
 m.querySelectorAll('[data-el]').forEach(function(b){b.onclick=function(){
  b.textContent=c[1][+b.dataset.el];b.disabled=true}});
 m.querySelector('#bf-ss-comp-reveal').onclick=function(){
  m.querySelector('#bf-ss-comp').style.display='block';log('completion',k,1)};
 m.querySelector('#bf-ss-listen').onclick=function(){speak(c[0]+'. '+c[1].join('. '))};
 m.querySelector('#bf-ss-teach-check').onclick=function(){
  var txt=m.querySelector('#bf-ss-teach').value.toLowerCase();
  var keys=c[1].join(' ').toLowerCase().match(/[a-z]{5,}/g)||[],uniq={};
  keys.forEach(function(w){uniq[w]=1});
  var hit=Object.keys(uniq).filter(function(w){return txt.indexOf(w)>=0}).length;
  var pct=Object.keys(uniq).length?Math.round(100*hit/Object.keys(uniq).length):0;
  m.querySelector('#bf-ss-teach-out').textContent='Keyword coverage ~'+pct+'% of chunk vocabulary. '
   +(pct>=35?'Strong skeleton \u2014 now run the independent set.':'Re-read the black letter, then teach again naming every element.');
  log('teach-back',k,pct/100)};
 m.querySelector('#bf-ss-next-chunk').onclick=function(){learnChunk(k,(idx+1)%q.chunks.length,blocked)};
 var bt=m.querySelector('#bf-ss-blocked-test');
 if(bt)bt.onclick=function(){mcRunner({mode:'blocked',k:k,n:8,timed:false})};
 m.querySelector('#bf-ss-qt').onclick=function(){if(window.BF_QUICKTIPS_API)window.BF_QUICKTIPS_API.subject(k)}}
function flowRedraw(k,idx){var m=main();if(!m)return;var f=qt(k).flows[idx];
 var r=rng(hash(today()+k+idx)),order=shuffle(f[1].map(function(x,i){return i}),r),picked=[];
 m.innerHTML=head('Diagram redraw','Tap the steps in correct order \u2014 from memory, no peeking.')
 +'<h2>'+esc(f[0])+'</h2><div id="bf-ss-steps">'
 +order.map(function(i){return '<button class="sent" data-step="'+i+'">'+esc(f[1][i])+'</button>'}).join('')
 +'</div><p id="bf-ss-picked">Your order: \u2014</p><div id="bf-ss-flow-out"></div></div>';
 wireHome(m);
 m.querySelectorAll('[data-step]').forEach(function(b){b.onclick=function(){
  var i=+b.dataset.step;if(picked.indexOf(i)>=0)return;picked.push(i);b.disabled=true;
  b.textContent=picked.length+'. '+b.textContent;
  m.querySelector('#bf-ss-picked').textContent='Your order: '+picked.map(function(x){return x+1}).join(' \u2192 ');
  if(picked.length===f[1].length){
   var ok=picked.every(function(x,i){return x===i});
   m.querySelector('#bf-ss-flow-out').innerHTML='<div class="fb"><b>'+(ok?'\u2713 Exact order.':'Not quite \u2014 correct order:')+'</b>'
    +f[1].map(function(s2,i){return '<p>'+(i+1)+'. '+esc(s2)+'</p>'}).join('')+'</div>';
   log('diagram-redraw',k,ok?1:0)}}})}

function mapsView(){var m=main();if(!m)return;
 m.innerHTML=head('Maps & charts','Reference maps for the doctrines examiners draw as ladders. Subject ladders (jurisdiction, hearsay, scrutiny, mens rea, recording acts, foreclosure, warrant exceptions, Miranda) live in Quick Tips \u2014 same data, no copies.')
 +MAPS.map(function(mp,i){return '<div class="card"><h3>'+esc(mp[0])+'</h3>'
  +'<table>'+mp[1].map(function(r2){return '<tr><th>'+esc(r2[0])+'</th><td>'+esc(r2[1])+'</td></tr>'}).join('')+'</table>'
  +'<button data-map-drill="'+i+'">Recall drill: hide the right column</button>'
  +'<div id="bf-ss-map-'+i+'"></div></div>'}).join('')
 +'<div class="row"><button id="bf-ss-maps-qt">Open Quick Tips ladders</button></div></div>';
 wireHome(m);
 m.querySelector('#bf-ss-maps-qt').onclick=function(){if(window.BF_QUICKTIPS_API)window.BF_QUICKTIPS_API.open()};
 m.querySelectorAll('[data-map-drill]').forEach(function(b){b.onclick=function(){
  var mp=MAPS[+b.dataset.mapDrill],out=m.querySelector('#bf-ss-map-'+b.dataset.mapDrill);
  out.innerHTML='<p>Say each row from memory, then reveal:</p>'+mp[1].map(function(r2,i){
   return '<div class="row"><span><b>'+esc(r2[0])+'</b></span><button data-mr="'+i+'">Reveal</button>'
   +'<span id="bf-ss-mr-'+b.dataset.mapDrill+'-'+i+'" style="display:none">'+esc(r2[1])+'</span></div>'}).join('');
  out.querySelectorAll('[data-mr]').forEach(function(rb){rb.onclick=function(){
   out.querySelector('#bf-ss-mr-'+b.dataset.mapDrill+'-'+rb.dataset.mr).style.display='inline';
   log('map-recall','',1)}})}})}

function contrastView(){var m=main();if(!m)return;var r=rr();
 var pairs=r?r.pairs:{};
 m.innerHTML=head('Contrast tables & timelines','Confusable pairs side-by-side; then rebuild a deadline timeline from memory.')
 +ORDER.map(function(k){return '<div class="card"><h3>'+esc(subjName(k))+'</h3><table>'
  +'<tr><th>A</th><th>B</th><th>The line between them</th></tr>'
  +(pairs[k]||[]).map(function(p){return '<tr><td><b>'+esc(p[0])+'</b></td><td><b>'+esc(p[1])+'</b></td><td>'+esc(p[4])+'</td></tr>'}).join('')
  +'</table></div>'}).join('')
 +'<div class="card"><h3>Timeline rebuild \u2014 CivPro deadline chunks</h3>'
 +'<p>Tap in ascending order: answer after waiver / answer (no waiver) / serve summons+complaint / notice of appeal (civil) / renewed JMOL.</p>'
 +'<div id="bf-ss-tl"></div><p id="bf-ss-tl-out"></p></div></div>';
 wireHome(m);
 var tl=[['Renewed JMOL / new trial',28],['Answer after waiver',60],['Answer, no waiver',21],
  ['Serve summons + complaint',90],['Notice of appeal (civil)',30]];
 var picked=[];
 var box=m.querySelector('#bf-ss-tl');
 box.innerHTML=tl.map(function(t,i){return '<button class="sent" data-tl="'+i+'">'+esc(t[0])+'</button>'}).join('');
 box.querySelectorAll('[data-tl]').forEach(function(b){b.onclick=function(){
  var i=+b.dataset.tl;if(picked.indexOf(i)>=0)return;picked.push(i);b.disabled=true;
  b.textContent=picked.length+'. '+tl[i][0]+' \u2014 '+tl[i][1]+' days';
  if(picked.length===tl.length){
   var ok=picked.every(function(x,j){return j===0||tl[picked[j-1]][1]<tl[x][1]});
   m.querySelector('#bf-ss-tl-out').textContent=ok?'\u2713 21 \u2192 28 \u2192 30 \u2192 60 \u2192 90. Chunks: 14\u00b721\u00b728 and 30\u00b760\u00b790.'
    :'Correct order: 21 (answer) \u2192 28 (JMOL/new trial) \u2192 30 (appeal) \u2192 60 (waiver answer) \u2192 90 (serve).';
   log('timeline','civpro',ok?1:0)}}})}

function flipView(){var m=main();if(!m)return;var s=store();
 var idx=hash(today())%FLIP.length;
 function show(i){var f=FLIP[i%FLIP.length];
  m.innerHTML=head('Flip-one-fact + non-example','One fact changes, the outcome flips. Say the new outcome before revealing.')
  +'<div class="card"><p class="kind">'+esc(subjName(f[0]))+'</p><p>'+esc(f[1])+'</p>'
  +'<div class="why"><b>'+esc(f[2])+'</b></div>'
  +'<textarea id="bf-ss-flip-in" placeholder="New outcome + why\u2026"></textarea>'
  +'<div class="row"><button id="bf-ss-flip-reveal">Reveal</button><button id="bf-ss-flip-next">Next flip \u2192</button></div>'
  +'<div id="bf-ss-flip-out"></div></div><div id="bf-ss-nonex"></div></div>';
  wireHome(m);
  m.querySelector('#bf-ss-flip-reveal').onclick=function(){
   m.querySelector('#bf-ss-flip-out').innerHTML='<div class="fb"><b>'+esc(f[3])+'</b></div>';
   log('flip-one-fact',f[0],1);nonExample()};
  m.querySelector('#bf-ss-flip-next').onclick=function(){show(i+1)}}
 function nonExample(){var box=m.querySelector('#bf-ss-nonex');if(!box)return;
  var r=rng(hash(today()+'nonex')),k=ORDER[Math.floor(r()*9)],q=qt(k);
  var ci=Math.floor(r()*q.chunks.length),chunk=q.chunks[ci];
  var others=ORDER.filter(function(x){return x!==k});
  var ok=others[Math.floor(r()*others.length)],oq=qt(ok);
  var alien=oq.chunks[Math.floor(r()*oq.chunks.length)][1][0];
  var ingroup=chunk[1].slice(0,3);
  if(ingroup.length<3)q.chunks.forEach(function(c2){if(ingroup.length<3&&c2!==chunk)ingroup.push(c2[1][0])});
  var opts=shuffle(ingroup.concat([alien]),r);
  box.innerHTML='<div class="card"><h3>Non-example \u2014 which does NOT belong in \u201c'+esc(chunk[0])+'\u201d ('+esc(subjName(k))+')?</h3>'
   +opts.map(function(o,i){return '<button class="sent" data-ne="'+i+'">'+esc(o)+'</button>'}).join('')
   +'<p id="bf-ss-ne-out"></p></div>';
  box.querySelectorAll('[data-ne]').forEach(function(b){b.onclick=function(){
   var right=opts[+b.dataset.ne]===alien;
   box.querySelector('#bf-ss-ne-out').textContent=right?'\u2713 Right \u2014 that one is '+subjName(ok)+', not '+subjName(k)+'.'
    :'\u2717 That belongs. The alien was: '+alien+' ('+subjName(ok)+')';
   log('non-example',k,right?1:0)}})}
 show(idx)}

/* ---------- Practice: timed interleaved / blocked MCQ, never repeated ---------- */
function pickQuestions(subjects,n,seed){var r=rng(seed),out=[],guard=0;
 while(out.length<n&&guard++<400){var k=subjects[Math.floor(r()*subjects.length)];
  var lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k];if(!v)continue;
  var ch=v.chapters[Math.floor(r()*v.chapters.length)],raw=bank(k,ch.num);
  if(!raw.length)continue;
  var qn=1+Math.floor(r()*raw.length);
  if(answersOf(k,ch.num)[qn]!==undefined)continue; /* never a repeated question */
  if(out.some(function(x){return x.k===k&&x.num===ch.num&&x.qnum===qn}))continue;
  out.push({k:k,num:ch.num,qnum:qn,raw:raw[qn-1]})}
 return out}
function mcRunner(opts){var m=main();if(!m)return;
 var subjects=opts.mode==='blocked'?[opts.k]:ORDER.slice();
 var s=store();
 if(s.prefs.suppressLow&&opts.mode!=='blocked'){
  /* low-yield suppression: drop subjects whose top topic weight is lowest quartile proxy */
  subjects=subjects.filter(function(k){var q=qt(k);return q&&q.weights[0][1]>=13})}
 var token='ld'+Date.now();
 m.innerHTML=head('Loading questions\u2026','Pulling unanswered questions only \u2014 repeats are excluded by your progress.')
  +'<p id="bf-ss-'+token+'">Loading\u2026</p></div>';
 loadSubjects(subjects,function(){if(!d.querySelector('#bf-ss-'+token))return;
  var qs=pickQuestions(subjects,opts.n,hash(today()+opts.mode+(opts.k||'')+Date.now()%100000));
  if(!qs.length){m.innerHTML=head('No fresh questions','Every sampled question was already answered. Open a lecture test for the full 1,000.')+'</div>';wireHome(m);return}
  var i=0,score=0,times=[];
  function show(){var q=qs[i],raw=q.raw,start=Date.now(),timer=null;
   m.innerHTML=head((opts.mode==='interleaved'?'Timed MCQ \u00b7 interleaved':opts.mode==='integrated'?'NextGen integrated set':'Blocked set \u00b7 '+subjName(opts.k)),
    'Choose the TWO correct statements. '+(opts.timed?'Clock running \u2014 pace target ~100s/question.':'Untimed.'))
   +'<div class="row"><span class="pill">Q '+(i+1)+' / '+qs.length+'</span><span class="pill">'+esc(subjName(q.k))+' \u00b7 Lecture '+q.num+'</span>'
   +(opts.timed?'<span class="pill timer" id="bf-ss-clock">0:00</span>':'')+'</div>'
   +'<p style="line-height:1.6">'+esc(raw[0])+'</p>'
   +raw[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"> '+esc(o)+'</label>'}).join('')
   +'<div class="row"><span>Confidence:</span>'+['guess','unsure','sure'].map(function(c){
     return '<button data-conf="'+c+'" aria-pressed="false">'+c+'</button>'}).join('')
   +'<button class="big" id="bf-ss-check">Check</button></div><div id="bf-ss-fb"></div></div>';
   wireHome(m);var conf=null;
   if(opts.timed){timer=setInterval(function(){var el=m.querySelector('#bf-ss-clock');
     if(!el){clearInterval(timer);return}
     var sec=Math.floor((Date.now()-start)/1000);
     el.textContent=Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)},500)}
   m.querySelectorAll('[data-conf]').forEach(function(b){b.onclick=function(){conf=b.dataset.conf;
    m.querySelectorAll('[data-conf]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))})}});
   m.querySelector('#bf-ss-check').onclick=function(){
    var sel=[].map.call(m.querySelectorAll('input[type=checkbox]:checked'),function(x){return +x.value});
    if(sel.length!==2){m.querySelector('#bf-ss-fb').innerHTML='<p>Pick exactly two statements.</p>';return}
    if(timer)clearInterval(timer);
    var secs=Math.round((Date.now()-start)/1000);times.push(secs);
    var correct=raw[2],earned=sel.filter(function(x){return correct.indexOf(x)>=0}).length/2;
    score+=earned;
    if(window.BFProgressRecordAnswer)window.BFProgressRecordAnswer(q.k,q.num,'bf28-'+q.k+'-'+q.num+'-'+q.qnum,earned,sel);
    log('mc-'+opts.mode,q.k,earned);
    var firstSent=(raw[3]||'').split(/(?<=[.!?])\s/)[0];
    m.querySelector('#bf-ss-fb').innerHTML='<div class="fb"><b>'
     +(earned===1?'\u2713 Both correct.':earned===0.5?'Half credit \u2014 one of two.':'\u2717 Not quite.')
     +'</b> '+(opts.timed?('Time '+secs+'s. '):'')+(conf?('Confidence: '+conf+(conf==='sure'&&earned<1?' \u2014 confident-wrong: this doctrine jumps the repair queue.':'')+'.'):'')
     +'<p><b>Controlling fact / point:</b> '+esc(firstSent)+'</p>'
     +'<p class="kind">Why each option stands or fails</p>'
     +raw[1].map(function(o,j){var isC=correct.indexOf(j)>=0,picked=sel.indexOf(j)>=0;
       return '<p>'+(isC?'\u2713':'\u2717')+' '+esc(o)+(picked?' <b>(your pick)</b>':'')
       +' \u2014 '+(isC?'correct statement of the rule as applied here.':'fails: it misstates the rule, the trigger, or the exception \u2014 see explanation.')+'</p>'}).join('')
     +'<p>'+esc(raw[3]||'')+'</p><p class="kind">Topic: '+esc(raw[4]||'')+'</p>'
     +(opts.mode==='integrated'&&i%2===1?'<p><b>Integrated slice:</b> before moving on, say how another subject could change this outcome (procedure, evidence, NY rule).</p>':'')
     +'<div class="row"><button class="big" id="bf-ss-next">'+(i+1<qs.length?'Next \u2192':'Finish')+'</button></div></div>';
    m.querySelector('#bf-ss-next').onclick=function(){i++;
     if(i<qs.length)show();
     else{m.innerHTML=head('Set complete','')
      +'<div class="fb"><b>Score '+score+' / '+qs.length+'</b>'
      +(times.length?'<p>Average pace '+Math.round(times.reduce(function(a,b){return a+b},0)/times.length)+'s/question (target ~100s).</p>':'')
      +'<p>Misses were auto-saved to your mistake notebook with flashcard / outline / black-letter and a spaced retest date.</p>'
      +'<div class="row"><button id="bf-ss-again">Another set</button><button id="bf-ss-nb">Open notebook</button></div></div></div>';
      wireHome(m);
      m.querySelector('#bf-ss-again').onclick=function(){mcRunner(opts)};
      m.querySelector('#bf-ss-nb').onclick=function(){var r=rr();if(r)r.openNotebook()}}}} }
  show()})}

function triggerView(){var m=main();if(!m)return;
 var k=ORDER[hash(today())%9];
 var token='tg'+Date.now();
 m.innerHTML=head('Trigger-fact highlighting','Loading a fresh question\u2026')+'<p id="bf-ss-'+token+'">Loading\u2026</p></div>';
 loadSubjects([k],function(){if(!d.querySelector('#bf-ss-'+token))return;
  var qs=pickQuestions([k],1,hash(today()+'trigger'+Date.now()%100000));
  if(!qs.length){m.innerHTML=head('No fresh question','Try again.')+'</div>';wireHome(m);return}
  var q=qs[0],raw=q.raw;
  var sents=raw[0].split(/(?<=[.!?])\s+/).filter(function(x){return x.trim().length>8});
  if(sents.length<2)sents=[raw[0]];
  m.innerHTML=head('Trigger-fact highlighting','Tap every sentence that triggers the governing rule \u2014 before seeing any options. Then reveal the controlling fact.')
  +'<p class="kind">'+esc(subjName(k))+' \u00b7 Lecture '+q.num+'</p>'
  +sents.map(function(s2,i){return '<button class="sent" data-sent="'+i+'" aria-pressed="false">'+esc(s2)+'</button>'}).join('')
  +'<div class="row"><button class="big" id="bf-ss-trig-reveal">Reveal controlling fact</button>'
  +'<button id="bf-ss-trig-next">Another</button></div><div id="bf-ss-trig-out"></div></div>';
  wireHome(m);
  m.querySelectorAll('[data-sent]').forEach(function(b){b.onclick=function(){
   b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))}});
  m.querySelector('#bf-ss-trig-next').onclick=triggerView;
  m.querySelector('#bf-ss-trig-reveal').onclick=function(){
   var picked=[].filter.call(m.querySelectorAll('[data-sent]'),function(b){return b.getAttribute('aria-pressed')==='true'}).length;
   m.querySelector('#bf-ss-trig-out').innerHTML='<div class="fb"><p>You marked '+picked+' trigger sentence(s).</p>'
    +'<p><b>Topic:</b> '+esc(raw[4]||'')+'</p>'
    +'<p><b>Controlling fact / point:</b> '+esc((raw[3]||'').split(/(?<=[.!?])\s/)[0])+'</p>'
    +'<p>'+esc(raw[3]||'')+'</p>'
    +'<p>Correct statements: '+raw[2].map(function(j){return esc(raw[1][j])}).join(' \u00b7 ')+'</p></div>';
   log('trigger-fact',k,picked?1:0)}})}

/* ---------- Writing drills with rubric feedback, drafts persisted ---------- */
function writingPick(kinds){var m=main();if(!m)return;
 m.innerHTML=head('Writing drills','Timed, word-targeted, rubric-checked. Drafts save as you type \u2014 resume exactly.')
 +'<div class="grid">'+kinds.map(function(kind){var w=WRITING[kind];
  return '<div class="card"><h3>'+esc(w.label)+'</h3><p>'+w.mins+' min \u00b7 '+w.words[0]+'\u2013'+w.words[1]+' words</p>'
  +'<button data-write="'+kind+'">Start</button></div>'}).join('')+'</div></div>';
 wireHome(m);
 m.querySelectorAll('[data-write]').forEach(function(b){b.onclick=function(){writingView(b.dataset.write)}})}
function writingView(kind){var m=main();if(!m)return;var w=WRITING[kind];if(!w)return;
 var s=store(),draft=(s.draft&&s.draft.kind===kind)?s.draft:{kind:kind,text:'',checks:{}};
 var start=Date.now(),timer=null;
 m.innerHTML=head(w.label,'BarForge-created drill \u2014 not an official NCBE task. Rubric is a checklist, not a grader.')
 +'<div class="row"><span class="pill timer" id="bf-ss-wclock">0:00 / '+w.mins+':00</span>'
 +'<span class="pill" id="bf-ss-wcount">0 words (target '+w.words[0]+'\u2013'+w.words[1]+')</span></div>'
 +'<div class="fb"><p>'+esc(w.prompt)+'</p></div>'
 +'<textarea id="bf-ss-write" style="min-height:220px" placeholder="Write here \u2014 autosaved\u2026">'+esc(draft.text)+'</textarea>'
 +'<h3>Rubric feedback \u2014 check honestly</h3>'
 +w.rubric.map(function(r2,i){return '<label><input type="checkbox" data-rub="'+i+'"'
  +(draft.checks[i]?' checked':'')+'> '+esc(r2)+'</label>'}).join('')
 +'<div class="row"><button class="big" id="bf-ss-wdone">Finish + score</button>'
 +'<button id="bf-ss-wvoice">🎙 Dictate (voice answer)</button></div>'
 +'<div id="bf-ss-wout"></div></div>';
 wireHome(m);
 var ta=m.querySelector('#bf-ss-write');
 function persist(){var s2=store();var checks={};
  m.querySelectorAll('[data-rub]').forEach(function(c){if(c.checked)checks[c.dataset.rub]=1});
  var words=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;
  s2.draft={kind:kind,text:ta.value,checks:checks,words:words};save(s2);
  m.querySelector('#bf-ss-wcount').textContent=words+' words (target '+w.words[0]+'\u2013'+w.words[1]+')'}
 ta.addEventListener('input',persist);persist();
 m.querySelectorAll('[data-rub]').forEach(function(c){c.addEventListener('change',persist)});
 timer=setInterval(function(){var el=m.querySelector('#bf-ss-wclock');
  if(!el){clearInterval(timer);return}
  var sec=Math.floor((Date.now()-start)/1000);
  el.textContent=Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)+' / '+w.mins+':00'},500);
 m.querySelector('#bf-ss-wvoice').onclick=function(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){m.querySelector('#bf-ss-wout').innerHTML='<p>Voice input unavailable in this browser \u2014 type, or dictate with your keyboard mic.</p>';return}
  var rec=new SR();rec.lang='en-US';rec.continuous=false;
  rec.onresult=function(e){ta.value+=(ta.value?' ':'')+e.results[0][0].transcript;persist()};
  try{rec.start()}catch(e){}};
 m.querySelector('#bf-ss-wdone').onclick=function(){clearInterval(timer);
  var checked=m.querySelectorAll('[data-rub]:checked').length;
  var words=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;
  var inRange=words>=w.words[0]&&words<=w.words[1]*1.3;
  var score=Math.round(100*(checked/w.rubric.length)*(inRange?1:0.8));
  var s2=store();s2.writing[kind]={t:Date.now(),score:score,words:words};s2.draft=null;save(s2);
  log('writing-'+kind,'',score/100);
  m.querySelector('#bf-ss-wout').innerHTML='<div class="fb"><b>Rubric '+checked+'/'+w.rubric.length
   +' \u00b7 '+words+' words \u00b7 self-score '+score+'%</b>'
   +'<p>'+(checked===w.rubric.length?'Every rubric point hit. Re-read once for the trap you almost missed.'
     :'Missing rubric points are your repair list \u2014 they outrank new material tomorrow.')+'</p></div>'}}

/* ---------- Repair mistakes ---------- */
function mistakesPick(){var m=main();if(!m)return;var p=prog();
 var rows=ORDER.map(function(k){var lp=window.BF_LECTURE_PARTNERS,v=lp&&lp.subjects[k],miss=0,lec=null;
  if(v)v.chapters.forEach(function(c){var a=answersOf(k,c.num);
   var mm=Object.keys(a).filter(function(q){return a[q]<1}).length;
   if(mm>miss){miss=mm;lec=c}});
  return {k:k,miss:miss,lec:lec}});
 m.innerHTML=head('Mistakes-Only variants','Same issue, different questions, never the same question twice. Pick the lecture with the most misses, or any subject.')
 +'<div class="grid">'+rows.map(function(r2){return '<div class="card"><h3>'+esc(subjName(r2.k))+'</h3>'
  +'<p>'+(r2.lec?('Most misses: Lecture '+r2.lec.num+' \u2014 '+esc(r2.lec.topic)+' ('+r2.miss+' missed)')
   :'No misses recorded yet \u2014 run a set first.')+'</p>'
  +(r2.lec?'<button data-mo="'+r2.k+':'+r2.lec.num+'">Open lecture \u2192 Mistakes-Only</button>':'')
  +'</div>'}).join('')+'</div></div>';
 wireHome(m);
 m.querySelectorAll('[data-mo]').forEach(function(b){b.onclick=function(){
  var parts=b.dataset.mo.split(':');
  if(window.BF28LectureQuiz)window.BF28LectureQuiz(parts[0],+parts[1])}})}
function confWrongView(){var m=main();if(!m)return;var r=rr();
 var items=r?Object.keys(r.store().items).map(function(k){return r.store().items[k]})
  .filter(function(it){return it.confWrong>0}).sort(function(a,b){return b.confWrong-a.confWrong}):[];
 var err=r?r.errors():{by:{},total:0,top:null};
 m.innerHTML=head('Confident-wrong repair','Sure-but-wrong is the most expensive error on exam day \u2014 these doctrines jump the queue until repaired.')
 +(items.length?items.slice(0,12).map(function(it){return '<div class="card"><h3>'+esc(it.topic)+'</h3>'
   +'<p>'+esc(subjName(it.k))+' \u00b7 Lecture '+it.num+' \u00b7 confident-wrong \u00d7'+it.confWrong
   +' \u00b7 mastery '+Math.round(100*(it.mastery||0))+'%</p></div>'}).join('')
  :'<p>No confident-wrong doctrines yet. They appear here the first time you answer Sure and miss \u2014 then repair variants target them.</p>')
 +'<div class="fb"><h3>Error-cause tags</h3>'
 +(r?r.causes.map(function(c){return '<p>'+esc(c[1])+': <b>'+(err.by[c[0]]||0)+'</b></p>'}).join(''):'')
 +'<p>Root-cause rule: tag every miss in today\u2019s queue; the top cause decides tomorrow\u2019s first repair.</p>'
 +'<div class="row"><button class="big" id="bf-ss-cw-start">Run repair queue</button></div></div></div>';
 wireHome(m);
 m.querySelector('#bf-ss-cw-start').onclick=function(){if(r)r.start(false)}}
function recapView(){var m=main();if(!m)return;var s=store(),r=rr();
 var dayStart=new Date();dayStart.setHours(0,0,0,0);
 var todays=s.log.filter(function(x){return x.t>=dayStart.getTime()});
 var wins=todays.filter(function(x){return x.score>=0.99}).length;
 var misses=todays.filter(function(x){return x.score!=null&&x.score<0.5}).length;
 var err=r?r.errors():{top:null},fc=r?r.forecast():null;
 var text='Evening recap. Today: '+todays.length+' study actions, '+wins+' clean wins, '+misses+' misses to repair. '
  +(err.top?('Top error cause: '+err.top+'. '):'')
  +(fc?('Due in the next 7 days: '+fc.due7+'. Graduated doctrines: '+fc.graduated+'.'):'')
  +' Tomorrow starts with the highest-gain queue \u2014 nothing to decide tonight.';
 m.innerHTML=head('Evening recap','Close the day in one screen. Sleep consolidates what you repaired, not what you re-read.')
 +'<div class="fb"><p>'+esc(text)+'</p>'
 +'<div class="row"><button id="bf-ss-recap-listen">🔊 Hear recap</button>'
 +'<button id="bf-ss-recap-sleep">Sleep-friendly session (6)</button></div></div>'
 +(todays.length?'<h3>Today\u2019s actions</h3>'+todays.slice(-15).reverse().map(function(x){
   return '<p>\u2022 '+esc(x.kind)+(x.k?' \u00b7 '+esc(subjName(x.k)):'')
   +(x.score!=null?' \u00b7 '+Math.round(100*x.score)+'%':'')+'</p>'}).join('')
  :'<p>No study actions logged today yet \u2014 one queue item counts.</p>')
 +'</div>';
 wireHome(m);
 m.querySelector('#bf-ss-recap-listen').onclick=function(){speak(text)};
 m.querySelector('#bf-ss-recap-sleep').onclick=function(){if(r)r.start(true)}}

/* ---------- Progress ---------- */
function subjectRows(){var lp=window.BF_LECTURE_PARTNERS;if(!lp)return [];
 return ORDER.map(function(k){var v=lp.subjects[k],a=0,sc=0,weak=null;
  v.chapters.forEach(function(c){var ans=answersOf(k,c.num),n=Object.keys(ans).length;
   var s2=Object.keys(ans).reduce(function(x,q){return x+ans[q]},0);a+=n;sc+=s2;
   if(n>=5&&(!weak||s2/n<weak.pct))weak={num:c.num,topic:c.topic,pct:s2/n}});
  return {k:k,name:v.name,answered:a,pct:a?Math.round(100*sc/a):null,weak:weak,
   lectures:v.chapters.length}})}
function progressView(){var m=main();if(!m)return;var r=rr(),rows=subjectRows();
 var items=r?Object.keys(r.store().items).map(function(k){return r.store().items[k]}):[];
 var delayed=items.filter(function(it){return it.last&&Date.now()-it.last>=7*DAY&&it.lastEarned===1});
 var fc=r?r.forecast():null;
 m.innerHTML=head('Weakness map + mastery','Progress by delayed recall, not by pages seen: a doctrine counts when you still know it a week later.')
 +'<div class="grid">'+rows.map(function(r2){return '<div class="card"><h3>'+esc(r2.name)+'</h3>'
  +'<div class="bar"><div class="fill" style="width:'+(r2.pct||0)+'%"></div></div>'
  +'<p>'+r2.answered+' answered \u00b7 '+(r2.pct==null?'no score yet':r2.pct+'%')
  +(r2.weak?'<br>Weakest: Lecture '+r2.weak.num+' '+esc(r2.weak.topic)+' ('+Math.round(100*r2.weak.pct)+'%)':'')+'</p></div>'}).join('')+'</div>'
 +'<div class="fb"><h3>Mastery by doctrine</h3><p>Tracked doctrines: <b>'+items.length+'</b> \u00b7 '
 +'delayed-recall proofs (\u22657 days, still correct): <b>'+delayed.length+'</b> \u00b7 '
 +'graduated (delayed transfer): <b>'+items.filter(function(it){return it.graduated}).length+'</b></p>'
 +(fc?'<p>Forgetting forecast: due \u22647d <b>'+fc.due7+'</b> \u00b7 due \u226430d <b>'+fc.due30+'</b> \u00b7 at risk by exam day <b>'+fc.atRiskAtExam+'</b>.</p>':'')
 +items.slice().sort(function(a,b){return (a.mastery||0)-(b.mastery||0)}).slice(0,8).map(function(it){
   return '<p>\u2022 '+esc(it.topic)+' ('+esc(subjName(it.k))+') \u2014 mastery '+Math.round(100*(it.mastery||0))+'%'
   +(it.graduated?' \u00b7 graduated, suppressed from queue':'')+'</p>'}).join('')
 +'<p>Mastered items are suppressed \u2014 the queue never wastes your minutes re-serving graduated doctrines (final-30-days spot-check excepted).</p></div>'
 +'<div class="fb"><h3>Prerequisite graph</h3><p>Lectures build in group order; a fragile doctrine pulls its prerequisite lecture into the queue automatically. Coverage by subject:</p>'
 +rows.map(function(r2){return '<p>'+esc(r2.name)+': '+r2.lectures+' lectures \u00b7 '+r2.answered+' answers</p>'}).join('')
 +'</div></div>';
 wireHome(m)}
function calibrationView(){var m=main();if(!m)return;var r=rr(),cal=r?r.calibration():null;
 var conf={guess:50,unsure:70,sure:90};
 m.innerHTML=head('Calibration: predicted vs actual','If Sure means 90%, you should be right ~90% of the time you say it. The gap is the lesson.')
 +(cal&&cal.n?Object.keys(conf).map(function(c){var b=cal.by[c];
   var actual=b.n?Math.round(100*b.e/b.n):null;
   return '<div class="card"><h3>'+c+' \u2014 predicted '+conf[c]+'%</h3>'
   +'<div class="bar"><div class="fill" style="width:'+(actual||0)+'%"></div></div>'
   +'<p>Actual: <b>'+(actual==null?'no data':actual+'%')+'</b> over '+b.n+' items</p></div>'}).join('')
  +'<div class="fb"><p>Brier score: <b>'+cal.brier+'</b> (lower is better). '
  +(cal.over?'You are overconfident when Sure \u2014 slow down on Sure answers.':
    cal.under?'You know more than you claim when Guessing \u2014 trust the first instinct more.':
    'Calibration is healthy \u2014 keep rating honestly.')+'</p></div>'
  :'<p>No confidence data yet \u2014 rate confidence in today\u2019s queue and this fills in.</p>')
 +'</div>';
 wireHome(m)}
function yieldView(){var m=main();if(!m)return;var s=store();
 m.innerHTML=head('Yield control','What\u2019s tested, weighted. High-yield first; suppress low-yield from practice sets when time is short.')
 +ORDER.map(function(k){var q=qt(k);
  return '<div class="card"><h3>'+esc(q.name)+'</h3>'
  +q.weights.slice().sort(function(a,b){return b[1]-a[1]}).map(function(w){
   return '<p>'+esc(w[0])+' ~'+w[1]+'%'+(w[1]<10?' <span class="pill">low-yield</span>':'')+'</p>'
   +'<div class="bar"><div class="fill" style="width:'+Math.min(100,w[1]*2)+'%"></div></div>'}).join('')
  +'</div>'}).join('')
 +'<div class="fb"><p>Low-yield suppression for interleaved practice: <b>'+(s.prefs.suppressLow?'ON':'OFF')+'</b></p>'
 +'<button id="bf-ss-yield-toggle">'+(s.prefs.suppressLow?'Turn OFF':'Turn ON')+'</button>'
 +'<p>Weights: MBE outline weights for the 7 MBE subjects; Business Associations / Family Law are BarForge study weights. NextGen weights may differ \u2014 treat as study guidance, not official.</p></div></div>';
 wireHome(m);
 m.querySelector('#bf-ss-yield-toggle').onclick=function(){var s2=store();
  s2.prefs.suppressLow=!s2.prefs.suppressLow;save(s2);yieldView()}}
function streakView(){var m=main();if(!m)return;var s=store();
 var days=Object.keys(s.days).length;
 var qtDays=Object.keys(ls('bf-qt-activity')||{}).length;
 m.innerHTML=head('Streak without guilt','Study days accumulate; rest days break nothing. The exam rewards total repaired doctrines, not unbroken chains.')
 +'<div class="fb"><p>Study System days: <b>'+days+'</b> \u00b7 Quick Tips / queue activity days: <b>'+qtDays+'</b></p>'
 +'<p>'+(days?'You showed up. That is the whole streak rule.':'One queue item today starts the count \u2014 and a day off tomorrow costs nothing.')+'</p>'
 +'<div class="row"><button class="big" id="bf-ss-streak-start">One item counts \u2014 start queue</button></div></div></div>';
 wireHome(m);
 m.querySelector('#bf-ss-streak-start').onclick=function(){var r=rr();if(r)r.start(false)}}
function exportView(){var m=main();if(!m)return;
 var keys=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
  if(k&&k.indexOf('bf-')===0)keys.push(k)}
 var offline=('serviceWorker' in navigator);
 m.innerHTML=head('Export / import + offline','Your progress, portable. Export copies every bf-* key; import restores it on another device/browser.')
 +'<div class="fb"><p>Progress keys on this device: <b>'+keys.length+'</b> ('+esc(keys.slice(0,8).join(', '))+(keys.length>8?', \u2026':'')+')</p>'
 +'<p>Offline: '+(offline?'service worker supported \u2014 the site shell caches for offline opening; videos/podcast streams still need a connection.'
  :'service workers unavailable in this browser \u2014 offline opening is not guaranteed here.')+'</p>'
 +'<div class="row"><button id="bf-ss-export">\u2b07 Export progress (JSON)</button>'
 +'<button id="bf-ss-copy">Copy export</button></div>'
 +'<textarea id="bf-ss-import" placeholder="Paste an export here to import\u2026"></textarea>'
 +'<div class="row"><button id="bf-ss-import-btn">Import (merges, keeps newer answers)</button></div>'
 +'<p id="bf-ss-export-out"></p></div></div>';
 wireHome(m);
 function payload(){var out={app:'barforge-website',v:1,t:Date.now(),data:{}};
  keys.forEach(function(k){out.data[k]=localStorage.getItem(k)});return JSON.stringify(out)}
 m.querySelector('#bf-ss-export').onclick=function(){
  var blob=new Blob([payload()],{type:'application/json'});
  var a=d.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='barforge-progress-'+today()+'.json';a.click();
  m.querySelector('#bf-ss-export-out').textContent='Exported '+keys.length+' keys.';
  log('export','',1)};
 m.querySelector('#bf-ss-copy').onclick=function(){
  var ta=m.querySelector('#bf-ss-import');ta.value=payload();ta.select();
  try{document.execCommand('copy')}catch(e){}
  m.querySelector('#bf-ss-export-out').textContent='Export copied into the box below \u2014 paste it anywhere safe.'};
 m.querySelector('#bf-ss-import-btn').onclick=function(){
  try{var parsed=JSON.parse(m.querySelector('#bf-ss-import').value);
   if(!parsed.data)throw new Error('bad');
   var n=0;Object.keys(parsed.data).forEach(function(k){
    if(k.indexOf('bf-')===0&&typeof parsed.data[k]==='string'){localStorage.setItem(k,parsed.data[k]);n++}});
   m.querySelector('#bf-ss-export-out').textContent='Imported '+n+' keys. Reopen the panel to see restored progress.';
   log('import','',1);
  }catch(e){m.querySelector('#bf-ss-export-out').textContent='Import failed \u2014 that was not a BarForge export.'}}}

/* ---------- injection: panel bar button + home card (no duplicate hubs) ---------- */
function enhance(p){if(!p)return;var m=p.querySelector('#bf28main');if(!m)return;
 if(!p.querySelector('.bf-ss-bar')){
  var bar=d.createElement('div');bar.className='bf-ss-bar';
  bar.innerHTML='<button data-ss-hub="1" style="font-size:1.05em">🧭 Study System \u00b7 Today / Learn / Practice / Repair / Exam / Progress</button>';
  var rrBar=p.querySelector('.bf-rr-bar');
  if(rrBar&&rrBar.parentNode)rrBar.parentNode.insertBefore(bar,rrBar.nextSibling);
  else m.parentNode.insertBefore(bar,m);
  bar.querySelector('[data-ss-hub]').onclick=openHub}
 if(m.querySelector('[data-subj]')&&!m.querySelector('.bf-ss-home')){
  var sec=d.createElement('div');sec.className='bf-ss bf-ss-home';
  sec.innerHTML='<div class="card"><h3>🧭 Study System \u2014 the 100, grouped</h3>'
   +'<p>Today queue \u00b7 Learn chunk \u00b7 Practice \u00b7 Repair mistakes \u00b7 Exam simulator \u00b7 Progress. '
   +'One queue, zero decisions; everything else one tap away.</p>'
   +'<button data-ss-hub="1">Open Study System</button></div>';
  var rrHome=m.querySelector('.bf-rr-home');
  if(rrHome&&rrHome.nextSibling)m.insertBefore(sec,rrHome.nextSibling);
  else m.insertBefore(sec,m.firstChild);
  sec.querySelector('[data-ss-hub]').onclick=openHub}}
new MutationObserver(function(){enhance(d.querySelector('.bf28'))})
 .observe(d.body,{childList:true,subtree:true});
window.BF_STUDY_SYSTEM={open:openHub,learn:learnChunk,mc:mcRunner,writing:writingView,
 maps:MAPS,flip:FLIP,store:store};
})();

/* ===== BarForge Voice Fix (2026-12-27): natural voice + iOS audio unlock =====
   Root causes fixed: (1) no voice/lang was ever set, so devices used the
   robotic compact default; (2) cancel() immediately before speak() in the
   same tick silently kills the utterance on iOS; (3) a stuck paused state
   queues speech silently; (4) huge single utterances (website flashcard
   audio) are dropped/cut on iOS; (5) utterances could be GC'd before
   onend (Chrome); (6) silent-switch muting. One wrapper around
   speechSynthesis.speak/cancel covers every read-aloud surface. */
(function () {
  if (window.__bfVoiceFix) return; window.__bfVoiceFix = true;
  var synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;
  var LS = "bf-voice-v1";
  var pref = { uri: "", rate: 0.95, pitch: 1 };
  try { var saved = JSON.parse(localStorage.getItem(LS) || "null"); if (saved) pref = Object.assign(pref, saved); } catch (e) {}
  function savePref() { try { localStorage.setItem(LS, JSON.stringify(pref)); } catch (e) {} }

  /* ---- natural-voice ranking ---- */
  function score(v) {
    var n = (v.name || "").toLowerCase(), lang = (v.lang || "").toLowerCase(), s = 0;
    if (lang.indexOf("en-us") === 0) s += 55; else if (lang.indexOf("en-gb") === 0) s += 45;
    else if (lang.indexOf("en") === 0) s += 40; else s -= 60;
    if (/premium/.test(n)) s += 70;
    if (/enhanced/.test(n)) s += 65;
    if (/neural|natural/.test(n)) s += 60;
    if (/siri/.test(n)) s += 50;
    if (/google us english/.test(n)) s += 55;
    if (/microsoft (aria|jenny|guy|davis|emma|brian)/.test(n)) s += 50;
    if (/\b(ava|samantha|allison|susan|zoe|karen|serena|daniel|moira|tessa|fiona)\b/.test(n)) s += 35;
    if (/\b(alex|tom|fred)\b/.test(n)) s += 10;
    if (/compact/.test(n)) s -= 80;
    if (/espeak|festival|pico|flite/.test(n)) s -= 100;
    if (/microsoft (david|zira|mark)/.test(n)) s -= 25;
    if (v.localService) s += 5;
    if (v.default) s += 5;
    return s;
  }
  var voices = [];
  function refreshVoices() {
    try { voices = (synth.getVoices() || []).slice().sort(function (a, b) { return score(b) - score(a); }); } catch (e) { voices = []; }
    return voices;
  }
  function chosenVoice() {
    if (!voices.length) refreshVoices();
    if (pref.uri) {
      for (var i = 0; i < voices.length; i++) if (voices[i].voiceURI === pref.uri) return voices[i];
    }
    return voices[0] || null;
  }
  refreshVoices();
  if (synth.addEventListener) synth.addEventListener("voiceschanged", function () { refreshVoices(); renderPicker(); });

  /* ---- text cleanup + sentence chunking (prosody, no iOS cutoff) ---- */
  function normalize(t) {
    return String(t == null ? "" : t)
      .replace(/\*\*/g, "").replace(/§§/g, "sections ").replace(/§/g, "section ")
      .replace(/\be\.g\./gi, "for example").replace(/\bi\.e\./gi, "that is")
      .replace(/\bvs\./gi, "versus").replace(/(\w) v\. (?=[A-Z])/g, "$1 versus ")
      .replace(/(\d)\(([a-z])\)/g, "$1 $2").replace(/&/g, " and ")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}️]/gu, " ")
      .replace(/\s*[—–·]\s*/g, ", ").replace(/\s+/g, " ").trim();
  }
  function chunksOf(t) {
    var sents = t.match(/[^.!?]+[.!?]+["'”)]?\s*|[^.!?]+$/g) || [t], out = [], cur = "";
    sents.forEach(function (s) {
      if ((cur + s).length > 200 && cur) { out.push(cur.trim()); cur = s; } else cur += s;
      while (cur.length > 220) { var cut = cur.lastIndexOf(", ", 200); if (cut < 80) cut = 200; out.push(cur.slice(0, cut).trim()); cur = cur.slice(cut); }
    });
    if (cur.trim()) out.push(cur.trim());
    return out.filter(Boolean);
  }

  /* ---- silent-loop audio session (defeats iPhone silent switch) ---- */
  var silentEl = null;
  function silentURL() {
    var n = 4000, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    function ws(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
    ws(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); ws(8, "WAVEfmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true);
    v.setUint16(34, 16, true); ws(36, "data"); v.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
  }
  function sessionOn() {
    try {
      if (!silentEl) {
        silentEl = document.createElement("audio");
        silentEl.loop = true; silentEl.setAttribute("playsinline", "");
        silentEl.src = silentURL();
      }
      if (silentEl.paused) { var p = silentEl.play(); if (p && p.catch) p.catch(function () {}); }
    } catch (e) {}
  }
  function sessionOff() { try { if (silentEl && !silentEl.paused) silentEl.pause(); } catch (e) {} }

  function toast(msg) {
    try {
      var el = document.getElementById("bf-voice-toast");
      if (!el) {
        el = document.createElement("div"); el.id = "bf-voice-toast";
        el.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom));z-index:99999;background:#1c2440;color:#fff;border:1px solid #c9a227;border-radius:12px;padding:10px 14px;font:14px system-ui;max-width:88vw;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.4)";
        document.body.appendChild(el);
      }
      el.textContent = msg; el.style.display = "block";
      clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = "none"; }, 7000);
    } catch (e) {}
  }

  /* ---- job queue wrapper ---- */
  var origSpeak = synth.speak.bind(synth), origCancel = synth.cancel.bind(synth);
  var origResume = synth.resume ? synth.resume.bind(synth) : function () {};
  var jobs = [], active = null, lastRealCancel = 0, retain = [];
  window.__bfUtts = retain;

  function finishJob(job, err) {
    if (active === job) active = null;
    sessionOff();
    if (job.failed && !job.quiet) toast("No voice heard? Turn off the iPhone silent switch, raise volume, then tap 🎙 Voice → Test voice.");
    try { if (err && job.onerror) job.onerror(err); else if (!err && job.onend) job.onend(); } catch (e) {}
    pump();
  }
  function speakChunk(job) {
    if (job.cancelled) return;
    if (job.idx >= job.chunks.length) { finishJob(job, null); return; }
    var u = new SpeechSynthesisUtterance(job.chunks[job.idx]);
    var v = chosenVoice();
    if (v) { try { u.voice = v; } catch (e) {} }
    u.lang = v && v.lang ? v.lang : "en-US";
    u.rate = Math.max(0.5, Math.min(2.5, (job.rate || 1) * pref.rate));
    u.pitch = Math.max(0.5, Math.min(1.5, pref.pitch));
    u.volume = job.volume == null ? 1 : job.volume;
    retain.push(u);
    var started = false, settled = false, retried = job.retried[job.idx] || 0;
    function settle(err) {
      if (settled) return; settled = true;
      clearTimeout(watch);
      var i = retain.indexOf(u); if (i >= 0) retain.splice(i, 1);
      if (job.cancelled) return;
      if (err && !started && retried < 1) {
        job.retried[job.idx] = retried + 1;
        try { origCancel(); } catch (e) {}
        try { origResume(); } catch (e) {}
        setTimeout(function () { if (!job.cancelled && active === job) speakChunk(job); }, 120);
        return;
      }
      if (err && !started) job.failed = true;
      job.idx += 1;
      if (job.idx >= job.chunks.length) finishJob(job, job.failed ? err : null);
      else speakChunk(job);
    }
    var watch = setTimeout(function () {
      if (!started && !synth.speaking) settle(new Error("no-start"));
    }, 1800);
    u.onstart = function (e) {
      started = true; clearTimeout(watch);
      if (job.idx === 0 && job.onstart) { try { job.onstart(e); } catch (err) {} }
    };
    u.onend = function () { settle(null); };
    u.onerror = function (e) { settle(e || new Error("tts")); };
    sessionOn();
    try { if (synth.paused) origResume(); } catch (e) {}
    try { origSpeak(u); } catch (e) { settle(e); }
  }
  function pump() {
    if (active || !jobs.length) return;
    active = jobs.shift();
    var job = active, wait = Math.max(0, 90 - (Date.now() - lastRealCancel));
    if (wait > 0) setTimeout(function () { if (active === job && !job.cancelled) speakChunk(job); }, wait);
    else speakChunk(job);
  }
  synth.speak = function (u) {
    if (!u || !String(u.text || "").trim() || u.volume === 0) { try { origSpeak(u); } catch (e) {} return; }
    sessionOn(); /* inside the tap gesture when caller speaks from a tap */
    refreshVoices();
    jobs.push({
      chunks: chunksOf(normalize(u.text)), idx: 0, retried: {}, failed: false, cancelled: false,
      rate: u.rate || 1, volume: u.volume, onstart: u.onstart, onend: u.onend, onerror: u.onerror
    });
    pump();
  };
  synth.cancel = function () {
    var wasBusy = !!active || jobs.length > 0 || synth.speaking || synth.pending;
    jobs.forEach(function (j) { j.cancelled = true; }); jobs = [];
    if (active) { active.cancelled = true; active = null; }
    sessionOff();
    if (!wasBusy) return; /* iOS: cancel-then-speak same tick = silence; idle cancel is needless */
    lastRealCancel = Date.now();
    try { origCancel(); } catch (e) {}
  };

  /* first-gesture unlock: warm voices + audio session */
  var unlocked = false;
  function unlock() {
    if (unlocked) return; unlocked = true;
    refreshVoices(); sessionOn(); setTimeout(function () { if (!active && !jobs.length) sessionOff(); }, 400);
  }
  document.addEventListener("pointerdown", unlock, { capture: true, passive: true });
  document.addEventListener("touchend", unlock, { capture: true, passive: true });

  /* ---- voice picker + test ---- */
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  var sheet = null;
  function renderPicker() {
    if (!sheet || sheet.style.display === "none") return;
    refreshVoices();
    var sel = sheet.querySelector("#bf-voice-sel"), cur = chosenVoice();
    var html = '<option value="">✨ Most natural (auto)' + (cur && !pref.uri ? " — " + esc(cur.name) : "") + "</option>";
    voices.filter(function (v) { return /^en/i.test(v.lang || ""); }).slice(0, 40).forEach(function (v) {
      html += '<option value="' + esc(v.voiceURI) + '"' + (pref.uri === v.voiceURI ? " selected" : "") + ">" +
        esc(v.name) + " (" + esc(v.lang) + ")" + (/premium|enhanced|neural|natural/i.test(v.name) ? " ★" : "") + "</option>";
    });
    sel.innerHTML = html;
    sheet.querySelector("#bf-voice-rate").value = pref.rate;
    sheet.querySelector("#bf-voice-pitch").value = pref.pitch;
    sheet.querySelector("#bf-voice-rate-v").textContent = Math.round(pref.rate * 100) + "%";
    sheet.querySelector("#bf-voice-pitch-v").textContent = pref.pitch.toFixed(2);
    sheet.querySelector("#bf-voice-cur").textContent = cur
      ? "Now using: " + cur.name + " (" + cur.lang + ")" : "Voices still loading — tap Test voice.";
  }
  function buildUI() {
    if (document.getElementById("bf-voice-btn")) return;
    var btn = document.createElement("button");
    btn.id = "bf-voice-btn"; btn.type = "button"; btn.textContent = "🎙 Voice";
    btn.style.cssText = "position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:99998;background:#1c2440;color:#f2d98c;border:1px solid #c9a227;border-radius:999px;padding:8px 14px;font:600 14px system-ui;box-shadow:0 4px 16px rgba(0,0,0,.35);opacity:.94";
    btn.onclick = function () { sheet.style.display = "block"; renderPicker(); };
    document.body.appendChild(btn);
    sheet = document.createElement("div");
    sheet.id = "bf-voice-sheet";
    sheet.style.cssText = "display:none;position:fixed;inset:0;z-index:99999;background:rgba(5,8,20,.72)";
    sheet.innerHTML =
      '<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,430px);max-height:88vh;overflow:auto;background:#141b33;color:#eef1ff;border:1px solid #c9a227;border-radius:16px;padding:18px;font:15px/1.45 system-ui">' +
      '<h3 style="margin:0 0 4px">🎙 Read-aloud voice</h3>' +
      '<p id="bf-voice-cur" style="margin:0 0 12px;opacity:.85"></p>' +
      '<label style="display:block;margin-bottom:12px">Voice<br><select id="bf-voice-sel" style="width:100%;padding:10px;border-radius:10px;font-size:15px"></select></label>' +
      '<label style="display:block;margin-bottom:12px">Speed <span id="bf-voice-rate-v"></span><br><input id="bf-voice-rate" type="range" min="0.8" max="1.15" step="0.01" style="width:100%"></label>' +
      '<label style="display:block;margin-bottom:14px">Pitch <span id="bf-voice-pitch-v"></span><br><input id="bf-voice-pitch" type="range" min="0.9" max="1.1" step="0.01" style="width:100%"></label>' +
      '<div style="display:flex;gap:10px"><button id="bf-voice-test" type="button" style="flex:1;padding:12px;border-radius:12px;background:#c9a227;color:#141b33;font:700 15px system-ui;border:0">▶ Test voice</button>' +
      '<button id="bf-voice-stop" type="button" style="padding:12px 16px;border-radius:12px;background:transparent;color:#eef1ff;border:1px solid #8a93b8;font:600 15px system-ui">Stop</button></div>' +
      '<p id="bf-voice-status" style="min-height:1.4em;margin:10px 0 0"></p>' +
      '<p style="opacity:.8;font-size:13px">Still robotic or silent on iPhone? Settings → Accessibility → Spoken Content → Voices → English → download an <b>Enhanced</b> or <b>Premium</b> voice, turn off the silent switch, then reopen BarForge — it will pick the best voice automatically.</p>' +
      '<button id="bf-voice-close" type="button" style="width:100%;padding:11px;border-radius:12px;background:transparent;color:#eef1ff;border:1px solid #8a93b8;font:600 15px system-ui">Close</button></div>';
    document.body.appendChild(sheet);
    sheet.querySelector("#bf-voice-close").onclick = function () { sheet.style.display = "none"; };
    sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.style.display = "none"; });
    sheet.querySelector("#bf-voice-sel").onchange = function (e) { pref.uri = e.target.value; savePref(); renderPicker(); };
    sheet.querySelector("#bf-voice-rate").oninput = function (e) { pref.rate = +e.target.value; savePref(); renderPicker(); };
    sheet.querySelector("#bf-voice-pitch").oninput = function (e) { pref.pitch = +e.target.value; savePref(); renderPicker(); };
    sheet.querySelector("#bf-voice-stop").onclick = function () { synth.cancel(); };
    sheet.querySelector("#bf-voice-test").onclick = function () {
      var st = sheet.querySelector("#bf-voice-status");
      st.textContent = "Speaking…";
      var u = new SpeechSynthesisUtterance("Hanna versus Plumer. When a valid federal rule is on point, it controls. If no federal rule is on point, apply the Erie twin aims.");
      u.onstart = function () { st.textContent = "🔊 Speaking — that is your read-aloud voice."; };
      u.onend = function () { st.textContent = "Done. Change voice or speed and test again."; };
      u.onerror = function () { st.textContent = "No voice heard — turn off the silent switch, raise volume, download an Enhanced voice (above), then test again."; };
      synth.cancel(); synth.speak(u);
    };
  }
  if (document.body) buildUI();
  else document.addEventListener("DOMContentLoaded", buildUI);
  window.BF_VOICE = { pick: chosenVoice, voices: function () { return refreshVoices(); }, pref: pref, score: score };
})();
/* BF-VOICE-END */

/* ===== BarForge Website Reorganize — optimal nav/home (2026-12-27) =====
   Aligns website with app: Today first, then Learn / Practice / Repair /
   Exam / Progress, Lectures easy. One nav (top + mobile bottom), duplicate
   hub bars/cards hidden, panel home reordered: Today hero -> nav -> Continue
   -> Lectures (subjects) -> collapsed tests/gaps. No content removed;
   progress/resume untouched. */
(function(){if(window.__bfReorg)return;window.__bfReorg=true;var d=document;
var css='#bf-nav{position:fixed;top:0;left:0;right:0;z-index:10000;background:#0a1e3fee;backdrop-filter:blur(6px);display:flex;gap:4px;align-items:center;padding:8px 10px;overflow-x:auto;font-family:system-ui}'
+'#bf-nav .brand{color:#c9a227;font-weight:900;margin-right:6px;white-space:nowrap}'
+'#bf-nav button,.bf-nav-b button{background:transparent;color:#fff;border:1px solid #c9a22766;border-radius:999px;padding:9px 14px;font-weight:700;white-space:nowrap;cursor:pointer;min-height:44px}'
+'#bf-nav button.on,.bf-nav-b button.on{background:#c9a227;color:#0a1e3f}'
+'#bf-nav button.today{background:#c9a227;color:#0a1e3f}'
+'.bf-nav-b{display:none}'
+'@media(max-width:640px){#bf-nav{padding:6px}#bf-nav .brand{display:none}'
+'.bf-nav-b{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:10000;background:#0a1e3ff2;gap:2px;padding:6px}'
+'.bf-nav-b button{flex:1;padding:8px 0;font-size:11px;border:0;min-width:0}'
+'.bf28{padding-bottom:84px!important}.bf28-btn{bottom:132px!important}}'
+'.bf28 .bf-qt-bar,.bf28 .bf-rr-bar,.bf28 .bf-ss-bar,.bf28 .bf-qt-home,.bf28 .bf-ss-home{display:none!important}'
+'.bf-reorg-hero{order:-3}.bf-reorg-nav{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;order:-2}'
+'.bf-reorg-nav button{flex:1;min-width:100px}'
+'.bf-reorg-cont{order:-1}'
+'#bf28main{display:flex;flex-direction:column}'
+'#bf28main details.bf-reorg-more{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:12px;margin:10px 0}'
+'#bf28main details.bf-reorg-more summary{font-weight:800;color:#ffd95e;cursor:pointer;min-height:44px}'
+'.bf-reorg-tools{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:10px;margin:10px 0;order:5}'
+'.bf-reorg-tools summary{font-weight:800;color:#ffd95e;cursor:pointer;min-height:44px}'
+'.bf28>h1+p{display:none}'
+'body{padding-top:62px}'
+'.bf28 details.bf-reorg-media summary{cursor:pointer;font-weight:700;color:#ffd95e;min-height:44px}'
+'.bf-reorg-search{width:100%;min-height:48px;font-size:16px;border-radius:12px;border:2px solid #c9a227;padding:10px 14px;box-sizing:border-box;margin:8px 0}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
var ITEMS=[['today','⚡ Today'],['learn','📚 Learn'],['practice','✎ Practice'],['repair','🩹 Repair'],['exam','⏱ Exam'],['progress','📈 Progress'],['lectures','🎬 Lectures']];
var ACT={learn:'learn',practice:'timed-mixed',repair:'notebook',exam:'integrated',progress:'progress'};
function panel(){return d.querySelector('.bf28')}
function openPanelHome(){var p=panel();if(p)p.remove();
 var b=d.querySelector('.bf28-btn');if(b)b.click()}
function ensurePanel(){if(!panel()){var b=d.querySelector('.bf28-btn');if(b)b.click()}}
function setActive(k){d.querySelectorAll('[data-bfnav]').forEach(function(b){
 b.classList.toggle('on',b.dataset.bfnav===k)})}
function go(k){setActive(k);
 if(k==='lectures'){openPanelHome();
  setTimeout(function(){var h=[...d.querySelectorAll('#bf28main h2')].filter(function(x){return /Subjects/.test(x.textContent)})[0];
   if(h)h.scrollIntoView()},350);return}
 ensurePanel();
 setTimeout(function(){
  if(k==='today'){if(window.BF_RR_API)window.BF_RR_API.start(false);return}
  var hub=d.querySelector('[data-ss-hub]');if(hub)hub.click();
  setTimeout(function(){var b=d.querySelector('[data-ss="'+ACT[k]+'"]');if(b)b.click()},250);
 },250)}
function navBar(cls){var n=d.createElement('nav');n.className=cls;if(cls==='')n.id='bf-nav';
 n.innerHTML=(cls===''?'<span class="brand">⚖ BarForge</span>':'')
  +ITEMS.map(function(x){var lab=cls==='bf-nav-b'?x[1].replace(/^\S+\s/,''):x[1];
   return '<button data-bfnav="'+x[0]+'"'+(x[0]==='today'?' class="today"':'')+'>'+lab+'</button>'}).join('');
 n.querySelectorAll('[data-bfnav]').forEach(function(b){b.onclick=function(){go(b.dataset.bfnav)}});
 return n}
function buildNav(){if(!d.body||d.querySelector('#bf-nav'))return;
 d.body.appendChild(navBar(''));d.body.appendChild(navBar('bf-nav-b'))}
function reorganizeHome(m){
 if(!m||!m.querySelector('[data-subj]')||m.querySelector('.bf-reorg-nav'))return;
 var rr=m.querySelector('.bf-rr-home');if(rr)rr.classList.add('bf-reorg-hero');
 var nav=d.createElement('div');nav.className='bf-reorg-nav';
 nav.innerHTML=ITEMS.slice(1).map(function(x){
  return '<button data-bfnav2="'+x[0]+'">'+x[1]+'</button>'}).join('');
 nav.querySelectorAll('[data-bfnav2]').forEach(function(b){
  b.onclick=function(){go(b.dataset.bfnav2)}});
 m.insertBefore(nav,m.firstChild);
 /* Continue card: last lecture + recent, one tap */
 try{var last=JSON.parse(localStorage.getItem('bf-last-lecture')||'null');
  if(last&&last.k){var lp=window.BF_LECTURE_PARTNERS||{subjects:{}};
   var nm=(lp.subjects[last.k]||{}).name||last.k;
   var c=d.createElement('div');c.className='card bf-reorg-cont';
   c.innerHTML='<h3>▶ Continue — '+nm+' · Lecture '+last.num+'</h3>'
    +'<p>Resume exactly where you finished. Start Over lives inside the test.</p>'
    +'<button id="bf-reorg-cont-btn">Resume lecture test</button>';
   m.insertBefore(c,nav.nextSibling);
   c.querySelector('#bf-reorg-cont-btn').onclick=function(){
    if(window.BF28LectureQuiz)window.BF28LectureQuiz(last.k,last.num)}}}
 catch(e){}
 /* Collapse clutter: whole-subject tests + resource gaps into details */
 [...m.querySelectorAll('h2')].forEach(function(h){
  if(/Whole-subject tests|Resource Gaps/.test(h.textContent)){
   var det=d.createElement('details');det.className='bf-reorg-more';
   var sum=d.createElement('summary');sum.textContent=h.textContent+' — tap to open';
   det.appendChild(sum);h.parentNode.insertBefore(det,h);
   var node=h;while(node){var nxt=node.nextSibling;det.appendChild(node);
    if(nxt&&nxt.tagName==='H2')break;node=nxt}}});
}
function subjectFilter(m){
 if(!m||!m.querySelector('[data-lecture]')||m.querySelector('.bf-reorg-search'))return;
 var inp=d.createElement('input');inp.className='bf-reorg-search';
 inp.placeholder='🔎 Filter lectures by topic or number…';inp.type='search';
 var h=m.querySelector('h2');if(h)h.parentNode.insertBefore(inp,h.nextSibling);
 inp.oninput=function(){var q=inp.value.toLowerCase();
  m.querySelectorAll('.card').forEach(function(c){
   c.style.display=c.textContent.toLowerCase().indexOf(q)>=0?'':'none'});
  m.querySelectorAll('.group').forEach(function(g){
   var any=[...g.querySelectorAll('.card')].some(function(c){return c.style.display!=='none'});
   g.style.display=any?'':'none'})}}

function declutter(p,m){
 if(!p||!m)return;
 /* Advanced bars -> one collapsed More tools (progressive disclosure) */
 var bars=[...p.querySelectorAll(':scope > .bf-easy-bar,:scope > .bf-top10-bar,:scope > .bf-next10-bar,:scope > .bf-n10v2-bar')];
 if(bars.length&&!m.querySelector('.bf-reorg-tools')){
  var det=d.createElement('details');det.className='bf-reorg-tools';
  det.innerHTML='<summary>🧰 More tools — search, bookmarks, notebook, drills</summary>';
  bars.forEach(function(b){det.appendChild(b)});
  m.appendChild(det)}
 /* Lecture cards: videos/podcasts collapsed, primary action = Start MC */
 m.querySelectorAll('.card').forEach(function(c){
  if(c.dataset.reorgMedia||!c.querySelector('[data-lecture]'))return;
  c.dataset.reorgMedia=1;
  var media=[...c.querySelectorAll(':scope > p')].filter(function(x){
   return /▶|🎧/.test(x.textContent)&&x.querySelector('a,span')});
  if(media.length>1){var det=d.createElement('details');det.className='bf-reorg-media';
   det.innerHTML='<summary>▶ Videos & 🎧 podcasts ('+media.length+')</summary>';
   media[0].parentNode.insertBefore(det,media[0]);
   media.forEach(function(x){det.appendChild(x)})}});
 /* Quiz hook -> collapsed, Check stays primary */
 m.querySelectorAll('.bf-hook').forEach(function(h){
  if(h.dataset.reorgHook)return;h.dataset.reorgHook=1;
  var det=d.createElement('details');det.className='bf-reorg-media';
  det.innerHTML='<summary>🧠 Remember it — tap to open</summary>';
  h.parentNode.insertBefore(det,h);det.appendChild(h)});
}
function enhance(){buildNav();var p=panel();if(!p)return;
 var m=p.querySelector('#bf28main');reorganizeHome(m);subjectFilter(m);declutter(p,m)}
new MutationObserver(function(){enhance()}).observe(d.documentElement,{childList:true,subtree:true});
if(d.body)enhance();else d.addEventListener('DOMContentLoaded',enhance);
window.BF_REORG={go:go,items:ITEMS};
})();
/* BF-REORG-END */

/* ===== BarForge Website: Resume prompt + Full NextGen simulator +
   radical declutter + Remember-It hooks (2026-12-28) =====
   ONE appended layer on site2028-ui.js. Nothing removed: duplicate bars,
   subject/test lists and secondary tools move behind More/search; every
   existing flow (daily queue, Quick Tips, Study System, lecture MC,
   Mistakes-Only, exact resume, Start Over) is routed to, not copied.
   Resume prompt: reopening a partly-done MC set first asks
   "Continue where you left off (Question N)?" — Continue resumes exactly,
   Start Over clears ONLY that set. No partial progress = no prompt.
   NextGen format (NCBE blueprint): per 3-hour section 40 standalone MC
   (~1.8 min each), 2 integrated question sets (~24 min each), 1 performance
   task (~60 min). All simulator tasks are BarForge-created, not official
   NCBE material; readiness/forecast scores are labelled heuristics.
   Memory hooks paraphrase generic techniques (memory palace route, vivid
   association, chunking) in BarForge's own words — no verbatim source text. */
(function(){if(window.__bfNg)return;window.__bfNg=true;var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');
 localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function panel(){return d.querySelector('.bf28')}
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
function subjName(k){var lp=window.BF_LECTURE_PARTNERS;
 return (lp&&lp.subjects[k]&&lp.subjects[k].name)||k}
function kByName(name){var lp=window.BF_LECTURE_PARTNERS;if(!lp)return null;
 for(var i=0;i<ORDER.length;i++)if(lp.subjects[ORDER[i]]&&lp.subjects[ORDER[i]].name===name)return ORDER[i];
 return null}

var css=''
+'@media(max-width:640px){#bf-nav{display:none!important}}'
+'@media(min-width:641px){.bf-nav-b{display:none!important}}'
+'body.bf-ng-panel-open .bf28-btn,body.bf-ng-panel-open #bf-voice-btn{display:none!important}'
+'.bf28 .bf-reorg-tools{display:none!important}'
+'.bf28 .bf-easy-bar,.bf28 .bf-top10-bar,.bf28 .bf-next10-bar,.bf28 .bf-n10v2-bar,'
+'.bf28 .bf-qt-bar,.bf28 .bf-rr-bar,.bf28 .bf-ss-bar{display:none!important}'
+'.bf-ng-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}'
+'.bf-ng-card{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:14px;text-align:left;color:#fff;cursor:pointer;min-height:64px;font-family:system-ui}'
+'.bf-ng-card b{color:#ffd95e;font-size:16px;display:block}.bf-ng-card span{opacity:.85;font-size:13px}'
+'.bf-ng-wide{grid-column:1/-1}'
+'.bf-ng-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}'
+'.bf-ng details.bf-ng-more,.bf28 details.bf-ng-more{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:12px;margin:10px 0}'
+'.bf-ng details.bf-ng-more summary,.bf28 details.bf-ng-more summary{font-weight:800;color:#ffd95e;cursor:pointer;min-height:44px}'
+'.bf-ng .next{margin:16px 0;padding:12px;border-top:2px solid #c9a22766}'
+'.bf-ng-hook{font-size:13.5px;line-height:1.5;background:#fff8dc;color:#0a1e3f;border-left:5px solid #c9a227;border-radius:10px;padding:8px 10px;margin:8px 0}'
+'.bf-rp-overlay{position:fixed;inset:0;z-index:10002;background:rgba(4,12,30,.72);display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui}'
+'.bf-rp-box{background:#0f2c57;color:#fff;border:2px solid #c9a227;border-radius:18px;padding:22px;max-width:420px;width:100%;box-sizing:border-box}'
+'.bf-rp-box h2{color:#ffd95e;margin:.1em 0 .4em;font-size:21px;line-height:1.35}'
+'.bf-rp-box button{display:block;width:100%;min-height:52px;border-radius:12px;border:0;font-weight:800;font-size:16px;margin:8px 0;cursor:pointer}'
+'.bf-rp-continue{background:#c9a227;color:#0a1e3f}.bf-rp-over{background:#fff;color:#0a1e3f}'
+'.bf-rp-cancel{background:transparent;color:#cdd8f5;border:1px solid #8a93b8!important;min-height:44px!important}'
+'.bf-ng textarea{width:100%;box-sizing:border-box;min-height:160px;font-size:16px;border-radius:12px;padding:12px;border:2px solid #c9a227;background:#fff;color:#0a1e3f}'
+'.bf-ng input[type=text],.bf-ng input[type=search]{width:100%;box-sizing:border-box;min-height:48px;font-size:16px;border-radius:12px;padding:10px;border:2px solid #c9a227;background:#fff;color:#0a1e3f;margin:6px 0}'
+'.bf-ng .fb{background:#ffffff14;border:1px solid #c9a22766;border-radius:14px;padding:14px;margin:12px 0;line-height:1.6}'
+'.bf-ng .doc{background:#fff;color:#14213d;border-radius:12px;padding:14px;margin:10px 0;line-height:1.6;white-space:pre-wrap}'
+'.bf-ng .miss{color:#ffb3b3}.bf-ng .hit{color:#7ee2a0}'
+'.bf-ng-navgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:10px 0}'
+'.bf-ng-navgrid button{min-height:40px;padding:4px!important}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

/* ================= Resume prompt ================= */
var bypass=false, modalOpen=false;
function clickBypass(el){bypass=true;try{el.click()}finally{setTimeout(function(){bypass=false},0)}}
function promptResume(info,proceed,startOver){
 if(modalOpen)return;modalOpen=true;
 var ov=d.createElement('div');ov.className='bf-rp-overlay';ov.id='bf-rp-modal';
 ov.innerHTML='<div class="bf-rp-box" role="dialog" aria-modal="true" aria-label="Resume prompt">'
  +'<h2>Continue where you left off (Question '+info.n+')?</h2>'
  +'<p>'+esc(info.label)+' · '+info.answered+(info.total?' of '+info.total:'')+' answered. '
  +'Continue resumes exactly at Question '+info.n+'. Start Over clears only this set and begins at Question 1.</p>'
  +'<button class="bf-rp-continue" id="bf-rp-continue">▶ Continue — Question '+info.n+'</button>'
  +'<button class="bf-rp-over" id="bf-rp-over">↺ Start Over</button>'
  +'<button class="bf-rp-cancel" id="bf-rp-cancel">Not now</button></div>';
 d.body.appendChild(ov);
 function close(){ov.remove();modalOpen=false}
 ov.querySelector('#bf-rp-continue').onclick=function(){close();proceed()};
 ov.querySelector('#bf-rp-over').onclick=function(){close();startOver();proceed()};
 ov.querySelector('#bf-rp-cancel').onclick=close;
 ov.addEventListener('click',function(e){if(e.target===ov)close()});
 var c=ov.querySelector('#bf-rp-continue');if(c)c.focus();
}
function progAnswers(k,num){var e=window.BFProgressGet?window.BFProgressGet(k,num):null;
 return (e&&e.answers)||{}}
function clearRange(k,num,lo,hi){
 if(window.BFProgressClearAnswers)window.BFProgressClearAnswers(k,num,lo,hi);
 /* sync main-site Tests-tab in-memory state so cleared answers never resurrect */
 try{var S=window.STATE;if(S){for(var q=lo;q<=hi;q++){var id='bf28-'+k+'-'+num+'-'+q;
   delete S.checkedQuestions[id];delete S.selectedOptions[id];
   if(S.questionPoints)delete S.questionPoints[id];
   if(S.mistakeQuestionIds)S.mistakeQuestionIds.delete(id)}
  S.__poolKey=null;S.__mistakeSnapKey=null;S.currentQuestionIdx=0}}catch(e){}
}
function lectureInfo(k,num,v){
 var ans=progAnswers(k,num),label=subjName(k)+' — Lecture '+num;
 if(v==='miss'){
  var title=label+' — Mistakes-Only (same issue, new questions)';
  var state=ls('bf-quiz-resume:'+title);
  var done=state&&state.answered?Object.keys(state.answered).length:0;
  if(!done)return null;
  return{label:label+' · Mistakes-Only',n:(state.i||0)+1,answered:done,total:null,
   startOver:function(){Object.keys(state.answered).forEach(function(q){
     clearRange(k,num,+q,+q)});
    try{var sk='bf-mistake-seen:'+k+':'+num,seen=ls(sk)||{};
     Object.keys(state.answered).forEach(function(q){delete seen[q]});ls(sk,seen);
     localStorage.removeItem('bf-quiz-resume:'+title)}catch(e){}}}};
 var lo=v==='all'?1:(+v-1)*50+1,hi=v==='all'?1000:(+v)*50,total=hi-lo+1,done=0,first=null;
 for(var q=lo;q<=hi;q++){if(ans[q]!==undefined)done++;else if(first===null)first=q}
 if(done===0||done>=total)return null;
 var n=first-lo+1;
 var t2=label+(v==='all'?' (1,000 MC)':' — Test '+v),st2=ls('bf-quiz-resume:'+t2);
 if(st2&&typeof st2.i==='number'&&st2.i>=0&&st2.i<total&&ans[lo+st2.i]===undefined)n=st2.i+1;
 return{label:label+(v==='all'?' · All 1,000':' · Test '+v),n:n,answered:done,total:total,
  startOver:function(){clearRange(k,num,lo,hi)}};
}
function titleInfo(title,total,label){
 var state=ls('bf-quiz-resume:'+title);
 if(!state||!state.answered)return null;
 var done=Object.keys(state.answered).length;
 if(done===0||(total&&done>=total)||(total&&typeof state.i==='number'&&state.i>=total))return null;
 return{label:label||title,n:Math.min((state.i||0)+1,total||(state.i||0)+1),
  answered:done,total:total||null,
  startOver:function(){try{localStorage.removeItem('bf-quiz-resume:'+title)}catch(e){}}};
}
function combinedInfo(k){
 var prefix='bf-quiz-resume:'+subjName(k)+' — Combined',found=null;
 try{Object.keys(localStorage).forEach(function(key){
  if(key.indexOf(prefix)===0)found=key})}catch(e){}
 if(!found)return null;
 var title=found.slice('bf-quiz-resume:'.length);
 var m=title.match(/\((\d+) MC\)/);
 return titleInfo(title,m?+m[1]:null,subjName(k)+' · Combined subject test');
}
function panelTargetInfo(el){
 var m=main();if(!m)return null;
 if(el.hasAttribute('data-set')){
  var h=m.querySelector('h2'),hm=h&&h.textContent.match(/^(.*) — Lecture (\d+)/);
  if(!hm)return null;var k=kByName(hm[1].trim());if(!k)return null;
  return lectureInfo(k,+hm[2],el.dataset.set)}
 if(el.hasAttribute('data-combined'))return combinedInfo(el.dataset.combined);
 if(el.hasAttribute('data-comp')){var k2=el.dataset.comp;
  return titleInfo(subjName(k2)+' — Subject comprehensive (50 MC, whole subject)',50,
   subjName(k2)+' · Subject comprehensive')}
 if(el.id==='bf28comb'||el.id==='bf28comp'){
  var h2=m.querySelector('h2'),mm=h2&&h2.textContent.match(/^(.*) — \d+ lectures/);
  var k3=mm&&kByName(mm[1].trim());if(!k3)return null;
  return el.id==='bf28comb'?combinedInfo(k3)
   :titleInfo(subjName(k3)+' — Subject comprehensive (50 MC, whole subject)',50,
    subjName(k3)+' · Subject comprehensive')}
 if(el.hasAttribute('data-s')){
  var v=el.dataset.s,tests=window.BF_SITE_TESTS_2028||[];
  var total=v==='__all'?tests.length:tests.filter(function(q){return q.subject===v}).length;
  return titleInfo(v==='__all'?'Combined — All Subjects':v,total||null,
   v==='__all'?'Combined — All Subjects':v+' · Whole-subject test')}
 return null;
}
function testsTabInfo(el){
 var oc=el.getAttribute&&el.getAttribute('onclick');if(!oc)return null;
 var S=window.STATE;if(!S)return null;
 var call=null,k=S.currentSubjectId,num=null,set=S.testSet||1;
 var subj=(window.SUBJECTS_DATA||[]).filter(function(s){return s.id===k})[0];
 if(subj&&subj.chapters[S.currentChapterIndex])num=subj.chapters[S.currentChapterIndex].num;
 var m;
 if((m=oc.match(/switchWorkspaceTab\('tests'\)/))){
  if(S.workspaceTab==='tests'&&S.deskView==='subject')return null;
  if(S.testMode==='mistakes')return null;
  call=function(){window.switchWorkspaceTab('tests')}}
 else if((m=oc.match(/setTestSet\((\d+)\)/))){
  set=+m[1];if(S.workspaceTab==='tests'&&S.testSet===set&&S.testMode!=='mistakes')return null;
  call=(function(n){return function(){window.setTestSet(n)}})(set)}
 else if(/setTestMode\('whole'\)/.test(oc)){
  if(S.testMode!=='mistakes')return null;
  call=function(){window.setTestMode('whole')}}
 else if((m=oc.match(/openSubject\('([a-z]+)',\s*(\d+),\s*'tests'\)/))){
  k=m[1];var s2=(window.SUBJECTS_DATA||[]).filter(function(s){return s.id===k})[0];
  if(!s2||!s2.chapters[+m[2]])return null;num=s2.chapters[+m[2]].num;
  call=(function(a,b){return function(){window.openSubject(a,b,'tests')}})(k,+m[2])}
 else return null;
 if(!k||!num)return null;
 var info=lectureInfo(k,num,String(set));
 if(!info)return null;
 /* exact saved position from the Tests tab, if still unanswered */
 try{var prog=window.BFProgressGet(k,num),pos=prog.positions&&prog.positions[set+':whole'];
  var lo=(set-1)*50+1;
  if(pos&&+pos>=lo&&+pos<lo+50&&progAnswers(k,num)[pos]===undefined)info.n=+pos-lo+1}catch(e){}
 info.proceed=call;return info;
}
d.addEventListener('click',function(e){
 if(bypass||modalOpen)return;
 var t=e.target;
 var pel=t.closest&&t.closest('.bf28 [data-set],.bf28 [data-combined],.bf28 [data-comp],.bf28 [data-s],.bf28 #bf28comb,.bf28 #bf28comp');
 if(pel){
  var info=panelTargetInfo(pel);
  var orig=pel;
  if(pel.classList.contains('bf-ng-clone')){
   var m=main(),o=m&&m.querySelector('[data-set="'+pel.dataset.set+'"]:not(.bf-ng-clone)');
   if(o)orig=o}
  if(!info){if(orig!==pel){e.preventDefault();e.stopPropagation();clickBypass(orig)}return}
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  promptResume(info,function(){clickBypass(orig)},info.startOver);return}
 var tel=t.closest&&t.closest('[onclick]');
 if(tel&&!tel.closest('.bf28')){
  var ti=testsTabInfo(tel);
  if(ti){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
   promptResume(ti,ti.proceed,ti.startOver)}}
},true);

/* ================= Remember-It hooks (paraphrased techniques) =================
   Generic memory techniques in BarForge's own words: walk a familiar route
   and park each element at a stop (memory palace), make the image oversized
   and strange (vivid association), group elements in twos/threes (chunking).
   One hook line only, wherever it appears. */
var STOPS=['front door','hallway','kitchen table','staircase','roof'];
function hookLine(topic,elements){
 var els=(elements&&elements.length?elements:[topic]).slice(0,5);
 var route=els.map(function(el,i){return STOPS[i]+' = '+String(el).slice(0,42)}).join(' → ');
 return '🧠 Remember it: walk your route — '+route
  +'. Picture each one oversized, glowing and impossible to ignore; say the route out loud once, then recall it without looking. (BarForge-created hook)';
}
window.BFRememberHook=hookLine;
function injectHook(container,topic,elements){
 if(!container||container.querySelector(':scope > .bf-ng-hook'))return;
 var p=d.createElement('p');p.className='bf-ng-hook';p.textContent=hookLine(topic,elements);
 container.appendChild(p);
}
function rememberEnhance(m){
 if(!m)return;
 /* Learn chunk: one hook line under the chunk heading */
 var teach=m.querySelector('#bf-ss-teach');
 if(teach&&!m.querySelector('.bf-ng-hook')){
  var heads=[].map.call(m.querySelectorAll('[data-el]'),function(b){return b.textContent.trim()})
   .filter(function(t){return t&&t.length<60});
  var pill=m.querySelector('.pill');
  var host=m.querySelector('.bf-ss')||m;
  var p=d.createElement('p');p.className='bf-ng-hook';
  p.textContent=hookLine(pill?pill.textContent:'this chunk',heads.slice(0,5));
  var anchor=m.querySelector('.fb');
  if(anchor&&anchor.parentNode===host)host.insertBefore(p,anchor);else host.appendChild(p)}
 /* Quick Tips flip/drill cards: one line on the card */
 m.querySelectorAll('.bf-qt .card.flip').forEach(function(c){
  var h=c.querySelector('h3');injectHook(c,h?h.textContent:'this card',null)});
 /* Mistake / notebook cards: one line per saved entry */
 m.querySelectorAll('[data-rr-nb-box]').forEach(function(c){
  var bl=[].filter.call(c.querySelectorAll('p'),function(x){return /Black-letter/.test(x.textContent)})[0];
  injectHook(c,'this mistake',bl?[bl.textContent.replace(/^[^:]*:/,'').trim().slice(0,60)]:null)});
}

/* ================= Declutter: six groups, card groups only ================= */
var GROUPS={
 today:{icon:'⚡',label:'Today',desc:'One queue, zero decisions',
  primary:[['▶ Start today’s queue','Due + weak + confident-wrong, highest gain first','ss:today'],
   ['Continue where you left off','Queue, lecture test or draft — exact resume','ss:continue'],
   ['Focus session · 15 min','The full daily queue, timed by gain/minute','ss:today'],
   ['Quick session · 5 min','6 sleep-friendly items, no timer','ss:sleep']],
  more:[['Audio — listen & answer aloud','Audio recall, evening recap, hands-free mistake recap, voice settings','ng:audio'],
   ['Evening recap','Wins, misses, tomorrow’s due — read or hear','ss:recap'],
   ['Calibration · errors · forecast','Confidence vs reality, error causes, due dates','ss:calibration']]},
 learn:{icon:'📚',label:'Learn',desc:'Encode it so it sticks',
  primary:[['Vital loop: encode → retrieve → repair','Hook it, recall it, get feedback, retest spaced & interleaved','ng:loop'],
   ['Quick Tips ladders','Number chunks, mnemonics, flowcharts — all 9 subjects','ss:quicktips'],
   ['Maps & charts','Exception, burden, remedy, defense, damages — hide & recall','ss:maps'],
   ['Contrast tables & timelines','Confusable pairs side-by-side; rebuild sequences','ss:contrast']],
  more:[['One-screen rule chunk','Gist → black letter → trap → why → worked → teach-back','ss:learn'],
   ['Association builder','Build your own palace route + vivid image for any rule','ng:assoc'],
   ['Search everything','Tips, ladders, lectures, podcasts, notebook','ss:search'],
   ['Bookmarks & weak lectures','Saved lectures and under-70% repair list','ng:bookmarks']]},
 practice:{icon:'✎',label:'Practice',desc:'Answer, don’t re-read',
  primary:[['Timed MC — interleaved','Mixed subjects, clock, why each option fails','ss:timed-mixed'],
   ['Writing','Short / medium / IRAC / issue-speed / outline — pick a mode inside','ss:writing'],
   ['Drills','Flip-one-fact, non-example, trigger facts, blocked sets','ng:drills'],
   ['Tests','Lecture 1,000 · combined · comprehensive · whole-subject','ng:tests']],
  more:[['Skills: research / drafting / counseling','NextGen lawyering tasks with checklists','ss:skills'],
   ['Blocked first learning','Learn the chunk, then a same-subject set','ss:blocked']]},
 repair:{icon:'🩹',label:'Repair',desc:'Fix misses, don’t repeat them',
  primary:[['Mistake notebook','Every miss → flashcard, outline, black-letter, retest date','ss:notebook'],
   ['Mistakes-Only variants','Same issue, different questions, never a repeat','ss:mistakes'],
   ['Confident-wrong repair','Sure-but-wrong doctrines jump the queue','ss:confwrong'],
   ['🎧 Audio mistake recap','Hands-free: hear it, say the rule, reveal, grade yourself','ng:handsfree']],
  more:[['Evening recap','Close the day in one screen','ss:recap'],
   ['Sleep-friendly session','6 dimmed items, no timer','ss:sleep']]},
 exam:{icon:'⏱',label:'Exam',desc:'NextGen format, real timing',
  primary:[['Full NextGen section · 3 hours','40 MC + 2 integrated sets + 1 performance task','ng:sim-full'],
   ['Integrated set · 24 min','One scenario: MC + short/medium writing, counseling or drafting','ng:sim-iqs'],
   ['Performance task · 60 min','Client file + library, one long writing task','ng:sim-pt'],
   ['Writing grader','Missing-issue detector + model outline compare','ng:grader']],
  more:[['Integrated MC sprint (8)','Alternating MC + writing slices, timed','ss:integrated'],
   ['Performance memo · 30 min','Shorter memo task with rubric','ss:performance'],
   ['Research / drafting / counseling workspace','Plan, draft clauses, advise the client','ss:skills']]},
 progress:{icon:'📈',label:'Progress',desc:'Know where you stand',
  primary:[['Readiness scores','Pass-readiness, delayed recall, timed accuracy (heuristics)','ng:readiness'],
   ['Weakness map + mastery','By subject/lecture/doctrine, forgetting forecast','ss:progress'],
   ['Calibration','Predicted vs actual, by confidence level','ss:calibration'],
   ['July 2028 plan','Phases to the exam — no daily calendar','ng:plan']],
  more:[['Yield control','High-yield first; low-yield suppression toggle','ss:yield'],
   ['Streak without guilt','Rest days never break anything','ss:streak'],
   ['Export / import + offline','Your progress as JSON; offline status','ss:export']]}
};
var GROUP_ORDER=['today','learn','practice','repair','exam','progress'];
var routing=false;
function ensurePanel(cb){
 if(panel())return cb();
 var b=d.querySelector('.bf28-btn');if(b)b.click();
 setTimeout(cb,400);
}
function openHome(cb){
 var p=panel();if(p)p.remove();
 var b=d.querySelector('.bf28-btn');if(b)b.click();
 setTimeout(function(){enhance();if(cb)cb()},450);
}
function routeSS(act){
 ensurePanel(function(){
  routing=true;var m=main();if(m)m.style.visibility='hidden';
  var tries=0;
  (function attempt(){
   var hub=d.querySelector('[data-ss-hub]');
   if(hub){hub.click();
    setTimeout(function(){var b=d.querySelector('[data-ss="'+act+'"]');
     if(b)b.click();
     setTimeout(function(){var m2=main();if(m2)m2.style.visibility='';
      routing=false;enhance()},450)},300);return}
   if(++tries<8)setTimeout(attempt,300);
   else{var m3=main();if(m3)m3.style.visibility='';routing=false}
  })();
 });
}
function cardHtml(item){return '<button class="bf-ng-card" data-ng-act="'+item[2]+'"><b>'
 +esc(item[0])+'</b><span>'+esc(item[1])+'</span></button>'}
function nextStep(key){
 var i=GROUP_ORDER.indexOf(key),next=GROUP_ORDER[(i+1)%GROUP_ORDER.length];
 return '<div class="next"><button data-ng-group="'+next+'">Next step: '
  +GROUPS[next].icon+' '+GROUPS[next].label+' →</button>'
  +' <button data-ng-home="1">⌂ Home</button></div>';
}
function groupView(key){
 ensurePanel(function(){
  var m=main();if(!m)return;var g=GROUPS[key];
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-home="1">← Home</button>'
   +'<span class="pill">'+g.icon+' '+g.label+'</span></div><p>'+esc(g.desc)
   +' — four primary choices; everything else is under More.</p>'
   +'<div class="bf-ng-grid">'+g.primary.map(cardHtml).join('')+'</div>'
   +'<details class="bf-ng-more"><summary>More in '+g.label+'</summary>'
   +'<div class="bf-ng-grid">'+g.more.map(cardHtml).join('')+'</div></details>'
   +nextStep(key)+'</div>';
  wireNg(m);var p=panel();if(p)p.scrollTop=0;
 });
}
function chooserView(title,sub,items,backGroup){
 ensurePanel(function(){
  var m=main();if(!m)return;
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="'+backGroup+'">← '
   +GROUPS[backGroup].label+'</button><span class="pill">'+esc(title)+'</span></div><p>'+esc(sub)+'</p>'
   +'<div class="bf-ng-grid">'+items.map(cardHtml).join('')+'</div>'+nextStep(backGroup)+'</div>';
  wireNg(m);var p=panel();if(p)p.scrollTop=0;
 });
}
function wireNg(m){
 m.querySelectorAll('[data-ng-group]').forEach(function(b){
  b.onclick=function(){groupView(b.dataset.ngGroup)}});
 m.querySelectorAll('[data-ng-home]').forEach(function(b){b.onclick=function(){openHome()}});
 m.querySelectorAll('[data-ng-act]').forEach(function(b){
  b.onclick=function(){ngAction(b.dataset.ngAct)}});
}
function ngAction(act){
 if(act.indexOf('ss:')===0)return routeSS(act.slice(3));
 var a=act.slice(3);
 if(a==='drills')return chooserView('Drills','One card, pick a mode.',[
  ['Flip-one-fact + non-example','Change one fact, outcome flips','ss:flip'],
  ['Trigger-fact highlighting','Tap the facts that trigger the rule','ss:trigger'],
  ['Blocked set','Learn the chunk, then same-subject questions','ss:blocked'],
  ['Timed interleaved MC','Mixed subjects under the clock','ss:timed-mixed']],'practice');
 if(a==='audio')return chooserView('Audio','One card, pick a mode.',[
  ['Audio recall','Listen, say the rule aloud, reveal','ss:audio'],
  ['🎧 Hands-free mistake recap','Your misses, read aloud, voice-graded','ng:handsfree'],
  ['Evening recap','Hear today’s wins, misses and due list','ss:recap'],
  ['Voice settings','Natural voice, speed, pitch','ng:voice']],'today');
 if(a==='tests')return chooserView('Tests','One card, pick a mode. Reopening a partly-done set asks Continue or Start Over first.',[
  ['Lecture tests · 1,000 MC','189 lectures, Tests 1–20 of 50','ng:lectures'],
  ['Combined / comprehensive / whole-subject','Subject-level sets from the Lectures list','ng:lectures']],'practice');
 if(a==='lectures')return openLectures();
 if(a==='voice'){var v=d.querySelector('#bf-voice-btn');
  if(v){v.style.display='';v.click()}return}
 if(a==='bookmarks'){ensurePanel(function(){
   var b=d.querySelector('[data-easy="bm"]');if(b)b.click()});return}
 if(a==='loop')return loopView();
 if(a==='assoc')return assocView();
 if(a==='handsfree')return handsFreeView();
 if(a==='sim-full')return simStart('full');
 if(a==='sim-iqs')return simStart('iqs');
 if(a==='sim-pt')return simStart('pt');
 if(a==='grader')return graderView();
 if(a==='readiness')return readinessView();
 if(a==='plan')return planView();
}
function openLectures(){
 openHome(function(){
  var m=main();if(!m)return;
  var sec=m.querySelector('.bf-ng-lectures');
  if(sec){sec.style.display='';sec.scrollIntoView()}
 });
}
/* nav: six groups + Lectures, no duplicates */
d.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-bfnav],[data-bfnav2]');
 if(!b)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 var key=b.dataset.bfnav||b.dataset.bfnav2;
 if(key==='today')openHome();
 else if(key==='lectures')openLectures();
 else groupView(key);
},true);

/* ---- home: Today hero + six groups + Lectures, nothing else visible ---- */
function homeTransform(m){
 if(!m||!m.querySelector('[data-subj]')||m.querySelector('.bf-ng-home'))return;
 var hero=m.querySelector('.bf-rr-home');
 if(hero){var btns=hero.querySelectorAll('button');
  btns.forEach(function(b,i){if(i>0)b.style.display='none'});
  /* radical declutter: hero = title + one primary action only */
  hero.querySelectorAll('p,.pill').forEach(function(el){
   if(!el.querySelector('button'))el.style.display='none'})}
 var nav=m.querySelector('.bf-reorg-nav');if(nav)nav.style.display='none';
 var cont=m.querySelector('.bf-reorg-cont');
 var contBtn=cont&&cont.querySelector('button');
 if(cont)cont.style.display='none';
 /* stats pill line + Subjects heading: hide (counts live on Lectures card) */
 [].forEach.call(m.children,function(c){
  if(c.tagName==='P'&&/189 lectures/.test(c.textContent))c.style.display='none';
  if(c.tagName==='H2'&&/^Subjects/.test(c.textContent))c.style.display='none'});
 var grid=m.querySelector('[data-subj]').closest('.grid');
 var lec=document.createElement('div');lec.className='bf-ng-lectures';lec.style.display='none';
 lec.innerHTML='<h2>🎬 Lectures — 189 lectures · 189,000 MC</h2>'
  +'<input type="search" class="bf-ng-lec-search" placeholder="🔎 Filter subjects…" aria-label="Filter subjects">';
 if(grid){grid.parentNode.insertBefore(lec,grid);lec.appendChild(grid);
  /* subject cards: Open lectures primary; combined/comprehensive under More */
  grid.querySelectorAll('.card').forEach(function(c){
   var extra=[].filter.call(c.querySelectorAll('button'),function(b){
    return b.hasAttribute('data-combined')||b.hasAttribute('data-comp')});
   if(extra.length&&!c.querySelector('details.bf-ng-more')){
    var det=d.createElement('details');det.className='bf-ng-more';
    det.innerHTML='<summary>More tests</summary>';c.appendChild(det);
    extra.forEach(function(b){det.appendChild(b)})}});
  var search=lec.querySelector('.bf-ng-lec-search');
  search.oninput=function(){var q=search.value.toLowerCase();
   grid.querySelectorAll('.card').forEach(function(c){
    c.style.display=c.textContent.toLowerCase().indexOf(q)>=0?'':'none'})};
 }
 /* whole-subject tests + resource gaps: behind Lectures/More, not on home */
 m.querySelectorAll('details.bf-reorg-more').forEach(function(det){
  det.style.display='none';if(lec)lec.appendChild(det);
  det.style.display='';det.open=false});
 var home=document.createElement('div');home.className='bf-ng bf-ng-home';
 home.innerHTML='<div class="bf-ng-grid">'
  +GROUP_ORDER.map(function(key){var g=GROUPS[key];
   return '<button class="bf-ng-card" data-ng-group="'+key+'"><b>'+g.icon+' '+g.label
    +'</b><span>'+esc(g.desc)+'</span></button>'}).join('')
  +'<button class="bf-ng-card bf-ng-wide" id="bf-ng-lectures-btn"><b>🎬 Lectures</b>'
  +'<span>189 lectures · videos, podcasts, 1,000 MC each</span></button></div>'
  +(contBtn?'<div class="bf-ng-row"><button id="bf-ng-cont">▶ Resume last lecture test</button></div>':'');
 if(hero&&hero.parentNode===m&&hero.nextSibling)m.insertBefore(home,hero.nextSibling);
 else if(hero&&hero.parentNode)m.insertBefore(home,m.firstChild);
 else m.insertBefore(home,m.firstChild);
 home.querySelector('#bf-ng-lectures-btn').onclick=function(){
  lec.style.display=lec.style.display==='none'?'':'none';
  if(lec.style.display==='')lec.scrollIntoView()};
 var cb=home.querySelector('#bf-ng-cont');
 if(cb&&contBtn)cb.onclick=function(){contBtn.click()};
 wireNg(home);
}
/* ---- hub landing -> six group cards (never 26 rows) ---- */
function hubTransform(m){
 if(routing||!m)return;
 var hub=m.querySelector('.bf-ss');
 if(!hub||!hub.querySelector('h2.grp')||m.querySelector('.bf-ng-home'))return;
 m.innerHTML='<div class="bf-ng bf-ng-home"><h2>🧭 Study System</h2>'
  +'<p>Today → Learn → Practice → Repair → Exam → Progress. Pick a group; four primary choices inside each.</p>'
  +'<div class="bf-ng-grid">'
  +GROUP_ORDER.map(function(key){var g=GROUPS[key];
   return '<button class="bf-ng-card" data-ng-group="'+key+'"><b>'+g.icon+' '+g.label
    +'</b><span>'+esc(g.desc)+'</span></button>'}).join('')
  +'<button class="bf-ng-card bf-ng-wide" data-ng-act="ng:lectures"><b>🎬 Lectures</b>'
  +'<span>189 lectures · 1,000 MC each</span></button></div></div>';
 wireNg(m);
}
/* ---- lecture picker: next test + All + Mistakes; Tests 1-20 behind More ---- */
function pickerTransform(m){
 if(!m||!m.querySelector('[data-set]')||m.querySelector('.bf-ng-picker'))return;
 var h=m.querySelector('h2');if(!h||!/— Lecture \d+$/.test(h.textContent.trim()))return;
 var hm=h.textContent.match(/^(.*) — Lecture (\d+)/),k=kByName(hm[1].trim()),num=+hm[2];
 if(!k)return;
 var grid=m.querySelector('[data-set]').closest('.grid');if(!grid)return;
 var testCards=[],allCard=null,missCard=null;
 grid.querySelectorAll('.card').forEach(function(c){
  var b=c.querySelector('[data-set]');if(!b)return;
  if(b.dataset.set==='all')allCard=c;
  else if(b.dataset.set==='miss')missCard=c;
  else testCards.push(c)});
 if(testCards.length<10)return;
 var nextV=null,nextInfo=null;
 for(var s=1;s<=20;s++){var inf=lectureInfo(k,num,String(s));
  if(inf){nextV=s;nextInfo=inf;break}}
 if(!nextV){var ans=progAnswers(k,num);
  for(var s2=1;s2<=20;s2++){var done=0;
   for(var q=(s2-1)*50+1;q<=s2*50;q++)if(ans[q]!==undefined)done++;
   if(done<50){nextV=s2;break}}
  if(!nextV)nextV=1}
 /* one hook line, not a card of text */
 m.querySelectorAll('.card').forEach(function(c){
  if(/Remember it/.test(c.textContent)&&!c.querySelector('[data-set]')){
   c.className='bf-ng-hook';c.textContent=hookLine(hm[1]+' Lecture '+num,null)}});
 var primary=d.createElement('div');primary.className='bf-ng bf-ng-picker';
 primary.innerHTML='<div class="bf-ng-grid">'
  +'<button class="bf-ng-card bf-ng-wide bf-ng-clone" data-set="'+nextV+'"><b>'
  +(nextInfo?'▶ Continue Test '+nextV+' — Question '+nextInfo.n:'▶ Start Test '+nextV)
  +'</b><span>'+(nextInfo?nextInfo.answered+' of 50 answered · exact resume':'50 questions · select two of six')
  +'</span></button></div>';
 grid.parentNode.insertBefore(primary,grid);
 var det=d.createElement('details');det.className='bf-ng-more';
 det.innerHTML='<summary>Choose a test set — Tests 1–20</summary>';
 var inner=d.createElement('div');inner.className='grid';det.appendChild(inner);
 testCards.forEach(function(c){inner.appendChild(c)});
 grid.appendChild(det);
}
/* ---- subject page: first lecture group open, rest behind More ---- */
function subjectTransform(m){
 if(!m||!m.querySelector('[data-lecture]')||m.querySelector('.bf-ng-subj'))return;
 var groups=m.querySelectorAll('.group');if(groups.length<2)return;
 m.classList.add('bf-ng-subj');
 groups.forEach(function(g,i){
  var grid=g.querySelector('.grid'),h=g.querySelector('h2');
  if(!grid||!h)return;
  var det=d.createElement('details');det.className='bf-ng-more';
  if(i===0)det.open=true;
  det.innerHTML='<summary>'+esc(h.textContent)+' ('+grid.querySelectorAll('[data-lecture]').length+' lectures)</summary>';
  grid.parentNode.insertBefore(det,grid);det.appendChild(grid);h.style.display='none'});
 var search=m.querySelector('.bf-reorg-search');
 if(search)search.addEventListener('input',function(){
  m.querySelectorAll('details.bf-ng-more').forEach(function(det){det.open=true})});
}
function enhance(){
 d.body.classList.toggle('bf-ng-panel-open',!!panel());
 var m=main();if(!m)return;
 homeTransform(m);hubTransform(m);pickerTransform(m);subjectTransform(m);
 rememberEnhance(m);
}
var enhanceTimer=null;
new MutationObserver(function(){
 if(enhanceTimer)return;
 enhanceTimer=setTimeout(function(){enhanceTimer=null;enhance()},120);
}).observe(d.documentElement,{childList:true,subtree:true});

/* ================= The vital loop (Learn/Repair) =================
   Encode (palace + vivid + chunk) → retrieve (teach-back/cloze, options
   hidden) → feedback (trap first, why options fail) → spaced + interleaved
   repair variant → transfer (flip-one-fact / integrated slice). Only this
   loop; every step routes to the existing flow that already does it. */
function loopView(){
 ensurePanel(function(){
  var m=main();if(!m)return;
  var steps=[
   ['1 · Encode','One-screen chunk + Remember-it hook: palace route, vivid image, elements chunked in twos.','ss:learn'],
   ['2 · Retrieve','Produce before reveal — teach-back and cloze inside today’s queue, confidence first.','ss:today'],
   ['3 · Feedback + repair','Trap first, why each wrong option fails, error-cause tag, same-issue variant inserted.','ss:confwrong'],
   ['4 · Spaced + interleaved','Due doctrines return on expanding intervals, mixed subjects, never the same question.','ss:timed-mixed'],
   ['5 · Transfer','Flip one fact or an integrated NextGen slice — prove it on new facts, then it graduates.','ss:flip']];
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="learn">← Learn</button>'
   +'<span class="pill">🔁 The vital loop</span></div>'
   +'<p>Five steps, one loop. Start at Encode; the queue carries you through retrieval, feedback, spacing and transfer.</p>'
   +'<div class="bf-ng-grid">'+steps.map(function(s){
     return '<button class="bf-ng-card bf-ng-wide" data-ng-act="'+s[2]+'"><b>'+esc(s[0])
      +'</b><span>'+esc(s[1])+'</span></button>'}).join('')+'</div>'
   +'<details class="bf-ng-more"><summary>More</summary><div class="bf-ng-grid">'
   +cardHtml(['Association builder','Your own palace route for any rule','ng:assoc'])
   +cardHtml(['Mistake notebook','Flashcard, outline, black-letter from every miss','ss:notebook'])
   +'</div></details>'+nextStep('learn')+'</div>';
  wireNg(m);var p=panel();if(p)p.scrollTop=0;
 });
}
function assocView(){
 ensurePanel(function(){
  var m=main();if(!m)return;
  var saved=ls('bf-ng-hooks')||{};
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="learn">← Learn</button>'
   +'<span class="pill">🧠 Association builder</span></div>'
   +'<p>BarForge-created, paraphrased technique: park each element at a stop on a familiar route, '
   +'make the image oversized and strange, chunk elements in twos or threes, then recall the route cold.</p>'
   +'<input type="text" id="bf-ng-assoc-topic" placeholder="Rule / topic (e.g. Negligence elements)">'
   +'<input type="text" id="bf-ng-assoc-els" placeholder="Elements, comma-separated (duty, breach, causation, damages)">'
   +'<div class="bf-ng-row"><button id="bf-ng-assoc-build">Build my hook</button></div>'
   +'<div id="bf-ng-assoc-out"></div>'
   +(Object.keys(saved).length?'<h3>Saved hooks</h3>'+Object.keys(saved).slice(-8).map(function(t){
     return '<p class="bf-ng-hook">'+esc(saved[t])+'</p>'}).join(''):'')
   +nextStep('learn')+'</div>';
  wireNg(m);
  m.querySelector('#bf-ng-assoc-build').onclick=function(){
   var topic=m.querySelector('#bf-ng-assoc-topic').value.trim()||'this rule';
   var els=m.querySelector('#bf-ng-assoc-els').value.split(',')
    .map(function(s){return s.trim()}).filter(Boolean);
   var line=hookLine(topic,els.length?els:null);
   var s=ls('bf-ng-hooks')||{};s[topic]=line;ls('bf-ng-hooks',s);
   m.querySelector('#bf-ng-assoc-out').innerHTML='<p class="bf-ng-hook">'+esc(line)+'</p>'
    +'<p>Now close your eyes and walk the route once. Tomorrow’s queue will ask you cold.</p>'};
 });
}
/* hands-free audio mistake recap with speak-answer grading (keyword) */
function handsFreeView(){
 ensurePanel(function(){
  var m=main();if(!m)return;
  var r=window.BF_RR_API,nb=r?r.notebook():{};
  var entries=Object.keys(nb).map(function(id){return nb[id]})
   .filter(function(e){return e.earned<1})
   .sort(function(a,b){return (b.updated||0)-(a.updated||0)}).slice(0,8);
  if(!entries.length){
   m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="repair">← Repair</button>'
    +'<span class="pill">🎧 Audio mistake recap</span></div>'
    +'<p>No misses saved yet — answer a set first and every miss lands here for hands-free repair.</p>'
    +'<div class="bf-ng-grid">'+cardHtml(['▶ Start today’s queue','Misses auto-save to the notebook','ss:today'])
    +'</div>'+nextStep('repair')+'</div>';wireNg(m);return}
  var i=0;
  function show(){
   var e=entries[i];
   m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="repair">← Repair</button>'
    +'<span class="pill">🎧 Mistake '+(i+1)+' / '+entries.length+'</span></div>'
    +'<div class="fb"><h3>'+esc(e.topic||'Doctrine')+'</h3>'
    +'<p>Say the rule, the trap, and the anchor out loud — then reveal.</p>'
    +'<p class="bf-ng-hook">'+esc(hookLine(e.topic||'this mistake',[e.blackLetter||'the rule']))+'</p>'
    +'<div class="bf-ng-row"><button id="bf-ng-hf-listen">🔊 Hear prompt</button>'
    +'<button id="bf-ng-hf-voice">🎙 Speak answer</button>'
    +'<button id="bf-ng-hf-reveal">Reveal</button></div>'
    +'<p id="bf-ng-hf-out"></p><div id="bf-ng-hf-back" style="display:none">'
    +'<p><b>Black-letter:</b> '+esc(e.blackLetter||'')+'</p>'
    +'<p><b>Trap:</b> '+esc(e.trap||'')+'</p>'
    +(e.missedCorrect&&e.missedCorrect.length?'<p><b>Missed correct:</b> '+esc(e.missedCorrect.join(' | '))+'</p>':'')
    +'</div><div class="bf-ng-row"><button id="bf-ng-hf-next">'
    +(i+1<entries.length?'Next mistake →':'Finish')+'</button></div></div>'
    +nextStep('repair')+'</div>';
   wireNg(m);
   function speak(t){try{if(window.speechSynthesis){speechSynthesis.cancel();
     speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}catch(err){}}
   m.querySelector('#bf-ng-hf-listen').onclick=function(){
    speak((e.topic||'Doctrine')+'. State the rule, the trap, and the anchor.')};
   m.querySelector('#bf-ng-hf-reveal').onclick=function(){
    m.querySelector('#bf-ng-hf-back').style.display='block';speak(e.blackLetter||'')};
   m.querySelector('#bf-ng-hf-voice').onclick=function(){
    var out=m.querySelector('#bf-ng-hf-out');
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){out.textContent='Voice input unavailable in this browser — say it aloud, then Reveal.';return}
    var rec=new SR();rec.lang='en-US';out.textContent='Listening…';
    rec.onresult=function(ev){
     var said=ev.results[0][0].transcript.toLowerCase();
     var keys=((e.blackLetter||'')+' '+(e.trap||'')).toLowerCase().match(/[a-z]{5,}/g)||[];
     var uniq={};keys.forEach(function(w){uniq[w]=1});
     var hit=Object.keys(uniq).filter(function(w){return said.indexOf(w)>=0}).length;
     var pct=Object.keys(uniq).length?Math.round(100*hit/Object.keys(uniq).length):0;
     out.textContent='You said: “'+ev.results[0][0].transcript+'” — keyword coverage ~'+pct
      +'% of the rule (heuristic). Reveal and compare.';
     m.querySelector('#bf-ng-hf-back').style.display='block'};
    rec.onerror=function(){out.textContent='Mic unavailable — say it aloud, then Reveal.'};
    try{rec.start()}catch(err){out.textContent='Mic unavailable — say it aloud, then Reveal.'}};
   m.querySelector('#bf-ng-hf-next').onclick=function(){
    i++;if(i<entries.length)show();else groupView('repair')};
  }
  show();
 });
}

/* ================= Full NextGen simulator =================
   BarForge-created tasks in NextGen format. Per section: 40 MC (~72 min),
   2 integrated sets (~24 min each: counseling + drafting), 1 performance
   task (~60 min, file + library). Section clock 3:00:00, flag + navigator
   (collapsed), no feedback until submit, exact resume with prompt. */
var NG_TASKS={
 iqs1:{kind:'iqs',label:'Integrated set — Counseling',mins:24,
  scenario:'Maya runs a small bakery. She signed a 2-year lease at $2,000/month. In month 14 the '
   +'landlord sold the building; the new owner told Maya her lease “does not bind” him because it was '
   +'never recorded, and demanded $2,600/month or she must leave in 30 days. Maya has paid every month '
   +'on time, has 10 months left, and cannot afford to move her ovens. She asks: “Do I have to pay more, '
   +'or move?” (Assume the jurisdiction follows the majority rule that a tenant in open possession puts '
   +'a buyer on inquiry notice.)',
  mc:[{stem:'Select the TWO correct statements about Maya’s position.',
    options:['Open possession by a tenant generally puts a purchaser on inquiry notice of the lease.',
     'An unrecorded lease is always void against any later purchaser, even one with notice.',
     'A buyer with notice of a lease generally takes subject to it for its remaining term.',
     'The new owner may raise rent mid-term whenever ownership changes.',
     'Maya must vacate within 30 days because the building was sold.',
     'Recording is the only way a lease can ever bind a successor.'],
    answer:[0,2],why:'Possession = inquiry notice; a buyer with notice takes subject to the lease. Sale alone does not end the term or permit a mid-term rent increase.'},
   {stem:'Select the TWO best next steps to advise Maya to take now.',
    options:['Keep paying $2,000/month on time and keep proof of every payment.',
     'Stop paying rent until the owner proves ownership in court.',
     'Put her position in writing to the new owner, citing the lease term and her possession.',
     'Move out immediately to avoid any risk of liability.',
     'Pay the $2,600 under protest without any writing.',
     'Change the locks and refuse all communication.'],
    answer:[0,2],why:'Perform the lease, document everything, assert the term in writing. Withholding rent or moving out surrenders her strongest position.'}],
  write:{label:'Short answer — counsel Maya (what you would tell her, options, risks, decision needed)',
   words:[120,300],
   issues:[['Possession / inquiry notice',['possession','inquiry notice','notice']],
    ['Buyer takes subject to lease',['subject to','bound','remaining term','10 months']],
    ['No mid-term rent increase',['rent','2,000','increase','mid-term','term']],
    ['Practical steps: pay + document + write',['pay','proof','writing','document','letter']],
    ['Risks / no guarantee',['risk','court','litigat','guarantee','uncertain']],
    ['Decision requested from client',['decide','choice','option','your call','instruct']]],
   model:['Issue: does the unrecorded lease bind the buyer? — possession gives inquiry notice (majority).',
    'Rule: buyer with notice takes subject to the lease for the remaining term; rent fixed by lease.',
    'Apply: Maya in open possession, 10 months left, rent current — owner cannot raise rent or end term early.',
    'Counsel: keep paying $2,000 with proof; write to owner asserting term; do not move or withhold rent.',
    'Risks: owner may sue/test the rule; litigation cost vs 10-month benefit; no outcome guaranteed.',
    'Decision: authorize letter / negotiation / wait-and-see — client chooses.']}},
 iqs2:{kind:'iqs',label:'Integrated set — Drafting',mins:24,
  scenario:'Two founders, Ana (60%) and Ben (40%), form a company to sell software. Ben will write the '
   +'code; Ana funds $100,000. They agree: Ben’s shares vest over 4 years; if Ben leaves in year 1, the '
   +'company can buy back unvested shares at cost; Ana cannot be diluted below 51% without her written '
   +'consent; deadlocks go to mediation before any lawsuit. Draft the operative clauses.',
  mc:[{stem:'Select the TWO clauses that best protect the company if Ben leaves in month 6.',
    options:['Vesting schedule with company repurchase of unvested shares at cost.',
     'A clause making all of Ben’s shares fully vested on day one.',
     'Assignment of work product / IP created for the company to the company.',
     'A promise that Ben will “try his best” with no remedy.',
     'Ana personally guarantees Ben’s salary forever.',
     'Silence about what happens to shares on departure.'],
    answer:[0,2],why:'Vesting + repurchase and IP assignment are the operative protections; day-one vesting and silence leave the company exposed.'},
   {stem:'Select the TWO correct statements about the anti-dilution and deadlock terms.',
    options:['Ana’s 51% floor needs a defined trigger and her written consent to waive.',
     'Mediation-first clauses are unenforceable in all circumstances.',
     'A deadlock clause should name the process and what happens if it fails.',
     'Deadlock terms matter only if the founders already disagree.',
     'Anti-dilution protection automatically applies without drafting it.',
     'Consent rights should be left oral so they stay flexible.'],
    answer:[0,2],why:'Define the floor, consent, process and fallback in writing; undrafted protections do not exist.'}],
  write:{label:'Drafting — operative clauses (number each clause; vesting, repurchase, anti-dilution, deadlock, IP)',
   words:[150,380],
   issues:[['Vesting schedule (4 years)',['vest','4 year','four year','schedule','cliff']],
    ['Repurchase of unvested at cost',['repurchase','buy back','unvested','cost']],
    ['Anti-dilution floor 51% + written consent',['51','dilut','consent','written']],
    ['Deadlock → mediation first',['deadlock','mediation','before','lawsuit']],
    ['IP assignment to company',['intellectual property','ip','assign','work product','code']],
    ['Departure / termination mechanics',['leav','terminat','depart','resign','cause']]],
   model:['1. Vesting: Ben’s shares vest monthly over 48 months (state any cliff).',
    '2. Repurchase: on departure, company may repurchase unvested shares at original cost within a set window.',
    '3. IP: all work product created for the company is assigned to the company.',
    '4. Anti-dilution: no issuance diluting Ana below 51% without her prior written consent.',
    '5. Deadlock: good-faith negotiation → mediation → only then litigation/arbitration (name the fallback).',
    '6. Departure mechanics: notice, valuation date, payment timing, release.']}},
 pt:{kind:'pt',label:'Performance task — File + Library',mins:60,
  file:'FILE (BarForge-created)\n\n1) Client email — Dana R.: “I moved out June 30, left the apartment '
   +'clean, gave back both keys, and sent my new address by email the same day. My deposit was $1,800. '
   +'It is now September 15. The landlord finally wrote: ‘Keeping the deposit for cleaning and repainting.’ '
   +'No amounts, no receipts. The lease says the deposit is returned within 30 days after move-out, '
   +'minus itemized deductions. Can I get it back? Is it worth it?”\n\n'
   +'2) Lease excerpt: “Security deposit $1,800. Landlord shall return the deposit within 30 days after '
   +'tenant vacates, less deductions itemized in writing. Tenant shall leave premises broom-clean; '
   +'ordinary wear excepted.”\n\n'
   +'3) Landlord letter (Sept. 10): “Keeping the deposit for cleaning and repainting. The unit needed work.” '
   +'No itemization, no invoices.\n\n'
   +'4) Timeline: Move-out + keys + forwarding address: June 30. 30-day deadline: July 30. '
   +'First landlord writing: Sept. 10 (72 days after move-out).',
  library:'LIBRARY (BarForge-created summaries — not official authorities; use only these rules)\n\n'
   +'A. Deposit rule: a landlord must return a security deposit within the time the lease/statute '
   +'requires, with a written itemization of any deductions; failure to itemize on time can forfeit '
   +'the right to deduct (majority approach in this library).\n'
   +'B. Ordinary wear: repainting and routine cleaning for ordinary wear are the landlord’s cost, '
   +'not a deposit deduction; damage beyond ordinary wear may be deducted if proved.\n'
   +'C. Proof: the landlord bears the burden of proving each deduction with amounts and records.\n'
   +'D. Remedy: a tenant may sue for the deposit wrongfully withheld; some courts award additional '
   +'damages/fees for willful withholding — flag it, do not promise it.\n'
   +'E. Practice note: a short demand letter citing the deadline and missing itemization resolves '
   +'many deposit disputes without suit; filing costs and time belong in the advice.',
  write:{label:'Memo to Dana + demand-letter outline (rule → application with dates/math → exposure → next steps)',
   words:[350,800],
   issues:[['30-day return + itemization rule',['30 days','itemiz','deadline','july 30']],
    ['Landlord late (72 days / Sept. 10)',['72','september','late','sept']],
    ['Ordinary wear vs damage',['ordinary wear','repaint','cleaning','wear']],
    ['Burden of proof / no receipts',['burden','proof','receipt','invoice','amount']],
    ['Amount at stake $1,800 + possible added damages/fees (flag, no promise)',
     ['1,800','1800','damages','fees','willful']],
    ['Demand letter before suit',['demand','letter','before','sue','suit']],
    ['Costs/time / worth-it advice',['cost','time','worth','small claims','filing']],
    ['Conclusion + decision needed',['conclusion','recommend','decide','authorize','next step']]],
   model:['Heading + question presented + short answer: strong claim for $1,800; demand first.',
    'Rule (Library A–C): return in 30 days with written itemization; ordinary wear is landlord’s cost; landlord proves deductions.',
    'Application: deadline July 30; first writing Sept. 10 (72 days), no itemization/amounts/receipts; cleaning/repainting sounds in ordinary wear on these facts.',
    'Exposure/remedy: $1,800 withheld; possible added damages/fees for willful withholding — flag, never promise (Library D).',
    'Next steps: demand letter citing deadline + missing itemization with a pay-by date; then small-claims decision weighing filing cost/time (Library E).',
    'Conclusion + client decision: authorize demand letter; keep photos, keys proof, forwarding-address email.']}}
};
function ngStore(){var s=ls('bf-ngx-v1');
 if(!s||s.v!==1)s={v:1,session:null,history:[],grader:{}};return s}
function ngSave(s){ls('bf-ngx-v1',s)}
function gradeWriting(text,task){
 var t=' '+(text||'').toLowerCase()+' ';
 var rows=task.write.issues.map(function(iss){
  var hit=iss[1].some(function(kw){return t.indexOf(kw.toLowerCase())>=0});
  return{label:iss[0],hit:hit}});
 var words=(text||'').trim()?(text||'').trim().split(/\s+/).length:0;
 var inRange=words>=task.write.words[0]&&words<=task.write.words[1]*1.3;
 var pct=Math.round(100*rows.filter(function(r){return r.hit}).length/rows.length*(inRange?1:0.85));
 return{rows:rows,words:words,pct:pct,
  missing:rows.filter(function(r){return !r.hit}).map(function(r){return r.label})};
}
function gradeHtml(text,task){
 var g=gradeWriting(text,task);
 return '<div class="fb"><b>Writing grader (heuristic, BarForge-created): '+g.pct+'%</b> · '
  +g.words+' words (target '+task.write.words[0]+'–'+task.write.words[1]+')'
  +'<h3>Issues found / missing</h3>'
  +g.rows.map(function(r){return '<p class="'+(r.hit?'hit':'miss')+'">'
    +(r.hit?'✓ ':'✗ Missing: ')+esc(r.label)+'</p>'}).join('')
  +'<h3>Model outline — compare yours</h3>'
  +task.write.model.map(function(l){return '<p>• '+esc(l)+'</p>'}).join('')
  +'<p>Keyword/rubric heuristic only — it cannot judge analysis quality. '
  +'Missing issues above are tomorrow’s repair list.</p></div>';
}
function graderView(){
 ensurePanel(function(){
  var m=main();if(!m)return;var s=ngStore();
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="exam">← Exam</button>'
   +'<span class="pill">✍️ Writing grader</span></div>'
   +'<p>Pick a task, write (or paste a draft), get missing issues + a model outline to compare. '
   +'BarForge-created tasks and heuristic grading — not official.</p>'
   +'<div class="bf-ng-grid">'+Object.keys(NG_TASKS).map(function(id){
     return '<button class="bf-ng-card" data-ng-task="'+id+'"><b>'+esc(NG_TASKS[id].label)
      +'</b><span>'+NG_TASKS[id].mins+' min · '+NG_TASKS[id].write.words[0]+'–'
      +NG_TASKS[id].write.words[1]+' words</span></button>'}).join('')+'</div>'
   +'<div id="bf-ng-grader-body"></div>'+nextStep('exam')+'</div>';
  wireNg(m);
  m.querySelectorAll('[data-ng-task]').forEach(function(b){
   b.onclick=function(){
    var id=b.dataset.ngTask,task=NG_TASKS[id],body=m.querySelector('#bf-ng-grader-body');
    body.innerHTML='<div class="fb"><h3>'+esc(task.label)+'</h3>'
     +(task.scenario?'<p>'+esc(task.scenario)+'</p>':'')
     +(task.file?'<div class="doc">'+esc(task.file)+'</div><div class="doc">'+esc(task.library)+'</div>':'')
     +'<p><b>'+esc(task.write.label)+'</b></p>'
     +'<textarea id="bf-ng-grader-text" placeholder="Write here — autosaved…">'
     +esc(s.grader[id]||'')+'</textarea>'
     +'<div class="bf-ng-row"><button id="bf-ng-grader-go">Grade: missing issues + model outline</button></div>'
     +'<div id="bf-ng-grader-out"></div></div>';
    var ta=body.querySelector('#bf-ng-grader-text');
    ta.addEventListener('input',function(){var s2=ngStore();s2.grader[id]=ta.value;ngSave(s2)});
    body.querySelector('#bf-ng-grader-go').onclick=function(){
     body.querySelector('#bf-ng-grader-out').innerHTML=gradeHtml(ta.value,task)};
    body.scrollIntoView()}});
 });
}
function pickSimMC(n,cb){
 var i=0;(function next(){
  if(i>=ORDER.length)return build();
  window.BF28LoadLectureMC(ORDER[i++],function(){next()})})();
 function build(){
  var lp=window.BF_LECTURE_PARTNERS,out=[],guard=0;
  var seed=Date.now()%1000003;
  function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}
  while(out.length<n&&guard++<3000){
   var k=ORDER[Math.floor(rnd()*ORDER.length)];
   var chs=lp.subjects[k].chapters,ch=chs[Math.floor(rnd()*chs.length)];
   var bank=window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k]&&window.BF_LECTURE_MC[k][String(ch.num)];
   if(!bank)continue;
   var qnum=1+Math.floor(rnd()*bank.length);
   if(progAnswers(k,ch.num)[qnum]!==undefined)continue;
   if(out.some(function(x){return x.k===k&&x.num===ch.num&&x.qnum===qnum}))continue;
   out.push({type:'mc',k:k,num:ch.num,qnum:qnum,sel:[],secs:0,flag:false})}
  cb(out)}
}
function simStart(mode){
 ensurePanel(function(){
  var s=ngStore(),sess=s.session;
  var totalMins=mode==='full'?180:mode==='iqs'?24:60;
  var label=mode==='full'?'Full NextGen section':mode==='iqs'?'Integrated set':'Performance task';
  function fresh(){
   var m=main();if(m)m.innerHTML='<div class="bf-ng"><p>Loading your '+esc(label)
    +' — unanswered questions only, no repeats…</p></div>';
   var buildItems=function(mc){
    var items=mc.slice();
    if(mode==='full'||mode==='iqs'){
     items.push({type:'iqs',id:'iqs1',mcSel:[[],[]],text:'',flag:false});
     if(mode==='full')items.push({type:'iqs',id:'iqs2',mcSel:[[],[]],text:'',flag:false})}
    if(mode==='full'||mode==='pt')
     items.push({type:'pt',id:'pt',text:'',flag:false});
    var s2=ngStore();
    s2.session={mode:mode,started:Date.now(),totalMins:totalMins,idx:0,items:items,done:false};
    ngSave(s2);simView()};
   if(mode==='full')pickSimMC(40,buildItems);else buildItems([]);
  }
  if(sess&&!sess.done&&sess.mode===mode&&(sess.idx>0||
    sess.items.some(function(it){return (it.sel&&it.sel.length)||it.text}))){
   var answered=sess.items.filter(function(it){
    return (it.sel&&it.sel.length===2)||(it.text&&it.text.trim().length>20)}).length;
   var restarted=false;
   promptResume({label:label,n:sess.idx+1,answered:answered,total:sess.items.length},
    function(){if(!restarted)simView()},
    function(){restarted=true;var s2=ngStore();s2.session=null;ngSave(s2);fresh()});
   return}
  fresh();
 });
}
function simView(){
 ensurePanel(function(){
  var m=main();if(!m)return;
  var s=ngStore(),sess=s.session;
  if(!sess){groupView('exam');return}
  /* ensure banks for MC stems on resume */
  var need={};sess.items.forEach(function(it){if(it.type==='mc')need[it.k]=1});
  var keys=Object.keys(need).filter(function(k){
   return !(window.BF_LECTURE_MC&&window.BF_LECTURE_MC[k])});
  if(keys.length){var i=0;(function next(){
    if(i>=keys.length)return simView();
    window.BF28LoadLectureMC(keys[i++],function(){next()})})();return}
  var idx=Math.min(sess.idx,sess.items.length-1),item=sess.items[idx];
  var itemStart=Date.now();
  function saveSess(){var s2=ngStore();s2.session=sess;ngSave(s2)}
  function remain(){
   var left=sess.totalMins*60-Math.floor((Date.now()-sess.started)/1000);
   var sign=left<0?'+':'';left=Math.abs(left);
   return sign+Math.floor(left/3600)+':'+('0'+Math.floor(left%3600/60)).slice(-2)
    +':'+('0'+left%60).slice(-2)}
  var head='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="exam">← Exam</button>'
   +'<span class="pill">'+(sess.mode==='full'?'Full section · 3 hours':sess.mode==='iqs'?'Integrated set · 24 min':'Performance task · 60 min')+'</span>'
   +'<span class="pill" id="bf-ng-clock">⏱ '+remain()+'</span>'
   +'<span class="pill">Item '+(idx+1)+' / '+sess.items.length+'</span></div>'
   +'<p>BarForge-created NextGen-format practice — not official NCBE material. '
   +'No feedback until you submit. Progress saves as you go; reopening asks Continue or Start Over.</p>'
   +'<details class="bf-ng-more"><summary>Navigator / flags</summary>'
   +'<div class="bf-ng-navgrid">'+sess.items.map(function(it,j){
     var done=(it.sel&&it.sel.length===2)||(it.text&&it.text.trim().length>20);
     return '<button data-ng-nav="'+j+'">'+(j+1)+(done?' ✓':'')+(it.flag?' ⚑':'')+'</button>'}).join('')
   +'</div></details>';
  var body='';
  if(item.type==='mc'){
   var raw=window.BF_LECTURE_MC[item.k][String(item.num)][item.qnum-1];
   body='<div class="fb"><p class="kind">'+esc(subjName(item.k))+' · Lecture '+item.num
    +' · Select exactly two · pace ~1.8 min</p><p style="line-height:1.6">'+esc(raw[0])+'</p>'
    +raw[1].map(function(o,j){return '<label><input type="checkbox" value="'+j+'"'
      +(item.sel.indexOf(j)>=0?' checked':'')+'> '+esc(o)+'</label>'}).join('')+'</div>';
  }else{
   var task=NG_TASKS[item.id];
   body='<div class="fb"><h3>'+esc(task.label)+' · ~'+task.mins+' min</h3>'
    +(task.scenario?'<p style="line-height:1.6">'+esc(task.scenario)+'</p>':'')
    +(task.file?'<div class="doc">'+esc(task.file)+'</div><div class="doc">'+esc(task.library)+'</div>':'')
    +(task.mc?task.mc.map(function(q,qi){
      return '<p style="line-height:1.6"><b>'+esc(q.stem)+'</b></p>'
       +q.options.map(function(o,j){return '<label><input type="checkbox" data-iqs="'+qi
         +'" value="'+j+'"'+(item.mcSel[qi].indexOf(j)>=0?' checked':'')+'> '+esc(o)+'</label>'}).join('')
     }).join(''):'')
    +'<p><b>'+esc(task.write.label)+'</b> ('+task.write.words[0]+'–'+task.write.words[1]+' words)</p>'
    +'<textarea id="bf-ng-sim-text" placeholder="Write here — autosaved…">'+esc(item.text||'')+'</textarea>'
    +'<p id="bf-ng-sim-words"></p></div>';
  }
  m.innerHTML=head+body
   +'<div class="bf-ng-row"><button id="bf-ng-prev"'+(idx===0?' disabled':'')+'>← Prev</button>'
   +'<button id="bf-ng-flag">'+(item.flag?'⚑ Flagged':'⚐ Flag')+'</button>'
   +(idx+1<sess.items.length?'<button id="bf-ng-next">Next →</button>'
     :'<button id="bf-ng-submit">Submit section</button>')
   +'</div><div class="bf-ng-row"><button id="bf-ng-submit2">Submit now</button></div></div>';
  wireNg(m);
  var clock=setInterval(function(){var el=m.querySelector('#bf-ng-clock');
   if(!el){clearInterval(clock);return}el.textContent='⏱ '+remain()},1000);
  function collect(){
   if(item.type==='mc'){
    item.sel=[].map.call(m.querySelectorAll('input[type=checkbox]:checked'),
     function(x){return +x.value}).slice(0,2);
    item.secs=(item.secs||0)+Math.round((Date.now()-itemStart)/1000)}
   else{
    if(item.mcSel)item.mcSel=item.mcSel.map(function(_,qi){
     return [].map.call(m.querySelectorAll('input[data-iqs="'+qi+'"]:checked'),
      function(x){return +x.value}).slice(0,2)});
    var ta=m.querySelector('#bf-ng-sim-text');if(ta)item.text=ta.value}
   sess.idx=idx;saveSess()}
  m.querySelectorAll('input[type=checkbox]').forEach(function(b){
   b.onchange=function(){
    var group=b.hasAttribute('data-iqs')
     ?m.querySelectorAll('input[data-iqs="'+b.dataset.iqs+'"]:checked')
     :m.querySelectorAll('input[type=checkbox]:checked');
    if(group.length>2)b.checked=false;collect()}});
  var ta=m.querySelector('#bf-ng-sim-text');
  if(ta){var wc=function(){var w=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;
     m.querySelector('#bf-ng-sim-words').textContent=w+' words'};
   ta.addEventListener('input',function(){wc();collect()});wc()}
  m.querySelectorAll('[data-ng-nav]').forEach(function(b){
   b.onclick=function(){collect();sess.idx=+b.dataset.ngNav;saveSess();simView()}});
  var prev=m.querySelector('#bf-ng-prev');
  if(prev)prev.onclick=function(){collect();sess.idx=idx-1;saveSess();simView()};
  var next=m.querySelector('#bf-ng-next');
  if(next)next.onclick=function(){collect();sess.idx=idx+1;saveSess();simView()};
  m.querySelector('#bf-ng-flag').onclick=function(){
   collect();item.flag=!item.flag;saveSess();simView()};
  function submit(){collect();clearInterval(clock);simSubmit()}
  var sub=m.querySelector('#bf-ng-submit');if(sub)sub.onclick=submit;
  m.querySelector('#bf-ng-submit2').onclick=submit;
  var p=panel();if(p)p.scrollTop=0;
 });
}
function simSubmit(){
 var m=main();if(!m)return;
 var s=ngStore(),sess=s.session;if(!sess)return;
 var mc=sess.items.filter(function(it){return it.type==='mc'});
 var mcScore=0,bySubj={};
 mc.forEach(function(it){
  var raw=window.BF_LECTURE_MC[it.k][String(it.num)][it.qnum-1];
  var earned=it.sel.filter(function(x){return raw[2].indexOf(x)>=0}).length/2;
  it.earned=earned;mcScore+=earned;
  if(!bySubj[it.k])bySubj[it.k]={n:0,score:0};
  bySubj[it.k].n++;bySubj[it.k].score+=earned;
  if(window.BFProgressRecordAnswer)
   window.BFProgressRecordAnswer(it.k,it.num,'bf28-'+it.k+'-'+it.num+'-'+it.qnum,earned,it.sel)});
 var timed=mc.filter(function(it){return it.secs>0});
 var avgSec=timed.length?Math.round(timed.reduce(function(a,it){return a+it.secs},0)/timed.length):0;
 var onPace=timed.length?Math.round(100*timed.filter(function(it){return it.secs<=108}).length/timed.length):0;
 var writeParts=[],iqsMc='';
 sess.items.filter(function(it){return it.type!=='mc'}).forEach(function(it){
  var task=NG_TASKS[it.id],g=gradeWriting(it.text||'',task);
  writeParts.push({task:task,g:g,text:it.text||''});
  if(task.mc){var sc=0;
   task.mc.forEach(function(q,qi){
    sc+=(it.mcSel[qi]||[]).filter(function(x){return q.answer.indexOf(x)>=0}).length/2});
   iqsMc+='<p>'+esc(task.label)+' MC: '+sc+' / '+task.mc.length+' — '
    +task.mc.map(function(q){return esc(q.why)}).join(' ')+'</p>'}});
 var writePct=writeParts.length?Math.round(writeParts.reduce(function(a,w){return a+w.g.pct},0)/writeParts.length):null;
 var mcPct=mc.length?Math.round(100*mcScore/mc.length):null;
 var readiness=Math.round((mcPct==null?writePct:writePct==null?mcPct:mcPct*0.6+writePct*0.4)||0);
 s.history.push({t:Date.now(),mode:sess.mode,mcPct:mcPct,writePct:writePct,
  avgSec:avgSec,onPace:onPace,readiness:readiness});
 if(s.history.length>40)s.history=s.history.slice(-40);
 s.session=null;ngSave(s);
 var weak=Object.keys(bySubj).filter(function(k){return bySubj[k].n>=2})
  .sort(function(a,b){return bySubj[a].score/bySubj[a].n-bySubj[b].score/bySubj[b].n})
  .slice(0,3);
 m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="exam">← Exam</button>'
  +'<span class="pill">Section submitted</span></div>'
  +'<div class="fb"><h3>Results (BarForge heuristic — not an official score)</h3>'
  +(mc.length?'<p>Standalone MC: <b>'+mcScore+' / '+mc.length+' ('+mcPct+'%)</b> · '
    +'avg '+avgSec+'s/question · '+onPace+'% within 1.8-min pace. '
    +'Misses auto-saved to your mistake notebook with spaced retests.</p>':'')
  +iqsMc
  +(writePct!=null?'<p>Writing rubric average: <b>'+writePct+'%</b></p>':'')
  +'<p>Pass-readiness heuristic: <b>'+readiness+' / 100</b> (MC + writing blend; '
  +'not a pass prediction).</p>'
  +(weak.length?'<p>Weakness forecast: '+weak.map(function(k){
     return esc(subjName(k))+' '+Math.round(100*bySubj[k].score/bySubj[k].n)+'%'}).join(' · ')
    +' — repair these first.</p>':'')
  +'</div>'
  +writeParts.map(function(w){return '<h3>'+esc(w.task.label)+'</h3>'+gradeHtml(w.text,w.task)}).join('')
  +'<div class="next"><button data-ng-group="repair">Next step: 🩹 Repair misses →</button> '
  +'<button data-ng-group="progress">📈 Progress</button></div></div>';
 wireNg(m);var p=panel();if(p)p.scrollTop=0;
}

/* ================= Readiness + July 2028 plan (heuristics) ================= */
function readinessData(){
 var prog=ls('bf-lecture-progress-v1')||{},answered=0,score=0,bySubj={};
 Object.keys(prog).forEach(function(id){
  var k=id.split(':')[0],ans=(prog[id]&&prog[id].answers)||{};
  if(!bySubj[k])bySubj[k]={n:0,score:0};
  Object.keys(ans).forEach(function(q){answered++;score+=ans[q];
   bySubj[k].n++;bySubj[k].score+=ans[q]})});
 var acc=answered?Math.round(100*score/answered):null;
 var r=window.BF_RR_API,delayed=null,cal=null,fc=null;
 if(r){try{var items=Object.keys(r.store().items).map(function(id){return r.store().items[id]});
   var elig=items.filter(function(it){return it.last&&Date.now()-it.last>=7*86400000});
   delayed=elig.length?Math.round(100*elig.filter(function(it){
     return it.lastEarned===1}).length/elig.length):null;
   cal=r.calibration();fc=r.forecast()}catch(e){}}
 var hist=ngStore().history,last=hist[hist.length-1]||null;
 var timedAcc=last?last.onPace:null;
 var parts=[];
 if(acc!=null)parts.push([acc,0.45]);
 if(delayed!=null)parts.push([delayed,0.25]);
 if(last&&last.mcPct!=null)parts.push([last.mcPct,0.2]);
 if(last&&last.writePct!=null)parts.push([last.writePct,0.1]);
 var wsum=parts.reduce(function(a,p){return a+p[1]},0);
 var readiness=parts.length?Math.round(parts.reduce(function(a,p){return a+p[0]*p[1]},0)/wsum):null;
 var weak=Object.keys(bySubj).filter(function(k){return bySubj[k].n>=5})
  .sort(function(a,b){return bySubj[a].score/bySubj[a].n-bySubj[b].score/bySubj[b].n})
  .slice(0,3).map(function(k){return{name:subjName(k),
   pct:Math.round(100*bySubj[k].score/bySubj[k].n),n:bySubj[k].n}});
 return{answered:answered,acc:acc,delayed:delayed,timedAcc:timedAcc,
  readiness:readiness,weak:weak,cal:cal,fc:fc,last:last};
}
function readinessView(){
 ensurePanel(function(){
  var m=main();if(!m)return;var dta=readinessData();
  function row(label,val,note){return '<div class="card"><h3>'+esc(label)+'</h3><p><b>'
   +(val==null?'No data yet':val)+'</b></p><p>'+esc(note)+'</p></div>'}
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="progress">← Progress</button>'
   +'<span class="pill">📈 Readiness scores</span></div>'
   +'<p>BarForge heuristics from your own practice — not official scores and not a pass prediction.</p>'
   +'<div class="bf-ng-grid">'
   +row('Pass-readiness',dta.readiness==null?null:dta.readiness+' / 100',
     'Blend of MC accuracy, delayed recall, simulator MC + writing.')
   +row('MC accuracy',dta.acc==null?null:dta.acc+'% over '+dta.answered+' answered',
     'All lecture MC answered on this device.')
   +row('Delayed recall',dta.delayed==null?null:dta.delayed+'%',
     'Doctrines still correct 7+ days after last success.')
   +row('Timed accuracy',dta.timedAcc==null?null:dta.timedAcc+'% on pace',
     'Simulator MC answered within 1.8 minutes each.')
   +'</div><div class="fb"><h3>Weakness forecast</h3>'
   +(dta.weak.length?dta.weak.map(function(w){
      return '<p>'+esc(w.name)+': '+w.pct+'% over '+w.n+' answered — repair first.</p>'}).join('')
     :'<p>Answer at least 5 questions in a subject and its forecast appears here.</p>')
   +(dta.fc?'<p>Due next 7 days: <b>'+dta.fc.due7+'</b> · graduated doctrines: <b>'
      +dta.fc.graduated+'</b> · forgetting is scheduled, not feared.</p>':'')
   +(dta.cal&&dta.cal.n?'<p>Calibration Brier '+dta.cal.brier+' over '+dta.cal.n+' items.</p>':'')
   +'</div><div class="next"><button data-ng-group="repair">Next step: 🩹 Repair →</button> '
   +'<button data-ng-act="ng:plan">July 2028 plan</button></div></div>';
  wireNg(m);
 });
}
function planView(){
 ensurePanel(function(){
  var m=main();if(!m)return;
  var exam=new Date(2028,6,25),days=Math.max(0,Math.ceil((exam-Date.now())/86400000));
  var phase=days>180?'Foundation':days>60?'Consolidation':days>14?'Taper':'Final review';
  var phases=[
   ['Foundation (now → ~6 months out)','Vital loop daily; one-screen chunks for all 9 subjects; '
    +'lecture MC in 50-question tests; mistake notebook from day one.'],
   ['Consolidation (~6 → 2 months out)','Interleaved timed MC; integrated sets weekly; '
    +'performance task every other week; weakness forecast drives subject choice.'],
   ['Taper (~2 months → 2 weeks out)','Full 3-hour sections; writing grader on every task; '
    +'delayed-recall checks; no new low-yield material.'],
   ['Final review (last 2 weeks)','Quick Tips ladders, black-letter notebook, sleep; '
    +'short timed sets only — arrive rested.']];
  m.innerHTML='<div class="bf-ng"><div class="bf-ng-row"><button data-ng-group="progress">← Progress</button>'
   +'<span class="pill">🗓 July 2028 plan</span></div>'
   +'<p><b>'+days+' days</b> to July 25, 2028 · current phase: <b>'+phase+'</b>. '
   +'Phases only — no daily calendar, the daily queue decides each day.</p>'
   +phases.map(function(p){return '<div class="card"><h3>'+esc(p[0])+'</h3><p>'+esc(p[1])+'</p></div>'}).join('')
   +nextStep('progress')+'</div>';
  wireNg(m);
 });
}
window.BF_NG={groupView:groupView,openHome:openHome,openLectures:openLectures,
 simStart:simStart,graderView:graderView,readiness:readinessData,
 hookLine:hookLine,promptResume:promptResume};
if(d.body)enhance();else d.addEventListener('DOMContentLoaded',enhance);
})();
/* BF-RESUME-NEXTGEN-DECLUTTER-END */

/* ===== BarForge Website: Resume prompt — every-entry-path verification fix
   (2026-12-28) =====
   ONE appended layer on site2028-ui.js. Nothing removed. The Dec 28 resume
   layer already prompts on panel [data-set]/[data-combined]/[data-comp]/
   [data-s], #bf28comb/#bf28comp and main Tests-tab switch/set/mode-whole/
   openSubject('tests'). Verified gaps this layer closes (seeded partial
   progress, headless mobile — partner-audit/RESUME-PROMPT-WEBSITE-VERIFY.md):
   - Tests tab chapter stepping (stepChapter) and the subject-landing Tests
     card (bfIaChapter(...,'tests')) silently resumed a partly-done set.
   - Mistakes-Only in the Tests tab (setTestMode('mistakes'), reopening the
     Tests tab in mistakes mode, switching sets/chapters in mistakes mode)
     silently resumed, or prompted with the wrong (whole-set) numbers.
   - Today's queue (hero, ss:today/Focus-15, ss:continue resume, repair/
     streak queue starts) silently resumed exact; the 5-min sleep session
     (ss:sleep, recap sleep) force-rebuilt and silently discarded a
     partly-done queue.
   - NextGen simulator (bf-ngx-v1): tapping a different mode silently
     overwrote a partly-done session; an integrated set with only MC
     selections (no writing yet) was silently overwritten too.
   - Done-screen "Mistakes-Only — same issues, new questions" bypassed the
     picker prompt.
   - Main-site simulator (in-memory): starting another mode silently
     discarded a partly-done sitting within the page.
   Fresh-set flows with no saved set identity (timed interleaved / blocked /
   integrated MC runners, Quick Tips card drill) are intentionally NOT
   prompted: each entry draws fresh unanswered questions, answers are
   recorded immediately and never repeated, so there is no partly-done set
   to continue or clear. Mistakes-Only same-issue-never-repeat, exact
   resume, declutter groups and all progress storage are preserved. */
(function(){if(window.__bfRpVerify)return;window.__bfRpVerify=true;var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');
 localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
function subjName(k){var lp=window.BF_LECTURE_PARTNERS;
 return (lp&&lp.subjects[k]&&lp.subjects[k].name)||k}
function kByName(name){var lp=window.BF_LECTURE_PARTNERS;if(!lp)return null;
 for(var i=0;i<ORDER.length;i++)if(lp.subjects[ORDER[i]]&&lp.subjects[ORDER[i]].name===name)return ORDER[i];
 return null}
var css='.bf-rp-overlay{width:100vw;max-width:100vw;box-sizing:border-box}'
 +'.bf-rp-box{max-width:min(420px,calc(100vw - 36px));box-sizing:border-box}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
var bypass=false,modalOpen=false;
function clickBypass(el){bypass=true;try{el.click()}finally{setTimeout(function(){bypass=false},0)}}
function promptResume(info,onContinue,onStartOver){
 if(modalOpen||d.querySelector('#bf-rp-modal'))return;modalOpen=true;
 var ov=d.createElement('div');ov.className='bf-rp-overlay';ov.id='bf-rp-modal';
 ov.innerHTML='<div class="bf-rp-box" role="dialog" aria-modal="true" aria-label="Resume prompt">'
  +'<h2>Continue where you left off (Question '+info.n+')?</h2>'
  +'<p>'+esc(info.label)+' · '+info.answered+(info.total?' of '+info.total:'')+' answered. '
  +'Continue resumes exactly at Question '+info.n+'. Start Over clears only this set and begins at Question 1.</p>'
  +'<button class="bf-rp-continue" id="bf-rp-continue">▶ Continue — Question '+info.n+'</button>'
  +'<button class="bf-rp-over" id="bf-rp-over">↺ Start Over</button>'
  +'<button class="bf-rp-cancel" id="bf-rp-cancel">Not now</button></div>';
 d.body.appendChild(ov);
 function close(){ov.remove();modalOpen=false}
 ov.querySelector('#bf-rp-continue').onclick=function(){close();onContinue()};
 ov.querySelector('#bf-rp-over').onclick=function(){close();onStartOver()};
 ov.querySelector('#bf-rp-cancel').onclick=close;
 ov.addEventListener('click',function(e){if(e.target===ov)close()});
 var c=ov.querySelector('#bf-rp-continue');if(c)c.focus();
}
function progAnswers(k,num){var e=window.BFProgressGet?window.BFProgressGet(k,num):null;
 return (e&&e.answers)||{}}
function clearRange(k,num,lo,hi){
 if(window.BFProgressClearAnswers)window.BFProgressClearAnswers(k,num,lo,hi);
 try{var S=window.STATE;if(S){for(var q=lo;q<=hi;q++){var id='bf28-'+k+'-'+num+'-'+q;
   delete S.checkedQuestions[id];delete S.selectedOptions[id];
   if(S.questionPoints)delete S.questionPoints[id];
   if(S.mistakeQuestionIds)S.mistakeQuestionIds.delete(id)}
  S.__poolKey=null;S.__mistakeSnapKey=null;S.currentQuestionIdx=0}}catch(e){}
}
function lectureInfo(k,num,set){
 var ans=progAnswers(k,num),lo=(set-1)*50+1,hi=set*50,total=50,done=0,first=null;
 for(var q=lo;q<=hi;q++){if(ans[q]!==undefined)done++;else if(first===null)first=q}
 if(done===0||done>=total)return null;
 var n=first-lo+1;
 try{var prog=window.BFProgressGet(k,num),pos=prog.positions&&prog.positions[set+':whole'];
  if(pos&&+pos>=lo&&+pos<lo+50&&ans[pos]===undefined)n=+pos-lo+1}catch(e){}
 return{label:subjName(k)+' — Lecture '+num+' · Test '+set,n:n,answered:done,total:total,
  startOver:function(){clearRange(k,num,lo,hi)}};
}
/* Tests-tab Mistakes-Only: pool = same-issue variants, unanswered, never
   seen in Mistakes-Only (bf-mistake-seen). Partly done = variants already
   answered in Mistakes-Only while fresh variants remain. Start Over clears
   ONLY those variant answers + seen marks (same scope as the panel
   Mistakes-Only prompt); the missed questions that created the pool stay. */
function mistakesInfo(k,num){
 var seen=ls('bf-mistake-seen:'+k+':'+num)||{};
 var seenQs=Object.keys(seen).map(Number).filter(function(q){return q>0});
 if(!seenQs.length)return null;
 var ans=progAnswers(k,num),fresh=null;
 var bank=window.BF28LectureBank?window.BF28LectureBank(k,num):null;
 if(bank&&bank.length===1000){
  var topics={};bank.forEach(function(q,i){
   if(ans[i+1]!==undefined&&ans[i+1]<1)topics[q.topic]=1});
  fresh=bank.filter(function(q,i){return topics[q.topic]&&ans[i+1]===undefined&&!seen[i+1]}).length;
  if(fresh===0)return null;
 }
 return{label:subjName(k)+' — Lecture '+num+' · Mistakes-Only (same issue, new questions)',
  n:seenQs.length+1,answered:seenQs.length,total:fresh===null?null:seenQs.length+fresh,
  startOver:function(){
   seenQs.forEach(function(q){clearRange(k,num,q,q)});
   try{localStorage.removeItem('bf-mistake-seen:'+k+':'+num);
    localStorage.removeItem('bf-quiz-resume:'+subjName(k)+' — Lecture '+num
     +' — Mistakes-Only (same issue, new questions)')}catch(e){}
   try{var S=window.STATE;if(S){S.__poolKey=null;S.__mistakeSnapKey=null;
    S.currentQuestionIdx=0}}catch(e){}}};
}
function testsInfoFor(k,num){
 var S=window.STATE;
 return (S&&S.testMode==='mistakes')?mistakesInfo(k,num)
  :lectureInfo(k,num,(S&&S.testSet)||1);
}
function chapterNum(k,idx){
 var subj=(window.SUBJECTS_DATA||[]).filter(function(s){return s.id===k})[0];
 return (subj&&subj.chapters[idx])?subj.chapters[idx].num:null;
}

/* ---------- Today's queue (bf-rr-v1 session) ---------- */
function queueInfo(){
 var s=ls('bf-rr-v1'),sess=s&&s.session;
 if(!sess||sess.done||!sess.queue||!sess.queue.length)return null;
 var partial=sess.idx>0||sess.produced||sess.conf||(sess.sel&&sess.sel.length)
  ||(sess.results&&sess.results.length)||(sess.phase&&sess.phase!=='produce');
 if(!partial)return null;
 return{label:'Today’s queue ('+(sess.mode==='sleep'?'sleep-friendly':'standard')
   +' · '+sess.queue.length+' items)',
  n:Math.min(sess.idx+1,sess.queue.length),
  answered:(sess.results&&sess.results.length)||sess.idx,total:sess.queue.length,
  startOver:function(){var s2=ls('bf-rr-v1');if(s2){s2.session=null;ls('bf-rr-v1',s2)}}};
}

/* ---------- NextGen simulator cross-mode / MC-only partial ---------- */
function simPartial(sess){
 if(!sess||sess.done||!sess.items||!sess.items.length)return false;
 return sess.idx>0||sess.items.some(function(it){
  return (it.sel&&it.sel.length)||(it.text&&it.text.trim())
   ||(it.mcSel&&it.mcSel.some(function(a){return a&&a.length}))||it.flag});
}
function simAnswered(sess){
 return sess.items.filter(function(it){
  return (it.sel&&it.sel.length===2)||(it.text&&it.text.trim().length>20)
   ||(it.mcSel&&it.mcSel.some(function(a){return a&&a.length===2}))}).length;
}
var SIM_LABEL={full:'Full NextGen section',iqs:'Integrated set',pt:'Performance task'};

/* ---------- main-site simulator (in-memory sitting) ---------- */
var mainSim={active:false,answered:{},idx:0,submitted:false};
function wrapMainSim(){
 ['simPick','simText','simGo','simSubmitSession','simNextSession'].forEach(function(name){
  var orig=window[name];if(typeof orig!=='function'||orig.__bfRp)return;
  var wrapped=function(){
   if(name==='simPick'){mainSim.active=true;mainSim.answered[arguments[0]]=1}
   if(name==='simText'){mainSim.active=true;
    if(arguments[1])mainSim.answered[arguments[0]]=1;else delete mainSim.answered[arguments[0]]}
   if(name==='simGo')mainSim.idx=arguments[0];
   if(name==='simSubmitSession')mainSim.submitted=true;
   if(name==='simNextSession'){mainSim.answered={};mainSim.idx=0;mainSim.submitted=false}
   return orig.apply(this,arguments)};
  wrapped.__bfRp=true;window[name]=wrapped});
 ['simStartExam','simStartMock','simStartPracticeIQS','simStartPracticeSolo'].forEach(function(name){
  var orig=window[name];if(typeof orig!=='function'||orig.__bfRp)return;
  var wrapped=function(){
   var done=Object.keys(mainSim.answered).length;
   if(mainSim.active&&!mainSim.submitted&&(done>0||mainSim.idx>0)&&!bypass){
    var self=this,args=arguments;
    promptResume({label:'Bar Exam Simulator sitting',n:mainSim.idx+1,
      answered:done,total:null},
     function(){if(window.simGo)window.simGo(mainSim.idx)},
     function(){mainSim.answered={};mainSim.idx=0;mainSim.submitted=false;
      orig.apply(self,args)});
    return}
   mainSim.active=true;mainSim.answered={};mainSim.idx=0;mainSim.submitted=false;
   return orig.apply(this,arguments)};
  wrapped.__bfRp=true;window[name]=wrapped});
}
wrapMainSim();

/* Capture on window: fires before the earlier layer's document-capture
   handler, so mistakes-mode entries prompt with mistakes numbers instead
   of whole-set numbers. Only gaps are handled here; everything the earlier
   layer already covers is left to it. */
window.addEventListener('click',function(e){
 if(bypass||modalOpen)return;
 var t=e.target;if(!t||!t.closest)return;
 function stop(){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}

 /* NextGen simulator cards: only when the earlier layer would NOT prompt
    (different mode, or MC-selections/flags only) but a session is partial. */
 var simCard=t.closest('[data-ng-act^="ng:sim-"]');
 if(simCard){
  var mode=simCard.dataset.ngAct.slice(7);
  var store=ls('bf-ngx-v1'),sess=store&&store.session;
  if(sess&&simPartial(sess)){
   var ngWouldPrompt=sess.mode===mode&&(sess.idx>0||sess.items.some(function(it){
     return (it.sel&&it.sel.length)||it.text}));
   if(!ngWouldPrompt){
    stop();
    promptResume({label:SIM_LABEL[sess.mode]+' (partly done)',n:sess.idx+1,
      answered:simAnswered(sess),total:sess.items.length},
     function(){
      /* Resume the existing session via its own card; normalize an
         MC-only/flag-only partial so that layer prompts truthfully
         instead of overwriting (marker sel is ignored for IQS/PT items). */
      var s2=ls('bf-ngx-v1'),se=s2&&s2.session;
      if(se&&!(se.idx>0||se.items.some(function(it){return (it.sel&&it.sel.length)||it.text}))){
       var it=se.items.filter(function(x){return x.flag
         ||(x.mcSel&&x.mcSel.some(function(a){return a&&a.length}))})[0];
       if(it&&!it.sel)it.sel=[0];
       ls('bf-ngx-v1',s2)}
      if(window.BF_NG)window.BF_NG.groupView('exam');
      setTimeout(function(){
       var card=d.querySelector('[data-ng-act="ng:sim-'+sess.mode+'"]');
       if(card)clickBypass(card)},700)},
     function(){
      var s3=ls('bf-ngx-v1');if(s3){s3.session=null;ls('bf-ngx-v1',s3)}
      clickBypass(simCard)});
    return}}
  return}

 /* Done-screen Mistakes-Only (direct runQuiz, bypasses picker) */
 var mist=t.closest('#bf28mist');
 if(mist){
  var h=d.querySelector('#bf28main h2');
  var hm=h&&h.textContent.match(/^(?:Done — )?(.*) — Lecture (\d+)/);
  var kk=hm&&kByName(hm[1].trim());
  if(kk){
   var title=subjName(kk)+' — Lecture '+hm[2]
    +' — Mistakes-Only (same issue, new questions)';
   var state=ls('bf-quiz-resume:'+title);
   var doneN=state&&state.answered?Object.keys(state.answered).length:0;
   if(doneN>0){
    stop();
    promptResume({label:subjName(kk)+' — Lecture '+hm[2]+' · Mistakes-Only',
      n:(state.i||0)+1,answered:doneN,total:null},
     function(){clickBypass(mist)},
     function(){
      Object.keys(state.answered).forEach(function(q){clearRange(kk,+hm[2],+q,+q)});
      try{var sk='bf-mistake-seen:'+kk+':'+hm[2],seen=ls(sk)||{};
       Object.keys(state.answered).forEach(function(q){delete seen[q]});ls(sk,seen);
       localStorage.removeItem('bf-quiz-resume:'+title)}catch(err){}
      clickBypass(mist)});
    return}}
  return}

 /* Today's queue entries */
 var sleepEntry=t.closest('[data-ss="sleep"],#bf-ss-recap-sleep');
 var queueEntry=sleepEntry||t.closest('[data-rr-start],#bf-rr-start,[data-ss="today"],'
  +'#bf-ss-c1,#bf-ss-cw-start,#bf-ss-streak-start');
 if(queueEntry){
  var qi=queueInfo();
  if(qi){
   stop();
   promptResume(qi,
    function(){
     /* Sleep entry normally force-rebuilds; Continue must resume instead. */
     if(sleepEntry&&window.BF_RR_API)window.BF_RR_API.start(false);
     else clickBypass(queueEntry)},
    function(){qi.startOver();clickBypass(queueEntry)});
   return}
  return}

 /* Main-site Tests tab gaps (onclick entries outside the panel) */
 var tel=t.closest('[onclick]');
 if(!tel||tel.closest('.bf28'))return;
 var oc=tel.getAttribute('onclick')||'',S=window.STATE;if(!S)return;
 var m,info=null,proceed=null;
 if((m=oc.match(/stepChapter\((-?\d+)\)/))){
  if(S.deskView!=='subject'||S.workspaceTab!=='tests')return;
  var target=S.currentChapterIndex+(+m[1]);
  var num1=chapterNum(S.currentSubjectId,target);
  if(!num1)return;
  info=testsInfoFor(S.currentSubjectId,num1);
  proceed=(function(delta){return function(){window.stepChapter(delta)}})(+m[1]);
 }else if((m=oc.match(/bfIaChapter\('([a-z]+)',\s*(\d+),\s*'tests'\)/))){
  var num2=chapterNum(m[1],+m[2]);if(!num2)return;
  if(S.deskView==='subject'&&S.currentSubjectId===m[1]
     &&S.currentChapterIndex===+m[2]&&S.workspaceTab==='tests')return;
  info=(S.testMode==='mistakes')?mistakesInfo(m[1],num2)
   :lectureInfo(m[1],num2,S.testSet||1);
  proceed=(function(a,b){return function(){window.bfIaChapter(a,b,'tests')}})(m[1],+m[2]);
 }else if(/setTestMode\('mistakes'\)/.test(oc)){
  if(S.testMode==='mistakes')return;
  var num3=chapterNum(S.currentSubjectId,S.currentChapterIndex);if(!num3)return;
  info=mistakesInfo(S.currentSubjectId,num3);
  proceed=function(){window.setTestMode('mistakes')};
 }else if(S.testMode==='mistakes'&&/switchWorkspaceTab\('tests'\)/.test(oc)){
  if(S.workspaceTab==='tests'&&S.deskView==='subject')return;
  var num4=chapterNum(S.currentSubjectId,S.currentChapterIndex);if(!num4)return;
  info=mistakesInfo(S.currentSubjectId,num4);
  proceed=function(){window.switchWorkspaceTab('tests')};
 }else if(S.testMode==='mistakes'&&(m=oc.match(/setTestSet\((\d+)\)/))){
  if(S.workspaceTab==='tests'&&S.testSet===+m[1])return;
  var num5=chapterNum(S.currentSubjectId,S.currentChapterIndex);if(!num5)return;
  info=mistakesInfo(S.currentSubjectId,num5);
  proceed=(function(n){return function(){window.setTestSet(n)}})(+m[1]);
 }else if(S.testMode==='mistakes'
     &&(m=oc.match(/openSubject\('([a-z]+)',\s*(\d+),\s*'tests'\)/))){
  var num6=chapterNum(m[1],+m[2]);if(!num6)return;
  if(S.deskView==='subject'&&S.currentSubjectId===m[1]
     &&S.currentChapterIndex===+m[2]&&S.workspaceTab==='tests')return;
  info=mistakesInfo(m[1],num6);
  proceed=(function(a,b){return function(){window.openSubject(a,b,'tests')}})(m[1],+m[2]);
 }else return;
 if(!info||!proceed)return;
 stop();
 promptResume(info,proceed,function(){info.startOver();proceed()});
},true);
})();

/* ===== BarForge Concept Mastery — gap-fill only (website, 2026-12-29) =====
   Audit vs Gio's concept-mastery list: gist/why/elements/trigger/non-example/
   flip/confusable/contrast/flowchart/timeline/diagram/blank-outline/teach-back/
   cloze/mnemonic/Remember-It/palace/chunk-ladders/worked/completion/independent/
   feedback/controlling/distractor/root-cause/mistake->flashcard-outline-
   blackletter/spaced/interleave/blocked/adaptive/prereq/mastery/weakness/
   confident-wrong/calibration/forgetting/due/gain/mastered-suppression/delayed-
   timed transfer/checklist/exception/burden/remedy/defense/NY-fed/quicktips/
   one-screen/audio/voice/listen/search/today/15-5/evening-sleep/continue-
   startover/mistakes-only/no-repeat/simulator/integrated/performance/grader-
   missing-model/IRAC/short-medium/research/drafting/counseling/readiness/
   forecasts/combined-cards/offline/export/natural-voice/zero-decision are
   already live (Study System + Retrieval-Repair + NextGen + voice layers).
   Genuine partial gaps filled here, ONE combined card in Learn > More, modes
   inside: (1) subject x lecture mastery heatmap (only misses-per-day existed),
   (2) speed targets per format + personal pace timer (only ~100s MC existed),
   (3) notebook search (global search covered tips/lectures/podcasts, not the
   mistake notebook), (4) rule/statute anchors always number + NAME (anchor
   lines showed bare numbers). Read-only over progress/notebook; own key
   bf-cm-v1 for pace log only. Essentials/progress/resume untouched. */
(function(){
var d=document;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
var NAMES={
'Rule 4':'Summons / service of process','Rule 8':'General rules of pleading',
'Rule 11':'Signing pleadings — sanctions','Rule 12':'Defenses and objections (motion to dismiss)',
'Rule 13':'Counterclaim and crossclaim','Rule 14':'Third-party practice (impleader)',
'Rule 15':'Amended and supplemental pleadings','Rule 19':'Required joinder of parties',
'Rule 20':'Permissive joinder of parties','Rule 23':'Class actions',
'Rule 26':'Duty to disclose — discovery scope','Rule 33':'Interrogatories',
'Rule 34':'Production of documents / ESI','Rule 36':'Requests for admission',
'Rule 37':'Failure to make disclosures — discovery sanctions','Rule 41':'Dismissal of actions',
'Rule 54':'Judgment and costs','Rule 56':'Summary judgment','Rule 59':'New trial',
'Rule 60':'Relief from a judgment or order','Rule 65':'Injunctions and restraining orders',
'FRE 401':'Test for relevant evidence','FRE 402':'General admissibility of relevant evidence',
'FRE 403':'Excluding relevant evidence — prejudice balancing','FRE 404':'Character evidence',
'FRE 406':'Habit / routine practice','FRE 407':'Subsequent remedial measures',
'FRE 408':'Compromise offers and negotiations','FRE 409':'Offers to pay medical expenses',
'FRE 410':'Pleas and plea discussions','FRE 411':'Liability insurance',
'FRE 602':'Personal knowledge (need for)','FRE 607':'Who may impeach a witness',
'FRE 608':'Witness character for truthfulness','FRE 609':'Impeachment by criminal conviction',
'FRE 613':'Witness prior statements','FRE 701':'Opinion testimony by lay witnesses',
'FRE 702':'Testimony by expert witnesses','FRE 703':'Bases of an expert opinion',
'FRE 801':'Hearsay definitions and exclusions','FRE 802':'The rule against hearsay',
'FRE 803':'Hearsay exceptions — availability immaterial',
'FRE 804':'Hearsay exceptions — declarant unavailable',
'FRE 901':'Authenticating or identifying evidence','FRE 1002':'Best evidence — requirement of the original',
'UCC 2-207':'Battle of the forms','UCC 2-314':'Implied warranty of merchantability',
'UCC 2-601':'Buyer rights on nonconforming goods (perfect tender)',
'RPL 235-b':'Warranty of habitability (NY)','DRL 236':'Equitable distribution (NY)',
'BCL 717':'Director duty of care (NY)','BCL 720':'Action against directors/officers (NY)',
'§ 1331':'Federal-question jurisdiction','§ 1332':'Diversity jurisdiction',
'§ 1367':'Supplemental jurisdiction','§ 1441':'Removal of civil actions',
'§ 1983':'Civil action for deprivation of rights'};
function nameOf(ref){var r=String(ref).replace(/\s+/g,' ').replace('§','§ ').trim();
 if(NAMES[r])return NAMES[r];
 var base=r.replace(/\([a-z0-9]+\)$/,'').trim();if(NAMES[base])return NAMES[base];
 if(/^CPLR/.test(r))return 'NY Civil Practice Law and Rules';
 if(/^UCC/.test(r))return 'Uniform Commercial Code';
 if(/^FRE/.test(r))return 'Federal Rules of Evidence';
 if(/^Rule/.test(r))return 'Federal Rules of Civil Procedure';
 if(/^RPL/.test(r))return 'NY Real Property Law';
 if(/^DRL/.test(r))return 'NY Domestic Relations Law';
 if(/^BCL/.test(r))return 'NY Business Corporation Law';
 return 'name in the chunk text'}
function withName(ref){return ref+' — '+nameOf(ref)}

var css='.bf-cm .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}'
+'.bf-cm input[type=search]{width:100%;box-sizing:border-box;min-height:48px;font-size:16px;border-radius:10px;padding:10px;border:2px solid #c9a227;background:#fff;color:#0a1e3f;margin:4px 0}'
+'.bf-cm .fb{background:#ffffff14;border:1px solid #c9a22766;border-radius:14px;padding:14px;margin:12px 0;line-height:1.6}'
+'.bf-cm table{width:100%;border-collapse:collapse;margin:8px 0}.bf-cm td,.bf-cm th{border:1px solid #c9a22766;padding:8px;text-align:left;vertical-align:top}'
+'.bf-cm .heat{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 10px}'
+'.bf-cm .cell{min-width:44px;min-height:44px;border-radius:8px;border:1px solid #c9a22766;color:#0a1e3f;font-weight:700;padding:2px}'
+'.bf-cm .c0{background:#e8e4d8}.bf-cm .c1{background:#f3b8b8}.bf-cm .c2{background:#f6d38a}'
+'.bf-cm .c3{background:#bfe3b4}.bf-cm .c4{background:#5da85d;color:#fff}.bf-cm .cp{background:#efe9d6}'
+'.bf-cm [aria-pressed="true"]{background:#c9a227;color:#0a1e3f}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

/* ---- mode 1: mastery heatmap (read-only over lecture progress) ---- */
function heatHtml(){
 var lp=window.BF_LECTURE_PARTNERS,prog=ls('bf-lecture-progress-v1')||{},weak=[];
 if(!lp)return '<p>Lecture data still loading — reopen in a moment.</p>';
 var html='<p>One cell per lecture. Colour = score once at least 5 answered; '
  +'pale = started, grey = untouched. Tap a cell to open that lecture '
  +'(the lecture picker shows Continue where you left off).</p>'
  +'<p><span class="cell c1" style="display:inline-block">&lt;50%</span> '
  +'<span class="cell c2" style="display:inline-block">50–69%</span> '
  +'<span class="cell c3" style="display:inline-block">70–89%</span> '
  +'<span class="cell c4" style="display:inline-block">90%+</span> '
  +'<span class="cell cp" style="display:inline-block">started</span> '
  +'<span class="cell c0" style="display:inline-block">new</span></p>';
 ORDER.forEach(function(k){var v=lp.subjects[k];if(!v)return;
  html+='<h3>'+esc(v.name)+'</h3><div class="heat">';
  v.chapters.forEach(function(c){var a=(prog[k+':'+c.num]||{}).answers||{};
   var qs=Object.keys(a),n=qs.length,sc=qs.reduce(function(x,q){return x+a[q]},0);
   var pct=n?Math.round(100*sc/n):null,cls='c0';
   if(n&&n<5)cls='cp';else if(pct!=null)cls=pct<50?'c1':pct<70?'c2':pct<90?'c3':'c4';
   if(n>=5&&pct<70)weak.push({k:k,num:c.num,topic:c.topic,pct:pct,name:v.name});
   html+='<button class="cell '+cls+'" data-cm-lec="'+k+':'+c.num+'" '
    +'title="'+esc(v.name+' Lecture '+c.num+' — '+c.topic+(pct==null?'':' · '+pct+'% of '+n))+'">'
    +c.num+(pct!=null&&n>=5?'<br>'+pct+'%':'')+'</button>'});
  html+='</div>'});
 weak.sort(function(a,b){return a.pct-b.pct});
 html+='<div class="fb"><h3>Repair first (weakest lectures)</h3>'
  +(weak.length?weak.slice(0,3).map(function(w){return '<p>• '+esc(w.name)
    +' Lecture '+w.num+' — '+esc(w.topic)+' ('+w.pct+'%)</p>'}).join('')
   :'<p>No lecture under 70% with 5+ answers yet. The daily queue still '
    +'ranks by gain/minute — this map is the picture, the queue is the plan.</p>')
  +'</div>';
 return html}

/* ---- mode 2: speed targets per format + personal pace ---- */
function speedHtml(){
 var pace=ls('bf-cm-v1')||{},rd=null;
 try{if(window.BF_NG&&window.BF_NG.readiness)rd=window.BF_NG.readiness()}catch(e){}
 var rows=[['MC (select two)','~100 sec / question','Read the call of the question first; if stuck past 2 min, mark confidence Guess and move — one question never eats two.'],
  ['Issue-spotting speed','5 min · list only','One line per issue, no analysis. Breadth beats depth here.'],
  ['Short answer','6 min · 60–140 words','Rule → controlling fact → conclusion. Three to five sentences.'],
  ['Medium answer','15 min · 220–420 words','Issue list first minute, then IRAC per issue, NY flag last.'],
  ['IRAC builder','15 min · 200–420 words','Separate IRAC per issue; conclusion per issue, not one global ending.'],
  ['Research / drafting / counseling','12–15 min','Plan or clauses first, prose second. Checklists in Skills drills.'],
  ['Performance task','30 min memo · 60 min full','Rule and math before application; leave 5 min to re-read the task.'],
  ['Integrated set','24 min','MC and writing slices share one scenario — facts you already read are free.']];
 return '<p>Targets are BarForge study guidance (heuristics), not official '
  +'timing. Speed comes from trigger recognition, not faster reading.</p>'
  +(rd&&rd.avgSec?'<div class="fb"><b>Your MC pace so far:</b> ~'
    +Math.round(rd.avgSec)+' sec/question (target ~100).</div>':'')
  +'<table><tr><th>Format</th><th>Target</th><th>How</th></tr>'
  +rows.map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])
    +'</td><td>'+esc(r[2])+'</td></tr>'}).join('')+'</table>'
  +'<div class="fb"><h3>Pace timer</h3><p>Pick a format in Practice/Exam, '
  +'run this beside it, stop when done — last pace is remembered here.</p>'
  +'<div class="row"><button id="bf-cm-tstart">▶ Start timer</button>'
  +'<button id="bf-cm-tstop">⏹ Stop + save</button>'
  +'<span id="bf-cm-tout">'+(pace.lastPace?'Last saved pace: '
    +esc(pace.lastPace):'No pace saved yet.')+'</span></div></div>'}

/* ---- mode 3: notebook search (global search never covered it) ---- */
function notebookHtml(q){
 var rr=ls('bf-rr-v1')||{},nb=rr.notebook||{},keys=Object.keys(nb);
 if(!keys.length)return '<p>No notebook entries yet. Every missed question '
  +'auto-saves here as flashcard + outline node + black-letter sentence — '
  +'run today’s queue and this fills itself.</p>';
 q=(q||'').toLowerCase().trim();
 var hits=keys.map(function(k){return nb[k]}).filter(function(e){
  if(!q)return true;
  var hay=[e.topic,e.blackLetter,e.trap,(e.flashcard||{}).front,
   (e.flashcard||{}).back,(e.outline||[]).join(' ')].join(' ').toLowerCase();
  return hay.indexOf(q)>=0});
 return '<p>'+hits.length+' of '+keys.length+' notebook entries'
  +(q?' match “'+esc(q)+'”':'')+'.</p>'
  +hits.slice(0,30).map(function(e){return '<div class="fb"><b>'
   +esc(e.topic||'Doctrine')+'</b>'
   +(e.blackLetter?'<p>Black-letter: '+esc(e.blackLetter)+'</p>':'')
   +(e.trap?'<p>Trap: '+esc(e.trap)+'</p>':'')
   +((e.outline&&e.outline.length)?'<p>Outline: '
     +esc(e.outline.join(' → '))+'</p>':'')+'</div>'}).join('')
  +(hits.length>30?'<p>Showing first 30 — narrow the search.</p>':'')}

/* ---- mode 4: anchors, always number + name ---- */
function anchorsHtml(q){
 var qt=window.BF_QUICKTIPS||{},seen={},rows=[];
 ORDER.forEach(function(k){var s=qt[k];if(!s)return;
  var text=s.chunks.concat(s.flows).map(function(c){
   return c[0]+' '+c[1].join(' ')}).join(' ')+' '+(s.ny||'');
  var refs=text.match(/(Rule \d+(?:\([a-z0-9]+\))?|FRE \d+(?:\(\d+\))?|CPLR \d+|UCC [0-9]+-[0-9]+|RPL [0-9]+(?:-[a-z])?|DRL \d+|BCL \d+|§ ?\d+[a-z]?(?:\([a-z]\))?)/g)||[];
  refs.forEach(function(r){var key=r.replace(/\s+/g,' ');
   if(!seen[key]){seen[key]=1;rows.push({ref:key,subj:s.name})}})});
 q=(q||'').toLowerCase().trim();
 var hits=rows.filter(function(r){return !q
  ||(r.ref+' '+nameOf(r.ref)+' '+r.subj).toLowerCase().indexOf(q)>=0});
 hits.sort(function(a,b){return a.ref<b.ref?-1:1});
 return '<p>Every rule/statute anchor found in Quick Tips, number always '
  +'with its name. '+hits.length+' anchors.</p>'
  +hits.slice(0,60).map(function(r){return '<p>⚓ <b>'+esc(withName(r.ref))
   +'</b> · '+esc(r.subj)+'</p>'}).join('')
  +(hits.length>60?'<p>Showing first 60 — search to narrow.</p>':'')}

function conceptView(mode){
 var m=main();if(!m)return;mode=mode||'heat';
 var tabs=[['heat','🗺 Mastery heatmap'],['speed','⏱ Speed targets'],
  ['notebook','📓 Notebook search'],['anchors','⚓ Anchors: number + name']];
 m.innerHTML='<div class="bf-cm"><div class="row">'
  +'<button data-cm-home="1">← Learn</button>'
  +'<span class="pill">🎯 Concept mastery</span></div>'
  +'<p>Only the gaps: everything else already lives in Today / Learn / '
  +'Practice / Repair / Exam / Progress. Pick a mode.</p>'
  +'<div class="row">'+tabs.map(function(t){return '<button data-cm-mode="'
   +t[0]+'" aria-pressed="'+(mode===t[0])+'">'+t[1]+'</button>'}).join('')
  +'</div>'
  +((mode==='notebook'||mode==='anchors')
    ?'<input type="search" id="bf-cm-q" placeholder="Search…" aria-label="Search">':'')
  +'<div id="bf-cm-body"></div></div>';
 var body=m.querySelector('#bf-cm-body');
 function render(q){body.innerHTML=mode==='heat'?heatHtml()
   :mode==='speed'?speedHtml():mode==='notebook'?notebookHtml(q)
   :anchorsHtml(q);wireBody()}
 function wireBody(){
  body.querySelectorAll('[data-cm-lec]').forEach(function(b){
   b.onclick=function(){var p=b.dataset.cmLec.split(':');
    if(window.BF28LectureQuiz)window.BF28LectureQuiz(p[0],+p[1])}});
  var ts=body.querySelector('#bf-cm-tstart'),tp=body.querySelector('#bf-cm-tstop');
  if(ts&&tp){var t0=null;
   ts.onclick=function(){t0=Date.now();
    body.querySelector('#bf-cm-tout').textContent='Timing…'};
   tp.onclick=function(){if(!t0)return;
    var sec=Math.round((Date.now()-t0)/1000);
    var label=Math.floor(sec/60)+'m '+('0'+sec%60).slice(-2)+'s';
    var s=ls('bf-cm-v1')||{};s.lastPace=label+' ('+new Date().toLocaleDateString()+')';
    ls('bf-cm-v1',s);t0=null;
    body.querySelector('#bf-cm-tout').textContent='Saved pace: '+s.lastPace}}}
 render('');
 var inp=m.querySelector('#bf-cm-q');
 if(inp)inp.addEventListener('input',function(){render(inp.value)});
 m.querySelectorAll('[data-cm-mode]').forEach(function(b){
  b.onclick=function(){conceptView(b.dataset.cmMode)}});
 m.querySelector('[data-cm-home]').onclick=function(){
  if(window.BF_NG)window.BF_NG.groupView('learn')};
 var p=d.querySelector('.bf28');if(p)p.scrollTop=0}
window.BF_CONCEPT_MASTERY={open:conceptView};

/* ---- one combined card, Learn > More only (few choices, more hiding) ---- */
function injectCard(){
 var m=main();if(!m)return;
 var pill=m.querySelector('.bf-ng .pill');
 if(!pill||pill.textContent.indexOf('Learn')<0)return;
 var more=m.querySelector('details.bf-ng-more .bf-ng-grid');
 if(!more||more.querySelector('[data-cm-card]'))return;
 var b=d.createElement('button');b.className='bf-ng-card';
 b.setAttribute('data-cm-card','1');
 b.innerHTML='<b>🎯 Concept mastery</b><span>Heatmap · speed targets · '
  +'notebook search · anchors with names</span>';
 b.onclick=function(){conceptView('heat')};
 more.appendChild(b)}

/* ---- anchor lines anywhere: bare number -> number + name ---- */
function fixAnchors(){
 var m=main();if(!m)return;
 m.querySelectorAll('p').forEach(function(p){
  if(p.dataset.cmFixed)return;
  var t=p.textContent;
  if(t.indexOf('anchor:')<0)return;
  var ref=t.split('anchor:')[1].trim();
  if(!/^(Rule|FRE|CPLR|UCC|RPL|DRL|BCL|§)/.test(ref))return;
  if(ref.indexOf('—')>=0){p.dataset.cmFixed='1';return}
  p.textContent=t.replace(ref,withName(ref));p.dataset.cmFixed='1'})}

var timer=null;
new MutationObserver(function(){
 if(timer)return;
 timer=setTimeout(function(){timer=null;injectCard();fixAnchors()},150);
}).observe(d.documentElement,{childList:true,subtree:true});
})();

/* ===== BarForge Proof-1000 — 8-build packaging, WEBSITE ONLY (2026-12-29) =====
   Real gaps from concept-mastery-1000 audit, ONE appended layer, zero new
   primary cards/tabs/lists: entry inside the existing Concept mastery view
   + one plain button in Exam > More. Builds: (1) exposure ledger / protected
   unseen reserve / variant-family exclusion / fingerprints, (2) delayed
   gates 1/3/7/14/30/60 with mastery reopen + evidence, (3) timed pace bands,
   flag/return, answer-change + confident-wrong analytics, (4) per-concept
   why/diagram/faded/anchor/trap/NY from existing Quick Tips + notebook data
   (BarForge-created, labelled), (5) item-quality tell/explanation audit
   flags (no bank rewrite), (6) all-format proof integrated/short/medium/
   essay/performance/oral, (7) export/import MERGE + offline status,
   (8) visible-choice governance audit. Own key bf-proof-v1 only; progress,
   resume Continue/Start Over and Mistakes-Only untouched. Cross-surface
   exposure safety is ONLY via export/import merge — no live sync exists,
   and the reserve is enforced inside proof sets (existing daily queues are
   not rewritten by this layer; breaches are counted and shown). Heuristics
   and created prompts are labelled; nothing here is official or a pass
   prediction. */
(function(){
if(window.__bfProof1000)return;window.__bfProof1000=true;
var d=document,DAY=86400000,GATES=[1,3,7,14,30,60];
var ORDER=['civpro','contracts','torts','busassoc','crim','evidence','conlaw','property','family'];
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');
 localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function main(){var p=d.querySelector('.bf28');return p?p.querySelector('#bf28main'):null}
function subjName(k){var lp=window.BF_LECTURE_PARTNERS;
 return (lp&&lp.subjects[k]&&lp.subjects[k].name)||k}
function hash(s){var h=2166136261;s=String(s);
 for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function fp(stem){var n=String(stem||'').toLowerCase().replace(/\d+/g,'#')
 .replace(/[^a-z# ]+/g,' ').replace(/\s+/g,' ').trim();
 return hash(n).toString(16)}
function reserveQid(qid){return hash('reserve:'+qid)%10===0} /* ~10% protected */
function store(){var s=ls('bf-proof-v1');
 if(!s||s.v!==1)s={v:1,ledger:{},gates:{},timed:[],formats:{},quality:null,gov:{}};
 return s}
function save(s){ls('bf-proof-v1',s)}
function fmtDate(t){return t?new Date(t).toLocaleDateString():'—'}

/* ---- Build 1: exposure ledger sync from existing progress (read-only) ---- */
function syncLedger(s){
 var prog=ls('bf-lecture-progress-v1')||{},added=0;
 Object.keys(prog).forEach(function(key){
  var p=key.split(':'),ans=(prog[key]&&prog[key].answers)||{};
  Object.keys(ans).forEach(function(qn){
   var qid=p[0]+':'+p[1]+':'+qn;
   if(!s.ledger[qid]){s.ledger[qid]={first:null,seenAt:Date.now(),
    src:'progress-import',format:'mc',outcome:ans[qn]?1:0,
    pool:reserveQid(qid)?'reserve':'practice'};added++}})});
 var rr=ls('bf-rr-v1')||{};
 Object.keys(rr.items||{}).forEach(function(ck){
  var it=rr.items[ck],parts=ck.split(':');
  (it.seen||[]).forEach(function(qn){
   var qid=parts[0]+':'+parts[1]+':'+qn;
   if(!s.ledger[qid]){s.ledger[qid]={first:null,seenAt:Date.now(),
    src:'queue-import',format:'mc',outcome:null,
    fam:ck,pool:reserveQid(qid)?'reserve':'practice'};added++}
   else if(!s.ledger[qid].fam)s.ledger[qid].fam=ck})});
 return added}
function ledgerStats(s){
 var ids=Object.keys(s.ledger),res=0,fams={},cw=0;
 ids.forEach(function(id){var e=s.ledger[id];
  if(e.pool==='reserve')res++;
  if(e.fam)fams[e.fam]=1;
  if(e.conf==='sure'&&e.outcome===0)cw++});
 return {exposed:ids.length,reserveBreached:res,families:Object.keys(fams).length,
  confidentWrong:cw}}

/* ---- Build 2: delayed gates ---- */
function gateFor(s,ck){if(!s.gates[ck])s.gates[ck]={stage:0,passed:[],
 evidence:[],formats:{},timedOk:false,reopened:false,nextDue:null};
 return s.gates[ck]}
function gateCredit(s,ck,format,ok,timed){
 var g=gateFor(s,ck),now=Date.now();
 g.evidence.push({t:now,format:format,ok:!!ok,timed:!!timed});
 if(g.evidence.length>60)g.evidence=g.evidence.slice(-60);
 if(ok){g.formats[format]=(g.formats[format]||0)+1;
  if(timed)g.timedOk=true;
  var need=GATES[Math.min(g.stage,GATES.length-1)];
  var lastPass=g.passed.length?g.passed[g.passed.length-1].t:null;
  var since=lastPass||g.baseline||null;
  /* first success only starts the clock; a gate passes on a success at or
     after its delay since baseline/last pass — same-day repeats never
     advance, and the 1-day gate cannot pass on day zero */
  if(!since){g.baseline=now;g.nextDue=now+GATES[0]*DAY}
  else if(now-since>=need*DAY-3600000){
   g.passed.push({gate:need,t:now,format:format});
   g.stage=Math.min(g.stage+1,GATES.length);
   g.reopened=false;
   g.nextDue=g.stage<GATES.length?now+GATES[g.stage]*DAY:null}}
 else{ /* delayed lapse reopens mastery, back to the 1-day gate */
  if(g.stage>0||g.passed.length||g.baseline)g.reopened=true;
  g.stage=0;g.passed=[];g.baseline=null;g.nextDue=now+DAY}
 return g}
function gateStatus(g){
 var fmts=Object.keys(g.formats||{}).length;
 if(g.stage>=GATES.length&&fmts>=2&&g.timedOk)return 'MASTERED (delayed+unseen+timed+multi-format)';
 if(g.reopened)return 'REOPENED — repair, then re-prove';
 if(!g.evidence.length)return 'no proof evidence yet';
 return 'gate '+g.stage+'/'+GATES.length+' · '+fmts+' format(s)'
  +(g.timedOk?' · timed ✓':' · timed ✗')}

/* ---- shared proof runner state ---- */
var run=null;
function loadBank(k,cb){
 if(window.BF28LoadLectureMC)window.BF28LoadLectureMC(k,function(){
  cb((window.BF_LECTURE_MC||{})[k]||{})});
 else cb({})}
function pickProof(k,s,n,cb){
 loadBank(k,function(bank){
  var prog=ls('bf-lecture-progress-v1')||{};
  var exposedFam={};
  Object.keys(s.ledger).forEach(function(id){
   if(s.ledger[id].fam)exposedFam[s.ledger[id].fam]=1});
  var reserve=[],unseen=[],seenFp={};
  Object.keys(s.ledger).forEach(function(id){
   if(s.ledger[id].fp)seenFp[s.ledger[id].fp]=1});
  Object.keys(bank).forEach(function(num){
   var ans=(prog[k+':'+num]||{}).answers||{};
   (bank[num]||[]).forEach(function(q,i){
    var qn=i+1,qid=k+':'+num+':'+qn,fam=k+':'+num+':'+q[4];
    if(ans[qn]!==undefined||s.ledger[qid])return;
    if(exposedFam[fam])return;              /* variant-family exclusion */
    var f=fp(q[0]);if(seenFp[f])return;     /* fingerprint exclusion */
    var item={qid:qid,k:k,num:+num,qn:qn,q:q,fam:fam,fp:f,
     pool:reserveQid(qid)?'reserve':'unseen'};
    (item.pool==='reserve'?reserve:unseen).push(item)})});
  function shuffle(a){for(var i=a.length-1;i>0;i--){
   var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  shuffle(reserve);shuffle(unseen);
  var picked=reserve.slice(0,n),usedFallback=false;
  if(picked.length<n){usedFallback=true;
   picked=picked.concat(unseen.slice(0,n-picked.length))}
  cb({items:picked,reserveLeft:reserve.length,unseenLeft:unseen.length,
   fallback:usedFallback})})}

var css='.bf-pf .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}'
+'.bf-pf .fb{background:#ffffff14;border:1px solid #c9a22766;border-radius:14px;padding:14px;margin:12px 0;line-height:1.6}'
+'.bf-pf table{width:100%;border-collapse:collapse;margin:8px 0}.bf-pf td,.bf-pf th{border:1px solid #c9a22766;padding:8px;text-align:left;vertical-align:top}'
+'.bf-pf textarea,.bf-pf select{width:100%;box-sizing:border-box;font-size:16px;border-radius:10px;padding:10px;border:2px solid #c9a227;background:#fff;color:#0a1e3f;margin:4px 0}'
+'.bf-pf textarea{min-height:130px}.bf-pf select{min-height:48px}'
+'.bf-pf [aria-pressed="true"]{background:#c9a227;color:#0a1e3f}'
+'.bf-pf .opt{display:block;width:100%;text-align:left;margin:6px 0}'
+'.bf-pf .warn{color:#ffd95e;font-weight:700}';
var stEl=d.createElement('style');stEl.textContent=css;d.head.appendChild(stEl);

function head(title,sub){
 return '<div class="bf-pf"><div class="row">'
 +'<button data-pf-back="1">← Learn</button>'
 +'<span class="pill">🛡 Proof — delayed · unseen · timed</span></div>'
 +'<h2>'+esc(title)+'</h2><p>'+sub+'</p>'
 +'<div class="row">'+[['set','🎯 Unseen proof set'],['gates','📅 Delayed gates'],
  ['timed','⏱ Timed calibration'],['depth','🧠 Concept depth'],
  ['quality','🔎 Item quality'],['formats','✍️ All-format proof'],
  ['reliability','💾 Export / offline'],['gov','🧭 Choice audit']]
  .map(function(t){return '<button data-pf-mode="'+t[0]+'">'+t[1]+'</button>'})
  .join('')+'</div><div id="bf-pf-body"></div></div>'}
function wireHead(m,mode){
 m.querySelector('[data-pf-back]').onclick=function(){
  if(window.BF_NG)window.BF_NG.groupView('learn')};
 m.querySelectorAll('[data-pf-mode]').forEach(function(b){
  b.setAttribute('aria-pressed',String(b.dataset.pfMode===mode));
  b.onclick=function(){proofView(b.dataset.pfMode)}})}
function subjSelect(id,cur){
 return '<select id="'+id+'" aria-label="Subject">'+ORDER.map(function(k){
  return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'
   +esc(subjName(k))+'</option>'}).join('')+'</select>'}

/* ---- Build 1+3: unseen proof set runner ---- */
function setView(body){
 var s=store();syncLedger(s);save(s);var stats=ledgerStats(s);
 body.innerHTML='<div class="fb"><b>Exposure ledger:</b> '+stats.exposed
  +' items exposed · '+stats.families+' variant families excluded · '
  +stats.reserveBreached+' reserve items already consumed outside proof sets'
  +(stats.reserveBreached?' <span class="warn">(reserve breach — daily queues '
   +'are not rewritten by this layer; proof sets below still draw only '
   +'unseen, family-clean items)</span>':'')
  +'<p>Protected reserve ≈10% of every lecture (deterministic hash), drawn '
  +'first. An item counts as unseen only if its stem fingerprint and its '
  +'whole doctrine-variant family are unexposed on this device. Cross-surface '
  +'(app ↔ website) protection works only through export/import merge below '
  +'— there is no live sync.</p></div>'
  +subjSelect('bf-pf-subj','civpro')
  +'<div class="row"><button id="bf-pf-start">▶ Start 10-question unseen proof set (timed, no feedback until the end)</button></div>'
  +'<div id="bf-pf-run"></div>';
 body.querySelector('#bf-pf-start').onclick=function(){
  var k=body.querySelector('#bf-pf-subj').value;
  var out=body.querySelector('#bf-pf-run');out.innerHTML='<p>Loading bank…</p>';
  var s2=store();syncLedger(s2);
  pickProof(k,s2,10,function(res){
   if(!res.items.length){out.innerHTML='<p class="warn">No unseen, '
    +'family-clean items left in '+esc(subjName(k))
    +' — reserve and unseen pool depleted for this subject. Pick another '
    +'subject; do not re-prove seen items as mastery.</p>';return}
   run={items:res.items,idx:0,sel:{},firstSel:{},conf:{},flag:{},
    changes:0,t0:Date.now(),perQ:{},qStart:Date.now(),done:false,
    reserveLeft:res.reserveLeft,fallback:res.fallback};
   save(s2);renderQ(out)})}}
function renderQ(out){
 var it=run.items[run.idx],q=it.q,sel=run.sel[it.qid]||[];
 var elapsed=Math.round((Date.now()-run.t0)/1000);
 var pace=elapsed/Math.max(1,Object.keys(run.sel).length);
 var band=pace<=80?'early':pace<=115?'on pace':'danger — flag and move';
 out.innerHTML='<div class="fb"><p><b>Question '+(run.idx+1)+' of '
  +run.items.length+'</b> · '+esc(subjName(it.k))+' Lecture '+it.num
  +' · '+esc(q[4])+' · pool: '+it.pool
  +(run.fallback?' · <span class="warn">reserve short — unseen fallback used</span>':'')
  +'<br>⏱ '+Math.floor(elapsed/60)+'m '+('0'+elapsed%60).slice(-2)
  +'s · pace ~'+Math.round(pace)+'s/q ('+band+'; target ~100s)'
  +' · flagged: '+Object.keys(run.flag).filter(function(x){return run.flag[x]}).length
  +'</p><p>'+esc(q[0])+'</p><p><i>Select two.</i></p>'
  +q[1].map(function(o,i){return '<button class="opt" data-pf-opt="'+i+'" '
   +'aria-pressed="'+(sel.indexOf(i)>=0)+'">'+'ABCDEF'[i]+'. '+esc(o)+'</button>'}).join('')
  +'<div class="row"><span>Confidence:</span>'
  +[['guess','Guessing'],['unsure','Unsure'],['sure','Sure']].map(function(c){
    return '<button data-pf-conf="'+c[0]+'" aria-pressed="'
     +String(run.conf[it.qid]===c[0])+'">'+c[1]+'</button>'}).join('')
  +'<button data-pf-flag="1" aria-pressed="'+String(!!run.flag[it.qid])+'">🚩 Flag / return later</button></div>'
  +'<div class="row"><button data-pf-prev="1"'+(run.idx?'':' disabled')+'>← Prev</button>'
  +'<button data-pf-next="1"'+(run.idx<run.items.length-1?'':' disabled')+'>Next →</button>'
  +'<button data-pf-submit="1">Submit set (feedback after)</button></div>'
  +'<p>'+run.items.map(function(x,i){return '<button data-pf-jump="'+i+'" '
   +'aria-pressed="'+String(i===run.idx)+'">'+(i+1)
   +(run.flag[x.qid]?'🚩':(run.sel[x.qid]&&run.sel[x.qid].length===2?'✓':''))+'</button>'}).join(' ')+'</p></div>';
 function stamp(){run.perQ[it.qid]=(run.perQ[it.qid]||0)
  +Math.round((Date.now()-run.qStart)/1000);run.qStart=Date.now()}
 out.querySelectorAll('[data-pf-opt]').forEach(function(b){
  b.onclick=function(){var i=+b.dataset.pfOpt,cur=(run.sel[it.qid]||[]).slice();
   if(!run.firstSel[it.qid]&&cur.length)run.firstSel[it.qid]=cur.slice();
   var at=cur.indexOf(i);
   if(at>=0)cur.splice(at,1);
   else{if(cur.length>=2)cur.shift();cur.push(i)}
   if(run.firstSel[it.qid]&&cur.join()!==run.firstSel[it.qid].join()
    &&run.sel[it.qid]&&cur.join()!==run.sel[it.qid].join())run.changes++;
   run.sel[it.qid]=cur;renderQ(out)}});
 out.querySelectorAll('[data-pf-conf]').forEach(function(b){
  b.onclick=function(){run.conf[it.qid]=b.dataset.pfConf;renderQ(out)}});
 out.querySelector('[data-pf-flag]').onclick=function(){
  run.flag[it.qid]=!run.flag[it.qid];renderQ(out)};
 out.querySelectorAll('[data-pf-jump]').forEach(function(b){
  b.onclick=function(){stamp();run.idx=+b.dataset.pfJump;renderQ(out)}});
 var pv=out.querySelector('[data-pf-prev]'),nx=out.querySelector('[data-pf-next]');
 if(pv)pv.onclick=function(){stamp();run.idx--;renderQ(out)};
 if(nx)nx.onclick=function(){stamp();run.idx++;renderQ(out)};
 out.querySelector('[data-pf-submit]').onclick=function(){stamp();gradeSet(out)}}
function gradeSet(out){
 var s=store(),now=Date.now(),correct=0,rows=[];
 run.items.forEach(function(it){
  var q=it.q,sel=(run.sel[it.qid]||[]).slice().sort(),
   key=(q[2]||[]).slice().sort();
  var ok=sel.join()===key.join()&&sel.length===2;
  if(ok)correct++;
  var conf=run.conf[it.qid]||'unsure',sec=run.perQ[it.qid]||0;
  var first=(run.firstSel[it.qid]||sel).slice().sort();
  var changed=first.join()!==sel.join();
  s.ledger[it.qid]={first:now,seenAt:now,src:'proof-set',format:'mc',
   outcome:ok?1:0,conf:conf,sec:sec,fam:it.fam,fp:it.fp,pool:it.pool,
   flagged:!!run.flag[it.qid],changed:changed,
   changeHelped:changed?(ok&&first.join()!==key.join()):null};
  s.timed.push({t:now,format:'mc',sec:sec,ok:ok,conf:conf,
   flagged:!!run.flag[it.qid],changed:changed,
   changeHelped:s.ledger[it.qid].changeHelped,qid:it.qid});
  gateCredit(s,it.fam,'mc',ok,sec<=150);
  rows.push({it:it,ok:ok,sel:sel,key:key,conf:conf,sec:sec})});
 if(s.timed.length>2000)s.timed=s.timed.slice(-2000);
 save(s);
 var cw=rows.filter(function(r){return !r.ok&&r.conf==='sure'});
 out.innerHTML='<div class="fb"><h3>Proof result: '+correct+' / '
  +rows.length+' exact</h3><p>Recorded in the exposure ledger — these items '
  +'and their variant families can never count as unseen again. Answer '
  +'changes: '+run.changes+'. Confident-wrong: '+cw.length
  +(cw.length?' — those doctrines reopened their delayed gate and belong '
   +'in Repair first.':'')+'</p></div>'
  +rows.map(function(r,i){return '<div class="fb"><b>'+(i+1)+'. '
   +(r.ok?'✓':'✗')+' '+esc(r.it.q[4])+'</b> · '+r.sec+'s · confidence '
   +esc(r.conf)+'<p>'+esc(r.it.q[0])+'</p><p>Your picks: '
   +(r.sel.map(function(x){return 'ABCDEF'[x]}).join(', ')||'none')
   +' · Correct: '+r.key.map(function(x){return 'ABCDEF'[x]}).join(', ')
   +'</p><p>'+esc(r.it.q[3]||'')+'</p></div>'}).join('');
 run=null}

/* ---- Build 2 view ---- */
function gatesView(body){
 var s=store();syncLedger(s);
 var rr=ls('bf-rr-v1')||{},concepts={};
 Object.keys(rr.items||{}).forEach(function(ck){concepts[ck]=1});
 Object.keys(s.gates).forEach(function(ck){concepts[ck]=1});
 var keys=Object.keys(concepts),now=Date.now();
 var rows=keys.map(function(ck){var g=s.gates[ck]||{stage:0,passed:[],
   evidence:[],formats:{},timedOk:false};
  return {ck:ck,g:g,status:gateStatus(g)}});
 rows.sort(function(a,b){return (a.g.nextDue||9e15)-(b.g.nextDue||9e15)});
 var due=rows.filter(function(r){return r.g.nextDue&&r.g.nextDue<=now});
 var mastered=rows.filter(function(r){return r.status.indexOf('MASTERED')===0});
 var reopened=rows.filter(function(r){return r.g.reopened});
 save(s);
 body.innerHTML='<div class="fb"><p>Mastery is earned only by delayed '
  +'(1/3/7/14/30/60-day), unseen, timed success in at least two formats. '
  +'Same-day repeats never advance a gate. A delayed miss reopens mastery '
  +'and resets to the 1-day gate. Evidence counts are shown, not false '
  +'precision.</p><p><b>'+keys.length+'</b> concepts tracked · <b>'
  +mastered.length+'</b> mastered by this standard · <b>'+due.length
  +'</b> gates due now · <b>'+reopened.length+'</b> reopened.</p></div>'
  +(rows.length?'<table><tr><th>Concept</th><th>Status</th><th>Evidence</th><th>Next gate</th></tr>'
   +rows.slice(0,60).map(function(r){var p=r.ck.split(':');
     return '<tr><td>'+esc(subjName(p[0]))+' L'+esc(p[1])+' — '
      +esc(p.slice(2).join(':'))+'</td><td>'+esc(r.status)+'</td><td>'
      +(r.g.evidence||[]).length+' attempt(s), '+(r.g.passed||[]).length
      +' gate pass(es)</td><td>'+(r.g.nextDue?fmtDate(r.g.nextDue)
       +(r.g.nextDue<=now?' (due)':''):'—')+'</td></tr>'}).join('')
   +'</table>'+(rows.length>60?'<p>Showing 60 soonest-due of '+rows.length+'.</p>':'')
   :'<p>No concepts tracked yet — run an unseen proof set or today’s queue.</p>')}

/* ---- Build 3 view ---- */
function timedView(body){
 var s=store(),log=s.timed||[];
 var bands=[['MC select-two',100],['Integrated set',24*60],['Short answer',6*60],
  ['Medium / IRAC',15*60],['Essay',30*60],['Performance',60*60],['Oral teach-back',3*60]];
 function stats(fmt){var a=log.filter(function(x){return x.format===fmt});
  if(!a.length)return null;
  var ok=a.filter(function(x){return x.ok}).length;
  var sec=a.reduce(function(x,y){return x+(y.sec||0)},0)/a.length;
  return {n:a.length,pct:Math.round(100*ok/a.length),sec:Math.round(sec)}}
 var flagged=log.filter(function(x){return x.flagged});
 var changed=log.filter(function(x){return x.changed});
 var helped=changed.filter(function(x){return x.changeHelped}).length;
 var hurt=changed.filter(function(x){return x.changeHelped===false}).length;
 var cw=log.filter(function(x){return x.conf==='sure'&&!x.ok});
 var byConf={};['guess','unsure','sure'].forEach(function(c){
  var a=log.filter(function(x){return x.conf===c});
  byConf[c]=a.length?Math.round(100*a.filter(function(x){return x.ok}).length/a.length)+'% of '+a.length:'—'});
 var fast=log.filter(function(x){return x.format==='mc'&&x.sec<=80});
 var slow=log.filter(function(x){return x.format==='mc'&&x.sec>150});
 function acc(a){return a.length?Math.round(100*a.filter(function(x){return x.ok}).length/a.length)+'% of '+a.length:'—'}
 body.innerHTML='<div class="fb"><p>Pace bands are BarForge heuristics. '
  +'Early ≤80s · on pace 81–115s · danger &gt;115s per MC — flag, move, '
  +'return with fresh eyes.</p></div>'
  +'<table><tr><th>Format</th><th>Target</th><th>Your proof record</th></tr>'
  +bands.map(function(b){var key=b[0].indexOf('MC')===0?'mc'
    :b[0].toLowerCase().split(' ')[0];var st=stats(key);
    return '<tr><th>'+esc(b[0])+'</th><td>'+(b[1]>=120?Math.round(b[1]/60)+' min':b[1]+' sec')
     +'</td><td>'+(st?st.pct+'% · avg '+st.sec+'s · n='+st.n:'no proof attempts yet')
     +'</td></tr>'}).join('')+'</table>'
  +'<div class="fb"><h3>Calibration &amp; decisions (proof sets)</h3>'
  +'<p>Accuracy by confidence — Guessing: '+byConf.guess+' · Unsure: '
  +byConf.unsure+' · Sure: '+byConf.sure+'.</p>'
  +'<p>Confident-wrong: <b>'+cw.length+'</b> (highest-value repair). '
  +'Flagged items: '+flagged.length+' ('+acc(flagged)+' correct). '
  +'Answer changes: '+changed.length+' — helped '+helped+', hurt '+hurt+'.</p>'
  +'<p>MC accuracy fast (≤80s): '+acc(fast)+' · slow (&gt;150s): '+acc(slow)
  +' — the gap is your time-pressure breaking point.</p></div>'}

/* ---- Build 4: per-concept depth from existing data ---- */
function anchorName(ref){
 if(/^Rule/.test(ref))return 'Federal Rules of Civil Procedure';
 if(/^FRE/.test(ref))return 'Federal Rules of Evidence';
 if(/^CPLR/.test(ref))return 'NY Civil Practice Law and Rules';
 if(/^UCC/.test(ref))return 'Uniform Commercial Code';
 if(/^RPL/.test(ref))return 'NY Real Property Law';
 if(/^DRL/.test(ref))return 'NY Domestic Relations Law';
 if(/^BCL/.test(ref))return 'NY Business Corporation Law';
 if(/^§/.test(ref))return 'U.S. Code section';
 return 'named in the chunk text'}
function depthView(body){
 var cur='civpro';
 function render(){
  var qt=(window.BF_QUICKTIPS||{})[cur]||{chunks:[],flows:[],ny:''};
  var rr=ls('bf-rr-v1')||{},nb=rr.notebook||{};
  body.innerHTML='<p>Built from your existing Quick Tips chunks/flows and '
   +'mistake notebook — BarForge-created study scaffolding, not new '
   +'authored doctrine and not official.</p>'+subjSelect('bf-pf-dsubj',cur)
   +qt.chunks.map(function(c,ci){
     var flow=qt.flows[ci%Math.max(1,qt.flows.length)];
     var text=c[0]+' '+c[1].join(' ');
     var refs=text.match(/(Rule \d+(?:\([a-z0-9]+\))?|FRE \d+|CPLR \d+|UCC [0-9]+-[0-9]+|RPL [0-9]+(?:-[a-z])?|DRL \d+|BCL \d+|§ ?\d+[a-z]?)/g)||[];
     var trap=null;Object.keys(nb).forEach(function(id){var e=nb[id];
      if(!trap&&e.trap&&c[0].toLowerCase().indexOf(
       String(e.topic||'').toLowerCase().split(' ')[0])>=0)trap=e.trap});
     var faded=c[1][0]?c[1][0].replace(/\b\d[\d,]*\b/g,'____')
      .replace(/\b(must|never|always|only|not)\b/gi,'____'):'';
     return '<div class="fb"><h3>'+esc(c[0])+'</h3>'
      +'<p><b>Why / rule:</b> '+esc(c[1].join(' · '))+'</p>'
      +(flow?'<p><b>Diagram ('+esc(flow[0])+'):</b><br>'
       +flow[1].map(esc).join('<br>↓<br>')+'</p>':'')
      +(faded?'<p><b>Faded example — fill the blanks from memory:</b> '
       +esc(faded)+' <button data-pf-reveal="'+ci+'">Reveal</button> '
       +'<span id="bf-pf-fade-'+ci+'" hidden>'+esc(c[1][0])+'</span></p>':'')
      +(refs.length?'<p><b>Anchors:</b> '+refs.slice(0,6).map(function(r){
        return esc(r+' — '+anchorName(r))}).join(' · ')+'</p>':'')
      +'<p><b>Trap:</b> '+esc(trap||'The tempting wrong answer flips one '
       +'element or applies the rule where an exception controls — name the '
       +'controlling fact before choosing. (BarForge-created prompt)')+'</p>'
      +(qt.ny?'<p><b>NY note:</b> '+esc(qt.ny)+'</p>':'')+'</div>'}).join('');
  body.querySelector('#bf-pf-dsubj').onchange=function(e){
   cur=e.target.value;render()};
  body.querySelectorAll('[data-pf-reveal]').forEach(function(b){
   b.onclick=function(){var el=body.querySelector('#bf-pf-fade-'
    +b.dataset.pfReveal);if(el)el.hidden=false}})}
 render()}

/* ---- Build 5: item-quality audit flags (no bank rewrite) ---- */
function qualityView(body){
 var s=store();
 body.innerHTML='<p>Audits one subject bank for tells and weak explanations. '
  +'Flags only — the bank is never rewritten here, and flagged items still '
  +'count as exposed once seen. No independent legal review has validated '
  +'the full banks.</p>'+subjSelect('bf-pf-qsubj','civpro')
  +'<div class="row"><button id="bf-pf-qaudit">🔎 Audit this subject</button></div>'
  +'<div id="bf-pf-qout">'+(s.quality?qualityHtml(s.quality):'')+'</div>';
 body.querySelector('#bf-pf-qaudit').onclick=function(){
  var k=body.querySelector('#bf-pf-qsubj').value;
  var out=body.querySelector('#bf-pf-qout');out.innerHTML='<p>Loading + auditing…</p>';
  loadBank(k,function(bank){
   var n=0,longest=0,absol=0,shortExp=0,dup=0,pos=[0,0,0,0,0,0],fps={},flags=[];
   Object.keys(bank).forEach(function(num){
    (bank[num]||[]).forEach(function(q,i){
     n++;var qid=k+':'+num+':'+(i+1),issues=[];
     var opts=q[1]||[],key=q[2]||[];
     key.forEach(function(x){if(pos[x]!=null)pos[x]++});
     var cl=key.reduce(function(a,x){return a+String(opts[x]||'').length},0)
      /Math.max(1,key.length);
     var wl=opts.filter(function(_,x){return key.indexOf(x)<0})
      .reduce(function(a,o){return a+String(o).length},0)
      /Math.max(1,opts.length-key.length);
     if(cl>wl*1.35){longest++;issues.push('longest-correct tell')}
     if(opts.some(function(o,x){return key.indexOf(x)<0
      &&/\b(always|never|all|none|only|must)\b/i.test(o)})){
      absol++;issues.push('absolute term in distractor')}
     if(String(q[3]||'').length<300){shortExp++;
      issues.push('explanation <300 chars')}
     var f=fp(q[0]);if(fps[f]){dup++;issues.push('duplicate fingerprint of '+fps[f])}
     else fps[f]=qid;
     if(issues.length&&flags.length<40)flags.push({qid:qid,topic:q[4],
      issues:issues})})});
   var q={at:Date.now(),subj:k,n:n,longest:longest,absol:absol,
    shortExp:shortExp,dup:dup,pos:pos,flags:flags};
   var s2=store();s2.quality=q;save(s2);
   out.innerHTML=qualityHtml(q)})}}
function qualityHtml(q){
 function pct(x){return q.n?Math.round(1000*x/q.n)/10+'%':'—'}
 return '<div class="fb"><h3>'+esc(subjName(q.subj))+' — '+q.n
  +' items audited '+fmtDate(q.at)+'</h3>'
  +'<p>Longest-correct tell: '+q.longest+' ('+pct(q.longest)+') · '
  +'absolute-term distractors: '+q.absol+' ('+pct(q.absol)+') · '
  +'explanations &lt;300 chars: '+q.shortExp+' ('+pct(q.shortExp)+') · '
  +'duplicate fingerprints: '+q.dup+' ('+pct(q.dup)+').</p>'
  +'<p>Correct-answer positions A–F: '+q.pos.join(' · ')+'.</p>'
  +q.flags.slice(0,15).map(function(f){return '<p>⚑ '+esc(f.qid)+' — '
   +esc(f.topic)+': '+esc(f.issues.join('; '))+'</p>'}).join('')
  +'</div>'}

/* ---- Build 6: all-format proof ---- */
var FORMATS=[['integrated','Integrated set','One scenario, several doctrines in sequence. List every issue in order, then resolve each. Stop when the next point stops scoring.',24],
 ['short','Short answer','Rule → controlling fact → conclusion. 60–140 words, closed book.',6],
 ['medium','Medium answer','Issue list first minute, then IRAC per issue. 220–420 words.',15],
 ['essay','Essay / IRAC','Full IRAC per issue, counter-argument, NY flag last. Conclusion per issue.',30],
 ['performance','Performance task','Plan first (task, rules, math), then draft the memo/clauses/advice. Leave 5 minutes to re-read the task.',60],
 ['oral','Oral teach-back','Say the rule, the trigger facts, the trap and one flip-one-fact variant out loud, as if teaching. Then type what you said (or self-grade).',3]];
function formatsView(body){
 var s=store();
 body.innerHTML='<p>BarForge-created prompts from your Quick Tips — not '
  +'official tasks. Self-graded against the rubric; evidence feeds the '
  +'delayed gates. For the full simulator use Exam (integrated / '
  +'performance / 3-hour section already live there).</p>'
  +'<div class="row">'+FORMATS.map(function(f){
    var rec=s.formats[f[0]]||{};
    return '<button data-pf-fmt="'+f[0]+'">'+f[1]+' · '+f[3]+' min'
     +(rec.n?' · done ×'+rec.n:'')+'</button>'}).join('')+'</div>'
  +'<div class="row"><button data-pf-sim="iqs">Open existing Integrated set (Exam)</button>'
  +'<button data-pf-sim="pt">Open existing Performance task (Exam)</button>'
  +'<button data-pf-sim="full">Open existing Full NextGen section (Exam)</button></div>'
  +'<div id="bf-pf-fout"></div>';
 body.querySelectorAll('[data-pf-sim]').forEach(function(b){
  b.onclick=function(){if(window.BF_NG&&window.BF_NG.simStart)
   window.BF_NG.simStart(b.dataset.pfSim)}});
 body.querySelectorAll('[data-pf-fmt]').forEach(function(b){
  b.onclick=function(){formatRun(body,b.dataset.pfFmt)}})}
function formatRun(body,fmtId){
 var f=FORMATS.filter(function(x){return x[0]===fmtId})[0];
 var k=ORDER[Math.floor(Math.random()*ORDER.length)];
 var qt=(window.BF_QUICKTIPS||{})[k]||{chunks:[],flows:[],ny:''};
 var chunk=qt.chunks[Math.floor(Math.random()*Math.max(1,qt.chunks.length))]
  ||['Doctrine',[]];
 var flow=qt.flows[Math.floor(Math.random()*Math.max(1,qt.flows.length))];
 var out=body.querySelector('#bf-pf-fout'),t0=Date.now();
 out.innerHTML='<div class="fb"><h3>'+esc(f[1])+' — '+esc(subjName(k))
  +': '+esc(chunk[0])+'</h3><p>'+esc(f[2])+'</p>'
  +'<p>Target '+f[3]+' min · timer running. Closed book: no chunk, no '
  +'outline until you submit.</p>'
  +(fmtId==='oral'?'<div class="row"><button id="bf-pf-speak">🔊 Hear the prompt</button></div>':'')
  +'<textarea id="bf-pf-ftext" placeholder="Write here… (oral: type what you said)"></textarea>'
  +'<div class="row"><button id="bf-pf-fsubmit">Submit + reveal rubric</button></div>'
  +'<div id="bf-pf-fgrade"></div></div>';
 var sp=out.querySelector('#bf-pf-speak');
 if(sp)sp.onclick=function(){try{
  var u=new SpeechSynthesisUtterance('Teach back: '+chunk[0]+'. '
   +'State the rule, trigger facts, trap, and one changed fact.');
  speechSynthesis.cancel();setTimeout(function(){speechSynthesis.speak(u)},60);
 }catch(e){}};
 out.querySelector('#bf-pf-fsubmit').onclick=function(){
  var sec=Math.round((Date.now()-t0)/1000);
  var words=(out.querySelector('#bf-pf-ftext').value.trim().match(/\S+/g)||[]).length;
  var g=out.querySelector('#bf-pf-fgrade');
  g.innerHTML='<p><b>Rubric / model points:</b> '+esc(chunk[1].join(' · '))
   +(flow?'<br><b>Flow:</b> '+flow[1].map(esc).join(' → '):'')
   +(qt.ny?'<br><b>NY:</b> '+esc(qt.ny):'')
   +'<br>Time '+Math.floor(sec/60)+'m '+('0'+sec%60).slice(-2)+'s · '
   +words+' words. Grade honestly:</p>'
   +'<div class="row">'+[['1','✓ Got it'],['0.5','◐ Partial'],['0','✗ Missed']]
     .map(function(x){return '<button data-pf-grade="'+x[0]+'">'+x[1]+'</button>'}).join('')
   +'</div><p id="bf-pf-fdone"></p>';
  g.querySelectorAll('[data-pf-grade]').forEach(function(b){
   b.onclick=function(){
    var earned=parseFloat(b.dataset.pfGrade),s=store();
    var rec=s.formats[fmtId]||{n:0,last:null,earned:0};
    rec.n++;rec.last=Date.now();rec.earned+=earned;s.formats[fmtId]=rec;
    s.timed.push({t:Date.now(),format:fmtId,sec:sec,ok:earned===1,
     conf:'unsure',flagged:false,changed:false});
    gateCredit(s,k+':0:'+chunk[0],fmtId,earned===1,sec<=f[3]*60*1.25);
    save(s);
    g.querySelector('#bf-pf-fdone').textContent=
     'Recorded as '+f[1]+' proof evidence for '+chunk[0]
     +' (delayed gates updated). '+(earned<1
      ?'Missed/partial reopens that concept — repair before re-proving.':'');
   }});
 }}


/* ---- Build 7: reliability — export/import merge + offline ---- */
function exportPayload(s){
 var data={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
  if(k&&k.indexOf('bf-')===0)data[k]=localStorage.getItem(k)}
 return JSON.stringify({app:'barforge-website-proof',v:1,t:Date.now(),
  proof:s,data:data})}
function mergeProof(cur,inc){
 if(!inc||typeof inc!=='object')return cur;
 Object.keys(inc.ledger||{}).forEach(function(id){
  var a=cur.ledger[id],b=inc.ledger[id];
  if(!a)cur.ledger[id]=b;
  else{ /* earliest exposure wins; never un-see an item */
   if(b.first&&(!a.first||b.first<a.first))a.first=b.first;
   if(b.fam&&!a.fam)a.fam=b.fam;if(b.fp&&!a.fp)a.fp=b.fp}});
 Object.keys(inc.gates||{}).forEach(function(ck){
  var a=gateFor(cur,ck),b=inc.gates[ck];
  a.stage=Math.max(a.stage,b.stage||0);
  var seen={};a.evidence.concat(b.evidence||[]).forEach(function(e){
   seen[e.t+':'+e.format]=e});
  a.evidence=Object.keys(seen).map(function(x){return seen[x]})
   .sort(function(x,y){return x.t-y.t}).slice(-60);
  Object.keys(b.formats||{}).forEach(function(f){
   a.formats[f]=Math.max(a.formats[f]||0,b.formats[f])});
  a.timedOk=a.timedOk||!!b.timedOk;
  if((b.passed||[]).length>(a.passed||[]).length)a.passed=b.passed;
  a.nextDue=a.nextDue&&b.nextDue?Math.min(a.nextDue,b.nextDue)
   :(a.nextDue||b.nextDue||null)});
 var tSeen={};cur.timed.concat(inc.timed||[]).forEach(function(x){
  tSeen[x.t+':'+x.format+':'+(x.qid||'')]=x});
 cur.timed=Object.keys(tSeen).map(function(x){return tSeen[x]})
  .sort(function(x,y){return x.t-y.t}).slice(-2000);
 Object.keys(inc.formats||{}).forEach(function(f){
  var a=cur.formats[f]||{n:0,earned:0},b=inc.formats[f];
  cur.formats[f]={n:Math.max(a.n,b.n||0),
   earned:Math.max(a.earned||0,b.earned||0),
   last:Math.max(a.last||0,b.last||0)||null}});
 return cur}
function reliabilityView(body){
 var s=store();syncLedger(s);save(s);
 var sw=('serviceWorker' in navigator);
 body.innerHTML='<div class="fb"><p><b>Offline:</b> '
  +(navigator.onLine?'online now':'OFFLINE now')+' · service worker '
  +(sw?(navigator.serviceWorker.controller?'controlling this page (shell cached)'
    :'supported, not yet controlling — reopen once online')
   :'unavailable in this browser')
  +' · videos/podcast streams still need a connection. Offline cold launch '
  +'on your iPhone is unconfirmed until you test it.</p>'
  +'<p><b>Cross-surface honesty:</b> app and website do not sync live. '
  +'Exposure/gate safety across surfaces happens only when you export here '
  +'and import there (merge, never replace). Import below merges proof '
  +'data; other progress keys are restored only if absent on this device, '
  +'so a merge cannot clobber newer local progress.</p></div>'
  +'<div class="row"><button id="bf-pf-export">⬇ Export proof + progress (JSON)</button>'
  +'<button id="bf-pf-copy">Copy export</button></div>'
  +'<textarea id="bf-pf-io" placeholder="Paste an export here to merge-import…"></textarea>'
  +'<div class="row"><button id="bf-pf-import">Merge-import (keeps earliest exposure, furthest gate)</button></div>'
  +'<p id="bf-pf-iomsg"></p>';
 var msg=body.querySelector('#bf-pf-iomsg');
 body.querySelector('#bf-pf-export').onclick=function(){
  var blob=new Blob([exportPayload(store())],{type:'application/json'});
  var a=d.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='barforge-proof-'+new Date().toISOString().slice(0,10)+'.json';
  a.click();msg.textContent='Exported. Import it on the other surface to merge exposure ledgers.'};
 body.querySelector('#bf-pf-copy').onclick=function(){
  var ta=body.querySelector('#bf-pf-io');ta.value=exportPayload(store());
  ta.select();try{document.execCommand('copy')}catch(e){}
  msg.textContent='Export copied into the box.'};
 body.querySelector('#bf-pf-import').onclick=function(){
  try{var parsed=JSON.parse(body.querySelector('#bf-pf-io').value);
   var cur=store();syncLedger(cur);
   var before=Object.keys(cur.ledger).length;
   mergeProof(cur,parsed.proof||null);
   var restored=0;
   Object.keys(parsed.data||{}).forEach(function(k){
    if(k.indexOf('bf-')===0&&k!=='bf-proof-v1'
     &&localStorage.getItem(k)==null
     &&typeof parsed.data[k]==='string'){
     localStorage.setItem(k,parsed.data[k]);restored++}});
   save(cur);
   msg.textContent='Merged: ledger '+before+' → '
    +Object.keys(cur.ledger).length+' exposed items; '+restored
    +' absent progress key(s) restored; nothing local overwritten.';
  }catch(e){msg.textContent='Import failed — that was not a BarForge proof export.'}}}

/* ---- Build 8: governance — visible-choice audit ---- */
function govView(body){
 var s=store(),gov=s.gov||{};
 var groups=['today','learn','practice','repair','exam','progress'];
 body.innerHTML='<div class="fb"><p>Rule: zero new primary cards/tabs/lists; '
  +'home/nav unchanged; proof lives inside the existing Concept mastery '
  +'card and Exam &gt; More. Counts below are measured live as you visit '
  +'each group (this layer records them; it adds no primary card).</p>'
  +'<p>Home groups recorded: <b>'+(gov.home!=null?gov.home+' (limit 6)':'visit Home to measure')
  +'</b></p></div>'
  +'<table><tr><th>Group</th><th>Primary cards</th><th>More cards</th><th>Verdict</th></tr>'
  +groups.map(function(g){var r=gov[g];
    return '<tr><td>'+g+'</td><td>'+(r?r.primary:'not visited yet')
     +'</td><td>'+(r?r.more:'—')+'</td><td>'
     +(r?(r.primary<=4?'✓ within limit':'⚠ over 4 primary'):'—')+'</td></tr>'}).join('')
  +'</table><div class="fb"><p>Resume integrity: Continue / Start Over '
  +'prompt API '+(window.BF_NG&&window.BF_NG.promptResume?'present ✓':'not found ⚠')
  +' · Mistakes-Only never-repeat and exact resume are owned by the '
  +'existing layers and untouched here (own key bf-proof-v1 only). '
  +'Seeded-partial entry tests run in the headless audit before publish.</p></div>'}
function recordGov(){
 var m=main();if(!m)return;
 var home=m.querySelectorAll('.bf-ng-home [data-ng-group]').length;
 var pill=m.querySelector('.bf-ng .pill');
 var s=null;
 if(home){s=store();if(s.gov.home!==home){s.gov.home=home;save(s)}return}
 if(!pill)return;
 var label=pill.textContent.toLowerCase();
 var groups=['today','learn','practice','repair','exam','progress'];
 for(var i=0;i<groups.length;i++){
  if(label.indexOf(groups[i])<0)continue;
  var grid=m.querySelector('.bf-ng-grid');
  if(!grid||grid.closest('details'))return;
  var primary=grid.querySelectorAll('.bf-ng-card').length;
  var moreEl=m.querySelector('details.bf-ng-more .bf-ng-grid');
  var more=moreEl?moreEl.querySelectorAll('.bf-ng-card').length:0;
  s=store();var prev=s.gov[groups[i]];
  if(!prev||prev.primary!==primary||prev.more!==more){
   s.gov[groups[i]]={primary:primary,more:more};save(s)}
  return}}

/* ---- view router + injection (no new primary cards) ---- */
function proofView(mode){
 var m=main();if(!m)return;mode=mode||'set';
 var titles={set:['Unseen proof set','Delayed, unseen, timed — or it does not count as mastery.'],
  gates:['Delayed gates','1/3/7/14/30/60-day proof with evidence counts.'],
  timed:['Timed calibration','Pace bands, flag/return, answer-change and confident-wrong analytics.'],
  depth:['Concept depth','Why, diagram, faded example, anchor, trap, NY — from existing data, labelled created.'],
  quality:['Item quality','Tell and explanation audit flags. No bank rewrite.'],
  formats:['All-format proof','Integrated, short, medium, essay, performance, oral.'],
  reliability:['Export / offline','Merge-safe portability and honest offline status.'],
  gov:['Choice audit','Visible-choice governance, measured live.']};
 var t=titles[mode]||titles.set;
 m.innerHTML=head(t[0],t[1]);wireHead(m,mode);
 var body=m.querySelector('#bf-pf-body');
 ({set:setView,gates:gatesView,timed:timedView,depth:depthView,
   quality:qualityView,formats:formatsView,reliability:reliabilityView,
   gov:govView}[mode]||setView)(body);
 var p=d.querySelector('.bf28');if(p)p.scrollTop=0}
window.BF_PROOF1000={open:proofView,store:store,syncLedger:syncLedger,
 mergeProof:mergeProof,gateCredit:gateCredit,fp:fp,reserveQid:reserveQid};

function inject(){
 var m=main();if(!m)return;recordGov();
 /* inside existing Concept mastery view */
 var cm=m.querySelector('.bf-cm');
 if(cm&&!cm.querySelector('[data-pf-entry]')){
  var sec=d.createElement('div');sec.className='bf-pf';
  sec.innerHTML='<div class="fb"><b>🛡 Proof — delayed · unseen · timed</b>'
   +'<p>Exposure ledger, protected reserve, delayed gates, timed '
   +'calibration, concept depth, item quality, all-format proof, '
   +'merge export, choice audit.</p>'
   +'<button data-pf-entry="1">Open proof modes</button></div>';
  cm.insertBefore(sec,cm.children[2]||null);
  sec.querySelector('[data-pf-entry]').onclick=function(){proofView('set')}}
 /* one plain button inside Exam > More (not a card) */
 var pill=m.querySelector('.bf-ng .pill');
 if(pill&&pill.textContent.indexOf('Exam')>=0){
  var more=m.querySelector('details.bf-ng-more');
  if(more&&!more.querySelector('[data-pf-exam]')){
   var b=d.createElement('button');b.setAttribute('data-pf-exam','1');
   b.textContent='🛡 Proof modes — unseen set · gates · formats';
   b.onclick=function(){proofView('set')};
   more.appendChild(b)}}}
var timer=null;
new MutationObserver(function(){
 if(timer)return;
 timer=setTimeout(function(){timer=null;inject()},180);
}).observe(d.documentElement,{childList:true,subtree:true});
/* keep the ledger current as answers land elsewhere on this device */
setInterval(function(){try{var s=store();
 if(syncLedger(s))save(s)}catch(e){}},25000);
})();
