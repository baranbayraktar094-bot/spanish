{
// ---------- basics ----------
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>';
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/\.\.\./g,'').replace(/[¿?¡!.,;:"']/g,'').replace(/\s+/g,' ').trim();
const plain=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const noArt=s=>s.replace(/^(el|la|los|las|un|una) /,'');
const GOOD=['¡Muy bien!','¡Perfecto!','¡Genial!','¡Eso es!','¡Fenomenal!','¡Bravo!'];
const OOPS=['Almost. Here is the right answer.','Good try. This one will come back soon.','Not yet, and that is fine. You will see it again.'];

// ---------- items ----------
const LESSON=5;
const W=[],BYID={};
for(const u of UNITS){u.items=[];for(const l of u.lines.trim().split('\n')){const [es,en,say,note,ex,exen,id]=l.split('|');
  const it={id:id||u.id+':'+slug(es),u:u.id,es,en,say:say||'',note:note||'',ex:ex||'',exen:exen||'',cousin:(typeof COUSINS!=='undefined'&&COUSINS[es])||''};
  it.hard=HARD.includes(it.id);W.push(it);u.items.push(it);BYID[it.id]=it}
  u.n=Math.ceil(u.items.length/LESSON)}
const UNIT=Object.fromEntries(UNITS.map(u=>[u.id,u]));
const DLG=typeof DIALOGUES!=='undefined'?DIALOGUES:[];
const words=s=>s.replace(/\.\.\./g,'').replace(/[¿?¡!.,;:]/g,'').split(/\s+/).filter(Boolean);
const canType=it=>it.es.length<=34&&!it.es.includes('...')&&!/\d/.test(it.es);
const canBuild=it=>{const n=words(it.es).length;return n>=2&&n<=8&&!it.es.includes('...')&&!/\d/.test(it.es)};

// ---------- saved progress (stays on this phone) ----------
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const INT=[0,1,2,4,7,14,30];
const KEY='es-practice-v2';
let S={p:{},days:[],best:0,newPer:7,slow:0,xp:{},goal:50,done:null,cp:{},dl:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v)Object.assign(S,v);else{const o=JSON.parse(localStorage.getItem('es-practice-v1')||'null');
  if(o){for(const id in o.known||{})if(BYID[id])S.p[id]={b:2,d:today()+1};S.slow=o.slow||0}}}catch(e){}
S.xp=S.xp||{};S.cp=S.cp||{};S.dl=S.dl||{};S.goal=S.goal||50;
if(!S.done){S.done={};for(const u of UNITS){let k=0;while(k<u.n&&u.items.slice(k*LESSON,k*LESSON+LESSON).every(it=>S.p[it.id]))k++;S.done[u.id]=k}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const st=it=>S.p[it.id];
const learned=it=>(st(it)?.b||0)>=1;
const weak=it=>{const s=st(it);return s&&s.w>0&&s.b<=2};
const due=it=>{const s=st(it);return s&&s.d<=today()};
function mark(){const t=today();if(!S.days.includes(t)){S.days.push(t);S.days=S.days.slice(-400)}}
function streak(){const d=new Set(S.days);let t=today();if(!d.has(t))t--;let n=0;while(d.has(t)){n++;t--}return n}
const xpToday=()=>S.xp[today()]||0;
function addXp(n){const t=today();S.xp[t]=(S.xp[t]||0)+n;mark();save()}
function grade(it,ok){const s=S.p[it.id]||{b:0,d:today()};if(ok){s.b=Math.min(s.b+1,6);s.d=today()+INT[s.b]}else{s.b=0;s.d=today();s.w=(s.w||0)+1}S.p[it.id]=s;mark();save()}
const unitDone=u=>!!S.cp[u.id];
const lessonsDone=u=>Math.min(S.done[u.id]||0,u.n);
function curUnitObj(){return UNITS.find(u=>!unitDone(u))}
const unlocked=u=>{const i=UNITS.indexOf(u);return UNITS.slice(0,i).every(unitDone)};

// ---------- speech out ----------
const synth=window.speechSynthesis;
const CLIPS=typeof AUDIO!=='undefined'?AUDIO:{};
const good=v=>/premium|enhanced|mejorad|neural|natural/i.test(v.name)?2:v.localService===false?1:0;
const voice=()=>{try{const v=synth.getVoices().filter(x=>/^es/i.test(x.lang));const es=v.filter(x=>/^es[-_]ES/i.test(x.lang));return (es.length?es:v).sort((a,b)=>good(b)-good(a))[0]}catch(e){}};
try{synth&&synth.getVoices()}catch(e){}
function tts(t,slow){try{if(!synth||!window.SpeechSynthesisUtterance)return;synth.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\.\.\./g,'').replace(/[¿?¡!]/g,''));u.lang='es-ES';const v=voice();if(v)u.voice=v;u.rate=slow||S.slow?0.6:0.9;synth.speak(u)}catch(e){}}
const AE=new Audio();AE.preload='auto';
function playUrl(url,rate,fail){try{AE.pause();AE.src=url;AE.playbackRate=rate;AE.defaultPlaybackRate=rate;AE.preservesPitch=true;const p=AE.play();if(p&&p.catch)p.catch(()=>fail&&fail())}catch(e){fail&&fail()}}
function speak(t,slow){const f=CLIPS[t],r=slow||S.slow?0.7:1;try{synth&&synth.cancel()}catch(e){}
  if(f)playUrl('audio/'+f,r,()=>tts(t,slow));else tts(t,slow)}
