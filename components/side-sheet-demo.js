/* Data-only specimen; product hosts provide actual data, access rules and write handling. */
(()=>{
 "use strict";
 const trigger=document.getElementById("side-sheet-demo-open");
 const dialog=document.getElementById("side-sheet-demo");
 if(trigger&&dialog&&window.UMDSSideSheet)window.UMDSSideSheet.bind(dialog,{trigger});
})();
