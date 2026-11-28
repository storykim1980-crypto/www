/** 입력과 보고서 생성은 이 브라우저에서만 처리한다. */
import {parseInput,compute} from '../lib/engine.ts';
import {render} from '../lib/report.ts';
import {readEntries,storeEntry,deleteEntry,type Entry,type RawInput} from './local-vault.ts';
const $=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T|null;
const form=$<HTMLFormElement>('birth-form'),button=$<HTMLButtonElement>('generate'),message=$<HTMLDivElement>('error-message'),list=$<HTMLDivElement>('vault-list');
function showError(error:unknown){if(message){message.textContent=error instanceof Error?error.message:'입력을 확인해 주세요.';message.focus()}}
function openReport(raw:RawInput,year:number,month:number,save=false){
 const input=parseInput(raw),a=compute(input,year,month);
 const now=Date.now(),parts=new Intl.DateTimeFormat('en-CA',{timeZone:input.zone,year:'numeric',month:'2-digit',day:'2-digit',calendar:'gregory'}).formatToParts(now);
 const field=(name:string)=>parts.find(x=>x.type===name)?.value??'';
 const today=`${field('year')}-${field('month')}-${field('day')}`;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(today))throw Error('오늘 날짜를 확인할 수 없습니다.');
 if(a.solarOriginal>today||(a.birthTime&&a.birthTime.instant>now))throw Error('태어난 날짜와 시간은 현재보다 미래일 수 없습니다.');
 const html=render(a);
 if(save){const random=new Uint8Array(16);window.crypto.getRandomValues(random);const id=Array.from(random,x=>x.toString(16).padStart(2,'0')).join('');const entry:Entry={id,raw,nowYear:year,nowMonth:month,createdAt:new Date().toISOString(),format:1};storeEntry(window.localStorage,entry);}
 document.open();document.write(html);document.close();window.scrollTo(0,0);
}
function refreshVault(){
 if(!list)return;list.replaceChildren();let saved:Entry[];try{saved=readEntries(window.localStorage)}catch(err){const p=document.createElement('p');p.textContent=err instanceof Error?err.message:'보관함을 사용할 수 없습니다.';list.append(p);return;}
 if(!saved.length){const p=document.createElement('p');p.textContent='이 기기에 저장된 보고서가 없습니다.';list.append(p);return;}
 for(const item of saved){const row=document.createElement('div');row.className='saved-row';const title=document.createElement('div');title.className='saved-title';title.textContent=`${item.raw.name}님 · ${item.raw.year}.${item.raw.month}.${item.raw.day} · ${item.nowYear}년 ${item.nowMonth}월 기준`;
 const open=document.createElement('button');open.type='button';open.className='saved-button';open.textContent='다시 열기';open.addEventListener('click',()=>{try{openReport(item.raw,item.nowYear,item.nowMonth)}catch(err){showError(err)}});
 const del=document.createElement('button');del.type='button';del.className='saved-button delete';del.textContent='삭제';del.addEventListener('click',()=>{if(!window.confirm('이 기기에 저장된 이 보고서를 삭제할까요?'))return;try{deleteEntry(window.localStorage,item.id);refreshVault()}catch(err){showError(err)}});
 row.append(title,open,del);list.append(row);}
}
if(form&&button&&message){
 const hour=form.elements.namedItem('hour') as HTMLSelectElement, minute=form.elements.namedItem('minute') as HTMLInputElement;
 const syncTime=()=>{const known=hour.value!=='';minute.disabled=!known;minute.required=known;};
 hour.addEventListener('change',syncTime);syncTime();
 refreshVault();button.disabled=false;
 button.addEventListener('click',()=>{
  message.textContent='';if(!form.reportValidity())return;
  try{const f=new FormData(form),raw:RawInput={name:f.get('name'),gender:f.get('gender'),calendar:f.get('calendar'),year:f.get('year'),month:f.get('month'),day:f.get('day'),hour:f.get('hour'),minute:f.get('minute'),leap:f.get('leap')==='1',offset:false,zone:f.get('zone')};
   const parts=new Intl.DateTimeFormat('en',{year:'numeric',month:'numeric',timeZone:'Asia/Seoul'}).formatToParts(new Date());const year=Number(parts.find(p=>p.type==='year')?.value),month=Number(parts.find(p=>p.type==='month')?.value);
   if(year>2092)throw Error('운세 계산 연도 범위를 벗어났습니다.');openReport(raw,year,month,f.get('keep')==='1');
  }catch(err){showError(err)}
 });
}
