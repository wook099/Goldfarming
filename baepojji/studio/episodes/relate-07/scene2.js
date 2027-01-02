// EP.13 "마지막으로 질문 있으신가요?" -> 하얘진 면접실, 눈보라 머릿속, 시소(대답 30장, 질문 0장), 질문 단어장 세 장, 들은 건 빼고 하나 묻기
const JS={tag:'취준생'},TAU=6.2832,A3=['#ffb443','#5cc8ff','#4fd08a'];
function dots(a,b,c='rgba(255,255,255,.08)'){bg(a,b);g.fillStyle=c;for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function rays(a,b,c,y=1250,r=0){bg(a,b);g.fillStyle=c;for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,y);g.arc(540,y,1900,i*TAU/28+r,(i+1)*TAU/28+r);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function floor(y,a,b){g.fillStyle=a;g.fillRect(-100,y,W+200,1200);g.fillStyle=b;g.fillRect(-100,y,W+200,34);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function pow(x,y,k,c='255,255,255',s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130)*s,y+Math.sin(a)*(70+k*130)*s);g.lineTo(x+Math.cos(a)*(110+k*210)*s,y+Math.sin(a)*(110+k*210)*s);g.stroke()}}
const hop=(t,v,a)=>Math.abs(Math.sin(t*v))*a;
const line=(c,w,...p)=>{g.beginPath();p.forEach(q=>g.lineTo(...q));g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()};
function boss(x,y,s,o={}){ham(x,y,s,{tag:'면접관',hood:'#4a4f68',...o});at(x,y,s,o.rot||0,()=>{for(const d of[-1,1])rr(d*98-62,-478,124,100,22,'rgba(255,255,255,.25)',INK,13);line(INK,13,[-37,-432],[37,-432])})}
// 면접실: 화분, 창, 면접관 책상
function room(t,o={}){bg('#ffc2a1','#f58a72');rr(70,1010,270,330,18,'#d8f2ff','#fff',22);g.save();g.beginPath();g.rect(82,1022,246,306);g.clip();for(let i=0;i<3;i++){el(((i*170+t*26)%420),1100+i*70,58,24);g.fillStyle='#fff';g.fill()}g.restore();
 floor(1520,'#a34b4d','#c9655c');
 boss(805,1500,.78,{t,face:o.bf||'ok',lx:-9,rot:o.br||0,arms:[[-120,-150],[120,-150]]});
 rr(560,1390,560,70,16,'#fff1dc',INK,13);rr(600,1460,480,210,8,'#e8b98c',INK,13);
 at(735,1368,1,-.05,()=>{rr(-95,-34,190,52,10,'#fff',INK,9);g.fillStyle='#b9b3c8';g.fillRect(-68,-18,120,8);g.fillRect(-68,-2,84,8)})}
// 공감 1: 다 끝난 줄 알았는데
function sA(t){const Q=1.1,Z=2.2,e=t>Q,z=t>Z;if(z)shake(t,10*Math.exp(-(t-Z)*8));
 room(z?0:t,{bf:'happy'});
 ham(300,1710-(e?0:hop(t,9,24)),.95,{...JS,t:z?0:t,face:e?'shock':'happy',jit:z?0:Math.sin(t*50)*5,bag:1,legs:!e,ear:e?-12:0,sweat:e&&!z,rot:e?0:-.05,lx:8,arms:z?[[-215,-430],[215,-430]]:e?[[-80,-250],[80,-250]]:[[-250,-330],[250,-330]]});
 if(z){const k=eo(pr(t,Z,.3));g.save();g.globalCompositeOperation='saturation';g.globalAlpha=k;g.fillStyle='#808080';g.fillRect(-100,-100,W+200,H+200);g.globalCompositeOperation='source-over';g.globalAlpha=k*.72;g.fillStyle='#fff';g.fillRect(-100,-100,W+200,H+200);g.restore()}
 pill('EP.13',540,250);tx('마지막으로',540,382,128,'#fff',{o:INK,w:32});
 at(540,568,1+.07*Math.exp(-t*8),0,()=>{rr(-490,-98,980,196,70,'#2b3350',INK,14);g.beginPath();g.moveTo(190,92);g.lineTo(290,178);g.lineTo(300,92);g.closePath();g.fillStyle='#2b3350';g.fill();tx('질문 있으신가요?',0,6,126,'#fff')});
 tag('머릿속이 하얘짐',540,845,124,pop(pr(t,Z+.05,.2)),{b:'#fff',c:INK})}
