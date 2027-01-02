// 8편: 잠들 때 왜 움찔할까? (원인 설명은 모두 가설)
// 자료: Chiaro 외 2016(60~70%가 겪음, 주로 잠들 때, 뇌 겉질 아래에서 시작된다는 분석), Cuellar 외 2015 Sleep Med Clin(문헌 검토), Stefani & Högl 2019(매우 흔한 정상 현상),
//       Fatima, Metse(선샤인코스트대), Sullivan(그리피스대) The Conversation/RNZ(정확한 원인은 모름. 근육이 풀리는 것을 떨어지는 느낌으로 오해한다는 설명. 잠 부족, 스트레스, 카페인),
//       미국 수면재단 Sleep Foundation(원인 모름. 뇌줄기 신경의 오작동 설, 떨어진다는 오해 설), UC 샌디에이고 SQ Online(깨우는 쪽과 재우는 쪽이 겹칠 때), 클리블랜드 클리닉
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub,en} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),wht=M('#fffdf6'),crm=M('#fff3dc'),teal=M('#39a99b'),blu=M('#5d79d6'),wood=M('#b9774a'),blk=M('#182826'),lav=M('#a99be0');
const AIR='#6fdcf0',HOT='#ff7a59';
const grp=x=>{const G=new T.Group();sc.add(G);G.position.x=x;return G};
const stage=(x,r=3.1,top='#ffe7a8',rim=yel)=>{const G=grp(x);cyl(G,r,.3,M('#2b8f86'),0,-.17,-.2);cyl(G,r*.88,.04,rim,0,-.01,-.2);cyl(G,r*.84,.05,M(top),0,0,-.2);return G};
const moon=(p,x,y,z,s)=>{const q=new T.Shape();q.absarc(0,0,.5,.7,2*PI-.7,false);q.absarc(.28,0,.36,2*PI-1.1,1.1,true);const m=mesh(new T.ExtrudeGeometry(q,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),M('#ffe28a',{emissive:'#ffc93c',emissiveIntensity:.7}),p,x,y,z);m.rotation.z=.3;m.scale.setScalar(s);return m};
const star=(p,x,y,z,s=1)=>{const a=mesh(new T.OctahedronGeometry(.08*s),M('#fff6d8',{emissive:'#ffe28a',emissiveIntensity:.9}),p,x,y,z);a.castShadow=false;return a};
// 침대: 원점은 바닥 중심, 이불은 q로 들썩인다
function bed(p,c=blu,fr=wood){const G=new T.Group();p.add(G);box(G,3.0,.5,3.1,fr,0,.3,-.2,.08);box(G,3.1,1.8,.2,fr,0,.95,-1.8,.12);box(G,2.8,.35,2.9,wht,0,.66,-.2,.12);box(G,2.0,.9,.4,M('#cfe8ff'),0,1.2,-1.45,.18);
 const q=new T.Group();G.add(q);box(q,2.9,.62,1.75,c,0,.86,.55,.25);box(q,2.92,.64,.3,crm,0,.87,-.25,.14);for(const[x,z]of[[-.9,.3],[0,.8],[.9,.3],[-.5,1.1],[.55,1.15]])ball(q,.13,yel,x,1.17,z,[1,.2,1]);G.q=q;return G}
// ---- 무대 0: 벽을 잘라낸 밤 침실
const S0=grp(0);{const wl=M('#8f86d6',{roughness:.8}),wl2=M('#a79ee6',{roughness:.8});box(S0,5.0,.28,4.9,M('#2b8f86'),0,-.17,-.3,.06);box(S0,4.9,.08,4.8,M('#e9b98a'),0,0,-.3,.02);for(let i=0;i<7;i++)box(S0,.03,.02,4.8,M('#cf9a6a'),-2.1+i*.7,.045,-.3,.005);
 box(S0,4.9,4.3,.16,wl,0,2.15,-2.7,.03);box(S0,.16,4.3,3.0,wl2,-2.45,2.15,-1.25,.03);box(S0,4.95,.1,.22,yel,0,4.33,-2.7,.02);box(S0,.22,.1,3.05,yel,-2.45,4.33,-1.25,.02);
 box(S0,1.75,1.5,.1,wht,1.15,3.15,-2.6,.05);box(S0,1.55,1.3,.1,M('#1b2f66',{emissive:'#16306e',emissiveIntensity:.5}),1.15,3.15,-2.56,.02);moon(S0,1.3,3.15,-2.5,.75);for(const[x,y,s]of[[.65,3.55,.8],[.75,2.8,.6],[1.75,2.75,.7]])star(S0,x,y,-2.48,s);
 cyl(S0,.42,.9,wood,-1.95,.45,-1.9);cyl(S0,.05,.5,steel,-1.95,1.1,-1.9);cyl(S0,.34,.42,M('#ffe28a',{emissive:'#ffc24a',emissiveIntensity:.8}),-1.95,1.5,-1.9,.2);ball(S0,.95,org,0,.07,2.0,[1.9,.03,.65])}
