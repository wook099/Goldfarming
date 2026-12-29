// 4편: 녹음한 내 목소리, 왜 이상할까?
// 자료: 도쿄대 생산기술연구소 요네무라(2023), 워싱턴대 의대 Hullar(Scientific American), 미시간주립대 Hartmann(WHYY 2017),
//       Orepic 외 2023(뼈로 들려주면 내 목소리를 더 잘 가려냄), Reinfeldt 외 2010(내 목소리는 공기+뼈, 소리마다 비중이 다름)
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),grn=M('#2f8f86'),blu=M('#5d79d6'),crm=M('#f3ead8'),wht=M('#fff'),blk=M('#182826');
const AIR='#6fdcf0',BONE='#ffd23c';
const stage=(x,r=3.2)=>{const G=new T.Group();sc.add(G);G.position.x=x;cyl(G,r,.3,M('#2b8f86'),0,-.17,-.2);cyl(G,r*.88,.04,yel,0,-.01,-.2);cyl(G,r*.84,.05,M('#ffe7a8'),0,0,-.2);return G};
// ---- 무대 1: 커다란 녹음기 전화
const S1=stage(0,3.3),ph=new T.Group();S1.add(ph);ph.position.set(.75,2.25,-1.1);ph.rotation.set(-.06,-.22,.05);
box(ph,2.5,4.3,.34,M('#22343a'),0,0,0,.16);box(ph,2.2,3.85,.05,M('#0f4f4c',{emissive:'#0b3f3d',emissiveIntensity:.6}),0,0,.17,.02);box(ph,.6,.09,.04,blk,0,1.75,.2,.02);
const bars=[];for(let i=0;i<9;i++)bars.push(box(ph,.13,1,.08,M(i%2?AIR:'#ff7a59',{emissive:i%2?'#2a9db0':'#ff4a20',emissiveIntensity:.5}),-.88+i*.22,.45,.24,.03));
const rec=ball(ph,.26,M('#ff4326',{emissive:'#ff2a10',emissiveIntensity:.9}),0,-1.3,.2,[1,1,.35]),play=mesh(new T.CylinderGeometry(.3,.3,.12,3),M('#ffd23c',{emissive:'#ffb400',emissiveIntensity:.5}),ph,0,-1.3,.24);play.rotation.set(PI/2,PI/2,0);const kn=cyl(ph,.44,.05,wht,0,-1.3,.2);kn.rotation.x=PI/2;
// ---- 무대 2: 머리 단면 모형 (앞에서 반으로 자른 장난감)
const S2=stage(40,2.7),hd=new T.Group();S2.add(hd);
const shp=pts=>{const s=new T.Shape();s.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)s.bezierCurveTo(...pts[i]);return s},ext=(s,d,m,z,b=.05)=>mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:28}),m,hd,0,0,z);
const skin=M('#f7a988'),skB=M('#fff0d2',{emissive:'#ffb400',emissiveIntensity:0});
ext(shp([[-.85,-.05],[-.85,.5,-.85,.9,-.85,1.3],[-1.35,1.6,-1.72,2.4,-1.72,3.5],[-1.72,4.8,-.95,5.45,0,5.45],[.95,5.45,1.72,4.8,1.72,3.5],[1.72,2.4,1.35,1.6,.85,1.3],[.85,.9,.85,.5,.85,-.05]]),1.9,skin,-1.95);
ext(shp([[-1.78,3.75],[-1.85,5.0,-1.0,5.72,0,5.72],[1.0,5.72,1.85,5.0,1.78,3.75],[1.6,4.4,1.2,4.6,0,4.6],[-1.2,4.6,-1.6,4.4,-1.78,3.75]]),1.75,M('#2d4a86'),-2.05);
ext(shp([[-.62,1.5],[-1.15,1.75,-1.5,2.5,-1.5,3.5],[-1.5,4.65,-.85,5.22,0,5.22],[.85,5.22,1.5,4.65,1.5,3.5],[1.5,2.5,1.15,1.75,.62,1.5],[.3,1.42,-.3,1.42,-.62,1.5]]),.08,skB,-.03,.03);
ext(shp([[-1.2,3.62],[-1.25,4.5,-.75,4.94,0,4.94],[.75,4.94,1.25,4.5,1.2,3.62],[.7,3.42,-.7,3.42,-1.2,3.62]]),.03,M('#a83c56'),.06,.01);
{const br=M('#ff9fb0',{roughness:.45});for(const s of[-1,1])for(const[x,y,r]of[[.3,4.55,.3],[.3,4.1,.32],[.32,3.75,.25],[.75,4.45,.27],[.82,4.02,.29],[.74,3.72,.21]])ball(hd,r,br,s*x,y,.1,[1.05,.95,.55])}
ext(shp([[-.62,2.35],[-.62,2.85,.62,2.85,.62,2.35],[.62,1.9,-.62,1.9,-.62,2.35]]),.03,M('#8c2438'),.06,.01);ball(hd,.42,M('#ff7f8e'),0,2.2,.1,[1,.5,.5]);
box(hd,.36,2.15,.06,M('#8c2438'),0,1.05,.02,.02);const vf=[-1,1].map(s=>{const a=box(hd,.2,.17,.16,M('#ffd23c',{emissive:'#ffb400',emissiveIntensity:.5}),s*.12,.95,.12,.05);return a});
ext(shp([[-.03,-.05],[-.03,1,-.03,4,-.03,5.45],[-.95,5.45,-1.72,4.8,-1.72,3.5],[-1.72,2.4,-1.35,1.6,-.85,1.3],[-.85,.9,-.85,.5,-.85,-.05],[-.5,-.05,-.3,-.05,-.03,-.05]]),.5,skin,.0,.06);
ext(shp([[-.01,5.72],[-.01,5.2,-.01,4.9,-.01,4.55],[-.7,4.75,-1.35,4.45,-1.62,3.75],[-1.7,3.6,-1.8,3.6,-1.8,3.75],[-1.85,5.0,-1.0,5.72,-.01,5.72]]),.62,M('#2d4a86'),.0,.06);
{const e=M('#1b1416',{roughness:.1});ball(hd,.17,e,-.78,3.2,.55,[1,1.2,.5]);ball(hd,.055,M('#fff',{emissive:'#fff',emissiveIntensity:.6}),-.83,3.29,.63);box(hd,.42,.09,.08,M('#2d4a86'),-.78,3.68,.57,.04).rotation.z=.12;ball(hd,.2,M('#ff8d86'),-1.05,2.72,.52,[1,.6,.3]);const mo=new T.Shape();mo.moveTo(-.04,2.72);mo.lineTo(-.55,2.72);mo.bezierCurveTo(-.55,2.0,-.2,2.0,-.04,2.0);mesh(new T.ExtrudeGeometry(mo,{depth:.03,bevelEnabled:false}),M('#8c2438'),hd,0,0,.56);const ns=ball(hd,.16,skin,-.17,3.0,.56,[.8,1,.9])}
const EY=3.12,co=[];for(const s of[-1,1]){const ear=new T.Group();hd.add(ear);ear.position.set(s*1.78,EY,-.2);const o=mesh(new T.TorusGeometry(.36,.13,14,30),skin,ear,s*.2,.08,0);o.scale.set(.75,1.2,1);o.rotation.y=s*.35;ball(ear,.3,M('#e88e6e'),s*.16,.06,-.06,[.7,1.15,.4]);
 const cn=cyl(hd,.13,.78,M('#7a3040'),s*1.5,EY,.05);cn.rotation.z=PI/2;const dr=cyl(hd,.17,.05,yel,s*1.1,EY,.1);dr.rotation.z=PI/2;
 const p=[];for(let q=0;q<=44;q++){const f=q/44,a=f*PI*5,r=L(.3,.04,f);p.push(V(-Math.cos(a)*r*-s,Math.sin(a)*r,f*.16))}const m=M('#7a5cd6',{emissive:'#7a5cd6',emissiveIntensity:0,roughness:.3}),c1=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),110,.062,10),m,hd,s*.76,EY,.16);co.push(c1)}
