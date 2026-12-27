import numpy as np,wave
R=44100;T=16.6;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
# 장면 시작: A0 B2.4 C4.8 D6.9 E9.4 F12.8
A,B,C,D,E,F_=0,2.4,4.8,6.9,9.4,12.8
tick=lambda t,v=.3:(add(t,sweep(1500,1100,.03,70),v),add(t,noise(.02,160,1),v*.5))
add(0,sweep(170,60,.4,8),.6)
for i in range(3):tick(i*.8,.4);tick(i*.8+.45,.22)
for i,n in enumerate([60,59,58]):add(.3+i*.5,sq(hz(n),.32,4),.05)
def attempt(s,n,ty,dl,step,big):
    add(s,bell(79+step,.5),.16)
    for i in range(n):key(s+.15+i*ty/n,.3)
    for i in range(6):
        add(s+i*.2,pluck([60,64,67,64,60,67][i]+step,.25),.13)
        if i%2==0:add(s+i*.2,kick,.26)
    for i,q in enumerate([58,55]):add(s+dl-.45+i*.17,sq(hz(q+step),.17,3),.08)
    for i in range(8):key(s+dl+i*.036,.22)
    add(s+dl+.3,sweep(200+60*step,45,.3+big*.4,7-3*big),.55+.5*big);add(s+dl+.3,noise(.2+big*.3,12-5*big),.2+.35*big)
attempt(B,9,.75,1.55,0,0);attempt(C,11,.6,1.3,2,.3);attempt(D,9,.6,1.4,4,1)
for i in range(5):tick(E+i*.8,.22)
for i,n in enumerate([48,51,55]):add(E,sq(hz(n),1.6,1.6),.035)
for i in range(7):add(E+.2+i*.11,sweep(210+(i%3)*30,170+(i%2)*40,.09,14),.26)
for i in range(6):add(E+1.85+i*.12,sweep(260-(i%3)*25,180,.1,12),.26)
for i,n in enumerate([67,63,60]):add(E+2.6+i*.2,pluck(n,.5),.14)
for i in range(20):key(F_+.2+i*.055,.28)
for i in range(6):add(F_+.2+i*.2,pluck([60,62,64,65,67,71][i],.3),.16)
for i,n in enumerate([72,76,79,84]):add(F_+1.45+i*.06,bell(n,1.2),.17)
happy(F_+1.45,T-.25,.9)
add(F_+1.65,noise(.12,20,1),.12);add(T-.3,bell(84,.3),.12)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