const b0=bed(S0,blu);b0.position.set(.25,.02,.1);
// ---- 무대 1: 잠든 친구 열 명
const S1=grp(40);cyl(S1,3.5,.3,M('#2b8f86'),0,-.2,-.3);cyl(S1,3.3,.06,M('#4b59a8'),0,-.02,-.3);
const pals=[];[[3,-2.0],[4,-.35],[3,1.45]].forEach(([n,z],r)=>{for(let i=0;i<n;i++){const P=new T.Group();S1.add(P);P.position.set((i-(n-1)/2)*(n==4?1.22:1.45),.02,z);const k=pals.length,me=k==8;const pad=box(P,1.08,.14,1.4,M('#dfe7f5'),0,.07,0,.06),lit=M('#ffd23c',{emissive:'#ffb000',emissiveIntensity:.55}),gl=box(P,1.24,.12,1.6,lit,0,.05,0,.05);
 const q=box(P,1.02,.3,.7,M(['#ff7a59','#39a99b','#5d79d6','#f2b632','#a99be0'][k%5]),0,.27,.38,.13);const H=new T.Group();P.add(H);let c=null,o=null;if(!me){const f=M(['#d99b6a','#f6d7b0','#b9c6cf','#e9c1cf','#c7b199'][k%5],{roughness:.8});H.position.set(0,.5,-.2);ball(H,.34,f,0,0,0,[1.08,1,.95]);for(const s of[-1,1])ball(H,.12,f,s*.25,.27,-.02);ball(H,.1,wht,0,-.07,.3,[1.25,.9,.6]);ball(H,.035,blk,0,-.03,.365);
  c=new T.Group();o=new T.Group();H.add(c,o);for(const s of[-1,1]){const a=mesh(new T.TorusGeometry(.055,.015,8,16,PI),blk,c,s*.15,.05,.3);a.rotation.z=PI;ball(o,.055,blk,s*.15,.07,.3,[1,1.15,.5]);ball(o,.02,wht,s*.15-.015,.095,.33)}}
 pals.push({P,H,q,gl,c,o,me})}});const ORD=[1,5,3,8,0,6,9];
// ---- 무대 2: 뇌 조종실 단면
const S2=stage(80,3.0),BR=new T.Group();S2.add(BR);BR.position.set(0,2.95,-.9);
{const pk=M('#ff9fa8',{roughness:.5}),pk2=M('#ffe3d6',{roughness:.7}),dk=M('#e8747f');const sh=(a,b,w)=>{const s=new T.Shape();for(let i=0;i<=120;i++){const q=i/120*2*PI,r=1+w*Math.abs(Math.sin(q*6.5)),x=Math.cos(q)*a*r,y=Math.sin(q)*b*r;i?s.lineTo(x,y):s.moveTo(x,y)}return s};
 const s=sh(2.2,1.34,.07),h=new T.Path();h.absellipse(0,-.02,1.88,1.06,0,2*PI,true);s.holes.push(h);mesh(new T.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:true,bevelSize:.07,bevelThickness:.08,bevelSegments:4}),pk,BR,0,0,-.5);
 const bk=mesh(new T.CylinderGeometry(1,1,.1,48),pk2,BR,0,0,-.45);bk.rotation.x=PI/2;bk.scale.set(2.05,1,1.2);box(BR,2.9,.12,1.2,dk,0,-.82,.15,.04);cyl(BR,.3,1.5,pk,.95,-1.75,-.1,.38);
 for(let i=0;i<9;i++){const q=i/9*2*PI+.35,c=[];for(let n=0;n<=10;n++){const e=n/10,a=q+(e-.5)*.4,k=1+.03*Math.sin(e*2*PI);c.push(V(Math.cos(a)*2.08*k,Math.sin(a)*1.23*k,.9))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c),30,.035,8),dk,BR)}}
