/* Framework-free right-side details sheet; inspired by a general native dialog pattern. */
(function(root,factory){
 const api=factory();
 if(typeof module==="object"&&module.exports)module.exports=api;
 else root.UMDSSideSheet=api;
})(globalThis,function(){
 "use strict";
 function bind(dialog,{trigger=null,onOpen=()=>{},onClose=()=>{},onCancel=null,onBeforeClose=()=>true}={}){
  if(!dialog||dialog.tagName!=="DIALOG")throw new TypeError("UMDSSideSheet.bind requires a <dialog>");
  const heading=dialog.querySelector("[data-umds-sheet-title]")||dialog.querySelector("h2,h3");
  const dismiss=[...dialog.querySelectorAll("[data-umds-sheet-close]")];
  let opener=null;
  function open(source=trigger){
   if(dialog.open)return false;
   const active=dialog.ownerDocument.activeElement;
   opener=source&&typeof source.focus==="function"?source:active;
   dialog.showModal();
   opener?.setAttribute("aria-expanded","true");
   if(heading){
    if(!heading.hasAttribute("tabindex"))heading.tabIndex=-1;
    heading.focus({preventScroll:true});
   }
   onOpen();
   return true;
  }
  function close(reason="api",event=null){
   if(!dialog.open||onBeforeClose(reason,event)===false)return false;
   dialog.close();
   return true;
  }
  function closed(){
   const previous=opener;
   previous?.setAttribute("aria-expanded","false");
   opener=null;
   if(previous?.isConnected&&typeof previous.focus==="function")previous.focus({preventScroll:true});
   onClose();
  }
  function cancel(event){
   event.preventDefault();
   if(!onCancel||onCancel(event)!==false)close("escape",event);
  }
  // Handle keyboard dismissal consistently, including engines that do not dispatch cancel.
  function keydown(event){
   if(!dialog.open||event.key!=="Escape"||event.defaultPrevented||event.isComposing)return;
   event.preventDefault();
   if(event.repeat)return;
   if(!onCancel||onCancel(event)!==false)close("escape",event);
  }
  function backdrop(event){
   if(event.target!==dialog)return;
   const rect=dialog.getBoundingClientRect();
   if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close("backdrop",event);
  }
  const activate=()=>open(trigger);
  const dismissClick=event=>close("button",event);
  trigger?.addEventListener("click",activate);
  trigger?.setAttribute("aria-expanded","false");
  dismiss.forEach(button=>button.addEventListener("click",dismissClick));
  dialog.addEventListener("close",closed);
  dialog.addEventListener("cancel",cancel);
  dialog.addEventListener("keydown",keydown);
  dialog.addEventListener("pointerdown",backdrop);
  return {open,close,get isOpen(){return dialog.open;},destroy(){
   trigger?.removeEventListener("click",activate);
   dismiss.forEach(button=>button.removeEventListener("click",dismissClick));
   dialog.removeEventListener("close",closed);
   dialog.removeEventListener("cancel",cancel);
   dialog.removeEventListener("keydown",keydown);
   dialog.removeEventListener("pointerdown",backdrop);
   if(dialog.open)dialog.close();
   opener?.setAttribute("aria-expanded","false");
   opener=null;
   trigger?.setAttribute("aria-expanded","false");
  }};
 }
 return {bind};
});
