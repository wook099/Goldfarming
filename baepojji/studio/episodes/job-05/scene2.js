// EP.8 코테 예제는 통과, 제출은 시간 초과 -> 쳇바퀴(반복문)와 번호표 10만 장: 입력 크기부터 보기
const JS={tag:'취준생'},TAU=6.2832,A3=['#ff8f7a','#ffc93c','#4fd08a'],TC=['#ffd84d','#ff9d8a','#8fdcff','#a6e88f','#d9b3ff'];
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function pill(s,x,y,z=62){g.font=F(z);const w=g.measureText(s).width+84;rr(x-w/2,y-z*.75,w,z*1.5,z*.75,INK);tx(s,x,y+3,z,'#ffe14d')}
function tag(s,x,y,z,k,o={}){if(k>0)at(x,y,k,o.r??-.025,()=>{g.font=F(z);const w=g.measureText(s).width+100;rr(-w/2,-z*.7,w,z*1.4,40,o.b||'#ffe14d',INK,14);tx(s,0,z*.04,z,o.c||'#e0213a')})}
function pow(x,y,k,c='255,255,255'){if(k<=0||k>=1)return;g.strokeStyle=`rgba(${c},${1-k})`;g.lineWidth=14;g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(x+Math.cos(a)*(90+k*150),y+Math.sin(a)*(90+k*150));g.lineTo(x+Math.cos(a)*(130+k*230),y+Math.sin(a)*(130+k*230));g.stroke()}}
function floor(y,c){g.fillStyle=c;g.fillRect(-60,y,W+120,900);g.fillStyle=INK;g.fillRect(-60,y-6,W+120,12)}
function head(n,s,t){at(540,290,pop(pr(t,0,.2)),0,()=>{rr(-500,-84,1000,168,46,'#fff',INK,14);rr(-468,-56,122,112,30,A3[n-1],INK,11);tx(n,-407,6,92,INK);tx(s,-312,5,88,INK,{a:'left'})})}
const mark=(x,y,s,ok)=>at(x,y,s,0,()=>{g.lineCap=g.lineJoin='round';g.lineWidth=17;g.strokeStyle=ok?'#1fa863':'#e0213a';g.beginPath();if(ok){g.moveTo(-32,2);g.lineTo(-8,26);g.lineTo(34,-26)}else{g.moveTo(-28,-28);g.lineTo(28,28);g.moveTo(28,-28);g.lineTo(-28,28)}g.stroke()});
// 번호표: 양옆에 홈이 있는 표. 폭 120, 높이 170
// 코드 글자: 자간을 살짝 줘서 ==가 하나로 붙는 합자를 끈다
function code(...a){g.letterSpacing='0.1px';tx(...a);g.letterSpacing='0px'}
function ticket(x,y,s,r,n,c,f){at(x,y,s,r,()=>{const p=new Path2D();p.moveTo(-44,-85);p.lineTo(44,-85);p.arcTo(60,-85,60,-69,16);p.lineTo(60,22);p.arc(60,38,15,-1.57,1.57,true);p.lineTo(60,69);p.arcTo(60,85,44,85,16);p.lineTo(-44,85);p.arcTo(-60,85,-60,69,16);p.lineTo(-60,53);p.arc(-60,38,15,1.57,-1.57,true);p.lineTo(-60,-69);p.arcTo(-60,-85,-44,-85,16);p.closePath();
 g.lineJoin='round';g.strokeStyle=f||INK;g.lineWidth=f?26:16;g.stroke(p);if(f){g.strokeStyle=INK;g.lineWidth=10;g.stroke(p)}g.fillStyle=c;g.fill(p);g.setLineDash([9,9]);g.strokeStyle='rgba(43,29,46,.5)';g.lineWidth=5;g.beginPath();g.moveTo(-38,38);g.lineTo(38,38);g.stroke();g.setLineDash([]);if(n!=='')tx(n,0,-22,92,INK);rr(-24,55,48,10,5,'rgba(43,29,46,.45)')})}
