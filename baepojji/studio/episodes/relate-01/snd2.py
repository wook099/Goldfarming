import numpy as np,wave
R=44100;T=20.8;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_=0,2.8,5.4,8.2,11.2,15.8
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
add(0,sweep(170,60,.4,8),.6)
for i in range(4):tick(i*.8,.4);tick(i*.8+.45,.22)
for i,n in enumerate([60,59,58]):add(.3+i*.5,sq(hz(n),.32,4),.05)
def attempt(s,n,ty,dl,step,big):
    add(s,bell(79+step,.5),.16)
    for i in range(n):key(s+.15+i*ty/n,.3)
    for i in range(6):
        add(s+i*.2,pluck([60,64,67,64,60,67][i]+step,.25),.13)
        if i%2==0:add(s+i*.2,kick,.26)
    for i,q in enumerate([58,55]):add(s+dl-.45+i*.17,sq(hz(q+step),.17,3),.08)
    for i in range(8):key(s+dl+i*.036,.22)
    add(s+dl+.3,sweep(200+60*step,45,.3+big*.4,7-3*big),.55+.5*big);add(s+dl+.3,noise(.2+big*.3,12-5*big),.2+.35*big)
attempt(B,9,1.0,1.85,0,0);attempt(C,11,1.2,2.05,2,.3);attempt(D,9,1.05,1.9,4,1)
for i in range(6):tick(E+i*.8,.22)
for i,n in enumerate([48,51,55]):add(E,sq(hz(n),1.6,1.6),.035)
for i,n in enumerate([67,63,60]):add(E+3.7+i*.2,pluck(n,.5),.14)
for i in range(22):key(F_+.2+i*.113,.22)
for i in range(12):add(F_+.2+i*.22,pluck([60,64,62,65,64,67,65,69,67,71,72,74][i],.3),.15)
for i,n in enumerate([72,76,79,84]):add(F_+3.0+i*.06,bell(n,1.2),.17)
happy(F_+3.0,T-.25,.9)
add(F_+3.7,noise(.12,20,1),.12);add(T-.3,bell(84,.3),.12)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.1,'자소서 지원 동기, 세 시간째 영 글자.','ham',2.6),
 (B+.15,'저는 어릴 때부터','ham',1.2),(B+1.42,'너무 뻔해...','ham',1.1),
 (C+.15,'귀사의 무궁한 발전을','ham',1.4),(C+1.62,'이건 축사잖아!','ham',1.1),
 (D+.15,'월급이 필요해서요.','ham',1.25),(D+1.47,'너무 솔직해!','ham',1.4),
 (E+.15,'저기, 나도 세 시간째 깜빡이는 중이거든?','other',2.75),(E+3.05,'제발 한 글자만 써 주라.','other',1.5),
 (F_+.15,'불편한 걸 보면, 직접 고치고 싶었습니다.','ham',2.75),(F_+3.0,'잘 쓰려 말고, 한 문장부터!','ham',1.9)]
m=mix(m,[(t,say(x,who,n)) for t,x,who,n in LINES])
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
