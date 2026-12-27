const fs=require('fs'),vm=require('vm'),p=require('path');
module.exports=function(seed){ const c=vm.createContext({console,Date,Buffer,module:undefined,TextEncoder});
 const src=['data.js','slots.js','core.js','core2.js'].map(f=>fs.readFileSync(p.join(__dirname,'../js',f),'utf8')).join('\n');
 vm.runInContext(src+`;globalThis.G=G;globalThis.D=D;globalThis.SL=SL;`,c); let s=seed||1; c.G.rnd=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const m={};c.G.store={getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]},m}; return c; };
