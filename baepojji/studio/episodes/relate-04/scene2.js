// EP.7 이력서 올렸는데 똑같은 걸 또 입력 -> 날짜 도장, 세 줄 블록, 두루마리 자기소개로 복붙용 문서 하나 만들기
const JS={tag:'취준생'},TAU=6.2832,A3=['#ffb443','#5cc8ff','#4fd08a'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.09)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function floor(y,a,b){g.fillStyle=a;g.fillRect(-100,y,W+200,1200);g.fillStyle=b;g.fillRect(-100,y,W+200,34);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function pow(x,y,k,c='255,255,255',s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130)*s,y+Math.sin(a)*(70+k*130)*s);g.lineTo(x+Math.cos(a)*(110+k*210)*s,y+Math.sin(a)*(110+k*210)*s);g.stroke()}}
function check(x,y,s,k=1,c='#23a865'){if(k<=0)return;g.save();g.beginPath();g.rect(x-50*s,y-60*s,110*s*k,110*s);g.clip();g.beginPath();g.moveTo(x-34*s,y);g.lineTo(x-8*s,y+26*s);g.lineTo(x+38*s,y-34*s);g.strokeStyle=c;g.lineWidth=20*s;g.lineCap='round';g.lineJoin='round';g.stroke();g.restore()}
function pencil(x,y,r,s=1){at(x,y,s,r,()=>{rr(-15,-140,30,125,8,'#ffe14d',INK,8);g.beginPath();g.moveTo(-15,-140);g.lineTo(0,-178);g.lineTo(15,-140);g.closePath();g.fillStyle=INK;g.fill()})}
function badge(s,x,y,c){el(x,y,68,68);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();tx(s,x,y+4,80,'#fff')}
function head(n,s,z,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);el(-410,0,62,62);g.fillStyle=A3[n-1];g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-410,6,92,INK);tx(s,-320,5,z,INK,{a:'left'})})}
function resume(x,y,s,r){at(x,y,s,r,()=>{rr(-95,-125,190,250,14,'#fff',INK,12);rr(-72,-100,56,64,8,'#ffc98a',INK,6);for(let i=0;i<2;i++)rr(2,-92+i*34,[70,48][i],16,8,'#b9c3d6');for(let i=0;i<4;i++)rr(-72,-14+i*32,[144,120,144,90][i],15,7,'#d5dbe8')})}
const hop=(t,v,a)=>Math.abs(Math.sin(t*v))*a;
// 공감 1: 첨부가 끝나자마자 빈칸이 쏟아진다
const FL=['학교','자격증','프로젝트'],FT=[1.5,1.72,1.94];
function sA(t){const up=t>.75,hit=t>1.5;dots(hit?'#ff9d8a':'#86e3d3',hit?'#e2556b':'#2fa0ad');FT.forEach(p=>{if(t>p)shake(t,14*Math.exp(-(t-p)*10))});floor(1600,hit?'#a9384f':'#1f7480',hit?'#c9586c':'#3f9ba6');
 pill('EP.7',540,250);tx('이력서 올렸는데',540,385,136,'#fff',{o:INK,w:32});tag('똑같은 걸 또 입력',540,555,116,1+.08*Math.exp(-t*8));
 rr(70,665,940,520,36,'#fff',INK,16);rr(70,665,940,92,36,'#39466e',INK,13);['#ff6b5e','#ffc93f','#3ecf6a'].forEach((q,i)=>{el(122+i*46,711,14,14);g.fillStyle=q;g.fill()});tx('입사 지원',540,714,62,'#fff');
 if(!hit){g.setLineDash([26,18]);rr(130,800,820,340,28,'#eef6ff','#7b93c9',9);g.setLineDash([]);
  const k=eo(pr(t,.15,.55));resume(L(760,290,k),L(1350,970,k),.95,L(.5,-.06,k));if(up){at(660,970,pop(pr(t,.75,.2)),0,()=>{tx('첨부 완료',-20,0,96,'#1c7d50');});pow(290,970,pr(t,.75,.4),'60,190,120',1.1)}}
 else{g.save();g.beginPath();g.rect(80,764,920,412);g.clip();FL.forEach((s,i)=>{const k=ei(pr(t,FT[i]-.12,.12));if(k<=0)return;at(540,L(700,836+i*136,k),1,0,()=>{rr(-440,-58,880,116,22,'#fff5f5','#e0213a',9);tx(s,-405,4,72,INK,{a:'left'});g.font=F(72);tx('*',-385+g.measureText(s).width,12,80,'#e0213a',{a:'left'});if(t%.7<.4)rr(20,-34,9,68,3,INK);tx('비어 있음',405,4,58,'#c9a5aa',{a:'right'})})});g.restore()}
 ham(540,1720-(hit?0:hop(t,9,18)),.82,{...JS,t,face:hit?'shock':'happy',jit:Math.sin(t*60)*4,sweat:hit,ear:hit?-14:0,arms:hit?[[-225,-400],[225,-400]]:up?[[-250,-420],[250,-420]]:[[-120,-150],[230,-430]]})}
