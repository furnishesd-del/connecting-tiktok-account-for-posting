// lists the automatic captions and their times: node ../shared/caps.mjs <town words> ["spoken=shown" ...]
import * as Q from './story.mjs'
const[,,tw='1',...f]=process.argv,fix=Object.fromEntries(f.map(x=>x.split('=')));const P=Q.plan('.',null,Q.auto('.',8+ +tw,fix),2.2,+tw);console.log('dur',P.DUR,'op',JSON.stringify(P.op));console.log(P.caps.map(q=>q.a.toFixed(1)+' '+q.s).join(' | '))
