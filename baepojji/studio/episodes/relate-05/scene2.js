// EP.9 새해 목표가 또 "취업" -> 버튼(횟수), 고리 던지기(요일), 결승선(끝난 기준)으로 결과 목표를 행동 목표로 바꾸기
const JS={tag:'취준생'},TAU=6.2832,A3=['#ffb443','#5cc8ff','#4fd08a'];
function dots(a,b,c='rgba(255,255,255,.09)'){bg(a,b);g.fillStyle=c;for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function floor(y,a,b){g.fillStyle=a;g.fillRect(-100,y,W+200,1200);g.fillStyle=b;g.fillRect(-100,y,W+200,34);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function pow(x,y,k,c='255,255,255',s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130)*s,y+Math.sin(a)*(70+k*130)*s);g.lineTo(x+Math.cos(a)*(110+k*210)*s,y+Math.sin(a)*(110+k*210)*s);g.stroke()}}
function check(x,y,s,k=1,c='#23a865'){if(k<=0)return;g.save();g.beginPath();g.rect(x-50*s,y-60*s,110*s*k,110*s);g.clip();g.beginPath();g.moveTo(x-34*s,y);g.lineTo(x-8*s,y+26*s);g.lineTo(x+38*s,y-34*s);g.strokeStyle=c;g.lineWidth=20*s;g.lineCap='round';g.lineJoin='round';g.stroke();g.restore()}
function pencil(x,y,r,s=1){at(x,y,s,r,()=>{rr(-15,-140,30,125,8,'#ffe14d',INK,8);g.beginPath();g.moveTo(-15,-140);g.lineTo(0,-178);g.lineTo(15,-140);g.closePath();g.fillStyle=INK;g.fill()})}
function badge(s,x,y,c){el(x,y,68,68);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();tx(s,x,y+4,80,'#fff')}
function head(n,s,z,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);el(-410,0,62,62);g.fillStyle=A3[n-1];g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-410,6,92,INK);tx(s,-320,5,z,INK,{a:'left'})})}
const hop=(t,v,a)=>Math.abs(Math.sin(t*v))*a;
function cloud(x,y,s,c='#fff',o=0){for(const p of[1,0]){if(p&&!o)continue;for(const q of[[-90,0,70],[0,-34,92],[95,0,72],[0,22,88]]){el(x+q[0]*s,y+q[1]*s,q[2]*s+(p?11:0),q[2]*s*.72+(p?11:0));g.fillStyle=p?INK:c;g.fill()}}}
function confetti(t,n=36){for(let i=0;i<n;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1300)-1000+t*1000;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}}
function sunrise(up){bg('#ff8f7d','#ffd78a');const y=L(1330,1120,up);g.save();g.translate(540,y);g.fillStyle='rgba(255,246,196,.28)';for(let i=0;i<24;i+=2){g.beginPath();g.moveTo(0,0);g.arc(0,0,1700,i*TAU/24,(i+1)*TAU/24);g.fill()}g.restore();el(540,y,330,330);g.fillStyle='#fff3b8';g.fill();
 g.beginPath();g.moveTo(-50,1650);g.lineTo(-50,1330);g.lineTo(170,1180);g.lineTo(400,1370);g.lineTo(690,1210);g.lineTo(900,1330);g.lineTo(1130,1190);g.lineTo(1130,1650);g.closePath();g.fillStyle='#e0637a';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}
// 공감 1: 일력을 뜯었는데 그 밑도 같은 목표
function year(y,k=1){rr(-330,-240,660,480,24,'#fffdf4',INK,14);tx(y+' 목표',0,-140,96,'#5a6184');tx('취업',0,62,232*k,INK);g.fillStyle='#e6dfd2';g.fillRect(-290,-78,580,7)}
function sA(t){const T=1.75,u=t-T;sunrise(eo(pr(t,0,1.6)));if(u>0)shake(t,12*Math.exp(-u*9));floor(1600,'#8c3050','#b5506c');
 pill('EP.9',540,250);tx('새해 목표가',540,378,136,'#fff',{o:INK,w:32});tag('또 취업',540,535,120,1+.08*Math.exp(-t*8));
 for(let i=2;i>0;i--)rr(210+i*10,700+i*12,660,480,24,'#e9dfc9',INK,10);
 at(540,940,1,0,()=>year('2027',1+.25*Math.exp(-Math.max(0,u)*8)));
 const pl=eo(pr(t,1.15,.55));if(u<.75){const f=ei(cl(u/.75));at(540-f*1100,940+pl*16-Math.sin(f*3.1)*260,1,-pl*.05-f*1.5,()=>year('2026'))}
 rr(190,660,700,72,24,'#e0364f',INK,13);for(const x of[330,540,750]){rr(x-14,632,28,72,14,'#cfd3e2',INK,9)}
 const X=540,s=.82,hx=u<0?L(120,-250,pl):-250,hy=u<0?L(-150,-560,eo(pr(t,.7,.4))):-430;
 ham(X,1730-(t<.7?hop(t,9,18):0),s,{...JS,t,face:u>.15?'shock':'happy',jit:Math.sin(t*60)*4,ear:u>.15?-14:0,sweat:u>.15,arms:u>0?[[-225,-400],[225,-400]]:[[L(-150,-300,pl),hy],[t<.7?230:150,t<.7?-430:-150]]})}
