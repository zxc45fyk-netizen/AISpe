'use strict';
/* 공통 부품: 카드 끌어놓기, 말로 답하기(녹음), 손글씨 쓰기, 고르기 */

/* ---------- 카드 끌어놓기 ----------
   카드를 한 번 누르면 읽어 주고 선택 표시 → 상자를 누르면 놓여요.
   누른 채 움직이면 바로 끌 수 있어요. 상자 근처에 놓으면 자석처럼 붙어요. */
function sorter(host,{boxes,cards,one=false,big=false,layout='',seq=false,onPlace,onDone,wrongMsg}){
  host.insertAdjacentHTML('beforeend',`<div class="sort ${one?'one':''} ${layout}">
    <div class="boxes">${boxes.map(b=>`<div class="box ${b.cls||''}" data-box="${b.id}" role="button" tabindex="0">
      <div class="boxhead">${b.icon?`<img class="pix" src="${IMG(b.icon)}" alt="">`:''}<div><b>${b.label}</b>${b.sub?`<small>${b.sub}</small>`:''}</div></div>
      ${b.html||''}<div class="slot"></div></div>`).join('')}</div>
    <div class="tray"></div></div>`);
  const root=host.lastElementChild,tray=$('.tray',root);
  const left=[...cards],tries={};let sel=null,busy=false;
  const boxEls=$$('.box',root);
  /* 차례대로 채우기: 지금 채울 상자만 밝게 */
  const curBox=()=>boxEls.find(e=>!e.classList.contains('filled'));
  function mark(){if(!seq)return;const c=curBox();boxEls.forEach(e=>{e.classList.toggle('now',e===c);e.classList.toggle('wait',!e.classList.contains('filled')&&e!==c);});}
  mark();
  function cardEl(c){const d=document.createElement('div');d.className=`card ${c.side||''} ${big?'big':''}`;d.dataset.id=c.id;
    d.innerHTML=`<img class="pix" src="${IMG(c.icon)}" alt=""><span>${c.text}</span>`;bind(d,c);return d;}
  function renderTray(){tray.innerHTML='';(one?left.slice(0,1):left).forEach(c=>tray.appendChild(cardEl(c)));
}
  function select(c,d){sel=c?{c,d}:null;$$('.card',tray).forEach(e=>e.classList.toggle('sel',!!c&&e===d));root.classList.toggle('picking',!!c);}
  function hilite(x,y){const b=find(x,y);boxEls.forEach(e=>e.classList.toggle('near',e===b));}
  function find(x,y){let best=null,bd=1e9;for(const e of boxEls){const r=e.getBoundingClientRect();const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);const dd=Math.hypot(dx,dy);if(dd<bd){bd=dd;best=e;}}return bd<110?best:null;}
  function back(d){d.classList.remove('drag');d.style.transition='transform .35s ease';d.style.transform='';setTimeout(()=>{d.style.transition='';},380);}
  function bind(d,c){
    d.addEventListener('pointerdown',e=>{if(busy||(e.button&&e.button>0))return;e.preventDefault();try{d.setPointerCapture(e.pointerId);}catch(_){}
      const sx=e.clientX,sy=e.clientY;let drag=false;
      const mv=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;if(!drag&&Math.hypot(dx,dy)>12){drag=true;d.classList.add('drag');select(null);}
        if(drag){d.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;hilite(ev.clientX,ev.clientY);}};
      const up=ev=>{d.removeEventListener('pointermove',mv);d.removeEventListener('pointerup',up);d.removeEventListener('pointercancel',up);
        boxEls.forEach(x=>x.classList.remove('near'));
        if(!drag){sfx('tap');speak(c.say||c.text);select(sel&&sel.c===c?null:c,d);return;}
        const b=ev.type==='pointercancel'?null:find(ev.clientX,ev.clientY);if(b)place(c,b,d);else back(d);};
      d.addEventListener('pointermove',mv);d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);});
  }
  boxEls.forEach(b=>b.addEventListener('click',()=>{if(busy)return;if(sel)place(sel.c,b,sel.d);else{const t=$('b',b).textContent;speak(t);}}));
  async function place(c,b,d){
    const id=b.dataset.box;select(null);
    if(seq&&b!==curBox()){back(d);const n=boxEls.indexOf(curBox())+1;const m=`지금은 ${n}번 장면을 채울 차례예요. 밝은 장면을 봐요.`;cheer('차례대로 해요',false);setBub(document,m);return;}
    if(c.target===id){
      busy=true;const i=left.indexOf(c);if(i>=0)left.splice(i,1);
      d.remove();const chip=document.createElement('div');chip.className=`chip ${b.classList.contains('ai')?'ai':b.classList.contains('person')?'person':''}`;
      chip.innerHTML=`<img class="pix" src="${IMG(c.icon)}" alt=""><span>${c.text}</span>`;$('.slot',b).appendChild(chip);
      cheer(null,true,b);
      try{if(onPlace)await onPlace(c,id,tries[c.id]||0,b);}catch(e){console.error(e);}
      b.classList.add('filled');mark();busy=false;renderTray();
      if(!left.length&&onDone)setTimeout(onDone,500);
    }else{
      tries[c.id]=(tries[c.id]||0)+1;
      back(d);d.classList.add('wiggle');setTimeout(()=>d.classList.remove('wiggle'),500);
      const m=(wrongMsg&&wrongMsg(c,id))||'다시 한 번 볼까요?';cheer('다시 한 번 볼까요?',false);
      const bb=$('.bub');if(bb)setBub(document,m);else speak(m);
    }
  }
  renderTray();
  return {root,left};
}

