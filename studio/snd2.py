import numpy as np,wave
R=44100;T=25.2;N=int(R*T);m=np.zeros(N);rng=np.random.default_rng(4)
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
happy(0,3.4)
for i,n in enumerate([79,84,88]):add(.02+i*.07,bell(n,.8),.16)
add(.45,sweep(400,650,.07,20),.25)
add(2.75,noise(.35,7),.16)
# shock
t=3.5;add(t-.08,sweep(300,1400,.09,4),.22);add(t,sweep(170,38,.6,6),.95);add(t,noise(.3,14),.5)
for n in(47,48,53):add(t,sq(hz(n),.9,3),.07)
add(4.75,noise(.35,8),.14)
for i in range(17):add(4.85+i*.05,sweep(500+i*45,700+i*45,.05,28),.17)
# stuffing
for i in range(17):
    t=6.4+.38+i*.105
    add(t,sweep(260+i*28,120+i*20,.07,22),.4);add(t,pluck(60+i,.2),.2)
for i in range(16):add(6.4+i*.15,kick,.28);add(6.4+i*.15,hat,.07)
add(8.8,sweep(380,1500,.4,.3)*np.linspace(.3,1,int(.4*R)),.2)
add(9.2,sweep(220,32,.9,4),1.1);add(9.2,noise(.7,6),.75);add(9.2,noise(.3,12,1),.4)
for i,n in enumerate([58,57,56]):add(9.72+i*.2,sq(hz(n),.19 if i<2 else .32,2),.09)
for i in range(8):key(9.6+i*.09,.1)
prog=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
for i in range(60):
    t=10.45+i*.26
    if t>21.3:break
    c=prog[(i//8)%4]
    add(t,pluck(c[[0,2,1,3,2,1,3,2][i%8]]+12,.4),.11)
    if i%4==0:add(t,kick,.28);add(t,pluck(c[0]-12,.5),.26)
    if i%4==2:add(t,snare,.07)
    add(t,hat,.03)
for t,n in((10.75,79),(12.3,84),(15.35,79),(16.75,83),(18.15,86)):add(t,bell(n,.8),.19);add(t,noise(.1,20,1),.07)
for n in(72,76,79):add(19.6,bell(n+7,.9),.09)
# night
for i,n in enumerate([72,76,79,76]):add(21.5+i*.4,bell(n,1.4),.16)
add(21.45,sweep(500,700,.06,30),.2)
key(23.08,.4);add(23.15,bell(88,.5),.22);add(23.23,bell(93,1.2),.26);add(23.15,noise(.2,16,1),.12)
for i,n in enumerate([67,66,65,60]):add(23.85+i*.26,pluck(n,.5),.24)
m[-int(.12*R):]*=np.linspace(1,0,int(.12*R))
m=np.tanh(m*1.5);m=m/np.abs(m).max()*.89
w=wave.open('b.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
