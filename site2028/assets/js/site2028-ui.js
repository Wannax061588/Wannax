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

/* ===== NextGen NY 5000 (website, Dec 29, 2026) =====
   +5,000 BarForge-created select-two MC, equally distributed across
   9 subjects (556 x5 + 555 x4), distinct from app bank. 504 doctrine
   cores x10 fact variants (trimmed); stems/option sets unique,
   doctrines recur across variants. Entry: one plain button inside
   Practice > More (zero new primary cards; home/nav unchanged).
   Fixed mixed tests 100x50 + subject tests; Continue/Start Over
   prompt; exact resume in bf-ny5000-v1; every checked explanation
   transforms via BF_RR_API (flashcard/outline/black-letter).
   Lecture banks/progress untouched. Not official. */
(function(){
"use strict";
var d=document, DATA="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";
var SUBJECTS9=[["civpro","Civil Procedure"],["conlaw","Constitutional Law"],
 ["contracts","Contracts"],["crim","Criminal Law & Procedure"],["evidence","Evidence"],
 ["property","Real Property"],["torts","Torts"],["busassoc","Business Associations"],
 ["family","Family Law"]];
var TARGET={civpro:556,conlaw:556,contracts:556,crim:556,evidence:556,
 property:555,torts:555,busassoc:555,family:555};
var NAMES=[["Maya Chen","Jordan Ellis"],["Priya Nair","Tom Becker"],["Sofia Rossi","Ben Carter"],
 ["Aisha Khan","Leo Fischer"],["Grace Liu","Omar Haddad"],["Nina Petrova","Sam Ortiz"],
 ["Elena Brooks","David Kim"],["Ruth Callahan","Paul Whitaker"],["Tessa Morgan","Ivan Sokolov"],
 ["Lena Fischer","Marcus Reid"],["Ana Duarte","Chris Novak"],["June Park","Hugo Alvarez"]];
var ORGS=["Hudson Supply Co.","Empire Builders LLC","Lakeview Foods Inc.","Northgate Health",
 "Brightpath Tutoring","Metro Rentals LLC","Silverline Shipping","Cedar Point Clinic"];
var CITIES=["Buffalo","Rochester","Syracuse","Albany","Yonkers","Ithaca","White Plains","New York City"];
var ANGLES=["Which two statements are correct? Select two.",
 "Which two statements best state the governing law on these facts? Select two.",
 "Which two conclusions follow from the governing rule here? Select two.",
 "Which two statements accurately apply the law to this dispute? Select two.",
 "Which two statements should counsel treat as correct? Select two.",
 "Which two statements would a court applying the governing rule accept? Select two.",
 "Which two propositions correctly resolve the legal issue presented? Select two.",
 "Which two statements reflect the controlling doctrine on this record? Select two.",
 "Which two conclusions are legally sound on the facts given? Select two.",
 "Which two statements correctly state the parties' legal position? Select two."];
var PAIRS=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2]];
function inflate(b64){
 var b=atob(b64),dd=new Uint8Array(b.length);
 for(var i=0;i<b.length;i++)dd[i]=b.charCodeAt(i);
 var p=0,bit=0,out=[];
 function bits(n){var v=0;for(var i=0;i<n;i++){v|=((dd[p]>>bit)&1)<<i;bit++;if(bit===8){bit=0;p++}}return v}
 function huff(lens){var max=Math.max.apply(null,lens),cnt=new Array(max+1).fill(0),i;
  for(i=0;i<lens.length;i++)cnt[lens[i]]++;cnt[0]=0;
  var next=new Array(max+1).fill(0),code=0;
  for(i=1;i<=max;i++){code=(code+cnt[i-1])<<1;next[i]=code}
  var map={};for(i=0;i<lens.length;i++)if(lens[i])map[lens[i]+":"+next[lens[i]]++]=i;
  return function(){var c=0;for(var l=1;l<=max;l++){c=(c<<1)|bits(1);var v=map[l+":"+c];
   if(v!==undefined)return v}throw new Error("bad huffman")}}
 var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
 var LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
 var DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
 var DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 while(true){var fin=bits(1),type=bits(2);
  if(type===0){if(bit){bit=0;p++}var len=dd[p]|(dd[p+1]<<8);p+=4;
   for(var i2=0;i2<len;i2++)out.push(dd[p++])}
  else{var lit,dist;
   if(type===1){var ll=[],d2=[],i3;for(i3=0;i3<288;i3++)ll.push(i3<144?8:i3<256?9:i3<280?7:8);
    for(i3=0;i3<32;i3++)d2.push(5);lit=huff(ll);dist=huff(d2)}
   else{var hlit=bits(5)+257,hdist=bits(5)+1,hclen=bits(4)+4;
    var order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],cl=new Array(19).fill(0),i4;
    for(i4=0;i4<hclen;i4++)cl[order[i4]]=bits(3);
    var ch=huff(cl),lens=[];
    while(lens.length<hlit+hdist){var v=ch();
     if(v<16)lens.push(v);
     else if(v===16){var r=3+bits(2),prev=lens[lens.length-1];while(r--)lens.push(prev)}
     else if(v===17){var r2=3+bits(3);while(r2--)lens.push(0)}
     else{var r3=11+bits(7);while(r3--)lens.push(0)}}
    lit=huff(lens.slice(0,hlit));dist=huff(lens.slice(hlit))}
   while(true){var sym=lit();if(sym<256)out.push(sym);else if(sym===256)break;
    else{var li=sym-257,length=LB[li]+bits(LE[li]),ds=dist(),distance=DB[ds]+bits(DE[ds]);
     var start=out.length-distance;for(var i5=0;i5<length;i5++)out.push(out[start+i5])}}}
  if(fin)break}
 return new TextDecoder().decode(new Uint8Array(out))}
