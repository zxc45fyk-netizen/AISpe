'use strict';
/* 화면: 시작, 수준 고르기, 친구 고르기, 도트 마을, 꾸미기 방, 설정, 끝 화면, 약속 카드, 선생님 */

SCREENS.start=app=>{
  app.innerHTML=`<div class="start"><canvas class="pix bgv" width="320" height="208"></canvas>
    <div class="startcard panel"><img class="pix bigbot bob" src="${ROBO(S.wear)}" alt="AI 로봇 친구">
    <h1>우리 생활 놀이터</h1><p class="sub">AI 친구와 함께하는 하루 미션</p>
    <button class="btn go huge" id="go">시작하기</button></div>
    <button class="tch" id="tch" aria-label="선생님 화면 (길게 누르기)"><span>선생님</span><i></i></button></div>`;
  const all={};MIDS.forEach(k=>all[k]=true);const x=$('.bgv',app).getContext('2d');x.imageSmoothingEnabled=false;drawVillage(x,all);
  say('우리 생활 놀이터. AI 친구와 함께하는 하루 미션. 시작하기를 눌러요.');
  $('#go',app).onclick=()=>{unlock();sfx('ok');if(!S.level)go('level');else if(S.char==null)go('char');else go('village');};
  longPress($('#tch',app),2000,()=>go('teacher'));
};

SCREENS.level=(app,arg)=>{
  topbar(app,{title:'놀이 방법 고르기',home:'start'});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  b.innerHTML=`${bub('나에게 맞는 놀이 방법을 골라요.')}<div class="levels">${Object.entries(LEVELS).map(([k,v])=>`
    <button class="lvcard ${S.level===k?'sel':''}" data-k="${k}"><img class="pix" src="${IMG(v.icon)}" alt=""><b>${v.name}</b><span>${v.desc}</span>${S.level===k?'<em>지금 고른 방법</em>':''}</button>`).join('')}</div>`;
  say('나에게 맞는 놀이 방법을 골라요. 그림형, 문장형, 쓰기형이 있어요.');
  $$('.lvcard',b).forEach(e=>e.onclick=()=>{S.level=e.dataset.k;save();sfx('ok');speak(LEVELS[S.level].name);
    setTimeout(()=>{if(arg==='back')go('village');else if(S.char==null)go('char');else go('village');},700);});
};

SCREENS.char=(app,arg)=>{
  topbar(app,{title:'함께 다닐 친구',home:'start'});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  b.innerHTML=`${bub('마을을 함께 다닐 친구를 골라요.')}<div class="chars">${CHARS.map((c,i)=>`
    <button class="chcard ${S.char===i?'sel':''}" data-i="${i}" data-say="${c.name}"><img class="pix" src="${CHAR(i)}" alt="${c.name}"><span>${c.name}</span></button>`).join('')}</div>`;
  say('마을을 함께 다닐 친구를 골라요.');
  $$('.chcard',b).forEach(e=>e.onclick=()=>{S.char=+e.dataset.i;save();sfx('ok');$$('.chcard',b).forEach(x=>x.classList.toggle('sel',x===e));setTimeout(()=>go('village'),600);});
};

