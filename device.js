'use strict';
// Non-extractable local device key. Not a substitute for password protection against access to this browser profile.
const MBDevice=(()=>{
 const dbName='mindbalance-device-key-v1';
 function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore('keys');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('พื้นที่เก็บกุญแจถูกล็อก'))})}
 async function access(mode,fn){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('keys',mode);let value;const r=fn(t.objectStore('keys'));r.onsuccess=()=>{value=r.result};t.oncomplete=()=>resolve(value);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('บันทึกกุญแจไม่สำเร็จ'))})}finally{d.close()}}
 const get=id=>access('readonly',s=>s.get(KEY+':'+id));
 const remove=id=>access('readwrite',s=>s.delete(KEY+':'+id));
 async function create(sub){const id=crypto.randomUUID(),key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await access('readwrite',s=>s.add({sub,key},KEY+':'+id));const result=await get(id);if(!result?.key||result.sub!==sub)throw Error('ตรวจสอบกุญแจอุปกรณ์ไม่ได้');return {id,key:result.key}}
 return {get,remove,create};
})();