// 공감 2: 체크하려 하면 도망가는 네모 칸
function sB(t){dots('#c3b1ff','#7f68dd');floor(1600,'#4a3a9e','#6a57c4');const d1=1.35,d2=1.85;
 tx('오늘 할 일',540,300,146,'#fff',{o:INK,w:32});
 rr(60,440,960,420,40,'#fff',INK,16);for(let i=0;i<9;i++){rr(135+i*98,410,26,70,13,'#cfd3e2',INK,8)}
 const j=(a)=>Math.sin(cl((t-a)/.3)*Math.PI),bx=L(0,1,eo(pr(t,d1,.3))),by=L(0,1,eo(pr(t,d2,.3)));
 const X=200+bx*110-by*110,Y=660-j(d1)*90-j(d2)*130;
 tx('취업하기',L(330,430,bx-by),668,150,INK,{a:'left'});
 at(X,Y,1,(bx-by)*.12+j(d2)*-.3,()=>{rr(-72,-72,144,144,26,'#fff7d8',INK,14);const f=t>d1-.1;if(f){for(const d of[-1,1]){el(d*26,-8,10,14);g.fillStyle=INK;g.fill()}g.beginPath();g.arc(0,34,14,Math.PI,0);g.strokeStyle=INK;g.lineWidth=8;g.stroke()}
  if(j(d1)>0||j(d2)>0){g.lineWidth=11;g.strokeStyle=INK;g.lineCap='round';for(const d of[-1,1]){const q=Math.sin(t*50+d)*16;g.beginPath();g.moveTo(d*28,76);g.lineTo(d*28+q,112);g.stroke()}}});
 const st=t>2.05,X0=560,s=.88;let hx,hy;if(!st){const k=eo(pr(t,.5,.75)),k2=eo(pr(t,1.62,.25));hx=L(L(300,250,k),340,k2)+Math.sin(t*22)*8;hy=L(L(1330,800,k),790,k2)}
 ham(X0,1730,s,{...JS,t,face:st?'dead':t>d1?'panic':'ok',lx:-4,ear:st?14:0,rot:st?Math.sin(t*3)*.03:0,arms:st?[[-120,-150],[190,-460]]:[[(hx-X0)/s,(hy-1730)/s],[120,-150]]});
 if(!st)pencil(hx+4,hy+16,-.35,.95);
 if(st)bubble(['이걸 오늘 어떻게 해?'],540,1120,pop(pr(t,2.05,.2)),88)}
