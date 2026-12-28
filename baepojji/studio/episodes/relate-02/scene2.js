// EP.3 "요즘 뭐 해?" 한마디에 얼음 -> 대답 한 줄을 볼주머니에 미리 넣어두기
const JS={tag:'취준생'},TAU=6.2832,A3=['#5cc8ff','#ffb443','#2fc4bd'];
const LN=['지원하면서 준비하고 있어요.','되면 먼저 말씀드릴게요!','요즘 어떻게 지내세요?'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
// 삼촌 햄스터: 안경과 갈색 옷
function uncle(x,y,s,o={}){ham(x,y,s,{tag:'삼촌',hood:'#8a6a4f',...o});at(x,y,s,o.rot||0,()=>{g.strokeStyle=INK;g.lineWidth=11;for(const d of[-1,1]){el(d*98,-425,62,60);g.fillStyle='rgba(255,255,255,.28)';g.fill();g.stroke()}g.beginPath();g.moveTo(-37,-430);g.quadraticCurveTo(0,-448,37,-430);g.stroke()})}
function tang(x,y,s=1,r=0){at(x,y,s,r,()=>{el(0,0,50,44);g.fillStyle='#ff9a2e';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke();el(-16,-14,13,8,-.5);g.fillStyle='rgba(255,255,255,.55)';g.fill();el(10,-46,20,9,-.4);g.fillStyle='#43b05c';g.fill();g.lineWidth=6;g.stroke()})}
function peel(x,y,r){at(x,y,1,r,()=>{const p=new Path2D('M-44 4Q-30 -26 -8 -8Q4 -36 18 -8Q40 -22 44 6Q0 34 -44 4Z');g.fillStyle='#ffb35c';g.fill(p);g.strokeStyle=INK;g.lineWidth=7;g.stroke(p)})}
function table(y){g.fillStyle='#a8623c';g.fillRect(-100,y,W+200,900);g.fillStyle='#c98050';g.fillRect(-100,y,W+200,56);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function ice(x,y,w,h,k){if(k<=0)return;at(x,y,k,0,()=>{rr(-w/2,-h,w,h,54,'rgba(170,230,255,.33)',INK,14);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=20;g.lineCap='round';for(const q of[[-.4,-.82,-.24,-.94],[-.4,-.66,-.1,-.92],[.24,-.08,.4,-.22]]){g.beginPath();g.moveTo(q[0]*w,q[1]*h);g.lineTo(q[2]*w,q[3]*h);g.stroke()}
 for(const q of[-.34,-.05,.28]){g.beginPath();g.moveTo(q*w-28,-h);g.lineTo(q*w,-h-62);g.lineTo(q*w+28,-h);g.closePath();g.fillStyle='#e6f8ff';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke()}})}
function snow(t,n=34){g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){el((i*197+Math.sin(t*2+i)*40)%1080,((i*311)%1900+t*260)%1900,6+i%5,6+i%5);g.fill()}}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130),y+Math.sin(a)*(70+k*130));g.lineTo(x+Math.cos(a)*(110+k*210),y+Math.sin(a)*(110+k*210));g.stroke()}}
// 공감 1: 모임 자리에서 얼어붙기
function sA(t){const Z=.85,f=t>Z;bg(f?'#a9dcf2':'#ffd08a',f?'#5b9fd0':'#ff9c78');if(f)shake(t,20*Math.exp(-(t-Z)*8));
 if(!f){g.beginPath();g.moveTo(-10,690);g.quadraticCurveTo(540,900,1090,690);g.strokeStyle=INK;g.lineWidth=9;g.stroke();[...'연말모임'].forEach((q,i)=>at(255+i*190,[782,802,802,782][i],1,[.12,.04,-.04,-.12][i]+Math.sin(t*4+i)*.03,()=>{rr(-68,-25,136,140,20,['#ff5d6c','#3f8cff','#ffb443','#2bb673'][i],INK,10);tx(q,0,49,92,'#fff')}))}
 uncle(250,1560,.86,{t,face:f?'ok':'happy',arms:[[-120,-150],[190,f?-150:-330+Math.sin(t*18)*16]]});
 ham(755,1560,.94,{...JS,t:f?0:t,face:f?'shock':'eat',jit:0,hood:f?'#6fa2e6':'#3f6fd8',arms:f?[[-120,-250],[120,-250]]:[[-90,-250],[80,-262]]});
 if(!f)tang(755,1310,.8);ice(755,1580,540,680,pop(pr(t,Z,.16)));if(f)snow(t);
 table(1500);[[420,1476],[510,1482],[466,1408]].forEach(q=>tang(q[0],q[1],1));
 pill('EP.3',540,250);bubble(['요즘 뭐 해?'],540,585,1+.06*Math.exp(-t*9),160,-230);
 tag('한마디에 얼음',540,775,112,pop(pr(t,Z+.08,.2)),{c:'#1f6fd0'})}
