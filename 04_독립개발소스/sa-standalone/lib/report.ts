import type {Bundle} from './engine.ts';
import {STEM_BY_KO, BRANCH_BY_KO, HIDDEN_STEMS, CHEONEUL, MUNCHANG, SAMHAP_GROUP, STEM_COMBOS, BRANCH_COMBOS, CLASHES, tenGodOf} from './constants.ts';
import {gods} from './words.ts';
import {calendarScenes,deepTopics,longCycle,decadePrompts,annualPrompts,monthlyQuestions} from './deep-content.ts';
import {dayNotes,groups,godGroup,elementWords} from './personal-content.ts';
import {originalDesign} from './original-design.ts';
import {elementGraphic,relationshipGraphic} from './graphics.ts';
import {lenses,stages} from './editorial.ts';
import {integratedSections,monthConnection} from './integrated-content.ts';
import {chartGuide,insightGuide,yearGuide,guideCss} from './visual-guide.ts';
import {glossaryGuide,explainHanja,easyCss,shortStages} from './easy-reading.ts';
const e=(s:unknown)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const j=(word:string,final:string,plain:string)=>{const c=word.charCodeAt(word.length-1);return c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28!==0?final:plain};
const color:Record<string,string>={목:'wood',화:'fire',토:'earth',금:'metal',수:'water'};
const stemColor=(x:string)=>color[STEM_BY_KO[x].element];
const branchColor=(x:string)=>color[BRANCH_BY_KO[x].element];
const g=(x:string)=>gods[x];
const block=(h:string,ps:string[],sub?:string)=>`<div class="block"><h2>${e(h)}</h2>${sub?`<div class="smalltitle">${e(sub)}</div>`:''}${ps.map(x=>`<p>${e(x)}</p>`).join('')}</div>`;
const note=(s:string)=>`<div class="part-note">${e(s)}</div>`;
const general=(name:string)=>deepTopics.find(t=>t.chapter===name)!.paragraphs;
const tc=(txt:string,cls='')=>`<td${cls?` class="${cls}"`:''}>${e(txt)}</td>`;
const glyph=(label:string,value:string,sub:string,cls:string)=>`<div class="glyph"><small>${e(label)}</small><span class="glyphbox elem-${cls}">${e(value)}</span><b>${e(sub)}</b></div>`;