/* ---------- 도트 마을 ---------- */
SCREENS.village=(app,arg={})=>{
  if(!S.level)return go('level');if(S.char==null)return go('char');
  topbar(app,{title:'도트 마을',home:'start'});
  const b=document.createElement('main');b.className='body vbody';app.appendChild(b);
  const lit={};MIDS.forEach(k=>lit[k]=!!S.done[k]);
  const allDone=MIDS.every(k=>S.done[k]);
  const P=(v,i)=>i===0?v/320*100+'%':v/208*100+'%';
  const PLACES=[...MIDS,'board'];
  const NAME=k=>k==='board'?'약속 카드 게시판':`${MIS[k].no} ${MIS[k].place}`;
  b.innerHTML=`<div class="vtop">${bub('')}<button class="btn go enterb" hidden><img class="pix" src="${IMG('okgreen')}" alt=""><span></span></button></div>
  <div class="vrow"><div class="vmapwrap"><div class="vmap">
    <canvas class="pix vc" width="320" height="208"></canvas><canvas class="pix vold" width="320" height="208"></canvas>
    ${PLACES.map(k=>{const v=VPOS[k],B=BLD[v.b];return `<canvas class="pix hl" data-k="${k}" width="${B.w}" height="${B.h}" style="left:${P(v.x,0)};top:${P(v.y,1)};width:${P(B.w,0)};height:${P(B.h,1)}"></canvas>`;}).join('')}
    ${MIDS.filter(k=>lit[k]).map(k=>{const v=VPOS[k];return `<img class="pix ani" data-a="${v.ani}" src="${ANI(v.ani)}" style="left:${P(v.ap[0],0)};top:${P(v.ap[1],1)}" alt="">`;}).join('')}
    <img class="pix npc bob" src="${ROBO(S.wear)}" style="left:${P(180,0)};top:${P(112,1)}" alt="">
    <img class="pix who" src="${CHAR(S.char)}" alt="">
    ${PLACES.map(k=>{const v=VPOS[k],h=v.hot;return `<button class="hot" data-k="${k}" style="left:${P(h[0],0)};top:${P(h[1],1)};width:${P(h[2],0)};height:${P(h[3],1)}" aria-label="${NAME(k)}"></button>`;}).join('')}
    ${MIDS.map(k=>{const v=VPOS[k],m=MIS[k];return `<div class="sign ${lit[k]?'lit':''}" data-k="${k}" style="left:${P(v.sign[0],0)};top:${P(v.sign[1],1)}">${lit[k]?`<img class="pix" src="${_pixIMG('star')}" alt="">`:''}<b>${m.no}</b> ${m.place}</div>`;}).join('')}
    <div class="sign small ${allDone?'lit':''}" data-k="board" style="left:${P(VPOS.board.sign[0],0)};top:${P(VPOS.board.sign[1],1)}">약속 카드</div>
  </div></div>
  <div class="vside">
    <button class="btn side" id="dress"><img class="pix" src="${ROBO(S.wear)}" alt=""><span>꾸미기 방</span></button>
    <button class="btn side" id="card"><img class="pix" src="${_pixIMG('board')}" alt=""><span>약속 카드</span></button>
    <button class="btn side" id="set"><img class="pix" src="${_pixIMG('gear')}" alt=""><span>설정</span></button>
    <div class="dpad" aria-label="친구 움직이기"><button data-d="0,-1" class="u" aria-label="위로"><i></i></button><button data-d="-1,0" class="l" aria-label="왼쪽으로"><i></i></button><button data-d="1,0" class="r" aria-label="오른쪽으로"><i></i></button><button data-d="0,1" class="d" aria-label="아래로"><i></i></button></div>
  </div></div>`;
  const x=$('.vc',b).getContext('2d');x.imageSmoothingEnabled=false;drawVillage(x,lit);
  // 밝은 그림(강조용): 불 켜진 건물을 따로 그려 두고, 고를 때만 보여 줘요
  $$('.hl',b).forEach(c=>{const k=c.dataset.k,cx=c.getContext('2d');cx.imageSmoothingEnabled=false;if(k==='board')bBoard(cx,true);else BLD[VPOS[k].b].fn(cx,true);});

  const who=$('.who',b),map=$('.vmap',b),enter=$('.enterb',b);
  let pos=[...VPOS.center.stand];if(arg.from&&VPOS[arg.from])pos=[...VPOS[arg.from].stand];
  const place=()=>{who.style.left=P(pos[0],0);who.style.top=P(pos[1],1);};place();

  const n=MIDS.filter(k=>S.done[k]).length;let base;
  if(arg.lit){
    const old={...lit};old[arg.lit]=false;const ox=$('.vold',b).getContext('2d');ox.imageSmoothingEnabled=false;drawVillage(ox,old);
    $('.vold',b).style.opacity=1;setTimeout(()=>{$('.vold',b).classList.add('fade');sfx('light');},500);
    base=allDone?'와! 마을이 모두 밝아졌어요! 가운데 게시판으로 가서 약속 카드를 만들어요.':`${MIS[arg.lit].place}에 불이 켜졌어요! 아직 불이 꺼진 곳으로 가 보세요.`;
  }else base=allDone?'마을이 모두 밝아졌어요! 가운데 게시판으로 가서 약속 카드를 만들어요.':n?'아직 불이 꺼진 곳으로 가 보세요.':'안녕! 땅을 누르면 친구가 걸어가요. 가고 싶은 곳을 눌러 보세요.';
  setBub(b,base);

  // 강조: 마우스를 올린 곳 또는 친구가 서 있는 곳
  let hoverK=null,nearK=null,shown=null;
  function showHL(){const k=hoverK||nearK;if(k===shown)return;shown=k;
    $$('.hl',b).forEach(c=>c.classList.toggle('on',c.dataset.k===k));
    $$('.sign',b).forEach(s=>s.classList.toggle('on',s.dataset.k===k));
        if(k&&hoverK===k&&k!==nearK)setBub(b,k==='board'?'약속 카드 게시판이에요. 누르면 가요.':`${MIS[k].place}: 미션 ${MIS[k].no} ${MIS[k].title}. 누르면 가요.`,false);
    else if(!k)setBub(b,base,false);}
  function setNear(k,quiet){if(k===nearK)return;nearK=k;showHL();
    if(k){enter.hidden=false;$('span',enter).textContent=k==='board'?'약속 카드 열기':`들어가기: 미션 ${MIS[k].no}`;
      const t=k==='board'?'약속 카드 게시판이에요. 약속 카드 열기를 누르세요.':`${MIS[k].place}이에요. 들어가기를 누르면 미션 ${MIS[k].no}, ${MIS[k].title}이 시작돼요.`;setBub(b,t,!quiet);}
    else{enter.hidden=true;setBub(b,base,false);}}
  function nearOf(p){let best=null,bd=1e9;for(const k of PLACES){const h=VPOS[k].hot,s=VPOS[k].stand;const inside=p[0]>h[0]-4&&p[0]<h[0]+h[2]+4&&p[1]>h[1]-4&&p[1]<h[1]+h[3]+4;const d=Math.hypot(p[0]-s[0],p[1]-s[1]);if((inside||d<22)&&d<bd){bd=d;best=k;}}return best;}
  function open(k){sfx('ok');if(k==='board')go('promise');else go('mission',k);}
  enter.onclick=()=>{if(nearK)open(nearK);};

  // 움직이기: 땅을 누르면 그곳으로, 방향 버튼·키보드로도 움직여요
  let target=null,arrive=null,dir=[0,0],last=0,frame=0,raf=0;
  const clamp=(v,a,z)=>Math.max(a,Math.min(z,v));
  function loop(t){const dt=Math.min(.05,(t-(last||t))/1000);last=t;let mx=0,my=0;
    if(dir[0]||dir[1]){mx=dir[0];my=dir[1];target=null;arrive=null;}
    else if(target){const dx=target[0]-pos[0],dy=target[1]-pos[1],d=Math.hypot(dx,dy);if(d<2){pos=[...target];target=null;place();const f=arrive;arrive=null;if(f){f();return;}}else{mx=dx/d;my=dy/d;}}
    if(mx||my){const l=Math.hypot(mx,my),sp=125*dt;pos[0]=clamp(pos[0]+mx/l*sp,8,312);pos[1]=clamp(pos[1]+my/l*sp,28,206);place();
      if(mx)who.classList.toggle('flip',mx<0);const f=(Math.floor(t/160)%2)+1;if(f!==frame){frame=f;who.src=CHAR(S.char,f);}}
    else if(frame){frame=0;who.src=CHAR(S.char,0);}
    setNear(nearOf(pos));raf=requestAnimationFrame(loop);}
  nearK=nearOf(pos);if(nearK){enter.hidden=false;$('span',enter).textContent=nearK==='board'?'약속 카드 열기':`들어가기: 미션 ${MIS[nearK].no}`;showHL();}
  raf=requestAnimationFrame(loop);onLeave(()=>cancelAnimationFrame(raf));
  const toMap=e=>{const r=map.getBoundingClientRect();return [(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*208];};
  map.addEventListener('pointerdown',e=>{if(e.target.closest('.hot,.ani'))return;e.preventDefault();unlock();target=toMap(e);target[0]=clamp(target[0],8,312);target[1]=clamp(target[1]+6,28,206);arrive=null;sfx('tap');});
  $$('.hot',b).forEach(h=>{const k=h.dataset.k;
    h.addEventListener('pointerenter',()=>{hoverK=k;showHL();});
    h.addEventListener('pointerleave',()=>{if(hoverK===k){hoverK=null;showHL();}});
    h.onclick=()=>{sfx('tap');hoverK=k;showHL();speak(k==='board'?'약속 카드 게시판':`미션 ${MIS[k].no}. ${MIS[k].title}`);target=[...VPOS[k].stand];arrive=()=>open(k);};});
  // 방향 버튼: 누르고 있는 동안 움직여요
  $$('.dpad button',b).forEach(d=>{const v=d.dataset.d.split(',').map(Number);
    const on=e=>{e.preventDefault();unlock();dir=v;d.classList.add('on');},off=()=>{if(dir[0]===v[0]&&dir[1]===v[1])dir=[0,0];d.classList.remove('on');};
    d.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(n=>d.addEventListener(n,off));d.addEventListener('contextmenu',e=>e.preventDefault());});
  const KEYS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
  const kd=e=>{const v=KEYS[e.key];if(v){e.preventDefault();dir=v;}else if((e.key==='Enter'||e.key===' ')&&nearK&&!e.target.closest('button')){e.preventDefault();open(nearK);}};
  const ku=e=>{const v=KEYS[e.key];if(v&&dir[0]===v[0]&&dir[1]===v[1])dir=[0,0];};
  addEventListener('keydown',kd);addEventListener('keyup',ku);onLeave(()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);});
  $$('.ani',b).forEach(a=>a.onclick=()=>{sfx(a.dataset.a);a.classList.remove('hop');void a.offsetWidth;a.classList.add('hop');});
  $('#dress',b).onclick=()=>go('dress');$('#card',b).onclick=()=>go('promise');$('#set',b).onclick=()=>go('settings');
};