// 쳇바퀴: a는 돌아간 각도
function wheelBack(x,y,R,a){g.lineCap='round';g.strokeStyle=INK;g.lineWidth=46;g.beginPath();g.moveTo(x,y);g.lineTo(x-R*.75,y+R*1.32);g.moveTo(x,y);g.lineTo(x+R*.75,y+R*1.32);g.stroke();g.strokeStyle='#8a78d8';g.lineWidth=24;g.stroke();
 el(x,y,R,R);g.fillStyle='rgba(255,255,255,.5)';g.fill();for(let i=0;i<8;i++){const q=a+i/8*TAU;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(q)*R,y+Math.sin(q)*R);g.strokeStyle='rgba(43,29,46,.32)';g.lineWidth=14;g.stroke()}
 el(x,y,R,R);g.strokeStyle=INK;g.lineWidth=66;g.stroke();g.strokeStyle='#ff8f7a';g.lineWidth=42;g.stroke();for(let i=0;i<24;i++){const q=a+i/24*TAU;g.beginPath();g.moveTo(x+Math.cos(q)*(R-19),y+Math.sin(q)*(R-19));g.lineTo(x+Math.cos(q)*(R+19),y+Math.sin(q)*(R+19));g.strokeStyle=INK;g.lineWidth=8;g.stroke()}el(x,y,26,26);g.fillStyle='#ffe14d';g.fill();g.strokeStyle=INK;g.lineWidth=11;g.stroke()}
// 공감 1: 예제는 전부 통과, 제출하자마자 도장
function sA(t){const P=1.1,e=t>P;e?bg('#6f7cf0','#3a2f8f'):bg('#ffe07a','#ffab4a');if(e)shake(t,22*Math.exp(-(t-P)*7));floor(1690,e?'#2a2169':'#d9782e');
 pill('EP.8',540,250);tx('예제는 통과',540,392,146,'#fff',{o:INK,w:34});
 rr(490,1160,100,90,0,'#b9bfd1',INK,12);rr(120,680,840,490,40,'#2c2740',INK,16);rr(150,710,780,430,22,'#fff');
 ['예제 1','예제 2','제출'].forEach((s,i)=>{const y=785+i*140,on=i<2?t>.1+i*.3:e;rr(180,y-58,720,116,24,i<2?(on?'#d9f7e4':'#eeeaf6'):e?'#ffdfe2':'#eeeaf6');tx(s,215,y+4,70,INK,{a:'left'});
  if(on){tx(i<2?'통과':'시간 초과',i<2?770:770,y+4,70,i<2?'#1f8f57':'#e0213a',{a:'right'});at(835,y,pop(pr(t,i<2?.1+i*.3:P,.15)),0,()=>mark(0,0,1,i<2))}else if(i==2)for(let q=0;q<3;q++){el(700+q*46,y+Math.sin(t*12-q)*10,12,12);g.fillStyle='#a79fc0';g.fill()}});
 ham(540,1810,.92,{...JS,t,face:e?'shock':'happy',jit:Math.sin(t*50)*5,sweat:e,ear:e?14:-6,rot:e?0:Math.sin(t*12)*.05,arms:e?[[-215,-420],[215,-420]]:[[-250,-430+Math.sin(t*16)*20],[250,-430-Math.sin(t*16)*20]]});
 tag('제출은 시간 초과',540,562,116,e?1+.3*Math.exp(-(t-P)*14):0)}
// 공감 2: 반복문 쳇바퀴에 갇혔다
function sB(t){bg('#a9f0dc','#4fc0b4');floor(1640,'#23857f');const n=Math.floor(12345678+t*37654321).toLocaleString('en-US'),a=t*7,tired=t>1.35;
 tx('아직도 도는 중...',540,275,126,'#fff',{o:INK,w:32});rr(130,370,820,140,34,'#231c33',INK,12);tx(n+'번째',540,443,86,'#ffcf4a');
 wheelBack(540,1140,440,a);for(let i=0;i<5;i++){const k=(t*2.4+i*.2)%1;g.strokeStyle=`rgba(255,255,255,${.9*(1-k)})`;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(330-k*160,1220+i*48);g.lineTo(240-k*160,1220+i*48);g.stroke()}
 const b=Math.abs(Math.sin(t*16));ham(555,1535-b*18,.88,{...JS,t,face:tired?'dead':'panic',legs:1,sweat:1,rot:tired?.13+Math.sin(t*16)*.03:.06,ear:tired?14:0,arms:[[-210,-250+Math.sin(t*16)*90],[210,-250-Math.sin(t*16)*90]]});
 bubble(['언제 끝나요...?'],560,925,pop(pr(t,1.35,.2)),96)}
