// EP.2 강의 12개 결제, 완강 0개
const JS={tag:'취준생'},TAU=6.2832;
const CN=['웹 기초','자바','파이썬','로그인','DB','알고리즘','서버','배포','앱','테스트','보안','디자인'],CC=['#5cc8ff','#ff9d5c','#4fd08a','#ffd84d','#c79bff','#ff8fa8'],PICK=3;
// 강의 섬네일 한 장
function les(i,x,y,s=1,r=0,o={}){if(s<=0)return;at(x,y,s,r,()=>{rr(-122,-78,244,156,22,CC[i%6],INK,10);el(0,-20,38,38);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke();
 g.beginPath();g.moveTo(-11,-39);g.lineTo(20,-20);g.lineTo(-11,-1);g.closePath();g.fillStyle=INK;g.fill();tx(o.n||CN[i],0,49,44,INK)})}
function rays(a,b,sp){bg(a,b);g.fillStyle='rgba(255,255,255,.09)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244+sp,(i+1)*.2244+sp);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function pow(x,y,k){if(k<=0||k>=1)return;g.strokeStyle=`rgba(255,255,255,${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*120),y+Math.sin(a)*(70+k*120));g.lineTo(x+Math.cos(a)*(110+k*190),y+Math.sin(a)*(110+k*190));g.stroke()}}
// 강의 더미에 파묻힌 배포찌
const PX=[140,405,670,935];
function pile(t,st){for(let i=0;i<12;i++){const row=i>>2,a=i<7?-1:st+(i-7)*.17,k=ei(pr(t,a,.22)),b=t>a+.22?Math.exp(-(t-a-.22)*9)*Math.sin((t-a)*40)*8:0;if(t<a)continue;
 les(i,PX[i%4]+[0,18,-14][row],L(-150,[1640,1500,1362][row],k)+b,1.08,[-.08,.06,.1,-.05][i%4]*(row%2?-1:1))}}
function sA(t){rays('#ff8a5c','#d8436a',t*.05);for(let i=0;i<5;i++){const h=t-.45-i*.17;if(h>0&&h<.3)shake(t,7*Math.exp(-h*12))}
 ham(540,1530,1.12,{...JS,t,face:t<1.55?'shock':'dead',jit:Math.sin(t*50)*4,sweat:t<1.55,ear:t>1.55?14:-6,rot:Math.sin(t*7)*.02,arms:[[-270,-400],[270,-400]]});
 pile(t,.23);pill('EP.2',540,262);tx('강의 12개 결제',540,410,142,'#fff',{o:INK,w:34});
 at(540,600,t<1.5?1:1+.16*Math.exp(-(t-1.5)*7),-.025,()=>{rr(-370,-100,740,200,44,'#ffe14d',INK,14);tx('완강 0개',0,6,160,'#e0213a')})}
// 할인 마감에 또 넘어가는 밤
function sB(t){const P=2.75,dn=t>P;bg('#1f2452','#4a2f78');for(let i=0;i<30;i++){g.globalAlpha=.4+.4*Math.sin(t*3+i*2);g.fillStyle='#fff';g.fillRect((i*137)%1060,(i*271)%1500,7,7)}g.globalAlpha=1;
 if(dn)shake(t,16*Math.exp(-(t-P)*7));
 at(540,430,1,Math.sin(t*26)*.012*(t<1.2?1:.25),()=>{rr(-480,-205,960,410,44,'#fff',INK,14);rr(-480,-205,960,120,44,'#ff3b4e',INK,14);tx('할인, 오늘까지!',0,-142,84,'#fff');
  const s=Math.max(0,598-Math.floor(t*1));tx('00:0'+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),0,58,190,'#e0213a',{m:1})});
 const h=t<1.3?'shock':'happy';ham(540,1690,1,{...JS,t,face:dn?'happy':h=='happy'?'smug':h,jit:Math.sin(t*60)*4,ear:t<1.3?-12:0,arms:t<1.3?[[-200,-430],[200,-430]]:dn?[[-250,-420],[250,-420]]:[[-120,-150],[225,-470+Math.sin(t*20)*12]]});
 if(!dn)bubble(['이번엔 진짜 듣는다!'],540,975,pop(pr(t,1.3,.22)),82);
 else{at(540,840,pop(pr(t,P,.2)),-.03,()=>{rr(-440,-100,880,200,50,'#2bd07c',INK,14);tx('12번째 결제 완료',0,6,112,'#fff',{o:INK,w:20})});pow(540,840,pr(t,P,.4))}}
