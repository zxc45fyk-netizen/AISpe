'use strict';
/* 미션 4개. 문제는 문제 은행(bank.js)에서 섞어서 나와요. 로봇 친구의 말은 미리 써 둔 문장입니다. */

function nextBtn(body,text='다음',fn){body.insertAdjacentHTML('beforeend',`<div class="okrow"><button class="btn go nextb"><img class="pix" src="${IMG('okgreen')}" alt=""><span>${text}</span></button></div>`);const b=$$('.nextb',body).pop();b.onclick=()=>{sfx('tap');b.disabled=true;fn();};return b;}
/* 한 문제씩: 위에 진행 막대(점수 아님) */
function qprog(i,n){return `<div class="qprog" aria-hidden="true">${Array.from({length:n},(_,j)=>`<i class="${j<i?'d':j===i?'c':''}"></i>`).join('')}</div>`;}
function series(items,render,done){let i=0;const run=()=>render(items[i],i,()=>{i++;if(i<items.length)run();else done();});run();}

/* ===== 미션 1: AI 친구의 솜씨 ===== */
function m1sort(cards){return (body,{next,rec})=>{
  const lv=S.level;
  const intro='나는 잘하는 일과 어려운 일이 있어요. 카드를 알맞은 곳에 놓아 주세요.';
  body.innerHTML=bub(intro);
  say(lv==='pic'?intro+' 카드는 '+cards.map(c=>c.text).join(', ')+' 이에요.':intro);
  sorter(body,{big:lv==='pic',
    boxes:[{id:'good',label:'잘해요',sub:'AI 친구가 잘하는 일',cls:'ai',icon:'robot'},{id:'hard',label:'어려워요',sub:'사람이 해야 하는 일',cls:'person',icon:'person'}],
    cards,
    wrongMsg:(c)=>c.target==='good'?'다시 한 번 볼까요? AI 친구가 컴퓨터로 찾거나 계산하는 일이에요.':'다시 한 번 볼까요? 맛, 냄새, 마음, 몸처럼 사람이 직접 하는 일이에요.',
    onPlace:(c,box,t)=>{rec.item(c.text,box==='good'?'잘해요':'어려워요',t);setBub(body,c.why);},
    onDone:()=>{giveStar($('.boxes',body));setBub(body,'잘했어요! 이번에는 카드를 한 장씩 보고 골라 봐요.');nextBtn(body,'다음',next);}
  });
};}
function m1quiz(items){return (body,{next,rec})=>{
  const lv=S.level;
  series(items,(c,i,go)=>{
    const q='이 일은 누가 잘할까요?';
    body.innerHTML=`${bub(q)}${qprog(i,items.length)}<div class="qrow"><div class="qcard" data-say="${c.text}"><img src="${IMG(c.icon)}" alt=""><b>${c.text}</b></div><div class="cbox"></div></div>`;
    say(`${c.text}. ${q}`);
    let tries=0;
    choices($('.cbox',body),{pics:true,cols:2,opts:[
        {t:lv==='pic'?'AI 친구':'AI 친구가 잘해요',icon:'robot',side:'ai',v:'good'},
        {t:lv==='pic'?'사람':'사람이 해야 해요',icon:'person',side:'person',v:'hard'}],
      onPick:(p,b)=>{
        if(p.v!==c.target){tries++;cheer('다시 한 번 볼까요?',false);setBub(body,'다시 한 번 볼까요? '+(c.target==='good'?'AI 친구가 컴퓨터로 찾거나 계산하는 일이에요.':'맛, 냄새, 마음, 몸처럼 사람이 직접 하는 일이에요.'));return false;}
        rec.item(c.text,c.target==='good'?'잘해요':'어려워요',tries);cheer(null,true,b);
        const last=i===items.length-1;const cb=$('.cbox',body);
        cb.innerHTML=`<div class="lesson ${p.side}"><img src="${IMG(p.icon)}" alt=""><p>${c.why}</p></div>`;
        if(last){giveStar(cb);setBub(body,c.why+' AI 친구도 잘하는 일이 있고, 사람이 해야 하는 일도 있어요.');}else setBub(body,c.why);
        nextBtn(cb,last?'다음':'다음 카드',go);}});
  },next);
};}
function m1why(body,{next,rec,mid}){
  answerStep(body,{q:'AI 친구가 잘하는 일과 어려운 일은 왜 다를까요? 한 문장으로 써 보거나 말해 봐요.',mid,rec,next,ex:{pic:'bowl',t:'AI는 맛을 느낄 수 없어요.'},
    fallback:['AI는 맛을 느낄 수 없어요','친구 마음은 사람이 알아요','약속은 우리가 함께 정해요','AI는 계산과 길 찾기를 잘해요']});
}

