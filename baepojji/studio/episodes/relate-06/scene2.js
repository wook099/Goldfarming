// EP.11 새해 첫날 잔소리 -> 마음 자판기(원인), 잔소리 번역기, 복주머니 답, 제기 되차기(되묻기), 닫힌 문과 열린 문
const JS={tag:'취준생'},TAU=6.2832,A3=['#ffb443','#5cc8ff','#4fd08a'];
function dots(a,b,c='rgba(255,255,255,.09)'){bg(a,b);g.fillStyle=c;for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function rays(a,b,c,y=1250){bg(a,b);g.fillStyle=c;for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,y);g.arc(540,y,1800,i*TAU/28,(i+1)*TAU/28);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.68,w,z*1.36,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function floor(y,a,b){g.fillStyle=a;g.fillRect(-100,y,W+200,1200);g.fillStyle=b;g.fillRect(-100,y,W+200,34);g.fillStyle=INK;g.fillRect(-100,y-6,W+200,12)}
function pow(x,y,k,c='255,255,255',s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(70+k*130)*s,y+Math.sin(a)*(70+k*130)*s);g.lineTo(x+Math.cos(a)*(110+k*210)*s,y+Math.sin(a)*(110+k*210)*s);g.stroke()}}
function head(n,s,z,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);el(-410,0,62,62);g.fillStyle=A3[n-1];g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx(n,-410,6,92,INK);tx(s,-320,5,z,INK,{a:'left'})})}
const hop=(t,v,a)=>Math.abs(Math.sin(t*v))*a;
function confetti(t,n=36){for(let i=0;i<n;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1300)-1000+t*1000;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}}
// 가족 햄스터: 모두 다정한 얼굴로
function specs(x,y,s,o){at(x,y,s,o.rot||0,()=>{g.strokeStyle=INK;g.lineWidth=11;for(const d of[-1,1]){el(d*98,-425,62,60);g.fillStyle='rgba(255,255,255,.28)';g.fill();g.stroke()}g.beginPath();g.moveTo(-37,-430);g.quadraticCurveTo(0,-448,37,-430);g.stroke()})}
function uncle(x,y,s,o={}){ham(x,y,s,{tag:'삼촌',hood:'#8a6a4f',...o});specs(x,y,s,o)}
function aunt(x,y,s,o={}){const C=[[-185,-520,46],[-135,-575,54],[-60,-612,58],[28,-618,58],[110,-588,56],[175,-530,48]];ham(x,y,s,{tag:'고모',hood:'#d8588f',...o});
 at(x,y,s,o.rot||0,()=>{for(const p of[1,0])for(const q of C){el(q[0],q[1],q[2]+(p?9:0),q[2]+(p?9:0));g.fillStyle=p?INK:'#8f4a3a';g.fill()}for(const q of C){g.beginPath();g.arc(q[0],q[1],q[2]*.5,.4,4);g.strokeStyle='#b46a50';g.lineWidth=9;g.stroke()}})}
function gran(x,y,s,o={}){at(x,y,s,o.rot||0,()=>{el(0,-648,76,60);g.fillStyle='#d9dbe6';g.fill();g.strokeStyle=INK;g.lineWidth=17;g.stroke()});ham(x,y,s,{tag:'할머니',hood:'#8f6cc9',...o});
 at(x,y,s,o.rot||0,()=>{g.beginPath();g.moveTo(-204,-488);g.bezierCurveTo(-180,-565,-120,-601,0,-601);g.bezierCurveTo(120,-601,180,-565,204,-488);g.quadraticCurveTo(95,-505,0,-556);g.quadraticCurveTo(-95,-505,-204,-488);g.closePath();g.fillStyle='#d9dbe6';g.fill();g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=12;g.stroke()})}