const lis=(t,cls='mini')=>`<button class="${cls}" data-say="${esc(t)}" aria-label="Listen: ${esc(t)}">${SPK}${cls==='listen'?' Listen':''}</button>`;
const slowBtn=t=>`<button class="mini slowb" data-slow="${esc(t)}" aria-label="Listen slowly">slow</button>`;
const ear=(t)=>`<div class="ear">${lis(t,'listen')}${slowBtn(t)}</div>`;

// ---------- speech in (speaking practice) ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function recog(done){if(!SR)return done(null,'none');let r,fin=false;const end=(a,e)=>{if(!fin){fin=true;done(a,e)}};
  try{r=new SR()}catch(e){return end(null,'none')}
  r.lang='es-ES';r.maxAlternatives=5;r.interimResults=false;r.continuous=false;
  r.onresult=e=>{const alts=[];for(const a of e.results[0])alts.push(a.transcript);end(alts)};
  r.onerror=e=>end(null,e.error||'error');r.onend=()=>end(null,'nothing');
  try{r.start()}catch(e){end(null,'none')}}
// Record yourself and compare (works without speech recognition)
const MIC_HELP='If the microphone is blocked: open Settings, Apps, Safari, Microphone, and choose Allow.';
let rec=null;
async function startRec(done,fail){try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(stream),ch=[];
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());done(URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/mp4'})))};
  mr.start();rec={mr,timer:setTimeout(stopRec,8000)}}catch(e){fail(e&&e.name)}}
function stopRec(){if(!rec)return;clearTimeout(rec.timer);const r=rec;rec=null;try{r.mr.stop()}catch(e){}}
function recZone(z,target,onRate){if(!z)return;let mine=null,lastOk=false;
  const rate=onRate?`<div class="row"><button class="btn" data-r="no">Not yet</button><button class="btn yes" data-r="yes">I said it well</button></div>`:'';
  const draw=(st,msg)=>{z.innerHTML=
    st==='idle'?`<button class="cta mic" data-r="start">${MIC} Record yourself</button><p class="muted small">Listen first, then record and compare. ${MIC_HELP}</p>${S.auto&&SR?'<button class="btn wide" data-r="check">Check me automatically</button>':''}${onRate?'<button class="link" data-r="skip">Skip this one</button>':''}`:
    st==='rec'?`<button class="cta mic on" data-r="stop">${MIC} Recording… tap to stop</button>`:
    st==='done'?`<div class="row"><button class="btn" data-r="mine">${SPK} Play mine</button><button class="btn" data-say="${esc(target)}">${SPK} Play Spanish</button></div><button class="link" data-r="start">Record again</button>${msg?`<p class="heard">${esc(msg)}</p>`:''}${rate}`:
    st==='listen'?`<button class="cta mic on" disabled>${MIC} Listening… say it now</button>`:
    st==='result'?`<p class="heard">${msg.ok?pick(GOOD)+' You said it right.':'Nearly there. Look at the red words.'}</p>${alignHtml(msg)}<div class="row"><button class="btn" data-r="check">Try again</button>${onRate?(msg.ok?'<button class="btn yes" data-r="yes">Continue</button>':'<button class="btn" data-r="skip">Skip</button>'):`<button class="btn" data-say="${esc(target)}">${SPK} Play Spanish</button>`}</div><button class="link" data-r="start">Record and compare instead</button>`:
    `<p class="tip">${esc(msg)}</p><button class="cta mic" data-r="start">${MIC} Record yourself</button>${rate}`};
  z.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const a=b.dataset.r;
    if(a==='start'){draw('rec');startRec(u=>{mine=u;draw('done')},err=>draw('err',(err==='NotAllowedError'?'The microphone is off for this app. ':'Recording is not available here. ')+MIC_HELP+' You can still say it out loud and rate yourself.'))}
    else if(a==='stop')stopRec();
    else if(a==='mine'&&mine)playUrl(mine,1);
    else if(a==='check'){draw('listen');recog((alts,err)=>{if(alts&&alts.length){const r=bestAlign(alts,target);r.ok=r.score>=0.75;lastOk=r.ok;draw('result',r)}
      else draw('err',err==='service-not-allowed'?'Automatic checking needs Siri & Dictation: open Settings, General, Keyboard, and turn on Enable Dictation. For now, record yourself and compare.':err==='not-allowed'?'The microphone is off for this app. '+MIC_HELP:err==='network'?'Automatic checking needs the internet. Record yourself and compare instead.':'The phone didn\'t hear anything that time. Speak close to the phone and try again, or record yourself and compare.')})}
    else if(a==='yes')onRate&&onRate(true,lastOk?'The phone heard every word.':'');else if(a==='no'||a==='skip')onRate&&onRate(false,'')};
  draw('idle')}
