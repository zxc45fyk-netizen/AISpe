'use strict';
/* 문제 은행: 장소마다 15문제. 미션을 할 때마다 섞어서 몇 개씩 나와요.
   모든 문제는 미리 써 둔 문장이에요. (실제 AI 연결 없음) */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};

/* 미션 1 · 로봇 친구의 집: AI 친구가 잘하는 일 / 사람이 해야 하는 일 (15) */
const BANK1=[
  {id:'a1',text:'길 찾기',icon:'map',target:'good',why:'길 찾기는 AI 친구가 지도를 보고 잘 찾아요.'},
  {id:'a2',text:'다른 나라 말로 바꾸기',icon:'translate',target:'good',why:'다른 나라 말로 바꾸는 일은 AI 친구가 잘해요.'},
  {id:'a3',text:'노래 추천',icon:'music',target:'good',why:'좋아할 만한 노래를 AI 친구가 골라 줄 수 있어요.'},
  {id:'a4',text:'내일 날씨 알아보기',icon:'weather',target:'good',why:'날씨 소식은 AI 친구가 빨리 찾아 줘요.'},
  {id:'a5',text:'큰 수 계산하기',icon:'calc',target:'good',why:'계산은 AI 친구가 빠르고 정확하게 해요.'},
  {id:'a6',text:'낱말 뜻 찾기',icon:'word',target:'good',why:'낱말 뜻은 AI 친구가 찾아 줄 수 있어요.'},
  {id:'a7',text:'아침 알람 맞추기',icon:'alarm',target:'good',why:'알람은 AI 친구가 정한 시간에 맞춰 울려 줘요.'},
  {id:'a8',text:'사진 속 동물 이름 알려 주기',icon:'photo',target:'good',why:'사진을 보고 동물 이름을 알려 주는 일은 AI 친구가 잘해요.'},
  {id:'b1',text:'급식 맛 느끼기',icon:'bowl',target:'hard',why:'급식 맛은 사람이 직접 맛봐야 알아요.'},
  {id:'b2',text:'속상한 친구 마음 알아채기',icon:'sad',target:'hard',why:'친구 마음은 사람이 얼굴을 보고 함께 느껴요.'},
  {id:'b3',text:'우리 반 약속 정하기',icon:'rules',target:'hard',why:'우리 반 약속은 우리가 함께 이야기해서 정해요.'},
  {id:'b4',text:'꽃 향기 맡기',icon:'flower',target:'hard',why:'꽃 향기는 사람이 코로 직접 맡아요.'},
  {id:'b5',text:'친구에게 고맙다고 말하기',icon:'thank',target:'hard',why:'고마운 마음은 내가 직접 전해요.'},
  {id:'b6',text:'내 장난감 정리하기',icon:'tidy',target:'hard',why:'정리는 내 손으로 직접 해요.'},
  {id:'b7',text:'운동장에서 뛰어 놀기',icon:'run',target:'hard',why:'뛰어 노는 건 내 몸으로 직접 해요.'}
];

