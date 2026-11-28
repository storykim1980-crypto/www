/** 판매 이전의 독립 모의 실험. 실결제·인증·실거래에 절대 사용 금지. */
import {createServer,type IncomingMessage,type ServerResponse} from 'node:http';
import {readFileSync} from 'node:fs';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {form} from '../src/form.ts';
if(process.env.SAJU_LAB_ONLY!=='I_UNDERSTAND_NO_REAL_PAYMENT')throw Error('모의 전용입니다. SAJU_LAB_ONLY 설정 없이는 시작할 수 없습니다.');
const sessions=new Map<string,{csrf:string,paid:boolean,created:number,amount:number|null}>();
const id=()=>randomBytes(32).toString('hex');
const lifetime=60*60*1000,maxSessions=1000;
const js=readFileSync(new URL('../public/report.js',import.meta.url));
const licenses=readFileSync(new URL('../public/third-party-licenses.txt',import.meta.url));
const port=Number(process.env.PORT??3003);
function security(r:ServerResponse){r.setHeader('Cache-Control','no-store');r.setHeader('X-Content-Type-Options','nosniff');r.setHeader('Referrer-Policy','no-referrer');r.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'self' 'unsafe-inline'; connect-src 'none'; form-action 'self'; base-uri 'none'");}
function send(r:ServerResponse,code:number,body:string|Buffer,type='text/html; charset=utf-8'){r.writeHead(code,{'Content-Type':type});r.end(body)}
function getSession(req:IncomingMessage){const cookie=req.headers.cookie||'';let match=cookie.match(/(?:^|;\s*)lab_sid=([a-f0-9]{64})(?=;|$)/);if(!match)return null;let s=sessions.get(match[1]);if(!s||Date.now()-s.created>lifetime){sessions.delete(match[1]);return null}return s}
function createSession(req:IncomingMessage,res:ServerResponse){let s=getSession(req);if(s)return s;const now=Date.now();for(const [k,x] of sessions)if(now-x.created>lifetime)sessions.delete(k);if(sessions.size>=maxSessions)return null;let key=id();s={csrf:id(),paid:false,created:now,amount:null};sessions.set(key,s);res.setHeader('Set-Cookie',`lab_sid=${key}; HttpOnly; SameSite=Strict; Secure; Path=/; Max-Age=3600`);return s}
function constantEqual(a:string,b:string){let x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
const landing=(token:string,paid:boolean,amount:number|null)=>`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>후원·사주책 발급 모의 실험</title><style>body{font:16px/1.7 system-ui,sans-serif;background:#f6f1e8;color:#26362c;padding:20px}main{max-width:660px;margin:3rem auto;padding:30px;background:white;border:1px solid #d9cbb9;border-radius:12px}.warning{padding:15px;background:#fff0de;border-left:4px solid #a94028}button,a.button{display:inline-block;background:#963d29;color:#fff;padding:12px 20px;border:0;border-radius:5px;font-size:16px;text-decoration:none}code{background:#eee}</style></head><body><main><p>운세방앗간 · 별도 개발 실험</p><h1>후원 후 사주책 발급 모의 실험</h1><div class="warning"><strong>가상의 후원 결제 실험입니다. 실제 돈이 오가지 않습니다.</strong> 판매·고객·실제 출생정보 사용 금지. 결제사 연동과 본인 확인·환불·복구 기능은 없습니다.</div><p>이 실험은 모의 후원을 완료한 사람에게만 사주책을 제공합니다. 모의 금액은 한국 원화(KRW)로 직접 입력할 수 있습니다. 실제 최소 금액과 결제 수단은 결제사 확인 후 정합니다. 보고서 프로그램을 받아 <strong>이 브라우저에서만</strong> 사주를 계산합니다. 이름과 생년월일시는 서버로 전송하지 않습니다. 가상의 정보만 입력하세요.</p><p>사주책 제공이 후원 완료에 연결됩니다. 실제 운영 전 이 거래 구조를 결제사에 그대로 알리고 허용 여부를 확인해야 합니다.</p><p>실험 권한은 이 브라우저에서 최대 1시간이고 서버를 재시작하면 사라집니다. 받은 프로그램과 PDF는 복사될 수 있어 유료 콘텐츠의 완전한 복제 방지는 불가능합니다.</p>${paid?`<p>모의 후원이 확인되었습니다. 입력한 가상 금액: ${amount?.toLocaleString("ko-KR")}원 (KRW). 실제 결제는 이루어지지 않았습니다.</p><a class="button" href="/book">가상 사주책 만들기</a>`:`<form method="post" action="/demo/approve"><input type="hidden" name="csrf" value="${token}"><label for="amount">가상 후원 금액 (원, KRW)</label><br><input id="amount" name="amount" type="number" min="1" max="999999999" step="1" required placeholder="숫자 입력"><p>시험용으로 1원 이상의 정수를 입력합니다. 실제 최소 금액은 결제사가 정한 기준을 확인한 뒤 적용합니다.</p><button type="submit">모의 후원 완료하기 (실제 결제 없음)</button></form>`}<p><a href="/licenses">제3자 라이선스 고지</a></p></main></body></html>`;
const server=createServer((req,res)=>{security(res);const url=req.url||'';
 if(req.method==='GET'&&url==='/'){const s=createSession(req,res);if(!s){send(res,503,'실험 세션이 가득 찼습니다. 잠시 후 다시 시도해 주세요.');return}send(res,200,landing(s.csrf,s.paid,s.amount));return}
 if(req.method==='GET'&&url==='/licenses'){send(res,200,licenses,'text/plain; charset=utf-8');return}
 if(req.method==='GET'&&(url==='/book'||url==='/report.js')){const s=getSession(req);if(!s?.paid){send(res,403,'모의 후원 완료가 필요합니다.');return}if(url==='/report.js')send(res,200,js,'application/javascript; charset=utf-8');else send(res,200,form.replace('독립형 개발 미리보기','후원 모의 실험 · 실결제 아님'));return}
 if(req.method==='POST'&&url==='/demo/approve'){
  const s=getSession(req);if(!s||!String(req.headers['content-type']||'').toLowerCase().startsWith('application/x-www-form-urlencoded')){req.resume();send(res,403,'허용되지 않은 요청입니다.');return}
  let buf='',tooLarge=false;req.setEncoding('utf8');req.on('data',chunk=>{if(buf.length+chunk.length>2048)tooLarge=true;else buf+=chunk});req.on('end',()=>{if(tooLarge){send(res,413,'요청이 너무 큽니다.');return}const params=new URLSearchParams(buf),tokens=params.getAll('csrf'),amounts=params.getAll('amount');if(tokens.length!==1||amounts.length!==1||[...params.keys()].some(x=>x!=='csrf'&&x!=='amount')||!constantEqual(tokens[0],s.csrf)){send(res,403,'허용되지 않은 요청입니다.');return}if(!/^[1-9][0-9]{0,8}$/.test(amounts[0])){send(res,400,'가상 금액은 1 이상 999999999 이하의 정수여야 합니다.');return}s.amount=Number(amounts[0]);s.paid=true;res.writeHead(303,{'Location':'/'});res.end()});return;
 }
 req.resume();send(res,404,'페이지를 찾을 수 없습니다.');
});
server.listen(port,'0.0.0.0',()=>console.log('모의 후원 실험 시작 — 실결제 불가'));
