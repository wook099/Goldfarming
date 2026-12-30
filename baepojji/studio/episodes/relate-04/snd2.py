import numpy as np,wave
R=44100;T=39.1;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
A,B,C,D,E,F_,G,M_,H=0,3.2,6.5,10.9,15.3,20.4,20.4+4.9,31.5,36.7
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
def stamp(t,v=1):thud(t,.75*v);add(t,noise(.06,60,1),.3*v)
# A: 첨부 완료, 그리고 빈칸 세 개가 떨어진다
for i in range(4):add(A+i*.2,pluck([72,76,79,84][i]),.16);add(A+i*.2,kick,.2)
whoosh(A+.2,.08);ding(A+.75,.2)
for i,q in enumerate([1.5,1.72,1.94]):thud(A+q,.5+.12*i);add(A+q,sq(hz(55-i*2),.18,4),.06)
for i in range(3):tick(A+2.25+i*.35,.3)
# B: 슬롯머신
tick(B+.12,.6);add(B+.12,sweep(700,240,.25,5),.12)
for i in range(18):
    q=.25+i*.09
    if q<1.8:add(B+q,pluck(76+(i*5)%12,.12),.09);tick(B+q,.16)
for q in [1.35,1.6,1.85]:tick(B+q,.8);add(B+q,sweep(200,80,.15,14),.4)
for i,q in enumerate([58,55,51]):add(B+1.95+i*.2,sq(hz(q),.19,3),.06)
# C: 컨베이어
for i in range(8):
    s=C+i*.62
    if s+.6>D:break
    for j in range(5):add(s+j*.08,noise(.05,60,1),.09)
    add(s+.44,sweep(120,170,.16,7),.22);add(s,pluck([48,48,51,46][i%4],.4),.22);add(s,kick,.25)
add(C+1.5,sq(hz(43),.6,3),.05)
# D~F: 해결 세 단계
groove(D,E);groove(E,F_);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
stamp(D+1.6);stamp(D+2.4);add(D+2.95,bell(88,.5),.13)
for i,q in enumerate([1.45,2.35,3.25]):whoosh(E+q-.12,.12);thud(E+q+.14,.4);add(E+q+.2,bell(79+i*4,.5),.14)
add(F_+2.2,sweep(900,240,.7,2),.12);thud(F_+2.95,.4)
for i,q in enumerate([2.75,3.15,3.55]):add(F_+q,bell(83+i*3,.4),.1)
# G: 전과 후
for i in range(11):key(G+.1+i*.17,.24)
add(G+.05,sq(hz(48),1.6,1),.035)
whoosh(G+1.95,.16);happy(G+2.1,H,.6);tick(G+2.75,.9);tick(G+3.08,.9);add(G+3.15,sweep(300,1300,.25,6),.22);ding(G+3.3,.18)
for i in range(11):add(G+4.4+i*.1,noise(.05,60,1),.1)
ding(G+5.55,.15)
# M: 문서
for q in [.55,1.1,1.65]:
    add(M_+q,noise(.12,20,1),.1);add(M_+q+.1,bell(86,.4),.12)
add(M_+2.75,bell(91,.7),.17)
# H: 예고
ding(H+.05,.14);thud(H+.85,.5)
for i,q in enumerate([60,56]):add(H+.95+i*.2,sq(hz(q),.24,3),.05)
for i in range(3):tick(H+1.3+i*.3,.4)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'이력서 올렸는데...','ham',1.3),(A+1.6,'똑같은 걸, 또 입력하래!','ham',1.55),
 (B+.08,'자격증 딴 날짜는?','ham',1.4),(B+2.0,'언제였더라...','ham',1.2),
 (C+.08,'왜 매번 힘들까?','ham',1.3),(C+1.55,'매번 처음부터 떠올려 써서야.','ham',2.6),
 (D+.05,'하나, 학교, 자격증, 날짜.','ham',2.0),(D+2.5,'한 번만 적어두기!','ham',1.7),
 (E+.05,'둘, 프로젝트마다 세 줄.','ham',1.85),(E+1.6,'문제,','ham',.7),(E+2.45,'한 일,','ham',.8),(E+3.35,'결과까지!','ham',1.2),
 (F_+.05,'셋, 자기소개 짧게, 길게.','ham',1.95),(F_+2.35,'긴 건, 이야기랑 이유 붙이기.','ham',2.4),
 (G+.08,'전에는, 매번 새로 작성.','ham',1.75),(G+2.05,'이제는, 복사, 붙여넣기.','ham',1.9),(G+4.1,'이유 한 줄만 고치기!','ham',1.45),
 (M_+.1,'복붙용 문서, 하나면 돼.','ham',1.9),(M_+2.8,'오늘은, 일 번 칸만 채우기!','ham',2.2),
 (H+.05,'다음 편은, 제출하면 시간 초과.','ham',2.2)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