function h32(s){var h=2166136261;s=String(s);
 for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
 h^=h>>>16;h=Math.imul(h,2246822519);h^=h>>>13;h=Math.imul(h,3266489917);h^=h>>>16;return h>>>0}
function cleanRule(slug,rule){return(slug==="civpro"||slug==="evidence")?rule:rule.replace(/^Rule \d+ — /,"")}
var FRCPN={4:"Summons",8:"General Rules of Pleading",11:"Signing Pleadings and Sanctions",12:"Defenses and Objections",13:"Counterclaim and Crossclaim",14:"Third-Party Practice",15:"Amended and Supplemental Pleadings",16:"Pretrial Conferences and Scheduling",19:"Required Joinder of Parties",20:"Permissive Joinder",23:"Class Actions",24:"Intervention",26:"Duty to Disclose and General Discovery Scope",30:"Depositions by Oral Examination",33:"Interrogatories",34:"Producing Documents and ESI",36:"Requests for Admission",37:"Failure to Make Disclosures or Cooperate in Discovery",38:"Right to a Jury Trial",50:"Judgment as a Matter of Law",52:"Findings and Conclusions by the Court",56:"Summary Judgment",59:"New Trial and Altering a Judgment",60:"Relief from a Judgment or Order",65:"Injunctions and Restraining Orders",68:"Offer of Judgment"},FREN={401:"Test for Relevant Evidence",402:"General Admissibility of Relevant Evidence",403:"Excluding Relevant Evidence",404:"Character Evidence",405:"Methods of Proving Character",406:"Habit and Routine Practice",407:"Subsequent Remedial Measures",408:"Compromise Offers and Negotiations",409:"Offers to Pay Medical Expenses",410:"Pleas and Plea Discussions",411:"Liability Insurance",412:"Sex-Offense Cases and Victim Privacy",602:"Need for Personal Knowledge",607:"Who May Impeach",608:"Character for Truthfulness",609:"Impeachment by Criminal Conviction",613:"Prior Statements of Witnesses",701:"Opinion Testimony by Lay Witnesses",702:"Testimony by Expert Witnesses",704:"Opinion on an Ultimate Issue",705:"Disclosing Facts Underlying Expert Opinion",801:"Definitions of Hearsay",802:"Rule Against Hearsay",803:"Hearsay Exceptions Regardless of Availability",804:"Hearsay Exceptions When Declarant Is Unavailable",805:"Hearsay Within Hearsay",806:"Attacking Declarant Credibility",807:"Residual Hearsay Exception",901:"Authenticating or Identifying Evidence",1002:"Requirement of the Original Writing"};
function expandBare(text,rule,slug){var m=rule.match(/(Rule \d+(?:\([a-z0-9]+\))?)\s*—\s*(.+)/);
 if(m)text=text.split(m[1]).join(m[1]+" — "+m[2].trim())
  .split(" — "+m[2].trim()+" — "+m[2].trim()).join(" — "+m[2].trim());
 var m2=rule.match(/§\s*([0-9]+[a-z]?(?:-[0-9a-z]+)?)(?:\([a-z0-9]+\))*\s*—\s*(.+)/);
 if(m2){var num=m2[1],nm=m2[2].trim();
  text=text.replace(new RegExp("\\b[Ss]ection "+num+"((?:\\([a-z0-9]+\\))*)(?!\\s*—)","g"),
   function(mm,g1){return "Section "+num+g1+" — "+nm});
  text=text.replace(new RegExp("§\\s*"+num+"((?:\\([a-z0-9]+\\))*)(?!\\s*—)","g"),
   function(mm,g1){return "§ "+num+g1+" — "+nm})}
 var mp=slug==="civpro"?FRCPN:slug==="evidence"?FREN:{};
 Object.keys(mp).forEach(function(num){
  text=text.replace(new RegExp("\\bRule "+num+"((?:\\([a-z0-9]+\\))*)(?!\\s*—)","g"),
   function(mm,g1){return "Rule "+num+g1+" — "+mp[num]})});
 return text}
