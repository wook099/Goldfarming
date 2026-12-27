// 2편: 멈춘 에스컬레이터, 왜 휘청할까?
// 자료: Reynolds & Bronstein 2003 (14명, 움직이는 판 20번, 0.60 -> 0.71m/s), Bronstein 외 2009 (참아도 나타남), Fukui 외 2009 (실제 멈춘 에스컬레이터)
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),RUN=.62,SL=.36/.62;
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),stp=M('#8ea5a3',{metalness:.45,roughness:.42}),rib=M('#6f8886',{metalness:.45,roughness:.5}),yel=M('#ffc51f'),org=M('#e2582f'),blk=M('#182826'),crm=M('#f3ead8'),wood=M('#b9774a');
const gls=new T.MeshStandardMaterial({color:'#bfe9f2',transparent:true,opacity:.22,roughness:.1,depthWrite:false});
// 발판 높이: 처음엔 평평하다가 올라간다
const A0=1.5,B0=1.2,hh=x=>x<A0?0:x<A0+B0?SL*(x-A0)**2/(2*B0):SL*(x-A0-B0/2);
// ---- 에스컬레이터 (단면)
const es=new T.Group();sc.add(es);
box(es,7,.5,5.6,crm,-3.52,-.25,-.7,.04);for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)box(es,1.1,.02,1.1,M('#e5d5b8'),-6.3+i*1.12,.005,-2.6+j*1.12,.005);
box(es,.5,.05,2.0,steel,-.2,.012,0,.02);box(es,.07,.06,2.0,yel,.05,.012,0,.01);
const steps=[...Array(17)].map(()=>{const a=new T.Group();box(a,RUN-.015,.5,1.9,stp,0,-.25,0,.02);for(let q=0;q<7;q++)box(a,RUN-.05,.02,.06,rib,0,.004,-.78+q*.26,.004);box(a,.05,.03,1.9,yel,-RUN/2+.035,.008,0,.006);es.add(a);return a});
const path=(dy,z,x0,x1)=>new T.CatmullRomCurve3([...Array(26)].map((_,i)=>{const x=x0+(x1-x0)*i/25;return V(x,hh(x)+dy,z)}));
for(const z of[-1.16]){const s=new T.Shape();s.moveTo(-.9,.05);for(let i=0;i<=30;i++){const x=-.9+i*.34;s.lineTo(x,hh(x)+.05)}for(let i=30;i>=0;i--){const x=-.9+i*.34;s.lineTo(x,hh(x)+1.2)}const a=mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),gls,es,0,0,z);a.castShadow=false;mesh(new T.TubeGeometry(path(1.27,z+.02,-1,9.4),60,.085,10),blk,es);mesh(new T.TubeGeometry(path(.06,z+.1,-.9,9.4),60,.05,8),steel,es)}
// 앞쪽은 잘라서 속이 보인다: 톱니바퀴와 사슬
mesh(new T.TubeGeometry(path(-1.35,.2,-.6,9.4),50,.2,8),org,es);mesh(new T.TubeGeometry(path(-1.35,-.8,-.6,9.4),50,.2,8),org,es);
for(let i=0;i<9;i++){const x=.2+i*1.05;box(es,.12,.85,.14,org,x,hh(x)-.95,-.9,.02)}
const gear=new T.Group();es.add(gear);gear.position.set(.1,-.98,.55);{const a=cyl(gear,.36,.16,yel,0,0,0);a.rotation.x=Math.PI/2;for(let i=0;i<10;i++){const b=box(gear,.14,.14,.15,yel,Math.cos(i*.628)*.4,Math.sin(i*.628)*.4,0,.02);b.rotation.z=i*.628}const c1=cyl(gear,.12,.2,org,0,0,.02);c1.rotation.x=Math.PI/2;box(gear,.5,.07,.18,org,0,0,.02,.02)}
const chain=[...Array(34)].map((_,i)=>box(es,.17,.09,.09,i%2?steel:blk,0,0,.72,.03));
box(es,16,.6,5.6,M('#7a4e36'),1.5,-2.3,-.7,.08);
// 뒤쪽 가게
const shop=(x,c1,c2,y=0)=>{box(es,2.5,2.9,.3,M(c1),x,y+1.45,-3.55,.05);box(es,1.9,1.5,.08,M('#d7f3ff',{emissive:'#9bd8ee',emissiveIntensity:.35}),x,y+1.05,-3.38,.04);for(let i=0;i<5;i++)box(es,.5,.12,.7,M(i%2?'#fff':c2),x-1+i*.5,y+2.15,-3.1,.03).rotation.x=.35;box(es,1.7,.38,.1,M(c2),x,y+2.6,-3.36,.06)};
shop(-5.4,'#ffcf9e','#ff7a59');shop(-2.8,'#a9e0cf','#2f8f86');shop(-.2,'#ffe08a','#f2b632');shop(2.4,'#b9d4ff','#5d79d6');shop(5,'#ffb8a6','#d9577a');
box(es,14,.25,1.2,crm,1,3.15,-3.3,.04);shop(-2.8,'#ffb8a6','#d9577a',3.3);shop(-.2,'#b9d4ff','#5d79d6',3.3);shop(2.4,'#a9e0cf','#2f8f86',3.3);shop(5,'#ffcf9e','#ff7a59',3.3);
for(const x of[-4.1]){cyl(es,.3,.5,org,x,.25,-2.2,.38);for(let q=0;q<6;q++)ball(es,.36,M('#3f9c62'),x+Math.cos(q*1.2)*.28,.8+q*.18,-2.2+Math.sin(q*1.2)*.25,[1,.8,1])}
const sign=new T.Group();es.add(sign);box(sign,.86,.5,.07,yel,0,.95,0,.05);box(sign,.07,.8,.07,steel,0,.4,-.03,.02);cyl(sign,.2,.06,blk,0,.03,-.03);
function run(ph,on){steps.forEach((a,i)=>{const x=((ph%RUN)+RUN)%RUN+(i-1)*RUN;a.position.set(x,hh(x)-(x<.32?.035:0),0)});chain.forEach((a,i)=>{const L0=34*.28,x=((i*.28-ph*1)%L0+L0)%L0;a.position.set(x+.1,hh(x+.1)-.66,.72);a.rotation.z=Math.atan((hh(x+.2)-hh(x))/.2)});gear.rotation.z=on?-ph*2.4:0}
// ---- 다궁이: 바깥은 기울기, 안쪽은 바라보는 방향
const body=new T.Group(),dg=seal();sc.add(body);body.add(dg);dg.scale.setScalar(.92);const FY=.62;
function put(x,y,lean,o={},yaw=FY){body.position.set(x,y,o.z??.05);body.rotation.z=-lean;dg.rotation.set(0,yaw,0);dg.pose(o)}
const hopy=x=>Math.abs(Math.sin(x*Math.PI));
// ---- 실험실
const lab=new T.Group();sc.add(lab);lab.position.set(40,0,0);box(lab,12,.4,5,M('#e9f3f1'),0,-.2,-.6,.04);box(lab,12,6.6,.2,M('#cfe6e1'),0,3.1,-3,.03);for(let i=0;i<7;i++)box(lab,.05,6.4,.03,M('#b4d3cd'),-4.5+i*1.5,3.1,-2.88,.005);
for(const z of[-.6,.7])box(lab,7,.1,.12,steel,1.4,.03,z,.02);for(let i=0;i<9;i++)box(lab,.07,.012,1.6,M('#9db8b3'),-1.6+i*.75,.008,.05,.003);
box(lab,2.2,.3,1.7,M('#dfe9e6'),-1.9,.13,.05,.04);const sled=new T.Group();lab.add(sled);box(sled,1.75,.16,1.7,yel,0,.2,0,.05);box(sled,1.5,.03,1.45,M('#ffe27a'),0,.29,0,.02);for(const x of[-.6,.6])for(const z of[-.65,.65]){const a=cyl(sled,.1,.1,blk,x,.1,z);a.rotation.x=Math.PI/2}
{const p=new T.Group();lab.add(p);p.position.set(2.7,0,-2);box(p,1.3,.12,.8,wood,0,1,0,.03);for(const q of[-.5,.5])box(p,.1,1,.6,wood,q,.5,0,.02);box(p,.8,.55,.06,blk,0,1.45,0,.04);box(p,.7,.45,.02,M('#8fe0ff',{emissive:'#4fc3f0',emissiveIntensity:.7}),0,1.45,.04,.01)}
{const p=new T.Group();lab.add(p);p.position.set(-2.4,2.9,-2.8);const a=cyl(p,.5,.1,M('#fff'),0,0,0);a.rotation.x=Math.PI/2;box(p,.05,.34,.03,blk,0,.14,.08,.01);const b=box(p,.05,.26,.03,org,.1,.02,.09,.01);b.rotation.z=-1.3}
// ---- 다음 편: 문
const room=new T.Group();sc.add(room);room.position.set(80,0,0);box(room,9,.4,6,wood,0,-.2,0,.04);for(const s of[-1,1])box(room,3,5.6,.3,M('#ffcf9e'),s*2.65,2.8,-1,.02);box(room,2.4,2.2,.3,M('#ffcf9e'),0,4.5,-1,.02);for(const s of[-1,1])box(room,.18,3.4,.42,M('#fff'),s*1.17,1.7,-1,.03);box(room,2.5,.18,.42,M('#fff'),0,3.42,-1,.03);
box(room,9,6,.2,M('#2b6f73'),0,2.8,-4,.02);{const d=new T.Group();room.add(d);d.position.set(-1.08,0,-.85);d.rotation.y=-1.95+Math.PI;d.scale.x=-1;const a=box(d,1.0,3.3,.1,M('#ff7a59'),-.5,1.67,0,.03);ball(d,.08,yel,-.9,1.6,.1)}
box(room,1.2,.9,.7,M('#5d79d6'),2.5,.45,.0,.1);cyl(room,.03,1.3,steel,-2.5,.7,-.2);cyl(room,.36,.42,M('#fff2c4',{emissive:'#ffcf6b',emissiveIntensity:.9}),-2.5,1.5,-.2,.22);
// ---- 화살표 (옆으로)
const arrow=(col,w)=>{const G=new T.Group(),m=M(col,{emissive:col,emissiveIntensity:.35,roughness:.4}),s=box(G,1,1,.2,m,0,0,0,.01),h=mesh(new T.ConeGeometry(1,1,4),m,G);h.rotation.y=Math.PI/4;G.go=(l,d)=>{G.visible=l>.05;const hl=Math.min(l*.5,w*1.6);s.scale.set(w,Math.max(.01,l-hl),1);s.position.y=(l-hl)/2;h.scale.set(w*1.3,hl,w*.5);h.position.y=l-hl/2;G.rotation.z=d>0?-Math.PI/2:Math.PI/2};sc.add(G);return G};
const aF=arrow('#ffd23c',.24),aB=arrow('#ff5a36',.24);
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y,s=7)=>{sun.position.set(x-5,y+11,11);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const wob=(t,a,d=1.6,f=7)=>a*Math.exp(-t*d)*Math.sin(t*f),flap=(t,a=.12)=>[[-.74,.85+Math.sin(t*17)*a],[.74,.85-Math.sin(t*17)*a]],calm=[[-.7,.42],[.7,.42]];
const S1=.36,D=[2.8,4.8,4.8,4.6,7.4,4.6,3.2,2.8];let post;
const shots=[
t=>{run(.36,0);const l=.16+Math.sin(t*6.2)*.3;put(1.08,0,l,{t,face:'shock',tear:1,kick:1,hands:flap(t,.3)},.35);sign.visible=true;sign.position.set(-.5,0,.75);look(V(.2+Math.sin(t*2)*.12,2.9,L(11.6,9.9,t/2.8)),V(.62,1.62,0));light(.6,0);
 post=()=>{tx('멈춘 에스컬레이터',540,330,122,'#fff',{o:'#0b2524',w:32});at(540,490,1+Math.sin(t*9)*.012,-.02,()=>tx('왜 *휘청*할까?',0,0,166,'#fff',{o:'#0b2524',w:38}))}},
t=>{const J=1.35,v=.62,on=t>J,x=on?S1+v*(t-J):L(-1.5,S1,eo(pr(t,.15,J-.15))),ph=x;run(on?ph:S1+v*(t-J),1);const u=t-J,l=on?-(.62*(1-Math.exp(-u*3.2)))+Math.sin(u*9)*.05:0;put(x,hh(x)+(on?0:hopy(pr(t,.15,J-.15)*2)*.22),l,{t,face:on?'shock':'ok',tear:on,kick:on,lx:1,hands:on?flap(t,.25):calm});
 look(V(x*.7-.2,2.9,11.8),V(x*.8+.15,1.55+hh(x)*.7,0));light(x,0);if(on){aF.position.set(x-.35,hh(x)+.12,1.35);aF.go(1.35*eo(pr(u,.1,.35)),1);aB.position.set(x+.55,hh(x)+2.15,.9);aB.go(1.5*eo(pr(u,.75,.35)),-1)}
 post=()=>{sub('*움직일 때*부터 볼까요?',t,0,1.45,{z:120});sub('발밑이 *앞으로* 출발하면',t,1.45,2.75,{z:112});sub('몸은 *뒤로* 쏠려요',t,2.75,9,{z:134});if(on){tagLine(V(x+.5,hh(x)+.12,1.5),'발판은 앞으로',780,1610,pr(u,.4,.35),56);tagLine(V(x-.5,hh(x)+2.15,1),'몸은 뒤로',220,760,pr(u,1.3,.35),56,'#ff7a59')}}},
t=>{const J=1.9,v=.62,on=t>J,x=on?S1+v*(t-J):L(-1.35,S1,ei(pr(t,1.35,.55)));run(on?x:S1+v*(t-J),1);const u=t-J,l=on?.42*Math.exp(-u*3.4):.42*eo(pr(t,.5,.5));put(x,hh(x)+(on?0:hopy(pr(t,1.35,.55))*.16),l,{t,face:on&&u>.6?'happy':'ok',lx:1,hands:on&&u>.6?[[-.72,.95],[.72,.95]]:calm});
 look(V(x*.7-.2,2.9,11.8),V(x*.8+.15,1.55+hh(x)*.7,0));light(x,0);if(t>.6&&t<J+.2){aF.position.set(x-.1,2.3,.9);aF.go(1.35*eo(pr(t,.6,.35)),1)}
 post=()=>{pill('이유 1',540,270,'#ffd23c','#13211f',54);sub('그래서 뇌는 *타기 직전*',t,0,1.35,{z:114});sub('몸을 *앞으로* 숙여둬요',t,1.35,2.7,{z:118});sub('딱 맞아서 *안 휘청!*',t,2.7,9,{z:128});if(t>.7&&!on)tagLine(V(x+.55,2.3,1.02),'미리 앞으로',830,610,pr(t,.75,.35),56);if(on)tagLine(V(x+.35,hh(x)+.12,.6),'쏠림과 딱 상쇄',780,1560,pr(u,.9,.35),56)}},
t=>{const J=1.75,on=t>J;const x=on?S1+.05*(1-Math.exp(-(t-J)*5)):L(-1.35,S1,ei(pr(t,1.2,.55)));run(S1,0);const u=t-J,l=on?.42+.36*Math.sin(Math.min(1,u*3.4)*Math.PI/2)*Math.exp(-u*.55)*Math.cos(Math.max(0,u-.46)*6.5)-.3*(1-Math.exp(-u*1.2)):.42*eo(pr(t,.35,.5));put(x,on?0:hopy(pr(t,1.2,.55))*.16,l,{t,face:on?'shock':'ok',tear:on,kick:on,lx:1,hands:on?flap(t,.32):calm});sign.visible=true;sign.position.set(-.8,0,1.0);
 const s=on&&u<.5?Math.sin(t*70)*.05*Math.exp(-u*7):0;look(V(-.2+s,2.9+s,L(11.8,10.8,t/4.6)),V(.35,1.6,0));light(0,0);if(on){aB.position.set(x-.35,2.5,.9);aB.go(1.2*eo(pr(u,.25,.3)),1)}
 post=()=>{pill('이유 2',540,270,'#ffd23c','#13211f',54);sub('멈춰 있어도 *똑같이* 숙여요',t,0,1.75,{z:108});sub('발판은 *그대로*인데',t,1.75,2.95,{z:124});sub('몸만 *앞으로* 휘청!',t,2.95,9,{z:130});if(on){tagLine(V(.75,.03,.95),'움직임 0',800,1520,pr(u,.5,.35),56);tagLine(V(x-.1,2.5,1.02),'숙인 만큼 쏠림',300,610,pr(u,1.4,.35),56,'#ff7a59')}}},
t=>{const p=.52,n=t<2.6?Math.floor(t/p):5,q=t<2.6?(t%p)/p:0;let x,y=.3,l,sx=.1,sh='ok';if(t<2.6){const a=cl(q/.4);x=L(-1.75,.1,a);l=.25*Math.sin(a*Math.PI);if(q>.4){const b=(q-.4)/.6;sx=.1+b*1.5;x=.1+b*1.5;l=.1}}else{const J=3.95,u=t-J;x=t<J?L(-1.75,.1,ei(pr(t,3.35,.6))):.1+.12*(1-Math.exp(-u*5));l=t<J?.36*eo(pr(t,3.1,.4)):.36+.36*Math.sin(Math.min(1,u*3.4)*Math.PI/2)*Math.exp(-u*.6)*Math.cos(Math.max(0,u-.46)*6)-.28*(1-Math.exp(-u*1.2));if(t>J)sh='shock'}
 sled.position.x=sx;put(40+x,y,l,{t,face:sh,tear:sh=='shock',kick:sh=='shock',lx:1,hands:sh=='shock'?flap(t,.3):calm});look(V(39.4,3.2,13.2),V(40+.1,1.35,0));light(40,0);
 post=()=>{pill('진짜 실험',540,270,'#ff7a59','#fff',54);sub('움직이는 판에 *20번* 타고',t,0,2.6,{z:112});sub('"이제 멈췄어요" *알려줘도*',t,2.6,4.2,{z:108});sub('더 *빨리* 올라가 휘청',t,4.2,9,{z:122});
  if(t<2.6){const c=Math.min(20,1+Math.floor(t/2.35*20));tx(c+'번째',540,1590,120,'#ffd23c',{o:'#0b2524',w:30})}else if(t<4.2)tagLine(V(40.5,.3,.85),'판은 멈춤',820,1500,pr(t,2.75,.35),56);
  const kk=pr(t,4.45,.25);if(kk>0){g.globalAlpha=kk;rr(80,1330,920,310,34,'#0b2524','#ffd23c',6);tx('맨 처음, 멈춘 판에 오를 때',125,1390,44,'#fff',{a:'left',f:'Do Hyeon'});tx('초속 0.60m',875,1390,44,'#9fd8cf',{f:'Do Hyeon'});rr(125,1420,Math.max(18,701*eo(pr(t,4.6,.4))),38,14,'#5fb8ab');if(t>5.2){tx('20번 탄 뒤, 멈춘 판에 오를 때',125,1520,44,'#fff',{a:'left',f:'Do Hyeon'});tx('초속 0.71m',875,1520,44,'#ffd23c',{f:'Do Hyeon'});rr(125,1550,Math.max(18,830*eo(pr(t,5.3,.5))),38,14,'#ffd23c')}g.globalAlpha=1}}},
t=>{run(S1,0);const l=.2+Math.sin(t*3.1)*.13+Math.sin(t*31)*.012;put(S1,0,l,{t,face:t>1.6?'shock':'ok',lx:.4,ly:-.6,kick:t>1.6,hands:t>1.6?flap(t,.16):[[-.6,.62],[.6,.62]]},.3);sign.visible=true;sign.position.set(-.72,0,.6);look(V(L(-.5,.6,t/4.6),2.7,9.9),V(.36,1.5,0));light(0,0);
 post=()=>{pill('이유 3',540,270,'#ffd23c','#13211f',54);sub('알아도, *참으려 해도*',t,0,1.6,{z:126});sub('저절로 나와요',t,1.6,2.9,{z:140});sub('아는 것 따로, *몸 따로*',t,2.9,9,{z:118});const f=body.localToWorld(V(-.15,1.45,.5)),b=body.localToWorld(V(.42,.3,.5));tagLine(f,'머리: 멈췄네',245,700,pr(t,.35,.35),56);tagLine(b,'몸: 출발한다!',800,1530,pr(t,1.75,.35),56,'#ff7a59')}},
t=>{run(S1,0);put(S1,Math.abs(Math.sin(t*6))*.12,Math.sin(t*3)*.05,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]},.2);look(V(L(-.3,-1.6,eo(t/3.2)),3.0,L(9.6,12.6,eo(t/3.2))),V(.4,1.65,0));light(0,0);
 post=()=>{sub('휘청의 범인은',t,0,.9,{z:130});if(t>=.9){at(540,410,pop(pr(t,.9,.2)),-.03,()=>{rr(-450,-112,900,224,44,'#ffd23c','#0b2524',16);tx('몸에 밴 습관!',0,8,150,'#d3340f')});if(t>1.6)at(540,1560,pop(pr(t,1.6,.22)),0,()=>pill('멈춰 있을 땐 손잡이 잡고 천천히',0,0,'#0b2524','#fff',54))}}},
