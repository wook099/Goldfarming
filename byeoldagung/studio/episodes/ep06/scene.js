// 6편: 비행기 창문은 왜 둥글까?
// 자료: 홍콩이공대 항공공학과 가상실험실(구멍 가장자리로 힘이 몰리고 모서리가 뾰족할수록 심하다, 둥근 모서리와 덧댄 테두리가 줄여준다, 비행 1번 = 압력 1번 오르내림),
//       미국 FAA Lessons Learned(네모에 가까운 창 모서리에 예상보다 큰 힘이 몰렸고 오늘날 창은 둥글다), NACA TN 2566(동그란 구멍 옆은 3배),
//       미국 연방규정 14 CFR 25.841(객실 기압 고도 8,000피트 이하)
// 계산: 표준대기 10,000m 26.4kPa, 2,438m(8,000ft) 75.3kPa -> 차이 48.8kPa = 1㎡에 약 5.0톤중 = 약 1,020 lb/ft²
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub,en} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.45,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),wht=M('#f6f8f4',{roughness:.4}),blk=M('#182826');
const AIR='#6fdcf0',HOT='#ff5a36';
const grp=x=>{const G=new T.Group();sc.add(G);G.position.x=x;return G};
const stage=(x,r=3.1,top='#ffe7a8')=>{const G=grp(x);cyl(G,r,.3,M('#2b8f86'),0,-.17,-.2);cyl(G,r*.88,.04,yel,0,-.01,-.2);cyl(G,r*.84,.05,M(top),0,0,-.2);return G};
// 모서리 모양: n이 크면 네모, 2.4쯤이면 둥근 창
const se=(a,b,n,cx=0,cy=0,N=96)=>[...Array(N)].map((_,i)=>{const q=i/N*PI*2,c=Math.cos(q),s=Math.sin(q),k=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n);return new T.Vector2(cx+a*c*k,cy+b*s*k)});
const plate=(w,h,cy,a,b,n,d)=>{const s=new T.Shape();s.moveTo(-w,-h);s.lineTo(w,-h);s.lineTo(w,h);s.lineTo(-w,h);s.lineTo(-w,-h);s.holes.push(new T.Path(se(a,b,n,0,cy)));return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})};
const ringG=(a,b,n,w,cy,d)=>{const s=new T.Shape(se(a+w,b+w,n,0,cy));s.holes.push(new T.Path(se(a,b,n,0,cy)));return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:2})};
const swap=(m,geo)=>{m.geometry.dispose();m.geometry=geo};
const cloud=(p,k)=>{const G=new T.Group(),m=M('#ffffff',{roughness:.9,emissive:'#bfe6ee',emissiveIntensity:.25});p.add(G);for(const[x,y,r]of[[0,0,.5],[.5,-.08,.38],[-.5,-.1,.36],[.16,.24,.36]])ball(G,r*k,m,x*k,y*k,0,[1,.85,.5]);return G};
const skyM=new T.MeshBasicMaterial({color:'#8fdcee'});
// ---- 무대 1: 객실 안쪽 벽과 모양이 바뀌는 창
const S1=grp(0),W1={y:3.0,a:1.3,b:1.6};{box(S1,12,12,.1,skyM,0,3,-3.2,.01).castShadow=false;box(S1,12,.3,5,M('#2b8f86'),0,-.17,1);box(S1,12,.05,5,M('#4aa79c'),0,0,1);box(S1,12,.34,.12,org,0,.55,.1,.03);box(S1,12,.09,.12,yel,0,.82,.1,.02);ball(S1,.55,M('#ffd23c',{emissive:'#ffb400',emissiveIntensity:.8}),1.1,4.1,-2.9,[1,1,.3])}
const wall1=mesh(plate(6,7,W1.y,W1.a,W1.b,14,.35),wht,S1,0,0,-.35),rim1=mesh(ringG(W1.a,W1.b,14,.17,W1.y,.1),M('#a9d9d2'),S1),cl1=[.8,.6,.9].map(k=>cloud(S1,k));
// ---- 무대 2: 동그란 몸통 단면
const S2=stage(40,2.6),F2=new T.Group(),RR=2.12;S2.add(F2);F2.position.set(0,2.42,0);{
 const s=new T.Shape();s.absarc(0,0,RR,0,PI*2);const h=new T.Path();h.absarc(0,0,RR-.2,0,PI*2);s.holes.push(h);mesh(new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false,curveSegments:64}),wht,F2,0,0,-1.5);
 const q=new T.Shape();q.absarc(0,0,RR+.02,0,PI*2);const h2=new T.Path();h2.absarc(0,0,RR-.22,0,PI*2);q.holes.push(h2);mesh(new T.ExtrudeGeometry(q,{depth:.05,bevelEnabled:false,curveSegments:64}),org,F2,0,0,.2);
 const bk=mesh(new T.CircleGeometry(RR-.1,64),M('#ffdcb0',{emissive:'#ffb970',emissiveIntensity:.2}),F2,0,0,-1.45);bk.castShadow=false;
 box(F2,3.55,.13,1.6,M('#2f8f86'),0,-.95,-.65,.02);
 for(const x of[-1.05,1.05]){box(F2,.62,.2,.7,M('#5d79d6'),x,-.68,-.7,.08);box(F2,.62,.95,.2,M('#6f8be6'),x,-.3,-1.1,.09);box(F2,.46,.24,.22,yel,x,.2,-1.08,.08)}
 for(const[x,w,h,c]of[[-.75,.6,.42,'#ff7a59'],[0,.55,.55,'#f2b632'],[.72,.62,.38,'#6fc7b6']]){box(F2,w,h,.5,M(c),x,-1.02-h/2,-.4,.06);box(F2,w*.4,.06,.08,blk,x,-1.0,-.12,.02)}
 for(const s of[-1,1]){const w=box(F2,.26,.62,.62,M('#8fdcee',{emissive:'#6fd0e6',emissiveIntensity:.5}),s*(RR-.13)*Math.cos(.16),(RR-.1)*Math.sin(.16),-.05,.1);w.rotation.z=s*.16}
 for(const s of[-1,1])box(S2,.2,.5,.6,steel,s*.8,.22,-.6,.04)}
