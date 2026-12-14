'use strict';
/* 도트 그림: 이미지 파일 없이 화면에서 직접 그립니다. 모두 새로 만든 그림입니다. */
const C = {
  ol:'#3b2a1e', ink:'#2a1d14',
  skin:'#f6c9a0', skinS:'#e3a77c', skin2:'#c98a5c', skin2S:'#a86c42',
  o:'#f08a24', oS:'#c4621a', oL:'#ffb35c',
  b:'#4a9be8', bS:'#2f6fb8', bD:'#1f4a80', bL:'#9fd8ff',
  y:'#f4c542', yS:'#c9911f', yL:'#fff2a8', r:'#e0533d', rS:'#a8352a', p:'#ee6a8f', pL:'#ffd1e3',
  g:'#7cc04b', gS:'#5aa23a', gD:'#3d7a2e', gL:'#a6dc6a',
  wood:'#b07a45', woodS:'#8a5a2b', woodD:'#5e3b1c', woodL:'#d39b5e',
  path:'#e0bd86', pathS:'#c79c62', pathD:'#b08752', st:'#b9b3a6', stS:'#8f897d', stL:'#d8d2c4',
  w:'#ffffff', cream:'#fff4dc', grey:'#9aa3ad', greyS:'#646d78', v:'#9b7be0', vS:'#6c4fb5',
  water:'#5fb8ea', waterL:'#a9e2ff', waterD:'#3f94c9',
  litWin:'#ffe58a', dimWin:'#45506e', hair:'#5a3620', hairD:'#3a2215'
};
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return [c,x];}
function R(x,X,Y,W,H,c){if(W<=0||H<=0)return;x.fillStyle=c;x.fillRect(Math.round(X),Math.round(Y),Math.round(W),Math.round(H));}
function disc(cx,cy,r,c){const a=[];for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(r*r-dy*dy)+0.3);if(w>0)a.push([cx-w,cy+dy,w*2,1,c]);}return a;}
function F(x,parts){for(const p of parts)R(x,p[0],p[1],p[2],p[3],p[4]);}
/* 테두리가 있는 모양: 먼저 한 칸씩 넓혀 테두리색, 그다음 채우기 */
function D(x,parts,ol=C.ol){for(const p of parts){R(x,p[0]-1,p[1],p[2]+2,p[3],ol);R(x,p[0],p[1]-1,p[2],p[3]+2,ol);}F(x,parts);}
function G(x,ox,oy,rows,c){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')R(x,ox+i,oy+j,1,1,typeof c==='string'?c:c[r[i]]);});}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ---------- 아이콘 (20x20) ---------- */
const ICON = {
  robot(x){D(x,[[9,1,2,4,C.greyS],[3,5,14,10,C.b],[1,8,2,4,C.bS],[17,8,2,4,C.bS],[6,15,8,4,C.b]]);F(x,[[9,0,2,2,C.y],[4,6,3,1,'#bfe3ff'],[5,7,10,6,C.bD],[7,8,2,2,C.bL],[11,8,2,2,C.bL],[8,11,4,1,C.bL],[6,11,1,1,C.p],[13,11,1,1,C.p],[8,16,4,2,C.bL],[3,13,14,2,C.bS]]);},
  person(x){D(x,[...disc(10,6,4,C.skin),[5,11,10,8,C.o],[3,11,2,6,C.o],[15,11,2,6,C.o]]);F(x,[[7,2,6,2,C.hair],[6,3,8,2,C.hair],[8,6,1,1,C.ink],[11,6,1,1,C.ink],[9,8,2,1,'#c0504a'],[5,17,10,2,C.oS],[5,11,10,1,C.oL]]);},
  bulb(x){D(x,[...disc(10,8,6,C.y),[8,14,4,2,C.grey],[8,16,4,2,C.greyS]]);F(x,[[7,5,2,2,C.yL],[9,10,2,3,C.yS],[1,8,2,1,C.yS],[17,8,2,1,C.yS],[3,2,1,2,C.yS],[16,2,1,2,C.yS]]);},
  check(x){D(x,disc(10,10,8,C.o));G(x,4,6,['..........X','.........XX','........XX.','X......XX..','XX....XX...','.XX..XX....','..XXXX.....','...XX......'],C.w);},
  okgreen(x){D(x,disc(10,10,8,C.g));G(x,4,6,['..........X','.........XX','........XX.','X......XX..','XX....XX...','.XX..XX....','..XXXX.....','...XX......'],C.w);},
  map(x){D(x,[[2,4,16,13,C.cream]]);F(x,[[7,4,1,13,'#e6d3aa'],[12,4,1,13,'#e6d3aa'],[3,12,4,4,C.g],[13,14,4,2,C.g],[8,6,4,2,C.water]]);[[4,9],[6,10],[8,11],[10,12],[11,10]].forEach(([a,b])=>R(x,a,b,1,1,C.r));D(x,[...disc(14,6,3,C.r),[13,9,2,3,C.r]]);R(x,13,5,2,2,C.w);},
  translate(x){D(x,[[1,1,11,8,C.w],[3,9,2,2,C.w]]);G(x,5,3,['.X.','X.X','XXX','X.X'],C.ink);D(x,[[8,9,11,8,C.bL],[15,17,2,2,C.bL]]);G(x,10,10,['XXX.X','..X.X','..X.XX','.X..X','X...X'],C.bD);},
  music(x){D(x,[[8,2,9,3,C.v],[8,5,2,9,C.v],[15,5,2,8,C.v],...disc(6,14,3,C.v),...disc(13,13,3,C.v)]);F(x,[[5,13,2,1,'#c9b6ff'],[12,12,2,1,'#c9b6ff'],[9,2,6,1,'#c9b6ff']]);},
  bowl(x){F(x,[[7,1,1,3,'#d0d0d0'],[11,0,1,3,'#d0d0d0'],[9,2,1,2,'#d0d0d0']]);D(x,[...disc(10,10,6,C.w).filter(p=>p[1]<=10),[3,10,14,3,C.r],[4,13,12,2,C.r],[6,15,8,2,C.rS],[7,17,6,1,C.rS]]);F(x,[[6,11,1,1,C.w],[10,11,1,1,C.w],[14,11,1,1,C.w],[7,6,2,1,'#f3efe6']]);},
  sad(x){D(x,disc(10,10,8,C.skin));F(x,[[4,2,12,3,C.hairD],[3,4,3,5,C.hairD],[14,4,3,5,C.hairD],[6,8,2,1,C.ink],[12,8,2,1,C.ink],[7,10,2,2,C.ink],[11,10,2,2,C.ink],[8,15,4,1,C.ink],[7,16,1,1,C.ink],[12,16,1,1,C.ink],[6,12,1,3,C.water]]);},
  rules(x){D(x,[[2,2,16,12,C.woodS],[4,14,2,5,C.woodS],[14,14,2,5,C.woodS]]);F(x,[[3,3,14,10,C.gD],[5,5,7,1,'#e8f5e0'],[5,8,9,1,'#e8f5e0'],[5,11,6,1,'#e8f5e0'],[14,4,2,2,C.y]]);},
  weather(x){D(x,disc(7,7,4,C.y));F(x,[[7,0,1,2,C.yS],[0,7,2,1,C.yS],[1,1,2,2,C.yS],[12,1,2,2,C.yS]]);D(x,[...disc(10,12,4,C.w),...disc(14,13,3,C.w),...disc(6,14,3,C.w),[5,14,13,4,C.w]]);F(x,[[6,16,12,2,'#dce9f2']]);},
  word(x){D(x,[[4,2,12,16,C.b],[15,3,2,14,C.w]]);F(x,[[4,2,2,16,C.bS]]);G(x,8,5,['.XXX.','X...X','...X.','..X..','..X..','.....','..X..'],C.w);},
  group(x){D(x,[[2,1,16,10,C.w],[9,11,2,2,C.grey]]);F(x,[[5,6,2,4,C.o],[9,4,2,6,C.g],[13,7,2,3,C.v]]);D(x,[...disc(4,16,2,C.skin),...disc(10,16,2,C.skin),...disc(16,16,2,C.skin)]);F(x,[[2,14,4,1,C.hair],[8,14,4,1,C.hairD],[14,14,4,1,'#c9711f']]);},
  heart(x){D(x,[[3,4,6,5,C.p],[11,4,6,5,C.p],[2,6,16,5,C.p],[4,11,12,2,C.p],[6,13,8,2,C.p],[8,15,4,2,C.p]]);F(x,[[4,5,2,2,C.pL]]);},
  hands(x){D(x,[[0,10,6,5,C.o],[14,10,6,5,C.g],[5,9,10,6,C.skin]]);F(x,[[8,10,1,4,C.skinS],[11,10,1,4,C.skinS]]);G(x,6,1,['.XX.XX.','XXXXXXX','.XXXXX.','..XXX..','...X...'],C.p);},
  cal(x){D(x,[[2,4,16,14,C.w]]);F(x,[[2,4,16,4,C.r]]);D(x,[[6,2,2,4,C.greyS],[12,2,2,4,C.greyS]]);for(let r=0;r<2;r++)for(let c=0;c<4;c++)R(x,4+c*4,10+r*4,2,2,'#c9b99a');F(x,[[11,13,4,4,C.y]]);},
  friend(x){D(x,[...disc(10,7,5,C.skin),[4,13,12,7,C.g]]);F(x,[[5,2,10,3,'#c9711f'],[5,4,2,3,'#c9711f'],[13,4,2,3,'#c9711f'],[8,7,1,2,C.ink],[11,7,1,2,C.ink],[9,10,2,1,'#c0504a'],[4,13,12,1,C.gL]]);},
  teacher(x){D(x,[...disc(10,2,2,C.hairD),...disc(10,8,5,C.skin),[4,14,12,6,C.v]]);F(x,[[5,3,10,3,C.hairD],[5,5,2,3,C.hairD],[13,5,2,3,C.hairD],[6,8,3,3,C.ink],[11,8,3,3,C.ink],[7,9,1,1,C.bL],[12,9,1,1,C.bL],[9,9,2,1,C.ink],[9,12,2,1,'#c0504a'],[8,14,4,2,C.w]]);},
  family(x){D(x,[...disc(5,5,3,C.skin),...disc(15,5,3,C.skin),[1,9,8,10,C.g],[11,9,8,10,C.v],...disc(10,11,2,C.skin),[8,14,4,5,C.y]]);F(x,[[3,2,5,2,C.hair],[13,2,5,2,C.hairD],[8,9,4,1,'#c9711f'],[4,5,1,1,C.ink],[6,5,1,1,C.ink],[14,5,1,1,C.ink],[16,5,1,1,C.ink]]);},
  bag(x){D(x,[[7,2,6,3,C.oS],[4,5,12,14,C.o]]);F(x,[[8,3,4,2,C.cream],[6,12,8,5,C.oS],[9,13,2,2,C.y],[4,5,12,1,C.oL]]);},
  pencil(x){const p=[];for(let i=0;i<11;i++)p.push([3+i,13-i,4,4,C.y]);D(x,[[1,15,4,4,C.p],...p,[15,1,3,3,'#efc98e']]);F(x,[[17,1,1,1,C.ink],[2,16,2,2,C.pL]]);for(let i=0;i<10;i++)R(x,5+i,14-i,1,1,C.yS);},
  wave(x){D(x,[[6,8,9,9,C.skin],[6,3,2,6,C.skin],[9,2,2,7,C.skin],[12,3,2,6,C.skin],[15,7,2,5,C.skin]]);F(x,[[2,4,2,1,C.greyS],[1,8,2,1,C.greyS],[17,3,2,1,C.greyS],[6,15,9,2,C.skinS]]);},
  star(x){D(x,[[9,1,2,4,C.y],[7,5,6,2,C.y],[1,7,18,3,C.y],[4,10,12,3,C.y],[5,13,10,2,C.y],[4,15,4,2,C.y],[12,15,4,2,C.y],[3,17,3,1,C.y],[14,17,3,1,C.y]]);F(x,[[9,4,2,3,C.yL],[8,7,2,2,C.yL],[5,12,10,1,C.yS]]);},
  flower(x){F(x,[[9,11,2,8,C.gS],[5,15,4,2,C.g],[11,13,4,2,C.g]]);D(x,[...disc(10,4,3,C.p),...disc(5,8,3,C.p),...disc(15,8,3,C.p),...disc(10,12,2,C.p)].concat(disc(10,8,3,C.y)));F(x,disc(10,8,2,C.y));F(x,[[9,7,1,1,C.yL]]);},
  sun(x){F(x,[[9,0,2,3,C.yS],[9,17,2,3,C.yS],[0,9,3,2,C.yS],[17,9,3,2,C.yS],[3,3,2,2,C.yS],[15,3,2,2,C.yS],[3,15,2,2,C.yS],[15,15,2,2,C.yS]]);D(x,disc(10,10,6,C.y));F(x,[[7,9,1,2,C.ink],[12,9,1,2,C.ink],[8,13,4,1,'#c0504a'],[7,6,3,1,C.yL]]);},
  clover(x){F(x,[[9,12,2,7,C.gD],[11,17,3,1,C.gD]]);D(x,[...disc(10,5,3,C.g),...disc(5,10,3,C.g),...disc(15,10,3,C.g),...disc(10,13,2,C.g)]);F(x,[[9,4,1,1,C.gL],[4,9,1,1,C.gL],[14,9,1,1,C.gL]]);},
  mic(x){D(x,[[7,1,6,10,C.grey],[4,8,2,4,C.greyS],[14,8,2,4,C.greyS],[5,12,10,2,C.greyS],[9,14,2,3,C.greyS],[6,17,8,2,C.greyS]]);F(x,[[8,3,4,1,C.greyS],[8,5,4,1,C.greyS],[8,7,4,1,C.greyS],[8,2,1,1,C.w]]);},
  micred(x){D(x,[[7,1,6,10,C.r],[4,8,2,4,C.rS],[14,8,2,4,C.rS],[5,12,10,2,C.rS],[9,14,2,3,C.rS],[6,17,8,2,C.rS]]);F(x,[[8,3,4,1,C.rS],[8,5,4,1,C.rS],[8,7,4,1,C.rS],[8,2,1,1,C.pL]]);},
  home(x){D(x,[[4,10,12,9,C.cream],[2,9,16,2,C.r],[4,7,12,2,C.r],[6,5,8,2,C.r],[8,3,4,2,C.r]]);F(x,[[8,13,4,6,C.woodS],[5,12,2,2,C.b],[13,12,2,2,C.b]]);},
  speaker(x){D(x,[[2,7,4,6,C.cream],[6,5,2,10,C.cream],[8,3,2,14,C.cream]]);F(x,[[12,8,1,4,C.cream],[13,7,1,1,C.cream],[13,12,1,1,C.cream],[15,5,1,10,C.cream],[16,4,1,1,C.cream],[16,15,1,1,C.cream],[3,8,2,1,C.w]]);},
  gear(x){D(x,[...disc(10,10,6,C.grey),[9,1,2,3,C.grey],[9,16,2,3,C.grey],[1,9,3,2,C.grey],[16,9,3,2,C.grey],[3,3,3,3,C.grey],[14,3,3,3,C.grey],[3,14,3,3,C.grey],[14,14,3,3,C.grey]]);F(x,disc(10,10,2,C.greyS));},
  mute(x){ICON.music(x);const p=[];for(let i=0;i<16;i++)R(x,2+i,2+i,2,2,C.r);},
  lock(x){D(x,[[6,3,2,7,C.grey],[12,3,2,7,C.grey],[6,2,8,2,C.grey],[4,9,12,10,C.y]]);F(x,[[9,12,2,4,C.ink],[4,9,12,1,C.yL]]);},
  thumb(x){D(x,[[3,10,3,8,C.o],[6,9,10,9,C.skin],[7,2,4,8,C.skin]]);F(x,[[10,12,6,1,C.skinS],[10,15,6,1,C.skinS],[3,10,3,1,C.oL]]);},
  bus(x){D(x,[[2,4,16,12,C.y],[4,16,3,3,C.ink],[13,16,3,3,C.ink]]);F(x,[[4,6,5,4,C.bL],[11,6,5,4,C.bL],[2,11,16,1,C.r],[3,13,2,1,C.w],[15,13,2,1,C.w]]);},
  paint(x){ICON.palette(x);},
  palette(x){D(x,disc(10,10,8,'#efc98e'));F(x,[...disc(6,7,2,C.r),...disc(11,5,2,C.y),...disc(15,9,2,C.b),...disc(13,14,2,C.g),[6,12,3,3,'#c9a26a']]);},
  magnifier(x){D(x,[...disc(8,8,6,C.grey),[12,13,3,3,C.woodS],[14,15,3,3,C.woodS],[16,17,3,2,C.woodS]]);F(x,disc(8,8,4,C.bL));F(x,[[5,5,2,2,C.w]]);},
  book(x){D(x,[[2,5,8,11,C.w],[10,5,8,11,C.w],[1,15,18,2,C.woodS]]);F(x,[[9,5,2,11,'#e6d3aa'],[4,8,4,1,'#c9b99a'],[4,10,4,1,'#c9b99a'],[4,12,3,1,'#c9b99a'],[12,8,4,1,'#c9b99a'],[12,10,4,1,'#c9b99a'],[12,12,3,1,'#c9b99a']]);},
  picture(x){D(x,[[2,3,16,14,C.cream]]);F(x,[[3,4,14,12,'#bfe6f5'],[3,12,14,4,C.g],...disc(13,7,2,C.y),[5,10,4,2,C.gS],[4,11,6,1,C.gS]]);},
  sentence(x){D(x,[[2,3,16,14,C.w]]);F(x,[[4,6,12,2,C.greyS],[4,10,10,2,C.greyS],[4,14,7,2,C.greyS]]);},
  write(x){D(x,[[1,2,13,16,C.w]]);F(x,[[3,6,8,1,'#c9b99a'],[3,10,8,1,'#c9b99a'],[3,14,6,1,'#c9b99a']]);const p=[];for(let i=0;i<8;i++)p.push([8+i,15-i,3,3,C.y]);D(x,p);R(x,18,6,1,1,C.ink);},
  board(x){D(x,[[1,3,18,11,C.wood],[3,14,2,5,C.woodS],[15,14,2,5,C.woodS]]);F(x,[[3,5,5,6,C.cream],[9,4,4,7,'#fff3a0'],[14,6,4,4,C.pL],[1,3,18,1,C.woodL]]);},
  bunny(x){D(x,[[6,1,3,7,C.w],[11,1,3,7,C.w],...disc(10,11,6,C.w)]);F(x,[[7,2,1,5,C.pL],[12,2,1,5,C.pL],[7,10,1,2,C.ink],[12,10,1,2,C.ink],[9,13,2,1,C.p]]);}
};
const _img={};
function IMG(n){if(_img[n])return _img[n];const [c,x]=mk(20,20);(ICON[n]||ICON.star)(x);return _img[n]=c.toDataURL();}

/* ---------- 로봇 친구 (32x46) + 꾸미기 아이템 ---------- */
const ITEMS=[
  {id:'hat',name:'모자',need:1},{id:'glasses',name:'안경',need:2},{id:'ribbon',name:'리본',need:3},
  {id:'cape',name:'망토',need:4},{id:'shoes',name:'신발',need:5},{id:'flower',name:'꽃',need:6}
];
function robotDraw(x,wear={},oy=6){
  const T=(a)=>a.map(p=>[p[0],p[1]+oy,p[2],p[3],p[4]]);
  if(wear.cape){D(x,T([[5,21,22,17,C.r]]));F(x,T([[5,21,22,1,'#f27a63'],[5,35,22,3,C.rS]]));}
  D(x,T([[15,1,2,6,C.greyS],...disc(16,1,2,C.y)]));
  D(x,T([[5,6,22,15,C.b],[3,10,2,6,C.bS],[27,10,2,6,C.bS],[8,22,16,11,C.b],[4,23,4,8,C.bS],[24,23,4,8,C.bS],[10,33,4,4,C.greyS],[18,33,4,4,C.greyS],[9,37,6,2,C.bS],[17,37,6,2,C.bS]]));
  F(x,T([[15,0,1,1,C.yL],[7,7,6,1,'#bfe3ff'],[5,18,22,3,C.bS],[8,9,16,9,C.bD],[11,11,3,4,C.bL],[18,11,3,4,C.bL],[11,11,1,1,C.w],[18,11,1,1,C.w],[13,16,6,1,C.bL],[12,15,1,1,C.bL],[19,15,1,1,C.bL],[9,15,2,1,C.p],[21,15,2,1,C.p],
    [8,30,16,3,C.bS],[12,24,8,6,C.bL],[14,25,1,1,C.r],[17,25,1,1,C.r],[13,26,6,1,C.r],[14,27,4,1,C.r],[15,28,2,1,C.r],[4,29,4,2,C.grey],[24,29,4,2,C.grey]]));
  if(wear.shoes){D(x,T([[8,35,8,4,C.r],[16,35,8,4,C.r]]));F(x,T([[8,35,8,1,'#f27a63'],[16,35,8,1,'#f27a63'],[8,38,8,1,C.rS],[16,38,8,1,C.rS]]));}
  if(wear.glasses){F(x,T([[9,10,7,1,C.ink],[9,15,7,1,C.ink],[9,10,1,6,C.ink],[15,10,1,6,C.ink],[16,10,7,1,C.ink],[16,15,7,1,C.ink],[22,10,1,6,C.ink],[15,11,2,1,C.ink],[6,11,3,1,C.ink],[23,11,3,1,C.ink]]));}
  if(wear.hat){D(x,T([[2,3,28,3,'#e8c48f'],[8,-4,16,7,'#e8c48f']]));F(x,T([[8,0,16,2,C.r],[9,-3,6,1,'#f6dcae'],[2,5,28,1,'#c9a26a']]));}
  if(wear.ribbon){D(x,T([[20,2,4,4,C.p],[26,2,4,4,C.p],[24,3,2,2,C.p]]));F(x,T([[21,3,2,1,C.pL],[27,3,2,1,C.pL]]));}
  if(wear.flower){D(x,T([...disc(26,24,2,C.y),...disc(26,21,2,C.w),...disc(23,24,2,C.w),...disc(29,24,2,C.w),...disc(26,27,2,C.w)]));F(x,T(disc(26,24,1,C.y)));}
}
const _robo={};
function ROBO(wear={}){const k=JSON.stringify(wear);if(_robo[k])return _robo[k];const [c,x]=mk(32,46);robotDraw(x,wear);return _robo[k]=c.toDataURL();}
function itemIcon(id){const k='item-'+id;if(_img[k])return _img[k];
  const [c2,x2]=mk(32,46);const w={};w[id]=true;
  // 아이템 미리보기: 흐린 로봇 + 아이템
  x2.globalAlpha=.35;robotDraw(x2,{});x2.globalAlpha=1;
  const [c3,x3]=mk(32,46);robotDraw(x3,w);const [c4,x4]=mk(32,46);robotDraw(x4,{});
  const a=x3.getImageData(0,0,32,46),b=x4.getImageData(0,0,32,46);
  for(let i=0;i<a.data.length;i+=4){if(a.data[i]===b.data[i]&&a.data[i+1]===b.data[i+1]&&a.data[i+2]===b.data[i+2]&&a.data[i+3]===b.data[i+3])a.data[i+3]=0;}
  x3.putImageData(a,0,0);x2.drawImage(c3,0,0);return _img[k]=c2.toDataURL();}

/* ---------- 학생 대신 도트 캐릭터 4종 (16x25) ---------- */
const CHARS=[
  {name:'초록 옷 친구',hair:C.hair,hs:C.hairD,shirt:'#5aa23a',sh:'#3d7a2e',pants:'#4a5a8a',skin:C.skin,skinS:C.skinS,style:'short'},
  {name:'분홍 옷 친구',hair:'#2e2433',hs:'#1a141f',shirt:C.p,sh:'#c2506f',pants:'#5a4a7a',skin:C.skin,skinS:C.skinS,style:'long'},
  {name:'빨간 모자 친구',hair:'#3a2215',hs:'#24150c',shirt:'#f4d35e',sh:'#c9a62a',pants:'#3f6f8f',skin:C.skin2,skinS:C.skin2S,style:'cap'},
  {name:'보라 옷 친구',hair:'#b5532e',hs:'#8a3a1e',shirt:C.v,sh:C.vS,pants:'#4a4a5a',skin:C.skin,skinS:C.skinS,style:'pig'}
];
function charDraw(x,i,f=0){
  const d=CHARS[i];const p=[];
  R(x,4,23,8,2,'rgba(40,60,20,.28)');
  if(d.style==='long')p.push([2,8,12,7,d.hair]);
  if(d.style==='pig')p.push([0,5,2,5,d.hair],[14,5,2,5,d.hair]);
  // 다리와 신발
  const L=f===1?-1:0,Rr=f===2?-1:0;
  p.push([5,18,6,2,d.pants],[5,20+L,2,2,d.pants],[9,20+Rr,2,2,d.pants],[4,22+L,3,1,C.ink],[9,22+Rr,3,1,C.ink]);
  // 몸과 팔
  const aL=f===1?1:0,aR=f===2?1:0;
  p.push([4,12,8,6,d.shirt],[2,12+aR,2,5,d.shirt],[12,12+aL,2,5,d.shirt]);
  // 머리
  p.push([3,1,10,8,d.hair],[2,3,12,6,d.hair],[4,5,8,6,d.skin],[5,11,6,1,d.skin]);
  if(d.style==='cap')p.push([3,0,10,4,C.r],[3,4,12,1,C.rS]);
  D(x,p);
  F(x,[[4,5,8,1,d.hair],[4,6,2,1,d.hair],[10,6,2,1,d.hair],[4,2,4,1,d.hs===d.hair?d.hair:lighten(d.hair)],
    [5,8,1,2,C.ink],[10,8,1,2,C.ink],[4,10,1,1,C.p],[11,10,1,1,C.p],[7,10,2,1,'#c0504a'],
    [4,12,8,1,C.o],[9,13,2,2,C.o],[4,16,8,2,d.sh],[2,17+aR,2,1,d.skin],[12,17+aL,2,1,d.skin]]);
  if(d.style==='cap')F(x,[[3,0,10,4,C.r],[5,1,3,1,'#f27a63'],[3,4,12,1,C.rS]]);
  if(d.style==='pig')F(x,[[0,5,2,1,C.y],[14,5,2,1,C.y]]);
}
function lighten(h){const n=parseInt(h.slice(1),16);let r=(n>>16)+40,g=((n>>8)&255)+30,b=(n&255)+20;return '#'+[r,g,b].map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');}
const _ch={};
function CHAR(i,f=0){const k=i+'-'+f;if(_ch[k])return _ch[k];const [c,x]=mk(16,25);charDraw(x,i,f);return _ch[k]=c.toDataURL();}

/* ---------- 동물 (14x12) ---------- */
const ANIMAL={
  cat(x){D(x,[[1,3,6,5,'#a7a0a0'],[1,1,2,2,'#a7a0a0'],[5,1,2,2,'#a7a0a0'],[5,6,7,4,'#a7a0a0'],[12,3,1,5,'#a7a0a0'],[6,10,1,1,'#a7a0a0'],[10,10,1,1,'#a7a0a0']]);F(x,[[2,5,1,1,C.ink],[5,5,1,1,C.ink],[3,6,2,1,C.p],[6,8,5,2,C.w],[2,1,1,1,C.pL],[6,1,1,1,C.pL]]);},
  bird(x){D(x,[...disc(6,7,3,C.r),...disc(9,4,2,C.r),[1,6,3,2,C.rS],[11,4,2,1,C.y]]);F(x,[[9,3,1,1,C.ink],[5,8,3,1,'#f6a090'],[5,10,1,2,C.yS],[8,10,1,2,C.yS]]);},
  dog(x){D(x,[[2,5,8,4,'#c08850'],[8,2,5,5,'#c08850'],[1,3,2,3,'#c08850'],[3,9,1,2,'#c08850'],[8,9,1,2,'#c08850']]);F(x,[[8,2,2,4,'#8a5a30'],[11,4,1,1,C.ink],[12,5,1,1,C.ink],[4,6,4,2,'#e0b080']]);},
  chick(x){D(x,[...disc(7,7,4,C.y),[11,6,2,1,C.o]]);F(x,[[9,5,1,1,C.ink],[5,7,3,2,C.yS],[6,11,1,1,C.o],[8,11,1,1,C.o],[6,4,2,1,C.yL]]);}
};
function ANI(n){const k='ani-'+n;if(_img[k])return _img[k];const [c,x]=mk(14,12);ANIMAL[n](x);return _img[k]=c.toDataURL();}

/* ---------- 마을 그림 ---------- */
function grass(x,X,Y,W,H,seed){const r=rng(seed);R(x,X,Y,W,H,C.g);
  for(let i=0;i<W*H/10;i++){const a=X+r()*W|0,b=Y+r()*H|0;R(x,a,b,1,1,r()<.5?'#71b844':'#8ccc58');}
  for(let i=0;i<W*H/90;i++){const a=X+r()*(W-3)|0,b=Y+1+r()*(H-3)|0;R(x,a,b,1,2,C.gS);R(x,a+2,b,1,2,C.gS);R(x,a+1,b-1,1,2,C.gD);}
  for(let i=0;i<W*H/600;i++){const a=X+r()*(W-3)|0,b=Y+r()*(H-3)|0;const col=[C.w,C.y,C.pL][r()*3|0];R(x,a,b,1,1,col);R(x,a+2,b+1,1,1,col);}
}
function pathR(x,X,Y,W,H,seed){const r=rng(seed);R(x,X,Y,W,H,C.path);
  for(let i=0;i<W*H/14;i++){const a=X+r()*W|0,b=Y+r()*H|0;R(x,a,b,1,1,r()<.6?'#d6b179':'#ebcc9a');}
  for(let i=0;i<W*H/70;i++){const a=X+1+r()*(W-3)|0,b=Y+1+r()*(H-3)|0;R(x,a,b,2,1,C.pathD);R(x,a,b-1,2,1,'#f2d8ad');}
}
function pathEdge(x,X,Y,W,H){R(x,X,Y-1,W,1,C.gD);R(x,X,Y+H,W,1,C.gD);}
function tree(x,X,Y,kind=0){
  F(x,[[X+5,Y+36,22,4,'#5c9e3a'],[X+8,Y+40,16,1,'#5c9e3a']]);
  D(x,[[X+13,Y+24,6,14,C.wood]]);F(x,[[X+13,Y+24,2,14,C.woodL],[X+17,Y+26,2,12,C.woodS],[X+11,Y+37,10,1,C.woodS]]);
  D(x,[...disc(X+16,Y+14,12,C.gD),...disc(X+8,Y+19,7,C.gD),...disc(X+24,Y+19,7,C.gD)],'#24461c');
  F(x,[...disc(X+15,Y+12,10,C.gS),...disc(X+9,Y+17,5,C.gS),...disc(X+23,Y+17,5,C.gS)]);
  F(x,[...disc(X+13,Y+9,6,C.g),...disc(X+21,Y+14,3,C.g)]);F(x,disc(X+11,Y+7,3,C.gL));
  const r=rng(X*7+Y);for(let i=0;i<14;i++){R(x,X+5+r()*22,Y+6+r()*18,1,1,C.gD);}
  if(kind===1)for(let i=0;i<5;i++){const a=X+7+r()*18,b=Y+8+r()*14;D(x,[[a,b,2,2,C.r]],C.rS);R(x,a,b,1,1,'#ff9a85');}
  if(kind===2)for(let i=0;i<6;i++){const a=X+6+r()*20,b=Y+6+r()*16;R(x,a,b,2,2,C.pL);R(x,a,b,1,1,C.w);}
}
function bush(x,X,Y,berry){D(x,[...disc(X+7,Y+6,6,C.gS),...disc(X+3,Y+8,4,C.gS),...disc(X+11,Y+8,4,C.gS)],'#24461c');F(x,[...disc(X+6,Y+5,3,C.g),[X+4,Y+3,2,1,C.gL]]);if(berry)F(x,[[X+4,Y+8,1,1,berry],[X+9,Y+6,1,1,berry],[X+11,Y+9,1,1,berry]]);}
function flowers(x,X,Y,W,H,seed){const r=rng(seed);for(let i=0;i<W*H/30;i++){const a=X+r()*W|0,b=Y+r()*H|0;const col=[C.r,C.y,C.w,C.p,C.v][r()*5|0];R(x,a,b+2,1,2,C.gD);R(x,a-1,b,3,1,col);R(x,a,b-1,1,3,col);R(x,a,b,1,1,C.yL);}}
function fence(x,X,Y,len){R(x,X,Y+2,len,2,C.woodS);R(x,X,Y+6,len,2,C.woodS);R(x,X,Y+2,len,1,C.woodL);R(x,X,Y+6,len,1,C.woodL);for(let i=0;i<=len-2;i+=8)D(x,[[X+i,Y,2,10,C.wood]]);}
function pond(x,X,Y,W,H){const cx=X+W/2,cy=Y+H/2;
  for(let yy=0;yy<H;yy++){const t=(yy-H/2+.5)/(H/2);const w=Math.round(W/2*Math.sqrt(Math.max(0,1-t*t)));R(x,cx-w-1,Y+yy,w*2+2,1,C.stS);}
  for(let yy=1;yy<H-1;yy++){const t=(yy-H/2+.5)/(H/2-1);const w=Math.round((W/2-1)*Math.sqrt(Math.max(0,1-t*t)));R(x,cx-w,Y+yy,w*2,1,C.waterD);}
  for(let yy=3;yy<H-2;yy++){const t=(yy-H/2+.5)/(H/2-2);const w=Math.round((W/2-3)*Math.sqrt(Math.max(0,1-t*t)));R(x,cx-w,Y+yy,w*2,1,C.water);}
  F(x,[[X+10,Y+8,6,1,C.waterL],[X+W-18,Y+H-9,8,1,C.waterL],[X+20,Y+H-6,4,1,C.waterL]]);
  D(x,[...disc(X+W-14,Y+9,3,C.gS)],C.gD);R(x,X+W-15,Y+8,1,1,C.p);D(x,[...disc(X+14,Y+H-9,2,C.gS)],C.gD);
}
function rock(x,X,Y){D(x,[[X,Y+1,7,4,C.st],[X+1,Y,5,1,C.st]]);F(x,[[X+1,Y+1,3,1,C.stL],[X,Y+4,7,1,C.stS]]);}

function bHouse(x,lit){
  F(x,[[4,64,60,3,'rgba(30,60,20,.25)']]);
  D(x,[[44,12,7,12,'#b5523a']]);F(x,[[43,11,9,2,'#8a3a2a'],[45,14,1,8,'#cf6f4f']]);
  const roof=[];for(let i=0;i<22;i++){const hw=Math.min(32,10+i);roof.push([32-hw,12+i,hw*2,1,(i%4===3)?C.bS:C.b]);}
  D(x,roof);F(x,[[0,33,64,2,C.bD],[22,12,20,1,'#bfe3ff']]);
  for(let i=1;i<22;i+=4)for(let k=0;k<8;k++){const hw=Math.min(32,10+i);const a=32-hw+((k*9+i*3)%(hw*2-2));R(x,a,12+i+1,1,2,C.bS);}
  D(x,[[6,35,52,27,'#e3b67a']]);for(let yy=38;yy<62;yy+=4)R(x,6,yy,52,1,'#c99a5e');
  F(x,[[6,35,2,27,'#c99a5e'],[56,35,2,27,'#c99a5e']]);
  D(x,[[27,44,10,18,C.woodS]]);F(x,[[28,45,8,17,C.wood],[31,45,1,17,C.woodS],[34,52,1,2,C.y]]);
  D(x,[...disc(32,40,2,lit?C.litWin:C.dimWin)]);
  for(const wx of [11,43]){D(x,[[wx,41,11,10,lit?C.litWin:C.dimWin]]);F(x,[[wx+5,41,1,10,C.woodS],[wx,46,11,1,C.woodS]]);if(lit)F(x,[[wx+1,42,3,2,'#fff8d0']]);
    D(x,[[wx-1,51,13,3,C.wood]]);F(x,[[wx,50,1,1,C.r],[wx+3,50,1,1,C.y],[wx+6,50,1,1,C.p],[wx+9,50,1,1,C.r],[wx+1,50,1,1,C.g],[wx+8,50,1,1,C.g]]);}
  D(x,[[4,62,56,3,C.st]]);F(x,[[25,62,14,3,C.stL]]);
  D(x,[[18,2,1,10,C.greyS]]);D(x,disc(18,2,2,C.y));D(x,[[19,6,5,3,C.grey]]);
}
function bSchool(x,lit){
  F(x,[[6,82,90,3,'rgba(30,60,20,.25)']]);
  D(x,[[86,0,1,30,C.greyS]]);D(x,[[87,1,11,7,C.o]]);F(x,[[87,1,11,1,C.oL],[90,3,4,3,C.w]]);
  D(x,[[6,26,88,8,'#8a3a2a'],[2,30,96,6,'#8a3a2a']]);F(x,[[6,26,88,1,'#a85040']]);
  D(x,[[6,36,88,46,'#cf6f4f']]);
  for(let yy=38,row=0;yy<82;yy+=4,row++){R(x,6,yy,88,1,'#b25a3e');for(let xx=6+(row%2)*4;xx<94;xx+=8)R(x,xx,yy+1,1,3,'#b25a3e');}
  F(x,[[6,36,88,2,'#f3e3c3'],[6,58,88,2,'#f3e3c3']]);
  D(x,[[38,8,24,30,'#cf6f4f']]);for(let yy=10;yy<38;yy+=4)R(x,38,yy,24,1,'#b25a3e');
  D(x,[[36,5,28,4,'#8a3a2a'],[40,2,20,3,'#8a3a2a'],[46,0,8,2,'#8a3a2a']]);
  D(x,disc(50,20,7,C.cream));F(x,[[50,15,1,6,C.ink],[50,20,4,1,C.ink],[44,20,1,1,C.greyS],[56,20,1,1,C.greyS],[50,14,1,1,C.greyS],[50,26,1,1,C.greyS]]);
  for(const [wx,wy] of [[12,42],[25,42],[66,42],[79,42],[12,64],[25,64],[66,64],[79,64]]){D(x,[[wx,wy,9,10,lit?C.litWin:C.dimWin]]);F(x,[[wx+4,wy,1,10,'#f3e3c3'],[wx,wy+4,9,1,'#f3e3c3'],[wx-1,wy+10,11,2,'#f3e3c3']]);if(lit)F(x,[[wx+1,wy+1,2,2,'#fff8d0']]);}
  D(x,[[40,60,20,22,'#7a4a24'],[42,57,16,3,'#7a4a24']]);F(x,[[49,60,2,22,C.woodD],[41,61,7,20,'#8f5a2e'],[52,61,7,20,'#8f5a2e'],[47,70,1,2,C.y],[52,70,1,2,C.y]]);
  D(x,[[34,82,32,3,C.st]]);
}
function bBus(x,lit){
  D(x,[[0,46,80,8,C.stL]]);for(let i=0;i<80;i+=10)R(x,i,46,1,8,C.st);R(x,0,50,80,1,C.st);
  D(x,[[64,8,2,40,C.grey]]);D(x,disc(65,8,7,C.b));F(x,[[61,5,9,6,C.w],[62,6,3,2,C.b],[66,6,3,2,C.b],[62,11,2,1,C.ink],[67,11,2,1,C.ink]]);
  D(x,[[6,17,3,30,C.greyS],[49,17,3,30,C.greyS]]);
  R(x,9,17,40,20,lit?'#cdeefa':'#8a9aaa');F(x,[[12,19,1,7,C.w],[14,19,1,3,C.w],[31,20,1,8,C.w],[9,36,40,1,C.greyS]]);
  D(x,[[40,20,7,9,C.cream]]);F(x,[[41,22,5,1,C.greyS],[41,24,5,1,C.greyS],[41,26,3,1,C.greyS]]);
  D(x,[[12,36,34,4,C.wood],[14,40,2,6,C.woodS],[42,40,2,6,C.woodS]]);F(x,[[12,36,34,1,C.woodL]]);
  D(x,[[3,11,52,6,C.r]]);F(x,[[3,11,52,1,'#f27a63'],[3,16,52,1,C.rS]]);
  D(x,[[27,17,4,2,lit?C.litWin:'#556070']]);
}
function bPlaza(x,lit){
  for(let yy=0;yy<80;yy++){const ins=yy<8?Math.round((8-yy)*1.4):yy>71?Math.round((yy-71)*1.4):0;R(x,ins,yy,108-ins*2,1,C.stL);}
  const r=rng(77);for(let i=0;i<260;i++){const a=4+r()*100,b=3+r()*74;R(x,a,b,3,2,r()<.5?'#cdc6b8':'#e4dfd3');R(x,a,b+2,3,1,'#bdb5a6');}
  F(x,[...disc(54,44,21,'#c9c2b4')]);
  D(x,disc(54,44,18,C.st));F(x,disc(54,44,15,C.waterD));F(x,disc(54,44,13,C.water));
  F(x,[[44,40,6,1,C.waterL],[58,50,7,1,C.waterL],[47,52,4,1,C.waterL],[60,38,4,1,C.waterL]]);
  D(x,[[51,30,6,14,C.stL],[46,28,16,3,C.st]]);F(x,[[53,20,2,8,C.waterL],[50,22,1,2,C.waterL],[58,21,1,2,C.waterL],[48,25,1,2,C.waterL],[60,24,1,2,C.waterL],[51,30,1,14,C.w]]);
  for(const bx of [6,84]){D(x,[[bx,36,18,4,C.wood],[bx+2,40,2,4,C.woodS],[bx+14,40,2,4,C.woodS],[bx,32,18,2,C.wood]]);F(x,[[bx,36,18,1,C.woodL]]);}
  for(const lx of [14,94]){D(x,[[lx,8,2,24,'#4a4a52'],[lx-2,31,6,2,'#4a4a52']]);D(x,[[lx-3,2,8,6,lit?C.litWin:'#556070']]);F(x,[[lx-4,1,10,1,'#2f2f36']]);if(lit)F(x,[[lx-2,3,2,2,'#fffbe0']]);}
  for(const [fx,fy] of [[4,62],[86,62]]){D(x,[[fx,fy,18,10,C.woodS]]);F(x,[[fx+1,fy+1,16,8,'#6a4a2a']]);flowers(x,fx+3,fy+2,12,6,fx+fy);}
  if(lit){for(let i=0;i<=76;i++){const t=i/76;const yy=10+Math.round(Math.sin(t*Math.PI)*5);R(x,16+i,yy,1,1,'#7a5a3a');if(i%8===4){const col=[C.r,C.y,C.b,C.g,C.p][(i/8|0)%5];F(x,[[16+i-2,yy+1,5,2,col],[16+i-1,yy+3,3,1,col],[16+i,yy+4,1,1,col]]);}}}
}
function bBoard(x,lit){
  F(x,[[4,35,28,2,'rgba(30,60,20,.25)']]);
  D(x,[[5,14,3,22,C.woodS],[26,14,3,22,C.woodS],[2,6,30,18,C.wood],[0,3,34,3,C.woodS]]);
  F(x,[[2,6,30,1,C.woodL],[5,9,8,8,C.cream],[15,8,7,10,'#fff3a0'],[24,10,6,7,C.pL],[6,11,6,1,C.greyS],[6,13,5,1,C.greyS],[16,10,5,1,C.greyS],[16,12,4,1,C.greyS],[8,9,2,1,C.r],[18,8,1,1,C.b],[26,10,2,1,C.g]]);
  if(lit){D(x,[[12,-0,10,3,C.y]]);G(x,11,17,['...X...','..XXX..','XXXXXXX','.XXXXX.','.X...X.'],C.y);}
}
function bLibrary(x){
  D(x,[[6,6,52,5,'#7f8f6a'],[2,10,60,5,'#7f8f6a']]);F(x,[[6,6,52,1,'#9aab84']]);
  D(x,[[4,15,56,33,'#efe3c8']]);for(const cx of [9,17,43,51])F(x,[[cx,18,4,28,'#d8c9a8'],[cx,18,1,28,C.w]]);
  D(x,[[27,30,10,18,C.woodS]]);F(x,[[28,31,8,17,C.wood],[31,31,1,17,C.woodS]]);
  D(x,[[22,17,20,10,C.b]]);F(x,[[24,19,7,6,C.w],[33,19,7,6,C.w],[31,19,2,6,C.bS],[25,21,4,1,C.greyS],[34,21,4,1,C.greyS],[25,23,4,1,C.greyS],[34,23,4,1,C.greyS]]);
  D(x,[[0,48,64,4,C.st]]);
}
const BLD={house:{fn:bHouse,w:64,h:68},school:{fn:bSchool,w:100,h:86},bus:{fn:bBus,w:80,h:56},plaza:{fn:bPlaza,w:108,h:80},board:{fn:bBoard,w:34,h:38},library:{fn:bLibrary,w:64,h:53}};
function building(name,lit){const b=BLD[name];const [c,x]=mk(b.w,b.h);b.fn(x,lit);
  if(!lit&&name!=='library'){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(28,36,72,.48)';x.fillRect(0,0,b.w,b.h);x.globalCompositeOperation='source-over';}
  return c;}

/* 마을 배치 (320x208) */
const VPOS={
  m1:{b:'house',x:28,y:4,stand:[60,110],hot:[22,0,78,76],sign:[60,74],ani:'cat',ap:[100,62]},
  m3:{b:'school',x:206,y:0,stand:[256,112],hot:[200,0,110,92],sign:[256,88],ani:'dog',ap:[196,82]},
  m2:{b:'bus',x:18,y:118,stand:[108,170],hot:[10,112,92,66],sign:[58,176],ani:'bird',ap:[104,132]},
  m4:{b:'plaza',x:196,y:122,stand:[250,124],hot:[192,118,116,86],sign:[250,200],ani:'chick',ap:[300,118]},
  board:{b:'board',x:143,y:74,stand:[160,118],hot:[136,66,48,50],sign:[160,66]},
  center:{stand:[160,140]}
};
function drawVillage(x,lit){
  grass(x,0,0,320,208,11);
  // 길
  pathR(x,50,104,220,12,3);pathR(x,54,70,12,40,4);pathR(x,250,86,12,22,5);pathR(x,76,112,12,52,6);pathR(x,244,112,12,14,7);pathR(x,154,110,12,40,8);
  pathEdge(x,66,104,184,12);
  // 도로 (정류장 아래)
  R(x,0,186,150,22,'#6f727a');R(x,0,186,150,2,'#55585e');R(x,0,206,150,2,'#55585e');for(let i=4;i<150;i+=14)R(x,i,196,7,2,'#f0e6b0');
  R(x,150,186,2,22,C.stS);
  pond(x,118,10,62,34);rock(x,114,36);rock(x,176,12);
  // 나무와 수풀
  for(const [tx,ty,k] of [[-8,40,0],[-10,82,1],[100,0,0],[180,40,2],[292,82,0],[300,40,1],[104,140,0],[170,150,2],[128,164,0],[-6,138,0],[296,150,1]])tree(x,tx,ty,k);
  bush(x,96,80,C.r);bush(x,186,90);bush(x,110,96,C.p);bush(x,178,180,C.y);bush(x,6,66);bush(x,300,124,C.r);bush(x,136,58);
  flowers(x,100,48,26,14,5);flowers(x,186,66,16,12,6);flowers(x,124,186,22,14,7);flowers(x,190,108,8,10,9);flowers(x,8,120,10,10,10);
  fence(x,96,104,0);fence(x,2,62,22);fence(x,98,64,10);
  // 건물
  for(const k of ['m1','m3','m2','m4']){const v=VPOS[k];x.drawImage(building(v.b,!!lit[k]),v.x,v.y);}
  drawBoardLit(x,['m1','m2','m3','m4'].every(k=>lit[k]));
}
function drawBoardLit(x,allDone){const v=VPOS.board;x.drawImage((()=>{const [c,cx]=mk(34,38);bBoard(cx,allDone);return c;})(),v.x,v.y);}

/* 미션 2 그림: 정류장 바로 옆에 도서관, 길 건너편에 공원 */
function drawScene2(x){
  grass(x,0,0,200,124,21);
  R(x,0,46,200,18,'#6f727a');R(x,0,46,200,2,'#55585e');R(x,0,62,200,2,'#55585e');for(let i=4;i<200;i+=14)R(x,i,54,7,2,'#f0e6b0');
  // 공원 (길 건너편)
  tree(x,62,-4,0);tree(x,118,-6,2);bush(x,96,28,C.p);flowers(x,86,8,30,20,3);
  D(x,[[96,20,16,3,C.wood],[98,23,2,3,C.woodS],[108,23,2,3,C.woodS]]);
  tree(x,-8,-8,1);tree(x,160,-6,0);
  // 정류장 + 도서관 (같은 쪽, 바로 옆)
  x.drawImage(building('bus',true),14,66);
  x.drawImage(building('library',true),100,70);
  bush(x,168,100);flowers(x,170,90,20,10,8);
}
function grassTile(){if(_img.gt)return _img.gt;const [c,x]=mk(48,48);grass(x,0,0,48,48,5);return _img.gt=c.toDataURL();}
function woodTile(){if(_img.wt)return _img.wt;const [c,x]=mk(32,16);R(x,0,0,32,16,C.woodS);R(x,0,0,32,1,C.wood);R(x,0,8,32,1,C.wood);R(x,0,7,32,1,C.woodD);R(x,0,15,32,1,C.woodD);R(x,10,1,1,6,C.woodD);R(x,26,9,1,6,C.woodD);R(x,4,3,3,1,'#9a6a3a');R(x,18,11,4,1,'#9a6a3a');return _img.wt=c.toDataURL();}