/* ===== 미션 2: 순서를 지켜라 ===== */
function m2order(sto,again){return (body,{next,rec})=>{
  const pic=S.level==='pic';
  const intro=again?`한 번 더 해 봐요! 이번 이야기는 '${sto.topic}'이에요. 카드를 1번 장면부터 차례대로 놓아 주세요.`
    :`이야기 '${sto.topic}'을 봐요. 알맞은 카드를 1번 장면부터 차례대로 놓아 주세요.`;
  body.innerHTML=bub(intro);
  const ICON=['bulb','robot','check'],SIDE=['person','ai','person'],PW=['생각','도움','결정'];
  const caps=pic?sto.capP:sto.cap;
  const cards=sto.cards.map((t,k)=>({id:'k'+k,target:'s'+(k+1),side:SIDE[k],icon:ICON[k],text:pic?PW[k]:t,say:t.replace(':','.')}));
  let order=shuffle(cards);while(order.every((c,k)=>c===cards[k]))order=shuffle(cards);
  const SC=[0,1,2].map(k=>({id:'s'+(k+1),img:sto.pics[k],cap:caps[k],q:STORY_Q[k],hint:STORY_HINT[k],next:k<2?`좋아요! 이제 ${k+2}번 장면을 봐요. ${caps[k+1]}`:''}));
  say(intro+' 1번 장면. '+SC[0].cap+' '+SC[0].q);
  sorter(body,{big:true,layout:'order story',seq:true,
    boxes:SC.map((s,i)=>({id:s.id,label:String(i+1),sub:s.cap,html:`<img class="scn" src="${IMG(s.img)}" alt="${s.cap}"><p class="sq">${s.q}</p>`})),
    cards:order,
    wrongMsg:(c,id)=>'다시 한 번 볼까요? '+SC.find(s=>s.id===id).hint,
    onPlace:(c,box,t)=>{rec.item(`${sto.topic}: ${c.say.split('.')[0]}`,box.replace('s','')+'번 장면',t);const s=SC.find(x=>x.id===box);setBub(body,c.say+(s.next?' '+s.next:''));},
    onDone:()=>{giveStar($('.boxes',body));setBub(body,'맞아요! 사람이 생각하고, AI 친구가 돕고, 사람이 확인해서 결정해요.');nextBtn(body,'다음',next);}
  });
  $$('.box',body).forEach((e,i)=>e.addEventListener('click',()=>{if(!$('.card.sel',body))speak(`${i+1}번 장면. ${SC[i].cap} ${SC[i].q}`);},true));
};}
function m2hands(body,{next}){
  const t='손으로 함께 해 봐요. 생각, 도움, 결정!';
  body.innerHTML=`${bub(t)}<div class="hands">
    <button class="hcard person" data-say="생각. 손가락으로 머리를 톡톡 해요."><img class="pix" src="${IMG('bulb')}" alt=""><b>1 생각</b><span>손가락으로 머리를 톡톡</span></button>
    <button class="hcard ai" data-say="도움. 두 손을 앞으로 펴요."><img class="pix" src="${IMG('robot')}" alt=""><b>2 도움</b><span>두 손을 앞으로 펴요</span></button>
    <button class="hcard person" data-say="결정. 엄지를 척!"><img class="pix" src="${IMG('thumb')}" alt=""><b>3 결정</b><span>엄지를 척!</span></button></div>`;
  say('손으로 함께 해 봐요. 생각은 손가락으로 머리를 톡톡. 도움은 두 손을 앞으로 펴요. 결정은 엄지를 척! 다 하면 로봇 친구의 말을 확인하러 가요.');
  nextBtn(body,'다 했어요',next);
}
function scene2(withMark){
  const c=new Image();c.src=scene2SVG();c.className='scene';c.alt='정류장, 도서관, 공원 그림';
  const w=document.createElement('div');w.className='scenew';w.appendChild(c);
  w.insertAdjacentHTML('beforeend',`<span class="lbl" style="left:47%;top:2%">공원</span><span class="lbl" style="left:4%;top:56%">정류장</span><span class="lbl" style="left:58%;top:94%">도서관</span>${withMark?'<div class="mark" style="left:49%;top:55%;width:34%;height:44%"><b>?</b></div>':''}`);
  return {w,c};
}
function checkPic(it,mark){
  const w=document.createElement('div');w.className='ckpic';w.innerHTML=`<img src="${IMG(it.pic)}" alt="">`;return w;
}
function m2checks(items,ctx){return (body,{next,rec})=>{
  const pic=S.level==='pic';
  series(items,(it,i,go)=>{
    const Q='로봇 친구의 말이 그림과 같나요?';
    body.innerHTML=`${qprog(i,items.length)}<div class="two"><div class="col1"></div><div class="col2">${bub(`<span class="quote">"${it.say}"</span>`,'route')}<p class="qline" data-say="${Q}">${Q}</p><div class="cbox"></div></div></div>`;
    $('.col1',body).appendChild(checkPic(it,pic));
    say(`${i===0?'로봇 친구가 그림을 보고 말해요. 맞는지 내가 확인해요. ':''}로봇 친구: ${it.say} ${Q}`);
    let tries=0;
    choices($('.cbox',body),{cols:pic?2:1,pics:pic,opts:[{t:pic?'같아요':'그림과 같아요',icon:'same',v:true},{t:pic?'달라요':'다른 부분이 있어요',icon:'diff',v:false}],
      onPick:(p,b)=>{
        if(p.v!==it.ok){tries++;cheer('다시 한 번 볼까요?',false);const ql=$('.qline',body);ql.textContent='다시 한 번 볼까요? '+it.look;ql.dataset.say=ql.textContent;speak(ql.textContent);return false;}
        rec.reason(`로봇 친구: "${it.say}"`,p.t+(tries?` (${tries}번 더 해 봄)`:''));cheer(null,true,b);
        {const ql=$('.qline',body);ql.textContent=Q;ql.dataset.say=Q;}
        if(!it.ok){ctx.fixes.push(it.fix);ctx.items.push(it);}
        const last=i===items.length-1;
        const msg=it.ok?'맞아요! 확인해 보니 그림과 같아요. 확인은 항상 내가 해요.':`맞아요! ${it.fix} AI 친구도 틀릴 수 있어요. 마지막에 확인하는 사람은 나예요.`;
        const cb=$('.cbox',body);cb.innerHTML=`<div class="lesson person" data-say="${msg}">${it.ok?`<p>확인해 보니 그림과 같아요.</p>`:`<p>${it.fix}</p>`}<p><b>${it.ok?'확인은 항상 내가 해요.':'AI 친구도 틀릴 수 있어요.<br>마지막에 확인하는 사람은 나예요.'}</b></p></div>`;
        say(msg);if(last)giveStar(cb);nextBtn(cb,last?'다음':'다음 그림',go);}});
  },next);
};}
function m2say(ctx){return (body,{next,rec,mid})=>{
  answerStep(body,{q:'로봇 친구가 틀리게 말한 것을 하나 골라, 바르게 고쳐 쓰거나 말해 봐요.',mid,rec,next,ex:ctx.items.length?{pic:ctx.items[0].pic,t:ctx.items[0].fix}:{pic:'ck_apple',t:'사과는 3개예요.'},
    fallback:ctx.fixes.length?ctx.fixes:['사과는 3개예요','공은 의자 아래에 있어요']});
};}

