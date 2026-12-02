/* Deterministic bounded-lookahead placement. Pure geometry; no DOM reads. */
(function(root){
'use strict';
function plan(tracks, specs) {
 if(!Number.isInteger(tracks)||tracks<1)throw Error('Invalid track count');
 const levels=Array(tracks).fill(1),out=[];
 let row=1,col=0;
 for(let i=0;i<specs.length;i++){
  const spec=specs[i],allowed=[...new Set(spec.widths.map(w=>Math.max(1,Math.min(tracks,w))))];
  const choices=[];
  for(const width of allowed){
   const height=spec.heights[width];
   if(!Number.isFinite(height)||height<1)throw Error("Invalid tile height");
   let earliest=null;
   for(let c=0;c<=tracks-width;c++){
    const y=Math.max(row+(c<col?1:0),...levels.slice(c,c+width));
    if(!earliest||y<earliest.row)earliest={column:c,row:y,width,height};
   }
   const next=levels.slice();
   for(let c=earliest.column;c<earliest.column+width;c++)next[c]=earliest.row+height;
   const hole=levels.slice(earliest.column,earliest.column+width).reduce((a,v)=>a+earliest.row-v,0);
   let nextHole=0;
   if(i+1<specs.length){
    nextHole=Infinity;
    for(const w of specs[i+1].widths.map(v=>Math.max(1,Math.min(tracks,v))))for(let c=0;c<=tracks-w;c++){
     const y=Math.max(earliest.row+(c<earliest.column?1:0),...next.slice(c,c+w));
     nextHole=Math.min(nextHole,next.slice(c,c+w).reduce((a,v)=>a+y-v,0));
    }
   }
   choices.push({...earliest,next,score:hole+nextHole,preference:Math.abs(width-(spec.preferred||allowed[0]))});
  }
  choices.sort((a,b)=>a.score-b.score||a.row-b.row||a.preference-b.preference||a.column-b.column);
  const best=choices[0];
  levels.splice(0,tracks,...best.next);
  row=best.row;col=best.column;
  out.push({column:col,row,width:best.width,height:best.height});
 }
 return out;
}
// Count complete tracks in the actual content box, not the physical display.
function trackCount(width,gap,preferred){
 if(!Number.isFinite(width)||!Number.isFinite(gap)||!Number.isFinite(preferred)||gap<0||preferred<=0)throw Error("Invalid track geometry");
 return Math.max(1,Math.floor((Math.max(0,width)+gap)/(preferred+gap)));
}
const api={plan,trackCount};
if(typeof module==='object'&&module.exports)module.exports=api;
else root.UMDSAdaptiveGrid=api;
})(typeof globalThis==='object'?globalThis:this);
