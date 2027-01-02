import numpy as np,wave
R=44100;T=39.4;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(14)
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

mel=[74,78,81,None,83,81,78,74,79,83,86,83,81,None,78,76];bass=[50,55,47,57]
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
A,B,C,D,E,F_,G,H=0,3.0,6.6,11.3,15.9,19.8,26.6,36.2
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
def thud(t,v=1):add(t,sweep(150,40,.4,8),.8*v);add(t,noise(.2,16),.35*v)
def whoosh(t,v=.1):add(t,sweep(260,900,.22,4),v);add(t,noise(.2,12,1),v*.5)
def groove(a,b,v=1):
    prog=[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,61,64,67]];i=0
    while a+i*.25<b:
        t=a+i*.25;c=prog[(i//8)%4];add(t,pluck(c[[0,1,2,3,1,2,3,2][i%8]]+12,.4),.11*v)
        if i%4==0:add(t,kick,.28*v);add(t,pluck(c[0]-12,.5),.26*v)
        if i%4==2:add(t,snare,.07*v)
        add(t,hat,.03*v);i+=1
# A: 명찰이 휙 뒤집히고 팡파르
for i in range(5):add(A+.1+i*.16,snare,.05+.02*i)
whoosh(A+.92,.2);thud(A+1.2,.5)
for i,n in enumerate([74,78,81,86]):add(A+1.2+i*.09,bell(n,1.2),.15)
happy(A+1.4,B-.05,.6)
# B: 조용한 면접실, 시계 소리, 작아지는 배포찌
for i in range(7):tick(B+.1+i*.5,.22)
add(B+1.45,sweep(700,170,.4,3),.16);thud(B+1.5,.35);add(B+2.8,pluck(58,.5),.16);add(B+3.05,pluck(53,.5),.16)
# C: 들판에서 잠자리채 휙
for i in range(8):add(C+.1+i*.17,pluck([74,78,81,78][i%4],.25),.1)
for i in range(18):add(C+.1+i*.08,noise(.03,70,1),.04)
whoosh(C+1.22,.22);thud(C+1.5,.5);add(C+2.0,bell(86,.9),.18);happy(C+2.05,D-.05,.5)
for i in range(6):add(C+2.95+i*.06,noise(.05,50,1),.06)
# D~F: 해결 세 단계
for i,s in enumerate([D,E,F_]):add(s,bell(78+i*3,.8),.2)
groove(D,E-.1,.7)
t=tt(4.5);add(D,np.sin(6.283*52*t)*np.minimum(1,t*3)*np.minimum(1,(4.5-t)*3),.07)
for a in (.75,1.5,2.25):
    for j in range(7):tick(D+a+j*.075,.16)
add(D+3.1,bell(90,.5),.14);add(D+3.24,bell(86,.6),.14)
for i in range(13):add(E+.05+i*.13,sq(hz([62,66,69,74][i%4]),.1,9),.045)
add(E+1.05,sweep(600,260,.6,1.5),.08);thud(E+1.75,.45);add(E+2.05,sweep(260,760,.5,1.5),.09)
for i,n in enumerate([74,78,81,86,90]):add(E+2.35+i*.07,bell(n,.7),.13)
groove(E+2.6,F_-.05,.6)
groove(F_,F_+2.4,.5)
for a in (2.5,3.7,4.9):add(F_+a,bell(81,.6),.12);add(F_+a,kick,.3)
groove(F_+2.5,G-.1,.45);add(F_+6.3,bell(90,.5),.14)
# G: 전과 후
add(G,sq(hz(50),.35,4),.05);add(G+1.7,noise(.3,9,1),.1);thud(G+2.4,.4);happy(G+2.45,H,.45)
for i,q in enumerate([3.85,4.85,5.85]):add(G+q,bell(78+i*4,.8),.17)
add(G+7.2,bell(90,.8),.18)
# H: 예고. 알람이 하나씩 늘다가 한꺼번에 울린다
for i in range(12):add(H+.15+i*.12,bell(72+[0,2,4,7,9,12][i%6],.3),.08);tick(H+.15+i*.12,.25)
for i in range(22):add(H+1.9+i*.05,bell(96 if i%2 else 93,.1),.07)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'합격! 명찰이, 신입으로 바뀌었다!','ham',2.85),
 (B+.05,'그런데 지난 면접 땐...','ham',1.35),(B+1.5,'가장 어려웠던 점은요?','other',1.25),(B+2.8,'어... 다요?','ham',.78),
 (C+.05,'뭐가 달랐을까?','ham',1.2),(C+2.0,'막힌 질문을, 잊기 전에 적어뒀다.','ham',2.5),
 (D+.05,'하나, 받은 질문을 그날 바로 적기.','ham',2.6),(D+3.1,'집에 가는 버스에서!','ham',1.4),
 (E+.05,'둘, 막힌 질문 하나만 고르기.','ham',2.2),(E+2.65,'이거 하나!','ham',1.1),
 (F_+.05,'셋, 답을 고쳐서, 소리 내어 말하기.','ham',2.4),(F_+2.55,'알림이 두 번 울려서,','ham',1.15),(F_+3.75,'겹친 예약을 지우고,','ham',1.15),(F_+4.95,'한 번만 울리게 했습니다!','ham',1.6),
 (G+.05,'전에는, 면접 끝! 다 잊어버림.','ham',2.3),(G+2.45,'이제는, 세 칸 메모!','ham',1.35),(G+3.85,'질문.','ham',.9),(G+4.85,'내 대답.','ham',.9),(G+5.85,'고친 대답.','ham',1.2),(G+7.2,'오늘, 막힌 질문 하나만 적어보기!','ham',2.3),
 (H+.05,'다음 편은, 첫 출근 전날 밤, 알람 열두 개.','ham',3.08)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
