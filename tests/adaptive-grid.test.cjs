'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {plan,trackCount}=require('../components/adaptive-grid.js');
const tile=(widths,heights,preferred=widths[0])=>({widths,heights,preferred});
function valid(tracks,items,placements){
 assert.equal(placements.length,items.length);
 placements.forEach((p,i)=>{
  assert.ok(items[i].widths.includes(p.width));
  assert.equal(p.height,items[i].heights[p.width]);
  assert.ok(p.column>=0&&p.column+p.width<=tracks&&p.row>=1);
  for(let j=0;j<i;j++){
   const a=placements[j];
   assert.ok(p.row>a.row||(p.row===a.row&&p.column>=a.column),'source order');
   assert.ok(p.column>=a.column+a.width||a.column>=p.column+p.width||p.row>=a.row+a.height||a.row>=p.row+p.height,'no overlap');
  }
 });
}
test('track policy uses actual width, gap and preferred readable measure',()=>{
 for(const [w,n] of [[0,1],[320,1],[783,1],[784,2],[1184,3],[1584,4],[2384,6],[3984,10]])assert.equal(trackCount(w,16,384),n);
 assert.equal(trackCount(1183,16,384),2);
 assert.throws(()=>trackCount(100,16,0));
});
test('three-track Dashboard fills third track with bounded tasks before register',()=>{
 const items=[tile([1],{1:80}),tile([1],{1:80}),tile([1,2],{1:60,2:40},2),tile([2],{2:90})];
 const p=plan(3,items);valid(3,items,p);
 assert.deepEqual(p.slice(0,3).map(x=>[x.row,x.column,x.width]),[[1,0,1],[1,1,1],[1,2,1]]);
});
test('four-track Dashboard may use two-track tasks without stretching compact plots',()=>{
 const items=[tile([4],{4:20}),tile([1],{1:50}),tile([1],{1:60}),tile([1,2],{1:55,2:40},2)];
 const p=plan(4,items);valid(4,items,p);
 assert.deepEqual(p.map(x=>[x.row,x.column,x.width]),[[1,0,4],[21,0,1],[21,1,1],[21,2,2]]);
});
test('full-width barrier preserves ordering and starts after preceding tiles',()=>{
 const items=[tile([1],{1:50}),tile([1],{1:70}),tile([3],{3:30}),tile([1],{1:10})];
 const p=plan(3,items);valid(3,items,p);assert.equal(p[2].row,71);assert.equal(p[3].row,101);
});
test('one track, empty input, invalid geometry',()=>{
 assert.deepEqual(plan(1,[]),[]);const items=[tile([1],{1:5}),tile([1],{1:7})];const p=plan(1,items);valid(1,items,p);assert.equal(p[1].row,6);assert.throws(()=>plan(0,items));assert.throws(()=>plan(1,[tile([1],{1:0})]));
});
test('deterministic bounded placement across 400 generated cases',()=>{
 let seed=123456;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 for(let k=0;k<400;k++){
  const n=1+random(10),items=Array.from({length:1+random(30)},()=>{const widths=[...new Set([1+random(n),1+random(n)])];return tile(widths,Object.fromEntries(widths.map(w=>[w,1+random(120)])),widths[0]);});
  const p=plan(n,items);valid(n,items,p);assert.deepEqual(plan(n,items),p);
 }
});