const airC=new T.CatmullRomCurve3([V(40,2.35,.4),V(40.5,2.1,1.4),V(41.5,2.2,1.6),V(42.35,2.6,1.1),V(42.4,EY,.45),V(41.9,EY,.18),V(41.15,EY,.2)]);
const bnC=[1,-1].map(s=>new T.CatmullRomCurve3([V(40+s*.15,.95,.25),V(40+s*.75,1.85,.22),V(40+s*1.12,2.45,.22),V(40+s*1.02,2.9,.26),V(40+s*.78,EY,.36)]));
// ---- 무대 3: 소리 블록 두 줄
const S3=stage(80,3.3);for(const s of[-1,1])cyl(S3,.95,.2,wht,s*1.22,.12,0);
function bone(p,x,y,z,k=1){const G=new T.Group(),m=M('#fff6e2',{roughness:.4});p.add(G);G.position.set(x,y,z);G.scale.setScalar(k);const c=cyl(G,.15,.8,m,0,0,0);c.rotation.z=PI/2;for(const a of[-1,1])for(const b of[-1,1])ball(G,.21,m,a*.45,b*.15,0);return G}
const blk3=(col,h,bn)=>{const G=new T.Group();S3.add(G);box(G,1.5,h,1.3,M(col,{roughness:.4}),0,h/2,0,.1);if(bn)bone(G,0,h*.72,.7,.8);return G};
const aL=blk3(AIR,1.0),bL=blk3(BONE,1.35,1),aR=blk3(AIR,1.0),bR=blk3(BONE,1.35,1);
// ---- 무대 4: 친구와 잔디밭 / 무대 5: 혼자
const S4=new T.Group();sc.add(S4);S4.position.x=120;cyl(S4,3.3,.5,M('#7a4e36'),0,-.32,0);cyl(S4,3.35,.16,M('#58a869'),0,-.06,0);
for(const[x,z,k]of[[-2.1,-1.7,1],[2.2,-1.6,1.25],[.3,-2.4,.9]]){cyl(S4,.13*k,.9*k,M('#b9774a'),x,.4*k,z);for(let q=0;q<4;q++)ball(S4,(.62-q*.09)*k,M(q%2?'#3f9c62':'#4bb074'),x+Math.sin(q*2)*.12,(1.05+q*.36)*k,z)}
for(let q=0;q<9;q++){const a=q*.7+.3,r=2.55+(q%2)*.35,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<-1)continue;cyl(S4,.018,.24,grn,x,.12,z);ball(S4,.07,q%2?org:yel,x,.27,z)}
const S5=stage(160,2.7),bigB=bone(S5,0,.42,0,2.1);
// ---- 다음 편: 높은 건물과 동전
const S6=stage(200,3.2);{const w=M('#ffc793'),w2=M('#e99c6a');box(S6,2.2,9,1.8,w,-1.7,4.5,-2.1,.08);for(let y=0;y<9;y++)for(let x=0;x<3;x++)box(S6,.42,.55,.1,M((x+y)%3?'#bfe9f2':'#fff2c4',{emissive:(x+y)%3?'#4f9fb0':'#ffcf6b',emissiveIntensity:.4}),-2.35+x*.65,.7+y*.95,-1.17,.03);box(S6,2.4,.16,2,w2,-1.7,9.05,-2.1,.05)}
const coin=new T.Group();S6.add(coin);{const m=M('#ffc51f',{metalness:.55,roughness:.3}),a=cyl(coin,.62,.14,m,0,0,0);a.rotation.x=PI/2;const b=mesh(new T.TorusGeometry(.58,.07,12,40),M('#f0a90f',{metalness:.5,roughness:.3}),coin);for(const s of[-1,1]){const e=new T.Shape();for(let j=0;j<10;j++){const q=j*PI/5+PI/2,r=j%2?.14:.33;j?e.lineTo(Math.cos(q)*r,Math.sin(q)*r):e.moveTo(Math.cos(q)*r,Math.sin(q)*r)}mesh(new T.ExtrudeGeometry(e,{depth:.05,bevelEnabled:false}),M('#fff0b0',{metalness:.3}),coin,0,0,s>0?.06:-.11)}}
// ---- 소리 구슬과 소리 물결
const bead=(col,n)=>{const m=M(col,{emissive:col,emissiveIntensity:.7,roughness:.3});return[...Array(n)].map(()=>{const a=mesh(new T.SphereGeometry(.1,18,12),m,sc);a.castShadow=false;return a})},bA=bead(AIR,26),bB=bead(BONE,26);
const run=(bs,o,c,t,sp,k0,k1,s=1)=>{for(let i=0;i<13;i++){const a=bs[o+i],u=(i/13+t*sp)%1;a.visible=u>=k0&&u<=k1;if(!a.visible)continue;a.position.copy(c.getPointAt(u));a.scale.setScalar(s*(1+.35*Math.sin(u*40-t*12))*Math.min(1,u*8+.2,(1-u)*8+.2))}};
const ring=(col,r)=>{const m=new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.7,transparent:true});return[0,1,2,3].map(()=>{const mm=m.clone(),a=new T.Mesh(new T.TorusGeometry(1,r,10,44),mm);sc.add(a);return a})},rA=ring(AIR,.055),rB=ring(BONE,.1);
const wave=(rs,p,d,t,len,s0,s1,on=1)=>rs.forEach((a,i)=>{const u=(t*.9+i/4)%1;a.visible=on>0;a.position.copy(p).addScaledVector(d,u*len);a.quaternion.setFromUnitVectors(V(0,0,1),d.clone().normalize());a.scale.setScalar(L(s0,s1,u));a.material.opacity=on*Math.min(1,u*6)*(1-u)});
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.4+k),y+Math.sin(q)*(.3+k*.8),z);a.scale.setScalar(1.5*(1-k)+.01);a.rotation.set(i,k*6,0)});
// ---- 다궁이 둘
const dg=seal(),dg2=seal();sc.add(dg,dg2);
const put=(d,x,y,z,yaw,s,o)=>{d.visible=true;d.scale.setScalar(s);d.position.set(x,y,z);d.rotation.set(0,yaw,o.tilt||0);d.pose(o)};
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y=0,s=7)=>{sun.position.set(x-5,y+12,9);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]];
const eq=(t,a)=>bars.forEach((b,i)=>b.scale.y=.14+a*Math.abs(Math.sin(t*7+i*.9)*Math.cos(t*3.1+i*.5)));
const word=(s,p,z,col='#13211f',o)=>{const v=p.clone().project(cam);tx(s,(v.x+1)*540,(1-v.y)*960,z,col,o||{f:'Do Hyeon'})};
const D=[2.8,4.6,5.0,6.0,5.6,4.4,4.2,3.0,2.8];let post;
const shots=[
// 0 질문
t=>{S1.visible=true;eq(t,1.5);play.visible=true;rec.visible=false;put(dg,-.75,0,1.35,.2+Math.sin(t*2.6)*.18,1,{t,face:'shock',tear:1,hands:[[-.72,.95+Math.sin(t*9)*.1],[.72,.95-Math.sin(t*9)*.1]]});wave(rA,V(.6,2.6,-.6),V(-.35,.1,1),t,2.2,.5,1.5);
 look(V(-1.7,3.6,L(14.4,13.2,t/2.8)),V(0,2.35,0));light(0,1);post=()=>{tx('녹음한 내 목소리',540,330,132,'#fff',{o:'#0b2524',w:32});at(540,490,1+Math.sin(t*9)*.012,-.02,()=>tx('왜 *이상할까?*',0,0,170,'#fff',{o:'#0b2524',w:38}))}},
// 1 녹음하고 다시 듣기
t=>{S1.visible=true;const b=t>1.75,c=t>2.9;rec.visible=!b;play.visible=b;rec.scale.setScalar(1+Math.sin(t*10)*.08);rec.scale.z=.35;eq(t,b?.95:1.7);put(dg,-1.0,0,1.5,b?(c?Math.sin((t-2.9)*4)*.35:.15):.85,1,{t,face:!b?'happy':c?'shock':'ok',ex:0,tear:c,lx:b&&!c?.8:0,hands:c?flap(t,.14):!b?[[-.7,.75],[.7,.9]]:calm});
 if(!b)wave(rB,V(-.55,.75,1.75),V(.62,.6,-.75),t,2.0,.2,.75);else wave(rA,V(.5,2.6,-.6),V(-.5,-.15,1),t,2.0,.3,1.1);
 look(V(L(-3.2,-1.2,eo(t/4.6)),3.9,14.2),V(-.05,2.3,0));light(0,1);
 post=()=>{sub('내 목소리를 *녹음해서*',t,0,1.75,{z:120});sub('다시 들어 보면?',t,1.75,2.9,{z:132});sub('이거 *나 맞아?*',t,2.9,9,{z:150});if(!b)tagLine(V(-.1,1.2,1.2),'말할 때',760,1500,pr(t,.4,.35),56,BONE);else tagLine(V(.2,2.45,.1),'녹음한 소리',300,900,pr(t,2.0,.35),56,AIR)}},
// 2 공기 길
t=>{S2.visible=true;const p=pr(t,1.3,2.5),u=L(.06,.62,p*p*(3-2*p)),q=airC.getPointAt(u);const got=t>3.75;put(dg,q.x+.05,q.y-.1+Math.abs(Math.sin(t*7))*.08,q.z+.55,L(.1,-.25,p),.5,{t,face:got?'happy':'ok',kick:!got&&p>0,hands:[[-.76,.85],[.76,.85]],lx:.6});dg.visible=t>1.15;run(bA,0,airC,t,.35,0,t<1.2?.02+t*.2:1);
 vf.forEach((a,i)=>a.position.x=(i?1:-1)*(.12+.03*Math.sin(t*60)));co.forEach(c=>{c.material.emissiveIntensity=got?.5+.5*Math.sin(t*14):0});
 look(V(40+L(-.6,1.6,eo(t/5)),4.0,L(20.5,19.5,eo(pr(t,1,3)))),V(L(40.1,40.55,eo(pr(t,1,3))),3.35,0));light(40,2);
 post=()=>{pill('이유 1',540,250,BONE,'#13211f',54);sub('내 목소리는 *두 길*로 와요',t,0,1.6,{z:110});sub('하나, *공기* 길',t,1.6,3.3,{z:136});sub('입에서 나와 *귓구멍*으로',t,3.3,9,{z:114});if(t<1.5)tagLine(V(40.15,.95,.25),'성대',760,1590,pr(t,.3,.3),54);if(t>3.7)tagLine(V(40.78,EY,.4),'달팽이관',800,1540,pr(t,3.75,.35),56,'#b9a4ff')}},
// 3 뼈 길
t=>{S2.visible=true;const on=pr(t,.6,.9),k=on*(.5+.5*Math.sin(t*16));hd.position.x=Math.sin(t*52)*.012*on;skB.emissiveIntensity=.1*on+.16*k;run(bB,0,bnC[0],t,.55,0,on,1.25);run(bB,13,bnC[1],t,.55,0,on,1.25);vf.forEach((a,i)=>a.position.x=(i?1:-1)*(.12+.03*Math.sin(t*60)));
 co.forEach(c=>c.material.emissiveIntensity=t>1.6?.5+.5*Math.sin(t*14):0);put(dg,40+hd.position.x*3,5.68+Math.abs(Math.sin(t*16))*.03*on,-1.0,Math.sin(t*1.7)*.2,.62,{t,face:t>1&&t<3.4?'shock':'happy',ly:-1,hands:t>1?flap(t,.1):calm});
 const z=eo(pr(t,.2,2.2));look(V(40+L(1.6,.5,t/6),L(4.6,4.8,z),L(22.5,21.3,z)),V(40.15,L(4.2,4.3,z),0));light(40,2);
 post=()=>{pill('이유 1',540,250,BONE,'#13211f',54);sub('또 하나, *뼈* 길',t,0,1.7,{z:138});sub('머리뼈가 떨려 *바로* 속귀로',t,1.7,3.6,{z:106});sub('*낮은 울림*을 보태줘요',t,3.6,9,{z:124});tagLine(V(41.3,2.6,.1),'머리뼈',880,1290,pr(t,.9,.35),56);if(t>1.8)tagLine(V(40.78,EY,.4),'달팽이관',860,1530,pr(t,1.9,.35),56,'#b9a4ff')}},
// 4 블록 비교
t=>{S3.visible=true;const J=2.3,u=pr(t,J,.4),f=pr(t,J+.12,.28),yR=.22+1.35*(1-ei(f)),b=t>J+.4?Math.exp(-(t-J-.4)*6)*Math.sin((t-J-.4)*26)*.1:0;const k1=pop(pr(t,.1,.3)),k2=pop(pr(t,.5,.3));
 aL.visible=bL.visible=aR.visible=true;aL.position.set(-1.22,1.57,0);bL.position.set(-1.22,.22,0);bL.scale.setScalar(Math.max(.01,k2));aL.scale.setScalar(Math.max(.01,k1));aR.scale.setScalar(Math.max(.01,k1));aR.position.set(1.22,yR,0);bR.visible=u<1;bR.scale.setScalar(Math.max(.01,k2*(1-u)));bR.position.set(1.22+ei(u)*2.2,.22+u*.4,ei(u)*1.2);
 put(dg,78.78,2.57*k1,0,.12+Math.sin(t*2)*.12,.7,{t,face:'happy',hands:calm});put(dg2,81.22,(yR+1.0)*k1+b,0,-.12,.7,{t:t+.8,face:t>J?'shock':'ok',tear:t>J+.3,hands:t>J?flap(t,.13):calm});
 look(V(80+L(-.9,.6,t/5.6),3.6,17),V(80,2.0,0));light(80,1);burst(81.22,.8,1,pr(t,J,.5));
 post=()=>{pill('이유 2',540,250,'#ff7a59','#fff',54);sub('평소엔 *둘을 합쳐* 들어요',t,0,2.2,{z:112});sub('녹음엔 *뼈 소리가 없어요*',t,2.2,4.0,{z:112});sub('울림이 빠져 *낯선 거예요*',t,4.0,9,{z:112});
  if(t>.4){word('공기 소리',V(78.78,2.0,.7),58);word('공기 소리',V(81.22,yR+.45,.7),58)}if(t>.85){word('뼈 소리',V(78.78,.62,.7),58);if(t<J)word('뼈 소리',V(81.22,.62,.7),58)}
  const y=1468;at(290,y,pop(pr(t,.9,.25)),0,()=>pill('내가 듣는 나',0,0,'#0b2524','#ffd23c',52));at(790,y,pop(pr(t,1.1,.25)),0,()=>pill('녹음된 나',0,0,'#0b2524',AIR,52));if(t>1.2)tx('블록 크기는 비유예요',540,1552,36,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 5 친구
t=>{S4.visible=true;const n=t>2.1;put(dg,118.85,0,.75,n?.25+Math.sin(t*3)*.15:.75,.95,{t,face:n?'shock':'happy',tear:n&&t>2.5,hands:n?flap(t,.1):[[-.7,.7+Math.sin(t*10)*.1],[.7,.85]]});put(dg2,121.15,Math.abs(Math.sin(t*5))*.06,.55,n?-.3:-.75,.95,{t:t+1,face:'happy',ex:n,hands:n?[[-.7,.95],[.7,.95]]:calm});wave(rA,V(119.45,.8,1.1),V(1,.03,-.08),t,1.35,.16,.55,n?.0:1);
 look(V(120+L(-1.2,.8,t/4.4),3.5,L(14.6,13.9,t/4.4)),V(120,1.85,0));light(120,1);
 post=()=>{pill('반전!',540,250,'#ff7a59','#fff',54);sub('친구에겐 *공기 길*로만 가요',t,0,2.1,{z:106});sub('친구가 늘 듣던 건',t,2.1,3.0,{z:128});sub('*녹음 쪽* 목소리!',t,3.0,9,{z:146});if(!n)tagLine(V(120.05,.8,1.0),'공기 소리',540,1480,pr(t,.4,.35),56,AIR);else tagLine(V(121.2,.3,1.1),'"평소 네 목소린데?"',730,1480,pr(t,2.3,.35),56)}},
// 6 해보기
t=>{S5.visible=true;bigB.visible=false;const c=pr(t,.35,.3),h=L(.4,1.02,eo(c)),v=t>1.7;put(dg,160+(v?Math.sin(t*50)*.008:0),0,.2,Math.sin(t*1.8)*.12,1.25,{t,face:v?'happy':'ok',ex:v&&t>2.3,hands:[[-.7,h],[.7,h]]});if(v)wave(rB,V(160,1.1,-.75),V(0,.0,-.2),t,1,.9,2.1);
 look(V(160,2.7,L(11.6,10.8,t/4.2)),V(160,1.75,0));light(160,1);
 post=()=>{pill('지금 해보기',540,250,BONE,'#13211f',54);sub('손으로 *귀를 막고* 아~',t,0,1.7,{z:112});sub('*웅~* 하고 울리죠?',t,1.7,9,{z:134});tagLine(V(160.45,.7,.8),'뼈로 온 내 목소리',660,1500,pr(t,2.1,.35),58)}},
// 7 답
t=>{S5.visible=true;bigB.visible=true;bigB.rotation.z=Math.sin(t*5)*.05;const y=Math.abs(Math.sin(t*6))*.14;put(dg,160,.78+y,.05,Math.sin(t*3)*.22,1.05,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});burst(160,2,.5,pr(t,.9,.7));look(V(L(160.6,159,eo(t/3)),3.4,L(11.4,12.8,eo(t/3))),V(160,1.95,0));light(160,1);
 post=()=>{sub('이상함의 정체는',t,0,.9,{z:124});if(t>=.9){at(540,400,pop(pr(t,.9,.2)),-.03,()=>{rr(-450,-112,900,224,44,'#ffd23c','#0b2524',16);tx('빠진 뼈 소리!',0,8,160,'#d3340f')});at(540,1520,pop(pr(t,1.5,.22)),0,()=>pill('목소리가 이상한 게 아니에요',0,0,'#0b2524','#ffd23c',54))}}},
// 8 다음 편
t=>{S6.visible=true;coin.position.set(.55+Math.sin(t*2)*.1,2.74+Math.sin(t*3.2)*.09,.1);coin.scale.setScalar(.74);coin.rotation.set(.25,t*3.2,.2);put(dg,200.45,0,.7,-.12+Math.sin(t*2.6)*.12,1,{t,face:'shock',tear:t>.9,ly:1,hands:flap(t,.08)});look(V(199.4,2.6,L(14.4,13.6,t/2.8)),V(200,1.75,0));light(200,2);
 post=()=>{pill('다음 궁금증',540,245);tx('고층에서 떨어진 동전',540,375,112,'#fff',{o:'#0b2524',w:32});tx('*맞으면* 죽을까?',540,530,146,'#fff',{o:'#0b2524',w:36});pill('절대 던지면 안 돼요',540,1535,'#0b2524','#ffd23c',50)}}];
function render(i,t){for(const o of[S1,S2,S3,S4,S5,S6,dg,dg2,bR,...bA,...bB,...rA,...rB,...pts])o.visible=false;hd.position.x=0;skB.emissiveIntensity=0;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,.25);R.render(sc,cam);g.drawImage(R.domElement,0,0);tx('녹음한 내 목소리',540,370,136,'#fff',{o:'#0b2524',w:34});at(540,555,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('왜 이상할까?',0,10,172,'#d3340f')})};
