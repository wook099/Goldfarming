// EP.6 서류 30곳 광탈 -> "만들었습니다" 한 줄에서 빠진 퍼즐 두 조각: 문제, 행동, 결과
const JS={tag:'취준생'},TAU=6.2832,A3=['#ff8f7a','#ffc93c','#4fd08a'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(90+k*150),y+Math.sin(a)*(90+k*150));g.lineTo(x+Math.cos(a)*(130+k*230),y+Math.sin(a)*(130+k*230));g.stroke()}}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,900);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);tx(s,-312,5,92,INK,{a:'left'})})}
// 퍼즐 조각: 위에 홈, 아래에 돌기. 폭 980, 높이 170
const PX=360;
function shape(top,bot){const p=new Path2D(),w=490,h=85,r=26;p.moveTo(-w+r,-h);if(top){p.lineTo(PX-32,-h);p.arc(PX,-h+12,34,Math.PI*1.12,-Math.PI*.12,true)}p.lineTo(w-r,-h);p.arcTo(w,-h,w,-h+r,r);p.lineTo(w,h-r);p.arcTo(w,h,w-r,h,r);if(bot){p.lineTo(PX+32,h);p.arc(PX,h+12,34,-Math.PI*.12,Math.PI*1.12)}p.lineTo(-w+r,h);p.arcTo(-w,h,-w,h-r,r);p.lineTo(-w,-h+r);p.arcTo(-w,-h,-w+r,-h,r);p.closePath();return p}
const LB=['문제','행동','결과'],SN=['게시판 목록이 느려서,','한 번에 20개씩 불러오게 바꿔,','첫 화면이 바로 뜨게 했습니다.'];
function piece(i,x,y,k,r=0,o={}){if(k<=0)return;at(x,y,k,r,()=>{const p=shape(i>0,i<2);g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=24;g.stroke(p);g.fillStyle=o.c||A3[i];g.fill(p);rr(-462,-52,146,104,26,'#fff',INK,9);tx(o.l||LB[i],-389,4,62,INK);
 let z=66;const s=o.s||SN[i];for(g.font=F(z);g.measureText(s).width>745;g.font=F(z))z--;tx(s,-290,8,z,INK,{a:'left'})})}
function hole(i,x,y,k,s){if(k<=0)return;at(x,y,k,0,()=>{const p=shape(i>0,i<2);g.fillStyle='rgba(20,10,50,.45)';g.fill(p);g.setLineDash([26,20]);g.strokeStyle='#ffe14d';g.lineWidth=10;g.stroke(p);g.setLineDash([]);tx(s,-70,6,s=='?'?110:86,'#ffe14d')})}
function sheet(x,y,s,r,f){at(x,y,s,r,()=>{rr(-62,-48,124,96,12,'#fff',INK,9);el(-32,-14,15,15);g.fillStyle='#b9c4da';g.fill();for(let i=0;i<2;i++)rr(-6,-26+i*22,[50,36][i],11,5,'#cfd6e4');rr(-46,16,92,11,5,'#cfd6e4');f&&f()})}
function xx(k,s=1){if(k<=0)return;g.save();g.scale(L(2.4,1,cl(k))*s,L(2.4,1,cl(k))*s);g.globalAlpha=cl(k*1.5);g.strokeStyle='#e0213a';g.lineWidth=19;g.lineCap='round';g.beginPath();g.moveTo(-34,-30);g.lineTo(34,30);g.moveTo(34,-30);g.lineTo(-34,30);g.stroke();g.restore()}
// 휴대폰: 가운데 기준 400x620
function phone(x,y,s,r,f){if(s<=0)return;at(x,y,s,r,()=>{rr(-200,-310,400,620,54,'#33304a',INK,14);g.save();g.beginPath();g.roundRect(-172,-270,344,540,26);g.clip();f();g.restore();rr(-50,-298,100,16,8,'rgba(255,255,255,.35)')})}
function board(on,t){g.fillStyle='#fff';g.fillRect(-172,-270,344,540);g.fillStyle='#ff9d5c';g.fillRect(-172,-270,344,116);tx('게시판',0,-208,76,'#fff',{o:INK,w:14});
 if(on>0)for(let i=0;i<5;i++){const k=eo(pr(on,i*.1,.5)),y=-108+i*80;g.globalAlpha=k;rr(-144,y-24+(1-k)*40,48,48,14,['#ff8f7a','#5cc8ff','#ffc93c','#4fd08a','#c79bff'][i],INK,6);rr(-78,y-21+(1-k)*40,[210,170,200,150,190][i],17,8,'#8d87a8');rr(-78,y+6+(1-k)*40,[130,160,100,140,90][i],12,6,'#d6d0e2');g.globalAlpha=1}
 else{for(let i=0;i<10;i++){const a=i/10*TAU;g.globalAlpha=((i/10-t*.8)%1+1)%1;el(Math.cos(a)*62,Math.sin(a)*62,14,14);g.fillStyle='#5b5574';g.fill()}g.globalAlpha=1;tx('로딩 중...',0,160,70,'#5b5574')}}