/* ---------- 꾸미기 방 ---------- */
SCREENS.dress=app=>{
  topbar(app,{title:'꾸미기 방'});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  function draw(){
    b.innerHTML=`${bub('별을 모으면 꾸미기 아이템이 열려요. 눌러서 입혀 보세요.')}<div class="dress"><div class="stage panel"><img class="pix bigbot" src="${ROBO(S.wear)}" alt="AI 로봇 친구"></div>
    <div class="items">${ITEMS.map(it=>{const open=S.stars>=it.need;return `<button class="item ${open?'':'locked'} ${S.wear[it.id]?'on':''}" data-id="${it.id}" ${open?'':'aria-disabled="true"'}>
      <img class="pix" src="${open?itemIcon(it.id):IMG('lock')}" alt=""><b>${it.name}</b><small>${open?(S.wear[it.id]?'입었어요':'눌러서 입기'):`별 ${it.need}개면 열려요`}</small></button>`;}).join('')}</div></div>`;
    $$('.item',b).forEach(e=>e.onclick=()=>{const it=ITEMS.find(i=>i.id===e.dataset.id);
      if(S.stars<it.need){sfx('soft');speak(`별을 ${it.need}개 모으면 ${it.name}이 열려요.`);return;}
      S.wear[it.id]=!S.wear[it.id];save();sfx('pop');speak(S.wear[it.id]?`${it.name}을 입었어요.`:`${it.name}을 벗었어요.`);draw();});
  }
  draw();say('별을 모으면 꾸미기 아이템이 열려요. 눌러서 입혀 보세요.');
};