// 떡국 한 그릇
function bowl(x,y,s,t){at(x,y,s,0,()=>{for(let i=0;i<2;i++){const d=i?34:-34;g.beginPath();g.moveTo(d,-78);g.bezierCurveTo(d-26+Math.sin(t*3+i)*10,-118,d+28,-140,d+Math.sin(t*3+i)*12,-182);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=15;g.lineCap='round';g.stroke()}
 g.beginPath();g.moveTo(-135,-52);g.quadraticCurveTo(-120,62,0,62);g.quadraticCurveTo(120,62,135,-52);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();g.fillStyle='#4f8fe0';g.fillRect(-108,8,216,14);
 el(0,-52,135,34);g.fillStyle='#fff3cf';g.fill();g.stroke();for(const q of[[-70,-54],[-22,-42],[30,-60],[76,-50]]){el(q[0],q[1],27,14,-.2);g.fillStyle='#fff';g.fill();g.lineWidth=5;g.stroke()}g.fillStyle='#3e9c63';g.fillRect(-8,-70,20,9);g.fillRect(48,-42,20,9);g.fillStyle='#ffc93f';g.fillRect(-50,-70,20,9)})}
// 공감 1
function sA(t){const Q1=1.6,Q2=2.25;rays('#ffc45e','#ff8456','rgba(255,255,255,.16)',1100);if(t>Q1)shake(t,9*Math.exp(-(t-(t>Q2?Q2:Q1))*9));
 const e=eo(pr(t,0,.3));
 uncle(L(-250,205,e),1590,.82,{t,face:'ok',lx:8,rot:t>Q1&&t<Q2?.06:0,arms:[[-120,-150],t>Q1?[215,-320]:[120,-150]]});aunt(L(1330,878,e),1590,.82,{t,face:t>Q2?'happy':'ok',lx:-6,rot:t>Q2?-.05:0,arms:[t>Q2?[-200,-330]:[-120,-150],[120,-150]]});
 ham(540,1640,.9,{...JS,t,face:t>Q2?'panic':t>Q1?'shock':'happy',jit:Math.sin(t*50)*4,sweat:t>Q1,ear:t>Q1?-10:0,arms:t>Q2?[[-215,-440],[215,-440]]:[[-120,-215],[120,-215]]});
 floor(1500,'#a8623c','#c98050');bowl(540,1560,1.05,t);bowl(190,1570,.85,t+1);bowl(890,1570,.85,t+2);
 pill('EP.11',540,250);tx('새해 첫날',540,385,156,'#fff',{o:INK,w:34});tag('잔소리 3종 세트',540,562,118,1+.07*Math.exp(-t*8));
 bubble(['취업은?'],262,945,pop(pr(t,Q1,.18)),108,-50);bubble(['누구네 아들은','벌써...'],766,955,pop(pr(t,Q2,.18)),80,90)}
// 공감 2
function sB(t){const P=.55,S=1.35;rays('#ff9dba','#f0628c','rgba(255,255,255,.14)');const p=t<P?0:t<P+.35?pop(pr(t,P,.35))*1.25:1.25+Math.sin(t*9)*.05;
 tx('마지막 잔소리',540,330,136,'#fff',{o:INK,w:32});floor(1630,'#a83560','#cf4f7c');
 ham(715,1740,1.12,{...JS,t,face:t<P?'eat':t<S?'shock':'dead',jit:-8,pouch:p,ear:t>S?10:0,arms:t<P?[[-60,-190],[60,-190]]:[[-235,-215],[235,-215]]});if(t<P)at(715,1740-1.12*205,1,0,()=>{el(0,0,58,30);g.fillStyle='#fff';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()});
 gran(180,1690,.68,{t,face:'ok',lx:8,arms:[[-120,-150],[t>.1?250:120,t>.1?-330+Math.sin(t*12)*10:-150]]});
 bubble(['살쪘네?'],262,1120,pop(pr(t,.05,.18)),118,-60);bubble(['볼주머니인데요...'],580,790,pop(pr(t,S,.2)),104,180)}
