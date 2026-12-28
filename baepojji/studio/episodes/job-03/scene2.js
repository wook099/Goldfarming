// EP.4 포트폴리오가 또 투두리스트 -> 내가 겪은 불편, 한 사람, 기능 하나
const JS={tag:'취준생'},TAU=6.2832,A3=['#ff8f7a','#ffc93c','#4fc3f7'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function rays(a,b,sp=0){bg(a,b);g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1150);g.arc(540,1150,1700,i*.2244+sp,(i+1)*.2244+sp);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130),y+Math.sin(a)*(70+k*130));g.lineTo(x+Math.cos(a)*(110+k*210),y+Math.sin(a)*(110+k*210));g.stroke()}}
function chk(x,y,s,c='#23a865',k=1){if(k<=0)return;at(x,y,s,0,()=>{g.beginPath();g.moveTo(-34,2);g.lineTo(-10,28);if(k>.4)g.lineTo(-10+48*pr(k,.4,.6),28-64*pr(k,.4,.6));g.strokeStyle=c;g.lineWidth=20;g.lineCap='round';g.lineJoin='round';g.stroke()})}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,900);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
// 휴대폰: 가운데 기준 400x620, 화면은 344x540
function phone(x,y,s,r,f,body='#33304a'){if(s<=0)return;at(x,y,s,r,()=>{rr(-200,-310,400,620,54,body,INK,14);g.save();g.beginPath();g.roundRect(-172,-270,344,540,26);g.clip();f();g.restore();rr(-50,-298,100,16,8,'rgba(255,255,255,.35)')})}
// 흔한 할 일 앱 화면
function todo(hc='#8b7bf0'){g.fillStyle='#fff';g.fillRect(-172,-270,344,540);g.fillStyle=hc;g.fillRect(-172,-270,344,130);tx('할 일 앱',0,-202,76,'#fff');
 for(let i=0;i<4;i++){const y=-85+i*92;rr(-140,y-28,56,56,12,'#fff',INK,8);rr(-60,y-14,[190,150,175,120][i],28,14,'#d6d0e2');if(i<2)chk(-112,y,.62)}}
// 약 먹었는지 확인하는 앱 화면. d: 누름, on: 누른 뒤 0~1
function pillapp(d,on){g.fillStyle=on>0?'#dff7e6':'#fff6e0';g.fillRect(-172,-270,344,540);tx('오늘 아침 약',0,-205,60,INK);
 if(on>0){at(0,-10,pop(on),0,()=>{el(0,0,118,118);g.fillStyle='#2bbd6e';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();chk(2,2,1.9,'#fff')});tx('먹었어요!',0,190,74,'#14794f')}
 else{el(0,56,142,142);g.fillStyle='#b5372f';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();el(0,30+(d?22:0),142,142);g.fillStyle='#ff6b5e';g.fill();g.stroke();tx('먹었어요',0,34+(d?22:0),66,'#fff')}}
// 할머니 햄스터: 쪽진 머리, 동그란 안경, 보라 옷
function granny(x,y,s,o={}){at(x,y,s,o.rot||0,()=>{el(0,-628,78,62);g.fillStyle='#e9e6f0';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke();g.beginPath();g.moveTo(-104,-650);g.lineTo(104,-606);g.strokeStyle=INK;g.lineWidth=22;g.stroke();g.strokeStyle='#4fd08a';g.lineWidth=9;g.stroke()});
 ham(x,y,s,{tag:'할머니',hood:'#a46bc9',...o});
 at(x,y,s,o.rot||0,()=>{const p=new Path2D('M-172 -520Q-150 -604 0 -604Q150 -604 172 -520Q90 -575 0 -540Q-90 -575 -172 -520Z');g.fillStyle='#e9e6f0';g.fill(p);g.strokeStyle=INK;g.lineWidth=11;g.lineJoin='round';g.stroke(p);
  for(const d of[-1,1]){el(d*98,-425,64,62);g.fillStyle='rgba(255,255,255,.25)';g.fill();g.strokeStyle='#c2486a';g.lineWidth=12;g.stroke()}g.beginPath();g.moveTo(-35,-430);g.quadraticCurveTo(0,-448,35,-430);g.stroke()})}
