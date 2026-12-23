/* ===== 基本工具 ===== */
const $=id=>document.getElementById(id);
const show=(id,on)=>{$(id).hidden=!on};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