/* ---------- 설정 ---------- */
SCREENS.settings=app=>{
  topbar(app,{title:'설정'});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  const rates=[[0.6,'아주 느리게'],[0.75,'느리게'],[0.9,'보통'],[1.05,'조금 빠르게']];
  b.innerHTML=`<div class="panel setp">
    <h2>읽어 주는 빠르기</h2><div class="row rates">${rates.map(([v,t])=>`<button class="btn sm ${Math.abs(S.rate-v)<.01?'on':''}" data-v="${v}">${t}</button>`).join('')}</div>
    <h2>효과음</h2><div class="row"><button class="btn sm snd2 ${S.sound?'on':''}">${S.sound?'소리 켜짐':'소리 꺼짐'}</button></div>
    <h2>바꾸기</h2><div class="row"><button class="btn sm" id="lv">놀이 방법 (${LEVELS[S.level]?.name||'-'})</button><button class="btn sm" id="ch">함께 다닐 친구</button></div>
    <h2>처음부터 다시</h2><p class="note">다음 학생이 쓸 때 누르세요. 누르면 한 번 더 물어봐요. 별, 꾸미기, 마을 불, 약속 카드가 처음 상태로 돌아가요. 활동 기록과 녹음은 남아요 (선생님 화면에서 지울 수 있어요).</p>
    <div class="row"><button class="btn sm reset"><span>처음부터 다시</span></button></div></div>`;
  say('설정이에요. 읽어 주는 빠르기와 효과음을 바꿀 수 있어요.');
  $$('.rates .btn',b).forEach(e=>e.onclick=()=>{S.rate=+e.dataset.v;save();$$('.rates .btn',b).forEach(x=>x.classList.toggle('on',x===e));speak('이 빠르기로 읽어 줄게요.');});
  $('.snd2',b).onclick=e=>{S.sound=!S.sound;save();e.currentTarget.textContent=S.sound?'소리 켜짐':'소리 꺼짐';e.currentTarget.classList.toggle('on',S.sound);sfx('tap');go('settings');};
  $('#lv',b).onclick=()=>go('level','back');$('#ch',b).onclick=()=>go('char');
  $('.reset',b).onclick=()=>{sfx('tap');
    const m=modal(`<p><b>처음부터 다시 할까요?</b><br>별, 꾸미기, 마을 불, 약속 카드가 처음으로 돌아가요.<br>활동 기록과 녹음은 남아요.</p><div class="row"><button class="btn sm no">아니요</button><button class="btn sm go yes">네, 처음부터 다시</button></div>`);
    speak('처음부터 다시 할까요?');$('.no',m).onclick=closeModal;
    $('.yes',m).onclick=()=>{closeModal();const keep={rate:S.rate,sound:S.sound,seenMic:S.seenMic};S=Object.assign(DEF(),keep);save();cheer('처음 상태로 돌아갔어요.',true);setTimeout(()=>go('start'),900);};};
};

