# 7편 소리: 새해 느낌의 밝은 음악 + 작은 통통 효과음 + 다궁이 목소리
import numpy as np,wave
R=44100;T=34.0;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(7)
def add(t,x,v=1):
    i=int(t*R);x=x[:max(0,N-i)];m[i:i+len(x)]+=x*v
tt=lambda d:np.arange(int(d*R))/R
hz=lambda n:440*2**((n-69)/12)
def pluck(n,d=.35):
    t=tt(d);f=hz(n);return (np.sin(6.283*f*t)+.35*np.sin(6.283*f*4*t)*np.exp(-t*30)+.2*np.sin(12.566*f*t))*np.exp(-t*11)*np.minimum(1,t*400)
def bell(n,d=1.6):
    t=tt(d);f=hz(n);return (np.sin(6.283*f*t)+.3*np.sin(6.283*f*2.76*t)*np.exp(-t*8))*np.exp(-t*3)*np.minimum(1,t*300)
def sweep(a,b,d,e=6):
    t=tt(d);f=a*(b/a)**(t/d);return np.sin(6.283*np.cumsum(f)/R)*np.exp(-t*e)
def noise(d,e,hp=0):
    x=rng.standard_normal(int(d*R));
    if hp:x=np.diff(x,prepend=0)*.7
    else:x=np.convolve(x,np.ones(24)/24,'same')*3
    return x*np.exp(-tt(d)*e)
def sq(f,d,e=0):
    t=tt(d);return np.tanh(3*np.sin(6.283*f*t))*np.exp(-t*e)*np.minimum(1,t*300)*np.minimum(1,(d-t)*100)
kick=sweep(150,45,.25,14);hat=noise(.05,90,1);snare=noise(.16,26,1)

A=[0,2.8,8.4,14.8,21.0,26.6,31.2,34.0]
mus=np.zeros(N);fx=np.zeros(N)
def ad(b,t,x,v):
    i=int(max(0,t)*R);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*v
def uke(n,d=.5):
    t=tt(d);f=hz(n);return sum(np.sin(6.283*f*h*t)*np.exp(-t*(6+3*h))/h for h in(1,2,3,4))*np.minimum(1,t*500)
def marim(n,d=.4):
    t=tt(d);f=hz(n);return (np.sin(6.283*f*t)*np.exp(-t*9)+.35*np.sin(6.283*3.9*f*t)*np.exp(-t*32))*np.minimum(1,t*600)
def pop_(a=380,b=900,d=.09):
    t=tt(d);f=a*(b/a)**(t/d);return np.sin(6.283*np.cumsum(f)/R)*np.sin(np.pi*t/d)**.6
def boing(f=300,d=.45):
    t=tt(d);q=f*(1+.35*np.exp(-t*7)*np.sin(6.283*11*t))*(1+.5*np.exp(-t*20));return np.sin(6.283*np.cumsum(q)/R)*np.exp(-t*6)*np.minimum(1,t*200)
# 음악: 8분음표 0.25초, 솔장조. 종소리로 새해 느낌
be=.25;CH=[[55,59,62],[60,64,67],[64,67,71],[62,66,69]]
MEL=[74,None,79,78,79,None,83,None, 84,83,None,79,76,None,79,None, 83,None,79,None,76,78,79,None, 81,None,78,74,None,78,81,None]
for i in range(int(33.8/be)):
    t=i*be;c=CH[(i//8)%4];br=A[2]<=t<A[2]+3.2 # 지난 실패를 내려놓는 장면은 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.28)
    if i%4 in(1,2) or i%8==7:[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.08)
    ad(mus,t,noise(.02,150,1),.03)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if i%16==0 or (br and i%4==0):ad(mus,t,bell(c[2]+12,1.2),.08)
def chime(t,ns=(79,83),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
for t in A[1:7]:ad(fx,t-.03,pop_(300,700,.1),.16)
ad(fx,.55,sweep(400,900,.3,6),.1);chime(1.1,(79,83,86,91),.18)                # 달력이 넘어감
B=A[1];ad(fx,B+.5,sweep(400,900,.3,6),.09);chime(B+.95,(79,83),.14)
for q in range(8):ad(fx,B+1.1+q*.16,pop_(480+30*q,700+30*q,.06),.09)          # 신호가 뇌로
ad(fx,B+2.5,sweep(350,800,.5,4),.09);chime(B+3.2,(79,83,86),.17)              # 새 장이 펼쳐짐
C=A[2]
for q in range(3):ad(fx,C+.35+q*.4,pop_(400,620,.08),.14);ad(fx,C+.9+q*.4,boing(230-15*q,.3),.13)
ad(fx,C+1.8,sweep(300,600,.4,5),.1);chime(C+3.2,(79,83,86,91),.18);ad(fx,C+3.5,pop_(400,800,.1),.14)
E_=A[3];chime(E_,(74,79));ad(fx,E_+1.85,sweep(400,900,.3,6),.1)
for q in range(8):ad(fx,E_+2.3+q*.07,marim([79,81,83,86][q%4],.2),.08)        # 꽃이 핌
for q in range(7):ad(fx,E_+3.6+q*.1,marim(74+q*2,.2),.1)
chime(E_+4.3,(83,86,91),.16)
P=A[4];ad(fx,P+.45,pop_(350,600,.1),.16);ad(fx,P+2.1,boing(300,.35),.16);ad(fx,P+2.5,pop_(400,750,.1),.16);ad(fx,P+3.0,boing(340,.35),.16);chime(P+3.5,(79,83,86,91),.17)
K=A[5];chime(K,(74,79),.13);chime(K+.8,(79,83,86,91),.19);chime(K+2.4,(83,86),.14);ad(fx,K+2.8,pop_(400,800,.1),.16)
G=A[6];chime(G,(83,79,74),.13);ad(fx,G+1.3,boing(330,.45),.22);ad(fx,G+1.32,pop_(500,900,.09),.18)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(.03,'새해만 되면, 왜 새사람이 될 것 같을까?','gung',2.7),
 (B+.03,'달력이 넘어가면,','gung',2.1),(B+2.23,'뇌는, 새 장을 기대해요.','gung',3.2),
 (C+.03,'지난 실패는, 앞 장에 두고,','gung',3.0),(C+3.23,'다시 해볼 마음이 커져요!','gung',3.0),
 (E_+.03,'똑같은 삼월 이십일인데,','gung',1.7),(E_+1.83,'봄의 첫날이라 부르니,','gung',1.6),(E_+3.53,'세 배 넘게 골랐어요!','gung',2.5),
 (P+.03,'헬스장, 새해엔 더 가는데,','gung',2.1),(P+2.23,'새 주, 새 학기엔 더 많이!','gung',3.2),
 (K+.03,'이름하여,','gung',.75),(K+.83,'새 출발 효과!','gung',1.5),(K+2.43,'시작점은, 내가 정해요.','gung',2.0),
 (G+.03,'잠들 때, 왜 움찔할까?','gung',2.5)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=np.clip(mix(m,V),-1,1)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
