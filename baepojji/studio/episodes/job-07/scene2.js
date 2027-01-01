// EP.12 새해 첫날, 다 지우고 0부터? -> 새출발은 "새로 시작"이 아니라 "이어하기": 남은 것 세 개, 그만할 것 하나, 5분 할 일 하나
const JS={tag:'취준생'},TAU=6.2832,A3=['#ff8f7a','#5cc8ff','#ffc93c'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function rays(a,b,y,sp=0){bg(a,b);g.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,y);g.arc(540,y,1900,i*.2244+sp,(i+1)*.2244+sp);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+(o.p||100);rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(110+k*130),y+Math.sin(a)*(110+k*130));g.lineTo(x+Math.cos(a)*(140+k*210),y+Math.sin(a)*(140+k*210));g.stroke()}}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,1100);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
function fit(s,x,y,z,w,c,o){for(g.font=F(z);g.measureText(s).width>w;g.font=F(z))z--;tx(s,x,y,z,c,o)}
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);fit(s,-312,5,92,770,INK,{a:'left'})})}
function confetti(t,n=36){for(let i=0;i<n;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1900)-1900+t*900;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}}
// 남은 것 세 가지: 앞 편에서 만든 것들. 가운데 기준 약 220x290
function app(x,y,s,r=0){if(s>0)at(x,y,s,r,()=>{rr(-95,-145,190,290,32,'#33304a',INK,12);rr(-76,-116,152,232,14,'#d9f7e4');el(0,-22,56,56);g.fillStyle='#2bbd6e';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke();g.beginPath();g.moveTo(-24,-20);g.lineTo(-6,0);g.lineTo(26,-42);g.strokeStyle='#fff';g.lineWidth=14;g.lineCap=g.lineJoin='round';g.stroke();rr(-50,58,100,24,12,'#8fd9ac')})}
function resume(x,y,s,r=0){if(s>0)at(x,y,s,r,()=>{rr(-108,-145,216,290,16,'#fff',INK,12);rr(-84,-120,66,76,8,'#ffe3b5',INK,7);el(-51,-88,17,16);g.fillStyle='#f4ae5c';g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke();rr(4,-112,80,18,9,'#c8c2d6');rr(4,-76,56,18,9,'#c8c2d6');for(let i=0;i<3;i++)rr(-84,-14+i*46,[168,130,150][i],20,10,i==1?'#ffd1d1':'#d9d4e4');g.lineCap='round';g.strokeStyle='#e0213a';g.lineWidth=9;g.beginPath();g.moveTo(-90,42);g.lineTo(52,42);g.stroke();g.beginPath();g.arc(74,88,24,0,TAU);g.stroke()})}
function qcard(x,y,s,r=0){if(s>0)at(x,y,s,r,()=>{rr(-112,-130,224,250,18,'#ffe66d',INK,12);rr(-44,-154,88,42,8,'#ff8f7a',INK,8);tx('?',0,6,200,'#e0213a')})}
const ITEM=[app,resume,qcard];
// 쓰레기통: 윗변 가운데가 원점, 높이 430
function can(x,y,s,r,lab){at(x,y,s,r,()=>{g.beginPath();g.moveTo(-270,0);g.lineTo(-215,430);g.lineTo(215,430);g.lineTo(270,0);g.closePath();g.fillStyle='#8fa3bd';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.lineJoin='round';g.stroke();g.strokeStyle='rgba(43,29,46,.28)';g.lineWidth=12;g.lineCap='round';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*96,60);g.lineTo(i*80,380);g.stroke()}rr(-295,-28,590,58,24,'#a9bbd2',INK,15);rr(-165,140,330,140,26,'#fff',INK,12);tx(lab,0,213,92,INK)})}
function lid(x,y,s,r){at(x,y,s,r,()=>{rr(-60,-92,120,60,26,'#a9bbd2',INK,13);g.beginPath();g.moveTo(-285,0);g.quadraticCurveTo(-250,-75,0,-78);g.quadraticCurveTo(250,-75,285,0);g.closePath();g.fillStyle='#8fa3bd';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.stroke();rr(-300,-18,600,40,18,'#a9bbd2',INK,13)})}
// 공감 1: 해 뜨는 새해 첫날, 작년 것을 통째로 버린다
function sA(t){rays('#ff7a59','#ffd36b',1180,t*.12);el(540,1180,430,430);g.fillStyle='#fff0b8';g.fill();floor(1640,'#c8553d');
 const P=2.05;if(t>P)shake(t,14*Math.exp(-(t-P)*8));
 const b=Math.abs(Math.sin(t*9));ham(300,1800-b*14,.92,{...JS,t,face:t>P?'happy':'smug',lx:12,rot:Math.sin(t*9)*.04,arms:t>P?[[-230,-470],[235,-500]]:[[-240,-330+Math.sin(t*18)*60],[240,-420+Math.sin(t*18)*80]]});
 for(let i=0;i<3;i++){const a=.25+i*.52,k=pr(t,a,.55);if(k>0&&k<1)ITEM[i](L(430,800,k),1340-Math.sin(k*Math.PI)*470+k*40,.95,k*5*(i%2?-1:1))}
 can(800,1370,.88,t<P?Math.sin(t*12)*.015:0,'작년');
 if(t>P-.25)lid(800,L(900,1350,ei(pr(t,P-.25,.25))),.88,0);pow(800,1350,pr(t,P,.35));
 pill('EP.12',540,250);tx('새해 첫날',540,400,148,'#fff',{o:INK,w:34});tag('다 지우고 0부터!',540,600,128,1+.12*Math.exp(-Math.abs(t-.95)*9))}
