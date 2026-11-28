/** 시간대 후보 판별은 개발 미리보기에 연결되어 있다. researchInterval은 별도 연구용이다. */
export type CivilZone='Asia/Seoul'|'Asia/Tokyo';
type Wall={year:number;month:number;day:number;hour:number;minute:number};
const MINUTE=60000, UNIT=12*MINUTE;
const formatters=new Map<CivilZone,Intl.DateTimeFormat>();
/** IANA/ICU 규칙에 의한 후보. 겹친 시각은 2개, 없는 시각은 0개이며 자동 선택하지 않는다. */
export function resolveCivilCandidates(w:Wall,zone:CivilZone):number[]{
 if(!['Asia/Seoul','Asia/Tokyo'].includes(zone))throw Error('지원하지 않는 시간대');
 const {year,month,day,hour,minute}=w;
 if(![year,month,day,hour,minute].every(Number.isInteger)||year<1920||year>2100||month<1||month>12||hour<0||hour>23||minute<0||minute>59)throw Error('유효한 현지 출생시각이 필요합니다.');
 const target=Date.UTC(year,month-1,day,hour,minute);const dt=new Date(target);
 if(dt.getUTCFullYear()!==year||dt.getUTCMonth()+1!==month||dt.getUTCDate()!==day)throw Error('존재하지 않는 날짜');
 let fmt=formatters.get(zone);if(!fmt){fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,calendar:'gregory',numberingSystem:'latn',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});formatters.set(zone,fmt);}const formatter=fmt;
 function parts(t:number){const obj:Record<string,number>={};for(const p of formatter.formatToParts(t))if(p.type!=='literal')obj[p.type]=Number(p.value);return obj;}
 const offsets=new Set<number>();
 // 해당 지원 지역·시대에 대해 전환 양쪽 오프셋을 수집. 외부 tzdb/런타임 차이는 별도 검증 필요.
 for(let h=-72;h<=72;h+=6){const t=target+h*3600000,p=parts(t);offsets.add(Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-t);}
 return [...offsets].map(o=>target-o).filter(t=>{const p=parts(t);return p.year===year&&p.month===month&&p.day===day&&p.hour===hour&&p.minute===minute&&p.second===0}).sort((a,b)=>a-b);
}
/** 3일=1년, 1년=360일의 산술 연구. 정확한 달력 전환일이나 대운수는 아님.
 * 절입의 분 반올림 불확실성(기본 ±30초)이 0 또는 반올림 경계에 걸치면 결과 보류. */
export function researchInterval(birthUTC:number,termUTC:number,forward:boolean,uncertaintyMs=30000){
 if(!Number.isSafeInteger(birthUTC)||!Number.isSafeInteger(termUTC)||!Number.isSafeInteger(uncertaintyMs)||uncertaintyMs<0)throw Error('절입·출생 순간을 확인해 주세요.');
 const delta=(termUTC-birthUTC)*(forward?1:-1);
 if(delta<=uncertaintyMs) return {status:'uncertain' as const,reason:'절입 순서 경계'};
 const phase=delta%UNIT;
 if(Math.abs(phase-UNIT/2)<=uncertaintyMs)return {status:'uncertain' as const,reason:'환산 반올림 경계'};
 const days=Math.floor((delta+UNIT/2)/UNIT);return {status:'ok' as const,days,years:Math.floor(days/360),months:Math.floor(days%360/30),day:days%30};
}
