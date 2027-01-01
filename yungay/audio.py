# sound for the Yungay video: lullaby arrangement + siren + effects + voice -> audio/mix.wav
import numpy as np,wave,re
SR=44100;D=85.0;N=int(D*SR);rng=np.random.default_rng(11);t=np.arange(N)/SR
fx=np.zeros(N);sir=np.zeros(N);vo=np.zeros(N)
t_=lambda d:np.arange(int(d*SR))/SR
def put(b,x,at,g=1.):
    i=int(at*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
nz=lambda d:rng.standard_normal(int(d*SR))
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);y=np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x));return y/(np.abs(y).max()+1e-9)
def env(n,a,r):
    e=np.ones(n);A=int(a*SR);Q=min(n,int(r*SR));e[:A]=np.linspace(0,1,A);e[n-Q:]*=np.linspace(1,0,Q)**1.6;return e
def whoosh(d=.3,lo=300,hi=3500):x=bp(nz(d),lo,hi);return x*np.sin(np.linspace(0,1,len(x))*np.pi)**2
def boom(f=46,d=1.4,dr=2.2,k=3.):x=t_(d);return np.sin(2*np.pi*(f*x+f*dr*.06*(1-np.exp(-x/.06))))*np.exp(-x*k)+.25*bp(nz(d),40,400)*np.exp(-x*12)
def hit(d=.35,lo=80,hi=1600,k=18):return bp(nz(d),lo,hi)*np.exp(-t_(d)*k)
def tick(f=2300):x=t_(.035);return (np.sin(2*np.pi*f*x)+.4*rng.standard_normal(len(x)))*np.exp(-x*190)
def ding(f,d=1.1):x=t_(d);return sum(a*np.sin(2*np.pi*f*m*x)*np.exp(-x*k) for m,a,k in((1,1,4),(2.01,.4,7),(3.9,.2,11)))
def rumble(d,lo=30,hi=130,a=.15,r=.4):x=bp(nz(d),lo,hi);return x*env(len(x),a,min(r,d*.6))
def wind(d):x=bp(nz(d),250,1100);return x*(.6+.4*np.sin(2*np.pi*.45*t_(d)[:len(x)]))*env(len(x),.12,.25)
def debris(d,r=30,lo=200,hi=3500):
    x=np.zeros(int(d*SR))
    for _ in range(int(d*r)):
        i=int(rng.random()*max(1,len(x)-2600));x[i:i+2500]+=rng.standard_normal(2500)*np.exp(-np.arange(2500)/rng.uniform(120,700))*rng.uniform(.15,1)
    return bp(x,lo,hi)*env(len(x),.05,.2)
def braam(f=55,d=2.,k=1.5):x=t_(d);y=sum(np.sin(2*np.pi*f*q*(1+.0025*j)*x)/q for q in range(1,9) for j in(-1,1))*np.minimum(1,x/.04)*np.exp(-x*k);return y/np.abs(y).max()
def screech(f0,f1,d):x=t_(d);p=2*np.pi*np.cumsum(np.linspace(f0,f1,len(x)))/SR;return (np.sin(p)+.5*np.sin(1.06*p))*np.sin(np.linspace(0,1,len(x))*np.pi)
# ---------------- siren: the wail + the deep hit it was missing
w=wave.open('audio/sirenA.wav');wail=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;e=np.sqrt(np.convolve(wail**2,np.ones(2205)/2205,'same'));i0=max(0,int(np.argmax(e>.35*e.max()))-900);wail=wail[i0:];wail=wail/np.abs(wail).max()
def siren(d=3.4,g=1.,k=.55,f=49):
    n=int(d*SR);x=t_(d);y=np.zeros(n);q=min(n,len(wail));y[:q]+=.62*wail[:q]*env(q,.004,min(1.2,d*.45))
    low=braam(f,d,k)*1.0+.9*boom(f*.94,d,2.4,k*1.6);low=low+.5*bp(np.tanh(3*braam(f*2,d,k)),60,420)*np.exp(-x*k)
    y+=.95*low/np.abs(low).max()*(1+.12*np.sin(2*np.pi*5.2*x));y+=.5*hit(d,60,2500,9)[:n];return np.tanh(1.4*y)*env(n,.002,min(.9,d*.4))*g
