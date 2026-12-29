// EP.5 발표 날, 메일함 1분마다 새로고침 -> 새로고침 화살표가 쳇바퀴. 내려와서 할 일 하나 정하기
const JS={tag:'취준생'},TAU=6.2832,A3=['#ffb443','#5cc8ff','#4fd08a'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function floor(y,a,b){g.fillStyle=a;g.fillRect(-100,y,W+200,900);g.fillStyle=b;g.fillRect(-100,y,W+200,34);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function pow(x,y,k,c='255,255,255',s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130)*s,y+Math.sin(a)*(70+k*130)*s);g.lineTo(x+Math.cos(a)*(110+k*210)*s,y+Math.sin(a)*(110+k*210)*s);g.stroke()}}
// 새로고침 쳇바퀴
function wheel(x,y,R,a,col='#3f8cff',lw=62){g.lineCap='butt';
 g.beginPath();g.moveTo(x-R*.62,y+R*1.22);g.lineTo(x,y);g.lineTo(x+R*.62,y+R*1.22);g.strokeStyle=INK;g.lineWidth=40;g.lineJoin='round';g.stroke();g.strokeStyle='#a9aec4';g.lineWidth=20;g.stroke();
 el(x,y,R,R);g.fillStyle='rgba(255,255,255,.3)';g.fill();
 at(x,y,1,a,()=>{g.strokeStyle='rgba(43,29,46,.16)';g.lineWidth=9;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-Math.cos(i*.628)*R,-Math.sin(i*.628)*R);g.lineTo(Math.cos(i*.628)*R,Math.sin(i*.628)*R);g.stroke()}
  for(const o of[0,Math.PI])at(0,0,1,o,()=>{const e=2.45,p=new Path2D();p.arc(0,0,R+lw/2,.12,e);p.arc(0,0,R-lw/2,e,.12,true);p.closePath();const q=new Path2D(),X=Math.cos(e),Y=Math.sin(e);
   q.moveTo(X*(R+lw*1.15),Y*(R+lw*1.15));q.lineTo(Math.cos(e+.34)*R,Math.sin(e+.34)*R);q.lineTo(X*(R-lw*1.15),Y*(R-lw*1.15));q.closePath();
   g.strokeStyle=INK;g.lineWidth=24;g.lineJoin='round';g.stroke(p);g.stroke(q);g.fillStyle=col;g.fill(p);g.fill(q)})})}
const run=t=>[[-215+Math.sin(t*16)*50,-250-Math.sin(t*16)*70],[215+Math.sin(t*16)*50,-250+Math.sin(t*16)*70]];
function env(x,y,r,s=1,lab){at(x,y,s,r,()=>{rr(-100,-66,200,132,16,'#fff',INK,11);g.beginPath();g.moveTo(-96,-60);g.lineTo(0,14);g.lineTo(96,-60);g.strokeStyle=INK;g.lineWidth=10;g.stroke();if(lab){rr(-62,-14,124,66,14,'#e0213a',INK,7);tx(lab,0,21,50,'#fff')}})}
function check(x,y,s,k=1){if(k<=0)return;g.save();g.beginPath();g.rect(x-50*s,y-60*s,110*s*k,110*s);g.clip();g.beginPath();g.moveTo(x-34*s,y);g.lineTo(x-8*s,y+26*s);g.lineTo(x+38*s,y-34*s);g.strokeStyle='#23a865';g.lineWidth=20*s;g.lineCap='round';g.lineJoin='round';g.stroke();g.restore()}
function bell(x,y,s,r){at(x,y,s,r,()=>{el(0,92,26,24);g.fillStyle='#e08a1e';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.beginPath();g.moveTo(-104,80);g.quadraticCurveTo(-72,40,-72,-20);g.quadraticCurveTo(-68,-100,0,-104);g.quadraticCurveTo(68,-100,72,-20);g.quadraticCurveTo(72,40,104,80);g.closePath();g.fillStyle='#ffd23f';g.fill();g.stroke();el(-30,-40,12,30,.3);g.fillStyle='rgba(255,255,255,.6)';g.fill()})}
function waves(x,y,t,R){g.strokeStyle='#fff';g.lineWidth=13;g.lineCap='round';for(const d of[-1,1])for(let i=0;i<2;i++){g.globalAlpha=.5+.5*Math.sin(t*18-i*1.5);g.beginPath();g.arc(x,y,R+i*42,d>0?-.45:Math.PI-.45,d>0?.45:Math.PI+.45);g.stroke()}g.globalAlpha=1}
// 공감 1: 새로고침 쳇바퀴
function sA(t){dots('#ffd873','#ff9f5a');floor(1500,'#c46a3c','#e78f57');const n=1+Math.floor(t*t*7);
 pill('EP.5',540,250);tx('발표 날, 메일함',540,385,136,'#fff',{o:INK,w:32});tag('1분마다 새로고침',540,555,116,1+.08*Math.exp(-t*8));
 wheel(540,1050,345,t*(3+t*1.6));const b=Math.abs(Math.sin(t*16))*16;
 ham(540,1366-b,.88,{...JS,t,face:t>1.7?'panic':'ok',legs:1,sweat:t>.7,rot:.07+Math.sin(t*16)*.03,arms:run(t)});
 at(540,1500,1+.05*Math.exp(-((t*t*7)%1)*5),0,()=>{rr(-330,-66,660,132,36,'#fff',INK,13);tx('새로고침 '+n+'번째',0,5,82,n>30?'#e0213a':INK)})}