// 원인: 소파에서 보기만 한다
function bucket(x,y,s){at(x,y,s,0,()=>{for(const q of[[-50,-88],[0,-104],[50,-88],[-25,-76],[28,-76]]){el(q[0],q[1],32,28);g.fillStyle='#fff6d0';g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke()}
 const p=new Path2D('M-88 -74L88 -74L64 86L-64 86Z');g.fillStyle='#fff';g.fill(p);g.save();g.clip(p);g.fillStyle='#ff5d6c';for(let i=0;i<3;i++)g.fillRect(-74+i*60,-90,30,200);g.restore();g.lineWidth=11;g.stroke(p)})}
function sC(t){const O=3.75,off=t>O;bg(off?'#4b4a63':'#7a56c8',off?'#2c2a40':'#46308f');if(off)shake(t,14*Math.exp(-(t-O)*7));
 tx('왜 실력이 안 늘까?',540,262,116,'#ffe14d',{o:INK,w:28});
 at(540,408,pop(pr(t,1.3,.22)),0,()=>{rr(-500,-76,1000,152,38,'#fff',INK,12);tx(off?'그런데 혼자 만든 건 없다':'보기만 해도 공부한 느낌이 나서',0,4,off?80:70,off?'#e0213a':INK)});
 rr(130,520,820,450,34,'#1d1a2b',INK,16);
 g.save();g.beginPath();g.roundRect(156,546,768,398,18);g.clip();
 if(!off){g.fillStyle='#23604f';g.fillRect(150,540,800,420);g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<6;i++){const w=(120+(i*83)%230)*pr(t,.1+i*.5,.45);rr(200+(i%3)*28,590+i*54,Math.max(1,w),22,11,['#8ff5bb','#ffe14d','#fff'][i%3])}
  ham(765,985,.62,{t,tag:'강사',hood:'#2fa06a',face:'happy',arms:[[-240,-330+Math.sin(t*12)*46],[130,-150]]})}
 else{g.fillStyle='#fff';g.fillRect(150,540,800,420);tx('빈 화면',540,650,84,'#b9b3c6');if(t%.7<.4)rr(528,740,22,130,8,'#3f8cff')}g.restore();
 // 소파
 rr(70,1230,940,440,90,'#e2574c',INK,14);rr(20,1390,170,330,70,'#c9443c',INK,14);rr(890,1390,170,330,70,'#c9443c',INK,14);
 ham(540,1720,.9,{...JS,t,face:off?'shock':t<1.3?'ok':'eat',jit:Math.sin(t*50)*4,ear:off?-12:0,sweat:off,arms:off?[[-230,-420],[230,-420]]:[[-125,-120],[t%.5<.25?70:150,t%.5<.25?-260:-150]]});
 if(!off)bucket(415,1610,.85);else for(let i=0;i<11;i++){const q=t-O;at(430+(i-5)*95*q,1560-(620+i*37%300)*q+950*q*q,1,q*6+i,()=>{el(0,0,26,22);g.fillStyle='#fff6d0';g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke()})}
 rr(110,1000,860,120,40,'#fff',INK,12);
 if(!off){const f=eo(pr(t,1.4,2));tx('공부한 느낌',150,1063,60,INK,{a:'left'});rr(480,1032,450,58,29,'#e3dfea');if(f>.02)rr(480,1032,Math.max(58,450*f),58,29,'#2bd07c')}
 else{tx('직접 만든 것',150,1063,60,INK,{a:'left'});at(800,1063,1+.35*Math.exp(-(t-O)*5),0,()=>tx('0개',0,0,92,'#e0213a'))}}
