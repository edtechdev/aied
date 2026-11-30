---
title: "idstack"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-11-30T15:47:40-05:00"
type: resource
summary: "ชุดสกิล Claude Code สิบเอ็ดรายการแบบโอเพนซอร์สที่ตรวจประเมินรายวิชาเทียบกับฐานหลักฐานด้านการออกแบบการเรียนการสอน และติดระดับชั้นหลักฐานให้ทุกข้อเสนอแนะ"
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**idstack** คือคอลเลกชันโอเพนซอร์สของสกิลสิบเอ็ดรายการสำหรับ[[learning-design|การออกแบบการเรียนการสอน]]ที่อิงหลักฐาน แจกจ่ายเป็นปลั๊กอิน Claude Code พร้อมส่วนขยายแผงด้านข้างของ Chrome สกิลเหล่านี้มิได้ร่างหลักสูตรขึ้นมาใหม่ แต่ตรวจประเมินหลักสูตรที่มีอยู่: จัดประเภทวัตถุประสงค์ตาม[[bloom-taxonomy|อนุกรมวิธานของ Bloom]]ฉบับปรับปรุง ตรวจความสอดคล้องเชิงสร้างสรรค์ระหว่างวัตถุประสงค์ กิจกรรม และการประเมิน ชี้ปัญหาภาระทางปัญญา และตรวจทานการเข้าถึงตาม WCAG 2.1 AA และ Universal Design for Learning ข้อเสนอแนะแต่ละข้อมีระดับชั้นหลักฐานกำกับ ตั้งแต่ T1 สำหรับการวิเคราะห์อภิมานและการทดลองแบบสุ่ม ไปจนถึง T5 สำหรับความคิดเห็นของผู้เชี่ยวชาญ โครงการระบุว่าการอ้างอิงของตนดึงมาจากงานศึกษาที่ผ่านการตรวจทานโดยผู้ทรงคุณวุฒิ 108 ชิ้นในสิบเอ็ดสาขาการวิจัย จำนวนนั้นเป็นข้ออ้างของโครงการเอง และบรรณานุกรมของโครงการเผยแพร่ในรูปแบบ Markdown เพื่อให้ผู้ตรวจทานตรวจสอบได้

หลักสูตรเข้าสู่ระบบผ่านการเชื่อมต่อ Canvas API ไฟล์ IMS Common Cartridge แพ็กเกจ SCORM ไฟล์ PDF ที่ส่งออกจากเครื่องมือสร้างเนื้อหา หรือเอกสารที่วางเข้ามา แมนิเฟสต์โครงการที่ใช้ร่วมกันจะจดจำหลักสูตรข้ามเซสชัน และสกิลไปป์ไลน์จะเชื่อมขั้นตอนการออกแบบเข้าด้วยกันพร้อมข้ามงานที่ทำเสร็จแล้ว การตรวจทานรายงานเทียบกับมาตรฐาน Quality Matters ทั้งแปดข้อและกรอบ Community of Inquiry โดยแยกการมีอยู่ด้านการสอน สังคม และปัญญา แล้วจัดลำดับข้อเสนอแนะตามความรุนแรง

## สิ่งที่ควรรู้ก่อนนำไปใช้

ปลั๊กอินต้องใช้ Claude Code และเชลล์ bash ในการติดตั้ง PowerShell และ cmd ไม่สามารถรันสคริปต์ตั้งค่าได้ และแนะนำให้ใช้ Python 3 สำหรับแนวโน้มคะแนน ข้อมูลหลักสูตรเก็บอยู่ในโฟลเดอร์โครงการบนเครื่องของผู้ใช้เอง และออกจากเครื่องเฉพาะผ่านการเชื่อมต่อที่ผู้ใช้เรียกใช้เอง เช่น การเรียก Canvas API ส่วนการอนุมานสดของส่วนขยาย Chrome ต้องใช้คีย์ API ของ Google AI Studio แบบฟรีของผู้ใช้เอง แม้โหมดจำลองจะสาธิตการทำงานได้โดยไม่ต้องมีคีย์ โครงการระบุว่าตนอยู่ในสถานะเบตาเวอร์ชัน 3.5.1.0 และเตือนถึงการเปลี่ยนแปลงที่ทำให้ของเดิมใช้ไม่ได้ระหว่างเวอร์ชันย่อย และเผยแพร่ภายใต้บัญชี GitHub ชื่อ savvides มิใช่โดยผู้เขียนที่ระบุชื่อ