const arrow=(p,col,w)=>{const G=new T.Group(),m=M(col,{emissive:col,emissiveIntensity:.35,roughness:.4}),s=box(G,1,1,.14,m,0,0,0,.01),h=mesh(new T.ConeGeometry(1,1,4),m,G);h.rotation.y=PI/4;G.set=l=>{G.visible=l>.03;const hl=Math.min(l*.5,w*1.6);s.scale.set(w,Math.max(.01,l-hl),1);s.position.y=(l-hl)/2;h.scale.set(w*1.3,hl,w*.5);h.position.y=l-hl/2};p.add(G);return G};
const ar=[.62,1.12,1.57,2.02,2.52,-.02+PI,.02].map(q=>{const a=arrow(F2,HOT,.17);a.rotation.z=q-PI/2;a.userData.q=q;return a});
// ---- 무대 3: 철판과 구멍. 힘의 길을 구슬로 보여줌
const S3=stage(80,2.9),P3={a:1.05,b:1.42,cy:.05};const G3=new T.Group();S3.add(G3);G3.position.set(0,2.4,0);
const pan3=mesh(plate(2.2,2.28,P3.cy,P3.a,P3.b,14,.22),M('#a8cfd0',{metalness:.25,roughness:.4}),G3),rim3=mesh(ringG(P3.a,P3.b,3,.1,P3.cy,.08),org,G3,0,0,.2);box(G3,4.3,4.4,.08,skyM,0,0,-2.1,.01).castShadow=false;const cl3=[.5,.4].map(k=>cloud(G3,k));
const PS=[.07,.36,.72,1.12];
const xAt=(p,v,n)=>{let lo=.001,hi=4;for(let i=0;i<34;i++){const u=(lo+hi)/2,r=(u**n+Math.abs(v)**n)**(1/n);(r<=1||u*(1-1/r**2)<p)?lo=u:hi=u}return hi};
const mkLines=n=>{const G=new T.Group();G3.add(G);G.p=[];const m=M('#fff2c4',{emissive:'#ffdf80',emissiveIntensity:.25});for(const s of[-1,1])PS.forEach(p=>{const q=[];for(let i=0;i<=110;i++){const v=-1.6+3.2*i/110;q.push(V(s*Math.min(2.12,xAt(p,v,n)*P3.a*1.03),P3.cy+v*P3.b,.27))}const c=new T.CatmullRomCurve3(q);G.p.push(c);const e=mesh(new T.TubeGeometry(c,160,.022,6),m,G);e.castShadow=false});return G};
const LQ=mkLines(12),LO=mkLines(2.5);
const by=M('#ffc51f',{emissive:'#ffae00',emissiveIntensity:.4}),bh=M(HOT,{emissive:HOT,emissiveIntensity:.7}),NB=11,bg=new T.SphereGeometry(.07,14,10),bd=[...Array(8*NB)].map(()=>mesh(bg,by,G3));
const hotM=()=>new T.MeshBasicMaterial({color:HOT,transparent:true,opacity:.5,depthWrite:false});
const glow=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,y])=>{const G=new T.Group();G3.add(G);G.position.set(x*P3.a*.97,P3.cy+y*P3.b*.97,.24);G.m=[.2,.34].map(r=>{const m=hotM(),q=new T.Mesh(new T.CircleGeometry(r,32),m);q.renderOrder=r>.3?1:2;G.add(q);return m});return G});
// ---- 무대 4: 네모와 둥근 판을 되풀이해서 당기기
const S4=stage(120,3.05),P4=[14,2.5].map((n,i)=>{const G=new T.Group();S4.add(G);G.position.set(i?1.33:-1.33,3.0,-.4);mesh(plate(1.12,1.5,0,.55,.72,n,.18),M(i?'#a9e0cf':'#ffc3a8',{roughness:.4}),G);mesh(ringG(.55,.72,n,.07,0,.05),i?M('#39b4a0'):org,G,0,0,.18);for(const y of[-1.5,1.5])box(G,2.34,.2,.36,steel,0,y,.09,.05);return G});
for(const x of[-1.33,1.33])for(const s of[-1,1])box(S4,.12,1.45,.12,steel,x+s*.85,.72,-.4,.03);
cyl(S4,.62,.4,M('#39a99b'),0,.2,1.0);cyl(S4,.56,.05,yel,0,.4,1.0);
const crk=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,y],k)=>{const G=new T.Group();P4[0].add(G);G.position.set(x*.56,y*.73,.235);G.seg=[];let px=0,py=0;for(let i=0;i<5;i++){const a=.75+(i%2?.55:-.45)+k*.05,l=.13,nx=px+Math.cos(a)*l*x,ny=py+Math.sin(a)*l*y,q=box(G,l*1.15,.075-.011*i,.03,blk,(px+nx)/2,(py+ny)/2,0,.005);q.rotation.z=Math.atan2(ny-py,nx-px);G.seg.push(q);px=nx;py=ny}return G});
// ---- 무대 5: 장난감 비행기
const S5=stage(160,3.0),PL=new T.Group();S5.add(PL);{const a=mesh(new T.CapsuleGeometry(.82,2.5,16,40),wht,PL);a.rotation.z=PI/2;
 const st=mesh(new T.CylinderGeometry(.826,.826,2.5,48,1,true,-.42,.3),org,PL);st.rotation.z=PI/2;st.rotation.order='XYZ';
 const fin=new T.Shape();fin.moveTo(0,0);fin.lineTo(.95,0);fin.lineTo(1.1,.9);fin.lineTo(.65,.9);fin.lineTo(0,0);mesh(new T.ExtrudeGeometry(fin,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),org,PL,.95,.62,-.06);
 for(const s of[-1,1]){const w=box(PL,.8,.1,2.1,steel,.15,-.35,s*1.35,.05);w.rotation.y=s*-.35;const e=mesh(new T.CapsuleGeometry(.2,.4,8,20),yel,PL,-.05,-.62,s*1.25);e.rotation.z=PI/2;const h=box(PL,.4,.07,.9,org,1.75,.25,s*.6,.03);h.rotation.y=s*-.35}
 ball(PL,.6,M('#2a4a55',{roughness:.15}),-1.62,.27,0,[.8,.5,1.08]);cyl(S5,.09,2,steel,0,1,-.3);cyl(S5,.66,.4,M('#39a99b'),-.95,.2,1.3);cyl(S5,.6,.05,yel,-.95,.4,1.3)}
