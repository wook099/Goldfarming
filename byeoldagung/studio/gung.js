// 별다궁 공통: 2D 글자와 도형
const W=1080,H=1920,g=c.getContext('2d'),INK='#13211f',YL='#ffd23c',CO='#ff6b4a',CRM='#fff3dc',TEAL='#0e4f4c',PI=Math.PI;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,d)=>cl((t-a)/d),eo=x=>1-(1-x)**3,ei=x=>x*x,L=(a,b,k)=>a+(b-a)*k;
const pop=x=>x<=0?0:x>=1?1:1+2.2*(x-1)**3+1.2*(x-1)**2;
const ready=Promise.all([document.fonts.load('80px "Black Han Sans"',window.TXT||'가'),document.fonts.load('80px "Do Hyeon"',window.TXT||'가')]);
function at(x,y,s,r,f){g.save();g.translate(x,y);g.rotate(r||0);Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()}
function el(x,y,a,b,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,7)}
function rr(x,y,w,h,r,f,s,lw=9){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}}
function fill(q){g.fillStyle=q;g.fillRect(-200,-200,W+400,H+400)}
// *강조* 글자. o.a='left'
function tx(s,x,y,z,col,o={}){const f=z=>`${z}px "${o.f||'Black Han Sans'}","Noto Sans CJK KR"`;g.font=f(z);const raw=s.replace(/\*/g,'');let w=g.measureText(raw).width;const mx=o.max||960;if(w>mx){z*=mx/w;g.font=f(z);w=mx}
 g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';let X=o.a=='left'?x:x-w/2;
 for(const pass of o.o?[0,1]:[1]){let q=X;s.split('*').forEach((p,i)=>{if(!pass){g.strokeStyle=o.o;g.lineWidth=o.w||22;g.strokeText(p,q,y)}else{g.fillStyle=i%2?(o.hi||YL):col;g.fillText(p,q,y)}q+=g.measureText(p).width})}return w}
const line=(s,x,y,z,col,k,o={})=>{if(k>0)at(x,y,pop(k),o.r||0,()=>tx(s,0,0,z,col,o))};
function mark(x,y,s,r,ex){at(x,y,s,r,()=>{g.lineCap='round';g.lineJoin='round';const P=new Path2D();if(ex){P.moveTo(0,-150);P.lineTo(0,-62)}else{P.moveTo(-42,-118);P.bezierCurveTo(-42,-178,48,-178,46,-116);P.bezierCurveTo(44,-80,0,-86,0,-48)}
 g.strokeStyle=INK;g.lineWidth=56;g.stroke(P);el(0,0,31,31);g.fillStyle=INK;g.fill();g.strokeStyle=YL;g.lineWidth=31;g.stroke(P);el(0,0,18,18);g.fillStyle=YL;g.fill()})}
function spark(x,y,s,r,col=YL){at(x,y,s,r,()=>{g.beginPath();for(let j=0;j<8;j++){const a=j*PI/4,q=j%2?11:36;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke()})}
function pill(s,x,y,bgc=YL,col=INK,z=46){g.font=`${z}px "Do Hyeon"`;const w=g.measureText(s).width+70;rr(x-w/2,y-z*.82,w,z*1.64,z,bgc,INK,8);tx(s,x,y+2,z,col,{f:'Do Hyeon'})}