/* ---------- 미션 진행 틀 ---------- */
SCREENS.mission=(app,mid)=>{
  const M=MIS[mid];const steps=MISSION_STEPS[mid](S.level);const rec=newRec(mid);
  topbar(app,{title:`미션 ${M.no} · ${M.title}`});
  const wrap=document.createElement('main');wrap.className='body mbody';app.appendChild(wrap);
  let i=0;const was=!!S.done[mid];
  function show(){wrap.innerHTML=`<div class="dots">${steps.map((_,j)=>`<i class="${j<i?'d':j===i?'c':''}"></i>`).join('')}</div><div class="step"></div>`;
    const body=$('.step',wrap);steps[i](body,{next,rec,mid});}
  function next(){i++;if(i<steps.length)show();else{S.done[mid]=true;save();go('done',{mid,was});}}
  show();
};

SCREENS.done=(app,{mid,was})=>{
  const M=MIS[mid];topbar(app,{title:`미션 ${M.no} 끝!`});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  const c=building(VPOS[mid].b,true);c.className='pix donebld';
  b.innerHTML=`<div class="donep panel"><div class="dl"></div><div class="dr"><h2>미션 ${M.no} 끝!</h2><p>${M.place}에 불이 켜져요.</p>
    <p class="small">약속 카드 칸 ${M.no}에 스티커를 붙일 수 있어요.</p><button class="btn go huge" id="back">마을로 가기</button></div></div>`;
  $('.dl',b).appendChild(c);
  say(`미션 ${M.no} 끝! 끝까지 해 냈어요. ${M.place}에 불이 켜져요. 마을로 가기를 눌러요.`);
  sfx('light');
  $('#back',b).onclick=()=>go('village',{lit:was?null:mid,from:mid});
};

