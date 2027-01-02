import {createCanvas,GlobalFonts} from '@napi-rs/canvas'
const R=new URL('./node_modules/@fontsource/',import.meta.url).pathname
GlobalFonts.registerFromPath(R+'eb-garamond/files/eb-garamond-latin-700-normal.woff2','Cap')
GlobalFonts.registerFromPath(R+'patrick-hand/files/patrick-hand-latin-400-normal.woff2','Hand')
export const W=576,HH=1024,INK='#0c0b08'
export const G={hi:'#b9ff8f',m:'#43e81f',d:'#1f9a10',dk:'#0c3a08'}
export const SK={b:'#85857c',l:'#b0b0a6',s:'#54544c',d:'#2f2f29'}
export const h=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const lerp=(a,b,t)=>a+(b-a)*t
export const ease=t=>{t=cl(t);return t*t*(3-2*t)}
export const out=t=>1-Math.pow(1-cl(t),3)
export const inn=t=>Math.pow(cl(t),2.4)
export const back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}
export const pr=(t,a,b)=>cl((t-a)/(b-a))
export const noise=x=>{const i=Math.floor(x),f=x-i;return lerp(h(i),h(i+1),f*f*(3-2*f))*2-1}
export function path(c,p,closed=true,sm=true){
  c.beginPath();const n=p.length
  if(!sm){p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(closed)c.closePath();return}
  const g=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)]
  c.moveTo(p[0][0],p[0][1]);const m=closed?n:n-1
  for(let i=0;i<m;i++){const a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}
  if(closed)c.closePath()}
const jit=(p,a)=>p.map((q,i)=>[q[0]+(h(q[0]*.13+q[1]*.7+i)-.5)*a,q[1]+(h(q[1]*.17+q[0]*.5+i*3)-.5)*a])
// straight edges get subdivided so they look hand drawn
const wob=(p,closed,a=1.6)=>{const o=[];const m=closed?p.length:p.length-1;for(let i=0;i<m;i++){const A=p[i],B=p[(i+1)%p.length],L=Math.hypot(B[0]-A[0],B[1]-A[1]),k=Math.max(1,Math.min(5,Math.floor(L/45)));for(let j=0;j<k;j++){const u=j/k;const s=j?a:0;o.push([lerp(A[0],B[0],u)+(h(A[0]+j*7+A[1])-.5)*s,lerp(A[1],B[1],u)+(h(A[1]+j*5+B[0])-.5)*s])}}if(!closed)o.push(p[p.length-1]);return o}
export function S(c,p,o={}){ // inked shape
  const {f,lw=3.4,closed=true,sm=true,ink=INK,shade,sk=true}=o
  const q=sm?p:wob(p,closed)
  path(c,q,closed,sm)
  if(f){c.fillStyle=f;c.fill()}
  if(shade){c.save();path(c,q,closed,sm);c.clip();shade(c);c.restore();path(c,q,closed,sm)}
  if(lw){c.strokeStyle=ink;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke()
    if(sk){path(c,jit(q,Math.min(lw*1.3,5)),closed,sm);c.lineWidth=lw*.32;c.stroke()}}}
export const F=(c,p,f,sm=false)=>{path(c,p,true,sm);c.fillStyle=f;c.fill()}
export const L=(c,p,lw=2,ink=INK,sm=true)=>{path(c,p,false,sm);c.strokeStyle=ink;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
export const el=(c,x,y,a,b,f,lw=0,ink=INK,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),r,0,7);if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=ink;c.lineWidth=lw;c.stroke()}}
export const box=(x,y,w,hh)=>[[x,y],[x+w,y],[x+w,y+hh],[x,y+hh]]
export const at=(c,x,y,s,r,fn)=>{c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else if(s!==1)c.scale(s,s);fn(c);c.restore()}
export const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
export const rg=(c,x,y,r,st,r0=0)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
export const glow=(c,x,y,r,a=.5,col='67,232,31')=>{c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,x,y,r,[`rgba(${col},${a})`,`rgba(${col},${a*.35})`,`rgba(${col},0)`]);c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
export const al=(c,a,fn)=>{c.save();c.globalAlpha*=a;fn(c);c.restore()}
const store={}
export function cache(c,key,S_,fn,pad=60){ // static art drawn once (canvas-space with padding)
  const w=W+pad*2,hh=HH+pad*2
  if(!store[key]){const k=createCanvas(Math.ceil(w*S_),Math.ceil(hh*S_));const x=k.getContext('2d');x.scale(S_,S_);x.translate(pad,pad);fn(x);store[key]=k}
  c.drawImage(store[key],-pad,-pad,w,hh)}
export const clearCache=()=>{for(const k in store)delete store[k]}

/* ---------- limbs & hands ---------- */
export function limb(c,pts,w0,w1,f,o={}){ // tapered tube through pts
  const n=pts.length,A=[],B=[]
  for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=lerp(w0,w1,i/(n-1))/2;A.push([pts[i][0]-dy*w,pts[i][1]+dx*w]);B.unshift([pts[i][0]+dy*w,pts[i][1]-dx*w])}
  const side=o.side??1
  const poly=[...A,...B]
  S(c,poly,{f,lw:o.lw??3.4,sm:false,shade:x=>{const M=side>0?B.slice().reverse():A;const C=pts.map((q,i)=>[lerp(q[0],M[i][0],.15),lerp(q[1],M[i][1],.15)]);F(x,[...C,...M.slice().reverse()],o.sh||'rgba(0,0,0,.34)');if(o.pat)o.pat(x)}})}
