{
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=n=>Math.floor(Math.random()*n);
const shuf=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- saved data (this phone only)
const KEY='padkos1',D={best:{},seen:{},flags:[],topics:null,rating:1.4,players:null,custom:[],word:null,wstreak:0,wlast:0,level:1,share:null,dev:null,out:[]};
try{Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const best=(k,v)=>{const n=v>(D.best[k]||0);if(n)D.best[k]=v;save();return n};
// ---------- result sharing: only after the player says yes. Rounds wait on the phone until there is signal.
const WEB=/\.github\.io$|^localhost$/.test(location.hostname);
const FORM='https://docs.google.com/forms/d/e/1FAIpQLSc9H15e4kSW2R4Z-zBebfhqfKirWO81UZH8DRejt_5S0Pc8iw/formResponse';
const FIELD={player:'entry.335523889',dev:'entry.1104675767',game:'entry.183368929',score:'entry.1466316643',ans:'entry.29136461',at:'entry.746452366'};
let busy=false;
async function flush(){if(busy||!WEB)return;busy=true;try{for(;;){const m=D.out.find(x=>x.req||D.share);if(!m)break;const b=new URLSearchParams();for(const k in FIELD)b.set(FIELD[k],m[k]);await fetch(FORM,{method:'POST',mode:'no-cors',body:b});D.out=D.out.filter(x=>x!==m);save()}}catch(e){}busy=false}
function report(game,score,ans,player){if(!WEB||D.share===false)return;D.dev=D.dev||Math.random().toString(36).slice(2,8);D.out.push({player:player||D.share||'',dev:D.dev,game,score:String(score),ans:ans||'',at:new Date().toISOString()});D.out=D.out.slice(-200);save();flush()}
addEventListener('online',flush);
const log=(o,id,ok)=>{if(id[0]!=='_')(o.log=o.log||[]).push(id+(ok?'+':'-'))};
// ---------- question packs. Line: difficulty|question|right answer|wrong|wrong|wrong
const parse=p=>p.q.trim().split('\n').map((l,i)=>{const a=l.split('|').map(x=>x.trim());return a.length===6&&/^[123]$/.test(a[0])&&a.every(Boolean)&&new Set(a.slice(2)).size===4?{id:p.id+i.toString(36).padStart(2,'0'),d:+a[0],q:a[1],a:a[2],o:a.slice(2),pack:p.id}:null}).filter(Boolean);
let ALL=[],BY={},Q={};
const load=()=>{ALL=[...PACKS,...D.custom].map(p=>({...p,items:parse(p)}));BY=Object.fromEntries(ALL.map(p=>[p.id,p]));Q=Object.fromEntries(ALL.flatMap(p=>p.items).map(q=>[q.id,q]));if(D.topics)D.topics=D.topics.filter(t=>BY[t]);if(D.players)D.players.forEach(p=>p.fav=p.fav.filter(t=>BY[t]))};
load();
const topics=()=>D.topics&&D.topics.length?D.topics:ALL.map(p=>p.id);
// least-seen question from the packs, closest to the wanted difficulty
function pick(packs,want,used){
  const pk=shuf(packs)[0];let c=BY[pk].items.filter(q=>!used.includes(q.id)&&!D.flags.includes(q.id));
  if(!c.length)c=packs.flatMap(p=>BY[p].items).filter(q=>!used.includes(q.id));
  if(!c.length)c=packs.flatMap(p=>BY[p].items);
  const sc=q=>(D.seen[q.id]||0)*2+Math.abs(q.d-want)+Math.random()*.9;
  return c.map(q=>[sc(q),q]).sort((a,b)=>a[0]-b[0])[0][1].id}
let S={v:'home'},tick=null,wait=null;
const go=s=>{clearInterval(tick);clearTimeout(wait);S=s;draw();scrollTo(0,0)};
let tt;const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',2600)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m||'Copied')}catch(e){S.copy=t;draw();toast('Press and hold the text to copy it')}};
const copyBox=()=>S.copy?`<textarea id="copybox" readonly rows="4">${esc(S.copy)}</textarea>`:'';
const top=(t,r='')=>`<div class="top"><button data-a="home" aria-label="Back to the tin">‹ Tin</button><span>${t}</span><span style="min-width:52px;text-align:right;padding-right:8px">${r}</span></div>`;
const B=(a,t,c='',x='')=>`<button class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
const chips=(on,act,x='')=>`<div class="chips">${ALL.map(p=>`<button class="chip" data-a="${act}" data-k="${esc(p.id)}" ${x} aria-pressed="${on.includes(p.id)}">${esc(p.name)}</button>`).join('')}</div>`;
// ---------- pictures
const seg=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-17 0Q0-26 17 0Q0 9-17 0Z" fill="#f7a13a"/><path d="M-11-2Q0-19 11-2" fill="none" stroke="#ffd08a" stroke-width="3" stroke-linecap="round"/></g>`;
const half=x=>`<g transform="translate(${x} 0)"><path d="M4 104L70 24Q76 18 82 24L148 104Z" fill="#8a4b1d" opacity=".22" transform="translate(5 7)"/><path d="M2 100L68 20Q75 13 82 20L148 100Q150 106 142 106H8Q0 106 2 100Z" fill="#b9702f"/><path d="M18 96L75 28L132 96Z" fill="#fbe7bd"/><path d="M12 74q12 9 24 0t24 0t24 0t24 0t30 2l6 10H4z" fill="#58a83c"/><path d="M6 83H144L150 92H0Z" fill="#d8352a"/><path d="M4 91H146L148 98H2Z" fill="#ffc93f"/><path d="M52 66h.1M75 48h.1M96 64h.1M74 64h.1" stroke="#dfbd80" stroke-width="5" stroke-linecap="round"/></g>`;
const ART={
tr:`<svg viewBox="0 0 340 118" aria-hidden="true">${half(14)}${half(176)}</svg>`,
tl:`<svg viewBox="0 0 160 110" aria-hidden="true"><ellipse cx="66" cy="98" rx="48" ry="8" fill="#b6bfdc"/><circle cx="64" cy="56" r="42" fill="#ee7d1b"/><path d="M34 36a36 36 0 0 1 26-15" stroke="#ffbf73" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M96 84A42 42 0 0 1 40 91q34 2 56-7z" fill="#c95c0b"/><path d="M64 16q14-20 36-10q-12 17-36 10z" fill="#3d8b37"/><path d="M62 20l3-10" stroke="#6b4a1f" stroke-width="4" stroke-linecap="round"/>${seg(124,62,8)}${seg(132,88,-14)}${seg(104,97,6)}</svg>`,
nu:`<svg viewBox="0 0 160 110" aria-hidden="true">${[[48,52,-14],[112,60,12]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="3" cy="7" rx="33" ry="42" fill="#b6bfdc"/><ellipse rx="33" ry="42" fill="#fff"/><path d="M-26-10Q-20-34 0-36" stroke="#eef0f7" stroke-width="5" fill="none"/><circle cy="8" r="19" fill="#f5a81c"/><path d="M-11 4a12 12 0 0 1 10-8" stroke="#ffd977" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12-22h.1M-9-25h.1M18-8h.1" stroke="#333a5c" stroke-width="3.5" stroke-linecap="round"/></g>`).join('')}</svg>`,
wo:`<svg viewBox="0 0 340 112" aria-hidden="true"><ellipse cx="170" cy="94" rx="142" ry="9" fill="#b6bfdc"/>${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${50+i*40} ${i%2?62:52}) rotate(${i%2?-34:34})"><ellipse rx="37" ry="20" fill="#a9560f"/><ellipse cy="-3" rx="35" ry="16" fill="#dc8a22"/><path d="M-22-8Q0-18 20-9" stroke="#ffd98e" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join('')}<path d="M296 78q8 12 0 16q-8-4 0-16z" fill="#f2b233"/></svg>`};
// ---------- views
const day=()=>{const n=new Date();return Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)};
const V={};
V.home=()=>{const done=D.word&&D.word.day===day()&&D.word.over;return `<div class="mast home"><h1>Padkos</h1><p>Small games for the road. Pick a snack.</p></div>
<div class="tin"><button class="w" data-a="trivia">${ART.tr}<b>Trivia</b><span>${D.best.ten?'Best ten: '+D.best.ten:ALL.length+' topics'}</span></button>
<button data-a="time">${ART.tl}<b>Timeline</b><span>${D.best.time?'Best run: '+D.best.time:'What came first?'}</span></button>
<button data-a="nums">${ART.nu}<b>Numbers</b><span>${D.best.nums?'Solved: '+D.best.nums:'Hit the target'}</span></button>
<button class="w" data-a="word">${ART.wo}<b>Daily word</b><span>${done?(D.wstreak?'Done today. Streak: '+D.wstreak:'Done today'):'Today’s is waiting'}</span></button></div>
<div class="row">${B('party','Pass and play')}${B('enter','Challenge code')}</div>${B('packs','Topics and requests','alt')}`};
V.ask=()=>`<div class="mast home"><h1>Padkos</h1></div><div class="card"><h2>Help make better questions?</h2><p>If you say yes, the game sends your nickname, your scores and which questions you got right or wrong to the person who runs Padkos, starting with what you have just played. They go into a private Google sheet and are used to pitch new questions at the right level.</p><p>In pass and play, other players show up only as “guest”. You can stop at any time under Topics.</p><input type="text" id="nick" maxlength="14" placeholder="Your nickname" aria-label="Your nickname" autocomplete="off">${B('yes','Yes, share my results')}${B('no','No thanks','alt')}</div>`;
V.trivia=()=>`${top('Trivia')}<div class="card"><h2>What are you hungry for?</h2><p class="soft">Tap topics to switch them on or off.</p>${chips(topics(),'topic')}
<div class="row"><button class="link" data-a="allt">All topics</button><button class="link" data-a="onet">Surprise me with one</button></div>${B('ten','Ten questions, no rush')}${B('blitz','90-second blitz','alt')}<p class="soft">Best ten: ${D.best.ten||0}. Best blitz: ${D.best.blitz||0}. Questions get harder as you get better.</p></div>`;
const newQ=id=>{D.seen[id]=(D.seen[id]||0)+1;save();return{id,o:shuf(Q[id].o),hit:null}};
const PT={1:100,2:150,3:200};
function start(mode,ids){const s={v:'quiz',mode,ids:ids||[],given:!!ids,n:0,score:0,right:0,run:0,used:[],left:90};nextQ(s);go(s)}
function nextQ(s){let id;
  if(s.mode==='party'){const p=s.players[s.turn],w=s.k===2&&s.wild;const rest=ALL.map(x=>x.id).filter(x=>!p.fav.includes(x));id=pick(!w&&p.fav.length?p.fav:rest.length?rest:p.fav,[1,1.6,2.6][p.lvl],s.used)}
  else id=s.given?s.ids[s.n]:pick(topics(),D.rating+(Math.random()-.45)*3,s.used);
  s.used.push(id);s.cur=newQ(id)}
