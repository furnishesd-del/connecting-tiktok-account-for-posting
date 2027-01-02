// things every story needs: people, moods, hands, snakes, the string, green eyes
import * as E from '../centralia/engine.mjs'
import * as Q from './story.mjs'
import {fig} from '../yungay/art.mjs'
const {W,HH,S,F,L,el,box,at,lg,rg,glow,al,cache,limb,finger,handOpen,handFist,holdFront,head,neck,bust,puff,lerp,ease,out,back,pr,cl,noise,h,G,SK,INK}=E
export const dark=(c,a=.5,f='5,7,10')=>{c.fillStyle=`rgba(${f},${a})`;c.fillRect(-90,-90,760,1210)}
export const warm=(c,x,y,r,a=.3)=>glow(c,x,y,r,a,'240,170,80')
export const cold=(c,x,y,r,a=.3)=>glow(c,x,y,r,a,'150,180,200')
export const fill=(c,f)=>{c.fillStyle=f;c.fillRect(-90,-90,760,1210)}
export const stripe=(a,n=8,w=30,st=80)=>(x,y)=>{for(let j=0;j<n;j++)F(x,box(-320,y+60+j*st,640,w),a)}
export const dots=(a,r=11)=>(x,y)=>{for(let j=0;j<9;j++)for(let i=-5;i<=5;i++)el(x,i*58+(j%2)*29,y+50+j*62,r,r,a)}
export const flowers=(a,b)=>(x,y)=>{for(let j=0;j<8;j++)for(let i=-4;i<=4;i++){const X=i*72+(j%2)*36,Y=y+60+j*70;for(let k=0;k<5;k++)el(x,X+Math.cos(k*1.257)*10,Y+Math.sin(k*1.257)*10,8,8,a);el(x,X,Y,6,6,b)}}
/* WHO: {name:{H:head, B:body, top:(c,{back})=>extra hair/hat, adult, legs}} */
export function cast(WHO){
  const who=(c,t,k,x,y,s,H={},o={})=>{const w=WHO[k];Q.port(c,t,{...w.H,...H},w.B,{x,y,s,head:(q,Hh)=>{w.under?.(q,{});head(q,Hh);w.top?.(q,{})},...o})}
  const backOf=(c,k,x,y,s,r=.05)=>at(c,x,y,s,r,()=>{const w=WHO[k];S(c,box(-50,200,100,110),{f:SK.s});bust(c,w.B);w.under?.(c,{back:1});head(c,{...w.H,back:1});w.top?.(c,{back:1})})
  const body=(c,k,x,y,s,o={})=>{const w=WHO[k],A=w.adult;fig(c,x,y,s,{f:w.B.f,pat:w.B.pat,legs:w.legs||(A?'#2a2d30':'#4b3b2a'),hs:A?.34:.43,lh:A?150:112,bh:A?150:120,...o,headO:{...w.H,...(o.H||{})}},q=>w.top?.(q,{back:o.H?.back}))}
  // lying down, head to the left, seen from above or the side (face up): r rotates
  const lay=(c,t,k,x,y,s,r,H={})=>at(c,x,y,s,r,()=>{neck(c);bust(c,WHO[k].B);head(c,{...WHO[k].H,...H});WHO[k].top?.(c,{})})
  return{who,backOf,body,lay}}
