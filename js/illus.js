'use strict';
/* 문제·카드에 쓰는 그림: 알아보기 쉬운 컬러 일러스트 (모두 새로 그린 그림, 파일 없이 화면에서 그림) */
const K='#3b2a1e';
const st=`stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const st2=`stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const T=(x,y,s,t,c=K,w=900)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="middle" font-family="Apple SD Gothic Neo,Noto Sans KR,sans-serif" fill="${c}">${t}</text>`;
const HEART=(cx,cy,s,fill)=>`<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 14 C-12 6 -16 -1 -16 -7 C-16 -13 -11 -16 -7 -16 C-3 -16 -1 -14 0 -11 C1 -14 3 -16 7 -16 C11 -16 16 -13 16 -7 C16 -1 12 6 0 14Z" fill="${fill}" ${st2}/>`;
const FACE=(cx,cy,r,hair,skin='#f6c9a0')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${skin}" ${st}/>
  <path d="M${cx-r} ${cy-2} Q${cx-r} ${cy-r-2} ${cx} ${cy-r-2} Q${cx+r} ${cy-r-2} ${cx+r} ${cy-2} Q${cx+r*.5} ${cy-r*.55} ${cx} ${cy-r*.55} Q${cx-r*.5} ${cy-r*.55} ${cx-r} ${cy-2}Z" fill="${hair}" ${st}/>
  <circle cx="${cx-r*.36}" cy="${cy+r*.12}" r="${r*.11}" fill="${K}"/><circle cx="${cx+r*.36}" cy="${cy+r*.12}" r="${r*.11}" fill="${K}"/>
  <circle cx="${cx-r*.58}" cy="${cy+r*.42}" r="${r*.13}" fill="#f29ab0" opacity=".7"/><circle cx="${cx+r*.58}" cy="${cy+r*.42}" r="${r*.13}" fill="#f29ab0" opacity=".7"/>
  <path d="M${cx-r*.25} ${cy+r*.42} q${r*.25} ${r*.25} ${r*.5} 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
const BODY=(cx,top,w,fill,bottom=100)=>`<path d="M${cx-w} ${bottom} Q${cx-w} ${top} ${cx} ${top} Q${cx+w} ${top} ${cx+w} ${bottom}Z" fill="${fill}" ${st}/>`;

