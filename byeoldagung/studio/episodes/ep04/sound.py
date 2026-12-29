# 4편 소리: 밝은 음악 + 작은 통통 효과음. 바람, 쇳소리, 목소리 없음
import numpy as np,wave
R=44100;T=38.4;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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

A=[0,2.8,7.4,12.4,18.4,24.0,28.4,32.6,35.6,38.4]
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
be=.25;CH=[[65,69,72],[60,64,67],[62,65,69],[67,71,74]]
MEL=[77,None,81,None,84,81,None,77, 76,None,79,76,None,72,76,None, 74,77,None,81,None,77,74,None, 79,None,83,None,81,79,None,None]
for i in range(int(38/be)):
    t=i*be;c=CH[(i//8)%4];br=A[3]<=t<A[4] # 뼈 길 장면은 조금 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.3)
    if i%4 in(2,3) or i%8==1:[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.09)
    ad(mus,t,noise(.02,150,1),.035)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if br and i%4==0:ad(mus,t,bell(c[2]+12,1),.09)
def chime(t,ns=(79,84),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
def low(t,n=6,d=.16,v=.1):[ad(fx,t+q*d,marim([48,53,55,53][q%4],.35),v) for q in range(n)] # 낮은 뼈 소리: 작은 마림바
for t in A[1:9]:ad(fx,t-.03,pop_(300,700,.1),.16)
chime(.05,(72,77,81,84),.15)
for q in range(4):ad(fx,.6+q*.5,pop_(520,640,.07),.1)
B=A[1]
for q in range(5):ad(fx,B+.2+q*.3,pop_(360+40*(q%2),560,.08),.13)
ad(fx,B+1.75,pop_(700,1000,.07),.2)
for q in range(4):ad(fx,B+1.95+q*.22,marim(88+q%2*3,.15),.09)
ad(fx,B+2.9,boing(300,.5),.22);chime(B+3.0,(74,69),.14)
C=A[2];chime(C,(77,81));chime(C+1.6,(79,),.13)
for q in range(9):ad(fx,C+1.35+q*.27,pop_(480+25*q,640+25*q,.07),.11)   # 공기 길 통통
chime(C+3.75,(81,84,88),.16)
E_=A[3];chime(E_,(72,77));low(E_+.6,30,.17,.1);chime(E_+1.7,(81,84),.15);chime(E_+3.6,(69,77),.14)
P=A[4];ad(fx,P+.12,pop_(300,500,.1),.2);ad(fx,P+.52,pop_(240,420,.1),.2);chime(P+.95,(77,81),.13)
ad(fx,P+2.3,pop_(400,1000,.13),.26);ad(fx,P+2.68,boing(230,.5),.24);chime(P+4.0,(74,71),.14)
H=A[5];chime(H,(79,84),.16)
for q in range(4):ad(fx,H+.3+q*.42,marim(88+q%2*3,.15),.1)
chime(H+2.1,(74,),.14);chime(H+3.0,(77,81,84),.17)
Y=A[6];chime(Y,(76,79));ad(fx,Y+.35,pop_(500,280,.12),.2);low(Y+1.7,14,.17,.12);chime(Y+2.3,(81,88),.15)
K=A[7]
for q in range(5):ad(fx,K+.2+q*.52,boing(330+30*(q%2),.22),.08)
chime(K+.9,(77,81,84,89),.18);ad(fx,K+1.5,pop_(400,800,.1),.18)
G=A[8]
for q in range(7):ad(fx,G+.2+q*.33,marim([91,89,88,86,84,83,81][q],.2),.09)
chime(G+2.05,(84,89),.17)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
