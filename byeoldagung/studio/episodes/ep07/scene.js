// 7편: 새해만 되면 왜 새사람이 될 것 같을까? (설명 부분은 가설)
// 자료: Dai, Milkman & Riis 2014 Management Science (새 출발 효과. 대학 헬스장 회원 11,912명: 방문 확률이 새해 11.6%, 새 주 33.4%, 새 학기 47.1% 늘어남, 기준선과 비교.
//         지난 부족함을 앞 시기로 넘긴다는 설명은 제안한 것이고 직접 시험하지는 않았다고 밝힘)
//       Dai, Milkman & Riis 2015 Psychological Science (같은 3월 20일을 '봄의 첫날' / '3월 셋째 목요일'로 부름. 목표 알림을 신청한 165명 중 25.61% / 7.23%가 그날을 고름)
//       와튼스쿨 Knowledge at Wharton 2014 (시작점은 스스로 만들 수도 있다, 효과는 짧을 수 있다), 워싱턴대(WashU) 2015
import {T,R,sc,cam,sun,M,mesh,box,ball,cyl,tagLine,sub,en} from '../../kit3d.js';
import {seal} from '../../seal3d.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const steel=M('#b9ccc8',{metalness:.55,roughness:.35}),yel=M('#ffc51f'),org=M('#ff7a59'),wht=M('#fffdf6'),crm=M('#f3ead8'),teal=M('#39a99b'),blu=M('#5d79d6');
const AIR='#6fdcf0',HOT='#ff7a59';
const grp=x=>{const G=new T.Group();sc.add(G);G.position.x=x;return G};
const stage=(x,r=3.1,top='#ffe7a8',rim=yel)=>{const G=grp(x);cyl(G,r,.3,M('#2b8f86'),0,-.17,-.2);cyl(G,r*.88,.04,rim,0,-.01,-.2);cyl(G,r*.84,.05,M(top),0,0,-.2);return G};
// 글자 입힌 재질: 글꼴을 다 불러온 뒤 그린다
const inked=(w,h,draw,o={})=>{const k=document.createElement('canvas');k.width=w;k.height=h;const q=k.getContext('2d'),x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;ready.then(()=>{q.textAlign='center';q.textBaseline='middle';draw(q,w,h);x.needsUpdate=true});return new T.MeshStandardMaterial({map:x,roughness:.8,...o})};
const word=(q,s,x,y,z,col,f='Black Han Sans')=>{q.font=`${z}px "${f}"`;q.fillStyle=col;q.fillText(s,x,y)};
const dayFace=(mo,d,hd,col,foot)=>inked(460,500,(q,w,h)=>{q.fillStyle='#fffaf0';q.fillRect(0,0,w,h);q.fillStyle=hd;q.fillRect(0,0,w,120);word(q,mo,w/2,64,78,'#fff','Do Hyeon');word(q,d,w/2,foot?270:325,foot?220:280,col);if(foot)word(q,foot,w/2,435,68,hd,'Do Hyeon')});
function calendar(p,c,w=2.3){const G=new T.Group(),k=w/2.3;p.add(G);const I=new T.Group();G.add(I);I.scale.setScalar(k);box(I,2.5,2.7,.18,c,0,1.55,-.12,.06);box(I,2.6,.16,.9,c,0,.1,-.1,.05);for(let i=0;i<6;i++){const r=mesh(new T.TorusGeometry(.11,.03,8,20),steel,I,-.9+i*.36,2.8,.02);r.rotation.y=PI/2}G.I=I;
 G.page=(m,z)=>{const h=new T.Group();I.add(h);h.position.set(0,2.75,z);mesh(new T.PlaneGeometry(2.2,2.4),m,h,0,-1.2,.006);const b=mesh(new T.PlaneGeometry(2.2,2.4),wht,h,0,-1.2,0);b.rotation.y=PI;return h};return G}
