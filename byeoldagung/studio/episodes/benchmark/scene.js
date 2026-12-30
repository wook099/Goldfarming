// 본보기: 5편에 목소리와 영어 자막을 넣은 것. 새 편은 en()과 sound.py의 LINES를 이렇게 쓴다
// 5편: 고층에서 떨어진 동전, 맞으면 죽을까?
// 자료: 버지니아대 Bloomfield(Scientific American 2012: 1센트 동전은 15m쯤에서 이미 시속 40km로 일정, 공기가 없다면 시속 335km, 맞으면 이마에 딱밤 정도),
//       레스터대 Coxon 외 2011(계산값 초속 12.3m = 시속 44km, 피부도 못 뚫음), NASA Glenn(저항=무게면 속도 일정), 일리노이대 Physics Van(시속 32~48km),
//       미국 NIOSH 2022-134(작은 물건도 높은 곳에서 떨어지면 크게 다치거나 숨질 수 있음)
// 계산: 공기가 없을 때 443m -> sqrt(2*9.81*443)=초속 93.2m=시속 336km (기사 값 335와 일치)
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub,en} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),wht=M('#fff'),blk=M('#182826'),wood=M('#b9774a');
const AIR='#6fdcf0',HOT='#ff7a59';
const grp=x=>{const G=new T.Group();sc.add(G);G.position.x=x;return G};
const stage=(x,r=3.2,top='#ffe7a8',rim=yel)=>{const G=grp(x);cyl(G,r,.3,M('#2b8f86'),0,-.17,-.2);cyl(G,r*.88,.04,rim,0,-.01,-.2);cyl(G,r*.84,.05,M(top),0,0,-.2);return G};
const glass=new T.MeshStandardMaterial({color:'#cdf3fa',transparent:true,opacity:.2,roughness:.08,depthWrite:false});
// 동전 (지어낸 별 무늬, 앞이 +z)
const coins=[];function coin(p,r=.6){const G=new T.Group(),q=new T.Group();p.add(G);G.add(q);q.scale.setScalar(r/.62);const m=M('#ffc51f',{metalness:.55,roughness:.3}),a=cyl(q,.62,.14,m,0,0,0);a.rotation.x=PI/2;mesh(new T.TorusGeometry(.58,.07,12,40),M('#f0a90f',{metalness:.5,roughness:.3}),q);
 for(const s of[-1,1]){const e=new T.Shape();for(let j=0;j<10;j++){const u=j*PI/5+PI/2,w=j%2?.14:.33;j?e.lineTo(Math.cos(u)*w,Math.sin(u)*w):e.moveTo(Math.cos(u)*w,Math.sin(u)*w)}mesh(new T.ExtrudeGeometry(e,{depth:.05,bevelEnabled:false}),M('#fff0b0',{metalness:.3}),q,0,0,s>0?.06:-.11)}return G}
