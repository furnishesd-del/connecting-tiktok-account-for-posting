import * as E from '../centralia/engine.mjs'
import * as Q from '../shared/story.mjs'
import * as K from '../shared/kit.mjs'
import * as A from './art.mjs'
import {shovel} from '../guanajuato/art.mjs'
const {W,HH,S,F,L,el,box,at,lg,rg,glow,al,cache,limb,finger,handOpen,handFist,holdFront,head,neck,bust,txt,lerp,ease,out,back,pr,cl,noise,h,G,SK,INK}=E
const {SC,bl,bob,blur}=Q,{dark,warm,cold,fill,stripe,dots,flowers,GE,eyeGlow,bang,fade}=K
export const FPS=Q.FPS
const fur=f=>(c,o)=>{S(c,[[-206,-96],[-214,-176],[-160,-210],[-130,-310],[0,-346],[130,-310],[160,-210],[214,-176],[206,-96],[120,-128],[0,-138],[-120,-128]],{f:'#3a2f22',lw:7,shade:k=>{for(let i=0;i<40;i++){const X=(h(i)-.5)*420,Y=-230+h(i*3)*130;L(k,[[X,Y],[X+6,Y+18]],4,'rgba(0,0,0,.4)')}F(k,[[-120,-300],[0,-336],[110,-300],[130,-220],[-140,-220]],f)}})}
const hers=(c,o)=>{if(o?.back)return;S(c,[[-198,-130],[-120,-196],[0,-214],[120,-196],[198,-130],[192,-98],[116,-158],[0,-176],[-116,-158],[-192,-98]],{f:'#8a7a3c',lw:6,shade:k=>{for(let i=-5;i<=5;i++)el(k,i*36,-180+Math.abs(i)*7,7,7,'#c9b56a')}})}
const WHO={you:{H:{hair:'mop2',jaw:-22,bk:.2,wide:.4,w:1},B:{f:'#5a6b4a',pat:stripe('#c9bd94',9,8,60),collar:'crew',cf:'#3a4a30',w:166},under:(c,o)=>K.braids('#a3322a')(c,o)},
 dad:{adult:1,H:{hair:'slick',jaw:28,bk:.9,stub:1},B:{f:'#4b3f30',collar:'coat',cf:'#33291d',w:216},top:fur('#54452f')},
 mom:{adult:1,H:{hair:'bun',jaw:10,bk:.5},B:{f:'#7a6a4a',collar:'crew',cf:'#54482f',w:196},top:K.scarf('#3f5a6a','#c9b98c')},
 her:{H:{hair:'flip',jaw:-2,bk:.2,wide:.2},B:{f:'#8a3b3b',pat:flowers('#d3c79a','#c9a04a'),collar:'crew',cf:'#5d2626',w:182},top:hers},
 v1:{adult:1,H:{hair:'recede',jaw:30,bk:1.1,old:1},B:{f:'#55504a',collar:'shirt',cf:'#3a3632',w:206}},
 v2:{adult:1,H:{hair:'bun',jaw:14,bk:1.1,old:1},B:{f:'#6a4a3a',collar:'crew',cf:'#452e22',w:196},top:K.scarf('#6a2f2f','#b9a077')}}
