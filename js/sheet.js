'use strict';
/* 학습지: 게임과 같은 문제 은행으로 종이 학습지를 만들어요.
   인쇄해서 연필로 하거나, 화면에서 칸을 눌러 ○ 표시를 해요. (아무것도 저장하지 않아요) */
SCREENS.sheet=app=>{
  topbar(app,{title:'학습지'});
  const b=document.createElement('main');b.className='body wsbody';app.appendChild(b);
  let mis='all',lv=S.level||'sen',data=null;
  const MLIST=[['all','전체'],['m1','미션 1'],['m2','미션 2'],['m3','미션 3'],['m4','미션 4']];
  b.innerHTML=`<div class="wsw"><aside class="wsctl panel">
    <h3>미션</h3><div class="seg mis">${MLIST.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div>
    <h3>놀이 방법</h3><div class="seg lvs">${Object.entries(LEVELS).map(([k,v])=>`<button data-k="${k}">${v.name}</button>`).join('')}</div>
    <button class="btn sm" id="wnew"><span>새 문제로 바꾸기</span></button>
    <button class="btn sm" id="wkey"><span>정답 보기</span></button>
    <button class="btn sm go" id="wprint"><img src="${IMG('sentence')}" alt=""><span>인쇄하기</span></button>
    <p class="note">칸을 누르면 ○ 표시가 돼요. 글을 누르면 읽어 줘요.</p>
  </aside><div class="wsview"><div class="paper"></div></div></div>`;
  const paper=$('.paper',b);

  function gen(){
    const half=n=>[n/2,n/2];
    const n1=lv==='pic'?4:6,n4=lv==='pic'?4:6,nc=lv==='pic'?2:3;
    const T=shuffle(BANK2_CHECK.filter(c=>c.ok)),F=shuffle(BANK2_CHECK.filter(c=>!c.ok));
    data={
      m1:shuffle(pickBalanced(BANK1,'target',[['good',half(n1)[0]],['hard',half(n1)[1]]])),
      m2:{story:shuffle(BANK2_ORDER)[0],checks:shuffle([T[0],F[0],...(nc>2?[shuffle([T[1],F[1]])[0]]:[])])},
      m3:shuffle(BANK3)[0],
      m4:shuffle(pickBalanced(BANK4,'target',[['ai',half(n4)[0]],['me',half(n4)[1]]]))
    };
    data.m2.order=shuffle([0,1,2]);
  }
  const P=lv=>lv==='pic';
  const box=(label,icon,ans,side='')=>`<button class="wbox ${side}" ${ans?'data-a="1"':''}><img src="${IMG(icon)}" alt=""><em>${label}</em></button>`;
  const lines=(q,n=2)=>`<div class="wwrite"><p class="wq" data-say="${q}">${q}</p>${'<div class="wline"></div>'.repeat(n)}</div>`;
  const head=(no,m)=>`<h2><b>${no}</b>${MIS[m].title}<small>${MIS[m].place}</small></h2>`;

  function s1(){const pic=P(lv);
    return `<section class="wsec">${head(1,'m1')}
      <p class="wq" data-say="AI 친구가 잘하는 일인지, 사람이 해야 하는 일인지 알맞은 칸에 동그라미 하세요.">${pic?'알맞은 칸에 ○ 해요.':'AI 친구가 잘하는 일인지, 사람이 해야 하는 일인지 알맞은 칸에 ○ 하세요.'}</p>
      <div class="wgrid ${pic?'big':''}">${data.m1.map(c=>`<div class="witem"><div class="wpic"><img src="${IMG(c.icon)}" alt=""><span data-say="${c.text}">${c.text}</span></div>
        <div class="wch">${box(pic?'AI 친구':'AI 친구가 잘해요','robot',c.target==='good','ai')}${box(pic?'사람':'사람이 해야 해요','person',c.target==='hard','person')}</div></div>`).join('')}</div>
      ${lv==='wri'?lines('AI 친구가 잘하는 일과 어려운 일은 왜 다를까요? 한 문장으로 써 보세요.',2):''}</section>`;}

  function s2(){const pic=P(lv),{story,checks,order}=data.m2;const caps=pic?story.capP:story.cap;const PW=['생각','도움','결정'],IC=['bulb','robot','check'];
    const ckpic=it=>`<img class="wck" src="${IMG(it.pic)}" alt="">`;
    return `<section class="wsec">${head(2,'m2')}
      <div class="wpart"><p class="wq" data-say="그림 이야기를 보고, 카드의 네모 칸에 알맞은 장면 번호 1, 2, 3을 쓰세요.">① ${pic?'장면 번호를 써요. (1, 2, 3)':`'${story.topic}' 이야기를 보고, 카드의 □에 알맞은 장면 번호(1, 2, 3)를 쓰세요.`}</p>
        <div class="wscn">${[0,1,2].map(k=>`<figure><b>${k+1}</b><img src="${IMG(story.pics[k])}" alt=""><figcaption data-say="${caps[k]}">${caps[k]}</figcaption></figure>`).join('')}</div>
        <div class="wcards">${order.map(k=>`<div class="wcard ${k===1?'ai':'person'}"><button class="wnum" data-a="${k+1}"></button><img src="${IMG(IC[k])}" alt=""><span data-say="${story.cards[k]}">${pic?PW[k]:story.cards[k]}</span></div>`).join('')}</div></div>
      <div class="wpart"><p class="wq" data-say="로봇 친구의 말이 그림과 같은지 확인하고, 알맞은 칸에 동그라미 하세요.">② ${pic?'로봇 친구의 말이 맞나요? ○ 해요.':'로봇 친구의 말이 그림과 같은지 확인하고, 알맞은 칸에 ○ 하세요.'}</p>
        <p class="wtip">AI 친구도 틀릴 수 있어요. 마지막에 확인하는 사람은 나예요.</p>
        ${checks.map(it=>`<div class="wcheck">${ckpic(it)}<div class="wcr"><p class="wsay" data-say="로봇 친구: ${it.say}"><img src="${IMG('robot')}" alt="">"${it.say}"</p>
          <div class="wch">${box(pic?'같아요':'그림과 같아요','same',it.ok)}${box(pic?'달라요':'다른 부분이 있어요','diff',!it.ok)}</div>
          ${lv==='wri'?`<div class="wfix"><span>다르면 바르게 고쳐 써요:</span><div class="wline"></div></div>`:''}${it.fix?`<p class="wkey">${it.fix}</p>`:''}</div></div>`).join('')}
        </div></section>`;}

  function s3(){const pic=P(lv),p=data.m3;
    const reasons=pic?[['내가 직접 해야 배워요','book'],['확인은 항상 내가 해요','magnifier']]:[['내가 직접 해야 배워요','book'],['아이디어만 도움 받고 싶어요','bulb'],['확인은 항상 내가 해요','magnifier']];
    return `<section class="wsec">${head(3,'m3')}
      <p class="wq" data-say="${p.name}을 만들어요. 단계마다 누가 할지 골라 동그라미 하세요. 어느 쪽을 골라도 좋아요.">${pic?`<b>${p.name}</b> 만들기. 누가 할까요? ○ 해요.`:`<b>${p.name}</b>을(를) 만들어요. 단계마다 누가 할지 골라 ○ 하세요. 어느 쪽을 골라도 좋아요.`}</p>
      <div class="wsteps">${p.steps.map((s,k)=>`<div class="wstep"><div class="wpic"><img src="${IMG(s.exi)}" alt=""><span data-say="${k+1}단계. ${s.t}. 예시. ${s.ex}">${k+1}단계: ${s.t}<small class="wex">예시: ${s.ex}</small></span></div>
        <div class="wch">${box('내가 직접','person',false,'person')}${box('AI 친구 도움','robot',false,'ai')}</div></div>`).join('')}</div>
      <p class="wkey show">정답이 따로 없어요. 고른 까닭을 함께 이야기해요. 마지막 확인은 내가 해요.</p>
      ${lv==='wri'?lines('왜 그렇게 골랐나요? 한 문장으로 써 보세요.',2):`<p class="wq" data-say="왜 그렇게 골랐나요?">왜 그렇게 골랐나요? ○ 하세요.</p><div class="wch wide">${reasons.map(([t,i])=>box(t,i,false)).join('')}</div>`}
      </section>`;}

  function s4(){const pic=P(lv);
    return `<section class="wsec">${head(4,'m4')}
      <p class="wq" data-say="AI 친구에게 도움 받을 일인지, 내가 정할 일인지 알맞은 칸에 동그라미 하세요.">${pic?'알맞은 칸에 ○ 해요.':'AI 친구에게 도움 받을 일인지, 내가 정할 일인지 알맞은 칸에 ○ 하세요.'}</p>
      <div class="wgrid ${pic?'big':''}">${data.m4.map(c=>`<div class="witem"><div class="wpic"><img src="${IMG(c.icon)}" alt=""><span data-say="${c.text}">${c.text}</span></div>
        <div class="wch">${box(pic?'도움 받아요':'AI 친구에게 도움 받아요','robot',c.target==='ai','ai')}${box(pic?'내가 정해요':'내가 정해요 (사람 마음)','person',c.target==='me','person')}</div></div>`).join('')}</div>
      <p class="wq" data-say="마음이 힘들 때 누구에게 이야기할까요? 여러 개 골라도 좋아요.">마음이 힘들 때 누구에게 이야기할까요? ${pic?'○ 해요.':'○ 하세요. (여러 개 골라도 좋아요)'}</p>
      <div class="wch wide who3">${box('친구','friend',true)}${box('선생님','teacher',true)}${box('가족','family',true)}</div>
      ${lv==='wri'?lines('내 생활에서 AI 친구에게 도움 받고 싶은 일을 한 가지 써 보세요.',2):''}</section>`;}

  function render(){
    const secs={m1:s1,m2:s2,m3:s3,m4:s4};
    const list=mis==='all'?MIDS:[mis];
    paper.innerHTML=`<header class="whead"><div><h1>우리 생활 놀이터 학습지</h1><p class="wsub">AI 친구와 함께하는 하루 미션 · ${LEVELS[lv].name}</p></div>
      <div class="wmeta"><span>날짜: <i></i></span><span>이름: <i></i></span></div></header>
      ${list.map(k=>secs[k]()).join('')}
      ${mis==='all'?`<section class="wsec wend"><h2><b>★</b>오늘의 약속 따라 쓰기</h2><p class="trace">확인은 내가 해요</p><p class="trace">결정은 내가 해요</p></section>`:''}`;
    $$('.seg.mis button',b).forEach(x=>x.classList.toggle('on',x.dataset.k===mis));
    $$('.seg.lvs button',b).forEach(x=>x.classList.toggle('on',x.dataset.k===lv));
    $$('.wbox',paper).forEach(x=>x.onclick=()=>{sfx('tap');x.classList.toggle('on');});
    $$('.wnum',paper).forEach(x=>x.onclick=()=>{sfx('tap');const v=((+x.textContent||0)+1)%4;x.textContent=v||'';});
  }
  $$('.seg.mis button',b).forEach(x=>x.onclick=()=>{sfx('tap');mis=x.dataset.k;render();});
  $$('.seg.lvs button',b).forEach(x=>x.onclick=()=>{sfx('tap');lv=x.dataset.k;gen();render();});
  $('#wnew',b).onclick=()=>{sfx('ok');gen();render();$('.wsview',b).scrollTop=0;cheer('새 문제로 바꿨어요.',true);};
  $('#wkey',b).onclick=e=>{const on=paper.classList.toggle('key');e.currentTarget.classList.toggle('on',on);$('span',e.currentTarget).textContent=on?'정답 숨기기':'정답 보기';sfx('tap');};
  $('#wprint',b).onclick=()=>{sfx('tap');try{window.print();}catch(e){}};
  gen();render();
  say('학습지예요. 미션과 놀이 방법을 고르고, 인쇄하기를 누르면 종이로 할 수 있어요. 화면에서 칸을 눌러 표시해도 돼요.');
};
