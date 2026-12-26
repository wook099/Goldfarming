import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),FH=3,N=10;
// ---- 건물 단면
const bld=new T.Group();sc.add(bld);const slab=M('#f3ead8'),steel=M('#b9ccc8',{metalness:.55,roughness:.35}),dark=M('#174b4c'),dark2=M('#1f5f5f'),wood=M('#b9774a');
const tint=['#ffcf9e','#a9e0cf','#ffe08a','#b9d4ff','#ffb8a6'],fur=['#ff7a59','#2f8f86','#f2b632','#5d79d6','#d9577a'];
for(let i=-1;i<=N;i++){const y=i*FH;for(const s of[-1,1]){if(i<N&&i>=0){box(bld,4.4,FH,.12,M(tint[(i+(s>0?2:0))%5]),s*3.65,y+FH/2,-1.25,.01);
  const c=M(fur[(i*2+(s>0?1:0))%5]),k=(i*3+(s>0?1:0))%4,x=s*3.6;
  if(k==0){box(bld,1.7,.42,.75,c,x,y+.36,-.6,.12);box(bld,1.7,.7,.25,c,x,y+.7,-.95,.1);cyl(bld,.03,1.5,steel,x+1.35,y+.85,-.8);cyl(bld,.32,.36,M('#fff2c4',{emissive:'#ffcf6b',emissiveIntensity:.9}),x+1.35,y+1.7,-.8,.2)}
  if(k==1){box(bld,1.6,.1,.8,wood,x,y+.95,-.5,.03);for(const q of[-.7,.7])box(bld,.09,.85,.6,wood,x+q,y+.5,-.5,.02);box(bld,.75,.5,.06,M('#22363a'),x,y+1.35,-.6,.03);box(bld,.5,.75,.5,c,x,y+.45,.25,.1)}
  if(k==2){cyl(bld,.24,.45,c,x-1,y+.3,-.5,.32);for(let q=0;q<5;q++)ball(bld,.3,M('#3f9c62'),x-1+Math.cos(q*1.3)*.24,y+.85+q*.17,-.5+Math.sin(q*1.3)*.2,[1,.8,1]);box(bld,1.3,1.6,.4,wood,x+.7,y+.88,-.95,.03);for(let q=0;q<8;q++)box(bld,.12,.45,.25,M(fur[q%5]),x+.24+q*.13,y+1.1,-.72,.01)}
  if(k==3){box(bld,1.9,.45,1.1,M('#fff'),x,y+.35,-.55,.12);box(bld,1.25,.2,1.14,c,x+.34,y+.55,-.55,.08);box(bld,.45,.16,.7,M('#ffeec9'),x-.68,y+.64,-.55,.07);box(bld,1.1,.9,.06,M('#d7f3ff',{emissive:'#9bd8ee',emissiveIntensity:.35}),x+.2,y+1.9,-1.17,.02)}}
  if(i>=0){box(bld,4.5,.2,2.6,slab,s*3.7,y,0,.03);if(i<N){box(bld,.14,FH,2.6,slab,s*1.5,y+FH/2,0,.02);box(bld,.16,FH,2.6,slab,s*5.9,y+FH/2,0,.02)}}}}
