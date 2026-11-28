/** 출생 현지 시각 확인. IANA/ICU 시간대는 런타임 제공, 전문가 감수 전 개발용. */
import {resolveCivilCandidates,type CivilZone} from './decades-research.ts';
export type {CivilZone};
export function resolveBirthTime(year:number,month:number,day:number,hour:number,minute:number,zone:CivilZone){
 const candidates=resolveCivilCandidates({year,month,day,hour,minute},zone);
 if(candidates.length===0)throw Error('해당 출생 시각은 시간대 변경으로 존재하지 않습니다. 출생 기록을 다시 확인해 주세요.');
 if(candidates.length>1)throw Error('해당 출생 시각은 서머타임 변경으로 두 번 나타납니다. 어느 쪽인지 확인할 수 없어 발급을 중단합니다.');
 const instant=candidates[0], wall=Date.UTC(year,month-1,day,hour,minute);
 const actualOffset=(wall-instant)/60000;
 // 기준시 영구변경 당일/전후 1일은 별도 확인. DST 단계는 IANA 후보에서 판별.
 if(zone==='Asia/Seoul'&&[Date.UTC(1954,2,21),Date.UTC(1961,7,10)].some(t=>Math.abs(Date.UTC(year,month-1,day)-t)<=86400000))throw Error('한국 표준시 변경 전후 날짜는 기록 확인이 필요해 발급을 중단합니다.');
 // Asia/Seoul의 1954-03-21~1961-08-09 지역 기준시 8:30, 그 외 9:00. Tokyo 9:00.
 const standardOffset=zone==='Asia/Seoul'&&wall>=Date.UTC(1954,2,23)&&wall<Date.UTC(1961,7,9)?510:540;
 const dstOffset=actualOffset-standardOffset;
 if(![0,60].includes(dstOffset))throw Error('이 출생 시각의 과거 시간대는 추가 확인이 필요합니다.');
 const standardWall=instant+standardOffset*60000;
 return {instant,actualOffset,standardOffset,dstOffset,standardWall};
}