// 해결 단계 머리표
function head(n,ls,t){const k=pop(pr(t,0,.22)),h=ls.length*104+56;at(540,220+h/2,k,0,()=>{rr(-500,-h/2,1000,h,44,'#fff',INK,14);rr(-472,-h/2+28,150,h-56,30,'#ffe14d',INK,9);tx(n,-397,5,ls.length>1?128:92,INK);ls.forEach((l,i)=>tx(l,-290,-h/2+82+i*104,88,INK,{a:'left'}))})}
function cap(s,y,k,z=70){at(540,y,k,0,()=>{g.font=F(z);const w=g.measureText(s).width+90;rr(-w/2,-66,w,132,40,INK);tx(s,0,4,z,'#ffe14d')})}
function sD(t){dots('#3d8bf0','#1f4fae');head(1,['강의 하나만 남기기'],t);
 ham(300,1700,.95,{...JS,t,face:t>2.1?'happy':'ok',lx:8,arms:t>2.1?[[-230,-400],[230,-400]]:[[-120,-150],[250,-330+Math.sin(t*22)*60]]});
 const G=i=>[150+(i%4)*260,560+(i>>2)*185];
 for(let i=0;i<12;i++){if(i==PICK)continue;const n=i>PICK?i-1:i,k=pr(t,.85+n*.085,.42),[x,y]=G(i);if(k>=1)continue;les(i,L(x,790,k),L(y,1400,k)-Math.sin(k*3.14)*170,L(1,.5,k),k*3)}
 at(790,1500,1+(t>1.2&&t<2.2?Math.sin(t*34)*.025:0),0,()=>{rr(-220,-120,440,320,22,'#d99a5b',INK,14);g.fillStyle='#b97c40';g.fillRect(-213,-113,426,52);tx('나중에',0,60,96,INK)});
 const k=eo(pr(t,1.75,.4)),[x,y]=G(PICK);pow(540,725,pr(t,2.1,.5));les(PICK,L(x,540,k),L(y,725,k),L(1,2.1,k),0,{n:'로그인'});
 cap('지금 만들고 싶은 것으로!',990,pop(pr(t,2.1,.22)),76)}
// 실제로 브라우저에서 확인한 코드
const CODE=['<input placeholder="아이디">','<input type="password">','<button>로그인</button>'];
function form(x,y,s,n,o={}){at(x,y,s,0,()=>{rr(-330,-190,660,380,34,'#f4f6fb',INK,12);
 if(n>0){rr(-270,-150,540,90,16,'#fff','#8a93a8',6);tx(o.id||'아이디',-240,-103,52,o.id?INK:'#9aa1b3',{a:'left'})}
 if(n>1){rr(-270,-40,540,90,16,'#fff','#8a93a8',6);for(let i=0;i<(o.pw||0);i++){el(-225+i*38,5,12,12);g.fillStyle=INK;g.fill()}}
 if(n>2){rr(-270,72+(o.dn?8:0),540,92,20,o.dn?'#2b6fd6':'#3f8cff',INK,8);tx('로그인',0,121+(o.dn?8:0),58,'#fff')}})}
