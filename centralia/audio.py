import numpy as np,wave,subprocess
SR=44100;D=82.2;N=int(D*SR);rng=np.random.default_rng(7)
mus=np.zeros(N);fx=np.zeros(N);vo=np.zeros(N)
t_=lambda d:np.arange(int(d*SR))/SR
def put(b,x,at,g=1.):
    i=int(at*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
def nz(d):return rng.standard_normal(int(d*SR))
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F*=(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4));y=np.fft.irfft(F,len(x));return y/(np.abs(y).max()+1e-9)
def env(n,a,r):
    e=np.ones(n);A=int(a*SR);Q=int(r*SR);e[:A]=np.linspace(0,1,A) if A else 1;e[n-Q:]*=np.linspace(1,0,Q)**1.6;return e
def whoosh(d=.32,lo=300,hi=3500):x=bp(nz(d),lo,hi);u=np.linspace(0,1,len(x));return x*np.sin(u*np.pi)**2
def boom(f=48,d=1.3,dr=2.2):t=t_(d);return np.sin(2*np.pi*(f*t+f*dr*.06*(1-np.exp(-t/.06))))*np.exp(-t*3.2)+.25*bp(nz(d),40,400)*np.exp(-t*12)
def hit(d=.35,lo=80,hi=1600,k=18):return bp(nz(d),lo,hi)*np.exp(-t_(d)*k)
def tick(f=2300):t=t_(.035);return (np.sin(2*np.pi*f*t)+.4*rng.standard_normal(len(t)))*np.exp(-t*190)
def ding(f,d=1.1):t=t_(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in((1,1,4),(2.01,.4,7),(3.9,.2,11)))
def rumble(d,lo=30,hi=130):x=bp(nz(d),lo,hi);return x*env(len(x),.15,min(.5,d*.4))
def wind(d,g=1):x=bp(nz(d),250,1100);t=t_(d)[:len(x)];return x*(.6+.4*np.sin(2*np.pi*.45*t))*env(len(x),.12,.2)
def crackle(d,r=34):
    x=np.zeros(int(d*SR));
    for _ in range(int(d*r)):
        i=int(rng.random()*(len(x)-900));x[i:i+700]+=rng.standard_normal(700)*np.exp(-np.arange(700)/rng.uniform(30,170))*rng.uniform(.15,1)
    b=bp(x,500,6500)+.45*bp(nz(d),120,700)[:len(x)];return b*env(len(b),.05,.15)
def braam(f=55,d=2.):t=t_(d);x=sum(np.sin(2*np.pi*f*k*(1+.0025*j)*t)/k for k in range(1,9) for j in(-1,1));x*=np.minimum(1,t/.05)*np.exp(-t*1.5);return x/np.abs(x).max()
def screech(f0,f1,d):t=t_(d);f=np.linspace(f0,f1,len(t));p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+.5*np.sin(1.06*p))*np.sin(np.linspace(0,1,len(t))*np.pi)
# ---------- music bed: dark drone + slow pulse + sparse music-box
t=np.arange(N)/SR
def pad(fs,a,b,g):
    i,j=int(a*SR),min(N,int(b*SR));tt=t[i:j];x=np.zeros(j-i)
    for f in fs:
        for d in(-.35,.0,.4):x+=np.sin(2*np.pi*(f+d)*tt+rng.random()*6)+.35*np.sin(2*np.pi*2*(f+d)*tt)+.14*np.sin(2*np.pi*3*(f+d)*tt)
    x*=(.8+.2*np.sin(2*np.pi*.13*tt));e=np.minimum(1,np.minimum((tt-tt[0])/1.2,(tt[-1]-tt)/1.2));mus[i:j]+=x*e*g/len(fs)
A,C,Dn,E_,F_,Gs,B_=55,65.41,73.42,82.41,87.31,103.83,61.74
seq=[((A,A*2,C*2*2),),((F_,A*2,C*4),),((Dn,F_*2,A*2),),((E_,Gs*2,B_*4),)]
x0=6.9;k=0
while x0<D-1:
    mus_d=7.2;pad(seq[k%4][0],x0-.6,min(D,x0+mus_d+.6),.05);x0+=mus_d;k+=1
mus+=.05*np.sin(2*np.pi*41.2*t)*(t>6.9)
mel=[(0,440),(.9,523.25),(1.8,493.88),(3.6,415.3),(4.5,440),(5.4,329.63)]
for base in(7.0,14.2,36.5,47.6,60.1,75):
    for o,f in mel:
        if base+o<D-2:put(mus,ding(f*2,1.6),base+o,.028)
