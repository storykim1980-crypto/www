import { Solar } from 'lunar-typescript';
import {resolveBirthTime,type CivilZone} from './birth-time.ts';
import {estimateDecades} from './decades-estimate.ts';
import KoreanLunarCalendarModule from 'korean-lunar-calendar';
const KoreanLunarCalendar = KoreanLunarCalendarModule as unknown as new()=>{setLunarDate:(year:number,month:number,day:number,leap:boolean)=>boolean;getSolarCalendar:()=>{year:number;month:number;day:number}};
import { STEM_BY_KO, BRANCH_BY_KO, stemKo, branchKo, tenGodOf, stageOf, HIDDEN_STEMS } from './constants.ts';
export type Input={name:string,gender:'M'|'F',calendar:'solar'|'lunar',leap:boolean,year:number,month:number,day:number,hour:number|null,minute:number,offset:boolean,zone:CivilZone};
const pad=(n:number)=>String(n).padStart(2,'0');
export function parseInput(x:any):Input{
 if(!x || typeof x!=='object') throw Error('입력값을 확인해 주세요.');
 let name=String(x.name??'').trim(); if(!name || name.length>25 || /[\x00-\x1f]/.test(name)) throw Error('이름을 1~25자로 입력해 주세요.');
 if(!['M','F'].includes(x.gender)||!['solar','lunar'].includes(x.calendar)) throw Error('성별과 달력 종류를 확인해 주세요.');
 const num=(v:any,lo:number,hi:number,label:string)=>{if(typeof v!=='number'&&(typeof v!=='string'||!/^\d+$/.test(v.trim())))throw Error(label+'을 확인해 주세요.');let n=Number(v);if(!Number.isInteger(n)||n<lo||n>hi)throw Error(label+'을 확인해 주세요.');return n};
 if(!['Asia/Seoul','Asia/Tokyo'].includes(x.zone))throw Error('출생 국가와 지역의 시간대를 선택해 주세요. 예전 저장 항목은 다시 입력해야 합니다.');
 let year=num(x.year,1920,2098,'출생 연도'), month=num(x.month,1,12,'월'), day=num(x.day,1,31,'일');
 let hour=x.hour===''||x.hour===null?null:num(x.hour,0,23,'시');
 if(hour!==null&&(x.minute===null||x.minute===undefined||String(x.minute).trim()===''))throw Error('태어난 분을 입력해 주세요. 정확한 시간을 모르면 시간 모름을 선택해 주세요.');
 const minute=hour===null?0:num(x.minute,0,59,'분');
 let leap=x.leap===true,offset=x.offset===true;
 if(offset&&x.zone!=='Asia/Seoul')throw Error('이전 서울 고정 보정은 대한민국 출생에서만 허용합니다.');
 if(x.calendar==='solar') {let dt=new Date(Date.UTC(year,month-1,day));if(dt.getUTCFullYear()!==year||dt.getUTCMonth()!==month-1||dt.getUTCDate()!==day)throw Error('존재하지 않는 양력 날짜입니다.');if(leap)throw Error('양력에는 윤달을 적용할 수 없습니다.');}
 else {if(year>2050)throw Error('한국 음력 변환은 2050년까지 지원합니다.');const kr=new KoreanLunarCalendar();if(!kr.setLunarDate(year,month,day,leap))throw Error('존재하지 않거나 지원 범위를 벗어난 한국 음력 날짜 또는 윤달입니다.');}
 return {name,gender:x.gender,calendar:x.calendar,leap,year,month,day,hour,minute,offset,zone:x.zone};
}
export function compute(x:Input, nowYear:number, nowMonth=12){
 if(!Number.isInteger(nowYear)||nowYear<1900||nowYear>2092)throw Error("기준 연도를 확인해 주세요.");
 if(!Number.isInteger(nowMonth)||nowMonth<1||nowMonth>12)throw Error("기준 월을 확인해 주세요.");
 let Y=x.year,M=x.month,D=x.day;
 if(x.calendar==='lunar'){const kr=new KoreanLunarCalendar();if(!kr.setLunarDate(x.year,x.month,x.day,x.leap))throw Error('존재하지 않거나 지원 범위를 벗어난 한국 음력 날짜입니다.');const date=kr.getSolarCalendar();Y=date.year;M=date.month;D=date.day;}
 if(Y>2098||Y<1920)throw Error('변환된 양력 날짜가 지원 범위를 벗어났습니다.');
 // 실제 출생 순간과 시주용 시계는 별도로 다룬다. 태양시가 아닌 현지 표준시 기준 관법.
 if(x.hour===null){
  // 자정의 서머타임은 표준시 전날로 이동할 수 있어 생일의 일주가 불확정이다.
  for(const min of [0,30]){let t;try{t=resolveBirthTime(Y,M,D,0,min,x.zone)}catch{throw Error('출생 시간 미상이며 시간대 변경 경계가 있어 일주를 확인할 수 없습니다.');}if(new Date(t.standardWall).getUTCDate()!==D)throw Error('출생 시간 미상이며 서머타임 때문에 날짜가 달라질 수 있어 일주를 확인할 수 없습니다.');}
 }
 const birth=x.hour===null?null:resolveBirthTime(Y,M,D,x.hour,x.minute,x.zone);
 const base=new Date((birth?.standardWall??Date.UTC(Y,M-1,D,12))-(x.offset&&x.hour!==null?32*60000:0));
 const sol=Solar.fromYmdHms(base.getUTCFullYear(),base.getUTCMonth()+1,base.getUTCDate(),base.getUTCHours(),base.getUTCMinutes(),0);
 const dayEc=sol.getLunar().getEightChar();
 // 라이브러리 절기는 중국 표준시(+08:00) 기준. 출생 순간을 같은 기준시로 변환한다.
 // 생시 미상은 정오 임시 입력, 절기 근처 1일은 아래에서 차단한다.
 const eventDate=new Date(birth?birth.instant+8*3600000:Date.UTC(Y,M-1,D,12));
 const eventSol=Solar.fromYmdHms(eventDate.getUTCFullYear(),eventDate.getUTCMonth()+1,eventDate.getUTCDate(),eventDate.getUTCHours(),eventDate.getUTCMinutes(),0);
 let lunar=eventSol.getLunar();
 // Any local boundary-day case is deliberately blocked until independently verified for Korean historical time zones.
 let terms=Object.values(lunar.getJieQiTable()) as any[];
 let day0=Date.UTC(Y,M-1,D);
 if(terms.some(t=>Math.abs(Date.UTC(t.getYear(),t.getMonth()-1,t.getDay())-day0)<=86400000)) throw Error('절기 전후 1일 출생은 경계 시각 검증이 필요해 현재 발행을 중단합니다.');
 const ec=lunar.getEightChar();
 const pairs=[['year','연주',ec.getYear()],['month','월주',ec.getMonth()],['day','일주',dayEc.getDay()]];
 if(x.hour!==null)pairs.push(['hour','시주',dayEc.getTime()]);
 const dayStem=stemKo(dayEc.getDayGan());
 const pillars=pairs.map(([key,label,han])=>{const s=stemKo(han[0]),b=branchKo(han[1]);return {key,label,han,s,b,stem:STEM_BY_KO[s],branch:BRANCH_BY_KO[b],god:key==='day'?'일간':tenGodOf(dayStem,s),branchGod:tenGodOf(dayStem,HIDDEN_STEMS[b][HIDDEN_STEMS[b].length-1]),stage:stageOf(dayStem,b)}});
 const dist:{[key:string]:number}={목:0,화:0,토:0,금:0,수:0};for(const p of pillars){dist[p.stem.element]++;dist[p.branch.element]++;}
 const months=[];for(let index=0;index<24;index++){
  const monthIndex=nowYear*12+(nowMonth-1)+1+index,y=Math.floor(monthIndex/12),m=monthIndex%12+1;
  const ee=Solar.fromYmd(y,m,15).getLunar().getEightChar(),han=ee.getMonth(),s=stemKo(han[0]),b=branchKo(han[1]);
  months.push({index,y,m,han,s,b,god:tenGodOf(dayStem,s),branchGod:tenGodOf(dayStem,HIDDEN_STEMS[b][HIDDEN_STEMS[b].length-1]),yearHan:ee.getYear(),yearGod:tenGodOf(dayStem,stemKo(ee.getYearGan())),stage:stageOf(dayStem,b)});
 }
 const years=Array.from({length:6},(_,i)=>{const y=nowYear+1+i; const e=Solar.fromYmd(y,4,15).getLunar().getEightChar(); const han=e.getYear();return {y,han,god:tenGodOf(dayStem,stemKo(han[0]))};});
 const yun=x.hour===null?null:ec.getYun(x.gender==='M'?1:0,2);
 const decades=yun?yun.getDaYun().filter((d:any)=>d.getGanZhi()).slice(0,9).map((d:any)=>{let han=d.getGanZhi(),s=stemKo(han[0]),b=branchKo(han[1]);return {han,s,b,god:tenGodOf(dayStem,s),branchGod:tenGodOf(dayStem,HIDDEN_STEMS[b][HIDDEN_STEMS[b].length-1]),stage:stageOf(dayStem,b)}}):[];
 // 3일=1년·360일/30일 환산의 예시 관법. 실제 일/월/년과 다르며 ±4분은 검증된 오차한계가 아니다.
 let decadeEstimate:null|ReturnType<typeof estimateDecades>=null;
 let referenceJeol:null|{name:string,utc:string}=null;
 if(yun&&birth){const forward=yun.isForward(),jie=forward?lunar.getNextJie():lunar.getPrevJie(),t=jie.getSolar();
  const jeol=Date.UTC(t.getYear(),t.getMonth()-1,t.getDay(),t.getHour()-8,t.getMinute(),t.getSecond());
  const names:Record<string,string>={'小寒':'소한','立春':'입춘','惊蛰':'경칩','清明':'청명','立夏':'입하','芒种':'망종','小暑':'소서','立秋':'입추','白露':'백로','寒露':'한로','立冬':'입동','大雪':'대설'};
  const officialYear=new Date(jeol+9*3600000).getUTCFullYear();
  if(officialYear>=1920&&officialYear<=2100){referenceJeol={name:names[jie.getName()]??'절입',utc:new Date(jeol).toISOString()};
   decadeEstimate=estimateDecades(birth.instant,jeol,forward,{year:Y,month:M,day:D},decades.length);}
 }

 return {input:x,birthTime:birth,decadeEstimate,referenceJeol,solarOriginal:`${Y}-${pad(M)}-${pad(D)}`,adjusted:`${base.getUTCFullYear()}-${pad(base.getUTCMonth()+1)}-${pad(base.getUTCDate())} ${pad(base.getUTCHours())}:${pad(base.getUTCMinutes())}`,dayStem,pillars,dist,months,years,decades,nowYear,nowMonth};
}
export type Bundle=ReturnType<typeof compute>;
