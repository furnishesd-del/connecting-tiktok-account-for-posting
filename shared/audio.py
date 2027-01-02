# sound for a video folder: voice (a little deeper), the alarm once as the globe goes grey, then only the lullaby. writes audio/mix.wav
import numpy as np,wave,json,subprocess,sys
SR=44100;P=json.load(open('audio/plan.json'));D=P['DUR'];N=int(D*SR);t=np.arange(N)/SR;PITCH=P.get('pitch',.905);T0,T1,GR=P.get('op',[3.72,4.80,6.0]);T0=T0 or 3.72;T1=T1 or 4.80;FAST=GR<5;LU=GR+.9   # about 1.7 semitones down, same speed
def load(p,ch=1,af=None):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,*(['-af',af] if af else []),'-ac',str(ch),'-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,np.int16)/32768.;return x if ch==1 else x.reshape(-1,ch)
DEEP=f'rubberband=pitch={PITCH}:formant=shifted:pitchq=quality:transients=smooth:window=long,equalizer=f=120:t=q:w=1:g=2,highpass=f=55'
ma=lambda x,n:(lambda c:(c[n:]-c[:-n])/n)(np.cumsum(np.concatenate([[0],np.pad(x,(n//2,n-n//2-1),'edge')])))
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);y=np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x));return y/(np.abs(y).max()+1e-9)
# ---------------- voice
def lag(a,b,m=6000):   # samples b is late against a (loudness shape), so the deeper voice stays on the captions
    e=lambda x:np.sqrt(np.maximum(ma(x**2,441),0))[::44];A,B=e(a),e(b);n=min(len(A),len(B));A=A[:n]-A[:n].mean();B=B[:n]-B[:n].mean();k=m//44;c=[(A[k:n-k]*B[k+d:n-k+d]).sum() for d in range(-k,k+1)];return (int(np.argmax(c))-k)*44
SRC={};vo=np.zeros(N)
for k,p in(('m','audio/vo.mp3'),('y','../yungay/audio/vo.mp3')):
    if k not in{v[0] for v in P['vo']}:continue
    a=load(p);b=load(p,1,DEEP) if PITCH!=1 else load(p,1,'highpass=f=45');d=lag(a,b) if PITCH!=1 else 0;b=np.concatenate([b[d:],np.zeros(d)]) if d>=0 else np.concatenate([np.zeros(-d),b]);print(k,'shift was',d,'samples');SRC[k]=b/np.sqrt((b[np.abs(b)>.02]**2).mean())*.16
for s,a,b,at in P['vo']:
    x=SRC[s][int(a*SR):int(b*SR)].copy();f=int(.01*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int(at*SR);vo[i:i+len(x)]+=x[:max(0,N-i)]
on=np.abs(vo)>.012;lv=ma(np.where(on,vo**2,0),int(1.6*SR))/np.maximum(ma(on*1.,int(1.6*SR)),.01);vo*=ma(np.clip(.16/np.sqrt(lv+1e-7),.8,1.78),26461)
# ---------------- alarm: once, fading out while the lullaby fades in
GO=GR+.03;HOLD=.7 if FAST else .95;al=load('../sounds/alarm.mp3',2);al=al[int(np.argmax(np.abs(al).max(1)>.02)):];al=al/np.sqrt((al**2).mean())*.2;al=al[:int(2.1*SR)] if FAST else al;n=len(al);x=np.arange(n)/SR;L=n/SR;al*=(np.cos(np.clip((x-HOLD)/(L-HOLD),0,1)*np.pi/2)**1.3)[:,None];al[:60]*=np.linspace(0,1,60)[:,None]
sir=np.zeros((N,2));i=int(GO*SR);sir[i:i+n]=al
# ---------------- lullaby (same tune as sounds/lullaby.py), all the way through
B=.84;R=np.random.default_rng(3);hz=lambda m:440*2**((m-69)/12)
BAR=[[(76,1),(72,.5),(74,.5),(76,1)],[(77,1.5),(76,.5),(71,1)],[(72,1),(69,.5),(71,.5),(72,1)],[(75,2),(None,1)],[(76,1),(72,.5),(74,.5),(76,1)],[(81,1.5),(80,.5),(77,1)],[(76,1),(75,1),(74,1)],[(70,3)],[(88,1),(84,.5),(86,.5),(88,1)],[(89,1.5),(88,.5),(83,1)],[(84,1.25),(81,.75),(75,1)],[(69,3)]]
BASS=[45,41,45,47,45,38,40,46,45,41,45,45];H=[(57,60,64),(53,57,60),(57,60,64),(57,59,63),(57,60,64),(53,57,62),(56,59,62),(58,61,65),(57,60,64),(53,57,60),(57,60,63),(57,58,64)]
bx=np.zeros((N+SR*8,2));pad=np.zeros((N,2));low=np.zeros(N)
def pluck(m,at,g,pan):
    d=int(3.4*SR);x=np.arange(d)/SR;f=hz(m)*2**(R.normal(0,11)/1200);o=sum(a*np.sin(2*np.pi*f*r*x+R.random()*.4)*np.exp(-x*k) for r,a,k in((1,1,1.5),(1.004,.5,1.3),(2.01,.28,2.6),(4.1,.22,6),(6.8,.12,11),(9.9,.06,20)))*np.clip(x/.002,0,1)
    o=(o+bp(R.standard_normal(d),2500,7000)*np.exp(-x*160)*.35)*g;i=int(at*SR)
    if i+d<len(bx):bx[i:i+d,0]+=o*(1-pan);bx[i:i+d,1]+=o*pan
def play(bars,t0,tr=0,g=1.,beat=B,wrong=0,pg=1.):
    for j,b in enumerate(bars):
        a=q=t0+j*3*beat
        if a>D:break
        for k,(m,l) in enumerate(BAR[b]):
            if m:
                pluck(m+tr,q+R.normal(0,.012),.5*g*(.85+.3*R.random()),.42)
                if wrong and k==1:pluck(m+tr+1,q+.06,.12*g,.72)
            q+=l*beat
        pluck(BASS[b]+12,a,.34*g,.62)
        if b not in(3,7,11):
            for z,h in((1,H[b][1]),(2,H[b][2])):pluck(h,a+z*beat+R.normal(0,.01),.15*g,.68)
        en=np.clip((t-a)/.9,0,1)*np.clip((a+3*beat+.8-t)/1.1,0,1)*pg
        for c in(0,1):
            for h in H[b]:f=hz(h)*(1+(.0035 if c else -.0035));pad[:,c]+=en*sum(np.sin(2*np.pi*f*r*t+.5*np.sin(2*np.pi*(.31+.07*r)*t+c)+r)/r**1.6 for r in(1,2,3))
        low[:]+=en*np.sin(2*np.pi*hz(BASS[b]-12 if BASS[b]>40 else BASS[b])*t)
    return a+3*beat
T=play(range(12),LU);T=play(range(8),T,-12,1.05,.88,1,1.25);T=play(range(8,12),T,0,1,.88,1,1.1);T=play([0,1,2,3,8,9,10,11],T,0,.95,.84,1,1)
while T<D:T=play(range(12),T,0,.95,.84,1,1) # long videos: keep playing to the end
y=bx.copy()
for c in(0,1):
    Ln=int(3.2*SR);ir=bp(R.standard_normal(Ln)*np.exp(-np.arange(Ln)/SR*1.6),250,3800);ir/=np.sqrt((ir**2).sum());n_=len(y)+Ln;y[:,c]+=.5*np.fft.irfft(np.fft.rfft(bx[:,c],n_)*np.fft.rfft(ir,n_),n_)[:len(y)]
y=y[:N]+pad*.032+low[:,None]*.11+.05*np.sin(2*np.pi*41.2*t)[:,None]
wb=(.0016*np.sin(2*np.pi*.55*t)+.0004*np.sin(2*np.pi*5.3*t))*(1+1.1*t/D)+.002;mus=np.stack([np.interp(t-wb,t,y[:,c]) for c in(0,1)],1)
mus*=(np.sin(np.clip((t-LU)/1.7,0,1)*np.pi/2)**1.4)[:,None];mus/=np.abs(mus).max()
# ---------------- globe ticks before the alarm
fx=np.zeros(N)
def put(x,at,g):i=int(at*SR);fx[i:i+len(x)]+=x*g
t_=lambda d:np.arange(int(d*SR))/SR;rng=np.random.default_rng(11)
def ding(f,d):x=t_(d);return sum(a*np.sin(2*np.pi*f*m*x)*np.exp(-x*k) for m,a,k in((1,1,4),(2.01,.4,7),(3.9,.2,11)))
last=None
for i in range(int(T0*SR/100)):
    u=min(1,i*100/SR/(T0-.02));q=int(((400 if FAST else 720)*(1-u)**2.6)//13)
    if last is not None and q!=last:x=t_(.035);put((np.sin(2*np.pi*(2000+300*(q%2))*x)+.4*rng.standard_normal(len(x)))*np.exp(-x*190),i*100/SR,.09)
    last=q
put(ding(880,1.4),T0,.10);put(ding(1174,1),T1+.04,.07);fx*=(t<GR)
# ---------------- mix
en=np.sqrt(np.maximum(ma(vo**2,4411),0));dk=ma(1-np.clip(en/.05,0,1),6615);end=np.clip((D-.05-t)/.9,0,1)
still=1-np.clip((t-GO+.06)/.01,0,1)*np.clip((GO-.002-t)/.001,0,1)
bed=mus*(.40+.20*dk)[:,None];st=(vo+fx)[:,None]+bed+sir;st=np.tanh(st*1.05)*(end*still)[:,None];st/=np.abs(st).max()/.89
o=wave.open('audio/mix.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((st*32767).astype('<i2').tobytes());o.close();np.save('/tmp/vo_%s.npy'%sys.argv[1],vo.astype(np.float32))
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp=en>.05;print('dur %.2f voice %.1f  music under voice %.1f  alarm %.1f'%(D,db(vo[sp]),db(bed[sp]),db(sir[int(GO*SR):int((GO+1)*SR)])))
for a in np.arange(GR,GR+3.5,.5):k=(t>=a)&(t<a+.5);print('%.1f alarm %.0f lullaby %.0f voice %.0f'%(a,db(sir[k]),db(bed[k]),db(vo[k])))
