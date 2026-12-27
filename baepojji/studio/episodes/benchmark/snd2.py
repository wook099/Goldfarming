import numpy as np,wave
R=44100;T=30.8;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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

mel=[72,76,79,76,81,79,76,None,74,77,81,77,79,76,72,None];bass=[48,48,53,55]
key=lambda t,v=.2:(add(t,noise(.035,130,1),v),add(t,sweep(420,240,.03,60),v*.7))
def happy(a,b,v=1):
    i=0
    while a+i*.2<b:
        t=a+i*.2;n=mel[i%16]
        if n:add(t,pluck(n),.2*v)
        add(t,pluck(bass[(i//4)%4]+(0 if i%2==0 else 16),.3),(.28 if i%2==0 else .09)*v)
        if i%4==0:add(t,kick,.33*v)
        add(t,hat,.05*v);i+=1
# 장면 시작: A0 B2.4 C4.8 D6.9 E9.4 F12.8
A,B,D,K,L_,M_=0,2.8,5.4,8.4,13.2,21.6
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
add(0,sweep(170,60,.4,8),.6)
for i in range(4):tick(i*.8,.4);tick(i*.8+.45,.22)
def attempt(s,n,ty,dl,step,big):
    add(s,bell(79+step,.5),.16)
    for i in range(n):key(s+.15+i*ty/n,.3)
    for i in range(6):
        add(s+i*.2,pluck([60,64,67,64,60,67][i]+step,.25),.13)
        if i%2==0:add(s+i*.2,kick,.26)
    for i,q in enumerate([58,55]):add(s+dl-.45+i*.17,sq(hz(q+step),.17,3),.08)
    for i in range(8):key(s+dl+i*.036,.22)
    add(s+dl+.3,sweep(200+60*step,45,.3+big*.4,7-3*big),.55+.5*big);add(s+dl+.3,noise(.2+big*.3,12-5*big),.2+.35*big)
attempt(B,9,1.0,1.85,0,0);attempt(D,9,1.05,1.9,4,.7)
# 원인: 무거운 것이 떨어진다
add(K+1.05,sweep(900,200,.3,1),.12);add(K+1.35,sweep(150,36,.8,5),1);add(K+1.35,noise(.35,11),.5)
def groove(a,b,v=1):
    prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];i=0
    while a+i*.26<b:
        t=a+i*.26;c=prog[(i//8)%4];add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
groove(K+2.2,L_);groove(L_,M_)
for i,q in enumerate([2.25,4.2,6.15]):
    add(L_+q,bell(76+i*3,.8),.2)
    for j in range(9):add(L_+q+.55+j*.095,noise(.05,60,1),.1)
add(M_+.6,noise(.3,9,1),.12);happy(M_+1.1,T-.25,.75)
for i,n_ in enumerate([72,76,79,84]):add(M_+1.1+i*.06,bell(n_,1),.15)
add(M_+7.45,bell(84,.6),.18)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.1,'자소서 지원 동기, 세 시간째 영 글자.','ham',2.6),
 (B+.15,'저는 어릴 때부터','ham',1.2),(B+1.42,'너무 뻔해...','ham',1.1),
 (D+.15,'월급이 필요해서요.','ham',1.25),(D+1.47,'너무 솔직해!','ham',1.4),
 (K+.1,'왜 안 써질까?','ham',1.2),(K+1.75,'처음부터 완벽하게 쓰려고 해서야.','ham',2.9),
 (L_+.1,'문장 말고, 세 칸만 채워 봐.','ham',2.1),(L_+2.3,'내가 겪은 불편.','ham',1.8),(L_+4.25,'그래서 해 본 일.','ham',1.8),(L_+6.2,'이 회사와 이어지는 점.','ham',2.1),
 (M_+1.1,'이어 붙이면, 첫 문단 완성!','ham',1.75),(M_+2.9,'학식 줄이 길어서, 대기 인원 앱을 만들었습니다. 이 경험을 예약 서비스에 쓰겠습니다.','ham',4.5),(M_+7.5,'오늘은 세 칸만!','ham',1.5)]
m=mix(m,[(t,say(x,who,n)) for t,x,who,n in LINES])
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