// 공감 2: 새 메일인 줄 알았는데 쿠폰
function drum(x,y,s,r){at(x,y,s,r,()=>{g.lineCap='round';g.beginPath();g.moveTo(0,40);g.lineTo(0,150);g.strokeStyle=INK;g.lineWidth=54;g.stroke();for(const d of[-1,1]){el(d*20,164,27,25);g.strokeStyle=INK;g.lineWidth=20;g.stroke()}g.beginPath();g.moveTo(0,40);g.lineTo(0,150);g.strokeStyle='#fff6e0';g.lineWidth=32;g.stroke();for(const d of[-1,1]){el(d*20,164,27,25);g.fillStyle='#fff6e0';g.fill()}
 g.beginPath();g.moveTo(-24,96);g.bezierCurveTo(-50,40,-128,10,-112,-70);g.bezierCurveTo(-96,-150,96,-150,112,-70);g.bezierCurveTo(128,10,50,40,24,96);g.closePath();g.fillStyle='#d9822b';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();el(-46,-66,22,34,.4);g.fillStyle='rgba(255,255,255,.4)';g.fill();for(const q of[[30,-80],[56,-30],[10,-20],[-30,10]]){el(q[0],q[1],9,7);g.fillStyle='#a85a18';g.fill()}})}
function sB(t){const O=1.45,op=t>O;dots(op?'#8f9bb8':'#ff9db4',op?'#535f80':'#f2627f');if(op)shake(t,20*Math.exp(-(t-O)*7));floor(1560,op?'#3d4763':'#b83f5e',op?'#66718f':'#e0708a');
 if(!op)at(540,330,pop(pr(t,0,.18)),Math.sin(t*30)*.015,()=>tx('띵! 새 메일 1통',0,0,130,'#fff',{o:INK,w:32}));else tag('치킨 반값 쿠폰',540,330,124,pop(pr(t,O,.18)),{b:'#fff'});
 const y=op?860:L(300,720,eo(pr(t,.05,.35)))+Math.sin(t*22)*8;
 if(op){const k=pop(pr(t,O,.25));g.beginPath();g.moveTo(290,790);g.lineTo(540,590);g.lineTo(790,790);g.closePath();g.fillStyle='#e9e3f0';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke();drum(540,L(900,705,k),1.3,3.55+Math.sin(t*4)*.06);
  rr(290,790,500,270,24,'#fff',INK,16);g.beginPath();g.moveTo(298,798);g.lineTo(540,950);g.lineTo(782,798);g.stroke();at(690,1000,1,-.08,()=>{rr(-105,-58,210,116,24,'#e0213a',INK,11);tx('광고',0,5,84,'#fff')})}
 else{pow(540,y,pr(t,.2,.5),'255,255,255',1.8);env(540,y,Math.sin(t*20)*.04,2.1)}
 ham(540,1690-(op?0:Math.abs(Math.sin(t*11))*40),.92,{...JS,t,face:op?'dead':'happy',ear:op?16:-8,arms:op?[[-140,-60],[140,-60]]:[[-235,-480],[235,-480]]})}
