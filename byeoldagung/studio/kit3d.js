// 별다궁 3D 공통: 무대, 재질, 3D 다궁이, 표시선
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
export {T};
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=.92;
export const sc=new T.Scene();sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.42;
{const k=document.createElement('canvas');k.width=8;k.height=512;const q=k.getContext('2d'),a=q.createLinearGradient(0,0,0,512);a.addColorStop(0,'#0b3f42');a.addColorStop(.55,'#17766f');a.addColorStop(1,'#0c4a49');q.fillStyle=a;q.fillRect(0,0,8,512);const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;sc.background=x}
export const cam=new T.PerspectiveCamera(30,9/16,.1,300);
export const sun=new T.DirectionalLight('#fff0d8',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
sc.add(new T.HemisphereLight('#dff7f2','#35605c',.75));
export const M=(col,o={})=>new T.MeshStandardMaterial({color:col,roughness:.55,...o});
export const mesh=(geo,m,p,x=0,y=0,z=0)=>{const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;p&&p.add(a);return a};
export const box=(p,w,h,d,m,x,y,z,r=.04)=>mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)),m,p,x,y,z);
export const ball=(p,r,m,x,y,z,s=[1,1,1])=>{const a=mesh(new T.SphereGeometry(r,32,20),m,p,x,y,z);a.scale.set(...s);return a};
export const cyl=(p,r,h,m,x,y,z,r2=r)=>mesh(new T.CylinderGeometry(r2,r,h,20),m,p,x,y,z);
const V=(...a)=>new T.Vector3(...a);
// 화면 위 표시선: p(3D 점) -> 글상자(x,y)
export function tagLine(p,txt,x,y,k,z=54,col='#ffd23c'){if(k<=0)return;const v=p.clone().project(cam),X=(v.x+1)*540,Y=(1-v.y)*960,e=eo(cl(k*1.6));g.strokeStyle='#0b2524';g.lineCap='round';for(const[w,q]of[[15,'#0b2524'],[7,col]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.lineTo(L(X,x,e),L(Y,y,e));g.stroke()}
 el(X,Y,17,17);g.fillStyle='#0b2524';g.fill();el(X,Y,11,11);g.fillStyle=col;g.fill();const b=pop(cl((k-.45)/.55));if(b>0)at(x,y,b,0,()=>{g.font=`${z}px "Do Hyeon"`;const w=g.measureText(txt).width+56;rr(-w/2,-z*.8,w,z*1.6,18,'#0b2524',col,6);tx(txt,0,3,z,'#fff',{f:'Do Hyeon'})})}
export function sub(s,t,a,b,o={}){if(t<a||t>=b)return;at(540,o.y||400,pop(cl((t-a)/.16)*.6+.4),0,()=>tx(s,0,0,o.z||120,'#fff',{o:'#0b2524',w:34,max:980}))}
// 영어 자막: 한글 제목 바로 아래 작게. 제목이 두 줄이면 y를 670~690으로 내린다. 두 줄은 \n
export function en(s,t,a,b,y=512){if(t<a||t>=b)return;const l=s.split('\n'),z=56;g.font=`${z}px "Do Hyeon"`;const k=Math.min(1,960/Math.max(...l.map(q=>g.measureText(q).width))),h=z*k;l.forEach((q,i)=>tx(q,540,y+(i-(l.length-1)/2)*h*1.15,h,'#e9fbf6',{f:'Do Hyeon',o:'#0b2524',w:14,max:960}))}
