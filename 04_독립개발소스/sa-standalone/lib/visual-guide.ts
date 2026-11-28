import type {Bundle} from './engine.ts';
import {godGroup,groups} from './personal-content.ts';
import {gods} from './words.ts';
import {HIDDEN_STEMS} from './constants.ts';

const esc=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const colors:Record<string,string>={목:'wood',화:'fire',토:'earth',금:'metal',수:'water'};
const ideas:Record<string,string>={비겁:'나의 기준과 협력',식상:'표현과 결과물',재성:'돈과 자원의 관리',관성:'역할과 약속',인성:'배움과 도움'};
const guide:Record<string,{short:string;question:string}>={
 비겁:{short:'나와 비슷한 글자를 통해 나의 기준과 협력의 경계를 살핍니다.',question:'내가 정할 일과 함께 정할 일은 무엇인가요?'},
 식상:{short:'생각을 표현하고 결과물로 옮기는 방식을 살핍니다.',question:'생각을 어떤 작은 결과물로 보여 줄 수 있나요?'},
 재성:{short:'일상에서 사용하는 시간·돈 등 자원을 살핍니다.',question:'기대하는 결과와 실제로 드는 비용은 무엇인가요?'},
 관성:{short:'지켜야 할 기준과 내가 맡는 역할을 살핍니다.',question:'내 책임의 범위와 결정할 권한이 분명한가요?'},
 인성:{short:'정보를 배우고 도움을 활용하는 방식을 살핍니다.',question:'결정하기 전에 어떤 정보와 도움이 필요한가요?'}
};
const questions:Record<string,Record<string,string>>={
 비겁:{work:'내가 결정할 업무와 함께 합의할 업무는 무엇인가요?',money:'나의 지출과 함께 부담할 비용은 어떻게 나누나요?',relation:'상대와 나의 경계는 어디에서 만나나요?',growth:'남의 속도가 아닌 내 목표는 무엇인가요?'},
 식상:{work:'내 생각을 어떤 작은 결과물로 보여 줄 수 있나요?',money:'만들고 전달하는 데 드는 시간과 비용은 얼마인가요?',relation:'내 말이 상대에게 어떻게 들렸는지 확인했나요?',growth:'배운 것을 어떤 연습으로 이어 갈 수 있나요?'},
 재성:{work:'일에 필요한 시간과 보상은 서로 맞나요?',money:'수입과 지출의 우선순위는 무엇인가요?',relation:'함께 쓰는 시간이나 비용에 서로 동의했나요?',growth:'이 배움을 어디에 쓸지, 비용은 적절한가요?'},
 관성:{work:'내 책임의 범위와 결정 권한이 분명한가요?',money:'계약의 기간과 해지 조건을 확인했나요?',relation:'서로에게 기대하는 역할을 이야기했나요?',growth:'배움의 목표와 평가 기준이 분명한가요?'},
 인성:{work:'일을 시작하기 전 어떤 정보와 도움이 필요한가요?',money:'정보의 출처와 위험 조건을 이해했나요?',relation:'상대는 조언과 경청 중 무엇을 원하나요?',growth:'배운 내용 중 오늘 실제로 적용할 것은 무엇인가요?'}
};
const positionNote:Record<string,string>={year:'태어난 해의 기둥',month:'절기 기준 달의 기둥',day:'태어난 날의 기둥',hour:'태어난 시각의 기둥'};