// 공감 2: 날짜 슬롯머신
function sB(t){const Z=[1.35,1.6,1.85],stop=t>1.85;dots('#8a63d9','#43288f');if(stop)shake(t,12*Math.exp(-(t-1.85)*8));floor(1600,'#2f1a66','#5c3bb0');
 tag('자격증 딴 날짜는?',540,310,118,pop(pr(t,0,.18)),{r:-.015});
 const pull=eo(pr(t,.12,.25))*(1-eo(pr(t,1.0,.35)));
 g.lineCap='round';g.beginPath();g.moveTo(940,860);g.lineTo(990,L(610,880,pull));g.strokeStyle=INK;g.lineWidth=44;g.stroke();g.strokeStyle='#cfd3e2';g.lineWidth=22;g.stroke();el(990,L(600,890,pull),46,46);g.fillStyle='#ff4d5e';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();
 rr(100,450,840,520,60,'#ff5d6c',INK,18);rr(135,485,770,450,40,'#ffcf4a',INK,12);
 for(let i=0;i<14;i++){el(170+i*54,508,9,9);g.fillStyle=(i+Math.floor(t*8))%2?'#fff':'#ff8f3e';g.fill()}
 [['년',165,300],['월',485,190],['일',695,190]].forEach((r,i)=>{const s=t>Z[i];g.save();g.beginPath();g.roundRect(r[1],545,r[2],230,24);g.fillStyle='#fff';g.fill();g.save();g.clip();
  if(s)tx('?',r[1]+r[2]/2,666,190*(1+.3*Math.exp(-(t-Z[i])*9)),'#e0213a');else{const o=t*9+i*3.3,b=Math.floor(o),f=o-b;for(let q=-1;q<2;q++){const v=i==0?2020+((b-q)*3%7+7)%7:i==1?1+((b-q)*5%12+12)%12:1+((b-q)*7%30+30)%30;tx(String(v),r[1]+r[2]/2,664+(q+f)*170,126,INK)}}
  g.restore();g.beginPath();g.roundRect(r[1],545,r[2],230,24);g.strokeStyle=INK;g.lineWidth=13;g.stroke();g.restore();tx(r[0],r[1]+r[2]/2,855,96,INK)});
 const X=600,s=.88;ham(X,1720,s,{...JS,t,face:stop?'dead':'ok',lx:stop?0:Math.sin(t*20)*8,ear:stop?14:0,rot:stop?Math.sin(t*3)*.04:0,arms:stop?[[-190,-470],[190,-470]]:[[-120,-150],[(990-X)/s,(L(600,890,pull)-1720)/s]]});
 if(!stop){el(990,L(600,890,pull)+26,36,30);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}
 if(stop)bubble(['언제였더라...?'],540,1120,pop(pr(t,1.95,.2)),84)}
