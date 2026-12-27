window.POST='합격';
const JS={tag:'취준생'};
function room(t,n){bg(n?'#2b2a55':'#bfe8dc',n?'#443a72':'#8fd3c8');
 rr(60,1010,220,280,18,n?'#141a3c':'#fff7d6',n?'#5d568f':'#fff',20);if(n){el(170,1110,38,38);g.fillStyle='#fff3c4';g.fill()}else{el(170,1150,54,54);g.fillStyle='#ffd23f';g.fill()}
 rr(800,1220,250,24,6,n?'#6b4a63':'#b9794a',INK,8);['#5cc8ff','#4fd08a','#ff9d5c','#ffd84d'].forEach((q,i)=>rr(822+i*46,1220-(110+(i*37)%50),42,110+(i*37)%50,6,q,INK,7))}
// 커서: x,y는 왼쪽 위, h는 높이
function cur(x,y,h,o={}){const w=Math.max(12,h*.15);rr(x,y,w,h,Math.min(26,w*.3),'#3f8cff',INK,Math.min(14,5+h*.012));
 if(!o.eyes)return;const X=x+w/2,Y=y+h*.2,z=w/150;for(const d of[-1,1]){const ex=X+d*35*z;
  if(o.happy){g.beginPath();g.arc(ex,Y+8*z,20*z,Math.PI*1.1,Math.PI*1.9);g.strokeStyle=INK;g.lineWidth=9*z;g.lineCap='round';g.stroke();continue}
  if(o.shut){g.beginPath();g.moveTo(ex-24*z,Y);g.lineTo(ex+24*z,Y);g.strokeStyle=INK;g.lineWidth=10*z;g.stroke();continue}
  el(ex,Y,29*z,31*z);g.fillStyle='#fff';g.fill();g.save();g.clip();el(ex+8*z,Y+8*z,12*z,12*z);g.fillStyle=INK;g.fill();g.fillStyle='#2a6bd0';g.fillRect(ex-40*z,Y-40*z,80*z,34*z);g.restore();el(ex,Y,29*z,31*z);g.strokeStyle=INK;g.lineWidth=8*z;g.stroke();
  g.strokeStyle='#1f4fa3';g.lineWidth=7*z;g.beginPath();g.arc(ex,Y+18*z,26*z,.5,Math.PI-.5);g.stroke()}
 g.strokeStyle=INK;g.lineWidth=9*z;g.lineCap='round';g.beginPath();if(o.happy)g.arc(X,Y+48*z,22*z,.2,Math.PI-.2);else g.arc(X,Y+92*z,22*z,Math.PI+.3,-.3);g.stroke()}
// 자소서 입력 칸. 글자 수는 실제 문자열 길이(공백 포함)
function card(y,h,lines,z,on,ch=92,o){rr(60,y,960,h,40,'#fff',INK,14);tx('지원 동기',110,y+66,56,INK,{a:'left'});const n=lines.join('').length;tx(n+' / 500자',970,y+66,50,n?'#2a8f63':'#ff3b4e',{a:'right'});
 g.fillStyle='#ddd8e6';g.fillRect(100,y+116,880,6);lines.forEach((l,i)=>tx(l,112,y+200+i*z*1.35,z,INK,{a:'left'}));
 const l=lines[lines.length-1];g.font=F(z);const X=112+g.measureText(l).width+(l?10:0),Y=y+200+(lines.length-1)*z*1.35-46;if(on)cur(X,Y,ch,o);return[X,Y]}
const blink=t=>t%.8<.45;
function sA(t){room(t,1);const s=1+t*.012;at(540,960,s,0,()=>{g.translate(-540,-960);
 ham(540,1590,.95,{...JS,t:t*.6,face:'dead',ear:12,arms:[[-120,-150],[120,-150]]});
 tx('자소서 지원 동기',540,290,132,'#fff',{o:INK,w:30});
 at(540,465,1,-.02,()=>{rr(-440,-95,880,190,44,'#ffe14d',INK,14);tx('3시간째 0글자',0,6,136,'#e0213a')});
 card(610,320,[''],84,blink(t))})}
// 시도 장면: 쓰고, 읽고, 지운다. 지울 때마다 커서가 커진다
function tryit(t,no,text,ty,del,say,face,h0,h1,D){room(t,1);const n=t<del?Math.ceil(pr(t,.15,ty)*text.length):Math.ceil((1-pr(t,del,.3))*text.length),gone=t>del+.3,k=gone?pop(pr(t,del+.3,.28)):0;
 if(gone)shake(t,(h1/40)*Math.exp(-(t-del-.3)*6));
 at(540,300,1+.12*Math.exp(-t*8),-.02,()=>tx(no+'번째 시도',0,0,136,'#ffe14d',{o:INK,w:30}));
 const sad=t>del-.45;ham(540,1590,.9,{...JS,t,face:sad?face:'happy',sweat:sad&&face!='dead',jit:Math.sin(t*60)*3,ear:sad?10:0,arms:sad?[[-215,-430],[215,-430]]:[[-190,-170+Math.sin(t*34)*22],[190,-170-Math.sin(t*34)*22]]});
 card(420,340,[text.slice(0,n)],84,1,L(h0,h1,k),{eyes:h1>400&&gone&&k>.5});
 if(t>del-.45)bubble([say],560,1000,pop(pr(t,del-.45,.18)),74)}