// 공감 2: 정적과 귤껍질
function sB(t){bg('#2c2f63','#574083');const q=g.createRadialGradient(540,1200,80,540,1200,720);q.addColorStop(0,'rgba(255,240,190,.6)');q.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=q;g.fillRect(0,400,W,1500);
 const n=Math.min(3,1+Math.floor(t/.75)),u=t%.75;at(540,330,1+(t<2.25?.14*Math.exp(-u*9):0),0,()=>tx('정적 '+n+'초째',0,0,160,'#fff',{o:INK,w:34}));
 const e=eo(pr(t,.3,.5));uncle(L(-330,30,e),1640,.92,{t,face:'ok',rot:.12,lx:8});ham(L(1410,1050,e),1640,.92,{t,face:'ok',rot:-.12,lx:-6,tag:'이모',hood:'#c45f92'});
 const nm=Math.sin(t*26);ham(540,1590,1.02,{...JS,t,face:t<1.05?'shock':'eat',jit:Math.sin(t*9)*18,sweat:1,ear:-6,arms:[[-95+nm*8,-265],[95-nm*8,-265]]});if(t>1.05)tang(540,1322,.7);
 bubble(['어... 그냥...'],540,790,pop(pr(t,.1,.2)),124);
 table(1530);const P=Math.floor(pr(t,.35,2.1)*13);for(let i=0;i<P;i++)peel(150+(i*61)%780,1520-((i*37)%4)*14,i*1.3)}
// 원인: 머릿속 뽑기 기계가 그 자리에서 답을 지어낸다
const WD=['공부?','취준?','휴식?','비밀?','글쎄?','그게?'],RS=['어','그냥','...'],SP=[2.1,2.6,3.1];
function sC(t){const O=3.1,X=3.85,bad=t>O;dots(t>X?'#2f9e78':'#a14bc4',t>X?'#14604f':'#5a2590');if(bad&&t<X)shake(t,16*Math.exp(-(t-O)*6));
 tx('왜 말문이 막힐까?',540,262,118,'#ffe14d',{o:INK,w:30});
 if(t<X)tag('그 자리에서 지어내려고 해서',540,428,70,pop(pr(t,1.25,.22)),{b:'#fff',c:INK,r:0});else tag('그럼 미리 정해두면 돼!',540,428,84,pop(pr(t,X,.22)),{r:0,c:'#14794f'});
 rr(120,560,840,400,56,t>X?'#2bd07c':bad?'#8a4a5e':'#ff5d6c',INK,16);rr(360,520,360,96,34,'#ffe14d',INK,12);tx('머릿속',540,571,64,INK);
 for(let i=0;i<9;i++){el(170+i*92.5,915,15,15);g.fillStyle=!bad&&(i+Math.floor(t*10))%2?'#fff':'#ffd84d';if(bad)g.fillStyle=t>X?'#fff':'#5e3342';g.fill()}
 for(let i=0;i<3;i++){const x=165+i*255;rr(x,650,240,210,26,'#fff',INK,12);g.save();g.beginPath();g.roundRect(x+6,656,228,198,20);g.clip();
  if(t>X)at(x+120,755,pop(pr(t,X+.1+i*.22,.2)),0,()=>{el(0,0,74,74);g.fillStyle=A3[i];g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();tx(i+1,0,7,112,INK)});else if(t>SP[i])at(x+120,758,1+.3*Math.exp(-(t-SP[i])*9),0,()=>tx(RS[i],0,0,104,'#e0213a'));else{const s=t*9+i*1.7,b=Math.floor(s),fr=s-b;for(let j=-1;j<2;j++)tx(WD[(b+j+60)%6],x+120,758+(fr-j)*150-20,84,INK)}g.restore()}
 const pl=t<X?Math.max(0,Math.sin(pr(t,.5,.7)*3.14)):0,cy=1105+pl*95;g.beginPath();g.moveTo(880,966);g.lineTo(880,cy);g.strokeStyle=INK;g.lineWidth=22;g.stroke();g.strokeStyle='#ffd84d';g.lineWidth=9;g.stroke();
 const ok=t>X;ham(ok?540:600,1690,.95,{...JS,t,face:ok?'happy':bad?'dead':'panic',sweat:!bad,ear:bad&&!ok?14:0,rot:!bad?Math.sin(t*20)*.02:0,arms:ok?[[-250,-420+Math.sin(t*14)*18],[250,-420-Math.sin(t*14)*18]]:[bad?[-120,-150]:[-215,-430],[t<2?295:200,t<2?(cy-1660)/.95:-180]]});
 el(880,cy,44,44);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();if(t<2){el(880-10,cy+38,34,30);g.fillStyle='#ffd0b5';g.fill();g.lineWidth=11;g.stroke()}}
