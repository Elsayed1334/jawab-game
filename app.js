(function(){
const KEY='jawab-game-v1',PASS=6,PER=10;
const CAT={K:'ثقافة عامة',D:'دينية',F:'شعبية',M:'منطق',S:'رياضة',H:'حساب'};
const CATI={K:'🌍',D:'🕌',F:'🧩',M:'🧠',S:'⚽',H:'🔢'};
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
S=Object.assign({score:0,best:0,streak:0,solved:{},stars:{},daily:{date:'',done:false,ok:0},dstreak:0,dlast:'',sound:true},S||{});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h}
function today(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
// normalize Arabic
function norm(s){s=String(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
 .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
 .replace(/[^\u0600-\u06FFa-z0-9. ]/g,' ').replace(/[،؟؛]/g,' ').replace(/\s+/g,' ').trim();
 return s.split(' ').map(w=>w.length>3&&w.startsWith('ال')?w.slice(2):w).join(' ')}
function matches(inp,answers){const n=norm(inp);if(!n)return false;const nt=n.split(' ');
 for(const a of answers){const m=norm(a);if(!m)continue;if(n===m)return true;
  const mt=m.split(' ');if(m.length>=3&&nt.length>mt.length){for(let i=0;i+mt.length<=nt.length;i++)if(nt.slice(i,i+mt.length).join(' ')===m)return true}}
 return false}
// levels
const LV=(function(){const r=rng(7);let ids=[];for(const d of [1,2,3]){const b=[];RIDDLES.forEach((x,i)=>{if(x[1]===d)b.push(i)});ids=ids.concat(shuffle(b,r))}
 const out=[];for(let i=0;i<ids.length;i+=PER){const l=ids.slice(i,i+PER);const avg=l.reduce((s,x)=>s+RIDDLES[x][1],0)/l.length;out.push({ids:l,name:avg<1.3?'مبتدئ':avg<1.8?'متوسط':avg<2.4?'صعب':'خبير'})}return out})();
function unlocked(){let n=1;while(n<LV.length&&(S.stars[n]||0)>0)n++;return n}
// sound
let AC;function beep(seq){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;seq.forEach(([f,d,ty])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.85})}catch(e){}}
const sOk=()=>beep([[660,.1],[880,.1],[1175,.18]]),sNo=()=>beep([[220,.16,'square'],[165,.22,'square']]),sWin=()=>beep([[523,.12],[659,.12],[784,.12],[1047,.3]]),sTap=()=>beep([[500,.05]]);
function confetti(n){const fx=$('#fx'),em=['🎉','⭐','✨','🟡','🟣','🔷'];for(let i=0;i<(n||22);i++){const e=document.createElement('span');e.className='fxp';e.textContent=em[i%em.length];e.style.left=Math.random()*96+'%';e.style.animationDelay=Math.random()*.5+'s';e.style.fontSize=18+Math.random()*18+'px';fx.appendChild(e);setTimeout(()=>e.remove(),3000)}}
function show(h){app.innerHTML='<div class="screen">'+h+'</div>';window.scrollTo(0,0)}
const stat=()=>`<div class="stats"><div class="stat"><b>${S.score}</b><span>النقاط</span></div><div class="stat"><b>${Object.keys(S.solved).length}</b><span>ألغاز محلولة</span></div><div class="stat"><b>${S.best}🔥</b><span>أفضل سلسلة</span></div></div>`;
// screens
function splash(){show(`<div class="splash"><img class="logo" src="logo-256.png" alt=""><div class="sub">جاهز تتحدى عقلك؟</div></div>`);setTimeout(home,1300);app.onclick=()=>{app.onclick=null;home()}}
function home(){app.onclick=null;const u=unlocked(),dd=S.daily.date===today()&&S.daily.done;
 show(`<img class="logo" src="logo-256.png" alt=""><div class="sub">${RIDDLES.length} لغز في انتظارك</div>${stat()}
 <button class="btn pulse" id="bPlay">▶ ${u>1?'كمل اللعب - المستوى '+u:'ابدأ اللعب'}</button>
 <button class="btn teal" id="bDaily">📅 التحدي اليومي ${dd?'✅':'(مضاعف النقاط)'}</button>
 <button class="btn ghost" id="bLv">🏆 المستويات</button>
 <button class="btn ghost" id="bCat">🎯 تدريب بالتصنيف</button>
 <button class="btn ghost" id="bSet">⚙ الإعدادات</button>`);
 $('#bPlay').onclick=()=>{sTap();startLevel(u)};$('#bDaily').onclick=()=>{sTap();daily()};$('#bLv').onclick=()=>{sTap();levels()};$('#bCat').onclick=()=>{sTap();cats()};$('#bSet').onclick=()=>{sTap();settings()}}
function levels(){const u=unlocked();
 show(`<div class="top"><button class="back" id="bb">→</button><div class="pill gold">المستويات</div><div class="pill">${S.score} ⭐</div></div>
 <div class="grid">${LV.map((l,i)=>{const n=i+1,st=S.stars[n]||0,cls=n>u?'lock':n===u?'cur':'open';return `<button class="lv ${cls}" data-n="${n}" style="animation-delay:${i*0.02}s">${n>u?'🔒':n}<small>${'★'.repeat(st)}${'☆'.repeat(n>u?0:3-st)}</small></button>`}).join('')}</div>
 <p class="sub">اجمع ${PASS} إجابات صح من ${PER} عشان تفتح المستوى اللي بعده</p>`);
 $('#bb').onclick=home;document.querySelectorAll('.lv').forEach(b=>b.onclick=()=>{sTap();startLevel(+b.dataset.n)})}
function cats(){show(`<div class="top"><button class="back" id="bb">→</button><div class="pill gold">تدريب بالتصنيف</div><div></div></div>
 <div class="cats">${Object.keys(CAT).map(k=>`<button class="btn" data-k="${k}">${CATI[k]} ${CAT[k]}</button>`).join('')}</div><p class="sub">١٠ ألغاز عشوائية من التصنيف اللي تختاره</p>`);
 $('#bb').onclick=home;document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sTap();practice(b.dataset.k)})}