// 공감 2: 머릿속은 눈보라
function snowcap(k){g.beginPath();g.moveTo(-165,26);g.bezierCurveTo(-170,-70*k,-90,-130*k,0,-135*k);g.bezierCurveTo(90,-130*k,170,-70*k,165,26);g.quadraticCurveTo(110,58,60,26);g.quadraticCurveTo(0,62,-60,26);g.quadraticCurveTo(-110,58,-165,26);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.lineJoin='round';g.stroke()}
function sB(t){const S=1.0;bg('#f4f9ff','#cfe0f4');for(let i=0;i<4;i++){g.beginPath();g.ellipse(i*360-20,1660,420,210+(i%2)*90,0,Math.PI,0);g.fillStyle=i%2?'#e3edf9':'#d8e5f5';g.fill()}g.fillStyle='#fff';g.fillRect(-100,1600,W+200,500);g.fillStyle='#c3d3ea';g.fillRect(-100,1596,W+200,9);
 const sh=Math.sin(t*46)*5;ham(655+sh,1690,1.08,{...JS,t,face:'dead',ear:12,rot:Math.sin(t*3)*.02,arms:[[-70,-215],[70,-215]]});
 // 머리 위에 쌓이는 눈
 const k=L(.45,1,eo(pr(t,0,2.4)));at(655+sh,1690-1.08*588,1,0,()=>snowcap(k));
 for(let i=0;i<70;i++){const v=700+(i%5)*190,x=((i*263-t*v)%1300+1300)%1300-100,y=(i*149+t*(260+i%4*60))%1900,r=8+i%4*4;el(x,y,r*1.5,r);g.fillStyle='#fff';g.fill();g.strokeStyle='rgba(120,150,195,.55)';g.lineWidth=4;g.stroke()}
 tx('지금 내 머릿속',540,300,128,'#fff',{o:INK,w:32});
 // 텅 빈 표지판
 at(215,1620,1,-.05+Math.sin(t*9)*.03,()=>{rr(-16,-470,32,480,8,'#b9794a',INK,11);rr(-165,-560,330,170,20,'#ffe9bd',INK,13);tx('질문',-70,-472,76,INK);tx('0개',76,-472,76,'#e0213a')});
 bubble(['어... 집에','가도 되나요?'],560,800,pop(pr(t,S-.1,.2)),112,120)}
// 원인: 시소. 대답만 잔뜩, 질문은 0장
function sC(t){const P=1.5,e=t>P;dots('#2b6c8c','#12304f');floor(1620,'#0c2139','#1c4a68');if(e)shake(t,16*Math.exp(-(t-P)*7));
 const top=()=>{tx('왜 하얘졌을까?',540,285,134,'#ffe14d',{o:INK,w:32})};tag('대답만 준비하고 질문은 안 해서',540,450,72,pop(pr(t,P+.15,.22)),{b:'#fff',c:INK,r:0});
 const q=t-P,r=e?-.27*(1-Math.exp(-q*9)*Math.cos(q*16)):Math.sin(t*3)*.02,X=540,Y=1440,end=d=>[X+Math.cos(r)*d,Y+Math.sin(r)*d];
 g.beginPath();g.moveTo(X,Y+5);g.lineTo(X-120,1622);g.lineTo(X+120,1622);g.closePath();g.fillStyle='#ffb443';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.lineJoin='round';g.stroke();
 at(X,Y,1,r,()=>{rr(-470,-24,940,48,22,'#ff6f61',INK,14);el(0,0,20,20);g.fillStyle='#ffe14d';g.fill();g.stroke()});
 // 대답 카드 더미
 for(let i=0;i<9;i++){const k=ei(pr(t,P-.55+i*.06,.3));if(k<=0)continue;at(X,Y,1,r,()=>at(-285+i*16+(i*37%15-7),L(-1300,-52-i*44,k),1,(i*53%9-4)*.012,()=>{rr(-165,-20,330,42,8,i%2?'#fff':'#ffeec9',INK,9)}))}
 tag('대답 30장',262,1055,92,pop(pr(t,P+.35,.2)),{b:'#5cc8ff',c:INK,r:-.04});top();
 const[hx,hy]=end(315),fly=e?Math.max(0,Math.sin(pr(t,P,.55)*Math.PI))*120:0;
 ham(hx,hy-26-fly,.66,{...JS,t,face:e?(t>P+1.5?'dead':'panic'):'ok',lx:-9,sweat:e&&t<P+1.5,rot:e?r*.55:0,arms:e?[[-225,-400],[225,-400]]:[[-120,-150],[120,-150]]});
 tag('질문 0장',hx-10,800,92,pop(pr(t,P+.75,.2)),{r:.04})}