// 원인: 하루 칸이 전부 "기다리기"로 채워진다
const PT=[.35,.62,.89,1.16];
function sC(t){dots('#4656a8','#232a5c');PT.forEach(p=>{if(t>p+.12)shake(t,12*Math.exp(-(t-p-.12)*10))});
 tx('왜 못 멈출까?',540,275,130,'#ffe14d',{o:INK,w:30});
 rr(150,510,780,600,40,'#fff',INK,16);rr(150,510,780,112,40,'#ff7f6b',INK,14);tx('오늘 할 일',540,571,76,'#fff',{o:INK,w:16});for(const x of[300,780])rr(x-14,470,28,80,14,'#cfd3e2',INK,9);
 ['오전','점심','오후','저녁'].forEach((s,i)=>{const y=682+i*108;tx(s,260,y,68,INK);if(i){g.fillStyle='#ddd8e6';g.fillRect(180,y-56,720,6)}const k=pr(t,PT[i],.14);if(k>0)at(620,y,L(1.9,1,k),0,()=>{g.globalAlpha=k;rr(-250,-44,500,88,20,'#5a5470',INK,9);tx('기다리기',0,4,68,'#fff');g.globalAlpha=1})});
 tag('기다리는 것 말고 할 일이 없어서',540,425,64,pop(pr(t,1.4,.22)),{b:'#fff',c:INK,r:0});
 const l=t>1.4;at(850,1330,1,0,()=>{el(0,0,108,108);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.stroke();g.lineCap='round';for(let i=0;i<12;i++){el(Math.cos(i*.5236)*82,Math.sin(i*.5236)*82,5,5);g.fillStyle=INK;g.fill()}for(const q of[[t*.12-2.6,48,16],[t*1.4-1.57,72,10]]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(q[0])*q[1],Math.sin(q[0])*q[1]);g.lineWidth=q[2];g.stroke()}});
 ham(l?430:480,1740,.88,{...JS,t,face:l?(t>3.1?'dead':'ok'):'shock',jit:Math.sin(t*30)*5,ear:l?14:-8,rot:l?Math.sin(t*1.8)*.06:0,lx:l?14:0,arms:t>3.1?[[-110,-250],[110,-250]]:l?[[-120,-150],[150,-255]]:[[-215,-400],[215,-400]]})}
function head(n,s,z=92){return t=>at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);el(-410,0,62,62);g.fillStyle=A3[n-1];g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-410,6,92,INK);tx(s,-320,5,z,INK,{a:'left'})})}
const h1=head(1,'발표 시간과 방법 확인',84),h2=head(2,'스팸함 보고 알림 켜기',84),h3=head(3,'그때까지 할 일 하나',92);
// 해결 1: 공고에 돋보기
function sD(t){dots('#4fb3f5','#1f6cc4');h1(t);floor(1640,'#174f94','#3a86d6');
 at(540,770,pop(pr(t,.12,.25)),-.012,()=>{rr(-455,-355,910,710,30,'#fffdf4',INK,15);rr(-455,-355,910,122,30,'#2f5fb8',INK,13);tx('채용 공고',0,-290,78,'#fff');
  for(let i=0;i<2;i++)rr(-405,-192+i*46,[760,560][i],22,11,'#dcd7e4');
  const a=eo(pr(t,1.9,.3)),b=eo(pr(t,2.55,.3));if(a>0)rr(-425,-86,850*a,136,26,'#ffe98a');if(b>0)rr(-425,72,850*b,136,26,'#ffe98a');
  tx('발표 시간',-400,-15,66,'#6b6478',{a:'left'});tx('오후 2시',400,-15,106,INK,{a:'right'});tx('알림 방법',-400,143,66,'#6b6478',{a:'left'});tx('메일',400,143,106,INK,{a:'right'});
  tx('문자나 홈페이지인 곳도 있어요',0,284,60,'#8a5c62')});
 // 돋보기: 종이 위를 훑고 두 줄에 차례로 멈춘다
 const K=[[.4,780,1290],[1.1,740,640],[1.75,470,760],[2.4,470,915],[3.3,470,915],[3.7,800,1290]];let i=0;while(i<4&&t>K[i+1][0])i++;const q=cl((t-K[i][0])/(K[i+1][0]-K[i][0])),e=q*q*(3-2*q),x=L(K[i][1],K[i+1][1],e),y=L(K[i][2],K[i+1][2],e),dn=t>3.3;
 const hx=x+100,hy=y+150,X=500,Y=1700,s=.86;ham(X,Y-(dn?Math.abs(Math.sin(t*9))*20:0),s,{...JS,t,face:dn?'happy':'ok',lx:(x-540)/40,rot:dn?0:(x-540)/5000,arms:[dn?[-235,-440]:[-120,-150],[(hx-X)/s,(hy-Y)/s]]});
 at(x,y,1,0,()=>{g.lineCap='round';g.beginPath();g.moveTo(64,92);g.lineTo(124,182);g.strokeStyle=INK;g.lineWidth=52;g.stroke();g.strokeStyle='#ff8f5e';g.lineWidth=30;g.stroke();el(0,0,104,104);g.fillStyle='rgba(190,235,255,.22)';g.fill();g.strokeStyle=INK;g.lineWidth=34;g.stroke();g.strokeStyle='#ffd23f';g.lineWidth=16;g.stroke();g.beginPath();g.arc(0,0,74,3.5,4.4);g.strokeStyle='#fff';g.lineWidth=12;g.stroke()});el(hx,hy,36,34);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}