/** 실제 원국을 가지고 표의 위치와 비교 원리를 설명한다. */
export function chartGuide(a:Bundle):string {
 const month=a.pillars.find(p=>p.key==='month')!,day=a.pillars.find(p=>p.key==='day')!;
 const keys=['year','month','day','hour'];
 const cards=keys.map(k=>{const p=a.pillars.find(v=>v.key===k); if(!p)return `<td><div class="vg-pillar unknown"><div class="vg-pillar-name">시주 <small>태어난 시각</small></div><div class="vg-missing">?</div><div class="vg-missing-note">출생시간 미상<br>계산에서 제외</div></div></td>`;
 return `<td><div class="vg-pillar${k==='day'?' focus':''}"><div class="vg-pillar-name">${esc(p.label)} <small>${esc(positionNote[k])}</small></div><div class="vg-char ${colors[p.stem.element]}">${esc(p.stem.han)}<small>${esc(p.s)} · ${esc(p.stem.element)}</small></div><div class="vg-char lower ${colors[p.branch.element]}">${esc(p.branch.han)}<small>${esc(p.b)} · ${esc(p.branch.element)}</small></div><div class="vg-position">${k==='day'?'위 글자가 일간':`위 글자의 십성 ${esc(p.god)}`}</div></div></td>`;}).join('');
 const group=godGroup[month.god];
 return `<div class="visual-guide" role="region" aria-label="내 명식 읽는 법"><div class="vg-eyebrow">나의 명식 안내 <span>01 / 02</span></div><h2>내 사주표, 이렇게 읽어요</h2><p class="vg-sub">한자를 몰라도 괜찮아요. 내 글자에서 비교 기준을 찾아 차례로 살펴보세요.</p><div class="vg-step"><b>01</b> 네 기둥은 무엇인가요?</div><p class="vg-text">사주표의 세로 한 줄을 ‘기둥’이라고 합니다. 윗줄은 <b>천간</b>, 아랫줄은 <b>지지</b>예요. 각각의 글자는 목·화·토·금·수 중 하나로 분류합니다.</p><table class="vg-pillars"><tr>${cards}</tr></table><p class="vg-caption">연·월·일·시의 명칭은 계산한 날짜와 시각의 자리입니다. 각 자리 하나만으로 가족·직업·미래를 단정하지 않습니다.</p><div class="vg-step"><b>02</b> 내 일간을 기준으로 비교해요</div><div class="vg-compare"><div class="vg-compare-title">실제 내 명식에서 한 가지 예</div><table><tr><td><small>비교 기준 · 일간</small><strong>${esc(day.stem.han)}</strong><b>${esc(day.s)} · ${esc(day.stem.element)}</b></td><td class="vg-arrow">→<small>비교</small></td><td><small>비교 대상 · 월간</small><strong>${esc(month.stem.han)}</strong><b>${esc(month.s)} · ${esc(month.stem.element)}</b></td><td class="vg-arrow">→<small>분류</small></td><td><small>일간과의 관계</small><strong class="vg-result">${esc(month.god)}</strong><b>${esc(group)} · ${esc(ideas[group])}</b></td></tr></table><div class="vg-meaning"><b>쉽게 말해</b> ${esc(guide[group].short)} 이 관계는 비교할 글자가 바뀌면 달라집니다.</div></div><p class="vg-caption">십성은 일간과 다른 글자의 오행·음양 관계를 분류한 이름입니다. 지지 십성은 지지 안의 여러 글자 중 이 책이 선택한 대표 글자 하나로 계산했습니다. 대표 글자를 고르는 기준에 따라 다른 만세력의 결과와 차이가 날 수 있습니다.</p></div>`;
}

/** 자리별 실제 값과 질문을 나란히 보여 준다. */
export function insightGuide(a:Bundle):string {
 const m=a.pillars.find(p=>p.key==='month')!,d=a.pillars.find(p=>p.key==='day')!,y=a.pillars.find(p=>p.key==='year')!,h=a.pillars.find(p=>p.key==='hour');
 const rep=(p:typeof d)=>HIDDEN_STEMS[p.b][HIDDEN_STEMS[p.b].length-1];
 const wealth=a.pillars.flatMap(p=>[...(p.key==='day'?[]:[{god:p.god,basis:`${p.label} 천간 ${p.s}`}]),{god:p.branchGod,basis:`${p.label} 지지 ${p.b}의 대표 ${rep(p)}`}]).find(p=>godGroup[p.god]==='재성');
 const rows=[
  {title:'일과 역할',basis:`월간 ${m.s} · ${m.god}`,god:m.god,tag:'일하는 조건',domain:'work'},
  {title:'돈과 자원',basis:wealth?`${wealth.basis} · ${wealth.god}`:'표시 범위에 재성 없음',god:wealth?.god??null,tag:'쓰고 지키는 기준',domain:'money'},
  {title:'관계와 거리',basis:`일지 ${d.b}의 대표 ${rep(d)} · ${d.branchGod}`,god:d.branchGod,tag:'함께하는 방식',domain:'relation'},
  {title:'배움과 성장',basis:h?`시주 천간 ${h.s} · ${h.god}`:`시간 미상 · 연간 ${y.s} · ${y.god}`,god:h?.god??y.god,tag:'배움의 실마리',domain:'growth'}
 ];
 const cells=rows.map((r,i)=>{const group=r.god?godGroup[r.god]:'재성';const domain=r.domain as 'work'|'money'|'relation'|'growth';const short=r.god?groups[group][domain].split('. ')[0]+'.':'확인한 글자에서 재성이 보이지 않아도 재물 관리 능력이 없다는 뜻은 아닙니다.';return `<td><article class="vg-insight"><div class="vg-insight-top"><span>0${i+1} &nbsp; ${esc(r.tag)}</span><b>${esc(group)}</b></div><h3>${esc(r.title)}</h3><div class="vg-basis">어디서 읽었나요 · ${esc(r.basis)}</div><div class="vg-short">${esc(short)}</div><div class="vg-question"><small>스스로에게 물어보기</small><b>${esc(questions[group][domain])}</b></div></article></td>`;});
 return `<div class="visual-guide visual-insights" role="region" aria-label="생활 주제별 사주 읽기 지도"><div class="vg-eyebrow">생활 주제별 읽기 지도 <span>02 / 02</span></div><h2>내 생활에 연결하는 네 가지 질문</h2><p class="vg-sub">각 주제의 출발점이 되는 실제 원국의 자리를 보여 드립니다.</p><table class="vg-insights-table"><tr>${cells[0]}${cells[1]}</tr><tr>${cells[2]}${cells[3]}</tr></table><div class="vg-bottom"><b>이 지도를 읽을 때</b><br>이 책의 네 가지 출발점은 전체 풀이를 돕기 위한 선택입니다. 하나의 자리로 직업·재산·관계·능력을 판정하지 않습니다. ${h?'시주를 포함한 네 기둥을 사용했습니다.':'출생시간이 없어 시주 대신 연간을 배움의 참고 자리로 사용했습니다.'} 뒤의 각 장에서는 다른 자리도 함께 살펴봅니다.</div></div>`;
}