// 달팽이: 발 가운데 기준. 로켓을 달면 fast
function snail(x,y,s,t,fast,r=0){at(x,y,s,r,()=>{const w=fast?0:Math.sin(t*3)*8;g.lineJoin='round';g.lineCap='round';
 if(fast){for(const[q,c]of[[1,'#ff5a2e'],[.6,'#ffd23f']]){g.beginPath();g.moveTo(-215,-64*q-52);g.quadraticCurveTo(-300-Math.sin(t*50)*40,-70,-420*q-Math.sin(t*43)*40,-52);g.quadraticCurveTo(-300,-34,-215,64*q-52);g.closePath();g.fillStyle=c;g.fill()}
  rr(-225,-100,330,96,46,'#e9edf6',INK,13);rr(-225,-100,60,96,20,'#e0213a',INK,12)}
 const Y=fast?-88:0;g.translate(0,Y);
 g.beginPath();g.moveTo(-190-w,0);g.quadraticCurveTo(-120,-46,20,-44);g.quadraticCurveTo(80,-60,86,-150);g.quadraticCurveTo(130,-190,172,-150);g.quadraticCurveTo(196,-20,140,0);g.closePath();g.fillStyle='#ffe0a8';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke();
 for(const d of[0,1]){const X=112+d*46,q=Math.sin(t*4+d)*6;g.beginPath();g.moveTo(X,-160);g.lineTo(X+q,-222);g.lineWidth=13;g.stroke();el(X+q,-228,20,21);g.fillStyle='#fff';g.fill();g.lineWidth=9;g.stroke();el(X+q+5,-227,8,9);g.fillStyle=INK;g.fill()}
 g.beginPath();g.arc(140,-100,18,.1,2.4);g.lineWidth=9;g.stroke();
 el(-40,-122,104,98);g.fillStyle='#c77dff';g.fill();g.lineWidth=14;g.stroke();g.beginPath();for(let a=0;a<13;a+=.2){const R=6+a*5.6;g.lineTo(-40+Math.cos(a)*R,-122+Math.sin(a)*R*.94)}g.strokeStyle='#7a35b8';g.lineWidth=11;g.stroke()})}