function settings(){const solved=Object.keys(S.solved).length;
 show(`<div class="top"><button class="back" id="bb">→</button><div class="pill gold">الإعدادات</div><div></div></div>
 <div class="tile tog"><span>🔊 الأصوات</span><button class="btn sm ${S.sound?'teal':'ghost'}" id="bSnd">${S.sound?'شغال':'مقفول'}</button></div>
 <div class="tile">📅 سلسلة التحدي اليومي: <b>${S.dstreak}</b> يوم</div>
 <div class="tile">✅ الألغاز المحلولة: <b>${solved}</b> من ${RIDDLES.length}</div>
 <div class="tile tog"><span>🗑 مسح التقدم</span><button class="btn sm ghost" id="bReset">مسح</button></div>
 <p class="sub">جاوب لو تقدر • تقدمك محفوظ على جهازك</p>`);
 $('#bb').onclick=home;$('#bSnd').onclick=()=>{S.sound=!S.sound;save();sTap();settings()};
 let c=0;$('#bReset').onclick=function(){if(!c){c=1;this.textContent='اضغط تاني للتأكيد';return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()}}
// game
let G;
function startLevel(n){G={mode:'level',n,ids:LV[n-1].ids,i:0,res:[],mult:1};q()}
function practice(k){const r=rng(Date.now()%100000);let ids=[];RIDDLES.forEach((x,i)=>{if(x[0]===k)ids.push(i)});const fresh=ids.filter(i=>!S.solved[i]),rest=ids.filter(i=>S.solved[i]);ids=shuffle(fresh,r).concat(shuffle(rest,r)).slice(0,PER);G={mode:'practice',k,ids,i:0,res:[],mult:1};q()}
function daily(){const t=today();if(S.daily.date===t&&S.daily.done){return dailyDone()}
 const r=rng(hash(t));const ids=shuffle(RIDDLES.map((_,i)=>i),r).slice(0,5);G={mode:'daily',ids,i:0,res:[],mult:2};q()}
function dailyDone(){show(`<div class="top"><button class="back" id="bb">→</button><div class="pill gold">التحدي اليومي</div><div></div></div><div class="big">✅</div><h2 style="text-align:center">خلصت تحدي النهاردة</h2><div class="tile" style="text-align:center">جاوبت صح ${S.daily.ok} من 5<br>سلسلة الأيام: <b>${S.dstreak}</b> 🔥<br><small class="mut">تعالى بكرة لتحدي جديد</small></div><button class="btn" id="bh">الرئيسية</button>`);$('#bb').onclick=home;$('#bh').onclick=home}
function mask(a,lv){const ch=[...a];if(lv===2){let first=ch[0];if(ch.length>3&&a.startsWith('ال'))first='ال'+ch[2];return first}
 return ch.map((c,i)=>c===' '?'  ':(i%2===0?c:'＿')).join(' ')}
function q(){const id=G.ids[G.i],r=RIDDLES[id],d=r[1];G.cur={hints:0,wrong:0,done:false};
 const title=G.mode==='level'?'المستوى '+G.n:G.mode==='daily'?'التحدي اليومي':CAT[G.k];
 show(`<div class="top"><button class="back" id="bb">→</button><div class="pill gold">${title}</div><div class="pill" id="sc">${S.score} ⭐</div></div>
 <div class="bar"><i style="width:${G.i/G.ids.length*100}%"></i></div>
 <div class="dots">${G.ids.map((_,i)=>`<b class="${G.res[i]||(i===G.i?'cur':'')}"></b>`).join('')}</div>
 <div class="card" id="card"><div class="chips"><span class="chip">${CATI[r[0]]} ${CAT[r[0]]}</span><span class="chip d">${['','سهل','متوسط','صعب'][d]} ${'★'.repeat(d)}</span>${S.streak>1?`<span class="chip d">🔥 ${S.streak}</span>`:''}</div>
 <div class="q">${esc(r[2])}</div><div id="hints"></div>
 <input class="ans" id="in" placeholder="اكتب إجابتك هنا" autocomplete="off" autocapitalize="off" enterkeyhint="done"></div>
 <div class="msg" id="msg"></div>
 <button class="btn" id="bOk">تحقق ✔</button>
 <div class="acts"><button class="btn teal" id="bH">💡 تلميحة (-3)</button><button class="btn ghost" id="bSk">⏭ تخطي</button></div>`);
 $('#bb').onclick=()=>{if(confirm('تخرج من اللعبة؟'))home()};
 $('#bOk').onclick=check;$('#bH').onclick=hint;$('#bSk').onclick=skip;
 $('#in').addEventListener('keydown',e=>{if(e.key==='Enter')check()});setTimeout(()=>{try{$('#in').focus()}catch(e){}},350)}
function hint(){const c=G.cur;if(c.done||c.hints>=3)return;c.hints++;sTap();const r=RIDDLES[G.ids[G.i]],a=r[3][0],letters=[...a.replace(/\s/g,'')].length,words=a.trim().split(/\s+/).length;
 const el=$('#hints');let h='';
 if(c.hints>=1)h+=`<div class="hint">💡 الإجابة ${words>1?words+' كلمات':'كلمة واحدة'} وعدد حروفها ${letters}</div>`;
 if(c.hints>=2)h+=`<div class="hint">💡 تبدأ بـ «${esc(mask(a,2))}»</div>`;
 if(c.hints>=3)h+=`<div class="hint big">${esc(mask(a,3))}</div>`;
 el.innerHTML=h;$('#bH').textContent=c.hints>=3?'مفيش تلميحات تانية':'💡 تلميحة (-3)';if(c.hints>=3)$('#bH').disabled=true;try{$('#in').focus()}catch(e){}}
function check(){const c=G.cur;if(c.done)return;const v=$('#in').value;if(!v.trim())return;const id=G.ids[G.i],r=RIDDLES[id];
 if(matches(v,r[3])){c.done=true;S.streak++;S.best=Math.max(S.best,S.streak);const base=Math.max(2,10*r[1]-3*c.hints)*G.mult,bonus=Math.min(S.streak-1,5)*2;const pts=base+bonus;S.score+=pts;S.solved[id]=1;G.res[G.i]='ok';save();
  $('#msg').className='msg ok';$('#msg').textContent=['برافو! 🎉','ممتاز! 👏','إجابة صح 🔥','عبقري! ⭐'][Math.floor(Math.random()*4)]+' +'+pts+(bonus?' (سلسلة +'+bonus+')':'');$('#sc').textContent=S.score+' ⭐';
  $('#in').disabled=true;$('#in').style.borderColor='#22c55e';confetti();sOk();next()}
 else{c.wrong++;S.streak=0;save();const card=$('#card');card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');$('#msg').className='msg no';$('#msg').textContent=['غلط، جرب تاني 🤔','قربت؟ حاول كمان','مش كده، فكر تاني 💭'][c.wrong%3];sNo();$('#in').select()}}
function skip(){const c=G.cur;if(c.done)return;c.done=true;S.streak=0;G.res[G.i]='no';save();const a=RIDDLES[G.ids[G.i]][3][0];$('#msg').className='msg no';$('#msg').innerHTML='الإجابة: <b>'+esc(a)+'</b>';$('#in').disabled=true;sNo();next()}
function next(){const last=G.i>=G.ids.length-1;$('#bOk').outerHTML='<button class="btn pulse" id="bN">'+(last?'🏁 شوف النتيجة':'التالي ◀')+'</button>';$('#bH').disabled=true;$('#bSk').disabled=true;
 $('#bN').onclick=()=>{sTap();if(last)finish();else{G.i++;q()}};setTimeout(()=>{try{$('#bN').focus()}catch(e){}},50)}
function finish(){const ok=G.res.filter(x=>x==='ok').length,tot=G.ids.length;let extra='',btns='';
 if(G.mode==='level'){const st=ok>=PER?3:ok>=8?2:ok>=PASS?1:0;if(st>(S.stars[G.n]||0))S.stars[G.n]=st;S.score+=ok>=PASS?10:0;save();
  const hasNext=G.n<LV.length;extra=`<div class="stars">${[1,2,3].map(i=>`<span class="${i>st?'off':''}">★</span>`).join('')}</div><h2 style="text-align:center">${st?'عاش! عديت المستوى':'قربت! محتاج '+PASS+' عشان تعدي'}</h2>`;
  btns=(st&&hasNext?`<button class="btn pulse" id="bx1">المستوى ${G.n+1} ▶</button>`:'')+`<button class="btn ${st?'ghost':''}" id="bx2">🔄 إعادة المستوى</button><button class="btn ghost" id="bx3">كل المستويات</button>`}
 else if(G.mode==='daily'){const t=today(),y=new Date();y.setDate(y.getDate()-1);S.dstreak=(S.dlast===today(y))?S.dstreak+1:1;S.dlast=t;S.daily={date:t,done:true,ok};S.score+=20;save();
  extra=`<div class="big">📅</div><h2 style="text-align:center">خلصت التحدي اليومي</h2><div class="tile" style="text-align:center">سلسلة الأيام: <b>${S.dstreak}</b> 🔥<br>مكافأة الإكمال: +20 نقطة</div>`;btns=`<button class="btn" id="bx3">الرئيسية</button>`}
 else{S.score+=ok;save();extra=`<div class="big">🎯</div><h2 style="text-align:center">خلصت التدريب</h2>`;btns=`<button class="btn" id="bx2">🔄 تدريب تاني</button><button class="btn ghost" id="bx3">الرئيسية</button>`}
 show(`<div class="top"><div></div><div class="pill gold">النتيجة</div><div class="pill">${S.score} ⭐</div></div>${extra}<div class="tile" style="text-align:center;font-size:20px">صح <b>${ok}</b> من ${tot}</div>${btns}`);
 if(ok>=PASS||G.mode==='daily'){confetti(40);sWin()}else sNo();
 const b1=$('#bx1'),b2=$('#bx2'),b3=$('#bx3');
 if(b1)b1.onclick=()=>startLevel(G.n+1);
 if(b2)b2.onclick=()=>G.mode==='level'?startLevel(G.n):practice(G.k);
 if(b3)b3.onclick=()=>G.mode==='level'?levels():home()}
window.__jawab={S,LV,norm,matches,startLevel,home,levels,daily,practice,cats,settings,hint,check,skip,get G(){return G}};
if(location.search.indexOf('nosplash')>=0)home();else splash();
if('serviceWorker'in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