// 공감 2: 커다란 0 속에 덩그러니
function zero(x,y,s,r,c){at(x,y,s,r,()=>{g.beginPath();g.ellipse(0,0,430,520,0,0,TAU);g.ellipse(0,0,262,352,0,TAU,0,true);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.ellipse(0,0,430,520,0,0,TAU);g.stroke();g.beginPath();g.ellipse(0,0,262,352,0,0,TAU);g.stroke();g.beginPath();g.ellipse(0,0,350,440,0,3.5,4.3);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=30;g.lineCap='round';g.stroke()})}
function sB(t){bg('#e9eef7','#b9c6de');floor(1640,'#93a4c4');const r=Math.sin(t*2.6)*.07,dr=eo(pr(t,0,.18));if(t>.14)shake(t,14*Math.exp(-(t-.14)*8));
 at(540,L(700,1640,dr),1,r,()=>{at(0,-520,1,0,()=>{g.save();g.beginPath();g.ellipse(0,0,262,352,0,0,TAU);g.clip();g.fillStyle='#fff';g.fillRect(-300,-400,600,800);g.restore()});
  ham(0,-175,.84,{...JS,t,face:t<1?'ok':'shock',lx:Math.sin(t*6)*14,jit:Math.sin(t*40)*4,ear:8,sweat:t>1,arms:t<1?[[-120,-150],[120,-150]]:[[-70,-250],[70,-250]]});zero(0,-520,1,0,'#ff6b6b')});
 bubble(['근데... 뭐부터 하지?'],540,420,pop(pr(t,.2,.2)),100,0)}