const SVGI={
robot:`<line x1="50" y1="9" x2="50" y2="19" stroke="${K}" stroke-width="3"/><circle cx="50" cy="8" r="5" fill="#f4c542" ${st}/>
  <rect x="12" y="32" width="9" height="16" rx="3" fill="#2f6fb8" ${st}/><rect x="79" y="32" width="9" height="16" rx="3" fill="#2f6fb8" ${st}/>
  <rect x="20" y="18" width="60" height="44" rx="14" fill="#4a9be8" ${st}/><rect x="28" y="26" width="44" height="28" rx="9" fill="#1f4a80"/>
  <circle cx="40" cy="38" r="5" fill="#9fd8ff"/><circle cx="60" cy="38" r="5" fill="#9fd8ff"/><path d="M42 46 q8 6 16 0" stroke="#9fd8ff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="30" y="64" width="40" height="28" rx="8" fill="#4a9be8" ${st}/>${HEART(50,78,.55,'#e0533d')}`,
person:`${BODY(50,56,32,'#f08a24',94)}${FACE(50,32,19,'#5a3620')}`,
bulb:`<g stroke="#f4b400" stroke-width="5" stroke-linecap="round"><line x1="50" y1="2" x2="50" y2="9"/><line x1="16" y1="16" x2="22" y2="22"/><line x1="84" y1="16" x2="78" y2="22"/><line x1="4" y1="44" x2="12" y2="44"/><line x1="96" y1="44" x2="88" y2="44"/></g>
  <path d="M50 14 C32 14 24 28 24 40 C24 53 34 59 36 70 H64 C66 59 76 53 76 40 C76 28 68 14 50 14Z" fill="#ffe066" ${st}/>
  <path d="M43 70 V57 Q50 49 57 57 V70" stroke="#c9911f" stroke-width="3" fill="none"/><path d="M35 30 q4 -7 11 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="36" y="70" width="28" height="9" rx="3" fill="#c8c2b4" ${st}/><rect x="39" y="79" width="22" height="9" rx="4" fill="#9aa3ad" ${st}/>`,
check:`<circle cx="50" cy="50" r="40" fill="#f08a24" ${st}/><path d="M30 52 l14 14 l28 -30" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
okgreen:`<circle cx="50" cy="50" r="40" fill="#7cc04b" ${st}/><path d="M30 52 l14 14 l28 -30" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
map:`<path d="M8 22 L36 13 L64 22 L92 13 L92 80 L64 89 L36 80 L8 89Z" fill="#fff4dc" ${st}/>
  <path d="M10 62 L34 55 L34 78 L10 86Z" fill="#bfe8a0"/><path d="M66 28 L90 20 L90 42 L66 50Z" fill="#bfe6f5"/>
  <path d="M36 14 V80 M64 22 V88" stroke="#d8c39a" stroke-width="3"/>
  <path d="M18 76 C32 68 38 52 50 54 S 64 44 72 36" fill="none" stroke="#e0533d" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
  <path d="M72 4 C62 4 58 12 58 18 C58 28 72 42 72 42 C72 42 86 28 86 18 C86 12 82 4 72 4Z" fill="#e0533d" ${st}/><circle cx="72" cy="18" r="5" fill="#fff"/>`,
translate:`<path d="M8 10 h50 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 h-30 l-12 10 v-10 h-8 a8 8 0 0 1 -8 -8 v-24 a8 8 0 0 1 8 -8z" fill="#fff" ${st}/>${T(34,40,26,'A')}
  <path d="M42 46 h42 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-6 v10 l-12 -10 h-24 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8z" fill="#9fd8ff" ${st}/>${T(63,76,22,'가','#1f4a80')}
  <path d="M70 24 q10 0 12 12 l4 -4 M82 36 l-5 -2" stroke="#9aa3ad" stroke-width="3" fill="none" stroke-linecap="round"/>`,
music:`<rect x="10" y="12" width="40" height="72" rx="7" fill="#3b3f4a" ${st}/><rect x="15" y="20" width="30" height="50" rx="3" fill="#c9b6ff"/><circle cx="30" cy="77" r="3" fill="#9aa3ad"/>
  ${T(30,52,22,'♪','#6c4fb5')}
  <polygon points="58,32 90,22 90,32 58,42" fill="#9b7be0" ${st}/><rect x="56" y="36" width="6" height="34" fill="#9b7be0" ${st}/><rect x="86" y="26" width="6" height="34" fill="#9b7be0" ${st}/>
  <ellipse cx="53" cy="72" rx="10" ry="8" fill="#9b7be0" ${st} transform="rotate(-20 53 72)"/><ellipse cx="83" cy="62" rx="10" ry="8" fill="#9b7be0" ${st} transform="rotate(-20 83 62)"/>`,
bowl:`<path d="M36 18 q-6 -6 0 -12 M50 20 q-6 -6 0 -12 M64 18 q-6 -6 0 -12" stroke="#b9b3a6" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M16 48 Q18 24 50 24 Q82 24 84 48Z" fill="#fff" ${st}/><g fill="#e8e2d4"><ellipse cx="36" cy="38" rx="3" ry="2"/><ellipse cx="52" cy="32" rx="3" ry="2"/><ellipse cx="64" cy="40" rx="3" ry="2"/><ellipse cx="46" cy="44" rx="3" ry="2"/></g>
  <path d="M10 48 H90 Q88 80 62 84 H38 Q12 80 10 48Z" fill="#e0533d" ${st}/><path d="M18 60 H82" stroke="#ffb8a8" stroke-width="3"/>
  <rect x="36" y="84" width="28" height="7" rx="2" fill="#a8352a" ${st}/>
  <path d="M86 30 l8 -16 M80 28 l8 -16" stroke="#b07a45" stroke-width="3.5" stroke-linecap="round"/>`,
sad:`<path d="M58 6 h30 a6 6 0 0 1 6 6 v6 a6 6 0 0 1 -6 6 h-30 a6 6 0 0 1 -6 -6 v-6 a6 6 0 0 1 6 -6z" fill="#cfd6df" ${st2}/><path d="M62 28 l-3 6 M72 28 l-3 6 M82 28 l-3 6" stroke="#5fb8ea" stroke-width="3" stroke-linecap="round"/>
  <circle cx="44" cy="56" r="32" fill="#f6c9a0" ${st}/>
  <path d="M12 52 Q12 22 44 22 Q76 22 76 52 Q66 36 44 36 Q22 36 12 52Z" fill="#5a3620" ${st}/>
  <path d="M26 50 L38 46 M62 50 L50 46" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
  <path d="M27 58 q6 4 12 0 M49 58 q6 4 12 0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M31 64 q-6 10 0 13 q6 -3 0 -13z" fill="#5fb8ea" stroke="#2f6fb8" stroke-width="2"/>
  <path d="M34 78 q10 -8 20 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
rules:`<rect x="12" y="6" width="76" height="52" rx="4" fill="#3d7a2e" stroke="#8a5a2b" stroke-width="6"/><rect x="9" y="3" width="82" height="58" rx="6" fill="none" ${st}/>
  <g stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 20 l4 4 l7 -8 M40 22 H76 M22 36 l4 4 l7 -8 M40 38 H70 M22 50 l4 4 l7 -8"/></g>
  <path d="M40 52 H66" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
  ${BODY(22,82,13,'#f08a24')}${FACE(22,72,10,'#5a3620')}${BODY(50,84,13,'#7cc04b')}${FACE(50,74,10,'#2e2433')}${BODY(78,82,13,'#9b7be0')}${FACE(78,72,10,'#b5532e')}`,
palette:`<path d="M50 10 C24 10 8 28 8 50 C8 72 26 88 46 88 C56 88 58 80 54 74 C50 68 54 62 62 62 H72 C84 62 90 54 90 44 C90 26 72 10 50 10Z" fill="#efc98e" ${st}/>
  <circle cx="30" cy="34" r="7" fill="#e0533d" ${st2}/><circle cx="50" cy="26" r="7" fill="#f4c542" ${st2}/><circle cx="70" cy="36" r="7" fill="#4a9be8" ${st2}/><circle cx="26" cy="56" r="7" fill="#7cc04b" ${st2}/><circle cx="38" cy="74" r="6" fill="#9b7be0" ${st2}/>
  <path d="M62 94 L88 62" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M84 64 l9 -12 l5 4 l-11 10z" fill="#e0533d" ${st2}/>`,
magnifier:`<line x1="62" y1="62" x2="88" y2="88" stroke="${K}" stroke-width="16" stroke-linecap="round"/><line x1="62" y1="62" x2="88" y2="88" stroke="#b07a45" stroke-width="10" stroke-linecap="round"/>
  <circle cx="42" cy="42" r="30" fill="#646d78" ${st}/><circle cx="42" cy="42" r="23" fill="#d8f2ff" ${st2}/><path d="M28 36 q5 -11 16 -12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`,
book:`<path d="M10 80 C22 76 40 76 50 84 C60 76 78 76 90 80 V88 C78 84 60 84 50 92 C40 84 22 84 10 88Z" fill="#8a5a2b" ${st}/>
  <path d="M50 22 C40 14 22 14 10 18 V80 C22 76 40 76 50 84 C60 76 78 76 90 80 V18 C78 14 60 14 50 22Z" fill="#fff" ${st}/><line x1="50" y1="22" x2="50" y2="84" stroke="${K}" stroke-width="3"/>
  <path d="M18 32 Q30 29 42 32 M18 44 Q30 41 42 44 M18 56 Q30 53 42 56 M58 32 Q70 29 82 32 M58 44 Q70 41 82 44 M58 56 Q70 53 82 56" stroke="#c9b99a" stroke-width="3" fill="none"/>`,
weather:`<g stroke="#f4b400" stroke-width="5" stroke-linecap="round"><line x1="36" y1="4" x2="36" y2="10"/><line x1="10" y1="32" x2="4" y2="32"/><line x1="16" y1="12" x2="12" y2="8"/><line x1="56" y1="12" x2="60" y2="8"/></g>
  <circle cx="36" cy="32" r="18" fill="#f4c542" ${st}/>
  <path d="M26 84 H80 A15 15 0 0 0 78 54 A21 21 0 0 0 40 52 A16 16 0 0 0 26 84Z" fill="#fff" ${st}/><path d="M34 78 H76" stroke="#dce9f2" stroke-width="4" stroke-linecap="round"/>`,
word:`<rect x="18" y="8" width="64" height="84" rx="6" fill="#4a9be8" ${st}/><path d="M74 12 V88" stroke="#fff" stroke-width="5"/><rect x="18" y="8" width="10" height="84" rx="4" fill="#2f6fb8" ${st2}/>
  <rect x="34" y="18" width="36" height="22" rx="4" fill="#fff" ${st2}/>${T(52,35,15,'사전')}
  <circle cx="52" cy="64" r="16" fill="#fff4dc" ${st}/>${T(52,73,24,'?','#e0533d')}`,
group:`<rect x="14" y="6" width="72" height="46" rx="4" fill="#fff" ${st}/><line x1="50" y1="52" x2="50" y2="58" stroke="${K}" stroke-width="3"/>
  <rect x="24" y="30" width="9" height="16" fill="#f08a24" ${st2}/><rect x="38" y="20" width="9" height="26" fill="#7cc04b" ${st2}/><rect x="52" y="26" width="9" height="20" fill="#9b7be0" ${st2}/>
  <circle cx="74" cy="20" r="7" fill="#ffe066" ${st2}/><path d="M74 8 v-3 M84 12 l2 -2 M64 12 l-2 -2" stroke="#f4b400" stroke-width="2.5" stroke-linecap="round"/>
  ${BODY(20,86,13,'#f08a24')}${FACE(20,74,10,'#5a3620')}${BODY(50,88,13,'#7cc04b')}${FACE(50,76,10,'#2e2433')}${BODY(80,86,13,'#9b7be0')}${FACE(80,74,10,'#b5532e')}`,
comfort:`${BODY(30,62,20,'#f08a24')}${FACE(30,42,16,'#5a3620')}
  ${BODY(72,64,19,'#7cc04b')}<circle cx="72" cy="45" r="15" fill="#f6c9a0" ${st}/><path d="M57 43 Q57 28 72 28 Q87 28 87 43 Q80 35 72 35 Q64 35 57 43Z" fill="#2e2433" ${st}/>
  <path d="M65 47 q3 2 5 0 M75 47 q3 2 5 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M67 55 q5 -3 10 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M44 72 Q56 60 62 66" stroke="${K}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M44 72 Q56 60 62 66" stroke="#f08a24" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="63" cy="66" r="5" fill="#f6c9a0" ${st2}/>
  ${HEART(52,16,.8,'#ee6a8f')}`,
heart:`<path d="M50 88 C20 68 8 52 8 34 C8 20 20 10 32 10 C40 10 46 14 50 20 C54 14 60 10 68 10 C80 10 92 20 92 34 C92 52 80 68 50 88Z" fill="#ee6a8f" ${st}/><path d="M22 30 q2 -10 12 -10" stroke="#ffd1e3" stroke-width="5" fill="none" stroke-linecap="round"/>`,
hands:`<path d="M2 52 L24 42 L32 68 L8 78Z" fill="#f08a24" ${st}/><path d="M98 52 L76 42 L68 68 L92 78Z" fill="#7cc04b" ${st}/>
  <path d="M24 46 C34 40 44 40 52 44 L68 44 C74 44 78 50 78 56 L76 64 C70 70 58 72 48 70 L30 66Z" fill="#f6c9a0" ${st}/>
  <path d="M50 56 h20 M48 63 h18" stroke="#d99a6c" stroke-width="3" stroke-linecap="round"/><path d="M52 44 Q60 36 68 40" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
  ${HEART(50,18,.9,'#ee6a8f')}`,
cal:`<rect x="10" y="16" width="80" height="74" rx="8" fill="#fff" ${st}/><path d="M10 24 a8 8 0 0 1 8 -8 h64 a8 8 0 0 1 8 8 v12 H10Z" fill="#e0533d" ${st}/>
  <rect x="26" y="6" width="7" height="18" rx="3" fill="#646d78" ${st2}/><rect x="67" y="6" width="7" height="18" rx="3" fill="#646d78" ${st2}/>
  <g fill="#e6dccb">${[0,1,2,3,4].map(c=>[0,1,2].map(r=>`<rect x="${16+c*14}" y="${44+r*14}" width="10" height="10" rx="2"/>`).join('')).join('')}</g>
  <rect x="68" y="40" width="20" height="46" rx="5" fill="#ffe066" ${st2}/>${T(78,32,11,'주말','#fff')}
  <polygon points="78,52 81,59 88,59 82,63 84,70 78,66 72,70 74,63 68,59 75,59" fill="#f08a24" ${st2}/>`,
friend:`${BODY(50,60,34,'#7cc04b')}${FACE(50,36,22,'#c9711f')}`,
teacher:`${BODY(50,62,34,'#9b7be0')}<path d="M40 62 L50 80 L60 62" fill="#fff" ${st2}/><circle cx="50" cy="12" r="8" fill="#3a2215" ${st}/>${FACE(50,36,21,'#3a2215')}
  <circle cx="42" cy="38" r="6" fill="none" stroke="${K}" stroke-width="2.5"/><circle cx="58" cy="38" r="6" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M48 38 h4" stroke="${K}" stroke-width="2.5"/>`,
family:`${BODY(24,58,20,'#7cc04b')}${FACE(24,36,15,'#5a3620')}${BODY(76,58,20,'#9b7be0')}${FACE(76,36,15,'#3a2215')}${BODY(50,74,15,'#f4c542')}${FACE(50,58,12,'#c9711f')}${HEART(50,18,.6,'#ee6a8f')}`,
bag:`<path d="M34 22 Q34 8 50 8 Q66 8 66 22" fill="none" stroke="${K}" stroke-width="7"/><path d="M34 22 Q34 8 50 8 Q66 8 66 22" fill="none" stroke="#c4621a" stroke-width="3"/>
  <rect x="18" y="20" width="64" height="72" rx="16" fill="#f08a24" ${st}/><path d="M28 40 H72" stroke="#c4621a" stroke-width="4" stroke-linecap="round"/>
  <rect x="28" y="54" width="44" height="28" rx="7" fill="#e0782a" ${st}/><rect x="44" y="58" width="12" height="9" rx="2" fill="#f4c542" ${st2}/>`,
pencil:`<rect x="8" y="16" width="58" height="76" rx="4" fill="#fff" ${st}/><path d="M20 16 V92" stroke="#ee6a8f" stroke-width="2"/>
  <path d="M14 34 H60 M14 48 H60 M14 62 H60 M14 76 H60" stroke="#bcd6ee" stroke-width="2.5"/><path d="M24 44 q6 -8 10 0 t10 0" stroke="#3b2a1e" stroke-width="2.5" fill="none"/>
  <g transform="rotate(35 70 48)"><rect x="63" y="6" width="15" height="58" fill="#f4c542" ${st}/><polygon points="63,64 78,64 70.5,82" fill="#efc98e" ${st}/><polygon points="68,76 73,76 70.5,82" fill="${K}"/><rect x="63" y="0" width="15" height="9" fill="#ee6a8f" ${st}/></g>`,
wave:`<path d="M84 12 q8 6 6 16 M92 36 q6 2 6 8" stroke="#9aa3ad" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${BODY(42,60,30,'#7cc04b')}<path d="M62 66 L78 36" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M62 66 L78 36" stroke="#7cc04b" stroke-width="10" stroke-linecap="round"/>
  <circle cx="80" cy="30" r="9" fill="#f6c9a0" ${st}/>${FACE(42,36,20,'#5a3620')}`,
thumb:`<rect x="10" y="44" width="22" height="48" rx="3" fill="#f08a24" ${st}/>
  <path d="M32 48 H42 L54 18 C58 10 70 12 68 24 L64 40 H82 C90 40 92 48 88 54 C92 58 90 64 86 66 C88 70 86 76 80 78 C82 82 78 88 72 88 H42 L32 86Z" fill="#f6c9a0" ${st}/>
  <path d="M68 54 H86 M68 66 H84 M68 78 H78" stroke="#d99a6c" stroke-width="3" stroke-linecap="round"/>`,
star:`<polygon points="50,6 62,36 94,38 69,58 78,90 50,72 22,90 31,58 6,38 38,36" fill="#f4c542" ${st}/><circle cx="41" cy="50" r="3" fill="${K}"/><circle cx="59" cy="50" r="3" fill="${K}"/><path d="M44 58 q6 5 12 0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 28 l4 -8" stroke="#fff6c0" stroke-width="4" stroke-linecap="round"/>`,
flower:`<path d="M50 56 V94" stroke="#3d7a2e" stroke-width="6"/><path d="M50 80 Q32 76 30 64 Q44 64 50 76Z" fill="#7cc04b" ${st2}/><path d="M50 86 Q68 82 70 70 Q56 70 50 82Z" fill="#7cc04b" ${st2}/>
  ${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="20" rx="12" ry="16" fill="#ee6a8f" ${st2} transform="rotate(${a} 50 38)"/>`).join('')}<circle cx="50" cy="38" r="11" fill="#f4c542" ${st2}/>`,
sun:`<g stroke="#f4b400" stroke-width="6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="50" y1="6" x2="50" y2="16" transform="rotate(${a} 50 50)"/>`).join('')}</g>
  <circle cx="50" cy="50" r="28" fill="#f4c542" ${st}/><circle cx="41" cy="46" r="3.5" fill="${K}"/><circle cx="59" cy="46" r="3.5" fill="${K}"/><path d="M40 58 q10 9 20 0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="34" cy="56" r="4" fill="#f29ab0" opacity=".7"/><circle cx="66" cy="56" r="4" fill="#f29ab0" opacity=".7"/>`,
