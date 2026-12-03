/* Canonical catalog preferences; legacy Glass migrates to Liquid, Solid remains the default. */
(()=>{'use strict';
 if(document.querySelector('.umds-shell-compact'))return;
 const key='umds-preferences:demo',mq=matchMedia('(prefers-color-scheme: dark)'),toggle=document.getElementById('theme-toggle'),label=document.getElementById('theme-label');
 let prefs;
 function read(){let stored={},legacy=null;try{stored=JSON.parse(localStorage.getItem(key)||'{}')||{};legacy=localStorage.getItem('umds-theme')||localStorage.getItem('vms-theme');}catch(_){}
 prefs={...stored,theme:['light','dark','auto'].includes(stored.theme)?stored.theme:['light','dark'].includes(legacy)?legacy:'auto',appearance:['glass','liquid'].includes(stored.appearance)?'liquid':'solid',wallpaper:['midnight','aurora','pietra'].includes(stored.wallpaper)?stored.wallpaper:stored.wallpaper?'aurora':'midnight',typography:['small','standard','large'].includes(stored.typography)?stored.typography:'standard'};
 }
 function apply(){const dark=prefs.theme==='dark'||(prefs.theme==='auto'&&mq.matches);document.body.classList.toggle('dark',dark);document.body.dataset.umdsAppearance=prefs.appearance;document.body.dataset.umdsLayout='unified';document.body.dataset.umdsWallpaper=prefs.wallpaper;document.body.dataset.umdsTypography=prefs.typography;toggle?.setAttribute('aria-pressed',String(dark));if(label)label.textContent=dark?'Светлая тема':'Тёмная тема';const select=document.getElementById('umdsCatalogTheme');if(select)select.value=prefs.theme;const glass=document.getElementById('glass-toggle');if(glass)glass.checked=prefs.appearance==='liquid';const wallpaper=document.getElementById('umdsCatalogWallpaper');if(wallpaper){wallpaper.value=prefs.wallpaper;wallpaper.disabled=prefs.appearance!=='liquid';}try{localStorage.setItem('umds-theme',dark?'dark':'light');localStorage.setItem('vms-theme',dark?'dark':'light');}catch(_){}}
 function save(){try{localStorage.setItem(key,JSON.stringify(prefs));}catch(_){}apply();}
 read();save();document.getElementById('glass-toggle')?.addEventListener('change',e=>{prefs.appearance=e.target.checked?'liquid':'solid';save();});toggle?.addEventListener('click',()=>{prefs.theme=document.body.classList.contains('dark')?'light':'dark';save();});document.getElementById('umdsCatalogTheme')?.addEventListener('change',e=>{prefs.theme=e.target.value;save();});
 document.getElementById('umdsCatalogWallpaper')?.addEventListener('change',e=>{prefs.wallpaper=e.target.value;save();});
 mq.addEventListener('change',()=>{if(prefs.theme==='auto')apply();});window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();apply();}});
})();