// 원인: 게임 화면에서 "새로 시작"을 누르자 작년 기록이 가루가 된다
function crumble(i,x,y,s,k){const n=6,w=250/n,h=320/n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const q=cl(k*1.9-(n-1-b)*.1-((a*7+b*3)%5)*.06);if(q>=1)continue;g.save();g.globalAlpha=1-q;g.translate(x+((a*13+b*5)%7-3)*26*q,y+ei(q)*330);g.beginPath();g.rect((-125+a*w)*s,(-160+b*h)*s,w*s+1,h*s+1);g.clip();ITEM[i](0,0,s);g.restore()}}
function sC(t){const P=1.35,e=t>P;dots('#3a3f8f','#1b1c4d');floor(1690,'#12123a');tx('왜 이렇게 막막하지?',540,262,116,'#ffe14d',{o:INK,w:30});
 tag("새출발을 '전부 버리기'로 생각해서",540,424,62,pop(pr(t,1.9,.22)),{b:'#fff',c:INK,r:0});if(e)shake(t,8*Math.exp(-(t-P)*7));
 for(const d of[-1,1]){g.beginPath();g.moveTo(540+d*20,530);g.lineTo(540+d*130,480);g.strokeStyle=INK;g.lineWidth=0;}
 rr(70,510,940,640,70,'#ff9d5c',INK,16);rr(120,556,840,520,44,'#14122b',INK,13);for(let i=0;i<3;i++){el(840+i*52,1113,17,17);g.fillStyle=['#ffe14d','#fff','#5cc8ff'][i];g.fill();g.strokeStyle=INK;g.lineWidth=8;g.stroke()}
 g.save();g.beginPath();g.roundRect(126,562,828,508,40);g.clip();
 const bl=e&&t<P+.3?Math.floor(t*20)%2:1;
 if(t<P+.3){if(bl){rr(190,640,700,150,24,'#ffe14d');tx('▶',262,717,70,INK);tx('새로 시작',570,720,104,INK)}tx('이어하기',570,910,104,'#8f8ab8')}
 else{const k=pr(t,P+.55,1.5),n=k<.3?3:k<.5?2:k<.75?1:0;tx('작년 기록',330,630,72,'#fff');tx(n+'개',800,630,92,n?'#8df0a6':'#ff6b7a');for(let i=0;i<3;i++){g.setLineDash([20,16]);rr(178+i*250,705,224,310,22,null,'#5b5690',7);g.setLineDash([]);crumble(i,290+i*250,860,.9,cl((k-i*.2)/.6))}}
 g.fillStyle='rgba(0,0,20,.16)';for(let y=562;y<1070;y+=12)g.fillRect(126,y,828,5);g.restore();
 const d=t>P&&t<P+.15?10:0,late=t>3.2;ham(540,1835,.9,{...JS,t,face:!e?'smug':late?'dead':'shock',jit:Math.sin(t*40)*4,ear:e?12:0,rot:late?Math.sin(t*3)*.03:0,arms:late?[[-140,-60],[140,-60]]:e&&t>P+.5?[[-215,-430],[215,-430]]:[[-95,-170+d],[95,-170+d]]});
 if(!(e&&t>P+.5))at(540,1835-165*.9+d,.9,0,()=>{rr(-120,-45,240,105,48,'#fff',INK,12);g.strokeStyle=INK;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-85,8);g.lineTo(-35,8);g.moveTo(-60,-17);g.lineTo(-60,33);g.stroke();el(62,8,23,23-d*.5);g.fillStyle='#ff4a5e';g.fill();g.lineWidth=8;g.stroke()})}
