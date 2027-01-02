// one video = a voice plan + captions + shots. Shots start on a caption, so cuts always land on the words.
import fs from 'fs'
import * as E from '../centralia/engine.mjs'
import * as A from '../yungay/art.mjs'
import {createCanvas,geoOrthographic,geoPath,feature,mesh,topo} from '../centralia/lib.mjs'
const {W,HH,S,F,L,el,box,at,lg,rg,glow,al,limb,finger,handPoint,head,neck,bust,txt,lerp,ease,out,back,pr,cl,noise,h,G,INK}=E
export const SC=+(process.env.SC||1.875),FPS=30
const land=feature(topo,topo.objects.land),borders=mesh(topo,topo.objects.countries,(a,b)=>a!==b),CO=feature(topo,topo.objects.countries).features
export const bl=(t,...ts)=>Math.max(0,...ts.map(a=>1-Math.abs(t-a)/.09))
export const bob=(t,a=3,f=2.2)=>Math.sin(t*f)*a
export const GREY=6,START=8.4 // old opening: the globe goes grey, then the story starts
// opening times. plan() replaces these when the script starts with "Spin the globe. You wake up in"
const OP={T0:3.72,T1:0,GREY,START,line:['Where will you be born','this time?'],turns:720}
export function port(c,t,H,Bo,o={}){at(c,(o.x??288)+(o.dx||0),(o.y??420)+bob(t,2.5),o.s??1,o.r||0,()=>{neck(c);bust(c,Bo);at(c,0,bob(t+.6,3),1,bob(t,.012,1.6)+(o.tilt||0),()=>{(o.head||head)(c,H);o.top?.(c)})})}
export const blur=(fn,n=6)=>x=>{const P=90,k=createCanvas((W+P*2)*SC,(HH+P*2)*SC),y=k.getContext('2d');y.scale(SC,SC);y.translate(P,P);fn(y);x.filter=`blur(${n}px)`;x.drawImage(k,-P,-P,W+P*2,HH+P*2);x.filter='none'} // draw once, then blur once
export function globe(c,t,o){const[lon,lat]=o.at,T0=OP.T0,T1=OP.T1||o.t1||4.78,on=t>T0,spin=t=>{const e=1-Math.pow(1-cl(t/(T0-.02)),2.6);return lerp(-lon-OP.turns,-lon,e)}
  c.fillStyle=lg(c,0,0,0,HH,['#2b3a5c','#2f4570']);c.fillRect(-80,-80,W+160,HH+160)
  for(let i=0;i<70;i++){c.globalAlpha=.35+.5*h(i);el(c,h(i*3)*W,h(i*7)*HH,.8+h(i*5),.8+h(i*5),'#e9eef5')}c.globalAlpha=1
  const cx=288,cy=550,k=1+(on?.045*out((t-T0)/.25):0),r=218*k
  el(c,cx,cy,r+17,r+17,'#31528a');el(c,cx,cy,r,r,rg(c,cx,cy+20,r,['#62a3d8','#5b9bd0','#4b84ba','#2c4c78'],r*.1))
  const P=geoOrthographic().translate([cx,cy]).scale(r).rotate([spin(t),-lat+25,0]).clipAngle(90).precision(.4),G_=geoPath(P,c)
  c.beginPath();G_(land);c.fillStyle='#a3b16c';c.fill();c.save();c.clip();c.fillStyle=rg(c,cx,cy,r,['rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(20,30,20,.5)'],r*.2);c.fillRect(0,0,W,HH);c.restore()
  c.beginPath();G_(borders);c.strokeStyle='rgba(60,66,38,.6)';c.lineWidth=1;c.stroke()
  if(on){c.beginPath();G_(CO.find(f=>f.properties.name===o.country));c.fillStyle=t<T0+.18?'#fff8dc':'#f3b33d';c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke()}
  c.beginPath();G_(land);c.strokeStyle='#22241a';c.lineWidth=2.1;c.stroke();el(c,cx,cy,r,r,null,3.4,'#22241a')
  const tip=P([lon,lat])[1],vel=Math.abs(spin(t+.03)-spin(t))/.03,sw=on?0:cl(vel/160,0,1)*.13*Math.sin(spin(t)*.35)+.02
  at(c,288,on?tip-112:342,1,-sw,()=>{S(c,[[-9,8],[9,8],[1.5,112],[-1.5,112]],{f:'#e0603c',lw:2.6,sm:false,sk:false});el(c,0,0,21,21,'#f1ecdd',3);el(c,0,0,8,8,'#22241a')})
  if(on&&t<T0+.38){const u=(t-T0)/.38;for(let i=0;i<12;i++){const a=i/12*6.283;L(c,[[288+Math.cos(a)*lerp(16,40,u),tip+Math.sin(a)*lerp(16,40,u)],[288+Math.cos(a)*lerp(26,58,out(u)),tip+Math.sin(a)*lerp(26,58,out(u))]],4*(1-u)+.5,'#fff3c8')}}
  const T=(s,x,y,px,f,k=1)=>at(c,x,y,k,0,()=>{c.font=px+'px Hand';c.textAlign='center';c.lineJoin='round';c.save();c.shadowColor='rgba(24,20,8,.95)';c.shadowBlur=12*SC;c.strokeStyle='#2b2617';c.lineWidth=7;c.strokeText(s,0,0);c.restore();c.strokeStyle=f;c.lineWidth=px*.052;c.fillStyle=f;c.strokeText(s,0,0);c.fillText(s,0,0)})
  if(!on){T(OP.line[0],288,232,50,'#efe9da');T(OP.line[1],288,290,50,'#f2b73f')}
  else{T(o.label,288,206,84,'#efe9da',.55+.45*back((t-T0)/.22));if(t>T1)T(o.town,288,272,54,'#f2b73f',.55+.45*back((t-T1)/.2))}}
