# 6편 소리: 밝은 음악 + 작은 통통 효과음 + 다궁이 목소리 (맨 아래 LINES)
import numpy as np,wave
R=44100;T=31.1;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(6)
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

A=[0,2.6,9.2,13.7,18.3,23.5,28.2,31.1]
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
# 음악: 8분음표 0.25초, 끝까지 이어짐. 비행하듯 올라가는 멜로디
be=.25;CH=[[65,69,72],[60,64,67],[62,65,69],[58,62,65]]
MEL=[72,None,77,79,81,None,84,None, 79,None,76,72,None,76,79,None, 74,None,77,81,None,77,74,None, 70,74,None,77,79,None,76,None]
for i in range(int(30.9/be)):
    t=i*be;c=CH[(i//8)%4];br=A[2]+1.9<=t<A[3] # 힘이 몰리는 장면은 조금 차분하게
    if i%4==0:ad(mus,t,uke(c[0]-12,.6),.34);ad(mus,t,sweep(110,50,.18,18),.28)
    if i%4==2 or i%8 in(3,5):[ad(mus,t+q*.012,uke(n,.35),.12) for q,n in enumerate(c)]
    if i%4==2:ad(mus,t,noise(.06,45,1),.08)
    ad(mus,t,noise(.02,150,1),.03)
    n=MEL[i%32]
    if n and not br:ad(mus,t,marim(n),.2)
    if br and i%4==0:ad(mus,t,bell(c[2]+12,1),.09)
def chime(t,ns=(79,84),v=.16):[ad(fx,t+q*.07,marim(n,.6),v) for q,n in enumerate(ns)]
for t in A[1:7]:ad(fx,t-.03,pop_(300,700,.1),.16)
chime(.05,(77,81,84),.15)
for t in(.45,1.25,1.85):ad(fx,t,boing(330,.3),.12)                          # 창 모양이 바뀜
B=A[1]
for q in range(9):ad(fx,B+.35+q*.2,pop_(480+25*(q%4),700+25*(q%4),.06),.08)  # 공기 알갱이
chime(B+2.2,(77,81),.14);ad(fx,B+2.3,boing(200,.5),.18);chime(B+4.2,(77,81,84,89),.16);ad(fx,B+4.5,pop_(400,800,.1),.14)
C=A[2];chime(C,(77,74))
for q in range(6):ad(fx,C+.6+q*.2,marim(84-q,.18),.08)
ad(fx,C+1.9,boing(240,.5),.22)
for q in range(8):ad(fx,C+2.2+q*.25,pop_(500,420,.06),.09)
E_=A[3];ad(fx,E_+.3,sweep(400,900,.35,5),.1);chime(E_+.8,(77,81,84,89),.15);chime(E_+1.5,(81,84),.14)
for q in range(9):ad(fx,E_+2.0+q*.25,marim([77,79,81,84,81,79,77,81,84][q],.25),.08)
P=A[4]
for q in range(5):ad(fx,P+.2+q*.95,boing(280,.4),.14);ad(fx,P+.68+q*.95,pop_(620,380,.09),.1)
for q in range(5):ad(fx,P+2.5+q*.4,pop_(900-60*q,600-40*q,.04),.12)         # 금이 조금씩 (작은 톡톡)
K=A[5]
for q in range(5):ad(fx,K+.35+q*.16,marim([77,79,81,84,89][q],.3),.13)
chime(K+1.7,(77,81,84,89),.18);ad(fx,K+2.4,pop_(400,800,.1),.18)
G=A[6];chime(G,(81,84),.14);ad(fx,G+.7,sweep(500,1000,.3,6),.1);chime(G+1.35,(84,89,93),.17)
r=lambda x:np.sqrt((x**2).mean());print('music',round(r(mus),3),'fx',round(r(fx),3))
m=mus+fx*1.0;m[-int(.4*R):]*=np.linspace(1,0,int(.4*R));m=np.tanh(m*1.1);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(.03,'비행기 창문은, 왜 둥글까?','gung',2.5),
 (B+.03,'바깥 공기가 옅어요.','gung',2.1),(B+2.23,'안쪽 공기가, 벽을 밀어요.','gung',1.9),(B+4.23,'가로세로 일 미터에, 약 오 톤!','gung',2.3),
 (C+.03,'벽에 네모 구멍을 내면?','gung',1.8),(C+1.93,'힘이 모서리로 몰려요!','gung',2.5),
 (E_+.03,'모서리가 둥글면?','gung',1.4),(E_+1.53,'힘이 부드럽게 돌아가요.','gung',3.0),
 (P+.03,'날 때마다, 부풀었다 줄었다.','gung',2.1),(P+2.23,'네모는, 금이 가기 쉬워요.','gung',2.9),
 (K+.03,'모서리를 둥글게!','gung',1.6),(K+1.73,'힘을 골고루!','gung',2.9),
 (G+.03,'새해만 되면, 왜 새사람이 될 것 같을까?','gung',2.7)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=np.clip(mix(m,V),-1,1)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
