/* Demo-only filters; do not mutate Seen or attention states. */
(()=>{'use strict';const search=document.getElementById('umdsObjectSearch'),status=document.getElementById('umdsObjectStatus'),result=document.getElementById('umdsObjectResults');if(!search||!status||!result)return;
const rows=[...document.querySelectorAll('#objects tbody tr')];
let frame=0;const schedule=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;apply();});};
function apply(){let n=0;const q=search.value.trim().toLocaleLowerCase('ru');for(const row of rows){const match=(!q||row.textContent.toLocaleLowerCase('ru').includes(q))&&(!status.value||row.cells[2].textContent.trim()===status.value);if(row.hidden===match)row.hidden=!match;if(match)n++;}result.textContent=n+' / '+rows.length+' записей';}
search.addEventListener('input',schedule);status.addEventListener('change',apply);apply();
})();