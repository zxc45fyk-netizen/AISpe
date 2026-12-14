'use strict';
/* 문제 은행용 그림 (모두 새로 그린 그림) */
const PANEL=(bg='#fffdf5')=>`<rect width="100" height="100" rx="6" fill="${bg}"/>`;
const CATHEAD=(x,y,r,c='#f4a64a')=>`<polygon points="${x-r},${y-r*.2} ${x-r*.8},${y-r*1.15} ${x-r*.2},${y-r*.75}" fill="${c}" ${st2}/><polygon points="${x+r},${y-r*.2} ${x+r*.8},${y-r*1.15} ${x+r*.2},${y-r*.75}" fill="${c}" ${st2}/>
  <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.85}" fill="${c}" ${st2}/>
  <circle cx="${x-r*.38}" cy="${y-r*.1}" r="${r*.12}" fill="${K}"/><circle cx="${x+r*.38}" cy="${y-r*.1}" r="${r*.12}" fill="${K}"/>
  <path d="M${x-r*.12} ${y+r*.14} h${r*.24} l-${r*.12} ${r*.14}z" fill="#ee6a8f"/>
  <path d="M${x-r*.5} ${y+r*.25} h-${r*.5} M${x-r*.5} ${y+r*.4} l-${r*.45} ${r*.12} M${x+r*.5} ${y+r*.25} h${r*.5} M${x+r*.5} ${y+r*.4} l${r*.45} ${r*.12}" stroke="${K}" stroke-width="1.2"/>`;
const DOG=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M20 2 q12 -4 10 -16" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 2 q12 -4 10 -16" stroke="#c98a4b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <rect x="-10" y="10" width="7" height="13" rx="3" fill="#c98a4b" ${st2}/><rect x="12" y="10" width="7" height="13" rx="3" fill="#c98a4b" ${st2}/>
  <ellipse cx="4" cy="6" rx="21" ry="12" fill="#c98a4b" ${st2}/>
  <circle cx="-16" cy="-8" r="13" fill="#e0a865" ${st2}/>
  <ellipse cx="-27" cy="-8" rx="5" ry="10" fill="#8a5a2b" ${st2}/><ellipse cx="-5" cy="-8" rx="5" ry="10" fill="#8a5a2b" ${st2}/>
  <circle cx="-20" cy="-10" r="1.8" fill="${K}"/><circle cx="-12" cy="-10" r="1.8" fill="${K}"/><ellipse cx="-16" cy="-3" rx="3.2" ry="2.2" fill="${K}"/>
  <path d="M-19 1 q3 3 6 0" stroke="${K}" stroke-width="1.5" fill="none"/></g>`;
const APPLE=(x,y,r=11)=>`<path d="M${x} ${y-r*.8} q1 -6 4 -8" stroke="#8a5a2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="${x+r*.55}" cy="${y-r*1.05}" rx="${r*.45}" ry="${r*.22}" fill="#7cc04b" stroke="${K}" stroke-width="1.2" transform="rotate(-25 ${x+r*.55} ${y-r*1.05})"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="#e0533d" ${st2}/><path d="M${x-r*.55} ${y-r*.2} q${r*.1} -${r*.45} ${r*.45} -${r*.5}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;
function CLOCK(cx,cy,r,h,m,rim='#fff'){
  const hand=(a,l,w,c)=>`<line x1="${cx}" y1="${cy}" x2="${(cx+l*Math.sin(a*Math.PI/180)).toFixed(1)}" y2="${(cy-l*Math.cos(a*Math.PI/180)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const ticks=Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${(cx+r*.86*Math.sin(a)).toFixed(1)}" y1="${(cy-r*.86*Math.cos(a)).toFixed(1)}" x2="${(cx+r*.95*Math.sin(a)).toFixed(1)}" y2="${(cy-r*.95*Math.cos(a)).toFixed(1)}" stroke="${K}" stroke-width="2"/>`;}).join('');
  const nums=[[12,0],[3,90],[6,180],[9,270]].map(([n,a])=>T((cx+r*.7*Math.sin(a*Math.PI/180)).toFixed(1),(cy-r*.7*Math.cos(a*Math.PI/180)+r*.1).toFixed(1),r*.26,n)).join('');
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${rim}" ${st}/>${ticks}${nums}${hand((h%12+m/60)*30,r*.36,5,K)}${hand(m*6,r*.5,3.5,'#e0533d')}<circle cx="${cx}" cy="${cy}" r="3" fill="${K}"/>`;
}
const BUS=(num,y=0)=>`<g transform="translate(0 ${y})"><rect x="6" y="24" width="88" height="54" rx="10" fill="#7cc04b" ${st}/>
  ${[0,1,2].map(i=>`<rect x="${13+i*17}" y="32" width="13" height="17" rx="2" fill="#d8f2ff" ${st2}/>`).join('')}
  <rect x="64" y="32" width="12" height="38" rx="2" fill="#d8f2ff" ${st2}/><rect x="6" y="56" width="58" height="6" fill="#5aa23a"/>
  <rect x="79" y="30" width="13" height="15" rx="2" fill="#3b3f4a" ${st2}/>${T(85.5,42,11,num,'#ffd400')}
  <circle cx="25" cy="78" r="9" fill="#3b3f4a" ${st}/><circle cx="25" cy="78" r="3.5" fill="#c8c2b4"/><circle cx="76" cy="78" r="9" fill="#3b3f4a" ${st}/><circle cx="76" cy="78" r="3.5" fill="#c8c2b4"/></g>`;