// ---- 무대 1: 빌딩 골목
const S1=grp(0);cyl(S1,4.2,.3,M('#2b8f86'),0,-.17,-1);cyl(S1,4.0,.05,M('#a9bdb8'),0,0,-1);box(S1,1.5,.04,7,M('#8ba39e'),0,.02,-.6,.01);for(let i=0;i<4;i++)box(S1,.14,.03,.7,wht,0,.05,1.9-i*1.4,.01);
function tower(p,x,z,w,h,c,c2,n){box(p,w,h,1.8,M(c),x,h/2,z,.08);box(p,w+.2,.2,2,M(c2),x,h+.06,z,.05);const N=Math.floor(h/.95);for(let y=0;y<N;y++)for(let q=0;q<n;q++){const l=(q*2+y*3)%5<2;box(p,w/n*.6,.55,.1,M(l?'#fff2c4':'#bfe9f2',{emissive:l?'#ffcf6b':'#4f9fb0',emissiveIntensity:.4}),x-w/2+w/n*(q+.5),.75+y*.95,z+.92,.03)}}
tower(S1,-2.35,-1.6,1.9,8.6,'#ffb8a6','#e58468',3);tower(S1,2.45,-1.9,2,10.6,'#ffd58f','#e2a33f',3);tower(S1,.1,-4.6,2.2,7.4,'#a9e0cf','#5fb39c',3);
const c1=coin(S1,.62);
// ---- 무대 2: 443m 장난감 빌딩 (앞을 잘라 층을 보여줌)
const S2=stage(40,3.1),HT=5.6;{const cs=['#ffcf9e','#a9e0cf','#ffe08a','#b9d4ff','#ffb8a6'],sh=M('#f3ead8');let y=0;[[2.1,8],[1.6,7],[1.1,5]].forEach(([w,n],k)=>{const fh=.25;for(let i=0;i<n;i++){box(S2,w,fh,.9,M(cs[(i+k*2)%5],{emissive:cs[(i+k*2)%5],emissiveIntensity:.12}),-.95,y+fh/2,-.75,.01);for(const s of[-1,1])box(S2,.07,fh,1.3,sh,-.95+s*w/2,y+fh/2,-.55,.01);box(S2,w+.07,.045,1.3,sh,-.95,y+fh,-.55,.01);
  for(let q=0;q<Math.round(w/.42);q++){const xx=-.95-w/2+.26+q*.42,c=M(['#ff7a59','#2f8f86','#f2b632','#5d79d6'][(q+i*3+k)%4]);(q+i)%3?box(S2,.2,.1,.2,c,xx,y+.09,-.2,.02):ball(S2,.065,c,xx,y+.1,-.2)}y+=fh}});
 cyl(S2,.035,HT-y,steel,-.95,(HT+y)/2,-.6,.07);ball(S2,.08,M('#ff4326',{emissive:'#ff3010',emissiveIntensity:1}),-.95,HT,-.6)}