// 원인: 예제는 5장, 채점은 10만 장
const RN=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
function sC(t){dots('#3d4fb5','#1c2468');const P=3.75,e=t>P;if(e)shake(t,16*Math.exp(-(t-P-.25)*3));tx('왜 느릴까?',540,262,136,'#ffe14d',{o:INK,w:30});
 tag('입력 크기를 안 보고 풀어서',540,428,72,pop(pr(t,1.35,.22)),{b:'#fff',c:INK,r:0});floor(1700,'#121848');
 const k1=pop(pr(t,.5,.2)),k2=pop(pr(t,P,.2));
 at(285,790,k1||0,0,()=>{rr(-225,-240,450,480,40,'#e8f6ff',INK,14);tx('예제',0,-168,84,INK);for(let i=0;i<5;i++)ticket(-160+i*80,-10,.62,0,[5,2,7,2,4][i],TC[i]);tx('5장',0,155,130,'#1f8f57')});
 if(!e)at(795,790,pop(pr(t,.8,.2)),0,()=>{g.beginPath();g.roundRect(-225,-240,450,480,40);g.fillStyle='rgba(10,14,60,.4)';g.fill();g.setLineDash([28,20]);g.strokeStyle='#8f9cf0';g.lineWidth=10;g.stroke();g.setLineDash([]);tx('채점',0,-168,84,'#fff');tx('?',0,50+Math.sin(t*6)*14,230,'#ffe14d',{o:INK,w:26})});
 at(795,790,k2||0,0,()=>{rr(-225,-240,450,480,40,'#ffe2e0',INK,14);tx('채점',0,-168,84,INK);for(let i=0;i<34;i++)ticket(-165+RN(i)*330,-70+RN(i+50)*110,.42,(RN(i+9)-.5)*1.6,'',TC[i%5]);tx('10만 장',0,155,124,'#e0213a')});
 const heap=q=>{if(!e)return;for(let i=0;i<120;i++){if((i%2)!=q)continue;const x=RN(i+100)*1160-40,d=Math.abs(x-540)/540,y=(q?1790:1480+140*(1-d))+RN(i+300)*(q?150:260),k=ei(pr(t,P+RN(i+7)*.55,.35));if(k>0)ticket(x,L(-200,y,k),.8,(RN(i+11)-.5)*2.4*k,'',TC[i%5])}};heap(0);
 ham(540,1810,.84,{...JS,t,face:e?'panic':t<1.35?'ok':'shock',jit:-4,sweat:t>1.35,rot:e?Math.sin(t*20)*.05:t<1.35?.07:0,arms:e?[[-230,-520+Math.sin(t*18)*30],[230,-520-Math.sin(t*18)*30]]:t<1.35?[[-120,-150],[180,-370]]:t<2.7?[[-215,-420],[215,-420]]:[[-240,-470],[120,-150]]});heap(1)}