var BANK=null;
function buildBank(){
 if(BANK)return BANK;
 var cores={};SUBJECTS9.forEach(function(s){cores[s[0]]=[]});
 inflate(DATA).split("\n").forEach(function(l){if(!l)return;var f=l.split("|");
  cores[f[0]].push({slug:f[0],topic:f[1],rule:cleanRule(f[0],f[2]),ny:f[3]==="1",scenario:f[4],
   correct:f.slice(5,9),wrong:f.slice(9,17),expl:f[17],trap:f[18]})});
 BANK=[];
 var usage={},usedSets={};
 SUBJECTS9.forEach(function(s){
  var slug=s[0],subj=s[1],made=[];
  for(var v=0;v<10;v++)cores[slug].forEach(function(c,ci){
   var pair=PAIRS[(v+ci)%6];
   var correct=[c.correct[pair[0]],c.correct[pair[1]]];
   function absol(t){return /\b(always|never|every|none|only)\b/i.test(t)?1:0}
   var best=null;
   for(var a=0;a<8;a++)for(var b=a+1;b<8;b++)for(var cc=b+1;cc<8;cc++)for(var dd=cc+1;dd<8;dd++){
    var combo=[a,b,cc,dd];
    var wl=combo.map(function(i){return c.wrong[i].length});
    var cl=correct.map(function(t){return t.length});
    var score=Math.abs(wl.reduce(function(x,y){return x+y},0)/4-
        cl.reduce(function(x,y){return x+y},0)/2)*6
     +combo.reduce(function(x,i){return x+absol(c.wrong[i])},0)*15
     +combo.reduce(function(x,i){return x+(usage[slug+"|"+ci+"|"+i]||0)},0)*7
     +(Math.max.apply(null,wl)<Math.max.apply(null,cl)?60:0)
     +(Math.min.apply(null,wl)>Math.min.apply(null,cl)?20:0)
     +(usedSets[slug+"|"+ci+"|"+pair.join(",")+"|"+combo.join(",")]?500:0)
     +(h32("web|"+slug+"|"+ci+"|"+v+"|("+combo.join(", ")+")")%100)/100;
    if(!best||score<best[0])best=[score,combo]}
   usedSets[slug+"|"+ci+"|"+pair.join(",")+"|"+best[1].join(",")]=1;
   best[1].forEach(function(i){usage[slug+"|"+ci+"|"+i]=(usage[slug+"|"+ci+"|"+i]||0)+1});
   var opts=[{t:correct[0],ok:1},{t:correct[1],ok:1}];
   best[1].forEach(function(i){opts.push({t:c.wrong[i],ok:0})});
   var seed=h32("web|"+slug+"|"+ci+"|"+v);
   var order=[0,1,2,3,4,5].sort(function(a,b){return h32(seed+"|"+a)-h32(seed+"|"+b)});
   var sh=order.map(function(i){return opts[i]});
   var names=NAMES[(ci*7+v*13+5)%NAMES.length];
   function sub(t){return t.split("{A}").join(names[0]).split("{B}").join(names[1])
    .split("{ORG}").join(ORGS[(ci+v*3)%ORGS.length])
    .split("{CITY}").join(CITIES[(ci*3+v)%CITIES.length])}
   sh=sh.map(function(o){return{t:expandBare(sub(o.t),c.rule,slug),ok:o.ok}});
   var stem=c.scenario.split("{A}").join(names[0]).split("{B}").join(names[1])
    .split("{ORG}").join(ORGS[(ci+v*3)%ORGS.length])
    .split("{CITY}").join(CITIES[(ci*3+v)%CITIES.length]);
   stem=expandBare(stem.replace(/\s+$/,""),c.rule,slug)+"\n\n"+ANGLES[v%ANGLES.length];
   made.push({subject:subj,slug:slug,core:ci,variant:v,topic:c.topic,rule:c.rule,ny:c.ny,
    stem:stem,options:sh.map(function(o){return o.t}),
    correct:sh.map(function(o,i){return o.ok?i:-1}).filter(function(i){return i>=0}),
    explanation:expandBare(c.rule+". "+sub(c.expl)+" Trap: "+c.trap+
     " The two correct statements apply that rule to these facts; the other statements misstate an element, burden, exception, or remedy.",c.rule,slug),
    trap:c.trap,type:"multi2of6",badge:c.ny?"ny":"barforge",
    setLabel:"NextGen NY 5000 · "+c.topic+" · "+c.rule+" · BarForge-created"+(c.ny?" · NY law":"")})});
  made.slice(0,TARGET[slug]).forEach(function(q,n){
   q.id="ny5000-web-"+slug+"-"+String(n+1).padStart(4,"0");BANK.push(q)})});
 return BANK}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;")
 .replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function main(){return d.querySelector("#bf28main")}
