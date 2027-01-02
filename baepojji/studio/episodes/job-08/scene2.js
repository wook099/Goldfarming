// EP.14 명찰이 바뀐 날 -> 지난 면접에서 막힌 질문을 잊기 전에 적기: 버스에서 적고, 하나 골라, 거울 앞에서 고친 답을 소리 내어 말하기
const JS={tag:'취준생'},NEW={tag:'신입'},TAU=6.2832,A3=['#ffb443','#ff7fae','#5cc8ff'];
function dots(a,b,c='rgba(255,255,255,.08)'){bg(a,b);g.fillStyle=c;for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function rays(a,b,y,sp=0){bg(a,b);g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,y);g.arc(540,y,1900,i*TAU/28+sp,(i+1)*TAU/28+sp);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+(o.p||100);rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,s=1){if(k<=0||k>=1)return;g.strokeStyle=`rgba(255,255,255,${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(110+k*130)*s,y+Math.sin(a)*(110+k*130)*s);g.lineTo(x+Math.cos(a)*(140+k*210)*s,y+Math.sin(a)*(140+k*210)*s);g.stroke()}}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,1100);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
function fit(s,x,y,z,w,c,o){for(g.font=F(z);g.measureText(s).width>w;g.font=F(z))z--;tx(s,x,y,z,c,o)}
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);fit(s,-312,5,92,770,INK,{a:'left'})})}
function confetti(t,n=36){for(let i=0;i<n;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1900)-1900+t*1100;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}}
const hop=(t,v,a)=>Math.abs(Math.sin(t*v))*a;
const line=(c,w,...p)=>{g.beginPath();p.forEach(q=>g.lineTo(...q));g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()};
function dark(s,x,y,z,k,tail){if(k>0)at(x,y,k,0,()=>{g.font=F(z);const w=g.measureText(s).width+110;line('#2b3350',1,[0,0]);g.beginPath();g.moveTo(tail-50,z*.7);g.lineTo(tail+40,z*1.55);g.lineTo(tail+50,z*.7);g.closePath();g.fillStyle='#2b3350';g.strokeStyle=INK;g.lineWidth=22;g.lineJoin='round';g.stroke();rr(-w/2,-z*.85,w,z*1.7,56,'#2b3350',INK,14);g.beginPath();g.moveTo(tail-50,z*.7);g.lineTo(tail+40,z*1.55);g.lineTo(tail+50,z*.7);g.closePath();g.fill();tx(s,0,4,z,'#fff')})}
function boss(x,y,s,o={}){ham(x,y,s,{tag:'면접관',hood:'#4a4f68',...o});at(x,y,s,o.rot||0,()=>{for(const d of[-1,1])rr(d*98-62,-478,124,100,22,'rgba(255,255,255,.25)',INK,13);line(INK,13,[-37,-432],[37,-432])})}
function pencil(x,y,s=1,r=.5){at(x,y,s,r,()=>{rr(-16,-130,32,140,8,'#ffe14d',INK,9);g.beginPath();g.moveTo(-16,-130);g.lineTo(0,-170);g.lineTo(16,-130);g.closePath();g.fillStyle=INK;g.fill()})}
// 커다란 명찰: 가운데가 원점, 600x430
function badge(x,y,s,r,sx,lab,col){at(x,y,s,r,()=>{g.scale(Math.max(.03,sx),1);rr(-300,-215,600,430,46,'#fff',INK,17);g.save();g.beginPath();g.roundRect(-291,-206,582,412,38);g.clip();g.fillStyle=col;g.fillRect(-300,-215,600,112);g.fillStyle=INK;g.fillRect(-300,-106,600,11);g.restore();rr(-70,-182,140,42,21,INK);tx(lab,0,52,lab.length>2?168:212,INK)})}
// 사건: 합격, 명찰이 휙 뒤집힌다
function sA(t){const X=1.2,f=pr(t,X-.28,.56),e=t>X;rays('#1f7ae8','#8be4ff',1000,t*.15);floor(1660,'#1d5bb0');if(e)shake(t,10*Math.exp(-(t-X)*7));
 if(e)confetti(t-X+.75,46);
 const h=e?hop(t,8,34):0;pow(540,1002,pr(t,X,.45),1.9);
 badge(540,1002-h,1,Math.sin(t*5)*.025,Math.abs(Math.cos(f*Math.PI)),f<.5?'취준생':'신입',f<.5?'#c9c4d4':'#ffd84d');
 ham(540,1817-h,.96,{...(e?NEW:JS),t,face:e?'happy':'shock',jit:Math.sin(t*50)*4,rot:e?Math.sin(t*8)*.03:0,arms:[[-235,-575],[235,-575]]});
 pill('EP.14',540,245);tx('합격!',540,425,220+14*Math.exp(-t*7),'#fff',{o:INK,w:40});tag('명찰이 바뀐 날',540,632,108,1)}
// 공감: 지난 면접. 질문이 커질수록 배포찌는 작아진다
function sB(t){const Q=1.45,N=2.8;dots('#7a3f74','#3c1d4a');floor(1560,'#2a1236');
 g.fillStyle='rgba(255,240,190,.13)';g.beginPath();g.moveTo(180,-20);g.lineTo(330,-20);g.lineTo(520,1700);g.lineTo(-20,1700);g.closePath();g.fill();
 boss(800,1690,1.22,{t,face:'ok',lx:-10,arms:[[-110,-150],[110,-150]]});
 rr(470,1470,700,76,18,'#e0a878',INK,14);rr(520,1546,620,460,8,'#b9794a',INK,14);
 const s=L(.82,.52,eo(pr(t,Q,.35)))*(t>N?.93:1),bad=t>Q;
 rr(150,1690,210,38,16,'#ff8f7a',INK,12);line(INK,20,[180,1735],[165,1880]);line(INK,20,[330,1735],[345,1880]);
 ham(255,1692,s,{...JS,t,face:t<Q?'ok':t<N?'shock':'panic',jit:Math.sin(t*50)*5,lx:10,sweat:bad,ear:bad?10:0,arms:bad?[[-70,-235],[70,-235]]:[[-120,-150],[120,-150]]});
 tx('지난 면접에선...',540,290,128,'#ffe14d',{o:INK,w:32});
 dark('가장 어려웠던 점은요?',540,545,94,pop(pr(t,Q,.2)),290);
 bubble(['어... 다요?'],300,1180,pop(pr(t,N,.16)),84,-20)}
// 날개 달린 질문 쪽지
function bug(x,y,s,t,c,r=0){at(x,y,s,r,()=>{const w=.55+.45*Math.sin(t*22);for(const d of[-1,1]){at(d*62,0,[d*w,1],0,()=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(60,-130,170,-110,140,-15);g.bezierCurveTo(165,70,60,90,0,20);g.closePath();g.fillStyle='#eaf7ff';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.lineJoin='round';g.stroke()})}rr(-66,-76,132,152,18,c,INK,12);tx('?',0,6,124,INK)})}
// 잘된 이유: 날아가는 질문 중 막힌 하나를 잡아 공책에 붙인다
function sC(t){const X=1.5,K=2.0;bg('#b9f0ff','#e9ffd9');for(const[x,y,r]of[[170,640,70],[900,760,90]]){for(const[a,b]of[[0,1],[.9,.8],[-.9,.7]]){el(x+a*r+t*18,y,r*b,r*b*.7);g.fillStyle='#fff';g.fill()}}
 for(const[x,r,c]of[[150,520,'#8fdc7c'],[860,600,'#79cf6c']]){el(x,1640,r,260);g.fillStyle=c;g.fill()}floor(1600,'#4fae5c');for(let i=0;i<9;i++){const x=40+i*128,y=1680+(i*73)%150;for(const a of[0,1.57,3.14,4.71]){el(x+Math.cos(a)*15,y+Math.sin(a)*15,13,13);g.fillStyle=i%2?'#fff':'#ffd1e3';g.fill()}el(x,y,10,10);g.fillStyle='#ffc93c';g.fill()}
 [[170,900,0],[860,700,1],[350,620,2],[960,1080,3]].forEach(([x,y,i])=>{const u=Math.max(0,t-.5-i*.1);bug(x+Math.sin(t*3+i*2)*40+(x<540?-1:1)*u*u*330,y-u*u*25+Math.sin(t*5+i)*18,.95,t+i*.13,['#fff1a8','#c9f0d2','#d6e4ff','#ffe0c2'][i],Math.sin(t*4+i)*.15)});
 const got=t>X,sw=eo(pr(t,X-.25,.25)),run=!got,hx=run?L(330,500,pr(t,0,X)):540;
 const mode=t>K;
 ham(hx,1800-(run?hop(t,10,26):t<K?0:hop(t,7,16)),.95,{...JS,t,face:run?'ok':'happy',legs:run,lx:10,rot:run?.06:0,arms:run?[[-215,-260],[200,-420]]:mode?[[-235,-430],[215,-380+Math.sin(t*20)*14]]:[[-120,-150],[215,-330]]});
 if(!mode){const ax=hx+200*.95,ay=1800-420*.95+(got?90:0),r=L(-.5,.75,sw);at(ax,ay,1,r,()=>{line(INK,34,[0,40],[0,-250]);line('#c98a4f',16,[0,40],[0,-250]);g.beginPath();g.moveTo(-115,-350);g.quadraticCurveTo(-60,-140,10,-130);g.quadraticCurveTo(70,-150,115,-350);g.closePath();g.fillStyle='rgba(255,255,255,.72)';g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke();if(got)bug(0,-300,.8,t,'#ff9aa5');el(0,-350,118,40);g.strokeStyle=INK;g.lineWidth=26;g.stroke();g.strokeStyle='#ff6b6b';g.lineWidth=11;g.stroke()});
  if(!got)bug(800+Math.sin(t*4)*20,1190+Math.sin(t*6)*22,.9,t,'#ff9aa5')}
 else pencil(hx+215*.95,1800-380*.95+Math.sin(t*20)*13,1,.4);
 pow(800,1200,pr(t,X,.4));
 tx('뭐가 달랐을까?',540,290,138,'#ffe14d',{o:INK,w:34});tag('막힌 질문을 적어뒀다!',540,480,92,pop(pr(t,K,.2)));
 const k=pop(pr(t,K+.15,.25));if(k>0)at(540,850,k,-.015,()=>{rr(-440,-190,880,390,34,'#fff',INK,15);g.fillStyle='#ffd9dd';g.fillRect(-350,-182,10,374);g.fillStyle='#d9e2f2';for(let i=0;i<3;i++)g.fillRect(-432,-72+i*95,864,6);for(let i=0;i<5;i++){rr(-462,-150+i*72,58,22,11,'#dfe4ee',INK,8)}tx('막힌 질문',-320,-124,66,'#e0213a',{a:'left'});tx('가장 어려웠던',-320,-20,86,INK,{a:'left'});tx('점은요?',-320,80,86,INK,{a:'left'});const u=eo(pr(t,K+1.0,.4));if(u>0){line('#e0213a',12,[-320,138],[-320+290*u,138])}})}
const QS=['이 기술 왜 쓰셨어요?','가장 어려웠던 점은요?','궁금한 점 있으세요?'];
// 해결 1: 집에 가는 버스에서 바로 적기
function sD(t){const sh=Math.sin(t*17)*4;bg('#3a6f8f','#274f6b');
 g.save();g.beginPath();g.roundRect(-40,440,1160,880,50);g.clip();{const q=g.createLinearGradient(0,440,0,1320);q.addColorStop(0,'#ff8a5c');q.addColorStop(1,'#ffdf94');g.fillStyle=q;g.fillRect(-60,440,1200,900)}el(820,1130,110,110);g.fillStyle='#fff3c0';g.fill();
 for(let i=0;i<8;i++){const x=((i*190-t*330)%1520+1520)%1520-200,h=170+(i*97)%220;g.fillStyle=i%2?'#c9596a':'#b04a66';g.fillRect(x,1320-h,172,h);for(let a=0;a<3;a++)for(let b=0;b<2;b++){g.fillStyle=(i+a+b)%3?'rgba(255,255,255,.15)':'#ffe9a0';g.fillRect(x+22+a*48,1320-h+30+b*66,28,36)}}g.restore();
 g.beginPath();g.roundRect(-40,440,1160,880,50);g.strokeStyle=INK;g.lineWidth=34;g.stroke();g.strokeStyle='#e8eef5';g.lineWidth=14;g.stroke();
 floor(1690,'#1c3a50');
 // 좌석
 at(0,sh,1,0,()=>{for(const x of[-70,830])rr(x,1230,320,560,60,'#2fb39a',INK,15);rr(270,1180,540,620,80,'#37c9ad',INK,16);rr(220,1610,640,150,50,'#2fb39a',INK,16);
  const done=t>3.2;ham(540,1750,.92,{...JS,t,face:done?'happy':'ok',lx:done?0:-4,bag:0,rot:Math.sin(t*3)*.02,arms:done?[[-235,-440],[150,-230]]:[[-130,-200],[120+Math.sin(t*30)*12,-215]]});
  const px=done?150:-5,py=done?-230:-215;at(540+px*.92,1750+py*.92,.95,done?.15:0,()=>{rr(-72,-120,144,220,24,'#33304a',INK,12);rr(-22,-98,44,12,6,'#77729a')})});
 // 손잡이
 for(const x of[60,1020])at(x,360,1,Math.sin(t*3+x)*.1,()=>{line(INK,22,[0,0],[0,120]);el(0,170,46,46);g.strokeStyle=INK;g.lineWidth=30;g.stroke();g.strokeStyle='#ffe14d';g.lineWidth=14;g.stroke()});
 head(1,'그날 바로 적기',t);
 at(540,690,pop(pr(t,.2,.22)),0,()=>{rr(-440,-250,880,500,44,'#fffbe8',INK,15);g.save();g.beginPath();g.roundRect(-432,-242,864,484,36);g.clip();g.fillStyle='#ffd84d';g.fillRect(-440,-250,880,122);g.restore();tx('오늘 받은 질문',-395,-184,74,INK,{a:'left'});
  QS.forEach((q,i)=>{const a=[.75,1.5,2.25][i],y=-62+i*112;g.fillStyle='#eadfb8';g.fillRect(-395,y+50,790,5);if(t<a)return;tx(i+1+'.',-395,y,72,'#d98a00',{a:'left'});tx(q.slice(0,Math.ceil(pr(t,a,.55)*q.length)),-310,y,72,INK,{a:'left'})})});
 tag('집에 가는 버스에서!',540,1060,88,pop(pr(t,3.1,.2)))}
// 해결 2: 뽑기 기계에서 막힌 질문 하나만 집어 올린다
function qc(x,y,s,r,lab,ok){at(x,y,s,r,()=>{rr(-205,-95,410,190,30,ok?'#fff':'#ff9aa5',INK,14);rr(-38,-122,76,42,20,'#dfe4ee',INK,10);tx(lab,0,-22,62,INK);tx(ok?'답함':'막힘',0,50,60,ok?'#23a865':'#a3112a')})}
function sE(t){const G=1.75,UP=2.05;dots('#ff8fc0','#a83f9b');floor(1690,'#6f2470');head(2,'막힌 질문 하나 고르기',t);
 rr(110,440,860,1200,56,'#ffe14d',INK,17);rr(165,500,750,800,34,'#2c3f86',INK,14);
 g.save();g.beginPath();g.roundRect(172,507,736,786,28);g.clip();g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.moveTo(230,500);g.lineTo(390,500);g.lineTo(190,1300);g.lineTo(30,1300);g.fill();
 for(let i=0;i<7;i++){el(200+i*115,1310,70,62);g.fillStyle=['#5cc8ff','#8df0a6','#ffb443'][i%3];g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()}
 const cx=t<.95?540+Math.sin(t*5)*170*(1-pr(t,.55,.4)):540,cy=t<G?L(640,770,eo(pr(t,1.05,.6))):L(770,640,eo(pr(t,UP,.5))),grab=t>G;
 qc(362,1165,.9,-.07,'왜 썼나요?',1);qc(722,1165,.9,.06,'궁금한 점은?',1);
 const red=t<UP?960:cy+190;qc(540,red,L(1,1.28,pop(pr(t,UP+.3,.25))),grab?Math.sin(t*9)*.05*Math.exp(-(t-G)):.02,'어려웠던 점은?',0);
 line(INK,26,[cx,490],[cx,cy-40]);line('#dfe4ee',11,[cx,490],[cx,cy-40]);const o=grab?.25:.75;for(const d of[-1,1])at(cx,cy-20,1,0,()=>{const p=[[0,0],[d*(70+o*80),38],[d*(40+o*110),108]];line(INK,32,...p);line('#dfe4ee',15,...p)});rr(cx-62,cy-70,124,62,22,'#ff6b6b',INK,12);g.restore();
 pow(540,cy+190,pr(t,UP+.3,.45),2);
 g.fillStyle='#c4472f';rr(160,1360,760,200,40,'#ff7fae',INK,13);
 const w=t>UP+.3;for(let i=0;i<8;i++){el(150+i*111,470,13,13);g.fillStyle=(Math.floor(t*8)+i)%2?'#fff':'#ff6b6b';g.fill()}
 ham(540,1900-(w?hop(t,9,24):0),.84,{...JS,t,face:w?'happy':t>1?'smug':'ok',lx:0,arms:w?[[-235,-450],[235,-450]]:[[-120,-150],[190+Math.sin(t*9)*12,-330]]});
 if(!w){const jx=540+(190+Math.sin(t*9)*12)*.84;line(INK,32,[jx,1625],[760,1520]);line('#dfe4ee',14,[jx,1625],[760,1520]);el(jx,1615,38,38);g.fillStyle='#ff4a5e';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}
 tag('이거 하나!',540,1325,92,pop(pr(t,2.65,.2)))}
// 해결 3: 거울 앞에서 소리 내어 말하기
const AN=[['문제','알림이 두 번 울려서'],['한 일','겹친 예약을 지우고'],['결과','한 번만 울리게 했습니다']],AT=[2.55,3.75,4.95];
function sF(t){bg('#1f2a66','#3b2f7e');g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=6;for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*140,0);g.lineTo(i*140,H);g.stroke()}for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,i*140);g.lineTo(W,i*140);g.stroke()}
 head(3,'소리 내어 말하기',t);let now=-1;AT.forEach((a,i)=>{if(t>a)now=i});const sp=now>=0&&t<AT[now]+(now==2?1.25:1.02),end=t>6.2;
 for(const x of[120,960]){el(x,960,46,46);g.fillStyle='#fff3c0';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}
 rr(185,915,710,840,90,'#ffb443',INK,17);rr(225,955,630,780,64,'#bfe9ff',INK,13);g.save();g.beginPath();g.roundRect(232,962,616,766,58);g.clip();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(280,950);g.lineTo(400,950);g.lineTo(240,1500);g.lineTo(120,1500);g.fill();
 if(sp)for(let i=0;i<3;i++){const k=(t*1.6+i/3)%1;g.beginPath();g.ellipse(540,1455,130+k*260,110+k*220,0,0,TAU);g.strokeStyle=`rgba(63,140,255,${.75*(1-k)})`;g.lineWidth=14;g.stroke()}
 ham(540,1770-(end?hop(t,9,22):0),.95,{...JS,t,face:now<0?(t<1.3?'ok':'smug'):end?'happy':sp?'eat':'happy',rot:sp?Math.sin(t*7)*.03:0,arms:now<0?[[-120,-150],[70,-215]]:now==0?[[-120,-150],[70,-215]]:now==1?[[-245,-350],[70,-215]]:[[-245,-430+Math.sin(t*12)*16],[70,-215]]});
 const mx=540+70*.95,my=1770-215*.95-(end?hop(t,9,22):0);at(mx,my,.95,-.22,()=>{rr(-15,-20,30,130,12,'#5cc8ff',INK,9);rr(-24,-82,48,70,16,'#fff',INK,10);for(let i=0;i<3;i++)line('#9fd8ff',6,[-10+i*10,-72],[-10+i*10,-30])});g.restore();
 // 세면대
 rr(90,1740,900,90,40,'#fff',INK,15);rr(170,1825,740,260,20,'#e4ecf7',INK,13);rr(150,1630,96,116,16,'#ff8fc0',INK,12);line(INK,24,[185,1630],[165,1540]);line('#8df0a6',10,[185,1630],[165,1540]);
 if(now<0)tag('막힌 답을 고쳐서',540,660,106,pop(pr(t,.9,.2)));
 AN.forEach((a,i)=>{const k=pop(pr(t,AT[i]-.05,.2));if(k>0)at(540,478+i*148,k*(i==now&&sp?1.02:1),0,()=>{rr(-485,-64,970,128,34,'#fff',INK,12);rr(-462,-43,186,86,24,['#ff8f7a','#ffc93c','#6fe0a0'][i],INK,9);tx(a[0],-369,3,62,INK);fit(a[1],-250,3,74,700,INK,{a:'left'})})})}
// 전과 후: 텅 빈 기억과 세 칸 메모
function sG(t){const Q=2.4,R=[3.85,4.85,5.85],Z=7.2,e=t>Z;dots('#fff0c9','#ffc98f','rgba(255,255,255,.35)');floor(1700,'#d9835a');if(e)confetti(t-Z+.5,40);
 at(540,315,pop(pr(t,0,.2)),0,()=>{rr(-495,-100,990,200,38,'#ffe3e0',INK,13);rr(-465,-54,112,108,34,'#e0213a',INK,9);tx('전',-409,4,74,'#fff');fit('면접 끝! 다 잊어버림',-318,4,88,780,'#8a5c62',{a:'left'});const c=eo(pr(t,1.7,.35));g.font=F(88);const w=g.measureText('면접 끝! 다 잊어버림').width+16;if(c>0)line('#e0213a',13,[-325,6],[-325+w*c,6])});
 if(t<Q)[[250,760,-.2],[540,640,.1],[830,780,.2],[400,1060,.15],[700,1080,-.12]].forEach(([x,y,r],i)=>{const k=pr(t,.3,.25),u=pr(t,.95+i*.12,.8);g.globalAlpha=k*(1-u);at(x+Math.sin(t*4+i)*14,y-ei(u)*260,1+u*.3,r,()=>{rr(-95,-105,190,210,24,'#fff',INK,13);tx('?',0,8,170,'#e0213a')});g.globalAlpha=1});
 at(540,820,pop(pr(t,Q,.22)),0,()=>{rr(-495,-375,990,750,40,'#fff',INK,15);rr(-465,-347,112,104,34,'#23a865',INK,9);tx('후',-409,-291,74,'#fff');tx('세 칸 메모',-325,-292,88,'#138a50',{a:'left'});
  [['질문',['가장 어려웠던 점은요?'],'#ffc93c',-215,112],['내 대답',['어... 다요?'],'#ffb3ab',-85,112],['고친 대답',['알림이 두 번 울려서','겹친 예약을 지우고','한 번만 울리게 했습니다'],'#8df0a6',45,300]].forEach((r,i)=>{const on=t>R[i],p=on&&t<R[i]+.25?1+.03*Math.sin((t-R[i])/.25*3.14):1;at(0,r[3]+r[4]/2,p,0,()=>{rr(-468,-r[4]/2,936,r[4],24,on?'#fff':'#f3f0f7',on?INK:'#c9c4d4',on?10:7);g.save();g.beginPath();g.roundRect(-463,-r[4]/2+5,226,r[4]-10,[20,0,0,20]);g.clip();g.fillStyle=on?r[2]:'#e6e1ee';g.fillRect(-470,-200,240,400);g.restore();
    if(r[4]>200){tx('고친',-351,-34,62,on?INK:'#a39db3');tx('대답',-351,38,62,on?INK:'#a39db3')}else tx(r[0],-351,3,62,on?INK:'#a39db3');
    if(on)r[1].forEach((l,j)=>fit(l,-212,(j-(r[1].length-1)/2)*90+3,68,655,i==1?'#a3112a':i==2?'#138a50':INK,{a:'left'}))})})});
 const st=t<1.1?0:t<Q?1:t<R[1]?2:t<Z?3:4;
 ham(540,1925-(st==2?hop(t,8,20):st==4?hop(t,9,26):0),.8,{...NEW,t,face:['ok','dead','happy',t<R[2]?'ok':'smug','happy'][st],ear:st==1?14:0,lx:st==3?-8:0,rot:st==1?Math.sin(t*3)*.04:0,
  arms:[[[-250,-330+Math.sin(t*16)*30],[120,-150]],[[-140,-60],[140,-60]],[[-235,-440],[235,-440]],[[-120,-150],[225,-420+Math.sin(t*14)*14]],[[-250,-430+Math.sin(t*14)*20],[250,-430-Math.sin(t*14)*20]]][st]});
 if(st==3)pencil(540+225*.8,1925-(420-Math.sin(t*14)*14)*.8,.9,.35);
 tag('막힌 질문 하나만 적기!',540,1288,88,pop(pr(t,Z,.2)))}
// 예고: 첫 출근 전날 밤, 알람 12개
function alarm(x,y,s,r,c,h){at(x,y,s,r,()=>{for(const d of[-1,1]){at(d*50,-76,1,d*.6,()=>{g.beginPath();g.arc(0,0,32,Math.PI,0);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=10;g.stroke()});line(INK,18,[d*48,66],[d*62,92])}el(0,0,84,84);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=12;g.stroke();el(0,0,58,58);g.fillStyle='#fff';g.fill();line(INK,10,[0,0],[0,-36]);line(INK,10,[0,0],[Math.cos(h)*28,Math.sin(h)*28])})}
function sH(t){bg('#141a4a','#39327f');for(let i=0;i<24;i++){g.globalAlpha=.4+.5*Math.sin(t*3+i*2);g.fillStyle='#fff';g.fillRect((i*211)%1080,120+(i*137)%1100,7,7)}g.globalAlpha=1;
 pill('다음 EP.15',540,255,76);tx('첫 출근 전날 밤',540,400,124,'#fff',{o:INK,w:32});tag('알람 12개',540,580,128,pop(pr(t,1.9,.2)));
 for(let r=0;r<3;r++)rr(70,896+r*190,940,26,10,'#8a5f9e',INK,10);
 for(let i=0;i<12;i++){const k=pop(pr(t,.15+i*.12,.16)),ring=t>1.9;if(k>0)alarm(195+(i%4)*230,810+(i/4|0)*190,k*.86,ring?Math.sin(t*55+i)*.14:0,['#ff8f7a','#5cc8ff','#ffe14d','#8df0a6'][(i+(i/4|0))%4],i*.5)}
 rr(90,1470,900,420,70,'#b9794a',INK,16);rr(220,1500,640,260,80,'#fff',INK,14);
 ham(540,1960,.92,{...NEW,t,face:t>1.9?'shock':'ok',jit:Math.sin(t*50)*5,ear:t>1.9?-12:0,lx:Math.sin(t*4)*10,arms:[[-170,-205],[170,-205]]});
 rr(50,1775,980,330,60,'#5cc8ff',INK,16);rr(50,1775,980,70,35,'#fff',INK,14);for(const d of[-1,1]){el(540+d*165,1782,40,36);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=14;g.stroke()}}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();rays('#1f7ae8','#8be4ff',1000);floor(1640,'#1d5bb0');
 for(let i=0;i<34;i++)at((i*197)%1080,260+(i*311)%1250,1.2,i,()=>{g.fillStyle=['#ff5d6c','#ffe14d','#2bd07c','#fff'][i%4];g.fillRect(-13,-8,26,16)});
 pill('EP.14',540,305,80);tx('합격!',540,505,210,'#fff',{o:INK,w:38});tag('명찰이 바뀐 날',540,718,126,1);
 badge(540,1032,.95,-.03,1,'신입','#ffd84d');ham(540,1767,.92,{...NEW,t:.3,face:'happy',arms:[[-235,-565],[235,-565]]});g.restore()}
S.length=0;S.push([sA,3.0],[sB,3.6],[sC,4.7],[sD,4.6],[sE,3.9],[sF,6.8],[sG,9.6],[sH,3.2]);
