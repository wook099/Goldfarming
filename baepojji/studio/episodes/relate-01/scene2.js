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
function sB(t){tryit(t,'1','저는 어릴 때부터',.75,1.55,'너무 뻔해...','dead',92,130)}
function sC(t){tryit(t,'27','귀사의 무궁한 발전을',.6,1.3,'이건 축사잖아!','panic',130,210)}
function sD(t){tryit(t,'84','월급이 필요해서요',.6,1.4,'너무 솔직해!!','shock',210,900)}
function sE(t){bg('#23264d','#3b2f6e');const q=g.createRadialGradient(300,950,60,300,950,760);q.addColorStop(0,'rgba(110,170,255,.55)');q.addColorStop(1,'rgba(110,170,255,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 const a=t<1.75,sh=(t%.8)>.62;at(290,1530,1,Math.sin(t*3)*.02,()=>cur(-75,-900,900,{eyes:1,shut:sh}));
 ham(735,1590,.92,{...JS,t,face:t<2.3?'shock':'ok',jit:-6,ear:-8,arms:[[-120,-150],[120,-150]]});
 if(a)bubble(['저기... 나도 3시간째','깜빡이는 중이거든?'],540,545,pop(pr(t,.12,.25)),88,-190);else bubble(['제발 한 글자만','써주라...'],540,545,pop(pr(t,1.75,.22)),96,-190)}
const SENT=['불편한 걸 보면 ','직접 고치고 싶었습니다.'];
function sF(t){room(t);const n=Math.ceil(pr(t,.2,1.1)*(SENT[0].length+SENT[1].length)),a=SENT[0].slice(0,n),b=SENT[1].slice(0,Math.max(0,n-SENT[0].length)),done=t>1.45;
 if(done)for(let i=0;i<34;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1300)-900+(t-1.45)*900;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}
 ham(540,1590-(done?Math.abs(Math.sin(t*7))*26:0),.95,{...JS,t,face:'happy',arms:done?[[-250,-400+Math.sin(t*14)*20],[250,-400-Math.sin(t*14)*20]]:[[-190,-170+Math.sin(t*34)*22],[190,-170-Math.sin(t*34)*22]]});
 card(585,385,n>SENT[0].length?[a,b]:[a],76,1,92);
 if(!done)tx('한 글자... 한 글자...',540,390,96,'#fff',{o:INK,w:26});
 else{at(540,265,pop(pr(t,1.45,.25)),0,()=>tx('잘 쓰려 말고',0,0,118,'#fff',{o:INK,w:30}));at(540,430,pop(pr(t,1.65,.25)),-.02,()=>{rr(-420,-88,840,176,44,'#ffe14d',INK,14);tx('한 문장부터!',0,6,136,INK)})}}
function cover2(){g.setTransform(1,0,0,1,0,0);g.save();bg('#4a4fb0','#2b2a55');g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
 rr(355,295,370,74,37,INK);tx('취준 공감',540,334,42,'#ffe14d');tx('자소서 지원 동기',540,480,130,'#fff',{o:INK,w:34});
 at(540,670,1,-.025,()=>{rr(-470,-105,940,210,44,'#ffe14d',INK,14);tx('3시간째 0글자',0,6,146,'#e0213a')});
 cur(130,840,720,{eyes:1});ham(640,1600,1.12,{...JS,t:.3,face:'dead',ear:12,arms:[[-120,-150],[120,-150]]});g.restore()}
S.length=0;S.push([sA,2.4],[sB,2.4],[sC,2.1],[sD,2.5],[sE,3.4],[sF,3.8]);
