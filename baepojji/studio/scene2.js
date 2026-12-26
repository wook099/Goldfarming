window.POST='합격';
const TG=['React','Vue','Java','Python','AWS','Docker','Kafka','Redis','Spring','Go','SQL','Figma','Linux','Swift','Git','CI/CD','영어 회화'],TC=['#5cc8ff','#4fd08a','#ff9d5c','#ffd84d','#c79bff','#ff8fa8'];
const JS={tag:'취준생'};
function tag(i,x,y,s=1,r=0){if(s<=0)return;at(x,y,s,r,()=>{g.font=F(50);const w=g.measureText(TG[i]).width+64;rr(-w/2,-42,w,84,42,TC[i%6],INK,9);tx(TG[i],0,3,50,INK)})}
function room(t,n){bg(n?'#2b2a55':'#bfe8dc',n?'#443a72':'#8fd3c8');
 rr(70,560,300,380,18,n?'#141a3c':'#fff7d6',n?'#5d568f':'#fff',22);if(n){el(270,650,38,38);g.fillStyle='#fff3c4';g.fill()}else{el(220,740,64,64);g.fillStyle='#ffd23f';g.fill()}
 rr(730,960,330,24,6,n?'#6b4a63':'#b9794a',INK,8);for(let i=0;i<6;i++)rr(752+i*46,960-(120+(i*37)%50),42,120+(i*37)%50,6,TC[i],INK,7)}
function epi(s){rr(355,150,370,74,37,INK);tx(s,540,189,42,'#ffe14d')}
function sA(t){room(t);ham(540,1590,1.1,{...JS,t,face:'happy',rot:Math.sin(t*9)*.03,arms:[[-250,-330+Math.sin(t*14)*24],[250,-330-Math.sin(t*14)*24]]});
 epi('취준기 EP.1');at(540,480,1+Math.sin(t*5)*.012,-.02,()=>{rr(-450,-215,900,430,44,'#fff',INK,14);rr(-410,-178,170,62,31,'#ff5d6c');tx('NEW',-325,-145,42,'#fff');tx('신입 개발자 모집!',0,-20,112,INK);tx('신입 환영, 누구나 지원하세요',0,115,56,'#2a8f63')});
 bubble(['드디어 신입 공고다!!'],540,870,pop(pr(t,.45,.3)),68);
 for(let i=0;i<10;i++){const k=(t*.9+i*.1)%1,x=i%2?90+(i*53)%130:860+(i*47)%140;at(x,1250-k*330,Math.sin(k*3.14)*1.1,k*3,()=>{g.fillStyle='#ffe14d';g.beginPath();for(let j=0;j<8;j++){const a=j*.785,q=j%2?10:32;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=5;g.stroke()})}}
function sB(t){room(t);const sl=1.1,hit=t>sl?Math.exp(-(t-sl)*6):0;if(hit>.02)shake(t,24*hit);
 const sc=eo(pr(t,.35,.55))*640+eo(pr(t,2.35,.5))*920;
 ham(540,1770,.9,{...JS,t,face:t>sl?'shock':'happy',sweat:t>sl,jit:Math.sin(t*60)*3});
 rr(60,230,960,950,44,'#fff',INK,14);g.save();g.beginPath();g.roundRect(67,237,946,936,38);g.clip();g.translate(60,230-sc);
 tx('신입 개발자 모집!',480,130,104,INK);tx('신입 환영, 누구나 지원하세요',480,235,54,'#2a8f63');rr(50,310,860,430,30,'#d9f5e8');tx('함께 성장해요',480,525,96,'#2a8f63');
 tx('자격 요건',60,840,68,INK,{a:'left'});tx('· 개발을 좋아하는 분',70,960,58,'#5c5466',{a:'left'});
 const k=pop(pr(t,sl,.22));if(t>sl)at(480,1130,L(1.6,1,k),-.02*k,()=>{rr(-400,-92,800,184,30,'#ffe14d','#ff3b4e',14);tx('경력 3년 이상',0,4,122,'#e0213a')});else tx('· 경력 3년 이상',70,1080,58,'#5c5466',{a:'left'});
 tx('우대 사항',60,1660,68,INK,{a:'left'});tx('17개',890,1660,76,'#ff3b4e',{a:'right'});
 TG.forEach((_,i)=>{const row=Math.floor(i/3);tag(i,175+(i%3)*305,1790+row*118,pop(pr(t,2.45+i*.05,.18)))});g.restore();
 if(t>sl)for(let i=0;i<4;i++){const d=i%2?1:-1;at(540+d*(330+(i>1?100:0)),1360+(i>1?150:0)+Math.sin(t*7+i)*14,1,d*.2,()=>tx('?',0,0,150,'#fff',{o:INK,w:26}))}}
const MX=540,MY=1210;
function sC(t){bg('#8f7bff','#5a46c9');const n=TG.length,done=TG.filter((_,i)=>t>.38+i*.105).length,p=.15+done/n*1.9;
 g.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<20;i+=2){g.beginPath();g.moveTo(MX,MY);g.arc(MX,MY,1700,i*.314+t*.4,(i+1)*.314+t*.4);g.fill()}
 ham(540,1590,1.2,{...JS,t,face:'eat',pouch:p,sweat:done>9,sx:1+Math.sin(t*30)*.012,arms:[[-190,-230+Math.sin(t*30)*26],[190,-230-Math.sin(t*30)*26]]});
 TG.forEach((_,i)=>{const k=pr(t,.0+i*.105,.38);if(k<=0||k>=1)return;const a=-2.7+((i*5)%9)*.28,e=ei(k);tag(i,L(MX+Math.cos(a)*620,MX,e),L(MY-120+Math.sin(a)*700,MY,e),L(1.15,.25,e),(1-k)*(i%2?.6:-.6))});
 tx('일단 다 배우면 되겠지?',540,290,98,'#fff',{o:INK,w:26});at(540,440,1+.15*Math.max(0,1-((t-.38)%.105)/.1)*(t>.38&&done<n?1:0),0,()=>tx(done+' / 17',0,0,120,'#ffe14d',{o:INK,w:26}))}
