import {test} from 'node:test';import assert from 'node:assert/strict';import {estimateDecades} from '../lib/decades-estimate.ts';
const day=86400000,birth={year:2000,month:2,day:29};
test('3일을 생후 1년으로 환산하고 2월 말일 정책을 적용',()=>{const a=estimateDecades(0,3*day,true,birth);assert.deepEqual(a.minimum,{years:1,months:0,days:0});assert.deepEqual(a.maximum,a.minimum);assert.deepEqual(a.cycles[0].earliest,{year:2001,month:2,day:28});assert.deepEqual(a.cycles[1].earliest,{year:2011,month:2,day:28});});
test('6분 경계에서 민감도 가정이 걸치면 두 가능성을 표시',()=>{const a=estimateDecades(0,6*60000,true,{year:2000,month:1,day:1});assert.deepEqual(a.minimum,{years:0,months:0,days:0});assert.deepEqual(a.maximum,{years:0,months:0,days:1});assert.deepEqual(a.cycles[0],{earliest:{year:2000,month:1,day:1},latest:{year:2000,month:1,day:2}});});
test('역행은 출생 전 절입 시각을 사용',()=>{const a=estimateDecades(3*day,0,false,birth);assert.deepEqual(a.minimum,{years:1,months:0,days:0});});
test('잘못된 순서와 지나치게 먼 절입은 거부',()=>{assert.throws(()=>estimateDecades(0,-day,true,birth));assert.throws(()=>estimateDecades(0,36*day,true,birth));});