// 원인: 아래 칸이 없는 사다리
function sC(t){bg('#59b8f5','#d8f3ff');for(let i=0;i<4;i++)cloud(((i*330+t*22)%1400)-150,[760,980,1180,860][i],[.9,.7,1,.6][i],'rgba(255,255,255,.75)');floor(1560,'#3b9a5c','#63c47d');
 tx('왜 시작이 안 될까?',540,285,122,'#ffe14d',{o:INK,w:30});
 const X=740;g.lineCap='round';for(const d of[-1,1])rr(X+d*150-20,720,40,850,16,'#d58c4c',INK,12);
 for(let i=0;i<3;i++)rr(X-150,790+i*100,300,36,14,'#eaa863',INK,11);
 g.setLineDash([22,18]);for(let i=0;i<4;i++)rr(X-126,1100+i*110,252,36,14,'rgba(255,255,255,.35)','#7c8aa5',7);g.setLineDash([]);
 cloud(X,700,1.7,'#fff',1);const w=Math.sin(t*6)*7;rr(X-160,535,22,170,8,'#8a5530',INK,9);g.beginPath();g.moveTo(X-138,540);g.quadraticCurveTo(X+20,525+w,X+200,545);g.lineTo(X+200,655);g.quadraticCurveTo(X+20,640+w,X-138,655);g.closePath();g.fillStyle='#ff4d5e';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();tx('취업',X+34,598+w*.6,92,'#fff');
 tag('취업은 결과라, 할 일이 안 보여서',540,440,65,pop(pr(t,1.55,.22)),{b:'#fff',c:INK,r:0});
 const P=.72,Z=2.88,n=Math.floor(t/P),f=t/P-n,tired=t>Z+.45,mv=eo(pr(t,Z,.45)),h=t<Z?Math.sin(f*Math.PI)*105:Math.sin(pr(t,Z,.45)*Math.PI)*70;
 ham(L(X,300,mv),1690-h,.82,{...JS,t,face:tired?'dead':h>50?'panic':'ok',sweat:t>.8,ear:tired?14:0,lx:tired?8:0,rot:tired?Math.sin(t*3)*.03:0,arms:tired?[[-120,-150],[235,-400]]:[[-200,-540-h*.3],[200,-540-h*.3]]});
 const k=pop(pr(t,3.2,.22));if(k>0){at(255,985,k,-.05,()=>{rr(-190,-112,380,224,40,'#ffe14d',INK,13);tx('첫 칸이',0,-44,86,INK);tx('없어요',0,52,86,'#e0213a')});g.strokeStyle=INK;g.lineWidth=16;g.lineJoin='round';g.beginPath();g.moveTo(462,1010);g.quadraticCurveTo(560,1040,585,1165);g.moveTo(530,1125);g.lineTo(588,1170);g.lineTo(618,1102);g.stroke()}}
// 해결 1: 버튼을 밟아 횟수를 센다
const CT=[1.35,1.8,2.25];
function sD(t){dots('#38c6c0','#12737f');CT.forEach(c=>{if(t>c)shake(t,9*Math.exp(-(t-c)*12))});floor(1590,'#0d5560','#2a919a');head(1,'횟수 정하기',112,t);
 let n=0,last=-9;CT.forEach(c=>{if(t>=c){n++;last=c}});const dn=t-last<.16?1:0,done=t>2.6;
 CT.forEach(c=>pow(540,870,pr(t,c,.3),'255,255,255',1.5));rr(400,L(850,890,dn),280,120,34,'#ff5d6c',INK,14);rr(170,930,740,640,90,'#e3e7f2',INK,18);rr(205,965,670,570,66,'#f8faff','#b7bfd6',8);
 tx('일주일에',540,1040,92,INK);rr(280,1105,520,270,36,'#22304f',INK,14);const p=1+.35*Math.exp(-Math.max(0,t-last)*10)*(n?1:0);at(475,1246,p,0,()=>tx(String(n),0,0,250,done?'#ffe14d':'#8ff5bb'));tx('번',665,1262,130,done?'#ffe14d':'#8ff5bb');
 tx('한 번에 공고 1개',540,1455,82,'#12737f');
 let h=0;const J=[[.75,1.35],[1.4,1.8],[1.85,2.25]];J.forEach(q=>{if(t>q[0]&&t<q[1])h=Math.sin((t-q[0])/(q[1]-q[0])*Math.PI)*46});if(done)h=hop(t-2.6,7,38);
 ham(540,L(850,890,dn)+4-h,.68,{...JS,t,face:t<.7?'ok':'happy',legs:h>4&&!done,sx:dn?1.12:1,sy:dn?.88:1,arms:h>4||done?[[-250,-420],[250,-420]]:[[-190,-230],[190,-230]]})}