// Word-by-word check of what the phone heard
function lev(a,b){const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const near=(a,b)=>a===b||lev(a,b)<=(Math.max(a.length,b.length)>=5?2:1);
const pw=w=>plain(w).replace(/ /g,'');
function align(target,heard){const T=target.replace(/\.\.\./g,'').split(/\s+/).filter(w=>pw(w)),H=heard.split(/\s+/).filter(w=>pw(w));
  const tp=T.map(pw),hp=H.map(pw),m=T.length,n=H.length,D=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i+j));
  const two=(i,j)=>j>=2&&near(tp[i-1],hp[j-2]+hp[j-1]);
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(near(tp[i-1],hp[j-1])?0:1),two(i,j)?D[i-1][j-2]:99);
  const ops=[];let i=m,j=n;
  while(i>0||j>0){if(i>0&&two(i,j)&&D[i][j]===D[i-1][j-2]){ops.unshift({t:T[i-1],h:H[j-2]+' '+H[j-1],k:'ok'});i--;j-=2}
    else if(i>0&&j>0&&D[i][j]===D[i-1][j-1]+(near(tp[i-1],hp[j-1])?0:1)){ops.unshift({t:T[i-1],h:H[j-1],k:near(tp[i-1],hp[j-1])?'ok':'bad'});i--;j--}
    else if(i>0&&D[i][j]===D[i-1][j]+1){ops.unshift({t:T[i-1],k:'miss'});i--}else{ops.unshift({h:H[j-1],k:'extra'});j--}}
  const good=ops.filter(o=>o.k==='ok').length;return {ops,score:good/Math.max(m,1)}}