// 해결 단계 머리표와 대답 카드
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);el(-400,0,62,62);g.fillStyle=A3[n-1];g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-400,6,92,INK);tx(s,-300,5,104,INK,{a:'left'})})}
function ans(lines,x,y,k,n,z=100){if(k<=0)return;at(x,y,k,(1-Math.min(1,k))*2.5,()=>{g.font=F(z);const w=Math.max(...lines.map(l=>g.measureText(l).width))+110,h=lines.length*z*1.22+60;rr(-w/2,-h/2,w,h,38,'#fffbe6',INK,14);rr(-w/2+18,-h/2+18,w-36,20,10,A3[n-1]);lines.forEach((l,i)=>tx(l,0,-h/2+48+z*1.22*(i+.5),z,INK))})}
// 카드가 볼주머니로 쏙 들어간다: 위치와 크기
function stash(t,s,x,y,hx,hy){const k=ei(pr(t,s,.36));return[L(x,hx,k),L(y,hy,k)-Math.sin(k*3.14)*90,t<s?1:Math.max(0,1-k*1.0)]}
function mailbox(x,y){rr(x-22,y-150,44,150,8,'#7a4a3a',INK,10);rr(x-150,y-420,300,285,60,'#e8433f',INK,14);rr(x-100,y-345,200,30,15,INK);rr(x-95,y-280,190,96,18,'#fff',INK,8);tx('지원',x,y-229,66,INK)}
function env(x,y,r,s=1){at(x,y,s,r,()=>{rr(-68,-46,136,92,12,'#fff',INK,9);g.beginPath();g.moveTo(-66,-42);g.lineTo(0,14);g.lineTo(66,-42);g.strokeStyle=INK;g.lineWidth=8;g.stroke()})}
function sD(t){dots('#4a95f2','#2355b8');head(1,'지금 하는 일',t);const C=1.2,S1=3.35,d=t>S1+.36;
 g.fillStyle='#1b4390';g.fillRect(-10,1600,W+20,400);g.fillStyle=INK;g.fillRect(-10,1594,W+20,12);
 mailbox(845,1604);for(let i=0;i<4;i++){const k=pr(t,.5+i*.72,.6);if(k>0&&k<1)env(L(480,845,k),L(1330,1262,k)-Math.sin(k*3.14)*230,k*6,1-.35*k)}
 const th=t<S1?Math.sin(t*8.7):0;
 ham(320,1660,.95,{...JS,t,face:d||t>C?'happy':'ok',pouch:d?.45+.12*Math.exp(-(t-S1-.36)*8):0,arms:[[-120,-150],[200,-300+th*70]]});
 const[x,y,k]=stash(t,S1,540,650,470,1360);ans(['지원하면서','준비하고 있어요.'],x,y,pop(pr(t,C,.22))*k,1,112);
 pow(470,1360,pr(t,S1+.32,.45));tag('볼주머니에 저장!',540,650,92,pop(pr(t,S1+.36,.18)),{c:INK})}