function sD(t){const b=.4;bg(t<b?'#8f7bff':'#ff6a4d',t<b?'#5a46c9':'#b3283f');shake(t,t<b?10+t*30:22*Math.exp(-(t-b)*4));
 const q=t-b;if(q>0){g.fillStyle='rgba(255,255,255,.13)';for(let i=0;i<20;i+=2){g.beginPath();g.moveTo(MX,MY);g.arc(MX,MY,1700,i*.314,(i+1)*.314);g.fill()}}
 ham(540,1590,1.2,{...JS,t,face:t<b?'shock':q<.55?'panic':'dead',jit:Math.sin(t*90)*5,pouch:t<b?2.05+t*.6:0,ear:q>.55?14:0,rot:q>0?Math.sin(q*16)*.09*Math.exp(-q*3):0,arms:q>0&&q<.55?[[-260,-380],[260,-380]]:[[-120,-150],[120,-150]]});
 if(q>0){TG.forEach((_,i)=>{const a=i/17*6.28+.2,v=900+(i*131)%500;tag(i,MX+Math.cos(a)*v*q,MY+Math.sin(a)*v*q-300*q+1100*q*q,1.05,q*(i%2?5:-5))});
  if(q<.12){g.fillStyle=`rgba(255,255,255,${1-q/.12})`;g.fillRect(-100,-100,W+200,H+200)}
  at(540,470,pop(pr(q,.03,.18)),-.07,()=>tx('펑!!',0,0,300,'#ffe14d',{o:INK,w:46}))}}