// 원인: 마음 자판기. 다른 말은 품절, 나오는 말은 하나뿐
const VM=[['걱정돼',1.25],['응원해',1.85],['취업은?',2.45]];
function heart(x,y,s,c){at(x,y,s,0,()=>{g.beginPath();g.moveTo(0,92);g.bezierCurveTo(-180,-20,-110,-130,0,-52);g.bezierCurveTo(110,-130,180,-20,0,92);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=13;g.lineJoin='round';g.stroke()})}
function can(x,y,r){at(x,y,1,r,()=>{rr(-120,-62,240,124,26,'#ffe14d',INK,12);rr(-106,-62,18,124,4,'rgba(43,29,46,.22)');rr(88,-62,18,124,4,'rgba(43,29,46,.22)');tx('취업은?',0,4,58,'#e0213a')})}
function sC(t){dots('#7d6af0','#3f2f9c');floor(1610,'#2a1f73','#4a3bb0');tx('왜 자꾸 물어볼까?',540,285,122,'#ffe14d',{o:INK,w:30});
 const sh=VM.reduce((a,v)=>t>v[1]?Math.sin(t*80)*8*Math.exp(-(t-v[1])*9):a,0);
 g.save();g.translate(sh,0);rr(400,560,620,1060,44,'#ff5d6c',INK,16);rr(440,592,540,112,26,'#fff7d6',INK,11);tx('마음 자판기',710,651,84,INK);
 rr(440,726,540,470,26,'#2b2450',INK,12);VM.forEach((v,i)=>{const y=806+i*154,on=t>v[1],ok=i==2;rr(466,y-62,488,124,22,on?(ok?'#ffe14d':'#8c87a8'):'#fff',INK,9);tx(v[0],500,y+4,88,on&&!ok?'#5d5878':INK,{a:'left'});
  if(ok||!on){el(894,y,32,32);g.fillStyle=ok&&on?'#2bd07c':'#cfd3e2';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke()}else at(852,y,pop(pr(t,v[1],.18)),-.1,()=>{rr(-88,-46,176,92,18,'#e0213a',INK,9);tx('품절',0,4,70,'#fff')})});
 rr(466,1236,488,190,26,'#2b2450',INK,12);const k=pr(t,2.7,.35);if(k>0){g.save();g.beginPath();g.rect(466,1236,488,300);g.clip();can(710,L(1160,1350,ei(k))-Math.sin(pr(t,3.05,.25)*Math.PI)*22,0);g.restore()}g.restore();
 const H2=1+.07*Math.sin(t*7);heart(170,960,1.25*H2,'#ff8fb0');tx('걱정',170,958,70,'#fff',{o:INK,w:16});
 let hx=400,hy=1130;for(const v of VM){const i=VM.indexOf(v),y=806+i*154,a=eo(pr(t,v[1]-.35,.3));hx=L(hx,446,a);hy=L(hy,y+20,a)}if(t>2.9){const a=eo(pr(t,2.9,.3));hx=L(446,300,a);hy=L(hy,1500,a)}
 uncle(190,1700,.8,{t,face:t>2.45?'happy':t>1.25?'shock':'ok',jit:6,lx:8,sweat:t>1.25&&t<2.45,arms:[[-120,-150],[(hx-190)/.8,(hy-1700)/.8]]});
 const c=t>3.0;ham(880,1775,.58,{...JS,t,face:c?'shock':'ok',jit:-6,ear:c?-12:0,arms:c?[[-215,-430],[215,-430]]:[[-120,-150],[120,-150]]});
 tag('걱정을 꺼낼 말이 그것뿐이라서',540,446,68,pop(pr(t,1.35,.22)),{b:'#fff',c:INK,r:0})}