function sB(t){tryit(t,'1','저는 어릴 때부터',1.0,1.85,'너무 뻔해...','dead',92,130)}
function sC(t){tryit(t,'27','귀사의 무궁한 발전을',1.2,2.05,'이건 축사잖아!','panic',130,210)}
function sD(t){tryit(t,'27','월급이 필요해서요',1.05,1.9,'너무 솔직해!!','shock',210,900)}
function sE(t){bg('#23264d','#3b2f6e');const q=g.createRadialGradient(300,950,60,300,950,760);q.addColorStop(0,'rgba(110,170,255,.55)');q.addColorStop(1,'rgba(110,170,255,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 const a=t<3.0,sh=(t%.8)>.62;at(290,1530,1,Math.sin(t*3)*.02,()=>cur(-75,-900,900,{eyes:1,shut:sh}));
 ham(735,1590,.92,{...JS,t,face:t<3.6?'shock':'ok',jit:-6,ear:-8,arms:[[-120,-150],[120,-150]]});
 if(a)bubble(['저기... 나도 3시간째','깜빡이는 중이거든?'],540,545,pop(pr(t,.12,.25)),88,-190);else bubble(['제발 한 글자만','써주라...'],540,545,pop(pr(t,3.0,.22)),96,-190)}
const SENT=['불편한 걸 보면 ','직접 고치고 싶었습니다.'];
function sF(t){room(t);const n=Math.ceil(pr(t,.2,2.5)*(SENT[0].length+SENT[1].length)),a=SENT[0].slice(0,n),b=SENT[1].slice(0,Math.max(0,n-SENT[0].length)),done=t>3.0;
 if(done)for(let i=0;i<34;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1300)-900+(t-3.0)*900;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}
 ham(540,1590-(done?Math.abs(Math.sin(t*7))*26:0),.95,{...JS,t,face:'happy',arms:done?[[-250,-400+Math.sin(t*14)*20],[250,-400-Math.sin(t*14)*20]]:[[-190,-170+Math.sin(t*34)*22],[190,-170-Math.sin(t*34)*22]]});
 card(585,385,n>SENT[0].length?[a,b]:[a],76,1,92);
 if(!done)tx('한 글자... 한 글자...',540,390,96,'#fff',{o:INK,w:26});
 else{at(540,265,pop(pr(t,3.0,.25)),0,()=>tx('잘 쓰려 말고',0,0,118,'#fff',{o:INK,w:30}));at(540,430,pop(pr(t,3.7,.25)),-.02,()=>{rr(-420,-88,840,176,44,'#ffe14d',INK,14);tx('한 문장부터!',0,6,136,INK)})}}

// 원인: 무거운 "완벽한 첫 문장"이 배포찌를 누른다
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.07)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function sK(t){dots('#6a4fc0','#3c2a86');const L0=1.35,k=ei(pr(t,L0-.3,.3)),hit=t>L0?Math.exp(-(t-L0)*6):0;if(hit>.02)shake(t,26*hit);
 const p=t>L0?1:0,w=p?Math.sin(t*22)*.012:0;
 tx('왜 안 써질까?',540,290,132,'#ffe14d',{o:INK,w:30});
 ham(540,1590,1.05,{...JS,t,face:p?'panic':'ok',sweat:p,sx:p?1.13+hit*.12:1,sy:p?.8-hit*.12:1,rot:w,arms:p?[[-215,-560],[215,-560]]:[[-120,-150],[180,-360]]});
 const top=1590-640*1.05*(p?.8-hit*.12:1);if(t>L0-.3)at(540,L(-200,top-88,k),1,w,()=>{rr(-400,-105,800,210,34,'#4a4458',INK,16);rr(-370,-78,740,40,18,'rgba(255,255,255,.14)');tx('완벽한 첫 문장',0,8,112,'#fff')});
 at(540,480,pop(pr(t,1.75,.25)),0,()=>{rr(-455,-85,910,170,40,'#fff',INK,13);tx('처음부터 완벽하게 쓰려고 해서',0,5,72,INK)})}
