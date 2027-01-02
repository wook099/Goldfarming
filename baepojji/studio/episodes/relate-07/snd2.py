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
A,B,C,D,E,F_,G,H=0,3.7,6.6,11.4,16.5,20.8,25.4,35.6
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
# A: 면접 끝난 줄 알았는데, 마지막 질문
for i in range(6):add(A+i*.18,pluck([72,76,79,84,79,84][i]),.17);add(A+i*.18,kick if i%2==0 else hat,.2)
thud(A+1.1,.6);add(A+2.2,bell(96,1.6),.16);add(A+2.2,noise(1.4,1.6,1),.07)
# B: 눈보라
x=noise(2.9,.15);add(B,x*(.6+.4*np.sin(tt(2.9)*4)),.12);add(B,noise(2.8,.2,1),.035)
for i,q in enumerate([58,55,51]):add(B+2.2+i*.2,sq(hz(q),.18,3),.05)
# C: 시소. 카드가 떨어지고 쿵
for i in range(8):add(C+i*.55,pluck([48,55,51,55][i%4],.5),.17);add(C+i*.55+.27,hat,.06)
for i in range(9):add(C+1.2+i*.06,noise(.05,70,1),.2)
thud(C+1.5,1);add(C+1.52,sweep(250,900,.3,3),.2);add(C+2.25,sq(hz(55),.2,3),.06)
# D~F: 질문 단어장 세 장
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):
    add(s,noise(.1,35,1),.3);add(s+.06,bell(76+i*3,.8),.2);add(s+2.0,bell(83+i*2,.7),.13)
for i in range(3):tick(D+[.25,1.95,3.9][i],.5)
for q in [1.7,2.6]:add(E+q,sweep(500,900,.09,14),.18)
for i in range(8):add(F_+.95+i*.26,sweep(900+i*40,500,.07,25),.09)
for i,n_ in enumerate([72,76,79,84]):add(F_+3.1+i*.07,bell(n_,.9),.11)
# G: 없습니다 -> 네, 있습니다
add(G+.05,noise(1.7,1.4,1),.05)
for i,q in enumerate([55,51]):add(G+1.2+i*.22,sq(hz(q),.2,3),.045)
happy(G+2.0,H,.55)
for i,n_ in enumerate([72,76,79,84]):add(G+2.0+i*.07,bell(n_,1),.13)
thud(G+4.0,.5);tick(G+4.0,.8);ding(G+5.4,.18);ding(G+7.9,.16)
# H: 예고. 명찰이 빙글
for i in range(4):add(H+.1+i*.32,sweep(400,900,.15,8),.14)
ding(H+1.2,.2)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.08,'마지막으로, 질문 있으신가요?','other',2.05),(A+2.25,'머릿속이 하얘짐!','ham',1.4),
 (B+.9,'어... 집에 가도 되나요?','ham',1.95),
 (C+.05,'왜 하얘졌을까?','ham',1.3),(C+1.65,'대답만 준비하고, 질문은 안 해서.','ham',2.9),
 (D+.05,'하나, 일!','ham',.9),(D+1.0,'입사 후 첫 석 달 동안, 어떤 일을 맡게 되나요?','ham',3.9),
 (E+.05,'둘, 팀!','ham',.8),(E+.95,'코드 리뷰는 어떻게 하시나요?','ham',2.6),
 (F_+.05,'셋, 성장!','ham',.9),(F_+1.0,'먼저 공부해 두면, 좋은 게 있을까요?','ham',3.2),
 (G+.15,'어... 없습니다.','ham',1.6),(G+2.1,'네, 있습니다!','ham',1.4),(G+3.75,'이미 들은 건 빼고,','ham',1.5),(G+5.45,'남은 것 하나 묻기!','ham',1.9),(G+7.95,'오늘은, 세 개만 적어두기!','ham',2.0),
 (H+.08,'다음은, 명찰이 바뀐 날!','ham',2.0)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
