// how long each shot takes to draw: node ../shared/time.mjs from to
import {createCanvas} from '../centralia/lib.mjs';import {clearCache} from '../centralia/engine.mjs'
const t00=Date.now();const {shots,drawFrame}=await import(process.cwd()+'/shots.mjs');console.log('load',Date.now()-t00);const [,,a=0,b=99]=process.argv
for(const s of shots.slice(+a,+b)){clearCache();const q=createCanvas(288,512),y=q.getContext('2d');y.scale(.5,.5);const T=s.t0+(s.t1-s.t0)*.6,A=Date.now();try{drawFrame(y,T)}catch(e){console.log(e.stack.split('\n').slice(0,3).join('|'))}q.data();const B=Date.now();drawFrame(y,T+.03);q.data();console.log(s.id,s.cap,B-A,Date.now()-B)}
