# 2편 소리: 밝은 음악 + 작은 통통 효과음. 바람, 쇳소리, 목소리 없음
import numpy as np,wave
R=44100;T=35.0;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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

A=[0,2.8,7.6,12.4,17.0,24.4,29.0,32.2,35.0]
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
MEL=[72,None,76,79,None,76,74,72, 77,None,76,72,None,69,72,None, 76,None,72,69,None,72,76,77, 79,None,74,71,None,74,79,None]
for i in range(int(34.6/be)):
    t=i*be;c=CH[(i//8)%4];br=A[4]<=t<A[5] # 실험 장면은 조금 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.3)
    if i%4 in(2,3) or i%8==1:[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.09)
    ad(mus,t,noise(.02,150,1),.035)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if br and i%4==0:ad(mus,t,bell(c[2]+12,1),.09)
def chime(t,ns=(79,84),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
for t in A[1:8]:ad(fx,t-.03,pop_(300,700,.1),.16)
chime(.05,(79,76,81,72),.15)
for q in range(5):ad(fx,.35+q*.5,boing(300+60*(q%2),.4),.15)          # 휘청휘청
B=A[1];ad(fx,B+1.35,pop_(500,300,.08),.2);chime(B+1.75,(72,),.14);ad(fx,B+1.5,boing(260,.6),.22);chime(B+2.1,(69,),.14);ad(fx,B+3.1,boing(300,.4),.12)
C=A[2];chime(C);ad(fx,C+.6,pop_(400,650,.14),.16);ad(fx,C+1.9,pop_(500,300,.08),.2);chime(C+2.7,(76,79,84),.17)
E_=A[3];chime(E_,(74,72));ad(fx,E_+.45,pop_(400,650,.14),.14);ad(fx,E_+1.75,pop_(500,300,.08),.2);ad(fx,E_+1.95,boing(420,.6),.26);chime(E_+2.25,(71,),.14);ad(fx,E_+2.9,boing(360,.5),.18);ad(fx,E_+3.7,boing(320,.4),.12)
P=A[4];chime(P,(76,83))
for q in range(5):ad(fx,P+q*.52+.21,pop_(420+q*50,700+q*60,.09),.2);ad(fx,P+q*.52+.02,marim(72+q*2,.2),.09)
chime(P+2.75,(74,),.14);ad(fx,P+3.95,pop_(500,300,.08),.2);ad(fx,P+4.1,boing(420,.6),.24)
for q in range(6):ad(fx,P+4.6+q*.06,marim(67+q,.2),.08);ad(fx,P+5.3+q*.07,marim(72+q*2,.2),.1)
D=A[5];chime(D,(72,76),.14);ad(fx,D+1.6,boing(380,.5),.2);chime(D+1.75,(69,),.14);ad(fx,D+3,pop_(400,800,.1),.18)
K=A[6]
for q in range(6):ad(fx,K+.2+q*.5,boing(330+30*(q%2),.22),.09)
chime(K+.9,(79,84,88,91),.18);ad(fx,K+1.6,pop_(400,800,.1),.18)
G=A[7]
for q in range(3):ad(fx,G+.1+q*.3,pop_(360+q*40,520+q*40,.08),.16)
ad(fx,G+1.0,boing(260,.5),.18);chime(G+2.05,(83,88),.18)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