function store(){try{var s=JSON.parse(localStorage.getItem("bf-ny5000-v1")||"null");
 if(!s||!s.tests)s={tests:{},last:null};return s}catch(e){return{tests:{},last:null}}}
function save(s){try{localStorage.setItem("bf-ny5000-v1",JSON.stringify(s))}catch(e){}}
function testQuestions(key){
 var bank=buildBank();
 if(key.indexOf("mixed-")===0){
  var n=+key.slice(6),by={};
  SUBJECTS9.forEach(function(s){by[s[0]]=bank.filter(function(q){return q.slug===s[0]})});
  var mixed=[],i=0,added=true;
  while(added){added=false;
   SUBJECTS9.forEach(function(s){if(by[s[0]][i]){mixed.push(by[s[0]][i]);added=true}});i++}
  return mixed.slice((n-1)*50,n*50)}
 var m=key.match(/^subj-([a-z]+)-(\d+)$/);if(!m)return[];
 return bank.filter(function(q){return q.slug===m[1]}).slice((+m[2]-1)*50,+m[2]*50)}
function testTitle(key){
 if(key.indexOf("mixed-")===0)return "NextGen NY 5000 · Mixed Test "+key.slice(6)+" of 100";
 var m=key.match(/^subj-([a-z]+)-(\d+)$/);
 var subj=SUBJECTS9.filter(function(s){return s[0]===m[1]})[0][1];
 return "NextGen NY 5000 · "+subj+" Test "+m[2]}
function isPartial(t){return t&&!t.done&&((t.i||0)>0||Object.keys(t.answers||{}).length>0)}
function freshTest(key){var s=store();
 s.tests[key]={i:0,answers:{},checked:{},flags:{},done:false,started:Date.now()};
 s.last=key;save(s);return s.tests[key]}
var CSS=".bf-ny5{color:#eef2ff}.bf-ny5 button{min-height:44px;cursor:pointer}"
 +".bf-ny5 .card{background:#123a6e;border:1px solid #c9a22755;border-radius:14px;padding:14px;margin:10px 0}"
 +".bf-ny5 .rowbtn{display:block;width:100%;text-align:left;background:#0d2c57;color:#eef2ff;"
 + "border:1px solid #ffffff33;border-radius:12px;padding:12px;margin:6px 0}"
 +".bf-ny5 .gold{background:#c9a227;color:#0a1e3f;font-weight:800;border:0;border-radius:12px;padding:12px;width:100%}"
 +".bf-ny5 .ghost{background:transparent;color:#ffd95e;border:1px solid #c9a22788;border-radius:12px;padding:12px;width:100%}"
 +".bf-ny5 .fb{background:#0d2c57;border-left:4px solid #7ee2a0;border-radius:10px;padding:12px;margin-top:12px}"
 +".bf-ny5 .dim{opacity:.82;line-height:1.6}.bf-ny5 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}";
