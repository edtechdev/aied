---
title: "OpenMAIC"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "การเปิดเผยซอร์สโค้ดของ MAIC ห้องเรียนหลายเอเจนต์ที่เปลี่ยนหัวข้อหรือเอกสารให้เป็นสไลด์ แบบทดสอบ การจำลองแบบโต้ตอบ และกิจกรรมแบบโครงงาน ซึ่งส่งมอบโดยครู AI และเพื่อนร่วมชั้น AI"
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"

---


*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**OpenMAIC** คือการเปิดเผยซอร์สโค้ดของห้องเรียนหลายเอเจนต์ MAIC ที่อธิบายไว้ใน[[intelligent-tutoring|งานศึกษา MAIC]] เพียงอธิบายหัวข้อหรือแนบสื่อของคุณเอง ระบบจะสร้างบทเรียนเต็มรูปแบบ ทั้งสไลด์ แบบทดสอบ การจำลอง HTML แบบโต้ตอบ และกิจกรรมแบบโครงงาน แล้วจัดการเรียนการสอนผ่านครู AI และเพื่อนร่วมชั้น AI ที่พูดได้ วาดบนไวท์บอร์ด และร่วมอภิปราย นี่คือโค้ดเบื้องหลังห้องเรียนที่สามารถรันได้ มิใช่เพียงอ่านเรื่องราว

## สิ่งที่คุณทำได้กับเครื่องมือนี้

การสร้างในคลิกเดียวให้บทเรียนภายในไม่กี่นาทีจากพรอมป์ต์หรือเอกสาร เสียง หรือวิดีโอที่อัปโหลด ชั้นหลายเอเจนต์เพิ่มการอภิปรายในชั้นเรียนที่ผู้เรียนเข้าร่วมหรือถูกเรียกเข้าร่วมได้ การโต้วาทีแบบรอบโต๊ะระหว่างบุคคลจำลองพร้อมภาพประกอบบนไวท์บอร์ด และการถามตอบแบบอิสระที่ครูตอบด้วยสไลด์หรือแผนภาพ เซสชันรองรับชุดสไลด์ แบบทดสอบ การจำลองแบบโต้ตอบ และการเรียนรู้แบบโครงงาน (PBL) และส่งออกเป็น `.pptx` ที่แก้ไขได้ หรือ `.html` แบบโต้ตอบ เวอร์ชัน 1.0.0 (สิงหาคม 2026) เพิ่มเวิร์กเบนช์ของเอเจนต์ ซึ่งเป็นพื้นที่ทำงานที่เริ่มจากการแชตและวางแผนพร้อมแก้ไขทั้งรายวิชา เซสชันที่เก็บไว้บนเซิร์ฟเวอร์อย่างถาวรซึ่งยกเลิก กลับมาทำต่อ หรือกำกับทิศทางได้ และสกิลในตัว 24 รายการครอบคลุมสไลด์ แบบทดสอบ สื่อโต้ตอบ ภาพ วิดีโอ และเสียง แพ็กเกจ `SKILL.md` ทำให้โครงเอเจนต์สร้างห้องเรียนจากแอปส่งข้อความได้

## เหมาะสำหรับใคร

อาจารย์และทีมรายวิชาที่ต้องการสื่อที่สร้างขึ้นและยังแก้ไขได้ นักออกแบบการเรียนการสอนที่กำลังสร้างต้นแบบกิจกรรมหลายเอเจนต์ และนักพัฒนาที่ต้องการห้องเรียนที่โฮสต์เองได้แทนผลิตภัณฑ์แบบโฮสต์ โรงเรียนสามารถติดตั้งบน Vercel หรือด้วย Docker และโครงการมีเดโมแบบโฮสต์ที่ open.maic.chat

## ข้อสังเกต

สัญญาอนุญาต MIT มีคู่มือผู้ใช้ภาษาอังกฤษและภาษาจีน และชุมชนที่คึกคักบน Discord และ Feishu ระบบเป็นกลางต่อโมเดล คุณต้องใส่คีย์ของผู้ให้บริการ LLM อย่างน้อยหนึ่งราย และส่วนประกอบท้องถิ่นแบบเลือกได้ (Lemonade สำหรับโมเดลในเครื่อง, FunASR สำหรับการรู้จำเสียงพูด) ช่วยให้รันสแตกได้มากขึ้นแบบออฟไลน์ คำว่า “ฟรี” จึงหมายถึงซอฟต์แวร์ มิใช่ค่าใช้จ่ายในการอนุมาน บทความเบื้องหลังตีพิมพ์ใน *Journal of Computer Science and Technology* (2026, DOI 10.1007/s11390-025-6000-0) และคลังโค้ดมีดาวมากกว่า 38,000 ดวงภายในเดือนกันยายน 2026