clover:`<path d="M52 52 Q60 76 54 94" stroke="#3d7a2e" stroke-width="6" fill="none" stroke-linecap="round"/>${[0,90,180,270].map(a=>`<path transform="rotate(${a} 50 50)" d="M50 48 C38 40 32 28 38 20 C44 13 50 18 50 24 C50 18 56 13 62 20 C68 28 62 40 50 48Z" fill="#7cc04b" ${st2}/>`).join('')}<circle cx="50" cy="50" r="5" fill="#5aa23a"/>`,
mic:`<rect x="34" y="8" width="32" height="50" rx="16" fill="#9aa3ad" ${st}/><path d="M40 22 H60 M40 32 H60 M40 42 H60" stroke="#646d78" stroke-width="3" stroke-linecap="round"/>
  <path d="M22 44 Q22 72 50 72 Q78 72 78 44" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M22 44 Q22 72 50 72 Q78 72 78 44" fill="none" stroke="#646d78" stroke-width="4" stroke-linecap="round"/>
  <rect x="46" y="72" width="8" height="12" fill="#646d78" ${st2}/><rect x="30" y="84" width="40" height="9" rx="4" fill="#646d78" ${st}/>`,
micred:`<rect x="34" y="8" width="32" height="50" rx="16" fill="#e0533d" ${st}/><path d="M40 22 H60 M40 32 H60 M40 42 H60" stroke="#a8352a" stroke-width="3" stroke-linecap="round"/>
  <path d="M22 44 Q22 72 50 72 Q78 72 78 44" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M22 44 Q22 72 50 72 Q78 72 78 44" fill="none" stroke="#a8352a" stroke-width="4" stroke-linecap="round"/>
  <rect x="46" y="72" width="8" height="12" fill="#a8352a" ${st2}/><rect x="30" y="84" width="40" height="9" rx="4" fill="#a8352a" ${st}/>`,
