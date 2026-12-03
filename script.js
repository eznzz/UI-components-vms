/** UMDS Dashboard Template — v0.2.0 */
(function () {
  'use strict';
  const STORAGE_KEY = 'umds-theme';
  function getStoredTheme() { try { return localStorage.getItem(STORAGE_KEY) || localStorage.getItem('vms-theme'); } catch (_) { return null; } }
  function setStoredTheme(theme) { try { localStorage.setItem(STORAGE_KEY, theme); localStorage.setItem('vms-theme', theme); } catch (_) {} }
  function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const toggle = document.getElementById('themeToggle');
    if (icon) icon.className = dark ? 'fa-solid fa-sun icon' : 'fa-solid fa-moon icon';
    if (label) label.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
    if (toggle) toggle.setAttribute('aria-pressed', String(dark));
  }
  function initTheme() {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(stored === 'dark' || (stored !== 'light' && prefersDark));
    if (!document.querySelector('.umds-shell-compact') && !stored) setStoredTheme(document.body.classList.contains('dark') ? 'dark' : 'light');
    const toggle = document.getElementById('themeToggle');
    if (toggle) toggle.addEventListener('click', () => {
      const dark = !document.body.classList.contains('dark');
      applyTheme(dark);
      setStoredTheme(dark ? 'dark' : 'light');
    });
  }
  function initSidebar() {
    const burger = document.getElementById('burger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (!burger || !sidebar || !overlay) return;
    const mobile=window.matchMedia('(max-width: 900px)');
    function sync(){sidebar.inert=mobile.matches&&!sidebar.classList.contains('open');}
    function close(restoreFocus) {
      const wasOpen = sidebar.classList.contains('open');
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      sync();
      if (restoreFocus && wasOpen) burger.focus();
    }
    burger.addEventListener('click', () => {
      const open = sidebar.classList.toggle('open');
      overlay.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      sync();
      if(open)sidebar.querySelector('a')?.focus();
    });
    sync();
    overlay.addEventListener('click', () => close(true));
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a') && mobile.matches) close(true);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) close(true);
    });
    window.addEventListener('resize', () => { if (!mobile.matches) close(false); else sync(); });
  }
  function initUserMenu() {
    const menu = document.getElementById('userMenu');
    const trigger = document.getElementById('userTrigger');
    if (!menu || !trigger) return;
    function close(restoreFocus) {
      const wasOpen = menu.classList.contains('open');
      menu.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && wasOpen) trigger.focus();
    }
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) close(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) close(true); });
  }

  // Canonical reusable shell controller; account data is supplied by the host.
  function initCompactShell() {
    const root = document.querySelector('.umds-shell-compact');
    if (!root || root.dataset.umdsShellReady === 'true') return;
    root.dataset.umdsShellReady = 'true';
    const rail = root.querySelector('.sidebar'), toggle = root.querySelector('.umds-rail-toggle');
    const burger = root.querySelector('.umds-mobile-burger'), overlay = root.querySelector('.umds-mobile-overlay');
    const main = root.querySelector('.main'), nav = root.querySelector('.sidebar__nav');
    if (!rail || !toggle || !burger || !overlay || !main || !nav) return;
    const mq = matchMedia('(max-width: 767px)');
    const key = () => 'umds-sidebar-mode:' + encodeURIComponent(root.dataset.umdsAccount || 'demo');
    let mode = 'expanded', opened = false;
    const load = () => { try { mode = localStorage.getItem(key()) === 'collapsed' ? 'collapsed' : 'expanded'; } catch (_) { mode = 'expanded'; } };
    let labelFrame = 0;
    function measureLabels() {
      if(labelFrame || mq.matches || mode === 'collapsed') return;
      labelFrame = requestAnimationFrame(() => { labelFrame=0; measureLabelsNow(); });
    }
    function measureLabelsNow() {
      if(mq.matches || mode === 'collapsed') return;
      const labels = [...nav.querySelectorAll('.umds-nav-label')];
      const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
      if (!ctx || !labels.length || mq.matches || mode === 'collapsed') return;
      let width = 0;
      for (const label of labels) {
        const style = getComputedStyle(label);
        ctx.font = '600 ' + style.fontSize + ' ' + style.fontFamily;
        width = Math.max(width,ctx.measureText(label.textContent.trim()).width);
      }
      const first = nav.querySelector('a[href]'), horizontal = el => {
        const s = getComputedStyle(el);
        return parseFloat(s.paddingLeft) + parseFloat(s.paddingRight);
      };
      const required = Math.ceil((width + horizontal(rail) + horizontal(nav) + (first ? horizontal(first) : 0) + 4) / 4) * 4;
      const next = required + 'px';
      if(root.style.getPropertyValue('--umds-rail-label-width') !== next) root.style.setProperty('--umds-rail-label-width', next);
    }
    function setMode(value, persist = true) {
      mode = value === 'collapsed' ? 'collapsed' : 'expanded';
      root.dataset.railMode = mode;
      measureLabels();
      toggle.setAttribute('aria-expanded', String(mode === 'expanded'));
      toggle.setAttribute('aria-label', mode === 'expanded' ? 'Свернуть меню' : 'Развернуть меню');
      toggle.querySelector('i').className = 'fa-solid fa-chevron-' + (mode === 'expanded' ? 'left' : 'right');
      if (persist) {
        try { localStorage.setItem(key(), mode); } catch (_) {}
        root.dispatchEvent(new CustomEvent('umds:sidebar-mode-change', {bubbles:true,detail:{mode,account:root.dataset.umdsAccount||'demo'}}));
      }
    }
    function count() {
      const safe=n=>Number.isSafeInteger(Number(n))&&Number(n)>0?Number(n):0;
      const attention=safe(root.dataset.umdsUnread);
      let activity={};try{const parsed=JSON.parse(root.dataset.umdsActivity||'{}');if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))activity=parsed;}catch(_){}
      root.querySelectorAll('[data-umds-count]').forEach(b=>{
        const urgent=b.dataset.countKind==='attention', id=b.dataset.umdsCount;
        const n=urgent?attention:safe(Object.hasOwn(activity,id)?activity[id]:0);
        b.hidden=n===0;b.textContent=n>9?'9+':String(n);b.closest('.umds-nav-glyph')?.classList.toggle('has-count',n>0);
        const link=b.closest('a');if(link){const label=link.querySelector('.umds-nav-label')?.textContent.trim()||'Центр уведомлений';link.setAttribute('aria-label',label+(urgent?', требуют внимания: ':', новые события: ')+n);}
      });
      root.querySelectorAll('[data-umds-unread-total]').forEach(el=>el.textContent=String(attention));
      burger.setAttribute('aria-label',opened?'Закрыть меню':'Открыть меню');
    }
    function drawer(value, restore = false) {
      opened = mq.matches && !!value;
      root.dataset.drawerOpen = String(opened);
      rail.inert = mq.matches && !opened;
      main.inert = opened;
      overlay.hidden = !opened;
      burger.setAttribute('aria-expanded',String(opened));
      burger.querySelector('i').className = 'fa-solid fa-' + (opened?'xmark':'bars');
      if (!opened) {
        const menu=root.querySelector('#userMenu');
        menu?.classList.remove('open');
        root.querySelector('#userTrigger')?.setAttribute('aria-expanded','false');
      }
      count();
      if (opened) nav.querySelector('a[href]')?.focus({preventScroll:true});
      else if (restore && mq.matches) burger.focus({preventScroll:true});
    }
    load(); setMode(mode,false); drawer(false);
    toggle.addEventListener('click',()=>setMode(mode==='collapsed'?'expanded':'collapsed'));
    burger.addEventListener('click',()=>drawer(!opened,opened));
    overlay.addEventListener('click',()=>drawer(false,true));
    root.querySelector('.umds-mobile-notifications')?.addEventListener('click',()=>{if(opened)drawer(false);});
    rail.addEventListener('click',e=>{
      if(!opened) return;
      const link=e.target.closest('a[href]');
      if(!link || e.defaultPrevented || e.button!==0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Native fragment navigation can move focus after click. Complete the same-document
      // navigation before closing, so the Burger receives and retains focus.
      if(link.hash && link.origin===location.origin && link.pathname===location.pathname && link.search===location.search && !link.target){
        e.preventDefault();
        const hash=link.hash;
        if(location.hash!==hash) location.hash=hash;
        drawer(false,true);
        requestAnimationFrame(()=>{if(mq.matches&&!opened)burger.focus({preventScroll:true});});
      }else drawer(false,true);
    });
    root.addEventListener('keydown',e=>{
      if (!opened) return;
      if(e.key==='Escape'){if(root.querySelector('#userMenu.open'))return; e.preventDefault();drawer(false,true);}
      if(e.key==='Tab'){
        const focusable=[burger,root.querySelector('.umds-mobile-notifications'),...rail.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled)')].filter(el=>el&&el.getClientRects().length && getComputedStyle(el).visibility!=='hidden');
        const first=focusable[0],last=focusable[focusable.length-1];
        if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
      }
    });
    mq.addEventListener('change',()=>{drawer(false);measureLabels();});
    window.addEventListener('resize',measureLabels);
    root.addEventListener('umds:preferences-change',measureLabels);
    document.fonts?.ready.then(measureLabels);
    document.fonts?.addEventListener('loadingdone',measureLabels);
    new MutationObserver(measureLabels).observe(nav,{childList:true,subtree:true,characterData:true});
    window.addEventListener('storage',e=>{if(e.key===key()){load();setMode(mode,false);}});
    new MutationObserver(records=>{
      if(records.some(r=>r.attributeName==='data-umds-account')){load();setMode(mode,false);drawer(false);}
      count();
    }).observe(root,{attributes:true,attributeFilter:['data-umds-account','data-umds-unread','data-umds-activity']});
    root.addEventListener('umds:sidebar-mode-set',e=>setMode(e.detail?.mode,false));
  }

  function initPersonalization() {
    const root=document.querySelector('.umds-shell-compact');
    if(!root || !document.getElementById('umdsThemePanel')) return;
    const $=id=>document.getElementById(id), menu=$('userMenu'), trigger=$('userTrigger'), list=menu.querySelector('.user-menu__list');
    const popup=$('umdsNotificationPopup'), bells=[...root.querySelectorAll('[data-umds-center]')], mq=matchMedia('(prefers-color-scheme: dark)');
    const key=()=> 'umds-preferences:'+encodeURIComponent(root.dataset.umdsAccount||'demo');
    let prefs, anchor=null, nested=null;
    const valid=(v,values,fallback)=>values.includes(v)?v:fallback;
    function load(){
      let stored=null;try{stored=JSON.parse(localStorage.getItem(key()));}catch(_){}
      const legacy=(root.dataset.umdsAccount||'demo')==='demo'?getStoredTheme():null;
      prefs={theme:valid(stored?.theme,['light','dark','auto'],valid(legacy,['light','dark'],'auto')),appearance:['glass','liquid'].includes(stored?.appearance)?'liquid':'solid',typography:valid(stored?.typography,['small','standard','large'],legacy?'large':'standard'),wallpaper:valid(stored?.wallpaper,['midnight','aurora','pietra'],stored?.wallpaper?'aurora':'midnight')};
      if(stored && (stored.appearance!==prefs.appearance||stored.wallpaper!==prefs.wallpaper))try{localStorage.setItem(key(),JSON.stringify({...stored,...prefs}));}catch(_){}
    }
    function apply(){
      applyTheme(prefs.theme==='dark'||(prefs.theme==='auto'&&mq.matches));
      document.body.dataset.umdsAppearance=prefs.appearance;
      document.body.dataset.umdsWallpaper=prefs.wallpaper;
      document.body.dataset.umdsTypography=prefs.typography;
      root.querySelectorAll('input[name=umds-theme-choice]').forEach(el=>el.checked=el.value===prefs.theme);
      root.querySelectorAll('input[name=umds-type-choice]').forEach(el=>el.checked=el.value===prefs.typography);
      $('umdsGlass').checked=prefs.appearance==='liquid';
      $('umdsWallpaperPicker').hidden=prefs.appearance!=='liquid';
      $('umdsWallpaperName').textContent=({aurora:'Aurora Flow',midnight:'Midnight Depth',pietra:'Pietra Noctis'})[prefs.wallpaper];
      root.dispatchEvent(new CustomEvent('umds:preferences-change',{detail:{...prefs},bubbles:true}));
    }
    function save(){try{localStorage.setItem(key(),JSON.stringify(prefs));}catch(_){} apply();}
    function panel(id,focus=true){
      nested=id;list.hidden=!!id;
      for(const name of ['umdsThemePanel','umdsProfilePanel'])$(name).hidden=name!==id;
      if(focus)(id==='umdsThemePanel'?$(id).querySelector('h3'):id?$(id).querySelector('button'):$('umdsThemeOpen')).focus();
    }
    function closeActions(restore=false){
      $('umdsPopupActions').hidden=true;$('umdsPopupMore').setAttribute('aria-expanded','false');
      if(restore)$('umdsPopupMore').focus();
    }
    function closePopup(restore=false){
      if(popup.hidden)return;
      popup.hidden=true;bells.forEach(b=>b.setAttribute('aria-expanded','false'));
      closeActions();
      if(restore)anchor?.focus();anchor=null;
    }
    function position(){
      if(popup.hidden||!anchor)return;
      const rect=anchor.getBoundingClientRect();
      const top=Math.max(8,rect.bottom+8);
      popup.style.maxHeight=Math.max(0,innerHeight-top-8)+'px';
      // Anchor the right edge, not the measured left edge: max-content growth must
      // remain inside the viewport even before a ResizeObserver delivery.
      const viewport=document.documentElement.clientWidth;
      popup.style.left='auto';
      popup.style.right=Math.max(8,viewport-rect.right)+'px';
      popup.style.top=top+'px';
    }
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(position).observe(popup);
    bells.forEach(b=>b.addEventListener('click',e=>{
      e.preventDefault();
      if(!popup.hidden&&anchor===b){closePopup(true);return;}
      menu.classList.remove('open');trigger.setAttribute('aria-expanded','false');panel(null,false);
      anchor=b;popup.hidden=false;bells.forEach(el=>el.setAttribute('aria-expanded',String(el===b)));position();$('umdsPopupMore').focus();
    }));
    trigger.addEventListener('click',()=>{closePopup();panel(null,false);});
    $('umdsThemeOpen').addEventListener('click',()=>panel('umdsThemePanel'));
    $('umdsProfileOpen').addEventListener('click',()=>panel('umdsProfilePanel'));
    root.querySelectorAll('[data-umds-back]').forEach(b=>b.addEventListener('click',()=>{const previous=nested;panel(null,false);$(previous==='umdsProfilePanel'?'umdsProfileOpen':'umdsThemeOpen').focus();}));
    $('umdsPopupClose').addEventListener('click',()=>closePopup(true));
    $('umdsAllNotifications').addEventListener('click',()=>closePopup());
    root.addEventListener('umds:notification-opened',()=>closePopup());
    $('umdsPopupMore').addEventListener('click',()=>{const actions=$('umdsPopupActions');if(!actions.hidden){closeActions(true);return;}actions.hidden=false;$('umdsPopupMore').setAttribute('aria-expanded','true');$('umdsSeenAll').focus();});
    document.addEventListener('click',e=>{if(!popup.contains(e.target)&&!bells.some(b=>b.contains(e.target)))closePopup();else if(!$('umdsPopupActions').hidden&&!$('umdsPopupActions').contains(e.target)&&!$('umdsPopupMore').contains(e.target))closeActions();});
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape')return;
      if(!popup.hidden){e.preventDefault();e.stopPropagation();if(!$('umdsPopupActions').hidden)closeActions(true);else closePopup(true);}
      else if(menu.classList.contains('open')&&nested){e.preventDefault();e.stopPropagation();const previous=nested;panel(null,false);$(previous==='umdsProfilePanel'?'umdsProfileOpen':'umdsThemeOpen').focus();}
    },true);
    function cycleWallpaper(direction){if(prefs.appearance!=='liquid')return;const options=['midnight','aurora','pietra'];prefs.wallpaper=options[(options.indexOf(prefs.wallpaper)+direction+options.length)%options.length];save();}
    $('umdsWallpaperPrev').addEventListener('click',()=>cycleWallpaper(-1));
    $('umdsWallpaperNext').addEventListener('click',()=>cycleWallpaper(1));
    root.addEventListener('change',e=>{
      if(e.target.name==='umds-theme-choice')prefs.theme=e.target.value;
      else if(e.target.name==='umds-type-choice')prefs.typography=e.target.value;
      else if(e.target===$('umdsGlass'))prefs.appearance=e.target.checked?'liquid':'solid';
      else return;save();
    });
    mq.addEventListener('change',()=>{if(prefs.theme==='auto')apply();});
    window.addEventListener('storage',e=>{if(e.key===key()||e.key===null){load();apply();}});
    new MutationObserver(()=>{load();apply();closePopup();}).observe(root,{attributes:true,attributeFilter:['data-umds-account']});
    window.addEventListener('resize',()=>closePopup());
    root.querySelector('.umds-mobile-burger').addEventListener('click',()=>closePopup());
    load();apply();
  }
  function init() { initTheme(); initSidebar(); initUserMenu(); initCompactShell(); initPersonalization(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('storage', e => { if (!document.querySelector('.umds-shell-compact') && (e.key === STORAGE_KEY || e.key === 'vms-theme')) applyTheme(e.newValue === 'dark'); });
})();