import {Solar} from 'lunar-typescript';
import {calculateFourPillars} from 'manseryeok';
import {stemKo,branchKo} from '../lib/constants.ts';
import {writeFileSync} from 'node:fs';
let count=0,bad:any[]=[], errors:any[]=[];
for(let y=1920;y<=2020;y+=5)for(let m=1;m<=12;m++)for(const d of [10,15,25])for(const h of [0,12,23]){
 try {let ec=Solar.fromYmdHms(y,m,d,h,0,0).getLunar().getEightChar(), raw=[ec.getYear(),ec.getMonth(),ec.getDay(),ec.getTime()].map(han=>stemKo(han[0])+branchKo(han[1]));let reference=calculateFourPillars({year:y,month:m,day:d,hour:h,minute:0,dayBoundary:'splitJasi'}).toObject(),comp=[reference.year,reference.month,reference.day,reference.hour];count++;if(raw.some((x,i)=>x!==comp[i]))bad.push({y,m,d,h,lunarTypescript:raw,manseryeok:comp});} catch(err){errors.push({y,m,d,h,error:String(err)})}
}
const summary={source:'manseryeok@2.0.0 third-party Korean calendar library, not direct KASI record',range:'1920~2020: every 5 years, each month days 10,15,25 at 00:00,12:00,23:00 (splitJasi)',count,mismatches:bad.length,errors:errors.length,examples:bad.slice(0,30),errorExamples:errors.slice(0,10)};writeFileSync(new URL('./pillars-comparison.json',import.meta.url),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));if(bad.length||errors.length)process.exitCode=1;