function hr(x,y,s,o={}){ham(x,y,s,{tag:'담당자',hood:'#4a4f68',...o});at(x,y,s,o.rot||0,()=>{g.strokeStyle=INK;g.lineWidth=13;for(const d of[-1,1])rr(d*98-62,-478,124,100,22,'rgba(255,255,255,.25)',INK,13);g.beginPath();g.moveTo(-37,-432);g.lineTo(37,-432);g.stroke()})}
function failnote(x,y,s,r){at(x,y,s,r,()=>{rr(-165,-105,330,210,18,'#fff',INK,13);rr(-150,-90,300,52,12,'#cfd6e4');tx('불합격',0,28,98,'#e0213a')})}
// 공감 1: 서른 장에 도장이 쏟아진다
function sA(t){const e=.12+30*.055;bg('#ff9a86','#c23f63');const n=cl(Math.floor((t-.1)/.055)+1,0,30);if(t<e+.1)shake(t,5);if(t>e)shake(t,18*Math.exp(-(t-e)*7));
 for(let i=0;i<30;i++){const x=140+(i%6)*160,y=752+(i/6|0)*110;sheet(x,y,1.06,[-.05,.04,.02,-.03,.05,-.02][(i*5)%6],()=>xx(pr(t,.1+i*.055,.1)))}
 floor(1640,'#8a2a4c');const d=t>e;
 ham(540,1800,.86,{...JS,t,face:d?'dead':t<.5?'ok':'shock',jit:Math.sin(t*50)*5,ear:d?16:0,sweat:!d&&t>.5,sy:d?.95:1,arms:d?[[-140,-60],[140,-60]]:[[-215,-430],[215,-430]]});
 pill('EP.6',540,250);tx('서류 '+30+'곳',540,395,150,'#fff',{o:INK,w:34});tag('광탈',540,568,124,1+.12*Math.exp(-t*8)+(d?.12*Math.exp(-(t-e)*8):0));
 }
// 공감 2: 던진 지원서가 부메랑처럼 돌아온다
function plane(x,y,s,r){at(x,y,s,r,()=>{g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=13;for(const[p,c]of[[[[-150,-70],[170,0],[-90,30]],'#fff'],[[[-90,30],[170,0],[-60,95]],'#cfd9ec']]){g.beginPath();p.forEach(q=>g.lineTo(...q));g.closePath();g.fillStyle=c;g.fill();g.stroke()}})}
function sB(t){const T0=.45,Z=1.5,hit=t>Z;bg('#a6e6ff','#5fb2f0');for(let i=0;i<4;i++){const x=((i*330-t*60)%1320+1320)%1320-120,y=[620,820,700,930][i];g.fillStyle='rgba(255,255,255,.75)';for(const q of[[-60,10,55],[0,-18,70],[66,12,52]]){el(x+q[0],y+q[1],q[2],q[2]*.7);g.fill()}}
 if(hit)shake(t,20*Math.exp(-(t-Z)*7));floor(1600,'#3f9d6a');
 if(!hit)tx('31번째, 출발!',540,320,134,'#fff',{o:INK,w:32});
 const th=t<T0;ham(430,1740,1.05,{...JS,t,face:hit?(t>2.3?'dead':'shock'):'happy',jit:Math.sin(t*50)*5,ear:hit?12:-6,rot:hit?-.1*Math.exp(-(t-Z)*3)-.02:th?-.08:.07,sweat:hit,arms:th?[[-215,-400],[-60,-640]]:hit?[[-215,-330],[215,-330]]:[[-120,-150],[270,-430]]});
 if(!hit){const X=430-63;if(th)plane(X+20,1030,1,-.25);else if(t<1.05){const k=(t-T0)/.6;plane(L(X+20,1500,k),1030-Math.sin(k*2.4)*230,1,L(-.3,.25,k))}else{const k=(t-1.05)/.45;plane(L(1450,520,ei(k)*.4+k*.6),L(800,1130,k),1,Math.PI-.35);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=12;g.lineCap='round';for(let i=0;i<3;i++){const x=L(1450,520,k);g.beginPath();g.moveTo(x+190,L(800,1130,k)-120+i*60);g.lineTo(x+420,L(800,1130,k)-230+i*60);g.stroke()}}}
 else{failnote(440,1165,L(1.4,1,eo(pr(t,Z,.15))),.06+Math.sin(t*5)*.015);pow(440,1165,pr(t,Z,.4));bubble(['벌써 왔어요...?'],560,760,pop(pr(t,Z+.2,.2)),104,-60)}}