// 해결 1: 쓰레기통을 뒤져 남은 것 세 개를 건진다
const DT=[2.35,3.4,4.55],DN=['만든 앱 1개','고친 이력서','막힌 질문'];
function sD(t){dots('#34c38f','#0f7a6a');floor(1690,'#0b5449');head(1,'작년에 남은 것 세 개 적기',t);
 let j=-1;DT.forEach((a,i)=>{if(t>a-.3)j=i});const dig=j<0||t>DT[j]+.45&&j<2,done=t>DT[2]+.15;
 rr(40,950,1000,40,14,'#c98a4f',INK,13);
 DT.forEach((a,i)=>{const x=200+i*340;g.setLineDash([24,18]);if(t<a)rr(x-122,620,244,310,24,null,'rgba(255,255,255,.55)',9);g.setLineDash([]);
  const k=pr(t,a-.3,.3);if(k>0){const q=eo(k);ITEM[i](L(540,x,q),L(1250,i==2?797:785,q)-Math.sin(q*3.14)*120,L(.5,1.05,q),(1-q)*(i-1)*2+(t>a?Math.sin(t*3+i)*.02:0))}pow(x,785,pr(t,a,.35));
  tag(DN[i],x,1062,58,pop(pr(t,a,.2)),{b:'#fff',c:INK,r:0,p:44})});
 pill(t<DT[0]?'뒤적뒤적...':(j>=0&&t>=DT[j]?j+1:Math.max(j,0))+' / 3',540,478,72);
 const hop=done?Math.abs(Math.sin(t*9))*26:0,dy=dig?90+Math.sin(t*22)*16:0;
 ham(540,1790-hop+dy,.9,{...JS,t,face:dig?'panic':'happy',rot:dig?Math.sin(t*16)*.07:0,arms:dig?[[-235,-250+Math.sin(t*22)*30],[235,-250-Math.sin(t*22)*30]]:j==0?[[-235,-470],[200,-330]]:j==1?[[-200,-330],[200,-330]]:[[-235,-470],[235,-470]]});
 lid(540,1248-hop+dy,.5,dig?Math.sin(t*16)*.12:.06);
 if(dig)for(let i=0;i<7;i++){const k=(t*1.6+i/7)%1;at(540+Math.sin(i*2.4)*k*400,1480-Math.sin(k*3.1)*240,1,t*8+i,()=>rr(-20,-20,40,40,8,['#fff','#ffe66d','#ffd1d1'][i%3],INK,7))}
 can(540,1560,1,dig?Math.sin(t*22)*.012:0,'작년')}
// 해결 2: 열기구를 붙잡는 모래주머니 하나를 잘라낸다
function sack(x,y,r,a,b){at(x,y,1,r,()=>{g.beginPath();g.moveTo(-52,-125);g.bezierCurveTo(-225,-60,-195,125,-130,128);g.lineTo(130,128);g.bezierCurveTo(195,125,225,-60,52,-125);g.closePath();g.fillStyle='#d9a066';g.fill();g.strokeStyle=INK;g.lineWidth=14;g.lineJoin='round';g.stroke();rr(-66,-148,132,34,14,'#8a5a34',INK,11);tx(a,0,-18,66,INK);tx(b,0,58,66,INK)})}
function sE(t){const X=2.2,e=t>X,up=e?eo(pr(t,X+.05,1.2)):0;bg('#4db4ff','#c9efff');
 for(const[x,y,s]of[[170,620,1],[910,980,1.2],[120,1180,.8]]){g.fillStyle='rgba(255,255,255,.85)';const q=y+up*260;for(const[a,b,r]of[[0,0,60],[66,-26,72],[136,4,54]]){el(x-70+a*s,q+b*s,r*s,r*s*.8);g.fill()}}
 const G=up*330;for(const[x,y,r,c]of[[120,1700,420,'#8ed06a'],[930,1720,470,'#6fbd5c']]){el(x,y+G*.6,r,r*.5);g.fillStyle=c;g.fill()}floor(1650+G,'#4f9e4a');
 const pull=e?0:Math.sin(t*14)*5,Y=-up*62+pull,rot=e?.05*Math.exp(-(t-X)*1.2)*Math.cos((t-X)*5)-.03:Math.sin(t*3)*.015;
 if(e)sack(240-(t-X)*60,1500+ei(pr(t,X,.6))*900,-(t-X)*1.6,'강의','또 결제');
 at(540,1330+Y,1,rot,()=>{g.lineCap='round';
  g.strokeStyle=INK;g.lineWidth=13;for(const d of[-1,1]){g.beginPath();g.moveTo(d*140,0);g.lineTo(d*190,-330);g.stroke()}
  el(0,-580,315,300);g.fillStyle='#ff6b6b';g.fill();g.save();g.clip();for(const[x,c]of[[-210,'#ffe14d'],[0,'#ffe14d'],[210,'#ffe14d']]){g.beginPath();g.ellipse(x,-580,52,320,0,0,TAU);g.fillStyle=c;g.fill()}g.restore();el(0,-580,315,300);g.strokeStyle=INK;g.lineWidth=16;g.stroke();
  ham(0,70,.56,{...JS,t,face:e?'happy':t<X-.5?'panic':'ok',sweat:!e,lx:e?0:-14,arms:e?[[-235,-470+Math.sin(t*12)*24],[235,-470-Math.sin(t*12)*24]]:[[-330,-95],[215,-430]]});
  rr(-385,-22,770,40,18,'#a8703f',INK,13);
  rr(-165,0,330,190,34,'#c98a4f',INK,15);g.strokeStyle='rgba(43,29,46,.35)';g.lineWidth=9;for(let i=1;i<4;i++){g.beginPath();g.moveTo(-150,i*46);g.lineTo(150,i*46);g.stroke()}
  for(const d of[-1,1]){if(d<0&&e){g.beginPath();g.moveTo(-300,15);g.lineTo(-300+Math.sin(t*9)*14,58);g.strokeStyle=INK;g.lineWidth=13;g.stroke();continue}g.beginPath();g.moveTo(d*300,15);g.lineTo(d*300,70);g.strokeStyle=INK;g.lineWidth=13;g.stroke()}
  sack(300,190,Math.sin(t*3)*.03,'메일','새로고침');if(!e)sack(-300,190,-Math.sin(t*3)*.03,'강의','또 결제');
  if(!e||t<X+.35){const o=e?.05:.28+.22*Math.abs(Math.sin(t*9));at(-222,44,.95,Math.PI,()=>{for(const d of[-1,1])at(0,0,1,d*o,()=>{g.beginPath();g.moveTo(0,-14);g.lineTo(130,0);g.lineTo(0,14);g.closePath();g.fillStyle='#e9edf6';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke();el(-46,d*16,32,24);g.strokeStyle=INK;g.lineWidth=26;g.stroke();g.strokeStyle='#ff4a5e';g.lineWidth=12;g.stroke()})});el(-165,44,27,25);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}});
 if(e)pow(240,1370,pr(t,X,.35));
 head(2,'그만할 것 하나 고르기',t);tag('강의 또 결제, 그만!',540,710,104,pop(pr(t,X+.1,.2)));}