Object.assign(SVGI,{
calc:`<rect x="20" y="6" width="60" height="88" rx="10" fill="#646d78" ${st}/><rect x="28" y="14" width="44" height="20" rx="4" fill="#d8f2ff" ${st2}/>${T(50,29,13,'1+2=3','#1f4a80')}
  ${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${28+c*16}" y="${42+r*16}" width="12" height="12" rx="3" fill="${c===2?'#f08a24':'#fff4dc'}" ${st2}/>`).join('')).join('')}`,
alarm:`<path d="M26 86 l-8 9 M74 86 l8 9" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="20" r="11" fill="#e0533d" ${st}/><circle cx="78" cy="20" r="11" fill="#e0533d" ${st}/>
  <circle cx="50" cy="54" r="38" fill="#e0533d" ${st}/>${CLOCK(50,54,30,7,0)}`,
photo:`<rect x="10" y="10" width="80" height="82" rx="4" fill="#fff" ${st}/><rect x="18" y="18" width="64" height="52" fill="#bfe6f5"/><path d="M18 62 Q50 52 82 62 V70 H18Z" fill="#a6dc6a"/>
  ${CATHEAD(50,46,17)}<rect x="18" y="18" width="64" height="52" fill="none" ${st2}/>${T(50,86,12,'이름은?')}`,
thank:`${BODY(28,66,20,'#f08a24')}${FACE(28,46,15,'#5a3620')}${BODY(76,70,18,'#7cc04b')}${FACE(76,52,13,'#2e2433')}
  <path d="M44 4 h46 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-28 l-12 8 l2 -8 h-8 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6z" fill="#fff" ${st2}/>${T(67,23,13,'고마워!','#c4621a')}`,
tidy:`<circle cx="32" cy="36" r="13" fill="#4a9be8" ${st2}/><path d="M20 34 q12 7 24 0" stroke="#fff" stroke-width="3" fill="none"/>
  <rect x="48" y="22" width="20" height="20" rx="2" fill="#f4c542" ${st2}/>${T(58,37,13,'A')}<rect x="66" y="32" width="16" height="16" rx="2" fill="#7cc04b" ${st2}/>
  <rect x="12" y="46" width="76" height="46" rx="4" fill="#d39b5e" ${st}/><rect x="12" y="46" width="76" height="12" fill="#b07a45" ${st2}/>${T(50,82,14,'장난감','#fff4dc')}`,
run:`<path d="M4 94 H96" stroke="#5aa23a" stroke-width="5" stroke-linecap="round"/><path d="M6 40 h14 M2 54 h16 M8 68 h10" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/>
  <path d="M44 66 L32 88 M52 66 L66 84" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M44 66 L32 88 M52 66 L66 84" stroke="#3b5f8f" stroke-width="5" stroke-linecap="round"/>
  <path d="M42 52 L26 62 M56 50 L70 38" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M42 52 L26 62 M56 50 L70 38" stroke="#f6c9a0" stroke-width="4" stroke-linecap="round"/>
  <rect x="38" y="42" width="22" height="28" rx="8" fill="#f08a24" ${st}/>${FACE(49,30,13,'#5a3620')}
  <circle cx="82" cy="82" r="11" fill="#fff" ${st2}/><polygon points="82,77 86,80 85,85 79,85 78,80" fill="${K}"/>`,
bus:`${BUS('12',4)}`,
sandwich:`<rect x="10" y="72" width="80" height="14" rx="7" fill="#e8b86a" ${st}/><rect x="14" y="62" width="72" height="10" rx="4" fill="#e0533d" ${st2}/>
  <polygon points="12,62 88,62 80,54 20,54" fill="#f4c542" ${st2}/><path d="M8 54 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0Z" fill="#7cc04b" ${st2}/>
  <path d="M10 48 Q10 22 50 22 Q90 22 90 48Z" fill="#f3d29a" ${st}/><g fill="#fff4dc"><ellipse cx="36" cy="34" rx="2.5" ry="1.5"/><ellipse cx="54" cy="30" rx="2.5" ry="1.5"/><ellipse cx="66" cy="38" rx="2.5" ry="1.5"/></g>`,
shirt:`<path d="M50 6 q7 0 7 7 q0 6 -7 9 L14 40 H86 L50 22" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M30 32 L10 46 L20 62 L30 56 V92 H70 V56 L80 62 L90 46 L70 32 Q60 42 50 42 Q40 42 30 32Z" fill="#4a9be8" ${st}/>
  <polygon points="50,52 54,61 64,61 56,67 59,77 50,71 41,77 44,67 36,61 46,61" fill="#ffe066" ${st2}/>`,
worry:`${BODY(40,70,26,'#9b7be0')}<circle cx="40" cy="48" r="19" fill="#f6c9a0" ${st}/><path d="M21 46 Q21 28 40 28 Q59 28 59 46 Q50 36 40 36 Q30 36 21 46Z" fill="#5a3620" ${st}/>
  <path d="M29 44 l7 3 M51 44 l-7 3" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="51" r="2.2" fill="${K}"/><circle cx="47" cy="51" r="2.2" fill="${K}"/>
  <path d="M33 60 q3.5 -3 7 0 q3.5 3 7 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M58 32 H90 A8 8 0 0 0 88 16 A11 11 0 0 0 68 12 A9 9 0 0 0 58 32Z" fill="#e6e9ee" ${st2}/><path d="M66 24 q4 -8 8 0 t8 0 q-4 6 -10 2" stroke="#646d78" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