export function finger(c,x,y,a,len,w,o={}){at(c,x,y,1,a,()=>{ // points up (-y)
  const r=w/2,sk=o.sk||SK
  S(c,[[-r*.95,0],[-r,-len*.5],[-r*.92,-len+r],[-r*.5,-len+r*.15],[0,-len],[r*.5,-len+r*.15],[r*.92,-len+r],[r,-len*.5],[r*.95,0]],{f:sk.b,lw:o.lw??3,shade:k=>{F(k,[[r*.15,0],[r*.2,-len],[r*2,-len],[r*2,0]],sk.s);F(k,[[-r,-len*.2],[-r*.5,-len*.25],[-r*.5,-len*.9],[-r,-len*.85]],sk.l)}})
  if(o.nail)el(c,0,-len+r*.85,r*.55,r*.62,'#c9c9bf',1.6)
  if(!o.plain){L(c,[[-r*.5,-len*.52],[r*.5,-len*.54]],1.3);L(c,[[-r*.4,-len*.56],[r*.4,-len*.58]],1)}})}
// open hand, wrist at origin, fingers up. thumb on +x. back: show nails
export function handOpen(c,o={}){const sp=o.sp??1
  const fs=[[-50,-122,-.2*sp,86,28],[-19,-138,-.06*sp,112,30],[14,-140,.05*sp,120,30],[46,-126,.17*sp,100,29]]
  fs.forEach(f=>finger(c,f[0],f[1]+14,f[2],f[3]+14,f[4],{nail:o.back}))
  finger(c,48,-46,o.th??.75,104,34,{nail:o.back,plain:true})
  S(c,[[-40,8],[-58,-40],[-66,-95],[-60,-130],[-25,-146],[20,-148],[58,-132],[66,-95],[58,-45],[40,8]],{f:SK.b,shade:k=>{F(k,[[20,10],[30,-60],[24,-150],[90,-150],[90,10]],SK.s);F(k,[[-50,-120],[-10,-130],[-14,-90],[-46,-70]],SK.l)}})
  if(o.back){[-46,-17,15,44].forEach((x,i)=>L(c,[[x,-118],[x*.8,-80]],1.8))}else{L(c,[[-46,-100],[-10,-88],[34,-106]],2);L(c,[[-50,-70],[-14,-64],[20,-76]],1.8);L(c,[[22,-96],[6,-50],[14,-10]],2)}}
// fist gripping something vertical; origin = centre. fingers wrap toward -x
export function handFist(c,o={}){
  S(c,[[-20,-62],[30,-66],[62,-40],[70,10],[58,55],[10,66],[-26,56]],{f:SK.b,shade:k=>{F(k,[[30,-70],[80,-70],[80,70],[24,70],[40,0]],SK.s)}})
  for(let i=0;i<4;i++){at(c,26,-46+i*30,1,-Math.PI/2+(i-1.5)*.04,()=>finger(c,0,0,0,76-Math.abs(i-1.3)*5,31,{nail:true}))}
  if(o.thumb!==false)finger(c,40,-44,-1.1,62,32,{nail:true,plain:true})}
// hand holding object from the side; draw back then object then front. Points toward +x
export function holdBack(c){for(let i=0;i<4;i++)finger(c,-10,26+i*17,Math.PI/2+.1+i*.06,92-i*8,22,{plain:true})}
export function holdFront(c){
  S(c,[[-70,-10],[-52,-56],[-6,-70],[30,-46],[30,10],[18,62],[-22,86],[-62,60]],{f:SK.b,lw:3.8,shade:k=>{F(k,[[-80,40],[40,20],[40,100],[-80,100]],SK.s);F(k,[[-50,-45],[-8,-58],[0,-30],[-44,-14]],SK.l)}})
  finger(c,0,-34,1.38,104,33,{nail:true});L(c,[[-38,30],[-18,10]],2);L(c,[[-30,44],[-10,26]],2)}
export function handPoint(c,o={}){ // index up at origin tip; hand hangs below
  at(c,0,0,1,0,()=>{for(let i=0;i<3;i++)finger(c,34+i*26,196+i*12,.05+i*.08,72-i*8,29,{plain:true})
  finger(c,0,190,0,190,32,{nail:true})
  S(c,[[-18,170],[22,160],[92,186],[112,230],[96,300],[30,310],[-10,270]],{f:SK.b,shade:k=>{F(k,[[40,150],[130,150],[130,320],[46,320]],SK.s)}})
  finger(c,0,262,.5,86,31,{nail:true,plain:true})})}

/* ---------- heads (eyes centred on 0,0; ~400w x 540h) ---------- */
function eye(c,x,o){const w=o.wide||0,bl=cl(o.blink||0),ew=54+w*3,eh=lerp(31,49,w)*(1-bl)
  const side=Math.sign(x)
  // socket
  F(c,[[x-66,-22],[x-44,-62-w*12],[x+4,-74-w*12],[x+50,-58-w*12],[x+70,-16],[x+62,40],[x+28,70],[x-20,72],[x-58,44]],SK.s,true)
  if(side>0)F(c,[[x+22,-70],[x+78,-60],[x+84,20],[x+44,70],[x+58,10]],SK.d)
  F(c,[[x-58,24],[x-30,44],[x+10,50],[x+56,28],[x+44,58],[x+4,70],[x-40,58]],SK.d,true)
  if(eh>3){
    const p=w>.5?[...Array(12)].map((_,i)=>{const a=i/12*6.283;return[x+Math.cos(a)*(ew-4),Math.sin(a)*eh]}):[[x-ew,4],[x-ew*.62,-eh*.72],[x,-eh],[x+ew*.62,-eh*.72],[x+ew,4],[x+ew*.6,eh*.72],[x,eh],[x-ew*.6,eh*.72]]
    path(c,p,true,true);c.fillStyle='#f3f3ec';c.fill();c.save();c.clip()
    F(c,[[x-70,-60],[x+70,-60],[x+70,-eh*.45],[x,-eh*.72],[x-70,-eh*.45]],'rgba(70,70,62,.45)',true)
    const nv=o.veins||(w>.5?8:3);for(let i=0;i<nv;i++){const a=i/nv*6.28+.3,q=r=>[x+Math.cos(a+(h(i*3+r)-.5)*.5)*ew*r,Math.sin(a+(h(i*5+r)-.5)*.5)*eh*r];L(c,[q(1.02),q(.8),q(.6)],w>.5?1.6:1.1,'#3a3a34',false);if(w>.5)L(c,[q(.8),[q(.66)[0]+8,q(.66)[1]-7]],1.1,'#3a3a34',false)}
    const lx=x+(o.look?.[0]||0)*26,ly=(o.look?.[1]||0)*16+1,ir=w>.5?17:25
    el(c,lx,ly,ir,ir,o.iris||'#55554e',3);el(c,lx,ly,ir*.52,ir*.52,o.pup||'#0a0a08');el(c,lx-ir*.32,ly-ir*.38,ir*.24,ir*.24,'#fff')
    if(o.pupil)o.pupil(c,lx,ly,ir)
    c.restore();path(c,p,true,true);c.strokeStyle=INK;c.lineWidth=2.6;c.stroke()
    L(c,w>.5?[[x-ew,-eh*.35],[x-ew*.5,-eh*.92],[x,-eh*1.06],[x+ew*.5,-eh*.92],[x+ew,-eh*.35]]:[[x-ew-3,7],[x-ew*.62,-eh*.76],[x,-eh*1.04],[x+ew*.62,-eh*.76],[x+ew+3,7]],6)
  }else{L(c,[[x-ew,2],[x-20,12],[x+20,12],[x+ew,2]],5);L(c,[[x-ew*.7,14],[x,22],[x+ew*.7,14]],1.5)}
  L(c,[[x-44,-eh-4-bl*18],[x-4,-eh-20-bl*18],[x+42,-eh-6-bl*18]],2.2)
  L(c,[[x-34,eh*.7+22+bl*14],[x+6,eh*.7+29+bl*14],[x+40,eh*.7+20+bl*14]],2.2)}
