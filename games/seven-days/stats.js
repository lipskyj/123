/* Page side of the shared stats script. Import it, then:
   const S=Track({url:'https://script.google.com/macros/s/…/exec',page:'my-game',title:'שם המשחק'});
   S.on                       false = nothing is collected: hide the notice and the form
   S.auto                     false = the browser asks not to be tracked: only notes the visitor sends
   hosts:['x.netlify.app'] in Track({...}) for a page that is not on github.io
   S.count('label',n) · S.item('label') · S.step('label') · await S.note({text,name,lines}) -> true only if saved
   Your own computer: open the page once with ?nostats=1 (undo: ?nostats=0). */
export function Track({url,page,title,hosts=[]}){let act=()=>{};
const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}},ss=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch{return null}};
const rnd=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>(b%36).toString(36)).join(''),ns=new URLSearchParams(location.search).get('nostats');
if(ns!=null)ls('amit-stats-off',ns=='0'?'0':'1');
const on=!!url&&(location.hostname.endsWith('.github.io')||location.hostname=='localhost'||hosts.includes(location.hostname)),auto=on&&ls('amit-stats-off')!='1'&&!navigator.globalPrivacyControl;
const IK='amit-stats-id',SK='amit-stats-'+page;let id=ls(IK);if(!/^[a-z0-9]{12,24}$/.test(id||'')){id=rnd();if(on)ls(IK,id)}
let U={sid:rnd(),a:0,c:{},w:[],s:''};try{const o=JSON.parse(ss(SK)||'null');if(o&&o.sid)U=Object.assign(U,o)}catch{}
if(auto){let last=Date.now(),sent='';
act=()=>{const n=Date.now(),g=(n-last)/1000;if(g<1)return;if(g<=120)U.a+=g;last=n};
const push=()=>{ss(SK,JSON.stringify(U));const b=JSON.stringify({t:'visit',p:page,h:title,id,...U,a:Math.round(U.a)});if(b==sent)return;sent=b;
if(!navigator.sendBeacon?.(url,new Blob([b],{type:'text/plain;charset=utf-8'})))fetch(url,{method:'POST',mode:'no-cors',keepalive:true,body:b}).catch(()=>{})};
['pointermove','pointerdown','keydown','scroll'].forEach(t=>addEventListener(t,act,{passive:true}));
document.addEventListener('load',e=>{if(e.target.tagName=='IFRAME')try{['pointermove','pointerdown','keydown','wheel'].forEach(t=>e.target.contentWindow.addEventListener(t,act,{passive:true}))}catch{}},true);
setTimeout(push,5000);setInterval(push,120000);document.addEventListener('visibilitychange',()=>{if(document.hidden)push();else last=Date.now()})}
return{on,auto,act:()=>act(),count(k,n=1){if(n)U.c[k]=n;else delete U.c[k]},item(k){if(!U.w.includes(k))U.w.push(k)},step(k){U.s=k},
async note({text='',name='',lines=[]}){if(!on)return false;try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},signal:AbortSignal.timeout(25000),body:JSON.stringify({t:'note',p:page,h:title,id,x:text,n:name,l:lines})});return(await r.json()).ok===true}catch{return false}}}}
