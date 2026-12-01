/* Catalog only. Shared script.js handles theme and profile disclosure. */
(()=>{'use strict';const root=document.querySelector('.umds-shell-compact');if(!root)return;
const links=[...root.querySelectorAll('.sidebar__nav a')],width=document.getElementById('compact-width');
const current=()=>{const hash=location.hash;const selected=links.find(a=>a.hash===hash)||links[0];links.forEach(a=>{a.classList.toggle('active',a===selected);if(a===selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})};
window.addEventListener('hashchange',current);current();
width.value=String(Math.round(root.querySelector('.sidebar').getBoundingClientRect().width*16/parseFloat(getComputedStyle(document.documentElement).fontSize))); 
width.addEventListener('change',()=>{if(['64','80','96'].includes(width.value))root.style.setProperty('--sidebar-w',Number(width.value)/16+'rem')});
root.querySelectorAll('.user-menu__list a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('userTrigger').click()}));
})();