// 해결 1: 잔소리 번역기
const TR=[['취업은?','네가 걱정돼'],['누구네 아들은 벌써...','너도 잘되면 좋겠어'],['살쪘네?','잘 지냈는지 궁금해']],RT=[1.55,2.95,4.4],TC=['#c96a00','#0b6fb3','#1c7d50'];
function sD(t){dots('#21a5a0','#0d4a63');head(1,'속뜻으로 번역하기',104,t);const done=t>5.3;
 let now=-1;RT.forEach((r,i)=>{if(t>r)now=i});const u=now<0?9:t-RT[now],bz=u<.35?Math.sin(t*90)*5:0;
 floor(1700,'#0a3346','#14607a');
 ham(540,1800-(done?hop(t,8,18):0),.84,{...JS,t,face:now<0?'ok':'happy',lx:0,rot:Math.sin(t*5)*.03,arms:[[-225,-575+(now%2?0:22)],[225,-575+(now%2?22:0)]]});
 const hy=done?-hop(t,8,18):0;at(540+bz,820+hy,pop(pr(t,.15,.25)),0,()=>{rr(-500,-420,1000,880,64,'#2c3160',INK,16);rr(-462,-292,924,714,34,'#f4f7ff',INK,10);el(-420,-356,22,22);g.fillStyle=Math.floor(t*6)%2?'#ff5d6c':'#7a2437';g.fill();tx('잔소리 번역기',-370,-352,76,'#fff',{a:'left'});rr(258,-392,190,76,38,'#2bd07c',INK,8);el(410,-354,30,30);g.fillStyle='#fff';g.fill();tx('켬',318,-351,54,'#fff');
  TR.forEach((r,i)=>{const y=-182+i*236,on=t>RT[i],a=eo(pr(t,.45+i*.12,.25));if(a<=0)return;g.globalAlpha=a;rr(-438,y-94,876,214,30,on?'#fff':'#dfe4f2',INK,on?11:6);g.fillStyle=on?A3[i]:'#b5bdd6';g.beginPath();g.roundRect(-432,y-88,26,202,[24,0,0,24]);g.fill();tx(r[0],-376,y-38,60,on?'#8d879c':'#565a78',{a:'left'});
   if(on){const n=Math.ceil(pr(t,RT[i]+.1,.35)*r[1].length);tx(r[1].slice(0,n),-376,y+52,96,TC[i],{a:'left'});if(i==now&&u<.35){g.globalAlpha=.5*(1-u/.35);g.fillStyle=A3[i];g.fillRect(-438+876*(u/.35)-60,y-90,80,206)}}else{g.fillStyle='rgba(43,29,46,.16)';g.fillRect(-376,y+72,620,9)}g.globalAlpha=1})})}
// 해결 2: 복주머니에서 답 두 장
function bag(x,y,s,op){at(x,y,s,0,()=>{g.lineJoin='round';g.beginPath();g.moveTo(-95,-180);g.bezierCurveTo(-270,-90,-255,120,-120,140);g.lineTo(120,140);g.bezierCurveTo(255,120,270,-90,95,-180);g.closePath();g.fillStyle='#e0364f';g.fill();g.strokeStyle=INK;g.lineWidth=16;g.stroke();
 g.beginPath();g.moveTo(-95,-180);for(let i=0;i<=4;i++){const a=L(-150-op*20,150+op*20,i/4);g.lineTo(a,-262);if(i<4)g.quadraticCurveTo(a+38,-290,L(-150-op*20,150+op*20,(i+1)/4),-262)}g.lineTo(95,-180);g.closePath();g.fillStyle='#ff6f7f';g.fill();g.stroke();
 rr(-112,-204,224,40,20,'#ffe14d',INK,11);for(const d of[-1,1]){g.beginPath();g.moveTo(d*60,-170);g.quadraticCurveTo(d*120,-120,d*96,-60);g.strokeStyle=INK;g.lineWidth=20;g.stroke();g.strokeStyle='#ffe14d';g.lineWidth=9;g.stroke()}
 el(0,15,92,92);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();tx('복',0,20,120,'#e0213a')})}