// 해결 2: 고리 던지기로 요일을 고른다
const DY=['월','화','수','목','금','토','일'],RG=[[0,1.55],[2,2.05],[4,2.55]];
function ring(x,y,a,b,c,front){g.save();g.beginPath();front===undefined?g.rect(-200,-200,1500,2400):front?g.rect(x-200,y,400,200):g.rect(x-200,y-200,400,200);g.clip();el(x,y,a,b);g.strokeStyle=INK;g.lineWidth=40;g.stroke();el(x,y,a,b);g.strokeStyle=c;g.lineWidth=20;g.stroke();g.restore()}
function sE(t){dots('#ffd65c','#ff9a4a','rgba(255,255,255,.16)');head(2,'요일 정하기',112,t);
 // 천막
 for(let i=0;i<8;i++){const x=20+i*130;g.beginPath();g.moveTo(x,425);g.lineTo(x+130,425);g.lineTo(x+130,520);g.arc(x+65,520,65,0,Math.PI);g.closePath();g.fillStyle=i%2?'#fff':'#ff5d6c';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}
 RG.forEach((r,i)=>{const x=270+i*270,k=pop(pr(t,r[1],.22));g.setLineDash([20,16]);el(x,730,104,104);g.strokeStyle='#a8571c';g.lineWidth=9;g.stroke();g.setLineDash([]);if(k>0)at(x,730,k,0,()=>{el(0,0,112,112);g.fillStyle=A3[i];g.fill();g.strokeStyle=INK;g.lineWidth=15;g.stroke();tx(DY[r[0]],0,6,140,'#fff',{o:INK,w:22})})});
 const PX=i=>114+i*142;DY.forEach((d,i)=>{const r=RG.find(q=>q[0]==i),on=r&&t>r[1],x=PX(i);const y=1108;if(on)ring(x,y,52,19,'#ff4d5e',0);rr(x-15,950,30,230,14,on?'#fff':'#c9824a',INK,10);el(x,950,24,24);g.fillStyle=on?'#ff4d5e':'#e09a5c';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke();if(on)ring(x,y,52,19,'#ff4d5e',1)});
 rr(24,1170,1032,150,26,'#9c5a30',INK,15);DY.forEach((d,i)=>{const r=RG.find(q=>q[0]==i),on=r&&t>r[1];rr(PX(i)-58,1190,116,110,18,on?'#ffe14d':'#fff6e4',INK,9);tx(d,PX(i),1249,80,on?'#e0213a':'#8a7a70');if(on)pow(PX(i),1090,pr(t,r[1],.35),'255,255,255',.9)});
 floor(1610,'#b0521f','#d9793a');const done=t>2.95;let aim=0;RG.forEach(r=>{const q=pr(t,r[1]-.42,.42);if(q>0&&q<1){const x=L(700,PX(r[0]),q),y=L(1500,1108,q)-Math.sin(q*Math.PI)*330;ring(x,y,L(60,52,q),L(48,19,q),'#ff4d5e');aim=1-q}});
 const X=540;ham(X,1770-(done?hop(t,8,24):0),.72,{...JS,t,face:t<1?'ok':'happy',lx:-3,rot:aim*.08,arms:done?[[-250,-430],[250,-430]]:[[-120,-150],[aim>0?L(150,240,aim):230,aim>0?L(-520,-330,aim):-330]]});if(!done&&t<2.1&&!aim)ring(X+230*.72,1770-330*.72-30,56,44,'#ff4d5e')}
// 해결 3: 결승선에 끝난 기준을 적는다
function sF(t){const Z=2.45,run=t<Z+.35,mv=Math.min(t,Z+.35)*620,ax=640+Math.max(0,(Z-t)*620);bg('#ffa0c4','#ffd9c2');
 for(let i=0;i<8;i++){const x=((i*230-mv*.3)%1840+1840)%1840-300,h=170+(i*71)%130;el(x,1290,150,h);g.fillStyle=i%2?'#f27fa9':'#ee6f9c';g.fill()}
 floor(1290,'#d9503f','#ef6f58');for(const y of[1430,1600]){g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<9;i++)g.fillRect(((i*180-mv)%1440+1440)%1440-180,y,110,14)}
 // 결승 문
 if(ax<1700){for(const d of[-1,1])rr(ax+d*330-24,760,48,820,14,'#5a78c9',INK,13);rr(ax-400,560,800,270,34,'#fff',INK,16);for(let i=0;i<16;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?INK:'#fff';g.fillRect(ax-384+i*48,774+j*24,48,24)}
  rr(ax-360,595,720,150,26,'#23a865',INK,10);check(ax-275,674,1.15,1,'#fff');tx('제출 완료',ax+50,674,122,'#fff');}
 const br=t>Z;if(!br&&ax<1700){g.fillStyle='#ffe14d';g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.rect(ax-306,1385,612,34);g.fill();g.stroke()}
 const X=run?430:L(430,540,1);const x=L(430,ax,eo(pr(t,Z,.6)))
 ,b=hop(t,11,46);ham(x,1690-(br?hop(t,8,36):b),.82,{...JS,t,face:br?'happy':t<.6?'ok':'panic',legs:!br,sweat:!br&&t>.7,rot:br?0:.1+Math.sin(t*11)*.04,arms:br?[[-250,-440],[250,-440]]:[[-230,-250-Math.sin(t*22)*70],[230,-250+Math.sin(t*22)*70]]});
 if(br){const k=t-Z;for(const d of[-1,1]){g.beginPath();g.moveTo(x+d*110,1475);g.quadraticCurveTo(x+d*250,1400+Math.sin(t*14)*24,x+d*330,1500+Math.sin(t*10)*30);g.strokeStyle=INK;g.lineWidth=40;g.lineCap='round';g.stroke();g.strokeStyle='#ffe14d';g.lineWidth=22;g.stroke()}confetti(k)}
 head(3,'끝난 기준 정하기',104,t);
 tag('이 화면이 뜨면 끝!',540,470,84,pop(pr(t,Z+.1,.22)),{r:-.015})}