const win5=[...Array(5)].map((_,i)=>{const G=new T.Group();PL.add(G);const q=.2;G.position.set(-1.0+i*.5,Math.sin(q)*.8,Math.cos(q)*.8);G.rotation.x=-q;const gl=new T.Shape(se(.13,.19,2.6));mesh(new T.ExtrudeGeometry(gl,{depth:.04,bevelEnabled:false}),M('#5cc6e2',{emissive:'#3fb2d2',emissiveIntensity:.4,roughness:.15}),G);const r=mesh(ringG(.13,.19,2.6,.05,0,.05),yel,G);return{G,r}});
// ---- 다음 편: 달력
const S6=stage(200,3.0),CA=new T.Group();S6.add(CA);CA.position.set(1.0,0,-.5);{const b=box(CA,2.5,2.7,.18,org,0,1.55,-.12,.06);b.rotation.x=0;box(CA,2.6,.16,1.1,M('#e2582f'),0,.1,-.1,.05)}
const face=(a,z1,z2)=>{const k=document.createElement('canvas');k.width=460;k.height=500;const q=k.getContext('2d');q.fillStyle='#fffaf0';q.fillRect(0,0,460,500);q.fillStyle='#17766f';q.fillRect(0,0,460,120);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';q.font='74px "Do Hyeon"';q.fillText(z1,230,64);q.fillStyle=a;q.font='270px "Black Han Sans"';q.fillText(z2,230,325);const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:x,roughness:.8,side:T.DoubleSide})};
const pg=[0,1].map(i=>{const h=new T.Group();CA.add(h);h.position.set(0,2.75,.02+i*.03);const a=mesh(new T.PlaneGeometry(2.2,2.4),wht,h,0,-1.2,0);return{h,a}});for(let i=0;i<6;i++){const r=mesh(new T.TorusGeometry(.11,.03,8,20),steel,CA,-.9+i*.36,2.8,.02);r.rotation.y=PI/2}
const sun6=ball(S6,1.0,M('#ffd23c',{emissive:'#ffb000',emissiveIntensity:.8}),-1.5,2,-3);
// ---- 공기 알갱이, 반짝이
const am=M('#2fb4d6',{emissive:'#25a8cc',emissiveIntensity:.45,roughness:.3}),am2=M(AIR,{emissive:AIR,emissiveIntensity:.6,roughness:.3}),air=[...Array(60)].map((_,i)=>{const a=mesh(new T.SphereGeometry(.075,14,10),i<48?am:am2,sc);a.castShadow=false;return a});
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k,s=1)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.3+k)*s,y+Math.sin(q)*(.2+k*.8)*s,z);a.scale.setScalar(1.5*(1-k)+.01);a.rotation.set(i,k*6,0)});
const rnd=i=>{const x=Math.sin(i*127.1+3)*43758.5;return x-Math.floor(x)},mod=(a,b)=>((a%b)+b)%b,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const dg=seal();sc.add(dg);
const put=(x,y,z,yaw,s,o)=>{dg.visible=true;dg.scale.setScalar(s);dg.position.set(x,y,z);dg.rotation.set(o.pitch||0,yaw,o.tilt||0);dg.pose(o)};
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y=0,s=7)=>{sun.position.set(x-5,y+12,9);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]],up=[[-.7,1.0],[.7,1.0]];
const setP3=n=>{swap(pan3,plate(2.2,2.28,P3.cy,P3.a,P3.b,n,.22));swap(rim3,ringG(P3.a,P3.b,n,.1,P3.cy,.08))};
const sky3=t=>cl3.forEach((c,i)=>c.position.set(mod(t*.5+i*2.1,4)-2,.9-i*1.5,-1.95));
const flow=(L_,t,hot)=>bd.forEach((b,i)=>{b.visible=true;const u=mod((i%NB)/NB-t*.16,1);b.position.copy(L_.p[Math.floor(i/NB)].getPointAt(u));b.position.z=.3;const dx=Math.abs(b.position.x)/P3.a-1,dy=Math.abs(b.position.y-P3.cy)/P3.b-1,h=hot*Math.exp(-(dx*dx+dy*dy)*22);b.material=h>.35?bh:by;b.scale.setScalar(1+h*.7)});
const D=[2.6,6.6,4.5,4.6,5.2,4.7,2.9];let post;
const shots=[
// 0 질문: 네모와 둥근 모양을 오가는 창
t=>{S1.visible=true;const k=sm((t-.45)/.35)-sm((t-1.25)/.3)+sm((t-1.85)/.3),n=1/L(1/14,1/2.4,k);swap(wall1,plate(6,7,W1.y,W1.a,W1.b,n,.35));swap(rim1,ringG(W1.a,W1.b,n,.17,W1.y,.1));
 cl1.forEach((c,i)=>c.position.set(mod(-t*1.6+i*2.4,7)-3.5,[2.1,3.4,2.7][i],-2.6+i*.2));put(-.05,0,1.35,Math.sin(t*2.4)*.18,1.0,{t,face:t<.5?'ok':'shock',ly:1,hands:flap(t,.1)});
 look(V(L(-.8,.5,t/2.6),3.0,L(15,14,t/2.6)),V(0,2.85,0),32);light(0,2);
 post=()=>{en("Why are airplane windows round?",t,0,9,640);tx('비행기 창문은',540,325,124,'#fff',{o:'#0b2524',w:32});at(540,492,1+Math.sin(t*9)*.012,-.02,()=>tx('왜 *둥글까?*',0,0,172,'#fff',{o:'#0b2524',w:38}))}},
// 1 높은 하늘에서는 안쪽 공기가 벽을 민다
t=>{S2.visible=true;const p=sm((t-2.1)/.6),sw=1+.035*p+.008*p*Math.sin(t*9);F2.scale.set(sw,sw,1);
 air.forEach((a,i)=>{a.visible=true;if(i<48){const q=rnd(i)*6.283+Math.sin(t*.7+i)*.15,r=.35+1.42*Math.abs(((t*(.35+.3*rnd(i+7))+rnd(i+20))%2)-1),x=Math.cos(q)*r,y=Math.max(-.78,Math.sin(q)*r);a.position.set(40+x*sw,2.42+y*sw,-.95+rnd(i+50)*.35);a.scale.setScalar(1)}else{const j=i-48,x=mod(rnd(i)*6+t*.35,6)-3,y=[4.9,4.6,.35,.7,4.3,1.1,.2,3.9,4.75,.9,3.6,1.5][j];a.position.set(40+(Math.hypot(x,y-2.42)<2.5?Math.sign(x||1)*2.62:x),y,.1);a.scale.setScalar(.9)}});
 ar.forEach((a,i)=>{const r=.95+.06*Math.sin(t*9);a.position.set(Math.cos(a.userData.q)*r,Math.sin(a.userData.q)*r,.12);a.set(p*(.72+.07*Math.sin(t*9)))});
 put(40,1.57,-.2,Math.sin(t*1.7)*.15,.66,{t,face:t>4.2?'shock':'ok',lx:Math.sin(t*2),ly:t>2?.6:0,hands:t>4.2?flap(t):calm});
 look(V(40+L(-1.5,1.0,t/6.6),3.6,L(18.8,17.8,t/6.6)),V(40,2.95,0));light(40,2);
 post=()=>{en("Way up high, the air outside is thin",t,0,2.2);en("So the cabin air pushes on the walls",t,2.2,4.2);en("About 5 tonnes per m² (1,000 lb per ft²)!",t,4.2,9);pill('먼저, 하늘 위에선',540,250,'#ffd23c','#13211f',54);sub('*바깥 공기*가 옅어요',t,0,2.2,{z:128});sub('안쪽 공기가 *벽을 밀어요*',t,2.2,4.2,{z:112});sub('가로세로 1m에 *약 5톤!*',t,4.2,9,{z:116});
  if(t>.4&&t<2.15)tagLine(air[52].position,'바깥: 듬성듬성',225,612,pr(t,.4,.3),52,AIR);if(t>.9&&t<2.15)tagLine(V(38.75,2.75,-.4),'안쪽: 빽빽',250,1500,pr(t,.9,.3),52);
  if(t>4.5){at(540,1500,pop(pr(t,4.5,.22)),0,()=>pill('고도 10km, 객실 기압은 2,400m 높이로 계산',0,0,'#0b2524','#ffd23c',44))}}},
// 2 네모 구멍: 모서리에 몰림
t=>{S3.visible=true;if(S3.n!==14){setP3(14);S3.n=14}LQ.visible=t>.5;LO.visible=false;sky3(t);const h=sm((t-1.7)/.5);if(t>.5)flow(LQ,t,h);glow.forEach((q,i)=>{q.visible=h>0;const k=.5+.5*Math.sin(t*10);q.m[0].opacity=h*(.75+.2*k);q.m[1].opacity=h*(.25+.2*k);q.scale.setScalar(.8+.25*k)});
 put(80,.88,-.95,Math.sin(t*2)*.1,.93,{t,face:t>1.9?'shock':'ok',tear:t>1.9,lx:t>1.9?Math.sin(t*5):0,ly:t>1.9?.8:0,hands:calm});
 look(V(80+L(1.3,-.9,t/4.5),3.3,L(18.6,17.4,t/4.5)),V(80,2.95,0));light(80,2);
 post=()=>{en("What if we cut a square window?",t,0,1.9);en("The force piles up at the corners!",t,1.9,9);pill('이유 1',540,250,'#ffd23c','#13211f',54);sub('벽에 *네모 구멍*을 내면?',t,0,1.9,{z:116});sub('힘이 *모서리로* 몰려요!',t,1.9,9,{z:120});if(t<1.9)tagLine(V(81.3,1.2,.3),'벽을 당기는 힘',770,1500,pr(t,.75,.3),54);else tagLine(V(80+P3.a,2.4+P3.cy-P3.b,.3),'힘이 꽉!',800,1500,pr(t,2.1,.3),62,HOT)}},
// 3 둥근 구멍: 부드럽게 돌아감
t=>{S3.visible=true;const k=sm((t-.25)/.6),n=1/L(1/14,1/2.5,k);if(S3.n!==n){setP3(n);S3.n=n}LQ.visible=k<.4;LO.visible=k>=.4;sky3(t+4.5);flow(k<.4?LQ:LO,t+4.5,1-sm(k*2));glow.forEach(q=>{q.visible=k<.5;q.m[0].opacity=.8*(1-k*2);q.m[1].opacity=.3*(1-k*2)});
 put(80,.88,-.95,Math.sin(t*2)*.12,.93,{t,face:t>1.4?'happy':'ok',ly:.6,ex:t>1.5,hands:up});burst(80,2.5,.5,pr(t,.8,.6),1.5);
 look(V(80+L(-.9,1.2,t/4.6),3.3,L(17.4,18.4,t/4.6)),V(80,2.95,0));light(80,2);
 post=()=>{en("And with rounded corners?",t,0,1.5);en("The force flows smoothly around",t,1.5,9);pill('이유 2',540,250,AIR,'#13211f',54);sub('*모서리가* 둥글면?',t,0,1.5,{z:132});sub('힘이 *부드럽게* 돌아가요',t,1.5,9,{z:112});if(t>1.7)tagLine(V(80+P3.a+.18,2.5,.3),'스르륵~',810,1500,pr(t,1.8,.3),62,AIR)}},
// 4 날 때마다 되풀이
t=>{S4.visible=true;const w=.5-.5*Math.cos(t*PI*2/.95);P4.forEach(G=>G.scale.set(1+.03*w,1+.07*w,1));const g0=Math.floor(t/.95)+sm((t%.95)/.45),gr=Math.max(0,g0-2.35)*1.9;crk.forEach((G,k)=>G.seg.forEach((q,i)=>{const u=cl(gr-i-(k%3)*.4);q.visible=u>0;q.scale.x=Math.max(.01,u)}));
 put(120,.42,1.0,(t<2.2?Math.sin(t*3)*.4:-.4),.82,{t,face:t>2.6?'shock':'ok',tear:t>2.6,lx:t>2.2?-1:Math.sin(t*3),ly:1,sy:1+.05*w,hands:t>2.6?flap(t):[[-.7,.5+w*.4],[.7,.5+w*.4]]});
 look(V(120+L(-1.2,.8,t/5.2),3.6,18.6),V(120,2.95,0));light(120,2);
 post=()=>{en("Every flight, the body swells and shrinks",t,0,2.2);en("Square corners crack more easily",t,2.2,9);pill('이유 3',540,250,'#ffd23c','#13211f',54);sub('날 때마다 *부풀었다 줄었다*',t,0,2.2,{z:112});sub('네모는 *금이 가기 쉬워요*',t,2.2,9,{z:112});
  const px=x=>(V(120+x,1.5,-.4).project(cam).x+1)*540;at(px(-1.55),1340,pop(pr(t,.2,.25)),0,()=>pill('네모',0,0,'#ff7a59','#fff',54));at(px(1.55),1340,pop(pr(t,.35,.25)),0,()=>pill('둥근 창',0,0,AIR,'#13211f',54));tx('움직임과 금은 크게 과장했어요',540,1552,42,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 5 답
t=>{S5.visible=true;PL.position.set(-.05,2.86+Math.sin(t*2.4)*.05,-.3);PL.rotation.set(.12+Math.sin(t*1.8)*.04,L(.42,.12,sm(t/2)),Math.sin(t*1.5)*.03);win5.forEach((w,i)=>{const k=pr(t,.35+i*.16,.3);w.r.scale.set(Math.max(.01,pop(k)),Math.max(.01,pop(k)),1);w.G.scale.setScalar(1+.25*Math.sin(cl((t-.35-i*.16)/.45)*PI))});
 put(159.05,.42+Math.abs(Math.sin(t*6))*.12*(t>1.7),1.3,Math.sin(t*3)*.16,.88,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});burst(160,2.9,.8,pr(t,1.7,.7),1.7);
 look(V(160+L(-1.2,.6,t/4.7),3.3,L(17,16.2,t/4.7)),V(160,2.75,0));light(160,2);
 post=()=>{en("So the corners are rounded",t,0,1.7);en("to spread out the force!",t,1.7,9,600);if(t<1.7)pill('그래서!',540,250,'#ffd23c','#13211f',54);sub('모서리를 *둥글게!*',t,0,1.7,{z:138});if(t>=1.7)at(540,405,pop(pr(t,1.7,.2)),-.03,()=>{rr(-440,-112,880,224,44,'#ffd23c','#0b2524',16);tx('힘을 골고루!',0,8,158,'#d3340f')});if(t>2.4)at(540,1548,pop(pr(t,2.4,.22)),0,()=>pill('테두리도 튼튼하게 덧대요',0,0,'#0b2524','#ffd23c',56))}},
// 6 다음 편: 달력
t=>{S6.visible=true;if(!S6.ok){S6.ok=1;pg[1].a.material=face('#13211f','12월','31');pg[0].a.material=face('#e2402a','1월','1')}const u=sm((t-.7)/.7);pg[1].h.rotation.x=-u*2.9;pg[1].h.visible=u<.98;sun6.position.y=L(1.0,2.95,eo(cl((t-.7)/1.6)));CA.rotation.y=-.16;
 put(198.75,Math.abs(Math.sin(t*6))*.1*(t>1.3),.7,.25+Math.sin(t*2.4)*.12,.98,{t,face:t>1.3?'happy':'ok',lx:1,ly:.5,hands:flap(t,.1)});look(V(200+L(-1,.5,t/2.9),3.2,L(17.4,16.6,t/2.9)),V(200,2.7,0));light(200,2);
 post=()=>{en("Next: why does New Year\nfeel like a fresh start?",t,0,9,655);pill('다음 궁금증',540,245);tx('새해만 되면 왜',540,370,120,'#fff',{o:'#0b2524',w:32});tx('*새사람*이 될 것 같을까?',540,520,130,'#fff',{o:'#0b2524',w:34})}}];
function render(i,t){for(const o of[S1,S2,S3,S4,S5,S6,dg,...bd,...glow,...air,...pts])o.visible=false;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,2.3);R.render(sc,cam);g.drawImage(R.domElement,0,0);const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);tx('비행기 창문은',540,365,132,'#fff',{o:'#0b2524',w:34});at(540,545,1,-.03,()=>{rr(-430,-122,860,244,46,'#ffd23c','#0b2524',16);tx('왜 둥글까?',0,10,180,'#d3340f')})};