function boss(x,y,s,o={}){ham(x,y,s,{tag:'면접관',hood:'#4a4f68',...o});at(x,y,s,o.rot||0,()=>{g.strokeStyle=INK;g.lineWidth=13;for(const d of[-1,1]){rr(d*98-62,-478,124,100,22,'rgba(255,255,255,.25)',INK,13)}g.beginPath();g.moveTo(-37,-432);g.lineTo(37,-432);g.stroke()})}
function bottle(x,y,s,r=0){at(x,y,s,r,()=>{rr(-62,-70,124,160,26,'#ff9d3c',INK,11);rr(-72,-112,144,52,14,'#fff',INK,11);rr(-46,-34,92,84,10,'#fff',INK,7);tx('약',0,11,66,INK)})}

// 공감 1: 자신 있게 내밀었는데, 벽이 온통 같은 앱
function sA(t){const Z=1.4,bad=t>Z;bg(bad?'#8a86ad':'#ffcf5c',bad?'#4b4777':'#ff9d4d');if(bad)shake(t,16*Math.exp(-(t-Z)*8));
 for(let i=0;i<9;i++){const k=pop(pr(t,Z+(i%3)*.05+(i/3|0)*.07,.2)),x=130+(i%3)*410,y=850+(i/3|0)*370;phone(x,y,k*.54,[-.07,.05,.08][i%3],()=>todo())}
 floor(1650,bad?'#393560':'#d9743a');
 ham(540,1690,1.02,{...JS,t,face:bad?'shock':'happy',jit:Math.sin(t*46)*5,ear:bad?10:0,sweat:bad,rot:bad?0:Math.sin(t*9)*.03,arms:bad?[[-120,-160],[120,-160]]:[[-130,-690],[130,-690]]});
 if(!bad){phone(540,900,.62,Math.sin(t*9)*.05,()=>todo());ham2hands(t);for(let i=0;i<5;i++){const a=t*2+i*1.26;star(540+Math.cos(a)*360,930+Math.sin(a)*190,26+10*Math.sin(t*8+i))}}
 else phone(540,1545,.5,.02,()=>todo());
 pill('EP.4',540,255);tx('포트폴리오가',540,400,142,'#fff',{o:INK,w:34});
 tag('또 투두리스트',540,585,132,1+.15*Math.exp(-Math.abs(t-Z)*8))}
function ham2hands(t){for(const d of[-1,1]){el(540+d*132,968,43,40);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke()}}
function star(x,y,r){g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8,q=i%2?r*.38:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle='#fff';g.fill()}
// 공감 2: 면접관 앞, 100번째 할 일 앱
function sB(t){bg('#bfe3f2','#7fb4d6');const n=Math.min(2,Math.floor(t/.5)),u=n<2?t%.5:t-1;
 rr(90,800,900,330,26,'#e8f6fc','#5b86a3',12);
 boss(540,1170,.86,{t,face:n<2?'ok':'dead',ear:n<2?0:12,lx:n==0?-9:0,arms:[[-120,-150],[120,-150]]});
 rr(60,1085,960,150,24,'#c98050',INK,14);rr(330,1100,420,118,20,'#fff',INK,10);tx((98+n)+'번째',540,1163,92+16*Math.exp(-u*10),'#e0213a');
 g.fillStyle='#5d8fb3';g.fillRect(-10,1500,W+20,500);
 ['#e2574c','#2fa06a',null].forEach((h,i)=>{const x=[205,875,540][i],a=i*.5,k=eo(pr(t,a-.1,.22)),y=L(2200,1865,k),j=i==2?Math.sin(t*50)*5:0;
  ham(x,y,.62,{tag:'취준생',...(h?{hood:h}:{}),t:t+i,face:i==2&&t>1.3?'panic':n<2?'happy':'shock',sweat:i==2&&t>1.3,jit:j,arms:[[-130,-560],[130,-560]]});phone(x,y-485,.42,[-.06,.06,0][i],()=>todo(['#8b7bf0','#8b7bf0','#8b7bf0'][i]));
  for(const d of[-1,1]){el(x+d*87,y-428,28,26);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}});
 bubble(['오늘만 100번째','할 일 앱이네요...'],540,565,pop(pr(t,1.05,.2)),104,0)}