// 원인: 퍼즐 세 조각 중 두 조각이 비어 있다
function sC(t){dots('#6a58c9','#2f2670');const P=.35;if(t>P)shake(t,12*Math.exp(-(t-P)*9));tx('뭐가 빠졌을까?',540,262,130,'#ffe14d',{o:INK,w:30});
 tag('무엇을 만들었는지만 적어서',540,428,70,pop(pr(t,1.4,.22)),{b:'#fff',c:INK,r:0});
 const a=2.95,b=3.6;hole(0,540,635,pop(pr(t,.5,.2))*(1+.05*Math.exp(-Math.abs(t-a)*7)),t>a?'왜 만들었어요?':'?');hole(2,540,975,pop(pr(t,.6,.2))*(1+.05*Math.exp(-Math.abs(t-b)*7)),t>b?'그래서 뭐가 달라졌죠?':'?');
 piece(1,540,L(300,805,ei(pr(t,.1,.25))),t>.1?1:0,0,{c:'#d9d5e6',s:'게시판을 만들었습니다.',l:'한 일'});
 const q=t>a;floor(1690,'#211a54');
 hr(790,1800,.8,{t,face:'ok',rot:q?Math.sin(t*5)*.04:0,lx:q?-6:-12,arms:q?[[-215,-470+Math.sin(t*12)*14],[120,-150]]:[[-120,-150],[115,-250]]});
 ham(290,1800,.8,{...JS,t,face:t<1.4?'smug':q?'shock':'ok',jit:-5,ear:q?10:0,sweat:q,lx:10,arms:t<1.4?[[-215,-85],[215,-85]]:q?[[-210,-400],[210,-400]]:[[-120,-150],[110,-245]]})}
// 해결 1 문제: 달팽이보다 느린 게시판
function sD(t){dots('#ffb866','#e36a35');head(1,'문제: 불편했던 점',t);const P=2.55,e=t>P;floor(1060,'#b84d22');
 phone(600,735,.98*pop(pr(t,.08,.2)),.03,()=>board(0,t));snail(L(60,215,t/5),1068,1.15,t,0);
 if(!e)ham(540,1780,.92,{...JS,t,face:t<1.1?'ok':'dead',lx:4,ear:t<1.1?0:12,rot:Math.sin(t*10)*.025,arms:t<1.1?[[-120,-150],[200,-420]]:[[-70,-215],[70,-215]]});
 else ham(540,1830,.74,{...JS,t,face:'happy',rot:Math.sin(t*8)*.04,arms:[[-215,-560],[215,-560]]});
 pow(540,1235,pr(t,P+.2,.4));piece(0,L(-700,540,eo(pr(t,P,.3))),1235,e?1:0,-.015);}
