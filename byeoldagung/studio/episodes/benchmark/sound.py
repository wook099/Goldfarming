# 본보기 소리: 밝은 음악 + 작은 통통 효과음 + 다궁이 목소리 (맨 아래 LINES)
import numpy as np,wave
R=44100;T=36.3;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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

A=[0,2.8,8.5,14.5,19.9,24.7,30.1,33.5,36.3]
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
# 음악: 96bpm 8분음표 (0.25초=1박 반), 끝까지 이어짐
be=.25;CH=[[60,64,67],[65,69,72],[57,60,64],[67,71,74]]
MEL=[79,76,None,72,76,None,79,None, 81,None,77,None,72,77,81,None, 76,None,72,69,None,72,76,None, 74,79,None,83,None,79,74,None]
for i in range(int(36.1/be)):
    t=i*be;c=CH[(i//8)%4];br=A[5]<=t<A[6] # 주의 장면은 조금 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.3)
    if i%4 in(2,3) or i%8==1:[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.09)
    ad(mus,t,noise(.02,150,1),.035)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if br and i%4==0:ad(mus,t,bell(c[2]+12,1),.09)
def chime(t,ns=(79,84),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
for t in A[1:8]:ad(fx,t-.03,pop_(300,700,.1),.16)
chime(.05,(84,79,76,72),.15)
for q in range(7):ad(fx,.35+q*.33,marim([91,88,86,84,83,81,79][q],.2),.09)   # 팔랑팔랑 내려옴
B=A[1];chime(B,(79,84),.13);ad(fx,B+.95,pop_(600,900,.07),.16)
for q in range(9):ad(fx,B+1.0+1.9*(q/9)**.6,marim(72+q*2,.2),.09)           # 숫자가 올라감
ad(fx,B+2.9,boing(230,.5),.22);chime(B+4.4,(77,81,84),.15)
C=A[2];chime(C,(76,79))
for q in range(12):ad(fx,C+.4+q*.3,pop_(420+18*q,600+18*q,.07),.1)          # 공기 알갱이
chime(C+2.4,(81,84),.14);chime(C+4.2,(79,84,88),.17);ad(fx,C+4.3,pop_(400,800,.1),.16)
E_=A[3];chime(E_,(72,76));ad(fx,E_+1.55,boing(250,.4),.2)
for q in range(10):ad(fx,E_+1.8+q*.25,marim(88 if q%2 else 84,.15),.08)
chime(E_+3.2,(79,84,88),.16);ad(fx,E_+4.25,pop_(500,350,.08),.18)
P=A[4]
for q in range(4):ad(fx,P+.3+q*.23,marim(88-q*3,.18),.1)
ad(fx,P+1.25,pop_(900,500,.09),.28);ad(fx,P+1.27,boing(420,.4),.24);ad(fx,P+2.0,pop_(500,380,.07),.16);chime(P+2.1,(76,79),.14);chime(P+3.5,(79,84,88),.16)
H=A[5];chime(H,(72,69),.14);ad(fx,H+1.35,sweep(150,55,.3,12),.4);ad(fx,H+1.37,boing(170,.5),.2);chime(H+3.4,(76,72),.14);ad(fx,H+3.5,pop_(400,700,.1),.16)
K=A[6]
for q in range(6):ad(fx,K+.2+q*.52,boing(330+30*(q%2),.22),.08)
chime(K+.9,(76,79,84,88),.18);ad(fx,K+1.6,pop_(400,800,.1),.18)
G=A[7]
for q in range(5):ad(fx,G+.2+q*.45,pop_(420+60*(q%2),640,.08),.11)
chime(G+2.05,(84,88),.17)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(.03,'고층에서 떨어진 동전, 맞으면 죽을까?','gung',2.7),
 (B+.03,'사백사십삼 미터에서!','gung',1.35),(B+1.43,'공기가 없다면?','gung',1.4),(B+2.93,'시속 삼백삼십오 킬로!','gung',1.4),(B+4.43,'근데 공기가 있죠!','gung',1.2),
 (C+.03,'빨라질수록, 공기가 막아요.','gung',2.3),(C+2.43,'미는 힘이 무게랑 비기면,','gung',1.7),(C+4.23,'더는, 안 빨라져요!','gung',1.7),
 (E_+.03,'같이 떨어뜨리면?','gung',1.45),(E_+1.58,'공기 속에선 십오 미터쯤부터,','gung',1.6),(E_+3.23,'시속 사십 킬로 그대로!','gung',2.1),
 (P+.03,'빌딩에서 온 동전이,','gung',1.2),(P+1.28,'콩!','gung',.8),(P+2.13,'이마 딱밤 정도예요.','gung',1.35),(P+3.53,'아프지만 안 죽어요!','gung',1.25),
 (H+.03,'하지만!','gung',1.3),(H+1.38,'무거운 물건은 정말 위험!','gung',2.0),(H+3.43,'작은 공구도 목숨이 위험해요.','gung',1.95),
 (K+.03,'동전을 늦춘 건,','gung',.85),(K+.93,'공기 브레이크! 그래도 던지면 안 돼요.','gung',2.45),
 (G+.03,'비행기 창문은, 왜 둥글까?','gung',2.7)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=np.clip(mix(m,V),-1,1)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