const CC=['#ff8f7a','#5cc8ff','#4fd08a'],RW=[['내가 겪은 불편','학식 줄이 너무 길었다'],['그래서 해 본 일','대기 인원 앱을 만들었다'],['이 회사와 이어지는 점','예약 서비스를 만드는 회사다']],RT=[2.25,4.2,6.15];
// 해결: 빈칸 세 개에 메모를 적는다
function sL(t){dots('#2fae7a','#14705f');tx('문장 말고 세 칸만!',540,290,118,'#fff',{o:INK,w:30});
 let now=-1;RW.forEach((r,i)=>{const a=RT[i],on=t>a,k=pop(pr(t,.3+i*.12,.25)),pu=on&&t<a+.25?1+.05*Math.sin((t-a)/.25*Math.PI):1;if(on)now=i;
  if(k>0)at(540,480+i*222,k*pu,0,()=>{rr(-485,-100,970,200,36,on?'#fff':'rgba(255,255,255,.55)',INK,12);rr(-460,-76,112,152,24,CC[i],INK,8);tx(i+1,-404,5,84,'#fff',{o:INK,w:14});tx(r[0],-320,-42,60,INK,{a:'left'});
   if(on){const n=Math.ceil(pr(t,a+.55,.85)*r[1].length);tx(r[1].slice(0,n),-320,42,58,'#1c7d50',{a:'left'})}else{g.fillStyle='rgba(43,29,46,.22)';g.fillRect(-320,58,700,8)}})});
 const wr=now>=0&&t<RT[now]+1.45;ham(540,1690,.86,{...JS,t,face:t>7.6?'happy':'ok',arms:[[-150,-150],[wr?170+Math.sin(t*30)*34:200,wr?-330+Math.cos(t*30)*16:-250]]});
 at(540+(wr?170+Math.sin(t*30)*34:200)*.86,1690+(wr?-330+Math.cos(t*30)*16:-250)*.86,1,.5,()=>{rr(-15,-125,30,110,8,'#ffe14d',INK,8);g.beginPath();g.moveTo(-15,-125);g.lineTo(0,-160);g.lineTo(15,-125);g.closePath();g.fillStyle=INK;g.fill()})}
// 결과: 고치기 전과 후를 나란히
const AF=[['학식 줄이 길어서',0],['대기 인원 앱을 만들었습니다.',1],['이 경험을 예약 서비스에 쓰겠습니다.',2]];
function sM(t){room(t);
 at(540,360,pop(pr(t,.05,.25)),0,()=>{rr(-480,-105,960,210,36,'#ffe3e0',INK,12);rr(-455,-80,150,66,33,'#e0213a');tx('전',-380,-46,48,'#fff');tx('저는 어릴 때부터 개발을 좋아해...',-450,42,58,'#8a5c62',{a:'left'});const c=eo(pr(t,.6,.35));if(c>0){g.beginPath();g.moveTo(-455,42);g.lineTo(-455+c*860,42);g.strokeStyle='#e0213a';g.lineWidth=11;g.stroke()}});
 const k=pop(pr(t,1.1,.28));if(k>0)at(540,745,k,0,()=>{rr(-490,-235,980,470,40,'#fff',INK,14);rr(-460,-205,150,66,33,'#23a865');tx('후',-385,-171,48,'#fff');
  AF.forEach((r,i)=>{const a=[2.9,3.95,5.3][i],on=eo(pr(t,a-.1,.35)),z=i==2?55:60,y=-82+i*112;g.font=F(z);const w=g.measureText(r[0]).width;g.globalAlpha=.38;g.fillStyle=CC[i];g.fillRect(-452,y+2,(w+14)*on,34);g.globalAlpha=1;tx(r[0],-445,y,z,INK,{a:'left'})})});
 const e=t>7.45;ham(540,1735-(e?Math.abs(Math.sin(t*8))*22:0),.88,{...JS,t,face:t>1.1?'happy':'dead',arms:e?[[-250,-400+Math.sin(t*14)*20],[250,-400-Math.sin(t*14)*20]]:[[-120,-150],[200,-420]]});
 bubble(['오늘은 세 칸만!'],540,1165,pop(pr(t,7.45,.22)),76)}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#4a4fb0','#2b2a55');g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 rr(355,295,370,74,37,INK);tx('취준 공감',540,334,42,'#ffe14d');tx('자소서 지원 동기',540,480,130,'#fff',{o:INK,w:34});
 at(540,670,1,-.025,()=>{rr(-470,-105,940,210,44,'#ffe14d',INK,14);tx('3시간째 0글자',0,6,146,'#e0213a')});
 cur(130,840,720,{eyes:1});ham(640,1600,1.12,{...JS,t:.3,face:'dead',ear:12,arms:[[-120,-150],[120,-150]]});g.restore()}
S.length=0;S.push([sA,2.8],[sB,2.6],[sD,3.0],[sK,4.8],[sL,8.4],[sM,9.2]);