export const braids=(f='#7a2f25',hc=['#1d1913','#3a3328'])=>(c,o={})=>{for(const q of[-1,1]){for(let i=0;i<6;i++)S(c,[[q*(196+i*2)-26,70+i*46],[q*(196+i*2),58+i*46],[q*(196+i*2)+26,70+i*46],[q*(198+i*2)+18,112+i*46],[q*(198+i*2)-18,112+i*46]],{f:hc[i%2?0:1],lw:4.4});S(c,[[q*206-26,346],[q*206,360],[q*206+26,346],[q*206+22,374],[q*206,366],[q*206-22,374]],{f,lw:4});S(c,[[q*206-14,372],[q*206+14,372],[q*206+18,420],[q*206,410],[q*206-18,420]],{f:hc[0],lw:3.4})}}
export const scarf=(f='#7a2f25',d='#b3902f')=>(c,o={})=>{ // headscarf tied under the chin
  if(o.back){S(c,[[-210,40],[-214,-160],[-130,-300],[0,-334],[130,-300],[214,-160],[210,40],[120,220],[0,262],[-120,220]],{f,lw:6.5,shade:x=>{for(let j=0;j<8;j++)for(let i=-4;i<=4;i++)el(x,i*54+(j%2)*27,-280+j*66,9,9,d);F(x,box(60,-340,200,620),'rgba(0,0,0,.28)')}});return}
  c.save();c.beginPath();c.rect(-400,-500,800,1000);c.moveTo(0,-176);c.bezierCurveTo(-120,-176,-166,-90,-164,20);c.bezierCurveTo(-160,130,-90,214,0,238);c.bezierCurveTo(90,214,160,130,164,20);c.bezierCurveTo(166,-90,120,-176,0,-176);c.clip('evenodd')
  S(c,[[-206,90],[-222,-130],[-140,-298],[0,-336],[140,-298],[222,-130],[206,90],[130,226],[0,276],[-130,226]],{f,lw:6.5,shade:x=>{for(let j=0;j<8;j++)for(let i=-4;i<=4;i++)el(x,i*54+(j%2)*27,-300+j*72,9,9,d);F(x,[[70,-350],[260,-350],[260,300],[90,300],[150,100],[150,-120]],'rgba(0,0,0,.3)')}});c.restore()
  L(c,[[0,-176],[-120,-150],[-164,20],[-130,140],[0,238]],5);L(c,[[0,-176],[120,-150],[164,20],[130,140],[0,238]],5)
  S(c,[[0,246],[-64,300],[-44,340],[0,282],[44,340],[64,300]],{f,lw:5})}
/* a snake along a wavy path. o: f colours, head at the end. len in px, ph phase */
export function snake(c,pts,w,t=0,o={}){const P=[],n=26;for(let i=0;i<=n;i++){const k=i/n*(pts.length-1),j=Math.min(pts.length-2,Math.floor(k)),f=k-j,a=pts[j],b=pts[j+1],p0=pts[Math.max(0,j-1)],p3=pts[Math.min(pts.length-1,j+2)],q=m=>.5*(2*a[m]+(b[m]-p0[m])*f+(2*p0[m]-5*a[m]+4*b[m]-p3[m])*f*f+(3*a[m]-p0[m]-3*b[m]+p3[m])*f*f*f);P.push([q(0),q(1)])}
  const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]}),wv=(o.wv??.35)*w
  const C=P.map((p,i)=>{const s=Math.sin(i*.9-t*(o.sp??5))*wv*Math.min(1,i/4);return[p[0]+N[i][0]*s,p[1]+N[i][1]*s]}),wd=i=>w*.5*Math.min(1,.15+i/n*2.4)*(i>n-3?.86:1),A=C.map((p,i)=>[p[0]+N[i][0]*wd(i),p[1]+N[i][1]*wd(i)]),B=C.map((p,i)=>[p[0]-N[i][0]*wd(i),p[1]-N[i][1]*wd(i)]).reverse()
  const f=o.f||'#8f8a4a',f2=o.f2||'#4f4a22';S(c,[...A,...B],{f,lw:Math.max(2.6,w*.1),sk:false,shade:x=>{for(let i=2;i<n;i+=2)F(x,[[C[i][0]+N[i][0]*w*.6,C[i][1]+N[i][1]*w*.6],[C[i+1][0]+N[i][0]*w*.1,C[i+1][1]+N[i][1]*w*.1],[C[i][0]-N[i][0]*w*.6,C[i][1]-N[i][1]*w*.6],[C[i-1][0]+N[i][0]*w*.1,C[i-1][1]+N[i][1]*w*.1]],f2);F(x,[...C,...B],'rgba(0,0,0,.24)')}})
  const e=C[n],r=Math.atan2(C[n][1]-C[n-2][1],C[n][0]-C[n-2][0])+Math.PI/2;at(c,e[0],e[1],w/46,r,()=>{if(o.tongue!==0&&(t*1.7+(o.sd||0))%1<.4){L(c,[[0,-46],[0,-74]],4,'#7a2f25');L(c,[[0,-74],[-8,-88]],3.4,'#7a2f25');L(c,[[0,-74],[8,-88]],3.4,'#7a2f25')}
    S(c,[[-22,16],[-34,-8],[-26,-34],[-10,-50],[10,-50],[26,-34],[34,-8],[22,16]],{f,lw:4.6,sk:false,shade:x=>F(x,box(6,-60,40,90),'rgba(0,0,0,.24)')});for(const q of[-1,1]){el(c,q*19,-22,8.5,9.5,o.eye||G.m,3);el(c,q*19,-22,2.2,7,INK)}})}
