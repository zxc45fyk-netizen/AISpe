'use strict';
/* 공통: 저장, 읽어 주기, 효과음, 화면 전환, 별, 기록 */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));

const LEVELS={
  pic:{name:'그림형',icon:'picture',desc:'그림과 소리로 해요'},
  sen:{name:'문장형',icon:'sentence',desc:'쉬운 문장으로 해요'},
  wri:{name:'쓰기형',icon:'write',desc:'읽고 쓰거나 말해요'}
};
const MIS={
  m1:{no:1,title:'AI 친구의 솜씨',place:'로봇 친구의 집'},
  m2:{no:2,title:'순서를 지켜라',place:'버스 정류장'},
  m3:{no:3,title:'내가 맡을 일은?',place:'학교'},
  m4:{no:4,title:'도움 받을까, 내가 정할까?',place:'마을 광장'}
};
const MIDS=['m1','m2','m3','m4'];

/* ---------- 이 iPad 안에만 저장 ---------- */
const KEY='ulnol-state-v1', RKEY='ulnol-records-v1';
const DEF=()=>({level:null,char:null,done:{},stars:0,wear:{},rate:0.75,sound:true,promise:{st:{},s3:null,s4:null,w3:null,w4:null},seenMic:false});
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s)return Object.assign(DEF(),s);}catch(e){}return DEF();}
let S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
let RECS=(()=>{try{return JSON.parse(localStorage.getItem(RKEY))||[];}catch(e){return [];}})();
function saveRecs(){try{localStorage.setItem(RKEY,JSON.stringify(RECS));}catch(e){}}

/* 녹음과 손글씨 그림: IndexedDB (안 되면 이번 사용 중에만 보관) */
const DB={db:null,mem:new Map(),
  open(){return new Promise(res=>{try{const q=indexedDB.open('ulnol-db',1);q.onupgradeneeded=()=>q.result.createObjectStore('media',{keyPath:'id'});q.onsuccess=()=>{this.db=q.result;res();};q.onerror=()=>res();}catch(e){res();}});},
  tx(mode){return this.db.transaction('media',mode).objectStore('media');},
  put(o){return new Promise(res=>{if(!this.db){this.mem.set(o.id,o);return res();}try{const q=this.tx('readwrite').put(o);q.onsuccess=()=>res();q.onerror=()=>{this.mem.set(o.id,o);res();};}catch(e){this.mem.set(o.id,o);res();}});},
  get(id){return new Promise(res=>{if(this.mem.has(id))return res(this.mem.get(id));if(!this.db)return res(null);try{const q=this.tx('readonly').get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null);}catch(e){res(null);}});},
  del(id){return new Promise(res=>{this.mem.delete(id);if(!this.db)return res();try{const q=this.tx('readwrite').delete(id);q.onsuccess=q.onerror=()=>res();}catch(e){res();}});},
  clear(){return new Promise(res=>{this.mem.clear();if(!this.db)return res();try{const q=this.tx('readwrite').clear();q.onsuccess=q.onerror=()=>res();}catch(e){res();}});}
};

/* ---------- 읽어 주기 ---------- */
let unlocked=false, koVoice=null;
function pickVoice(){try{const v=speechSynthesis.getVoices();koVoice=v.find(x=>/^ko/i.test(x.lang)&&/yuna|유나|sora/i.test(x.name))||v.find(x=>/^ko/i.test(x.lang))||null;}catch(e){}}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice;}catch(e){}}
function speak(t){
  if(!t||!('speechSynthesis' in window))return;
  try{speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(String(t).replace(/[·•]/g,', '));
    u.lang='ko-KR';if(koVoice)u.voice=koVoice;u.rate=S.rate;u.pitch=1.05;
    setTimeout(()=>{try{speechSynthesis.speak(u);}catch(e){}},60);
  }catch(e){}
}
function hush(){try{speechSynthesis.cancel();}catch(e){}}
/* iPad는 화면을 한 번 누른 뒤부터 소리를 낼 수 있어요 */
function unlock(){if(unlocked)return;unlocked=true;ac();try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}}