for b in np.arange(48.7,79.5,1.2):put(mus,boom(44,.6),b,.12);put(mus,boom(44,.5),b+.28,.07)   # heartbeat
for b in np.arange(15.6,36,1.8):put(mus,boom(42,.7),b,.10)
# ---------- globe ticks follow the same spin curve as the picture
last=None
for i in range(int(3.72*SR/100)):
    tt=i*100/SR;u=min(1,tt/3.7);a=77-720+720*(1-(1-u)**2.6);q=int(a//13)
    if last is not None and q!=last:put(fx,tick(2000+300*(q%2)),tt,.20)
    last=q
put(fx,ding(880,1.4),3.72,.22);put(fx,boom(60,1),3.72,.5);put(fx,ding(1174,1),5.0,.14);put(fx,screech(420,60,.55),6.0,.13);put(fx,boom(38,1.4),6.0,.6);put(fx,whoosh(.6,150,1500),6.45,.25)
# ---------- cuts
import re
src=open('shots.mjs').read();cuts=[float(a) for a in re.findall(r'^add\(([\d.]+),',src,re.M)]
for i,c in enumerate(cuts):
    if c>7:put(fx,whoosh(.26,250+150*(i%3),2600+500*(i%4)),c-.12,.13)
# ---------- shot sfx
W=lambda a,d,g:put(fx,wind(d),a,g)
W(7.9,3.9,.12);W(11.8,3.7,.09);W(36.5,3.9,.07);W(51.9,13.2,.09);W(69.9,1.9,.1);W(74.9,2,.12)
put(fx,bp(nz(.7),3000,9000)*np.exp(-t_(.7)*6),9.72,.12);put(fx,bp(nz(1.4),2500,8000)*env(int(1.4*SR),.3,.6),10.35,.05)
put(fx,hit(.18,300,2500,30),12.95,.4);put(fx,ding(300,.3),12.97,.1)
for i in range(8):put(fx,ding([1046,1318,1568,2093][i%4],.9),13.98+i*.17,.05)
put(fx,boom(45,1.1),15.55,.45);put(fx,hit(.5,200,4000,7),16.88,.4);put(fx,crackle(1.1),16.88,.34);put(fx,braam(55,1.6),16.88,.22)
put(fx,rumble(2.05),17.95,.55);put(fx,crackle(1.3),18.8,.25)
put(fx,hit(.12,800,5000,40),20.55,.2);put(fx,bp(nz(.35),1500,6000)*np.sin(np.linspace(0,np.pi,int(.35*SR))),20.6,.16)
put(fx,bp(nz(.25),2500,9000)*np.exp(-t_(.25)*12),21.25,.24);put(fx,hit(.6,150,3500,6),21.82,.5);put(fx,crackle(1.5,46),21.8,.42)
put(fx,rumble(1.75),23.2,.4);put(fx,hit(.6,150,3500,6),23.9,.45);put(fx,crackle(1.05),23.9,.4)
put(fx,rumble(1.1,35,300),24.95,.65);put(fx,whoosh(1.05,120,1800),24.95,.4);put(fx,rumble(1.35),26,.45);put(fx,crackle(1.3),26,.18)
put(fx,bp(nz(1.7),1500,7500)*env(int(1.7*SR),.1,.2),27.35,.13);put(fx,crackle(1.7),27.35,.25);put(fx,braam(49,1.7),27.4,.14)
put(fx,hit(.2,150,1500,22),29.45,.25);put(fx,hit(.3,90,1400,16),30.6,.55)
for i in range(7):
    b=t_(.085);put(fx,np.sign(np.sin(2*np.pi*1950*b))*env(len(b),.004,.01),31.55+i*.175,.115)
for i in range(6):put(fx,hit(.1,90,900,40),32.38+i*.12,.5)
put(fx,rumble(.75,40,250),32.35,.4)
for a in(33.3,34.3):put(fx,bp(nz(.4),900,4200)*np.sin(np.linspace(0,np.pi,int(.4*SR)))**2,a,.13)
put(fx,screech(300,110,1.3),35.15,.06);put(fx,boom(36,1.5),35.9,.5)
put(fx,bp(nz(1.6),1800,6000)*env(int(1.6*SR),.4,.5),37.7,.06)
for i in range(3):put(fx,hit(.12,200,2600,30),39.5+i*.39,.18)
for i in range(7):put(fx,hit(.14,300,4200,26),40.68+i*.06,.45)
put(fx,hit(.9,45,900,5),41.05,1.0);put(fx,boom(40,1.6),41.05,.9);put(fx,screech(900,140,.85),41.5,.10);put(fx,whoosh(.9,200,2200),41.5,.4)
put(fx,hit(.22,150,2600,18),42.72,.7);put(fx,screech(160,210,.5),42.85,.07)
for i in range(6):put(fx,hit(.06,700,4000,60),42.95+i*.12,.16)
put(fx,whoosh(1.75,90,1200),43.95,.5);put(fx,screech(600,90,1.5),44.05,.07);put(fx,crackle(.75),45.25,.35)
put(fx,whoosh(.55,200,1800),46.4,.25);put(fx,hit(.25,120,1500,16),47.05,.35)
put(fx,boom(36,2),48.65,.7);put(fx,braam(41.2,2.1),49.35,.42);put(fx,crackle(1.3),49.4,.25)
for i in range(6):put(fx,hit(.05,1500,7000,70),50.95+i*.07,.2)
put(fx,rumble(1.1,50,210),51.9,.34);put(fx,rumble(.7,60,260),52.95,.3)
put(fx,hit(1.1,45,3800,4.2),53.66,1.0);put(fx,boom(42,1.3),53.66,.8)
for i in range(12):put(fx,hit(.1,300,3500,38),53.85+i*.07,.3*rng.random()+.08)
for a,g in((55.2,.8),(56.1,.8),(57.2,1.05)):put(fx,hit(.7,45,2600,7),a+.04,g);put(fx,boom(44,1),a+.04,g*.8)
for i in range(7):put(fx,bp(nz(.1),1800,6000)*np.sin(np.linspace(0,np.pi,int(.1*SR))),58.6+i*.155,.16)
put(fx,hit(.35,60,1400,13),59.78,1.0)
put(fx,rumble(2.0,55,190),60.1,.36)
for i in range(8):put(fx,ding(700-i*45,.35),63.6+i*.1,.04)
put(fx,whoosh(.9,120,1100),63.5,.25)
put(fx,hit(.25,100,1500,18),65.28,.6);put(fx,rumble(1.4),65.5,.5);put(fx,crackle(1.3,20),65.55,.2)
put(fx,boom(40,1.2),67.1,.5);put(fx,screech(700,760,1.3),67.1,.03)
put(fx,braam(41.2,1.7),68.62,.5);put(fx,crackle(1.3),68.6,.35);put(fx,rumble(1.3),68.6,.5)
put(fx,crackle(1.85,44),69.9,.35)
for i in range(34):
    u=i/34;put(fx,tick(1500+u*900),71.9+2.0*(1-(1-u)**2),.10)
put(fx,ding(660,1.2),73.75,.16);put(fx,boom(44,1.1),73.75,.6);put(fx,crackle(3.1),71.75,.2)
put(fx,boom(38,1.5),75.95,.55);put(fx,screech(520,540,.9),76.0,.035)
for i in range(18):put(fx,hit(.045,900,5200,80),78.5+1.45*i/18,.28)
put(fx,braam(36.7,1.9),80.35,.6);put(fx,boom(36,1.8),80.35,.9);put(fx,crackle(1.7,46),80.35,.45)
# ---------- narration
w=wave.open('audio/vo.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
SEG=[(0,0),(1.9,1.72),(3.25,1.7),(4.5,2.45),(39.8,2.95),(54.76,3.3),(64.99,3.7)]
for i,(a,o) in enumerate(SEG):
    b=SEG[i+1][0] if i+1<len(SEG) else len(v)/SR;x=v[int(a*SR):int(b*SR)].copy();f=int(.008*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);put(vo,x,a+o)
vo/=np.sqrt((vo[np.abs(vo)>.02]**2).mean())/.16
# duck music and fx under speech
en=np.sqrt(np.convolve(vo**2,np.ones(4410)/4410,'same'));dk=1-.72*np.clip(en/.05,0,1);dk=np.convolve(dk,np.ones(6615)/6615,'same')
mus/=np.abs(mus).max();end=np.clip((D-t)/.35,0,1)
mix=vo+mus*.25*(.55+.45*dk)+fx*.42*dk;mix*=end;mix=np.tanh(mix*1.05)
L_=mix;st=np.stack([L_,L_],1);h_=int(.011*SR);side=(mus*.25+fx*.16)*dk*end;st[:,0]+=.25*np.roll(side,h_);st[:,1]-=.25*np.roll(side,h_)
st/=np.abs(st).max()/.89
o=wave.open('audio/mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((st*32767).astype(np.int16).tobytes());o.close()
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
sp=en>.05;print('vo',rms(vo[sp]),'bed under speech',rms(((mus*.25*(.55+.45*dk)+fx*.42*dk))[sp]))
