/** 개인별 근거와 읽기 질문. 전통 분류의 교육적 해석이며 능력 판정이나 결과 예측이 아니다. */
import type {Bundle} from './engine.ts';
import {godGroup} from './personal-content.ts';
import {lenses} from './editorial.ts';
import {BRANCH_COMBOS,CLASHES} from './constants.ts';

type Group='비겁'|'식상'|'재성'|'관성'|'인성';
type Domain='work'|'money'|'relation'|'growth';
const order:Group[]=['비겁','식상','재성','관성','인성'];
const bridge:Record<Group,Record<Group,string>>={
비겁:{
비겁:'내가 정하는 몫과 함께 조율할 몫이 같은 주제로 겹칩니다. 독립적으로 판단할 때와 상대의 동의를 먼저 얻어야 할 때를 나누면 의견을 지키면서도 협의할 여지가 생깁니다.',
식상:'내 생각을 지키는 일과 그것을 다른 사람에게 보여 주는 일이 만납니다. 머릿속 기준을 설명 가능한 초안으로 바꾸고, 의견을 듣더라도 무엇을 수정할지 스스로 선택해 볼 수 있습니다.',
재성:'대등한 관계를 바라는 마음과 비용·보상의 구체적 조건이 만납니다. 친분이 깊더라도 공동 지출과 수익 배분을 말로만 넘기지 말고 각자가 동의하는 범위를 확인하세요.',
관성:'내가 정한 방식과 공동의 규칙이 만납니다. 규칙을 무조건 따르거나 거부하기 전에 그 목적과 예외가 가능한 부분, 내게 주어진 결정권을 구분해 보는 것이 좋습니다.',
인성:'스스로 결정하고 싶은 마음과 배우거나 도움받을 필요가 만납니다. 조언을 듣는 과정과 최종 선택을 나누어 생각하면 도움을 받으면서도 내 판단을 유지할 수 있습니다.'},
식상:{
비겁:'의견이나 결과물을 밖으로 내놓는 일과 동료의 관점이 만납니다. 아이디어를 모두 완성한 뒤 알리기보다 초기에 공유하고, 다른 사람의 기여 범위도 확인해 보세요.',
식상:'생각을 표현하고 결과물로 만드는 질문이 겹칩니다. 새로운 생각을 계속 더하기보다 이번에 보여 줄 범위와 완료 기준을 먼저 정하면 표현과 마무리를 함께 살필 수 있습니다.',
재성:'만드는 과정과 그 결과에 들어가는 자원이 만납니다. 보기 좋은 결과뿐 아니라 준비 시간·수정 횟수·유지 비용을 적어야 그 일이 지속 가능한지 비교할 수 있습니다.',
관성:'새로운 제안과 정해진 역할·규칙이 만납니다. 바꾸고 싶은 이유를 설명하고, 지켜야 할 기준은 무엇인지 확인한 뒤 시험 가능한 작은 범위를 제안해 보세요.',
인성:'새롭게 표현하는 일과 정보를 익히는 과정이 만납니다. 자료를 더 찾기 전에 현재 아는 것으로 짧은 초안을 만들어 보면 정말 더 필요한 배움이 무엇인지 드러날 수 있습니다.'},
재성:{
비겁:'자원과 보상을 생각하는 일에 동료와의 협의가 더해집니다. 이익의 크기만 보지 말고 함께 쓰는 시간과 부담, 각자가 받아들이는 정산 방식을 같이 비교하세요.',
식상:'돈과 시간을 관리하는 일에 결과물을 만드는 관점이 더해집니다. 보상을 계산할 때 실제 제작·전달·수정에 드는 시간까지 넣으면 겉으로 보이는 매출과 남는 몫을 구분할 수 있습니다.',
재성:'자원을 확보하고 관리하는 질문이 두 자리에 나타납니다. 수입을 늘리는 계획과 이미 나가는 비용을 관리하는 계획을 나눠 각각 확인하면 한쪽에만 집중하는 일을 줄일 수 있습니다.',
관성:'자원의 사용과 계약·책임이 만납니다. 가격이 매력적인지뿐 아니라 지급 시점, 해지 조건, 누가 어떤 손실을 감당하는지도 따로 확인하는 편이 좋습니다.',
인성:'시간과 돈을 쓰는 선택에 정보를 살피고 배우는 과정이 더해집니다. 설명을 듣고 이해한 내용과 아직 확인되지 않은 내용을 나누어 적은 뒤 실제 부담을 계산해 보세요.'},
관성:{
비겁:'맡은 책임과 자신의 판단·동료 관계가 만납니다. 요청받은 결과를 명확히 하면서도 내가 결정할 수 없는 일은 누구와 협의할지 초기에 정해 두는 것이 좋습니다.',
식상:'기준을 지키는 일과 새로운 방식으로 표현하는 일이 만납니다. 반드시 지켜야 할 조건과 더 편하게 바꿀 수 있는 절차를 나누어 보면 안전한 범위에서 개선을 시험할 수 있습니다.',
재성:'역할과 약속을 지키는 관점에 보상과 비용의 관점이 더해집니다. 맡은 일의 범위가 늘어났다면 마감뿐 아니라 필요한 자원과 보상의 변경 가능성도 함께 이야기해 보세요.',
관성:'맡은 역할과 지켜야 할 기준에 관한 질문이 겹칩니다. 책임 목록을 늘리기보다 우선순위와 결정 권한을 확인하고, 조정이 필요한 일은 일찍 알리는 쪽을 살펴봅니다.',
인성:'기준과 책임을 살피는 일에 지식과 도움을 구하는 관점이 더해집니다. 먼저 요구되는 기준을 이해하고, 모르는 부분은 질문해 실제 업무에 필요한 만큼씩 적용할 수 있습니다.'},
인성:{
비겁:'배움과 도움에 대한 질문이 자신의 판단과 동료 관계를 만납니다. 조언을 충분히 듣되 모든 사람의 요구를 동시에 만족시키려 하기보다 스스로 정할 기준을 남겨 두세요.',
식상:'자료를 모으는 관점에 표현과 결과물의 관점이 더해집니다. 완벽한 준비를 기다리기보다 짧은 설명이나 시범을 만들어 보면 이해가 부족한 부분을 더 쉽게 찾을 수 있습니다.',
재성:'정보를 이해하는 일과 시간·비용을 쓰는 선택이 만납니다. 공부나 도구를 마련할 때 무엇에 사용할지, 유지비가 드는지, 무료로 시험할 방법이 있는지 확인해 보세요.',
관성:'배움과 조언을 활용하는 관점에 역할과 평가 기준이 더해집니다. 무엇을 알아야 하는지뿐 아니라 어떤 결과가 요구되는지 확인하면 공부할 범위를 현실적으로 줄일 수 있습니다.',
인성:'배우고 생각을 정리하는 질문이 두 자리에 나타납니다. 조사한 것을 더 쌓기만 하기보다 현재 아는 것과 모르는 것을 구분하고 결정할 시점을 미리 정해 보세요.'}
};
const groupDomains:Record<Group,Record<Domain,string>>={
비겁:{work:'직접 결정할 작업과 공동으로 합의할 작업을 나누어 적습니다. 결정할 사람·결과를 확인할 사람을 따로 적으면 독립성과 협업의 경계를 확인하기 쉽습니다.',money:'개인 지출과 공동 비용을 구분합니다. 공동 비용은 금액뿐 아니라 정산 날짜, 취소할 때의 부담까지 확인하세요.',relation:'나의 기준을 먼저 말한 뒤 상대의 기준을 질문합니다. 의견이 달라도 각자 선택할 수 있는 문제와 반드시 합의해야 할 문제를 나누어 볼 수 있습니다.',growth:'다른 사람의 속도보다 자신의 이전 기록과 비교합니다. 도움을 받을 부분과 스스로 연습할 부분을 분리해 계획하세요.'},
식상:{work:'일의 결과를 말·문서·시제품 중 어떤 형태로 보여 줄지 정합니다. 검토받을 시점과 수정할 수 있는 범위도 함께 정하면 아이디어가 실제 결과로 이어지기 쉽습니다.',money:'만드는 데 쓴 시간, 반복 수정, 전달비와 세금을 예상 수입과 함께 적습니다. 시간을 쓰는 취미와 돈을 받는 작업을 구분해 부담을 계산하세요.',relation:'생각을 표현하기 전에 상대가 듣고 싶은지 묻습니다. 같은 내용을 말하더라도 사실·느낌·요청을 나누면 상대가 이해하기 쉽습니다.',growth:'배운 내용을 짧은 설명, 기록 또는 연습 결과로 남깁니다. 전달해 본 뒤 다른 사람이 이해하지 못한 지점을 다음 학습의 기준으로 삼으세요.'},
재성:{work:'일의 결과와 투입할 시간·예산을 함께 봅니다. 새 업무를 수락할 때 기존 일에서 줄일 것이 무엇인지 확인하고, 보상 조건도 기록합니다.',money:'예상 수입, 고정 지출, 변동 지출, 예비 자금을 별도로 살펴봅니다. 돈을 얼마나 벌지 예측하기보다 실제 내역과 계약 조건을 기준으로 삼으세요.',relation:'선물·도움·공동 비용에 관해 서로가 기대하는 범위를 확인합니다. 금액이 같아도 각자의 형편은 다를 수 있으므로 부담을 직접 이야기하는 것이 좋습니다.',growth:'새 배움이 어떤 실제 문제에 쓰이는지 정합니다. 비용을 내기 전에는 이용 기간과 연습에 쓸 시간, 대안 자료를 비교해 보세요.'},
관성:{work:'책임질 결과·마감·의사결정 권한을 한 묶음으로 확인합니다. 역할만 늘고 필요한 정보나 권한이 부족하다면 협의할 항목으로 따로 기록해 보세요.',money:'계약을 살필 때 금액 외에 자동 갱신, 위약금, 종료 후 책임을 확인합니다. 이해하지 못한 조건에는 동의하기 전에 질문할 시간을 갖습니다.',relation:'가족이나 모임에서 당연하게 여겨 온 역할을 적어 봅니다. 지금의 상황에도 공평한지 대화하고, 각자 맡기 어려운 부분을 조정할 수 있습니다.',growth:'요구되는 수준과 평가 방법을 먼저 확인합니다. 정해진 기준을 익힌 뒤 스스로 더 배우고 싶은 영역은 따로 정하면 학습 목적이 분명해집니다.'},
인성:{work:'결정을 위해 꼭 필요한 정보와 나중에 보완할 정보를 분리합니다. 조언을 구할 사람과 작은 실험을 시작할 날짜를 함께 정해 보세요.',money:'상품이나 제안을 소개한 사람의 이해관계, 수수료와 손실 조건을 확인합니다. 알게 된 내용을 자기 말로 설명할 수 있는지 점검한 후 판단하세요.',relation:'상대가 원하는 것이 조언인지, 이야기를 들어 주는 일인지 먼저 묻습니다. 도움을 받는 사람도 필요한 범위와 스스로 결정할 부분을 말할 수 있습니다.',growth:'배운 내용을 쌓아 두는 데서 끝내지 않고 질문 하나에 적용합니다. 실제로 사용했을 때 새로 생긴 의문을 다음 공부의 범위로 삼으세요.'}
};
const particle=(word:string)=>{const n=word.charCodeAt(word.length-1);return n>=0xac00&&n<=0xd7a3&&(n-0xac00)%28!==0?'을':'를'};
const scope:Record<Domain,string>={work:'일과 역할',money:'돈과 자원',relation:'사람과 거리',growth:'배움과 생활'};
const pos=(b:Bundle,key:'year'|'month'|'day'|'hour')=>b.pillars.find(p=>p.key===key);
export function groupedPositions(b:Bundle){
 const entries=b.pillars.flatMap(p=>[...(p.key==='day'?[]:[{label:`${p.label} 천간`,god:p.god}]),{label:`${p.label} 지지 대표 글자`,god:p.branchGod}]);
 return Object.fromEntries(order.map(k=>[k,entries.filter(v=>godGroup[v.god]===k)])) as Record<Group,typeof entries>;
}
export function integratedSections(b:Bundle,domain:Domain):string[]{
 const year=pos(b,'year')!,month=pos(b,'month')!,day=pos(b,'day')!,hour=pos(b,'hour');
 const left=domain==='relation'?day.branchGod:domain==='growth'?(hour?.god??year.god):month.god;
 const right=domain==='relation'?year.branchGod:domain==='growth'?month.branchGod:domain==='money'?day.branchGod:month.branchGod;
 const leftLabel=domain==='relation'?`일지 ${day.b}의 대표 십성`:domain==='growth'?(hour?`시주 천간 ${hour.s}의 십성`:`연주 천간 ${year.s}의 십성`):`월간 ${month.s}의 십성`;
 const rightLabel=domain==='relation'?`연지 ${year.b}의 대표 십성`:domain==='growth'?`월지 ${month.b}의 대표 십성`:domain==='money'?`일지 ${day.b}의 대표 십성`:`월지 ${month.b}의 대표 십성`;
 const lg=godGroup[left] as Group,rg=godGroup[right] as Group;
 const found=groupedPositions(b);
 const focus=found[lg].map(e=>`${e.label} ${e.god}`).join(', ');
 const intro=`${scope[domain]}${particle(scope[domain])} 살피는 이번 관점에서는 ${leftLabel} ${left} 및 ${rightLabel} ${right}${particle(right)} 함께 봅니다. 앞에 놓인 ${left}의 관점은 ‘${lenses[left].need}’, 뒤에 놓인 ${right}의 관점은 ‘${lenses[right].need}’이라는 질문으로 풀어 봅니다. 두 자리의 의미를 하나의 사실로 확정하는 것은 아닙니다.`;
 const observation=`${scope[domain]}의 바탕과 연결해 볼 원국의 ${lg} 위치는 ${focus||'표시된 범위에서 없음'}입니다. 연주 천간 ${year.s}의 ${year.god}${particle(year.god)==='을'?'은':'는'} ‘${lenses[year.god].need}’${particle(lenses[year.god].need)} 살피는 보조 질문입니다. ${hour?`시주 천간 ${hour.s}의 ${hour.god}${particle(hour.god)==='을'?'은':'는'} ‘${lenses[hour.god].need}’${particle(lenses[hour.god].need)} 살피는 보조 질문입니다.`:'출생시간이 없으므로 시주의 관계는 이 비교에서 제외합니다.'}`;
 const guidance=`생활에서 시험한다면: ${groupDomains[lg][domain]} ${lg===rg?'이 두 자리는 같은 범주의 질문을 서로 다른 위치에서 확인하는 데 사용했습니다.':`또 다른 관점으로 ${rg}을 적용하면 다음과 같습니다. ${groupDomains[rg][domain]}`}`;
 const limits=hour?`${scope[domain]}에 필요한 실제 조건은 명식에서 알 수 없으므로 경험과 현재 여건을 우선해 확인하세요.`:`출생시간을 몰라 시주의 글자는 포함하지 않았습니다. ${domain==='growth'?'시주 대신 연주 천간을 참고 자리로 사용합니다.':'시간을 알게 되면 표시된 관계의 수와 풀이가 달라질 수 있습니다.'}`;
 return [intro,bridge[lg][rg],guidance,observation,limits];
}
/** 월지의 원국 내 일치·육충 유무와 십성군의 실제 위치를 구분한다. */
export function monthConnection(b:Bundle,m:Bundle['months'][number]):string{
 const group=godGroup[m.god] as Group, places=groupedPositions(b)[group];
 const positions=places.map(p=>`${p.label} ${p.god}`).join(', ');
 const annualGroup=godGroup[m.yearGod] as Group;
 const d=b.pillars.find(p=>p.key==='day')!.b;
 const comb=BRANCH_COMBOS.find(c=>m.b!==d&&c.pair.includes(m.b)&&c.pair.includes(d));
 const clash=CLASHES.some(c=>m.b!==d&&c.includes(m.b)&&c.includes(d));
 const relation=m.b===d?'같은 지지(아래 글자)입니다':comb?`${comb.name} 육합(연결해 보는 짝)입니다`:clash?'육충(마주 보는 짝)입니다':'이 책의 육합·육충에 해당하지 않습니다';
 const core=places.length?`원국에서는 ${positions}도 ${group}에 속합니다.`:`원국의 표시된 범위에는 ${group}이 없습니다.`;
 return `월간 ${m.s}의 ${m.god}${particle(m.god)==='을'?'은':'는'} ${group}입니다. ${core} 연간 ${m.yearGod}(${annualGroup})도 함께 살펴보세요. 월지 ${m.b}와 일지 ${d}는 ${relation}. 글자 사이의 비교이며 사건을 확정하지 않습니다.`;
}