// 해결 2 행동: 전부 나르기 -> 20개씩 나르기
function bar(x,y,r,c='#fff'){at(x,y,1,r,()=>{rr(-170,-22,340,44,10,c,INK,9);rr(-140,-6,150,12,6,'#cfd6e4')})}
function sE(t){dots('#38c29a','#0f665c');head(2,'행동: 내가 한 일',t);const Z=1.75,P=2.6,on=t>Z;floor(1660,'#0a4a44');const HX=on?540:540+Math.sin(t*3.4)*45,Y=1118;
 if(on)shake(t,14*Math.exp(-(t-Z)*8));
 const pk=pr(t,Z,.7);if(pk<1)for(let i=0;i<14;i++){const lean=Math.sin(t*3.4+.4)*i*i*.75,d=i%2?1:-1;bar(HX+lean+d*pk*(500+i*40),Y-24-i*44-Math.sin(pk*3.1)*120+pk*pk*700,Math.sin(t*3.4+.4)*.012*i+d*pk*2,['#fff','#ffe7b0','#dff1ff'][i%3])}
 if(!on)at(HX+Math.sin(t*3.4+.4)*30,Y-300,1,-.03+Math.sin(t*3.4)*.05,()=>{rr(-160,-66,320,132,24,'#e0213a',INK,12);tx('글 전부',0,5,92,'#fff')});
 ham(HX,1755,1.0,{...JS,t,face:on?'happy':'panic',legs:1,sweat:!on,sy:on?1:.94,rot:on?Math.sin(t*8)*(t>3.7?.05:.03):Math.sin(t*3.4)*.05,arms:t>3.7?[[-265,-330+Math.sin(t*14)*45],[60,-640]]:[[-150,-615],[150,-615]]});
 if(on){const k=pop(pr(t,Z+.1,.2)),b=Math.sin(t*8)*6;at(HX,Y+b,k,Math.sin(t*8)*.03,()=>{for(let i=0;i<4;i++)bar(0,-46-i*44,0,['#fff','#ffe7b0','#dff1ff','#fff'][i]);rr(-230,-24,460,40,18,'#ffc93c',INK,11);rr(-135,-178,270,118,24,'#fff',INK,11);tx('20개씩',0,-115,84,'#0f7a55')});for(const d of t>3.7?[.4]:[-1,1]){el(HX+d*150,1140+b,42,38);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke()}}
 pow(540,560,pr(t,P+.2,.4));piece(1,L(1780,540,eo(pr(t,P,.3))),560,t>P?1:0,.015);}
// 해결 3 결과: 바로 뜨는 화면, 로켓 달팽이
function sF(t){const O=1.3,P=2.35,on=t>O;dots('#55acff','#2450b0');head(3,'결과: 달라진 점',t);floor(1095,'#1a3b8a');
 phone(300,745,1.02*pop(pr(t,.08,.2)),-.03,()=>board(on?pr(t,O,.35):0,t));if(on)pow(300,760,pr(t,O,.45),'255,225,77');
 ham(780,1110,.86,{...JS,t,face:on?'happy':'ok',lx:on?0:-12,ear:on?-6:0,arms:!on?[[-120,-150],[120,-150]]:t<P?[[-250,-420],[215,-430]]:t<3.9?[[-215,-430+Math.sin(t*14)*25],[215,-430-Math.sin(t*14)*25]]:[[-120,-150],[215,-470]]});
 if(!on)bubble(['눌러 볼까?'],765,555,pop(pr(t,.25,.2)),70);
 if(t>O+.1){const k=eo(pr(t,O+.1,.8));g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=12;g.lineCap='round';for(let i=0;i<5;i++){const x=1080-((t*1900+i*330)%1500);g.beginPath();g.moveTo(x,1580+i*62);g.lineTo(x+170,1580+i*62);g.stroke()}snail(L(260,640,k)+Math.sin(t*6)*25,1845+Math.sin(t*9)*14,.88,t,1,-.05+Math.sin(t*7)*.03)}
 else snail(L(200,260,t/O),1845,.88,t,0);
 pow(540,1245,pr(t,P+.2,.4));piece(2,L(-700,540,eo(pr(t,P,.3))),1245,t>P?1:0,-.012);tag('숫자는 직접 잰 것만!',540,1440,82,pop(pr(t,4.15,.2)))}