// 질문 단어장: 고리에 달린 카드가 한 장씩 넘어온다
function card(n,lb,ls,why,t,z=92){const k=pr(t,0,.28),f=pop(k);for(let i=3-n;i>0;i--)at(540+i*12,250+i*14,1,i*.012,()=>rr(-480,0,960,560,40,A3[(n-1+i)%3],INK,13));
 at(540,250,[1,Math.max(.02,f)],0,()=>{rr(-480,0,960,560,40,'#fff',INK,15);g.save();g.beginPath();g.roundRect(-473,7,946,146,[33,33,0,0]);g.clip();g.fillStyle=A3[n-1];g.fillRect(-480,0,960,153);g.restore();g.fillStyle=INK;g.fillRect(-476,150,952,11);
  el(-300,80,54,54);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-300,86,82,INK);tx(lb,-215,84,108,INK,{a:'left'});tx('질문 단어장',440,86,58,INK,{a:'right'});
  ls.forEach((l,i)=>{const a=pr(t,.75+i*.45,.45);tx(l.slice(0,Math.ceil(a*l.length)),0,235+i*122,z,INK)});
  const w=pop(pr(t,2.0,.22));if(w>0)at(0,482,w,0,()=>{g.font=F(62);const q=g.measureText(why).width+70;rr(-q/2,-47,q,94,47,'#e9f8ef');tx(why,0,4,62,'#1c7d50')})});
 // 고리
 el(540-425,262,30,46);g.strokeStyle=INK;g.lineWidth=27;g.stroke();g.strokeStyle='#dfe4ee';g.lineWidth=12;g.stroke()}
// 1 일: 석 달 길을 걸어 본다
function sD(t){bg('#86d3ff','#e4f7ff');el(900,930,80,80);g.fillStyle='#ffe14d';g.fill();const mv=Math.min(t,3.9)*185;
 for(let i=0;i<5;i++){const x=((i*420-mv*.3)%2100+2100)%2100-420;g.beginPath();g.ellipse(x,1480,330,250+(i%2)*90,0,Math.PI,0);g.fillStyle=i%2?'#7fcf8a':'#64bd79';g.fill()}
 floor(1470,'#4da35f','#8edb8b');g.fillStyle='#f0d49a';g.fillRect(-100,1590,W+200,190);g.fillStyle=INK;g.fillRect(-100,1586,W+200,9);g.fillRect(-100,1776,W+200,9);
 ['한 달','두 달','석 달'].forEach((s,i)=>{const x=820+i*330-mv,near=x<775;at(x,1580,1,0,()=>{rr(-13,-270,26,275,6,'#b9794a',INK,10);rr(-125,-390,250,136,18,near?A3[0]:'#fff',INK,12);tx(s,0,-318,78,INK)});if(near)pow(x,1255,pr(mv-(45+i*330),0,80),'255,255,255',.8)});
 const w=t<3.9;ham(330,1730-(w?hop(t,8,20):0),.84,{...JS,t,face:t>1?'happy':'ok',lx:9,bag:1,legs:w,rot:w?Math.sin(t*8)*.03:0,arms:w?[[-225,-250-Math.sin(t*8)*50],[225,-250+Math.sin(t*8)*50]]:[[-120,-150],[250,-420]]});
 card(1,'일',['입사 후 첫 석 달 동안','어떤 일을 맡게 되나요?'],'내가 할 일이 보여요',t)}