put(sir,siren(3.6,1.),6.14)
SP=[(9.66,1.9,.42),(15.05,1.5,.38),(16.3,1.6,.34),(21.25,1.6,.46),(24.82,1.3,.36),(27.95,1.5,.30),(37.57,1.0,.40),(38.45,2.2,.55),(40.1,1.3,.38),(41.5,1.2,.40),(46.62,1.9,.72),(48.4,1.4,.40),(49.8,1.6,.55),(51.26,1.8,.55),(52.98,1.6,.42),(54.84,1.2,.62),(55.74,1.75,.95),(60.05,1.5,.42),(62.85,1.1,.46),(66.9,1.5,.36),(70.95,1.5,.50),(77.05,1.7,.52),(82.74,2.1,1.)]
for a,d,g in SP:put(sir,siren(d,1.,1.0,[49,46.2,43.6][int(a)%3]),a,g)
# ---------------- lullaby (same tune as sounds/lullaby.py), cut to the story
B=.84;R=np.random.default_rng(3);hz=lambda m:440*2**((m-69)/12)
BAR=[[(76,1),(72,.5),(74,.5),(76,1)],[(77,1.5),(76,.5),(71,1)],[(72,1),(69,.5),(71,.5),(72,1)],[(75,2),(None,1)],[(76,1),(72,.5),(74,.5),(76,1)],[(81,1.5),(80,.5),(77,1)],[(76,1),(75,1),(74,1)],[(70,3)],[(88,1),(84,.5),(86,.5),(88,1)],[(89,1.5),(88,.5),(83,1)],[(84,1.25),(81,.75),(75,1)],[(69,3)]]
BASS=[45,41,45,47,45,38,40,46,45,41,45,45];H=[(57,60,64),(53,57,60),(57,60,64),(57,59,63),(57,60,64),(53,57,62),(56,59,62),(58,61,65),(57,60,64),(53,57,60),(57,60,63),(57,58,64)]
box=np.zeros((N+SR*6,2));pad=np.zeros((N,2));low=np.zeros(N)
def pluck(m,at,g,pan):
    d=int(3.4*SR);x=np.arange(d)/SR;f=hz(m)*2**(R.normal(0,11)/1200);o=sum(a*np.sin(2*np.pi*f*r*x+R.random()*.4)*np.exp(-x*k) for r,a,k in((1,1,1.5),(1.004,.5,1.3),(2.01,.28,2.6),(4.1,.22,6),(6.8,.12,11),(9.9,.06,20)))*np.clip(x/.002,0,1)
    o=(o+bp(R.standard_normal(d),2500,7000)*np.exp(-x*160)*.35)*g;i=int(at*SR);box[i:i+d,0]+=o*(1-pan);box[i:i+d,1]+=o*pan
def play(bars,t0,tr=0,g=1.,beat=B,chords=1,wrong=0,pg=1.):
    for j,b in enumerate(bars):
        a=t0+j*3*beat;q=a
        for k,(m,l) in enumerate(BAR[b]):
            if m:
                pluck(m+tr,q+R.normal(0,.012),.5*g*(.85+.3*R.random()),.42)
                if wrong and k==1:pluck(m+tr+1,q+.06,.12*g,.72)
            q+=l*beat
        pluck(BASS[b]+12,a,.34*g,.62)
        if chords and b not in(3,7,11):
            for z,h in((1,H[b][1]),(2,H[b][2])):pluck(h,a+z*beat+R.normal(0,.01),.15*g,.68)
        en=np.clip((t-a)/.9,0,1)*np.clip((a+3*beat+.8-t)/1.1,0,1)*pg
        for c in(0,1):
            for h in H[b]:
                f=hz(h)*(1+(.0035 if c else -.0035));pad[:,c]+=en*sum(np.sin(2*np.pi*f*r*t+.5*np.sin(2*np.pi*(.31+.07*r)*t+c)+r)/r**1.6 for r in(1,2,3))
        low[:]+=en*np.sin(2*np.pi*hz(BASS[b]-12 if BASS[b]>40 else BASS[b])*t)
