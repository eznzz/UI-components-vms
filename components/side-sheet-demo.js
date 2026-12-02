/* Fictional in-memory workflow specimen; no network or persistence. */
(()=>{
 "use strict";
 const trigger=document.getElementById("side-sheet-demo-open"),dialog=document.getElementById("side-sheet-demo");
 if(!trigger||!dialog||!window.UMDSSideSheet)return;
 const body=dialog.querySelector(".umds-side-sheet__body"),footer=dialog.querySelector(".umds-side-sheet__footer"),title=dialog.querySelector("h2");
 const original={body:body.innerHTML,footer:footer.innerHTML,title:title.textContent};
 const status=document.createElement("p");status.setAttribute("role","status");status.id="side-sheet-demo-status";trigger.parentElement.append(status);
 let mode="details",dirty=false,pending=false,uncertain=false,record="Контрольный узел A",revision=1;
 const confirmDiscard=()=>{
  if(footer.querySelector("[data-discard-confirm]"))return;
  const previous=dialog.ownerDocument.activeElement;
  const prompt=document.createElement("div");prompt.dataset.discardConfirm="";prompt.setAttribute("role","group");prompt.setAttribute("aria-label","Несохранённые изменения");
  prompt.innerHTML='<p role="alert">Отменить несохранённые изменения?</p><button type="button" class="button secondary">Продолжить редактирование</button> <button type="button" class="button primary">Отменить изменения</button>';
  const controls=[...footer.children];controls.forEach(el=>el.hidden=true);footer.append(prompt);
  const [keep,discard]=prompt.querySelectorAll("button");
  keep.onclick=()=>{prompt.remove();controls.forEach(el=>el.hidden=false);previous?.focus();};
  discard.onclick=()=>{dirty=false;sheet.close("discard");};keep.focus();
 };
 const sheet=window.UMDSSideSheet.bind(dialog,{trigger,onBeforeClose:()=>{if(pending||uncertain)return false;if(dirty){confirmDiscard();return false;}return true;},onClose:()=>{dirty=false;uncertain=false;mode="details";body.innerHTML=original.body;footer.innerHTML=original.footer;title.textContent=original.title;body.querySelector("dd").textContent=record;footer.querySelector("button").onclick=()=>sheet.close("button");}});
 for(const [kind,label] of [["create","Создать"],["edit","Изменить"],["history","История"]]){
  const b=document.createElement("button");b.type="button";b.className="button secondary";b.textContent=label;b.id="side-sheet-demo-"+kind;b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-controls",dialog.id);b.setAttribute("aria-expanded","false");trigger.parentElement.insertBefore(b,status);
  b.addEventListener("click",()=>{if(sheet.isOpen)return;mode=kind;dirty=false;uncertain=false;title.textContent=label+" · объект";
   footer.innerHTML='<button type="button" class="button secondary" data-demo-cancel>Отмена</button>';
   footer.querySelector("button").onclick=()=>sheet.close("button");
   if(kind==="history"){body.innerHTML='<h3>История изменений</h3><p role="status">Демонстрационная история</p><details><summary>Создание · ревизия 1</summary><p>Объект зарегистрирован.</p></details>';const p=document.createElement("p");p.textContent="Текущая ревизия: "+revision;body.append(p);}
   else{
    body.innerHTML='<form id="side-sheet-demo-form"><div class="field"><label for="sheet-record-name">Название</label><input id="sheet-record-name" required maxlength="100"></div><div class="field"><label for="sheet-demo-outcome">Результат операции (демо)</label><select class="umds-select" id="sheet-demo-outcome"><option value="success">Успех</option><option value="conflict">Конфликт</option><option value="uncertain">Неопределённый результат</option></select></div><p role="alert" id="sheet-demo-error"></p><p role="status" id="sheet-demo-progress"></p></form>';
    const form=body.querySelector("form"),input=form.querySelector("input"),outcome=form.querySelector("select"),error=form.querySelector("[role=alert]"),progress=form.querySelector("[role=status]");const initial=kind==="edit"?record:"";input.value=initial;input.oninput=()=>{dirty=input.value!==initial;};
    const save=document.createElement("button");save.type="submit";save.className="button primary";save.setAttribute("form",form.id);save.textContent="Сохранить";footer.prepend(save);
    form.onsubmit=async e=>{e.preventDefault();if(pending||uncertain||footer.querySelector("[data-discard-confirm]"))return;if(!input.value.trim()){error.textContent="Укажите название.";return;}pending=true;save.disabled=true;footer.querySelector("[data-demo-cancel]").disabled=true;input.disabled=true;outcome.disabled=true;progress.textContent="Сохранение…";error.textContent="";
     await new Promise(resolve=>setTimeout(resolve,350));pending=false;footer.querySelector("[data-demo-cancel]").disabled=false;progress.textContent="";
     if(outcome.value!=="success"){uncertain=true;error.textContent=outcome.value==="conflict"?"Конфликт ревизии. Обновите данные.":"Сохранение не подтверждено. Обновите данные перед повтором.";const refresh=document.createElement("button");refresh.type="button";refresh.className="button secondary";refresh.textContent="Обновить данные";refresh.onclick=()=>{uncertain=false;dirty=false;sheet.close("refresh");status.textContent="Демонстрационные данные обновлены.";};footer.append(refresh);return;}
     record=input.value.trim();revision++;dirty=false;status.textContent="Демонстрационная запись сохранена: "+record;sheet.close("success");
    };
   }
   sheet.open(b);
  });
 }
})();