box(BR,1.35,.95,.12,blk,-.82,.1,-.2,.06);const scr=(s,bg,c)=>{const k=document.createElement('canvas');k.width=480;k.height=330;const q=k.getContext('2d'),x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;ready.then(()=>{q.fillStyle=bg;q.fillRect(0,0,480,330);q.textAlign='center';q.textBaseline='middle';q.fillStyle=c;q.font='104px "Black Han Sans"';s.split('\n').forEach((l,i,a)=>q.fillText(l,240,170+(i-(a.length-1)/2)*122));x.needsUpdate=true});const m=mesh(new T.PlaneGeometry(1.22,.83),new T.MeshBasicMaterial({map:x}),BR,-.82,.1,-.13);m.castShadow=false;return m};
const sA=scr('힘이\n빠진다','#123a4a','#7fe6f5'),sB=scr('떨어진다\n?!','#c8341c','#fff3b8');
box(BR,.9,.3,.34,teal,-.82,-.6,.3,.05);for(let i=0;i<4;i++)ball(BR,.055,[org,yel,wht,blu][i],-1.1+i*.19,-.44,.34,[1,.6,1]);
const lamp=ball(BR,.15,M('#ff4326',{emissive:'#ff3010',emissiveIntensity:1}),1.15,.52,.1);
const bm=M('#6fdcf0',{emissive:'#35c6e6',emissiveIntensity:.8}),bd=[...Array(10)].map(()=>{const a=mesh(new T.SphereGeometry(.08,14,10),bm,sc);a.castShadow=false;return a});
box(S2,2.3,.22,1.3,blu,-.55,.12,1.15,.1);box(S2,.9,.3,.5,wht,-.55,.34,.75,.12);
// ---- 무대 3: 상상 풍선과 침대
const S3=stage(120,3.1),b3=bed(S3,org);b3.scale.setScalar(.62);b3.position.set(-.55,.02,.3);
const BB=new T.Group();S3.add(BB);BB.position.set(.72,3.12,-1.0);{const d=mesh(new T.CylinderGeometry(1.22,1.22,.1,48),M('#7cc9f2',{emissive:'#4aa6dd',emissiveIntensity:.25}),BB,0,0,0);d.rotation.x=PI/2;for(let i=0;i<16;i++){const a=i/16*2*PI;ball(BB,.27,wht,Math.cos(a)*1.27,Math.sin(a)*1.2,0,[1,1,.6])}}
ball(S3,.17,wht,.1,1.98,-.5);ball(S3,.11,wht,-.02,1.72,-.3);const cls=[[-.7,0],[.65,.8],[-.5,1.7],[.75,2.4]].map(([x,o])=>{const G=new T.Group();BB.add(G);ball(G,.15,wht,0,0,0,[1.5,.8,.6]);ball(G,.12,wht,.14,.08,0,[1,1,.6]);return{G,x,o}});
// ---- 무대 4: 시소 (깨어 있기 / 잠들기)
const S4=stage(160,3.2);{const c=mesh(new T.ConeGeometry(.62,1.05,4),teal,S4,0,.53,-.2);c.rotation.y=PI/4}
const PL=new T.Group();S4.add(PL);PL.position.set(0,1.12,-.2);box(PL,4.5,.16,.9,org,0,0,0,.06);for(const s of[-1,1])box(PL,.5,.17,.92,yel,s*1.98,.002,0,.04);
const sn=new T.Group();PL.add(sn);sn.position.set(-1.72,.66,0);ball(sn,.46,M('#ffb02e',{emissive:'#ff9500',emissiveIntensity:.55}),0,0,0);for(let i=0;i<10;i++){const a=i/10*2*PI,r=mesh(new T.ConeGeometry(.09,.24,8),yel,sn,Math.cos(a)*.6,Math.sin(a)*.6,0);r.rotation.z=a-PI/2}
const mn=new T.Group();PL.add(mn);mn.position.set(1.72,.68,0);moon(mn,-.05,0,-.06,1.15);star(mn,.28,.3,.05,1.2);star(mn,.42,-.02,.05,.8);
// ---- 무대 5: 침대 옆 탁자 위 세 가지
const S5=stage(200,3.1);box(S5,4.3,.18,1.25,wood,0,.72,1.25,.06);for(const s of[-1,1])box(S5,.16,.7,.9,wood,s*1.85,.35,1.25,.04);cyl(S5,.95,1.2,lav,0,.6,-.6,.9);
const P5=[-1.42,0,1.42].map(x=>{const G=new T.Group();S5.add(G);G.position.set(x,.81,1.3);return G});
{const a=P5[0];cyl(a,.27,.55,wht,0,.28,0,.31);cyl(a,.27,.02,M('#5b3420'),0,.55,0);const h=mesh(new T.TorusGeometry(.15,.045,10,24),wht,a,.34,.29,0);h.scale.set(1,1.1,1);box(a,.5,.12,.5,org,0,.28,0,.03).scale.set(1.24,1,1.24);
 const b=P5[1];for(const[x,y,r]of[[0,.5,.27],[-.27,.43,.2],[.28,.44,.21],[.1,.65,.18]])ball(b,r,M('#6a7486',{roughness:.9}),x,y,0,[1,.9,.8]);for(const[x,y,r]of[[-.03,.2,.5],[.03,.07,-.5]]){const l=box(b,.07,.2,.07,yel,x,y,.08,.01);l.rotation.z=r}
 const d=P5[2];const f=cyl(d,.36,.18,teal,0,.4,0);f.rotation.x=PI/2;const w=cyl(d,.3,.02,wht,0,.4,.1);w.rotation.x=PI/2;box(d,.035,.2,.02,blk,0,.49,.12,.005);const q=box(d,.035,.14,.02,blk,.045,.44,.12,.005);q.rotation.z=-.7;for(const s of[-1,1]){ball(d,.13,org,s*.22,.77,0,[1,.75,.8]);cyl(d,.035,.12,steel,s*.2,.05,0)}}