/* head-on snake rearing up, big: for scares. origin = head centre */
export function cobra(c,x,y,s,t,o={}){at(c,x,y,s,0,()=>{const f='#8f8a4a',f2='#4f4a22',op=o.open??1;limb(c,[[30,760],[-60,520],[50,300],[0,60]],170,120,f,{lw:7,pat:k=>{for(let i=0;i<10;i++)F(k,[[-120,120+i*66],[0,90+i*66],[120,120+i*66],[0,150+i*66]],i%2?f2:'rgba(0,0,0,0)')}})
  S(c,[[0,-150],[80,-132],[138,-60],[150,20],[104,90],[0,116],[-104,90],[-150,20],[-138,-60],[-80,-132]],{f,lw:7,shade:k=>{F(k,[[40,-160],[170,-160],[170,130],[70,130],[90,0]],'rgba(0,0,0,.3)');for(let i=0;i<5;i++)F(k,[[-40+i*20,-140],[-30+i*20,-110],[-40+i*20,-84],[-50+i*20,-110]],f2)}})
  for(const q of[-1,1]){S(c,[[q*40,-26],[q*78,-50],[q*124,-70],[q*120,-24],[q*84,2],[q*52,-4]],{f:G.m,lw:5});el(c,q*84,-26,6,24,INK);S(c,[[q*26,-36],[q*30,-20],[q*80,-50],[q*134,-72],[q*130,-96],[q*76,-76]],{f:f2,lw:6});if(!o.ng)glow(c,q*84,-30,110,.4)}
  S(c,[[-100,34],[0,18],[100,34],[92,34+80*op],[0,40+130*op],[-92,34+80*op]],{f:'#2a100c',lw:6,shade:k=>{F(k,[[-60,40+120*op],[0,60+50*op],[60,40+120*op]],'#7a2f25',true)}});for(const q of[-1,1])S(c,[[q*64,28],[q*40,26],[q*50,34+74*op]],{f:'#dcd8c4',lw:4})
  if(op>.5){L(c,[[0,100],[Math.sin(t*20)*10,170]],9,'#7a2f25');L(c,[[Math.sin(t*20)*10,170],[-20,214]],6,'#7a2f25');L(c,[[Math.sin(t*20)*10,170],[24,212]],6,'#7a2f25')}})}
/* glowing green eyes for the last shot */
export const GE={iris:G.m,pup:'#0a2a07',wide:.55,look:[0,0]}
export const eyeGlow=(c,x,y,s,a=1)=>{for(const q of[-89,92])glow(c,x+q*s,y,150*s,.55*a)}
/* paper with big writing */
export const paper=(c,x,y,w,hh,r,fn)=>at(c,x,y,1,r,()=>{S(c,box(-w/2,-hh/2,w,hh),{f:'#cdc5a6',lw:6,sm:false,shade:k=>{F(k,box(w*.2,-hh/2,w,hh),'rgba(60,44,20,.14)');for(let i=0;i<9;i++)el(k,(h(i)-.5)*w,(h(i*3)-.5)*hh,14+h(i)*26,10+h(i)*16,'rgba(90,66,30,.1)')}});fn()})
/* wrist with a string tied round it; hand hangs open. origin = knot */
export const STR='#a3382b'
export const string=(c,pts,w=6)=>{L(c,pts,w+5);L(c,pts,w,STR);L(c,pts,w*.3,'#d9796b')}
export const wrist=(c,x,y,s,r,sl,o={})=>at(c,x,y,s,r,()=>{limb(c,[[o.bend||0,620],[0,300],[0,110]],150,112,sl,{lw:5});limb(c,[[0,130],[0,30],[0,-40]],84,76,SK.b,{lw:4.6});at(c,0,-40,1,0,()=>handOpen(c,{back:o.back??1,sp:o.sp??.7,th:.6}));for(const d of[-8,0,8])L(c,[[-42,d+2],[0,d+10],[42,d]],11);for(const d of[-8,0,8])L(c,[[-42,d+2],[0,d+10],[42,d]],6.5,STR);el(c,8,8,13,12,STR,4)})
export const bang=(c,t,k=14)=>c.translate(noise(t*31)*k*Math.max(0,1-t*2.4),noise(t*27+9)*k*Math.max(0,1-t*2.4))
export const fade=(c,t,a,b)=>{const k=pr(t,a,b);if(k>0)dark(c,k,'0,0,0')}
export const mist=(c,t,y,a=.3,f='#b4bcb0',n=8,sp=22)=>{for(let i=0;i<n;i++){c.globalAlpha=a;puff(c,(i*96+t*sp)%770-90,y+h(i)*110,120,f)}c.globalAlpha=1}
