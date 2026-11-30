# MindBalance v1.1.6 — Ocean One Account
GitHub Pages + Google Sheets API + Google Drive API (drive.file). ไม่มี backend/npm/AI API/บริการเสียเงินเพิ่มภายในโควตาฟรี

## อัปเดตครั้งเดียว
- ซิงก์และสำรองข้อมูลจาก v1.1.4/1.1.5 ก่อนเสมอ อย่าอัปโหลดไฟล์สำรองหรือความลับลง GitHub
- เปิด Google Drive API ใน Google Cloud Project MindBalance เดิม: https://console.cloud.google.com/apis/library/drive.googleapis.com
- คง drive.file และเพิ่ม openid, https://www.googleapis.com/auth/userinfo.email, https://www.googleapis.com/auth/userinfo.profile ใน Data Access หากยังไม่มี ใช้ OAuth Client เดิมและ Test user เดิม
- แตก ZIP อัปโหลดทุกไฟล์ทับ root ของ Repository เดิม (รวม device.js ใหม่ และ .nojekyll) → Commit → รอ Actions เผยแพร่สำเร็จ → ตรวจสอบอัปเดต PWA และตรวจ version 1.1.6

## ใช้หลายอุปกรณ์
เปิด URL เดิม → Google Login → เลือกบัญชีเดิม → ค้นหาฐานข้อมูลที่แอปได้รับสิทธิ์และบัญชีเป็นเจ้าของโดยอัตโนมัติ → ตรวจ Events → เปิดหน้าแรก หากมีหลายไฟล์ต้องเลือก ถ้าไม่พบ ไม่สร้างซ้ำโดยอัตโนมัติ มีการตั้งค่าขั้นสูงเป็นทางสำรอง
Client ID สาธารณะของโครงการเดิมถูกกำหนดเป็นค่าเริ่มต้นใน app.js (ไม่มี Client Secret หรือ Spreadsheet ID ในโค้ด) ตรวจให้ตรงกับ Google Cloud เดิมหากพบปัญหา

## เครื่องเดิม
รหัสผ่านเดิมยังใช้ได้ เมื่อเชื่อม Google บัญชีเดิมและซิงก์สำเร็จ เลือกตั้งค่า → ความเป็นส่วนตัว → ใช้ Google Login อย่างเดียวบนเครื่องนี้ หากต้องการย้ายโหมดและยอมรับข้อจำกัดด้านกุญแจอุปกรณ์ ไม่บังคับเปลี่ยนกุญแจเดิม

## ข้อจำกัด
- Google Login โหมดใหม่ต้องออนไลน์เพื่อเปิดพื้นที่หลังล็อก กุญแจ AES-GCM แบบ non-extractable เก็บใน IndexedDB บนเครื่อง กุญแจนี้ไม่ได้ให้ความปลอดภัยเท่ารหัสผ่านหากมีคนเข้าถึงโปรไฟล์เบราว์เซอร์/ควบคุมโค้ดของ origin ใช้เฉพาะอุปกรณ์ส่วนตัว; สามารถตั้งรหัสผ่านออฟไลน์เพื่อกลับไปใช้ PBKDF2 + AES-GCM ได้
- ไม่เก็บ token หรือ Client Secret ถาวร Google อาจขอเลือกบัญชีหรืออนุญาตใหม่เมื่อ token หมดอายุ ไม่ซิงก์เมื่อปิดแอป; ร่างฟอร์มและรายการที่ยังไม่ซิงก์อยู่เฉพาะเครื่องนั้น
- Google Sheets ไม่ได้เข้ารหัส E2E; ตั้ง Share Restricted ไม่เก็บข้อมูลสุขภาพใน GitHub
- ฐานข้อมูลเดิม Events และรูปแบบ backup คงเดิม; ในโหมด Google-only ต้องตั้งรหัสผ่านตอนส่งออกไฟล์สำรอง
- ไม่รับประกันการแก้ไขรายการเดียวกันพร้อมกันจากหลายเครื่อง
- ดู คู่มือ.html และ TEST-RESULTS.md สำหรับการทดสอบที่ผ่านและสิ่งที่ยังต้องตรวจบน URL จริง