function shell(title,body){
 var m=main();if(!m)return;
 m.innerHTML="<style>"+CSS+"</style><div class=\"bf-ny5\">"
  +"<button class=\"ghost\" data-ny5-home=\"1\" style=\"width:auto\">← NextGen NY 5000</button>"
  +"<h2>"+esc(title)+"</h2>"+body+"</div>";
 wire(m);
 var p=d.querySelector(".bf28");if(p)p.scrollTop=0}
function homeView(){
 var s=store(),bank=buildBank(),ny=bank.filter(function(q){return q.ny}).length;
 var body="<p class=\"dim\">5,000 new BarForge-created select-two MC for the July 2028 "
  +"New York NextGen exam, equally distributed: 556 each in Civil Procedure, Constitutional Law, "
  +"Contracts, Criminal Law &amp; Procedure and Evidence; 555 each in Real Property, Torts, "
  +"Business Associations and Family Law. "+ny.toLocaleString()+" are NY-specific. Fixed tests "
  +"of 50, exact resume with Continue / Start Over. Not official.</p>";
 if(s.last&&s.tests[s.last]){var t=s.tests[s.last];
  body+="<button class=\"rowbtn\" data-ny5-open=\""+esc(s.last)+"\"><b>"
   +(t.done?"Review: ":"Continue: ")+esc(testTitle(s.last))+"</b><br><span class=\"dim\">"
   +(t.done?"Finished — review answers":"Question "+((t.i||0)+1)+" · "
   +Object.keys(t.checked||{}).length+" checked")+"</span></button>"}
 body+="<h3>Mixed — all 9 subjects</h3>"
  +"<button class=\"rowbtn\" data-ny5-mixed=\"1\"><b>Mixed Tests 1–100</b><br>"
  +"<span class=\"dim\">50 questions each · every subject in every test</span></button>"
  +"<h3>By subject</h3>"+SUBJECTS9.map(function(x){
   return "<button class=\"rowbtn\" data-ny5-subject=\""+x[0]+"\"><b>"+esc(x[1])+"</b><br>"
    +"<span class=\"dim\">"+TARGET[x[0]]+" questions · 12 fixed tests</span></button>"}).join("");
 shell("NextGen NY 5000",body)}
function mixedView(){
 var s=store(),btns="";
 for(var n=1;n<=100;n++){var key="mixed-"+n,t=s.tests[key];
  btns+="<button class=\"ghost\" data-ny5-open=\""+key+"\">"+n
   +(t&&t.done?" ✓":isPartial(t)?" •":"")+"</button>"}
 shell("Mixed Tests 1–100","<p class=\"dim\">✓ finished · • in progress. "
  +"Opening a partway test asks Continue or Start Over first.</p>"
  +"<div class=\"grid\">"+btns+"</div>")}
function subjectView(slug){
 var s=store(),subj=SUBJECTS9.filter(function(x){return x[0]===slug})[0],body=
  "<p class=\"dim\">"+TARGET[slug]+" questions · Tests 1–11 of 50, Test 12 of "
  +(TARGET[slug]-550)+".</p>";
 for(var n=1;n<=12;n++){var key="subj-"+slug+"-"+n,t=s.tests[key],qs=testQuestions(key);
  body+="<button class=\"rowbtn\" data-ny5-open=\""+key+"\"><b>Test "+n+"</b> "
   +(t&&t.done?"✓":"")+"<br><span class=\"dim\">"+qs.length+" questions"
   +(t&&t.done?" · finished":isPartial(t)?" · in progress · "
   +Object.keys(t.checked||{}).length+" checked":"")+"</span></button>"}
 shell(subj[1],body)}
function promptView(key){
 var s=store(),t=s.tests[key],qs=testQuestions(key);
 shell(testTitle(key),"<div class=\"card\"><h3>Continue where you left off (Question "
  +((t.i||0)+1)+" of "+qs.length+")?</h3><p class=\"dim\">"
  +Object.keys(t.checked||{}).length+" checked so far. Continue resumes exactly; "
  +"Start Over clears only this test.</p>"
  +"<button class=\"gold\" data-ny5-continue=\""+key+"\">Continue — Question "+((t.i||0)+1)+"</button>"
  +"<p></p><button class=\"ghost\" data-ny5-startover=\""+key+"\">Start Over</button>"
  +"<p></p><button class=\"ghost\" data-ny5-home=\"1\">Not now</button></div>")}