function sE(t){dots('#ffb648','#ec6a35');head(2,'다음 계획',t);const Q=1.0,C=2.15,S1=4.15,d=t>S1+.36,b=pr(t,C,.45);
 // 이어질 질문을 카드가 튕겨낸다
 if(b<1&&t>Q)at(L(620,1500,eo(b)),L(775,250,eo(b)),1,b*2,()=>bubble(['그래서','언제 되는데?'],0,0,pop(pr(t,Q,.2)),112,180));
 uncle(L(1300,868,eo(pr(t,.7,.35))),1650,.76,{t,face:t>C+.3?'shock':'ok',jit:-5,arms:[[-190,t<C?-330:-150],[120,-150]],lx:-8});
 const hold=t>C&&t<S1;const up=hold?Math.sin(t*5)*8:0;
 ham(360,1660,.95,{...JS,t,face:t<Q?'ok':t<C?'shock':'happy',jit:6,sweat:t>Q&&t<C,pouch:d?.75+.12*Math.exp(-(t-S1-.36)*8):.45,rot:hold?Math.sin(t*6)*.02:0,arms:hold?[[-215,-520+up],[215,-520+up]]:[[-120,-150],[120,-150]]});
 if(t>C)['언제?','어디?','몇 곳?'].forEach((s,i)=>{const a=C+.55+i*.45,k=pr(t,a,.5);if(k<=0||k>=1)return;const hit=k<.45,p=hit?k/.45:(k-.45)/.55;at(hit?L(1010,872,p):L(872,1260,p),hit?L(1010,860,p):860-p*200,1,hit?0:p*4,()=>{rr(-120,-56,240,112,34,'#fff',INK,10);tx(s,0,4,74,'#e0213a')})});
 const[x,y,k]=stash(t,S1,400,870+up,510,1350);ans(['되면 먼저','말씀드릴게요!'],x,y,pop(pr(t,C,.2))*k,2,112);if(t>C)pow(700,800,pr(t,C,.4));
 pow(510,1350,pr(t,S1+.32,.45));if(t>C+.3)tag('다음 질문까지 미리 답하기',540,520,74,pop(pr(t,C+.3,.2)),{b:INK,c:'#ffe14d',r:0})}
function mic(x,y,r){at(x,y,1,r,()=>{rr(-17,0,34,130,14,'#4a4458',INK,9);rr(-46,-88,92,112,44,'#d5d9e6',INK,11);g.fillStyle='#ff5d6c';g.fillRect(-44,-14,88,16)})}
function mount(k){if(k<=0)return;for(const q of[[760,1000,420,430],[1020,1080,330,330],[540,1100,330,300]]){const Y=1660-(q[3]+260)*k;g.beginPath();g.moveTo(q[0]-q[2],1660);g.lineTo(q[0],Y);g.lineTo(q[0]+q[2],1660);g.closePath();g.fillStyle='#3e9c63';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.beginPath();g.moveTo(q[0],Y);g.lineTo(q[0]-q[2]*.17,Y+(1660-Y)*.17);g.lineTo(q[0],Y+(1660-Y)*.13);g.lineTo(q[0]+q[2]*.17,Y+(1660-Y)*.17);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=8;g.stroke()}}
function sF(t){dots('#27b3ad','#0f6a80');head(3,'화제 돌리기',t);const C=1.15,M=2.35,U=2.6,S1=4.0,d=t>S1+.36;mount(pop(pr(t,U,.4)));
 g.fillStyle='#0b4f60';g.fillRect(-10,1650,W+20,400);g.fillStyle=INK;g.fillRect(-10,1644,W+20,12);
 const k0=eo(pr(t,M-.35,.4)),ex=t>U;uncle(800,1700-(ex?Math.abs(Math.sin(t*9))*16:0),.9,{t,face:ex?'happy':'ok',lx:-6,arms:[[k0>.9?-120:-120,k0>.9?-215:-150],[ex?230:120,ex?-420+Math.sin(t*12)*20:-150]]});
 ham(285,1700,.9,{...JS,t,face:'happy',lx:8,pouch:d?1:.75,arms:[[-120,-150],k0<.9&&t<M?[150,-235]:t<S1?[215,-300]:[120,-150]]});
 mic(L(420,692,k0),L(1450,1465,k0)-Math.sin(k0*3.14)*120,L(.2,-.2,k0));
 bubble(['나? 요즘 등산 다녀!'],600,940,pop(pr(t,U,.2)),92,150);const[x,y,k]=stash(t,S1,540,535,430,1420);ans(['요즘 어떻게 지내세요?'],x,y,pop(pr(t,C,.22))*k,3,92);
 pow(430,1420,pr(t,S1+.32,.45));
 tag('대답 한 줄 완성!',540,535,100,pop(pr(t,S1+.36,.18)),{c:INK})}
