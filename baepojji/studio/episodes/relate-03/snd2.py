import numpy as np,wave
R=44100;T=38.1;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_,G,M_,H=0,2.9,6.0,10.6,15.2,20.1,24.2,29.1,35.5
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
def steps(a,b,v):
    i=0
    while a+i*.196<b:tick(a+i*.196,v);add(a+i*.196,sweep(180,90,.07,30),v*.8);i+=1
# A: 점점 빨라지는 쳇바퀴
steps(A,B,.24)
for i in range(1,58):
    q=(i/7)**.5
    if q<2.85 and i%2:add(q,pluck(60+min(24,i//2),.2),.1)
# B: 띵! 그리고 쿠폰
ding(B+.05,.24)
for i,q in enumerate([72,76,79,84,88]):add(B+.3+i*.12,pluck(q),.16)
thud(B+1.45,.6)
for i,q in enumerate([58,55,51]):add(B+1.55+i*.24,sq(hz(q),.22,3),.07)
# C: 기다리기 도장 네 번, 시계 소리
for i,q in enumerate([.35,.62,.89,1.16]):thud(C+q+.13,.4+.1*i)
for i in range(5):tick(C+1.75+i*.55,.45)
add(C+1.4,sq(hz(43),.9,2),.05)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
whoosh(D+.5,.08);whoosh(D+1.1,.08);add(D+1.9,bell(79,.6),.17);add(D+2.55,bell(83,.6),.17)
for i in range(6):whoosh(E+.45+i*.3,.06)
whoosh(E+2.75,.14);tick(E+3.45,.7);ding(E+3.5,.22)
for i in range(8):add(E+3.7+i*.09,bell(96+(i%2)*3,.12),.05)
for i in range(3):tick(F_+.2+i*.2,.4)
for i in range(4):tick(F_+1.15+i*.3,.3)
add(F_+2.35,sweep(300,1300,.25,6),.28);add(F_+2.4,bell(88,.8),.18)
# G: 전과 후
steps(G,G+1.95,.2);add(G+.05,sq(hz(48),1.6,1),.035)
whoosh(G+1.95,.16);happy(G+2.1,H,.62);ding(G+3.55,.2)
# M: 메모
for q in [.75,1.4,1.95]:
    add(M_+q,noise(.12,20,1),.1);add(M_+q+.1,bell(86,.4),.12)
add(M_+2.95,bell(91,.7),.17)
# H: 예고
for i in range(6):add(H+.1+i*.16,noise(.1,25,1),.08)
thud(H+1.0,.5)
for i,q in enumerate([60,56]):add(H+1.05+i*.2,sq(hz(q),.24,3),.05)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'발표 날, 메일함 일 분마다 새로고침.','ham',2.7),
 (B+.3,'왔다!','ham',.8),(B+1.65,'치킨 쿠폰이네...','ham',1.3),
 (C+.08,'왜 못 멈출까?','ham',1.2),(C+1.45,'기다리는 것 말고, 할 일이 없어서야.','ham',2.6),
 (D+.05,'하나, 발표 시간과 방법 확인.','ham',1.85),(D+2.0,'오후 두 시, 메일로 온대!','ham',2.0),
 (E+.05,'둘, 스팸함 보고 알림 켜기.','ham',1.7),(E+1.85,'스팸함엔 없고,','ham',1.0),(E+3.5,'알림은 켰다!','ham',1.2),
 (F_+.05,'셋, 그때까지 할 일 하나 정하기.','ham',2.1),(F_+2.45,'난 산책!','ham',1.2),
 (G+.08,'전에는, 새로고침 삼백 번.','ham',1.75),(G+2.05,'이제는, 알림 켜고 산책.','ham',1.7),
 (M_+.45,'시간 확인, 알림 켜기, 할 일 하나.','ham',2.3),(M_+3.0,'오늘은, 공고에서 발표 시간만 찾아봐!','ham',3.1),
 (H+.08,'다음 편은, 서류 서른 곳 광탈.','ham',2.3)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