// 원인: 똑같은 빈 지원서가 컨베이어로 계속 온다
function sheet(x,y,k,no){at(x,y,1,0,()=>{rr(-200,-270,400,270,22,'#fff',INK,13);rr(-200,-270,400,84,22,'#5a78c9',INK,11);tx('지원서 '+no,0,-227,62,'#fff');for(let i=0;i<3;i++){rr(-165,-155+i*48,330,24,10,'#e4e6ef');const w=cl(k*3-i);if(w>0){g.beginPath();for(let q=0;q<=w*30;q++)g.lineTo(-160+q*10.6,-143+i*48+Math.sin(q*1.7)*9);g.strokeStyle='#33406b';g.lineWidth=8;g.lineJoin='round';g.stroke()}}})}
function sC(t){dots('#ffc56e','#e8813f');const P=.62,n=Math.floor(t/P),f=t/P-n,mv=eo(cl((f-.72)/.28)),wr=cl(f/.7),tired=n>=3;
 tx('왜 매번 힘들까?',540,285,128,'#ffe14d',{o:INK,w:30});tag('매번 처음부터 떠올려 써서',540,450,80,pop(pr(t,1.5,.22)),{b:'#fff',c:INK,r:0});
 // 생각 구름
 if(1){const w=Math.sin(t*3)*6;for(const q of[[760,800,20],[800,745,32]]){el(q[0],q[1],q[2],q[2]);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()}rr(330,560+w,650,140,70,'#fff',INK,13);tx(['입학한 달이...','졸업한 달이...','자격증 날짜가...'][n%3],655,634+w,76,'#6b5a8a')}
 ham(500,1420,1,{...JS,t,face:tired?'dead':'ok',ear:tired?14:0,sweat:t>1,rot:Math.sin(t*10)*.02,arms:[[-150,-215],[f<.72?110+Math.sin(t*40)*40:150,f<.72?-245+Math.cos(t*40)*14:-300]]});
 rr(-60,1385,1200,190,0,'#4a5270',INK,14);rr(-60,1385,1200,40,0,'#6c7699',INK,10);const off=(n+mv)*470;for(let i=0;i<9;i++){const x=((i*150-off)%1350+1350)%1350-100;el(x,1505,44,44);g.fillStyle='#8b94b5';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.beginPath();g.moveTo(x-Math.cos(off/44)*30,1505-Math.sin(off/44)*30);g.lineTo(x+Math.cos(off/44)*30,1505+Math.sin(off/44)*30);g.stroke()}
 for(let i=-2;i<3;i++)sheet(540+i*470-mv*470,1390,i<0?1:i==0?wr:0,(n+7+i)+'번');
 if(f<.72){const p=Math.min(2.99,wr*3),q=Math.floor(p);pencil(443+(p-q)*318,1125+q*48+Math.sin(t*40)*6,3.6,.8)}
 floor(1640,'#8a4a2a','#b56a3e')}
// 해결 1: 날짜 도장
const DS=[['○○대 컴퓨터공학과','2021.03 ~ 2025.02',1.55],['정보처리기사','2025.06.13',2.35]];
function stamper(x,y,s=1){at(x,y,s,0,()=>{rr(-34,-190,68,120,30,'#c9824a',INK,12);el(0,-200,58,50);g.fillStyle='#e09a5c';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();rr(-120,-84,240,60,18,'#8a5530',INK,12);rr(-108,-26,216,26,6,'#e0213a',INK,9)})}
function sD(t){dots('#58bdf7','#2170c9');DS.forEach(d=>{if(t>d[2])shake(t,16*Math.exp(-(t-d[2])*9))});floor(1640,'#174f94','#3a86d6');head(1,'학교, 자격증, 날짜',92,t);
 at(540,775,pop(pr(t,.1,.25)),0,()=>{rr(-465,-335,930,690,30,'#fffdf4',INK,15);
  DS.forEach((d,i)=>{const y=-255+i*262;if(i){g.fillStyle='#e4deec';g.fillRect(-425,y-50,850,6)}tx(d[0],-415,y+15,80,INK,{a:'left'});const k=pr(t,d[2],.12);g.setLineDash([16,12]);rr(-415,y+78,780,108,18,0,'#cfc9d8',6);g.setLineDash([]);if(t>d[2])at(-25,y+132,L(1.12,1,k),-.02,()=>{rr(-390,-54,780,108,18,'#ffecec','#e0213a',9);tx(d[1],0,5,82,'#e0213a')})});
  tx('증명서 보고 한 번만 적어두기',0,300,62,'#2a63ad')});
 const K=[[0,820,1330],[1.2,560,760],[1.42,560,560],[1.55,540,712],[1.7,540,712],[2.0,560,800],[2.25,540,820],[2.35,540,974],[2.5,540,974],[2.95,890,1440],[9,890,1440]];let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const q=cl((t-K[i][0])/(K[i+1][0]-K[i][0])),e=q*q*(3-2*q),x=L(K[i][1],K[i+1][1],e),y=L(K[i][2],K[i+1][2],e),dn=t>2.95;
 const X=450,Y=1720,s=.84;ham(X,Y-(dn?hop(t,9,22):0),s,{...JS,t,face:dn?'happy':'ok',lx:(x-540)/40,arms:[dn?[-245,-430]:[-120,-150],[(x-X)/s,(y-150-Y)/s]]});stamper(x,y);el(x,y-150,42,38);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();DS.forEach((d,j)=>pow(540,712+j*262,pr(t,d[2],.4),'255,80,90',2))}