/** 연간 십성은 각 해 4월 15일의 실제 결과를 사용한다. */
export function yearGuide(a:Bundle):string {
 const tiles=a.years.map(y=>`<td><div class="vg-year"><small>${y.y}년 · ${esc(y.han)}</small><strong>${esc(y.god)}</strong><b>${esc(gods[y.god].topic)}</b><span>${esc(ideas[godGroup[y.god]])}</span></div></td>`);
 return `<div class="vg-year-guide"><div class="vg-eyebrow">연운 한눈에 보기</div><h2>앞으로 6년, 어떤 주제를 읽을까요?</h2><p>내 일간 ${esc(a.dayStem)}${['갑','을','병','정','무','기','경','신','임','계'].includes(a.dayStem)&&((a.dayStem.charCodeAt(0)-0xac00)%28!==0)?'을':'를'} 기준으로 각 해의 천간과 비교한 결과입니다.</p><table><tr>${tiles.slice(0,3).join('')}</tr><tr>${tiles.slice(3,6).join('')}</tr></table><div class="vg-year-note">각 해 <b>4월 15일</b>의 연간 기준입니다. 입춘 이전은 앞선 해의 글자를 사용합니다. 주제는 운의 높고 낮음이나 사건을 예측한 점수가 아닙니다.</div></div>`;
}