const tell=q=>`<div class="more">${FACTS[q.id]?`<p>${esc(FACTS[q.id])}</p>`:''}${navigator.onLine===false?(FACTS[q.id]?'':'<p>Looking this one up needs signal.</p>'):`<a href="https://www.google.com/search?q=${encodeURIComponent(q.q+' '+q.a)}" target="_blank" rel="noopener">${FACTS[q.id]?'Read more online':'Look it up online'}</a>`}</div>`;
V.quiz=()=>{const c=S.cur,q=Q[c.id],p=S.mode==='party'?S.players[S.turn]:null,blz=S.mode==='blitz';
return `${top(p?esc(p.name):blz?`<span id="clock">${Math.ceil(S.left)} s</span>`:`${S.n+1} of 10`,p?p.score:S.score)}<div class="card"><div class="bar"><i id="fill" style="width:${p?(S.k+1)/3*100:blz?S.left/90*100:(S.n+1)*10}%"></i></div>
<div class="row sp soft"><b>${esc(BY[q.pack].name)}${p&&S.wild&&S.k===2&&p.fav.length?' (wildcard)':''}</b><span>${['','Easy','Medium','Hard'][q.d]}</span></div><p class="q">${esc(q.q)}</p>
<div class="stack">${c.o.map((o,i)=>`<button class="opt ${c.hit!==null?(o===q.a?'good':i===c.hit?'bad':''):''}" data-a="ans" data-i="${i}" ${c.hit!==null?'disabled':''}>${esc(o)}<span>${c.hit===null?'':o===q.a?'✓':i===c.hit?'✗':''}</span></button>`).join('')}</div>
${!blz&&c.hit!==null?(c.more?tell(q):B('more','Tell me more','alt')):''}${blz?'':`<div class="row sp" style="min-height:48px">${c.hit===null?'':`<button class="link" data-a="flag">${D.flags.includes(q.id)?'Flagged':'Looks wrong?'}</button>${B('next','Next')}`}</div>`}</div>`};
function clock(){clearInterval(tick);let last=Date.now();tick=setInterval(()=>{if(S.v!=='quiz')return clearInterval(tick);const n=Date.now();S.left-=Math.min(1,(n-last)/1000);last=n;if(S.left<=0){finish();return}const c=$('#clock');if(c){c.textContent=Math.ceil(S.left)+' s';$('#fill').style.width=S.left/90*100+'%'}},200)}
function finish(){report(S.mode==='blitz'?'blitz':S.given?'challenge':'ten',S.score,(S.log||[]).join(' '));const k=S.mode==='blitz'?'blitz':'ten',nb=S.score>0&&best(k,S.score);go({v:'done',mode:S.mode,score:S.score,right:S.right,n:S.mode==='blitz'?S.n:10,nb,used:S.used,vs:S.vs})}
const code=()=>'c-'+S.score.toString(36)+'-'+S.used.join('');
V.done=()=>{const can=S.mode==='ten'&&S.used.every(i=>/^[a-z][0-9a-z]{2}$/.test(i)&&PACKS.some(p=>p.id===i[0]));const v=S.vs;
return `${top(S.mode==='blitz'?'Blitz':'Ten questions')}<div class="card"><h2>${v!=null?(S.score>v?'You won!':S.score===v?'Dead heat':'They got you'):S.nb?'New best!':S.right>=S.n*.7&&S.n?'Well fed':'Not bad'}</h2><p class="big">${S.score}</p><p>${S.right} right out of ${S.n}.${v!=null?' Score to beat was '+v+'.':''}</p>
${can?B('share',v!=null?'Send your score back':'Challenge someone')+copyBox():''}${B(S.mode==='blitz'?'blitz':'ten','Play again',can?'alt':'')}${B('trivia','Change topics','alt')}</div>`};
V.enter=()=>`${top('Challenge')}<div class="card"><h2>Enter a challenge</h2><p>Paste the message or code a friend sent you. You get the same ten questions.</p><textarea id="code" rows="3" placeholder="c-…">${esc(S.t||'')}</textarea>${B('accept','Play it')}</div>`;
function readCode(t){const m=/c-([0-9a-z]{1,4})-((?:[a-z][0-9a-z]{2}){10})(?![0-9a-z])/.exec(t||'');if(!m)return null;const ids=m[2].match(/.{3}/g);return ids.every(i=>Q[i])?{vs:parseInt(m[1],36),ids}:null}
V.vs=()=>`${top('Challenge')}<div class="card"><h2>Someone scored ${S.c.vs}</h2><p>Same ten questions, no clock. Easy is worth 100, medium 150, hard 200, and a streak adds a bonus.</p>${B('playvs','Beat that')}</div>`;
// ---------- pass and play
const LV=['Go easy','Normal','Tough'];
V.party=()=>{const P=D.players;return `${top('Pass and play')}<div class="card"><h2>Who’s playing?</h2><p>Everyone picks their own topics and level. Each turn is three questions, and every right answer is worth one point. For a duel on one topic, give everyone the same favourite and switch wildcards off.</p>
${P.map((p,i)=>`<div class="pl"><div class="row"><span class="num">${i+1}</span><input type="text" id="n${i}" data-n="${i}" maxlength="14" value="${esc(p.name)}" aria-label="Name of player ${i+1}">${P.length>2?`<button class="link" data-a="rm" data-i="${i}">Remove</button>`:''}</div>
<div class="chips">${LV.map((l,j)=>`<button class="chip" data-a="lvl" data-i="${i}" data-j="${j}" aria-pressed="${p.lvl===j}">${l}</button>`).join('')}</div><p class="soft">Favourite topics${p.fav.length?'':' (none picked: anything goes)'}</p>${chips(p.fav,'fav',`data-i="${i}"`)}</div>`).join('')}
${P.length<6?B('add','Add a player','alt'):''}<div class="row sp"><b>Rounds</b><div class="chips">${[2,3,5].map(r=>`<button class="chip" data-a="rounds" data-j="${r}" aria-pressed="${(D.rounds||3)===r}">${r}</button>`).join('')}</div></div><div class="row sp"><b>Wildcard questions</b><button class="chip" data-a="wild" aria-pressed="${D.wild!==false}">${D.wild!==false?'On':'Off'}</button></div>${B('deal','Start')}</div>`};
V.pass=()=>{const p=S.g.players[S.g.turn];return `${top(`Round ${S.g.round} of ${S.g.rounds}`)}<div class="card"><p>Pass the phone to</p><h2 style="font-size:46px">${esc(p.name)}</h2>${board(S.g.players)}${B('turn','I’m ready')}</div>`};
const board=P=>{const m=Math.max(1,...P.map(p=>p.score));return `<div class="stack">${P.map(p=>`<div><div class="row sp"><b>${esc(p.name)}</b><b>${p.score}</b></div><div class="bar"><i style="width:${p.score/m*100}%"></i></div></div>`).join('')}</div>`};
V.pend=()=>{const P=[...S.players].sort((a,b)=>b.score-a.score),w=P.filter(p=>p.score===P[0].score);return `${top('Final score')}<div class="card"><h2>${w.length>1?'A tie: '+w.map(p=>esc(p.name)).join(' and '):esc(w[0].name)+' wins!'}</h2>${board(P)}${B('deal','Rematch')}${B('party','Change players','alt')}</div>`};
// ---------- timeline
const yr=y=>y<0?-y+' BC':y<1000?'AD '+y:y;
function newTime(run){run=run||0;const by=EVENTS.map((e,i)=>i).filter(i=>run<6||EVENTS[i].y>1450).sort((a,b)=>EVENTS[a].y-EVENTS[b].y),w=run<3?by.length:run<6?30:run<10?16:9,f=R(by.length-w+1);go({v:'time',run,ev:shuf(by.slice(f,f+w)).slice(0,5),got:[],ok:null})}
V.time=()=>{const s=[...S.ev].sort((a,b)=>EVENTS[a].y-EVENTS[b].y),ch=S.ok!==null;return `${top('Timeline','Run '+S.run)}<div class="card"><h2>${ch?(S.ok===5?'Perfect order':S.ok+' in the right place'):'Oldest first'}</h2><p class="soft">${ch?'This is the correct order.':'Tap the events from oldest to newest. Tap one again to take it back. The longer your run, the closer the dates get.'}</p>
<div class="stack">${(ch?s:S.ev).map((e,i)=>{const k=S.got.indexOf(e);return `<button class="opt ${ch?(k===i?'good':'bad'):''}" data-a="ev" data-e="${e}" ${ch?'disabled':''}><span>${EVENTS[e].t}${ch?`<br><b>${yr(EVENTS[e].y)}</b>`:''}</span>${k>-1?`<span class="num">${k+1}</span>`:''}</button>`}).join('')}</div>
${ch?B('tnext',S.ok===5?'Keep the run going':'Try another five'):B('tcheck','Check my order','',S.got.length<5?'disabled':'')}</div>`};
// ---------- numbers
const OPS={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>b&&a%b===0?a/b:NaN};
function newNums(){const L=D.level;for(;;){const big=shuf([25,50,75,100]).slice(0,L?L:0),sm=shuf([1,2,3,4,5,6,7,8,9,10,...(L?[1,2,3,4,5,6,7,8,9,10]:[])]).slice(0,(L?6:4)-big.length);const ns=[...big,...sm];
  let a=shuf(ns).slice(0,[3,4,5][L]),st=[];while(a.length>1){a=shuf(a);const[x,y]=[Math.max(a[0],a[1]),Math.min(a[0],a[1])],o=shuf(['+','−','×','÷'])[0],r=OPS[o](x,y);if(!(r>0)||r>2000||(o!=='+'&&o!=='−'&&y===1)||r===x||r===y){st=null;break}st.push(`${x} ${o} ${y} = ${r}`);a=[r,...a.slice(2)]}
  if(!st)continue;const t=a[0],[lo,hi]=[[11,99],[101,499],[201,999]][L];if(t>=lo&&t<=hi&&!ns.includes(t))return go({v:'nums',t,ns,cur:ns.map(n=>n),hist:[],a:null,op:null,st,show:false,win:false})}}
