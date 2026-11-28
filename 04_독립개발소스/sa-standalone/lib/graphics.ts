import type {Bundle} from './engine.ts';
import {godGroup} from './personal-content.ts';
const e=(s:unknown)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const colors:Record<string,string>={목:'#68866b',화:'#b95d4a',토:'#ad8c4d',금:'#777f86',수:'#496b7c'};
const keywords:Record<string,string>={목:'성장과 시작',화:'표현과 활동',토:'조율과 유지',금:'선택과 정리',수:'관찰과 흐름'};
/** Counts only: do not convert natal symbols into claims about ability or future outcomes. */
export function elementGraphic(a:Bundle){
 const names=['목','화','토','금','수'],total=Object.values(a.dist).reduce((s,n)=>s+n,0);
 const points=(ratio:number[])=>ratio.map((v,i)=>{const angle=-Math.PI/2+i*2*Math.PI/5;return `${(110+72*v*Math.cos(angle)).toFixed(1)},${(108+72*v*Math.sin(angle)).toFixed(1)}`}).join(' ');
 const grid=[.25,.5,.75,1].map(v=>`<polygon points="${points(names.map(()=>v))}" fill="none" stroke="#d9cdbb" stroke-width="1"/>`).join('');
 const axes=names.map((n,i)=>{let angle=-Math.PI/2+i*2*Math.PI/5,x=110+72*Math.cos(angle),y=108+72*Math.sin(angle);let lx=110+91*Math.cos(angle),ly=108+91*Math.sin(angle);return `<line x1="110" y1="108" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#d9cdbb"/><text x="${lx.toFixed(1)}" y="${(ly+4).toFixed(1)}" text-anchor="middle" fill="${colors[n]}" font-size="12" font-weight="bold">${n}</text>`}).join('');
 const ratios=names.map(n=>a.dist[n]/total),poly=points(ratios);
 const counts=names.map(n=>`${n} ${a.dist[n]}글자`).join(', ');
 const bars=names.map(n=>{let pct=a.dist[n]/total*100;return `<div class="visual-row"><span class="visual-name"><b style="color:${colors[n]}">${n}</b> <small>${keywords[n]}</small></span><span class="visual-track"><span style="width:${pct.toFixed(2)}%;background:${colors[n]}"></span></span><span class="visual-number">${a.dist[n]} / ${total}</span></div>`}).join('');
 const pieces=a.pillars.flatMap(p=>[{label:`${p.label} 천간`,han:p.stem.han,ko:p.s,element:p.stem.element},{label:`${p.label} 지지`,han:p.branch.han,ko:p.b,element:p.branch.element}]);
 const ledger=`<div class="element-ledger-title">어느 자리에서 셌을까요?</div><table class="element-ledger"><tr>${pieces.map(z=>`<td><small>${e(z.label)}</small><b style="color:${colors[z.element]}">${e(z.han)}</b><span>${e(z.ko)} · ${e(z.element)}</span></td>`).join('')}</tr></table>`;

 return `<figure class="visual-box"><div class="visual-kicker">나의 명식 · 오행 그래픽</div><h2>다섯 기운을 한눈에</h2><p class="visual-lead">원국에 보이는 천간과 지지 ${total}글자를 각각 한 번씩 세었습니다.</p><table class="visual-table"><tr><td class="visual-art"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="오행 글자 수: ${e(counts)}"><polygon points="${points(names.map(()=>1))}" fill="#f7f1e7"/>${grid}${axes}<polygon points="${poly}" fill="#68866b" fill-opacity=".32" stroke="#476a51" stroke-width="2.2"/></svg></td><td class="visual-data">${bars}</td></tr></table>${ledger}<figcaption>각 축과 막대의 끝은 전체 ${total}글자(100%)입니다. 지지 속 글자(지장간)와 계절에 따른 비중은 포함하지 않으며, 높고 낮음은 능력·건강·행운 점수가 아닙니다.</figcaption></figure>`;
}
export function relationshipGraphic(a:Bundle){
 const order=['비겁','식상','재성','관성','인성'];const labels:Record<string,string>={비겁:'나와 동료',식상:'표현과 결과',재성:'자원과 관리',관성:'역할과 책임',인성:'배움과 도움'};
 const units=a.pillars.flatMap(p=>[...(p.key==='day'?[]:[p.god]),p.branchGod]);let counts=Object.fromEntries(order.map(n=>[n,units.filter(u=>godGroup[u]===n).length]));
 return `<figure class="visual-box relations-figure"><div class="visual-kicker">나의 명식 · 십성 그래픽</div><h2>나와 다른 글자의 관계</h2><p class="visual-lead">일간을 제외한 천간과 지지의 대표 글자 ${units.length}개를 다섯 관계로 분류했습니다.</p><div class="relation-bars">${order.map(n=>`<div class="relation-row"><b>${n}</b><span class="relation-caption">${labels[n]}</span><span class="relation-track"><span style="width:${(counts[n]/units.length*100).toFixed(2)}%"></span></span><strong>${counts[n]}개</strong></div>`).join('')}</div><figcaption>일간은 비교 기준이므로 세지 않습니다. 지지의 지장간 전체가 아닌 대표 글자만 사용했습니다. 0개는 관련 능력이나 사람이 없다는 뜻이 아닙니다.</figcaption></figure>`;
}
