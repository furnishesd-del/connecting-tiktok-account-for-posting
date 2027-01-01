// contact sheet: node sheet.mjs out.png from to [fracs]
import {createCanvas} from '../centralia/lib.mjs';import fs from 'fs';import {shots,drawFrame} from './shots.mjs'
const [,,o,a,b,fr='.35,.85',cols='8']=process.argv;const fs_=fr.split(',').map(Number),L=shots.slice(+a,+b),n=L.length*fs_.length,C=+cols,S=.56
const k=createCanvas(576*S*C,1024*S*Math.ceil(n/C)),x=k.getContext('2d');let i=0
for(const s of L)for(const f of fs_){const q=createCanvas(576*S,1024*S),y=q.getContext('2d');y.scale(S,S);try{drawFrame(y,s.t0+(s.t1-s.t0)*f)}catch(e){console.log('shot',s.id,s.t0,e.stack.split('\n').slice(0,4).join('|'))}
 x.drawImage(q,(i%C)*576*S,Math.floor(i/C)*1024*S);x.fillStyle='#ff0';x.font='20px sans-serif';x.fillText(s.id+' @'+(s.t0+(s.t1-s.t0)*f).toFixed(1),(i%C)*576*S+6,Math.floor(i/C)*1024*S+20);i++}
fs.writeFileSync(o,k.toBuffer('image/png'))
