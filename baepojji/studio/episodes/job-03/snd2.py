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
A,B,C,D,E,F_,G,H=0,2.9,6.1,10.7,16.7,21.3,26.7,34.9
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
# A: 자랑스러운 반짝임, 그리고 벽 가득 같은 앱
for i,q in enumerate([72,76,79,84,88]):add(i*.13,bell(q,.7),.12)
thud(A+1.4,.6)
for i in range(6):add(A+1.42+i*.05,pluck(64-i*2),.2)
# B: 한 명씩 튀어나온다
for i in range(3):whoosh(B+max(0,i*.5-.08),.1);add(B+i*.5+.1,pluck(67-i*4),.25)
add(B+1.05,sq(hz(50),.5,3),.05)
# C: 도장 기계
for i in range(6):
    s=C+.35+i*.72
    if s<C+4.4:thud(s,.5);add(s+.02,sq(hz(43),.1,14),.07);whoosh(s+.3,.04)
for i in range(14):
    if .1+i*.18<2.7:tick(C+.1+i*.18,.14)
add(C+2.75,sweep(400,1100,.18,8),.22)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_,.8);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i in range(3):add(D+.4+i*.35,pluck(79+i*2,.2),.12)
for a,d in[(2.05,.6),(2.85,.8),(3.8,.5)]:
    for j in range(int(d/.08)):add(D+a+j*.08,noise(.05,60,1),.09)
add(D+4.95,noise(.3,9,1),.12)
for i,q in enumerate([76,79,84]):add(D+5.12+i*.07,bell(q,.8),.13)
add(E+1.45,noise(.25,9,1),.12);whoosh(E+1.75,.12);thud(E+2.0,.3);add(E+2.0,bell(72,1),.12)
for i,q in enumerate([72,79]):add(E+3.3+i*.08,bell(q,.8),.13)
for i in range(6):whoosh(F_+1.5+i*.09,.05)
add(F_+2.35,sweep(300,900,.14,8),.3)
tick(F_+3.6,.6);thud(F_+3.6,.35)
for i,q in enumerate([76,79,84,88]):add(F_+3.72+i*.06,bell(q,1),.14)
# G: 전과 후
add(G+.1,sq(hz(50),.4,3),.05);thud(G+1.45,.4)
happy(G+1.5,H,.65)
for i,q in enumerate([1.55,3.1,4.05]):add(G+q,bell(79+i*4,.5),.13)
add(G+5.35,bell(91,.7),.18)
# H: 새로고침
for i in range(5):add(H+i*.6,sweep(500,1200,.3,6),.13);tick(H+i*.6,.35)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이). 할머니 말풍선은 배포찌가 이야기하듯 읽는다
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.1,'포트폴리오가,','ham',1.2),(A+1.42,'또 투두리스트!','ham',1.35),
 (B+1.1,'오늘만 백 번째, 할 일 앱이네요.','other',2.0),
 (C+.1,'왜 다 똑같을까?','ham',1.15),(C+1.38,'만들 것을, 남의 목록에서 골라서야.','ham',2.7),
 (D+.08,'하나, 이번 주에 불편했던 일 적기.','ham',2.4),(D+2.85,'할머니가 약 드셨는지, 헷갈려 하심.','ham',2.05),(D+5.1,'이거다!','ham',.8),
 (E+.08,'둘, 겪는 사람 한 명 정하기.','ham',1.9),(E+2.1,'내가 약을 먹었나?','ham',1.1),(E+3.32,'우리 할머니 한 명!','ham',1.2),
 (F_+.08,'셋, 기능 하나만 만들기.','ham',2.0),(F_+2.42,'버튼 하나, 끝!','ham',1.05),(F_+4.15,'아이고, 먹었구나!','ham',1.15),
 (G+.08,'전에는, 할 일 앱.','ham',1.25),(G+1.55,'약 먹었는지 헷갈리는,','ham',1.45),(G+3.1,'할머니용,','ham',.85),(G+4.05,'체크 앱!','ham',.9),(G+5.4,'오늘 불편했던 일, 하나만 적기!','ham',2.6),
 (H+.08,'다음 편은, 발표 날 메일함, 일 분마다 새로고침.','ham',3.0)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
