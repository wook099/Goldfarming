import numpy as np,wave
R=44100;T=38.8;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_,G,H=0,3.7,6.4,10.7,16.8,22.6,27.1,36.5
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
# A: 떡국 밥상에 잔소리가 도착한다
for i in range(8):add(A+i*.2,pluck([72,76,79,84,81,79,76,79][i]),.17);add(A+i*.2,kick if i%2==0 else hat,.22)
for q in [1.6,2.25]:thud(A+q,.55);add(A+q,sweep(300,900,.14,8),.2)
for i,q in enumerate([58,55,51]):add(A+2.5+i*.24,sq(hz(q),.2,3),.05)
# B: 볼이 부푼다
thud(B+.05,.5);add(B+.55,sweep(180,760,.34,2),.25);add(B+.9,sweep(700,300,.12,14),.25)
for i,q in enumerate([55,54,51]):add(B+1.35+i*.27,sq(hz(q),.25,3),.045)
# C: 자판기. 품절, 품절, 덜컹
for i in range(9):add(C+i*.48,pluck([48,55,51,55][i%4],.5),.17);add(C+i*.48+.24,hat,.06)
for q in [1.25,1.85]:tick(C+q,.9);add(C+q+.06,sq(150,.24,2),.14)
tick(C+2.45,.9);ding(C+2.48,.2);add(C+2.75,noise(.16,16,1),.25);thud(C+3.03,.7)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i,q in enumerate([1.55,2.95,4.4]):
    for j in range(5):add(D+q+j*.06,bell(84+j*2+i*2,.25),.09)
    add(D+q+.35,bell(79+i*4,.8),.15)
for i,q in enumerate([1.5,2.95]):whoosh(E+q-.05,.16);add(E+q+.1,bell(79+i*5,.9),.2);add(E+q+.18,bell(83+i*5,.9),.12)
for i,n_ in enumerate([72,76,79,84]):add(E+5.0+i*.07,bell(n_,.9),.1)
whoosh(F_+.35,.09);add(F_+1.55,sweep(160,70,.14,14),.7);tick(F_+1.55,.9);whoosh(F_+1.6,.15)
for i in range(4):add(F_+2.45+i*.62,sweep(210,90,.1,18),.35);add(F_+2.45+i*.62,noise(.03,100,1),.15)
# G: 문이 닫혔다가 열린다
thud(G+.12,1);add(G+.12,noise(.3,10),.4);add(G+.4,noise(1.3,1.2,1),.03)
add(G+1.75,sweep(240,520,.3,2),.14);happy(G+2.0,H,.55)
for i,n_ in enumerate([72,76,79,84]):add(G+1.9+i*.07,bell(n_,1),.12)
for i,q in enumerate([2.1,3.6,6.25]):add(G+q,bell(76+i*3,.6),.12)
ding(G+7.65,.16)
# H: 예고. 쓱싹쓱싹
ding(H+.05,.12)
for i in range(7):add(H+.55+i*.24,noise(.17,9,1),.2)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'새해 첫날, 잔소리 세 종 세트!','ham',1.55),(A+1.65,'취업은?','other',.6),(A+2.3,'누구네 아들은, 벌써...','other',1.35),
 (B+.08,'살쪘네?','other',1.0),(B+1.38,'볼주머니인데요...','ham',1.25),
 (C+.05,'왜 자꾸 물어볼까?','ham',1.2),(C+1.35,'걱정을 꺼낼 말이, 그것뿐이라서.','ham',2.4),
 (D+.05,'하나, 속뜻으로 번역하기.','ham',1.48),(D+1.7,'네가 걱정돼.','ham',1.2),(D+3.1,'너도 잘되면 좋겠어.','ham',1.25),(D+4.55,'잘 지냈는지 궁금해.','ham',1.4),
 (E+.05,'둘, 고마움과 한 줄 답.','ham',1.48),(E+1.65,'걱정해 주셔서 고마워요.','ham',1.35),(E+3.05,'좋은 소식 생기면, 먼저 말씀드릴게요.','ham',2.6),
 (F_+.05,'셋, 가족 이야기로 되묻기.','ham',1.48),(F_+1.62,'요즘 허리는 좀 어떠세요?','ham',1.3),(F_+3.0,'많이 좋아졌지!','other',1.35),
 (G+.2,'알아서 할게요!','ham',1.4),(G+2.15,'걱정해 주셔서 고마워요.','ham',1.4),(G+3.65,'좋은 소식 생기면, 먼저 말씀드릴게요.','ham',2.55),(G+6.3,'요즘 허리는 좀 어떠세요?','ham',1.3),(G+7.7,'오늘은, 안부 먼저 묻기!','ham',1.65),
 (H+.05,'새해니까, 다 지우고 영부터?','ham',1.9)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
