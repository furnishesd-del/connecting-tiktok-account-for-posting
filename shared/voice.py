# free narration (Kokoro, runs on this machine). Run inside a video folder: python voice.py
# needs: pip install kokoro-onnx, and KOKORO=folder with voices-v1.0.bin and kt.onnx
# (kt.onnx is kokoro-v1.0.onnx with the output of /encoder/Clip added as int64 output "duration")
# reads audio/script.txt: one group a line, "pause before it|text" ("pause@speed|text" to say one line faster). writes audio/vo.mp3 and audio/words.json
import os,json,subprocess,re,numpy as np
from kokoro_onnx import Kokoro
M=os.environ['KOKORO'];k=Kokoro(M+'/kt.onnx',M+'/voices-v1.0.bin');assert k.has_timings
V=(k.get_voice_style('am_onyx')*.8+k.get_voice_style('am_michael')*.2).astype(np.float32)
SR=24000;out=[];T=0;words=[]
for line in open('audio/script.txt'):
    line=line.strip()
    if not line:continue
    gap,text=line.split('|',1);gap,_,sp=gap.partition('@');g=np.zeros(int(float(gap)*SR),np.float32);out.append(g);T+=len(g)
    a,sr,t=k.create_timed(text,V,float(sp or os.environ.get('SPEED','.93')),sentence_pause=.3);assert sr==SR
    gs=[];cur=None
    for q in t:
        if q.phoneme==' ':cur=None;continue
        if q.phoneme in '.,?!;:':cur=None;continue
        if cur is None:cur=[q.start,q.end,''];gs.append(cur)
        cur[1]=q.end;cur[2]+=q.phoneme
    w=text.split()
    if len(gs)<len(w):   # small words said as one ("for a"): split that sound between them by length
        L=[max(1,len(re.sub('[ˈˌː]','',k.tokenizer.phonemize(x,'en-us')).strip('.,?! '))) for x in w];n=len(gs);c=[[1e9]*(n+1) for _ in range(len(w)+1)];b=[[0]*(n+1) for _ in range(len(w)+1)];c[0][0]=0
        for i in range(1,len(w)+1):
            for j in range(1,n+1):
                for s in(1,2,3):
                    if s<=i:
                        v=c[i-s][j-1]+abs(sum(L[i-s:i])-len(re.sub('[ˈˌː]','',gs[j-1][2])))+.3*(s-1)
                        if v<c[i][j]:c[i][j]=v;b[i][j]=s
        i=len(w);r=[]
        for j in range(n,0,-1):
            s=b[i][j];p=L[i-s:i];q=gs[j-1];e=q[1]
            if s>1:print('joined:',' '.join(w[i-s:i]))
            for z in reversed(p):r.append([e-(q[1]-q[0])*z/sum(p),e,'']);e=r[-1][0]
            i-=s
        gs=r[::-1]
    if len(gs)!=len(w):raise SystemExit(f'{len(w)} words, {len(gs)} spoken: {text} / {[x[2] for x in gs]}')
    words+=[[x,round(T/SR+q[0],3),round(T/SR+q[1],3)] for x,q in zip(w,gs)];out.append(a);T+=len(a)
x=np.concatenate(out);x=x/np.abs(x).max()*.8
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','44100','-b:a','192k','audio/vo.mp3'],input=x.astype(np.float32).tobytes(),check=True)
json.dump(words,open('audio/words.json','w'),ensure_ascii=False);print('%.2fs, %d words'%(T/SR,len(words)))
