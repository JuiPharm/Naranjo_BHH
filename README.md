# Naranjo ADR Assessment Web App

เว็บแอปภาษาไทยสำหรับประเมินความสัมพันธ์ระหว่างยาและอาการไม่พึงประสงค์ตาม **Naranjo algorithm** เหมาะสำหรับเภสัชกรและบุคลากรทางการแพทย์

## ความสามารถ

- คำถาม Naranjo 10 ข้อ พร้อมคะแนน Yes / No / Unknown
- แสดงคะแนนรวมและจัดระดับอัตโนมัติ
  - ≥ 9: Definite
  - 5–8: Probable
  - 1–4: Possible
  - ≤ 0: Doubtful
- สร้างสรุปผลสำหรับบันทึกทางคลินิก
- คัดลอกสรุปผล
- พิมพ์หรือบันทึกเป็น PDF
- ดาวน์โหลดข้อมูลเป็น JSON
- บันทึกข้อมูลชั่วคราวใน browser ด้วย Local Storage
- Responsive รองรับมือถือและคอมพิวเตอร์
- ไม่มี backend และไม่ส่งข้อมูลผู้ป่วยออกจากเครื่อง

## เปิดใช้งานบนเครื่อง

เปิดไฟล์ `index.html` ด้วยเว็บเบราว์เซอร์ได้ทันที หรือใช้ local server เช่น:

```bash
python -m http.server 8000
```

จากนั้นเปิด `http://localhost:8000`

## Deploy บน GitHub Pages

1. สร้าง GitHub repository ใหม่
2. อัปโหลด `index.html`, `styles.css`, `app.js`, และ `README.md`
3. ไปที่ **Settings → Pages**
4. ในหัวข้อ **Build and deployment** เลือก **Deploy from a branch**
5. เลือก branch `main` และโฟลเดอร์ `/ (root)`
6. กด Save แล้วรอ GitHub สร้าง URL

## ข้อควรระวัง

เครื่องมือนี้เป็น clinical decision support และไม่ทดแทนวิจารณญาณของเภสัชกรหรือแพทย์ ควรประเมินลำดับเวลา สาเหตุอื่น โรคร่วม ยาร่วม ผลตรวจ และข้อมูล objective data ร่วมด้วย
