// EP.10 "이 기술 왜 쓰셨어요?" "...유명해서요" -> 고른 이유가 빈 상자: 필요했던 것, 비교한 것, 고른 이유와 아쉬운 점
const JS={tag:'취준생'},TAU=6.2832,A3=['#ff8f7a','#5cc8ff','#ffc93c'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(90+k*150),y+Math.sin(a)*(90+k*150));g.lineTo(x+Math.cos(a)*(130+k*230),y+Math.sin(a)*(130+k*230));g.stroke()}}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,900);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);let z=92;for(g.font=F(z);g.measureText(s).width>760;g.font=F(z))z--;tx(s,-312,5,z,INK,{a:'left'})})}
const mark=(x,y,s,ok)=>{if(s>0)at(x,y,s,0,()=>{g.lineCap=g.lineJoin='round';for(const[w,c]of[[34,INK],[17,ok?'#2fd07f':'#ff4a5e']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();if(ok){g.moveTo(-32,2);g.lineTo(-8,26);g.lineTo(34,-26)}else{g.moveTo(-28,-28);g.lineTo(28,28);g.moveTo(28,-28);g.lineTo(-28,28)}g.stroke()}})};
function granny(x,y,s,o={}){at(x,y,s,o.rot||0,()=>{el(0,-628,78,62);g.fillStyle='#e9e6f0';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke();g.beginPath();g.moveTo(-104,-650);g.lineTo(104,-606);g.strokeStyle=INK;g.lineWidth=22;g.stroke();g.strokeStyle='#4fd08a';g.lineWidth=9;g.stroke()});
 ham(x,y,s,{tag:'할머니',hood:'#a46bc9',...o});
 at(x,y,s,o.rot||0,()=>{const p=new Path2D('M-172 -520Q-150 -604 0 -604Q150 -604 172 -520Q90 -575 0 -540Q-90 -575 -172 -520Z');g.fillStyle='#e9e6f0';g.fill(p);g.strokeStyle=INK;g.lineWidth=11;g.lineJoin='round';g.stroke(p);
  for(const d of[-1,1]){el(d*98,-425,64,62);g.fillStyle='rgba(255,255,255,.25)';g.fill();g.strokeStyle='#c2486a';g.lineWidth=12;g.stroke()}g.beginPath();g.moveTo(-35,-430);g.quadraticCurveTo(0,-448,35,-430);g.stroke()})}
function boss(x,y,s,o={}){ham(x,y,s,{tag:'면접관',hood:'#4a4f68',...o});at(x,y,s,o.rot||0,()=>{g.strokeStyle=INK;g.lineWidth=13;for(const d of[-1,1])rr(d*98-62,-478,124,100,22,'rgba(255,255,255,.25)',INK,13);g.beginPath();g.moveTo(-37,-432);g.lineTo(37,-432);g.stroke()})}
// 면접관 뒷모습: 화면 앞쪽의 어두운 머리
function back(x,y,s,r,c){at(x,y,s,r,()=>{g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=16;for(const d of[-1,1]){el(d*160,-250,62,66);g.stroke();g.fill()}el(0,-90,250,205);g.stroke();g.fill();g.beginPath();g.moveTo(-300,420);g.quadraticCurveTo(-300,70,0,70);g.quadraticCurveTo(300,70,300,420);g.closePath();g.stroke();g.fill()})}
// 면접장: 벽, 창, 의자
function hall(a,b,f){bg(a,b);for(let i=0;i<5;i++){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(i*240-30,0,120,1500)}floor(1500,f)}
function chair(x,y,s){at(x,y,s,0,()=>{rr(-250,-470,500,420,60,'#c9566a',INK,16);for(const d of[-1,1])rr(d*215-22,-90,44,190,12,'#7a3348',INK,13)})}
// 포트폴리오 종이: 약 체크 앱, 사용 기술 SQLite
function folio(x,y,k,r,c){if(k>0)at(x,y,k,r,()=>{rr(-400,-125,800,250,30,'#fff',INK,14);rr(-365,-85,130,170,24,'#d9f7e4',INK,9);g.lineCap=g.lineJoin='round';g.strokeStyle='#1fa863';g.lineWidth=24;g.beginPath();g.moveTo(-335,0);g.lineTo(-308,30);g.lineTo(-264,-32);g.stroke();
 tx('약 체크 앱',-195,-48,74,INK,{a:'left'});tx('기술: SQLite',-195,50,74,'#2f62d0',{a:'left'});if(c>0){g.beginPath();g.ellipse(82,50,130,54,-.03,-2,-2+c*6.6);g.strokeStyle='#e0213a';g.lineWidth=13;g.stroke()}})}
// 공감 1
function sA(t){const P=1.55,e=t>P;hall('#2f8f9c','#155468','#0e3a4a');if(e)shake(t,12*Math.exp(-(t-P)*7));
 pill('EP.10',540,250);tx('이 기술 왜 쓰셨어요?',540,392,116,'#fff',{o:INK,w:32});
 folio(540,825,pop(pr(t,-.05,.2)),.015,eo(pr(t,.35,.4)));
 chair(540,1560,.95);ham(540,1590,.88,{...JS,t,face:e?'panic':t<.55?'ok':'shock',jit:Math.sin(t*50)*5,sweat:t>.55,ear:e?12:0,rot:e?Math.sin(t*18)*.03:0,arms:e?[[-215,-430],[215,-430]]:t<.55?[[-140,-60],[140,-60]]:[[-70,-250],[70,-250]]});
 back(120,1700,.95,Math.sin(t*2)*.02+.04,'#10222f');back(960,1700,.95,-Math.sin(t*2.3)*.02-.04,'#132838');
 tag('...유명해서요',540,570,132,pop(pr(t,P,.18)))}
// 공감 2: 비교를 묻자 세상이 회색으로 굳는다
function sB(t){const Z=1.45,e=t>Z;hall('#f7b267','#e0675f','#8f3448');
 ham(540,1640,1.18,{...JS,t:e?0:t,face:'shock',jit:e?0:Math.sin(t*50)*5,ear:e?0:-10,sweat:!e,arms:e?[[-215,-430],[120,-150]]:[[-215,-430-Math.sin(t*20)*20],[215,-430+Math.sin(t*20)*20]]});
 if(e){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=cl((t-Z)/.15);g.fillStyle='#808080';g.fillRect(-100,-100,W+200,H+200);g.restore();
  g.strokeStyle='#4b4458';g.lineWidth=9;g.lineCap=g.lineJoin='round';const c=eo(pr(t,Z+.1,.25)),cr=(p)=>{g.beginPath();p.slice(0,1+Math.ceil(c*(p.length-1))).forEach(q=>g.lineTo(...q));g.stroke()};cr([[655,905],[625,955],[668,990],[640,1045]]);cr([[400,1395],[440,1430],[425,1480],[470,1520]]);
  const k=(t-Z-.1)/1.3,x=L(-160,1240,k),y=1560-Math.abs(Math.sin(k*9))*110;at(x,y,1,k*14,()=>{for(const[w,q]of[[20,INK],[9,'#c9a06a']]){g.strokeStyle=q;g.lineWidth=w;for(let i=0;i<6;i++){g.beginPath();g.ellipse(0,0,96,96-i*14,i*.62,0,TAU);g.stroke()}}});
  for(let i=0;i<3;i++){const k=pop(pr(t,Z+.2+i*.22,.18));if(k>0){el(400+i*140,690,38*k,38*k);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.stroke()}}}
 at(540,400,pop(pr(t,.02,.2)),-.015,()=>{rr(-430,-125,860,215,70,'#2b3350',INK,14);g.beginPath();g.moveTo(-250,86);g.lineTo(-330,165);g.lineTo(-170,86);g.closePath();g.fillStyle='#2b3350';g.fill();tx('비교해 본 건요?',0,-14,116,'#fff')})}
// 원인: 상자를 열었더니 고른 이유가 비어 있다
function sC(t){const P=1.25,e=t>P;dots('#b0508f','#5a2168');floor(1690,'#3d1549');tx('왜 말문이 막혔지?',540,262,122,'#ffe14d',{o:INK,w:30});
 tag('고른 이유를 적어둔 적이 없어서',540,428,68,pop(pr(t,1.75,.22)),{b:'#fff',c:INK,r:0});if(e)shake(t,10*Math.exp(-(t-P)*7));
 const w=e?0:Math.sin(t*26)*.02,k=pop(pr(t,P+.08,.25)),up=eo(pr(t,P,.4));
 if(k>0)at(540,L(1000,690,up)+Math.sin(t*3)*8,k,Math.sin(t*2)*.02,()=>{rr(-370,-130,740,260,30,'#fffdf0',INK,14);tx('고른 이유',0,-62,84,INK);g.setLineDash([26,20]);g.strokeStyle='#e0213a';g.lineWidth=9;g.beginPath();g.roundRect(-320,0,640,96,18);g.stroke();g.setLineDash([]);if(t>P+.6)tx('빈칸',0,50,72,'#e0213a')});
 // 나방
 if(e){const a=t-P,x=540+Math.sin(a*2.6)*330+60,y=905-Math.sin(a*4.1)*50,f=Math.abs(Math.sin(t*22));at(x,y,1,Math.sin(a*5)*.3,()=>{g.strokeStyle=INK;g.lineWidth=9;for(const d of[-1,1]){el(d*(12+30*f),-8,12+30*f,32,d*.5);g.fillStyle='#d8c6a8';g.fill();g.stroke()}el(0,0,10,30);g.fillStyle='#8a6b4a';g.fill();g.stroke()})}
 at(540,1130,1,w,()=>{if(e){rr(-235,-155,470,70,10,'#2a1033',INK,14)}rr(-250,-110,500,250,22,'#ff6b6b',INK,15);g.fillStyle='#ffe14d';g.fillRect(-32,-103,64,236);rr(-205,-52,410,130,24,'#fff',INK,10);tx('유명한 기술',0,16,78,INK)});
 const q=pr(t,P,.9);if(q<1)at(540+q*620,980-Math.sin(q*3)*520,1,w+q*4,()=>{rr(-275,-48,550,92,20,'#ff8f8f',INK,15);g.fillStyle='#ffe14d';g.fillRect(-32,-41,64,78);for(const d of[-1,1]){el(d*52,-78,56,32,d*.4);g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}});
 const late=t>3;ham(540,1810,.84,{...JS,t,face:e?late?'dead':'shock':'happy',jit:Math.sin(t*40)*3,ear:late?14:0,rot:w*1.5+(late?.03:0),arms:[[-225,-640],[225,-640]]})}
function memo(s,y,k,c,z=78){if(k>0)at(540,y,k,-.01,()=>{rr(-480,-82,960,164,30,'#fff',INK,14);rr(-480,-82,44,164,[30,0,0,30],c,INK,10);let q=z;for(g.font=F(q);g.measureText(s).width>850;g.font=F(q))q--;tx(s,22,5,q,INK)})}
// 해결 1: 인터넷이 안 되는 할머니 댁
function sD(t){const X=1.5,Q=2.75,q=t>Q;bg('#ffd98a','#ff9f6b');el(850,560,95,95);g.fillStyle='#fff2bf';g.fill();
 for(const[x,y,r,c]of[[180,1420,430,'#d97b52'],[880,1450,500,'#c96a4c'],[520,1560,470,'#b85a45']]){el(x,y,r,r*.8);g.fillStyle=c;g.fill()}floor(1610,'#7f3b35');
 head(1,'필요했던 것',t);
 const on=t<X?1:0;at(540,840,pop(pr(t,.1,.2)),0,()=>{g.lineCap='round';for(let i=0;i<3;i++){const l=on&&(t*5%4)>i;for(const[w,c]of[[62,INK],[36,l?'#5fd0ff':'#e9e2da']]){g.beginPath();g.arc(0,70,78+i*72,-2.3,-.84);g.lineWidth=w;g.strokeStyle=c;g.stroke()}}el(0,70,32,32);g.fillStyle=on?'#5fd0ff':'#e9e2da';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();
  const k=eo(pr(t,X,.18));if(k>0){g.beginPath();g.moveTo(-185,-160);g.lineTo(-185+370*k,-160+270*k);g.lineWidth=58;g.strokeStyle=INK;g.stroke();g.lineWidth=32;g.strokeStyle='#ff4a5e';g.stroke()}});
 ham(290,1790,.76,{...JS,t,face:q?'happy':'ok',lx:12,rot:q?Math.sin(t*9)*.04:0,arms:q?[[-240,-430],[200,-440]]:t<X?[[-120,-150],[120,-150]]:[[-60,-250],[150,-330+Math.sin(t*26)*14]]});
 if(!q&&t>X)at(290+150*.76,1790-330*.76,1,.5,()=>{rr(-13,-115,26,100,8,'#ffe14d',INK,8)});
 granny(785,1790,.8,{t,face:q?'happy':'ok',lx:-10,rot:t<Q?Math.sin(t*5)*.04:0,ear:0,arms:[[-120,-150],q?[225,-420]:[190,-560+Math.sin(t*7)*20]],phone:'#d9f7e4'});
 if(!q)bubble(['여긴 인터넷이 안 돼'],560,1175,pop(pr(t,X+.05,.2)),88,190);
 memo('인터넷 없이도 써야 한다',505,pop(pr(t,Q,.2)),A3[0],80);if(q)pow(540,505,pr(t,Q,.4))}
// 해결 2: 내 폰 속 수첩과 멀리 있는 도서관
function book(x,y,s,op){at(x,y,s,0,()=>{if(op>.5){for(const d of[-1,1]){g.beginPath();g.moveTo(0,-80);g.quadraticCurveTo(d*90,-115,d*175,-80);g.lineTo(d*175,90);g.quadraticCurveTo(d*90,55,0,95);g.closePath();g.fillStyle='#fffdf0';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.lineJoin='round';g.stroke();for(let i=0;i<3;i++){g.beginPath();g.moveTo(d*35,-45+i*40);g.lineTo(d*140,-56+i*40);g.strokeStyle='#a9c4e8';g.lineWidth=9;g.stroke()}}}
 else{rr(-90,-115,180,230,20,'#4fd08a',INK,13);rr(-90,-115,38,230,12,'#2a9d63',INK,10);rr(-30,-70,96,60,10,'#fff',INK,8);for(let i=0;i<5;i++)rr(-104,-90+i*42,34,14,7,'#e9edf6',INK,6)}})}
function library(x,y,s,off){at(x,y,s,0,()=>{g.lineJoin='round';g.beginPath();g.moveTo(-180,-55);g.lineTo(0,-140);g.lineTo(180,-55);g.closePath();g.fillStyle=off?'#a8a3b8':'#ffb05c';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();rr(-160,-50,320,150,0,off?'#c9c5d6':'#fff0d0',INK,13);for(let i=0;i<4;i++)rr(-138+i*82,-40,30,128,6,off?'#a8a3b8':'#ffd08a',INK,8);rr(-190,92,380,30,8,off?'#a8a3b8':'#ffb05c',INK,11)})}
function sE(t){const M=2.95,Q=5.15,q=t>Q;dots(q?'#3f4a86':'#4d9be8',q?'#20264f':'#2b55b5');head(2,'비교한 것',t);if(q)shake(t,9*Math.exp(-(t-Q)*7));floor(1690,q?'#151a3a':'#1c3a86');
 [[285,1.0,'SQLite','내 폰 속 수첩'],[795,M,'MySQL','멀리 있는 도서관']].forEach((c,i)=>{const k=pop(pr(t,c[1],.22)),off=q&&i;if(k>0)at(c[0],715,k,0,()=>{rr(-240,-305,480,610,40,off?'#d6d3e0':'#fff',INK,14);tx(c[2],0,-232,96,i?(off?'#77718a':'#d9701f'):'#1c8f57');
   if(!i){rr(-110,-170,220,320,34,'#33304a',INK,10);rr(-92,-140,184,262,14,'#d9f7e4');book(0,-8,q?.82:.72,q?1:0)}
   else{library(0,-10,.98,off)}
   let z=66;for(g.font=F(z);g.measureText(c[3]).width>430;g.font=F(z))z--;tx(c[3],0,232,z,INK)})});
 if(t>M+.25){// 도서관까지 가는 인터넷 길
  const y=1085;g.lineCap='round';for(const[w,c]of[[46,INK],[24,q?'#77718a':'#ffe14d']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(300,y);if(q){g.lineTo(430,y);g.moveTo(650,y)}g.lineTo(790,y);g.stroke()}if(!q)for(let i=0;i<3;i++){const x=300+((t*260+i*165)%490);el(x,y,20,20);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=8;g.stroke()}
  if(q)mark(540,y,1.15*pop(pr(t,Q,.15)),0);else{pill('인터넷 길',540,y-2,58)}}
 mark(462,585,1.3*pop(pr(t,Q+.75,.18)),1);mark(978,602,1.3*pop(pr(t,Q+.35,.18)),0);
 tag(q?'인터넷이 끊기면 수첩만!':'',540,1218,92,pop(pr(t,Q+.05,.2)),{r:0});
 const l=t<M;ham(540,1830,.78,{...JS,t,face:q?(t<Q+.75?'shock':'happy'):t<1?'ok':'happy',jit:4,lx:l?-14:14,rot:q?0:t<1?0:l?-.06:.06,arms:q?(t<Q+.75?[[-215,-430],[215,-430]]:[[-250,-470],[120,-150]]):t<1?[[-70,-250],[120,-150]]:l?[[-245,-470+Math.sin(t*8)*14],[120,-150]]:[[-120,-150],[245,-470+Math.sin(t*8)*14]]})}
// 해결 3: 머리 위 널빤지. 좋은 점만 있으면 기울고, 아쉬운 점까지 올리면 균형이 맞는다
function sF(t){const A=.85,B=2.6,e=t>B;dots('#7ccf5f','#1f8a5c');head(3,'고른 이유와 아쉬운 점',t);floor(1690,'#0f5a42');
 const r=e?-.13*Math.exp(-(t-B)*5)*Math.cos((t-B)*11):-.13*eo(pr(t,A,.3))+(t>A?Math.sin(t*9)*.018:0);
 at(540,1180,1,r,()=>{rr(-510,-22,1020,48,20,'#c98a4f',INK,14);
  [[-262,A,'고른 이유','폰에 바로 저장','#23a865'],[262,B,'아쉬운 점','여럿이 보기 어려움','#e2702a']].forEach(c=>{const k=pr(t,c[1]-.25,.25);if(k>0)at(c[0],L(-900,-178,ei(k)),1,0,()=>{rr(-238,-150,476,300,34,'#fff',INK,14);rr(-238,-150,476,128,[34,34,0,0],c[4],INK,14);tx(c[2],0,-83,86,'#fff');let z=66;for(g.font=F(z);g.measureText(c[3]).width>436;g.font=F(z))z--;tx(c[3],0,66,z,INK)})})});
 tag('둘 다 말해야 균형!',540,610,104,pop(pr(t,B+.75,.2)));
 const d=t>B+.75,p=t>A&&!e;ham(540,1785,.9,{...JS,t,face:p?'panic':t<A?'ok':'happy',sweat:p,rot:r*.6,ear:0,arms:p?[[-245,-590],[225,-640]]:d?[[-250,-420+Math.sin(t*14)*20],[250,-420-Math.sin(t*14)*20]]:[[-235,-630],[235,-630]]})}
// 전과 후: 그대로 베껴 쓰는 한 문장
const AN=[['인터넷 없이도 써야 해서,','필요'],['MySQL과 비교해 SQLite를 골랐고,','비교'],['여럿이 보기 어려운 건 아쉽습니다.','아쉬움']],AT=[1.65,3.1,6.65];
function sG(t){const Z=8.8,Q=1.4,e=t>Z,sp=t>Q&&t<8.7;bg('#fdf0d2','#f3b9a6');floor(1640,'#b8645c');
 at(540,315,pop(pr(t,0,.2)),0,()=>{rr(-495,-100,990,200,38,'#ffe3e0',INK,13);rr(-465,-55,112,110,36,'#e0213a',INK,9);tx('전',-409,5,72,'#fff');tx('...유명해서요',60,5,100,'#8a5c62');const c=eo(pr(t,1.1,.3));if(c>0){g.beginPath();g.moveTo(-230,8);g.lineTo(-230+580*c,8);g.strokeStyle='#e0213a';g.lineWidth=14;g.lineCap='round';g.stroke()}});
 at(540,740,pop(pr(t,Q,.22)),0,()=>{rr(-495,-280,990,560,40,'#fff',INK,14);rr(-465,-252,112,104,36,'#23a865',INK,9);tx('후',-409,-196,72,'#fff');tx('이 기술을 고른 이유는요',-325,-196,66,'#7d7792',{a:'left'});
  AN.forEach((r,i)=>{const y=-62+i*122,on=eo(pr(t,AT[i],.4));let z=70;for(g.font=F(z);g.measureText(r[0]).width>920;g.font=F(z))z--;const w=g.measureText(r[0]).width;g.globalAlpha=.55;g.fillStyle=A3[i];g.fillRect(-464,y+6,(w+10)*on,36);g.globalAlpha=1;tx(r[0],-459,y,z,t>AT[i]?INK:'#c9c4d4',{a:'left'})})});
 const nod=e||t>5?Math.sin(t*8)*.05:0;boss(165,1800,.56,{t,face:t>5?'happy':'ok',lx:12,rot:nod,arms:[[-120,-150],[120,-150]]});boss(915,1800,.56,{t:t+.7,face:t>6.9?'happy':'ok',lx:-12,rot:t>6.9?-nod:0,arms:[[-120,-150],[120,-150]]});
 const st=!sp?3:t<AT[1]?0:t<4.9?1:t<AT[2]?0:2,b=t<Q;ham(540,1810-(e?Math.abs(Math.sin(t*8))*20:0),.78,{...JS,t,face:b?'dead':st==0?'ok':'happy',ear:b?14:0,rot:st==1?Math.sin(t*6)*.05:0,arms:b?[[-140,-60],[140,-60]]:[[[-120,-150],[190,-450+Math.sin(t*10)*14]],[[-235,-400-Math.sin(t*7)*20],[235,-400+Math.sin(t*7)*20]],[[-70,-250],[200,-330+Math.sin(t*10)*14]],[[-250,-420+Math.sin(t*14)*22],[250,-420-Math.sin(t*14)*22]]][st]});
 tag('오늘은 기술 하나만 적기!',540,1150,88,pop(pr(t,Z,.2)))}
// 예고: EP.11 새해 첫날 잔소리 번역기
function sH(t){const X=1.5,e=t>X;bg('#ff6f61','#b8234a');el(540,1010,470,470);g.fillStyle='rgba(255,225,77,.25)';g.fill();floor(1660,'#7d1535');pill('다음 EP.11',540,270,76);tx('새해 첫날',540,410,112,'#fff',{o:INK,w:30});tag('잔소리 번역기',540,565,124,pop(pr(t,.35,.2)));
 at(540,950,pop(pr(t,.15,.2))*(t>X&&t<X+.25?1.05:1),0,()=>{rr(-10,-265,20,70,6,'#cfd6e4',INK,9);el(0,-262,26,26);g.fillStyle=e?'#2fd07f':'#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();rr(-400,-200,800,400,56,'#5cc8ff',INK,15);rr(-355,-155,710,250,30,e?'#d9f7e4':'#1d1a2b',INK,11);tx(e?'네가 걱정돼':'취업은?',0,-28,e?126:140,e?'#138a50':'#ff9aa5');for(let i=0;i<3;i++){el(-90+i*90,146,24,24);g.fillStyle=['#ff4a5e','#ffe14d','#2fd07f'][i];g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke()}});
 ham(540,1790,.94,{...JS,t,face:e?'happy':'shock',jit:Math.sin(t*46)*4,sweat:!e,rot:e?Math.sin(t*8)*.04:0,arms:e?[[-225,-430],[225,-430]]:[[-70,-250],[70,-250]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();hall('#2f8f9c','#155468','#0e3a4a');g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 pill('EP.10',540,310,80);tx('이 기술 왜 쓰셨어요?',540,470,118,'#fff',{o:INK,w:36});tag('...유명해서요',540,670,150,1);
 chair(540,1560,1.15);ham(540,1600,1.15,{...JS,t:.3,face:'panic',sweat:1,ear:10,arms:[[-215,-430],[215,-430]]});back(90,1760,1,.05,'#10222f');back(990,1760,1,-.05,'#132838');g.restore()}
S.length=0;S.push([sA,3.1],[sB,2.9],[sC,4.1],[sD,4.7],[sE,7.4],[sF,4.6],[sG,10.1],[sH,2.8]);
