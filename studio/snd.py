import numpy as np,wave
R=44100;T=26.8;O=11.2;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
# happy loop 0-6.4 (150bpm eighths = .2s)
mel=[72,76,79,76,81,79,76,None,74,77,81,77,79,76,72,None]
bass=[48,48,53,55]
for i in range(32):
    t=i*.2
    if t>=6.35:break
    n=mel[i%16]
    if n:add(t,pluck(n),.2)
    if i%2==0:add(t,pluck(bass[(i//4)%4],.3),.3)
    else:
        add(t,pluck(bass[(i//4)%4]+16,.15),.09);add(t,pluck(bass[(i//4)%4]+19,.15),.09)
    if i%4==0:add(t,kick,.35)
    add(t,hat,.06)
key=lambda t,v=.22:(add(t,noise(.035,130,1),v),add(t,sweep(420,240,.03,60),v*.7))
for k in range(9):key(2.35+k*.058)
add(3.4,noise(.15,4),.12);add(3.55,sweep(190,40,.4,9),.9);add(3.55,noise(.2,22),.6)
for i,n in enumerate([72,76,79,84]):add(4.42+i*.07,bell(n,.9),.2)
add(4.42,noise(.4,9,1),.12)
for k in range(5):add(5.0+k*.39,sweep(300,170,.06,40),.15)
# phone
for a in(6.42,6.66):add(a,sq(165,.17),.17)
add(6.5,bell(88,.6),.2);add(6.62,bell(83,.7),.2)
add(7.75,sweep(900,55,.9,3.2),.45);add(7.75,noise(.5,8),.5)
for n in(47,48,53,54):add(7.75,sq(hz(n),1.0,3),.07)
# panic 8.8-12.7
i=0;t=8.8
while t<12.62:
    add(t,sq(hz([45,45,46,45,48,45,46,44][i%8]),.13,6),.15);add(t,hat,.09)
    if i%2==0:add(t,kick,.5)
    if i%4==2:add(t,snare,.25)
    if t<11.25 and i%4 in(0,2):add(t,sq(880 if i%4 else 660,.24),.035)
    i+=1;t+=.15
for k in range(4):add(8.9+k*.42,bell(86+k,.4),.22);add(8.9+k*.42,sweep(700,1100,.07,20),.2)
for k in range(24):key(11.32+k*.056,.17)
for k in range(3):add(11.35+k*.4,sweep(240,60,.25,12),.55);add(11.35+k*.4,snare,.3)
# explanation: calm groove
add(12.7,noise(.3,10),.2)
prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
for i in range(42):
    t=12.75+i*.26
    if t>23.6:break
    c=prog[(i//8)%4]
    add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11)
    if i%4==0:add(t,kick,.28);add(t,pluck(c[0]-12,.5),.26)
    if i%4==2:add(t,snare,.07)
    add(t,hat,.03)
add(13.6,bell(84,.6),.16);add(15.0,sweep(300,90,.4,6),.35);add(15.4,bell(79,.6),.13)
for i in range(3):add(18.05+i*1.25,bell(79+i*4,.8),.2);add(18.05+i*1.25,noise(.1,20,1),.08)
for n in(72,76,79):add(21.9,bell(n+7,.9),.1)
# night: slow music box
add(O+12.7,sweep(400,60,.5,6),.25)
for i,n in enumerate([72,76,79,76,81]):add(O+12.95+i*.42,bell(n-1 if i==4 else n,1.5),.17)
t=tt(2.9);add(O+12.7,np.sin(6.283*60*t)*.5+np.sin(6.283*120*t)*.3,.03)
add(O+13.45,sweep(500,700,.06,30),.2)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
w=wave.open('a.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
