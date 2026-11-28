/** 가상 입력에 대한 내용 구조·연결 검증. 명리 감수나 실제 해석의 참 여부를 판정하지 않는다. */
import assert from 'node:assert/strict';
import {parseInput,compute} from '../lib/engine.ts';
import {render} from '../lib/report.ts';
const years=[1930,1955,1975,1988,1995,2012,2020],zones=['Asia/Seoul','Asia/Tokyo'],genders=['M','F'];let checked=0;const stems=new Set<string>(),directions=new Set<string>();
for(const year of years)for(let month=1;month<=12;month++)for(const zone of zones)for(const gender of genders){
 const name='가상인물';const input=parseInput({name,gender,calendar:'solar',year,month,day:15,hour:12,minute:0,zone,leap:false,offset:false});const a=compute(input,2026,11),h=render(a);stems.add(a.dayStem);assert.equal(a.pillars.length,4);assert.equal(a.decades.length,9);assert.ok(a.decadeEstimate);directions.add(a.decadeEstimate.forward?'forward':'backward');assert.equal(a.decadeEstimate.cycles.length,9);
 const sections=[...h.matchAll(/<section class="chapter" id="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(sections,['read','chart','self','work','relation','life','sipsin','sinsal','daeun','year','first','second','end']);assert.equal((h.match(/<div class="monthly">/g)||[]).length,24);assert.equal(new Set(a.months.map(m=>m.y+'-'+m.m)).size,24);assert.equal(Object.values(a.dist).reduce((x,y)=>x+y,0),8);assert.ok(h.includes('가상인물님'));assert.match(h,/전문가가 검수한 확정 날짜가 아닙니다/);assert.match(h,/오차의 보증/);assert.match(h,/사주 글자나 오행의 비율로 질병을 진단하거나 치료 결과를 예측할 수 없습니다/);assert.doesNotMatch(h,/undefined|NaN/);checked++;
}
assert.equal(checked,336);assert.equal(stems.size,10);assert.equal(directions.size,2);console.log(JSON.stringify({cases:checked,years,months:'매월 15일 정오',zones,genders,stems:stems.size,directions:[...directions],checks:'구조·연월·오행수·대운 예시·안전 문구·미정의 값',notice:'가상 표본 자동 점검일 뿐 명리 정확성, 실제 문안 품질, 전문가 검수 아님'},null,2));