gift:`<rect x="14" y="42" width="72" height="50" rx="4" fill="#ee6a8f" ${st}/><rect x="10" y="30" width="80" height="16" rx="3" fill="#f58fb0" ${st}/>
  <rect x="44" y="30" width="12" height="62" fill="#f4c542" ${st2}/><path d="M50 30 C36 8 20 20 34 30Z M50 30 C64 8 80 20 66 30Z" fill="#f4c542" ${st2}/>`,
cart:`<polygon points="26,30 88,30 80,62 32,62" fill="#dcefff" ${st2}/>
  <circle cx="42" cy="24" r="10" fill="#e0533d" ${st2}/><rect x="54" y="10" width="13" height="22" rx="3" fill="#fff" ${st2}/><rect x="70" y="18" width="14" height="14" rx="3" fill="#f4c542" ${st2}/>
  <path d="M4 14 H18 L30 64 H80 L88 30 H24" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="36" cy="78" r="7" fill="#3b3f4a" ${st2}/><circle cx="74" cy="78" r="7" fill="#3b3f4a" ${st2}/>`,
diff:`<circle cx="50" cy="50" r="40" fill="#f4c542" ${st}/>${T(50,64,40,'?','#fff')}`,
same:`<circle cx="50" cy="50" r="40" fill="#7cc04b" ${st}/><path d="M28 42 H72 M28 60 H72" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`,