function bestAlign(alts,target){let best=null;for(const a of alts){const r=align(target,a);r.said=a;if(!best||r.score>best.score)best=r}return best}
function alignHtml(r){const clean=w=>w.replace(/[¿?¡!.,;:]/g,'');
  const row=r.ops.map(o=>o.k==='extra'?`<span class="w-x">${esc(clean(o.h))}</span>`:`<span class="w-${o.k}">${esc(clean(o.t))}</span>`).join(' ');
  const tips=r.ops.filter(o=>o.k==='bad'||o.k==='miss').map(o=>{const w=clean(o.t);return `<li>${o.k==='bad'?`You said “${esc(clean(o.h))}”, aim for <b lang="es">${esc(w)}</b>`:`I didn't hear <b lang="es">${esc(w)}</b>`} <button class="mini sm" data-say="${esc(w)}" aria-label="Listen to ${esc(w)}">${SPK}</button></li>`}).join('');
  return `<p class="muted small">The phone heard: “${esc(r.said)}”</p><p class="words" lang="es">${row}</p>${tips?`<ul class="tips">${tips}</ul>`:''}`}
function heardOk(alts,target){const tw=plain(target).split(' ').filter(Boolean);let best=0,said='';
  for(const a of alts){const aw=new Set(plain(a).split(' '));const sc=tw.filter(w=>aw.has(w)).length/Math.max(tw.length,1);if(sc>best||!said){best=Math.max(best,sc);said=a}}
  return {ok:best>=0.75,said}}

// ---------- choices ----------
function choices(it,field){const out=[it],used=new Set([it[field]]);
  for(const pool of [UNIT[it.u].items,W])for(const x of shuffle(pool)){if(out.length>=4)break;if(!used.has(x[field])){used.add(x[field]);out.push(x)}}
  return shuffle(out).map(x=>x.id)}
function tilesFor(it){const t=words(it.es),have=new Set(t.map(w=>w.toLowerCase())),extra=[];
  for(const x of shuffle(UNIT[it.u].items.concat(W.slice(0,60))))for(const w of words(x.es)){if(extra.length>=3)break;if(!have.has(w.toLowerCase())){have.add(w.toLowerCase());extra.push(w)}}
  return shuffle(t.concat(extra))}
function kindFor(it){const b=st(it)?.b||0,r=Math.random();
  if(b<=1)return r<.5?'mc':'hear';
  if(b===2)return r<.3?'mcr':r<.55?'hear':r<.8&&canBuild(it)?'build':'speak';
  return r<.3&&canType(it)?'type':r<.5?'speak':r<.7&&canBuild(it)?'build':r<.85&&canType(it)?'hearT':'mcr'}

// ---------- sessions ----------
let V='learn',curUnit=null,sess=null,fc=null,dlg=null,armed=0;
function newSess(o){sess=Object.assign({i:0,ok:0,bad:0,xp:0,again:{},done:null},o);V='practice';render();scrollTo(0,0);autoSpeak()}
function lesson(uid,li){const u=UNIT[uid],it=u.items.slice(li*LESSON,li*LESSON+LESSON);const q=[];
  it.forEach((x,j)=>{q.push({k:'new',id:x.id});q.push({k:j%2?'hear':'mc',id:x.id});if(j===2)q.push({k:'match',ids:it.slice(0,3).map(y=>y.id)})});
  const hard=shuffle(it).map(x=>({k:canBuild(x)?'build':canType(x)?'type':'mcr',id:x.id}));
  const spk=pick(it);hard.splice(1,0,{k:'speak',id:spk.id});
  const rev=shuffle(W.filter(x=>!it.includes(x)&&(due(x)||weak(x)))).slice(0,2).map(x=>({k:kindFor(x),id:x.id}));
  q.push(...hard.slice(0,4),...rev);if(it.length>=4)q.push({k:'match',ids:it.map(y=>y.id)});
  newSess({type:'lesson',unit:uid,li,title:u.name+' · lesson '+(li+1),q})}
function checkpoint(uid){const u=UNIT[uid];const ks=['build','type','hear','speak','mcr','hearT','mc'];
  const q=shuffle(u.items).slice(0,10).map((x,i)=>{let k=ks[i%ks.length];if(k==='build'&&!canBuild(x))k='hear';if((k==='type'||k==='hearT')&&!canType(x))k='mcr';return {k,id:x.id}});
  newSess({type:'cp',unit:uid,title:u.name+' · unit test',q})}
function review(){const items=shuffle(W.filter(x=>due(x)||weak(x))).slice(0,12);if(!items.length)return;
  newSess({type:'review',title:'Practice your mistakes',q:items.map(x=>({k:kindFor(x),id:x.id}))})}

// ---------- header, tabs ----------
const MAIN=()=>$('view');
function tabs(){for(const t of ['learn','talk','survival','words'])$('t-'+t).setAttribute('aria-pressed',V===t||(t==='learn'&&['unit','cards','practice'].includes(V))||(t==='talk'&&V==='dialog'))}
function head(){const l=W.filter(learned).length,s=streak(),x=xpToday();$('pbar').style.width=Math.min(100,x/S.goal*100)+'%';
  $('ptext').textContent=`${s} day${s===1?'':'s'} in a row · ${x} of ${S.goal} XP today · ${l} words learned`}
function render(){tabs();head();({learn:vLearn,unit:vUnit,cards:vCards,practice:vPractice,talk:vTalk,dialog:vDialog,survival:vSurvival,words:vWords})[V]();}

// ---------- learn path ----------
function vLearn(){const cu=curUnitObj(),mis=W.filter(x=>due(x)||weak(x)).length;
  const node=(u,li)=>{const d=lessonsDone(u),open=unlocked(u)&&li<=d,isCur=u===cu&&li===d,done=li<d;
    return `<button class="node${done?' done':''}${isCur?' cur':''}" ${open?`data-lesson="${u.id}:${li}"`:`data-locked="${u.id}"`} aria-label="Lesson ${li+1}${done?', done':isCur?', start here':open?'':', locked'}" style="margin-left:${[0,22,36,22,0,-22,-36,-22][li%8]+40}%">${done?'✓':li+1}</button>${isCur?`<span class="go" style="margin-left:${[0,22,36,22,0,-22,-36,-22][li%8]+40}%">Start</span>`:''}`};
  const unit=u=>{const d=lessonsDone(u),open=unlocked(u),cpOpen=open&&d>=u.n;
    return `<section class="u${open?'':' locked'}"><button class="uh" data-unit="${u.id}"><b>${esc(u.name)}</b><small>${unitDone(u)?'Unit complete':open?`${d} of ${u.n} lessons`:'Locked'} · see words</small></button>
     <div class="nodes">${Array.from({length:u.n},(_,i)=>node(u,i)).join('')}
     <button class="node test${unitDone(u)?' done':''}${cpOpen&&!unitDone(u)?' cur':''}" ${cpOpen||unitDone(u)?`data-cp="${u.id}"`:`data-skip="${u.id}"`} aria-label="Unit test">${unitDone(u)?'✓':'Test'}</button></div></section>`};
  MAIN().innerHTML=`<section class="hero"><div class="goalrow"><div><h2>${xpToday()>=S.goal?'Daily goal reached. ¡Genial!':'Today'}</h2><p class="muted">${cu?`Next: ${esc(cu.name)}, lesson ${lessonsDone(cu)+1>cu.n?'test':lessonsDone(cu)+1}`:'You finished every unit. ¡Enhorabuena!'}</p></div><span class="ring" style="--p:${Math.min(100,xpToday()/S.goal*100)}"><b>${xpToday()}</b><small>XP</small></span></div>
   <button class="cta" id="go">${cu?(lessonsDone(cu)<cu.n?'Start next lesson':'Take the unit test'):'Practice'}</button>
   ${mis?`<button class="btn wide" id="mist">Practice your mistakes (${mis})</button>`:''}</section>
   <div class="opts"><span class="muted">Daily goal</span>${[20,50,100].map(n=>`<button class="chip" data-goal="${n}" aria-pressed="${S.goal===n}">${n} XP</button>`).join('')}</div>
   <h3>For your trip</h3>${UNITS.filter(u=>u.part==='trip').map(unit).join('')}<h3>After the trip</h3>${UNITS.filter(u=>u.part==='after').map(unit).join('')}`;
  $('go').onclick=()=>{if(!cu)return review();lessonsDone(cu)<cu.n?lesson(cu.id,lessonsDone(cu)):checkpoint(cu.id)};
  if(mis)$('mist').onclick=review;}

function row(it){const s=st(it),lv=s?Math.min(s.b,5):0;
  return `<div class="item"><span class="lvl" aria-label="Level ${lv} of 5"><i style="width:${lv*20}%"></i></span><div><div class="es" lang="es">${esc(it.es)}${it.hard?' <span class="tag">practice more</span>':''}</div><div class="m">${esc(it.en)} · ${esc(it.say)}</div>${it.cousin?`<div class="cz">${esc(it.cousin)}</div>`:''}</div>${lis(it.es)}</div>`}
function vUnit(){const u=UNIT[curUnit];if(!u){V='learn';return render()}
  MAIN().innerHTML=`<button class="link" id="back">‹ Lesson path</button><h2 class="ut">${esc(u.name)}</h2>${u.tip?`<p class="tip">${esc(u.tip)}</p>`:''}
  <div class="row"><button class="btn" id="ucards">Flip cards</button><button class="btn yes" id="utest">${unitDone(u)?'Retake the test':'Unit test'}</button></div>
  <div class="list">${u.items.map(row).join('')}</div>`;
  $('back').onclick=()=>{V='learn';render()};$('ucards').onclick=()=>{fc={u:u.id,i:0,f:0};V='cards';render()};$('utest').onclick=()=>checkpoint(u.id);}
const ex=it=>it.ex?`<p class="ex"><span lang="es">${esc(it.ex)}</span>${lis(it.ex,'mini sm')}<br><span class="muted">${esc(it.exen)}</span></p>`:'';
const cz=it=>it.cousin?`<p class="cz">${esc(it.cousin)}</p>`:'';
function vCards(){const u=UNIT[fc?.u];if(!u){V='learn';return render()}const n=u.items.length;fc.i=(fc.i+n)%n;const it=u.items[fc.i];
  MAIN().innerHTML=`<button class="link" id="back">‹ ${esc(u.name)}</button>
  <div class="card" id="fcard" role="button" tabindex="0"><span class="count">${fc.i+1} / ${n}</span>${it.hard?'<span class="tag corner">practice more</span>':''}
   <p class="big" lang="es">${esc(it.es)}</p><p class="say">${esc(it.say)}</p>
   ${fc.f?`<div class="back"><p class="en">${esc(it.en)}</p>${it.note?`<p class="note">${esc(it.note)}</p>`:''}${cz(it)}${ex(it)}</div>`:'<p class="hint">Tap the card to flip it</p>'}
   ${ear(it.es)}</div>
  <div class="nav"><button id="prev">‹ Back</button><button id="next">Next ›</button></div>`;
  $('back').onclick=()=>{V='unit';render()};$('prev').onclick=()=>{fc.i--;fc.f=0;render()};$('next').onclick=()=>{fc.i++;fc.f=0;render()};
  $('fcard').onclick=e=>{if(e.target.closest('[data-say],[data-slow]'))return;fc.f=fc.f?0:1;render()};}

// ---------- exercises ----------
const LABEL={mc:'What does it mean?',mcr:'Pick the Spanish',hear:'Listen and pick what you hear',type:'Write it in Spanish',hearT:'Listen and write what you hear',build:'Tap the words to build it',speak:'Say it out loud',match:'Match the pairs'};
function vPractice(){if(!sess){V='learn';return render()}const s=sess;
  if(s.i>=s.q.length)return vEnd();
  const step=s.q[s.i],it=BYID[step.id];if(step.k!=='match'&&!it){s.i++;return vPractice()}
  const top=`<div class="ptop"><button class="link" id="stop" aria-label="Stop the lesson">✕</button><div class="pbar"><i style="width:${s.i/s.q.length*100}%"></i></div><span class="xpn">${s.xp} XP</span></div>`;
  const a=s.done;let body='';
  if(step.k==='new')body=`<p class="lbl">New phrase</p><div class="card">${it.hard?'<span class="tag corner">practice more</span>':''}<p class="big" lang="es">${esc(it.es)}</p><p class="say">${esc(it.say)}</p><div class="back"><p class="en">${esc(it.en)}</p>${it.note?`<p class="note">${esc(it.note)}</p>`:''}${cz(it)}${ex(it)}</div>${ear(it.es)}</div>
    <button class="btn wide" id="trysay">${MIC} Try saying it</button><div id="sayzone"></div><button class="cta" id="got">Continue</button>`;
  else if(step.k==='mc'||step.k==='mcr'||step.k==='hear'){const f=step.k==='mc'?'en':'es';s.opts=s.opts||choices(it,f);
    const prompt=step.k==='mc'?`<p class="big" lang="es">${esc(it.es)}</p>${ear(it.es)}`:step.k==='mcr'?`<p class="big">${esc(it.en)}</p>`:`${ear(it.es)}`;
    body=`<p class="lbl">${LABEL[step.k]}</p><div class="card sm">${prompt}</div><div class="choices">${s.opts.map(id=>{const x=BYID[id],c=a?(id===it.id?' right':(id===a.pick?' wrong':'')):'';
      return `<button class="choice${c}" data-pick="${id}" ${a?'disabled':''} ${f==='es'?'lang="es"':''}>${esc(x[f])}</button>`}).join('')}</div>`}
  else if(step.k==='type'||step.k==='hearT'){body=`<p class="lbl">${LABEL[step.k]}</p><div class="card sm">${step.k==='type'?`<p class="big">${esc(it.en)}</p>`:ear(it.es)}</div>
    <form id="tf" class="tf"><input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="es" placeholder="Type in Spanish" value="${esc(s.typed||'')}" ${a?'disabled':''}>
    ${a?'':'<p class="muted small">Accents are fine to skip.</p><div class="row"><button class="btn" type="button" id="idk">Show me</button><button class="btn yes" id="chk">Check</button></div>'}</form>`}
  else if(step.k==='build'){s.tiles=s.tiles||tilesFor(it);s.used=s.used||[];
    body=`<p class="lbl">${LABEL.build}</p><div class="card sm"><p class="big">${esc(it.en)}</p></div>
    <div class="ansline" id="ansline">${s.used.map((ti,j)=>`<button class="tile" data-un="${j}" ${a?'disabled':''} lang="es">${esc(s.tiles[ti])}</button>`).join('')||'<span class="muted">Tap the words below</span>'}</div>
    <div class="bank">${s.tiles.map((w,ti)=>`<button class="tile${s.used.includes(ti)?' gone':''}" data-tile="${ti}" ${a||s.used.includes(ti)?'disabled':''} lang="es">${esc(w)}</button>`).join('')}</div>
    ${a?'':`<button class="cta" id="bchk" ${s.used.length?'':'disabled'}>Check</button>`}`}
  else if(step.k==='speak')body=`<p class="lbl">${LABEL.speak}</p><div class="card sm"><p class="big" lang="es">${esc(it.es)}</p><p class="say">${esc(it.say)}</p><p class="muted">${esc(it.en)}</p>${ear(it.es)}</div><div id="spz"></div>`;
  else if(step.k==='match'){if(!s.m){const ids=step.ids.filter(id=>BYID[id]);s.m={L:shuffle(ids),R:shuffle(ids),ok:[],miss:[],sel:null}}const m=s.m;
    body=`<p class="lbl">${LABEL.match}</p><div class="match"><div>${m.L.map(id=>`<button class="mt${m.ok.includes(id)?' ok':''}${m.sel&&m.sel.s==='L'&&m.sel.id===id?' sel':''}" data-ml="${id}" ${m.ok.includes(id)?'disabled':''} lang="es">${esc(BYID[id].es)}</button>`).join('')}</div>
     <div>${m.R.map(id=>`<button class="mt${m.ok.includes(id)?' ok':''}${m.sel&&m.sel.s==='R'&&m.sel.id===id?' sel':''}${m.flash===id?' bad':''}" data-mr="${id}" ${m.ok.includes(id)?'disabled':''}>${esc(BYID[id].en)}</button>`).join('')}</div></div>`}
  MAIN().innerHTML=top+body+(a?fb(it,a,step.k):'');
  $('stop').onclick=()=>{sess=null;V='learn';render()};
  if(a){$('nx').onclick=next;$('fbk')?.scrollIntoView?.({block:'nearest'});return}
  wire(step,it)}
function wire(step,it){const s=sess;
  if(step.k==='new'){$('got').onclick=()=>{if(!S.p[it.id]){S.p[it.id]={b:0,d:today()};save()}next()};
    $('trysay').onclick=()=>{$('trysay').remove();recZone($('sayzone'),it.es)}}
  else if(step.k==='mc'||step.k==='mcr'||step.k==='hear')MAIN().querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>answer(it,b.dataset.pick===it.id,'',b.dataset.pick));
  else if(step.k==='type'||step.k==='hearT'){const inp=$('ans');inp.oninput=()=>s.typed=inp.value;
    $('tf').onsubmit=e=>{e.preventDefault();check(it,inp.value)};$('idk').onclick=()=>answer(it,false,'')}
  else if(step.k==='build'){MAIN().querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{s.used.push(+b.dataset.tile);render()});
    MAIN().querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>{s.used.splice(+b.dataset.un,1);render()});
    $('bchk').onclick=()=>{const got=s.used.map(i=>s.tiles[i]).join(' ');const ok=plain(got)===plain(words(it.es).join(' '));answer(it,ok,ok?'':'You built: '+got)}}
  else if(step.k==='speak')recZone($('spz'),it.es,(ok,msg)=>answer(it,ok,msg||(ok?'Nice and clear.':'Listen again and keep practising.')));
  else if(step.k==='match'){const m=s.m;
    const tap=(side,id)=>{if(!m.sel||m.sel.s===side){m.sel={s:side,id};m.flash=null;if(side==='L')speak(BYID[id].es);return render()}
      if(m.sel.id===id){m.ok.push(id);if(side==='L')speak(BYID[id].es)}else{m.miss.push(m.sel.id,id);m.flash=side==='R'?id:m.sel.id}m.sel=null;
      if(m.ok.length===m.L.length){const ok=m.miss.length===0;m.L.forEach(x=>grade(BYID[x],!m.miss.includes(x)));const pts=ok?10:5;s.xp+=pts;addXp(pts);ok?s.ok++:s.bad++;s.done={ok,msg:ok?'All pairs matched.':'All matched. A few took a second try.'}}render()};
    MAIN().querySelectorAll('[data-ml]').forEach(b=>b.onclick=()=>tap('L',b.dataset.ml));MAIN().querySelectorAll('[data-mr]').forEach(b=>b.onclick=()=>tap('R',b.dataset.mr))}}