/* ===== 미션 3: 내가 맡을 일은? ===== */
const QCARDS=`<aside class="qcards"><div class="qc" data-say="내가 직접 해야 배우는 일인가요?"><img src="%Q1%" alt=""><span>내가 직접 해야 배우는 일인가요?</span></div><div class="qc" data-say="결과가 맞는지 누가 확인하나요?"><img src="%Q2%" alt=""><span>결과가 맞는지 누가 확인하나요?</span></div></aside>`;
function qcards(){return QCARDS.replace('%Q1%',IMG('book')).replace('%Q2%',IMG('magnifier'));}
function posterHTML(p,k,picks){return `<div class="poster"><div class="ph"><img src="${IMG(p.icon)}" alt=""><span>${p.name}</span></div>
  ${p.steps.map((s,j)=>`<div class="pp ${k>j?'on':''}">${k>j?`<img src="${IMG(s.icon)}" alt=""><span>${s.t}</span><em class="${picks[j]}">${picks[j]==='ai'?'AI 친구 도움':'내가 직접'}</em>`:`<span>${j+1}단계 ?</span>`}</div>`).join('')}</div>`;}
function m3intro(ps){return (body,{next})=>{
  const t=`오늘은 ${ps.map(p=>p.name).join(', ')}을 만들어요. 단계마다 내가 직접 할지, AI 친구 도움을 받을지 골라요. 모두 내가 직접 해도 좋아요.`;
  body.innerHTML=`<div class="m3">${qcards()}<div class="m3c">${bub(t)}<div class="plist">${ps.map((p,i)=>`<div class="pitem" data-say="${p.name}"><b>${i+1}</b><img src="${IMG(p.icon)}" alt=""><span>${p.name}</span></div>`).join('')}</div></div></div>`;
  say(t);nextBtn($('.m3c',body),'시작해요',next);
};}
function m3choose(p,pi,k,picks){return (body,{next,rec})=>{
  const s=p.steps[k];if(k===0)picks.length=0;
  const head=k===0?`${pi+1}번째 만들기는 ${p.name}이에요. `:'';
  const lbl=`${k+1}단계: ${s.t}`;
  body.innerHTML=`<div class="m3">${qcards()}<div class="m3c">${bub(`${head}${lbl}. 누가 할까요?`)}<div class="m3row">${posterHTML(p,k,picks)}<div class="who2">
    <div class="qex" data-say="${lbl}. 예를 들면, ${s.ex}"><img src="${IMG(s.exi)}" alt=""><div><b>${lbl}</b><p><em>예시</em>${s.ex}</p></div></div>
    <div class="two-btn"><button class="opt person" data-w="me" data-say="내가 직접 해요."><img class="exi" src="${exImg('me',s.exi)}" alt="아이가 직접 하는 그림"><span>내가 직접</span></button><button class="opt ai" data-w="ai" data-say="AI 친구에게 도움을 받아요."><img class="exi" src="${exImg('ai',s.exi)}" alt="AI 친구가 도와주는 그림"><span>AI 친구 도움</span></button></div></div></div></div></div>`;
  say(`${head}${lbl}. 예를 들면, ${s.ex} 누가 할까요? 내가 직접, 아니면 AI 친구 도움.`);
  $$('.two-btn .opt',body).forEach(b=>b.onclick=()=>{const w=b.dataset.w;$$('.two-btn .opt',body).forEach(x=>{x.disabled=true;x.classList.toggle('sel',x===b);});
    picks[k]=w;rec.item(`${p.name} - ${s.t}`,w==='me'?'내가 직접':'AI 친구 도움',0);sfx('ok');
    setBub(body,w==='me'?s.me:s.ai);$('.poster',body).outerHTML=posterHTML(p,k+1,picks);
    if(k===2)giveStar(b);
    nextBtn($('.m3c',body),k===2?'다음':'다음 단계',next);});
};}
function m3reason(body,{next,rec,mid}){
  const lv=S.level;const q='왜 그렇게 골랐나요?';
  if(lv==='wri'){answerStep(body,{q:'왜 그렇게 골랐나요? 한 문장으로 쓰거나 말해 봐요.',mid,rec,next,pre:'',ex:{pic:'magnifier',t:'확인은 항상 내가 해요.'},fallback:['내가 직접 해야 배워요','아이디어만 도움 받고 싶어요','확인은 항상 내가 해요']});return;}
  body.innerHTML=`<div class="m3">${qcards()}<div class="m3c">${bub(q)}<div class="cbox"></div></div></div>`;say(q);
  const opts=lv==='pic'?[{t:'내가 직접 해야 배워요',icon:'book'},{t:'확인은 항상 내가 해요',icon:'magnifier'}]
    :[{t:'내가 직접 해야 배워요',icon:'book'},{t:'아이디어만 도움 받고 싶어요',icon:'bulb'},{t:'확인은 항상 내가 해요',icon:'magnifier'}];
  choices($('.cbox',body),{opts,pics:lv==='pic',cols:lv==='pic'?2:1,onPick:(p,b)=>{rec.reason(q,p.t);giveStar(b);cheer(null,true,b);
    if(lv==='sen'){setBub(body,'좋아요! 고른 이유를 말로도 해 볼까요? 녹음은 하고 싶을 때만 해요.');const cb=$('.cbox',body);cb.innerHTML='<div class="recbox"></div>';
      recorder($('.recbox',cb),{mid,q,onSaved:id=>rec.media(id,'audio',q),alt:'말하기는 건너뛰어도 괜찮아요.'});nextBtn(cb,'다음',next);}
    else setTimeout(next,1000);}});
}

