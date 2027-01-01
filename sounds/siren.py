# Dramatic siren hit: python3 siren.py out.wav
import sys,wave,numpy as np
SR=44100;D=4.6;n=int(SR*D);t=np.arange(n)/SR;R=np.random.default_rng(7)
def filt(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/hi)**4)*(1-1/(1+(f/lo)**4)),len(x))
def saw(f,ph):
    p=ph+np.cumsum(f)/SR;o=0
    for k in range(1,26):o=o+np.sin(2*np.pi*k*p)/k*(k*f<9000)
    return o
# siren glide: slams in, rises, holds with a slow wail, sags at the end
g=2**((-5*np.exp(-t/.13)+.55*np.sin(2*np.pi*.85*t-1.2)*np.clip(t/.6,0,1)-3.5*np.clip((t-2.5)/2.1,0,1)**1.6)/12)
def side(s):
    o=0
    for f,a in((55,.55),(110,.4),(165,.5),(233,.75),(277,.5),(392,.55),(454,.5)):
        for d in(-.006,.005):o=o+a*saw(f*(1+d*s+R.uniform(-.002,.002))*g,R.random())
    o=np.tanh(o*.42)
    bright=filt(o,40,3200);dark=filt(o,40,650);m=np.exp(-t/1.5)
    o=bright*m+dark*(1-m)*1.1
    o*=1+.16*np.sin(2*np.pi*6.5*t)
    o*=np.clip(t/.018,0,1)*np.where(t<2,1-.12*t,.76*np.exp(-(t-2)/.75))
    hit=filt(R.standard_normal(n),60,2600)*np.exp(-t*9)*1.1
    return o*.8+hit*.55
sub=np.sin(2*np.pi*(33*t+38*.09*(1-np.exp(-t/.09))))*np.exp(-t*1.1)*.75
out=[]
for s in(1,-1):
    d=side(s);ir=R.standard_normal(int(2.4*SR))*np.exp(-np.arange(int(2.4*SR))/SR*2.4);ir=filt(ir,120,2800);ir/=np.sqrt((ir**2).sum())
    N=n+len(ir);w=np.fft.irfft(np.fft.rfft(d,N)*np.fft.rfft(ir,N),N)[:n]
    out.append(d+.38*w+sub)
y=np.stack(out,1);y=np.tanh(y/abs(y).max()*1.9);y*=np.clip((D-t)/.7,0,1)[:,None]**1.5;y*=.88/abs(y).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
