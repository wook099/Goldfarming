// 별다궁 주인공: 아기 물범 다궁이 (3D). 원점은 바닥 중심, 앞은 +z
import {T,mesh} from './kit3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),F=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.75,sheen:.8,sheenRoughness:.45,sheenColor:new T.Color('#fff'),...o});
export function seal(){const G=new T.Group(),IK=new T.MeshPhysicalMaterial({color:'#1b1416',roughness:.08,clearcoat:1}),WH=new T.MeshBasicMaterial({color:'#fff'}),W=F('#fbfaf6'),W2=F('#ece8df'),YL=new T.MeshPhysicalMaterial({color:'#ffc928',roughness:.3,emissive:'#d89400',emissiveIntensity:.45}),MO=F('#8c2438',{sheen:0}),PK=F('#ff8fa0');
 const S=(p,m,x,y,z,a,b,c,r=[0,0,0])=>{const q=mesh(new T.SphereGeometry(1,40,28),m,p,x,y,z);q.scale.set(a,b,c);q.rotation.set(...r);return q};
 const J=new T.Group();G.add(J);const B=new T.Group();J.add(B);S(B,W,0,.42,0,.6,.44,.52);const tail=new T.Group();B.add(tail);tail.position.set(0,.2,-.45);for(const s of[-1,1])S(tail,W2,s*.14,0,-.16,.12,.05,.2,[0,s*.5,0]);
 const Hd=new T.Group();B.add(Hd);const C=[0,.82,.12],Q=[.68,.6,.58];S(Hd,W,...C,...Q);
 const on=(x,y,sink=0)=>{const u=(x-C[0])/Q[0],v=(y-C[1])/Q[1],w=Math.sqrt(Math.max(0,1-u*u-v*v)),n=V(u/Q[0],v/Q[1],w/Q[2]).normalize(),q=new T.Group();q.position.set(x,y,C[2]+w*Q[2]).addScaledVector(n,-sink);q.quaternion.setFromUnitVectors(V(0,0,1),n);Hd.add(q);return q};
 const r=.13,E=[],A=[],BR=[];for(const s of[-1,1]){const q=on(s*.29,.86),e=new T.Group();q.add(e);S(e,IK,0,0,0,r,r*1.14,r*.42);S(e,WH,-r*.3,r*.42,r*.36,r*.31,r*.33,r*.12);S(e,WH,r*.36,-r*.4,r*.33,r*.15,r*.15,r*.08);E.push(e);const a=mesh(new T.TorusGeometry(.1,.023,10,24,Math.PI),IK,q,0,-.03,.02);A.push(a);const c=on(s*.465,.67);S(c,F('#ff8fa0',{transparent:true,opacity:.8}),0,0,0,.095,.055,.014);const b=on(s*.25,1.13);S(b,F('#c9c1b3'),0,0,0,.06,.034,.02);b.userData.y=b.position.y;BR.push(b)}
 for(const s of[-1,1])S(on(s*.085,.665),W,0,0,0,.125,.095,.07);S(on(0,.735),IK,0,0,.05,.064,.045,.036);
 for(const s of[-1,1])for(const d of[0,1]){const w=mesh(new T.CylinderGeometry(.0065,.0065,.22,6),F('#b3ab9e'),Hd,s*.27,.655-d*.05,.68);w.rotation.z=Math.PI/2+s*(.1-d*.25)}
 const O=on(0,.545);const op=S(O,MO,0,0,.01,.085,.1,.035);const sm=new T.Group();O.add(sm);S(sm,MO,0,.0,.01,.115,.08,.035);S(sm,PK,0,-.035,.03,.07,.035,.02);
 const cp=new T.Group();Hd.add(cp);cp.position.set(.18,1.37,.08);cp.rotation.z=-.25;S(cp,F('#ff6b4a'),0,0,0,.28,.17,.28);S(cp,F('#e24e30'),0,-.05,.17,.26,.035,.2);S(cp,YL,0,.17,0,.05,.05,.05);
 const FL=[-1,1].map(s=>{const p=new T.Group();B.add(p);p.position.set(s*.46,.5,.2);S(p,W2,s*.2,0,.03,.29,.12,.085);return p});
 const mk=new T.Group();G.add(mk);const cv=new T.CatmullRomCurve3([[-.12,.36],[-.09,.47],[.02,.52],[.13,.45],[.11,.33],[.02,.25],[0,.15]].map(a=>V(a[0],a[1],0))),QM=mesh(new T.TubeGeometry(cv,40,.047,12),YL,mk);for(const[x,y]of[[-.12,.36],[0,.15]])S(QM,YL,x,y,0,.047,.047,.047);const X=mesh(new T.CapsuleGeometry(.055,.27,6,14),YL,mk,0,.33,0);S(mk,YL,0,.03,0,.058,.058,.058);
 // 눈물 방울 (놀람)
 const TR=[0,1,2,3].map(()=>S(G,new T.MeshPhysicalMaterial({color:'#5fc4ff',roughness:.05,emissive:'#2f9be0',emissiveIntensity:.4}),0,0,0,.045,.06,.045));
 G.pose=(o={})=>{const f=o.face||'ok',t=o.t||0,sh=f=='shock',ha=f=='happy',bl=f=='ok'&&(t%2.1)>1.98;E.forEach((e,i)=>{e.visible=!ha&&!bl;const k=sh?1.2:1;e.scale.set(k,k,1);e.position.set((o.lx||0)*.035+(sh?Math.sin(t*55)*.005:0),(o.ly||0)*.035,0)});A.forEach(a=>a.visible=ha||bl);BR.forEach((b,i)=>{b.position.y=b.userData.y+(sh?.05:0);b.children[0].rotation.z=(i?-1:1)*(sh?.5:0)});
  op.visible=sh;op.scale.set(.085,.1*(1+Math.sin(t*30)*.12),.035);sm.visible=ha;const h=o.hands||[[-.72,.3],[.72,.3]];FL.forEach((p,i)=>{const s=i?1:-1,hy=h[i][1];const q=Math.max(-.75,Math.min(.8,(hy-.62)*2.1));p.position.x=s*(.46+Math.max(0,q)*.2);p.rotation.z=s*(q+(o.kick?Math.sin(t*26+i)*.22:0))});
  const w=Math.sin(t*4.2);B.scale.set((o.sx||1)*(1-w*.008),(o.sy||1)*(1+w*.012),(o.sx||1)*(1-w*.008));Hd.rotation.z=o.kick?Math.sin(t*13)*.05:Math.sin(t*1.9)*.035;tail.rotation.x=.15+Math.sin(t*(o.kick?20:5))*.3;
  mk.position.set(.02,1.66+Math.sin(t*5)*.025,.05);mk.scale.setScalar(.8);mk.rotation.set(0,Math.sin(t*2.2)*.3,-.1+Math.sin(t*3)*.08);QM.visible=!o.ex;X.visible=!!o.ex;
  TR.forEach((d,i)=>{const k=(t*1.7+i*.25)%1,s=i%2?1:-1;d.visible=sh&&!!o.tear;d.position.set(s*(.5+k*.3),.98+k*.75,.42-k*.15);d.scale.set(.045*(1-k*.6),.065*(1-k*.6),.045*(1-k*.6))})};
 G.pose();return G}
