/* Shifra, the virtual assistant tab. Uses the tracker's S, save(), setD(), st(), cnt(), streaks(). */
const SH={log:[],rec:null,on:false};
const shSay=(who,text,url)=>{SH.log.push({who,text,url});if(SH.log.length>30)SH.log.shift();shDraw()};
function shReply(text,url){shSay('ai',text,url);if(window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text))}}
function shDraw(){const L=document.getElementById('shlog');if(!L)return;
 L.innerHTML=SH.log.map(m=>`<div class="msg ${m.who}">${esc(m.text)}${m.url?` <a href="${esc(m.url)}" target="_blank" rel="noopener">Open ↗</a>`:''}</div>`).join('');L.scrollTop=L.scrollHeight}
function shOpen(label,url){window.open(url,'_blank','noopener');shReply(label,url)}
function ai(){const V=document.getElementById('v-ai');
 if(!V.firstChild){
  V.innerHTML=`<section class="card sh"><img class="shface" src="assistant/ai.png" alt=""><h2>I'm <span class="shn">Shifra</span></h2><div class="mu">Your virtual assistant</div>
  <div id="shlog" aria-live="polite"></div><img id="shwave" src="assistant/voice.gif" alt="Listening" hidden>
  <button class="btn" id="shmic"><img src="assistant/mic.svg" alt="" width="20" height="20"> Tap to talk</button>
  <form id="shform"><input id="shin" placeholder="Type a command" autocomplete="off"><button class="btn">Send</button></form>
  <div class="shchips">${['How am I doing?','Add water','Add task','Remove task','Add 1000 steps in walk','Mark gym done','I slept 7 hours','What is 12 times 8'].map(t=>`<button class="chip" data-say="${t}">${t}</button>`).join('')}</div></section>`;
  shSay('ai',`${greet()}${S.name?', '+S.name:''}. How can I help?`)}
 shDraw()}
function shToday(){setD(new Date(real.getFullYear(),real.getMonth(),real.getDate()));return key(TD)}
const SKIPW=['daily','for','the','and','take','read','drink','hours','steps','every','day'];
function shHabit(m){let best=null,score=0;S.habits.forEach(h=>{const n=h.name.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>2&&!SKIPW.includes(w)).filter(w=>new RegExp('\\b'+w+'\\b').test(m)).length;if(n>score){best=h;score=n}});return best}
/* add / remove tasks (habits) */
function shAdd(name){name=name.replace(/[.!?]+$/,'').trim().slice(0,40);if(!name)return;
 if(S.habits.length>=15)return shReply('Your list is full (15 tasks). Remove one first.');
 if(S.habits.some(h=>h.name.toLowerCase()==name.toLowerCase()))return shReply(`"${name}" is already in your list.`);
 name=name[0].toUpperCase()+name.slice(1);S.habits.push({id:S.nid++,name,e:guessE({name})});save();shReply(`Added "${name}" to your tasks. You now have ${S.habits.length}.`)}
function shRemove(t){t=t.toLowerCase().replace(/[.!?]+$/,'').trim();const num=/^\d+$/.test(t)?S.habits[+t-1]:null;
 let f=num?[num]:S.habits.filter(h=>h.name.toLowerCase()==t);if(!f.length)f=S.habits.filter(h=>h.name.toLowerCase().includes(t));
 if(!f.length){const h=shHabit(t);if(h)f=[h]}
 if(!f.length){SH.ask='remove';return shReply("I couldn't find that task. Say its name or number, or say cancel.")}
 if(f.length>1){SH.ask='remove';return shReply('Which one? '+f.map(h=>h.name).join(', ')+'.')}
 SH.ask={id:f[0].id};shReply(`Remove "${f[0].name}"? Say yes or no.`)}