/* ---------- 8비트 느낌의 부드러운 효과음 ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tone(f,d,type='square',v=.04,when=0,slide=0){const a=AC;if(!a)return;const t=a.currentTime+when;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(f+slide,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05);}
const SFX={
  tap:()=>tone(660,.07,'triangle',.05),
  ok:()=>{tone(523,.1,'square',.03);tone(659,.1,'square',.03,.09);tone(784,.18,'square',.03,.18);},
  soft:()=>{tone(440,.14,'triangle',.05);tone(392,.2,'triangle',.05,.13);},
  star:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,.09,'square',.025,i*.07)),
  light:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,.14,'triangle',.05,i*.1)),
  cat:()=>tone(700,.28,'triangle',.05,0,-300),
  bird:()=>{tone(1800,.06,'sine',.04);tone(2200,.06,'sine',.04,.09);},
  dog:()=>{tone(240,.1,'square',.03,0,-80);tone(240,.1,'square',.03,.15,-80);},
  chick:()=>{tone(1300,.05,'triangle',.04);tone(1500,.05,'triangle',.04,.08);},
  pop:()=>tone(880,.06,'square',.025,0,200)
};
function sfx(n){if(!S.sound)return;try{if(ac())SFX[n]&&SFX[n]();}catch(e){}}

/* ---------- 화면 전환 ---------- */
const SCREENS={};
let CUR={leave:[],say:''};
function go(name,arg){
  for(const f of CUR.leave){try{f();}catch(e){}}
  hush();closeModal();
  CUR={name,arg,leave:[],say:''};
  const app=$('#app');app.innerHTML='';app.className='scr-'+name;
  try{SCREENS[name](app,arg);}catch(e){console.error(e);app.innerHTML='<div class="oops panel"><p>화면을 다시 열어 볼게요.</p><button class="btn go" onclick="go(\'village\')">마을로 가기</button></div>';}
}
function say(t,auto=true){CUR.say=t;if(auto&&unlocked)speak(t);}
function onLeave(f){CUR.leave.push(f);}

function topbar(app,{title='',home='village'}={}){
  const h=document.createElement('header');h.className='top';
  h.innerHTML=`<button class="ib home" aria-label="홈"><img class="pix" src="${IMG('home')}" alt=""><span>홈</span></button>
  <button class="ib read" aria-label="읽어 주기"><img class="pix" src="${IMG('speaker')}" alt=""><span>읽어 주기</span></button>
  <div class="ttl">${title}</div><button class="ib wsb" aria-label="학습지"><img alt=""><span>학습지</span></button><div class="stars" aria-label="모은 별"></div>
  <button class="ib snd" aria-label="효과음"><img class="pix" alt=""><span></span></button>`;
  app.appendChild(h);
  $('.home',h).onclick=()=>{sfx('tap');go(home);};
  $('.read',h).onclick=()=>{unlock();speak(CUR.say);};
  const ws=$('.wsb',h);$('img',ws).src=IMG('sentence');ws.classList.toggle('on',CUR.name==='sheet');
  ws.onclick=()=>{sfx('tap');if(CUR.name==='sheet')return;
    if(CUR.name==='mission'){const m=modal(`<p><b>미션을 멈추고 학습지로 갈까요?</b><br>지금 하던 미션은 처음부터 다시 해요.</p><div class="row"><button class="btn sm no">계속하기</button><button class="btn sm go yes">학습지로 가기</button></div>`);
      $('.no',m).onclick=closeModal;$('.yes',m).onclick=()=>go('sheet');return;}
    go('sheet');};
  const snd=$('.snd',h);const upd=()=>{$('img',snd).src=_pixIMG(S.sound?'music':'mute');$('span',snd).textContent=S.sound?'소리 켜짐':'소리 꺼짐';};
  snd.onclick=()=>{S.sound=!S.sound;save();upd();sfx('tap');};upd();
  renderStars();return h;
}
function renderStars(){for(const el of $$('.stars')){const n=Math.min(S.stars,20);el.classList.toggle('many',n>8);el.innerHTML=Array.from({length:n},()=>`<img class="pix" src="${_pixIMG('star')}" alt="">`).join('');}}