/* 로봇 친구의 말을 확인하는 그림 */
ck_apple:`${PANEL()}<ellipse cx="50" cy="74" rx="44" ry="10" fill="#fff" ${st2}/>${APPLE(24,60,12)}${APPLE(50,58,12)}${APPLE(76,60,12)}`,
ck_umb:`${PANEL('#e6f4ff')}<path d="M56 28 V78 q0 9 -8 9 q-7 0 -7 -7" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 28 V78 q0 9 -8 9 q-7 0 -7 -7" stroke="#8a5a2b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M14 46 Q14 10 56 10 Q92 10 92 46 Q83 39 74 46 Q65 39 56 46 Q47 39 38 46 Q26 39 14 46Z" fill="#e0533d" ${st}/><path d="M56 10 Q46 22 38 46 M56 10 Q66 22 74 46" stroke="#a8352a" stroke-width="2.5" fill="none"/>
  ${BODY(30,80,16,'#f4c542')}${FACE(30,64,12,'#5a3620')}`,
ck_rain:`${PANEL('#dfe8ef')}<g transform="translate(9 10) scale(.82)"><path d="M14 42 H84 A15 15 0 0 0 80 14 A20 20 0 0 0 42 12 A16 16 0 0 0 14 42Z" fill="#9aa3ad" ${st}/></g>
  <g stroke="#4a9be8" stroke-width="3.5" stroke-linecap="round">${[[20,52],[36,58],[52,50],[68,58],[84,52],[28,72],[46,76],[62,70],[78,76]].map(([x,y])=>`<line x1="${x}" y1="${y}" x2="${x-4}" y2="${y+9}"/>`).join('')}</g>
  <ellipse cx="30" cy="92" rx="18" ry="4" fill="#9fd0f0" ${st2}/><ellipse cx="72" cy="93" rx="20" ry="4" fill="#9fd0f0" ${st2}/>`,
ck_cat:`${PANEL('#fff4dc')}<path d="M68 52 q18 -2 14 -20" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M68 52 q18 -2 14 -20" stroke="#f4a64a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="52" cy="50" rx="18" ry="12" fill="#f4a64a" ${st2}/>${CATHEAD(46,32,13)}
  <rect x="16" y="60" width="68" height="34" rx="2" fill="#d39b5e" ${st}/><path d="M16 70 H84" stroke="#b07a45" stroke-width="3"/><rect x="44" y="60" width="12" height="34" fill="#e8c98e" ${st2}/>`,
ck_flower:`${PANEL('#eaf7ff')}${[[30,4],[70,4],[30,52],[70,52]].map(([x,y])=>`<g transform="translate(${x-20} ${y}) scale(.4)">${SVGI.flower}</g>`).join('')}`,
ck_cal:`${PANEL()}<rect x="6" y="8" width="88" height="16" rx="4" fill="#e0533d" ${st2}/>${T(50,20.5,11,'이번 주','#fff')}
  ${['월','화','수','목','금'].map((d,i)=>`<rect x="${7+i*18}" y="32" width="14" height="32" rx="3" fill="${i===4?'#ffe066':'#f3efe6'}" ${i===4?'stroke="#e0533d" stroke-width="3.5"':st2}/>${T(14+i*18,53,11,d)}`).join('')}
  <path d="M86 92 V72 M80 78 l6 -7 l6 7" stroke="#e0533d" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(66,88,12,'오늘','#e0533d')}`,
