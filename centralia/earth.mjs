// Cartoon Earth profile picture. Run from centralia/: node earth.mjs
import {createCanvas} from '@napi-rs/canvas';import fs from 'fs';import {geoOrthographic,geoPath} from 'd3-geo';import * as topo from 'topojson-client'
const W=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));let land=topo.feature(W,W.objects.land)
const N=1600,C=N/2,R=590
// round the coastlines off so they look drawn
const smooth=(r)=>{let p=r.slice(0,-1);if(p.length<7)return null;for(let k=0;k<2;k++){p=p.map((q,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];return Math.abs(a[0]-b[0])>60?q:[(a[0]+2*q[0]+b[0])/4,(a[1]+2*q[1]+b[1])/4]})}return[...p,p[0]]}
// drop tiny islands: they turn into ink blobs at this line width
function keep(r){let A=0,la=0;for(let i=0;i<r.length-1;i++){A+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];la+=r[i][1]}la/=r.length-1;return Math.abs(A/2)*Math.cos(la*Math.PI/180)>(la>60?60:7)}
const polys=(land.features||[land]).flatMap(f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates).map(p=>p.map(smooth).filter(Boolean)).filter(p=>p.length&&keep(p[0]))
land={type:'MultiPolygon',coordinates:polys}
function make(face,out){
 const k=createCanvas(N,N),c=k.getContext('2d');c.lineJoin=c.lineCap='round';const ink='#0d0f12'
 let g=c.createRadialGradient(C,C,R*.7,C,C,N*.72);g.addColorStop(0,'#33475c');g.addColorStop(1,'#0c1118');c.fillStyle=g;c.fillRect(0,0,N,N)
 let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647
 for(let i=0;i<70;i++){const x=rnd()*N,y=rnd()*N,r=2+rnd()*5;if(Math.hypot(x-C,y-C)<R+40)continue;c.fillStyle=`rgba(240,238,220,${.4+rnd()*.5})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 c.save();c.shadowColor='#7fd0e8';c.shadowBlur=90;c.fillStyle='#2f7fa8';c.beginPath();c.arc(C,C,R,0,7);c.fill();c.restore()
 c.save();c.beginPath();c.arc(C,C,R,0,7);c.clip()
 g=c.createRadialGradient(C-200,C-230,80,C,C,R*1.1);g.addColorStop(0,'#5cb6d6');g.addColorStop(.55,'#3488b4');g.addColorStop(1,'#1f5a82');c.fillStyle=g;c.fillRect(0,0,N,N)
 const pr=geoOrthographic().translate([C,C]).scale(R).rotate([88,-18,-8]).clipAngle(90).precision(.3),p=geoPath(pr,c)
 c.beginPath();p(land);c.strokeStyle='rgba(150,220,235,.55)';c.lineWidth=46;c.stroke()
 c.beginPath();p(land);c.fillStyle='#5da645';c.fill()
 c.save();c.beginPath();p(land);c.clip();c.translate(26,30);c.beginPath();p(land);c.lineWidth=34;c.strokeStyle='rgba(28,74,34,.55)';c.stroke();c.translate(-52,-60);c.beginPath();p(land);c.lineWidth=20;c.strokeStyle='rgba(186,226,120,.6)';c.stroke();c.restore()
 c.beginPath();p(land);c.strokeStyle=ink;c.lineWidth=12;c.stroke()
 // cel shadow and shine
 c.fillStyle='rgba(6,14,34,.36)';c.beginPath();c.arc(C,C,R+20,0,7);c.arc(C-120,C-120,R+40,0,7,true);c.fill('evenodd')
 const cloud=(x,y,z)=>{c.save();c.translate(x,y);c.scale(z,z);c.beginPath();c.moveTo(-150,40);c.bezierCurveTo(-215,40,-205,-40,-140,-32);c.bezierCurveTo(-125,-100,-30,-110,-10,-52);c.bezierCurveTo(30,-95,110,-70,100,-15);c.bezierCurveTo(175,-25,185,40,130,40);c.closePath();c.fillStyle='#f3f1e6';c.fill();c.save();c.clip();c.fillStyle='rgba(120,145,165,.45)';c.fillRect(-220,12,420,40);c.restore();c.lineWidth=11/z;c.strokeStyle=ink;c.stroke();c.restore()}
 if(face){cloud(C-330,C-390,.8);cloud(C+370,C-300,.72);cloud(C-400,C+330,.8);cloud(C+330,C+400,.85)}else{cloud(C-330,C-250,1);cloud(C+330,C-60,.95);cloud(C-250,C+300,.9);cloud(C+190,C-430,.65)}
 c.restore()
 if(face){
  for(const q of[-1,1]){const x=C+q*205,y=C-40
   c.fillStyle='rgba(10,26,44,.55)';c.beginPath();c.ellipse(x,y+22,178,178,0,0,7);c.fill()
   c.beginPath();c.moveTo(x-150,y+6);c.bezierCurveTo(x-85,y-135,x+85,y-135,x+150,y+6);c.bezierCurveTo(x+85,y+112,x-85,y+112,x-150,y+6);c.closePath();c.fillStyle='#f4f2e9';c.fill();c.save();c.clip()
   c.strokeStyle='rgba(150,40,40,.55)';c.lineWidth=5;for(const[a,b,d,e]of[[-140,10,-92,0],[-120,40,-86,22],[140,10,92,0],[120,40,84,26]]){c.beginPath();c.moveTo(x+a,y+b);c.lineTo(x+(a+d)/2,y+(b+e)/2+9);c.lineTo(x+d,y+e);c.stroke()}
   c.fillStyle='#6a7378';c.beginPath();c.arc(x,y-4,58,0,7);c.fill();c.lineWidth=10;c.strokeStyle=ink;c.stroke();c.fillStyle=ink;c.beginPath();c.arc(x,y-4,28,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-20,y-26,15,0,7);c.fill();c.restore()
   c.beginPath();c.moveTo(x-150,y+6);c.bezierCurveTo(x-85,y-135,x+85,y-135,x+150,y+6);c.lineWidth=19;c.strokeStyle=ink;c.stroke()
   c.beginPath();c.moveTo(x-150,y+6);c.bezierCurveTo(x-85,y+112,x+85,y+112,x+150,y+6);c.lineWidth=11;c.stroke()
   c.beginPath();c.moveTo(x-112,y+112);c.quadraticCurveTo(x,y+172,x+112,y+112);c.lineWidth=9;c.stroke()
   c.beginPath();c.moveTo(x-q*128,y-182);c.quadraticCurveTo(x+q*10,y-212,x+q*128,y-140);c.lineWidth=32;c.stroke()}
  c.beginPath();c.moveTo(C-190,C+235);c.quadraticCurveTo(C,C+300,C+190,C+235);c.quadraticCurveTo(C+120,C+395,C,C+395);c.quadraticCurveTo(C-120,C+395,C-190,C+235);c.closePath();c.fillStyle='#1a0d10';c.fill();c.save();c.clip();c.fillStyle='#efe9d6';c.beginPath();c.moveTo(C-200,C+220);c.quadraticCurveTo(C,C+295,C+200,C+220);c.lineTo(C+190,C+285);c.quadraticCurveTo(C,C+352,C-190,C+285);c.fill();c.strokeStyle=ink;c.lineWidth=7;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(C+i*46,C+225);c.lineTo(C+i*44,C+338);c.stroke()}c.restore();c.beginPath();c.moveTo(C-190,C+235);c.quadraticCurveTo(C,C+300,C+190,C+235);c.quadraticCurveTo(C+120,C+395,C,C+395);c.quadraticCurveTo(C-120,C+395,C-190,C+235);c.closePath();c.lineWidth=16;c.strokeStyle=ink;c.stroke()
 }
 c.fillStyle='rgba(255,255,255,.38)';c.beginPath();c.ellipse(C-375,C-345,26,80,.82,0,7);c.fill()
 c.beginPath();c.arc(C,C,R,0,7);c.lineWidth=24;c.strokeStyle=ink;c.stroke()
 fs.writeFileSync(out,k.toBuffer('image/png'))}
make(false,'../pfp/earth.png');make(true,'../pfp/earth_face.png')