/* ===== 미션 4: 도움 받을까, 내가 정할까? ===== */
function m4sort(cards){return (body,{next,rec})=>{
  const intro='장면 카드를 한 장씩 보고, 알맞은 상자에 놓아 주세요.';
  body.innerHTML=bub(intro);say(intro+' 첫 번째 카드는 '+cards[0].text+' 이에요.');
  sorter(body,{one:true,big:true,layout:'side',
    boxes:[{id:'ai',label:'AI 친구에게 도움 받아요',cls:'ai',icon:'robot'},{id:'me',label:'내가 정해요',sub:'사람 마음이 필요해요',cls:'person',icon:'person'}],
    cards,
    wrongMsg:(c)=>c.target==='ai'?'다시 한 번 볼까요? 찾아보거나 알아보는 일은 AI 친구가 도울 수 있어요.':'다시 한 번 볼까요? 내 마음이나 친구 마음이 필요한 일이에요.',
    onPlace:(c,box,t,boxEl)=>{rec.item(c.text,box==='ai'?'AI 친구에게 도움 받아요':'내가 정해요 / 사람 마음이 필요해요',t);
      if(!c.heart){setBub(body,c.why);return wait(1600).then(()=>{const n=$('.tray .card span',body);if(n)speak('다음 카드는 '+n.textContent);});}
      setBub(body,c.why,false);
      return new Promise(res=>{const m=modal(`<div class="mq">${bub('이런 일은 누구에게 이야기할까요?')}</div>`,'wide');speak(c.why+' 이런 일은 누구에게 이야기할까요?');
        choices($('.mq',m),{pics:true,opts:[{t:'친구',icon:'friend'},{t:'선생님',icon:'teacher'},{t:'가족',icon:'family'}],
          onPick:(p,b)=>{rec.reason(`${c.text}: 누구에게 이야기할까요?`,p.t);
            $('.mq',m).innerHTML=`<div class="lesson person"><img src="${IMG(p.icon)}" alt=""><p><b>좋아요. 마음이 힘든 일은 사람에게 말해요.</b></p></div><div class="okrow"><button class="btn go">다음</button></div>`;
            speak('좋아요. 마음이 힘든 일은 사람에게 말해요.');$('.mq .btn',m).onclick=()=>{closeModal();res();const n=$('.tray .card span',body);if(n)speak('다음 카드는 '+n.textContent);};}});});},
    onDone:()=>{giveStar($('.boxes',body));setBub(body,'AI 친구에게 도움 받을 일도 있고, 내가 정하거나 사람 마음이 필요한 일도 있어요.');nextBtn(body,'다음',next);}
  });
};}
function m4mine(body,{next,rec,mid}){
  answerStep(body,{q:'내 생활에서 AI 친구에게 도움 받고 싶은 일 한 가지를 쓰거나 말해 봐요.',mid,rec,next,ex:{pic:'weather',t:'내일 날씨 알아보기'},
    fallback:['모르는 낱말 뜻 찾기','내일 날씨 알아보기','좋아하는 노래 추천 받기','가고 싶은 곳 길 찾기']});
}

