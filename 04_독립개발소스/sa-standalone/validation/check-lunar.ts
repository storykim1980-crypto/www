/** Secondary KASI-derived calendar mirror comparison, not a direct KASI API verification. */
import {readFileSync,writeFileSync} from 'node:fs';
import {Solar,Lunar} from 'lunar-typescript';
type Row=[string,number,number,number,boolean];
const rows:Row[]=JSON.parse(readFileSync(new URL('./kasi-mirror-1998-2050.json',import.meta.url),'utf8'));
let mismatches:any[]=[],reverseMismatches:any[]=[],exceptions:any[]=[];
for(const [date,y,m,d,leap] of rows){
 const [sy,sm,sd]=date.split('-').map(Number);
 try {const l=Solar.fromYmd(sy,sm,sd).getLunar();let am=l.getMonth();if(l.getYear()!==y||Math.abs(am)!==m||l.getDay()!==d||(am<0)!==leap)mismatches.push({date,mirror:[y,m,d,leap],library:[l.getYear(),Math.abs(am),l.getDay(),am<0]});
 const s=Lunar.fromYmd(y,leap?-m:m,d).getSolar();const got=[s.getYear(),String(s.getMonth()).padStart(2,'0'),String(s.getDay()).padStart(2,'0')].join('-');if(got!==date)reverseMismatches.push({date,lunar:[y,m,d,leap],got});
 }catch(err){exceptions.push({date,error:String(err)})}
}
const report={source:'KASI-derived third-party mirror, NOT direct KASI API',revision:'0ff3195f2a4bdce0e6b3ff66eb5804593a5adc84',range:'1998-01-01~2050-12-31',records:rows.length,forwardCount:mismatches.length,reverseCount:reverseMismatches.length,exceptionCount:exceptions.length,forward:mismatches.slice(0,30),reverse:reverseMismatches.slice(0,30),exceptions:exceptions.slice(0,30)};
writeFileSync(new URL('./lunar-comparison.json',import.meta.url),JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(mismatches.length||reverseMismatches.length||exceptions.length)process.exitCode=1;