// 해결 2: 블록 세 장이 발밑으로 들어온다
const BK=[['문제','할머니가 약 드셨는지 헷갈림','#ff8f7a',1.45],['한 일','먹은 시간이 남는 앱을 만듦','#5cc8ff',2.35],['결과','화면 한 번 보고 바로 확인','#4fd08a',3.25]];
function sE(t){dots('#ffd968','#ff9d3d');head(2,'프로젝트마다 세 줄',98,t);floor(1530,'#b85f22','#e08a42');let up=0,j=0;BK.forEach(b=>{up+=eo(pr(t,b[3],.24));const q=pr(t,b[3]-.14,.5);if(q>0&&q<1)j=Math.sin(q*Math.PI)*70});
 BK.forEach((b,i)=>{const k=eo(pr(t,b[3]-.08,.3));if(k<=0)return;let below=0;for(let q=i+1;q<3;q++)below+=eo(pr(t,BK[q][3],.24));const y=1530-(below+1)*222;at(L(i%2?1800:-720,540,k),y,1,0,()=>{rr(-485,0,970,214,34,'#fff',INK,14);g.save();g.beginPath();g.roundRect(-478,7,956,200,28);g.clip();g.fillStyle=b[2];g.fillRect(-478,7,956,88);g.restore();tx(b[0],-440,53,74,'#fff',{a:'left',o:INK,w:16});tx(b[1],-440,152,69,INK,{a:'left'})})});
 const y=1530-up*222-j,e=t>3.75;ham(540,y-(e?hop(t,9,16):0),L(.95,.7,eo(pr(t,1.1,.25))),{...JS,t,face:t<1.2?'ok':'happy',legs:j>5,rot:Math.sin(t*6)*.04,arms:j>5||e?[[-250,-420],[250,-420]]:[[-200,-250],[200,-250]]})}
// 해결 3: 두루마리를 잡고 내려온다
function roller(y){rr(80,y-26,920,52,26,'#c9824a',INK,13);for(const x of[62,1018]){el(x,y,30,40);g.fillStyle='#e09a5c';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}}
const LG=[['위의 한 줄','#ffb443',2.75],['+ 약 체크 앱 이야기','#5cc8ff',3.15],['+ 지원한 이유','#4fd08a',3.55]];
function sF(t){dots('#ff9dbd','#dd4f86');head(3,'자기소개 짧게, 길게',94,t);floor(1690,'#9c2c5c','#c9568a');const S0=2.2,k=eo(pr(t,S0,.75)),yb=L(860,1245,k);
 at(540,535,pop(pr(t,.75,.24)),-.01,()=>{rr(-480,-110,960,220,34,'#fff',INK,14);rr(-450,-88,170,76,38,INK);tx('짧게',-365,-47,58,'#ffe14d');tx('불편하면 직접 고치는 개발자입니다',0,48,60,INK)});
 g.save();g.fillStyle='#fffdf4';g.strokeStyle=INK;g.lineWidth=14;g.beginPath();g.rect(120,780,840,yb-780);g.fill();g.stroke();g.beginPath();g.rect(120,780,840,yb-790);g.clip();
 rr(150,826,170,76,38,INK);tx('길게',235,867,58,'#ffe14d');LG.forEach((r,i)=>{const q=eo(pr(t,r[2],.25)),y=862+i*122+(i?8:0);if(q<=0)return;g.globalAlpha=q;const x0=i?165:350;g.fillStyle=r[1];g.globalAlpha=q*.45;g.font=F(76);g.fillRect(x0-10,y+6,g.measureText(r[0]).width+22,38);g.globalAlpha=q;tx(r[0],x0,y+4,76,INK,{a:'left'})});g.restore();
 roller(780);roller(yb);const sw=k<1?Math.sin(t*5)*.06*(1-k):0,ld=k>=1;ham(540,yb+490-(ld&&t>3.2?0:0),.78,{...JS,t,face:t<.8?'ok':k>0&&k<1?'shock':'happy',jit:0,rot:sw,legs:k>0&&k<1||t<S0,arms:t>4?[[-250,-430+Math.sin(t*12)*20],[250,-430-Math.sin(t*12)*20]]:[[-190,-612],[190,-612]]})}