function shTask(m,raw){const a=SH.ask;SH.ask=null;let x;
 if(a&&/^(cancel|no|stop)\b/.test(m)){shReply('Okay, nothing changed.');return true}
 if(a&&a.id!=null&&/^(yes|yeah|confirm|ok)\b/.test(m)){const i=S.habits.findIndex(h=>h.id==a.id);if(i>-1){const[h]=S.habits.splice(i,1);save();shReply(`Removed "${h.name}". You now have ${S.habits.length} tasks.`)}return true}
 const text=raw.trim().replace(/^(hey\s+)?(shifra|shipra)[,\s]*/i,'');
 if(x=text.match(/^(?:add|create)\s+(?:a\s+)?(?:new\s+)?(?:task|habit)\b[\s:,-]*(.*)$/i)){if(x[1])shAdd(x[1]);else{SH.ask='add';shReply('What is the name of the new task?')}return true}
 if(x=text.match(/^(?:remove|delete)\b(?:\s+(?:a|the))?(?:\s+(?:task|habit))?[\s:,-]*(.*)$/i)){if(x[1])shRemove(x[1]);else{SH.ask='remove';shReply('Which task should I remove? Say its name or number.')}return true}
 if(a=='add'){shAdd(text);return true}
 if(a=='remove'){shRemove(text);return true}
 return false}
function shCommand(raw){const m=raw.toLowerCase().replace(/shifra|shipra/g,'').replace(/(\d),(?=\d)/g,'$1').trim();if(!m)return;
 shSay('me',raw.trim());if(shTask(m,raw))return;const has=r=>r.test(m);let x;
 if(x=m.match(/\b(?:slept|sleep)\D*?(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)\b/)){const v=Math.min(14,+x[1]),k=shToday();S.sleep[k]=v;save();return shReply(`Logged ${v} hours of sleep for today.`)}
 if(has(/\bsteps?\b|\bwalk/)&&!has(/\b(mark|done|skip|skipped|finished|completed|open)\b/)&&(x=m.match(/(\d+(?:\.\d+)?)\s*(k\b)?/))){
  const n=Math.round(+x[1]*(x[2]?1000:1)),k=shToday(),add=has(/\b(add|plus|more)\b/),v=Math.min(200000,(add?S.steps[k]||0:0)+n);S.steps[k]=v;
  const h=S.habits.find(h=>h.m=='steps');if(h&&S.log[k])delete S.log[k][h.id];save();
  return shReply(`${add?'Added '+n.toLocaleString('en-US')+' steps. ':''}Today's walk: ${v.toLocaleString('en-US')}${h?' of '+mgl(h).toLocaleString('en-US')+' steps'+(v>=mgl(h)?'. Goal complete!':'.'):' steps.'}`)}
 if(has(/\b(add|drank|had|log)\b.*\bwater\b/)){const h=S.habits.find(h=>h.w);if(!h)return shReply('You have no water habit yet.');
  const k=shToday(),l=S.log[k]=S.log[k]||{},n=+(m.match(/\d+/)||[1])[0];l[h.id]=Math.min(40,(l[h.id]||0)+n);save();return shReply(`Added ${n} glass${n>1?'es':''}. You're at ${l[h.id]} of ${h.w} today.`)}
 if(has(/\b(mark|done|finished|completed|skip|skipped)\b/)){const h=shHabit(m);if(!h)return shReply("I couldn't find that habit. Say its name as it appears in your list.");
  const skip=has(/\bskip|not done/),k=shToday(),l=S.log[k]=S.log[k]||{};l[h.id]=skip?2:h.w||(h.n?(h.g||1):1);save();return shReply(`Marked "${h.name}" as ${skip?'skipped':'done'} for today.`)}
 if(has(/how am i|progress|my habits|summary/)){shToday();const[a,b]=cnt(TD),left=S.habits.filter(h=>!st(h,TD)).map(h=>h.name);
  return shReply(`Today you've completed ${a} of ${S.habits.length} habits${b?` and skipped ${b}`:''}.${left.length?' Still open: '+left.slice(0,3).join(', ')+(left.length>3?` and ${left.length-3} more`:'')+'.':''}`)}
 if(has(/streak/)){shToday();const[c,b]=streaks();return shReply(`This month your current streak is ${c} day${c==1?"":"s"} and your best is ${b}.`)}
 if(x=m.match(/\b(?:open|show|go to)\b.*\b(today|stats|sleep)\b/)){location.hash=x[1];return shReply(`Opening ${x[1]}.`)}
 const sites={youtube:'https://youtube.com/',google:'https://google.com/',facebook:'https://facebook.com/',instagram:'https://instagram.com/',whatsapp:'https://web.whatsapp.com/',calculator:'https://www.google.com/search?q=calculator'};
 for(const s in sites)if(has(new RegExp('\\bopen '+s+'\\b')))return shOpen(`Opening ${s}.`,sites[s]);
 const e=m.replace(/^(what is|what's|calculate)\s*/,'').replace(/\?+$/,'').replace(/plus/g,'+').replace(/minus/g,'-').replace(/multiplied by|multiply|times|\bx\b|×/g,'*').replace(/divided by|divide|÷/g,'/').replace(/\s/g,'');
 if(/^[\d+\-*/().]+$/.test(e)&&/\d[+\-*/]/.test(e)){try{const r=Function('"use strict";return ('+e+')')();if(Number.isFinite(r))return shReply(`The result is ${+r.toFixed(6)}.`)}catch(err){}return shReply("Sorry, I couldn't calculate that.")}
 if(has(/\bwho are you\b/))return shReply('I am a virtual assistant, created by group 4.');
 if(has(/\bhow are you\b/))return shReply('I am fine, thanks for asking.');
 if(has(/\b(hello|hey|hi)\b/))return shReply('Hello, what can I help you with?');
 if(has(/\btime\b/))return shReply('The time is '+new Date().toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'}));
 if(has(/\bdate\b/))return shReply("Today's date is "+new Date().toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}));
 shOpen('This is what I found on the internet about '+m,'https://www.google.com/search?q='+encodeURIComponent(m))}
function shListen(){const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Rec)return shReply('Voice input is not supported in this browser. Please type instead.');
 if(SH.on)return;const r=new Rec(),wave=v=>{SH.on=v;const w=document.getElementById('shwave');if(w)w.hidden=!v};
 r.onresult=e=>shCommand(e.results[e.resultIndex][0].transcript);r.onend=()=>wave(false);r.onerror=()=>{wave(false);shReply("I couldn't hear you. Check microphone permission, or type instead.")};
 try{r.start();wave(true)}catch(e){wave(false)}}