function fb(it,a,k){const head=a.ok?pick(GOOD):pick(OOPS);
  const sol=k==='match'?'':`<p lang="es" class="es2">${esc(it.es)} ${lis(it.es,'mini sm')}</p><p class="muted">${esc(it.en)}${it.note?' · '+esc(it.note):''}</p>${cz(it)}${ex(it)}`;
  return `<div class="fbk ${a.ok?'good':'bad'}" id="fbk"><p><b>${head}</b> ${esc(a.msg||'')}</p>${sol}<button class="cta ${a.ok?'okb':'badb'}" id="nx">Continue</button></div>`}
function check(it,v){const t=v.trim();if(!t)return;let ok=false,msg='';
  if(norm(t)===norm(it.es))ok=true;
  else if(plain(t)===plain(it.es)){ok=true;msg='Watch the accents.'}
  else if(noArt(plain(t))===noArt(plain(it.es))){ok=true;msg='Remember the little word in front.'}
  if(!ok)msg='You wrote “'+t+'”.';answer(it,ok,msg)}
function answer(it,ok,msg,pk){const s=sess;grade(it,ok);if(ok){s.ok++;s.xp+=10;addXp(10)}else s.bad++;
  if(!ok&&!s.again[it.id]){s.again[it.id]=1;s.q.push({k:'mc',id:it.id})}
  s.done={ok,msg,pick:pk};render();speak(it.es)}