// 원인: "추천 목록" 도장이 똑같은 앱을 찍어낸다
function sC(t){dots('#7d4fc4','#43277f');const P=.72,T0=.35,q=(t-T0)/P,n=Math.floor(q),fr=q-n,end=t>3.55;
 // fr 0: 쾅. 0.35~1: 벨트 이동
 const mv=eo(cl((fr-.35)/.5)),hit=q>=0?Math.exp(-fr*9):0;if(!end&&hit>.05)shake(t,13*hit);
 tx('왜 다 똑같을까?',540,262,130,'#ffe14d',{o:INK,w:30});
 tag('만들 것을 남의 목록에서 골라서',540,428,66,pop(pr(t,1.35,.22)),{b:'#fff',c:INK,r:0});
 // 벨트
 rr(-40,1130,1160,96,48,'#3a3550',INK,14);for(let i=0;i<8;i++){const x=((i*160+(n+mv)*320)%1280+1280)%1280-60;el(x,1178,26,26);g.fillStyle='#8d87a8';g.fill();g.strokeStyle=INK;g.lineWidth=8;g.stroke()}
 for(let i=-3;i<=3;i++){const x=540+(i+(q>=0?mv:0))*320,st=i>0||(i==0&&q>=0);rr(x-135,900,270,230,28,'#fff',INK,12);
  if(st){rr(x-135,900,270,86,28,'#8b7bf0',INK,12);tx('할 일 앱',x,946,62,'#fff');for(let j=0;j<2;j++){rr(x-105,1006+j*56,40,40,8,'#fff',INK,7);rr(x-48,1015+j*56,[130,95][j],22,11,'#d6d0e2')}}else tx('?',x,1022,130,'#c9c2d8')}
 // 도장
 const up=q<0?1:fr<.12?0:fr<.8?eo((fr-.12)/.4):1-ei((fr-.8)/.2),y=L(805,660,cl(up));
 rr(505,470,70,y-470,10,'#b9b4cc',INK,12);rr(300,y-95,480,150,30,'#ff5d6c',INK,15);tx('추천 목록',540,y-16,108,'#fff',{o:INK,w:20});rr(385,y+55,310,38,12,'#33304a',INK,10);
 if(q>=0)pow(540,1000,fr*1.6,'255,225,77');
 // 배포찌가 손잡이를 돌린다 -> 자기 것도 똑같은 걸 깨닫는다
 const re=t>2.75,a=t*8.7;
 if(!re){at(790,1500,1,0,()=>{rr(-30,-20,60,420,14,'#5b5574',INK,12);el(0,0,60,60);g.fillStyle='#ffd84d';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*105,Math.sin(a)*105);g.lineWidth=30;g.stroke();g.strokeStyle='#ffd84d';g.lineWidth=13;g.stroke()})}
 const hx=790+Math.cos(a)*105,hy=1500+Math.sin(a)*105;
 ham(re?540:470,1790,.86,{...JS,t,face:re?'shock':'dead',jit:Math.sin(t*46)*4,ear:re?-8:10,sweat:re,arms:re?[[-150,-215],[150,-215]]:[[-120,-150],[(hx-470)/.86,(hy-1790)/.86]]});
 if(re)at(540,1625,pop(pr(t,2.75,.18)),Math.sin(t*20)*.03,()=>{rr(-125,-85,250,175,24,'#fff',INK,11);rr(-125,-85,250,80,24,'#8b7bf0',INK,11);tx('할 일 앱',0,-42,60,'#fff');for(let j=0;j<2;j++)rr(-95,20+j*34,[180,130][j],20,10,'#d6d0e2')})}