/* ---------- 말로 답하기 (녹음) ----------
   이 iPad 안에만 저장. 인터넷으로 보내지 않음. 글자로 바꾸거나 평가하지 않음. */
function recorder(host,{mid,q,onSaved,alt='말하기 대신 고르거나 쓸 수 있어요.'}){
  const el=document.createElement('div');el.className='rec';host.appendChild(el);
  let stream=null,mr=null,chunks=[],blob=null,url=null,timer=null,audio=null,saved=false;
  const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  const stopStream=()=>{if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}};
  function view(s){
    if(s==='idle')el.innerHTML=`<button class="btn mic"><img class="pix" src="${IMG('mic')}" alt=""><span>말로 답하기</span></button>`;
    if(s==='rec')el.innerHTML=`<button class="btn mic on"><img class="pix" src="${IMG('micred')}" alt=""><span>듣고 있어요<small>다 말하면 다시 눌러요</small></span></button>`;
    if(s==='review')el.innerHTML=`<div class="recrow"><button class="btn sm play"><img class="pix" src="${IMG('speaker')}" alt="" style="filter:brightness(.4)"><span>다시 듣기</span></button><button class="btn sm again"><img class="pix" src="${IMG('mic')}" alt=""><span>다시 녹음</span></button><button class="btn sm go keep"><img class="pix" src="${IMG('okgreen')}" alt=""><span>이대로 저장</span></button></div>`;
    if(s==='saved')el.innerHTML=`<div class="recrow"><div class="savedmsg"><img class="pix" src="${IMG('okgreen')}" alt="">녹음을 저장했어요</div><button class="btn sm play"><img class="pix" src="${IMG('speaker')}" alt="" style="filter:brightness(.4)"><span>다시 듣기</span></button></div>`;
    if(s==='no')el.innerHTML=`<p class="softmsg">${alt}</p>`;
    const b=$('.mic',el);if(b)b.onclick=()=>s==='rec'?stop():start();
    const p=$('.play',el);if(p)p.onclick=play;
    const a=$('.again',el);if(a)a.onclick=start;
    const k=$('.keep',el);if(k)k.onclick=keep;
  }
  async function start(){
    if(!can){view('no');return;}
    if(!S.seenMic){const m=modal(`<img class="pix big" src="${IMG('mic')}" alt=""><p>처음 녹음할 때 iPad가 마이크를 써도 되는지 물어봐요.</p><p><b>선생님이 '허용'을 눌러 주세요.</b></p><button class="btn go">알겠어요</button>`);
      say("처음 녹음할 때 iPad가 마이크를 써도 되는지 물어봐요. 선생님이 허용을 눌러 주세요.");
      $('.btn',m).onclick=()=>{S.seenMic=true;save();closeModal();begin();};return;}
    begin();
  }
  async function begin(){
    hush();
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){view('no');return;}
    const types=['audio/mp4','audio/webm;codecs=opus','audio/webm'];const mime=types.find(t=>{try{return MediaRecorder.isTypeSupported(t);}catch(e){return false;}});
    try{mr=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);}catch(e){stopStream();view('no');return;}
    chunks=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    mr.onstop=()=>{blob=new Blob(chunks,{type:mr.mimeType||mime||'audio/mp4'});stopStream();saved=false;view('review');};
    mr.start();view('rec');timer=setTimeout(stop,30000);
  }
  function stop(){clearTimeout(timer);if(mr&&mr.state!=='inactive')mr.stop();}
  function play(){if(!blob)return;if(audio)audio.pause();if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);audio=new Audio(url);audio.play().catch(()=>{});}
  async function keep(){if(!blob)return;const id=uid();await DB.put({id,kind:'audio',blob,type:blob.type,m:mid,lv:S.level,t:Date.now(),q});saved=true;view('saved');sfx('ok');if(onSaved)onSaved(id);}
  onLeave(()=>{clearTimeout(timer);try{if(mr&&mr.state!=='inactive')mr.stop();}catch(e){}stopStream();if(audio)audio.pause();});
  view(can?'idle':'no');
  return {get saved(){return saved;}};
}

