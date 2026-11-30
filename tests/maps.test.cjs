const assert=require("node:assert/strict");const api=require("../components/map.js");const adapter=require("../maps/adapters/leaflet.js");assert.equal(api.normalizeStatus("warning"),"warning");assert.equal(api.normalizeStatus("invalid"),"unknown");for(const [lat,lon] of [[0,0],[90,180],[-90,-180],[0,42]])assert.equal(api.validCoordinate(lat,lon),true);for(const [lat,lon] of [[91,0],[0,181],[NaN,0],["0",0],[null,0]])assert.equal(api.validCoordinate(lat,lon),false);assert.throws(()=>adapter.connect(null),TypeError);console.log("Map presentation contracts passed");
const fixture=require("../maps/reference-fixture.js"),reference=require("../maps/reference-engine.js");assert.equal(fixture.objects.length,16);assert.equal(fixture.history[0].speed,0);assert.equal(fixture.history[0].course,0);assert.equal(fixture.period("2026-11-30T12:00:00Z","2026-11-30T12:15:00Z").length,2);assert.deepEqual(fixture.period("2026-11-30T13:00:00Z","2026-11-30T14:00:00Z"),[]);const store=reference.layerStore({route:{visible:true,points:[[0,0],[1,1]]}});const copy=store.get("route");copy.points[0][0]=5;assert.equal(store.get("route").points[0][0],0);store.visible("route",false);const saved=store.remove("route");assert.equal(store.get("route"),null);store.set("route",saved);store.visible("route",true);assert.equal(store.get("route").visible,true);console.log("Reference fixture and independent spatial layer store passed");

const placement=api.placeOverlay({width:800,height:500,anchor:{x:400,y:200},size:{w:240,h:140},obstacles:[{x:430,y:0,w:370,h:500}]});assert.equal(placement.side,"left");assert.equal(api.placeOverlay({width:200,height:100,anchor:{x:100,y:50},size:{w:240,h:140}}),null);assert.equal(api.placeOverlay({width:800,height:500,anchor:{x:-1,y:200},size:{w:240,h:140}}),null);console.log("Overlay collision and fallback contracts passed");

/* Async provider lifecycle is tested without DOM, engine, timers for race order, or real transport. */
const dataState=require("../maps/data-state.js"),mockProvider=require("../maps/reference-provider.js");
const snapshot=(objects=fixture.objects,extra={})=>({objects,observedAt:"2026-11-30T12:45:00Z",completeness:"complete",...extra});
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};
async function testDataState(){
 let now=Date.parse("2026-11-30T12:45:00Z"),calls=[],events=[];
 const p=dataState.create({provider:{load(args){const d=deferred();calls.push({...args,...d});return d.promise;}},now:()=>now,staleAfterMs:60000});
 const unsub=p.subscribe(s=>events.push(s.status));assert.equal(p.getState().status,"idle");
 const first=p.load();assert.equal(p.getState().status,"loading");assert.equal(p.refresh(),first);await Promise.resolve();assert.equal(calls.length,1);assert.equal(calls[0].reason,"initial");
 const second=p.refresh({supersede:true});await Promise.resolve();assert.equal(calls[0].signal.aborted,true);assert.equal(calls.length,2);
 calls[1].resolve(snapshot([{id:"zero",lat:0,lng:0,course:0,speed:0}]));assert.equal((await second).outcome,"success");assert.equal((await first).outcome,"cancelled");
 calls[0].resolve(snapshot());await Promise.resolve();assert.equal(p.getState().snapshot.objects[0].id,"zero");assert.equal(p.getState().revision,2);
 const copy=p.getState();copy.snapshot.objects[0].lat=30;assert.equal(p.getState().snapshot.objects[0].lat,0);
 assert.equal(p.getState().lastSuccessAt,"2026-11-30T12:45:00.000Z");now+=60000;assert.equal(p.recheckFreshness().status,"stale");
 const failure=p.refresh();await Promise.resolve();calls[2].reject(Object.assign(new Error("private detail"),{code:"offline"}));assert.equal((await failure).outcome,"offline");
 assert.equal(p.getState().status,"offline");assert.equal(p.getState().freshness,"stale");assert.equal(p.getState().snapshot.objects[0].speed,0);assert.deepEqual(p.getState().error,{code:"offline"});assert.equal(p.getState().lastSuccessAt,"2026-11-30T12:45:00.000Z");
 const partial=p.retry();await Promise.resolve();assert.equal(calls[3].reason,"retry");calls[3].resolve(snapshot([],{completeness:"partial"}));assert.equal((await partial).outcome,"success");assert.equal(p.getState().status,"partial");assert.equal(p.getState().availability,"unknown");assert.equal(p.getState().lastComplete.objects[0].id,"zero");
 const empty=p.refresh();await Promise.resolve();calls[4].resolve(snapshot([],{observedAt:new Date(now).toISOString()}));await empty;assert.equal(p.getState().status,"empty");assert.equal(p.getState().availability,"empty");
 const bad=p.refresh();await Promise.resolve();calls[5].resolve(snapshot([{id:"x",lat:91,lng:0}]));assert.equal((await bad).outcome,"error");assert.equal(p.getState().availability,"empty");
 const cancelled=p.refresh();await Promise.resolve();assert.equal(p.cancel(),true);assert.equal(calls[6].signal.aborted,true);assert.equal((await cancelled).outcome,"cancelled");assert.equal(p.getState().status,"empty");
 const other=dataState.create({provider:mockProvider.create({fixture}),now:()=>now});assert.equal(other.getState().status,"idle");await other.load();assert.equal(other.getState().snapshot.objects.length,16);
 const before=events.length;unsub();const dying=p.refresh();await Promise.resolve();assert.equal(events.length,before);p.destroy();p.destroy();assert.equal(calls[7].signal.aborted,true);assert.equal((await dying).outcome,"cancelled");calls[7].resolve(snapshot());assert.equal((await p.refresh()).outcome,"destroyed");assert.equal(p.getState().status,"destroyed");assert.equal(other.getState().status,"ready");other.destroy();
 assert.throws(()=>dataState.normalizeSnapshot(snapshot([{id:"x",lat:0,lng:0},{id:"x",lat:1,lng:1}])),TypeError);assert.throws(()=>dataState.normalizeSnapshot(snapshot([],{observedAt:"no date"})),TypeError);
 const scripted=dataState.create({provider:mockProvider.create({fixture,steps:[{error:"offline"},{snapshot:snapshot([])}]}),now:()=>now});await scripted.load();assert.equal(scripted.getState().status,"offline");await scripted.retry();assert.equal(scripted.getState().status,"empty");scripted.destroy();
 const initial=dataState.create({provider:mockProvider.create({fixture}),initialSnapshot:snapshot(),now:()=>now});assert.equal(initial.getState().status,"ready");assert.equal(initial.getState().lastSuccessAt,null);initial.destroy();
 console.log("Async map data state, latest request, freshness, cancellation and mock contracts passed");
}
testDataState().catch(error=>{console.error(error);process.exitCode=1;});