function sE(t){dots('#ffb443','#f0743c');head(2,['한 챕터 보면 끄고','안 보고 만들기'],t);const X=1.35,q=pr(t,X,.22);
 const ty=(i)=>1.9+i*.8,done=i=>t>ty(i)+.62;
 const typing=t>1.8&&t<4.15;
 ham(540,1745,.78,{...JS,t,face:done(2)?'happy':typing?'ok':'ok',ear:0,rot:done(2)?Math.sin(t*12)*.04:0,arms:done(2)?[[-250,-420+Math.sin(t*14)*20],[250,-420-Math.sin(t*14)*20]]:typing?[[-105,-150+Math.sin(t*34)*20],[105,-150-Math.sin(t*34)*20]]:[[-120,-150],[t>1&&t<1.6?215:130,t>1&&t<1.6?-450:-150]]});
 if(t<X+.22){at(540,790,[1+q*.15,1-q*.985],0,()=>{rr(-440,-250,880,500,34,'#1d1a2b',INK,14);if(q<=0){g.fillStyle='#23604f';g.fillRect(-412,-222,824,400);tx('1장. 로그인 화면',0,-120,84,'#fff');el(0,30,82,82);g.fillStyle='#fff';g.fill();const p=new Path2D('M-24 -12L46 30L-24 72Z');g.fillStyle=INK;g.fill(p);rr(-400,196,800,28,14,'#55506b');rr(-400,196,Math.max(28,800*pr(t,.1,1.1)),28,14,'#ff5d6c')}else{g.fillStyle='#fff';g.fillRect(-412,-222,824,444)}})}
 else{const k=pop(pr(t,X+.22,.22));at(540,665,k,0,()=>{rr(-490,-155,980,310,34,'#1d1a2b',INK,14);CODE.forEach((s,i)=>{const n=Math.ceil(pr(t,ty(i),.6)*s.length);tx(s.slice(0,n),-450,-90+i*92,58,['#8ff5bb','#9fd8ff','#ffe14d'][i],{m:1,a:'left'})})});
  const m=done(2)?3:done(1)?2:done(0)?1:0;form(540,1025,k,m)}
 rr(330,1610,420,170,24,'#d5d9e6',INK,12);rr(290,1770,500,30,14,'#b9bfd1',INK,10)}
function sF(t){dots('#17a5a0','#0d5f74');head(3,['막힌 곳만 다시 보기'],t);
 const c1=t>.7&&t<.86||t>1.02&&t<1.18;form(540,650,1,3,{id:'baepojji',pw:6,dn:c1});
 const s2=t>2.5;if(!s2){for(const d of[-1,1])at(540+d*425,650+Math.sin(t*9+d)*14,pop(pr(t,1.25,.2)),d*.2,()=>tx('?',0,0,190,'#ffe14d',{o:INK,w:28}));cap('버튼이 왜 안 되지?',950,pop(pr(t,1.25,.22)),80)}
 else{const k=pop(pr(t,2.5,.22));at(540,1010,k,0,()=>{rr(-490,-130,980,260,38,'#fff',INK,14);tx('버튼 연결 부분만 다시 보기',0,-62,74,INK);rr(-440,20,880,56,28,'#d8d4e2');rr(120,8,200,80,24,'#ff5d6c',INK,9);const x=L(-440,120,eo(pr(t,2.75,.4)))+Math.max(0,t-3.15)*110;el(Math.min(320,x),48,34,34);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()})}
 ham(540,1740,.88,{...JS,t,face:s2?(t>3.6?'happy':'ok'):t<1.25?'happy':'panic',sweat:!s2&&t>1.25,rot:s2||t<1.25?0:Math.sin(t*20)*.03,arms:s2?[[-120,-150],[205,-370]]:t<1.25?[[-120,-150],[215,c1?-470:-430]]:[[-215,-450],[215,-450]]});
 if(s2)at(540+205*.88,1740-370*.88,1,.35,()=>{rr(-15,-20,30,150,12,'#8a5a3c',INK,9);el(0,-90,88,88);g.fillStyle='rgba(190,235,255,.55)';g.fill();g.strokeStyle=INK;g.lineWidth=34;g.stroke();g.strokeStyle='#ffd84d';g.lineWidth=16;g.stroke()})}