const flip=(h,u)=>{h.rotation.x=-u*2.9;h.visible=u<.97};
// ---- 무대 1: 큰 달력과 떠오르는 해
const S1=stage(0,3.4),cA=calendar(S1,org,2.75);cA.position.set(.75,0,-.9);cA.page(dayFace('1월','1','#e2402a','#e2402a'),.0);const pA=cA.page(dayFace('12월','31','#17766f','#13211f'),.03);
const sunD=ball(S1,.85,M('#ff8f6b',{emissive:'#ff6a3a',emissiveIntensity:.35}),-1.5,1,-3.2);
for(const[x,z,c]of[[2.35,.9,org],[-2.3,.2,teal],[1.7,1.7,blu]]){box(S1,.5,.42,.5,c,x,.24,z,.05);box(S1,.52,.1,.52,yel,x,.44,z,.03)}
// ---- 무대 2: 뇌 단면 속에 펼쳐진 책
const S2=stage(40,3.2),BR=new T.Group();S2.add(BR);BR.position.set(.1,2.15,-.9);
{const pk=M('#ff9fa8',{roughness:.5}),pk2=M('#ffd0cf',{roughness:.6}),dk=M('#e8747f');
 const sh=(a,b,w)=>{const s=new T.Shape();for(let i=0;i<=120;i++){const q=i/120*2*PI,r=1+w*Math.abs(Math.sin(q*6.5)),x=Math.cos(q)*a*r,y=Math.sin(q)*b*r*(Math.sin(q)<0?.86:1);i?s.lineTo(x,y):s.moveTo(x,y)}return s};
 mesh(new T.ExtrudeGeometry(sh(2.0,1.5,.075),{depth:.8,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:4}),pk,BR,0,0,-.55);
 mesh(new T.ExtrudeGeometry(sh(1.86,1.38,.07),{depth:.04,bevelEnabled:false}),pk2,BR,0,0,.37);
 for(let i=0;i<11;i++){const q=i/11*2*PI+.3,ry=Math.sin(q)<0?1.02:1.2,c=[];for(let n=0;n<=12;n++){const e=n/12,a=q+(e-.5)*.42,k=1+.1*Math.sin(e*2*PI+(i%2?PI:0));c.push(V(Math.cos(a)*1.6*k,Math.sin(a)*ry*k,.42))}const cv=new T.CatmullRomCurve3(c);mesh(new T.TubeGeometry(cv,40,.045,8),dk,BR);for(const e of[c[0],c[12]])ball(BR,.045,dk,e.x,e.y,e.z)}
 ball(BR,.55,dk,1.35,-1.25,-.25,[1.15,.7,.7]);cyl(BR,.24,1.2,pk2,.55,-1.65,-.3,.3)}