// 2 팀: 서로 코드를 봐준다
function sE(t){dots('#9a7bf2','#5a3fc4');floor(1640,'#33217f','#4b34a6');const C1=1.7,C2=2.6;
 rr(500,1560,80,90,6,'#b9bfd1',INK,12);rr(420,1632,240,34,14,'#cfd3e2',INK,12);rr(215,900,650,670,34,'#dfe3ef',INK,15);rr(250,935,580,590,18,'#1d1a2b',INK,10);
 const B=[[0,330,'#ffb443'],[50,400,'#8ff5bb'],[50,260,'#5cc8ff'],[100,300,'#8ff5bb'],[50,180,'#ff9aa5'],[0,120,'#ffb443']];B.forEach((b,i)=>{const k=pr(t,.1+i*.1,.25);if(k>0)rr(290+b[0],985+i*84,b[1]*k,34,17,b[2])});
 if(t>C1){rr(276,1052,500,70,16,null,'#ffe14d',9)}if(t>C2){rr(276,1304,330,70,16,null,'#ff9aa5',9)}
 const a=t>C1,b=t>C2;
 ham(170,1760-(b?hop(t,8,16):0),.66,{...JS,t,face:b?'happy':'ok',lx:9,rot:Math.sin(t*4)*.02,arms:[[-120,-150],b?[215,-430]:[120,-150]]});
 const mx=L(0,-26,eo(pr(t,C1-.3,.3)))+Math.sin(t*5)*6,my=L(0,90,eo(pr(t,C2-.3,.3)));
 ham(905,1760,.66,{tag:'선배',hood:'#2fa37c',t,face:a?'happy':'ok',lx:-9,arms:[[-235+mx,-470+my],[120,-150]]});
 at(905+(-235+mx)*.66,1760+(-470+my)*.66-30,1,-.5,()=>{rr(-13,20,26,110,10,'#b9794a',INK,10);el(0,-40,66,66);g.fillStyle='rgba(190,235,255,.5)';g.fill();g.strokeStyle=INK;g.lineWidth=24;g.stroke();g.strokeStyle='#ffe14d';g.lineWidth=9;g.stroke()});
 bubble(['이 이름 좋네요!'],735,1275,pop(pr(t,C1,.2))*(t<C2?1:0),66,90);bubble(['여긴 왜 이렇게?'],735,1290,pop(pr(t,C2,.2)),66,90);
 card(2,'팀',['코드 리뷰는','어떻게 하시나요?'],'코드 리뷰: 서로 코드 봐주기',t,104)}
