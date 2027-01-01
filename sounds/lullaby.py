# Original creepy music-box lullaby: python3 lullaby.py out.wav
import sys,wave,numpy as np
SR=44100;B=.84;D=34.0;n=int(SR*D);R=np.random.default_rng(3);t=np.arange(n)/SR
# (midi note or None, beats), 3/4 time, 12 bars
M=[(76,1),(72,.5),(74,.5),(76,1), (77,1.5),(76,.5),(71,1), (72,1),(69,.5),(71,.5),(72,1), (75,2),(None,1),
(76,1),(72,.5),(74,.5),(76,1), (81,1.5),(80,.5),(77,1), (76,1),(75,1),(74,1), (70,3),
(88,1),(84,.5),(86,.5),(88,1), (89,1.5),(88,.5),(83,1), (84,1.25),(81,.75),(75,1), (69,3)]
BASS=[45,41,45,47,45,38,40,46,45,41,45,45]
H=[(57,60,64),(53,57,60),(57,60,64),(57,59,63),(57,60,64),(53,57,62),(56,59,62),(58,61,65),(57,60,64),(53,57,60),(57,60,63),(57,58,64)]
hz=lambda m:440*2**((m-69)/12)
def filt(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/hi)**4)*(1-1/(1+(f/lo)**4)),len(x))
box=np.zeros((n+SR*6,2));pad=np.zeros((n,2));low=np.zeros(n)
def pluck(m,at,g,pan):                       # a tine: inharmonic partials, slightly out of tune
    d=int(3.6*SR);x=np.arange(d)/SR;f=hz(m)*2**(R.normal(0,11)/1200);o=0
    for r,a,k in((1,1,1.5),(1.004,.5,1.3),(2.01,.28,2.6),(4.1,.22,6),(6.8,.12,11),(9.9,.06,20)):o=o+a*np.sin(2*np.pi*f*r*x+R.random()*.4)*np.exp(-x*k)
    o*=np.clip(x/.002,0,1);tick=filt(R.standard_normal(d),2500,7000)*np.exp(-x*160)*.25;o=(o+tick)*g
    i=int(at*SR)
    if i+d<len(box):box[i:i+d,0]+=o*(1-pan);box[i:i+d,1]+=o*pan
beat=.15;bar=0
def when(b):return beat+b*B+max(0,b-27)**2*.022   # the box winds down at the end
b=0
for k,(m,l) in enumerate(M):
    if m:pluck(m,when(b)+R.normal(0,.012),.5*(.85+.3*R.random()),.42)
    if m and b>=12 and k%5==2:pluck(m+1,when(b)+.06,.09,.7)     # a wrong note, far away
    b+=l
for i in range(12):
    pluck(BASS[i]+12,when(i*3),.34,.62)
    for j,h in((1,H[i][1]),(2,H[i][2])):
        if i not in(3,7,11):pluck(h,when(i*3+j)+R.normal(0,.01),.15,.68)
    a=when(i*3);e=when(i*3+3)+.8;env=np.clip((t-a)/1.1,0,1)*np.clip((e-t)/1.2,0,1)
    for c in(0,1):
        for h in H[i]:
            f=hz(h)*(1+(.0035 if c else -.0035));pad[:,c]+=env*sum(np.sin(2*np.pi*f*q*t+.5*np.sin(2*np.pi*(.31+.07*q)*t+c)+q)/q**1.6 for q in(1,2,3,4))
    low+=env*np.sin(2*np.pi*hz(BASS[i]-12 if BASS[i]>40 else BASS[i])*t)
y=box.copy()
for c in(0,1):                                # big empty room
    L=int(3.5*SR);ir=R.standard_normal(L)*np.exp(-np.arange(L)/SR*1.5);ir=filt(ir,250,3800);ir/=np.sqrt((ir**2).sum());N=len(y)+L
    y[:,c]+=.5*np.fft.irfft(np.fft.rfft(box[:,c],N)*np.fft.rfft(ir,N),N)[:len(y)]
y=y[:n]
breath=np.stack([filt(R.standard_normal(n),300,1100) for _ in(0,1)],1)*(np.clip(np.sin(2*np.pi*t/8.4-1.2),0,1)**2)[:,None]
y+=pad*.030+low[:,None]*.10+breath*.022
# tape wobble, getting worse towards the end
w=(.0016*np.sin(2*np.pi*.55*t)+.0004*np.sin(2*np.pi*5.3*t))*(1+1.4*t/D)+.002
y=np.stack([np.interp(t-w,t,y[:,c]) for c in(0,1)],1)
y=np.stack([filt(y[:,c],32,6500) for c in(0,1)],1)+.0022*R.standard_normal((n,2))
y*=(np.clip(t/.6,0,1)*np.clip((D-t)/3,0,1))[:,None];y=np.tanh(y/abs(y).max()*1.3);y*=.84/abs(y).max()
o=wave.open(sys.argv[1],'wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((y*32767).astype('<i2').tobytes());o.close()
