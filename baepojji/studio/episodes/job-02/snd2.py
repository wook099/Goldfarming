import numpy as np,wave
R=44100;T=35.9;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_,G,H=0,2.9,6.6,12.8,16.3,21.4,26.0,33.2
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
def thud(t,v=1):add(t,sweep(150,40,.4,8),.8*v);add(t,noise(.2,16),.35*v)
def whoosh(t,v=.1):add(t,sweep(260,900,.22,4),v);add(t,noise(.2,12,1),v*.5)
def groove(a,b,v=1):
    prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];i=0
    while a+i*.26<b:
        t=a+i*.26;c=prog[(i//8)%4];add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
# A: 강의가 우수수 쌓인다
thud(0,.7)
for i in range(5):thud(.45+i*.17,.55+.09*i)
for i,q in enumerate([60,56,53]):add(1.5+i*.22,sq(hz(q),.24,3),.06)
# B: 할인 카운트다운, 결제
for i in range(9):tick(B+i*.3,.35)
for i in range(4):add(B+i*.3,sq(hz(76 if i%2 else 81),.12,6),.05)
for i in range(6):add(B+1.3+i*.2,pluck([60,64,67,72,76,79][i],.25),.14)
add(B+2.75,bell(88,.8),.2);add(B+2.83,bell(93,.9),.2);thud(B+2.75,.4)
# C: 느긋한 소파, 그리고 정적
groove(C+.1,C+3.6,.8)
for i in range(5):add(C+1.5+i*.5,noise(.06,50,1),.12)
thud(C+3.75,1);add(C+3.75,sweep(900,120,.35,3),.12)
for i,q in enumerate([55,54,53]):add(C+4.3+i*.4,sq(hz(q),.34,4),.04)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i in range(11):whoosh(D+.85+i*.085,.05)
add(D+2.1,bell(88,.8),.18)
add(E+1.35,sweep(1200,90,.25,5),.25);tick(E+1.35,.5)
for i in range(3):
    for j in range(8):key(E+1.9+i*.8+j*.075,.16)
    add(E+2.52+i*.8,bell(79+i*4,.6),.14)
for q in(.7,1.02):tick(F_+q,.6)
add(F_+1.25,sq(hz(52),.3,4),.08);add(F_+2.5,bell(84,.6),.15);whoosh(F_+2.75,.1)
# G: 전과 후
for i,q in enumerate([57,53]):add(G+.1+i*.3,pluck(q,.6),.2)
happy(G+2.35,H,.75);thud(G+2.35,.4)
for i,q in enumerate([72,76,79,84]):add(G+2.35+i*.06,bell(q,1),.15)
for i in range(3):add(G+3.2+i*.12,bell(79+i*4,.4),.08)
add(G+5.35,bell(84,.6),.18)
# H: 얼어붙음
add(H,bell(79,.6),.16);add(H+1.55,sweep(2400,300,.5,5),.16);thud(H+1.55,.6)
for i in range(6):add(H+1.6+i*.05,bell(96+i*2,.5),.05)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.1,'강의 열두 개 결제, 완강은 영 개.','ham',2.6),
 (B+.1,'할인, 오늘까지!','other',1.15),(B+1.32,'이번엔 진짜 듣는다!','ham',1.4),
 (C+.1,'왜 실력이 안 늘까?','ham',1.2),(C+1.35,'보기만 해도, 공부한 느낌이 나서야.','ham',2.3),(C+3.8,'그런데, 혼자 만든 건 없어.','ham',2.2),
 (D+.1,'강의 하나만 남기기.','ham',1.9),(D+2.12,'지금 만들고 싶은 것으로!','ham',1.35),
 (E+.1,'한 챕터 보면 끄고.','ham',1.6),(E+1.9,'안 보고 만들기.','ham',1.6),
 (F_+.05,'막힌 곳만 다시 보기.','ham',1.2),(F_+1.3,'버튼이 왜 안 되지?','ham',1.2),(F_+2.6,'버튼 연결 부분만, 다시 보기.','ham',1.95),
 (G+.1,'전에는 강의 열두 개, 수강률 영 퍼센트.','ham',2.25),(G+2.45,'지금은 강의 하나, 직접 만든 화면 하나!','ham',2.85),(G+5.4,'오늘은 딱 한 챕터만!','ham',1.7),
 (H+.1,'다음 편은,','ham',.68),(H+.82,'요즘 뭐 해?','other',1.2)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
