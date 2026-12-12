# Original percussive bed + cut SFX for Box Office Bytes (generated, no samples).
import numpy as np, wave, sys
SR=48000; DUR=53.0; BPM=100; beat=60/BPM
n=int(SR*DUR); L=np.zeros(n); R=np.zeros(n)
rng=np.random.default_rng(13)
def add(sig,t,pan=0.0,g=1.0):
    i=int(t*SR); j=min(n,i+len(sig)); s=sig[:j-i]*g
    L[i:j]+=s*(1-max(0,pan)); R[i:j]+=s*(1+min(0,pan))
def kick():
    t=np.arange(int(0.45*SR))/SR; f=48+90*np.exp(-t*28)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)
def clap():
    t=np.arange(int(0.25*SR))/SR; nz=rng.standard_normal(len(t))
    env=np.exp(-t*22)*(1+0.6*np.sin(2*np.pi*t*90))
    return np.convolve(nz,np.ones(6)/6,'same')*env*0.5
def hat():
    t=np.arange(int(0.06*SR))/SR; nz=rng.standard_normal(len(t)); nz=np.diff(nz,prepend=0)
    return nz*np.exp(-t*80)*0.18
def whoosh(d=0.5):
    t=np.arange(int(d*SR))/SR; nz=rng.standard_normal(len(t))
    k=np.ones(40)/40; lp=np.convolve(nz,k,'same'); env=(t/d)**2.2
    return (nz-lp)*env*0.35
def impact():
    t=np.arange(int(1.2*SR))/SR
    return (np.sin(2*np.pi*42*t)*np.exp(-t*3)+0.3*rng.standard_normal(len(t))*np.exp(-t*25))*0.9
def pad(t0,t1,freqs,g=0.05):
    t=np.arange(int((t1-t0)*SR))/SR; s=sum(np.sin(2*np.pi*f*t+ i) for i,f in enumerate(freqs))
    env=np.minimum(1,t/0.8)*np.minimum(1,(t1-t0-t)/0.8)
    add(s*env,t0,0,g)
cuts=[0,9,18,25.87,31,40,46.4]
for c in cuts:
    if c>0.5: add(whoosh(),c-0.5,0.2,1.0)
    add(impact(),c,0,0.8)
t=0.0; k=0
while t<DUR-1.0:
    add(kick(),t,0,0.9)
    if k%2==1: add(clap(),t,-0.1,0.8)
    add(hat(),t+beat/2,0.3,1); add(hat(),t+beat*0.75,0.3,0.6)
    t+=beat; k+=1
# minor-key pad (D minor flavour), brighter for the awards payoff
pad(0,40,[73.4,110,146.8,174.6],0.035)
pad(40,53,[73.4,110,146.8,185,220],0.045)
mix=np.stack([L,R],1); mix/=np.max(np.abs(mix))*1.12
fade=int(1.5*SR); mix[-fade:]*=np.linspace(1,0,fade)[:,None]
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