// 전과 후 + 저장용 정리
function sG(t){const Q=2.35,Z=5.35;bg('#ffe9b8','#ffc9a3');
 if(t<Z)tx('이렇게 달라져요',540,268,112,INK);else at(540,268,pop(pr(t,Z,.22)),-.015,()=>{rr(-480,-78,960,156,44,'#ffe14d',INK,14);tx('오늘은 딱 한 챕터만!',0,5,102,'#e0213a')});
 at(285,650,pop(pr(t,.05,.22)),0,()=>{rr(-245,-280,490,560,40,'#cfc8d2',INK,13);rr(-215,-252,130,72,36,'#e0213a');tx('전',-150,-215,54,'#fff');
  for(let i=0;i<12;i++)les(i,-150+(i%4)*100,-120+(i>>2)*72,.42,[-.1,.08,-.05][i%3]);g.fillStyle='rgba(150,140,155,.4)';g.fillRect(-225,-170,450,240);tx('강의 12개',0,125,82,INK);tx('수강률 0%',0,215,82,'#c01a33')});
 const k=pop(pr(t,Q,.25));if(k>0){at(795,650,k,0,()=>{rr(-245,-280,490,560,40,'#fff',INK,13);rr(-215,-252,130,72,36,'#23a865');tx('후',-150,-215,54,'#fff');form(0,-45,.56,3,{id:'baepojji',pw:6});tx('강의 1개',0,125,82,INK);tx('직접 만든 화면 1개',0,215,58,'#1c7d50')});pow(795,650,pr(t,Q,.4))}
 else at(795,650,1,0,()=>{g.setLineDash([26,22]);rr(-235,-270,470,540,40,null,'#b98a6a',9);g.setLineDash([]);tx('?',0,0,200,'#b98a6a')});
 const c=pop(pr(t,3.2,.25));at(540,1110,c,0,()=>{rr(-490,-150,980,300,38,'#fff',INK,13);[['1','강의 하나만 남긴다'],['2','한 챕터 보고, 끄고, 만든다'],['3','막힌 곳만 다시 본다']].forEach((r,i)=>{el(-425,-92+i*92,36,36);g.fillStyle=['#5cc8ff','#ffb443','#2fc4bd'][i];g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke();tx(r[0],-425,-88+i*92,50,INK);tx(r[1],-365,-89+i*92,70,INK,{a:'left'})})});
 const e=t>Z;ham(540,1770-(e?Math.abs(Math.sin(t*8))*22:0),.76,{...JS,t,face:t>Q?'happy':'dead',ear:t>Q?0:12,arms:e?[[-250,-400+Math.sin(t*14)*20],[250,-400-Math.sin(t*14)*20]]:t>Q?[[-120,-150],[225,-440+Math.sin(t*10)*14]]:[[-225,-430],[120,-150]]})}
// 예고: EP.3 "요즘 뭐 해?"에 얼어붙는다
function sH(t){const Y=1.55;rays(t>Y?'#8fd4f5':'#ff9fb0',t>Y?'#3f7fc4':'#e2607f',0);if(t>Y)shake(t,18*Math.exp(-(t-Y)*8));
 pill('다음 EP.3',540,300,76);bubble(['요즘 뭐 해?'],540,680,pop(pr(t,.8,.2)),146,-120);
 ham(540,1610,1.1,{...JS,t:t>Y?0:t,face:t>Y?'shock':'ok',jit:0,hood:t>Y?'#5f93dd':'#3f6fd8',arms:[[-120,-150],[t>Y?200:130,t>Y?-400:-150]]});
 const k=pop(pr(t,Y,.16));if(k>0)at(540,1270,k,0,()=>{rr(-370,-395,740,790,60,'rgba(170,230,255,.42)',INK,14);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=22;g.lineCap='round';for(const q of[[-300,-250,-210,-340],[-300,-140,-120,-320],[200,330,310,220]]){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#ff8a5c','#d8436a',.1);
 ham(540,1500,1.12,{...JS,t:.3,face:'dead',ear:12,arms:[[-270,-400],[270,-400]]});g.translate(0,-30);pile(9,0);g.translate(0,30);
 pill('EP.2',540,330,72);tx('강의 12개 결제',540,490,142,'#fff',{o:INK,w:36});at(540,680,1,-.025,()=>{rr(-380,-103,760,206,44,'#ffe14d',INK,14);tx('완강 0개',0,6,164,'#e0213a')});g.restore()}
S.length=0;S.push([sA,2.9],[sB,3.7],[sC,6.2],[sD,3.5],[sE,5.1],[sF,4.6],[sG,7.2],[sH,2.7]);