const rul=box(S2,.07,HT,.07,yel,.42,HT/2,-.3,.01);for(let i=0;i<=8;i++)box(S2,i%4?.2:.38,.05,.07,yel,.46,i*HT/8,-.3,.01);const c2=coin(S2,.3);
// ---- 무대 3: 하늘에서 동전 타기
const S3=grp(80),c3=coin(S3,1.15);c3.children[0].rotation.x=-PI/2;const cloud=(k)=>{const G=new T.Group(),m=M('#f4fbf8',{roughness:.9});S3.add(G);for(const[x,y,r]of[[0,0,.5],[.5,-.08,.38],[-.5,-.1,.36],[.16,.24,.36]])ball(G,r*k,m,x*k,y*k,0,[1,.85,.7]);return G},cls=[.9,.7,1,.6,.8].map(cloud);
const arrow=(p,col,w)=>{const G=new T.Group(),m=M(col,{emissive:col,emissiveIntensity:.35,roughness:.4}),s=box(G,1,1,.2,m,0,0,0,.01),h=mesh(new T.ConeGeometry(1,1,4),m,G);h.rotation.y=PI/4;G.set=(l,d)=>{G.visible=l>.03;const hl=Math.min(l*.45,w*1.5);s.scale.set(w,Math.max(.01,l-hl),1);s.position.y=d*(l-hl)/2;h.scale.set(w*1.25,hl,w*.5);h.position.y=d*(l-hl/2);h.rotation.x=d<0?PI:0};p.add(G);return G};
const aW=arrow(S3,'#ff5a36',.34),aA=arrow(S3,AIR,.34);
// ---- 무대 4: 시험관 두 개
const S4=stage(120,3.1),TH=4.6,tb=[-1,1].map(s=>{const x=s*1.35;const a=mesh(new T.CylinderGeometry(.82,.82,TH,40,1,true),glass,S4,x,TH/2+.25,-.3);a.castShadow=false;glass.side=T.DoubleSide;for(const y of[.14,TH+.36])cyl(S4,.95,.26,s<0?org:M('#39b4cc'),x,y,-.3);for(const q of[-1,1])box(S4,.07,TH,.07,steel,x+q*.86,TH/2+.25,-.3,.02);return x});
const c4a=coin(S4,.34),c4b=coin(S4,.34);
// ---- 무대 5: 이마 콩 / 무대 7 같이 씀
const S5=stage(160,2.7),c5=coin(S5,.34),c7=coin(S5,.5);
// ---- 무대 6: 공사장 안전선
const S6=grp(200);cyl(S6,3.4,.3,M('#7a4e36'),0,-.17,-.2);cyl(S6,3.42,.1,M('#d9b98a'),0,-.03,-.2);
for(const x of[-2.05,-.35]){box(S6,.1,.5,.1,steel,x,.25,1.15,.02);box(S6,.5,.08,.4,blk,x,.06,1.15,.02)}{const b=new T.Group();S6.add(b);b.position.set(-1.2,.36,1.2);box(b,1.95,.22,.08,yel,0,0,0,.02);for(let i=0;i<5;i++){const a=box(b,.16,.22,.02,blk,-.72+i*.36,0,.04,.005);a.rotation.z=-.0}}
for(const[x,z]of[[2.45,.9],[.35,1.6]]){cyl(S6,.3,.06,M('#e2582f'),x,.05,z);cyl(S6,.22,.55,M('#ff6b3a'),x,.34,z,.05);cyl(S6,.155,.13,wht,x,.36,z,.115)}
const crate=new T.Group();S6.add(crate);crate.position.set(1.35,.03,-.1);box(crate,1.35,1.05,1.1,M('#d99b5f'),0,.52,0,.04);box(crate,.22,1.07,1.12,M('#f0cf9a'),0,.525,0,.01);
const wr=new T.Group();S6.add(wr);{const m=M('#d3e0de',{metalness:.7,roughness:.28});box(wr,.26,1.35,.16,m,0,0,0,.06);box(wr,.16,.8,.18,M('#ff5a36'),0,.05,0,.05);const jaw=(y,r)=>{const a=mesh(new T.TorusGeometry(.26,.115,12,30,PI*1.5),m,wr,0,y,0);a.rotation.z=r;a.scale.z=.8};jaw(-.85,-PI*.25-PI);jaw(.85,-PI*.25)}
// ---- 다음 편: 비행기 창문
const S8=grp(240);{const w=8,h=9,s=new T.Shape();s.moveTo(-w,-h/2);s.lineTo(w,-h/2);s.lineTo(w,h);s.lineTo(-w,h);s.lineTo(-w,-h/2);const oval=(x,y,a,b,r)=>{const p=new T.Path();p.moveTo(x-a+r,y-b);p.lineTo(x+a-r,y-b);p.quadraticCurveTo(x+a,y-b,x+a,y-b+r);p.lineTo(x+a,y+b-r);p.quadraticCurveTo(x+a,y+b,x+a-r,y+b);p.lineTo(x-a+r,y+b);p.quadraticCurveTo(x-a,y+b,x-a,y+b-r);p.lineTo(x-a,y-b+r);p.quadraticCurveTo(x-a,y-b,x-a+r,y-b);return p};
 const X=[-3.45,0,3.45];X.forEach(x=>s.holes.push(oval(x,1.45,1.15,1.6,.95)));mesh(new T.ExtrudeGeometry(s,{depth:.4,bevelEnabled:false,curveSegments:20}),M('#f4f7f4',{roughness:.35}),S8,0,0,0);
 X.forEach(x=>{const o=new T.Shape(oval(x,1.45,1.32,1.77,1.1).getPoints(20));o.holes.push(oval(x,1.45,1.13,1.58,.94));mesh(new T.ExtrudeGeometry(o,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,curveSegments:20}),M('#b9ccc8',{metalness:.4,roughness:.3}),S8,0,0,.38)});
 box(S8,16,.42,.06,M('#ff7a59'),0,-1.15,.42,.01);box(S8,16,.16,.06,yel,0,-1.55,.42,.01);box(S8,16,9,.1,M('#ffcf9e',{emissive:'#ffb060',emissiveIntensity:.25}),0,1.5,-2.3,.01);for(let i=0;i<34;i++)for(const y of[-.72,3.95])ball(S8,.045,steel,-5+i*.3,y,.41,[1,1,.4])}