/* ---------- 나의 하루 약속 카드 ---------- */
const SLOTS=[
  {no:1,m:'m1',icon:'robot',t:'AI 친구가 잘하는 일을 하나 말해요'},
  {no:2,m:'m2',icon:'bulb',t:'생각, 도움, 결정 순서를 알아요'},
  {no:3,m:'m3',icon:'person',t:'내가 직접 할 일을 하나 정해요',pick:'s3',q:'내가 직접 할 일을 하나 골라요.',opts:[{t:'내 가방은 내가 챙겨요',s:'가방 챙기기',icon:'bag'},{t:'숙제는 내가 먼저 해 봐요',s:'숙제하기',icon:'pencil'},{t:'친구에게 내가 먼저 인사해요',s:'인사하기',icon:'wave'}]},
  {no:4,m:'m4',icon:'heart',t:'마음이 힘든 일은 사람에게 말해요',pick:'s4',q:'마음이 힘들 때 누구에게 말할까요?',opts:[{t:'친구에게 말해요',s:'친구',icon:'friend'},{t:'선생님께 말해요',s:'선생님',icon:'teacher'},{t:'가족에게 말해요',s:'가족',icon:'family'}]}
];
const STICKERS=['star','heart','flower','sun','clover','robot'];
SCREENS.promise=app=>{
  topbar(app,{title:'나의 하루 약속 카드'});
  const b=document.createElement('main');b.className='body';app.appendChild(b);
  const pr=S.promise;let selSt=null;
  function draw(){
    b.innerHTML=`<div class="pcard panel"><div class="pslots">${SLOTS.map(s=>{const open=!!S.done[s.m];const st=pr.st[s.no]||[];
      const ch=s.pick&&pr[s.pick]?s.opts.find(o=>o.t===pr[s.pick]):null;const w=s.pick&&pr['w'+s.no];
      return `<div class="pslot ${open?'open':'locked'}" data-no="${s.no}" role="button" tabindex="0">
        <div class="pnum">${s.no}</div><p class="pt" data-say="${s.t}"><img src="${IMG(s.icon)}" alt="">${s.t}</p>
        ${open?`<div class="pst">${st.map(n=>`<img class="pix" src="${IMG(n)}" alt="">`).join('')||'<span class="ghost">스티커를 붙여요</span>'}</div>
          ${s.pick?`<div class="ppick">${ch?`<span class="picked">${S.level==='pic'?`<img class="pix" src="${IMG(ch.icon)}" alt="">`:''}${S.level==='pic'?ch.s:ch.t}</span>`:''}${w?`<span class="picked wimg" data-w="${w}">손글씨</span>`:''}<button class="btn sm pick" data-no="${s.no}">${ch||w?'다시 고르기':S.level==='wri'?'한 문장 쓰기':'고르기'}</button></div>`:''}`
        :`<div class="plock"><img class="pix" src="${IMG('lock')}" alt=""><span>미션 ${s.no}을 끝내면 열려요</span></div>`}</div>`;}).join('')}</div>
      <div class="ptray"><span>스티커</span>${STICKERS.map(n=>`<button class="stk ${selSt===n?'sel':''}" data-n="${n}"><img class="pix" src="${IMG(n)}" alt=""></button>`).join('')}
      <button class="btn go savep"><img class="pix" src="${IMG('okgreen')}" alt=""><span>이 카드를 저장해요</span></button></div></div>`;
    // 손글씨 미리보기
    $$('.wimg',b).forEach(async e=>{const o=await DB.get(e.dataset.w);if(o)e.innerHTML=`<img src="${o.data}" alt="손글씨">`;});
    // 스티커: 누른 뒤 칸을 누르거나, 끌어서 놓기
    const toggle=n=>{selSt=selSt===n?null:n;sfx('tap');$$('.stk',b).forEach(x=>x.classList.toggle('sel',x.dataset.n===selSt));if(selSt)speak('스티커를 붙일 칸을 눌러요.');};
    $$('.stk',b).forEach(e=>{
      e.addEventListener('pointerdown',ev=>{ev.preventDefault();const g=e.cloneNode(true);g.classList.add('ghostdrag');document.body.appendChild(g);const sx=ev.clientX,sy=ev.clientY;let moved=false;
        const pos=v=>{g.style.left=v.clientX-40+'px';g.style.top=v.clientY-40+'px';};pos(ev);g.style.display='none';
        const mv=v=>{if(Math.hypot(v.clientX-sx,v.clientY-sy)>10){moved=true;g.style.display='';}pos(v);};
        const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.remove();
          if(!moved){toggle(e.dataset.n);return;}const t=document.elementFromPoint(v.clientX,v.clientY);const sl=t&&t.closest('.pslot.open');if(sl)stick(+sl.dataset.no,e.dataset.n);};
        addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);});
    });
    $$('.pslot',b).forEach(e=>e.addEventListener('click',ev=>{if(ev.target.closest('.pick'))return;const no=+e.dataset.no;const s=SLOTS[no-1];
      if(!S.done[s.m]){sfx('soft');speak(`미션 ${no}을 끝내면 열려요.`);return;}
      if(selSt)stick(no,selSt);else speak(s.t);}));
    $$('.pick',b).forEach(e=>e.onclick=()=>pickFor(SLOTS[+e.dataset.no-1]));
    $('.savep',b).onclick=saveCard;
  }
  function stick(no,n){const a=pr.st[no]||(pr.st[no]=[]);if(a.length>=5)a.shift();a.push(n);save();sfx('pop');draw();}
  function pickFor(s){
    const m=modal(`<div class="mq"></div>`,'wide');const q=$('.mq',m);
    q.innerHTML=bub(s.q);say(s.q);
    if(S.level==='wri'){q.insertAdjacentHTML('beforeend','<div class="mpad"></div><div class="row"><button class="btn sm cancel">닫기</button><button class="btn go okw" disabled>다 썼어요</button></div>');
      const P=pad($('.mpad',q));P.onChange(()=>$('.okw',q).disabled=P.empty());
      $('.cancel',q).onclick=closeModal;
      $('.okw',q).onclick=async()=>{const id=uid();await DB.put({id,kind:'img',data:P.data(),m:'card',lv:S.level,t:Date.now(),q:s.q});pr['w'+s.no]=id;save();closeModal();sfx('ok');draw();};
      q.insertAdjacentHTML('beforeend','<button class="btn sm alt">보기에서 고를래요</button>');
      $('.alt',q).onclick=()=>{q.innerHTML=bub(s.q);choices(q,{opts:s.opts,pics:true,onPick:p=>{pr[s.pick]=p.t;save();closeModal();draw();}});};
      return;}
    choices(q,{opts:s.opts.map(o=>({...o,t:S.level==='pic'?o.s:o.t,full:o.t})),pics:S.level==='pic',onPick:p=>{pr[s.pick]=p.full;save();closeModal();sfx('ok');draw();}});
  }
  async function saveCard(){
    const W=1200,H=860;const [c,x]=mk(W,H);x.imageSmoothingEnabled=false;
    x.fillStyle='#8a5a2b';x.fillRect(0,0,W,H);x.fillStyle='#fff4dc';x.fillRect(18,18,W-36,H-36);
    x.fillStyle='#3b2a1e';x.font='bold 56px "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';x.textAlign='center';x.fillText('나의 하루 약속 카드',W/2,100);
    const imgs={};const ld=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
    for(const n of STICKERS)imgs[n]=await ld(IMG(n));
    for(let k=0;k<4;k++){const s=SLOTS[k];const bx=50+(k%2)*560,by=140+(k/2|0)*350;
      x.fillStyle=k%2===0?'#ffe9cc':'#fff';x.fillRect(bx,by,540,330);x.strokeStyle=S.done[s.m]?'#f08a24':'#bbb';x.lineWidth=8;x.strokeRect(bx,by,540,330);
      x.fillStyle='#3b2a1e';x.textAlign='left';x.font='bold 34px "Apple SD Gothic Neo", sans-serif';wrapText(x,`${s.no}. ${s.t}`,bx+24,by+56,490,44);
      (pr.st[s.no]||[]).forEach((n,j)=>{if(imgs[n])x.drawImage(imgs[n],bx+24+j*96,by+150,80,80);});
      if(s.pick){const t=pr[s.pick];if(t){x.font='bold 30px "Apple SD Gothic Neo", sans-serif';x.fillStyle='#c4621a';x.fillText(t,bx+24,by+290);}
        const w=pr['w'+s.no];if(w){const o=await DB.get(w);if(o){const im=await ld(o.data);if(im){const r=Math.min(240/im.width,110/im.height);x.drawImage(im,bx+280,by+200,im.width*r,im.height*r);}}}}
      if(!S.done[s.m]){x.fillStyle='rgba(120,120,120,.35)';x.fillRect(bx,by,540,330);}}
    const url=c.toDataURL('image/png');
    const m=modal(`<h2>카드 그림이 만들어졌어요</h2><img class="saveimg" src="${url}" alt="나의 하루 약속 카드"><p class="note">그림을 <b>길게 누르고</b> '사진 앱에 저장'을 눌러요.</p><div class="row"><button class="btn sm share" hidden>공유해서 저장하기</button><button class="btn go close">닫기</button></div>`,'wide');
    say('카드 그림이 만들어졌어요. 그림을 길게 누르고 사진 앱에 저장을 눌러요.');
    $('.close',m).onclick=closeModal;
    try{const blob=await(await fetch(url)).blob();const f=new File([blob],'약속카드.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){const sb=$('.share',m);sb.hidden=false;sb.onclick=()=>navigator.share({files:[f]}).catch(()=>{});}}catch(e){}
  }
  draw();
  const n=MIDS.filter(k=>S.done[k]).length;
  say(n===4?'나의 하루 약속 카드예요. 스티커를 골라 칸에 붙여요. 다 붙이면 카드를 저장해요.':'나의 하루 약속 카드예요. 미션을 끝낸 칸에 스티커를 붙일 수 있어요.');
};
function wrapText(x,t,X,Y,maxW,lh){let line='';for(const ch of t){if(x.measureText(line+ch).width>maxW){x.fillText(line,X,Y);Y+=lh;line=ch;}else line+=ch;}x.fillText(line,X,Y);}

/* ---------- 선생님 화면 (길게 눌러 열기) ---------- */
const OBS={many:'도움 많이 필요',some:'도움 조금 필요',self:'스스로 가능'};
SCREENS.teacher=app=>{
  topbar(app,{title:'선생님 · 활동 기록',home:'start'});
  const b=document.createElement('main');b.className='body tbody';app.appendChild(b);
  function draw(){
    b.innerHTML=`<div class="tnote panel"><b>기록은 이 iPad 안에만 저장되고 외부로 보내지 않아요.</b> 학생 이름이나 개인정보는 남기지 않아요. 관찰 표시는 이 화면에서만 보여요.
      <div class="row"><button class="btn sm" id="copy">텍스트로 복사</button><button class="btn sm" id="wipe">기록 지우기</button><button class="btn sm go" id="stu">학생 화면으로</button></div></div>
      <div class="tlist">${RECS.length?RECS.map(r=>recHTML(r)).join(''):'<p class="empty panel">아직 기록이 없어요.</p>'}</div>`;
    $$('.obs button',b).forEach(e=>e.onclick=()=>{const r=RECS.find(x=>x.id===e.dataset.r);r.obs=r.obs===e.dataset.o?null:e.dataset.o;saveRecs();draw();});
    $$('.mplay',b).forEach(e=>e.onclick=async()=>{const o=await DB.get(e.dataset.id);if(!o||!o.blob){e.textContent='찾을 수 없어요';return;}const a=new Audio(URL.createObjectURL(o.blob));a.play().catch(()=>{});});
    $$('.mdel',b).forEach(e=>e.onclick=()=>{const m=modal(`<p>이 녹음을 지울까요?</p><div class="row"><button class="btn sm no">아니요</button><button class="btn sm yes">지워요</button></div>`);
      $('.no',m).onclick=closeModal;$('.yes',m).onclick=async()=>{await DB.del(e.dataset.id);const r=RECS.find(x=>x.id===e.dataset.r);r.media=r.media.filter(x=>x.id!==e.dataset.id);saveRecs();closeModal();draw();};});
    $$('.mimg',b).forEach(async e=>{const o=await DB.get(e.dataset.id);e.innerHTML=o?`<img src="${o.data}" alt="손글씨">`:'(찾을 수 없어요)';});
    $('#copy',b).onclick=copyText;
    $('#stu',b).onclick=()=>go('start');
    $('#wipe',b).onclick=()=>{const m=modal(`<p><b>모든 활동 기록과 녹음, 손글씨를 지울까요?</b><br>지우면 되돌릴 수 없어요.</p><div class="row"><button class="btn sm no">아니요</button><button class="btn sm yes">네, 모두 지워요</button></div>`);
      $('.no',m).onclick=closeModal;$('.yes',m).onclick=async()=>{RECS=[];saveRecs();await DB.clear();S.promise.w3=null;S.promise.w4=null;save();closeModal();draw();};};
  }
  function recHTML(r){const M=MIS[r.m];
    return `<article class="trec panel"><h3>${fmtTime(r.t)} · 미션 ${M.no} ${M.title} · ${LEVELS[r.lv]?.name||''}</h3>
      ${r.items.length?`<ul>${r.items.map(i=>`<li>${esc(i.label)} → ${esc(i.box)}: ${i.tries?`다시 해서 맞게 놓음 (${i.tries}번 더 해 봄)`:'한 번에 맞게 놓음'}</li>`).join('')}</ul>`:''}
      ${r.reasons.length?`<ul class="rs">${r.reasons.map(x=>`<li><b>${esc(x.q)}</b> ${esc(x.a)}</li>`).join('')}</ul>`:''}
      ${r.media.length?`<div class="media">${r.media.map(x=>x.kind==='audio'?`<div class="maud"><span>녹음: ${esc(x.q||'')}</span><button class="btn sm mplay" data-id="${x.id}">듣기</button><button class="btn sm mdel" data-id="${x.id}" data-r="${r.id}">지우기</button></div>`:`<div class="mimgw"><span>손글씨: ${esc(x.q||'')}</span><div class="mimg" data-id="${x.id}"></div></div>`).join('')}</div>`:''}
      <div class="obs"><span>관찰</span>${Object.entries(OBS).map(([k,v])=>`<button class="${r.obs===k?'on':''}" data-r="${r.id}" data-o="${k}">${v}</button>`).join('')}</div></article>`;}
  function copyText(){
    const txt=RECS.map(r=>{const M=MIS[r.m];const L=[`[${fmtTime(r.t)}] 미션 ${M.no} ${M.title} · ${LEVELS[r.lv]?.name||''}`];
      r.items.forEach(i=>L.push(`- ${i.label} → ${i.box}: ${i.tries?`다시 해서 맞게 놓음 (${i.tries}번 더 해 봄)`:'한 번에 맞게 놓음'}`));
      r.reasons.forEach(x=>L.push(`- ${x.q} ${x.a}`));
      const na=r.media.filter(m=>m.kind==='audio').length,ni=r.media.filter(m=>m.kind==='img').length;
      if(na||ni)L.push(`- 녹음 ${na}개, 손글씨 ${ni}개 (선생님 화면에서 확인)`);
      L.push(`- 관찰: ${r.obs?OBS[r.obs]:'표시 안 함'}`);return L.join('\n');}).join('\n\n')||'기록이 없어요.';
    const fb=()=>{const m=modal(`<p>아래 글을 길게 눌러 '모두 선택' 후 복사하세요.</p><textarea class="copyta" readonly>${esc(txt)}</textarea><div class="row"><button class="btn go close">닫기</button></div>`,'wide');$('.close',m).onclick=closeModal;const ta=$('.copyta',m);ta.focus();ta.select();};
    try{navigator.clipboard.writeText(txt).then(()=>cheer('복사했어요. 메모 앱에 붙여 넣으세요.',true),fb);}catch(e){fb();}
  }
  draw();CUR.say='선생님 화면이에요.';
};