function gift(lb,ls,x,y,k,r,z,c){if(k<=0)return;at(x,y,k,r,()=>{const h=ls.length*z*1.24+96;rr(-490,-h/2,980,h,40,'#fff',INK,15);g.font=F(62);const w=g.measureText(lb).width+70;rr(-450,-h/2-48,w,96,40,c,INK,11);tx(lb,-450+w/2,-h/2+3,62,INK);ls.forEach((l,i)=>tx(l,0,-h/2+64+z*1.24*(i+.5),z,INK))})}
function sE(t){rays('#ffe57d','#ffa63a','rgba(255,255,255,.24)',1350);head(2,'고마움 + 한 줄 답',104,t);const C1=1.5,C2=2.95,e=t>5.0;floor(1660,'#c2631f','#e58a36');
 const jp=Math.max(0,Math.sin(pr(t,C1,.35)*Math.PI),Math.sin(pr(t,C2,.35)*Math.PI))*46;
 ham(540,1650-jp,.86,{...JS,t,face:t<C1?'ok':'happy',rot:Math.sin(t*5)*.025,arms:t<C1?[[-215,-150],[215,-150]]:t<C2?[[-250,-400],[215,-150]]:e?[[-250,-420],[250,-420]]:[[-215,-150],[250,-400]]});
 const fl=(c)=>eo(pr(t,c,.38)),a=fl(C1),b=fl(C2);bag(540,1740-jp*.5,.84+.06*Math.max(0,Math.sin(pr(t,C1-.25,.3)*Math.PI),Math.sin(pr(t,C2-.25,.3)*Math.PI)),t>C1-.1?1:0);
 if(a>0)gift('고마움',['걱정해 주셔서 고마워요.'],540,L(1330,545,a),Math.max(.05,a),(1-a)*.6,88,A3[0]);
 if(b>0)gift('한 줄 답',['좋은 소식 생기면','먼저 말씀드릴게요.'],540,L(1330,870,b),Math.max(.05,b),(b-1)*.6,98,A3[1]);
 pow(540,1500,pr(t,C1,.4));pow(540,1500,pr(t,C2,.4));if(e)confetti(t-5.0,24)}
// 해결 3: 제기처럼 되차기
function jegi(x,y,r){at(x,y,1,r,()=>{g.lineCap='round';[-1,0,1,2,-2].forEach((d,i)=>{g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*18,-60,d*36,-104);g.strokeStyle=INK;g.lineWidth=27;g.stroke();g.strokeStyle=['#ff5d6c','#ffe14d','#3f8cff','#2bd07c','#b57bff'][i];g.lineWidth=14;g.stroke()});el(0,8,40,26);g.fillStyle='#cfd3e2';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()})}
function sF(t){bg('#79cdfa','#dff5ff');g.fillStyle='#fff';for(let i=0;i<30;i++){el((i*197+Math.sin(t*2+i)*30)%1080,((i*311)+t*130)%1700,7+i%5,7+i%5);g.fill()}
 // 눈 덮인 마당 담
 rr(-40,1330,1160,280,0,'#c99368',INK,12);for(let i=0;i<14;i++){rr(i*86-36,1400+(i%2)*84,74,62,16,'#e3b68d','#9c6a45',6)}for(let i=0;i<8;i++){g.beginPath();g.arc(i*155,1332,92,Math.PI,0);g.closePath();g.fillStyle='#4e5b85';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke();g.beginPath();g.ellipse(i*155,1262,76,26,0,Math.PI,0);g.fillStyle='#fff';g.fill()}
 floor(1600,'#eef8ff','#fff');head(3,'가족 이야기로 되묻기',96,t);const K=1.55,R=2.45,A=2.9,B=250,Gx=820;
 const k0=pr(t,.35,K-.35),k1=pr(t,K,R-K);let x,y;if(t<K){x=L(Gx-90,B+110,k0);y=L(1560,1560,k0)-Math.sin(k0*Math.PI)*560}else if(t<R){x=L(B+110,Gx-90,k1);y=1560-Math.sin(k1*Math.PI)*620}else{const q=(t-R)%.62/.62;x=L(Gx-90,540,eo(pr(t,R,.6)));y=1600-Math.sin(q*Math.PI)*230}
 const kk=Math.sin(pr(t,K-.15,.4)*Math.PI),hp=t>A;
 ham(B,1740-kk*50,.84,{...JS,t,face:t<K-.5?'ok':'happy',lx:8,rot:-kk*.16,legs:kk>0,arms:t<K?[[-200,-300],[200,-300]]:t<A?[[-120,-150],[235,-380]]:[[-205,-215],[205,-215]]});
 gran(Gx,1740-(hp?hop(t,9,22):0),.82,{t,face:t<K?'ok':hp?'happy':'shock',jit:-4,lx:-8,rot:t>R?Math.sin(t*10)*.03:0,arms:hp?[[-235,-400],[235,-400]]:[[-200,-260],[120,-150]]});
 jegi(x,y,Math.sin(t*9)*.4+(t<K?.3:-.3));if(t<K&&k0>0)tag('취업은?',x,y-190,76,Math.min(1,k0*6),{b:'#fff',r:0});pow(B+110,1560,pr(t,K,.35),'255,140,60',.8);
 bubble(['요즘 허리는 좀 어떠세요?'],540,640,pop(pr(t,K+.05,.2)),84,-250);
 bubble(['많이 좋아졌지!'],700,1010,pop(pr(t,A,.2)),100,110)}
