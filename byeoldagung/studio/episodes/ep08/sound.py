# 8편 소리: 자장가 느낌의 밝은 세 박자 음악 + 작은 통통 효과음 + 다궁이 목소리
import numpy as np,wave
R=44100;T=37.2;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(8)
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

A=[0,2.8,7.6,13.4,19.2,24.8,29.6,34.4,37.2]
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
# 음악: 세 박자(8분음표 0.2초, 6개가 한 마디), 바장조. 오르골 자장가지만 밝고 통통하게
be=.2;CH=[[53,57,60],[58,62,65],[55,58,62],[60,64,67]]
MEL=[81,None,84,81,None,77, 79,None,82,86,None,82, 79,82,None,86,84,None, 79,None,76,79,82,None,
     84,None,81,77,None,81, 82,81,None,79,77,None, 74,None,77,82,None,79, 76,79,None,84,None,None]
for i in range(int(37.0/be)):
    t=i*be;c=CH[(i//6)%4]
    if i%6==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.26)
    if i%6 in(2,4):[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%6==3:ad(mus,t,noise(.06,45,1),.07)
    if i%2==0:ad(mus,t,noise(.02,150,1),.03)
    n=MEL[i%48]
    if n:ad(mus,t,marim(n),.17);ad(mus,t,bell(n+12,.5),.03)
    if i%12==0:ad(mus,t,bell(c[2]+12,1.2),.08)
def chime(t,ns=(79,83),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
def hop(t,v=.24):ad(fx,t,boing(340,.4),v);ad(fx,t+.01,pop_(500,950,.09),v*.8)   # 움찔!
for t in A[1:8]:ad(fx,t-.03,pop_(300,700,.1),.15)
chime(.05,(84,81),.1);hop(.95,.28)
B=A[1];chime(B,(77,81),.13)
for q in range(7):ad(fx,B+1.75+q*.2,pop_(420+40*q,760+50*q,.08),.16)         # 한 명씩 움찔
chime(B+3.1,(77,81,84,89),.17)
C=A[2]
for q in range(8):ad(fx,C+.5+q*.28,pop_(700-35*q,520-28*q,.08),.09)          # 힘이 스르르
ad(fx,C+2.9,marim(74,.25),.16);ad(fx,C+3.1,marim(70,.25),.16);ad(fx,C+3.25,pop_(400,800,.1),.14)
E_=A[3]
for q in range(8):ad(fx,E_+.3+q*.3,pop_(520+40*(q%2),640+40*(q%2),.07),.08)
for q in range(5):ad(fx,E_+2.9+q*.07,marim(89-q*3,.18),.1)
hop(E_+3.25,.28);ad(fx,E_+3.4,pop_(400,800,.1),.14)
P=A[4];chime(P,(77,81),.13);ad(fx,P+.5,sweep(300,520,.5,4),.07);hop(P+2.5,.26);ad(fx,P+2.75,boing(250,.45),.14);ad(fx,P+3.6,pop_(400,750,.1),.15)
H=A[5]
for q in range(3):ad(fx,H+.15+q*.62,pop_(380+70*q,720+90*q,.1),.18)
for q in range(3):hop(H+2.5+q*.95,.15)
K=A[6];chime(K+.8,(77,81,84,89),.19);ad(fx,K+2.3,pop_(400,800,.1),.16)
for q in range(2):ad(fx,K+1.65+q*1.91,boing(300,.3),.12)
G=A[7];chime(G,(84,81,77),.13)
for q in range(3):ad(fx,G+q*1.1+.02,pop_(420,760,.1),.15);ad(fx,G+q*1.1+.68,boing(280,.25),.1) if q<2 else None
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(.03,'잠들 때, 왜 움찔할까?','gung',2.6),
 (B+.03,'나만 움찔하나?','gung',1.5),(B+1.63,'열 명 중, 예닐곱 명!','gung',3.0),
 (C+.03,'잠들면, 몸이 스르르 풀려요.','gung',2.8),(C+2.93,'뇌가 가끔, 오해한대요.','gung',2.7),
 (E_+.03,'진짜로는, 침대 위인데,','gung',2.8),(E_+2.93,'꽉 잡아! 하고, 움찔!','gung',2.7),
 (P+.03,'깨어 있기에서, 잠들기로,','gung',2.4),(P+2.53,'바뀌다, 삐끗한대요.','gung',2.9),
 (H+.03,'커피, 스트레스, 잠 부족!','gung',2.4),(H+2.53,'더 자주, 움찔할 수 있어요.','gung',2.2),
 (K+.03,'움찔은,','gung',.75),(K+.83,'잠드는 길의, 덜컹!','gung',3.0),
 (G+.03,'달리는 기차에서 점프하면, 왜 제자리일까?','gung',2.7)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=np.clip(mix(m,V),-1,1)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
