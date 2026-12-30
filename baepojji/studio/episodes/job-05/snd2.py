import numpy as np,wave
R=44100;T=39.0;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(8)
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
A,B,C,D,E,F_,G,H=0,3.0,5.9,11.3,15.5,21.3,27.3,35.6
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
# A: 통과 띵동, 그리고 도장
for i,q in enumerate([76,83]):add(A+.1+i*.3,bell(q,.5),.2)
for i in range(4):add(A+i*.22,pluck([60,64,67,72][i],.25),.14)
thud(A+1.1,1)
for i,q in enumerate([58,55,51]):add(A+1.35+i*.17,sq(hz(q),.17,3),.06)
# B: 쳇바퀴가 달그락거린다
for i in range(26):
    add(B+i*.108,noise(.03,110,1),.16);add(B+i*.108,sweep(520 if i%2 else 390,250,.04,50),.16)
    if i%4==0:add(B+i*.108,kick,.22)
add(B+1.4,sq(hz(46),.4,4),.05)
# C: 원인. 번호표가 쏟아진다
for i in range(8):add(C+.3+i*.42,pluck([48,55,51,55][i%4],.4),.14)
add(C+1.35,bell(72,.8),.13);tick(C+.5,.5);tick(C+.8,.4)
add(C+3.75,sweep(900,120,.5,2),.16);thud(C+4.1,.9)
for i in range(34):add(C+3.8+i*.035,noise(.05,60,1),.13)
# D~F: 해결 세 단계
groove(D,E,.8);groove(E,E+2.4,.7);groove(F_,G)
for i,s in enumerate([D,E,F_]):add(s,bell(76+i*3,.8),.2)
whoosh(D+2.35,.1);snap(D+2.6,76)
for i in range(6):tick(E+1.6+i*.13,.12+i*.02)
thud(E+2.4,1);add(E+2.4,noise(1.6,2),.16)
for i in range(4):add(E+2.6+i*.45,sq(hz(62-(i%2)*4),.2,3),.05)
add(E+4.15,bell(70,.6),.12)
for i in range(7):add(F_+2.1+i*.13,pluck(64+i*2,.3),.18)
snap(F_+3.2,81)
for i in range(6):tick(F_+4.55+i*.26,.3)
add(F_+4.85,bell(86,.7),.16);add(F_+5.8,bell(88,.7),.15)
# G: 전과 후
add(G,sq(hz(50),.35,4),.05);thud(G+2.35,.5);happy(G+2.4,H,.6)
for i,q in enumerate([72,76,79,84]):add(G+2.4+i*.06,bell(q,1),.13)
add(G+4.6,sweep(300,900,.5,3),.14);tick(G+5.0,.8);add(G+5.02,bell(91,.6),.16);add(G+6.55,bell(88,.7),.17)
for i in range(20):add(G+.1+i*.108,sweep(520 if i%2 else 390,250,.04,50),.12)
# H: 예고
for i,q in enumerate([72,76,79]):add(H+.05+i*.08,bell(q,.6),.12)
for i in range(2):thud(H+.98+i*.8,.4);tick(H+.98+i*.8,.4)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
# 자막 읽어주기: (시작, 문장, 목소리, 최대 길이)
import sys;sys.path.insert(0,'.')
from voice import say,mix
LINES=[(A+.05,'예제는 통과!','ham',1.0),(A+1.15,'제출은, 시간 초과.','ham',1.7),
 (B+.05,'아직도 도는 중...','ham',1.25),(B+1.4,'언제 끝나요?','ham',1.4),
 (C+.05,'왜 느릴까?','ham',1.2),(C+1.35,'입력 크기를 안 보고 풀어서야.','ham',2.1),(C+3.6,'채점은 십만 장이거든!','ham',1.7),
 (D+.08,'하나, 엔의 최댓값 보기.','ham',2.2),(D+2.5,'최대 십만 장!','ham',1.6),
 (E+.05,'둘, 반복 횟수 어림하기.','ham',2.2),(E+2.4,'십만 곱하기 십만, 백억 번!','ham',2.0),(E+4.2,'일억 번이 넘으면 위험!','ham',1.7),
 (F_+.05,'셋, 그다음 풀이 정하기.','ham',2.0),(F_+2.15,'순서대로 세우면, 같은 번호가 옆에!','ham',2.3),(F_+4.5,'옆 칸만 비교하면 끝!','ham',1.7),
 (G+.05,'이중 반복은 백억 번.','ham',1.9),(G+2.4,'정렬하고 옆 칸만 보면, 약 백칠십만 번!','ham',3.2),(G+6.6,'오늘은, 엔에 동그라미!','ham',1.6),
 (H+.08,'다음 편은, 작년 목표도, 올해 목표도, 취업.','ham',3.2)]
V=[(t,say(x,who,n)) for t,x,who,n in LINES]
for (t,x),q in zip(V,LINES):print(f'{t:.2f}~{t+len(x)/R:.2f} 여유 {q[3]-len(x)/R:.2f} {q[1]}')
m=mix(m,V)
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