function next(){const s=sess;s.i++;s.done=null;s.opts=null;s.typed='';s.tiles=null;s.used=null;s.sp=null;s.m=null;render();autoSpeak()}
function autoSpeak(){const s=sess;const x=s&&s.q[s.i];if(x&&['new','mc','hear','hearT'].includes(x.k)&&BYID[x.id])speak(BYID[x.id].es)}
function vEnd(){const s=sess;let title='Lesson complete!',sub='';const total=s.ok+s.bad,acc=total?Math.round(s.ok/total*100):100;
  if(!s.fin){s.fin=1;if(s.type==='lesson'){S.done[s.unit]=Math.max(S.done[s.unit]||0,s.li+1);s.xp+=5;addXp(5)}
    if(s.type==='cp'){s.pass=acc>=80;if(s.pass){S.cp[s.unit]=1;s.xp+=20;addXp(20)}}save()}
  if(s.type==='cp'){title=s.pass?'Unit test passed!':'So close';sub=s.pass?'The next unit is open. ¡Enhorabuena!':'You need 80% to pass. Have another look at the words and try again.'}
  if(s.type==='review'){title='Practice done';sub='The words you missed will come back again soon.'}
  const sk=streak();if(sk>(S.best||0)){S.best=sk;save()}
  MAIN().innerHTML=`<section class="hero endc"><h2>${title}</h2><div class="stats"><div><b>${s.xp}</b><small>XP</small></div><div><b>${acc}%</b><small>right</small></div><div><b>${sk}</b><small>day streak</small></div></div>
   <p class="muted">${esc(sub||(xpToday()>=S.goal?'You reached your daily goal. ¡Fenomenal!':`${S.goal-xpToday()} XP to go for your daily goal.`))}</p>
   <button class="cta" id="home">Continue</button>${s.type==='lesson'?'<button class="btn wide" id="totalk">Try a conversation</button>':''}</section>`;
  $('home').onclick=()=>{sess=null;V='learn';render();scrollTo(0,0)};if($('totalk'))$('totalk').onclick=()=>{sess=null;V='talk';render()}}