function mouth(c,m,y,o){const k=o.mw||1
  if(Array.isArray(m)){const[w,hh,te,to]=m;if(hh<5)return mouth(c,'flat',y,{...o,mw:w/46}) // lip sync: [half width, half height, teeth, tongue]
    S(c,[[0,y-hh*.9],[w*.55,y-hh*.8],[w,y-hh*.1],[w*.62,y+hh*.8],[0,y+hh],[-w*.62,y+hh*.8],[-w,y-hh*.1],[-w*.55,y-hh*.8]],{f:'#15130f',lw:3.8,shade:x=>{if(to>.05)el(x,0,y+hh*(1.15-.5*to),w*.6,hh*.55,'#4a2620');if(te>.05){const H=Math.min(22,hh*.9)*te;for(let i=-3;i<=3;i++){if(o.gap&&i===1)continue;const q=w*.3;S(x,box(i*q-q/2,y-hh,q,H+hh*.12),{f:o.teeth||'#d9d8cb',lw:1.6,sm:false,sk:false})}}}})
    L(c,[[-w*.4,y+hh+12],[0,y+hh+16],[w*.4,y+hh+12]],2);return}
  if(m==='smile'||m==='grin'){const gw=(m==='grin'?76:58)*k
    S(c,[[-gw,y-14],[-gw*.4,y-2],[gw*.4,y-2],[gw,y-16],[gw*.6,y+26],[0,y+(m==='grin'?42:32)],[-gw*.6,y+26]],{f:'#15130f',lw:3.4,shade:x=>{for(let i=-3;i<=3;i++){if(o.gap&&i===1)continue;const tw=gw*.27;S(x,box(i*tw-tw/2,y-14,tw,m==='grin'?30:24),{f:o.teeth||'#d9d8cb',lw:1.8,sm:false,sk:false})}if(m==='grin')for(let i=-2;i<=2;i++)S(x,box(i*gw*.26-gw*.13,y+24,gw*.26,20),{f:'#bfbeb1',lw:1.6,sm:false,sk:false})}})
    L(c,[[-gw-10,y-26],[-gw-2,y-12],[-gw+4,y-4]],2.6);L(c,[[gw+10,y-28],[gw+2,y-14],[gw-4,y-4]],2.6)
  }else if(m==='o'||m==='scream'){const a=m==='o'?22:46,b=(m==='o'?24:62)
    S(c,[[0,y-b*.8],[a*.75,y-b*.5],[a,y+b*.1],[a*.6,y+b*.85],[0,y+b],[-a*.6,y+b*.85],[-a,y+b*.1],[-a*.75,y-b*.5]],{f:'#15130f',lw:4,shade:x=>{if(m==='scream'){for(let i=-2;i<=2;i++)S(x,box(i*16-8,y-b*.8,16,24),{f:o.teeth||'#d9d8cb',lw:1.6,sm:false,sk:false});F(x,[[-40,y+b],[0,y+b*.35],[40,y+b]],'#4a2620',true)}}})
    L(c,[[-a*.5,y+b+13],[0,y+b+18],[a*.5,y+b+13]],2)
  }else if(m==='sad'){S(c,[[-48*k,y+14],[-20,y-4],[0,y-2],[20,y-4],[48*k,y+14],[18,y+12],[0,y+14],[-18,y+12]],{f:SK.s,lw:2.6});L(c,[[-20,y+30],[0,y+26],[20,y+30]],2)
  }else{S(c,[[-46*k,y+2],[-18,y-13],[0,y-8],[18,y-13],[48*k,y],[22,y+18],[0,y+23],[-22,y+18]],{f:SK.s,lw:2.2});L(c,[[-48*k,y+2],[-16,y+4],[0,y+8],[18,y+4],[50*k,y-1]],3.2);L(c,[[-14,y+34],[0,y+37],[14,y+34]],1.6)}}