play(range(12),7.75)                                   # your childhood: the whole tune, until the ground shakes
play([8],43.75,0,.55,1.15,0,0,.25)                     # it stops: a few notes alone in the dust
play([6,7],46.5,-12,.9,.62,1,1,1.5)                    # only the beginning
play([4,5,6,7],50.2,-12,.7,.58,0,1,1.6)                # the slide
play([0,1,2],57.75,0,.75,B,1,1,1.1)                    # the cemetery
play([8,9,10,3],65.95,0,.9,.90,1,0,1)                  # nothing left
i76=box.copy()
play([0],77.05,0,1.0,.80,1,0,.2)                       # dad's radio
play([8,10],79.5,0,.95,.74,1,1,.8)                     # see for yourself
y=box.copy()
for c in(0,1):
    Ln=int(3.2*SR);ir=R.standard_normal(Ln)*np.exp(-np.arange(Ln)/SR*1.6);ir=bp(ir,250,3800);ir/=np.sqrt((ir**2).sum());n=len(y)+Ln;y[:,c]+=.5*np.fft.irfft(np.fft.rfft(box[:,c],n)*np.fft.rfft(ir,n),n)[:len(y)]
y=y[:N]
rad=np.clip((t-76.9)/.05,0,1)*np.clip((79.0-t)/.15,0,1)   # through the radio speaker
m=np.tanh(1.6*bp(y.mean(1),420,2600))*.9*np.abs(y).max()*.75;y=y*(1-rad)[:,None]+(m*rad)[:,None]
breath=np.stack([bp(R.standard_normal(N),300,1100) for _ in(0,1)],1)*(np.clip(np.sin(2*np.pi*t/8.4-1.2),0,1)**2)[:,None]
y+=pad*.032+low[:,None]*.11+breath*.05
y+=.05*np.sin(2*np.pi*41.2*t)[:,None]*(t>7)[:,None]
wb=(.0016*np.sin(2*np.pi*.55*t)+.0004*np.sin(2*np.pi*5.3*t))*(1+1.1*t/D)+.002;mus=np.stack([np.interp(t-wb,t,y[:,c]) for c in(0,1)],1)
gate=np.clip((t-7.0)/.8,0,1)*(1-np.clip((t-38.42)/.12,0,1)*np.clip((43.6-t)/.1,0,1))*(1-np.clip((t-57.15)/.1,0,1)*np.clip((57.7-t)/.05,0,1))*np.clip((82.72-t)/.05,0,1)
mus*=gate[:,None];mus/=np.abs(mus).max()
# ---------------- globe
last=None
for i in range(int(3.72*SR/100)):
    u=min(1,i*100/SR/3.7);q=int((77.7-720+720*(1-(1-u)**2.6))//13)
    if last is not None and q!=last:put(fx,tick(2000+300*(q%2)),i*100/SR,.22)
    last=q
put(fx,ding(880,1.4),3.72,.24);put(fx,boom(60,1),3.72,.5);put(fx,ding(1174,1),4.78,.16)
# ---------------- cuts
src=open('shots.mjs').read();cuts=[float(a) for a in re.findall(r'^add\(([\d.]+),',src,re.M)];quiet={7.0,43.49,57.62,66.0}
for i,c in enumerate(cuts):
    if c>7 and c not in quiet:put(fx,whoosh(.26,250+150*(i%3),2600+500*(i%4)),c-.12,.13)
W=lambda a,d,g:put(fx,wind(d),a,g)
W(8,2.7,.10);W(12.7,5.6,.16);W(25.8,2.7,.10);W(43.5,1.6,.10);W(48.28,1.5,.16);W(63.66,7,.13);W(72.25,1.6,.1);W(82.7,2,.12)
# ---------------- shot by shot
for a in(12.95,13.35,13.75,14.15):put(fx,hit(.16,900,6500,34),a,.34);put(fx,ding(1900,.3),a,.05)
put(fx,screech(700,240,.9),14.9,.06);put(fx,debris(.9,16,900,6000),15.0,.16)
for a in(16.55,17.45,18.3):put(fx,hit(.4,60,1900,12),a,.6);put(fx,debris(.5,40),a,.32)           # bites
put(fx,whoosh(.35,800,5000),19.41,.2);put(fx,rumble(1.4,30,160),21.2,.55)
put(fx,hit(.2,100,1400,20),22.85,.3)
for i in range(5):put(fx,bp(nz(.11),2200,7500)*np.sin(np.linspace(0,np.pi,int(.11*SR))),23.85+i*.14,.13)
put(fx,hit(.9,90,3200,6),24.8,1.0);put(fx,ding(310,1.3),24.8,.22);put(fx,ding(447,1.1),24.81,.15)
for i in range(6):put(fx,hit(.1,90,900,40),25.85+i*.165,.45)
for i in range(8):put(fx,bp(nz(.09),1500,7000)*np.sin(np.linspace(0,np.pi,int(.09*SR))),26.95+i*.144,.20)
put(fx,bp(nz(.3),1500,6000)*np.sin(np.linspace(0,np.pi,int(.3*SR))),30.06,.16)
put(fx,hit(.25,90,1800,18),31.08,.8);put(fx,whoosh(.75,120,1500),31.15,.4);put(fx,bp(nz(1.4),500,2400)*env(int(1.4*SR),.3,.5),30.7,.09)
put(fx,bp(nz(1.7),700,4200)*env(int(1.7*SR),.1,.2),32.25,.075)
for i in range(4):put(fx,screech(600+300*i,1500-200*i,.14),32.3+i*.13,.03)
for i,f in enumerate((523,659,784,659,523,659)):put(fx,ding(f,.5),34.1+i*.16,.07)
for i in range(9):put(fx,tick(1500 if i%2 else 1150),36.25+i*.25,.55)
put(fx,hit(.3,200,3000,14),37.57,.7)
put(fx,rumble(4.35,24,150,.25,.7),38.42,1.15);put(fx,rumble(4.2,60,420,.3,.7),38.42,.5);put(fx,debris(3.9,34),38.5,.55)
for a in(40.2,40.45,40.75):put(fx,hit(.35,300,5200,13),a,.55)
for a in(41.55,41.8,42.0):put(fx,hit(.7,45,2600,7),a,.9)
for i in range(16):put(fx,hit(.1,500,4500,36),41.7+i*.075,.3*rng.random()+.1)
for i in range(5):put(fx,hit(.07,700,4200,50),42.75+i*.19,.12-.018*i)
for i in range(3):put(fx,boom(46,.5),44.0+i*.38,.35);put(fx,boom(44,.4),44.13+i*.38,.2)                # heartbeat
for i in range(7):put(fx,hit(.3,500,7500,16),48.4+i*.17,.28);put(fx,debris(.25,20,1500,7000),48.4+i*.17,.12)
put(fx,hit(1.2,40,5200,4),49.95,1.1);put(fx,boom(36,2),49.97,1.0);put(fx,screech(520,70,1.2),49.95,.10)
ro=bp(nz(7.5),28,210);hi=bp(nz(7.5),200,1900);x=t_(7.5)[:len(ro)];e=np.interp(x,[0,.6,2.2,4.4,5.9,7.2,7.3,7.5],[0,.35,.7,.8,1.25,1.1,0,0]);put(fx,ro*e,50.0,1.15);put(fx,hi*e,50.0,.42);put(fx,debris(7.2,26,90,1800)*np.interp(t_(7.2),[0,2,5,7.2],[.2,.6,1,1]),50.0,.8)
put(fx,hit(1.3,40,3800,3.6),55.78,1.2);put(fx,boom(38,1.6),55.78,1.1)
for i in range(10):put(fx,hit(.3,150,3500,14),55.9+i*.12,.5*rng.random()+.2)
for i in range(13):put(fx,hit(.1,90,900,40),57.72+i*.175,.5)
put(fx,rumble(4.6,26,170,.2,.8),57.7,.62);put(fx,debris(4.4,18,90,1500),57.8,.32)
put(fx,ding(196,2.4),60.05,.34);put(fx,ding(147,2.6),60.06,.28)                                            # church bell
for i in range(22):put(fx,bp(nz(.05),1800,7000)*np.exp(-t_(.05)*50),62.22+.72*(1-(1-i/22)**2),.26)
put(fx,hit(.3,90,1800,15),62.66,.7)
put(fx,bp(nz(1.2),700,3800)*env(int(1.2*SR),.3,.8),66.75,.10)
put(fx,whoosh(.5,120,1400),70.44,.25);put(fx,hit(.3,90,1500,16),72.38,.6);put(fx,rumble(.9,30,140),72.95,.35)
for a in(73.95,74.85,75.85):put(fx,whoosh(.42,70,900),a-.08,.55);put(fx,hit(.5,45,700,9),a+.28,.75)
put(fx,ding(185,1.5),75.05,.24);put(fx,rumble(5,26,120,.3,.6),73.9,.3)
put(fx,bp(nz(2.0),900,4500)*env(int(2*SR),.05,.1),76.92,.07)
for i in range(11):put(fx,hit(.045,900,5200,80),80.7+1.55*i/11,.3)
put(fx,boom(34,2.1,2.2,1.4),82.74,.9);put(fx,braam(36.7,2),82.74,.5)
# ---------------- narration
w=wave.open('audio/vo.wav');v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
SEG=[tuple(map(float,p)) for p in re.findall(r'\[([\d.]+),([\d.]+)\]',re.search(r'const SEG=(.*)',src).group(1))]
for i,(a,o) in enumerate(SEG):
    b=SEG[i+1][0] if i+1<len(SEG) else len(v)/SR;x=v[int(a*SR):int(b*SR)].copy();f=int(.008*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);put(vo,x,a+o)
vo/=np.sqrt((vo[np.abs(vo)>.02]**2).mean())/.16
# even out the voice: slow gain that lifts the quieter lines, at most +5 / -2 dB
ma=lambda x,n:(lambda c:(c[n:]-c[:-n])/n)(np.cumsum(np.concatenate([[0],np.pad(x,(n//2,n-n//2-1),'edge')])))
on=np.abs(vo)>.012;lv=ma(np.where(on,vo**2,0),int(1.6*SR))/np.maximum(ma(on*1.,int(1.6*SR)),.01);gn=ma(np.clip(.16/np.sqrt(lv+1e-7),.8,1.78),26461);vo*=gn
en=np.sqrt(np.maximum(ma(vo**2,4411),0));dk=1-np.clip(en/.05,0,1);dk=ma(dk,6615)
end=np.clip((D-.08-t)/.3,0,1)
still=1-np.clip((t-6.0)/.004,0,1)*np.clip((6.14-t)/.002,0,1)        # the split second of silence as it goes grey
bed=(mus*(.27+.19*dk)[:,None]);f=(fx*.40*(.34+.66*dk));s=sir*.62*(.42+.58*dk);h_=int(.011*SR)
mono=vo+f+s;st=np.stack([mono,mono],1)+bed;side=f*.3;st[:,0]+=.3*np.roll(side,h_);st[:,1]-=.3*np.roll(side,h_)
st=np.tanh(st*1.05)*(end*still)[:,None];st/=np.abs(st).max()/.89
o=wave.open('audio/mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((st*32767).astype('<i2').tobytes());o.close()
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp=en>.05
print('voice %.1f  music under voice %.1f  fx+siren under voice %.1f'%(db(vo[sp]),db(bed[sp]),db((f+s)[sp])))
for a,b in((6.2,6.9),(7.8,37),(38.5,42.5),(43.6,45),(50,55.7),(57.7,63),(66,76),(77,78.9)):
    k=(t>a)&(t<b)&sp if b-a>1 else (t>a)&(t<b);print(a,b,'voice %.1f music %.1f fx %.1f siren %.1f'%(db(vo[k]),db(bed[k]),db(f[k]),db(s[k])))