// 전과 후
const AF=[['월, 수, 금에','요일'],['공고 1개 골라','횟수'],['지원서 내기','끝']];
function sG(t){const Q=1.75,k=eo(pr(t,Q,.4)),D=L(2050,700,k);bg('#98a0b8','#666e8a');g.save();g.translate(0,L(420,0,k));
 for(let i=0;i<26;i++){const x=(i*157)%1080,y=((i*271+t*900)%900)+120;g.strokeStyle='rgba(215,228,255,.45)';g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x-10,y+46);g.stroke()}
 badge('전',130,300,'#e0213a');rr(230,215,790,170,34,'#fff',INK,14);rr(268,254,92,92,18,'#f1f2f7','#8d94ab',10);tx('취업하기',400,304,112,'#5b6078',{a:'left'});
 cloud(L(540,250,k),L(690,442,k),L(1,.55,k),'#dfe3ee',1);ham(L(540,250,k),L(1300,722,k),L(.8,.37,k),{...JS,t,face:'dead',ear:14,sweat:0,rot:Math.sin(t*3)*.03});tx('오늘 할 일: ?',L(540,690,k),L(490,535,k),L(112,96,k),'#fff',{o:INK,w:26});g.restore();
 if(k<=0)return;g.save();g.beginPath();g.moveTo(0,D+40);g.lineTo(W,D-40);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.clip();g.translate(0,D-700);bg('#63e2a4','#178f60');const u=t-Q;
 badge('후',130,835,'#23a865');rr(60,925,960,440,40,'#fff',INK,15);
 AF.forEach((r,i)=>{const a=[.95,1.95,2.95][i],on=eo(pr(u,a,.3)),y=1012+i*136;g.font=F(114);const w=g.measureText(r[0]).width;g.globalAlpha=.42;g.fillStyle=A3[i];g.fillRect(100,y+6,(w+20)*on,52);g.globalAlpha=1;if(u>a-.05)tx(r[0],110,y,114,INK,{a:'left'})});
 tx('새해 목표',610,838,104,'#ffe14d',{o:INK,w:28});
 ham(860,1352-(u>3.5?hop(t,8,20):0),.5,{...JS,t,face:'happy',arms:u>3.5?[[-250,-430],[250,-430]]:[[-200,-420+Math.sin(t*12)*16],[120,-150]]});
 DY.forEach((d,i)=>{const x=126+i*138,y=1478,q=[0,2,4].indexOf(i),on=q>=0;rr(x-60,y-76,120,152,22,on?'#ffe14d':'rgba(255,255,255,.55)',INK,on?11:7);tx(d,x,y-34,62,on?INK:'#5f7d70');if(on)check(x-1,y+38,.72,pr(u,3.55+q*.22,.18))});
 g.restore();g.save();g.beginPath();g.moveTo(-20,D+41);g.lineTo(W+20,D-41);g.strokeStyle=INK;g.lineWidth=20;g.stroke();g.restore()}
