import {writeFileSync} from 'node:fs';
import {compute,parseInput} from '../lib/engine.ts';
import {render} from '../lib/report.ts';
const cases=[
 {zone:'Asia/Seoul',name:'예시',gender:'M',calendar:'solar',year:1992,month:8,day:15,hour:11,minute:0,offset:true,leap:false},
 {zone:'Asia/Seoul',name:'가상인물',gender:'F',calendar:'solar',year:1995,month:3,day:15,hour:null,minute:0,offset:false,leap:false},
 {zone:'Asia/Seoul',name:'가상테스트이름',gender:'F',calendar:'lunar',year:2012,month:3,day:3,hour:23,minute:30,offset:false,leap:true}
];
for(const [i,raw] of cases.entries()){
 const data=compute(parseInput(raw),2026,11);const html=render(data);
 writeFileSync(`/home/user/deliverables/운세방앗간_쉬운풀이_가상예시_${i+1}.html`,html);
 console.log(JSON.stringify({case:i+1,input:raw,pillars:data.pillars.map(p=>p.han),dayStem:data.dayStem,months:[data.months[0].y,data.months[0].m,data.months[23].y,data.months[23].m],paragraphChars:[...html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].reduce((n,m)=>n+m[1].replace(/<[^>]*>/g,'').length,0)}));
}
