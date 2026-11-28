import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';

import {form} from './src/form.ts';

const server=createServer((req,res)=>{
 res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; img-src data:; script-src 'self' 'unsafe-inline'; connect-src 'none'; form-action 'none'; base-uri 'none'");
 if(req.method==='GET' && req.url==='/'){res.end(form);return;}
 if(req.method==='GET' && req.url==='/licenses'){res.setHeader('Content-Type','text/plain; charset=utf-8');res.end(readFileSync(new URL('./public/third-party-licenses.txt',import.meta.url)));return;}
 if(req.method==='GET' && req.url==='/report.js'){res.setHeader('Content-Type','application/javascript; charset=utf-8');res.end(readFileSync(new URL('./public/report.js',import.meta.url)));return;}
 if(req.method==='POST'){req.resume();res.statusCode=405;res.end('이 미리보기는 입력을 서버로 받지 않습니다.');return;}
 res.statusCode=404;res.end('페이지를 찾을 수 없습니다.');
});
server.listen(Number(process.env.PORT??3000),'0.0.0.0',()=>console.log('사주책 미리보기 시작'));
