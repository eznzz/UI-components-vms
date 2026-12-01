/* Catalog only. Shared script.js handles theme and profile disclosure. */
(()=>{'use strict';const root=document.querySelector('.umds-shell-compact');if(!root)return;
const links=[...root.querySelectorAll('.sidebar__nav a')];
const current=()=>{const hash=location.hash;const selected=links.find(a=>a.hash===hash)||links[0];links.forEach(a=>{a.classList.toggle('active',a===selected);if(a===selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})};
window.addEventListener('hashchange',current);current();
root.querySelectorAll('.user-menu__list a').forEach(a=>a.addEventListener('click',()=>{const trigger=document.getElementById('userTrigger');if(trigger.getAttribute('aria-expanded')==='true')trigger.click()}));
const input=root.querySelector('#umdsDemoUnread');input?.addEventListener('input',()=>{root.dataset.umdsUnread=String(Math.max(0,Math.floor(Number(input.value)||0)))});
})();
