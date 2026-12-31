(function(root,factory){const api=factory(typeof module!=="undefined"&&module.exports?require("./core.js"):root.Wardrobe,typeof module!=="undefined"&&module.exports?require("./backup-core.js"):root.WardrobeBackup);if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.WardrobeSync=api;})(globalThis,function(C,B){"use strict";
const ID=/^[A-Za-z0-9_-]{1,100}$/,HASH=/^[a-f0-9]{64}$/;
async function indexState(raw){const s=C.state(raw);const [items,looks]=await Promise.all([Promise.all(["items","trash"].flatMap(group=>s[group].map(async value=>[value.id,{group,value,sig:await B.digest(JSON.stringify([group,value]))}]))),Promise.all(s.outfits.map(async value=>[value.id,{group:"outfits",value,sig:await B.digest(JSON.stringify(value))}]))]);return {s,items:new Map(items),looks:new Map(looks)};}
async function baseline(raw){const x=await indexState(raw);return {version:1,items:[...x.items].map(([id,v])=>[id,v.sig]),looks:[...x.looks].map(([id,v])=>[id,v.sig]),style:x.s.style,theme:x.s.theme,plans:x.s.plans,dislikes:x.s.dislikes,started:x.s.started};}
function validateBaseline(raw){if(!raw||raw.version!==1||!Array.isArray(raw.items)||raw.items.length>3000||!Array.isArray(raw.looks)||raw.looks.length>2000)throw Error("No valid shared sync baseline.");function take(a){const m=new Map();for(const p of a){if(!Array.isArray(p)||p.length!==2||!ID.test(p[0])||!HASH.test(p[1])||m.has(p[0]))throw Error("Invalid sync baseline.");m.set(p[0],p[1]);}return m;}return {items:take(raw.items),looks:take(raw.looks),style:C.stylePref(raw.style),theme:raw.theme,plans:C.normalizePlans(raw.plans),dislikes:C.normalizeDislikes(raw.dislikes),started:raw.started===true};}
function chooseScalar(l,r,b){return l===r?l:l===b?r:r===b?l:l;}
async function merge(local,remote,base,policy="pause"){
 if(!["pause","local","remote"].includes(policy))throw Error("Invalid sync resolution.");const [L,R]=await Promise.all([indexState(local),indexState(remote)]),B0=base?validateBaseline(base):null;const conflicts=[],output={items:[],trash:[],outfits:[]};
 function select(l,r,b,kind){const keys=new Set([...l.keys(),...r.keys(),...(b?b.keys():[])]);for(const id of keys){const a=l.get(id),z=r.get(id),as=a?.sig||null,zs=z?.sig||null,bs=b?.get(id)||null;let v;if(as===zs)v=a;else if(B0&&as===bs)v=z;else if(B0&&zs===bs)v=a;else if(!B0&&(!a||!z))v=a||z;else{conflicts.push({id,kind,name:a?.value.name||z?.value.name||"Removed item",local:a?.group||"missing",remote:z?.group||"missing"});v=policy==="remote"?z:a;}if(v)output[v.group].push(v.value);}}
 select(L.items,R.items,B0?.items,"piece");select(L.looks,R.looks,B0?.looks,"outfit");
 const style={};for(const key of ["name","occasion","warmth"])style[key]=chooseScalar(L.s.style[key],R.s.style[key],B0?.style?.[key]);const theme=chooseScalar(L.s.theme,R.s.theme,B0?.theme);
 function extra(k,name){const a=JSON.stringify(L.s[k]||[]),r=JSON.stringify(R.s[k]||[]),b=JSON.stringify(B0?.[k]||[]);if(a===r)return L.s[k];if(a===b)return R.s[k];if(r===b)return L.s[k];conflicts.push({id:k,kind:"preferences",name,local:k,remote:k});return policy==="remote"?R.s[k]:L.s[k];}
 const plans=extra("plans","Planned looks"),dislikes=extra("dislikes","Stylist feedback");
 if(conflicts.length&&policy==="pause")return {state:null,conflicts};
 return {state:C.state({...L.s,...output,style,theme,plans,dislikes,started:L.s.started||R.s.started}),conflicts};
}
async function sameContent(a,b){const [x,y]=await Promise.all([baseline(a),baseline(b)]);const sorted=v=>JSON.stringify({...v,items:v.items.sort((a,b)=>a[0].localeCompare(b[0])),looks:v.looks.sort((a,b)=>a[0].localeCompare(b[0]))});return sorted(x)===sorted(y);}
return {baseline,validateBaseline,merge,sameContent};
});
