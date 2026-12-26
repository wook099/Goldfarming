# 1편 소리: 밝은 음악 + 작은 통통 효과음. 바람, 쇳소리, 목소리 없음
import numpy as np,wave
R=44100;T=35.5;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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

A=[0,2.8,7.4,14.4,19.4,24.0,30.0,32.7,35.5]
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
be=.25;CH=[[60,64,67],[57,60,64],[65,69,72],[67,71,74]]
MEL=[76,None,79,76,72,None,74,76, 72,None,76,72,69,None,71,72, 77,None,81,77,72,None,76,77, 79,None,83,79,74,None,76,74]
for i in range(int(35/be)):
    t=i*be;c=CH[(i//8)%4];br=A[5]<=t<A[5]+4 # 안심 장면은 조금 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.3)
    if i%4 in(2,3) or i%8==1:[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.09)
    ad(mus,t,noise(.02,150,1),.035)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if br and i%4==0:ad(mus,t,bell(c[2]+12,1),.09)
def chime(t,ns=(79,84),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
for t in A[1:8]:ad(fx,t-.03,pop_(300,700,.1),.16)
chime(.05,(84,81,77,72),.15)
for q in range(8):ad(fx,.4+q*.28,pop_(520-q*22,420-q*20,.07),.13)      # 파닥파닥
t=tt(2.4);ad(fx,3.8,np.sin(6.283*np.cumsum(900*(300/900)**(t/2.4))/R)*np.minimum(1,t*8)*np.minimum(1,(2.4-t)*8),.055) # 슈웅
ad(fx,6.27,boing(240),.2);chime(6.4,(76,81))
B=A[2];chime(B);ad(fx,B+1.45,boing(420,.35),.24);ad(fx,B+2.4,pop_(260,480,.09),.2);chime(B+3,(74,72),.14);ad(fx,B+4.4,sweep(150,55,.3,12),.4);ad(fx,B+4.42,boing(190,.5),.22);chime(B+4.95,(72,),.15);chime(B+5.45,(69,),.15);chime(B+5.6,(76,79),.12)
C=A[3];chime(C)
for q in range(14):ad(fx,C+.4+q*.32,pop_([420,520,470,610,560][q%5],[620,700,640,820,760][q%5],.11),.1)
P=A[4];chime(P)
for q in range(8):ad(fx,P+.2+q*.5,marim(88 if q%2 else 91,.12),.09)
ad(fx,P+1.5,pop_(700,1100,.07),.2)
for q in range(8):ad(fx,P+3+q*.09,marim(67+q*2,.2),.1)
D=A[5];chime(D+.05,(72,76,79),.15);ad(fx,D+1.55,uke(88,.25),.2);ad(fx,D+1.6,pop_(900,500,.09),.16);chime(D+1.9,(79,),.13)
ad(fx,D+3.98,noise(.05,70),.3);ad(fx,D+4.0,sweep(190,80,.18,20),.38);ad(fx,D+4.09,pop_(260,200,.07),.25);chime(D+4.55,(72,76,79,84),.17)
E_=A[6]
for q in range(6):ad(fx,E_+.12+q*.42,boing(330+30*(q%2),.22),.1)
chime(E_+1,(79,84,88,91),.18)
G=A[7]
for q in range(5):ad(fx,G+.2+q*.5,boing(280+90*(q%2),.32),.12)
chime(G+2.05,(83,88),.18)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