box(bld,3,N*FH+3.4,.12,dark,0,(N*FH)/2-.2,-1.25,.01);for(let i=-0;i<=N;i++)box(bld,2.86,.16,.06,dark2,0,i*FH,-1.17,.01);
for(const s of[-1,1])box(bld,.13,N*FH+3,.16,steel,s*1.3,(N*FH)/2,-.1,.02);
box(bld,12.4,.35,2.8,slab,0,N*FH+1.6,0,.05);for(const s of[-1,1]){box(bld,.2,1.6,2.6,slab,s*1.5,N*FH+.8,0,.02)}
const motor=cyl(bld,.5,.5,M('#ffc51f'),0,N*FH+2.2,0);motor.rotation.x=Math.PI/2;box(bld,1.7,.7,1.1,M('#e2582f'),1.05,N*FH+2.1,0,.12);
box(bld,16,1.6,5,M('#7a4e36'),0,-2.55,0,.1);box(bld,16,.3,5,M('#58a869'),0,-1.65,0,.06);box(bld,3.2,.3,2.6,M('#93a9a5'),0,-1.6,0,.03);
const spring=new T.Group();bld.add(spring);for(const s of[-.5,.5]){for(let q=0;q<5;q++){const a=mesh(new T.TorusGeometry(.2,.045,8,24),M('#ffc51f'),spring,s,-1.35+q*.14,0);a.rotation.x=Math.PI/2}}
// ---- 엘리베이터
const cab=new T.Group();sc.add(cab);const wall=M('#69bcd8'),wal2=M('#4a9dbb');box(cab,2.1,.14,1.8,M('#a2714a'),0,-.07,0);box(cab,2.1,.14,1.8,M('#d6e2df',{metalness:.4}),0,2.47,0);box(cab,2.1,2.4,.08,wall,0,1.2,-.86,.01);box(cab,.03,2.2,.02,wal2,0,1.1,-.81,.005);box(cab,1.5,.03,.02,wal2,0,2.0,-.81,.005);
const gls=new T.MeshStandardMaterial({color:'#bfe9f2',transparent:true,opacity:.2,roughness:.1,depthWrite:false});for(const s of[-1,1]){box(cab,.04,2.4,1.7,gls,s*1.02,1.2,0,.01).castShadow=false;for(const z of[-.84,.84])box(cab,.1,2.4,.1,steel,s*1.02,1.2,z,.03)}
box(cab,.62,.26,.06,M('#13211f'),0,2.24,-.8,.03);const arr=mesh(new T.ConeGeometry(.075,.12,3),M('#ff4326',{emissive:'#ff3010',emissiveIntensity:1.6}),cab,0,2.24,-.75);arr.rotation.z=Math.PI;arr.scale.z=.3;
box(cab,1.2,.16,.4,steel,0,2.62,0,.03);
const brM=M('#8ea5a1',{metalness:.4}),br=[-1,1].map(s=>box(cab,.17,.62,.42,brM,s*1.08,2.2,-.1,.04));
const dg=seal();dg.scale.setScalar(.95);cab.add(dg);
const cabM=M('#e8f1ef',{metalness:.5,roughness:.35}),ropes=[-2,-1,0,1,2].map(i=>{const a=cyl(sc,.03,1,cabM,i*.17,0,0);return a});let curls=[];
const curl=(x,y0,dir,len,u,amp)=>{const p=[];for(let q=0;q<=6;q++){const f=q/6;p.push(V(x+Math.sin(u*9+q*1.1)*amp*f,y0+dir*len*f,Math.cos(u*7+q)*amp*.6*f))}const a=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),24,.03,8),cabM);a.castShadow=true;sc.add(a);curls.push(a)};
// 소품, 화살표, 불꽃
const phone=new T.Group();box(phone,.2,.38,.035,M('#22343a'),0,0,0,.03);box(phone,.165,.32,.01,M('#8fe0ff',{emissive:'#4fc3f0',emissiveIntensity:.8}),0,0,.02,.004);const cup=new T.Group();cyl(cup,.1,.3,M('#fff'),0,0,0,.13);cyl(cup,.145,.05,wood,0,.17,0);cyl(cup,.118,.13,M('#2f8f86'),0,0,0,.128);cab.add(phone,cup);
const arrow=(col,w)=>{const G=new T.Group(),m=M(col,{emissive:col,emissiveIntensity:.35,roughness:.4}),s=box(G,1,1,.2,m,0,0,0,.01),h=mesh(new T.ConeGeometry(1,1,4),m,G);h.rotation.y=Math.PI/4;G.set=(l,d)=>{G.visible=l>.03;const hl=Math.min(l*.45,w*1.5);s.scale.set(w,Math.max(.01,l-hl),1);s.position.y=d*(l-hl)/2;h.scale.set(w*1.25,hl,w*.5);h.position.y=d*(l-hl/2);h.rotation.x=d<0?Math.PI:0};sc.add(G);return G};
const aD=arrow('#ff5a36',.27),aU=arrow('#ffd23c',.27);
const spk=[...Array(26)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.055),new T.MeshBasicMaterial({color:i%3?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const lnA=box(sc,13,.28,.28,M('#ff5a36',{emissive:'#ff3a14',emissiveIntensity:.7}),0,30,1.7,.05),lnB=box(sc,13,.28,.28,M('#ffd23c',{emissive:'#ffb400',emissiveIntensity:.7}),0,23.5,1.7,.05),ruler=box(sc,.09,1,.09,M('#ffd23c',{emissive:'#ffb400',emissiveIntensity:.6}),0,0,1.3,.01);
// 다음 편 무대
const esc=new T.Group();sc.add(esc);esc.position.set(60,0,0);const st1=M('#8fa6a3',{metalness:.45,roughness:.4}),stY=M('#ffc51f');for(let i=-5;i<9;i++){box(esc,1.0,.6,2.0,st1,i*.62,i*.36-.3,0,.02);box(esc,.05,.03,2.0,stY,i*.62-.47,i*.36+.012,0,.005)}
{const ang=Math.atan2(.36,.62);for(const z of[-1.15]){const a=box(esc,11,.9,.08,gls,.9,1.15,z,.03);a.rotation.z=ang;const b=box(esc,11,.14,.2,M('#182826'),.9,1.62,z,.06);b.rotation.z=ang}box(esc,11,.5,2.5,M('#e2582f'),1.4,-.55,0,.05).rotation.z=ang}
const dg2=seal();esc.add(dg2);const sg=new T.Group();esc.add(sg);sg.position.set(-.62,-.3,.95);box(sg,.8,.5,.06,M('#ffd23c'),0,.62,0,.05);box(sg,.06,.6,.06,steel,0,.2,-.02,.02);
// ---- 상태
function put(y,snap,u){cab.position.set(0,y,0);const top=y+2.68,TP=N*FH+1.5;ropes.forEach((a,i)=>{const cut=snap[i];a.visible=!cut;if(!cut){a.scale.y=TP-top;a.position.y=(TP+top)/2}else{const x=(i-2)*.17;curl(x,top,1,.55,u+i,.2)}})}
let ex=0;const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
function light(y,s=8){sun.position.set(-6,y+11,13);sun.target.position.set(0,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=50;k.updateProjectionMatrix()}
const hop=x=>x<=0||x>=1?0:Math.sin(x*Math.PI),ON=[0,0,0,0,0],CUT=[1,1,1,1,1];
const up=[[-.7,1.02],[.7,1.02]];
const D=[2.8,4.6,7.0,5.0,4.6,6.0,2.7,2.8];let post;
const shots=[
t=>{const y=24-((t*8.5)%24)*.72-0;put(y,CUT,t*2);const s=.035;cab.position.x=Math.sin(t*47)*s*.5;dg.position.set(0,.16+Math.sin(t*4)*.07,.12);dg.rotation.z=Math.sin(t*6)*.1;dg.pose({t,face:'shock',tear:1,kick:1,hands:[[-.72,1+Math.sin(t*25)*.1],[.72,1-Math.sin(t*25)*.1]]});
 look(V(-1.4+Math.sin(t*39)*s,y+3.2+Math.cos(t*43)*s,L(12.2,10.2,t/2.8)),V(0,y+1.95,0));light(y);
 post=()=>{tx('추락하는 엘리베이터',540,330,116,'#fff',{o:'#0b2524',w:32});if(t>.0)at(540,490,1+Math.sin(t*9)*.012,-.02,()=>tx('*점프*하면 살까?',0,0,166,'#fff',{o:'#0b2524',w:38}))}},
t=>{const u=cl(t-1,0,2.47),y=30-4.905*u*u,v=9.81*u*3.6;put(y-.35,u>0?CUT:ON,t*2);dg.position.set(0,.1,.12);dg.pose({t,face:u>0?'shock':'ok',hands:u>0?up:undefined,kick:u>0});look(V(-15,L(27,15,eo(t/4.6)),70),V(0,20.8,0),34);light(15,24);
 post=()=>{sub('10층, 30m를 떨어지면',t,0,1.2,{z:104});sub('1초마다 *시속 35km씩* 빨라져',t,1.2,3.1,{z:108});sub('바닥에선 시속 *87*km',t,3.1,9,{z:118});tagLine(V(1.05,y+.9,.9),`시속 ${Math.round(v)}km`,850,Math.min(1500,(1-V(1.05,y+.9,.9).project(cam).y)*960+110),1,66)}},
t=>{if(t>=4.8){const q=t-4.8;put(-.8,CUT,.3);spring.scale.y=.55;spring.position.y=-.65;dg.position.set(0,0,.12);dg.pose({t,face:'shock',hands:up});look(V(-9,19,71),V(0,20.8,0),34);light(15,24);const k1=eo(pr(q,.1,.3)),k2=eo(pr(q,.6,.35));lnA.visible=k1>.01;lnB.visible=k2>.01;lnA.scale.x=k1||.01;lnB.scale.x=k2||.01;
  post=()=>{pill('이유 1',540,270,'#ffd23c','#13211f',54);sub('*23.5m*에서 떨어진 셈',t,4.8,9,{z:118});const Y=y=>(1-V(-5,y,1.6).project(cam).y)*960;tagLine(V(-4,30,1.6),'그냥 30m',185,Y(30)+90,pr(q,.2,.35),56,'#ff7a59');tagLine(V(-4,23.5,1.6),'점프 23.5m',185,Y(23.5)+100,pr(q,.75,.35),56)};return}
 const k=ei(pr(t,4.25,.16)),y=.75-k*1.55;put(y,CUT,t*.6);const j=hop(pr(t,1.45,1.1));dg.position.set(0,j*.42,.1);dg.pose({t,face:t>3?'shock':'ok',lx:t>2?1:0,hands:j>.1||t>3?up:undefined});
 aD.position.set(-1.2,y+3.3,1.7);aD.set(3*eo(pr(t,.25,.5)),-1);aU.position.set(1.2,y+.3,1.7);aU.set(3*10/87*eo(pr(t,1.7,.4)),1);const hid=t>4.25;if(hid)aD.visible=aU.visible=false;spring.scale.y=1-.45*k;spring.position.y=-.65*k;const sh=t>4.41?.09*Math.sin(t*80):0;look(V(-.6+sh,3.0+sh,L(13.4,12.5,t/4.8)),V(0,2.45,0),32);light(1);
 post=()=>{pill('이유 1',540,270,'#ffd23c','#13211f',54);sub('나도 *같이 떨어지는* 중',t,0,1.5,{z:118});sub('위로 *시속 10*km 뛰어도',t,1.5,3.0,{z:112});sub('87 - 10 = 시속 *77*km',t,3.0,9,{z:112});if(hid)return;tagLine(V(-1.2,y+1.1,1.85),'아래로 87',230,1500,pr(t,.6,.35),56,'#ff7a59');tagLine(V(1.2,y+.45,1.85),'위로 10',880,1500,pr(t,1.9,.35),56);if(t>3){g.globalAlpha=pr(t,3,.3);tx('마찰은 빼고, 점프 40cm로 계산',540,1590,38,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10});g.globalAlpha=1}}},
t=>{const y=22-t*3.4;put(y,CUT,t);const m=pr(t,0,.7);dg.position.set(Math.sin(t*1.3)*.09*m,(.42+Math.sin(t*1.8)*.08)*eo(m),.12);dg.rotation.set(Math.sin(t)*.12*m,Math.sin(t*.9)*.3,Math.sin(t*1.1)*.22*m);dg.pose({t,face:t>1.4?'shock':'ok',ly:-1,kick:t>1.4,tear:t>3.2,hands:[[-.76,.7+Math.sin(t*5)*.16],[.76,.7-Math.sin(t*5)*.16]]});phone.visible=cup.visible=true;phone.position.set(-.72,1.75+Math.sin(t*2)*.08,.45);phone.rotation.set(t*.6,t*.8,.4+t*.4);cup.position.set(.72,1.7+Math.cos(t*1.7)*.09,.4);cup.rotation.set(.4+t*.4,0,-.6-t*.5);
 look(V(L(1.7,-1.2,t/5),y+2.3,9.3),V(0,y+1.72,0),30);light(y);post=()=>{pill('이유 2',540,270,'#ffd23c','#13211f',54);sub('나도 바닥도 *똑같이* 떨어져',t,0,1.7,{z:108});sub('무중력처럼 *둥둥* 떠요',t,1.7,3.2,{z:118});sub('*찰 바닥이 없는* 셈',t,3.2,9,{z:132});tagLine(V(dg.position.x-.15,y+.2,.5),'몸을 받치는 힘 0',750,1560,pr(t,2.0,.4),56)}},
t=>{const y=.25-.1*pr(t,.3,4.3);put(y,CUT,t*.5);dg.position.set(0,.06,.12);dg.pose({t,face:'shock',ly:-1,hands:[[-.6,.9],[.6,.9]]});look(V(-1.2,2.7,L(15.6,14.8,t/4.6)),V(0,2.3,0),32);light(1);ruler.visible=true;const h=y-.14+.75;ruler.scale.y=h;ruler.position.y=-.75+h/2;
 post=()=>{pill('이유 3',540,270,'#ffd23c','#13211f',54);sub('*타이밍*을 못 맞춰요',t,0,1.4,{z:124});sub('마지막 1m는 *0.04초*',t,1.4,2.9,{z:118});sub('반응은 *0.2초*쯤 걸려요',t,2.9,9,{z:112});tagLine(V(.0,-.3,1.35),'남은 거리 1m',800,1560,pr(t,.4,.35),56);
  const kk=pr(t,1.3,.25);if(kk>0){g.globalAlpha=kk;rr(80,510,920,300,34,'#0b2524','#ffd23c',6);tx('마지막 1m',125,572,48,'#fff',{a:'left',f:'Do Hyeon'});tx('0.04초',885,572,52,'#ff7a59',{});rr(125,604,Math.max(18,165*eo(pr(t,1.5,.3))),40,14,'#ff5a36');if(t>2.9){tx('사람의 반응',125,700,48,'#fff',{a:'left',f:'Do Hyeon'});tx('0.2초',897,700,52,'#ffd23c',{});rr(125,732,Math.max(18,830*pr(t,3.0,.7)),40,14,'#ffd23c')}g.globalAlpha=1}}},
t=>{const hit=4.0,y0=14.2,fall=pr(t,3.3,hit-3.3),y=y0-ei(fall)*1.7+(t>hit?Math.exp(-(t-hit)*7)*Math.sin(t*70)*.05:0),sn=t<1.55?ON:t<3.3?[0,0,0,1,0]:CUT;put(y,sn,t*1.4);const b=eo(pr(t,hit-.12,.12));br.forEach((a,i)=>a.position.x=(i?1:-1)*(1.08+.07*b));brM.color.set(b>.5?'#ff3d1f':'#8ea5a1');brM.emissive.set(b>.5?'#ff2a00':'#000');brM.emissiveIntensity=.55;
 dg.position.set(0,t>3.35&&t<hit?.14:0,.12);const hp=t>hit+.55;dg.pose({t,face:hp?'happy':t>1.55?'shock':'ok',ly:t<hit?1:0,ex:hp,hands:hp||t>1.55&&t<2.2||t>3.3&&t<hit?up:undefined});
 if(t>hit&&t<hit+.8)spk.forEach((a,i)=>{const s=i%2?1:-1,k=(t-hit)/.8;a.visible=true;a.position.set(s*(1.2+k*(.15+i%5*.13)*-1.2),y+2.2+k*(1.6+i%7*.25)-k*k*1.8,.15+k*(.5+i%4*.3));a.scale.setScalar(1.5*(1-k));a.rotation.set(i,t*9,i)});
 const z=pr(t,2.9,.5),cy=y0-ei(fall)*1.4;look(V(L(-2.4,-1.5,eo(z)),L(y0+5.2,cy+3.9,eo(z)),L(12.6,11.4,eo(z))),V(0,L(y0+3.1,cy+2.5,eo(z)),0),30);light(y0+1);
 post=()=>{sub('근데 걱정 마세요',t,0,1.2,{z:132});sub('줄은 원래 *여러 개*',t,1.2,2.9,{z:128});sub('너무 빨리 떨어지면',t,2.9,3.85,{z:118});sub('브레이크가 *철컥!*',t,3.85,9,{z:140});if(t<2.9)tagLine(V(.34,y+4.2,.0),t>1.7?'하나 끊겨도 버팀':'쇠줄 5개',800,900,pr(t,.7,.35),56);if(t>hit)tagLine(V(1.2,y+2.2,.12),'비상 제동장치',790,740,pr(t,hit+.2,.35),56)}},
t=>{const y=12.5;put(y,CUT,.4+t*.2);br.forEach((a,i)=>a.position.x=(i?1:-1)*1.15);brM.color.set('#ff3d1f');brM.emissive.set('#ff2a00');brM.emissiveIntensity=.55;dg.position.set(0,Math.abs(Math.sin(t*6))*.13,.2);dg.rotation.y=Math.sin(t*3)*.25;dg.pose({t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});look(V(L(-.8,-4,eo(t/2.7)),y+3.4,L(9.5,14.5,eo(t/2.7))),V(0,y+2.1,0),30);light(y);
 post=()=>{sub('살려주는 건 점프 말고',t,0,1.0,{z:112});if(t>=1)at(540,410,pop(pr(t,1,.2)),-.03,()=>{rr(-400,-112,800,224,44,'#ffd23c','#0b2524',16);tx('브레이크!',0,8,176,'#d3340f')})}},
t=>{cab.visible=false;const w=Math.sin(t*5.5)*.2;dg2.position.set(.62,.36,.1);dg2.rotation.set(0,-.25,w);dg2.pose({t,face:'shock',tear:1,hands:[[-.76,.72+w*1.5],[.76,.72-w*1.5]]});look(V(60-1.6,3.7,L(11.8,10.8,t/2.8)),V(60.35,1.85,0),30);sun.position.set(53,12,12);sun.target.position.set(60,0,0);const k=sun.shadow.camera;k.left=k.bottom=-8;k.right=k.top=8;k.updateProjectionMatrix();
 post=()=>{pill('다음 궁금증',540,245);tx('멈춘 에스컬레이터',540,375,118,'#fff',{o:'#0b2524',w:32});tx('왜 *휘청*할까?',540,530,160,'#fff',{o:'#0b2524',w:36});const v=V(59.38,.32,.99).project(cam);tx('고장',(v.x+1)*540,(1-v.y)*960,62,'#13211f')}}];
function render(i,t){spring.scale.y=1;spring.position.y=0;lnA.visible=lnB.visible=ruler.visible=false;curls.forEach(a=>{sc.remove(a);a.geometry.dispose()});curls=[];cab.visible=true;phone.visible=cup.visible=false;aD.visible=aU.visible=false;spk.forEach(a=>a.visible=false);dg.rotation.set(0,0,0);brM.color.set('#8ea5a1');brM.emissive.set('#000');br.forEach((a,j)=>a.position.x=(j?1:-1)*1.08);ropes.forEach(a=>a.visible=false);
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.profile3=()=>{aD.visible=aU.visible=lnA.visible=lnB.visible=ruler.visible=phone.visible=cup.visible=false;spk.forEach(a=>a.visible=false);cab.visible=esc.visible=bld.visible=false;ropes.forEach(a=>a.visible=false);curls.forEach(a=>sc.remove(a));const p=seal();sc.add(p);p.position.set(0,0,0);p.rotation.y=.12;p.pose({t:.3});cam.aspect=1;look(V(0,1.35,7.4),V(0,1.06,0),21);R.setSize(1080,1080,false);light(1);R.render(sc,cam);const k=document.createElement('canvas');k.width=k.height=1080;k.getContext('2d').drawImage(R.domElement,0,0);return k.toDataURL()};
window.cover3=()=>{render(0,.5);const p=post;R.render(sc,cam);g.drawImage(R.domElement,0,0);tx('추락하는 엘리베이터',540,370,120,'#fff',{o:'#0b2524',w:34});at(540,555,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('점프하면 산다?',0,10,168,'#d3340f')})};