export function head(c,o={}){
  const hr=o.hair||'mop',hc=o.hc||['#1d1913','#3a3328','#58503f'],k=o.w||1
  const jaw=o.jaw??0 // longer face for adults
  c.save();c.scale(k,1)
  const sil=[[0,-292],[90,-280],[160,-222],[190,-120],[192,0],[176,92],[132,178+jaw*.6],[62,232+jaw],[0,242+jaw],[-62,232+jaw],[-132,178+jaw*.6],[-176,92],[-192,0],[-190,-120],[-160,-222],[-90,-280]]
  if(o.hairBack)o.hairBack(c)
  if(hr==='flip')S(c,[[0,-330],[140,-300],[222,-170],[226,10],[214,120],[262,196],[220,232],[150,214],[120,100],[-120,100],[-150,214],[-220,232],[-262,196],[-214,120],[-226,10],[-222,-170],[-140,-300]],{f:hc[0],lw:6,shade:x=>{for(let i=-7;i<=7;i++)L(x,[[i*30,-300],[i*36,-60],[i*33,120],[i*38,230]],1.4,hc[1])}})
  // ears
  if(!o.back&&hr!=='flip')for(const s of[-1,1])S(c,[[s*182,-44],[s*214,-62],[s*236,-30],[s*232,24],[s*206,66],[s*184,58]],{f:SK.b,lw:4.5,shade:x=>{F(x,[[s*190,-20],[s*214,-34],[s*220,10],[s*196,44]],SK.s,true);if(s>0)F(x,box(180,-70,80,150),'rgba(0,0,0,.3)')}})
  if(o.back){S(c,sil,{f:hc[0],lw:6,shade:x=>{F(x,[[-120,-230],[-20,-262],[70,-240],[60,-190],[-60,-170],[-130,-180]],hc[1],true);for(let i=-9;i<=9;i++)L(x,[[i*8,-290],[i*20,-120],[i*19,60],[i*15,220]],1.3,hc[2])}});c.restore();return}
  S(c,sil,{f:SK.b,lw:6.5,shade:x=>{
    F(x,[[130,-260],[120,-120],[150,-50],[128,70],[150,120],[96,170],[60,260+jaw],[220,260+jaw],[220,-280]],SK.s)
    F(x,[[172,-200],[160,-20],[176,40],[150,150],[220,150],[220,-200]],SK.d)
    F(x,[[-122,-196],[40,-206],[36,-166],[-20,-112],[-104,-118]],SK.l)
    F(x,[[-182,50],[-150,86],[-84,104],[-96,140],[-140,150],[-172,110]],SK.l)
    F(x,[[-60,214+jaw],[40,206+jaw],[60,260+jaw],[-60,260+jaw]],SK.s,true)
    F(x,[[70,96],[120,80],[140,120],[90,140]],'rgba(176,176,166,.35)',true)
    if(o.skin)o.skin(x)}})
  // nose
  const ny=92
  F(c,[[14,-50],[40,-40],[26,30],[44,70],[30,102],[16,60]],SK.s);F(c,[[-8,-22],[8,-24],[10,40],[4,74],[-10,72],[-12,20]],SK.l,true)
  F(c,[[-34,ny+12],[0,ny+22],[38,ny+10],[30,ny+30],[-26,ny+32]],SK.s,true)
  eye(c,-88,o);eye(c,92,o)
  L(c,[[26,-46],[20,0],[28,40]],2.4)
  L(c,[[-36,ny-34],[-50,ny-14],[-46,ny+8],[-30,ny+12]],3.4);L(c,[[38,ny-34],[54,ny-14],[50,ny+8],[34,ny+12]],3.4)
  el(c,-18,ny+11,13,7,INK,0,INK,-.15);el(c,20,ny+11,13,7,INK,0,INK,.15)
  // brows
  const bw=o.brow||0,bu=(o.wide||0)*20+(o.bu||0)
  for(const s of[-1,1]){const X=s*90;const th=o.bt??1;if(o.bk){S(c,[[X-s*50,-74-bu-o.bk*14],[X,-88-bu-o.bk*4],[X+s*48,-72-bu+o.bk*8],[X+s*60,-54-bu+o.bk*8],[X+s*10,-74-bu],[X-s*48,-62-bu-o.bk*14]],{f:'#1a1813',lw:1.8});continue};S(c,[[X-s*52,-68-bu-bw*16],[X,-88-bu],[X+s*50,-66-bu+bw*12],[X+s*64,-44-bu+bw*14],[X+s*30,-62-bu],[X-s*50,-48-bu-bw*16]],{f:'#1a1813',lw:2.4})}
  if(o.old||bw>.3){for(let i=0;i<(o.old?3:2);i++)L(c,[[-58,-142-i*18-bu*.4],[-22,-150-i*18-bu*.4],[18,-142-i*18-bu*.4],[60,-151-i*18-bu*.4]],2)}
  if(o.old){for(const s of[-1,1]){L(c,[[s*56,92],[s*84,128],[s*82,176]],3);L(c,[[s*150,-4],[s*172,-16]],2);L(c,[[s*150,6],[s*174,6]],2);L(c,[[s*118,110],[s*126,150]],1.8)}}
  mouth(c,o.mouth||'flat',158+jaw*.5,o)
  if(o.stub)for(let i=0;i<150;i++){const a=.15+h(i)*2.84,r=.7+h(i*3)*.36,x=Math.cos(a)*168*r,y=80+Math.sin(a)*(148+jaw)*r;if(y<120&&Math.abs(x)<95)continue;if(Math.abs(x)<56&&Math.abs(y-158-jaw*.5)<28)continue;L(c,[[x,y],[x+1,y+5]],1.6,'#26261f')}
  if(o.freck)for(let i=0;i<16;i++)el(c,(i%2?1:-1)*(52+h(i*7)*62),70+h(i*9)*34,2.6,2.2,'#4c4c44')
  if(o.glass){for(const x of[-90,92])el(c,x,2,68,64,'rgba(200,210,200,.10)',5);L(c,[[-22,-6],[0,-14],[24,-6]],5);L(c,[[-158,-6],[-196,-18]],5);L(c,[[160,-6],[196,-18]],5)}
  // tears / sweat
  if(o.tear)for(const s of[-1,1]){const q=(o.tear*1.3+(s>0?.4:0))%1;const y=54+q*120;S(c,[[s*92,y-20],[s*92+9,y+2],[s*92,y+12],[s*92-9,y+2]],{f:'#dfe6e2',lw:2})}
  // hair front
  const sheen=(x,a)=>{F(x,a,hc[1],true)}
  if(hr==='mop'||hr==='mop2'){const long=hr==='mop2'?46:0
    const bang=[[-178,-34],[-150,-104],[-138,-76],[-112,-132],[-96,-92],[-62,-138],[-44,-98],[-8,-142],[10,-100],[46,-140],[66,-96],[98,-134],[120,-84],[146,-112],[176,-34]]
    S(c,[[-206,26+long],[-214,-90],[-192,-210],[-130,-296],[-40,-330],[50,-328],[140,-290],[196,-206],[214,-90],[204,30+long],[184,10+long],...bang.slice().reverse().map(p=>[p[0],p[1]-6]),[-186,10+long]],{f:hc[0],lw:6,shade:x=>{sheen(x,[[-150,-220],[-70,-280],[40,-286],[90,-252],[20,-226],[-80,-206],[-140,-168]]);for(let i=-9;i<=9;i++)L(x,[[i*4+10,-322],[i*17,-230],[i*21,-120],[i*21+4,-60]],1.5,hc[2])}})
    L(c,[[-20,-326],[-40,-356],[-70,-364]],3.4);L(c,[[20,-328],[26,-362],[50,-376]],3.4)
  }else if(hr==='flip'){
    S(c,[[-196,40],[-214,-100],[-180,-230],[-90,-318],[10,-326],[110,-312],[186,-230],[214,-100],[196,40],[172,-30],[150,-130],[90,-196],[10,-214],[-50,-190],[-120,-120],[-160,-40]],{f:hc[0],lw:5,shade:x=>{sheen(x,[[-150,-200],[-80,-270],[0,-280],[-40,-240],[-120,-160]]);for(let i=-8;i<=8;i++)L(x,[[20+i*3,-320],[i*18,-250],[i*25,-130],[i*26,0]],1.5,hc[2])}})
    if(o.band)S(c,[[-198,-176],[-120,-268],[0,-296],[120,-268],[198,-176],[206,-130],[120,-226],[0,-252],[-120,-226],[-206,-130]],{f:o.band,lw:4,shade:x=>{for(let i=-6;i<=6;i++)el(x,i*32,-262+Math.abs(i)*Math.abs(i)*3.2,6,6,'#c9b27c')}})
  }else if(hr==='recede'){
    S(c,[[-204,-10],[-206,-120],[-180,-226],[-100,-300],[0,-318],[100,-300],[180,-226],[206,-120],[204,-10],[184,-50],[172,-140],[140,-216],[60,-206],[0,-232],[-60,-206],[-140,-216],[-172,-140],[-184,-50]],{f:hc[0],lw:5.5,shade:x=>{sheen(x,[[-130,-240],[-40,-292],[60,-286],[0,-256],[-110,-214]]);for(let i=-9;i<=9;i++)L(x,[[i*6,-316],[i*20,-220]],1.5,hc[2])}})
  }else if(hr==='slick'){
    S(c,[[-202,0],[-208,-130],[-170,-250],[-70,-316],[60,-320],[160,-260],[206,-130],[202,0],[180,-60],[166,-150],[90,-180],[-20,-196],[-90,-240],[-130,-170],[-170,-90]],{f:hc[0],lw:5.5,shade:x=>{sheen(x,[[-60,-270],[60,-292],[130,-250],[40,-236]]);for(let i=0;i<9;i++)L(x,[[-90+i*6,-250-i*6],[20+i*12,-230-i*8],[150+i*3,-150-i*14]],1.4,hc[2])}})
  }else if(hr==='cap'){
    S(c,[[-196,40],[-206,-70],[-180,-90],[-160,-20],[-176,50]],{f:hc[0],lw:4});S(c,[[196,40],[206,-70],[180,-90],[160,-20],[176,50]],{f:hc[0],lw:4})
    const cc=o.cap||['#5a2b22','#3b1a14','#b9b39c']
    S(c,[[-204,-110],[-200,-220],[-120,-318],[0,-338],[120,-318],[200,-220],[204,-110],[100,-136],[-100,-136]],{f:cc[0],lw:6,shade:x=>{F(x,[[40,-350],[220,-350],[220,-90],[90,-90]],cc[1]);S(x,[[-70,-300],[70,-300],[78,-150],[-78,-150]],{f:cc[2],lw:3});if(o.capT){x.fillStyle=INK;x.font='46px Hand';x.textAlign='center';x.fillText(o.capT,0,-205)}}})
    S(c,[[-196,-122],[-90,-152],[90,-152],[196,-122],[170,-80],[60,-100],[-60,-100],[-170,-80]],{f:cc[1],lw:5})
  }else if(hr==='bun'){const g=['#8b8a80','#b1b0a4','#5b5a51']
    el(c,0,-338,76,58,g[0],5);for(let i=0;i<4;i++)L(c,[[-60+i*10,-340],[0,-370+i*20],[60-i*10,-336]],1.8,g[2])
    S(c,[[-200,10],[-210,-120],[-172,-240],[-80,-306],[0,-314],[80,-306],[172,-240],[210,-120],[200,10],[176,-70],[140,-170],[60,-216],[0,-196],[-60,-216],[-140,-170],[-176,-70]],{f:g[0],lw:5.5,shade:x=>{F(x,[[-130,-220],[-40,-280],[40,-284],[-10,-250],[-100,-180]],g[1],true);for(let i=-9;i<=9;i++)L(x,[[i*5,-312],[i*18,-250],[i*23,-120]],1.6,g[2])}})
  }
  c.restore()}