// 해결 1: 돋보기로 N의 최댓값 찾기
function sD(t){dots('#7cd0ff','#2f7fd6');head(1,'N의 최댓값 보기',t);const P=2.35,e=t>P;floor(1700,'#1c4f94');
 at(540,740,pop(pr(t,.1,.2)),0,()=>{rr(-470,-330,940,660,36,'#fff',INK,14);rr(-470,-330,940,110,36,'#ffe14d',INK,14);tx('문제',0,-272,76,INK);tx('번호표가 N장 있습니다.',-420,-140,68,INK,{a:'left'});tx('같은 번호가 있나요?',-420,-48,68,INK,{a:'left'});g.fillStyle='#ddd8e6';g.fillRect(-420,20,840,7);tx('제한 사항',-420,95,68,'#7d7792',{a:'left'});
  g.fillStyle='#fff2a8';if(e)g.fillRect(-430,160,860*eo(pr(t,P,.25)),120);tx('1 ≤ N ≤ 100,000',0,222,90,INK,{m:1});
  const c=eo(pr(t,P+.1,.35));if(c>0){g.beginPath();g.ellipse(220,220,232,78,-.03,-2,-2+c*6.6);g.strokeStyle='#e0213a';g.lineWidth=15;g.lineCap='round';g.stroke()}});
 const k=eo(pr(t,1.0,1.2)),mx=e?L(760,985,eo(pr(t,P,.3))):L(280,760,k)+Math.sin(t*5)*8,my=e?L(960,1290,eo(pr(t,P,.3))):L(640,960,k)+Math.sin(t*7)*8;
 const hx=e?790:L(420,700,k),S=.8,X=e?540:L(400,560,k);ham(X,1830,S,{...JS,t,face:e?'happy':'ok',lx:6,rot:e?Math.sin(t*9)*.04:L(-.05,.04,k),arms:e?[[-240,-430],[200,-440]]:[[-120,-150],[190,-470]]});
 if(!e){const ax=X+190*S,ay=1830-470*S;g.lineCap='round';g.beginPath();g.moveTo(ax,ay);g.lineTo(mx+40,my+100);g.strokeStyle=INK;g.lineWidth=44;g.stroke();g.strokeStyle='#ff8f7a';g.lineWidth=22;g.stroke();el(mx,my,118,118);g.fillStyle='rgba(190,235,255,.35)';g.fill();g.strokeStyle=INK;g.lineWidth=36;g.stroke();g.strokeStyle='#ffc93c';g.lineWidth=17;g.stroke();el(ax,ay,34,32);g.fillStyle='#ffd0b5';g.fill();g.strokeStyle=INK;g.lineWidth=14;g.stroke()}
 tag('최대 10만 장!',540,1190,124,pop(pr(t,P+.25,.2)));pow(540,1190,pr(t,P+.25,.4))}
// 해결 2: 10만 x 10만, 압력계가 터진다
function sE(t){const X=2.4,e=t>X;dots('#ff9f6b','#c8374a');head(2,'반복 횟수 어림하기',t);if(e)shake(t,4+14*Math.exp(-(t-X)*5));floor(1700,'#8a1f3c');
 at(540,530,pop(pr(t,.15,.2)),0,()=>{rr(-470,-120,940,240,34,'#1d1a2b',INK,14);code('for i in range(n):',-420,-48,66,'#8ff5bb',{m:1,a:'left'});code('  for j in range(n):',-420,50,66,'#ffcf4a',{m:1,a:'left'})});
 const a=pop(pr(t,1.6,.2));at(540,730,a,0,()=>tx('한 장마다 10만 장과 비교',0,0,82,'#fff',{o:INK,w:24}));
 at(540,875,pop(pr(t,X,.2)),0,()=>{rr(-470,-85,940,170,40,'#fff',INK,14);tx('10만 × 10만 = 100억 번',0,5,84,'#e0213a')});
 // 압력계
 const f=e?1+Math.sin(t*40)*.01:.05+.2*pr(t,.4,2),by=1095;if(e)for(let i=0;i<4;i++)fire(780+i*80,by+10,.36+(i%2)*.1,t+i);
 rr(90,by-48,900,96,48,'#fff',INK,14);g.save();g.beginPath();g.roundRect(97,by-41,886,82,41);g.clip();g.fillStyle=e?'#e0213a':'#4fd08a';g.fillRect(97,by-41,886*f,82);g.restore();
 g.fillStyle=INK;g.fillRect(434,by-66,14,132);tag('1억 번이 넘으면 위험!',540,1240,86,pop(pr(t,4.15,.2)),{r:0});if(t<4.15)tx('1억 번',441,by+112,70,'#fff',{o:INK,w:20});
 ham(540,1830,.76,{...JS,t,face:e?'panic':t<1.6?'ok':'shock',jit:5,sweat:t>1.6,rot:e?Math.sin(t*22)*.04:0,arms:e?t>4.15?[[-230,-120],[215,-560]]:[[-215,-455],[215,-455]]:t<1.6?[[-120,-150],[60,-245]]:[[-70,-250],[200,-400]]})}
