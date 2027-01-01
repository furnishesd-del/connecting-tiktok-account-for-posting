import {createCanvas} from '../centralia/lib.mjs';import fs from 'fs';import {drawFrame} from './shots.mjs'
const T=process.argv.slice(3).map(Number),k=createCanvas(576*T.length,1024),x=k.getContext('2d');T.forEach((t,i)=>{const q=createCanvas(576,1024);drawFrame(q.getContext('2d'),t);x.drawImage(q,i*576,0)});fs.writeFileSync(process.argv[2],k.toBuffer('image/png'))
