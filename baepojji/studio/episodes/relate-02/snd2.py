import numpy as np,wave
R=44100;T=37.9;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_,G,H=0,2.9,5.8,11.2,15.6,20.8,25.9,35.0
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
def thud(t,v=1):add(t,sweep(150,40,.4,8),.8*v);add(t,noise(.2,16),.35*v)
def whoosh(t,v=.1):add(t,sweep(260,900,.22,4),v);add(t,noise(.2,12,1),v*.5)
def freeze(t):
    add(t,sweep(2400,300,.5,5),.16);thud(t,.6)
    for i in range(6):add(t+.05+i*.05,bell(96+i*2,.5),.05)
def groove(a,b,v=1):
    prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];i=0
    while a+i*.26<b:
        t=a+i*.26;c=prog[(i//8)%4];add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
def stash(t):whoosh(t,.12);add(t+.36,sweep(300,900,.12,9),.35);add(t+.38,bell(88,.6),.16)
# A: 즐거운 모임, 그리고 얼음
for i,q in enumerate([72,76,79,76]):add(i*.2,pluck(q),.16)
freeze(A+.85)
# B: 정적. 시계와 귤 까는 소리
for i in range(4):tick(B+i*.75,.5)
for i in range(12):add(B+.4+i*.17,noise(.05,55,1),.07)
add(B+.1,sq(hz(50),.5,3),.05);add(B+2.3,sq(hz(47),.4,4),.05)
# C: 뽑기 기계
add(C+.5,sweep(300,120,.3,5),.3)
for i in range(24):
    if .75+i*.1<3.1:tick(C+.75+i*.1,.2)
for i,q in enumerate([2.1,2.6,3.1]):thud(C+q,.35+.15*i);add(C+q,sq(hz(60-i*3),.2,4),.06)
for i,q in enumerate([72,76,79,84]):add(C+3.85+i*.06,bell(q,1),.14)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i in range(4):whoosh(D+.5+i*.72,.06);tick(D+1.1+i*.72,.35)
stash(D+3.35);stash(E+4.15);stash(F_+4.0)
add(E+2.15,sweep(300,1300,.25,6),.3);thud(E+2.15,.3)
for i in range(3):add(E+2.92+i*.45,sweep(500,1000,.12,10),.22)
whoosh(F_+2.0,.12);add(F_+2.6,bell(84,.6),.14)
# G: 전과 후
add(G+.1,sq(hz(50),.4,3),.05)
thud(G+1.7,.6);add(G+1.7,noise(.35,9,1),.35)
for i in range(6):add(G+1.7+i*.04,bell(100-i*3,.4),.05)
happy(G+1.8,H,.65)
for i,q in enumerate([1.85,3.65,5.1]):add(G+q,bell(79+i*4,.5),.12)
add(G+6.5,bell(91,.7),.18)
for i in range(6):add(G+6.75+i*.15,noise(.05,60,1),.08)
# H: 예고
for i in range(3):whoosh(H+.3+i*.4,.08);thud(H+.55+i*.4,.25)
for i,q in enumerate([60,56]):add(H+1.4+i*.2,sq(hz(q),.24,3),.05)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LN=['지원하면서 준비하고 있어요.','되면 먼저 말씀드릴게요!','요즘 어떻게 지내세요?']
LINES=[(A+.05,'요즘 뭐 해?','other',.8),(A+1.0,'한마디에, 얼음.','ham',1.7),
 (B+.12,'어... 그냥...','ham',1.2),(B+1.55,'정적, 삼 초째.','ham',1.25),
 (C+.1,'왜 말문이 막힐까?','ham',1.12),(C+1.28,'그 자리에서 지어내려고 해서야.','ham',2.3),(C+3.88,'그럼, 미리 정해 두면 돼!','ham',1.45),
 (D+.08,'하나, 지금 하는 일.','ham',1.1),(D+1.25,'지원하면서, 준비하고 있어요.','ham',2.0),(D+3.5,'볼주머니에 저장!','ham',.88),
 (E+.08,'둘, 다음 계획.','ham',.88),(E+1.03,'그래서, 언제 되는데?','other',1.1),(E+2.2,'되면 먼저 말씀드릴게요!','ham',1.85),
 (F_+.08,'셋, 화제 돌리기.','ham',1.02),(F_+1.2,'요즘 어떻게 지내세요?','ham',1.3),(F_+2.65,'나? 요즘 등산 다녀!','other',1.3),(F_+4.1,'대답 한 줄 완성!','ham',.98),
 (G+.05,'전에는, 어... 그냥...','ham',1.6),(G+1.85,LN[0],'ham',1.75),(G+3.65,LN[1],'ham',1.4),(G+5.1,LN[2],'ham',1.35),(G+6.55,'오늘 메모장에, 딱 한 줄만 적어 두기!','ham',2.4),
 (H+.08,'다음 편은, 포트폴리오가 또 투두리스트?','ham',2.65)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