function sE(t){dots('#2a7f9e','#1b4f7a');tx('원인: 전부 필수로 읽음',540,270,96,'#ffe14d',{o:INK,w:26});
 const bx=(y,k,c,h,a,b)=>{if(k<=0)return;at(540,y,k,0,()=>{rr(-480,-140,960,280,40,'#fff',INK,12);rr(-448,-108,210,216,30,c,INK,9);tx(h,-343,4,92,'#fff',{o:INK,w:16});tx(a,-205,-42,60,INK,{a:'left'});tx(b,-205,48,52,'#6d6577',{a:'left'})})};
 bx(520,pop(pr(t,.35,.25)),'#ff5d6c','필수','기본으로 확인하는 조건','여기부터 먼저 보기');
 bx(835,pop(pr(t,1.9,.25)),'#2bd07c','우대','있으면 더 좋은 조건','없어도 지원할 수 있어요');
 ham(540,1690,.98,{...JS,t,face:t>2.2?'happy':'ok',arms:t>2.2?[[-235,-330],[235,-330]]:[[-120,-150],[215,-400]]})}
function sF(t){dots('#2fae7a','#14705f');tx('해결: 공고 이렇게 읽기',540,270,98,'#fff',{o:INK,w:26});
 [['필수와 우대를 나눠 적기','우대가 부족해도 포기 금지'],['공고 3개에서 겹치는 기술 찾기','겹치는 것부터 하나씩 공부'],['신입인데 "경력 3년"이라면?','신입도 되는지 회사에 문의']].forEach((r,i)=>{const k=eo(pr(t,.15+i*1.4,.3));if(!k)return;at(L(1700,540,k),365+i*212,1,0,()=>{rr(-490,0,980,194,36,'#fff',INK,11);el(-412,97,50,50);g.fillStyle='#2bd07c';g.fill();g.lineWidth=9;g.strokeStyle=INK;g.stroke();tx(i+1,-412,101,64,'#fff');tx(r[0],-336,64,60,INK,{a:'left'});tx(r[1],-336,138,50,'#1f8a5b',{a:'left'})})});
 ham(540,1725,.82,{...JS,t,face:'happy',arms:[[-225,-330+Math.sin(t*9)*22],[225,-330-Math.sin(t*9)*22]]});bubble(['오늘은 공고 3개만 보기!'],540,1165,pop(pr(t,4.4,.25)),62)}
function sG(t){room(t,1);const pr1=1.75,dn=t>pr1;ham(540,1500,1.15,{...JS,t,face:dn?'happy':'smug',arms:[[-215,-85],[215,-85]]});desk(t,1);
 if(!dn)bubble(['좋아, 그럼 일단','강의부터 살까?'],540,690,pop(pr(t,.05,.3)),76);
 else{at(540,400,pop(pr(t,pr1,.25)),-.02,()=>{rr(-450,-190,900,380,44,'#fff',INK,14);tx('강의 12개 결제 완료!',0,-75,88,INK);rr(-390,10,780,58,29,'#e3dfea');rr(-390,10,58,58,29,'#ff5d6c');tx('수강률 0%',0,120,64,'#ff3b4e')});
  at(540,690,pop(pr(t,pr1+.65,.25)),0,()=>{rr(-330,-56,660,112,56,'#ffe14d',INK,11);tx('다음 편에 계속...',0,4,66,INK)})}}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#8f7bff','#4b38b5');g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 [[0,165,930,-.25],[4,915,925,.2],[5,150,1580,.2],[3,925,1590,-.2]].forEach(a=>tag(a[0],a[1],a[2],1.15,a[3]));
 ham(540,1640,1.15,{...JS,t:.3,face:'shock',pouch:1.7,sweat:1,arms:[[-120,-150],[120,-150]]});rr(355,335,370,74,37,INK);tx('취준기 EP.1',540,374,42,'#ffe14d');
 tx('신입 모집인데',540,505,142,'#fff',{o:INK,w:36});at(540,695,1,-.025,()=>{rr(-490,-105,980,210,44,'#ffe14d',INK,14);tx('경력 3년 이상?',0,6,150,'#e0213a')});g.restore()}
S.length=0;S.push([sA,2.4],[sB,4],[sC,2.4],[sD,1.6],[sE,4.8],[sF,6.2],[sG,3.8]);