// the opening: globe, then grey with a slow push in while the alarm plays, then a dissolve into the first shot
export const opening=(o,first)=>(c,t)=>{const{GREY,START}=OP,z=t>GREY?1+.13*ease((t-GREY)/(START-GREY)):1;c.save();c.translate(288,500);c.scale(z,z);c.translate(-288,-500);globe(c,t,o);c.restore()
  if(t>GREY){c.save();c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fillRect(-80,-80,W+160,HH+160);c.restore();c.fillStyle='rgba(26,26,28,.34)';c.fillRect(-80,-80,W+160,HH+160)}
  const k=pr(t,START-.42,START-.06);if(k>0)al(c,ease(k),()=>first(c,t-START+.06))}
/* ---- voice plan: [source, from, to, gap before] ; source 'm' = this video, 'y' = lines reused from the Yungay voiceover ---- */
const YW=[['You',41.68,41.78],['think',41.8,41.98],["it's",42.0,42.2],['over',42.3,42.71],['But',42.88,43.0],['that',43.02,43.2],['was',43.24,43.4],['only',43.5,43.9],['the',43.96,44.08],['beginning',44.1,44.77],['And',65.4,65.5],['the',65.52,65.66],['creepiest',65.68,66.1],['part',66.14,66.59],['See',73.44,73.7],['for',73.74,73.9],['yourself',73.95,74.5],['Search',74.68,74.92]]
export const Y={over:['y',41.6,44.86],creep:['y',65.32,66.7],see:['y',73.38,74.94]}
const nz=s=>s.toLowerCase().replace(/[^a-z0-9í]/g,'')
// captions from the voice: split at punctuation, then long phrases split evenly, before small words where possible. fix: {'nineteen fifty eight':'1958'}
const SOFT=new Set('and but so because that when to in on at of from with for like the a your her his you she he they it into until toward under down out over by if or as than'.split(' '))
export function auto(dir,skip,fix={},max=22){const MW=JSON.parse(fs.readFileSync(dir+'/audio/words.json')).slice(skip).map(w=>w[0]),out=[];let g=[];const len=a=>a.join(' ').replace(/[.,?!]/g,'').length
  const split=g=>{const key=g.join(' ').replace(/[.,?!]/g,'');for(const k in fix)if(key.includes(k)){const i=key.slice(0,key.indexOf(k)).trim().split(' ').filter(Boolean).length,n=k.split(' ').length;if(key!==k)return[...(i?split(g.slice(0,i)):[]),[k+'>'+fix[k]],...(i+n<g.length?split(g.slice(i+n)):[])];return[[k+'>'+fix[k]]]}
    if(len(g)<=max)return[[key]];let best=null,bi=0;for(let i=1;i<g.length;i++){const v=Math.abs(len(g.slice(0,i))-len(g.slice(i)))-(SOFT.has(g[i].toLowerCase())?6:0)+(SOFT.has(g[i-1].toLowerCase())?5:0);if(best===null||v<best){best=v;bi=i}}return[...split(g.slice(0,bi)),...split(g.slice(bi))]}
  for(const w of MW){g.push(w);if(/[.,?!]$/.test(w)){out.push(...split(g));g=[]}}if(g.length)out.push(...split(g));return out.map(x=>x[0])}
