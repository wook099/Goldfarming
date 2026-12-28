// 3편: 방에 들어가면 왜 까먹을까? (가설)
// 자료: Radvansky, Krawietz & Tamplin 2011 (실험1: 55명, 가상 방, 같은 거리, 오답 12% -> 19% / 실험3: 48명, 돌아가도 나아지지 않음)
//       McFadyen 외 2021 (똑같이 생긴 가상 방 29명: 효과 없음 / 숫자를 거꾸로 세며 45명: 헷갈림 늘어남)
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),grn=M('#2f8f86'),blu=M('#5d79d6'),crm=M('#f3ead8'),wht=M('#fff'),wood=M('#b9774a'),blk=M('#182826'),lampM=M('#fff2c4',{emissive:'#ffcf6b',emissiveIntensity:.9});
// ---- 집 모형: 뒤가 거실, 앞이 방. 벽은 낮게 잘라 속이 보인다
const house=new T.Group(),rA=new T.Group(),rB=new T.Group();sc.add(house);house.add(rA,rB);
function floor(p,c1,c2,z0,z1){box(p,5.6,.4,z1-z0,crm,0,-.2,(z0+z1)/2,.05);const n=Math.round((z1-z0)/.7);for(let i=0;i<n;i++)box(p,5.2,.03,(z1-z0)/n-.04,M(i%2?c1:c2),0,.005,z0+(i+.5)*(z1-z0)/n,.005)}
const wA=M('#8fd0c3'),wB=M('#ffc793');
floor(rA,'#c98f5f','#d19b6b',-5,-.12);floor(rB,'#e9d9bd','#f2e5cc',-.12,4.6);
box(rA,5.6,3.3,.2,wA,0,1.65,-5,.03);for(const s of[-1,1]){box(rA,.2,1.0,4.9,wA,s*2.7,.5,-2.55,.03);box(rB,.2,1.0,4.7,wB,s*2.7,.5,2.25,.03)}
// 문틀: 다궁이는 지나가고 생각 풍선은 걸린다
const DH=2.42;function door(p,wm,w=2.7,o=1.16){for(const s of[-1,1]){box(p,w-o,1.0,.22,wm,s*(o+(w-o)/2),.5,0,.03);box(p,.2,DH+.1,.36,wht,s*o,DH/2,0,.04)}box(p,o*2+.36,.24,.4,wht,0,DH+.12,0,.05);box(p,o*2,.03,.4,yel,0,.03,0,.01)}
door(rB,wB);{const d=new T.Group();rB.add(d);d.position.set(1.2,0,.18);d.rotation.y=-1.35;box(d,1.7,2.25,.1,org,.9,1.15,0,.04);ball(d,.08,yel,1.55,1.1,.1);ball(d,.08,yel,1.55,1.1,-.1)}
// 거실 가구
box(rA,2.3,.5,.95,blu,-1.35,.35,-4.2,.14);box(rA,2.3,.85,.3,blu,-1.35,.75,-4.65,.12);for(const s of[-1,1])box(rA,.3,.7,.95,blu,-1.35+s*1.1,.5,-4.2,.12);box(rA,.55,.45,.2,yel,-1.9,.8,-4.3,.09).rotation.z=.2;
cyl(rA,.04,2.0,steel,.35,1,-4.5);cyl(rA,.4,.45,lampM,.35,2.05,-4.5,.25);cyl(rA,.28,.48,org,2.1,.25,-4.2,.36);for(let q=0;q<7;q++)ball(rA,.34,M('#3f9c62'),2.1+Math.cos(q*1.2)*.26,.78+q*.17,-4.2+Math.sin(q*1.2)*.22,[1,.8,1]);
box(rA,1.2,.85,.08,wht,-1.4,2.25,-4.87,.03);box(rA,1.0,.65,.04,org,-1.4,2.25,-4.82,.01);ball(rA,.18,yel,-1.2,2.33,-4.8,[1,1,.15]);{const a=cyl(rA,1.35,.03,M('#ffe7a8'),0,.035,-2.4);a.receiveShadow=true;cyl(rA,1.05,.035,M('#ffb8a6'),0,.036,-2.4)}
// 방 가구
box(rB,1.15,.42,2.3,wht,-1.95,.3,2.9,.1);box(rB,1.18,.2,1.5,grn,-1.95,.5,3.25,.08);box(rB,.85,.2,.5,M('#ffeec9'),-1.95,.58,2.05,.08);
box(rB,.95,.1,1.7,wood,2.05,.95,2.7,.03);for(const a of[-.75,.75])box(rB,.8,.9,.09,wood,2.05,.47,2.7+a,.02);for(let q=0;q<5;q++)box(rB,.4,.42+(q%3)*.07,.13,[org,grn,blu,yel,wht][q],2.25,1.22+(q%3)*.035,2.15+q*.15,.01);cyl(rB,.11,.26,blu,1.95,1.13,3.2,.13);
// ---- 생각 풍선 속 가위
function scissors(p){const G=new T.Group();p.add(G);for(const s of[-1,1]){const h=new T.Group();G.add(h);h.rotation.z=s*.24;const b=mesh(new T.ConeGeometry(.062,.56,4),M('#33565c',{metalness:.3,roughness:.35}),h,0,.2,s*.014);b.scale.z=.35;box(h,.05,.2,.035,M('#ff4b2e'),s*.02,-.09,s*.012,.015).rotation.z=s*.25;const a=mesh(new T.TorusGeometry(.105,.034,10,24),M('#ff4b2e',{emissive:'#ff2a00',emissiveIntensity:.25}),h,s*.07,-.235,s*.012);a.scale.set(.9,1.15,1)}cyl(G,.03,.07,yel,0,0,0).rotation.x=Math.PI/2;return G}
const bubM=new T.MeshPhysicalMaterial({color:'#f2fffc',transparent:true,opacity:.2,roughness:.08,clearcoat:1,depthWrite:false});
const bub=new T.Group();sc.add(bub);const bs=mesh(new T.SphereGeometry(.47,36,24),bubM,bub);bs.castShadow=false;const sci=scissors(bub);sci.position.set(0,-.03,0);sci.scale.setScalar(1.25);const tl=[.075,.05].map((r,i)=>{const a=mesh(new T.SphereGeometry(r,16,12),wht,bub,-.12+i*.03,-.54-i*.11,0);return a});
function bubble(x,y,z,s=1,tail=1,rot=0){bub.visible=s>.01;bub.position.set(x,y,z);bub.scale.setScalar(Math.max(s,.01));sci.rotation.z=rot;tl.forEach(a=>a.visible=!!tail)}
// ---- 장면 틀 (노란 테두리)
const fr=(w,h,d,col)=>{const G=new T.Group(),m=M(col,{emissive:col,emissiveIntensity:.5});sc.add(G);for(const a of[-1,1])for(const b of[-1,1]){box(G,w,.08,.08,m,0,a*h/2,b*d/2,.02);box(G,.08,h,.08,m,a*w/2,0,b*d/2,.02);box(G,.08,.08,d,m,a*w/2,b*h/2,0,.02)}return G};
const fA=fr(5.9,3.5,5.1,'#9fd8cf'),fB=fr(5.9,1.15,4.9,'#ffd23c');const dim=new T.Mesh(new T.BoxGeometry(5.8,3.4,5),new T.MeshBasicMaterial({color:'#07302f',transparent:true,opacity:.5,depthWrite:false}));sc.add(dim);
// ---- 실험 길: 왼쪽은 한 방, 오른쪽은 문을 지난다 (거리는 같다)
const lab=new T.Group(),lnL=new T.Group(),lnR=new T.Group();sc.add(lab);lab.position.set(40,0,0);lab.add(lnL,lnR);lnL.position.x=-1.5;lnR.position.x=1.5;const cBack=M('#8fd0c3'),cFront=M('#ffc793');
for(const[p,f]of[[lnL,0],[lnR,1]]){box(p,2.8,.4,9.4,crm,0,-.2,0,.05);for(const s of[-1,1]){box(p,.14,.55,4.6,cBack,s*1.33,.27,-2.35,.02);box(p,.14,.55,4.6,f?cFront:cBack,s*1.33,.27,2.35,.02)}box(p,2.8,2.6,.16,cBack,0,1.3,-4.7,.02);for(let i=0;i<8;i++)box(p,2.4,.02,.06,M('#dccfb4'),0,.008,-4+i*1.12,.003)}
door(lnR,cFront,1.33,1.12);
const item=(col,k)=>{const G=new T.Group(),m=M(col);sc.add(G);k?mesh(new T.ConeGeometry(.24,.46,24),m,G):box(G,.38,.38,.38,m,0,0,0,.05);return G},i1=item('#7a5cd6',0),i2=item('#7a5cd6',0);
// ---- 다음 편: 마이크와 녹음기
const mic=new T.Group();sc.add(mic);mic.position.set(80,0,0);cyl(mic,3.2,.3,M('#2b8f86'),0,-.15,-.3);cyl(mic,2.7,.04,yel,0,.01,-.3);cyl(mic,2.55,.05,M('#ffe7a8'),0,.015,-.3);
{const p=new T.Group();mic.add(p);p.position.set(-1.0,0,.55);cyl(p,.36,.1,blk,0,.06,0);cyl(p,.045,1.0,steel,0,.5,0);const h=new T.Group();p.add(h);h.position.set(0,1.12,0);h.rotation.z=-.35;cyl(h,.17,.5,org,0,-.05,0,.2);ball(h,.27,M('#8fa6a3',{metalness:.6,roughness:.5}),0,.32,0);mesh(new T.TorusGeometry(.25,.035,8,28),yel,h,0,.24,0).rotation.x=Math.PI/2}
const bars=[];{const p=new T.Group();mic.add(p);p.position.set(0,1.75,-2.1);box(p,3.7,2.7,.3,M('#22343a'),0,0,0,.18);box(p,3.35,2.35,.05,M('#0f4f4c',{emissive:'#0b3f3d',emissiveIntensity:.5}),0,0,.16,.02);for(let i=0;i<13;i++)bars.push(box(p,.14,1,.08,M(i%2?'#6fd0c4':'#ff7a59',{emissive:i%2?'#2a9d90':'#ff4a20',emissiveIntensity:.5}),-1.44+i*.24,0,.24,.03))}
// ---- 다궁이 둘
const dg=seal(),dg2=seal();sc.add(dg,dg2);dg.scale.setScalar(.95);
const put=(d,x,y,z,yaw,o)=>{d.visible=true;d.position.set(x,y,z);d.rotation.set(0,yaw,o.tilt||0);d.pose(o)};
const hop=(p,n,a=.17)=>p<=0||p>=1?0:Math.abs(Math.sin(p*n*Math.PI))*a;
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.3+k*.8),y+Math.sin(q)*(.2+k*.6),z+.3);a.scale.setScalar(1.4*(1-k)+.01);a.rotation.set(i,k*6,0)});
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,z=0,s=7)=>{sun.position.set(x-5,12,z+9);sun.target.position.set(x,0,z);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]],think=[[-.6,.8],[.7,.35]];
const num=(s,p,z,col)=>{const v=p.clone().project(cam);tx(s,(v.x+1)*540,(1-v.y)*960,z,col,{o:'#0b2524',w:22})};
const D=[2.8,4.8,5.2,6.8,4.4,6.0,3.6,2.8];let post;
const shots=[
// 0 질문
t=>{house.visible=true;const s=Math.sin(t*2.4);put(dg,0,0,1.5,s*.45,{t,face:'shock',tear:1,hands:[[-.7,.9+Math.sin(t*9)*.12],[.7,.9-Math.sin(t*9)*.12]]});bubble(-.2,2.0+Math.sin(t*3)*.05,-1.6,.95,0,Math.sin(t*4)*.2);look(V(-1.5+t*.25,5.0,L(13.4,12.2,t/2.8)),V(0,1.75,.6));light(0);
 post=()=>{tx('방에 들어가면',540,330,136,'#fff',{o:'#0b2524',w:32});at(540,490,1+Math.sin(t*9)*.012,-.02,()=>tx('왜 *까먹을까?*',0,0,170,'#fff',{o:'#0b2524',w:38}))}},
// 1 풍선이 문틀에 걸린다
t=>{house.visible=true;const p=pr(t,.35,2.75),z=L(-3.2,1.7,p),y=hop(p,6),J=1.72,hit=t>J;put(dg,0,y,z,t>3.2?Math.sin((t-3.2)*3.4)*.5:0,{t,face:t>3.15?'shock':'ok',tear:t>3.15,ly:t<1.5?.5:0,hands:t>3.15?flap(t,.14):calm});
 const u=t-J,zb=hit?-.72-1.0*(1-Math.exp(-u*4)):z,yb=hit?2.62-1.05*(1-Math.exp(-u*2.2))+Math.sin(u*9)*.16*Math.exp(-u*2):2.72+y;bubble(hit?-.1:0,yb,zb,1,!hit,hit?Math.sin(u*8)*.7*Math.exp(-u*1.5):Math.sin(t*5)*.1);burst(0,2.6,-.4,hit?u/.55:0);
 look(V(-2.6,6.2,L(13.2,12.6,t/4.8)),V(0,1.55,L(-.7,.1,eo(p))));light(0);
 post=()=>{sub('가위 가지러 *방으로* 출발!',t,0,1.72,{z:112});sub('문을 지나는 순간',t,1.72,3.15,{z:128});sub('어? *뭐 가지러 왔지?*',t,3.15,9,{z:122});if(!hit)tagLine(V(.35,yb,zb),'가위!',850,690,pr(t,.35,.35),60);else tagLine(V(-.5,yb,zb),'가위는 여기 남음',290,1010,pr(u,.55,.35),56)}},
// 2 장면을 나눈다 (가설)
t=>{house.visible=true;const a=eo(pr(t,.35,.8)),b=eo(pr(t,1.75,.5));rA.position.z=-1.5*a;put(dg,0,0,1.7,Math.sin(t*2)*.2,{t,face:t>3.4?'shock':'ok',ly:t>3.4?1:0,hands:t>3.4?flap(t,.1):think});bubble(0,1.6+Math.sin(t*2.4)*.06,-2.4-1.5*a,1.05,0,Math.sin(t*3)*.2);
 fA.visible=a>.05;fA.position.set(0,1.45,-2.58-1.5*a);fA.scale.setScalar(L(1.25,1,a));fB.visible=a>.05;fB.position.set(0,.3,2.25);fB.scale.setScalar(L(1.25,1,a));dim.visible=b>.01;dim.position.copy(fA.position);dim.material.opacity=.62*b;
 look(V(L(-4.4,-3.4,t/5.2),9.2,17.6),V(0,1.55,-1.0),30);light(0,-1,8);
 post=()=>{pill('유력한 설명 (가설)',540,270,'#ffd23c','#13211f',54);sub('뇌는 문에서 *장면을 나눠요*',t,0,1.75,{z:108});sub('지난 장면은 *접어두고*',t,1.75,3.4,{z:122});sub('그래서 *꺼내기 어려워져요*',t,3.4,9,{z:112});tagLine(V(2.95,2.3,-2.6-1.5*a),'지난 장면: 거실',760,560,pr(t,.9,.35),52,'#9fd8cf');tagLine(V(-1.6,0,4.7),'지금 장면: 방',330,1560,pr(t,1.2,.35),56)}},
// 3 실험
t=>{lab.visible=true;lnL.visible=lnR.visible=true;const p=pr(t,.5,2.5),z=L(-3.4,1.2,p),y=hop(p,6),e=t>3.2;put(dg,38.5,y,z,.0,{t,face:'ok',lx:e?0:.4,hands:[[-.7,.42],[.7,.75]]});put(dg2,41.5,y,z,0,{t:t+.7,face:e?'shock':'ok',hands:e?flap(t,.1):[[-.7,.42],[.7,.75]]});const h=1-pr(t,3.0,.25);
 for(const[o,x]of[[i1,38.5],[i2,41.5]]){o.visible=h>.02;o.scale.setScalar(Math.max(h,.01));o.position.set(x+.72,y+1.02,z+.35);o.rotation.y=t}
 const c=eo(pr(t,3.1,.6));look(V(40,8.8,19),V(40,L(1.0,-.55,c),L(-.6,.2,c)),30);light(40,-.5,8);
 post=()=>{pill('진짜 실험',540,270,'#ff7a59','#fff',54);sub('*같은 거리*를 걸었는데',t,0,1.8,{z:122});sub('한쪽만 *문*을 지나요',t,1.8,3.3,{z:124});sub('문 쪽이 *더 많이* 틀렸어요',t,3.3,9,{z:112});if(t<3.1){tagLine(V(38.5,.03,z+.75),'한 방 안에서',290,1500,pr(t,.4,.35),54,'#9fd8cf');tagLine(V(41.5,.03,z+.75),'문을 지나서',790,1500,pr(t,.7,.35),54)}
  const kk=pr(t,3.5,.25);if(kk>0){g.globalAlpha=kk;rr(80,1170,920,390,34,'#0b2524','#ffd23c',6);tx('"방금 든 물건 맞아?" 틀린 비율',540,1222,44,'#fff',{f:'Do Hyeon'});tx('한 방 안에서',125,1295,46,'#fff',{a:'left',f:'Do Hyeon'});tx('12%',905,1295,54,'#9fd8cf',{});rr(125,1328,Math.max(18,524*eo(pr(t,3.7,.4))),38,14,'#5fb8ab');if(t>4.2){tx('문을 지나서',125,1420,46,'#fff',{a:'left',f:'Do Hyeon'});tx('19%',905,1420,54,'#ffd23c',{});rr(125,1453,Math.max(18,830*eo(pr(t,4.3,.5))),38,14,'#ffd23c')}tx('2011년, 55명, 화면 속 가상 방',540,1528,34,'#bfe3dc',{f:'Do Hyeon'});g.globalAlpha=1}}},
// 4 돌아가면?
t=>{house.visible=true;const p=pr(t,.3,1.5),z=L(1.7,-2.0,p),y=hop(p,4),tr=eo(pr(t,1.75,.45));put(dg,0,y,z,L(Math.PI*Math.min(1,pr(t,.05,.3)),0,tr)+(t>2.2?Math.sin((t-2.2)*3)*.35:0),{t,face:t>2.2?'shock':'ok',tear:t>2.6,hands:t>2.2?flap(t,.13):calm});bub.visible=false;
 look(V(L(-2.4,-1.4,t/4.4),6.4,L(13.0,10.8,eo(pr(t,.4,1.8)))),V(0,1.5,L(.2,-1.6,eo(pr(t,.3,1.8)))));light(0);
 post=()=>{pill('그럼 돌아가면?',540,270,'#ffd23c','#13211f',54);sub('원래 방으로 *다시!*',t,0,1.8,{z:130});sub('실험에선 돌아가도',t,1.8,2.9,{z:126});sub('*그대로 헷갈렸어요*',t,2.9,9,{z:126});if(t>2.2)tagLine(V(.5,.35,z+.4),'2011년 실험, 48명',760,1500,pr(t,2.3,.35),52)}},
// 5 반전
t=>{lab.visible=true;lnR.visible=true;cFront.color.set('#8fd0c3');const B=2.9,b=t>=B,q=b?t-B:t,p=pr(q,b?.1:.25,b?1.7:1.75),z=L(-2.6,1.6,p),y=hop(p,4),J=b?.98:9,hit=q>J,e=p>=1;put(dg,41.5,y,z,0,{t,face:b?(hit?'shock':'ok'):(e?'happy':'ok'),ex:!b&&e,kick:b&&!hit,tear:b&&hit,hands:!b&&e?[[-.7,.95],[.7,.95]]:b&&hit?flap(t,.13):calm});
 const s=!b?1:hit?1-eo(pr(q,J,.3)):1;bubble(41.5+(b?0:.98),b?2.68+y:2.0+y,b&&hit?-.6:z+(b?0:.1),b?s:.8,b,Math.sin(t*5)*.12);if(!b){bub.position.set(41.5,2.62+y,z);if(p>.35&&p<.75)bub.position.y=L(2.62,2.02,Math.sin((p-.35)/.4*Math.PI))+y,bub.position.x=41.5+.72*Math.sin((p-.35)/.4*Math.PI)}burst(41.5,2.6,-.4,b&&hit?(q-J)/.5:0);
 look(V(40.2,5.6,12.6),V(41.5,1.45,L(-.6,.3,eo(p))));light(41.5);
 post=()=>{pill('반전! 2021년 실험',540,270,'#ff7a59','#fff',54);sub('*똑같이 생긴* 방에선',t,0,1.5,{z:124});sub('문을 지나도 *멀쩡*',t,1.5,B,{z:130});sub('*숫자를 세며* 지나가니',t,B,B+1.5,{z:118});sub('그제야 *더 헷갈렸어요*',t,B+1.5,9,{z:122});
  if(!b)tagLine(V(41.9,.1,z+.5),'29명: 차이 없음',760,1540,pr(t,1.6,.35),56,'#9fd8cf');else{if(!e||q<2.2)['94','88','82','76'].forEach((n,i)=>{const k=pr(q,.15+i*.4,.2);if(k>0&&q<2.1)num(n,V(41.5+(i%2?1.25:-1.25),1.3+(i>1?.95:0)+y+Math.sin(t*4+i)*.06,z+.3),Math.max(4,84*pop(k)),i%2?'#ffd23c':'#ff9d84')});tagLine(V(41.9,.1,z+.5),'45명: 머리가 바쁠 때만',690,1540,pr(q,1.75,.35),56)}}},
// 6 답
t=>{house.visible=true;const y=Math.abs(Math.sin(t*6))*.12;put(dg,0,y,1.6,Math.sin(t*3)*.25,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});bubble(1.12,2.15+Math.sin(t*3)*.05,1.7,pop(pr(t,1.75,.3)),0,Math.sin(t*6)*.25);look(V(L(-.4,-1.6,eo(t/3.6)),4.2,L(12.0,13.6,eo(t/3.6))),V(0,1.75,1.0));light(0);
 post=()=>{sub('유력한 범인은',t,0,.9,{z:130});if(t>=.9){at(540,400,pop(pr(t,.9,.2)),-.03,()=>{rr(-430,-112,860,224,44,'#ffd23c','#0b2524',16);tx('장면 전환!',0,8,168,'#d3340f')});pill('아직은 가설, 연구마다 달라요',540,580,'#0b2524','#fff',46);if(t>1.75)at(540,1540,pop(pr(t,1.75,.22)),0,()=>pill('갈 땐 "가위, 가위" 되뇌며 가기',0,0,'#0b2524','#ffd23c',54))}}},