// 저장용: 실제 2027년 1월 달력 (1일은 금요일). 월, 수, 금은 13일
const JD=[...Array(31)].map((_,i)=>i+1),WD=d=>(d+4)%7,HIT=JD.filter(d=>[1,3,5].includes(WD(d)));
function sM(t){dots('#fff0cf','#ffc7a8','rgba(255,255,255,.4)');const Z=2.7,e=t>Z;
 at(540,690,pop(pr(t,0,.25)),0,()=>{rr(-500,-455,1000,890,40,'#fff',INK,16);g.save();g.beginPath();g.roundRect(-492,-447,984,874,34);g.clip();g.fillStyle='#e0364f';g.fillRect(-492,-447,984,150);g.restore();for(const x of[-330,330])rr(x-15,-500,30,95,15,'#cfd3e2',INK,10);
  tx('2027년 1월',0,-368,104,'#fff');['일','월','화','수','목','금','토'].forEach((d,i)=>tx(d,-405+i*135,-243,60,[1,3,5].includes(i)?'#e0213a':'#9aa0b5'));
  JD.forEach(d=>{const c=WD(d),r=Math.floor((d+4)/7),x=-405+c*135,y=-150+r*105,h=HIT.indexOf(d),k=h<0?0:pop(pr(t,.45+h*.1,.18));if(k>0)at(x,y,k,0,()=>{el(0,0,49,47);g.fillStyle='#ffe14d';g.fill();g.strokeStyle='#e0213a';g.lineWidth=9;g.stroke()});tx(d,x,y+3,60,h>=0&&k>0?'#e0213a':h>=0?INK:'#b6bbca')})});
 if(!e)tag('월, 수, 금이면 1월에 13번',540,1225,82,pop(pr(t,1.75,.22)),{r:-.015,b:'#fff',c:INK});else tag('오늘은 요일만 정하기!',540,1225,96,pop(pr(t,Z,.22)),{r:-.015});
 const wv=Math.sin(t*24)*22;ham(540,1810-(e?hop(t,7,26):0),.78,{...JS,t,face:t<.5?'ok':'happy',rot:Math.sin(t*(e?7:4))*.03,arms:e?(t>4.1?[[-120,-150],[245,-440+Math.sin(t*14)*26]]:[[-250,-430],[250,-430]]):[[-205+wv,-330],[120,-150]]});if(!e)pencil(540+(-205+wv)*.78,1810-330*.78,-.4,.95)}
// 예고
function sH(t){bg('#4a1530','#1f0b1e');for(const d of[0,1])for(let i=0;i<3;i++){const x=d?W-(i+1)*62:i*62;g.fillStyle=i%2?'#a32440':'#c2304f';g.fillRect(x,0,62,1640);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+44,0,18,1640)}
 g.beginPath();g.moveTo(470,700);g.lineTo(610,700);g.lineTo(930,1660);g.lineTo(150,1660);g.closePath();const q=g.createLinearGradient(0,700,0,1660);q.addColorStop(0,'rgba(255,243,184,.05)');q.addColorStop(1,'rgba(255,243,184,.42)');g.fillStyle=q;g.fill();floor(1640,'#6b3b2a','#94573c');
 const o=t>1.55;pill('다음 EP.10',540,290,76);tx('이 기술',540,435,122,'#fff',{o:INK,w:30});tx('왜 쓰셨어요?',540,580,140,'#fff',{o:INK,w:34});tag('...유명해서요',540,775,122,pop(pr(t,1.55,.2)));
 ham(540,1720,.98,{...JS,t,face:o?'panic':t>.7?'shock':'ok',jit:Math.sin(t*50)*4,sweat:t>.7,ear:o?10:0,arms:o?[[-215,-430],[215,-430]]:[[-120,-150],[120,-150]]});
 const k=eo(pr(t,.35,.35));at(L(1500,860,k),L(1500,1330,k),1.1,-.75,()=>{rr(-34,60,68,460,24,'#39405e',INK,14);rr(-70,-10,140,90,24,'#cfd3e2',INK,13);el(0,-70,104,112);g.fillStyle='#8b94b5';g.fill();g.save();g.clip();g.strokeStyle='rgba(43,29,46,.45)';g.lineWidth=7;for(let i=-4;i<5;i++){g.beginPath();g.moveTo(i*30-90,-190);g.lineTo(i*30+90,50);g.moveTo(i*30+90,-190);g.lineTo(i*30-90,50);g.stroke()}g.restore();el(0,-70,104,112);g.strokeStyle=INK;g.lineWidth=15;g.stroke()})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();sunrise(1);floor(1560,'#8c3050','#b5506c');pill('EP.9',540,310,80);tx('새해 목표가',540,475,156,'#fff',{o:INK,w:38});tag('또 취업',540,675,156,1);
 at(265,985,.62,-.09,()=>year('2026'));at(815,985,.62,.09,()=>year('2027'));
 ham(540,1680,.92,{...JS,t:0,face:'shock',ear:-14,arms:[[-225,-400],[225,-400]]});g.restore()}
S.length=0;S.push([sA,3.5],[sB,3.4],[sC,4.9],[sD,3.8],[sE,4.1],[sF,4.2],[sG,6.7],[sM,4.9],[sH,2.9]);