picture:`<rect x="8" y="14" width="84" height="70" rx="6" fill="#d39b5e" ${st}/><rect x="16" y="22" width="68" height="54" fill="#bfe6f5"/>
  <path d="M16 64 Q36 46 52 62 Q66 52 84 62 V76 H16Z" fill="#7cc04b"/><circle cx="68" cy="36" r="7" fill="#f4c542"/><rect x="16" y="22" width="68" height="54" fill="none" ${st2}/>`,
sentence:`<rect x="14" y="8" width="72" height="84" rx="6" fill="#fff" ${st}/><path d="M26 28 H74 M26 44 H70 M26 60 H74 M26 76 H54" stroke="#646d78" stroke-width="6" stroke-linecap="round"/>`,
write:`<rect x="8" y="10" width="60" height="82" rx="5" fill="#fff" ${st}/><path d="M18 30 H58 M18 46 H58 M18 62 H46" stroke="#c9b99a" stroke-width="4" stroke-linecap="round"/>
  <g transform="rotate(35 70 50)"><rect x="63" y="10" width="14" height="54" fill="#f4c542" ${st}/><polygon points="63,64 77,64 70,80" fill="#efc98e" ${st}/><polygon points="67.5,74 72.5,74 70,80" fill="${K}"/><rect x="63" y="4" width="14" height="8" fill="#ee6a8f" ${st}/></g>`
};
/* 미션 2 그림 이야기 3장면 */
const ROOM=`<rect width="100" height="100" rx="6" fill="#fff4dc"/><rect y="78" width="100" height="22" fill="#e3b67a"/><path d="M0 78 H100" stroke="${K}" stroke-width="2"/>`;
const MINIBOT=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${SVGI.robot}</g>`;
SVGI.st1=`${ROOM}<rect x="6" y="10" width="26" height="22" fill="#bfe6f5" ${st2}/><path d="M19 10 V32 M6 21 H32" stroke="${K}" stroke-width="2"/>
  ${BODY(28,70,19,'#f08a24')}${FACE(28,52,15,'#5a3620')}
  <circle cx="44" cy="40" r="2.5" fill="#fff" ${st2}/><circle cx="50" cy="33" r="3.5" fill="#fff" ${st2}/>
  <ellipse cx="74" cy="24" rx="24" ry="19" fill="#fff" ${st}/>
  <rect x="60" y="22" width="4" height="12" fill="#8a5a2b" ${st2}/><circle cx="62" cy="18" r="9" fill="#7cc04b" ${st2}/>
  <rect x="74" y="20" width="16" height="14" fill="#efe3c8" ${st2}/><polygon points="72,20 82,12 92,20" fill="#8f9f78" ${st2}/>
  <circle cx="86" cy="60" r="11" fill="#f08a24" ${st2}/>${T(86,67,17,'?','#fff')}`;
SVGI.st2=`${ROOM}${BODY(28,70,19,'#f08a24')}${FACE(28,52,15,'#5a3620')}
  <rect x="34" y="66" width="16" height="22" rx="3" fill="#3b3f4a" ${st2}/><rect x="37" y="69" width="10" height="14" fill="#9fd8ff"/>
  <circle cx="28" cy="22" r="11" fill="#f08a24" ${st2}/>${T(28,29,17,'?','#fff')}
  <path d="M52 52 H62" stroke="${K}" stroke-width="3" stroke-dasharray="3 3"/><path d="M60 47 L66 52 L60 57" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
  ${MINIBOT(58,30,.42)}`;
SVGI.st3=`${ROOM}${MINIBOT(2,22,.36)}
  <path d="M38 8 h50 a6 6 0 0 1 6 6 v30 a6 6 0 0 1 -6 6 h-40 l-8 8 v-8 h-2 a6 6 0 0 1 -6 -6 v-30 a6 6 0 0 1 6 -6z" fill="#dcefff" stroke="#2f6fb8" stroke-width="3"/>
  <g transform="translate(42 10) scale(.4)">${SVGI.map}</g>
  ${BODY(76,74,16,'#f08a24')}${FACE(76,60,13,'#5a3620')}
  <g transform="translate(46 56) scale(.3)">${SVGI.magnifier}</g>`;
const _svgCache={};
function svgURL(body){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${body}</svg>`);}
const _pixIMG=IMG;
IMG=function(n){if(SVGI[n])return _svgCache[n]||(_svgCache[n]=svgURL(SVGI[n]));return _pixIMG(n);};