// 단계 머리표
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);let z=104;for(g.font=F(z);g.measureText(s).width>780;g.font=F(z))z-=2;tx(s,-312,5,z,INK,{a:'left'})})}
function pencil(x,y,r,s=1){at(x,y,s,r,()=>{rr(-19,-190,38,150,8,'#ffe14d',INK,10);rr(-19,-215,38,34,8,'#ff8fa8',INK,10);g.beginPath();g.moveTo(-19,-40);g.lineTo(0,0);g.lineTo(19,-40);g.closePath();g.fillStyle='#fff1d8';g.fill();g.stroke()})}
// 해결 1: 공책에 이번 주 불편을 적는다
const NB=[['버스를 눈앞에서 놓침',2.05,.6],['할머니가 약 드셨는지',2.85,.8],['헷갈려 하심',3.8,.5]];
function sD(t){dots('#ff9f7d','#e2586b');head(1,'불편했던 일 적기',t);const Z=4.95,e=t>Z;
 let px=250,py=700,wr=false;
 at(540,790,pop(pr(t,.12,.22)),-.012,()=>{rr(-450,-330,900,660,30,'#e9dcc3',INK,14);rr(-450,-345,900,660,30,'#fffdf3',INK,14);
  for(let i=0;i<9;i++){rr(-400+i*96,-378,24,70,12,'#b9b4cc',INK,8)}
  tx('이번 주 불편했던 일',0,-225,82,'#e2586b');g.fillStyle='#bcd9ee';for(const y of[-62,96,212])g.fillRect(-400,y+48,800,6);
  NB.forEach(([s,a,d],i)=>{const n=Math.ceil(pr(t,a,d)*s.length),Y=[-62,96,212][i];if(i<2&&t>a){el(-392,Y+4,13,13);g.fillStyle=INK;g.fill()}tx(s.slice(0,n),-360,Y,80,i&&e?'#c01a33':INK,{a:'left'});if(t>a){g.font=F(80);px=540-360+g.measureText(s.slice(0,n)).width+6;py=790+Y+34;wr=t<a+d}});
  if(e){const k=eo(pr(t,Z,.35));g.beginPath();g.ellipse(-10,156,428,142,-.02,-2.2,-2.2+TAU*1.03*k);g.strokeStyle='#e0213a';g.lineWidth=15;g.lineCap='round';g.stroke()}});
 ham(e?540:330,1760,.92,{...JS,t,face:t<1.2?'ok':e?'happy':wr?'ok':'smug',rot:t<1.9?-.05:0,lx:8,arms:e?[[-250,-420+Math.sin(t*14)*20],[250,-420-Math.sin(t*14)*20]]:t<1.9?[[-120,-150],[95,-262]]:[[-120,-150],[215,-470+Math.sin(t*30)*10]]});
 if(!e&&t>2.0)pencil(px+6,py+Math.sin(t*40)*6,.5,.95);
 if(t>.4&&t<2.0)for(let i=0;i<3;i++)at(620+i*150,1330-i*70+Math.sin(t*6+i)*14,pop(pr(t,.4+i*.35,.2)),.12+i*.08,()=>tx('?',0,0,120+i*36,'#fff',{o:INK,w:26}));
 if(e)tag('이거다!',845,1165,92,pop(pr(t,Z+.2,.2)),{r:.08})}
// 해결 2: "누구나"를 지우고 한 사람에게 조명
function sE(t){const Z=2.0,on=t>Z;bg(on?'#2a2550':'#5aa9e6',on?'#4c3a7d':'#2f6fc0');
 if(on){g.save();g.beginPath();g.moveTo(560,380);g.lineTo(840,380);g.lineTo(1080,1780);g.lineTo(320,1780);g.closePath();const q=g.createLinearGradient(0,380,0,1780);q.addColorStop(0,'rgba(255,240,170,.75)');q.addColorStop(1,'rgba(255,240,170,.28)');g.fillStyle=q;g.fill();g.restore()}
 floor(1690,on?'#1d1940':'#24579c');if(on){el(700,1745,360,56);g.fillStyle='rgba(255,240,170,.5)';g.fill()}
 // 여러 사람
 const HC=['#8a93a8','#a3a9ba','#7d8599','#99a1b3','#868ea2'];
 for(let i=0;i<5;i++){const x=[130,340,540,740,950][i],k=ei(pr(t,Z-.3+i*.03,.35));if(k<1)ham(x,1500+(i%2)*170+k*900,.6,{tag:'?',hood:HC[i],t:t+i*.7,face:'ok',rot:k*(i%2?1:-1)})}
 if(!on){tag('누구나 쓰는 앱?',540,760,104,pop(pr(t,.45,.2)),{b:'#fff',c:INK});const k=eo(pr(t,1.45,.25));if(k>0){g.strokeStyle='#e0213a';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(130,800);g.lineTo(130+820*k,800-90*k);g.stroke()}}
 else{granny(710,1760,1.0,{t,face:t<3.3?'ok':'happy',lx:t<3.3?-12:0,rot:t<3.3?Math.sin(t*4)*.05:0,ear:0,arms:[t<3.3?[-115,-245]:[-120,-150],[200,-330]]});bottle(710+200,1760-400,.95,.12);
  ham(215,1790,.7,{...JS,t,face:t<3.3?'ok':'happy',lx:14,arms:t<3.3?[[-120,-150],[120,-150]]:[[-120,-150],[270,-440+Math.sin(t*14)*16]]});
  if(t<3.3)bubble(['내가 약을 먹었나?'],590,900,pop(pr(t,Z+.1,.2)),100,120);else tag('우리 할머니 한 명!',540,850,108,pop(pr(t,3.3,.2)))}
 head(2,'겪는 사람 한 명 정하기',t)}
