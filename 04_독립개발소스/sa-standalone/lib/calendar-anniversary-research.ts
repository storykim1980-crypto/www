/** 예시 관법을 위한 달력 연산. 개발 미리보기의 참고 추정에 쓰며 확정 전환일이 아니다. */
export type CivilDate={year:number;month:number;day:number};
function valid(d:CivilDate){return Number.isInteger(d.year)&&Number.isInteger(d.month)&&Number.isInteger(d.day)&&d.year>=1920&&d.year<=2200&&d.month>=1&&d.month<=12&&d.day>=1&&d.day<=new Date(Date.UTC(d.year,d.month,0)).getUTCDate();}
/** YYYY/MM/DD에 연·월을 합쳐 더하고 말일을 넘으면 말일에 맞춘 다음 일을 더한다.
 * 예시 정책: 윤년 2월29일 + 1년 = 2월28일. 실제 명리 관법에 대한 정답 주장이 아님.
 * UTC Date는 달력 날짜를 다루기 위한 내부 계산일 뿐, 절대 출생/전환시각이 아니다. */
export function exampleCalendarAdd(birth:CivilDate,years:number,months:number,days:number):CivilDate{
 if(!valid(birth)||![years,months,days].every(n=>Number.isInteger(n)&&n>=0)||months>11||days>29)throw Error('달력 날짜 또는 환산 기간 오류');
 const monthIndex=birth.year*12+(birth.month-1)+years*12+months,y=Math.floor(monthIndex/12),m=monthIndex%12+1;
 if(y>2200)throw Error('계산 지원 범위 초과');
 const day=Math.min(birth.day,new Date(Date.UTC(y,m,0)).getUTCDate());
 const d=new Date(Date.UTC(y,m-1,day+days));if(d.getUTCFullYear()>2200)throw Error('계산 지원 범위 초과');
 return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()};
}
/** 첫 가상 기준일에서 각 대운을 독립적으로 10년 간격으로 계산하여 말일 드리프트 방지. */
export function exampleCycleDates(first:CivilDate,count:number):CivilDate[]{
 if(!valid(first)||!Number.isInteger(count)||count<1||count>20)throw Error('시작일 또는 회차 오류');
 return Array.from({length:count},(_,i)=>exampleCalendarAdd(first,i*10,0,0));
}