/* ---------- 손글씨 쓰기 칸 ---------- */
function pad(host,{overlay=false,bg=null}={}){
  host.insertAdjacentHTML('beforeend',`<div class="pad ${overlay?'over':''}"><canvas aria-label="쓰기 칸"></canvas>
    <div class="padbar"><button class="btn sm pen on"><img class="pix" src="${IMG('pencil')}" alt=""><span>연필</span></button><button class="btn sm eraser"><span class="erz"></span><span>지우개</span></button><button class="btn sm clear"><span>다시 쓰기</span></button></div></div>`);
  const root=host.lastElementChild,cv=$('canvas',root);let ctx,mode='pen',dirty=false,last=null,W=0,H=0;const listeners=[];
  function size(){const r=cv.getBoundingClientRect();if(!r.width)return;const dpr=Math.min(2,devicePixelRatio||1);const old=dirty?cv.toDataURL():null;W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx=cv.getContext('2d');ctx.scale(dpr,dpr);ctx.lineCap='round';ctx.lineJoin='round';if(old){const i=new Image();i.onload=()=>ctx.drawImage(i,0,0,W,H);i.src=old;}}
  requestAnimationFrame(size);const ro=new ResizeObserver(()=>size());ro.observe(cv);onLeave(()=>ro.disconnect());
  const pt=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  function stroke(a,b,e){ctx.globalCompositeOperation=mode==='pen'?'source-over':'destination-out';ctx.strokeStyle=overlay?'#e0533d':'#2a1d14';ctx.lineWidth=mode==='pen'?(e.pointerType==='pen'?3+(e.pressure||.5)*6:overlay?7:6):36;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0]+.01,b[1]);ctx.stroke();}
  cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(_){}last=pt(e);stroke(last,last,e);if(mode==='pen'){dirty=true;listeners.forEach(f=>f());}});
  cv.addEventListener('pointermove',e=>{if(!last)return;const p=pt(e);stroke(last,p,e);last=p;});
  const end=()=>{last=null;};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  const pen=$('.pen',root),er=$('.eraser',root);
  pen.onclick=()=>{mode='pen';pen.classList.add('on');er.classList.remove('on');};
  er.onclick=()=>{mode='eraser';er.classList.add('on');pen.classList.remove('on');};
  $('.clear',root).onclick=()=>{ctx.clearRect(0,0,W,H);dirty=false;listeners.forEach(f=>f());};
  return {root,empty:()=>!dirty,onChange:f=>listeners.push(f),
    data(){const [c,x]=mk(Math.round(W),Math.round(H));x.fillStyle='#fff';x.fillRect(0,0,W,H);if(bg){x.imageSmoothingEnabled=false;x.drawImage(bg,0,0,W,H);}x.drawImage(cv,0,0,W,H);return c.toDataURL('image/png');}};
}