export function plan(dir,segs,chunks,tail=2.4,tw=1,opt={}){ // tw = words in the town's name
 const MW=JSON.parse(fs.readFileSync(dir+'/audio/words.json')),fast=MW[0][0]==='Spin',own=fast||MW[0][0]==='Where',cw=opt.cw||1;let skip=8+tw
 if(fast){skip=7+cw+tw;const a=MW[7][1],b=MW[7+cw][1],e=MW[6+cw+tw][2];Object.assign(OP,{T0:a-.03,T1:b-.03,GREY:e+.2,START:e+1.35,line:['Spin the globe','You wake up in...'],turns:400})}
 const START=OP.START,vo=fast?[['m',0,MW[skip-1][2]+.12,0]]:own?[[0,6,0],[7,7,3.74],[8,7+tw,4.8]].map(([a,b,t])=>['m',Math.max(0,MW[a][1]-.05),MW[b][2]+.12,t]):[['y',0,1.88,0],['m',0,.95,3.74],['m',1.0,2.2,4.8]];let T=START;if(own&&!segs)segs=[['m',MW[skip][1]-.04,MW[MW.length-1][2]+.1]];
  const ws=[]
  for(const[s,a,b,g=0]of segs){T+=g;vo.push([s,a,b,T]);for(const w of s==='y'?YW:MW)if(w[1]>=a-.001&&w[2]<=b+.06)ws.push([w[0],w[1]-a+T,w[2]-a+T]);T+=b-a}
  let i=0;const caps=chunks.map(q_=>{const[w_,s=w_]=q_.split('>'),k=w_.split(' ').map(nz),a=i;for(const q of k){if(nz(ws[i]?.[0]||'')!==q)throw Error(`caption "${s}": expected ${q}, voice says ${ws[i]?.[0]} (#${i})`);i++}return{s,a:ws[a][1]-.05,e:ws[i-1][2]}});if(i!==ws.length)throw Error('words left over: '+ws.slice(i).map(w=>w[0]))
  caps.forEach((q,j)=>{const n=caps[j+1];q.b=Math.min(q.e+.34,n?n.a-.001:99)})
  return{own,caps,op:{...OP},DUR:Math.ceil((T+tail)*FPS)/FPS,vo}}
export function story(dir,P,intro){const shots=[{t0:0,fn:intro,z:[1,1],c:[288,430],sh:0,v:.1,id:0}];let j=0
  const add=(cap,fn,o={})=>{let k=j;while(k<P.caps.length&&P.caps[k].s!==cap)k++;if(k===P.caps.length){k=j;while(k<P.caps.length&&!P.caps[k].s.startsWith(cap+' '))k++}if(k===P.caps.length)throw Error('no caption '+cap+' | next ones: '+P.caps.slice(j,j+14).map(q=>q.s).join(' / '));j=k;const t0=Math.round((P.caps[k].a+(o.d||0))*FPS)/FPS;shots.push({t0,fn,z:o.z||[1,1.07],c:o.c||[288,430],sh:o.sh||0,v:o.v??.62,id:shots.length,cap})}
  const done=()=>{shots.forEach((s,i)=>{s.t1=shots[i+1]?.t0??P.DUR;if(s.t1-s.t0<.3)throw Error('short shot '+s.cap+' '+(s.t1-s.t0))});fs.writeFileSync(dir+'/audio/plan.json',JSON.stringify({DUR:P.DUR,vo:P.vo,...(P.own?{pitch:1}:{}),op:[P.op.T0,P.op.T1,P.op.GREY]}))}
  const draw=(c,T)=>{NOW=T;const s=shots.find(s=>T>=s.t0-1e-6&&T<s.t1-1e-6)||shots[shots.length-1],t=T-s.t0,d=s.t1-s.t0,u=t/d,z=lerp(s.z[0],s.z[1],u)
    c.save();c.fillStyle='#000';c.fillRect(0,0,W,HH);c.save();if(s.sh)c.translate(noise(T*17)*s.sh,noise(T*17+40)*s.sh);c.translate(s.c[0],s.c[1]);c.scale(z,z);c.translate(-s.c[0],-s.c[1]);s.fn(c,t,u,d);c.restore();E.vignette(c,s.v)
    const q=P.caps.find(q=>T>=q.a-1e-6&&T<q.b);if(q){const k=.62+.38*back((T-q.a+.033)/.12);at(c,288,642,Math.min(k,1.05),0,()=>{c.font='49px Cap';c.textAlign='center';c.letterSpacing='.8px';const cw=c.measureText(q.s).width;if(cw>520)c.scale(520/cw,520/cw);c.save();c.shadowColor='rgba(0,0,0,.95)';c.shadowBlur=7*SC;c.shadowOffsetX=2.5*SC;c.shadowOffsetY=3*SC;c.fillStyle='#f6f4ea';c.fillText(q.s,0,0);c.restore();c.strokeStyle='rgba(10,10,8,.55)';c.lineWidth=1.6;c.strokeText(q.s,0,0);c.fillStyle='#f6f4ea';c.fillText(q.s,0,0);c.letterSpacing='0px'})}
    c.restore()}
  return{shots,add,done,draw}}