// 해결 3: 번호표를 순서대로 세우면 같은 번호가 옆에 붙는다
const NU=[5,2,7,1,4,2,6],SO=[3,1,5,4,0,6,2];// SO[k]: k번째 자리에 오는 원래 자리
const PO=NU.map((_,i)=>SO.indexOf(i));
function sF(t){dots('#4fc98a','#12705a');head(3,'그다음 풀이 정하기',t);const Z=2.1,Q=4.45,m=t>Q;floor(1700,'#0b4a3f');
 const c=pop(pr(t,Z,.2));if(!m)at(540,480,c,0,()=>tx('순서대로 세우면',0,0,108,'#fff',{o:INK,w:28}));
 rr(40,905,1000,34,12,'#b9794a',INK,11);
 const pp=t>Q&&t<Q+.3?1+.18*Math.sin((t-Q)/.3*Math.PI):1;
 NU.map((n,i)=>i).sort((a,b)=>(NU[a]==2)-(NU[b]==2)).forEach(i=>{const k=pr(t,Z+PO[i]*.13,.45),q=k<.5?2*k*k:1-2*(1-k)**2,x=L(i,PO[i],q),two=NU[i]==2,s=pop(pr(t,.15+i*.05,.2));ticket(132+x*136,790-Math.sin(k*Math.PI)*(i%2?170:110)+(t<Z?Math.sin(t*9+i*2)*7:0),1.02*s*(two&&m?pp:1),t<Z?Math.sin(t*6+i)*.1:0,NU[i],TC[(NU[i]-1)%5],two&&t>3.2?'#ffe14d':0)});
 if(t>3.2&&!m){const k=pop(pr(t,3.2,.2));tag('같은 번호가 옆에!',540,1045,96,k,{r:0})}
 if(m){tx('옆 칸만 비교하면 끝!',540,480,108,'#fff',{o:INK,w:28});const u=cl((t-Q-.1)/1.3)*5,j=Math.floor(u),x=132+136*(j+.5+eo(cl((u-j)*2.2))*(j<5?1:0)-(0));const X=132+136*(Math.min(5,j+eo(cl((u-j)*2.2)))+.5);
  rr(X-146,680,292,216,34,null,'#e0213a',17);const J=Math.round((X-132)/136-.5),same=J==1;at(X,1035,1,0,()=>{rr(-150,-66,300,132,36,same?'#ffe14d':'#fff',INK,12);tx(same?'같다!':'다르다',0,4,82,same?'#e0213a':INK)})}
 const wx=m?132+136*(cl((t-Q-.1)/1.3)*5+.5):540,lead=t>Z&&t<Q;
 ham(m?L(250,830,(wx-200)/680):540,1810-(m?Math.abs(Math.sin(t*12))*22:0),.88,{...JS,t,legs:m,face:t<Z?'ok':'happy',lx:t<Z?Math.sin(t*4)*8:0,rot:lead?Math.sin(t*10)*.06:m?.05:0,arms:t<Z?[[-120,-150],[180,-360]]:lead?[[-240,-430+Math.sin(t*10)*70],[240,-430-Math.sin(t*10)*70]]:[[-150,-160],[120,-620]]});
 if(lead){const hx=540+240*.88,hy=1810-(430+Math.sin(t*10)*70)*.88;g.lineCap='round';g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(hx,hy-20);g.lineTo(hx+50,hy-130);g.stroke();g.strokeStyle='#fff';g.lineWidth=8;g.stroke()}}
// 전과 후: 코드와 반복 횟수를 나란히
function box(y,h,ok,cnt,src,k){if(k<=0)return;at(540,y+h/2,k,0,()=>{const T=-h/2;rr(-495,T,990,h,38,ok?'#e3fbeb':'#ffe3e0',INK,13);rr(-468,T+22,112,96,36,ok?'#23a865':'#e0213a',INK,9);tx(ok?'후':'전',-412,T+74,70,'#fff');tx(cnt,460,T+74,96,ok?'#138a50':'#e0213a',{a:'right'});tx(ok?'정렬 + 옆 칸':'이중 반복',-335,T+74,62,INK,{a:'left'});
 rr(-468,T+138,936,h-162,24,'#1d1a2b');src.forEach((s,i)=>code(s,-440,T+184+i*76,58,ok?'#8ff5bb':'#ff9aa5',{m:1,a:'left'}))})}
