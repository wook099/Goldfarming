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
A,B,C,D,E,F_,G,H=0,2.9,5.8,10.9,15.5,20.7,26.3,34.7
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
# A: 도장 서른 번
for i in range(30):add(A+.15+i*.055,sweep(300-i*4,90,.05,40),.3);add(A+.15+i*.055,noise(.03,120),.2)
thud(A+1.77,.8)
for i,q in enumerate([58,55,51]):add(A+1.95+i*.16,sq(hz(q),.16,3),.05)
# B: 휙 날아갔다가 바로 돌아온다
whoosh(B+.45,.2);add(B+1.05,sweep(900,300,.42,1.5),.14);thud(B+1.5,.9);add(B+1.75,sq(hz(46),.4,4),.05)
# C: 빈 조각
thud(C+.35,.6);add(C+.5,bell(64,.6),.1);add(C+1.4,bell(72,.8),.13)
add(C+2.95,sweep(400,1000,.16,8),.2);add(C+3.6,sweep(480,1200,.16,8),.2)
for i in range(12):add(C+.8+i*.35,pluck([48,55,51,55][i%4],.4),.13)
# D~F: 해결 세 단계
groove(D,E,.8);groove(E,F_,.9);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
for i in range(6):tick(D+.3+i*.36,.12)
whoosh(D+2.5,.12);snap(D+2.75,72)
for i in range(4):add(E+.2+i*.4,sweep(180+i*30,120,.16,10),.16)
for i in range(7):add(E+1.75+i*.06,noise(.08,40,1),.14)
thud(E+1.75,.5);whoosh(E+2.55,.12);snap(E+2.8,76)
tick(F_+1.28,.6)
for i,q in enumerate([76,79,84,88]):add(F_+1.32+i*.05,bell(q,1),.13)
add(F_+1.4,noise(.8,3),.16);add(F_+1.4,sweep(200,1100,.7,3),.1);whoosh(F_+2.3,.1);snap(F_+2.55,79);add(F_+4.15,bell(84,.6),.14)
# G: 조각이 맞물린다
add(G+1.35,noise(.3,9,1),.12);happy(G+1.7,H,.6)
for a,q in[(1.9,72),(3.25,76),(5.15,84)]:snap(G+a,q)
add(G+6.85,bell(91,.7),.17)
# H: 예고
for i,q in enumerate([72,76,79]):add(H+.05+i*.08,bell(q,.6),.12)
for i in range(3):add(H+1.25+i*.22,sq(hz(58-i*2),.14,5),.06);tick(H+1.25+i*.22,.35)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.1,'서류 서른 곳, 광탈.','ham',2.3),
 (B+.05,'서른한 번째, 출발!','ham',1.4),(B+1.7,'벌써 왔어요?','ham',1.1),
 (C+.08,'뭐가 빠졌을까?','ham',1.2),(C+1.4,'무엇을 만들었는지만 적어서야.','ham',1.5),(C+2.97,'왜?','other',.55),(C+3.6,'그래서 뭐가 달라졌죠?','other',1.4),
 (D+.08,'하나, 문제. 불편했던 점.','ham',2.3),(D+2.7,'게시판 목록이 느려서.','ham',1.75),
 (E+.08,'둘, 행동. 내가 한 일.','ham',2.2),(E+2.75,'한 번에 스무 개씩 불러오게 바꿔.','ham',2.3),
 (F_+.08,'셋, 결과. 달라진 점.','ham',2.2),(F_+2.45,'첫 화면이 바로 뜨게 했습니다.','ham',1.68),(F_+4.2,'숫자는 직접 잰 것만!','ham',1.35),
 (G+.05,'게시판을 만들었습니다.','ham',1.6),(G+1.8,'게시판 목록이 느려서,','ham',1.25),(G+3.15,'한 번에 스무 개씩 불러오게 바꿔,','ham',1.8),(G+5.05,'첫 화면이 바로 뜨게 했습니다.','ham',1.7),(G+6.88,'오늘은 한 줄만 고쳐 쓰기!','ham',1.45),
 (H+.08,'다음 편은, 이력서 올렸는데, 또 입력하래.','ham',3.1)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