/* 파란 말풍선: AI 로봇 친구 (누르면 읽어 줘요) */
function bub(text,cls=''){return `<div class="bub ${cls}" role="button" tabindex="0"><img class="pix bot" src="${ROBO(S.wear)}" alt="AI 로봇 친구"><p>${text}</p></div>`;}
function setBub(root,text,auto=true){const b=$('.bub',root);if(b){$('p',b).innerHTML=text;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');}if(auto)say(text.replace(/<[^>]+>/g,''));}
document.addEventListener('click',e=>{const b=e.target.closest('.bub');if(b){unlock();speak($('p',b).textContent);}const s=e.target.closest('[data-say]');if(s&&!b){unlock();speak(s.dataset.say);}});
document.addEventListener('pointerdown',()=>unlock(),{once:false,passive:true});

/* 짧은 격려 문구 (점수·실패 표현 없음) */
const GOOD=['잘 하고 있어요!','좋아요!','멋져요!','차근차근 잘했어요!'];
function cheer(text,good=true,at){
  $$('.toast').forEach(e=>e.remove());const t=document.createElement('div');t.className='toast '+(good?'good':'soft');t.textContent=text||(good?GOOD[Math.random()*GOOD.length|0]:'다시 한 번 볼까요?');
  document.body.appendChild(t);setTimeout(()=>t.remove(),1900);
  sfx(good?'ok':'soft');
}
function sparkle(el){
  const r=el.getBoundingClientRect?el.getBoundingClientRect():{left:el.x,top:el.y,width:0,height:0};
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  for(let i=0;i<8;i++){const s=document.createElement('img');s.src=_pixIMG('star');s.className='pix spark';const a=i/8*Math.PI*2;s.style.left=cx+'px';s.style.top=cy+'px';s.style.setProperty('--dx',Math.cos(a)*90+'px');s.style.setProperty('--dy',Math.sin(a)*70+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1100);}
}
/* 별 주기: 끝까지 해 보면 별 1개 */
function giveStar(from){
  const before=S.stars;S.stars++;save();sfx('star');
  renderStars();$$('.stars').forEach(e=>{const l=e.lastElementChild;if(l)l.classList.add('gain');});
  const it=ITEMS.find(i=>i.need===S.stars&&before<i.need);
  if(it)setTimeout(()=>cheer(`새 꾸미기 아이템 '${it.name}'이(가) 열렸어요!`,true),1000);
}

/* 길게 눌러야 동작 (선생님 버튼, 처음부터 다시) */
function longPress(el,ms,done){
  let t=null;el.style.setProperty('--lp',ms+'ms');
  const stop=()=>{clearTimeout(t);el.classList.remove('pressing');};
  el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch(_){}clearTimeout(t);el.classList.add('pressing');t=setTimeout(()=>{stop();done();},ms);});
  ['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,stop));
  el.addEventListener('contextmenu',e=>e.preventDefault());
}

/* 화면 안 대화 상자 (alert·confirm 대신) */
let MODAL=null;
function modal(html,cls=''){closeModal();const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="panel mbox ${cls}">${html}</div>`;document.body.appendChild(m);MODAL=m;return m;}
function closeModal(){if(MODAL){MODAL.remove();MODAL=null;}}

/* ---------- 활동 기록 (이름 없이: 날짜, 미션, 수준만) ---------- */
function newRec(mid){
  let r=null;const ensure=()=>{if(!r){r={id:uid(),t:Date.now(),m:mid,lv:S.level,items:[],reasons:[],media:[],obs:null};RECS.unshift(r);}return r;};
  return {
    item(label,box,tries){ensure().items.push({label,box,tries});saveRecs();},
    reason(q,a){ensure().reasons.push({q,a});saveRecs();},
    media(id,kind,q){ensure().media.push({id,kind,q});saveRecs();}
  };
}
function fmtTime(t){const d=new Date(t);const days='일월화수목금토';let h=d.getHours();const ap=h<12?'오전':'오후';h=h%12||12;return `${d.getMonth()+1}월 ${d.getDate()}일 (${days[d.getDay()]}) ${ap} ${h}:${String(d.getMinutes()).padStart(2,'0')}`;}