// 3 성장: 책 화분에 물을 준다
function sF(t){bg('#fff0a8','#ffd05e');for(let i=0;i<6;i++){g.beginPath();g.ellipse(i*220,1560,150,120+(i%3)*50,0,Math.PI,0);g.fillStyle='#b9d95f';g.fill()}floor(1550,'#7a9c3d','#a7cc55');
 const G=.9,k=eo(pr(t,G+.3,2.4)),bl=pop(pr(t,3.1,.35)),X=850,Y=1480;
 // 책 화분
 [['#ff6f61',0,300],['#5cc8ff',14,270],['#fff',-8,290]].forEach((b,i)=>rr(X-b[2]/2+b[1],Y+150-i*62,b[2],62,10,b[0],INK,12));rr(X-115,Y-86,230,112,16,'#e58a4e',INK,13);rr(X-135,Y-116,270,48,14,'#f2a566',INK,13);
 const top=Y-116-k*330,sw=Math.sin(t*3)*12*k;if(k>0){for(const[c,w]of[[INK,36],['#3fae5c',16]]){g.beginPath();g.moveTo(X,Y-116);g.quadraticCurveTo(X-20,(Y-116+top)/2,X+sw,top);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke()}
  [[.35,-1],[.6,1],[.82,-1]].forEach(([p,d])=>{const q=pop(pr(k,p,.18));if(q>0)at(X-8,L(Y-116,top,p),q,d*-.45,()=>{el(d*62,0,62,30);g.fillStyle='#5fd07a';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()})});
  if(bl>0)at(X+sw,top-20,bl,Math.sin(t*2)*.1,()=>{for(let i=0;i<6;i++){el(Math.cos(i/6*TAU)*62,Math.sin(i/6*TAU)*62,42,42);g.fillStyle='#ff8fb0';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}el(0,0,44,44);g.fillStyle='#ffe14d';g.fill();g.stroke()});pow(X+sw,top-20,pr(t,3.15,.4))}
 const p=t>G&&t<3.1,tl=p?.38:0,cx=535,cy=1330;ham(270,1760-(t>3.1?hop(t,9,26):0),.88,{...JS,t,face:t>G?'happy':'ok',lx:9,rot:p?.05:0,arms:t>3.1?[[-250,-420],[250,-420]]:[[-120,-150],[255,-430]]});
 if(t<3.2)at(cx,cy,1,tl,()=>{line(INK,44,[80,30],[190,-60]);line('#5cc8ff',20,[80,30],[190,-60]);el(200,-72,42,26,-.6);g.fillStyle='#8fdcff';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.beginPath();g.arc(-95,10,58,1.2,5);g.lineWidth=36;g.stroke();g.strokeStyle='#5cc8ff';g.lineWidth=14;g.stroke();rr(-95,-65,190,150,26,'#5cc8ff',INK,13)});
 if(p)for(let i=0;i<9;i++){const q=(t*2.2+i/9)%1;el(L(752,822,q)+(i%3)*14-14,L(1352,1385,q)+q*q*10,8,13);g.fillStyle='#4fb4ef';g.fill()}
 card(3,'성장',['먼저 공부해 두면','좋은 게 있을까요?'],'준비할 것이 보여요',t,104)}
// 전과 후: 같은 면접실, 하얀 나와 단어장 든 나
const LN=[['일','첫 석 달 동안 어떤 일을 맡나요?'],['팀','코드 리뷰는 어떻게 하시나요?'],['성장','먼저 공부할 게 있을까요?']];
function ring(x,y,r,s=1){at(x,y,s,r,()=>{for(let i=2;i>=0;i--)at(0,0,1,i*.16-.1,()=>{rr(-60,-8,120,150,14,i?A3[i]:'#fff',INK,10);if(!i){g.fillStyle=A3[0];g.fillRect(-54,-2,108,38);g.fillStyle=INK;g.fillRect(-36,60,72,10);g.fillRect(-36,90,50,10)}});el(0,-8,16,22);g.strokeStyle=INK;g.lineWidth=17;g.stroke();g.strokeStyle='#dfe4ee';g.lineWidth=7;g.stroke()})}
function sG(t){const Q=2.0,X1=3.7,X2=5.4,Z=7.9,on=t>Q,e=t>Z;g.save();g.translate(0,80);room(on?t:0,{bf:on?'happy':'ok',br:t>X2&&t<Z?Math.sin(t*9)*.035:0});
 if(!on){ham(300,1710,.95,{...JS,t:0,face:'shock',ear:-12,arms:[[-215,-430],[215,-430]]});g.save();g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(-100,-100,W+200,H+200);g.globalCompositeOperation='source-over';g.globalAlpha=.66;g.fillStyle='#fff';g.fillRect(-100,-100,W+200,H+200);g.restore()}
 else{pow(300,1400,pr(t,Q,.45),'255,255,255',1.5);const P=t<X1?[[-215,-430],[235,-400]]:t<X2?[[-70,-250],[215,-300]]:e?[[-250,-420],[250,-420]]:[[-120,-150],[245,-420]],s=.92;
  ham(300,1740-(e?hop(t,8,26):0),s,{...JS,t,face:t<X1||t>X2?'happy':'ok',lx:8,rot:t<X1?Math.sin(t*6)*.03:0,arms:P});ring(300+P[1][0]*s,1740-(e?hop(t,8,26):0)+P[1][1]*s-40,.15+Math.sin(t*5)*.06,1)}g.restore();
 at(540,320,pop(pr(t,.02,.18)),0,()=>{rr(-490,-90,980,180,38,on?'#e4dde0':'#fff',INK,13);rr(-460,-45,140,90,45,'#e0213a');tx('전',-390,3,66,'#fff');tx('어... 없습니다',75,5,112,on?'#857d8d':INK);if(on)line('#e0213a',12,[-225,10],[-225+600*eo(pr(t,Q+.1,.35)),10])});
 const k=pop(pr(t,Q,.25));if(k>0)at(540,715,k,0,()=>{rr(-505,-280,1010,560,44,'#fff',INK,15);rr(-470,-250,140,90,45,'#23a865');tx('후',-400,-202,66,'#fff');tx('네, 있습니다!',-300,-200,96,'#1c7d50',{a:'left'});
  LN.forEach((r,i)=>{const y=-82+i*128,off=i==1&&t>X1+.35,pk=i==0&&t>X2,q=pk?1+.03*Math.max(0,Math.sin(pr(t,X2,.35)*Math.PI)):1;at(0,y,q,0,()=>{rr(-482,-56,964,112,24,pk?'#fff0c4':off?'#eceaf0':'#f6f4fa',pk?'#ffb443':null,10);rr(-468,-42,136,84,20,off?'#cfcbd8':A3[i],INK,8);tx(r[0],-400,4,58,INK);tx(r[1],-312,4,58,off?'#8b8598':INK,{a:'left'});
   if(i==1){const a=pop(pr(t,X1+.3,.18));if(a>0)at(408,-2,a,-.1,()=>{rr(-70,-40,140,80,16,'#fff','#e0213a',8);tx('들음',0,4,58,'#e0213a')})}})})});
 if(t>X2)tag('남은 것 하나 묻기',540,1092,84,pop(pr(t,X2+.05,.2))*(e?0:1),{r:-.015});tag('오늘은 세 개만 적어두기!',540,1092,84,pop(pr(t,Z,.22)),{r:-.015})}