export function neck(c,w=96,y=210,hh=178){S(c,[[-w/2,y],[-w/2+4,y+hh*.5],[-w*.72,y+hh],[w*.72,y+hh],[w/2-4,y+hh*.5],[w/2,y]],{f:SK.b,lw:4.5,sm:false,shade:x=>{F(x,[[-w,y],[w,y],[w,y+hh],[w*.3,y+hh],[w*.1,y+62],[-w*.5,y+44]],SK.s);F(x,[[w*.2,y],[w,y],[w,y+hh],[w*.44,y+hh]],SK.d)}});L(c,[[-22,y+70],[-10,y+hh-14]],2.4);L(c,[[24,y+66],[12,y+hh-20]],2.4)}
// bust drawn in the same space as head (shoulders ~ y 330)
export function bust(c,o={}){const f=o.f||'#6a6442',w=o.w||205,y=330,b=o.b||1000
  S(c,[[-62,y-18],[-130,y+20],[-w+14,y+60],[-w-6,y+150],[-w-22,b],[w+22,b],[w+6,y+150],[w-14,y+60],[130,y+20],[62,y-18],[34,y+34],[0,y+46],[-34,y+34]],{f,lw:6,shade:x=>{
    if(o.pat)o.pat(x,y)
    F(x,[[90,y-30],[110,y+120],[86,y+260],[120,b],[w+40,b],[w+40,y-30]],'rgba(0,0,0,.33)');F(x,[[-110,y+24],[-160,y+50],[-170,y+120],[-138,y+80]],'rgba(255,255,235,.14)')}})
  if(!o.noline){L(c,[[-w+52,y+170],[-w+64,y+300],[-w+46,y+420]],3);L(c,[[w-50,y+160],[w-62,y+300],[w-44,y+430]],3)}
  if(o.collar==='crew')S(c,[[-66,y-20],[-36,y+32],[0,y+46],[36,y+32],[66,y-20],[78,y-10],[44,y+50],[0,y+66],[-44,y+50],[-78,y-10]],{f:o.cf||'#8a8460',lw:3.6})
  if(o.collar==='shirt'){S(c,[[-64,y-26],[-96,y-4],[-70,y+74],[-4,y+40]],{f:o.cf||f,lw:4,sm:false});S(c,[[64,y-26],[96,y-4],[70,y+74],[4,y+40]],{f:o.cf||f,lw:4,sm:false});L(c,[[0,y+44],[2,b]],3);for(let i=0;i<5;i++)el(c,12,y+110+i*90,6,6,'#cfc9b4',2.4)}
  if(o.collar==='coat'){L(c,[[0,y+50],[2,b]],7,'#b9b6a6');L(c,[[0,y+50],[2,b]],2);for(const s of[-1,1])S(c,[[s*6,y+56],[s*50,y+10],[s*84,y-30],[s*112,y+6],[s*70,y+76]],{f:o.cf||f,lw:4.4})}
  if(o.collar==='suit'){F(c,[[-50,y-10],[50,y-10],[36,y+300],[0,y+340],[-36,y+300]],'#c9c6b6');S(c,[[-16,y+34],[16,y+34],[22,y+250],[0,y+290],[-22,y+250]],{f:o.tie||'#5a231e',lw:3.4});for(const s of[-1,1])S(c,[[s*58,y-26],[s*100,y+4],[s*120,y+110],[s*84,y+130],[s*6,y+330]],{f:o.cf||f,lw:4.4,sm:false})}}