// 전과 후
function sG(t){const Q=1.7,AT=[1.85,3.65,5.1],Z=6.5,e=t>Z;bg(t<Q?'#a9dcf2':'#ffeab5',t<Q?'#6aa9d6':'#ffc39c');if(t>Q)shake(t,18*Math.exp(-(t-Q)*8));
 at(540,325,pop(pr(t,.03,.2)),0,()=>{rr(-490,-95,980,190,38,t<Q?'#fff':'#ded8e2',INK,13);rr(-460,-45,140,90,45,'#e0213a');tx('전',-390,3,66,'#fff');tx('어... 그냥...',70,5,t<Q?116:104,t<Q?INK:'#77707f')});
 const k=pop(pr(t,Q,.25));if(k>0)at(540,705,k,0,()=>{rr(-500,-250,1000,500,44,'#fff',INK,15);rr(-468,-222,140,90,45,'#23a865');tx('후',-398,-174,66,'#fff');tx('그대로 써도 돼요',-300,-174,60,'#1c7d50',{a:'left'});
  LN.forEach((s,i)=>{const y=-62+i*116,on=eo(pr(t,AT[i],.5));g.font=F(75);const w=g.measureText(s).width;g.globalAlpha=.45;g.fillStyle=A3[i];g.fillRect(-466,y+4,(w+8)*on,38);g.globalAlpha=1;tx(s,-462,y,75,INK,{a:'left'})})});
 const now=t<Q?-1:t<AT[1]?0:t<AT[2]?1:t<Z?2:3,P=[[[-120,-150],[215,-330]],[[-215,-430],[120,-150]],[[-120,-150],[250,-215]],[[-120,-150],[290,-330]]];
 ham(540,1690-(now==2?Math.abs(Math.sin(t*9))*18:0),.92,{...JS,t:t<Q?0:t,face:t<Q?'shock':'happy',jit:0,hood:t<Q?'#6fa2e6':'#3f6fd8',pouch:t<Q?0:Math.max(0,1-(now+1)*.32),rot:now>=0&&now<3?Math.sin(t*7)*.025:0,arms:now<0?[[-120,-250],[120,-250]]:P[now]});
 if(t<Q){ice(540,1735,560,705,1);snow(t)}else for(let i=0;i<16;i++){const q=t-Q,a=i/16*TAU;if(q<1)at(540+Math.cos(a)*(200+900*q),1370+Math.sin(a)*(200+700*q)+900*q*q,1,q*7+i,()=>{g.beginPath();g.moveTo(-30,20);g.lineTo(0,-36);g.lineTo(34,24);g.closePath();g.fillStyle='#d6f2ff';g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke()})}
 if(e){at(540+300*.92,1690-330*.92-50,pop(pr(t,Z,.2)),.1,()=>{rr(-85,-130,170,240,26,'#33304a',INK,11);rr(-68,-108,136,196,12,'#fff6c9');A3.forEach((q,i)=>rr(-50,-80+i*52,100*eo(pr(t,Z+.25+i*.3,.3))+1,26,8,q))});
  tag('오늘 메모장에 딱 한 줄!',540,1035,84,pop(pr(t,Z,.2)),{r:-.015})}}
// 예고: EP.4
function sH(t){dots('#8b7bf0','#4d3cb0');pill('다음 EP.4',540,290,76);tx('포트폴리오가',540,455,136,'#fff',{o:INK,w:32});
 tag('또 투두리스트?',540,640,124,pop(pr(t,1.35,.2)));
 for(let i=0;i<3;i++){const a=.3+i*.4,k=eo(pr(t,a,.3));if(k<=0)continue;at(L(-400,[250,540,830][i],k),[1010,930,1010][i],1,[-.09,0,.09][i],()=>{rr(-145,-165,290,330,28,'#fff',INK,12);rr(-145,-165,290,82,28,CD[i],INK,12);tx('할 일 앱',0,-120,60,INK);for(let j=0;j<3;j++){rr(-110,-55+j*66,44,44,10,'#fff',INK,7);rr(-45,-44+j*66,140,22,11,'#cfc8dc');if(t>a+.3+j*.12){g.beginPath();g.moveTo(-100,-34+j*66);g.lineTo(-88,-20+j*66);g.lineTo(-68,-52+j*66);g.strokeStyle='#23a865';g.lineWidth=11;g.stroke()}}})}
 ham(540,1720,.9,{...JS,t,face:t>1.35?'dead':'happy',ear:t>1.35?12:0,arms:t>1.35?[[-120,-150],[120,-150]]:[[-250,-440],[250,-440]]})}
const CD=['#ff9d5c','#5cc8ff','#4fd08a'];
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#a9dcf2','#4a8cc8');g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}snow(1);
 ham(540,1640,1.02,{...JS,t:0,face:'shock',jit:0,hood:'#6fa2e6',arms:[[-120,-250],[120,-250]]});ice(540,1692,620,797,1);
 pill('EP.3',540,300,76);bubble(['요즘 뭐 해?'],540,630,1,156,-60);tag('한마디에 얼음',540,790,118,1,{c:'#1f6fd0'});g.restore()}
S.length=0;S.push([sA,2.9],[sB,2.9],[sC,5.4],[sD,4.4],[sE,5.2],[sF,5.1],[sG,9.1],[sH,2.9]);