export const guideCss=`
.visual-guide{break-before:page;color:#27362d;padding:1mm 0 0}.visual-guide h2{font:24pt/1.35 "Noto Serif CJK KR",serif;color:#233b30;margin:2mm 0 3mm}.vg-eyebrow{font:700 8pt "Noto Sans CJK KR",sans-serif;letter-spacing:.14em;color:#a3462c}.vg-eyebrow span{float:right;color:#9f8a68;letter-spacing:.05em}.vg-sub{font-size:11pt;color:#706b5e;margin:0 0 6mm;text-align:left}.vg-step{border-top:1px solid #c8b99d;padding-top:3mm;margin:4mm 0 2mm;font-weight:700;font-size:12.5pt;color:#344c39}.vg-step b{display:inline-block;width:9mm;color:#b35136;font-size:9pt}.vg-text{font-size:10.5pt;line-height:1.65;margin:0 0 3mm;text-align:left}.vg-pillars{border-spacing:2mm 0;width:100%;table-layout:fixed;margin:2mm -2mm}.vg-pillars td{padding:0;vertical-align:top}.vg-pillar{border:1px solid #dcd1bf;background:#fdfaf4;text-align:center;padding:3mm 1mm 2mm;min-height:63mm}.vg-pillar.focus{border:1.5px solid #ac7047;background:#fffaf1}.vg-pillar-name{font-size:11.5pt;font-weight:bold;line-height:1.4}.vg-pillar-name small{font-size:9pt;display:block;color:#8a806e;font-weight:normal;white-space:nowrap}.vg-char{width:20mm;margin:2mm auto 1mm;border-radius:2px;font:21pt/1.15 "Noto Serif CJK KR",serif;color:white;padding:1.4mm 0}.vg-char small{display:block;font:9pt "Noto Sans CJK KR",sans-serif;margin-top:1mm;color:#fff}.vg-char.wood{background:#6f8e73}.vg-char.fire{background:#b6634e}.vg-char.earth{background:#ac8a4d}.vg-char.metal{background:#818784}.vg-char.water{background:#587887}.vg-position{font-size:9pt;color:#6b6254;margin-top:1mm}.vg-missing{font:24pt "Noto Serif CJK KR",serif;color:#a8a090;margin:5mm 0}.vg-missing-note{font-size:9.5pt;color:#847d71}.vg-caption{font-size:9.6pt;line-height:1.55;color:#776e60;text-align:left;margin:2mm 0}.vg-compare{background:#f1ede3;border-left:3px solid #a54631;padding:3mm 4mm}.vg-compare-title{font-size:9.5pt;color:#885b40;font-weight:700}.vg-compare table{width:100%;table-layout:fixed;text-align:center;border-collapse:collapse}.vg-compare td{vertical-align:middle;padding:1mm}.vg-compare td:nth-child(2),.vg-compare td:nth-child(4){width:8%;color:#ab8260}.vg-compare small,.vg-compare b{display:block;font-size:9.5pt;font-weight:normal;color:#73695c}.vg-compare strong{display:block;font:24pt "Noto Serif CJK KR",serif;color:#355443}.vg-compare strong.vg-result{font-size:18pt;color:#a3462c}.vg-arrow{font-size:17pt}.vg-arrow small{font-size:8.5pt}.vg-meaning{font-size:10pt;line-height:1.6;border-top:1px solid #d8ccba;padding-top:2mm}.vg-meaning b{display:inline;color:#9c4a33;font-size:9pt;font-weight:bold;margin-right:2mm}.vg-insights-table{width:100%;table-layout:fixed;border-spacing:3mm;margin:0 -3mm}.vg-insights-table td{vertical-align:top;padding:0}.vg-insight{border:1px solid #ded2bd;background:#fbf8f1;padding:4mm;min-height:68mm;break-inside:avoid}.vg-insight-top{font-size:9pt;color:#9f523a;letter-spacing:.04em}.vg-insight-top b{float:right;background:#e8eee5;color:#496a50;padding:0.5mm 2mm}.vg-insight h3{font:17pt "Noto Serif CJK KR",serif;color:#2d4535;margin:2mm 0}.vg-basis{font-size:9pt;color:#8a6a48;border-bottom:1px solid #e8dece;padding-bottom:2mm}.vg-short{font-size:10.2pt;line-height:1.55;margin:2mm 0}.vg-question{background:#f0eee5;padding:2.5mm 3mm;font-size:10pt;line-height:1.5}.vg-question small{display:block;color:#987f5d;font-size:9pt}.vg-question b{color:#334d3b}.vg-bottom{border-left:3px solid #b69c69;padding:3mm 4mm;margin-top:4mm;background:#f0ebdf;font-size:10pt;line-height:1.6}.vg-year-guide{border:1px solid #d5c7ae;padding:4mm 5mm;margin:5mm 0 7mm;background:#faf7ef;break-inside:avoid}.vg-year-guide h2{font-size:16pt;color:#334d3b;margin:2mm 0}.vg-year-guide p{font-size:10pt;margin:0 0 2mm;text-align:left}.vg-year-guide table{border-spacing:2mm;width:100%;table-layout:fixed;margin:0 -2mm}.vg-year-guide td{padding:0;vertical-align:top}.vg-year{background:#f0ece2;border-top:2px solid #ad8e58;padding:2mm 3mm}.vg-year small,.vg-year strong,.vg-year b,.vg-year span{display:block}.vg-year small{font-size:9pt;color:#8b7254}.vg-year strong{font:16pt "Noto Serif CJK KR",serif;color:#a24933}.vg-year b{font-size:9.5pt;color:#354c3a}.vg-year span{font-size:9pt;color:#71695c}.vg-year-note{font-size:9pt;line-height:1.5;color:#6f6558;margin-top:2mm}.vg-year-note b{color:#845e40}
@media screen{.visual-guide{padding:14mm 0;margin:10mm 0;border-top:2px solid #d6c8ac} .vg-pillars{margin-left:0}.vg-insights-table{margin-left:0}.vg-year-guide table{margin-left:0}}
`;