// ---- 무대 6: 잠드는 길을 달리는 바퀴 침대
const S6=grp(240);box(S6,5.3,.3,2.7,M('#2b8f86'),0,-.17,0,.1);box(S6,5.2,.08,2.1,M('#4b59a8'),0,.01,0,.03);const ds=[...Array(7)].map(()=>box(S6,.4,.02,.1,crm,0,.06,.85,.005));moon(S6,1.95,2.5,-2.6,1.35);const s6=[[2.25,1.55],[-1.2,2.7],[-2.35,2.95],[1.2,1.75],[-2.3,2.0]].map(([x,y],i)=>star(S6,x,y,-2.6,1.1+i%2*.5));
const bp=[0,1].map(()=>{const a=cyl(S6,.34,1.7,yel,0,0,0);a.rotation.x=PI/2;return a});const WB=new T.Group();S6.add(WB);box(WB,2.5,.3,1.5,wood,0,.52,0,.08);box(WB,.16,1.0,1.5,wood,-1.25,.85,0,.07);box(WB,2.3,.22,1.4,wht,.05,.74,0,.1);box(WB,2.3,.36,.62,blu,.05,.86,.52,.14);const wh=[];for(const x of[-.85,.85])for(const z of[-.72,.72]){const a=cyl(WB,.27,.14,blk,x,.27,z);a.rotation.x=PI/2;cyl(a,.12,.16,yel,0,0,0);box(a,.3,.165,.05,yel,0,0,0,.01);wh.push(a)}
// ---- 무대 7: 달리는 기차 단면
const S7=grp(280);box(S7,9,.34,2.6,org,0,-.1,-.3,.06);box(S7,9,.05,2.5,M('#ffe7a8'),0,.1,-.3,.01);box(S7,9,.24,2.6,org,0,3.55,-.3,.08);box(S7,9,.95,.12,M('#ffd9a8'),0,.55,-1.5,.02);box(S7,9,.75,.12,M('#ffd9a8'),0,3.1,-1.5,.02);for(let i=-2;i<=2;i++)box(S7,.42,1.9,.12,M('#ffd9a8'),i*2.1+1.05,1.85,-1.5,.03);
for(const x of[-1.75,1.75]){box(S7,1.1,.3,.7,teal,x,.5,-1.0,.08);box(S7,1.1,.9,.2,teal,x,.95,-1.32,.08)}box(S7,20,3.3,.1,M('#8fd3ef',{emissive:'#5fb5dd',emissiveIntensity:.25}),0,1.9,-5,.01);box(S7,20,.9,.3,M('#7cc98a'),0,.7,-4.6,.01);
const tr=[...Array(6)].map((_,i)=>{const G=new T.Group();S7.add(G);cyl(G,.09,.7,wood,0,1.1,0);ball(G,.5,M(i%2?'#3fa66a':'#57b97c'),0,1.85,0,[1,1.2,1]);return G});for(const s of[-1,1]){const m=box(S7,1.9,.03,.17,M('#e2402a'),0,.14,.2,.005);m.rotation.y=s*PI/4}
const w7=[-1.9,-.9,.9,1.9].map(x=>{const a=cyl(S7,.42,.2,blk,x,-.5,.85);a.rotation.x=PI/2;cyl(a,.18,.24,yel,0,0,0);box(a,.5,.23,.07,steel,0,0,0,.01);return a});box(S7,10,.1,.2,steel,0,-.96,.85,.01);
// ---- 반짝이, 다궁이 둘
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k,s=1)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.3+k)*s,y+Math.sin(q)*(.2+k*.8)*s,z);a.scale.setScalar(1.5*(1-k)+.01);a.rotation.set(i,k*6,0)});
const mod=(a,b)=>((a%b)+b)%b,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const dg=seal(),dg2=seal();sc.add(dg,dg2);
const put=(d,x,y,z,yaw,s,o)=>{d.visible=true;d.scale.setScalar(s);d.position.set(x,y,z);d.rotation.set(o.pitch||0,yaw,o.tilt||0);d.pose(o)};
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y=0,s=7)=>{sun.position.set(x-5,y+12,9);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]],up=[[-.7,1.0],[.7,1.0]];
const step=(s,k,c=YL,col=INK)=>{if(k>0)at(540,1520,pop(k),0,()=>pill(s,0,0,c,col,54))};
// 침대에서 자다가 q초에 움찔. k=침대 크기
const nap=(d,B,bx,bz,t,q,k,o={})=>{const u=t-q,e=u>0?Math.exp(-u*3):0;put(d,bx,.02+k*(.72+(u>0?Math.sin(cl(u/.3)*PI)*.32:Math.sin(t*2.6)*.015)),bz-.75*k,0,1.05*k,{t,pitch:-.2,tilt:u<0?.1:Math.sin(u*30)*.06*e,face:u<0?'happy':'shock',hands:u<0?calm:flap(t,.12),kick:u>0&&u<.5,...o});B.q.position.y=e*Math.abs(Math.sin(u*16))*.2;B.q.scale.y=u<0?1+Math.sin(t*2.6)*.03:1};
const zzz=(p,t,k)=>{if(k<=0)return;const v=p.clone().project(cam),X=(v.x+1)*540,Y=(1-v.y)*960;for(let i=0;i<3;i++){const u=mod(t*.55+i/3,1);g.globalAlpha=k*Math.sin(u*PI);tx('z',X+u*95+Math.sin(u*6)*12,Y-u*150,56+u*44,'#fff',{o:'#0b2524',w:14})}g.globalAlpha=1};
const D=[2.8,4.8,5.8,5.8,5.6,4.8,4.8,2.8];let post;
const shots=[
// 0 질문
t=>{S0.visible=true;nap(dg,b0,.25,.1,t,.95,1,{tear:0});burst(.25,2.2,-1.5,pr(t,.95,.7),2);
 look(V(L(1.6,.5,t/2.8),3.6,L(17.2,16.2,t/2.8)),V(0,3.2,0),30);light(0,2);
 post=()=>{zzz(V(1.0,2.2,0),t+1,1-pr(t,.85,.1));en("Why do you twitch\nas you fall asleep?",t,0,9,682);tx('잠들 때',540,330,136,'#fff',{o:'#0b2524',w:32});at(540,500,1+Math.sin(t*9)*.012,-.02,()=>tx('왜 *움찔*할까?',0,0,178,'#fff',{o:'#0b2524',w:38}))}},
// 1 얼마나 흔할까
t=>{S1.visible=true;const T0=1.75;pals.forEach((p,k)=>{const n=ORD.indexOf(k),q=T0+n*.2,on=n>=0&&t>q,u=t-q;p.gl.visible=on;const j=on?Math.sin(cl(u/.3)*PI)*.28+Math.abs(Math.sin(u*3.2))*.04:0;p.q.position.y=.27+j*.5;if(p.me)put(dg,40+p.P.position.x,.1+j,p.P.position.z-.28,0,.56,{t:t+.3,pitch:-.15,face:on?(t>T0+1.9?'happy':'shock'):'happy',hands:on?flap(t,.1):calm,kick:on&&u<.5});else{p.H.position.y=.5+j;p.H.rotation.z=on?Math.sin(u*26)*.12*Math.exp(-u*3):Math.sin(t*1.5+k)*.05;p.c.visible=!on;p.o.visible=on}});
 look(V(40+L(-.8,.7,t/4.8),10.4,L(15.4,14.7,t/4.8)),V(40,.62,-.2),30);light(40,1);
 post=()=>{en("Is it just me?",t,0,1.6);en("Nope! 6 or 7 in 10 people get it",t,1.6,9);pill('먼저, 얼마나 흔할까?',540,250,'#ffd23c','#13211f',54);sub('나만 *움찔*하나?',t,0,1.6,{z:136});sub('열 명 중 *예닐곱 명!*',t,1.6,9,{z:128});
  if(t>3.1)at(540,1452,pop(pr(t,3.1,.25)),0,()=>pill('60~70%',0,0,'#ffd23c','#13211f',84));if(t>1.7)tx('살면서 한 번이라도 겪는 사람, 추정값',540,1552,44,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 2 가설 1: 신호와 예상
t=>{S2.visible=true;const B=2.9,b=t>=B;sA.visible=!b&&t>.9;sB.visible=b&&(t-B>1||mod(t*5,1)<.7);lamp.visible=b&&mod(t*3,1)<.6;
 bd.forEach((q,i)=>{const u=mod(i/10+t*.45,1);q.visible=t>.35&&t<4.4;const a=V(80.2,.75,.9),m=V(81.15,1.0,.3),c=V(80.95,2.1,-.1);q.position.copy(a.multiplyScalar((1-u)**2).addScaledVector(m,2*u*(1-u)).addScaledVector(c,u*u));q.scale.setScalar(.6+.6*Math.sin(u*PI))});
 const fl=sm((t-.3)/1.3);put(dg2,79.45,.2,1.25,.1,.62,{t,sy:1-.16*fl,sx:1+.1*fl,face:'happy',hands:[[-.72,L(.75,.25,fl)],[.72,L(.75,.25,fl)]],tilt:.06*Math.sin(t*1.6)});
 put(dg,80.45,2.2+(b?Math.abs(Math.sin((t-B)*9))*.1*Math.exp(-(t-B)):0),-.35,b?-.2+Math.sin(t*4)*.15:-.35,.66,{t:t+.7,face:b?'shock':'ok',lx:-1,ly:.2,hands:b?flap(t,.14):calm,kick:b});
 look(V(80+L(-1.2,.9,t/5.8),3.0,L(19.2,18.3,t/5.8)),V(80,2.42,0),30);light(80,2);
 post=()=>{zzz(V(79.95,1.2,1.3),t,t<B?1:.5);en("As you drift off, your muscles relax",t,0,B);en("Your brain may misread that signal",t,B,9);pill('가설 1 (hypothesis 1)',540,250,'#ffd23c','#13211f',52);sub('잠들면 *몸이 스르르* 풀려요',t,0,B,{z:112});sub('뇌가 가끔 *오해한대요*',t,B,9,{z:124});
  b?step('② 뇌의 예상: "어? 떨어진다!"',pr(t,B+.35,.22),HOT,'#fff'):step('① 들어온 신호: 힘이 풀린다',pr(t,.8,.22),AIR);tagLine(V(81.75,2.15,.3),'뇌 조종실',900,1300,pr(t,.3,.35)*(t<B),54)}},
// 3 만나는 순간과 느낌
t=>{S3.visible=true;const B=2.9,b=t>=B;nap(dg,b3,119.45,.3,t,B+.35,.62,{tear:t>B+.4});cls.forEach((c,i)=>{const y=mod(c.o+t*2.4,3.2)-1.6,x=c.x,r=Math.hypot(x,y);c.G.visible=r<1.05;c.G.position.set(x,y,.12);c.G.scale.setScalar(sm((1.1-r)/.35)+.01)});
 put(dg2,120.72,2.68+Math.sin(t*5)*.05,-.7,Math.sin(t*2)*.2,.62,{t:t+.5,face:'shock',tear:1,hands:flap(t,.2),kick:1,tilt:Math.sin(t*3)*.14});
 bd.forEach((q,i)=>{const u=(t-B)*2.2-i*.07;q.visible=u>0&&u<1;q.position.set(L(120.3,120.02,u),L(2.2,.95,u),L(-.3,.9,u));q.scale.setScalar(1.1)});burst(119.45,1.3,-.9,pr(t,B+.4,.7),1.1);
 look(V(120+L(-1.0,.8,t/5.8),3.0,L(18.0,17.0,t/5.8)),V(120,2.45,0),30);light(120,2);
 post=()=>{if(!b)zzz(V(118.75,1.5,.5),t,1);en("You're safe in bed, but...",t,0,B);en('"Hold on!" says your brain. Twitch!',t,B,9);pill('가설 1 (hypothesis 1)',540,250,'#ffd23c','#13211f',52);sub('진짜로는 *침대 위*인데',t,0,B,{z:124});sub('"꽉 잡아!" 하고 *움찔!*',t,B,9,{z:118});
  tagLine(V(119.75,3.35,-.6),'뇌의 오해',190,800,pr(t,.4,.35),52,HOT);tagLine(V(120.35,.5,.9),'진짜 나',880,1320,pr(t,.9,.35),52);
  b?step('④ 느낌: 떨어지는 것 같아 깜짝!',pr(t,B+.5,.22),HOT,'#fff'):step('③ 오해와 진짜가 부딪히면',pr(t,1.0,.22),AIR)}},
// 4 가설 2: 시소
t=>{S4.visible=true;const B=2.5,u=t-B,k=sm((t-.5)/3.2),j=u>0?Math.exp(-u*2.6)*Math.sin(u*19)*.17:0,a=L(.16,-.16,k)+j;PL.rotation.z=a;sn.rotation.z=t*.5;sn.scale.setScalar(L(1.12,.8,k));mn.scale.setScalar(L(.8,1.15,k));mn.rotation.z=Math.sin(t*2)*.08;
 const h=u>0?Math.sin(cl(u/.35)*PI)*.45:0;put(dg,160,1.2+h,-.15,Math.sin(t*1.7)*.1,.86,{t,tilt:a*.9,face:u<0?'happy':u<1.9?'shock':'ok',tear:u>0&&u<1.2,hands:u>0&&u<1.9?flap(t,.16):[[-.74,.62],[.74,.62]],lx:u<0?0:1,kick:u>0&&u<.6});burst(160,2.2,-.9,pr(t,B,.7),1.5);
 look(V(160+L(-.9,.8,t/5.6),3.0,L(17.9,17.1,t/5.6)),V(160,2.15,0),30);light(160,2);
 post=()=>{en("Going from awake to asleep...",t,0,B);en("your brain's signals may misfire",t,B,9);pill('가설 2 (hypothesis 2)',540,250,AIR,'#13211f',52);sub('*깨어 있기*에서 *잠들기*로',t,0,B,{z:116});sub('바뀌다 *삐끗*한대요',t,B,9,{z:136});
  const q=(x,s,c,d)=>{const v=V(160+x*Math.cos(a),1.12+x*Math.sin(a)-.1,.3).project(cam);at((v.x+1)*540,(1-v.y)*960+75,pop(pr(t,d,.25)),0,()=>pill(s,0,0,c,'#13211f',50))};q(-1.68,'깨어 있기','#ffb02e',.3);q(1.68,'잠들기','#ffe28a',.5);step('정확한 원인은 아직 몰라요',pr(t,3.6,.22),'#0b2524','#ffd23c')}},
// 5 더 잦아질 때
t=>{S5.visible=true;const B=2.5,u=mod(t-B,.95),tw=t>B&&u<.5;P5.forEach((p,i)=>{const k=pr(t,.15+i*.62,.25);p.visible=k>0;p.scale.setScalar(Math.max(.01,pop(k))*1.12);p.rotation.z=t>B?Math.sin(t*18+i)*.05:0});P5[1].position.y=.78+Math.sin(t*3)*.04;
 put(dg,200,1.2+(tw?Math.sin(u/.5*PI)*.2:0),-.6,Math.sin(t*2)*.08,1.12,{t,face:t<B?'ok':tw?'shock':'happy',lx:t<.75?-1:t<1.35?0:t<B?1:0,ly:-.6,hands:tw?flap(t,.14):calm,kick:tw});burst(200,2.5,-1.2,t>B?cl(u/.6):0,1.3);
 look(V(200+L(-.9,.8,t/4.8),3.5,L(16.6,15.9,t/4.8)),V(200,2.2,0),30);light(200,2);
 post=()=>{en("Caffeine, stress or too little sleep",t,0,B);en("can make it happen more often",t,B,9);pill('이럴 땐?',540,250,'#ffd23c','#13211f',54);sub('커피, 스트레스, *잠 부족*',t,0,B,{z:118});sub('*더 자주* 움찔할 수 있어요',t,B,9,{z:114});
  ['커피','스트레스','잠 부족'].forEach((s,i)=>{const v=V(200-1.42+i*1.42,.62,1.9).project(cam);at((v.x+1)*540,(1-v.y)*960+40,pop(pr(t,.3+i*.62,.25)),0,()=>pill(s,0,0,['#ff7a59','#c3cbe0','#7fe0d0'][i],'#13211f',50))})}},
// 6 답
t=>{S6.visible=true;const sp=2.3,gap=4.4;let y=0,tl=0;bp.forEach((b,i)=>{const x=mod(3.0+i*gap-t*sp+2.6,gap*2)-2.6;b.visible=x<2.5&&x>-2.5;const k=cl((2.5-Math.abs(x))/.3)+.01;b.position.set(x,.03,0);b.scale.set(k,k,k*.62);for(const q of[-.85,.85]){const d=x-q,h=Math.abs(d)<.5?.24*Math.cos(d/.5*PI/2)**1.2:0;y+=h*.5;tl+=(q>0?1:-1)*h*.5}});
 WB.position.y=.05+y;WB.rotation.z=tl*.75;wh.forEach(a=>{a.rotation.y=-t*sp/.27});ds.forEach((d,i)=>{const x=mod(i*.76-t*sp,5.32)-2.66;d.position.x=x;d.scale.setScalar(cl((2.6-Math.abs(x))/.3)+.01)});s6.forEach((s,i)=>s.scale.setScalar(1+Math.sin(t*4+i)*.25));
 put(dg,240.05,.82+y*1.7,-.05,Math.sin(t*2)*.1,1.0,{t,ex:1,tilt:tl*.9,face:'happy',hands:y>.05?up:flap(t,.08)});
 look(V(240+L(-1.2,1.0,t/4.8),3.1,L(16.6,15.8,t/4.8)),V(240,1.85,0),30);light(240,2);
 post=()=>{en("So that twitch is...",t,0,.8);en("just a little bump on the road to sleep!",t,.8,9,600);sub('움찔은,',t,0,.8,{z:140});if(t>=.8)at(540,410,pop(pr(t,.8,.2)),-.03,()=>{rr(-470,-112,940,224,44,'#ffd23c','#0b2524',16);tx('잠드는 길의 덜컹!',0,8,132,'#d3340f')});
  if(t>2.3)at(540,1462,pop(pr(t,2.3,.22)),0,()=>pill('흔하고, 대부분 괜찮은 현상이에요',0,0,'#0b2524','#ffd23c',54));if(t>2.9)at(540,1550,pop(pr(t,2.9,.22)),0,()=>tx('원인 설명은 아직 가설 (still a hypothesis)',0,0,46,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:12}))}},
// 7 다음 편: 달리는 기차에서 점프
t=>{S7.visible=true;const u=mod(t,1.1)/1.1,h=u<.62?4*(u/.62)*(1-u/.62)*.75:0;put(dg,280,.13+h,.2,Math.sin(t*2)*.12,1.0,{t,face:'happy',hands:h>.1?up:calm,sy:u>.62&&u<.75?.92:1,sx:u>.62&&u<.75?1.05:1});tr.forEach((o,i)=>o.position.set(mod(i*2.3-t*6,13.8)-6.9,0,-3.9));w7.forEach(a=>a.rotation.y=-t*9);S7.position.y=Math.sin(t*16)*.012;
 look(V(280+L(-1.3,.5,t/2.8),2.7,L(17.0,16.0,t/2.8)),V(280,2.2,0),30);light(280,2);
 post=()=>{en("Next: jump on a moving train.\nWhy land in the same spot?",t,0,9,690);pill('다음 궁금증',540,245);tx('달리는 기차에서 점프하면',540,375,112,'#fff',{o:'#0b2524',w:30});tx('왜 *제자리*일까?',540,530,158,'#fff',{o:'#0b2524',w:36})}}];
function render(i,t){for(const o of[S0,S1,S2,S3,S4,S5,S6,S7,dg,dg2,...bd,...pts])o.visible=false;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,1.12);R.render(sc,cam);g.drawImage(R.domElement,0,0);const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);tx('잠들 때 왜',540,338,140,'#fff',{o:'#0b2524',w:34});at(540,545,1,-.03,()=>{rr(-470,-122,940,244,46,'#ffd23c','#0b2524',16);tx('움찔할까?',0,10,190,'#d3340f',{max:900})})};