// 전과 후: 닫힌 문, 열린 문
const LN=['걱정해 주셔서 고마워요.','좋은 소식 생기면 먼저 말씀드릴게요.','요즘 허리는 좀 어떠세요?'],AT=[2.1,3.6,6.25];
function sG(t){const Q=1.75,Z=7.65,o=eo(pr(t,Q,.35)),on=t>Q,e=t>Z;if(!on)dots('#8790ad','#4f587a');else dots('#ffd977','#ff9a5c','rgba(255,255,255,.16)');if(t<Q)shake(t,16*Math.exp(-Math.max(0,t-.12)*9)*(t>.12?1:0));
 floor(1560,on?'#b5602f':'#3a4261',on?'#d98245':'#59638a');
 // 문
 const T=on?L(620,1010,o):620;rr(290,T-30,500,1600-T,26,on?'#8a4a24':'#4a3a3a',INK,15);rr(330,T+10,420,1552-T,10,on?'#fff3b8':'#20243c',INK,11);
 if(!on||o<1){const w=420*(1-o);rr(330,T+10,w,1552-T,10,'#a8704a',INK,12);if(w>200){rr(375,T+80,330,330,18,'#c08a60',INK,9);rr(375,T+470,330,360,18,'#c08a60',INK,9);el(700,T+440,24,24);g.fillStyle='#ffd84d';g.fill();g.strokeStyle=INK;g.lineWidth=9;g.stroke();if(!on)tx('쾅!',540,T+255,170,'#fff',{o:INK,w:28})}}
 if(on){const a=eo(pr(t,Q+.05,.3));uncle(L(120,185,a),1730-(t>AT[2]?hop(t,8,18):0),.7,{t,face:t>AT[0]+.4?'happy':'ok',lx:8,arms:t>AT[2]?[[-235,-400],[120,-150]]:[[-120,-150],[120,-150]]});gran(L(960,892,a),1730-(t>AT[2]+.8?hop(t,9,20):0),.7,{t,face:t>AT[1]?'happy':'ok',lx:-8,arms:t>AT[2]+.8?[[-120,-150],[235,-400]]:[[-120,-150],[120,-150]]})}
 else{uncle(150,1740,.72,{t:t*.5,face:'shock',lx:0,jit:5,arms:[[-120,-150],[120,-150]]});gran(930,1740,.72,{t:t*.5,face:'dead',ear:12,arms:[[-120,-150],[120,-150]]})}
 if(on){const n=t<AT[1]?0:t<AT[2]?1:t<Z?2:3,P=[[[-95,-200],[95,-200]],[[-120,-150],[235,-400]],[[-225,-300],[225,-300]],[[-250,-430],[250,-430]]][n];ham(540,L(1590,1785,o)-(e?hop(t,8,26):0),L(.6,.86,o),{...JS,t,face:'happy',rot:n==0?Math.sin(t*6)*.05:n==2?-.05:0,arms:P})}
 at(540,325,pop(pr(t,.02,.18)),0,()=>{rr(-490,-95,980,190,38,on?'#ded8e2':'#fff',INK,13);rr(-460,-45,140,90,45,'#e0213a');tx('전',-390,3,66,'#fff');tx('알아서 할게요!',75,5,on?100:120,on?'#77707f':INK)});
 const k=pop(pr(t,Q+.1,.25));if(k>0)at(540,700,k,0,()=>{rr(-505,-250,1010,500,44,'#fff',INK,15);rr(-470,-222,140,90,45,'#23a865');tx('후',-400,-174,66,'#fff');tx('그대로 써도 돼요',-300,-174,62,'#1c7d50',{a:'left'});
  LN.forEach((s,i)=>{const z=i==1?64:82,y=-58+i*116,q=eo(pr(t,AT[i],.5));g.font=F(z);const w=g.measureText(s).width;g.globalAlpha=.45;g.fillStyle=A3[i];g.fillRect(-470,y+4,(w+10)*q,40);g.globalAlpha=1;tx(s,-464,y,z,INK,{a:'left'})})});
 tag('오늘은 안부 먼저 묻기!',540,1085,90,pop(pr(t,Z,.22)),{r:-.015})}