function sG(t){const Q=2.35,B=4.6,Z=6.55,e=t>Z;bg('#f1e8ff','#c3a9f2');
 box(215,316,0,'100억 번',['for i in range(n):','  for j in range(n):'],pop(pr(t,0,.2)));
 box(560,392,1,'약 170만 번',['a.sort()','for i in range(n-1):','  if a[i]==a[i+1]: ok=1'],pop(pr(t,Q,.22)));if(t>Q)pow(540,756,pr(t,Q,.4),'35,168,101');
 // 반복 횟수 막대: 실제 비율이면 '후'는 점보다 작다
 const k=eo(pr(t,B,.5));if(k>0){rr(60,985,960*k,54,20,'#e0213a',INK,9);if(t>B+.4){rr(60,1058,16,54,5,'#23a865',INK,7);tx('← 약 5,900분의 1!',100,1088,70,'#138a50',{a:'left',o:'#fff',w:14})}}
 tag('오늘은 N에 동그라미!',540,1212,94,pop(pr(t,Z,.2)));
 const s=t<Q?0:t<B?1:e?3:2;if(!s){const b=Math.abs(Math.sin(t*16));at(540,1170,pop(pr(t,.05,.25)),0,()=>{wheelBack(0,0,440,t*7);ham(15,395-b*16,.88,{...JS,t,face:'dead',legs:1,sweat:1,ear:14,rot:.1+Math.sin(t*16)*.03,arms:[[-210,-250+Math.sin(t*16)*90],[210,-250-Math.sin(t*16)*90]]})})}
 else ham(540,1840-(s==3?Math.abs(Math.sin(t*8))*20:0),.8,{...JS,t,face:'happy',rot:s==1?Math.sin(t*8)*.05:s==2?-.05:0,arms:[[[-140,-60],[140,-60]],[[-215,-440],[215,-440]],[[-215,-85],[190,-480]],[[-250,-420+Math.sin(t*14)*22],[250,-420-Math.sin(t*14)*22]]][s]})}
// 예고: EP.9 작년 목표도 올해 목표도 취업
function sH(t){bg('#ffb27a','#ffe3a0');const r=eo(pr(t,0,2.5));el(540,L(1330,1150,r),330,330);g.fillStyle='#fff0b8';g.fill();floor(1620,'#e0785a');pill('다음 EP.9',540,270,76);tx('작년 목표도 올해 목표도',540,425,98,'#fff',{o:INK,w:30});
 [['작년','#cfd6e4',.95,-.05],['올해','#ff8f7a',1.75,.05]].forEach((q,i)=>at(290+i*500,790,pop(pr(t,q[2],.2)),q[3],()=>{rr(-215,-240,430,480,26,'#fff',INK,14);rr(-215,-240,430,140,26,q[1],INK,14);tx(q[0]+' 목표',0,-165,82,INK);tx('취업',0,60,170,'#e0213a')}));
 const b=t>1.75;ham(540,1810,.95,{...JS,t,face:b?'shock':'ok',jit:Math.sin(t*46)*4,sweat:b,rot:b?0:-.05,arms:b?[[-215,-420],[215,-420]]:[[-245,-450],[120,-150]]})}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#6f7cf0','#3a2f8f');g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 wheelBack(540,1240,440,.3);ham(540,1650,1.02,{...JS,t:.3,face:'panic',sweat:1,legs:1,rot:.06,arms:[[-215,-430],[215,-200]]});
 pill('EP.8',540,315,76);tx('예제는 통과',540,475,166,'#fff',{o:INK,w:38});tag('제출은 시간 초과',540,678,122,1);g.restore()}
S.length=0;S.push([sA,3.0],[sB,2.9],[sC,5.4],[sD,4.2],[sE,5.8],[sF,6.0],[sG,8.3],[sH,3.4]);
