(function(){
/* جاوب لو تقدر v2 — اختيار من متعدد: ١٠ مستويات × ١٠ أسئلة، نقاط وسلاسل ونجوم، مساعدات */
const KEY='jawab-game-v2',PER=10,PASS=6,QLEN=15;
const CAT={K:'ثقافة عامة',D:'دينية',F:'شعبية',M:'منطق',S:'رياضة',H:'حساب'};
const CATI={K:'🌍',D:'🕌',F:'🧩',M:'🧠',S:'⚽',H:'🔢'};
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
S=Object.assign({score:0,best:0,stars:{},help:{f:3,s:3,h:3},hday:'',sound:true},S||{});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function today(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
// تجديد مساعدة يومية (+1 لكل نوع)
if(S.hday!==today()){S.hday=today();S.help.f++;S.help.s++;S.help.h++;save()}
/* المستويات: ١٠ مستويات × ١٠ أسئلة بصعوبة متدرجة (مختارة من بنك الألغاز) */
const LV=(function(){const r=rng(7);let ids=[];for(const d of [1,2,3]){const b=[];RIDDLES.forEach((x,i)=>{if(x[1]===d)b.push(i)});ids=ids.concat(shuffle(b,r))}
 const out=[];for(let i=0;i<10;i++){const l=ids.slice(i*PER,i*PER+PER);const avg=l.reduce((s,x)=>s+RIDDLES[x][1],0)/l.length;out.push({ids:l,name:avg<1.4?'مبتدئ':avg<1.9?'متوسط':avg<2.4?'صعب':'خبير'})}return out})();
function unlocked(){let n=0;while(n<LV.length&&(S.stars[n]||0)>0)n++;return n}
/* توليد الاختيارات: الإجابة الصح + ٣ غلطات من نفس الفئة */
function options(qi,r){
 const rd=RIDDLES[qi],cat=rd[0],correct=rd[3][0];
 const numeric=/^[0-9٠-٩]+$/.test(correct);
 let pool=[];
 if(numeric){
   const n=parseInt(correct.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
   [n-2,n-1,n+1,n+2,n+3,n-3].filter(x=>x>0&&x!==n).forEach(x=>pool.push(String(x)));
   pool=shuffle(pool,r).slice(0,3);
 }else{
   const cands=[];RIDDLES.forEach((x,i)=>{if(i!==qi&&x[0]===cat){const a=x[3][0];if(a!==correct&&a.length<=22&&!/^[0-9٠-٩]+$/.test(a)&&!cands.includes(a))cands.push(a)}});
   pool=shuffle(cands,r).slice(0,3);
 }
 const opts=shuffle([correct].concat(pool),r);
 return {opts,correctIdx:opts.indexOf(correct)};
}
/* صوت */
function beep(ok){if(!S.sound)return;try{const AC=window.AudioContext||window.webkitAudioContext;const ctx=beep._c||(beep._c=new AC());
 const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=ok?880:220;
 g.gain.setValueAtTime(.001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.25,ctx.currentTime+.04);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.3);
 o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.32)}catch(e){}}
/* إعلانات AdMob (بتشتغل لما الوحدات تتفعل في الـ APK) */
const ADS=window.AdMob||null;
let doneLevels=0;
function maybeInterstitial(){doneLevels++;if(ADS&&ADS.showInterstitial&&doneLevels%2===0){try{ADS.showInterstitial()}catch(e){}}}
function rewarded(cb){if(ADS&&ADS.showRewarded){try{ADS.showRewarded(cb);return}catch(e){}}cb&&cb(false)}
/* الشاشات */
function splash(){app.innerHTML='<div class="splash"><img class="logo" src="logo-256.png" alt="جاوب لو تقدر"><div class="sub">١٠٠ سؤال. ١٠ مستويات. تقدر؟</div><button class="btn pulse" id="go" style="max-width:300px">ابدأ اللعب 🎮</button></div>';
 $('#go').onclick=home}
function home(){
 const un=unlocked(),totStars=Object.values(S.stars).reduce((a,b)=>a+b,0);
 app.innerHTML='<img class="logo" src="logo-256.png" alt="جاوب لو تقدر">'+
 '<div class="sub">اختار الإجابة الصح قبل ما الوقت يخلص ⏱️</div>'+
 '<div class="stats"><div class="stat"><b>'+S.score+'</b><span>نقطة</span></div><div class="stat"><b>'+totStars+'★</b><span>من ٣٠</span></div><div class="stat"><b>'+(un>=LV.length?'🏆':un+1)+'</b><span>المستوى</span></div></div>'+
 '<button class="btn" id="play">'+(un>=LV.length?'العب تاني 🔄':'كمّل المستوى '+(un+1)+' ▶')+'</button>'+
 '<div class="row" style="margin-top:6px"><button class="btn sm ghost" id="helpersBtn">🎁 مساعداتك: ٥٠/٥٠ ×'+S.help.f+' · تخطي ×'+S.help.s+' · تلميح ×'+S.help.h+'</button><button class="btn sm ghost" id="snd">'+(S.sound?'🔊':'🔇')+'</button></div>'+
 '<div class="sub" style="margin-top:14px;font-size:13px">المستويات</div><div class="grid" id="lvs"></div>'+
 (ADS?'<div id="adBanner" style="margin-top:14px;min-height:60px"></div>':'');
 $('#play').onclick=()=>play(Math.min(un,LV.length-1));
 $('#snd').onclick=()=>{S.sound=!S.sound;save();home()};
 $('#helpersBtn').onclick=()=>toast('بتستخدم المساعدات جوه السؤال. بتتجدد كل يوم +١'+(ADS&&ADS.showRewarded?'، وزودها بإعلان مكافأة':''));
 const g=$('#lvs');
 LV.forEach((l,i)=>{const b=document.createElement('button');const st=S.stars[i]||0;
  b.className='lv '+(i<un?'open':i===un?'cur':'lock');
  b.style.animationDelay=(i*0.04)+'s';
  b.innerHTML=(i<un?'<small>'+'★'.repeat(st)+'</small>':i===un?'<small>▶</small>':'<small>🔒</small>')+(i+1)+'<small>'+l.name+'</small>';
  if(i<=un)b.onclick=()=>play(i);
  g.append(b)});
 if(ADS&&ADS.showBanner){try{ADS.showBanner('adBanner')}catch(e){}}
}
let TM=null;
function play(li){
 const lvl=LV[li];let idx=0,correct=0,points=0,streak=0,answers=[];
 function question(){
  const qi=lvl.ids[idx],rd=RIDDLES[qi],r=rng(qi*31+li);
  const {opts,correctIdx}=options(qi,r);
  let removed=new Set(),done=false,tleft=QLEN;
  app.innerHTML='<div class="top"><button class="back" id="bk">→</button><span class="pill">المستوى '+(li+1)+' — '+lvl.name+'</span><span class="pill gold">'+points+'</span></div>'+
   '<div class="dots">'+lvl.ids.map((_,i)=>'<b class="'+(i<idx?(answers[i]?'ok':'no'):i===idx?'cur':'')+'"></b>').join('')+'</div>'+
   '<div class="bar"><i id="tbar" style="width:100%"></i></div>'+
   '<div class="card"><div class="chips"><span class="chip">'+CATI[rd[0]]+' '+CAT[rd[0]]+'</span><span class="chip d">'+'★'.repeat(rd[1])+'</span></div>'+
   '<div class="q">'+esc(rd[2])+'</div><div id="opts"></div>'+
   '<div class="row" style="margin-top:12px"><button class="btn sm ghost" id="h50" style="color:#5b21b6;background:#ede9fe">٥٠/٥٠ ×'+S.help.f+'</button><button class="btn sm ghost" id="hskip" style="color:#5b21b6;background:#ede9fe">تخطي ×'+S.help.s+'</button><button class="btn sm ghost" id="hhint" style="color:#5b21b6;background:#ede9fe">تلميح ×'+S.help.h+'</button></div></div>';
  $('#bk').onclick=()=>{clearInterval(TM);home()};
  const ow=$('#opts');
  opts.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.textContent=o;
   b.onclick=()=>answer(i);ow.append(b)});
  function answer(i){
   if(done||removed.has(i))return;done=true;clearInterval(TM);
   const ok=i===correctIdx;answers.push(ok);
   [...ow.children].forEach((b,j)=>{if(j===correctIdx)b.classList.add('right');else if(j===i)b.classList.add('wrong');b.disabled=true});
   if(ok){correct++;streak++;const sp=Math.round(100*tleft/QLEN);const pts=100+sp+streak*10;points+=pts;beep(true);
    toast('+'+pts+(streak>=3?' 🔥 سلسلة '+streak:''));}
   else{streak=0;beep(false);$('.card').classList.add('shake');toast('الصح: '+opts[correctIdx])}
   setTimeout(next,1400);
  }
  function next(){idx++;if(idx<lvl.ids.length)question();else result()}
  /* الوقت */
  TM=setInterval(()=>{tleft-=.1;const tb=$('#tbar');if(tb)tb.style.width=Math.max(0,tleft/QLEN*100)+'%';
   if(tleft<=0){clearInterval(TM);if(!done){done=true;answers.push(false);streak=0;beep(false);
    [...ow.children].forEach((b,j)=>{if(j===correctIdx)b.classList.add('right');b.disabled=true});
    toast('الوقت خلص! الصح: '+opts[correctIdx]);setTimeout(next,1400)}}},100);
  /* المساعدات */
  $('#h50').onclick=function(){if(done||S.help.f<=0)return toast('مفيش مساعدات ٥٠/٥٠');S.help.f--;save();
   let w=[0,1,2,3].filter(i=>i!==correctIdx&&!removed.has(i));shuffle(w,rng(idx+li*7)).slice(0,2).forEach(i=>{removed.add(i);ow.children[i].classList.add('gone')});this.textContent='٥٠/٥٠ ×'+S.help.f};
  $('#hhint').onclick=function(){if(done||S.help.h<=0)return toast('مفيش تلميحات');S.help.h--;save();
   let w=[0,1,2,3].filter(i=>i!==correctIdx&&!removed.has(i));if(w.length){const i=shuffle(w,rng(idx*3+li))[0];removed.add(i);ow.children[i].classList.add('gone')}this.textContent='تلميح ×'+S.help.h};
  $('#hskip').onclick=function(){if(done||S.help.s<=0)return toast('مفيش تخطي');S.help.s--;save();done=true;clearInterval(TM);answers.push(true);correct++;toast('اتخطّى ✓');setTimeout(next,300)};
 }
 function result(){
  const maxP=lvl.ids.length*250,stars=correct>=9?3:correct>=7?2:correct>=PASS?1:0;
  const prev=S.stars[li]||0;if(stars>prev)S.stars[li]=stars;
  S.score+=points;if(S.score>S.best)S.best=S.score;save();maybeInterstitial();
  const pass=correct>=PASS;
  app.innerHTML='<div class="card" style="text-align:center"><div style="font-size:52px">'+(stars?'🏆':'😅')+'</div>'+
   '<h2>'+(stars===3?'ممتاز!':stars===2?'كويس جدًا!':stars?'عدّيت!':'لسه — جرب تاني')+'</h2>'+
   '<div style="font-size:34px;color:var(--y);text-shadow:0 2px 0 #0002">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</div>'+
   '<div class="sub" style="color:#5b21b6">'+correct+' من '+PER+' صح — '+points+' نقطة</div>'+
   '<div class="row" style="justify-content:center;gap:8px;margin-top:8px">'+
   '<button class="btn sm teal" id="again">إعادة 🔄</button>'+
   (pass&&li+1<LV.length?'<button class="btn sm" id="next">المستوى '+(li+2)+' ▶</button>':'')+
   '<button class="btn sm ghost" id="hm" style="color:#5b21b6;background:#ede9fe">الرئيسية 🏠</button></div>'+
   (pass?'<button class="btn ghost" id="share" style="margin-top:10px;background:#25d366;color:#fff">📲 شارك نتيجتك</button>':'')+'</div>';
  $('#again').onclick=()=>play(li);
  const nx=$('#next');if(nx)nx.onclick=()=>play(li+1);
  $('#hm').onclick=home;
  const sh=$('#share');if(sh)sh.onclick=()=>{
   const txt='جبت '+points+' نقطة و'+correct+'/'+PER+' صح في المستوى '+(li+1)+' من لعبة جاوب لو تقدر! 🎮 تقدر تغلبني؟';
   if(navigator.share){navigator.share({text:txt}).catch(()=>{})}
   else{try{navigator.clipboard.writeText(txt);toast('اتنسخت — ابعتها لصحابك')}catch(e){toast(txt)}}};
 }
 question();
}
function toast(m){const fx=$('#fx');fx.innerHTML='<div class="tst">'+esc(m)+'</div>';setTimeout(()=>fx.innerHTML='',1800)}
splash();
})();
