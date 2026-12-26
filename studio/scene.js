const W=1080,H=1920,g=c.getContext('2d'),INK='#2b1d2e';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,d)=>cl((t-a)/d),eo=x=>1-(1-x)**3,ei=x=>x*x*x,L=(a,b,k)=>a+(b-a)*k;
const pop=x=>x<=0?0:x>=1?1:1+2.2*(x-1)**3+1.2*(x-1)**2;
const F=(s,m)=>`${m?'700 ':''}${s}px ${m?'"JetBrains Mono",':''}Jua,"Noto Sans CJK KR"`;
function at(x,y,s,r,f){g.save();g.translate(x,y);g.rotate(r||0);if(Array.isArray(s))g.scale(...s);else g.scale(s,s);f();g.restore()}
function el(x,y,a,b,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,7)}
function rr(x,y,w,h,r,f,s,lw=8){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
function tx(s,x,y,z,col,o={}){g.font=F(z,o.m);g.textAlign=o.a||'center';g.textBaseline='middle';g.lineJoin='round';if(o.o){g.strokeStyle=o.o;g.lineWidth=o.w||20;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)}
function bg(a,b){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-100,-100,W+200,H+200)}
function bubble(lines,x,y,k,z=66,tail=0){if(k<=0)return;at(x,y,k,0,()=>{g.font=F(z);const w=Math.max(...lines.map(l=>g.measureText(l).width))+100,h=lines.length*z*1.25+64;
 const p=new Path2D();p.roundRect(-w/2,-h,w,h,56);const q=new Path2D();q.moveTo(tail-34,-14);q.lineTo(tail+10,58);q.lineTo(tail+40,-14);q.closePath();
 g.strokeStyle=INK;g.lineWidth=20;g.lineJoin='round';g.stroke(p);g.stroke(q);g.fillStyle='#fff';g.fill(p);g.fill(q);
 lines.forEach((l,i)=>tx(l,0,-h+32+z*1.25*(i+.5)+3,z,INK))})}