export const puffer=(col)=>(x,y)=>{for(let i=0;i<9;i++){L(x,[[-260,y+80+i*72],[-130,y+92+i*72],[0,y+84+i*72],[130,y+94+i*72],[260,y+80+i*72]],3);L(x,[[-240,y+88+i*72],[-130,y+100+i*72],[-20,y+92+i*72]],2,col||'rgba(255,255,230,.12)')}}
export const plaid=(a,b)=>(x,y)=>{for(let i=-6;i<=6;i++){x.fillStyle=a;x.fillRect(i*62-12,y-40,24,900)}for(let i=0;i<12;i++){x.fillStyle=a;x.fillRect(-300,y+i*62,600,24)}for(let i=-6;i<=6;i++)L(x,[[i*62+20,y-40],[i*62+20,y+900]],2,b);for(let i=0;i<12;i++)L(x,[[-300,y+i*62+34],[300,y+i*62+34]],2,b)}
// small full figure, origin = feet centre, ~420 tall
export function figure(c,o={}){const sw=o.sw||0,lf=o.legs||'#3a3f4a',f=o.f||'#6a6442',bh=o.bh||150,lh=o.lh||150,wd=o.wd||62
  const hip=-lh
  for(const s of[-1,1]){const a=s*sw*.5,kx=s*24+Math.sin(a)*lh*.5,fx=s*26+Math.sin(a)*lh,fy=-Math.abs(Math.sin(a))*18*(s>0?1:.2)
    limb(c,[[s*24,hip],[kx,hip+lh*.5],[fx,fy-10]],50,36,lf);S(c,[[fx-20,fy-14],[fx+18,fy-14],[fx+22+(o.dir||0)*12,fy+2],[fx+20+(o.dir||0)*12,fy+8],[fx-24+(o.dir||0)*8,fy+8]],{f:o.shoe||'#2c241b',lw:3.4})}
  const top=hip-bh
  const arm=(s,p)=>{el(c,p[0][0],p[0][1]+2,19,17,o.sl||f,3.4);limb(c,p,40,30,o.sl||f,{side:1});const e=p[p.length-1],q=p[p.length-2];const a=Math.atan2(e[1]-q[1],e[0]-q[0])+Math.PI/2;if(!o.nohands)at(c,e[0],e[1],.3,a,()=>handOpen(c,{back:true,sp:.6,th:.5}))}
  const A=o.armL||[[-wd+8,top+26],[-wd-16,top+90],[-wd-12,top+150]],B=o.armR||[[wd-8,top+26],[wd+16,top+90],[wd+12,top+150]]
  if(o.armsBehind){arm(-1,A);arm(1,B)}
  S(c,[[-20,top+2],[-wd+4,top+12],[-wd-4,top+60],[-wd-2,hip+16],[wd+2,hip+16],[wd+4,top+60],[wd-4,top+12],[20,top+2]],{f,lw:4,shade:x=>{if(o.pat){x.save();x.translate(0,top-100);x.scale(.32,.32);o.pat(x,300);x.restore()}F(x,[[18,top],[30,top+70],[22,hip+30],[100,hip+30],[100,top]],'rgba(0,0,0,.33)')}})
  if(o.over)o.over(c,top,hip)
  if(!o.armsBehind){arm(-1,A);arm(1,B)}
  if(o.head!==null){const k=o.hs||.33;at(c,o.hx||0,top-k*250+(o.hy||0),k,o.tilt||0,()=>{if(!o.headO?.back)neck(c,110,200,110);else S(c,box(-50,200,100,70),{f:SK.s});head(c,o.headO||{})})}}

