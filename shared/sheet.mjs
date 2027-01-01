// contact sheet: node ../shared/sheet.mjs out.png from to [fracs] [cols]
import {createCanvas} from '../centralia/lib.mjs';import fs from 'fs';import {clearCache} from '../centralia/engine.mjs'
const {shots,drawFrame}=await import(process.cwd()+'/shots.mjs')
const [,,o,a,b,fr='.35,.85',cols='8']=process.argv,fs_=fr.split(',').map(Number),L=shots.slice(+a,+b),n=L.length*fs_.length,C=+cols,S=.5,k=createCanvas(576*S*C,1024*S*Math.ceil(n/C)),x=k.getContext('2d');let i=0
for(const s of L){clearCache();for(const f of fs_){const q=createCanvas(576*S,1024*S),y=q.getContext('2d'),T=s.t0+(s.t1-s.t0)*f;y.scale(S,S);try{drawFrame(y,T)}catch(e){console.log('shot',s.id,s.cap,e.stack.split('\n').slice(0,4).join('|'))}
 x.drawImage(q,(i%C)*576*S,Math.floor(i/C)*1024*S);x.fillStyle='#ff0';x.font='18px sans-serif';x.fillText(s.id+' @'+T.toFixed(1),(i%C)*576*S+6,Math.floor(i/C)*1024*S+18);i++}}
fs.writeFileSync(o,k.toBuffer('image/png'))
