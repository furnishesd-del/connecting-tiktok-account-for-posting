// chosen moments in one picture: node ../shared/frames.mjs out.png t1 t2 ...
import {createCanvas} from '../centralia/lib.mjs';import fs from 'fs';import {clearCache} from '../centralia/engine.mjs'
const {drawFrame}=await import(process.cwd()+'/shots.mjs'),[,,o,...ts]=process.argv,C=Math.min(8,ts.length),k=createCanvas(288*C,512*Math.ceil(ts.length/C)),x=k.getContext('2d')
ts.forEach((t,i)=>{clearCache();const q=createCanvas(288,512),y=q.getContext('2d');y.scale(.5,.5);drawFrame(y,+t);x.drawImage(q,(i%C)*288,Math.floor(i/C)*512)});fs.writeFileSync(o,k.toBuffer('image/png'))