function scoreOf(key,t,qs){return qs.filter(function(x){var a=t.answers[x.id]||[];
 return t.checked[x.id]&&a.length===2&&x.correct.every(function(i){return a.indexOf(i)>=0})}).length}
function runView(key){
 var s=store(),t=s.tests[key]||freshTest(key);s=store();t=s.tests[key];
 var qs=testQuestions(key);
 t.i=Math.max(0,Math.min(t.i||0,qs.length-1));
 var q=qs[t.i],picks=(t.answers[q.id]||[]).slice(),checked=!!t.checked[q.id];
 var correct=checked&&picks.length===2&&q.correct.every(function(i){return picks.indexOf(i)>=0});
 var body="<p class=\"dim\">Question "+(t.i+1)+" of "+qs.length+" · "+esc(q.subject)
  +(q.ny?" · NY law":"")+" · "+esc(q.topic)+" · Score "+scoreOf(key,t,qs)+"/"
  +Object.keys(t.checked).length+" checked</p>"
  +"<div class=\"card\"><p style=\"white-space:pre-wrap;line-height:1.65\">"+esc(q.stem)+"</p>"
  +q.options.map(function(o,i){
   var picked=picks.indexOf(i)>=0,isC=q.correct.indexOf(i)>=0;
   var mark=checked?(isC?"✓ ":picked?"✗ ":""):(picked?"☑ ":"☐ ");
   var style=checked&&isC?" style=\"outline:2px solid #7ee2a0\"":
    checked&&picked?" style=\"outline:2px solid #ff8a8a\"":"";
   return "<button class=\"rowbtn\" data-ny5-pick=\""+i+"\" data-key=\""+key+"\""+style+">"
    +"ABCDEF"[i]+". "+mark+esc(o)+"</button>"}).join("");
 if(checked)body+="<div class=\"fb\"><b>"+(correct?"Correct.":"Not quite.")+"</b>"
  +"<p style=\"line-height:1.65\">"+esc(q.explanation)+"</p>"
  +"<p class=\"dim\">"+esc(q.setLabel)+"</p>"
  +"<p class=\"dim\">📓 Saved to notebook — flashcard · outline · black-letter.</p></div>";
 body+=(!checked?"<p></p><button class=\"gold\" data-ny5-check=\""+key+"\""
   +(picks.length===2?"":" disabled")+">Check answer</button>":"")
  +"<p></p><button class=\"ghost\" data-ny5-flag=\""+key+"\">"
  +(t.flags[q.id]?"⚑ Flagged — tap to unflag":"⚐ Flag for review")+"</button>"
  +"<p></p><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:8px\">"
  +"<button class=\"ghost\" data-ny5-prev=\""+key+"\""+(t.i===0?" disabled":"")+">← Previous</button>"
  +"<button class=\"ghost\" data-ny5-next=\""+key+"\">"
  +(t.i===qs.length-1?"Finish ✓":"Next →")+"</button></div>"
  +"<p></p><button class=\"ghost\" data-ny5-home=\"1\">Pause — resume later</button>"
  +"<p></p><button class=\"ghost\" data-ny5-startover=\""+key+"\">Start Over this test</button></div>";
 shell(testTitle(key),body)}
function doneView(key){
 var s=store(),t=s.tests[key],qs=testQuestions(key);
 var body="<div class=\"card\"><h3>Score "+scoreOf(key,t,qs)+" / "+qs.length+"</h3>"
  +"<p class=\"dim\">Misses were saved to notebook / flashcards / outline / black-letter. "
  +"Review any question below.</p>"
  +qs.map(function(q,i){var a=t.answers[q.id]||[],
    ok=t.checked[q.id]&&a.length===2&&q.correct.every(function(x){return a.indexOf(x)>=0});
   return "<button class=\"rowbtn\" data-ny5-review=\""+i+"\" data-key=\""+key+"\"><b>Question "
    +(i+1)+" — "+esc(q.topic)+"</b> "+(ok?"✓":"✗")+"<br><span class=\"dim\">"
    +esc(q.subject)+(t.flags[q.id]?" · ⚑ flagged":"")+"</span></button>"}).join("")
  +"<p></p><button class=\"gold\" data-ny5-home=\"1\">Back to NextGen NY 5000</button>"
  +"<p></p><button class=\"ghost\" data-ny5-startover=\""+key+"\">Start Over this test</button></div>";
 shell(testTitle(key),body)}