/* ---------- fx ---------- */
export function snow(c,t,n=70,o={}){for(let i=0;i<n;i++){const d=.4+h(i)*1,x=(h(i*3.3)*700+Math.sin(t*1.3+i)*14+t*18*d)%640-30,y=(h(i*7.7)*1100+t*(70+60*d)*(o.v||1))%1100-30;if(o.skip&&o.skip(x,y))continue;c.globalAlpha=.55+.4*h(i*2);el(c,x,y,1.4+2.4*d*(o.s||1),1.4+2.4*d*(o.s||1),'#e9eeec')}c.globalAlpha=1}
export function flame(c,x,y,w,hh,t,seed=0,o={}){ // neon green fire, base at x,y
  const lay=(k,f,lw)=>{const p=[];const n=7;p.push([x-w*.5*k,y]);for(let i=0;i<=n;i++){const u=i/n,pk=i%2?1:.52,sh=Math.sin(u*Math.PI);p.push([x+(u-.5)*w*k+noise(t*5+i*9+seed)*w*.07,y-hh*k*(.18+pk*sh*.8)*(.86+.2*noise(t*6+i*4+seed*3))])}p.push([x+w*.5*k,y]);S(c,[...p,[x+w*.25*k,y+w*.06*k],[x-w*.25*k,y+w*.06*k]],{f,lw,sk:false})}
  if(!o.ng)glow(c,x,y-hh*.4,Math.max(w,hh)*1.1,o.ga??.24)
  lay(1,G.d,o.lw??3.5);lay(.76,G.m,0);lay(.42,G.hi,0)}
export function skull(c,x,y,s,a=1,o={}){at(c,x,y,s,o.r||0,()=>{c.globalAlpha*=a;c.fillStyle=o.f||'#0d3d08'
  el(c,-26,0,17,20,c.fillStyle);el(c,26,0,17,20,c.fillStyle);F(c,[[0,20],[8,36],[-8,36]],c.fillStyle);for(let i=-3;i<=3;i++){c.fillRect(i*9-2,48,4,15)}})}
export function gas(c,pts,t,o={}){ // translucent green smoke along path
  const r=o.r||60,n=o.n||26,g=o.g??1;c.save();c.globalAlpha*=o.a??.9
  const pos=u=>{const k=u*(pts.length-1),i=Math.min(pts.length-2,Math.floor(k)),f=k-i;return[lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f)]}
  const a0=c.globalAlpha
  for(let i=0;i<n;i++){const u=(i/n+t*(o.v??.10))%1;if(u>g)continue;const p=pos(u),q=r*(.3+u*.9)*(.75+.5*h(i));const x=p[0]+noise(i*7+t*.6)*r*.55*u,y=p[1]+noise(i*11+t*.5)*r*.45;c.globalAlpha=a0*cl(u*6)*cl((1-u)*4);c.fillStyle=rg(c,x,y,q,['rgba(72,240,30,.62)','rgba(52,205,24,.46)','rgba(40,170,18,0)']);c.fillRect(x-q,y-q,q*2,q*2)}
  c.globalAlpha=a0;if(o.sk!==0){const us=[.35,.72];us.slice(0,o.sk||2).forEach((u,i)=>{if(u<g){const p=pos(u);skull(c,p[0]+Math.sin(t*1.4+i)*8,p[1]+Math.cos(t*1.1+i*2)*6,(o.ss||.8)*(.7+u*.5),.62)}})}
  c.restore()}
export const puff=(c,x,y,r,f)=>{const n=parseInt(f.slice(1),16),q=`${n>>16},${n>>8&255},${n&255}`;c.fillStyle=rg(c,x,y,r,[`rgba(${q},1)`,`rgba(${q},.62)`,`rgba(${q},0)`]);c.fillRect(x-r,y-r,2*r,2*r)}
export function steam(c,x,y,t,o={}){for(let i=0;i<(o.n||6);i++){const u=(t*(o.v||.5)+i/(o.n||6)+h(i+(o.seed||0)))%1,r=(o.r||14)*(.4+u);c.globalAlpha=(o.a||.28)*1.35*Math.sin(u*Math.PI);const X=x+noise(i*5+t+(o.seed||0))*(o.w||14)+Math.sin(u*5+i)*6,Y=y-u*(o.h||90);puff(c,X,Y,r*2,o.f||'#d8ddd6')}c.globalAlpha=1}
export function vein(c,p,w,g=1,o={}){ // glowing crack
  if(g<=0)return;const k=(p.length-1)*Math.min(1,g),n=Math.floor(k),q=p.slice(0,n+1);if(k>n)q.push([lerp(p[n][0],p[n+1][0],k-n),lerp(p[n][1],p[n+1][1],k-n)]);if(q.length<2)return;c.save();c.shadowColor='rgba(70,240,30,.95)';c.shadowBlur=o.b??28;L(c,q,w*1.5,G.d,false);c.restore();L(c,q,w*1.6,'#0e2a0a',false);L(c,q,w,G.m,false);L(c,q,w*.35,G.hi,false)}
export function vignette(c,a=.62){c.fillStyle=rg(c,W/2,HH*.46,HH*.66,['rgba(0,0,0,0)','rgba(6,8,4,'+a*.28+')','rgba(4,5,2,'+a+')'],HH*.16);c.fillRect(-80,-80,W+160,HH+160)}
export const txt=(c,s,x,y,px,f,font='Hand',al_='center')=>{c.font=px+'px '+font;c.textAlign=al_;c.fillStyle=f;c.fillText(s,x,y)}