V.nums=()=>`${top('Numbers','')}<div class="card"><div class="row sp"><p class="soft">Make this number</p></div><p class="big">${S.t}</p><div class="row"><div class="chips nl" style="gap:5px;flex:none">${['Easy','Medium','Hard'].map((l,j)=>`<button class="chip" data-a="nlvl" data-j="${j}" aria-pressed="${D.level===j}">${l}</button>`).join('')}</div></div>
${S.win?`<h2>Got it!</h2><div class="stack">${S.hist.map(h=>`<b>${h.s}</b>`).join('')}</div>${B('nums','Next target')}`:`<p class="soft">Tap a number, a sign, then another number. You don’t have to use them all.</p><div class="tiles">${S.cur.map((n,i)=>`<button class="tile ${S.a===i?'on':''}" data-a="n" data-i="${i}" ${n===null?'disabled':''}>${n===null?'':n}</button>`).join('')}</div>
<div class="ops">${Object.keys(OPS).map((o,i)=>`<button class="op ${S.op===o?'on':''}" data-a="op" data-o="${o}" aria-label="${['plus','minus','times','divided by'][i]}">${o}</button>`).join('')}</div>
<div class="soft" style="min-height:24px">${S.hist.map(h=>h.s).join(', ')}</div><div class="row">${B('undo','Undo','alt',S.hist.length?'':'disabled')}${B('showme',S.show?'Next target':'Show me how','alt')}</div>${S.show?`<div class="stack"><p class="soft">One way to do it:</p>${S.st.map(h=>`<b>${h}</b>`).join('')}</div>`:''}`}</div>`;
// ---------- word
const ORDER=shuf(WORDS,seeded(77));
const mark=(g,w)=>{const r=[0,0,0,0,0],l=[...w];[...g].forEach((c,i)=>{if(c===w[i]){r[i]=2;l[i]=''}});[...g].forEach((c,i)=>{const j=l.indexOf(c);if(!r[i]&&j>-1){r[i]=1;l[j]=''}});return r};
function openWord(free){if(free)return go({v:'word',free:true,w:WORDS[R(WORDS.length)],g:[],t:'',over:false});const d=day();if(!D.word||D.word.day!==d)D.word={day:d,w:ORDER[d%ORDER.length],g:[],over:false};go({v:'word',...D.word,t:''})}
V.word=()=>{const K={};S.g.forEach(g=>mark(g,S.w).forEach((m,i)=>K[g[i]]=Math.max(K[g[i]]??0,m)));const won=S.g.at(-1)===S.w;
return `${top(S.free?'Practice word':'Daily word',S.free?'':D.wstreak||'')}<div class="card"><div class="grid">${[0,1,2,3,4,5].flatMap(r=>{const g=S.g[r]||(r===S.g.length?S.t:''),m=S.g[r]?mark(g,S.w):null;return[0,1,2,3,4].map(i=>`<div class="cell ${m?'c'+m[i]:''}">${(g[i]||'').toUpperCase()}</div>`)}).join('')}</div>
${S.over?`<h2>${won?'Got it in '+S.g.length:'It was '+S.w.toUpperCase()}</h2>${S.free?'':`<p class="soft">Everyone gets the same word today. A new one arrives at midnight.</p>${B('wshare','Copy my result')}${copyBox()}`}${B('wfree','Practice with another word','alt')}`
:`<p class="soft">Green square: right letter, right place. Yellow circle: right letter, wrong place. Real words only.</p><div class="kb">${['qwertyuiop','asdfghjkl','>zxcvbnm<'].map(r=>`<div>${[...r].map(c=>c==='>'?'<button class="wide" data-a="enterw">Enter</button>':c==='<'?'<button class="wide" data-a="del" aria-label="Delete">⌫</button>':`<button class="${c in K?'c'+K[c]:''}" data-a="key" data-c="${c}">${c.toUpperCase()}</button>`).join('')}</div>`).join('')}</div>`}</div>`};
const type=c=>{if(!S.over&&S.t.length<5){S.t+=c;draw()}};
function guess(){if(S.over)return;if(S.t.length<5)return toast('Five letters needed');if(!GUESSES.has(S.t)&&!WORDS.includes(S.t))return toast(S.t.toUpperCase()+' isn’t in my word list');S.g.push(S.t);const won=S.t===S.w;S.t='';S.over=won||S.g.length===6;if(!S.free){D.word={day:S.day,w:S.w,g:S.g,over:S.over};if(S.over){D.wstreak=won?(D.wlast===S.day-1?D.wstreak+1:1):0;if(won)D.wlast=S.day;report('daily word',won?S.g.length:'missed',S.w)}save()}draw()}
// ---------- packs
const PROMPT='Write a trivia pack for my Padkos game. Topic: [your topic]. Give 30 lines and nothing else, each exactly: difficulty|question|right answer|wrong|wrong|wrong. Difficulty is 1 (easy), 2 or 3 (hard): about 10, 13 and 7 of each. One clearly correct answer, no facts that change over time, wrong answers about as long as the right one, and check every fact.';
V.packs=()=>`${top('Topics')}${WEB?`<div class="card"><h2>Ask for a topic</h2><p>Just name it: cars, baking, Taylor Swift, anything. The questions get written for you and arrive in a later update.</p><input type="text" id="want" maxlength="60" placeholder="Topic" aria-label="Topic you want" value="${esc(S.want||'')}"><input type="text" id="who" maxlength="14" placeholder="Your name" aria-label="Your name" value="${esc(S.who??(D.share||''))}">${B('want','Send request')}<p class="soft">Sends only the topic and name to the person who runs Padkos.</p></div>`:''}
<div class="card"><h2>Topics on this phone</h2><div class="stack">${ALL.map(p=>`<div class="row sp"><b>${esc(p.name)}</b><span class="soft">${p.items.length} questions ${p.id[0]==='_'?`<button class="link" data-a="rmp" data-k="${esc(p.id)}">Remove</button>`:''}</span></div>`).join('')}</div></div>
<details class="card" ${S.adv?'open':''}><summary>Advanced: add your own questions</summary><p>For people who like to tinker: copy the request, put in your topic, and give it to an AI such as Claude. Paste the list it writes here. It is added to this phone only.</p>${B('prompt','Copy the request','alt')}${copyBox()}
<input type="text" id="pname" maxlength="26" placeholder="Topic name" aria-label="Topic name" value="${esc(S.pn||'')}"><textarea id="ptext" rows="5" aria-label="Questions" placeholder="1|What colour is the sky?|Blue|Green|Red|Pink">${esc(S.pt||'')}</textarea>${B('addp','Add this topic')}</details>
${WEB?`<div class="card"><h3>Sharing results</h3><p>${D.share?`On, as ${esc(D.share)}.`:'Off. Nothing leaves this phone.'}</p>${D.share?B('no','Stop sharing','alt'):B('ask','Turn on sharing','alt')}</div>`:''}
${D.flags.length?`<div class="card"><h3>Questions you flagged</h3><p>These no longer come up.</p><div class="stack">${D.flags.filter(f=>Q[f]).map(f=>`<div class="row sp"><span>${esc(Q[f].q)}</span><button class="link" data-a="unflag" data-k="${esc(f)}">Restore</button></div>`).join('')}</div>${B('cflags','Copy the list','alt')}</div>`:''}`;
// ---------- actions
const turnOver=g=>{g.k=0;g.turn++;if(g.turn>=g.players.length){g.turn=0;g.round++}if(g.round>g.rounds){g.players.forEach(p=>report('party '+LV[p.lvl].toLowerCase(),p.score+' of '+g.rounds*3,(p.log||[]).join(' '),D.share&&p.name.toLowerCase()===D.share.toLowerCase()?D.share:'guest'));go({v:'pend',players:g.players})}else go({v:'pass',g})};
const A={
home:()=>go({v:WEB&&D.share===null&&Object.keys(D.seen).length?'ask':'home'}),
yes:()=>{const n=$('#nick').value.trim();if(!n)return toast('Type a nickname first');D.share=n;D.out.forEach(m=>m.player=m.player||n);save();flush();go({v:'home'});toast('Thanks, '+n+'!')},no:()=>{D.share=false;D.out=D.out.filter(x=>x.req);save();go({v:'home'})},ask:()=>go({v:'ask'}),trivia:()=>go({v:'trivia'}),time:()=>newTime(0),nums:newNums,word:()=>openWord(),packs:()=>go({v:'packs'}),enter:()=>go({v:'enter'}),
topic:d=>{let t=topics();t=t.includes(d.k)?t.filter(x=>x!==d.k):[...t,d.k];if(!t.length)return toast('Keep at least one topic on');D.topics=t.length===ALL.length?null:t;save();draw()},
allt:()=>{D.topics=null;save();draw()},onet:()=>{D.topics=[ALL[R(ALL.length)].id];save();draw()},
ten:()=>start('ten'),blitz:()=>{start('blitz');clock()},
ans:d=>{const c=S.cur;if(c.hit!==null)return;c.hit=+d.i;const q=Q[c.id],ok=c.o[c.hit]===q.a;
  if(S.mode==='party'){log(S.players[S.turn],c.id,ok);if(ok)S.players[S.turn].score++}
  else{log(S,c.id,ok);if(ok){S.right++;S.run++;S.score+=PT[q.d]+Math.min(5,S.run-1)*10}else S.run=0;if(!S.given){D.rating=Math.min(3,Math.max(1,D.rating+(ok?.07:-.12)));save()}}
  draw();if(S.mode==='blitz'){S.n++;const me=S;wait=setTimeout(()=>{if(S===me){nextQ(S);draw()}},ok?450:1300)}},
next:()=>{if(S.mode==='party'){S.k++;if(S.k>2)return turnOver(S)}else{S.n++;if(S.n>9)return finish()}nextQ(S);draw()},
more:()=>{S.cur.more=true;draw();document.querySelector('.more').scrollIntoView({block:'nearest'})},
flag:()=>{const i=S.cur.id;D.flags=D.flags.includes(i)?D.flags.filter(x=>x!==i):[...D.flags,i];save();draw();toast(D.flags.includes(i)?'Flagged. It won’t come up again.':'Flag removed')},
unflag:d=>{D.flags=D.flags.filter(x=>x!==d.k);save();draw()},cflags:()=>copy(D.flags.filter(f=>Q[f]).map(f=>f+' '+Q[f].q+' (answer given: '+Q[f].a+')').join('\n')),
share:()=>{const c=code(),web=/^https?:$/.test(location.protocol)&&/\.github\.io$/.test(location.hostname);copy(`I scored ${S.score} on Padkos trivia. Same ten questions, can you beat it? ${web?location.origin+location.pathname+'#'+c:'Open Padkos, tap Challenge code and paste this: '+c}`,'Challenge copied. Paste it to a friend.')},
accept:()=>{const c=readCode($('#code').value);c?go({v:'vs',c}):toast('I can’t find a challenge code in that')},
playvs:()=>{const c=S.c;start('ten',c.ids);S.vs=c.vs},
party:()=>{if(!D.players)D.players=[{name:'Player 1',lvl:1,fav:[]},{name:'Player 2',lvl:1,fav:[]}];go({v:'party'})},
add:()=>{D.players.push({name:'Player '+(D.players.length+1),lvl:1,fav:[]});save();draw()},rm:d=>{D.players.splice(+d.i,1);save();draw()},
lvl:d=>{D.players[d.i].lvl=+d.j;save();draw()},fav:d=>{const p=D.players[d.i];p.fav=p.fav.includes(d.k)?p.fav.filter(x=>x!==d.k):[...p.fav,d.k];save();draw()},rounds:d=>{D.rounds=+d.j;save();draw()},wild:()=>{D.wild=D.wild===false;save();draw()},
deal:()=>{go({v:'pass',g:{v:'quiz',mode:'party',players:D.players.map((p,i)=>({...p,name:p.name.trim()||'Player '+(i+1),score:0,log:[]})),turn:0,round:1,rounds:D.rounds||3,wild:D.wild!==false,k:0,used:[]}})},
turn:()=>{const g=S.g;nextQ(g);go(g)},
ev:d=>{const e=+d.e;S.got=S.got.includes(e)?S.got.filter(x=>x!==e):[...S.got,e];draw()},
tcheck:()=>{const s=[...S.ev].sort((a,b)=>EVENTS[a].y-EVENTS[b].y);S.ok=s.filter((e,i)=>S.got[i]===e).length;report('timeline',S.ok+' of 5',s.map(e=>EVENTS[e].y).join(' '));if(S.ok===5){S.run++;best('time',S.run)}draw()},tnext:()=>newTime(S.ok===5?S.run:0),
nlvl:d=>{D.level=+d.j;save();newNums()},
n:d=>{const i=+d.i;if(S.a===null||S.op===null||S.a===i){S.a=S.a===i?null:i;if(S.a===null)S.op=null;return draw()}const a=S.cur[S.a],b=S.cur[i],r=OPS[S.op](a,b);if(!(r>0)||r%1){const o=S.op;S.op=null;draw();return toast(o==='÷'?'That doesn’t divide evenly':'Whole numbers above zero only')}S.hist.push({c:[...S.cur],s:`${a} ${S.op} ${b} = ${r}`});S.cur[S.a]=null;S.cur[i]=r;S.a=i;S.op=null;if(r===S.t){S.win=true;if(!S.show){D.best.nums=(D.best.nums||0)+1;save();report('numbers '+['easy','medium','hard'][D.level],S.t,S.hist.map(h=>h.s).join(', '))}}draw()},
op:d=>{if(S.a===null)return toast('Tap a number first');S.op=d.o;draw()},undo:()=>{const h=S.hist.pop();if(h)S.cur=h.c;S.a=S.op=null;draw()},showme:()=>{if(S.show)return newNums();S.show=true;draw()},
key:d=>type(d.c),del:()=>{S.t=S.t.slice(0,-1);draw()},enterw:guess,wfree:()=>openWord(true),
wshare:()=>copy(`Padkos daily word, ${new Date().toLocaleDateString('en-ZA',{day:'numeric',month:'long'})}: ${S.g.at(-1)===S.w?S.g.length:'X'}/6\n`+S.g.map(g=>mark(g,S.w).map(m=>['⬜','🟡','🟩'][m]).join('')).join('\n')),
want:()=>{const t=$('#want').value.trim(),n=$('#who').value.trim();if(!t)return toast('Type a topic first');D.out.push({req:1,player:n||'someone',dev:'',game:'topic request',score:'',ans:t,at:new Date().toISOString()});save();flush();S.want='';S.who=n;draw();toast(navigator.onLine===false?'Saved. It goes when you have signal.':'Thanks! Request sent.')},
prompt:()=>{S.adv=1;S.pn=$('#pname').value;S.pt=$('#ptext').value;copy(PROMPT,'Copied. Change the topic before you send it.')},
addp:()=>{const name=$('#pname').value.trim(),q=$('#ptext').value.split('\n').filter(l=>l.includes('|')).join('\n');S.pn=name;S.pt=$('#ptext').value;S.adv=1;if(!name)return toast('Give the topic a name');const p={id:'_'+Date.now().toString(36),name,q},n=parse(p).length;if(n<3)return toast('I found fewer than 3 usable lines');D.custom.push(p);if(D.topics)D.topics.push(p.id);save();load();go({v:'packs'});toast(`Added ${name} with ${n} questions`)},
rmp:d=>{D.custom=D.custom.filter(p=>p.id!==d.k);load();save();draw()}
};
function draw(){app.innerHTML=V[S.v]()}
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset)});
app.addEventListener('input',e=>{const n=e.target.dataset.n;if(n!==undefined){D.players[n].name=e.target.value;save()}if(e.target.id==='code')S.t=e.target.value;if(e.target.id==='want')S.want=e.target.value;if(e.target.id==='who')S.who=e.target.value;if(e.target.id==='pname')S.pn=e.target.value;if(e.target.id==='ptext')S.pt=e.target.value});
addEventListener('keydown',e=>{if(S.v!=='word'||S.over||e.ctrlKey||e.metaKey)return;if(/^[a-z]$/i.test(e.key))type(e.key.toLowerCase());else if(e.key==='Backspace')A.del();else if(e.key==='Enter'&&!e.target.closest('button'))guess()});
const hash=()=>{const t=/^#t-([a-z])$/.exec(location.hash);if(t&&BY[t[1]]){D.topics=[t[1]];save();history.replaceState(null,'',location.pathname);go({v:'trivia'});return true}const c=readCode(location.hash);if(c){go({v:'vs',c});return true}};
addEventListener('hashchange',hash);
const boot=d=>{if(d&&d.S&&V[d.S.v]){S=d.S;draw();if(S.v==='quiz'&&S.mode==='blitz'){if(S.cur.hit!==null)nextQ(S);draw();clock()}}else if(!hash())A.home();flush()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