export function render(a:Bundle,_image?:unknown){
 const {input:x,pillars,dayStem}=a, name=x.name, day=pillars.find(p=>p.key==='day')!, month=pillars.find(p=>p.key==='month')!;
 const cal=x.calendar==='solar'?'양력':`음력${x.leap?' 윤달':''}`,time=x.hour===null?'시간 모름':`${String(x.hour).padStart(2,'0')}:${String(x.minute).padStart(2,'0')}`;
 const zoneName=x.zone==='Asia/Seoul'?'대한민국 · 서울 시간대':'일본 · 도쿄 시간대';
 const fmtOffset=(v:number)=>`UTC+${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`;
 const profile=`<div class="profile"><span class="profile-seal">운<br>세</span><div><b>운세방앗간 · ${e(name)}님</b><br><span>${e(cal)} ${x.year}.${x.month}.${x.day} ${e(time)} · ${x.gender==='M'?'남성':'여성'} · ${e(dayStem)} 일간</span></div></div>`;
 const entries=pillars.flatMap(p=>[...(p.key==='day'?[]:[{label:p.label+' 천간',god:p.god}]),{label:p.label+' 지지 대표 글자',god:p.branchGod}]);
 const positions=(tags:string[])=>entries.filter(z=>tags.includes(z.god));
 const describePositions=(tags:string[])=>{const found=positions(tags);return found.length?found.map(z=>`${z.label} ${z.god}`).join(', '):'현재 표시한 천간과 지지 대표 글자에는 없음'};
 const ss=(name:string,group:string,ps:string[])=>block(name,ps,group);
 const combination=(left:string,right:string,context:string)=>{
  const l=lenses[left],r=lenses[right];
  if(left===right)return [`${context} 모두 ${left}입니다. 같은 십성이 두 위치에 보인다는 사실을 근거로 ‘${l.need}’이라는 한 가지 질문을 두 장면에 적용해 봅니다. 이는 그 성향의 강도나 실제 성격을 측정한 결과는 아닙니다.`, `점검할 균형: ${l.overuse}. ${l.practice}. 실제로 자신에게 맞지 않는다면 이 질문은 건너뛰어도 됩니다.`];
  return [`${context} 각각 ${left}${j(left,'과','와')} ${right}입니다. 앞의 글자는 ‘${l.need}’, 뒤의 글자는 ‘${r.need}’을 살펴보는 질문으로 읽습니다. 두 질문이 동시에 필요할 수 있지만 어느 쪽이 더 강하다고 판정하지는 않습니다.`, `앞의 관점에서 놓치기 쉬운 점은 다음과 같습니다. ${l.overuse}. 뒤의 관점에서는 다음을 살핍니다. ${r.overuse}. 실제로 해당되는지 경험을 먼저 확인하세요.`, `작게 적용한다면: ${l.practice}. 이어서 ${r.practice}. 두 가지가 모두 맞지 않으면 상황에 맞는 다른 방법을 골라도 됩니다.`];
 };
 const introLink=(kind:string,field:'work'|'money'|'relation'|'growth',other:string)=>{
  const group=godGroup[month.god], cg=groups[group];
  return [`${name}님의 월간은 ${month.s}(${month.stem.han})이며 일간 ${dayStem}에 대해 ${month.god}에 해당합니다. ${g(month.god).meaning} ${month.god}${j(month.god,'은','는')} ${group}에 속하므로 ${kind}을 살필 때 다음과 같은 질문을 선택할 수 있습니다.`,cg[field],other];
 };
 const weak=[...Object.entries(a.dist)].sort((u,v)=>u[1]-v[1]);let low=weak.filter(q=>q[1]===weak[0][1]),high=weak.filter(q=>q[1]===weak[weak.length-1][1]);
 const d=(xs:typeof weak)=>xs.map(([k,n])=>`${k} ${n}글자`).join(' · ');
 const pairMatches:{kind:string;name:string;where:string}[]=[];
 for(let i=0;i<pillars.length;i++)for(let k=i+1;k<pillars.length;k++){
  const p=pillars[i],q=pillars[k],where=`${p.label}와 ${q.label}`;
  for(const c of STEM_COMBOS)if(p.s!==q.s&&c.pair.includes(p.s)&&c.pair.includes(q.s))pairMatches.push({kind:'천간합',name:c.name,where});
  for(const c of BRANCH_COMBOS)if(p.b!==q.b&&c.pair.includes(p.b)&&c.pair.includes(q.b))pairMatches.push({kind:'지지 육합',name:c.name,where});
  for(const c of CLASHES)if(p.b!==q.b&&c.includes(p.b)&&c.includes(q.b))pairMatches.push({kind:'지지 충',name:`${c[0]}${c[1]}충`,where});
 }
 const starAdvice:Record<string,string>={천을귀인:'도움이 필요할 때 조언, 실무 지원, 마음을 들어 줄 사람 중 어떤 도움이 필요한지 먼저 정리해 보세요.',문창귀인:'배운 내용을 말이나 글로 정리하고 실제 문제에 적용해 보는 시간을 마련할 수 있습니다.',도화:'다른 사람에게 표현하는 방식이 상대에게 어떻게 전달되는지 대화로 확인해 보세요.',역마:'이직이나 이동을 생각한다면 기대와 함께 비용, 일정, 기존 책임을 구체적으로 비교해 보세요.',화개:'혼자 집중하는 시간과 주변과 소통하는 시간 중 지금 필요한 비율을 살펴보세요.'};
 const starRules=[{name:'천을귀인',targets:CHEONEUL[dayStem],basis:`일간 ${dayStem}`,definition:'도움을 주고받는 관계를 돌아보는 보조 상징'},{name:'문창귀인',targets:MUNCHANG[dayStem],basis:`일간 ${dayStem}`,definition:'배움과 표현을 돌아보는 보조 상징'},{name:'도화',targets:[SAMHAP_GROUP[day.b].dohwa],basis:`일지 ${day.b}`,definition:'관심과 표현의 방식을 돌아보는 보조 상징'},{name:'역마',targets:[SAMHAP_GROUP[day.b].yeokma],basis:`일지 ${day.b}`,definition:'변화와 이동을 돌아보는 보조 상징'},{name:'화개',targets:[SAMHAP_GROUP[day.b].hwagae],basis:`일지 ${day.b}`,definition:'집중과 정리의 방식을 돌아보는 보조 상징'}];
 const contents=[['read','이 책을 읽기 전에'],['chart','사주 원국과 오행'],['self','타고난 기질과 재능'],['work','일과 재물의 길'],['relation','사랑과 관계의 결'],['life','생활과 배움의 균형'],['sipsin','십성·십이운성·합충'],['sinsal','귀인과 신살'],['daeun','인생의 큰 흐름 · 대운'],['year',`${a.years[0].y}~${a.years[5].y} 여섯 해의 흐름`],['first',`${a.months[0].y}.${a.months[0].m}~${a.months[11].y}.${a.months[11].m} · 첫 12개월`],['second',`${a.months[12].y}.${a.months[12].m}~${a.months[23].y}.${a.months[23].m} · 다음 12개월`],['end','이 책을 마치며']];
 let html=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>운세방앗간 · 정밀 사주책</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body><div class="toolbar"><a href="/">다시 입력</a><button onclick="window.print()">PDF로 저장 / 인쇄</button><span>인쇄 설정에서 배경 그래픽을 켜 주세요.</span></div><section class="cover"><div class="cover-shade"></div><div class="cover-label">운세방앗간</div><div class="cover-kicker">사주로 만나는 나의 이야기</div><h1>나의 사주,<br><em>시간을 읽다</em></h1><div class="cover-intro">타고난 나의 결에서<br>다가올 시간의 흐름까지</div><div class="cover-panel"><span class="cover-panel-title">사주 정보 · 개발 미리보기</span><br>${e(name)}님 · ${e(cal)} ${x.year}년 ${x.month}월 ${x.day}일 ${e(time)}<br>${x.gender==='M'?'남성':'여성'} · ${e(zoneName)} · ${x.hour===null?'출생 시간 미상':x.offset?'구 방식 고정 −32분':'현지 표준시 기준'} · 판매용 아님</div></section><section class="toc"><div class="eyebrow">차례</div><h1>한눈에 보는 목차</h1><p class="intro">내 사주의 바탕에서 시간의 흐름까지, 필요한 장부터 펼쳐 보세요.</p><div class="toc-list">${contents.map(([id,title],i)=>`<a class="toc-row" href="#${id}"><span class="n">${String(i+1).padStart(2,'0')}</span>${e(title)}</a>`).join('')}</div><div class="part-note">계산과 문안 검증이 끝나지 않은 개발 미리보기입니다. 결제 및 고객 발급 기능은 제공하지 않습니다.</div></section>`;
 const start=(id:string)=>{const i=contents.findIndex(z=>z[0]===id);html+=`<section class="chapter" id="${id}"><div class="chapter-head"><div class="eyebrow">제 ${String(i+1).padStart(2,'0')} 장</div><h1>${e(contents[i][1])}</h1><div class="subtitle">운세방앗간 · 내 삶을 이해하기 위한 기록</div></div>`};
 const end=()=>{html+='</section>'};
 start('read');html+=profile+note('먼저 이것만 기억하세요. 원국은 태어난 때로 만든 사주표, 일간은 비교 기준이 되는 글자, 십성은 다른 글자와 비교한 관계의 이름입니다. 뒤에 나오는 ‘어려운 말’ 안내에서 더 자세히 설명합니다.')+block('사주를 읽는 기준',general('나의 원국을 읽는 순서'))+block('이 보고서의 기준',[
 `이름은 호칭에만 사용하며 이름의 한자·획수에 따른 성명학 풀이는 제공하지 않습니다. 입력하신 정보는 ${cal} ${x.year}년 ${x.month}월 ${x.day}일 ${time}, ${x.gender==='M'?'남성':'여성'}, ${zoneName}입니다. 원래 양력 날짜는 ${a.solarOriginal}입니다.`,
 a.birthTime?`기록된 출생 시계는 ${fmtOffset(a.birthTime.actualOffset)}, 당시 기준 표준시는 ${fmtOffset(a.birthTime.standardOffset)}로 해석했습니다. 서머타임 ${a.birthTime.dstOffset}분을 제거한 뒤 ${x.offset?'이전 방식의 고정 32분을 추가로 뺀':'경도 보정 없는'} 일주·시주 계산 시각은 ${a.adjusted}입니다. 연주·월주는 실제 출생 순간을 절기 계산의 기준시로 바꿔 계산합니다.`:'시간이 없어 출생 순간과 시간대 차이를 확정할 수 없습니다. 자정에 서머타임을 제거하면 전날이 될 수 있는 경우는 발급하지 않으며, 시주와 개인 대운은 제외합니다.',
 '시간대는 기기의 IANA 규칙을 사용하므로 기록과 다를 수 있고, 한국·일본의 세부 지역 경도와 진태양시는 반영하지 않습니다. 한국 음력은 출생 지역에 관계없이 한국 음력 기준입니다. 절기 전후 1일은 검증 전 발급을 중단합니다. 일주·시주용 시각이 밤 11시대라면 날 기둥은 당일 기준, 시각 기둥의 위 글자는 다음 날 기준입니다. 다른 관법과 결과가 다를 수 있습니다.',
 x.hour===null?'태어난 시각을 몰라 시주와 개인 대운을 표시하지 않습니다. 확인된 세 기둥만 사용하므로 오행 분포와 십성에도 시주의 글자가 빠져 있습니다.':'네 기둥을 계산했지만 절기, 시간대와 대운 전환 시점은 추가 검증이 필요합니다. 다른 만세력(태어난 때의 사주표를 계산하는 도구)과 비교할 때는 출생지와 날짜를 나누는 기준이 같은지 먼저 확인해 주세요.',
 '이 책은 미래에 반드시 생길 사건이나 재산의 크기를 맞히지 않습니다. 건강, 투자, 법률, 관계의 안전에 관한 중요한 선택은 실제 정보와 전문가의 도움을 우선해야 합니다.'
 ])+block('먼저 알아두면 쉬운 말',[general('월별 풀이를 생활에 연결하기')[0],'대운은 약 10년, 연운은 한 해, 월운은 절기를 기준으로 한 달가량의 글자 흐름을 살피는 전통적인 방법입니다. 해석은 실제 경험과 선택을 대신하지 않습니다.']);html+=glossaryGuide()+chartGuide(a)+insightGuide(a);end();
 start('chart');html+=`<p>태어난 정보를 기준으로 계산한 글자입니다. 일간은 ${e(dayStem)}(${e(day.stem.han)})이며 십성은 이를 기준으로 비교합니다.</p><table class="chart"><tr><th>구분</th>${pillars.map(p=>`<th>${e(p.label)}</th>`).join('')}</tr><tr><th>천간</th>${pillars.map(p=>`<td class="han elem-${stemColor(p.s)}">${e(p.stem.han)}<br><span style="font-size:9pt">${e(p.s)}</span></td>`).join('')}</tr><tr><th>지지</th>${pillars.map(p=>`<td class="han elem-${branchColor(p.b)}">${e(p.branch.han)}<br><span style="font-size:9pt">${e(p.b)}</span></td>`).join('')}</tr><tr><th>천간 십성</th>${pillars.map(p=>tc(p.god)).join('')}</tr><tr><th>지지 십성</th>${pillars.map(p=>tc(p.branchGod)).join('')}</tr><tr><th>십이운성</th>${pillars.map(p=>tc(p.stage)).join('')}</tr></table>`;
 html+=elementGraphic(a)+relationshipGraphic(a);
 html+=block('다섯 기운의 배치',[
 `겉으로 보이는 ${pillars.length*2}글자만 세면 ${Object.entries(a.dist).map(([k,v])=>`${k} ${v}글자`).join(', ')}입니다. 가장 많이 보이는 것은 ${d(high)}, 가장 적게 보이는 것은 ${d(low)}입니다. 같은 수라면 함께 표시했습니다.`,
 `많은 쪽의 ${high.map(z=>z[0]).join('·')}${j(high[high.length-1][0],'은','는')} ${high.map(z=>elementWords[z[0]].role).join('·')}이라는 주제를 돌아보는 관점으로, 적은 쪽의 ${low.map(z=>z[0]).join('·')}${j(low[low.length-1][0],'은','는')} ${low.map(z=>elementWords[z[0]].role).join('·')}이라는 주제를 살펴보는 관점으로 사용할 수 있습니다. 어느 기운이 적다고 해당 능력이 없거나 나쁘다는 뜻은 아닙니다.`,
 ...general('오행의 많고 적음을 이해하기')
 ])+block('관점의 전환',low.map(([k])=>`${k}의 상징을 생활 속 질문으로 바꾸어 봅니다. ${elementWords[k].question} 오행 글자 수가 생활의 정답을 정하는 것은 아니므로 실제 경험과 다른 부분은 넘겨도 됩니다.`));end();
 start('self');html+=block('나의 중심',[`${name}님의 일간 ${dayStem}(${day.stem.han})은 이 책에서 다른 글자와의 관계를 보는 기준입니다.`,dayNotes[dayStem].strength,dayNotes[dayStem].balance,dayNotes[dayStem].practice])+block('일간과 월령의 만남',[
 `월주는 ${month.han}이며 월간 ${month.s}${j(month.s,'은','는')} ${month.god}, 월지 ${month.b}의 대표 글자는 ${month.branchGod}입니다. ${g(month.god).meaning} ${g(month.branchGod).meaning}`,
 `일간의 비유와 월주 관계를 함께 읽으면 ${dayStem}의 상징에 ${month.god}의 주제인 ‘${g(month.god).topic}’과 ${month.branchGod}의 주제인 ‘${g(month.branchGod).topic}’을 더해 볼 수 있습니다. 한 글자만으로 성격을 정하는 대신 서로 다른 질문이 실제 생활에서 어떻게 만나는지 살펴봅니다.`,
 groups[godGroup[month.god]].growth, `월지 ${month.b}의 대표 글자 ${month.branchGod}이 제시하는 생활 질문은 다음과 같습니다. ${g(month.branchGod).question} 실제 경험과 맞지 않으면 다르게 읽어도 괜찮습니다.`
 ])+block('나에게 맞춰 읽는 두 가지 관점',combination(month.god,day.branchGod,`월간 ${month.s}의 십성과 일지 ${day.b}의 대표 십성은`),'월간 · 일지 대표 글자')+block('원국으로 보는 성장의 방식',integratedSections(a,'growth'),'일간 · 연주 · 월주 · 시주');end();
 start('work');html+=ss('일과 역할',`${month.label}의 ${month.god} · ${month.branchGod}`,introLink('일하는 방식','work',groups[godGroup[month.branchGod]].work))+block('일의 구조와 선택',integratedSections(a,'work'),'명식의 자리와 일의 조건')+block('사업과 협업의 구조',[
 `월간 ${month.god}에 연결해 볼 질문은 다음과 같습니다. ${g(month.god).work} 지지 대표 글자 ${month.branchGod}${j(month.branchGod,'은','는')} ‘${g(month.branchGod).topic}’이라는 주제를 추가로 살펴보는 단서입니다. 두 상징이 있다고 특정 직업이나 사업의 성패가 정해지는 것은 아닙니다.`,
 '혼자 하는 일과 다른 사람과 함께 하는 일의 차이를 실제 조건으로 비교해 보세요. 사업에서는 고객이 원하는 것, 반복해서 제공할 수 있는 서비스, 가격에 포함할 비용을 함께 확인해야 합니다. 잘할 수 있다는 생각과 손익이 맞는 구조는 서로 다른 문제입니다.',
 '동업이나 협업을 한다면 자금, 업무 범위, 결정권, 수익의 배분과 종료 시 정산을 미리 이야기하세요. 서로 친한지와 무관하게 합의 내용을 남기면 나중에 기억이 달라져 생기는 갈등을 줄일 수 있습니다.'
 ])+block('재물과 선택',[
 `재물의 관점에서 전통적으로 살피는 정재·편재를 확인한 결과는 다음과 같습니다: ${describePositions(['정재','편재'])}. 이는 겉으로 보이는 천간과 지지의 대표 글자만 비교한 결과입니다. 지장간 전체를 모두 세거나 다른 기준을 적용하면 표시는 달라질 수 있습니다.`,
 positions(['정재','편재']).length?positions(['정재','편재']).map(z=>`${z.label}의 ${z.god}${j(z.god,'은','는')} ${g(z.god).meaning} ${g(z.god).money}`).join(' '):'표시한 범위에 재성이 보이지 않는다고 돈을 벌거나 관리하는 능력이 없다는 뜻은 아닙니다. 실제 수입과 지출, 계약 조건과 생활의 책임을 살펴보는 것이 더 중요합니다.',
 ...integratedSections(a,'money')
 ])+block('일과 자원을 함께 정리하기',combination(month.god,month.branchGod,`월간 ${month.s}의 십성과 월지 ${month.b}의 대표 십성은`),'월주 두 글자를 함께 보기')+block('돈이 새는 지점과 계약',[
 `${groups[godGroup[month.god]].money} ${g(month.branchGod).money}`,
 '지출의 목적을 적어 보면 시간을 아끼기 위한 비용, 꼭 필요한 생활비, 기분에 따라 달라지는 지출을 구분할 수 있습니다. 줄이기 어려운 항목을 무조건 없애기보다 실제로 조정 가능한 부분을 찾는 것이 현실적입니다.',
 '이자, 세금, 수수료, 손실 가능성, 중도 해지 조건은 제안의 장점만큼 중요합니다. 다른 사람의 확신이나 운세에 의존해 투자하지 말고 자신의 재정 상황에 맞는 전문적인 설명을 구하세요.'
 ]);end();
 start('relation');html+=block('가까운 관계의 단서',[
 `일지는 ${day.b}(${day.branch.han})이며, 그 안의 대표 글자를 ${dayStem} 일간과 비교하면 ${day.branchGod}입니다. ${g(day.branchGod).meaning} 일지를 가까운 관계를 돌아보는 자리로 읽을 수 있지만, 상대의 성격이나 결혼 결과를 이 글자 하나로 결정할 수는 없습니다.`,
 groups[godGroup[day.branchGod]].relation,g(day.branchGod).relationship,
 '관계에서 내가 편하다고 느끼는 거리와 상대가 편하다고 느끼는 거리는 다를 수 있습니다. 연락의 빈도와 혼자 쉬는 시간, 불편한 일을 꺼내는 방법을 직접 이야기하는 것이 추측보다 중요합니다.'
 ])+block('가까운 관계의 서로 다른 관점',integratedSections(a,'relation'),'일지 · 연지')+block('가족과 가까운 관계',general('가족과 가까운 사람들'))+block('갈등을 푸는 방식',[
 `${name}님의 월간 ${month.god}${j(month.god,'과','와')} 일지의 대표 글자 ${day.branchGod}${j(day.branchGod,'을','를')} 함께 보면 ‘${g(month.god).topic}’과 ‘${g(day.branchGod).topic}’을 각각 질문으로 삼을 수 있습니다. ${g(month.god).relationship} ${g(day.branchGod).question}`,
 '갈등에서는 상대의 의도를 먼저 단정하지 말고 실제 있었던 일, 내 감정, 바라는 행동을 나누어 말해 보세요. 서로 감정이 커졌다면 대화를 멈추고 다시 이야기할 시간을 정할 수 있습니다.',
 '안전하지 않은 관계나 폭력이 있다면 사주를 근거로 견디거나 상대의 변화를 기다리지 마세요. 믿을 수 있는 사람이나 관련 기관에 도움을 요청하는 것이 우선입니다.'
 ]);end();
 start('life');html+=block('생활의 균형',general('생활과 건강을 지키는 기준'))+block('학습과 성장',introLink('배움과 성장','growth',g(month.branchGod).work))+block('나의 일상에 맞추기',[
 `일간 ${dayStem}의 비유에서는 ${dayNotes[dayStem].practice} 월간 ${month.god}의 질문은 다음과 같습니다. ${g(month.god).question}`,
 '하루의 에너지가 가장 많이 들어가는 일을 찾아보고, 집중할 시간과 회복할 시간을 함께 배치해 보세요. 계획은 빈틈없이 채우는 표가 아니라 상황이 바뀌었을 때 조정할 수 있는 기준입니다.',
 '몸의 증상이나 마음의 어려움을 오행의 글자 수로 판단해서는 안 됩니다. 불편이 이어지거나 일상에 지장이 있다면 의료 또는 상담 전문가의 도움을 받으세요.',
 `나의 일간 ${dayStem}${j(dayStem,'과','와')} 월간 ${month.god}${j(month.god,'을','를')} 연결해 본다면, 오늘 해야 할 일의 목적을 먼저 정리한 뒤 자신에게 맞는 속도로 실행하고 결과를 확인하는 순서를 생각할 수 있습니다. 어느 순서가 편한지는 사주가 아니라 직접 경험하며 조정해야 합니다.`,
 '한 주를 시작할 때 반드시 마칠 일과 여유가 있으면 할 일을 나누고, 예기치 못한 요청을 위한 빈 시간을 조금 남겨 보세요. 일정이 틀어졌다면 자신을 탓하기보다 필요한 시간을 현실에 맞게 다시 계산합니다.',
 '새로운 습관을 만들 때는 이미 하고 있는 행동 옆에 작고 구체적인 단계를 붙여 보세요. 며칠 하지 못했어도 처음부터 실패했다고 생각하지 않아도 됩니다. 중단된 이유와 다시 시작하기 쉬운 조건을 찾는 것이 더 중요합니다.',
 '일과 삶의 균형은 누구에게나 같은 모양이 아닙니다. 가정의 돌봄 책임, 경제적인 여유, 일하는 시간에 따라 가능한 선택이 다릅니다. 현재 나에게 필요한 조정과 다른 사람의 도움이 필요한 조정을 구분해 보세요.'
 ]);end();
 start('sipsin');html+=note('십성은 내 기준 글자와 다른 글자의 관계 이름입니다. 십이운성은 일간과 지지를 12가지 흐름에 빗대어 부르는 이름입니다. 합은 두 글자를 연결해 보고, 충은 서로 마주 보는 관계로 살펴보는 방법입니다. 이름만으로 좋은 일이나 나쁜 일을 정하지 않습니다.')+block('원국과 십성의 연결',pillars.map(p=>p.key==='day'?`${p.label} ${p.han}: 천간 ${p.s}${j(p.s,'은','는')} 비교의 기준인 일간입니다. 지지 ${p.b}의 대표 글자와의 관계는 ${p.branchGod}입니다. ${g(p.branchGod).meaning}`:`${p.label} ${p.han}: 천간 ${p.s}${j(p.s,'은','는')} ${p.god}, 지지 ${p.b}의 대표 글자는 ${p.branchGod}입니다. ${g(p.god).meaning} ${g(p.branchGod).meaning}`))+block('십이운성과 관계',pillars.map(p=>`${p.label}의 지지 ${p.b}${j(p.b,'을','를')} ${dayStem} 일간과 비교하면 ${p.stage}입니다. 이해를 돕는 비유로는 ‘${stages[p.stage]}’을 떠올릴 수 있습니다. 이 명칭으로 개인의 건강이나 사건을 판정하지는 않습니다.`))+block('합과 충',[
 pairMatches.length?`이 계산에서는 ${pairMatches.map(q=>`${q.where}의 ${q.kind} ${q.name}`).join(', ')}이 확인됩니다. 두 글자가 표에 함께 있다는 단순한 조건만 확인한 결과이며, 합이 성립해 다른 오행으로 바뀌는지까지 판정한 것은 아닙니다.`:'표시한 기둥의 서로 다른 자리 사이에서 이 책이 확인하는 천간합·육합·육충 조합은 발견되지 않았습니다. 다른 관계가 없거나 관계 문제가 없다는 뜻은 아닙니다.',
 '합을 무조건 좋은 일, 충을 무조건 나쁜 일로 바꾸어 해석하지 않습니다. 글자 사이의 관계는 위치와 전체 구성, 사용하는 학파에 따라 다르게 읽을 수 있습니다. 이동, 사고, 이별 같은 사건을 이 표만으로 예측할 수 없습니다.',
 '확인 범위는 천간합 다섯 쌍, 지지 육합 여섯 쌍, 지지 육충 여섯 쌍입니다. 삼합·형·파·해 등 모든 관계를 계산하거나 합화의 조건을 확정하는 기능은 포함하지 않습니다.'
 ]);end();
 start('sinsal');html+=note('귀인과 신살은 특정 글자 조합에 붙인 보조적인 이름입니다. ‘귀인’은 도움을 주고받는 관계를, ‘신살’은 여러 상징을 살피는 말이지만, 이름이 있다고 실제 사건이나 사람이 정해지는 것은 아닙니다.')+block('귀인과 신살을 읽는 기준',[
 '귀인과 신살은 사주의 특정 글자 조합에 이름을 붙여 살펴보는 보조적인 체계입니다. 학파마다 기준과 해석이 다르며, 어떤 이름이 있다고 특정 사람을 만나거나 어떤 사건이 생긴다는 보장은 없습니다.',
 `아래에서는 일간 ${dayStem}${j(dayStem,'을','를')} 기준으로 천을귀인·문창귀인을, 일지 ${day.b}${j(day.b,'을','를')} 기준으로 도화·역마·화개를 확인합니다. 이 외의 신살과 연지 기준 방식은 포함하지 않습니다. 출생 시간이 없으면 시지는 확인하지 않습니다.`
 ])+starRules.map(r=>{const found=pillars.filter(p=>r.targets.includes(p.b));return block(r.name,[`${r.basis} 기준으로 찾는 지지는 ${r.targets.join('·')}입니다. 확인된 자리: ${found.length?found.map(p=>`${p.label} ${p.b}(${p.branch.han})`).join(', '):'표시된 원국에서 없음'}. ${r.definition}으로 활용할 수 있습니다.`,(found.length?'해당 글자가 있다고 정해진 사건이 생기는 것은 아닙니다. ':'표시한 글자가 없다는 이유로 능력이나 기회가 없다고 판단할 수 없습니다. ')+starAdvice[r.name]])}).join('');end();
 start('daeun');html+=note('대운은 약 10년마다 바뀌는 큰 흐름입니다. 아래 날짜는 이 책이 정한 한 가지 계산법으로 구한 참고용 추정이며, 명리 전문가가 검수한 확정 날짜가 아닙니다.')+block('대운을 읽는 기준',general('대운과 연운을 살피는 방법'));
 if(x.hour===null)html+=note('태어난 시간을 몰라 대운 시작 시점과 개인 대운 해설을 표시하지 않습니다.');
 else{
 const est=a.decadeEstimate;
 if(est&&a.referenceJeol){
 const period=(p:typeof est.minimum)=>`${p.years}년 ${p.months}개월 ${p.days}일`;
 const date=(d:typeof est.cycles[number]['earliest'])=>`${d.year}년 ${d.month}월 ${d.day}일`;
 const dateRange=(range:typeof est.cycles[number])=>{const first=date(range.earliest),last=date(range.latest);return first===last?first:`${first} ~ ${last}`;};
 const lower=period(est.minimum),upper=period(est.maximum),term=a.referenceJeol.name;
 html+=block('첫 대운은 언제 시작할까요? · 참고용 추정',[
  `이 책의 계산은 ${est.forward?'순행(앞으로)':'역행(뒤로)'}으로, 출생 순간과 ${est.forward?'다음':'이전'} ${term}(계절을 나누는 시점) 사이 약 ${Math.floor(est.intervalMinutes/1440)}일 ${Math.floor(est.intervalMinutes%1440/60)}시간 ${est.intervalMinutes%60}분을 사용합니다.`,
  `한 가지 예시 계산법으로는 첫 대운이 태어난 뒤 약 ${lower===upper?lower:`${lower} ~ ${upper}`}부터 시작합니다. 첫 전환의 참고 날짜는 ${dateRange(est.cycles[0])}입니다. 이것은 법적인 만 나이 또는 확정된 사건 날짜가 아닙니다.`,
  '환산은 절입과의 거리 3일을 생후 1년으로 보고 1년은 360일, 한 달은 30일로 환산한 다음 하루 단위로 반올림합니다. 그 기간을 실제 양력 생일에 더할 때 없는 날짜는 해당 달의 마지막 날로 맞춥니다. 매 다음 대운은 첫 추정 날짜에서 10년씩 더합니다.',
  '출생 시각은 입력한 분의 00초라고 가정했습니다. 절입 시각이 4분 앞뒤로 다르다고 가정해 결과가 바뀌면 두 날짜를 함께 표시했습니다. 이 범위는 실측 오차의 보증이나 모든 관법의 범위가 아닙니다. 출생 기록의 오차, 다른 시간대 자료, 다른 계산법에 따라 더 달라질 수 있으며 전문가 검수도 받지 않았습니다.'
 ]);
 html+=`<table class="table"><tr><th>순서</th><th>대운</th><th>참고용 전환 추정일</th><th>천간 십성</th><th>지지 십성</th></tr>${a.decades.map((z,i)=>`<tr><td>${i+1}번째</td>${tc(z.han)}${tc(dateRange(est.cycles[i]))}${tc(z.god)}${tc(z.branchGod)}</tr>`).join('')}</table>`;
 }else{html+=note('선택된 절입이 공식 비교 범위를 벗어나 대운의 시작 시점은 표시하지 않고 글자 순서만 보여 드립니다.');html+=`<table class="table"><tr><th>순서</th><th>대운</th><th>천간 십성</th><th>지지 십성</th></tr>${a.decades.map((z,i)=>`<tr><td>${i+1}번째</td>${tc(z.han)}${tc(z.god)}${tc(z.branchGod)}</tr>`).join('')}</table>`;}
 for(const [i,z] of a.decades.entries()){
 html+=`<div class="decade-card"><div><small>천간</small><b class="elem-${stemColor(z.s)}">${e(z.han[0])}</b><span>${e(z.s)}</span></div><div><small>지지</small><b class="elem-${branchColor(z.b)}">${e(z.han[1])}</b><span>${e(z.b)}</span></div><div><small>천간 십성</small><b class="elem-stage">${e(z.god)}</b><span>나와의 관계</span></div><div><small>지지 십성</small><b class="elem-stage">${e(z.branchGod)}</b><span>대표 글자 기준</span></div><div><small>십이운성</small><b class="elem-stage">${e(z.stage)}</b><span>기운의 상태</span></div></div>`;
 html+=block(`${i+1}번째 · ${z.han} 대운`,[`${name}님의 일간 ${dayStem}${j(dayStem,'을','를')} 기준으로 대운의 천간 ${z.s}${j(z.s,'은','는')} ${z.god}, 지지 ${z.b}의 대표 글자는 ${z.branchGod}입니다. ${g(z.god).meaning} ${g(z.branchGod).meaning}`,`${longCycle[z.god]} ${decadePrompts[i]}`,`${name}님의 일지 ${day.b}와 이 대운의 지지 ${z.b}를 비교하면 ${day.b===z.b?'같은 지지가 나타납니다':CLASHES.some(c=>c.includes(day.b)&&c.includes(z.b))?'육충에 해당하는 두 글자가 나타납니다':'이 책이 확인하는 육충에 해당하지 않습니다'}. 글자의 일치나 충만으로 구체적인 사건을 예측하지 않으며, 원국의 다른 글자와 실제 생활 조건도 함께 살펴야 합니다.`],`${z.god} · ${g(z.god).topic}`);
 }}end();
 start('year');html+=yearGuide(a)+block('여섯 해를 살피는 순서',['연도의 글자는 입춘을 경계로 바뀌는 기준을 사용합니다. 달력의 새해 첫날과 사주의 연도가 바뀌는 날은 같지 않을 수 있습니다.','아래의 연운은 각 해 4월 15일에 계산한 연간과 일간의 관계를 중심으로 설명합니다. 연초 입춘 이전에는 앞선 해의 글자가 적용될 수 있습니다. 월별 글자와 실제 생활의 조건은 별도로 살펴야 합니다.']);
 for(const [i,y] of a.years.entries())html+=block(`${y.y}년 · ${y.han}년`,[`${y.y}년 입춘 이후 기준 연도의 천간과 ${name}님의 일간 ${dayStem}의 관계는 ${y.god}입니다. ${g(y.god).meaning}`,`${longCycle[y.god]} ${annualPrompts[i]}`,`${name}님의 월간 ${month.god}${j(month.god,'과','와')} ${y.y}년 연간 ${y.god}을 비교하면 ${month.god===y.god?'같은 십성이 나타납니다':'서로 다른 십성이 나타납니다'}. 이 관계는 평소의 역할과 그해의 주제를 함께 살펴보는 단서이지, 사건이나 성과를 확정하는 결과가 아닙니다.`,`${g(y.god).work} ${g(y.god).money}`,g(y.god).relationship],`${y.god} · ${g(y.god).topic}`);end();
 const halfTable=(ms:typeof a.months)=>{
  const row=(h:string,fn:(m:typeof a.months[number])=>string)=>`<tr><th>${e(h)}</th>${ms.map(fn).join('')}</tr>`;
  return `<table class="months"><tr><th>구분</th>${ms.map(m=>`<th>${m.y%100}.${m.m}</th>`).join('')}</tr>${row('천간',m=>tc(m.han[0],`tile elem-${stemColor(m.s)}`))}${row('지지',m=>tc(m.han[1],`tile elem-${branchColor(m.b)}`))}${row('천간 십성',m=>tc(m.god))}${row('지지 십성',m=>tc(m.branchGod))}${row('십이운성',m=>tc(m.stage))}</table>`;
 };
 for(const [id,ms] of [['first',a.months.slice(0,12)],['second',a.months.slice(12,24)]] as const){
 start(id);html+=note('각 달 15일 기준 월주입니다. 월의 글자는 1일이 아닌 절기에 따라 바뀌므로, 이 표의 글자가 해당 달 전체에 적용된다는 뜻은 아닙니다. 육합은 두 글자를 연결해 보는 짝, 육충은 서로 마주 보는 짝입니다. 좋고 나쁜 일을 뜻하지 않습니다. 생활 점검은 공통 제안이며 사건을 예측한 내용이 아닙니다.');
 html+=`<div class="summary-block"><h2>월별 글자 한눈에</h2><p class="note">각 달 15일 기준입니다. 위 표의 연도와 월을 함께 확인해 주세요.</p>${halfTable(ms.slice(0,6))}${halfTable(ms.slice(6))}<p class="note">십성은 일간 ${e(dayStem)}${j(dayStem,'과','와')}의 관계이며 지지 십성은 대표 지장간을 사용했습니다.</p></div>`;
 for(const m of ms){const t=g(m.god),b=g(m.branchGod),sceneIndex=(m.index<12?0:12)+m.m-1,scene=calendarScenes[sceneIndex];const p=(title:string,text:string)=>`<h3>${e(title)}</h3><p>${e(text)}</p>`;
  html+=`<div class="monthly">${profile}<div class="eyebrow">${m.y}년 · 월별 사주 풀이</div><h2>${m.m}월 · ${e(t.topic)}</h2><div class="band">${e(m.s+m.b)}월 · ${e(m.god)} · ${m.m}월 15일을 기준으로 봅니다</div><div class="glyph-row">${glyph('하늘의 글자 · 천간',m.han[0],m.s+' · '+m.god,stemColor(m.s))}${glyph('땅의 글자 · 지지',m.han[1],m.b+' · '+m.branchGod,branchColor(m.b))}${glyph('십이운성 · 12가지 흐름',m.stage,shortStages[m.stage],'stage')}</div>`;
  html+=p('이달의 글자가 뜻하는 것',`${m.y}년 ${m.m}월 15일 ${m.han}월의 천간 ${m.s}${j(m.s,'은','는')} ${name}님의 일간 ${dayStem}${j(dayStem,'과','와')} 비교할 때 ${m.god}입니다. ${t.meaning} 지지의 대표 글자는 ${m.branchGod}입니다. ${m.branchGod===m.god?'천간과 지지에서 같은 십성이 나타나지만, 그것만으로 사건이나 결과가 확정되는 것은 아닙니다.':b.meaning} 연도 글자는 ${m.yearHan}, 연간의 관계는 ${m.yearGod}입니다.`);
  html+=p('원국과 이달의 연결',monthConnection(a,m));
  html+=p('재물과 생활',`${t.money} ${scene.money}`);
  html+=p('사람과 함께 생각해 볼 점',`${b.relationship} ${scene.relation} ${monthlyQuestions[sceneIndex]}`);
  html+='</div>';
 }
 end();
 }
 start('end');html+=block('이 책의 기준과 한계',[
 '이 책은 출생정보를 전통 명리의 글자로 바꾸어 살펴보는 기록입니다. 원국과 대운, 연운, 월운은 서로 다른 시간의 단서를 뜻하며 어느 한 글자로 미래를 확정할 수 없습니다.',
 '개인별 계산을 바탕으로 한 설명과 생활을 점검하는 공통 제안이 함께 들어 있습니다. 내 경험과 다른 내용은 억지로 받아들이지 않아도 괜찮습니다. 건강·돈·법률·안전에 관한 중요한 선택에는 실제 정보와 전문가의 도움이 우선입니다.',
 '이 결과는 독립형 자동 생성 기능의 개발 미리보기입니다. 계산의 독립적인 교차 검증, 문안의 전문 검수, 결제와 발급·개인정보 처리 기능이 완성되기 전 고객에게 판매할 수 없습니다.'
 ]);html+='<div class="closing">운세방앗간<br>나를 아는 일에서 나의 선택이 시작됩니다.</div>';end();
 html+='</body></html>';return explainHanja(html,e(name));
}
const css=originalDesign+guideCss+easyCss+`
#work p{line-height:1.68;margin-bottom:3mm}#work .block{margin-bottom:3mm}
.element-ledger-title{font-size:9.2pt;color:#88704f;font-weight:bold;margin-top:2mm}.element-ledger{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:1mm;text-align:center}.element-ledger td{border:1px solid #e1d7c7;padding:1mm 0;background:#fcfaf5}.element-ledger small,.element-ledger b,.element-ledger span{display:block}.element-ledger small{font-size:8.5pt;color:#7e7568}.element-ledger b{font:15pt "Noto Serif CJK KR",serif}.element-ledger span{font-size:9pt;color:#625c51}
.visual-box{display:block;margin:6mm 0 8mm;padding:6mm;border:1px solid #d7c7ad;background:#faf7ef;break-inside:avoid}.visual-box h2{margin:1mm 0 2mm;font-size:17pt}.visual-kicker{font-size:8.5pt;letter-spacing:.11em;color:#a2422b;font-weight:bold}.visual-lead{font-size:10.5pt;margin:0 0 3mm;color:#685e50}.visual-table{width:100%;border:0;border-collapse:collapse;table-layout:fixed}.visual-table td{border:0;vertical-align:middle}.visual-art{width:40%}.visual-art svg{width:100%;height:auto;max-height:60mm}.visual-data{padding-left:4mm}.visual-row{margin:2mm 0;white-space:nowrap}.visual-name{display:inline-block;width:29mm;font-size:10pt}.visual-name small{font-size:8.2pt;color:#726958}.visual-track,.relation-track{display:inline-block;vertical-align:middle;width:30mm;height:3.2mm;background:#e5ded0;border-radius:4px;overflow:hidden}.visual-track span,.relation-track span{display:block;height:100%;border-radius:4px}.visual-number{display:inline-block;margin-left:2mm;font-size:9.5pt;color:#554d42}.visual-box figcaption{border-top:1px solid #e1d6c5;padding-top:3mm;margin-top:3mm;font-size:9.3pt;line-height:1.6;color:#6d6255}.relation-row{margin:2mm 0;font-size:10.5pt}.relation-row b{display:inline-block;width:15mm;color:#9d4b34}.relation-caption{display:inline-block;width:36mm;color:#645a4d;font-size:9.5pt}.relation-track{width:58mm}.relation-track span{background:#68866b}.relation-row strong{display:inline-block;margin-left:3mm;color:#50483d;font-size:10pt}

/* 화면과 인쇄물의 작은 글자 대비를 높입니다. 오행 색은 구분용이며 점수가 아닙니다. */
.eyebrow,.smalltitle{color:#72531c}.intro,.chapter-head .subtitle{color:#6c6255}
.vg-eyebrow span,.vg-pillar-name small,.vg-question small,.vg-year small,.vg-missing-note,.element-ledger-title,.element-ledger small,.decade-card small,.decade-card span{color:#665b4c}
.element-ledger b .han-help{color:#4b453b}
.elem-wood{background:#426b48!important}.elem-fire{background:#963e31!important}.elem-earth{background:#78591e!important}.elem-metal{background:#5e625b!important}.elem-water{background:#3b5969!important}
.vg-char.wood{background:#426b48}.vg-char.fire{background:#963e31}.vg-char.earth{background:#78591e}.vg-char.metal{background:#5e625b}.vg-char.water{background:#3b5969}
\n.toolbar{position:sticky;top:0;background:#263c31;color:white;padding:12px;z-index:10;display:flex;gap:15px;align-items:center;font:13px sans-serif}.toolbar button,.toolbar a{background:#faf3e7;color:#243a2c;border:0;border-radius:5px;padding:10px 18px;text-decoration:none;cursor:pointer}.toc-row{padding:2.8mm 0}\n@media screen{body{background:#e8dfcf;margin:0}.cover,.toc,.chapter{max-width:210mm;margin:8mm auto;background-color:#f8f4eb;padding:14mm 16mm}.cover{height:297mm}.monthly{border-top:1px solid #daceb9;padding-top:12mm}}@media screen and (max-width:600px){
 .cover,.toc,.chapter{margin:0 auto;padding:20px 16px}.toolbar{gap:6px;flex-wrap:wrap}.toolbar button,.toolbar a{padding:8px 12px}.toolbar span{font-size:11px}.cover{height:250mm}.glyph-row,.decade-card{flex-wrap:wrap}.glyph,.decade-card div{flex:1 1 90px;min-width:0}.visual-table,.visual-table tbody,.visual-table tr,.visual-table td{display:block;width:100%}.visual-art{max-width:220px;margin:auto}.visual-data{padding-left:0}.visual-row{display:flex;align-items:center;gap:5px}.visual-name{width:92px;flex:none}.visual-track{width:auto;flex:1}.visual-number{flex:none}.element-ledger,.element-ledger tbody,.element-ledger tr{display:block}.element-ledger tr{display:flex;flex-wrap:wrap}.element-ledger td{flex:1 0 24%}.relation-track{width:25%}.vg-pillar{min-width:0}.vg-pillar-name small{white-space:normal;word-break:normal}.vg-char{max-width:100%}.vg-compare small{font-size:7pt}
}
@media print{body{margin:0}.toolbar{display:none}.cover{height:296mm}}`;