// 7 다음 편
t=>{mic.visible=true;bars.forEach((a,i)=>{a.scale.y=.25+1.5*Math.abs(Math.sin(t*7+i*.9)*Math.cos(t*3.1+i*.5))});put(dg,80.45,0,.45,-.22+Math.sin(t*2.6)*.12,{t,face:'shock',tear:t>.9,hands:[[-.62,.95+Math.sin(t*10)*.06],[.62,.95-Math.sin(t*10)*.06]]});look(V(79.6,3.0,L(12.6,11.4,t/2.8)),V(80,1.75,0));light(80);
 post=()=>{pill('다음 궁금증',540,245);tx('녹음한 내 목소리',540,375,124,'#fff',{o:'#0b2524',w:32});tx('왜 *이상할까?*',540,530,160,'#fff',{o:'#0b2524',w:36})}}];
function render(i,t){for(const o of[house,lab,mic,bub,fA,fB,dim,dg,dg2,i1,i2,lnL,lnR])o.visible=false;pts.forEach(a=>a.visible=false);rA.position.z=0;cFront.color.set('#ffc793');
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,.25);R.render(sc,cam);g.drawImage(R.domElement,0,0);tx('방에 들어가면',540,370,140,'#fff',{o:'#0b2524',w:34});at(540,555,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('왜 까먹을까?',0,10,172,'#d3340f')})};