// 해결 3: 5분 타이머가 울리기 전에 답 한 줄
const ANS='인터넷 없이도 써야 해서요.';
function sF(t){const Z=4.25,e=t>Z,run=cl((t-.6)/(Z-.6));dots('#ff9a8b','#e2557a');head(3,'오늘 5분이면 끝날 일 하나',t);floor(1690,'#9c2f5a');
 const wig=e?Math.sin(t*60)*.07*Math.exp(-(t-Z)*2.5):0;
 at(800,690,pop(pr(t,.1,.22)),wig,()=>{for(const d of[-1,1]){at(d*125,-190,1,d*.6,()=>{g.beginPath();g.arc(0,0,62,Math.PI,0);g.closePath();g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=13;g.stroke()});rr(d*140-16,150,32,70,12,'#ffe14d',INK,11)}
  el(0,0,212,212);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=15;g.stroke();el(0,0,168,168);g.fillStyle='#fff';g.fill();g.lineWidth=11;g.stroke();
  if(!e){g.beginPath();g.moveTo(0,0);g.arc(0,0,160,-Math.PI/2+run*TAU,Math.PI*1.5);g.closePath();g.fillStyle='#ffb3ab';g.fill()}
  tx(e?'띵!':'5분',0,6,e?140:126,e?'#e0213a':INK)});
 at(310,690,pop(pr(t,2.45,.22)),-.02,()=>{tx('막힌 질문에',0,-66,98,'#fff',{o:INK,w:28});tx('답 한 줄!',0,62,124,'#ffe14d',{o:INK,w:30})});
 if(t<2.45)qcard(310,690,pop(pr(t,.3,.22))*1.15,Math.sin(t*6)*.05);
 const n=Math.ceil(pr(t,2.5,1.6)*ANS.length),wr=t>2.5&&t<4.15;
 at(540,1130,pop(pr(t,.7,.22)),0,()=>{rr(-490,-160,980,320,36,'#fff',INK,14);rr(-460,-126,104,104,28,'#ffc93c',INK,9);tx('Q',-408,-71,76,INK);tx('이 기술 왜 쓰셨어요?',-325,-71,76,INK,{a:'left'});rr(-460,20,104,104,28,'#8df0a6',INK,9);tx('A',-408,75,76,INK);g.fillStyle='#d9d4e4';g.fillRect(-325,116,770,8);tx(ANS.slice(0,n),-325,74,72,'#138a50',{a:'left'})});
 g.font=F(72);const px=wr?215+g.measureText(ANS.slice(0,n)).width:0;
 const hx=wr?L(370,660,pr(t,2.5,1.6)):540;
 ham(hx,1850-(e?Math.abs(Math.sin(t*9))*24:0),.82,{...JS,t,face:e?'happy':wr?'ok':t<2.4?'smug':'ok',lx:10,rot:wr?Math.sin(t*26)*.02:0,arms:e?[[-250,-420+Math.sin(t*14)*20],[250,-420-Math.sin(t*14)*20]]:wr?[[-120,-150],[215,-560+Math.sin(t*30)*18]]:[[-70,-250],[190,-440]]});
 if(!e){const ax=hx+(wr?215:190)*.82,ay=1850+(wr?-560+Math.sin(t*30)*18:-440)*.82;at(ax,ay,1.25,.35,()=>{rr(-17,-115,34,130,8,'#5cc8ff',INK,9);g.beginPath();g.moveTo(-17,-115);g.lineTo(0,-155);g.lineTo(17,-115);g.closePath();g.fillStyle='#ffe3b5';g.fill();g.stroke()})}}