/* 미션 2 · 버스 정류장: 순서 이야기 5개 + 로봇 친구의 말 확인하기 10개 (15) */
const STORY_Q=['먼저 무엇을 할까요?','그다음에는?','마지막에는?'];
const STORY_HINT=['먼저 내가 무엇을 하고 싶은지 생각해요.','모를 때는 AI 친구에게 도움을 받아요.','마지막에는 맞는지 보고 내가 정해요.'];
const BANK2_ORDER=[
  {id:'o1',topic:'주말 나들이',pics:['st1','st2','st3'],
    cap:['주말이에요. 어디에 갈까?','가는 길을 모르겠어요.','로봇 친구가 길을 알려 줬어요.'],capP:['주말이에요!','길을 몰라요','길을 알려 줬어요'],
    cards:['생각 시작: 가고 싶은 곳을 정해요','도움 받기: AI 친구가 길을 알려 줘요','확인하고 결정: 맞는지 보고 내가 정해요']},
  {id:'o2',topic:'모르는 낱말',pics:['sw1','sw2','sw3'],
    cap:['책에 모르는 낱말이 있어요.','낱말 뜻을 모르겠어요.','로봇 친구가 뜻을 알려 줬어요.'],capP:['모르는 낱말!','뜻을 몰라요','뜻을 알려 줬어요'],
    cards:['생각 시작: 알고 싶은 낱말을 정해요','도움 받기: AI 친구에게 뜻을 물어봐요','확인하고 결정: 사전으로 확인하고 내가 써요']},
  {id:'o3',topic:'친구 생일 선물',pics:['sg1','sg2','sg3'],
    cap:['친구 생일이 다가와요.','무엇을 살지 모르겠어요.','로봇 친구가 선물을 추천해 줬어요.'],capP:['친구 생일!','고르기 어려워요','추천해 줬어요'],
    cards:['생각 시작: 친구가 좋아하는 것을 떠올려요','도움 받기: AI 친구에게 선물 아이디어를 물어봐요','확인하고 결정: 내 용돈에 맞는지 보고 내가 골라요']},
  {id:'o4',topic:'샌드위치 만들기',pics:['ss1','ss2','ss3'],
    cap:['샌드위치를 만들고 싶어요.','만드는 순서를 모르겠어요.','로봇 친구가 순서를 알려 줬어요.'],capP:['만들고 싶어요!','순서를 몰라요','순서를 알려 줬어요'],
    cards:['생각 시작: 무엇을 만들지 정해요','도움 받기: AI 친구에게 만드는 순서를 물어봐요','확인하고 결정: 재료가 있는지 보고 내가 만들어요']},
  {id:'o5',topic:'모둠 발표',pics:['sp1','sp2','sp3'],
    cap:['모둠 발표를 준비해요.','자료를 어디서 찾을지 모르겠어요.','로봇 친구가 자료를 찾아 줬어요.'],capP:['발표 준비!','자료를 몰라요','자료를 찾아 줬어요'],
    cards:['생각 시작: 발표할 주제를 함께 정해요','도움 받기: AI 친구에게 자료를 찾아 달라고 해요','확인하고 결정: 맞는 내용인지 보고 우리가 골라요']}
];
const BANK2_CHECK=[
  {id:'c1',pic:'ck_apple',say:'사과가 5개 있어요.',ok:false,fix:'사과는 3개예요.',look:'사과를 하나씩 세어 봐요.'},
  {id:'c2',pic:'ck_umb',say:'우산은 파란색이에요.',ok:false,fix:'우산은 빨간색이에요.',look:'우산 색을 잘 봐요.'},
  {id:'c3',pic:'ck_rain',say:'오늘은 해가 쨍쨍해요.',ok:false,fix:'오늘은 비가 와요.',look:'하늘에서 무엇이 내리는지 봐요.'},
  {id:'c4',pic:'ck_cat',say:'고양이가 상자 위에 있어요.',ok:true,look:'고양이가 어디에 있는지 봐요.'},
  {id:'c5',pic:'ck_flower',say:'꽃이 4송이 있어요.',ok:true,look:'꽃을 하나씩 세어 봐요.'},
  {id:'c6',pic:'ck_cal',say:'오늘은 월요일이에요.',ok:false,fix:'오늘은 금요일이에요.',look:'동그라미가 있는 요일을 봐요.'},
  {id:'c7',pic:'ck_bus',say:'12번 버스가 왔어요.',ok:true,look:'버스 앞 번호를 봐요.'},
  {id:'c8',pic:'ck_ball',say:'공이 의자 위에 있어요.',ok:false,fix:'공은 의자 아래에 있어요.',look:'공이 의자 위에 있는지, 아래에 있는지 봐요.'},
  {id:'c9',pic:'ck_dog',say:'강아지가 3마리 있어요.',ok:false,fix:'강아지는 2마리예요.',look:'강아지를 하나씩 세어 봐요.'},
  {id:'c10',pic:'ck_clock',say:'지금은 3시예요.',ok:true,look:'짧은 바늘이 가리키는 숫자를 봐요.'}
];

