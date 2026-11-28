/** Development-only, opt-in, origin-scoped browser storage. Not a purchase authorization. */
export const VAULT_KEY='unsemill-premium-preview-local-v1';
export type RawInput={name:FormDataEntryValue|null;gender:FormDataEntryValue|null;calendar:FormDataEntryValue|null;year:FormDataEntryValue|null;month:FormDataEntryValue|null;day:FormDataEntryValue|null;hour:FormDataEntryValue|null;minute:FormDataEntryValue|null;leap:boolean;offset:boolean;zone:FormDataEntryValue|null};
export type Entry={id:string;raw:RawInput;nowYear:number;nowMonth:number;createdAt:string;format:1};
export function readEntries(storage:Storage):Entry[]{
 const failure='기기 보관함의 데이터를 읽을 수 없습니다. 브라우저 사이트 데이터 설정에서 이 사이트의 저장 데이터를 삭제하면 복구할 수 없으니 주의해 주세요.';
 const raw=storage.getItem(VAULT_KEY);if(!raw)return [];let arr:unknown;try{arr=JSON.parse(raw)}catch{throw Error(failure)}
 if(!Array.isArray(arr)||arr.length>20||!arr.every((x:any)=>x&&x.format===1&&typeof x.id==='string'&&x.raw&&typeof x.raw==='object'&&typeof x.raw.name==='string'&&Number.isInteger(x.nowYear)&&Number.isInteger(x.nowMonth)&&x.nowMonth>=1&&x.nowMonth<=12&&typeof x.createdAt==='string'))throw Error(failure);
 return arr as Entry[];
}
export function storeEntry(storage:Storage,entry:Entry){const arr=readEntries(storage);if(arr.length>=20)throw Error('보관함은 최대 20개입니다. 먼저 기존 항목을 삭제해 주세요.');try{storage.setItem(VAULT_KEY,JSON.stringify([entry,...arr]))}catch{throw Error('기기의 보관 공간을 사용할 수 없습니다. 보관을 선택 해제하거나 브라우저 저장 공간을 확인해 주세요.')}}
export function deleteEntry(storage:Storage,id:string){const list=readEntries(storage);storage.setItem(VAULT_KEY,JSON.stringify(list.filter(x=>x.id!==id)))}