const {who,backOf,body}=K.cast(WHO)
const dead=x=>{F(x,box(-240,-320,480,700),'rgba(70,90,84,.45)');F(x,[[-150,-30],[-40,-30],[-50,50],[-140,50]],'rgba(20,20,24,.35)',true);F(x,[[150,-30],[40,-30],[50,50],[140,50]],'rgba(20,20,24,.35)',true)}
const P=Q.plan('.',null,Q.auto('.',9,{'twenty twenty two':'2022','Your dad digs the graves':'Your dad digs the graves','and make sure it\'s locked':"and make sure it's locked",'She used to braid your hair':'She used to braid your hair','You think it\'s your mom':"You think it's your mom",'So you tell your dad the truth':'So you tell your dad the truth','He just picks up a sickle':'He just picks up a sickle','But before he fills the hole':'But before he fills the hole','Search Poland vampire grave':'Search Poland vampire grave'},25),2.2,1)
export const DUR=P.DUR
const GL={country:'Poland',label:'POLAND',town:'Pień',at:[18.2,53.2]}
const bg=(c,k,fn,d=.3,b=4)=>cache(c,k,SC,x=>{blur(fn,b)(x);dark(x,d)}),rm=(c,d=.4)=>bg(c,'rm'+d,x=>A.room(x),d),yd=(c,d=.2)=>bg(c,'yd'+d,x=>A.yard(x),d)
const dig=(c,t,x,y,s)=>{const q=Math.sin(t*4.2),k=q*.5+.5;A.mound(c,x+150*s,y+6,130*s);at(c,x+56*s,y-60*s+k*34*s,1,0,()=>shovel(c,0,0,.72*s,.42+q*.1));body(c,'dad',x-30*s,y+k*6,s,{H:{look:[.5,.8]},armR:[[54,-262],[96,-214],[88+q*6,-150+k*20]],armL:[[-54,-262],[-10,-190],[70+q*6,-176+k*20]]})}
const first=(c,t,u=0)=>{cache(c,'y0',SC,x=>A.yard(x));A.pit(c,330,860,180,46);dig(c,t,210,850,1)}
export const st=Q.story('.',P,Q.opening(GL,c=>first(c,0)))
const {add}=st
add('Your dad digs the graves',first,{z:[1,1.1],c:[280,720]})
add('and tonight',(c,t,u,d)=>{yd(c,.35);warm(c,120,560,420,.25);const g=ease(pr(t,0,.5));A.lock(c,lerp(150,300,g),lerp(560,330,g),1.9,1,Math.sin(t*2.4)*.08);at(c,lerp(80,262,g),lerp(900,690,g)-60,1.3,.5,()=>{limb(c,[[-40,560],[-14,280],[0,60]],140,108,WHO.dad.B.f);handFist(c)})},{z:[1,1.1],c:[300,440]})
add('He says',(c,t,u,d)=>{yd(c,.35);warm(c,80,700,460,.26);who(c,t,'dad',288,380,.98,{look:[0,.15],mouth:Q.lip()})},{z:[1,1.1]})
add('You know her',(c,t,u,d)=>{bg(c,'fd',x=>A.field(x),.2);who(c,t,'her',288,380,1,{look:[0,.1],mouth:'smile',mw:.8,blink:bl(t,.5)})},{z:[1.05,1.1]})
add('She used to braid your hair',(c,t,u,d)=>{rm(c,.25);warm(c,120,300,560,.35);who(c,t,'her',300,250,.86,{look:[-.1,.8],mouth:'smile',mw:.7});who(c,t+1,'you',280,520,.86,{look:[.2,-.7],mouth:'smile',gap:1});for(const q of[-1,1])at(c,280+q*190,640+Math.sin(t*5+q)*12,.8,-q*.7,()=>{limb(c,[[q*90,360],[q*40,200],[0,40]],104,80,WHO.her.B.f);holdFront(c)})},{z:[1,1.07]})
add('But the crops died',(c,t,u,d)=>cache(c,'fd1',SC,x=>A.field(x)),{z:[1,1.1],c:[288,520]})
add('and then the cows died',(c,t,u,d)=>{cache(c,'fd2',SC,x=>{A.nightSky(x,{day:1});S(x,[[-90,430],[300,400],[670,430],[670,1120],[-90,1120]],{f:'#666a44',lw:6});A.cow(x,170,520,.5);A.cow(x,450,560,.56,-1);A.cow(x,330,800,1.15)});for(let i=0;i<9;i++){const X=330+Math.sin(t*5+i*2)*150,Y=620+Math.cos(t*4.2+i*3)*70;el(c,X,Y,4,4,INK)}},{z:[1,1.08],c:[300,640]})
add('and everyone said',(c,t,u,d)=>{bg(c,'vl',x=>{A.nightSky(x);A.cottage(x,140,560,.9,{lit:1});A.cottage(x,450,580,.8,{lit:1});F(x,box(-90,560,760,600),'#1b221d')},.3);warm(c,288,1000,700,.4);who(c,t,'v1',120,360,.74,{look:[.3,0],mouth:'scream',wide:.5});who(c,t+.4,'v2',456,370,.74,{look:[-.3,0],mouth:'scream',wide:.5});const g=ease(pr(t,d*.4,d*.55));at(c,288,lerp(1100,640,g),1.35,0,()=>{limb(c,[[30,460],[10,240],[0,40]],130,100,WHO.v1.B.f);E.handPoint(c)})},{z:[1,1.1],sh:3})
const inG=(c,t,H={},y=430,s=1)=>A.grave(c,()=>{at(c,288,y,s,0,()=>{S(c,[[-250,-190],[0,-262],[250,-190],[270,200],[0,250],[-270,200]],{f:'#8f8a72',lw:6});});who(c,0,'her',288,y,s,{blink:1,mouth:'flat',skin:dead,...H})})
add('So you climb',(c,t,u,d)=>{A.grave(c,()=>{for(const X of[196,380])S(c,box(X,40,18,1100),{f:'#6b5132',lw:5,sm:false});for(let i=0;i<9;i++)S(c,box(196,90+i*120,202,18),{f:'#7d6038',lw:5,sm:false})});const q=Math.sin(t*6);at(c,297,lerp(330,640,u),lerp(1.1,.8,u),q*.05,()=>{for(const z of[-1,1]){limb(c,[[z*70,230],[z*110,120],[z*84,-20-z*q*40]],60,44,WHO.you.B.f);at(c,z*84,-40-z*q*40,.5,0,()=>handFist(c))}});backOf(c,'you',297,lerp(430,700,u),lerp(.8,.56,u),q*.05);dark(c,.25*u)},{z:[1,1.08]})
const toe=(c,t,o)=>{A.grave(c,()=>{A.feet(c,288,470,1.25,o);S(c,[[50,770],[170,744],[300,762],[410,742],[530,770],[544,1130],[36,1130]],{f:'#8a3b3b',lw:6,shade:k=>{for(let i=0;i<5;i++)L(k,[[90+i*100,790],[80+i*104,1120]],5,'rgba(0,0,0,.25)')}})})}
add('and you put',(c,t,u,d)=>{const g=ease(pr(t,0,d*.5));toe(c,t,g>=1?{lock:1}:{});if(g<1)A.lock(c,lerp(560,360,g),lerp(160,372,g),1.3,1,.06);const k=ease(pr(t,d*.5,d*.8));at(c,lerp(590,430,g)+k*200,lerp(300,500,g)+k*60,1.05,-.8,()=>{limb(c,[[60,560],[20,280],[0,50]],120,90,WHO.you.B.f);holdFront(c)})},{z:[1,1.1],c:[330,420]})
add('But you feel bad for her',(c,t,u,d)=>{yd(c,.45);who(c,t,'you',288,390,1.03,{look:[0,.6],mouth:'sad',tear:t,bk:.1})},{z:[1,1.08]})
add('So you leave it open',(c,t,u,d)=>{toe(c,t,{lock:1});dark(c,.1);glow(c,352,400,180*pr(t,d*.4,d*.8)+1,.3)},{z:[1.25,1.5],c:[352,420]})
add('Three nights later',(c,t,u,d)=>{cache(c,'n3',SC,x=>{A.nightSky(x);S(x,[[-90,600],[300,570],[670,600],[670,1120],[-90,1120]],{f:'#1b221d',lw:6});A.cottage(x,288,720,1.25)})},{z:[1,1.14],c:[290,600]})
add('you wake up',(c,t,u,d)=>{A.bed(c,()=>who(c,t,'you',200,440,.8,{blink:1-pr(t,.2,.45),look:[0,0],mouth:'flat'}));dark(c,.42)},{z:[1,1.06]})
const hands=(c,t,f)=>{for(const q of[-1,1]){const a=Math.sin(t*3.2+q*1.57);at(c,288+q*84+a*26,660+Math.cos(t*3.2+q)*26,.95,-q*.75,()=>{limb(c,[[q*120,520],[q*50,260],[0,40]],112,84,f);holdFront(c);F(c,box(-60,-40,10,10),'rgba(0,0,0,0)')})}}
add('and somebody is',(c,t,u,d)=>{fill(c,'#14120e');backOf(c,'you',288,360,1.1,0);at(c,288,0,1,0,()=>{for(let i=0;i<9;i++)S(c,[[-34+Math.sin(i*2)*8,560+i*52],[0,534+i*52],[34+Math.sin(i*2)*8,560+i*52],[22,604+i*52],[-22,604+i*52]],{f:i%2?'#1d1913':'#2a241b',lw:5,shade:k=>L(k,[[-20,570+i*52],[10,590+i*52]],3,'#58503f')})});hands(c,t,WHO.her.B.f);dark(c,.25);cold(c,288,300,520,.12)},{z:[1,1.13],c:[288,600]})
add("You think it's your mom",(c,t,u,d)=>{fill(c,'#14120e');who(c,t,'you',288,420,1,{blink:.35,look:[0,0],mouth:'smile',mw:.55});at(c,500,640+Math.sin(t*3)*10,.8,-.6,()=>{limb(c,[[140,420],[60,220],[0,40]],104,80,WHO.her.B.f);holdFront(c)});dark(c,.3)},{z:[1,1.06]})
add('But your mom is asleep',(c,t,u,d)=>{A.bed(c,()=>{who(c,t+1,'mom',410,420,.72,{blink:1,mouth:'flat'},{tilt:.06});who(c,t,'you',170,470,.72,{look:[lerp(0,1,ease(pr(t,.2,.6))),0],wide:pr(t,.6,.8),mouth:'flat'})});dark(c,.4)},{z:[1,1.1]})
add('right next to you',(c,t,u,d)=>{fill(c,'#060606');at(c,400,250,1.1,0,()=>{S(c,[[0,-240],[120,-220],[200,-120],[214,60],[250,240],[150,300],[300,420],[330,1000],[-330,1000],[-300,420],[-150,300],[-250,240],[-214,60],[-200,-120],[-120,-220]],{f:'#0e1110',lw:6});const g=pr(t,d*.35,d*.6);for(const q of[-1,1]){glow(c,q*80,-10,120*g+1,.7);el(c,q*80,-10,26*g,16*g,G.m,3*g);el(c,q*80,-10,7*g,12*g,INK)}});who(c,t,'you',230,500,.94,{look:[.9,-.5],wide:1,mouth:'flat',tear:0});dark(c,.12)},{z:[1,1.1]})
add('So you tell your dad the truth',(c,t,u,d)=>{rm(c,.3);warm(c,60,300,560,.32);who(c,t,'dad',410,330,.76,{look:[-.6,.5],mouth:'flat'});who(c,t,'you',170,500,.76,{look:[.6,-.5],mouth:Math.sin(t*14)>0?'o':'flat',tear:t})},{z:[1,1.06]})
add("He doesn't yell",(c,t,u,d)=>{rm(c,.4);warm(c,60,300,560,.28);who(c,t,'dad',288,390,1.04,{look:[0,0],mouth:'flat',wide:.2})},{z:[1,1.14]})
add('He just picks up a sickle',(c,t,u,d)=>{rm(c,.4);warm(c,60,300,560,.28);const g=back(pr(t,.1,.6));A.sickle(c,150,lerp(760,430,g),1.1,-.1);at(c,168,lerp(930,600,g),1.25,.1,()=>{limb(c,[[40,540],[14,280],[0,60]],140,108,WHO.dad.B.f);handFist(c)});glow(c,360,360,100*pr(t,.6,.9)*(1-pr(t,.9,1.4))+1,.5,'230,230,210')},{z:[1,1.09]})
add('He digs her up',(c,t,u,d)=>{cache(c,'y0b',SC,x=>{A.yard(x);dark(x,.25)});A.pit(c,330,860,180,46);dig(c,t*1.5,210,850,1)},{z:[1.2,1.3],c:[280,740]})
add('and he puts the blade',(c,t,u,d)=>{const g=ease(pr(t,d*.1,d*.45));inG(c,t);A.sickle(c,lerp(560,452,g),lerp(1000,800,g),[-1.02,1.02],lerp(.4,0,g));dark(c,.1)},{z:[1,1.15],c:[288,500]})
add('But before he fills the hole',(c,t,u,d)=>{yd(c,.4);at(c,-40,0,1,0,()=>{});who(c,t,'you',288,400,1,{look:[0,lerp(0,1,pr(t,.3,.6))],wide:lerp(.3,.9,pr(t,1,1.4)),mouth:t>1.1?'o':'flat'})},{z:[1,1.08]})
add("They're covered",(c,t,u,d)=>{toe(c,t,{lock:1,mud:1});glow(c,352,400,160,.16)},{z:[1,1.2],c:[288,440]})
add("And there's",(c,t,u,d)=>{A.grave(c,()=>{S(c,[[60,-90],[520,-90],[530,420],[420,470],[150,470],[40,420]],{f:WHO.her.B.f,lw:6});limb(c,[[120,-60],[170,200],[250,420]],120,90,WHO.her.B.f,{lw:6});at(c,270,500,1.4,2.95,()=>handFist(c));A.ribbon(c,276,600,1.4,t)})},{z:[1,1.16],c:[280,620]})
add("It's yours",(c,t,u,d)=>{yd(c,.5);const U=WHO.you.under;WHO.you.under=(q,o)=>K.braids('#1d1913')(q,o);who(c,t,'you',288,390,1.04,{look:[-.7,.6],wide:1,mouth:'flat',tear:t});WHO.you.under=U;at(c,96,830,1,.5,()=>{limb(c,[[-50,460],[-10,240],[0,40]],120,90,WHO.you.B.f);handOpen(c,{sp:.6})})},{z:[1,1.1]})
// real
add('That was almost four',(c,t,u,d)=>{cache(c,'yA',SC,x=>A.yard(x));const g=ease(pr(t,.3,1.8));al(c,g,()=>cache(c,'yB',SC,x=>{A.nightSky(x,{day:1});S(x,[[-90,520],[80,490],[300,505],[520,486],[670,500],[670,1120],[-90,1120]],{f:'#737f4f',lw:6});for(let i=0;i<190;i++){const X=h(i)*740-80,Y=540+h(i*3)*560,s=.6+(Y-540)/500;L(x,[[X,Y],[X+5,Y-22*s]],3.4*s,i%2?'#8a9660':'#5f6b40')}}))},{z:[1,1.07],c:[288,560]})
add('And in',(c,t,u,d)=>{fill(c,'#6b5136');for(let i=0;i<70;i++)el(c,h(i)*740-80,h(i*3)*1180-70,8+h(i)*18,6+h(i*5)*9,i%2?'rgba(0,0,0,.14)':'rgba(255,230,190,.1)');const g=ease(pr(t,.2,d*.8));al(c,g,()=>A.skel(c,288,330,.95));const X=300+Math.sin(t*5)*120;at(c,X,470,1,-.3,()=>{L(c,[[0,0],[60,160]],30,INK,false);L(c,[[0,0],[60,160]],20,'#a9743f',false);S(c,[[-44,-50],[30,-70],[46,-8],[-14,14]],{f:'#cfc7a8',lw:5.5,shade:k=>{for(let i=0;i<6;i++)L(k,[[-36+i*12,-52-i*3],[-8+i*9,10-i*3]],3)}});at(c,70,190,1,-.3,()=>{limb(c,[[60,460],[20,240],[0,40]],120,92,'#b9662a');handFist(c)})});txt(c,t>.5?'2022':'',288,120,96,'#e6dfc4','Cap')},{z:[1,1.06]})
const bones=(x,f=1)=>{fill(x,'#5d4630');for(let i=0;i<80;i++)el(x,h(i)*740-80,h(i*3)*1180-70,8+h(i)*18,6+h(i*5)*9,i%2?'rgba(0,0,0,.16)':'rgba(255,230,190,.08)')}
add('She was about eighteen',(c,t,u,d)=>{cache(c,'bn',SC,x=>{bones(x);A.skel(x,288,330,1.05)});al(c,1-ease(pr(t,.2,.9)),()=>who(c,0,'her',288,330,1.05,{mouth:'smile',mw:.7}))},{z:[1,1.07]})
add('The blade was still',(c,t,u,d)=>{cache(c,'bn2',SC,x=>{bones(x);A.skel(x,288,330,1.05);A.sickle(x,452,706,[-1.02,1.02],0)})},{z:[1.05,1.3],c:[300,560]})
add('And the padlock was',(c,t,u,d)=>{cache(c,'bn3',SC,x=>{bones(x);A.feet(x,288,470,1.25,{bone:1,lock:1})})},{z:[1,1.24],c:[340,430]})
add('It was open',(c,t,u,d)=>{fill(c,'#14100b');glow(c,288,420,420*ease(pr(t,0,.5))+1,.5);A.lock(c,288,360,3.3,1,Math.sin(t*2)*.04)},{z:[1,1.14],c:[288,440]})
add('See for yourself',(c,t,u,d)=>{yd(c,.5);Q.phone(c,t,{q:'Poland vampire grave',type:[d*.3,d*.92],sleeve:'#5a6b4a',pic:x=>{x.save();x.beginPath();x.rect(76,400,424,170);x.clip();F(x,box(76,400,424,170),'#5d4630');A.skel(x,190,480,.4);A.sickle(x,262,585,.4,0);A.lock(x,410,450,.72,1);x.restore()}})},{z:[1,1.04]})
const lastCap=P.caps[P.caps.length-1]
add(lastCap.s,(c,t,u,d)=>{fill(c,'#070909');bg(c,'yE',x=>A.yard(x),.66);who(c,0,'her',390,290,.84,{...GE,mouth:'smile',mw:.8,skin:dead});eyeGlow(c,390,290,.84,.5);who(c,0,'you',228,480,.86,{...GE,mouth:t>.5?'smile':'flat',mw:.9});eyeGlow(c,228,480,.86,.65);A.lock(c,90,800,.9,1,.1);Q.loopOut(c,t,d,228+92*.86,480,GL)},{d:lastCap.e-lastCap.a+.12,z:[1,1],v:.4})
Q.loadLips('.',P)
st.done()
export const shots=st.shots,drawFrame=st.draw