function openTest(key){
 var s=store(),t=s.tests[key];s.last=key;save(s);
 if(t&&t.done)doneView(key);
 else if(isPartial(t))promptView(key);
 else{if(!t)freshTest(key);runView(key)}}
function wire(m){
 m.querySelectorAll("[data-ny5-home]").forEach(function(b){b.onclick=homeView});
 m.querySelectorAll("[data-ny5-mixed]").forEach(function(b){b.onclick=mixedView});
 m.querySelectorAll("[data-ny5-subject]").forEach(function(b){
  b.onclick=function(){subjectView(b.getAttribute("data-ny5-subject"))}});
 m.querySelectorAll("[data-ny5-open]").forEach(function(b){
  b.onclick=function(){openTest(b.getAttribute("data-ny5-open"))}});
 m.querySelectorAll("[data-ny5-continue]").forEach(function(b){
  b.onclick=function(){runView(b.getAttribute("data-ny5-continue"))}});
 m.querySelectorAll("[data-ny5-startover]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-ny5-startover");freshTest(k);runView(k)}});
 m.querySelectorAll("[data-ny5-review]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-key"),s=store();
   s.tests[k].i=+b.getAttribute("data-ny5-review");save(s);runView(k)}});
 m.querySelectorAll("[data-ny5-pick]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-key"),s=store(),t=s.tests[k],
   q=testQuestions(k)[t.i];if(t.checked[q.id])return;
   var picks=(t.answers[q.id]||[]).slice(),i=+b.getAttribute("data-ny5-pick"),at=picks.indexOf(i);
   if(at>=0)picks.splice(at,1);else{if(picks.length>=2)picks.shift();picks.push(i)}
   t.answers[q.id]=picks;save(s);runView(k)}});
 m.querySelectorAll("[data-ny5-check]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-ny5-check"),s=store(),t=s.tests[k],
   q=testQuestions(k)[t.i],a=t.answers[q.id]||[];
   if(a.length!==2||t.checked[q.id])return;
   t.checked[q.id]=1;save(s);
   var ok=q.correct.every(function(x){return a.indexOf(x)>=0});
   try{if(window.BF_RR_API&&BF_RR_API.transformExplanation)
    BF_RR_API.transformExplanation({qid:q.id,k:q.slug,num:0,
     qnum:t.i+1,topic:q.topic,stem:q.stem,explanation:q.explanation,
     correctOptions:q.correct.map(function(i){return q.options[i]}),
     selectedOptions:a.map(function(i){return q.options[i]}),
     earned:ok?1:0,source:"ny5000",skipSchedule:true})}catch(e){}
   runView(k)}});
 m.querySelectorAll("[data-ny5-flag]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-ny5-flag"),s=store(),t=s.tests[k],
   q=testQuestions(k)[t.i];t.flags[q.id]=!t.flags[q.id];save(s);runView(k)}});
 m.querySelectorAll("[data-ny5-prev]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-ny5-prev"),s=store();
   s.tests[k].i=Math.max(0,s.tests[k].i-1);save(s);runView(k)}});
 m.querySelectorAll("[data-ny5-next]").forEach(function(b){
  b.onclick=function(){var k=b.getAttribute("data-ny5-next"),s=store(),t=s.tests[k],
   qs=testQuestions(k);
   if(t.i>=qs.length-1){t.done=true;save(s);doneView(k)}
   else{t.i++;save(s);runView(k)}}})}
window.BF_NY5000_WEB={bank:buildBank,open:homeView,openTest:openTest,
 testQuestions:testQuestions,store:store};
function inject(){
 var m=main();if(!m)return;
 var pill=m.querySelector(".bf-ng .pill");
 if(pill&&pill.textContent.indexOf("Practice")>=0){
  var more=m.querySelector("details.bf-ng-more");
  if(more&&!more.querySelector("[data-ny5-entry]")){
   var b=d.createElement("button");b.setAttribute("data-ny5-entry","1");
   b.textContent="🗽 NextGen NY 5000 — new MC bank · Mixed 100×50 + subject tests";
   b.onclick=homeView;more.insertBefore(b,more.children[1]||null)}}}
var timer=null;
new MutationObserver(function(){
 if(timer)return;timer=setTimeout(function(){timer=null;inject()},180)
}).observe(d.documentElement,{childList:true,subtree:true});
})();
/* ===== /NextGen NY 5000 ===== */
