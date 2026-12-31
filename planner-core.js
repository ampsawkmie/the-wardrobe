(function(root,factory){const api=factory(typeof module==="object"&&module.exports?require("./core.js"):root.Wardrobe,typeof module==="object"&&module.exports?require("./studio-core.js"):root.WardrobeStudio);if(typeof module==="object"&&module.exports)module.exports=api;else root.WardrobePlanner=api;})(globalThis,function(C,S){"use strict";
function dayKey(at=new Date()){const d=new Date(at);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
function shift(day,n){const d=new Date(day+"T12:00:00");d.setDate(d.getDate()+n);return dayKey(d);}
function seed(day){return Date.parse(day+"T12:00:00Z")/86400000|0;}
function weekdays(today,count=5){let out=[],d=today;while(out.length<count){d=shift(d,1);const w=new Date(d+"T12:00:00").getDay();if(w!==0&&w!==6)out.push(d);}return out;}
const available=(look,items)=>!!look&&S.ready(items,look);
function weekly(items,plans,today,options={}){const prior={},set=C.normalizePlans(plans),dates=weekdays(today),result=[];const tally=look=>{for(const id of Object.values(look?.pieces||{}))prior[id]=(prior[id]||0)+1;};for(const p of set.filter(p=>dates.includes(p.day)&&available(p,items)))tally(p);
 for(const day of dates){const existing=set.find(p=>p.day===day);if(existing){result.push({day,look:existing,pinned:true,available:available(existing,items)});continue;}const look=C.suggestOutfits(items,"Work",seed(day),0,1,{...options,priorUses:prior})[0]||null;tally(look);result.push({day,look,pinned:false,available:available(look,items)});}return result;}
function upsert(plans,day,look){const record=C.planRecord({...look,day});if(!record)throw Error("This outfit cannot be planned.");return C.normalizePlans([...(plans||[]).filter(p=>p.day!==day),record]);}
function addDislike(list,look,now=Date.now()){const record=C.dislikeRecord({...look,at:now});if(!record)return C.normalizeDislikes(list);return C.normalizeDislikes([...(list||[]).filter(v=>C.feedbackKey(v.pieces)!==C.feedbackKey(record.pieces)),record]);}
return {dayKey,shift,weekdays,seed,available,weekly,upsert,addDislike};});