// ---- hamster: origin between the feet, about 620 tall
function ham(x,y,s,o={}){const f=o.face||'ok',t=o.t||0,FUR='#f4ae5c',CR='#fff1d8',HD=o.hood||'#3f6fd8';
 at(x,y,s,o.rot||0,()=>{const br=1+Math.sin(t*4)*.008;g.scale((o.sx||1)/br,(o.sy||1)*br);g.lineCap='round';g.lineJoin='round';
 const st=()=>{g.strokeStyle=INK;g.lineWidth=18;g.stroke()},fi=q=>{g.fillStyle=q;g.fill()};
 if(o.bag){rr(-245,-290,490,250,80,'#e2574c',INK,9)}
 const la=o.legs?Math.sin(t*16)*26:0;
 for(const d of[-1,1]){el(d*95,2-(d>0?Math.max(0,la):Math.max(0,-la)),66,32);st();fi('#ffb9a8')}
 g.beginPath();g.moveTo(-150,-290);g.bezierCurveTo(-245,-190,-225,-10,-120,-6);g.lineTo(120,-6);g.bezierCurveTo(225,-10,245,-190,150,-290);g.closePath();st();fi(HD);
 rr(-95,-105,190,72,26,'rgba(0,0,30,.16)');
 if(o.bag)for(const d of[-1,1]){g.beginPath();g.moveTo(d*120,-280);g.quadraticCurveTo(d*165,-180,d*140,-60);g.strokeStyle='#b93b34';g.lineWidth=30;g.stroke()}
 // badge
 g.beginPath();g.moveTo(-70,-250);g.lineTo(0,-150);g.lineTo(70,-250);g.strokeStyle='#ffd84d';g.lineWidth=11;g.stroke();
 rr(-44,-160,88,70,12,'#fff',INK,6);{const T=o.tag||'신입';tx(T,0,-123,T.length>2?28:36,INK)};
 // head
 const hd=()=>{g.beginPath();g.moveTo(0,-600);g.bezierCurveTo(150,-600,215,-510,225,-420);g.bezierCurveTo(290,-350,250,-225,120,-222);g.lineTo(-120,-222);g.bezierCurveTo(-250,-225,-290,-350,-225,-420);g.bezierCurveTo(-215,-510,-150,-600,0,-600);g.closePath()};
 const ed=o.ear||0;
 for(const d of[-1,1]){el(d*165,-568+ed,62,66,d*.4);st();fi(FUR);el(d*165,-564+ed,34,38,d*.4);fi('#ff9e9e')}
 if(o.pouch)for(const d of[-1,1]){el(d*(140+45*o.pouch),-312,70+50*o.pouch,68+38*o.pouch);st()}
 hd();st();if(o.pouch)for(const d of[-1,1]){el(d*(140+45*o.pouch),-312,70+50*o.pouch,68+38*o.pouch);fi(CR)}
 hd();fi(FUR);g.save();hd();g.clip();
 el(-105,-300,150,112);fi(CR);el(105,-300,150,112);fi(CR);g.beginPath();g.moveTo(-34,-610);g.quadraticCurveTo(0,-440,0,-420);g.quadraticCurveTo(0,-440,34,-610);fi(CR);
 if(o.pouch)for(const d of[-1,1]){el(d*150,-290,100,70);fi(CR)}g.fillStyle='rgba(180,90,30,.16)';el(-250,-560,90,220,.5);g.fill();g.restore();if(o.pouch)for(const d of[-1,1]){el(d*205,-300,62,66);fi(CR)}
 // eyes
 const E=(d)=>{const X=d*98,Y=-425;g.strokeStyle=INK;g.lineWidth=14;
  if(f=='happy'){g.beginPath();g.arc(X,Y+14,32,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  else if(f=='shock'){el(X,Y,56,62);g.lineWidth=11;g.stroke();fi('#fff');const j=o.jit||0;el(X+j,Y,11,11);fi(INK)}
  else if(f=='panic'){g.beginPath();g.moveTo(X-d*-30,Y-30);g.lineTo(X-d*24,Y);g.lineTo(X+d*30,Y+30);g.stroke()}
  else{const bl=(t%2.6)>2.48&&f=='ok';if(bl){g.beginPath();g.moveTo(X-28,Y);g.lineTo(X+28,Y);g.stroke();return}
   el(X,Y,33,38);fi(INK);el(X-10+(o.lx||0),Y-13,12,12);fi('#fff');el(X+11,Y+13,6,6);fi('#fff');
   if(f=='dead'){g.save();el(X,Y,37,42);g.clip();g.fillStyle=FUR;g.fillRect(X-50,Y-50,100,54);g.restore();g.beginPath();g.moveTo(X-36,Y+4);g.lineTo(X+36,Y+4);g.lineWidth=11;g.stroke();
     g.strokeStyle='#9a5f86';g.lineWidth=9;for(const q of[52,68]){g.beginPath();g.arc(X,Y+q-40,40,.5,Math.PI-.5);g.stroke()}}
   if(f=='smug'){g.beginPath();g.moveTo(X-d*34,Y-62);g.lineTo(X+d*30,Y-74);g.lineWidth=12;g.stroke()}}};
 E(-1);E(1);
 for(const d of[-1,1]){el(d*178,-345,38,24);fi(f=='shock'?'rgba(120,150,220,.45)':'rgba(255,110,110,.45)')}
 el(0,-378,20,14);fi('#e8607a');g.strokeStyle=INK;g.lineWidth=10;
 if(f=='shock'||f=='panic'||f=='eat'){const m=f!='shock'?1+Math.sin(t*40)*.15:1;el(0,-305,44,48*m);g.fillStyle='#7a2437';g.fill();g.stroke();rr(-17,-350,15,24,4,'#fff');rr(2,-350,15,24,4,'#fff')}
 else if(f=='happy'){g.beginPath();g.moveTo(-52,-350);g.quadraticCurveTo(0,-335,52,-350);g.quadraticCurveTo(40,-275,0,-275);g.quadraticCurveTo(-40,-275,-52,-350);g.closePath();g.fillStyle='#7a2437';g.fill();g.stroke();rr(-16,-343,32,20,4,'#fff')}
 else if(f=='bug'){el(0,-300,70,58);g.fillStyle='#7a2437';g.fill();g.stroke();g.save();el(0,-300,70,58);g.clip();
  g.strokeStyle='#8df0a6';g.lineWidth=8;for(const d of[-1,1]){g.beginPath();g.moveTo(d*14,-315);g.quadraticCurveTo(d*16,-336,d*32,-336);g.stroke();el(d*34,-335,7,7);fi('#8df0a6')}g.strokeStyle=INK;
  el(0,-272,54,50);g.lineWidth=10;g.fillStyle='#45cf6e';g.fill();g.stroke();for(const d of[-1,1]){el(d*18,-290,15,16);fi('#fff');el(d*18+3,-288,7,8);fi(INK)}g.restore();
  g.lineWidth=10;g.beginPath();g.ellipse(0,-300,70,58,0,.15,Math.PI-.15);g.stroke()}
 else if(f=='dead'){g.beginPath();for(let i=0;i<=8;i++)g.lineTo(-44+i*11,-325+(i%2?8:-6));g.stroke()}
 else{g.beginPath();g.arc(-22,-352,22,0,Math.PI);g.stroke();g.beginPath();g.arc(22,-352,22,0,Math.PI);g.stroke()}
 g.strokeStyle='rgba(43,29,46,.55)';g.lineWidth=5;for(const d of[-1,1])for(const q of[-1,1]){g.beginPath();g.moveTo(d*205,-335+q*14);g.lineTo(d*275,-342+q*30);g.stroke()}
 // arms
 const A=o.arms||[[-120,-150],[120,-150]];A.forEach((h,i)=>{const d=i?1:-1;g.beginPath();g.moveTo(d*170,-215);g.quadraticCurveTo(d*215,(h[1]-215)/2+30,h[0],h[1]);g.strokeStyle=INK;g.lineWidth=88;g.stroke();g.strokeStyle=HD;g.lineWidth=70;g.stroke();el(h[0],h[1],42,40);st();fi('#ffd0b5')});
 if(o.phone){const[a,b]=A[1];at(a,b-60,1,-.12,()=>{rr(-46,-85,92,165,16,'#33304a',INK,9);rr(-34,-70,68,130,8,o.phone)})}
 if(o.sweat)for(let i=0;i<4;i++){const k=(t*1.7+i*.25)%1,d=i%2?1:-1;at(d*(190+k*150),-560-Math.sin(k*3)*90+k*110,1-k*.4,d*-.5,()=>{g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(34,14,0,24);g.quadraticCurveTo(-34,14,0,-34);g.fillStyle='#7fd4ff';g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke()})}
 })}
function clock(day,tm,col,y=300,k=1){at(540,y,k,0,()=>{rr(-370,-105,740,210,46,'#231c33',INK,14);rr(-344,-79,688,158,28,'#15101f');tx(day,-215,6,day.length>1?78:104,'#fff');tx(tm,95,8,148,col,{m:1})})}
function office(t,night){
 bg(night?'#23264d':'#ffd9a8',night?'#3a3566':'#ffb58c');
 // window
 g.save();g.beginPath();g.roundRect(90,470,900,640,30);g.fillStyle=night?'#0f1433':'#ff9d6c';g.fill();g.save();g.clip();
 if(night){el(820,610,62,62);g.fillStyle='#fff3c4';g.fill();for(let i=0;i<26;i++){g.globalAlpha=.5+.5*Math.sin(t*3+i*2);g.fillStyle='#fff';g.fillRect(110+(i*137)%860,490+(i*71)%300,6,6)}g.globalAlpha=1}
 else{const q=g.createLinearGradient(0,470,0,1110);q.addColorStop(0,'#ff8f6b');q.addColorStop(1,'#ffd98a');g.fillStyle=q;g.fillRect(90,470,900,640);el(800,900,105,105);g.fillStyle='#fff0b8';g.fill()}
 for(let i=0;i<8;i++){const h=150+(i*83)%230,x=80+i*120;g.fillStyle=night?'#1d2350':'#d9705f';g.fillRect(x,1110-h,112,h);for(let a=0;a<3;a++)for(let b=0;b<h/50-1;b++){g.fillStyle=(i*3+a*5+b*7)%(night?6:3)==0?'#ffe28a':'rgba(255,255,255,.08)';g.fillRect(x+16+a*30,1110-h+20+b*48,18,26)}}
 g.restore();g.beginPath();g.roundRect(90,470,900,640,30);g.strokeStyle=night?'#565189':'#fff4e2';g.lineWidth=24;g.stroke();g.beginPath();g.moveTo(540,470);g.lineTo(540,1110);g.lineWidth=16;g.stroke();g.restore()}
function desk(t,night){
 g.fillStyle=night?'#6b4a63':'#c97b4a';g.fillRect(-100,1410,W+200,700);g.fillStyle=night?'#8a6078':'#e79a5f';g.fillRect(-100,1400,W+200,64);g.fillStyle=INK;g.fillRect(-100,1392,W+200,10);
 if(night){g.save();const q=g.createRadialGradient(540,1200,40,540,1150,480);q.addColorStop(0,'rgba(140,200,255,.38)');q.addColorStop(1,'rgba(140,200,255,0)');g.fillStyle=q;g.fillRect(0,600,W,900);g.restore()}
 rr(335,1205,410,215,24,night?'#8f93ad':'#d5d9e6',INK,12);rr(300,1408,480,34,14,night?'#777b96':'#b9bfd1',INK,10);tx('</>',540,1312,76,night?'#5c6080':'#8d94ad',{m:1});
 const mugs=night?4:1;for(let i=0;i<mugs;i++){const x=846+(i%2)*110,y=1402-(i>1?112:0);if(i>1&&i%2)continue;g.beginPath();g.arc(x+48,y-55,24,-1.6,1.6);g.strokeStyle=INK;g.lineWidth=14;g.stroke();rr(x-46,y-104,92,104,14,['#fff','#ff8b7a','#8fe0c0'][i%3],INK,9)}
 rr(96,1290,130,120,8,'#ffe66d',INK,8);tx(window.POST||'칼퇴',161,1350,48,INK)}
function shake(t,a){g.translate(Math.sin(t*91)*a,Math.cos(t*77)*a)}
function sceneA(t){const z=1+t*.02;g.translate(540,960);g.scale(z,z);g.translate(-540,-960);office(t);
 ham(540,1500,1.25,{t,face:'smug',arms:[[-215,-85],[215,-85]],lx:Math.sin(t*2)*3});desk(t);clock('금','17:'+(t%1<.5||1?'58':'58'),'#ffcf4a',278);bubble(['한 줄만 고쳤으니까','괜찮겠지?'],540,680,t<.0?1:pop(pr(t,-.45,.45)),70)}
function btn(y,down,lab){const d=down*26;rr(210,y+34,660,170,50,'#0f7a45',INK,14);rr(210,y+d,660,170,50,down?'#22b468':'#2bd07c',INK,14);tx(lab,540,y+88+d,92,'#fff')}
function sceneB(t){bg('#7a6cf0','#4a3fb8');const im=1.35,hit=t>im?Math.exp(-(t-im)*7):0;if(hit>.02)shake(t,26*hit);
 at(540,0,L(.9,1,eo(pr(t,0,.25))),0,()=>{g.translate(-540,0);rr(60,360,960,640,36,'#1d1a2b',INK,14);g.save();g.beginPath();g.roundRect(60,360,960,640,36);g.clip();g.fillStyle='#302b45';g.fillRect(60,360,960,90);['#ff6b5e','#ffc93f','#3ecf6a'].forEach((q,i)=>{el(112+i*48,405,15,15);g.fillStyle=q;g.fill()});tx('payment.js',540,407,42,'#cfc9e8',{m:1});
 tx('const ship  = 3000;',110,540,46,'#8f89aa',{m:1,a:'left'});g.fillStyle='#5b2435';g.fillRect(60,605,960,96);tx('- const price = 1000;',74,654,50,'#ff9aa5',{m:1,a:'left'});
 const n=Math.floor(pr(t,.15,.5)*23),s='+ const price = "1000";'.slice(0,n);g.fillStyle='#1c5138';g.fillRect(60,705,960,96);tx(s,74,754,50,'#8ff5bb',{m:1,a:'left'});
 tx('total = price + ship;',110,870,46,'#8f89aa',{m:1,a:'left'});g.restore()});
 tx('따옴표만 붙였는데 뭐',540,265,80,'#fff',{o:INK,w:22});
 const dn=t>im?1:0;btn(1130,dn,dn?'배포 중...':'배포하기');
 const k=t<im?eo(pr(t,.75,.4))*.72+ei(pr(t,1.2,.15))*.28:1-eo(pr(t,im+.25,.4));at(640,L(2150,1330,k),1,-.2,()=>{g.beginPath();g.moveTo(0,60);g.lineTo(130,900);g.lineCap='round';g.strokeStyle=INK;g.lineWidth=216;g.stroke();g.strokeStyle='#3f6fd8';g.lineWidth=186;g.stroke();el(0,20,122,112);g.fillStyle='#ffd0b5';g.fill();g.lineWidth=15;g.strokeStyle=INK;g.stroke();for(const q of[-1,0,1]){el(q*62,-62+Math.abs(q)*16,34,38);g.fillStyle='#ffd0b5';g.fill();g.stroke()}});
 if(t>im&&t<im+.3){const e=(t-im)/.3;g.strokeStyle=`rgba(255,255,255,${1-e})`;g.lineWidth=18;for(let i=0;i<14;i++){const a=i/14*6.28;if(Math.sin(a)<-.5)continue;g.beginPath();g.moveTo(540+Math.cos(a)*(380+e*120),1235+Math.sin(a)*(170+e*120));g.lineTo(540+Math.cos(a)*(450+e*260),1235+Math.sin(a)*(240+e*260));g.stroke()}}}
function street(t,mv){bg('#ff9f7a','#ffdf9e');el(800,760,120,120);g.fillStyle='#fff2bf';g.fill();
 for(let i=0;i<9;i++){const w=210,x=((i*w-mv*.35)%(9*w)+9*w)%(9*w)-w,h=360+(i*97)%330;g.fillStyle='#d8788a';g.fillRect(x,1350-h,w-18,h);for(let a=0;a<3;a++)for(let b=0;b<h/90-1;b++){g.fillStyle=(i+a*2+b*3)%3?'rgba(255,255,255,.14)':'#ffe9a0';g.fillRect(x+26+a*54,1350-h+36+b*84,32,46)}}
 g.fillStyle='#8a6b95';g.fillRect(-100,1345,W+200,700);g.fillStyle='#a786ad';g.fillRect(-100,1345,W+200,44);g.fillStyle='#ffe9a0';for(let i=0;i<7;i++)g.fillRect(((i*260-mv)%1820+1820)%1820-260,1640,140,22)}
function sceneC(t){street(t,t*560);const b=Math.abs(Math.sin(t*8));ham(540,1500-b*46,1.2,{t,face:'happy',bag:1,legs:1,rot:Math.sin(t*8)*.05,arms:[[-265,-330-b*50],[265,-330-b*50]]});
 for(let i=0;i<46;i++){const x=(i*197)%1080+Math.sin(t*3+i)*30,y=((i*311)%1500)-300+t*620;at(x,y,1,t*5+i,()=>{g.fillStyle=['#ff5d6c','#3f8cff','#ffe14d','#2bd07c','#fff'][i%5];g.fillRect(-13,-8,26,16)})}
 at(540,330,pop(pr(t,0,.3)),-.03,()=>{rr(-390,-110,780,220,60,'#2bd07c',INK,14);tx('배포 성공!',0,6,130,'#fff',{o:INK,w:22})});bubble(['칼퇴다~!'],540,640,pop(pr(t,.45,.3)),88)}
function note(x,y,who,msg,col,k,big){if(k<=0)return;at(x,y,k,0,()=>{const h=big?300:148;rr(-480,0,960,h,40,'#fff',INK,10);rr(-452,26,96,96,26,col);tx(who[0],-404,76,58,'#fff');tx(who,-330,50,40,'#8a8494',{a:'left'});(Array.isArray(msg)?msg:[msg]).forEach((m,i)=>tx(m,big?-440:-330,big?172+i*76:104,big?64:50,INK,{a:'left'}))})}
function sceneD(t){const sh=t>1.35,z=sh?1+eo(pr(t,1.35,.18))*.42:1;g.translate(540,1010);g.scale(z,z);g.translate(-540,-1010);if(sh)shake(t,9);street(0,1120);
 if(sh){g.fillStyle='rgba(40,40,110,.55)';g.fillRect(-200,-200,1500,2400);g.strokeStyle='rgba(255,255,255,.55)';for(let i=0;i<40;i++){const a=i/40*6.28+Math.floor(t*15)*.3,r=520+(i*61)%130;g.lineWidth=6+(i%4)*5;g.beginPath();g.moveTo(540+Math.cos(a)*r,1010+Math.sin(a)*r);g.lineTo(540+Math.cos(a)*1500,1010+Math.sin(a)*1500);g.stroke()}}
 const bz=t<.45?Math.sin(t*120)*7:0;ham(540+bz*.4,1500,1.2,{t,face:sh?'shock':'ok',bag:1,jit:Math.sin(t*70)*4,ear:sh?-14:0,sweat:sh,arms:[[-120,-150],[135+bz,-160]],phone:sh?'#ff5d6c':'#bfe6ff'});
 if(!sh)note(540,250,'고객센터',['1,000원짜리 샀는데','10,003,000원 결제됐어요'],'#ff7a59',pop(pr(t,.08,.25)),1)}
function sceneE(t){const f=.5+.5*Math.sin(t*13);bg('#ff5a5a','#a81f45');g.fillStyle=`rgba(60,0,30,${f*.35})`;g.fillRect(0,0,W,H);shake(t,5+t*3);
 ham(540,1765,1.02,{t,face:'panic',sweat:1,rot:Math.sin(t*22)*.04,arms:[[-215,-455],[215,-455]],hood:'#3f6fd8'});
 const N=[['결제팀','결제 금액이 이상해요!!','#7a5cff'],['CS팀','문의 전화 폭주 중입니다','#ff9d2e'],['팀장님','혹시 방금 배포한 사람?','#2f8cff'],['대표님','(입력 중...)','#2b1d2e']];
 N.forEach((n,i)=>{const s=.1+i*.42,k=pr(t,s,.2);note(540,L(120,430+i*166,eo(k)),n[0],n[1],n[2],k?1:0)});
 const e=Math.floor(L(1,999,ei(pr(t,0,1.9)))),done=t>1.9;at(540,320,done?1.08+Math.sin(t*30)*.03:1,0,()=>tx('에러 '+(done?'999+':e)+'건',0,0,150,'#fff',{o:INK,w:30}))}
function fire(x,y,s,t){for(const[q,k]of[['#ff5a2e',1],['#ffa62e',.68],['#ffe66d',.38]]){g.fillStyle=q;g.beginPath();g.moveTo(x-90*s*k,y);const w=Math.sin(t*19+x)*26*s;g.quadraticCurveTo(x-120*s*k,y-130*s*k,x-20*s*k+w,y-280*s*k-Math.sin(t*23+x)*24);g.quadraticCurveTo(x+20*s*k,y-170*s*k,x+60*s*k+w*.5,y-210*s*k);g.quadraticCurveTo(x+120*s*k,y-80*s*k,x+90*s*k,y);g.fill()}}
function sceneF(t){bg('#3a1440','#8c1f3d');shake(t,9);for(let i=0;i<8;i++)fire(i*155,1420,1.5+(i*37%10)/10,t+i);
 const a=Math.sin(t*55)*40;ham(540,1500,1.25,{t,face:'panic',sweat:1,rot:Math.sin(t*30)*.03,arms:[[-205,-90+a],[205,-90-a]]});desk(t);
 for(let i=0;i<9;i++){const k=(t*2.6+i/9)%1;at(540+Math.sin(i*2.4)*k*520,1380-Math.sin(k*3.1)*330,1,t*9+i,()=>rr(-26,-26,52,52,10,'#fff',INK,7))}
 for(let i=0;i<3;i++){const k=pop(pr(t,.05+i*.4,.18));if(k)at(540+[-150,120,0][i],[270,430,610][i],k*(1+i*.18),[-.08,.06,-.03][i],()=>tx('롤백!!',0,0,150,['#ffe66d','#fff','#ff8f5e'][i],{o:INK,w:30}))}}
function sceneG(t){const z=1.0+t*.02;g.translate(540,960);g.scale(z,z);g.translate(-540,-960);office(t,1);ham(540,1500+Math.sin(t*2)*5,1.25,{t:t*.5,face:'dead',ear:16,arms:[[-215,-85],[215,-85]],hood:'#35579f'});desk(t,1);clock('토','03:12','#ff6b6b',278);bubble(['한 줄만 더 고치면','되겠지...?'],540,680,pop(pr(t,.75,.3)),70)}
const S=[[sceneA,2.2],[sceneB,2.2],[sceneC,2],[sceneD,2.4],[sceneE,2.5],[sceneF,1.4],[sceneG,2.9]];
function frame(i,t){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.save();S[i][0](t);g.restore();}
const ready=(async()=>{const src=await(await fetch('scene.js').catch(()=>({text:()=>''}))).text?.()||'';const s=window.TXT||'';await document.fonts.load('80px Jua',s);await document.fonts.load('700 50px "JetBrains Mono"','abc123');await document.fonts.ready})();

function avatar(){g.setTransform(1,0,0,1,0,0);g.save();g.fillStyle='#ffd23f';g.fillRect(0,0,W,W);g.fillStyle='#ffdf73';for(let i=0;i<16;i+=2){g.beginPath();g.moveTo(540,560);g.arc(540,560,900,i*.3927,(i+1)*.3927);g.fill()}
ham(540,1135,1.42,{t:0,face:'bug',pouch:1,lx:20,arms:[[-150,-60],[150,-60]]});g.restore()}
function dots(a,b){bg(a,b);g.fillStyle='rgba(255,255,255,.07)';for(let y=0;y<17;y++)for(let x=0;x<10;x++){el(x*120+(y%2)*60,y*120,14,14);g.fill()}}
function seg(parts,x,y,z){g.font=F(z,1);const w=parts.map(p=>g.measureText(p[0]).width);let X=x-w.reduce((a,b)=>a+b)/2;parts.forEach((p,i)=>{tx(p[0],X,y,z,p[1],{m:1,a:'left'});X+=w[i]})}
function sceneH(t){dots('#2a7f9e','#1b4f7a');tx('원인: 따옴표 하나',540,270,104,'#ffe14d',{o:INK,w:26});
 rr(60,370,960,630,40,'#1d1a2b',INK,14);
 const p=1+.12*Math.max(0,Math.sin(pr(t,.9,.5)*Math.PI));
 at(540,475,p,0,()=>seg([['"','#ffe14d'],['1000','#8ff5bb'],['"','#ffe14d'],[' + 3000','#fff']],0,0,92));
 let k=pop(pr(t,.9,.25));if(k)at(540,600,k,0,()=>tx('따옴표가 있으면 숫자가 아니라 글자!',0,0,56,'#ffe14d'));
 k=pop(pr(t,2.3,.25));if(k)at(540,765,k,0,()=>{rr(-370,-82,740,164,30,'#5b2435');tx('"10003000"',0,4,110,'#ff9aa5',{m:1})});
 k=pop(pr(t,2.7,.25));if(k)at(540,915,k,0,()=>tx('더하지 않고 그대로 이어 붙여요',0,0,60,'#fff'));
 ham(540,1660,.95,{t,face:t>2.3?'shock':'ok',jit:0,arms:t>2.3?[[-225,-300],[225,-300]]:[[-120,-150],[235,-420]]})}
function sceneI(t){dots('#2fae7a','#14705f');tx('해결: 이렇게 막아요',540,270,104,'#fff',{o:INK,w:26});
 [['가격은 숫자로 저장','const price = 1000;'],['입력값은 숫자로 바꿔서 계산','Number(price) + ship'],['배포 전에 테스트로 확인','expect(total).toBe(4000)']].forEach((r,i)=>{const k=eo(pr(t,.15+i*1.25,.3));if(!k)return;at(L(1700,540,k),365+i*212,1,0,()=>{rr(-480,0,960,194,36,'#fff',INK,11);el(-400,97,50,50);g.fillStyle='#2bd07c';g.fill();g.lineWidth=9;g.strokeStyle=INK;g.stroke();tx(i+1,-400,101,64,'#fff');tx(r[0],-320,58,60,INK,{a:'left'});rr(-326,102,770,70,16,'#1d1a2b');tx(r[1],-304,139,46,'#8ff5bb',{m:1,a:'left'})})});
 ham(540,1720,.82,{t,face:'happy',arms:[[-225,-330+Math.sin(t*9)*22],[225,-330-Math.sin(t*9)*22]]});bubble(['금요일 저녁 배포는 금지!'],540,1165,pop(pr(t,4,.25)),62)}
S.push([sceneH,5.2],[sceneI,6]);
function cover(){g.setTransform(1,0,0,1,0,0);g.save();bg('#ff5a5a','#a81f45');g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<28;i+=2){g.beginPath();g.moveTo(540,1200);g.arc(540,1200,1700,i*.2244,(i+1)*.2244);g.fill()}
ham(540,1640,1.2,{t:.3,face:'shock',ear:-14,sweat:1,bag:1,arms:[[-120,-150],[135,-160]],phone:'#ff5d6c'});
tx('따옴표 하나로',540,505,150,'#fff',{o:INK,w:36});at(540,695,1,-.025,()=>{rr(-490,-105,980,210,44,'#ffe14d',INK,14);tx('1,000만 원 결제',0,6,142,INK)});g.restore()}
