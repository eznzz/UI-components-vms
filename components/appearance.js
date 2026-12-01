/* Catalog/Classic bridge for the canonical demo appearance preference.
   Compact Shell owns its account-scoped settings and is not overridden. */
(()=>{'use strict';
 if(document.querySelector('.umds-shell-compact'))return;
 const key='umds-preferences:demo',toggle=document.getElementById('glass-toggle');
 let appearance='solid',wallpaper='midnight';
 function read(){try{const value=JSON.parse(localStorage.getItem(key));appearance=value?.appearance==='glass'?'glass':'solid';wallpaper=value?.wallpaper==='prism'?'prism':'midnight';}catch(_){appearance='solid';wallpaper='midnight';}}
 function apply(){document.body.dataset.umdsAppearance=appearance;document.body.dataset.umdsWallpaper=wallpaper;toggle?.setAttribute('aria-pressed',String(appearance==='glass'));}
 read();apply();
 toggle?.addEventListener('click',()=>{appearance=appearance==='glass'?'solid':'glass';try{let value;try{value=JSON.parse(localStorage.getItem(key));}catch(_){};localStorage.setItem(key,JSON.stringify({...value,appearance}));}catch(_){}apply();});
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();apply();}});
})();
