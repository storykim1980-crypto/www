/** 연구용 실험: KST(UTC+9)와 중국 기준시(UTC+8)를 정적인 차이로 정렬.
 * 1900년대 과거 시간대·서머타임, 출생지 보정, KASI 절기 시각을 검증하지 않으며 고객용 결과에 사용하지 않는다. */
import {Solar} from 'lunar-typescript';
import {calculateFourPillars} from 'manseryeok';
import {writeFileSync} from 'node:fs';
const norm=(y:number,m:number,d:number)=>y*360+m*30+d;
const differences:any[]=[],errors:any[]=[],examples:any[]=[];let count=0;
for(let year=1930;year<=2020;year+=10)for(let month=1;month<=12;month++)for(const gender of ['male','female'] as const){
 try{
  const yun=Solar.fromYmdHms(year,month,15,11,0,0).getLunar().getEightChar().getYun(gender==='male'?1:0,2);
  const other=calculateFourPillars({year,month,day:15,hour:12,minute:0,gender,dayBoundary:'splitJasi'}).luckPillars!;
  const raw=norm(yun.getStartYear(),yun.getStartMonth(),yun.getStartDay());
  const rounded=raw+(yun.getStartHour()>=12?1:0);
  const reference=norm(other.startYears,other.startMonths,other.startDays);
  count++;
  if(rounded!==reference)differences.push({year,month,gender,rounded,reference,unroundedHour:yun.getStartHour(),delta:rounded-reference});
  if(examples.length<3)examples.push({year,month,gender,libraryStart:[yun.getStartYear(),yun.getStartMonth(),yun.getStartDay(),yun.getStartHour()],referenceStart:[other.startYears,other.startMonths,other.startDays],roundingDifference:rounded-reference});
 }catch(e){errors.push({year,month,gender,error:String(e)});}
}
const report={scope:'1930~2020 매 10년 각 월 15일 12시 양 성별 240건. 기준시 UTC+9/UTC+8 고정 차이로 정렬한 실험. 출생지 보정·역사 시간대·서머타임 미반영.',comparison:'lunar-typescript sect 2의 남은 환산 시간을 12시간 이상이면 1일 올림. 이후 대운 시작 기간을 1년 360일, 1개월 30일로 환산해 manseryeok과 비교.',count,mismatchCount:differences.length,errorCount:errors.length,examples,mismatchExamples:differences.slice(0,15),notice:'절입 시각 기준과 역사적 시간대·유파와 독립 공식 데이터를 검증한 것이 아니며 나이·전환 연도 또는 실제 날짜의 정답 여부를 판정하지 않는다.'};
writeFileSync(new URL('./decades-rounding-comparison.json',import.meta.url),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