document.addEventListener('submit',e=>{if(e.target.id!='shform')return;e.preventDefault();const i=document.getElementById('shin');shCommand(i.value);i.value=''});
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s)return shCommand(s.dataset.say);if(e.target.closest('#shmic'))shListen()});
R.ai=ai;show();

/* Motion effect: the robot follows the phone's tilt (left/right, up/down); dragging on it works too. */
(function(){
 const still=matchMedia('(prefers-reduced-motion: reduce)');let base=null;
 const cl=v=>Math.max(-1,Math.min(1,v));
 function move(x,y){const f=document.querySelector('.shface');if(!f||still.matches)return;
  f.style.transform=`perspective(600px) translate(${x*30}px,${y*20}px) rotateY(${x*15}deg) rotateX(${-y*11}deg) rotate(${x*4}deg)`}
 function tilt(e){if(e.gamma==null||e.beta==null)return;if(base==null)base=e.beta;base+=(e.beta-base)*.01;
  let x=e.gamma/25,y=(e.beta-base)/25;const a=(screen.orientation&&screen.orientation.angle)||0;
  if(a==90)[x,y]=[y,-x];else if(a==270)[x,y]=[-y,x];move(cl(x),cl(y))}
 addEventListener('deviceorientation',tilt);
 /* some browsers (iPhone, newer Chrome) ask permission first, and only after a tap */
 const D=window.DeviceOrientationEvent;let asked=0;
 if(D&&D.requestPermission)document.addEventListener('click',e=>{if(asked||!e.target.closest('.sh, #t-ai'))return;asked=1;D.requestPermission().catch(()=>{asked=0})});
 document.addEventListener('pointermove',e=>{const f=e.target.closest&&e.target.closest('.shface');if(!f)return;const r=f.parentNode.getBoundingClientRect();
  move(cl((e.clientX-r.left-r.width/2)/(r.width/3)),cl((e.clientY-f.offsetTop-r.top-f.offsetHeight/2)/(f.offsetHeight/2)))});
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>move(0,0)));
})();