/* ---------- places ---------- */
export function house(c,x,y,s,o={}){const f=o.f||'#8f8d7c',d=o.d||'#3a2a22';at(c,x,y,s,0,()=>{ // origin bottom centre, ~240w x 300h
  S(c,box(60,-318,26,70),{f:'#54302a',lw:3,sm:false})
  S(c,box(-105,-190,210,190),{f,lw:4,sm:false,shade:k=>{for(let i=0;i<12;i++)L(k,[[-106,-186+i*16],[106,-186+i*16]],1.3,'rgba(0,0,0,.4)',false);F(k,box(50,-190,60,190),'rgba(0,0,0,.28)')}})
  S(c,[[-105,-190],[0,-290],[105,-190]],{f,lw:4,sm:false,shade:k=>{for(let i=0;i<7;i++)L(k,[[-106,-200-i*14],[106,-200-i*14]],1.3,'rgba(0,0,0,.4)',false)}})
  S(c,[[-128,-172],[0,-304],[128,-172],[116,-162],[0,-276],[-116,-162]],{f:o.snow===0?'#2d2a28':'#d3d8d8',lw:4,sm:false})
  const win=(a,b,w=40,q=52)=>{S(c,box(a,b,w,q),{f:o.lit?'#c9b25e':'#1b2226',lw:3.4,sm:false});L(c,[[a+w/2,b],[a+w/2,b+q]],2.6);L(c,[[a,b+q/2],[a+w,b+q/2]],2.6)}
  win(-72,-172);win(32,-172);win(-20,-240,38,40)
  S(c,box(-22,-82,44,82),{f:d,lw:3.6,sm:false});el(c,12,-38,3,3,'#b89a4a',1)
  win(-80,-84,38,46);win(42,-84,38,46)
  S(c,[[-122,-96],[122,-96],[112,-118],[-112,-118]],{f:o.snow===0?'#3d3835':'#c3caca',lw:3.6,sm:false});for(const X of[-108,-34,34,108])S(c,box(X-4,-96,8,96),{f:'#b9b5a2',lw:2.4,sm:false})
  S(c,box(-122,-8,244,12),{f:'#5b4632',lw:3,sm:false})})}
export function sky(c,a='#5f6a70',b='#9aa4a6',y=420){c.fillStyle=lg(c,0,0,0,y,[a,b]);c.fillRect(-70,-70,W+140,y+80);for(let i=0;i<7;i++){const Y=40+i*52,X=h(i*3)*400;F(c,[[X-180,Y],[X-60,Y-9],[X+90,Y-3],[X+220,Y+3],[X+40,Y+10],[X-90,Y+8]],'rgba(200,210,210,.16)',true)}}
export function hills(c,y,f='#5d686b',f2='#6f7a7b'){S(c,[[-80,y+60],[-80,y-20],[40,y-60],[170,y-26],[300,y-74],[430,y-30],[560,y-64],[680,y-20],[680,y+60]],{f:f2,lw:2.4});S(c,[[-80,y+70],[-80,y+10],[90,y-18],[260,y+12],[420,y-12],[680,y+14],[680,y+70]],{f,lw:2.4});for(let i=0;i<46;i++){const X=-60+i*15+h(i)*8,Y=y+6+Math.sin(i*.7)*8;L(c,[[X,Y],[X,Y-12-h(i*2)*12]],2.2,'#2b2f2c')}}
export function earth(c,y0,y1,seed=0,flat){c.fillStyle=flat||lg(c,0,y0,0,y1,['#4b3422','#33231a','#1c130d']);c.fillRect(-80,y0,W+160,y1-y0);for(let i=0;i<Math.floor((y1-y0)/13);i++){const x=h(i*3+seed)*680-50,y=y0+20+h(i*7+seed)*(y1-y0-30),r=4+h(i*5)*11;S(c,[[x-r,y],[x-r*.4,y-r*.6],[x+r*.7,y-r*.5],[x+r,y+r*.2],[x,y+r*.6]],{f:h(i)>.5?'#3a2a1f':'#57412e',lw:1.8,sk:false})}for(let i=0;i<9;i++){const y=y0+40+i*(y1-y0)/9;L(c,[[-60,y],[120,y+12*noise(i)],[300,y-10*noise(i+4)],[460,y+10],[660,y]],1.5,'rgba(0,0,0,.35)')}}
export function wallpaper(c,a='#2e3d2c',b='#3c4c36',fl='#7d4a30'){c.fillStyle=lg(c,0,0,0,HH,[a,b]);c.fillRect(-70,-70,W+140,HH+140);for(let j=-1;j<13;j++)for(let i=-1;i<8;i++){const x=i*86+(j%2?43:0),y=j*88+20;al(c,.5,()=>{L(c,[[x,y+6],[x+3,y+34]],2,'#1f2c1b');for(let k=0;k<5;k++)el(c,x+Math.cos(k*1.257)*8,y+Math.sin(k*1.257)*8,5,5,fl);el(c,x,y,4,4,'#b08a3e');F(c,[[x+3,y+26],[x+18,y+16],[x+10,y+30]],'#1f2c1b',true)})}}
export function windowS(c,x,y,w,hh,o={}){S(c,box(x-12,y-12,w+24,hh+24),{f:'#4b3524',lw:4,sm:false});S(c,box(x,y,w,hh),{f:o.f||'#aab3b3',lw:3.4,sm:false,shade:o.inside});L(c,[[x+w/2,y],[x+w/2,y+hh]],7,'#4b3524');L(c,[[x,y+hh/2],[x+w,y+hh/2]],7,'#4b3524');S(c,[[x-26,y-26],[x+w*.3,y-26],[x+w*.2,y+hh*.5],[x-4,y+hh+16],[x-28,y+hh+16]],{f:o.cur||'#71402a',lw:4,sm:false,shade:k=>{for(let i=0;i<5;i++)L(k,[[x-20+i*15,y-26],[x-22+i*12,y+hh+16]],2.6)}});S(c,[[x+w+26,y-26],[x+w*.7,y-26],[x+w*.8,y+hh*.5],[x+w+4,y+hh+16],[x+w+28,y+hh+16]],{f:o.cur||'#71402a',lw:4,sm:false,shade:k=>{for(let i=0;i<5;i++)L(k,[[x+w+20-i*15,y-26],[x+w+22-i*12,y+hh+16]],2.6)}})}