// ---- 공기 알갱이, 반짝이
const am=M(AIR,{emissive:AIR,emissiveIntensity:.6,roughness:.3}),air=[...Array(44)].map(()=>{const a=mesh(new T.SphereGeometry(.075,14,10),am,sc);a.castShadow=false;return a});
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k,s=1)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.3+k)*s,y+Math.sin(q)*(.2+k*.8)*s,z);a.scale.setScalar(1.5*(1-k)+.01);a.rotation.set(i,k*6,0)});
const rnd=i=>{const x=Math.sin(i*127.1+3)*43758.5;return x-Math.floor(x)},mod=(a,b)=>((a%b)+b)%b;
const dg=seal(),dg2=seal();sc.add(dg,dg2);
const put=(d,x,y,z,yaw,s,o)=>{d.visible=true;d.scale.setScalar(s);d.position.set(x,y,z);d.rotation.set(o.pitch||0,yaw,o.tilt||0);d.pose(o)};
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y=0,s=7)=>{sun.position.set(x-5,y+12,9);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]],up=[[-.7,1.0],[.7,1.0]];
const D=[2.8,5.7,6.0,5.4,4.8,5.4,3.4,2.8];let post;
const shots=[
// 0 질문
t=>{S1.visible=true;const y=3.75-ei(cl(t/2.8))*.95+Math.sin(t*5)*.05;c1.position.set(1.0+Math.sin(t*3)*.08,y,.7);c1.rotation.set(t*2.4+.35,t*1.6,.3);put(dg,-.45,0,1.3,Math.sin(t*2.6)*.14,1.12,{t,face:'shock',tear:1,ly:1,hands:flap(t,.1)});
 look(V(-.9,1.7,L(14.2,13.2,t/2.8)),V(0,2.75,0),32);light(0,2);post=()=>{en("Could a coin dropped from\na skyscraper kill you?",t,0,9,672);tx('고층에서 떨어진 동전',540,330,114,'#fff',{o:'#0b2524',w:32});at(540,488,1+Math.sin(t*9)*.012,-.02,()=>tx('*맞으면* 죽을까?',0,0,160,'#fff',{o:'#0b2524',w:38}))}},
// 1 공기가 없다면
t=>{S2.visible=true;const f=pr(t,1.0,1.9),y=.34+(HT-.34)*(1-f*f),v=335*f;c2.position.set(.95,y,-.1);c2.rotation.set(f<1?t*7:.0,f<1?t*3:.5,0);put(dg,41.72,0,.75,-.4+Math.sin(t*2)*.06,.74,{t,face:t>1.6&&t<3.7?'shock':'ok',tear:t>2.6&&t<3.7,ly:f<1?1:0,lx:-.6,hands:t>1.6?flap(t,.1):calm});burst(40.95,.35,.4,pr(t,2.9,.6));
 look(V(40+L(-1.5,.6,t/5),3.9,L(18.6,17.6,t/5)),V(40.05,3.4,0));light(40,2);
 post=()=>{en("Dropped from 443 m (1,450 ft)",t,0,1.4);en("What if there were no air?",t,1.4,2.9);en("It would hit at 335 km/h (208 mph)",t,2.9,4.4);en("But there IS air!",t,4.4,9);pill('먼저, 상상!',540,250,'#ffd23c','#13211f',54);sub('*443m*에서 떨어지는데',t,0,1.4,{z:118});sub('*공기가 없다면?*',t,1.4,2.9,{z:140});sub('바닥에선 *시속 335km*',t,2.9,4.4,{z:118});sub('근데 공기가 *있죠!*',t,4.4,9,{z:134});tagLine(V(39.05,HT,-.6),'443m',235,760,pr(t,.3,.35)*(t<4.8),56);if(t>.95)tagLine(V(40.95,y,.05),`시속 ${Math.round(v)}km`,810,cl((1-V(40.95,y,.05).project(cam).y)*960-60,690,1060),pr(t,.95,.3),60,HOT)}},
// 2 무게와 공기 저항이 비긴다
t=>{S3.visible=true;const v=Math.tanh(t*.62),dist=t+Math.log(Math.cosh(t*.62))*4.2,b=Math.sin(t*5)*.05,eqd=t>3.1;c3.position.set(0,1.0+b,0);c3.rotation.set(Math.sin(t*2.1)*.05,t*.35,Math.sin(t*1.7)*.07);put(dg,80,1.12+b,.05,Math.sin(t*1.3)*.2,.98,{t,face:t<2.2?'shock':'happy',tear:t>.4&&t<2.2,tilt:Math.sin(t*1.7)*.07,kick:t<2.2,hands:t<2.2?flap(t,.15):up,ly:t<2.2?-1:0});
 cls.forEach((c,i)=>{c.position.set([-2.4,2.3,-1.5,1.7,2.9][i],mod(dist*1.5+i*2.6,13)-6,[-4,-5,-6.5,-4.5,-7][i])});
 air.forEach((a,i)=>{a.visible=true;const x=(rnd(i)-.5)*5.2,z=Math.abs(x)<1.5?-1.9-rnd(i+90):rnd(i+90)*2.4-1.6,yy=mod(dist*2.6+rnd(i+40)*9,9)-3;let X=x;const d=1-Math.min(1,Math.abs(yy-.9)/1.5);if(Math.abs(x)<1.3)X=L(x,Math.sign(x||1)*1.36,d*d*(3-2*d));a.position.set(80+X,yy,z);a.scale.set(1,1+v*1.8,1)});
 aW.position.set(-1.6,1.15,1.0);aW.set(1.75*eo(pr(t,.15,.4)),-1);aA.position.set(1.6,-.6,1.0);aA.set(Math.max(.0,1.75*v*v/.9*(t<3.1?1:1/(v*v)*.9)),1);
 look(V(80+L(-1.6,1.1,t/6),L(2.7,1.7,t/6),L(16.4,15.6,t/6)),V(80,1.35,0));light(80,1);
 post=()=>{en("The faster it falls, the harder air pushes back",t,0,2.4);en("When that push equals its weight...",t,2.4,4.2);en("it stops speeding up!",t,4.2,9);pill('이유 1',540,250,'#ffd23c','#13211f',54);sub('빨라질수록 *공기가 막아요*',t,0,2.4,{z:112});sub('미는 힘이 *무게랑 비기면*',t,2.4,4.2,{z:112});sub('더는 *안 빨라져요*',t,4.2,9,{z:138});tagLine(V(78.4,.1,1.1),'무게',215,1330,pr(t,.4,.3),58,HOT);tagLine(V(81.6,-.35,1.1),'공기가 미는 힘',800,1400,pr(t,1.0,.3),54,AIR);
  if(t>4.3)at(540,1525,pop(pr(t,4.3,.22)),0,()=>pill('이때 속도가 "종단속도"',0,0,'#0b2524','#ffd23c',54))}},
// 3 시험관 비교
t=>{S4.visible=true;const a=pr(t,.6,.95),T0=t-.6,top=TH-.1,H=top-.72,k=6,s=T0>0?Math.log(Math.cosh(k*T0))/k:0,yb=Math.max(.72,top-s*H/3.65);
 c4a.position.set(tb[0],top-H*a*a,-.3);c4a.rotation.set(a<1?a*9:0,.2,0);c4b.position.set(tb[1]+Math.sin(t*4)*.12*(yb>.73),yb,-.3);c4b.rotation.set(yb>.73?.9+Math.sin(t*4)*.5:0,.2,yb>.73?Math.cos(t*4)*.35:0);
 air.forEach((q,i)=>{q.visible=i<30;const an=rnd(i)*6.283+t*.5,r=.2+rnd(i+9)*.5;q.position.set(120+tb[1]+Math.cos(an)*r,.55+mod(rnd(i+5)*4+t*.35,4),-.3+Math.sin(an)*r);q.scale.setScalar(.75)});
 put(dg,120,0,.35,(t<1.6?-.5:.45)+Math.sin(t*2)*.05,.72,{t,face:t>1.5&&t<2.6?'shock':t>4.4?'happy':'ok',lx:t<1.6?-1:1,ly:t<4?1:0,hands:t>1.5&&t<2.6?flap(t,.1):calm});burst(120+tb[0],.8,.6,pr(t,1.55,.5),.8);
 look(V(120+L(-.7,.7,t/5.4),3.7,18.4),V(120,2.95,0));light(120,2);
 post=()=>{en("Drop them side by side?",t,0,1.55);en("In air, after about 15 m (50 ft)...",t,1.55,3.2);en("it stays at about 40 km/h (25 mph)!",t,3.2,9);pill('이유 2',540,250,AIR,'#13211f',54);sub('같이 떨어뜨리면?',t,0,1.55,{z:128});sub('공기 속에선 *15m쯤*부터',t,1.55,3.2,{z:112});sub('*시속 40km* 그대로!',t,3.2,9,{z:130});
  const px=x=>(V(120+x,.1,.6).project(cam).x+1)*540;at(px(tb[0]),1462,pop(pr(t,.15,.25)),0,()=>pill(t>1.55?'시속 335km':'공기 없음',0,0,'#ff7a59','#fff',54));at(px(tb[1]),1462,pop(pr(t,.3,.25)),0,()=>pill(t>3.2?'시속 40km':'공기 있음',0,0,AIR,'#13211f',54));
  if(t>1.6)tx('미국 1센트 동전 기준, 대략값',540,1552,42,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 4 맞아 보면
t=>{S5.visible=true;c5.visible=true;const h=1.25,q=t-h;let p;if(q<0){const u=pr(t,.25,1.0);p=V(Math.sin(t*8)*.1*(1-u),L(5.6,1.5,u),L(1.2,1.12,u));c5.rotation.set(t*8,t*3,0)}else{const u=cl(q/.75);p=V(1.3*Math.sqrt(u),1.5+2.2*u-3.58*u*u+(u>=1?0:0),1.12+.35*u);if(u>=1)p.y=.12;c5.rotation.set(L(0,-PI/2,u)+(u<1?u*PI*2:0),0,0)}c5.position.copy(p);
 const sq=q>0?Math.exp(-q*7)*Math.cos(q*26)*.13:0;put(dg,159.85,0,.1,.0,1.25,{t,face:q<0?(t>.5?'shock':'ok'):q<1.5?'shock':'happy',tear:q>0&&q<1.5,ex:q>1.5,ly:q<0?1:0,sy:1-sq,sx:1+sq*.6,hands:q<0?calm:q<1.5?[[-.55,1.12],[.7,.8+Math.sin(t*15)*.1]]:up});burst(160,1.65,1.35,pr(t,h,.5));
 look(V(160+L(.9,-.5,t/4.8),2.9,L(12.6,11.7,t/4.8)),V(160,1.62,0));light(160,1);
 post=()=>{en("So the coin arrives and...",t,0,1.25);en("Bonk!",t,1.25,2.1);en("It feels like a flick on the forehead",t,2.1,3.5);en("It stings, but it won't kill you",t,3.5,9);pill('그래서 맞으면?',540,250,'#ffd23c','#13211f',54);sub('빌딩에서 온 동전이…',t,0,h,{z:112});sub('*콩!*',t,h,2.1,{z:170,y:415});sub('*이마 딱밤* 정도예요',t,2.1,3.5,{z:128});sub('아프지만 *안 죽어요*',t,3.5,9,{z:128});if(t>2.2)at(540,1525,pop(pr(t,2.2,.22)),0,()=>pill('미국 1센트처럼 작은 동전 얘기예요',0,0,'#0b2524','#ffd23c',52))}},
// 5 무거운 물건
t=>{S6.visible=true;const h=1.35,u=pr(t,.55,h-.55),k=pr(t,h,.09),q=t-h,sh=q>0?Math.exp(-q*6)*Math.sin(q*70)*.07:0;crate.scale.set(1+.22*k,1-.72*k,1+.18*k);wr.position.set(1.35,q<0?L(8.2,2.25,u*u):L(2.25,1.38,k),-.05);wr.rotation.set(0,.3,q<0?.35*(1-u)+.12:.12+.1*k);
 put(dg,198.85,q>0?Math.max(0,Math.sin(cl(q/.35)*PI)*.3):0,-.1,q>0?.42:.3,1,{t,face:q>0?'shock':'ok',tear:q>.1,lx:1,ly:q<0?1:-.3,hands:q>0?flap(t,.12):calm});burst(201.35,.6,.8,pr(t,h,.6),1.2);
 look(V(200+L(-1.1,.5,t/5.4)+sh,3.4+sh,L(16.6,15.8,t/5.4)),V(200,1.95,0));light(200,2);
 post=()=>{en("But!",t,0,1.35);en("Heavy objects are truly dangerous",t,1.35,3.4);en("Even a small tool can be deadly",t,3.4,9);pill('꼭 기억해요',540,250,'#e2402a','#fff',54);sub('하지만!',t,0,h,{z:150});sub('*무거운 물건은 정말 위험*',t,h,3.4,{z:112,});sub('작은 공구도 *목숨이 위험*해요',t,3.4,9,{z:104});if(t>1.7)tagLine(V(201.35,1.75,.15),'공구, 화분, 병',800,820,pr(t,1.75,.35),56,HOT);if(t>3.5)at(540,1520,pop(pr(t,3.5,.22)),0,()=>pill('공사장 안전선 안엔 들어가지 않기',0,0,'#0b2524','#ffd23c',50))}},
// 6 답
t=>{S5.visible=true;c7.visible=true;const y=Math.abs(Math.sin(t*6))*.14;c7.position.set(1.55,1.5+Math.sin(t*4)*.12,.3);c7.rotation.set(0,t*3,.1);put(dg,159.35,y,.1,Math.sin(t*3)*.2+.1,1.15,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});air.forEach((a,i)=>{a.visible=i<16;const u=mod(rnd(i)+t*.6,1);a.position.set(161.55+(rnd(i*7+2)-.5)*.8*(1+u*.6),.1+u*.72,.3+(rnd(i+3)-.5)*.6);a.scale.setScalar((1-u)*.9+.1)});burst(160,2,.5,pr(t,.9,.7));
 look(V(L(160.8,159.2,eo(t/3.4)),3.2,L(13.4,14.6,eo(t/3.4))),V(160.1,1.85,0));light(160,1);
 post=()=>{en("What slowed the coin?",t,0,0.9);en("Air brakes! Still, never throw things",t,0.9,9,612);sub('동전을 늦춘 건',t,0,.9,{z:132});if(t>=.9){at(540,410,pop(pr(t,.9,.2)),-.03,()=>{rr(-450,-112,900,224,44,'#ffd23c','#0b2524',16);tx('공기 브레이크!',0,8,152,'#d3340f')});at(540,1520,pop(pr(t,1.6,.22)),0,()=>pill('그래도 절대 던지면 안 돼요',0,0,'#0b2524','#ffd23c',56))}}},
// 7 다음 편
t=>{S8.visible=true;put(dg,240,.05,-.95,Math.sin(t*2.4)*.2,1.12,{t,face:t>1.2?'happy':'ok',lx:Math.sin(t*2.4),hands:flap(t,.1)});look(V(240+L(-1.5,.6,t/2.8),2.1,L(14.6,13.6,t/2.8)),V(240,2.0,0));light(240,2);
 post=()=>{en("Next: why are airplane windows round?",t,0,9,690);pill('다음 궁금증',540,245);tx('비행기 창문은',540,375,128,'#fff',{o:'#0b2524',w:32});tx('왜 *둥글까?*',540,530,166,'#fff',{o:'#0b2524',w:36})}}];
function render(i,t){for(const o of[S1,S2,S3,S4,S5,S6,S8,c5,c7,dg,dg2,...air,...pts])o.visible=false;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,2.4);R.render(sc,cam);g.drawImage(R.domElement,0,0);tx('고층에서 떨어진 동전',540,370,118,'#fff',{o:'#0b2524',w:34});at(540,555,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('맞으면 죽을까?',0,10,156,'#d3340f')})};