t=>{const a=eo(pr(t,0,.9));body.position.set(80,0,L(-1.4,.7,a));body.rotation.z=0;dg.rotation.set(0,Math.sin(t*2.6)*.35*pr(t,.9,.3),0);dg.position.set(0,hopy(a*2)*.15,0);dg.pose({t,face:t>1?'shock':'ok',ly:t>1?.6:0,hands:t>1?[[-.7,.95],[.7,.5]]:calm});look(V(79.4,3.0,L(12.4,11.2,t/2.8)),V(80,1.75,0));light(80,0);
 post=()=>{pill('다음 궁금증',540,245);tx('방에 들어가면',540,375,124,'#fff',{o:'#0b2524',w:32});tx('왜 *까먹을까?*',540,530,160,'#fff',{o:'#0b2524',w:36})}}];
function render(i,t){aF.visible=aB.visible=sign.visible=false;dg.position.set(0,0,0);es.visible=[0,1,2,3,5,6].includes(i);lab.visible=i==4;room.visible=i==7;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);
 if(sign.visible){const v=sign.localToWorld(V(0,.95,.05)).project(cam);post();tx('고장',(v.x+1)*540,(1-v.y)*960,58,'#13211f')}else post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,.25);R.render(sc,cam);g.drawImage(R.domElement,0,0);const v=sign.localToWorld(V(0,.95,.05)).project(cam);tx('고장',(v.x+1)*540,(1-v.y)*960,58,'#13211f');tx('멈춘 에스컬레이터',540,370,126,'#fff',{o:'#0b2524',w:34});at(540,555,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('왜 휘청할까?',0,10,172,'#d3340f')})};
