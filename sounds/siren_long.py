# Full-length siren bed: slam, low siren underneath, loud spikes, huge last hit.
# python3 siren_long.py siren.wav out.wav   (0:00 here = the moment the screen goes grey)
import sys,wave,numpy as np
SR=44100;START=6.0;L=76.2;n=int(SR*L);t=np.arange(n)/SR;R=np.random.default_rng(11)
w=wave.open(sys.argv[1]);S=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
def filt(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/hi)**4)*(1-1/(1+(f/lo)**4)),len(x))
def pitch(x,r):
    i=np.arange(0,len(x)-1,r);return np.stack([np.interp(i,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
# (video time, loudness, pitch, length): on the dramatic moments of the Centralia video
SP=[(13.95,.34,1,1.6),(16.88,.6,.94,2.2),(20.0,.36,1.06,1.5),(21.82,.5,1,1.6),(23.9,.42,.89,1.6),(26.07,.5,1,1.8),(28.3,.34,1.12,1.4),(30.4,.36,.94,1.4),
(32.35,.6,1.12,1.6),(35.9,.46,.84,1.8),(39.35,.34,1,1.3),(41.05,.85,.94,2.4),(43.75,.5,1.06,2),(48.65,.4,.79,1.6),(50.0,.62,1,1.6),(53.6,.48,.89,1.8),(56.15,.34,1,1.4),(58.9,.42,.94,1.5),
(62.1,.34,.84,1.8),(65.5,.5,1.06,1.6),(67.7,.42,1.12,1.4),(68.9,.66,1,1.8),(71.75,.45,.84,2),(74.9,.36,.94,1.5)]
bed=np.zeros((n,2));g=2**(.5*np.sin(2*np.pi*t/7.3)/12+.35*np.sin(2*np.pi*t/2.9)/12)
for c,s in((0,1),(1,-1)):
    for f,a in((55,.6),(82.5,.3),(110,.45),(165,.4),(233,.34),(277,.16)):
        p=R.random()+np.cumsum(f*(1+.003*s)*g)/SR
        for k in range(1,7):bed[:,c]+=a*np.sin(2*np.pi*k*p)/k**1.3
    bed[:,c]=filt(np.tanh(bed[:,c]*.5)+.05*filt(R.standard_normal(n),80,500),35,520)
bed*=(.8+.2*np.sin(2*np.pi*t/3.65))[:,None]*np.clip((t-.8)/2.5,0,1)[:,None]
bed*=.085/np.sqrt((bed[5*SR:]**2).mean())
fx=np.zeros((n+6*SR,2));duck=np.ones(n)
def put(x,at,g):i=int(at*SR);fx[i:i+len(x)]+=x*g
put(S,0,.95)
for at,a,r,d in SP:
    x=pitch(S,r)[:int(d*SR)].copy();x*=(np.clip((d-np.arange(len(x))/SR)/(d*.75),0,1)**1.6)[:,None];put(x,at-START,a)
    i=int((at-START)*SR);b=int(.09*SR);duck[i-b:i]*=np.linspace(1,.15,b)          # tiny dip so each spike jumps out
end=80.3-START;j=int((end-.18)*SR);duck[j:]=0;put(pitch(S,.84),end,1.0)
y=bed*duck[:,None]+fx[:n];k=int((end-.18)*SR);m=int(end*SR);y[k:m]*=np.linspace(1,0,m-k)[:,None]**3
y=np.tanh(y*1.15)/np.tanh(1.15);y*=np.clip((L-t)/.25,0,1)[:,None];y*=.88/abs(y).max()
o=wave.open(sys.argv[2],'wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((y*32767).astype('<i2').tobytes());o.close()
