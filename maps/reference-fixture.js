/* Fictional geographic-coordinate fixture. Not real geography or live data. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.UMDSMapFixture=api;})(globalThis,function(){
"use strict";
const objects=[
 {id:"OBJ-01",title:"Station A",status:"success",kind:"point",category:"Station",lat:.022,lng:-.038,symbol:"✓"},
 {id:"OBJ-02",title:"Mobile B",status:"success",kind:"directional",category:"Mobile",lat:-.008,lng:-.016,heading:84,symbol:""},
 {id:"OBJ-03",title:"Event C",status:"warning",kind:"event",category:"Event",lat:.024,lng:.035,symbol:"!"},
 {id:"OBJ-04",title:"Sensor D",status:"offline",kind:"point",category:"Sensor",lat:-.014,lng:.025,symbol:"−"},
 ...Array.from({length:12},(_,i)=>({id:"GROUP-"+String(i+1).padStart(2,"0"),title:"Object "+String(i+1).padStart(2,"0"),status:"default",kind:"point",category:"Station",lat:-.029+(i%3)*.0007,lng:.046+Math.floor(i/3)*.0007,symbol:"",clustered:true}))
];
const history=[
 {lat:-.028,lng:-.042,time:"2026-11-30T12:00:00Z",speed:0,course:0},
 {lat:-.006,lng:-.022,time:"2026-11-30T12:15:00Z",speed:12,course:42},
 {lat:-.021,lng:.005,time:"2026-11-30T12:30:00Z",speed:9,course:116},
 {lat:.001,lng:.022,time:"2026-11-30T12:45:00Z",speed:10,course:38}
];
const planned=[[.001,.022],[-.023,.038],[-.012,.05]];
const zone=[[.033,.008],[.029,.046],[.005,.042],[.009,.012]];
const land=[
 [[.1,-.2],[.1,-.002],[.032,-.017],[.014,-.005],[.003,-.026],[-.013,-.049],[-.025,-.063],[-.1,-.2]],
 [[.1,.2],[.1,.032],[.039,.026],[.024,.045],[.003,.031],[-.016,.052],[-.033,.072],[-.1,.2]]
];
const roads=[[[.054,-.07],[.024,-.035],[.044,-.009]],[[-.024,-.07],[-.008,-.045],[.003,-.026]],[[.064,.045],[.018,.048],[.011,.085]],[[-.04,.074],[-.002,.059],[.015,.087]]];
function historyFor(id){if(id==="OBJ-02")return history.slice();const o=objects.find(x=>x.id===id);if(!o||o.status==="warning"||o.clustered)return [];return [{lat:o.lat,lng:o.lng,time:"2026-11-30T12:45:00Z",speed:0,course:0}];}
function period(from,to,id="OBJ-02"){const a=Date.parse(from),b=Date.parse(to);return Number.isFinite(a)&&Number.isFinite(b)&&a<b?historyFor(id).filter(p=>{const t=Date.parse(p.time);return t>=a&&t<=b;}):[];}
return {objects,history,planned,zone,land,roads,period,historyFor};
});