/* ---- lip sync: run ../shared/lips.sh in the video folder, then use mouth:lip() on whoever is talking ---- */
const LIP={X:[46,0,0,0],A:[46,0,0,0],B:[50,13,1,0],C:[48,26,1,0],D:[50,44,1,.8],E:[37,29,.5,.2],F:[20,19,0,0],G:[42,12,1,0],H:[46,28,.8,1]};let NOW=0,CUES=null
export const loadLips=(dir,P)=>{const q=JSON.parse(fs.readFileSync(dir+'/audio/lips.json')).mouthCues;CUES=[];for(const[,a,b,T]of P.vo)for(const k of q)if(k.end>a&&k.start<b)CUES.push([Math.max(k.start,a)-a+T,LIP[k.value]]);CUES.sort((a,b)=>a[0]-b[0])}
export const lip=(d=.03)=>{if(!CUES)throw Error('call loadLips first');const t=NOW+d;let i=0;while(i<CUES.length-1&&CUES[i+1][0]<=t)i++;const u=cl((t-CUES[i][0])/.07),A=CUES[Math.max(0,i-1)][1],B=CUES[i][1];return A.map((v,j)=>lerp(v,B[j],ease(u)))} // d: open slightly early, 70 ms blend
// the last half second: push into the kid's green eye (x,y) until it becomes the spinning globe again
export const loopOut=(c,t,d,x,y,o,len=.55)=>{const k=pr(t,d-len,d-.03);if(k<=0)return 1;const e=ease(k),R=lerp(0,720,e*e);al(c,1,()=>{c.save();c.beginPath();c.arc(lerp(x,288,e),lerp(y,550,e),Math.max(.01,R),0,7);c.clip();c.fillStyle='#2d406a';c.fillRect(-90,-90,760,1210);const s=lerp(.12,1,e);c.translate(lerp(x,288,e),lerp(y,550,e));c.scale(s,s);c.translate(-288,-550);globe(c,0,o);c.restore()})}
export function phone(c,t,o){const[a,b]=o.type;S(c,[[46,120],[530,120],[552,146],[560,1110],[16,1110],[24,146]],{f:'#0b0d09',lw:5,sm:false});S(c,[[62,152],[514,152],[528,172],[536,1110],[40,1110],[48,172]],{f:lg(c,0,150,0,1024,['#132a10','#081406','#0d200b']),lw:3,sm:false});F(c,[[250,152],[380,152],[250,720],[110,720]],'rgba(180,220,170,.09)');L(c,[[262,138],[316,138]],5,'#3a4038')
  S(c,[[72,262],[504,262],[520,280],[520,350],[502,368],[74,368],[56,350],[56,280]],{f:'#12181a',lw:5,ink:'#6d7a70',sm:false});el(c,92,310,13,13,null,5,'#8a968c');L(c,[[101,320],[112,333]],6,'#8a968c')
  const s=o.q,k=Math.floor(cl(pr(t,a,b))*s.length+.001),q=s.slice(0,k);c.font='62px Hand';const px=Math.min(62,62*362/c.measureText(s).width);txt(c,q,126,336-(62-px)*.3,px,G.m,'Hand','left');c.font=px+'px Hand';if((t*3%1)<.6||k>0&&k<s.length)F(c,box(126+c.measureText(q).width+4,288,5,56),'#e9eee6')
  S(c,box(76,400,424,170),{f:'#0f1d0c',lw:4,ink:'#2c5a22',sm:false,shade:o.pic})
  const rows=['1234567890','qwertyuiop','asdfghjkl','zxcvbnm'],cur=k>0&&t<b+.1?s[k-1].toLowerCase():null;let pos=null;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const w=45,x=288-r.length*w/2+i*w,y=690+j*64,on=r[i]===cur;S(c,box(x+3,y,39,54),{f:on?'#f1f1e6':'#1f3a1a',lw:on?4:0,sm:false});txt(c,r[i],x+22,y+37,30,on?INK:'#9fb598');if(on)pos=[x+22,y+34]}});S(c,box(150,950,276,46),{f:cur===' '?'#f1f1e6':'#1f3a1a',lw:0,sm:false})
  for(let i=0;i<4;i++)finger(c,-16,600+i*74,1.45+i*.06,84-i*5,44,{nail:true});const z=pos||[330,1000];at(c,z[0],z[1],1.05,-.42,()=>{limb(c,[[120,620],[90,440],[50,290]],150,110,o.sleeve);handPoint(c)})}
