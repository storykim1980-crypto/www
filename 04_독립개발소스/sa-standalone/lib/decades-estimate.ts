/** 명시된 예시 관법의 대운 추정. 유일한 관법·전문가 감수를 의미하지 않는다. */
import {exampleCalendarAdd,exampleCycleDates,type CivilDate} from './calendar-anniversary-research.ts';
const DAY_MS=86400000, NOMINAL_DAY_MS=12*60000;
// 절입 라이브러리와 KASI 1920~2100의 관측 최대 차이 151초보다 큰 가상 민감도 폭.
// 이는 오차의 보장 범위가 아니며 출생기록 오차와 미래 예측 불확실성을 포함하지 않는다.
export const SENSITIVITY_MS=4*60000;
function period(n:number){return {years:Math.floor(n/360),months:Math.floor(n%360/30),days:n%30};}
function dateKey(d:CivilDate){return d.year*10000+d.month*100+d.day;}
export function estimateDecades(birthUTC:number,jeolUTC:number,forward:boolean,birthDate:CivilDate,count=9){
 if(!Number.isSafeInteger(birthUTC)||!Number.isSafeInteger(jeolUTC)||!Number.isInteger(count)||count<1||count>20)throw Error('대운 계산 입력 오류');
 const distance=(jeolUTC-birthUTC)*(forward?1:-1);if(distance<=SENSITIVITY_MS||distance>35*DAY_MS)throw Error('대운 절기 경계 확인 필요');
 const round=(n:number)=>Math.floor((n+NOMINAL_DAY_MS/2)/NOMINAL_DAY_MS);
 const lower=round(distance-SENSITIVITY_MS),upper=round(distance+SENSITIVITY_MS);
 const startPeriods=[];const possible:CivilDate[][]=[];
 for(let n=lower;n<=upper;n++){const p=period(n);startPeriods.push(p);possible.push(exampleCycleDates(exampleCalendarAdd(birthDate,p.years,p.months,p.days),count));}
 const cycles=Array.from({length:count},(_,i)=>{const dates=possible.map(x=>x[i]).sort((a,b)=>dateKey(a)-dateKey(b));return {earliest:dates[0],latest:dates[dates.length-1]};});
 return {forward,minimum:startPeriods[0],maximum:startPeriods[startPeriods.length-1],cycles,intervalMinutes:Math.round(distance/60000),sensitivityMinutes:4};
}