/* ---------- 보기 고르기: 누르면 읽어 주고 표시 → '골랐어요'로 확정 ---------- */
function choices(host,{opts,pics=false,cols=0,onPick,confirm='골랐어요'}){
  host.insertAdjacentHTML('beforeend',`<div class="choices ${pics?'pics':''}" style="${cols?`--cols:${cols}`:''}">${opts.map((o,i)=>`<button class="opt ${o.side||''}" data-i="${i}">${o.icon?`<img class="pix" src="${IMG(o.icon)}" alt="">`:''}<span>${o.t}</span></button>`).join('')}</div><div class="okrow"><button class="btn go okb" disabled><img class="pix" src="${IMG('okgreen')}" alt=""><span>${confirm}</span></button></div>`);
  const box=$$('.choices',host).pop();const ok=$$('.okb',host).pop();let pick=null;
  $$('.opt',box).forEach(b=>b.onclick=()=>{sfx('tap');pick=opts[+b.dataset.i];speak(pick.say||pick.t);$$('.opt',box).forEach(x=>x.classList.toggle('sel',x===b));ok.disabled=false;});
  ok.onclick=()=>{if(!pick)return;ok.disabled=true;$$('.opt',box).forEach(x=>x.disabled=true);
    const sel=$('.opt.sel',box);const r=onPick(pick,ok);
    if(r===false){/* 다시 고를 수 있어요: 고른 것은 살짝 흐리게 */pick=null;$$('.opt',box).forEach(x=>{x.disabled=false;x.classList.remove('sel');});if(sel)sel.classList.add('tried');}};
}

/* ---------- 한 문장 답하기 (쓰기형): 쓰기 또는 말하기, 보기 고르기도 가능 ---------- */
function answerStep(body,{q,mid,rec,fallback,next,star=true,pre='',ex=null}){
  body.innerHTML=`${pre}${bub(q)}<div class="ans"><div class="ansL"></div><div class="ansR">${ex?`<div class="exbox" data-say="예시. ${ex.t}"><img src="${IMG(ex.pic)}" alt=""><p><em>예시</em>${ex.t}</p></div>`:''}<p class="hint">쓰거나, 말로 답해요.</p><div class="recbox"></div><button class="btn go done" disabled><img class="pix" src="${IMG('okgreen')}" alt=""><span>다 했어요</span></button>${fallback?`<button class="btn sm alt">보기에서 고를래요</button>`:''}</div></div>`;
  say(q.replace(/<[^>]+>/g,''));
  const P=pad($('.ansL',body));let audioId=null;const done=$('.done',body);
  const upd=()=>{done.disabled=P.empty()&&!audioId;};P.onChange(upd);
  recorder($('.recbox',body),{mid,q,onSaved:id=>{audioId=id;rec.media(id,'audio',q);upd();},alt:'말하기 대신 쓰거나 고를 수 있어요.'});
  done.onclick=async()=>{done.disabled=true;if(!P.empty()){const id=uid();await DB.put({id,kind:'img',data:P.data(),m:mid,lv:S.level,t:Date.now(),q});rec.media(id,'img',q);}
    if(star)giveStar(done);cheer('잘 했어요!',true,done);setTimeout(next,1100);};
  const alt=$('.alt',body);if(alt)alt.onclick=()=>{const a=$('.ans',body);a.innerHTML='';
    choices(a,{opts:fallback.map(t=>({t})),onPick:(p,b)=>{rec.reason(q,p.t);if(star)giveStar(b);cheer(null,true,b);setTimeout(next,1100);}});};
}
