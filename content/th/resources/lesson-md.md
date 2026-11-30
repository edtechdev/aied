---
title: "LESSON.md"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-11-30T15:47:40-05:00"
type: resource
summary: "รูปแบบข้อความล้วนแบบเปิดสำหรับบทเรียนอีเลิร์นนิงแบบบล็อก พร้อมสกิลของเอเจนต์ที่เขียนบทเรียน การประเมิน และชุดคอร์สทั้งชุดในรูปแบบนั้น"
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_resources: [id-toolbox, liascript]
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**LESSON.md** เป็นรูปแบบเปิดสำหรับเนื้อหาอีเลิร์นนิงแบบบล็อก: ไฟล์ Markdown ที่มี frontmatter แบบ YAML และคำสั่ง `:::` สำหรับข้อความ รูปภาพ และแบบทดสอบความรู้ ซึ่งมนุษย์อ่านได้และเครื่องมือใดก็แยกวิเคราะห์ได้ รูปแบบนี้มีอยู่เพราะเนื้อหาคอร์สมักถูกล็อกไว้ในเครื่องมือสร้างบทเรียนตัวเดียว และเพราะ[[llm|โมเดลภาษาขนาดใหญ่]]ช่วยได้เฉพาะบทเรียนที่มันอ่านได้จริงเท่านั้น

## สิ่งที่คุณทำได้กับเครื่องมือนี้
เขียนบทเรียนในโปรแกรมแก้ไขข้อความใดก็ได้ แล้วนำเข้าเครื่องมือใดที่รองรับรูปแบบนี้ โดยไม่ต้องคัดลอกวางและจัดรูปแบบใหม่ ชิ้นส่วนปฏิสัมพันธ์ — แบบทดสอบความรู้แบบเลือกตอบที่กำหนดจำนวนครั้งที่ตอบได้และให้ผลป้อนกลับรายตัวเลือก — เขียนเป็นคุณสมบัติเรียบง่ายแทนการใช้หน้าจอกราฟิก ไฟล์ `ASSESSMENT.md` ที่วางคู่กันไว้ที่รากของชุดบทเรียนจะกลายเป็น[[assessment|การประเมิน]]ที่คิดคะแนนของคอร์สนั้น โครงการนี้ยังมีสกิล `lesson-md` ที่สอนรูปแบบนี้ให้ Claude, Codex หรือ[[agentic-ai|เอเจนต์]]อื่น ดังนั้นการอธิบายคอร์สด้วยภาษาธรรมชาติจึงได้บทเรียน การประเมิน และชุดบทเรียนครบทั้งชุดกลับคืนมา

## เหมาะสำหรับใคร
นักออกแบบการเรียนการสอนและผู้สร้างคอร์สที่ต้องการให้เนื้อหาของตนอยู่รอดเมื่อเปลี่ยนเครื่องมือ ผู้จำหน่ายอีเลิร์นนิงที่ต้องการรูปแบบนำเข้าและส่งออกซึ่งผู้ใช้ของตนเข้าใจอยู่แล้ว และทุกคนที่สร้างระบบการเขียนเนื้อหาด้วยความช่วยเหลือของเอไอบนพื้นฐานของรูปแบบที่อ่านได้ ผู้ร่วมพัฒนารวมถึง Dan Bashaw แห่ง LXD Integral และรูปแบบนี้มีบันทึกการเปลี่ยนแปลงสาธารณะจนถึง v1.8
