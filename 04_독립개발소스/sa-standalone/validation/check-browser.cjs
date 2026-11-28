const {JSDOM,ResourceLoader,VirtualConsole}=require('jsdom');
const assert=require('node:assert/strict');
const KEY='unsemill-premium-preview-local-v1';
class Track extends ResourceLoader{constructor(){super();this.requests=[]}fetch(url,options){this.requests.push(url);return super.fetch(url,options)}}
async function makeDom(prior){
 const loader=new Track(),vc=new VirtualConsole(),errors=[],outbound=[];
 vc.on('jsdomError',e=>{if(!e.message.includes('window.scrollTo')&&!e.message.includes('Could not parse CSS stylesheet'))errors.push(e.message)});
 const dom=await JSDOM.fromURL(`http://127.0.0.1:${process.env.TEST_PORT||3002}/`,{resources:loader,runScripts:'dangerously',virtualConsole:vc,beforeParse(w){
  if(prior)w.localStorage.setItem(KEY,prior);w.confirm=()=>true;
  w.fetch=(...args)=>{outbound.push(args);return Promise.reject(Error('network blocked'))};
  w.XMLHttpRequest.prototype.send=function(){outbound.push(['xhr']);throw Error('network blocked')};
 }});
 await new Promise((ok,fail)=>{const timer=setTimeout(()=>fail(Error('브라우저 로딩 시간 초과')),5000);dom.window.addEventListener('load',()=>{clearTimeout(timer);ok()},{once:true})});
 return {dom,loader,errors,outbound};
}
function clean(env,before){assert.equal(env.loader.requests.length,before,'추가 리소스 요청 없음');assert.deepEqual(env.errors,[]);assert.deepEqual(env.outbound,[],'생성 중 fetch/XHR 없음')}
async function verify(input,keep=false){
 const env=await makeDom(),{dom,loader}=env,doc=dom.window.document,button=doc.getElementById('generate');assert.equal(button.disabled,false,'브라우저 번들이 실행되어야 함');const form=doc.getElementById('birth-form');
 for(const [key,val] of Object.entries({zone:'Asia/Seoul',gender:'M',calendar:'solar',...input,keep})){const elem=form.elements.namedItem(key);if(elem.type==='checkbox')elem.checked=val;else {elem.value=String(val);if(key==='hour')elem.dispatchEvent(new dom.window.Event('change',{bubbles:true}));}}const before=loader.requests.length;button.click();const html=doc.documentElement.outerHTML;
 assert.match(html,/다섯 기운을 한눈에/);assert.match(html,/나와 다른 글자의 관계/);assert.match(html,/월별 사주 풀이/);clean(env,before);
 const stored=dom.window.localStorage.getItem(KEY);if(keep){assert.ok(stored);const values=JSON.parse(stored);assert.equal(values.length,1);assert.equal(values[0].raw.name,input.name);assert.equal(values[0].raw.year,String(input.year));}else assert.equal(stored,null);
 dom.window.close();return stored;
}
(async()=>{
 await verify({name:'가상사람',year:1992,month:8,day:15,hour:11,minute:0});
 await verify({name:'가상사람',calendar:'lunar',year:2012,month:3,day:3,leap:true,hour:11,minute:0});
 const stored=await verify({name:'<img src=x>',year:1992,month:8,day:15,hour:11,minute:0},true);
 let env=await makeDom(stored),doc=env.dom.window.document,before=env.loader.requests.length;
 assert.equal(doc.querySelectorAll('.saved-row').length,1);assert.match(doc.querySelector('.saved-title').textContent,/<img src=x>/);assert.equal(doc.querySelector('.saved-title img'),null,'입력 이름은 HTML로 삽입하지 않는다');
 doc.querySelector('.saved-row button').click();assert.match(doc.documentElement.outerHTML,/다섯 기운을 한눈에/);assert.match(doc.documentElement.outerHTML,/&lt;img src=x&gt;/);clean(env,before);env.dom.window.close();
 env=await makeDom(stored);doc=env.dom.window.document;before=env.loader.requests.length;doc.querySelector('.saved-row .delete').click();assert.equal(JSON.parse(env.dom.window.localStorage.getItem(KEY)).length,0);assert.equal(doc.querySelectorAll('.saved-row').length,0);clean(env,before);env.dom.window.close();
 // 역사 서머타임에서 없거나 두 번 나타나는 시각은 보고서를 생성하지 않는다.
 for(const c of [{year:1988,month:5,day:8,hour:2,minute:30},{year:1988,month:10,day:9,hour:2,minute:30}]){env=await makeDom();doc=env.dom.window.document;const form=doc.getElementById('birth-form');for(const [k,v] of Object.entries({name:'가상인물',zone:'Asia/Seoul',gender:'M',calendar:'solar',...c})){form.elements.namedItem(k).value=String(v);if(k==='hour')form.elements.namedItem(k).dispatchEvent(new env.dom.window.Event('change',{bubbles:true}));}before=env.loader.requests.length;doc.getElementById('generate').click();assert.match(doc.getElementById('error-message').textContent,/존재하지|두 번/);assert.ok(doc.getElementById('birth-form'));clean(env,before);env.dom.window.close();}
 const old=JSON.parse(stored);delete old[0].raw.zone;env=await makeDom(JSON.stringify(old));doc=env.dom.window.document;before=env.loader.requests.length;doc.querySelector('.saved-row button').click();assert.match(doc.getElementById('error-message').textContent,/지역|시간대/);clean(env,before);env.dom.window.close();
 console.log('브라우저 모의 테스트: 양력·한국 윤달·옵트인 보관·재열람·삭제·이름 이스케이프·추가 요청 없음 PASS');
})().catch(e=>{console.error(e);process.exit(1)});