// 전과 후: 같은 지원서 네 칸을 채우는 속도
const G4=['학교','자격증','프로젝트','자기소개'];
function form(x,y,fill,c,hl){rr(x,y,590,412,28,'#fff',INK,13);G4.forEach((s,i)=>{const Y=y+56+i*100;if(i){g.fillStyle='#e4e6ef';g.fillRect(x+20,Y-51,550,5)}if(hl&&i==3){g.fillStyle='#ffe98a';g.fillRect(x+10,Y-44,570,92)}tx(s,x+30,Y+3,62,INK,{a:'left'});const k=cl(fill-i);rr(x+290,Y-22,270,44,14,'#e9ebf2');if(k>.05)rr(x+290,Y-22,270*k,44,14,c)})}
function key(s,x,y,dn){rr(x-105,y-46+14,210,100,22,'#8f97b5',INK,11);rr(x-105,y-46+dn*12,210,92,22,'#fff',INK,11);tx(s,x,y+3+dn*12,60,INK)}
function sG(t){const Q=2.0,k=eo(pr(t,Q,.35)),D=L(2000,850,k);bg('#8d95ad','#565d78');g.save();g.translate(0,L(330,0,k));
 badge('전',130,275,'#e0213a');tx('매번 새로 작성',610,275,118,'#fff',{o:INK,w:30});form(440,385,.15+t*.14,'#9aa3bd');const b=Math.sin(t*34)*18;
 ham(225,800,.62,{...JS,t,face:'dead',ear:14,sweat:1,arms:[[-150,-95+b],[150,-95-b]]});rr(75,752,300,44,14,'#4a5270',INK,11);g.restore();
 if(k<=0)return;g.save();g.beginPath();g.rect(0,D,W,1300);g.clip();g.translate(0,D-850);bg('#5fe0a0','#1d9a68');const u=t-Q,c=u>.75,v=u>1.15;
 badge('후',130,970,'#23a865');tx('복사, 붙여넣기',610,970,118,'#ffe14d',{o:INK,w:30});form(440,1080,v?pr(u,1.15,.35)*4:0,'#3ecf86');if(v)pow(735,1286,pr(u,1.15,.45),'255,255,255',2.2);
 for(let i=0;i<5;i++){const q=pr(u,.8+i*.08,.38);if(q>0&&q<1)rr(L(260,860,q)-60,L(1330,1140+i*70,q)-Math.sin(q*3.1)*130,120,34,12,A3[i%3],INK,7)}
 ham(225,1530-(v?hop(t,9,18):0),.62,{...JS,t,face:'happy',arms:v?[[-240,-420],[240,-420]]:[[-150,-95],[150,-95]]});if(!v){key('복사',115,1500,c&&u<.95?1:0);key('붙이기',335,1500,u>1.08?1:0)}
 const z=pop(pr(u,2.1,.22));if(z>0)at(540,1472,z,0,()=>{const T='예약을 더 쉽게 만들고 싶습니다',n=Math.ceil(pr(u,2.4,1.1)*T.length);rr(-490,-98,980,196,34,'#fff6cf',INK,14);tx('지원한 이유 한 줄만 고치기',-450,-44,60,'#a4600c',{a:'left'});tx(T.slice(0,n),-450,42,72,INK,{a:'left'});g.font=F(72);const w=g.measureText(T.slice(0,n)).width;if(n<T.length)pencil(-365+w,-48+Math.sin(t*36)*8,3.7,.75);else check(430,-30,.9,pr(u,3.55,.2))});
 g.restore();g.fillStyle=INK;g.fillRect(0,D-9,W,18)}