// 예고: 명찰이 빙글
function sH(t){rays('#3a4fa8','#1d2460','rgba(255,225,77,.13)',1120,t*.15);floor(1660,'#12173f','#2b3580');
 pill('다음 EP.14',540,290,76);tag('명찰이 바뀐 날',540,480,136,pop(pr(t,.05,.2)));
 ham(540,1770,.9,{...JS,t,face:t>1.1?'shock':'ok',jit:0,rot:Math.sin(t*5)*.02,arms:[[-215,-560],[215,-560]]});
 const a=t<1.3?t*9.7:Math.PI*4,c=Math.cos(a),f=t>=1.15;at(540,930,[Math.max(.04,Math.abs(c)),1],0,()=>{rr(-255,-190,510,380,40,'#fff',INK,16);g.save();g.beginPath();g.roundRect(-247,-182,494,364,32);g.clip();g.fillStyle=f?'#ffe14d':'#3f6fd8';g.fillRect(-255,-190,510,90);g.restore();rr(-55,-165,110,32,16,INK);tx(f?'?':'취준생',0,52,f?230:150,f?'#e0213a':INK)});pow(540,930,pr(t,1.2,.45),'255,225,77',2)}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#ffb08f','#ee6a5c','rgba(255,255,255,.17)',1300);floor(1560,'#a34b4d','#c9655c');
 ham(540,1700,1.08,{...JS,t:.3,face:'shock',ear:-4,arms:[[-215,-430],[215,-430]]});at(540,1700-1.08*588,1,0,()=>snowcap(1));
 [[110,930,15],[215,1040,11],[95,1180,18],[190,1330,12],[85,1460,14],[310,960,10],[900,950,17],[985,1080,12],[880,1210,13],[995,1330,18],[905,1450,11],[775,980,11]].forEach(q=>{el(...q,q[2]);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke()});
 pill('EP.13',540,300,80);at(540,490,1,0,()=>{rr(-495,-105,990,210,74,'#2b3350',INK,15);g.beginPath();g.moveTo(190,98);g.lineTo(290,186);g.lineTo(300,98);g.closePath();g.fillStyle='#2b3350';g.fill();tx('질문 있으신가요?',0,6,128,'#fff')});tag('머릿속이 하얘짐',540,775,128,1,{b:'#fff',c:INK});g.restore()}
S.length=0;S.push([sA,3.7],[sB,2.9],[sC,4.8],[sD,5.1],[sE,4.3],[sF,4.6],[sG,10.2],[sH,2.3]);
