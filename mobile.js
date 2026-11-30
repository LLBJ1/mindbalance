'use strict';
// UI layer only; reuses existing pages, save logic, account and vault.
(()=>{
const profile=$('profileDialog'),capture=$('captureDialog'),status=$('globalState'),compact=$('compactStatus'),cloud=$('connection');
let opener=null;
function available(){return !!vaultKey&&!document.body.classList.contains('locked')&&$('privacyCover').hidden&&!document.querySelector('header').inert;}
function close(d){if(d.open)d.close();}
function open(d,button){if(!available())return;close(d===profile?capture:profile);opener=button;d.showModal();d.querySelector('.dialog-close')?.focus();}
$('profileOpen').onclick=()=>open(profile,$('profileOpen'));$('captureOpen').onclick=()=>open(capture,$('captureOpen'));
for(const d of [profile,capture]){
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close(d);}const b=e.target.closest('[data-dismiss]');if(b)close(d);});
 d.addEventListener('close',()=>{if(available()&&opener?.isConnected)opener.focus({preventScroll:true});opener=null;});
}
profile.addEventListener('click',e=>{if(e.target.closest('[data-page],#accountConnect,#quickLock,#profilePrivacy,#fullView'))close(profile);},true);
$('profilePrivacy').onclick=()=>{if(available())$('privacy').click();};
$('fullView').onclick=async()=>{if(!available())return;try{if(document.fullscreenElement){await document.exitFullscreen();}else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();}else{notice('อุปกรณ์นี้ไม่รองรับปุ่มเต็มหน้าจอ · ใช้เพิ่มไปยังหน้าจอโฮมจากเมนูแชร์ของเบราว์เซอร์');}}catch{notice('เปิดเต็มหน้าจอไม่ได้ · สามารถติดตั้งจากเมนูเบราว์เซอร์แทนได้');}};
for(const b of capture.querySelectorAll('[data-capture]'))b.onclick=()=>{if(!available())return;close(capture);const dest=b.dataset.capture;show(dest);const target=document.getElementById(b.dataset.target)||document.querySelector('#'+b.dataset.target);if(target)requestAnimationFrame(()=>{if(!available()||page!==dest)return;target.scrollIntoView({block:'start',behavior:'instant'});const field=target.matches('input,textarea')?target:target.querySelector('input:not([type=hidden]):not([type=radio]):not([type=checkbox]),textarea');if(field&&target.id!=='checkForm'&&target.id!=='medicineLog')field.focus({preventScroll:true});});};
function reflect(){const state=status.dataset.state||'pending',txt=status.textContent;const initial=$('accountAvatar').textContent.trim();const discreet=document.body.classList.contains('discreet');const val=discreet?'•':initial||'•';if($('profileInitial').textContent!==val)$('profileInitial').textContent=val;
 if($('profileSync').textContent!==txt)$('profileSync').textContent=txt;cloud.dataset.sync=state;cloud.title=txt||'สถานะซิงก์และตั้งค่า';cloud.setAttribute('aria-label','สถานะซิงก์และตั้งค่า: '+txt);window.MBUI?.icon(cloud,state==='ok'?'cloudok':state==='error'?'warning':'cloudwait');
 const label=state==='error'?txt:!navigator.onLine?'ออฟไลน์ · เปิดรายละเอียดการบันทึก':/กำลังบันทึก/.test(txt)?'กำลังบันทึกในเครื่อง…':/กำลังซิงก์/.test(txt)?'กำลังซิงก์…':pending.length?`${pending.length} รายการรอซิงก์`:'ยังไม่เชื่อม Google หรือรอตรวจฐานข้อมูล';compact.hidden=state==='ok'||!available();compact.dataset.state=state;if(compact.textContent!==label)compact.textContent=label;
 if(!available()){close(profile);close(capture);}
}
const watch=new MutationObserver(reflect);for(const n of [status,$('accountAvatar')])watch.observe(n,{childList:true,subtree:true,attributes:true,attributeFilter:['data-state']});for(const n of [document.body,$('privacyCover'),document.querySelector('header')])watch.observe(n,{attributes:true,attributeFilter:['class','hidden','inert']});
// Routine notices already use Toast. Keep persistent warnings and errors until resolved/new notice.
const message=$('notice');function reflectNotice(){const t=message.textContent;message.classList.toggle('mobile-critical',/ไม่สำเร็จ|ขัดแย้ง|ไม่สามารถ|ไม่ได้เพราะ|ห้ามปิดหน้า|ตรวจสอบไม่ได้|ไม่ผ่าน|สิทธิ์หมดอายุ/.test(t));}new MutationObserver(reflectNotice).observe(message,{childList:true,subtree:true});reflectNotice();reflect();
})();
