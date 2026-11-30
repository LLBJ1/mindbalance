'use strict';
// Local encryption only. Google Sheets stores the original event format.
const MBVault = (()=>{
 const enc=new TextEncoder(), dec=new TextDecoder();
 const b64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}, un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 async function key(pass,salt){const material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
 async function seal(value,k,salt){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('mindbalance-vault-v1')},k,enc.encode(JSON.stringify(value)));return {format:'mindbalance-vault-v1',salt:b64(salt),iv:b64(iv),cipher:b64(new Uint8Array(ct))}}
 async function open(box,pass){if(box?.format!=='mindbalance-vault-v1')throw Error('รูปแบบไฟล์ไม่ถูกต้อง');const salt=un64(box.salt),iv=un64(box.iv);if(salt.length!==16||iv.length!==12)throw Error('ไฟล์ไม่ถูกต้อง');const k=await key(pass,salt);const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:enc.encode('mindbalance-vault-v1')},k,un64(box.cipher));return {key:k,salt,value:JSON.parse(dec.decode(raw))}}
 async function openWithKey(box,k){if(box?.format!=='mindbalance-vault-v1')throw Error('รูปแบบไฟล์ไม่ถูกต้อง');const salt=un64(box.salt),iv=un64(box.iv);if(salt.length!==16||iv.length!==12)throw Error('ไฟล์ไม่ถูกต้อง');const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:enc.encode('mindbalance-vault-v1')},k,un64(box.cipher));return {key:k,salt,value:JSON.parse(dec.decode(raw))}}
 return {key,seal,open,openWithKey};
})();
