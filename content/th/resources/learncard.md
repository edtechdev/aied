---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "กระเป๋าเงิน SDK และเครือข่ายโอเพนซอร์สสำหรับ W3C Verifiable Credentials พร้อม CLI และ agent skill สำหรับออกแบดจ์ และคอนเนกเตอร์ MCP ที่ให้ Claude หรือ ChatGPT อ่านข้อมูลรับรองของผู้เรียนและบันทึกสรุปเซสชันกลับเป็นบันทึกที่ตรวจสอบได้"
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**LearnCard** คือความพยายามแบบโอเพนซอร์สของ Learning Economy Foundation ใน[[learner-identity|บันทึกการเรียนรู้ตลอดชีวิต]]ที่รองรับ[[lifelong-learning|การเรียนรู้ตลอดชีวิต]]ที่ผู้เรียนถือเองแทนสถาบัน: แอปกระเป๋าเงินบนเว็บ iOS และ Android พร้อม SDK และเครือข่ายสำหรับออก W3C Verifiable Credentials ซึ่งมักเป็น Open Badges 3.0 แบดจ์ที่รับในระบบหนึ่งจึงตรวจสอบได้ในอีกระบบโดยไม่ต้องติดต่อผู้ออก

## สิ่งที่คุณทำได้กับเครื่องมือนี้

**ออกข้อมูลรับรองให้ใครก็ได้ที่มีอีเมล** ขั้นตอนคือ ผู้ออก → ข้อมูลรับรอง → ผู้ถือ → ผู้ตรวจสอบ `send()` ส่งไปยังโปรไฟล์ DID หรืออีเมลหรือโทรศัพท์ผ่าน Universal Inbox ที่มอบลิงก์การรับให้ผู้รับ เมื่อรับแล้ว ข้อมูลรับรองจะถูกเก็บแบบเข้ารหัสภายใต้ DID ที่ผู้ถือควบคุม ผู้ออกกำหนดสถานะของข้อมูลรับรองได้ แต่เข้าถึงสำเนาข้อมูลของผู้ถือไม่ได้

**ให้ผู้ช่วย AI เห็นบันทึกจริงของผู้เรียน** คอนเนกเตอร์ MCP ที่ `https://mcp.learncard.ai/` ให้ Claude (Pro หรือสูงกว่า) หรือ ChatGPT (Plus หรือสูงกว่า) อ่านข้อมูลรับรองของผู้เรียนโดยได้รับความยินยอม การสอนพิเศษจึงต่อยอดจากสิ่งที่ผู้เรียนทำได้จริง — และบันทึกสรุปเซสชันกลับเป็นข้อมูลรับรองที่ตรวจสอบได้ ผู้เรียนอนุมัติการเข้าถึงตอนเชื่อมต่อและยกเลิกการเชื่อมต่อได้

**สร้างจากเอเจนต์** `npx @learncard/cli skill install` เขียนสกิล LearnCard ลงในโครงการ Claude Code, Cursor หรือ Codex และเอกสารเผยแพร่ `llms.txt`, `llms-full.txt` และทุกหน้าเป็น `.md` CLI คืนค่าเป็น JSON หนึ่งบรรทัดต่อคำสั่ง ปฏิเสธการเขียนหากไม่มี `--write` และคำแนะนำสำหรับเอเจนต์ชัดเจน: อยู่ใน `--network staging` เสมอ ไม่พรอมต์ และไม่พิมพ์ seed

**ใช้ส่วน[[open-source|โอเพนซอร์ส]]โดยไม่ต้องใช้ส่วนที่โฮสต์** องค์ประกอบกระเป๋าเงิน SDK และเครือข่ายอยู่ในรีโพ MIT เดียว ส่วนแพลตฟอร์มคู่กันอย่าง LearnCloud เป็นบริการ LER แบบโฮสต์

## เหมาะสำหรับใคร

นายทะเบียน นักออกแบบโครงการ และทีม[[edtech-platform|แพลตฟอร์ม]]ที่ต้องการไมโครเครเดนเชียลแบบพกพา นักพัฒนาที่สร้างติวเตอร์หรือแดชบอร์ดบนบันทึกของผู้เรียน และผู้เรียนที่ต้องการกระเป๋าเงินเดียวใช้ข้ามโรงเรียน คลับ และนายจ้าง

## ข้อสังเกตและข้อควรระวัง

ฟีเจอร์ที่หันหน้าเข้าหา AI ต้องพึ่งระดับการสมัครสมาชิกแบบชำระเงิน และคอนเนกเตอร์จะอ่านกระเป๋าเงินก็ต่อเมื่อผู้เรียนอนุญาต การออกในสภาพการใช้งานจริงเป็นการกระทำในโลกจริง: เอกสารของเอเจนต์ระบุว่าการส่งไม่สามารถเรียกคืนได้ และ seed ใน `.env` ของโฟลเดอร์คืออำนาจทั้งหมดของผู้ออก กฎ staging-first ของ CLI จึงมิใช่พิธีกรรม แบดจ์ดิจิทัลมีประวัติการนำไปใช้น้อยมายาวนาน และรูปแบบมาตรฐานแก้ปัญหาการตรวจสอบ ไม่ใช่คำถามว่าใครจะตรวจสอบหรือไม่

มูลนิธิเดียวกันนี้ดำเนิน LearnCloud, ScoutPass (กระเป๋าเงินของ World Scouting ซึ่งระบุว่าออกแบดจ์ไปแล้วกว่า 70,000 แบดจ์ในสัปดาห์แรก), SuperSkills! กับ LEGO Foundation, Metaversity, Skills Bridge และ Internet of Education

## แนวคิดที่เชื่อมโยง

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