// 해결 3: 기능을 덜어내고 버튼 하나만
const FN=['로그인','친구','채팅','랭킹','달력','테마'];
function sF(t){dots('#2bb8a3','#0e6b73');head(3,'기능 하나만 만들기',t);const C=1.5,B=2.35,PR=3.6,on=t>PR+.12,s=1.12,X=540,Y=750;
 g.fillStyle='#0a525c';g.fillRect(-10,1700,W+20,300);g.fillStyle=INK;g.fillRect(-10,1694,W+20,12);
 phone(X,Y,s*pop(pr(t,.1,.2)),0,()=>{if(t<B){g.fillStyle='#fff';g.fillRect(-172,-270,344,540);tx('이것도 저것도',0,-215,50,INK)}else pillapp(t>PR&&!on,on?pr(t,PR+.12,.25):0)});
 if(t<B)FN.forEach((f,i)=>{const a=C+i*.09,k=pr(t,a,.45),x=X+(i%2?88:-88),y=Y-125+(i>>1)*135,d=i%2?1:-1;if(k>=1)return;at(x+d*900*ei(k),y-Math.sin(k*3.1)*140,pop(pr(t,.3+i*.07,.18)),d*k*3,()=>{rr(-82,-55,164,110,22,['#ffd84d','#ff9d5c','#c79bff'][i%3],INK,9);tx(f,0,4,58,INK)})});
if(t>B&&!on)tag('버튼 하나, 끝!',335,1170,80,pop(pr(t,B+.05,.2)));
 if(t>B)pow(X,Y+40,pr(t,B,.4));if(on)pow(X,Y,pr(t,PR+.12,.45),'255,225,77');
 const sw=t>C&&t<C+.8;
 if(t<B)ham(540,1780,.86,{...JS,t,face:t<C?'panic':'happy',sweat:t<C,rot:sw?Math.sin(t*24)*.07:0,arms:sw?[[-255,-330+Math.sin(t*24)*120],[255,-330-Math.sin(t*24)*120]]:[[-215,-430],[215,-430]]});
 else{const k=eo(pr(t,B,.35));ham(L(540,245,k),1780,.8,{...JS,t,face:'happy',lx:10,arms:on?[[-250,-420+Math.sin(t*14)*20],[250,-420-Math.sin(t*14)*20]]:[[-120,-150],[235,-440]]});
  const g0=eo(pr(t,B+.1,.35)),p=t>PR-.35&&t<PR+.3,gx=L(1400,805,g0);granny(gx,1780,.8,{t,face:on?'happy':'ok',lx:-10,ear:0,arms:[p?[-240,-600]:on?[-225,-400]:[-120,-150],on?[225,-400]:[120,-150]]});
  if(p){const q=t<PR?eo(pr(t,PR-.35,.33)):1-eo(pr(t,PR+.14,.16));at(L(gx-200,X+40,q),L(1300,Y+165,q),1,0,()=>{g.beginPath();g.moveTo(25,30);g.lineTo((gx-190-L(gx-200,X+40,q)),1300-L(1300,Y+165,q));g.strokeStyle=INK;g.lineWidth=70;g.lineCap='round';g.stroke();g.strokeStyle='#a46bc9';g.lineWidth=50;g.stroke();el(0,0,44,42);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke()})}}
 if(on)bubble(['아이고, 먹었구나!'],640,1235,pop(pr(t,PR+.55,.2)),86,110)}
