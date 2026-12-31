import numpy as np,wave
R=44100;T=39.7;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(10)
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
A,B,C,D,E,F_,G,H=0,3.1,6.0,10.1,14.8,22.2,26.8,36.9
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
def thud(t,v=1):add(t,sweep(150,40,.4,8),.8*v);add(t,noise(.2,16),.35*v)
def whoosh(t,v=.1):add(t,sweep(260,900,.22,4),v);add(t,noise(.2,12,1),v*.5)
def snap(t,n):thud(t,.4);tick(t,.6);add(t+.02,bell(n,.9),.17)
def groove(a,b,v=1):
    prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]];i=0
    while a+i*.26<b:
        t=a+i*.26;c=prog[(i//8)%4];add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
# A: 면접장. 시계 소리와 저음, 그리고 헛나온 대답
for i in range(4):tick(A+i*.4,.35)
for i,q in enumerate([48,51,55]):add(A+i*.4,pluck(q,.5),.2)
add(A+.4,noise(.3,9,1),.09)
for i,q in enumerate([63,58,54]):add(A+1.55+i*.16,sq(hz(q),.17,3),.07)
thud(A+1.55,.7)
# B: 질문이 하나 더. 굳어버리고 회전초만 지나간다
for i in range(6):add(B+i*.22,pluck([55,58][i%2],.25),.13)
add(B+1.45,sweep(1200,90,.5,4),.3);thud(B+1.45,.8)
for i in range(3):add(B+1.65+i*.22,sweep(700,520,.08,20),.2)
add(B+1.55,noise(1.3,1.2)*np.sin(np.linspace(0,3.14,int(1.3*R))),.1)
# C: 상자를 열었는데 비어 있다
for i in range(8):add(C+i*.15,pluck(60+i*2,.25),.15)
thud(C+1.25,.8);add(C+1.27,sweep(300,1400,.4,4),.16)
for i,q in enumerate([64,60,57,53]):add(C+1.85+i*.28,pluck(q,.5),.16)
for i in range(16):add(C+1.6+i*.14,noise(.03,120,1),.06)
# D~F: 해결 세 단계
groove(D,D+1.5,.7);groove(D+2.75,E+5.1,.8);groove(E+5.9,G-.05,.8)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
add(D+1.5,sq(hz(50),.3,4),.07);thud(D+1.5,.5);snap(D+2.75,79)
snap(E+1.0,76);snap(E+2.95,79)
add(E+5.15,sweep(900,60,.5,4),.3);thud(E+5.15,.9);tick(E+5.5,.5);add(E+5.9,bell(88,.9),.2)
thud(F_+.85,.8);add(F_+.95,sweep(500,240,.6,3),.09);thud(F_+2.6,.8);add(F_+3.35,bell(86,.8),.18)
# G: 전과 후
add(G,sq(hz(50),.35,4),.05);add(G+1.1,noise(.3,9,1),.1);thud(G+1.45,.4);happy(G+1.5,H,.55)
for i,q in enumerate([1.65,3.1,6.65]):add(G+q,bell(76+i*4,.8),.17)
add(G+8.8,bell(91,.7),.18)
# H: 예고. 번역기가 삑
for i,q in enumerate([72,76,79]):add(H+.05+i*.08,bell(q,.6),.12)
for i in range(6):add(H+.85+i*.1,sq(hz(76+(i%2)*5),.07,3),.05)
add(H+1.5,bell(84,.9),.2);add(H+1.6,bell(88,.9),.16)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'이 기술, 왜 쓰셨어요?','other',1.4),(A+1.6,'어... 유명해서요.','ham',1.4),
 (B+.05,'비교해 본 건요?','other',1.3),
 (C+.05,'왜 말문이 막혔지?','ham',1.2),(C+1.75,'고른 이유를, 적어둔 적이 없어서야.','ham',2.3),
 (D+.05,'하나, 필요했던 것.','ham',1.4),(D+1.55,'여긴 인터넷이 안 돼.','other',1.2),(D+2.8,'인터넷 없이도 써야 한다.','ham',1.8),
 (E+.05,'둘, 비교한 것.','ham',.95),(E+1.05,'에스큐엘 라이트는, 내 폰 속 수첩.','ham',1.87),(E+3.0,'마이 에스큐엘은, 멀리 있는 도서관.','ham',2.1),(E+5.2,'인터넷이 끊기면, 수첩만 열려요!','ham',2.1),
 (F_+.05,'셋, 고른 이유와.','ham',1.6),(F_+2.3,'아쉬운 점.','ham',1.0),(F_+3.35,'둘 다 말해야 균형!','ham',1.2),
 (G+.05,'전에는, 유명해서요.','ham',1.35),(G+1.65,'인터넷 없이도 써야 해서,','ham',1.8),(G+3.1,'마이 에스큐엘과 비교해, 에스큐엘 라이트를 골랐고,','ham',3.45),(G+6.65,'여럿이 보기 어려운 건, 아쉽습니다.','ham',2.3),(G+8.8,'오늘은, 기술 하나만 적기!','ham',1.28),
 (H+.05,'다음 편은, 새해 첫날, 잔소리 번역기.','ham',2.65)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