// 전과 후: 0부터와 이어하기
const GR=['직접 만든 앱 1개','고쳐 쓴 이력서','면접에서 막힌 질문 1개'],GT=[3.95,4.95,5.75];
function sG(t){const Q=2.05,Y=6.9,Z=8.75,e=t>Z;bg('#d6f5ea','#8fd6e0');floor(1660,'#3f93a8');if(t>Z)confetti(t-Z,40);
 at(540,330,pop(pr(t,0,.2)),0,()=>{rr(-495,-130,990,260,38,'#ffe3e0',INK,13);rr(-465,-104,112,104,34,'#e0213a',INK,9);tx('전',-409,-48,72,'#fff');tx('올해는 처음부터 다시',-325,-50,76,'#8a5c62',{a:'left'});g.setLineDash([16,12]);for(let i=0;i<3;i++)rr(-322+i*96,24,76,82,14,null,'#c98f93',7);g.setLineDash([]);tx('남은 것 0개',-10,68,66,'#e0213a',{a:'left'});
  const c=eo(pr(t,1.4,.3));if(c>0){g.beginPath();g.moveTo(-335,-48);g.lineTo(-335+585*c,-48);g.strokeStyle='#e0213a';g.lineWidth=13;g.lineCap='round';g.stroke()}});
 at(540,800,pop(pr(t,Q,.22)),0,()=>{rr(-495,-310,990,620,40,'#fff',INK,14);rr(-465,-284,112,104,34,'#23a865',INK,9);tx('후',-409,-228,72,'#fff');tx('작년에서 이어하기',-325,-229,84,'#138a50',{a:'left'});
  GR.forEach((r,i)=>{const y=-112+i*114,k=pop(pr(t,GT[i],.2));g.setLineDash([12,10]);if(k<=0)rr(-446,y-44,74,86,12,null,'#c9c4d4',6);g.setLineDash([]);ITEM[i](-409,y+(i==2?4:0),.33*k,0);if(k>0){g.globalAlpha=.5;g.fillStyle=A3[i];g.font=F(72);g.fillRect(-328,y+10,(g.measureText(r).width+12)*eo(pr(t,GT[i],.35)),32);g.globalAlpha=1;tx(r,-323,y,72,INK,{a:'left'})}});
  const k=pop(pr(t,Y,.22));if(k>0)at(0,232,k,0,()=>{rr(-465,-54,930,108,32,'#ffe14d',INK,11);fit('오늘: 이 질문에 답 한 줄 쓰기',0,4,72,880,INK)})});
 const st=t<Q?0:t<GT[0]-.1?1:t<Y?2:e?4:3;ham(540,1830-(e?Math.abs(Math.sin(t*9))*26:0),.8,{...JS,t,face:st==0?'dead':st==2&&t<GT[2]?'ok':'happy',ear:st?0:14,lx:0,rot:st==1?Math.sin(t*8)*.05:st==3?-.05:0,
  arms:[[[-140,-60],[140,-60]],[[-235,-430],[235,-430]],[[-70,-250],[215,-470+Math.sin(t*9)*18]],[[-225,-300],[120,-150]],[[-250,-440+Math.sin(t*14)*22],[250,-440-Math.sin(t*14)*22]]][st]});
 tag('나도 세 개 적어보기!',540,1215,96,pop(pr(t,Z,.2)))}