// 해결 2: 스팸함 뒤지기 -> 알림 스위치
function sE(t){const M=2.75,on=t>3.45;dots(on?'#c477e8':'#9a6bd8',on?'#7a35ab':'#55309a');h2(t);floor(1640,'#3f2275','#7d52bd');const m=ei(pr(t,M,.3));
 if(m<1){g.save();g.translate(-1150*m,0);const wig=Math.sin(t*17);
  for(let i=0;i<6;i++){const k=pr(t,.45+i*.3,.8);if(k>0&&k<1)env(540+(i%2?1:-1)*(90+k*430),1050-Math.sin(k*2.6)*520+k*330,k*5*(i%2?1:-1),1.05,'광고')}
  const up=t>1.85;ham(540,up?1470:1500,.94,{...JS,t,face:up?'happy':'ok',rot:up?0:wig*.05,lx:wig*8,arms:up?[[-250,-330],[250,-330]]:[[-190+wig*30,-215],[190+wig*30,-215]]});
  at(540,1440,1,up?0:wig*.012,()=>{g.beginPath();g.moveTo(-390,-170);g.lineTo(390,-170);g.lineTo(330,230);g.lineTo(-330,230);g.closePath();g.fillStyle='#7f879f';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke();rr(-420,-215,840,80,26,'#a4abc2',INK,14);tx('스팸함',0,55,150,'#fff',{o:INK,w:30})});
  tag('결과 메일은 없음!',540,520,96,pop(pr(t,1.85,.2)),{b:'#fff',c:INK});g.restore()}
 if(t>M){const k=eo(pr(t,M+.05,.35)),X=L(1700,540,k);bell(X,610,1.35,on?Math.sin(t*34)*.22:0);if(on)waves(X,610,t,215);
  rr(X-430,800,860,230,60,'#fff',INK,16);tx('메일 알림',X-375,920,104,INK,{a:'left'});const o=eo(pr(t,3.45,.14));rr(X+100,845,285,140,70,o>.5?'#2bd07c':'#b9b4c6',INK,13);tx(o>.5?'켬':'끔',X+(o>.5?180:300),920,72,'#fff');el(L(X+172,X+313,o),915,58,58);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();
  pow(X+240,915,pr(t,3.45,.4),'255,255,255',1.3);const pr2=t<3.62?eo(pr(t,3.05,.35)):1-eo(pr(t,3.62,.25)),s=.88,hx=L(200,(X+240-480)/s,pr2),hy=L(-250,(1000-1700)/s,pr2);
  ham(X-60,1700-(t>3.9?Math.abs(Math.sin(t*10))*26:0),s,{...JS,t,face:on?'happy':'ok',arms:t>3.9?[[-250,-430],[250,-430]]:[[-120,-150],[hx,hy]]})}}
