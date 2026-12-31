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
# 장면 시작
A,B,C,D,E,F_,G,M_,H=0,3.5,6.9,11.8,15.6,19.7,23.9,30.6,35.5
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
def thud(t,v=1):add(t,sweep(150,40,.4,8),.8*v);add(t,noise(.2,16),.35*v)
def whoosh(t,v=.1):add(t,sweep(260,900,.22,4),v);add(t,noise(.2,12,1),v*.5)
def ding(t,v=.2):add(t,bell(84,.7),v);add(t+.11,bell(91,.9),v)
def groove(a,b,v=1):
    prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];i=0
    while a+i*.26<b:
        t=a+i*.26;c=prog[(i//8)%4];add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
def stamp(t,v=1):thud(t,.75*v);add(t,noise(.06,60,1),.3*v)
# A: 새해 아침, 일력을 뜯었더니 또 같은 목표
for i in range(8):add(A+i*.2,pluck([72,76,79,84,81,79,76,79][i]),.17);add(A+i*.2,kick if i%2==0 else hat,.22)
add(A+1.2,noise(.5,3,1),.16);thud(A+1.75,.8);whoosh(A+2.0,.12)
for i,q in enumerate([58,55,51]):add(A+2.0+i*.22,sq(hz(q),.2,3),.06)
# B: 도망가는 네모 칸
for i in range(6):add(B+i*.22,pluck([67,71,74,71,67,74][i],.25),.13)
for q in [1.35,1.85]:add(B+q,sweep(350,1300,.24,5),.24);add(B+q+.28,sweep(180,90,.12,16),.35)
for i,q in enumerate([55,51]):add(B+2.1+i*.25,sq(hz(q),.24,3),.05)
# C: 사다리 밑에서 점프, 점프
for i in range(4):add(C+i*.72,sweep(260,620,.26,6),.16);add(C+i*.72+.62,sweep(150,60,.15,14),.45)
for i in range(7):add(C+i*.72,pluck([48,46,44,43][i%4],.6),.2)
add(C+2.88,sweep(700,200,.4,4),.12);thud(C+3.33,.35);add(C+3.2,bell(70,.7),.15)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i,q in enumerate([1.35,1.8,2.25]):thud(D+q,.45);add(D+q,bell(79+i*4,.5),.2);tick(D+q,.6)
for i,q in enumerate([1.55,2.05,2.55]):whoosh(E+q-.42,.1);tick(E+q,.8);add(E+q,bell(83+i*2,.6),.18)
for i in range(13):add(F_+.1+i*.18,noise(.05,45),.22)
add(F_+2.45,noise(.35,9,1),.22);ding(F_+2.5,.22)
for i,n_ in enumerate([72,76,79,84]):add(F_+2.5+i*.07,bell(n_,1),.12)
# G: 전과 후
add(G,noise(1.8,1.2,1),.035);add(G+.05,sq(hz(46),1.4,1),.035)
whoosh(G+1.7,.16);happy(G+1.95,H,.6)
for i,q in enumerate([.95,1.95,2.95]):add(G+1.75+q,bell(76+i*3,.6),.14)
for i in range(3):ding(G+1.75+3.55+i*.22,.12)
# M: 달력에 동그라미 13개
for i in range(13):add(M_+.45+i*.1,bell(72+[0,2,4,7,9,12,14,16,19,21,24,26,28][i],.35),.1)
add(M_+2.7,bell(91,.7),.17)
# H: 예고
ding(H+.05,.12);thud(H+.55,.45)
for i,q in enumerate([60,56]):add(H+1.55+i*.22,sq(hz(q),.24,3),.05)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'새해 목표가, 또 취업!','ham',1.75),(A+2.0,'내년에도, 취업.','ham',1.4),
 (B+.08,'오늘 할 일, 취업하기.','ham',1.85),(B+2.1,'이걸 오늘 어떻게 해?','ham',1.25),
 (C+.08,'왜 시작이 안 될까?','ham',1.4),(C+1.55,'취업은 결과라, 할 일이 안 보여서야.','ham',3.1),
 (D+.05,'하나, 횟수 정하기.','ham',1.6),(D+2.1,'일주일에 세 번!','ham',1.6),
 (E+.05,'둘, 요일 정하기.','ham',1.45),(E+2.05,'월, 수, 금!','ham',1.8),
 (F_+.05,'셋, 끝난 기준 정하기.','ham',1.95),(F_+2.45,'제출 완료 뜨면, 끝!','ham',1.7),
 (G+.05,'전에는, 취업하기.','ham',1.6),(G+2.7,'월, 수, 금에, 공고 한 개 골라, 지원서 내기!','ham',3.9),
 (M_+.1,'그러면, 일월에만 열세 번.','ham',2.4),(M_+2.75,'오늘은, 요일만 정하기!','ham',2.05),
 (H+.05,'이 기술, 왜 쓰셨어요?','other',1.45),(H+1.6,'유명해서요...','ham',1.2)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