/* 미션 3 · 학교: 만들기 5가지 × 3단계 = 15개의 '누가 할까요?' */
const BANK3=[
  {id:'p1',name:'우리 반 소풍 포스터',icon:'picture',steps:[
    {t:'무엇을 알릴지 생각하기',icon:'bulb',me:'좋아요! 내가 직접 생각하면 소풍 내용을 더 잘 알게 돼요.',ai:'좋아요! AI 친구가 생각을 도와줄 수 있어요. 무엇을 알릴지는 마지막에 내가 골라요.'},
    {t:'그림 아이디어 얻기',icon:'palette',me:'좋아요! 내가 직접 그림을 생각해 봐요.',ai:'좋아요! AI 친구에게 그림 아이디어를 받을 수 있어요. 마음에 드는 건 내가 골라요.'},
    {t:'완성한 포스터 확인하기',icon:'magnifier',check:true,me:'좋아요! 다 만든 포스터는 내가 꼼꼼히 확인해요.',ai:'AI 친구가 함께 볼 수 있어요. 그래도 맞는지 마지막 확인은 내가 해요.'}]},
  {id:'p2',name:'친구 생일 카드',icon:'heart',steps:[
    {t:'하고 싶은 말 생각하기',icon:'bulb',me:'좋아요! 내 마음은 내가 제일 잘 알아요.',ai:'AI 친구가 예시 문장을 보여 줄 수 있어요. 그래도 마음을 담는 말은 내가 골라요.'},
    {t:'꾸미기 아이디어 얻기',icon:'palette',me:'좋아요! 내가 직접 꾸밀 모양을 생각해 봐요.',ai:'좋아요! 꾸미기 아이디어는 AI 친구에게 받을 수 있어요.'},
    {t:'틀린 글자 확인하기',icon:'magnifier',check:true,me:'좋아요! 친구 이름과 글자를 내가 다시 읽어 봐요.',ai:'AI 친구가 틀린 글자를 찾아 줄 수 있어요. 그래도 마지막 확인은 내가 해요.'}]},
  {id:'p3',name:'장보기 목록',icon:'cart',steps:[
    {t:'필요한 물건 생각하기',icon:'bulb',me:'좋아요! 우리 집에 필요한 건 내가 직접 살펴봐요.',ai:'AI 친구가 자주 사는 물건을 알려 줄 수 있어요. 무엇을 살지는 내가 정해요.'},
    {t:'물건값 더하기',icon:'calc',me:'좋아요! 내가 직접 더해 보면 계산 실력이 늘어요.',ai:'좋아요! 계산은 AI 친구가 빠르게 도와줄 수 있어요.'},
    {t:'목록과 장바구니 확인하기',icon:'magnifier',check:true,me:'좋아요! 빠진 물건이 없는지 내가 확인해요.',ai:'AI 친구가 목록을 읽어 줄 수 있어요. 그래도 장바구니 확인은 내가 해요.'}]},
  {id:'p4',name:'모둠 발표 자료',icon:'group',steps:[
    {t:'발표 주제 정하기',icon:'bulb',me:'좋아요! 주제는 모둠 친구들과 함께 정해요.',ai:'AI 친구가 주제 아이디어를 줄 수 있어요. 고르는 건 우리가 해요.'},
    {t:'자료 찾기',icon:'book',me:'좋아요! 책에서 직접 찾아보면 더 잘 알게 돼요.',ai:'좋아요! 자료 찾기는 AI 친구가 잘 도와줘요.'},
    {t:'자료가 맞는지 확인하기',icon:'magnifier',check:true,me:'좋아요! 맞는 내용인지 우리가 직접 확인해요.',ai:'AI 친구도 틀릴 수 있어요. 마지막 확인은 우리가 해요.'}]},
  {id:'p5',name:'오늘의 일기',icon:'pencil',steps:[
    {t:'오늘 있었던 일 떠올리기',icon:'bulb',me:'좋아요! 오늘 있었던 일은 내가 제일 잘 알아요.',ai:'AI 친구는 내 하루를 몰라요. 있었던 일은 내가 떠올려요. 질문은 AI 친구가 도와줄 수 있어요.'},
    {t:'꾸며 주는 말 찾기',icon:'word',me:'좋아요! 내가 직접 어울리는 말을 찾아봐요.',ai:'좋아요! AI 친구가 꾸며 주는 말을 보여 줄 수 있어요. 마음에 드는 말은 내가 골라요.'},
    {t:'다시 읽고 확인하기',icon:'magnifier',check:true,me:'좋아요! 다 쓴 일기는 내가 소리 내어 읽어 봐요.',ai:'AI 친구가 함께 볼 수 있어요. 그래도 마지막 확인은 내가 해요.'}]}
];

