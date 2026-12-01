/* Catalog/Classic bridge for the canonical demo appearance preference.
   Compact Shell owns its account-scoped settings and is not overridden. */
(()=>{'use strict';
 if(document.querySelector('.umds-shell-compact'))return;
 const key='umds-preferences:demo',toggle=document.getElementById('glass-toggle'),liquid=document.getElementById('liquid-toggle');
 let appearance='solid',wallpaper='midnight';
 function read(){try{const value=JSON.parse(localStorage.getItem(key));appearance=['glass','liquid'].includes(value?.appearance)?value.appearance:'solid';wallpaper=value?.wallpaper==='prism'?'prism':'midnight';}catch(_){appearance='solid';wallpaper='midnight';}}
 function apply(){document.body.dataset.umdsAppearance=appearance;document.body.dataset.umdsWallpaper=wallpaper;toggle?.setAttribute('aria-pressed',String(appearance!=='solid'));liquid?.setAttribute('aria-pressed',String(appearance==='liquid'));}
 read();if(new URLSearchParams(location.search).get('layout')==='unified')appearance='liquid';apply();
 toggle?.addEventListener('click',()=>{appearance=appearance==='solid'?'glass':'solid';try{let value;try{value=JSON.parse(localStorage.getItem(key));}catch(_){};localStorage.setItem(key,JSON.stringify({...value,appearance}));}catch(_){}apply();});
 liquid?.addEventListener('click',()=>{appearance=appearance==='liquid'?'glass':'liquid';try{let value=JSON.parse(localStorage.getItem(key)||'{}');localStorage.setItem(key,JSON.stringify({...value,appearance}));}catch(_){}apply();});
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();apply();}});
})();