// ---------- conversations ----------
function vTalk(){MAIN().innerHTML=`<h2 class="ut">Conversations</h2><p class="tip">Real moments from your trip. Listen to each line, then pick your answer and say it out loud.</p>`+
  DLG.map(d=>`<button class="unit" data-dlg="${d.id}"><span><b>${esc(d.name)}</b><small>${d.lines.length} lines${S.dl[d.id]?` · done ${S.dl[d.id]} time${S.dl[d.id]>1?'s':''}`:''}</small></span></button>`).join('')}
function vDialog(){const d=DLG.find(x=>x.id===dlg?.id);if(!d){V='talk';return render()}const g=dlg;
  const bub=(who,es,en)=>`<div class="bub ${who}"><p lang="es">${esc(es)} ${lis(es,'mini sm')}</p><p class="muted small">${esc(en)}</p></div>`;
  let html=`<button class="link" id="back">‹ Conversations</button><h2 class="ut">${esc(d.name)}</h2><div class="chat">`;
  for(let i=0;i<g.i;i++){const l=d.lines[i];html+=bub('they',l.they,l.en)+bub('me',l.ok,l.okEn)}
  if(g.i<d.lines.length){const l=d.lines[g.i];g.opts=g.opts||shuffle([l.ok,...l.bad]);
    html+=`<div class="bub they"><p lang="es">${esc(l.they)} ${lis(l.they,'mini sm')}${slowBtn(l.they)}</p>${g.show?`<p class="muted small">${esc(l.en)}</p>`:'<button class="link small" id="showen">Show English</button>'}</div></div>`;
    if(g.got){html+=bub('me',l.ok,l.okEn)+`<button class="btn wide" id="trysay">${MIC} Say your answer</button><div id="sayzone"></div><button class="cta" id="dnext">Continue</button>`}
    else html+=`<p class="lbl">Your answer</p><div class="choices">${g.opts.map((o,j)=>`<button class="choice${g.wrong.includes(j)?' wrong':''}" data-opt="${j}" ${g.wrong.includes(j)?'disabled':''} lang="es">${esc(o)}</button>`).join('')}</div>${g.wrong.length?`<p class="muted">${pick(['Not that one. Try another.','Close. Have another look.'])}</p>`:''}`}
  else{html+=`</div><section class="hero endc"><h2>${pick(GOOD)}</h2><p class="muted">Conversation done. Try it again and say every answer out loud.</p><button class="cta" id="dagain">Again</button><button class="btn wide" id="dall">All conversations</button></section>`}
  MAIN().innerHTML=html;$('back').onclick=()=>{dlg=null;V='talk';render()};
  if(g.i>=d.lines.length){$('dagain').onclick=()=>{dlg={id:d.id,i:0,wrong:[],got:0};render();speak(d.lines[0].they)};$('dall').onclick=()=>{dlg=null;V='talk';render()};return}
  const l=d.lines[g.i];
  if($('showen'))$('showen').onclick=()=>{g.show=1;render()};
  MAIN().querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const j=+b.dataset.opt;if(g.opts[j]===l.ok){g.got=1;if(!g.wrong.length)addXp(5);speak(l.ok)}else g.wrong.push(j);render()});
  if($('dnext'))$('dnext').onclick=()=>{g.i++;g.got=0;g.wrong=[];g.opts=null;g.show=0;if(g.i>=d.lines.length){S.dl[d.id]=(S.dl[d.id]||0)+1;addXp(10)}render();const n=d.lines[g.i];if(n)speak(n.they)};
  if($('trysay'))$('trysay').onclick=()=>{$('trysay').remove();recZone($('sayzone'),l.ok)};}