ck_bus:`${PANEL('#e6f4ff')}<rect y="84" width="100" height="16" fill="#6f727a"/>${BUS('12',4)}`,
ck_dog:`${PANEL('#eaf7ff')}<rect y="72" width="100" height="28" fill="#a6dc6a"/>${DOG(25,62,.75)}${DOG(74,68,.75)}`,
ck_ball:`${PANEL('#fff4dc')}<path d="M4 92 H96" stroke="#b07a45" stroke-width="4" stroke-linecap="round"/>
  <rect x="20" y="8" width="9" height="46" rx="3" fill="#b07a45" ${st2}/><rect x="20" y="44" width="62" height="10" rx="3" fill="#d39b5e" ${st2}/>
  <rect x="23" y="54" width="7" height="38" fill="#b07a45" ${st2}/><rect x="72" y="54" width="7" height="38" fill="#b07a45" ${st2}/>
  <circle cx="51" cy="78" r="13" fill="#4a9be8" ${st2}/><path d="M38 76 q13 8 26 0" stroke="#fff" stroke-width="3.5" fill="none"/><path d="M51 65 q-6 13 0 26" stroke="#f4c542" stroke-width="3.5" fill="none"/>`,
ck_clock:`${PANEL('#fff4dc')}<circle cx="50" cy="50" r="44" fill="#b07a45" ${st}/>${CLOCK(50,50,36,3,0)}`
});

/* 순서 이야기 그림: 주제 그림만 바꿔서 세 장면을 만들어요 */
function storyPics(key,icon){
  const I=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${SVGI[icon]}</g>`;
  SVGI[key+'1']=`${ROOM}${BODY(28,70,19,'#f08a24')}${FACE(28,52,15,'#5a3620')}<circle cx="44" cy="40" r="2.5" fill="#fff" ${st2}/><circle cx="50" cy="33" r="3.5" fill="#fff" ${st2}/>
    <ellipse cx="74" cy="24" rx="24" ry="20" fill="#fff" ${st}/>${I(59,9,.3)}`;
  SVGI[key+'2']=`${ROOM}${BODY(28,70,19,'#f08a24')}${FACE(28,52,15,'#5a3620')}
    <circle cx="28" cy="22" r="11" fill="#f08a24" ${st2}/>${T(28,29,17,'?','#fff')}${I(4,64,.22)}
    <path d="M52 52 H62" stroke="${K}" stroke-width="3" stroke-dasharray="3 3"/><path d="M60 47 L66 52 L60 57" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    ${MINIBOT(58,30,.42)}`;
  SVGI[key+'3']=`${ROOM}${MINIBOT(2,22,.36)}
    <path d="M38 8 h50 a6 6 0 0 1 6 6 v30 a6 6 0 0 1 -6 6 h-40 l-8 8 v-8 h-2 a6 6 0 0 1 -6 -6 v-30 a6 6 0 0 1 6 -6z" fill="#dcefff" stroke="#2f6fb8" stroke-width="3"/>
    ${I(46,10,.38)}${BODY(76,74,16,'#f08a24')}${FACE(76,60,13,'#5a3620')}<g transform="translate(46 56) scale(.3)">${SVGI.magnifier}</g>`;
}
/* 예시 그림: 같은 일을 '내가 직접' 할 때와 'AI 친구 도움'을 받을 때 */
function exImg(kind,icon){const k=`ex${kind}_${icon}`;
  if(!SVGI[k]){const I=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${SVGI[icon]}</g>`;
    SVGI[k]=kind==='me'?`${PANEL('#fff3e4')}${BODY(28,72,20,'#f08a24')}${FACE(28,52,16,'#5a3620')}
      <path d="M44 80 Q52 72 58 66" stroke="${K}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M44 80 Q52 72 58 66" stroke="#f08a24" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="73" cy="42" r="25" fill="#fff" stroke="#f08a24" stroke-width="3"/>${I(54,23,.38)}`
    :`${PANEL('#eef7ff')}${MINIBOT(2,40,.46)}
      <path d="M42 6 h48 a6 6 0 0 1 6 6 v40 a6 6 0 0 1 -6 6 h-30 l-14 12 l4 -12 h-8 a6 6 0 0 1 -6 -6 v-40 a6 6 0 0 1 6 -6z" fill="#fff" stroke="#2f6fb8" stroke-width="3"/>${I(46,10,.44)}
      ${BODY(82,90,11,'#f08a24')}${FACE(82,80,9,'#5a3620')}`;}
  return IMG(k);}
storyPics('sw','word');storyPics('sg','gift');storyPics('ss','sandwich');storyPics('sp','group');