// 전과 후: 휴대폰 두 대 + 그대로 채우는 문장
const RW=[['1','약 먹었는지 헷갈리는','불편'],['2','할머니용','한 명'],['3','체크 앱','기능']];
function sG(t){const Q=1.45,AT=[1.55,3.1,4.05],Z=5.35,e=t>Z;bg('#fff0b8','#ffc58a');
 phone(270,t<Q?600:555,t<Q?1:.86,-.03,()=>{todo(t<Q?'#8b7bf0':'#a9a4b8');if(t>Q){g.fillStyle='rgba(150,145,165,.35)';g.fillRect(-172,-270,344,540)}});
 const k=pop(pr(t,Q,.25));
 if(k>0){phone(815,585,.93*k,.03,()=>pillapp(0,1));pow(800,575,pr(t,Q,.45))}else at(800,600,1,.03,()=>{g.setLineDash([26,22]);rr(-190,-295,380,590,50,null,'#c58a50',10);g.setLineDash([]);tx('?',0,0,220,'#c58a50')});
 for(const[s,x,c,o]of[['전',110,'#e0213a',1],['후',615,'#23a865',k]])if(o>0)at(x,275,o,0,()=>{rr(-72,-58,144,116,58,c,INK,11);tx(s,0,5,88,'#fff')});
 if(t<Q)tag('할 일 앱',540,1030,120,1,{b:'#fff',c:INK});
 else at(540,1090,k,0,()=>{rr(-500,-215,1000,430,44,'#fff',INK,15);RW.forEach((r,i)=>{const y=-135+i*135,on=eo(pr(t,AT[i],.45));g.font=F(88);const w=g.measureText(r[1]).width;g.globalAlpha=.6;g.fillStyle=A3[i];g.fillRect(-362,y+6,(w+12)*on,40);g.globalAlpha=1;rr(-468,y-48,88,96,24,A3[i],INK,9);tx(r[0],-424,5+y,72,INK);tx(r[1],-356,y,88,on>0?INK:'#c9c2cc',{a:'left'})})});
 const p=t<Q?0:t<AT[1]?1:t<AT[2]?2:e?4:3;
 if(e){granny(800,1850,.62,{t,face:'happy',ear:0,rot:Math.sin(t*8)*.04,arms:[[-225,-400+Math.sin(t*14)*20],[225,-400]]});
  tag('오늘 불편했던 일 하나만 적기!',540,1385,68,pop(pr(t,Z,.2)),{r:-.012})}
 ham(e?300:540,e?1850:1800,e?.66:.72,{...JS,t,face:p==0?'dead':'happy',ear:p==0?12:0,rot:p==2||p==4?Math.sin(t*9)*.04:0,arms:[[[-120,-150],[120,-150]],[[-120,-150],[215,-440]],[[-215,-440],[120,-150]],[[-240,-420],[240,-420]],[[-120,-150],[240,-420+Math.sin(t*14)*20]]][p]})}
// 예고: EP.5 발표 날 새로고침
function sH(t){rays('#6fc3ff','#2f62c9',t*.08);pill('다음 EP.5',540,290,76);tx('발표 날, 메일함',540,455,132,'#fff',{o:INK,w:32});tag('1분마다 새로고침',540,635,110,pop(pr(t,1.0,.2)));
 rr(130,790,820,440,40,'#fff',INK,15);rr(130,790,820,110,40,'#ff5d6c',INK,15);tx('받은 메일함',540,848,68,'#fff');
 const n=Math.floor(t/.6),u=t%.6;at(540,1060,1,(n+eo(pr(u,0,.4)))*TAU,()=>{g.beginPath();g.arc(0,0,84,.4,TAU-.5);g.strokeStyle='#3f8cff';g.lineWidth=30;g.lineCap='butt';g.stroke();g.beginPath();g.moveTo(125,-70);g.lineTo(98,20);g.lineTo(28,-42);g.closePath();g.fillStyle='#3f8cff';g.fill()});
 ham(540,1790,.94,{...JS,t,face:t>1?'panic':'shock',jit:Math.sin(t*46)*4,sweat:1,arms:[[-215,-430],[190,-520+(u<.15?-40:0)]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#a58bff','#5a35b8',.1);
 for(const[x,y,r]of[[150,1010,-.12],[930,1010,.12],[120,1400,-.06],[960,1400,.06]])phone(x,y,.62,r,()=>todo('#ff8f5c'));
 ham(540,1640,1.12,{...JS,t:.3,face:'dead',ear:12,arms:[[-150,-190],[150,-190]]});phone(540,1420,.56,0,()=>todo('#ff8f5c'));for(const d of[-1,1]){el(540+d*122,1440,46,43);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=17;g.stroke()}
 pill('EP.4',540,315,76);tx('포트폴리오가',540,475,148,'#fff',{o:INK,w:36});tag('또 투두리스트',540,680,142,1);g.restore()}
S.length=0;S.push([sA,2.9],[sB,3.2],[sC,4.6],[sD,6],[sE,4.6],[sF,5.4],[sG,8.2],[sH,3.2]);
