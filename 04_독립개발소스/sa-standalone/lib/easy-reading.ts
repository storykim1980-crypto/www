import {STEMS,BRANCHES} from './constants.ts';
export const shortStages:Record<string,string>={장생:'새 흐름을 시작',목욕:'변화에 적응',관대:'준비한 것을 드러내기',건록:'스스로 역할 감당',제왕:'활동이 두드러짐',쇠:'속도와 자원 조정',병:'무리한 부분 돌아보기',사:'한 단계를 마무리',묘:'쌓인 것을 보관·정리',절:'방식의 경계와 전환',태:'새 가능성을 준비',양:'시간을 들여 기르기'};

const elementPlain:Record<string,string>={목:'나무',화:'불',토:'흙',금:'쇠',수:'물'};
const characters=Object.fromEntries([...STEMS,...BRANCHES].map(x=>[x.han,`${x.ko}·${elementPlain[x.element]}`]));
/** Only body text is changed. Attribute values, styles, scripts and supplied names are not modified. */
export function explainHanja(html:string,escapedName:string):string{
 const at=html.indexOf('<body>');if(at<0)throw Error('본문을 찾을 수 없습니다.');
 const head=html.slice(0,at),body=html.slice(at);
 const safeName=escapedName.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const namePattern=safeName?new RegExp(`(${safeName})(?=님| ·)`, 'g'):null;
 const parts=body.split(/(<[^>]*>)/g);let isScript=false;
 return head+parts.map(part=>{
  if(part.startsWith('<')){if(/^<script(?:\s|>)/i.test(part))isScript=true;if(/^<\/script/i.test(part))isScript=false;return part;}
  if(isScript)return part;
  const protectedNames:string[]=[];
  if(namePattern)part=part.replace(namePattern,x=>{protectedNames.push(x);return `\uE000${protectedNames.length-1}\uE001`});
  part=part.replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]+/g,word=>`${word}<span class="han-help">(${Array.from(word).map(c=>characters[c]).join(' / ')})</span>`);
  return part.replace(/\uE000(\d+)\uE001/g,(_,n)=>protectedNames[Number(n)]);
 }).join('');
}
const godDescriptions:Record<string,string>={비견:'내 기준과 대등한 관계',겁재:'함께할 때 역할과 분담',식신:'차근차근 만들고 표현하기',상관:'새로운 방법으로 표현하기',정재:'생활 속 돈과 자원 관리',편재:'새 기회와 바깥 자원 살피기',정관:'정해진 약속과 역할',편관:'급한 요청과 책임에 대응하기',정인:'배움과 믿을 만한 도움',편인:'다른 관점을 살피는 배움'};
const terms=[
 ['원국','태어난 때를 바탕으로 만든 사주표'],['기둥·주','천간과 지지 두 글자로 이루어진 세로줄'],
 ['천간','사주 기둥의 위쪽 글자 10가지'],['지지','사주 기둥의 아래쪽 글자 12가지'],
 ['일간','태어난 날 기둥의 위 글자. 비교의 기준'],['월간·일지','월간은 달 기둥의 위 글자, 일지는 날 기둥의 아래 글자'],
 ['오행','글자를 나무·불·흙·쇠·물로 나누는 다섯 분류'],['십성','일간과 다른 글자의 관계에 붙이는 열 가지 이름'],
 ['지장간','지지 안에 들어 있다고 보는 천간 글자'],['십이운성','일간과 지지를 비교해 붙이는 12가지 단계 이름'],
 ['절기','태양의 움직임을 기준으로 계절을 나눈 때'],['입춘','봄이 시작되는 절기. 사주에서 한 해가 바뀌는 기준'],
 ['음양','서로 다른 두 성질을 나누어 보는 전통적인 방법'],['월령','태어난 달 기둥의 아래 글자와 그 계절'],
 ['합·충','두 글자를 연결하거나 마주 보는 관계로 살피는 이름'],['합화','합한 글자가 다른 오행으로 바뀐다고 보는 이론'],
 ['귀인·신살','글자 조합에 붙여 참고하는 보조적인 이름'],['십성군','십성 열 가지를 비겁·식상 등 다섯 묶음으로 나눈 것']
];
export function glossaryGuide():string{
 const cells=terms.map(([w,d])=>`<td><div class="easy-word"><b>${w}</b><span>${d}</span></div></td>`);
 const pairs=Array.from({length:terms.length/2},(_,i)=>`<tr>${cells[i*2]}${cells[i*2+1]}</tr>`).join('');
 const gods=Object.entries(godDescriptions).map(([name,meaning])=>`<div class="easy-god"><b>${name}</b><span>${meaning}</span></div>`);
 const godRows=Array.from({length:5},(_,i)=>`<tr><td>${gods[i*2]}</td><td>${gods[i*2+1]}</td></tr>`).join('');
 const stageLabels=Object.entries(shortStages).map(([k,v])=>`<span><b>${k}</b> ${v}</span>`).join('');
 return `<div class="easy-page"><div class="easy-kicker">처음 읽는 분을 위한 안내 · 01</div><h2>어려운 말, 여기서 먼저 살펴봐요</h2><p>처음부터 다 외울 필요는 없어요. 낯선 말이 나오면 이 페이지로 돌아와 확인하세요.</p><table class="easy-words">${pairs}</table><div class="easy-timeline"><b>시간을 살피는 세 가지 방법</b><div><strong>대운</strong> 약 10년 단위의 큰 흐름 &nbsp; → &nbsp; <strong>연운</strong> 한 해의 흐름 &nbsp; → &nbsp; <strong>월운</strong> 한 달가량의 흐름</div><small>대운 시작 시점은 한 가지 방식으로 추정한 참고값이며, 출생 시간을 모르면 표시하지 않습니다. 한 달도 달력 1일이 아닌 절기를 기준으로 바뀝니다.</small></div></div><div class="easy-page easy-second"><div class="easy-kicker">처음 읽는 분을 위한 안내 · 02</div><h2>십성과 십이운성, 쉽게 보기</h2><p>십성은 비교한 글자에 붙인 이름이에요. 이름만 보고 사람의 성격이나 미래를 단정하지 않습니다.</p><h3>십성 열 가지 · 생활 속 질문의 방향</h3><table class="easy-gods">${godRows}</table><h3>십이운성 열두 가지 · 흐름을 비유한 이름</h3><p>씨앗부터 성장과 정리까지의 여러 장면에 빗대어 읽는 방식입니다. 병·사처럼 걱정되는 이름도 실제 질병이나 죽음을 뜻하지 않습니다.</p><div class="easy-stage">${stageLabels}</div><p class="easy-note">한자 옆의 ‘갑·나무’, ‘자·물’은 이 책에서 읽는 이름과 오행의 쉬운 비유입니다. 한자 사전의 글자 뜻을 풀이한 것이 아닙니다.</p><div class="easy-timeline compact"><b>나의 결과를 읽는 순서</b><div>내 기준 글자 찾기 → 다른 글자와 비교하기 → 관계 이름과 생활 질문 확인하기</div></div></div>`;
}
export const easyCss=`
.han-help{font:9.5pt/1.4 "Noto Sans CJK KR",sans-serif;letter-spacing:0;white-space:normal}.vg-char .han-help,.chart .han .han-help,.element-ledger b .han-help,.months .tile .han-help,.glyphbox .han-help,.decade-card b .han-help{display:block;font:9pt/1.3 "Noto Sans CJK KR",sans-serif;color:inherit}.vg-char .han-help{font-size:9pt}.months .tile .han-help{font-size:9pt}.glyphbox{width:24mm!important}.glyphbox .han-help{font-size:9pt}
.easy-page{break-before:page;padding-top:1mm;color:#293c31}.easy-page h2{font:23pt/1.35 "Noto Serif CJK KR",serif;color:#284437;margin:2mm 0 3mm}.easy-page>p{font-size:10.8pt;line-height:1.6;text-align:left;color:#655f54;margin:0 0 4mm}.easy-kicker{font-size:9pt;color:#a74731;font-weight:bold;letter-spacing:.08em}.easy-words,.easy-gods{width:100%;table-layout:fixed;border-spacing:2mm;margin:0 -2mm}.easy-words td,.easy-gods td{padding:0;vertical-align:top}.easy-word{background:#fbf8f2;border-left:2px solid #b9a274;padding:2.1mm 3mm;min-height:17mm}.easy-word b{font-size:11pt;color:#34513d;display:block}.easy-word span{font-size:9.8pt;line-height:1.45;color:#4b4b40;display:block}.easy-timeline{background:#eaece2;border-left:3px solid #69876b;padding:3mm 4mm;font-size:10pt;line-height:1.6;margin:4mm 0}.easy-timeline b{display:block;color:#31513b}.easy-timeline strong{color:#a1462e}.easy-timeline small{display:block;font-size:9pt;color:#68675c;margin-top:1mm}.easy-page .easy-note{font-size:9.4pt;color:#70695d}.easy-page h3{font:14pt "Noto Serif CJK KR",serif;color:#38523e;margin:3mm 0 1mm}.easy-god{padding:1.4mm 3mm;border-bottom:1px solid #e1d8c9;font-size:10pt}.easy-god b{display:inline-block;width:12mm;color:#a0462e}.easy-god span{color:#3d493e}.easy-stage{font-size:9.7pt;line-height:1.55;display:block}.easy-stage span{display:inline-block;width:49%;padding:0.8mm 0}.easy-stage b{color:#a0462e;margin-right:2mm}.easy-timeline.compact{margin-top:3mm}
@media screen{.easy-page{margin:10mm 0;padding:12mm 0;border-top:2px solid #d6c8ac}}
`;