/* 미션을 시작할 때마다 문제 은행에서 새로 뽑아요 */
const MISSION_STEPS={
  m1:lv=>{const n=lv==='pic'?2:3;const g=shuffle(BANK1.filter(c=>c.target==='good')),h=shuffle(BANK1.filter(c=>c.target==='hard'));
    const st=[m1sort(shuffle([...g.slice(0,n),...h.slice(0,n)])),m1quiz(shuffle([...g.slice(n,n+2),...h.slice(n,n+2)]))];
    if(lv==='wri')st.push(m1why);return st;},
  m2:lv=>{const [s1,s2]=shuffle(BANK2_ORDER);const T=shuffle(BANK2_CHECK.filter(c=>c.ok)),F=shuffle(BANK2_CHECK.filter(c=>!c.ok));
    const chk=shuffle([T[0],F[0],F[1],shuffle([T[1],F[2]])[0]]);const ctx={fixes:[],items:[]};
    const st=[m2order(s1),m2hands,m2checks(chk,ctx),m2order(s2,true)];if(lv==='wri')st.push(m2say(ctx));return st;},
  m3:lv=>{const ps=shuffle(BANK3).slice(0,3);const st=[m3intro(ps)];
    ps.forEach((p,pi)=>{const picks=[];[0,1,2].forEach(k=>st.push(m3choose(p,pi,k,picks)));});st.push(m3reason);return st;},
  m4:lv=>{const me=BANK4.filter(c=>c.target==='me');const hearts=shuffle(me.filter(c=>c.heart)).slice(0,2);
    const cards=shuffle([...pickBalanced(BANK4,'target',[['ai',4]]),...hearts,...shuffle(me.filter(c=>!c.heart)).slice(0,4-hearts.length)]);
    const st=[m4sort(cards)];if(lv==='wri')st.push(m4mine);return st;}
};