// 예고
function sH(t){dots('#3fae7c','#135a4a');const S=.55,w=t>S?Math.sin((t-S)*13):0,done=pr(t,S,1.3);floor(1640,'#0c3f35','#1c7560');
 rr(150,800,780,500,24,'#fffdf4',INK,15);rr(150,800,780,92,24,'#e0364f',INK,13);tx('작년의 나',540,850,70,'#fff');g.save();g.beginPath();g.rect(150+780*done*.9,880,780,420);g.clip();for(let i=0;i<4;i++){rr(210,940+i*84,50,50,10,'#fff',INK,8);rr(290,950+i*84,[520,400,560,330][i],30,15,'#5cc8ff',INK,7)}g.restore();
 pill('다음 EP.12',540,290,76);tx('새해니까',540,440,136,'#fff',{o:INK,w:32});tag('다 지우고 0부터?',540,635,118,pop(pr(t,.5,.2)));
 const ex=150+780*done*.9+w*50,ey=1100+w*70,X=540,s=.9;ham(X,1760,s,{...JS,t,face:t>S?'panic':'ok',sweat:t>S,rot:w*.03,arms:ex<X?[[(ex-X)/s,(ey+70-1760)/s],[120,-150]]:[[-120,-150],[(ex-X)/s,(ey+70-1760)/s]]});
 at(ex,ey,1,.3+w*.1,()=>{rr(-75,-130,150,210,22,'#fff',INK,13);rr(-75,-130,150,130,22,'#3f8cff',INK,13);tx('지우개',0,-62,46,'#fff')});for(let i=0;i<8;i++){const q=(t*1.6+i/8)%1;if(t>S)at(ex+Math.sin(i*2.4)*120*q,ey+100+q*330,1,i,()=>rr(-16,-7,32,14,7,'#e7e2ef',INK,5))}}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#ffc45e','#ff6f4e','rgba(255,255,255,.17)',1300);floor(1560,'#a8623c','#c98050');
 ham(540,1690,.98,{...JS,t:.3,face:'panic',pouch:.9,sweat:1,arms:[[-215,-430],[215,-430]]});pill('EP.11',540,300,80);tx('새해 첫날',540,455,168,'#fff',{o:INK,w:38});tag('잔소리 3종 세트',540,655,126,1);
 bubble(['취업은?'],265,1010,1,104,70);bubble(['누구네 아들은','벌써...'],770,1040,1,80,-80);bubble(['살쪘네?'],190,1310,.8,104,110);g.restore()}
S.length=0;S.push([sA,3.7],[sB,2.7],[sC,4.3],[sD,6.1],[sE,5.8],[sF,4.5],[sG,9.4],[sH,2.3]);
