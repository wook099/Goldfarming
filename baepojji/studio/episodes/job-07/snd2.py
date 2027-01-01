import numpy as np,wave
R=44100;T=38.7;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(12)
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
A,B,C,D,E,F_,G,H=0,2.9,5.1,10.0,15.9,20.2,25.2,35.9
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
# A: 해 뜨는 아침, 쓰레기통에 쿵쿵 던져 넣고 뚜껑을 닫는다
happy(A,A+2.0,.6)
for i in range(3):whoosh(A+.25+i*.52,.12);thud(A+.8+i*.52,.45);add(A+.8+i*.52,bell(50,.3),.1)
thud(A+2.05,.9);add(A+2.06,bell(55,.7),.14)
# B: 커다란 0이 떨어지고 조용해진다
thud(B+.14,1);add(B+.2,sweep(200,90,.9,2),.14)
for i,q in enumerate([62,58,55]):add(B+1.0+i*.3,pluck(q,.5),.16)
# C: 게임기 메뉴, 새로 시작을 누르자 기록이 가루로
for i in range(8):add(C+i*.16,sq(hz([60,67,72,67][i%4]),.09,8),.035)
add(C+1.35,sq(hz(84),.12,6),.07);add(C+1.47,sq(hz(91),.16,6),.06);thud(C+1.35,.5)
for i in range(26):add(C+1.95+i*.06,noise(.05,70,1),.08*(1-i/30));
for i,q in enumerate([72,69,65,60,55,51]):add(C+1.95+i*.26,sq(hz(q),.2,5),.04)
# D~F: 해결 세 단계
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
groove(D,E-.1,.75)
for a,b in [(0,2.05),(2.8,3.1),(3.85,4.25)]:
    x=a
    while x<b:add(D+x,noise(.06,50,1),.07);x+=.14
for i,q in enumerate([2.35,3.4,4.55]):whoosh(D+q-.28,.1);snap(D+q,76+i*4)
for i in range(7):add(E+.1+i*.3,sweep(170,120,.16,9),.16)
tick(E+2.1,.7);tick(E+2.2,.9);whoosh(E+2.25,.16);add(E+2.25,sweep(300,900,1.2,1.5),.07);thud(E+2.85,.6)
happy(E+2.3,F_-.05,.6)
for i in range(18):tick(F_+.6+i*.2,.28 if i%2 else .38)
for j in range(14):add(F_+2.5+j*.115,noise(.05,60,1),.07)
groove(F_,F_+4.2,.45)
for i in range(7):add(F_+4.25+i*.07,bell(96,.3),.13)
# G: 전과 후
add(G,sq(hz(50),.35,4),.05);add(G+1.4,noise(.3,9,1),.1);thud(G+2.0,.4);happy(G+2.05,H,.5)
for i,q in enumerate([3.95,4.95,5.75]):add(G+q,bell(76+i*4,.8),.17)
add(G+6.9,bell(88,.7),.17);add(G+8.75,bell(91,.7),.18)
# H: 예고. 생각이 뚝 끊긴다
for i,q in enumerate([72,76,79]):add(H+.05+i*.08,bell(q,.6),.12)
for i in range(4):add(H+.35+i*.24,pluck(67+i*2,.3),.13)
add(H+1.35,sweep(1200,90,.5,4),.26);add(H+1.5,bell(96,1.1),.1)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'새해 첫날, 다 지우고 영부터 시작!','ham',2.7),
 (B+.25,'근데... 뭐부터 하지?','ham',1.8),
 (C+.05,'왜 이렇게 막막하지?','ham',1.25),(C+1.9,'새출발을, 전부 버리는 거라고 생각해서야.','ham',2.9),
 (D+.05,'하나, 작년에 남은 것 세 개 적기.','ham',2.2),(D+2.35,'직접 만든 앱.','ham',.95),(D+3.4,'고쳐 쓴 이력서.','ham',1.05),(D+4.55,'면접에서 막힌 질문.','ham',1.2),
 (E+.05,'둘, 그만할 것 하나 고르기.','ham',1.9),(E+2.25,'강의 또 결제하기, 그만!','ham',1.8),
 (F_+.05,'셋, 오늘 오 분이면 끝날 일 하나.','ham',2.3),(F_+2.5,'막힌 질문에, 답 한 줄 쓰기!','ham',1.75),
 (G+.05,'전에는, 올해는 처음부터 다시.','ham',1.9),(G+2.1,'이제는, 작년에서 이어하기!','ham',1.75),(G+3.95,'만든 앱 한 개,','ham',.95),(G+4.95,'이력서,','ham',.75),(G+5.75,'막힌 질문 한 개.','ham',1.1),(G+6.95,'오늘은, 이 질문에 답 한 줄!','ham',1.75),(G+8.8,'나도, 세 개 적어보기!','ham',1.8),
 (H+.05,'다음 편은, 마지막으로 질문 있으신가요?','ham',2.6)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