// ---------- survival, words ----------
function vSurvival(){MAIN().innerHTML=`<h2 class="ut">Survival phrases</h2><p class="tip">Your quick sheet for the café table, the taxi and the station.</p>`+
  SURVIVAL.map(([g,l])=>`<h3>${esc(g)}</h3><div class="sv">${l.map(es=>{const it=W.find(x=>x.es===es);if(!it)return '';return `<div class="svr"><div><div class="sves" lang="es">${esc(it.es)}</div><div class="m">${esc(it.en)} · ${esc(it.say)}</div></div>${lis(it.es)}</div>`}).join('')}</div>`).join('')}
function vWords(){const q=$('q')?.value||'';MAIN().innerHTML=`<input id="q" type="search" placeholder="Search Spanish or English" value="${esc(q)}" autocomplete="off" autocapitalize="off"><div class="list" id="wl"></div>`;
  const draw=()=>{const k=plain($('q').value);const hits=W.filter(it=>!k||plain(it.es).includes(k)||it.en.toLowerCase().includes(k));
    $('wl').innerHTML=hits.length?hits.map(row).join(''):'<p class="muted">No word matches that yet.</p>'};
  $('q').oninput=draw;draw()}

// ---------- events ----------
document.addEventListener('click',e=>{const t=e.target;
  const b=t.closest('[data-say]');if(b){e.stopPropagation();speak(b.dataset.say);return}
  const sl=t.closest('[data-slow]');if(sl){e.stopPropagation();speak(sl.dataset.slow,true);return}
  const ls=t.closest('[data-lesson]');if(ls){const [u,li]=ls.dataset.lesson.split(':');lesson(u,+li);return}
  const cp=t.closest('[data-cp]');if(cp){checkpoint(cp.dataset.cp);return}
  const sk=t.closest('[data-skip]');if(sk){checkpoint(sk.dataset.skip);return}
  const lk=t.closest('[data-locked]');if(lk){const u=UNIT[lk.dataset.locked];lk.blur();lk.insertAdjacentHTML('afterend',`<p class="muted small lockmsg">Finish the lesson before this one first, or take the unit test to jump ahead.</p>`);setTimeout(()=>document.querySelectorAll('.lockmsg').forEach(x=>x.remove()),2500);return}
  const u=t.closest('[data-unit]');if(u){curUnit=u.dataset.unit;V='unit';render();scrollTo(0,0);return}
  const dg=t.closest('[data-dlg]');if(dg){const d=DLG.find(x=>x.id===dg.dataset.dlg);dlg={id:d.id,i:0,wrong:[],got:0};V='dialog';render();scrollTo(0,0);speak(d.lines[0].they);return}
  const gl=t.closest('[data-goal]');if(gl){S.goal=+gl.dataset.goal;save();render()}},true);
for(const t of ['learn','talk','survival','words'])$('t-'+t).onclick=()=>{if(V==='practice'&&sess&&t==='learn')return render();V=t;render();scrollTo(0,0)};
$('slow').onclick=()=>{S.slow=S.slow?0:1;save();$('slow').setAttribute('aria-pressed',!!S.slow)};
if($('auto')){if(!SR)$('auto').hidden=true;$('auto').onclick=()=>{S.auto=S.auto?0:1;save();$('auto').setAttribute('aria-pressed',!!S.auto);render()}}
$('reset').onclick=()=>{if(!armed){armed=1;$('reset').textContent='Tap again to reset all progress';setTimeout(()=>{armed=0;$('reset').textContent='Reset progress'},4000);return}
  S={p:{},days:[],best:0,newPer:7,slow:S.slow,auto:S.auto,xp:{},goal:S.goal,done:{},cp:{},dl:{}};save();armed=0;$('reset').textContent='Reset progress';sess=null;V='learn';render()};
if(!synth||!window.SpeechSynthesisUtterance)$('nospeech').hidden=false;

// keep the screen if the page reloads with a new version
const h=window.claude?.hot;
h?.snapshot?.(()=>({V,curUnit,sess,fc,dlg}));
const boot=d=>{if(d&&d.V){V=d.V;curUnit=d.curUnit;sess=d.sess;fc=d.fc;dlg=d.dlg}$('slow').setAttribute('aria-pressed',!!S.slow);if($('auto'))$('auto').setAttribute('aria-pressed',!!S.auto);render()};
h?.ready?h.ready(boot):boot(h?.data??{});
}