function book(p,w,h,L_,R_,F_){const G=new T.Group();p.add(G);box(G,w*2+.16,h+.16,.08,org,0,0,-.1,.03);for(const s of[-1,1]){box(G,w,h,.1,wht,s*w/2,0,-.01,.02);mesh(new T.PlaneGeometry(w*.98,h*.98),s<0?L_:R_,G,s*w/2,0,.045)}const f=new T.Group();G.add(f);f.position.z=.06;const a=mesh(new T.PlaneGeometry(w*.98,h*.98),F_,f,w/2,0,.004),b=mesh(new T.PlaneGeometry(w*.98,h*.98),L_,f,w/2,0,-.004);b.rotation.y=PI;G.flip=f;return G}
const pageTex=(bg,a,b,ca,ln)=>inked(420,560,(q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);word(q,a,w/2,130,a.length>3?92:112,ca);if(b)word(q,b,w/2,300,170,ca);q.fillStyle=ln;for(let i=0;i<(b?2:4);i++)q.fillRect(60,(b?430:260)+i*62,i%2?220:300,16)});
const pOld=pageTex('#d8d6cc','지난 장','','#6d7573','#a9aeaa'),pNow=pageTex('#f5eeda','이번 장','','#13211f','#c9bfa5'),pNew=pageTex('#fff3b8','새 장','','#e2402a','#ffc51f');
const bk=book(BR,1.0,1.36,pOld,pNew,pNow);bk.position.set(0,.05,.56);
const cB=calendar(S2,teal,1.05);cB.position.set(-1.6,.02,1.35);cB.rotation.y=.25;cB.page(dayFace('1월','1','#e2402a','#e2402a'),0);const pB=cB.page(dayFace('12월','31','#17766f','#13211f'),.03);
const bm=M('#ffd23c',{emissive:'#ffb000',emissiveIntensity:.9}),bd=[...Array(12)].map(()=>{const a=mesh(new T.SphereGeometry(.075,14,10),bm,sc);a.castShadow=false;return a}),way=new T.CatmullRomCurve3([V(38.5,1.15,1.5),V(38.15,1.9,1.1),V(38.7,2.5,.4),V(39.55,2.35,-.1)]);
// ---- 무대 3: 펼친 책 위의 예전 나와 지금 나
const S3=grp(80);cyl(S3,3.5,.3,M('#2b8f86'),0,-.35,0);box(S3,5.1,.14,4.1,org,0,-.16,.1,.04);
const flo=(bg,s,c)=>inked(600,960,(q,w,h)=>{q.fillStyle=bg;q.fillRect(0,0,w,h);q.fillStyle='rgba(120,110,80,.22)';for(let i=0;i<5;i++)q.fillRect(60,90+i*92,w-120,12);word(q,s,w/2,845,150,c)});
for(const s of[-1,1]){const P=new T.Group();S3.add(P);P.rotation.z=s*.035;box(P,2.42,.16,3.9,wht,s*1.23,-.03,.1,.03);const a=mesh(new T.PlaneGeometry(2.34,3.8),s<0?flo('#cfd2ca','지난 장','#5d6664'):flo('#fff0a8','새 장','#e2402a'),P,s*1.23,.056,.1);a.rotation.x=-PI/2;a.castShadow=false}
const wall=new T.Group();S3.add(wall);{const m=new T.MeshStandardMaterial({color:'#dff7f2',transparent:true,opacity:.55,roughness:.3,depthWrite:false});box(wall,.07,1.9,2.6,m,0,.95,-.3,.03).castShadow=false;box(wall,.11,.1,2.7,yel,0,1.92,-.3,.03)}
const fail=['작심삼일','늦잠','운동 0일'].map((s,i)=>{const m=inked(360,180,(q,w,h)=>{q.fillStyle=['#6f8aa0','#8a7fa3','#7d9488'][i];q.fillRect(0,0,w,h);word(q,s,w/2,94,s.length>3?84:104,'#fff')});const G=new T.Group();S3.add(G);box(G,.76,.42,.36,M(['#6f8aa0','#8a7fa3','#7d9488'][i]),0,0,0,.05);mesh(new T.PlaneGeometry(.7,.36),m,G,0,0,.184);return G});
// ---- 무대 4: 같은 날, 다른 이름
const S4=stage(120,3.2),KX=[-1.22,1.22],K4=KX.map((x,i)=>{const P=new T.Group();S4.add(P);P.position.set(x,0,-.7);const c=cyl(P,.92,1,i?yel:M('#8fb0c9'),0,.5,0);const C=calendar(P,i?org:blu,1.75);C.page(dayFace('3월','20',i?'#e2402a':'#4a64b8','#13211f',i?'봄의 첫날':'셋째 목요일'),.0);const cov=C.page(dayFace('3월','20','#17766f','#13211f'),.03);const fl=[];if(i)for(let j=0;j<9;j++){const F=new T.Group();C.add(F);const q=j/8,e=q*PI;F.position.set(-Math.cos(e)*1.02,.15+Math.sin(e)*2.05,.12);for(let n=0;n<5;n++)ball(F,.075,M(['#ff9fc0','#fff','#ffb35c'][j%3]),Math.cos(n*1.257)*.09,Math.sin(n*1.257)*.09,0,[1,1,.5]);ball(F,.06,yel,0,0,.05);fl.push(F)}return{P,c,C,cov,fl}});
// ---- 무대 5: 바닥 달력. 칸이 숫자만큼 솟는다
const S5=grp(160);box(S5,5.1,.26,4.3,M('#2b8f86'),0,-.19,-.2,.06);box(S5,4.9,.08,4.1,org,0,-.04,-.2,.03);
const SP={8:[11.6,org],17:[33.4,yel],26:[47.1,M('#4fc3b2')]},tl=[];for(let r=0;r<5;r++)for(let k=0;k<7;k++){const n=r*7+k,G=new T.Group();S5.add(G);G.position.set(-1.98+k*.66,0,-1.72+r*.76);const b=box(G,.6,1,.7,SP[n]?SP[n][1]:M((r+k)%2?'#fff6e2':'#f1e5c8'),0,.5,0,.03);tl.push({n,G,b})}
for(const[x,z]of[[-1.3,2.25],[1.2,2.25]]){const G=new T.Group();S5.add(G);G.position.set(x,.0,z);const a=cyl(G,.06,.9,steel,0,0,0);a.rotation.z=PI/2;for(const s of[-1,1])for(const[q,r]of[[.34,.26],[.46,.2]]){const w=cyl(G,r,.12,s<0?blu:org,s*q,0,0);w.rotation.z=PI/2}}
// ---- 무대 6: 출발 깃발
const S6=stage(200,3.1);const sun6=ball(S6,1.5,M('#ff8f6b',{emissive:'#ff6a3a',emissiveIntensity:.35}),0,1.5,-3.6);for(const s of[-1,1])cyl(S6,.07,3.3,steel,s*1.85,1.65,-.9);
box(S6,3.9,.85,.16,org,0,3.0,-.9,.06);mesh(new T.PlaneGeometry(3.6,.7),inked(1030,200,(q,w,h)=>{q.fillStyle='#fff3dc';q.fillRect(0,0,w,h);word(q,'오늘부터 시작',w/2,106,140,'#e2402a')}),S6,0,3.0,-.81);for(let i=0;i<10;i++)for(let j=0;j<2;j++)box(S6,.36,.03,.3,(i+j)%2?wht:M('#182826'),-1.62+i*.36,.04,1.35+j*.3,.005);
// ---- 무대 7: 침대
const S7=stage(240,3.2),bdd=new T.Group();S7.add(bdd);{const wood=M('#b9774a');box(bdd,3.0,.5,3.1,wood,0,.3,-.2,.08);box(bdd,3.1,2.0,.2,wood,0,1.0,-1.8,.12);box(bdd,2.8,.35,2.9,wht,0,.66,-.2,.12);box(bdd,1.9,.9,.4,M('#cfe8ff'),0,1.2,-1.45,.18)}
const blk=new T.Group();S7.add(blk);box(blk,2.9,.62,1.75,M('#5d79d6'),0,.86,.55,.25);box(blk,2.92,.64,.3,M('#fff3dc'),0,.87,-.25,.14);for(const[x,z]of[[-.9,.3],[0,.8],[.9,.3],[-.5,1.1],[.55,1.15]])ball(blk,.13,yel,x,1.17,z,[1,.2,1]);
{const s=new T.Shape();s.absarc(0,0,.5,.7,2*PI-.7,false);s.absarc(.28,0,.36,2*PI-1.1,1.1,true);const m=mesh(new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),M('#ffe28a',{emissive:'#ffc93c',emissiveIntensity:.7}),S7,-1.95,2.85,-2.4);m.rotation.z=.3;m.scale.setScalar(.78)}
// ---- 반짝이, 다궁이 둘
const pts=[...Array(14)].map((_,i)=>{const a=new T.Mesh(new T.OctahedronGeometry(.07),new T.MeshBasicMaterial({color:i%2?'#ffd23c':'#fff6d8'}));sc.add(a);return a});
const burst=(x,y,z,k,s=1)=>pts.forEach((a,i)=>{a.visible=k>0&&k<1;const q=i/14*6.283;a.position.set(x+Math.cos(q)*(.3+k)*s,y+Math.sin(q)*(.2+k*.8)*s,z);a.scale.setScalar(1.5*(1-k)+.01);a.rotation.set(i,k*6,0)});
const mod=(a,b)=>((a%b)+b)%b,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const dg=seal(),dg2=seal();sc.add(dg,dg2);
const put=(d,x,y,z,yaw,s,o)=>{d.visible=true;d.scale.setScalar(s);d.position.set(x,y,z);d.rotation.set(o.pitch||0,yaw,o.tilt||0);d.pose(o)};
const look=(p,q,f=30)=>{cam.fov=f;cam.position.copy(p);cam.lookAt(q);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
const light=(x,y=0,s=7)=>{sun.position.set(x-5,y+12,9);sun.target.position.set(x,y,0);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=45;k.updateProjectionMatrix()};
const flap=(t,a=.12)=>[[-.74,.8+Math.sin(t*15)*a],[.74,.8-Math.sin(t*15)*a]],calm=[[-.7,.42],[.7,.42]],up=[[-.7,1.0],[.7,1.0]];
const step=(s,k,c=YL,col=INK)=>{if(k>0)at(540,1545,pop(k),0,()=>pill(s,0,0,c,col,54))};
const D=[2.8,5.6,6.4,6.2,5.6,4.6,2.8];let post;
const shots=[
// 0 질문
t=>{S1.visible=true;flip(pA,sm((t-.55)/.6));sunD.position.y=L(.4,1.95,eo(cl((t-.5)/1.6)));const e=t>1.1;cA.rotation.y=-.12;
 put(dg,-.95,Math.abs(Math.sin(t*6))*.12*e,1.0,.2+Math.sin(t*2.6)*.12,1.12,{t,face:e?'happy':'ok',lx:.8,ly:.6,hands:e?up:flap(t,.08)});burst(.75,2.0,.3,pr(t,1.1,.8),1.7);
 look(V(L(-.9,.3,t/2.8),3.2,L(15.4,14.5,t/2.8)),V(0,2.72,0),32);light(0,2);
 post=()=>{en("Why does New Year make you\nfeel like a new person?",t,0,9,672);tx('새해만 되면 왜',540,325,128,'#fff',{o:'#0b2524',w:32});at(540,490,1+Math.sin(t*9)*.012,-.02,()=>tx('*새사람*이 될 것 같을까?',0,0,140,'#fff',{o:'#0b2524',w:36}))}},
// 1 신호와 예상
t=>{S2.visible=true;flip(pB,sm((t-.5)/.5));const f=sm((t-2.5)/.8);bk.flip.rotation.y=-PI*f*.995;const gl=t>1.0&&t<4.4;bd.forEach((b,i)=>{b.visible=gl;const u=mod(i/12+t*.55,1);if((t-1)*.75<u&&t<2.4)b.visible=false;b.position.copy(way.getPointAt(u));b.scale.setScalar(.7+.5*Math.sin(u*PI))});bk.scale.setScalar(1+.05*Math.sin(cl((t-2.5)/.9)*PI));
 put(dg,41.4,0,1.2,-.35+Math.sin(t*2)*.06,.82,{t,face:t>3.2?'happy':'ok',lx:-1,ly:1,hands:t>3.2?flap(t,.1):calm});burst(40.6,2.3,.2,pr(t,3.2,.7),1);
 look(V(40+L(-1.3,.8,t/5.6),3.3,L(17.6,16.4,t/5.6)),V(40,2.3,0),30);light(40,2);
 post=()=>{en("When the calendar flips...",t,0,2.2);en("your brain expects a new chapter",t,2.2,9);pill('유력한 설명 (가설 / hypothesis)',540,250,'#ffd23c','#13211f',50);sub('달력이 *넘어가면*',t,0,2.2,{z:134});sub('뇌는 *새 장*을 기대해요',t,2.2,9,{z:118});
  t<2.2?step('① 들어온 신호: 1월 1일!',pr(t,.9,.22)):step('② 뇌의 예상: "이제 새 장이야"',pr(t,2.5,.22),AIR)}},
// 2 만나는 순간과 느낌
t=>{S3.visible=true;const B=3.2,b=t>=B,w=eo(pr(t,1.75,.6));wall.visible=w>.02;wall.scale.y=Math.max(w,.01);
 fail.forEach((f,i)=>{const u=sm((t-.35-i*.4)/.55),a=[[.45,.28,.85],[1.25,.28,.85],[2.05,.3,.85]][i],q=[[-2.05,.3,.85],[-1.24,.28,.85],[-.43,.26,.85]][i];f.position.set(L(a[0],q[0],u),L(a[1],q[1],u)+Math.sin(u*PI)*.35,L(a[2],q[2],u));f.rotation.set(0,0,Math.sin(u*PI)*.5)});
 put(dg2,78.75,.05,-.75,.15,.95,{t:t+.6,face:'ok',lx:b?.6:0,ly:-.8,hands:calm});
 put(dg,81.25,.05+(b?Math.abs(Math.sin((t-B)*6))*.2:0),-.6,b?Math.sin(t*3)*.15:-.3,.98,{t,face:b?'happy':t<1.7?'shock':'ok',ex:b,lx:-.8,hands:b?[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]:flap(t,.08)});burst(81.25,1.6,.3,pr(t,B+.1,.8),1.1);
 look(V(80+L(-.35,.35,t/6.4),5.2,L(17.8,17.2,t/6.4)),V(80,1.75,0),30);light(80,1);
 post=()=>{en("Past failures stay in the last chapter",t,0,B);en("so you feel ready to try again!",t,B,9);pill('유력한 설명 (가설 / hypothesis)',540,250,'#ffd23c','#13211f',50);sub('지난 실패는 *앞 장에 두고*',t,0,B,{z:112});sub('*다시 해볼 마음*이 커져요',t,B,9,{z:114});
  tagLine(V(78.3,1.35,-.6),'예전의 나',225,745,pr(t,.5,.35)*(b?0:1),54,'#c9d6d2');tagLine(V(81.75,1.35,-.5),'지금의 나',855,745,pr(t,1.9,.35)*(b?0:1),54);
  b?step('④ 느낌: "이번엔 될 것 같아!"',pr(t,B+.3,.22),'#ff7a59','#fff'):step('③ 예상이 지난 기억과 만나면',pr(t,.7,.22),AIR)}},
// 3 실험: 같은 날, 다른 이름
t=>{S4.visible=true;const u=sm((t-1.85)/.55),h=eo(pr(t,3.55,.9));K4.forEach((k,i)=>{const H=Math.max(.05,[7.23,25.61][i]*.062*h);k.c.scale.y=H;k.c.position.y=H/2;k.C.position.y=H;flip(k.cov,u);k.fl.forEach((f,j)=>f.scale.setScalar(Math.max(.01,pop(pr(t,2.3+j*.06,.25)))))});
 put(dg,120,0,1.35,(t<2?0:.25)+Math.sin(t*2)*.08,.68,{t,face:t>3.6?'happy':t>2?'ok':'ok',ex:t>4.4,lx:t>1.9?1:Math.sin(t*3),ly:1,hands:t>3.6?up:calm});burst(121.2,2.9,.3,pr(t,4.3,.8),1.1);
 look(V(120+L(-.9,.7,t/6.2),3.2,L(17.8,17,t/6.2)),V(120,2.25,0),30);light(120,2);
 post=()=>{en("The same day: March 20",t,0,1.8);en('But call it "the first day of spring"...',t,1.8,3.5);en("and it got picked over 3x as often!",t,3.5,9);pill('진짜 실험',540,250,'#ff7a59','#fff',54);sub('똑같은 *3월 20일*인데',t,0,1.8,{z:122});sub('*봄의 첫날*이라 부르니',t,1.8,3.5,{z:122});sub('*세 배 넘게* 골랐어요!',t,3.5,9,{z:122});
  if(t>4.0){const px=x=>(V(120+x,0,.2).project(cam).x+1)*540;at(px(KX[0])-20,1395,pop(pr(t,4.0,.25)),0,()=>pill('7%',0,0,'#8fb0c9','#13211f',70));at(px(KX[1])+20,1395,pop(pr(t,4.3,.25)),0,()=>pill('26%',0,0,'#ffd23c','#13211f',70))}
  if(t>3.6)tx('목표 알림 받을 날로 고른 비율 · 2015년 논문, 165명',540,1550,42,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 4 헬스장
t=>{S5.visible=true;const k=[8,17,26],T0=[.45,2.45,3.3],H=n=>{const i=k.indexOf(n);return i<0?.1:.1+SP[n][0]*.031*eo(pr(t,T0[i],.6))};tl.forEach(o=>{const h=H(o.n);o.b.scale.y=h;o.b.position.y=h/2});
 const pos=n=>{const o=tl[n].G.position;return V(o.x,H(n),o.z)},P=k.map(pos);let p;const j1=sm((t-2.1)/.45),j2=sm((t-3.0)/.4);p=j2>0?P[1].clone().lerp(P[2],j2):P[0].clone().lerp(P[1],j1);p.y+=Math.sin((j2>0?j2:j1)*PI)*.45;const h=j2>=1;
 put(dg,160+p.x,p.y,p.z,-p.x*.12+Math.sin(t*2.4)*.1,.72,{t,face:t>.6?'happy':'ok',ex:h,kick:(j1>0&&j1<1)||(j2>0&&j2<1),hands:h?up:flap(t,.12)});burst(160+P[2].x,P[2].y+.9,.9,pr(t,3.7,.7),.9);
 look(V(160+L(-.9,.9,t/5.6),6.6,L(16.2,15.4,t/5.6)),V(160,1.35,0),30);light(160,1);
 post=()=>{en("Gym visits rise at New Year, but...",t,0,2.2);en("even more with a new week or semester!",t,2.2,9);pill('꼭 새해여야 할까?',540,250,AIR,'#13211f',54);sub('헬스장, *새해*엔 더 가는데',t,0,2.2,{z:112});sub('*새 주, 새 학기*엔 더 많이!',t,2.2,9,{z:112});
  const q=(n,s,x,y,a,c)=>tagLine(V(160+tl[n].G.position.x,H(n)*.45,tl[n].G.position.z+.36),s,x,y,pr(t,a,.35),56,c);q(8,'새해 +12%',235,1380,.8,HOT);q(17,'새 주 +33%',500,1465,2.75,YL);q(26,'새 학기 +47%',825,1380,3.6,'#7fe0d0');
  tx('미국 한 대학 헬스장 회원 1만 1,912명 · 평소와 비교',540,1552,42,'#d9f3ee',{f:'Do Hyeon',o:'#0b2524',w:10})}},
// 5 답
t=>{S6.visible=true;sun6.position.y=L(.8,1.9,eo(t/3));const y=Math.abs(Math.sin(t*6))*.16;put(dg,200,y,.3,Math.sin(t*3)*.2,1.06,{t,face:'happy',ex:1,hands:[[-.7,1+Math.sin(t*12)*.08],[.7,1-Math.sin(t*12)*.08]]});burst(200,2.1,.6,pr(t,.8,.9),1.7);
 look(V(L(200.9,199.2,eo(t/4.6)),2.6,L(15.2,16.2,eo(t/4.6))),V(200,2.25,0),30);light(200,1);
 post=()=>{en("It's called...",t,0,.8);en("the fresh start effect!",t,.8,2.4,600);en("You can pick your own starting line",t,2.4,9);sub('이름하여',t,0,.8,{z:132});if(t>=.8&&t<2.4)at(540,410,pop(pr(t,.8,.2)),-.03,()=>{rr(-450,-112,900,224,44,'#ffd23c','#0b2524',16);tx('새 출발 효과!',0,8,160,'#d3340f')});sub('시작점은 *내가* 정해요',t,2.4,9,{z:124});if(t>2.8)at(540,1540,pop(pr(t,2.8,.22)),0,()=>pill('새해든, 월요일이든, 오늘이든',0,0,'#0b2524','#ffd23c',56))}},
// 6 다음 편: 잠들 때 움찔
t=>{S7.visible=true;const q=t-1.3,e=q>0?Math.exp(-q*3):0;put(dg,240,.72+(q>0?Math.sin(cl(q/.3)*PI)*.3:0),-.75,0,1.05,{t,pitch:-.22,tilt:q<0?.1:Math.sin(q*30)*.06*e,face:q<0?'happy':'shock',hands:q<0?calm:flap(t,.12),kick:q>0&&q<.5});blk.position.y=e*Math.abs(Math.sin(q*16))*.18;
 look(V(240+L(-1.1,.5,t/2.8),4.0,L(16.6,15.6,t/2.8)),V(240,2.25,0),30);light(240,2);
 post=()=>{en("Next: why do you twitch as you fall asleep?",t,0,9,655);pill('다음 궁금증',540,245);tx('잠들 때',540,370,130,'#fff',{o:'#0b2524',w:32});tx('왜 *움찔할까?*',540,525,166,'#fff',{o:'#0b2524',w:36})}}];
function render(i,t){for(const o of[S1,S2,S3,S4,S5,S6,S7,dg,dg2,...bd,...pts])o.visible=false;
 shots[i](t);R.render(sc,cam);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0);
 const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);post()}
window.S=undefined;window.DUR=D;window.frame3=render;
window.cover3=()=>{render(0,2.3);R.render(sc,cam);g.drawImage(R.domElement,0,0);const q=g.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(5,38,38,.72)');q.addColorStop(1,'rgba(5,38,38,0)');g.fillStyle=q;g.fillRect(0,0,1080,760);tx('새해만 되면 왜',540,338,136,'#fff',{o:'#0b2524',w:34});at(540,545,1,-.03,()=>{rr(-490,-122,980,244,46,'#ffd23c','#0b2524',16);tx('새사람이 될 것 같을까?',0,10,128,'#d3340f',{max:920})})};