/* 미션 3 단계마다 보여 줄 예시 그림과 예시 문장 */
const BANK3_EX={
  p1:[['cal','날짜, 장소, 준비물을 알려요.'],['sun','해, 나무, 도시락 그림을 넣어요.'],['magnifier','날짜와 장소가 맞는지 다시 봐요.']],
  p2:[['thank','"생일 축하해! 계속 친하게 지내자."'],['star','하트, 별, 풍선으로 꾸며요.'],['pencil','친구 이름을 바르게 썼는지 봐요.']],
  p3:[['cart','우유, 사과, 빵이 필요해요.'],['calc','1000원 + 2000원 = 3000원'],['check','목록에 있는 물건을 다 담았는지 봐요.']],
  p4:[['bulb','우리 동네 동물을 발표해요.'],['book','동물 사진과 설명을 찾아요.'],['magnifier','책이나 선생님 말씀과 비교해 봐요.']],
  p5:[['run','점심에 친구와 공놀이를 했어요.'],['word','"신나게", "즐겁게" 같은 말을 찾아요.'],['sentence','소리 내어 다시 읽어 봐요.']]
};
BANK3.forEach(p=>p.steps.forEach((s,k)=>{[s.exi,s.ex]=BANK3_EX[p.id][k];}));

/* 미션 4 · 마을 광장: AI 친구에게 도움 받아요 / 내가 정해요 (15) */
const BANK4=[
  {id:'w',text:'내일 날씨 알아보기',icon:'weather',target:'ai',why:'날씨는 AI 친구가 빨리 찾아 줄 수 있어요.'},
  {id:'d',text:'모르는 낱말 뜻 찾기',icon:'word',target:'ai',why:'낱말 뜻은 AI 친구에게 물어볼 수 있어요.'},
  {id:'i',text:'모둠 발표 아이디어 얻기',icon:'group',target:'ai',why:'아이디어는 도움 받고, 고르는 건 우리가 해요.'},
  {id:'bu',text:'버스 오는 시간 알아보기',icon:'bus',target:'ai',why:'버스가 언제 오는지는 AI 친구가 알려 줄 수 있어요.'},
  {id:'en',text:'영어 낱말 읽는 법 듣기',icon:'translate',target:'ai',why:'읽는 법은 AI 친구가 소리로 들려줄 수 있어요.'},
  {id:'sw',text:'샌드위치 만드는 순서 알아보기',icon:'sandwich',target:'ai',why:'만드는 순서는 AI 친구가 알려 줄 수 있어요. 만드는 건 내가 해요.'},
  {id:'mu',text:'좋아하는 노래 찾기',icon:'music',target:'ai',why:'노래 찾기는 AI 친구가 잘 도와줘요.'},
  {id:'mp',text:'도서관 가는 길 찾기',icon:'map',target:'ai',why:'길 찾기는 AI 친구가 도와줄 수 있어요. 맞는지는 내가 확인해요.'},
  {id:'s',text:'속상한 친구 마음 달래기',icon:'comfort',target:'me',heart:true,why:'친구 마음은 사람이 따뜻하게 달래 줘요.'},
  {id:'f',text:'친구와 다툰 뒤 화해하기',icon:'hands',target:'me',heart:true,why:'화해는 친구와 내가 직접 마음을 나눠요.'},
  {id:'wo',text:'걱정되는 일 이야기하기',icon:'worry',target:'me',heart:true,why:'걱정은 믿을 수 있는 사람에게 이야기해요.'},
  {id:'k',text:'주말에 하고 싶은 일 정하기',icon:'cal',target:'me',why:'하고 싶은 일은 내가 정해요.'},
  {id:'cl',text:'오늘 입을 옷 고르기',icon:'shirt',target:'me',why:'입고 싶은 옷은 내가 골라요.'},
  {id:'th',text:'친구에게 고맙다고 말하기',icon:'thank',target:'me',why:'고마운 마음은 내가 직접 전해요.'},
  {id:'gf',text:'생일 선물 마지막으로 고르기',icon:'gift',target:'me',why:'추천은 받을 수 있어도, 마지막 선택은 내가 해요.'}
];

/* 한쪽씩 고르게 뽑기 */
function pickBalanced(bank,key,groups){const out=[];for(const [v,n] of groups)out.push(...shuffle(bank.filter(c=>c[key]===v)).slice(0,n));return out;}
