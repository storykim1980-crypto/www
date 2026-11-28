/** 대조 출처는 공공 데이터의 제3자 재배포본으로 KASI 원본 API 직접 조회가 아님. */
import {readFileSync} from 'node:fs';
import KoreanLunarCalendarModule from 'korean-lunar-calendar';
const K = KoreanLunarCalendarModule as unknown as new()=>{setLunarDate:(y:number,m:number,d:number,b:boolean)=>boolean;setSolarDate:(y:number,m:number,d:number)=>boolean;getLunarCalendar:()=>{year:number;month:number;day:number;intercalation?:boolean};getSolarCalendar:()=>{year:number;month:number;day:number}};
type Row=[string,number,number,number,boolean];
const rows:Row[]=JSON.parse(readFileSync(new URL('./kasi-mirror-1998-2050.json',import.meta.url),'utf8'));
let forward=0,reverse=0,errors=0;for(const [date,y,m,d,leap] of rows){const [sy,sm,sd]=date.split('-').map(Number);let c=new K();if(!c.setSolarDate(sy,sm,sd)){errors++;continue}const v=c.getLunarCalendar();if(v.year!==y||v.month!==m||v.day!==d||!!v.intercalation!==leap)forward++;c=new K();if(!c.setLunarDate(y,m,d,leap)){errors++;continue}const z=c.getSolarCalendar();if(z.year!==sy||z.month!==sm||z.day!==sd)reverse++;}
console.log(JSON.stringify({records:rows.length,forward,reverse,errors,notice:'제3자 공개 자료와 대조: KASI API 직접 검증이나 사주·대운 전체 검증은 아님'}));if(forward||reverse||errors||rows.length!==19358)process.exitCode=1;
