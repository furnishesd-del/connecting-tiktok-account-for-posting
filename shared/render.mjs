// run inside a video folder: node ../shared/render.mjs <part> <parts>
import {createCanvas} from '../centralia/lib.mjs';import {spawn} from 'child_process';import {once} from 'events';import {clearCache} from '../centralia/engine.mjs'
const {drawFrame,DUR,FPS,shots}=await import(process.cwd()+'/shots.mjs')
const [,,k,n]=process.argv.map(Number),T=Math.round(DUR*FPS),a=Math.floor(T*k/n),b=Math.floor(T*(k+1)/n),c=createCanvas(1080,1920),x=c.getContext('2d')
const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r',FPS,'-i','-','-c:v','libx264','-threads','1','-preset',process.env.PRESET||'veryfast','-crf',process.env.CRF||'17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-g','60',`part${String(k).padStart(2,'0')}.mp4`],{stdio:['pipe','inherit','inherit']})
let last=-1;for(let f=a;f<b;f++){const t=f/FPS,s=shots.findIndex(s=>t>=s.t0-1e-6&&t<s.t1-1e-6);if(s!==last){clearCache();last=s}x.setTransform(1,0,0,1,0,0);x.scale(1.875,1.875);drawFrame(x,t);if(!ff.stdin.write(Buffer.from(c.data())))await once(ff.stdin,'drain')}
ff.stdin.end();await once(ff,'close');console.log('seg',k,b-a)