// 전과 후: 조각 세 개가 맞물려 한 문장이 된다
const GT=[1.7,3.05,4.95];
function sG(t){const Z=6.85,e=t>Z,n=GT.filter(a=>t>a+.2).length;bg('#fff2c2','#ffc98f');GT.forEach(a=>{if(t>a+.2)shake(t,9*Math.exp(-(t-a-.2)*10))});
 at(540,310,1,0,()=>{rr(-490,-92,980,184,36,'#ffe3e0',INK,13);rr(-462,-52,120,104,40,'#e0213a',INK,9);tx('전',-402,5,76,'#fff');tx('게시판을 만들었습니다.',-315,6,76,t>1.45?'#a3777d':INK,{a:'left'});const c=eo(pr(t,1.35,.3));if(c>0){g.beginPath();g.moveTo(-325,8);g.lineTo(-325+c*625,8);g.strokeStyle='#e0213a';g.lineWidth=12;g.stroke()}});
 at(540,497,pop(pr(t,1.5,.2)),0,()=>{rr(-462,-54,120,108,40,'#23a865',INK,9);tx('후',-402,5,76,'#fff')});
 GT.forEach((a,i)=>pow(540,655+i*170,pr(t,a+.2,.35),'255,120,60'));
 for(let q=0;q<2;q++)for(let i=0;i<3;i++){const a=GT[i],k=ei(pr(t,a,.2)),y=655+i*170;if(t>a){if(q)piece(i,540,L(y+(i?260:-260),y,k),1)}else if(t>1.5&&!q)at(540,y,1,0,()=>{g.setLineDash([26,20]);g.strokeStyle='#d9a566';g.lineWidth=9;g.stroke(shape(i>0,i<2));g.setLineDash([]);tx(LB[i],-389,4,66,'#d9a566')})}
 tag('오늘은 한 줄만 고쳐 쓰기!',540,1205,82,pop(pr(t,Z,.2)));
 const AR=[[[-140,-60],[140,-60]],[[-215,-470],[120,-150]],[[-120,-150],[215,-470]],[[-225,-440],[225,-440]]][n];
 ham(540,1830-(e?Math.abs(Math.sin(t*8))*20:0),.8,{...JS,t,face:n?'happy':'dead',ear:n?0:14,rot:n&&!e?Math.sin(t*7)*.035:0,arms:e?[[-250,-420+Math.sin(t*14)*22],[250,-420-Math.sin(t*14)*22]]:AR})}
// 예고: EP.7 똑같은 내용을 또 입력
function sH(t){dots('#ff9dc6','#c8447f');pill('다음 EP.7',540,270,76);tx('이력서 올렸는데',540,430,126,'#fff',{o:INK,w:32});tag('또 입력하래',540,605,122,pop(pr(t,1.25,.2)));
 rr(120,745,840,560,40,'#fff',INK,15);rr(120,745,840,130,40,'#23a865',INK,14);tx('이력서 첨부 완료',540,812,76,'#fff');
 ['이름','학교','자격증'].forEach((s,i)=>{const k=pop(pr(t,1.25+i*.22,.18)),y=950+i*122;if(k>0)at(540,y,k,0,()=>{tx(s,-375,4,66,INK,{a:'left'});rr(-140,-46,510,92,18,'#ffe9ee','#e0213a',9);if((t*2.5+i*.3)%1<.55)rr(-112,-28,8,56,3,'#e0213a')})});
 const b=t>1.25;ham(540,1860,.88,{...JS,t,face:b?'shock':'happy',jit:Math.sin(t*46)*4,sweat:b,arms:b?[[-215,-420],[215,-420]]:[[-250,-430],[250,-430]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#ff9a86','#c23f63');g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 for(let i=0;i<30;i++)sheet(110+(i%6)*172,890+(i/6|0)*150,1.2,[-.08,.06,.03,-.05,.08,-.03][(i*5)%6],()=>xx(1));
 ham(540,1660,1.15,{...JS,t:.3,face:'dead',ear:14,arms:[[-140,-60],[140,-60]]});failnote(540,1010,.95,.05);
 pill('EP.6',540,315,76);tx('서류 30곳',540,480,170,'#fff',{o:INK,w:38});tag('광탈',540,700,170,1);g.restore()}
S.length=0;S.push([sA,2.9],[sB,2.9],[sC,5.1],[sD,4.6],[sE,5.2],[sF,5.6],[sG,8.4],[sH,3.4]);