// 저장용 문서
const MM=[['학교, 자격증 + 날짜',.55],['프로젝트: 문제, 한 일, 결과',1.1],['자기소개: 한 줄, 500자',1.65]];
function sM(t){dots('#c9d6ff','#8f9cf0');const Z=2.75,e=t>Z;
 at(540,700,pop(pr(t,0,.25)),0,()=>{rr(-500,-440,1000,860,44,'#b9794a',INK,16);rr(-455,-370,910,745,18,'#fff',INK,11);rr(-170,-480,340,100,30,'#cfd3e2',INK,13);el(0,-448,22,22);g.fillStyle=INK;g.fill();tx('복붙용 문서',0,-290,112,'#3b4bb8');
  MM.forEach((r,i)=>{const y=-145+i*145;g.fillStyle='#e4deec';g.fillRect(-420,y-75,840,6);rr(-425,y-45,90,90,20,A3[i],INK,10);tx(i+1,-380,y+4,70,INK);tx(r[0],-312,y+3,63,INK,{a:'left'});check(408,y-4,.7,pr(t,r[1],.25))});
  tx('내기 전에 회사 이름 확인!',0,312,64,'#e0213a')});
 tag('오늘은 1번 칸만 채우기!',540,1225,86,pop(pr(t,Z,.22)),{r:-.015});
 ham(540,1800-(e?hop(t,7,26):0),.78,{...JS,t,face:t<.6?'ok':'happy',rot:e?Math.sin(t*7)*.03:Math.sin(t*4)*.03,arms:e?(t>4.2?[[-120,-150],[240,-440+Math.sin(t*14)*26]]:[[-250,-430],[250,-430]]):[[-120,-150],[205+Math.sin(t*26)*22,-330]]});
 if(!e)pencil(540+(205+Math.sin(t*26)*22)*.78,1800-330*.78,.4,.95)}
// 예고
function sH(t){dots('#4b5a80','#1f2745');floor(1600,'#141a33','#3a4568');pill('다음 EP.8',540,290,76);tx('예제는 통과',540,455,146,'#8ff5bb',{o:INK,w:34});tag('제출은 시간 초과',540,645,118,pop(pr(t,.85,.2)));
 const o=t>.85;at(815,1270,1.25,o?Math.sin(t*24)*.05:0,()=>{for(const y of[-215,215])rr(-150,y-26,300,52,18,'#c9824a',INK,13);g.beginPath();g.moveTo(-115,-188);g.lineTo(115,-188);g.quadraticCurveTo(110,-70,18,0);g.quadraticCurveTo(110,70,115,188);g.lineTo(-115,188);g.quadraticCurveTo(-110,70,-18,0);g.quadraticCurveTo(-110,-70,-115,-188);g.closePath();g.fillStyle='rgba(210,240,255,.9)';g.fill();g.save();g.clip();const k=cl(t/1.0);g.fillStyle='#ffc93f';g.fillRect(-120,L(-150,0,k),240,L(150,0,k));g.fillRect(-120,L(188,60,k),240,200);if(k<1)g.fillRect(-6,-10,12,200);g.restore();g.strokeStyle=INK;g.lineWidth=14;g.stroke()});
 ham(330,1700,.95,{...JS,t,face:o?'shock':'happy',jit:Math.sin(t*50)*4,sweat:o,ear:o?-12:0,arms:o?[[-215,-430],[215,-430]]:[[-120,-150],[235,-400]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#86e3d3','#2592a3');g.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1160);g.arc(540,1160,1700,i*.2244,(i+1)*.2244);g.fill()}
 pill('EP.7',540,310,76);tx('이력서 올렸는데',540,470,146,'#fff',{o:INK,w:36});tag('똑같은 걸 또 입력',540,650,126,1);
 [[180,945,-.1,'학교'],[900,945,.1,'자격증'],[165,1235,.07,'날짜'],[915,1235,-.07,'프로젝트']].forEach(r=>at(r[0],r[1],1,r[2],()=>{rr(-150,-105,300,210,26,'#fff',INK,13);tx(r[3],0,-42,64,INK);rr(-120,14,240,62,14,'#fff5f5','#e0213a',8)}));
 ham(540,1560,.95,{...JS,t:0,face:'shock',ear:-14,arms:[[-215,-430],[215,-430]]});g.restore()}
S.length=0;S.push([sA,3.2],[sB,3.3],[sC,4.4],[sD,4.4],[sE,5.1],[sF,4.9],[sG,6.2],[sM,5.2],[sH,2.4]);