// 예고: EP.13 마지막 질문, 머릿속이 하얘진다
function sH(t){const X=1.35,e=t>X;bg('#9b6bf2','#4b2a9c');floor(1690,'#2f1769');pill('다음 EP.13',540,262,76);
 at(540,0,1,0,()=>{g.translate(-540,0);for(const[x,y,r]of[[640,1215,30],[690,1130,46]]){el(x,y,r,r*.85);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke()}
  const P=()=>{for(const[x,y,r]of[[300,900,150],[430,800,175],[640,800,185],[790,910,150],[620,980,160],[420,980,160]]){g.moveTo(x+r,y);g.ellipse(x,y,r,r*.86,0,0,TAU)}};g.beginPath();P();g.strokeStyle=INK;g.lineWidth=30;g.stroke();g.beginPath();P();g.fillStyle='#fff';g.fill();
  const a=1-pr(t,X-.1,.35);if(a>0){g.globalAlpha=a;tx('급여?',330,850,78,'#ff8f7a');tx('팀은?',560,800,88,'#3f8cff');tx('야근?',770,890,78,'#23a865');tx('복지?',520,965,78,'#c98a1f');g.globalAlpha=1}if(e)for(let i=0;i<3;i++){const q=Math.max(0,Math.sin(t*7-i*.9));el(450+i*90,890-q*22,20,20);g.fillStyle='#c9c4d4';g.fill()}});
 at(540,475,pop(pr(t,.1,.2)),-.015,()=>{rr(-490,-115,980,210,60,'#2b3350',INK,14);fit('마지막으로 질문 있으신가요?',0,-8,90,920,'#fff')});
 ham(480,1830,.9,{...JS,t:e?0:t,face:e?'shock':'ok',jit:0,lx:10,ear:e?-10:0,sweat:0,arms:e?[[-215,-430],[215,-430]]:[[-120,-150],[190,-280]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#ff7a59','#ffd36b',1180);el(540,1150,470,470);g.fillStyle='#fff0b8';g.fill();floor(1640,'#c8553d');
 pill('EP.12',540,305,80);tx('새해 첫날',540,488,160,'#fff',{o:INK,w:36});tag('다 지우고 0부터?',540,700,136,1);
 app(150,1020,.95,-.2);resume(930,1020,.95,.2);qcard(540,920,.01);ham(540,1580,1.06,{...JS,t:.3,face:'panic',sweat:1,arms:[[-235,-400],[235,-400]]});lid(540,935,.58,.07);can(540,1400,1.1,0,'작년');g.restore()}
S.length=0;S.push([sA,2.9],[sB,2.2],[sC,4.9],[sD,5.9],[sE,4.3],[sF,5.0],[sG,10.7],[sH,2.8]);