/* 미션 2 그림: 정류장 바로 옆에 도서관, 길 건너편에 공원 (일러스트) */
function scene2SVG(){
  const tree=(x,y,r,c='#5aa23a')=>`<rect x="${x-2.5}" y="${y}" width="5" height="${r+4}" fill="#8a5a2b" stroke="${K}" stroke-width="1.2"/><circle cx="${x}" cy="${y-2}" r="${r}" fill="${c}" stroke="${K}" stroke-width="1.5"/><circle cx="${x-r*.3}" cy="${y-r*.4}" r="${r*.45}" fill="#8fd05a"/>`;
  const fl=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/><circle cx="${x}" cy="${y}" r=".7" fill="#fff6a0"/>`;
  const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 124">
  <rect width="200" height="124" fill="#a6dc6a"/>
  <path d="M58 4 Q100 -4 156 6 L160 36 Q104 42 56 36Z" fill="#bfe89a"/>
  ${tree(66,22,10)}${tree(90,14,11,'#4f9a35')}${tree(140,18,11)}${tree(158,28,8,'#4f9a35')}${tree(14,22,10)}${tree(186,16,9)}
  <rect x="104" y="26" width="20" height="3" rx="1" fill="#b07a45" stroke="${K}" stroke-width="1"/><rect x="106" y="29" width="2" height="5" fill="#8a5a2b"/><rect x="120" y="29" width="2" height="5" fill="#8a5a2b"/>
  ${fl(78,34,'#ee6a8f')}${fl(84,31,'#f4c542')}${fl(128,32,'#ee6a8f')}${fl(134,34,'#fff')}${fl(112,12,'#f4c542')}${fl(120,15,'#ee6a8f')}
  <rect y="40" width="200" height="6" fill="#ddd7c9"/><rect y="64" width="200" height="6" fill="#ddd7c9"/>
  <rect y="46" width="200" height="18" fill="#6f727a"/><line x1="0" y1="55" x2="200" y2="55" stroke="#f0e6b0" stroke-width="2" stroke-dasharray="9 7"/>
  <rect x="10" y="108" width="86" height="8" fill="#ddd7c9" stroke="${K}" stroke-width="1"/>
  <rect x="20" y="80" width="3" height="28" fill="#646d78"/><rect x="64" y="80" width="3" height="28" fill="#646d78"/>
  <rect x="23" y="81" width="41" height="20" fill="#cdeefa" stroke="#646d78" stroke-width="1.2"/><path d="M28 84 v8 M31 84 v4" stroke="#fff" stroke-width="1.5"/>
  <rect x="55" y="84" width="7" height="9" fill="#fff4dc" stroke="${K}" stroke-width=".8"/>
  <rect x="26" y="98" width="36" height="4" rx="1" fill="#b07a45" stroke="${K}" stroke-width="1"/><rect x="29" y="102" width="2" height="6" fill="#8a5a2b"/><rect x="57" y="102" width="2" height="6" fill="#8a5a2b"/>
  <rect x="16" y="74" width="55" height="7" rx="2" fill="#e0533d" stroke="${K}" stroke-width="1.5"/>
  <line x1="84" y1="76" x2="84" y2="110" stroke="#646d78" stroke-width="2.5"/><circle cx="84" cy="78" r="8" fill="#4a9be8" stroke="${K}" stroke-width="1.5"/><rect x="79.5" y="74.5" width="9" height="6.5" rx="1.5" fill="#fff"/><circle cx="81" cy="82" r="1" fill="${K}"/><circle cx="87" cy="82" r="1" fill="${K}"/>
  <polygon points="102,86 132,72 162,86" fill="#8f9f78" stroke="${K}" stroke-width="1.5"/>
  <rect x="106" y="86" width="52" height="28" fill="#efe3c8" stroke="${K}" stroke-width="1.5"/>
  <rect x="110" y="90" width="5" height="24" fill="#d8c9a8"/><rect x="119" y="90" width="5" height="24" fill="#d8c9a8"/><rect x="140" y="90" width="5" height="24" fill="#d8c9a8"/><rect x="149" y="90" width="5" height="24" fill="#d8c9a8"/>
  <rect x="127" y="99" width="10" height="15" rx="1" fill="#8a5a2b" stroke="${K}" stroke-width="1"/>
  <rect x="123" y="88" width="18" height="9" rx="1.5" fill="#4a9be8" stroke="${K}" stroke-width="1"/><path d="M132 89.5 Q128 88.5 125 89.5 V95.5 Q128 94.5 132 95.5 Q136 94.5 139 95.5 V89.5 Q136 88.5 132 89.5Z" fill="#fff"/>
  <rect x="102" y="114" width="60" height="5" fill="#ddd7c9" stroke="${K}" stroke-width="1"/>
  <circle cx="176" cy="108" r="9" fill="#5aa23a" stroke="${K}" stroke-width="1.5"/><circle cx="186" cy="112" r="7" fill="#5aa23a" stroke="${K}" stroke-width="1.5"/>${fl(176,104,'#ee6a8f')}${fl(184,109,'#f4c542')}
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
}