// 해결 3: 할 일 카드 세 장 중 하나 고르기
function shoe(){at(0,0,1,-.08,()=>{const p=new Path2D('M-120 -62L-34 -62Q-10 -10 60 2Q124 14 124 62L-120 62Z');g.fillStyle='#ff6b5e';g.fill(p);g.strokeStyle=INK;g.lineWidth=12;g.lineJoin='round';g.stroke(p);rr(-130,52,264,34,16,'#fff',INK,11);g.lineWidth=10;for(const q of[0,1,2]){g.beginPath();g.moveTo(-30+q*28,-42+q*22);g.lineTo(-52+q*28,-16+q*22);g.strokeStyle='#fff';g.stroke()}})}
function washer(){rr(-92,-98,184,196,22,'#e8f2fb',INK,12);el(0,20,56,56);g.fillStyle='#5cc8ff';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();el(-50,-68,10,10);g.fillStyle='#ff6b5e';g.fill();rr(10,-78,62,20,10,'#b9bfd1')}
function bowl(){g.beginPath();g.arc(0,-8,84,Math.PI,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();g.beginPath();g.moveTo(-108,-8);g.lineTo(108,-8);g.quadraticCurveTo(90,92,0,92);g.quadraticCurveTo(-90,92,-108,-8);g.closePath();g.fillStyle='#ffb443';g.fill();g.stroke()}
const CD=[['빨래',washer,'#dff0ff'],['산책',shoe,'#d8f7df'],['점심 약속',bowl,'#ffeecb']];
function sF(t){const P=2.35,p=eo(pr(t,P,.28)),drop=ei(pr(t,P,.4));dots('#45bf74','#157a55');h3(t);floor(1640,'#0f5c40','#38a56c');
 CD.forEach((c,i)=>{const k=pop(pr(t,.2+i*.2,.24)),mid=i==1;if(k<=0)return;const hov=t<P&&Math.floor((t-1.1)/.3+30)%3==i&&t>1.1?-34:0;
  at(540+(i-1)*325,790+hov+Math.abs(i-1)*24+(mid?p*20:drop*1500),k*(mid?1+p*.42:1),(i-1)*.08+(mid?0:(i-1)*drop*.8),()=>{rr(-150,-215,300,430,34,'#fff',INK,13);rr(-126,-191,252,250,22,c[2]);at(0,-66,.92,0,c[1]);tx(c[0],0,132,i==2?66:84,INK)})});
 if(t>P){pow(540,810,pr(t,P,.5),'255,255,255',2.1);tag('하나만!',540,480,104,pop(pr(t,P+.1,.2)))}
 const u=t>P;ham(540,1720-(u?Math.abs(Math.sin(t*9))*44:0),.86,{...JS,t,face:u?'happy':'ok',lx:u?0:Math.sin(t*6)*14,rot:u?Math.sin(t*9)*.04:0,arms:u?[[-255,-440],[255,-440]]:[[-120,-150],[95,-262]]})}
// 전과 후: 왼쪽 쳇바퀴, 오른쪽 산책
function badge(s,x,y,c){el(x,y,68,68);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();tx(s,x,y+4,80,'#fff')}
function two(a,b,x,y,c){tx(a,x,y,92,'#fff',{o:INK,w:26});tx(b,x,y+118,104,c,{o:INK,w:28})}
function sG(t){const Q=1.95,k=eo(pr(t,Q,.35)),X=L(540,270,k),D=L(1100,540,k);bg('#8d95ad','#565d78');floor(1560,'#3f455c','#6d748f');
 wheel(X,1060,L(300,215,k),t*7,'#a9b8d8',L(56,42,k));ham(X,L(1335,1255,k)-Math.abs(Math.sin(t*16))*10,L(.78,.56,k),{...JS,t,face:'dead',legs:1,sweat:1,ear:10,rot:.06,arms:run(t)});
 badge('전',X,315,'#e0213a');two('새로고침','300번',X,470,'#ff9aa5');tx('5시간 동안 1분마다',X,L(1490,1455,k),L(76,60,k),'#fff',{o:INK,w:18});
 if(k<=0)return;const o=D-540;g.save();g.beginPath();g.rect(D,-100,1300,2200);g.clip();g.translate(o,0);const u=t-Q;bg('#aee6ff','#e6f9d8');el(985,265,60,60);g.fillStyle='#ffd23f';g.fill();
 for(let i=0;i<4;i++){const x=540+((i*260-u*150)%1040+1040)%1040-160;rr(x-20,1120,40,240,8,'#9a6440',INK,10);el(x,1050,112,130);g.fillStyle=i%2?'#4fc07a':'#3aa868';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}
 floor(1330,'#7ccf72','#a5e58f');g.fillStyle='#f3dfae';g.fillRect(500,1400,700,140);g.fillStyle='#e0c78d';for(let i=0;i<5;i++)g.fillRect(540+((i*180-u*330)%900+900)%900-120,1462,80,16);
 const dg=t>3.55;ham(790,1500-Math.abs(Math.sin(t*8))*24,.68,{...JS,t,face:'happy',legs:!dg,rot:Math.sin(t*8)*.05,arms:dg?[[-240,-430],[190,-300]]:[[-190,-200+Math.sin(t*8)*60],[190,-200-Math.sin(t*8)*60]],phone:dg?'#fff':0});
 badge('후',810,315,'#23a865');two('알림 켜고','산책',810,470,'#ffe14d');
 if(dg)at(810,790,pop(pr(t,3.55,.2)),Math.sin(t*26)*.02,()=>{rr(-235,-82,470,164,38,'#fff',INK,13);tx('띵! 결과 메일',0,-34,62,INK);tx('오후 2시',0,38,58,'#1c7d50')});
 g.restore();g.fillStyle=INK;g.fillRect(D-9,-100,18,2200)}
// 저장용 메모
const MM=[['발표: 오후 2시, 메일',.75],['스팸함 보고 알림 켜기',1.4],['그때까지: 산책',1.95]];
function sM(t){dots('#ffeab8','#ffc68f');const Z=2.95,e=t>Z;
 at(540,680,pop(pr(t,0,.25)),0,()=>{rr(-490,-420,980,800,44,'#fff',INK,16);rr(-490,-420,980,156,44,'#3f8cff',INK,14);tx('발표 날 메모',0,-338,108,'#fff',{o:INK,w:22});
  MM.forEach((r,i)=>{const y=-150+i*168;if(i){g.fillStyle='#e4deec';g.fillRect(-440,y-86,880,6)}rr(-446,y-48,96,96,22,A3[i],INK,10);tx(i+1,-398,y+4,72,INK);tx(r[0],-320,y+3,75,INK,{a:'left'});check(425,y+2,.9,pr(t,r[1],.25))});
  tx('회사마다 시간과 방법만 바꿔 쓰기',0,318,58,'#8a5c62')});
 tag('오늘은 발표 시간부터 찾기!',540,1185,80,pop(pr(t,Z,.22)),{r:-.015});
 const w=t<2.3;ham(540,1790-(e?Math.abs(Math.sin(t*7))*26:0),.8,{...JS,t,face:t<.7?'ok':'happy',rot:e?Math.sin(t*7)*.03:0,arms:e?(t>4.6?[[-120,-150],[235,-440+Math.sin(t*14)*26]]:[[-250,-430],[250,-430]]):[[-120,-150],[w?205+Math.sin(t*26)*22:150,w?-400:-160]]});
 if(w)at(540+(205+Math.sin(t*26)*22)*.8,1790-400*.8,1,.4,()=>{rr(-15,-140,30,125,8,'#ffe14d',INK,8);g.beginPath();g.moveTo(-15,-140);g.lineTo(0,-178);g.lineTo(15,-140);g.closePath();g.fillStyle=INK;g.fill()})}
// 예고
function sH(t){dots('#66779c','#2c3757');pill('다음 EP.6',540,290,76);tx('서류 30곳',540,460,150,'#fff',{o:INK,w:34});tag('광탈',540,650,140,pop(pr(t,1.0,.2)));
 for(let i=0;i<9;i++){const k=(t*.55+i*.137)%1;env(90+(i*367)%900,L(900,1560,k),Math.sin(t*3+i)*.4,Math.min(1,k*6))}
 ham(540,1740,.95,{...JS,t,face:t>1?'dead':'shock',jit:0,ear:t>1?14:-8,arms:t>1?[[-120,-150],[120,-150]]:[[-215,-430],[215,-430]]});for(let i=0;i<11;i++)env(40+i*100,1660+(i%3)*50,(i%5-2)*.2,1.1)}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#ffd873','#ff8f52');g.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1160);g.arc(540,1160,1700,i*.2244,(i+1)*.2244);g.fill()}
 pill('EP.5',540,310,76);tx('발표 날, 메일함',540,470,142,'#fff',{o:INK,w:36});tag('1분마다 새로고침',540,650,120,1);
 wheel(540,1160,365,.5);ham(540,1492,.93,{...JS,t:.12,face:'panic',legs:1,sweat:1,rot:.08,arms:run(.12)});g.restore()}
S.length=0;S.push([sA,2.9],[sB,3.1],[sC,4.6],[sD,4.6],[sE,4.9],[sF,4.1],[sG,4.9],[sM,6.4],[sH,2.6]);
