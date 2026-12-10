---
title: "Playlab"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "แพลตฟอร์มสำหรับผู้สร้างที่เป็นองค์กรไม่แสวงหากำไร ซึ่งนักการศึกษาสร้าง แบ่งปัน และประเมินแอป AI ของตนเองบนพื้นฐานหลักสูตรของตน รันบนโมเดลที่เลือก และมีความสามารถมองเห็นของครูติดตั้งมาให้"
url: https://www.playlab.ai/
author: "Playlab (501(c)(3) nonprofit)"
author_url: https://www.playlab.ai/about
foundations: [ai-literacy, learning-design, teacher-ai-competency]
technology: [generative-ai, llm, rag]
ethics: [privacy, guardrails]
resource_type: [custom app builder, application, collection of tools]
access: [free with account]
last_verified: "2026-09-20"
level: [k 12, higher ed]
audience: [instructors, instructional designers, educational technology developers]
confidence: high
connected_resources: [teacherserver, eduprompts]
connected_concepts: [ai-literacy, learning-design, generative-ai, rag, human-in-the-loop-ai, privacy, guardrails, educational-technology-developers, teacher-ai-competency]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/playlab"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"

---


*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**Playlab** เป็นแพลตฟอร์มสำหรับผู้สร้างที่นักการศึกษาสร้างแอป AI ของตนเอง แทนที่จะเลือกจากแม่แบบของคนอื่น แอปหนึ่ง ๆ [[rag|อ้างอิงจากหลักสูตรของคุณเอง]] [[rubrics|เกณฑ์การให้คะแนน]] และเอกสารอ้างอิง มากกว่าความรู้ทั่วไปของโมเดล ทำงานบนโมเดลที่คุณเลือก (Anthropic, OpenAI, Google, Meta) โดยเห็นต้นทุนขณะสร้าง และดึง[[knowledge-graph|กราฟความรู้]]ที่ทำแผนที่ไว้ล่วงหน้าสำหรับ Illustrative Mathematics, OpenSciEd, มาตรฐานระดับรัฐ และ OER Commons ได้

## สิ่งที่คุณทำได้กับเครื่องมือนี้

สร้างและรีมิกซ์ เริ่มจากศูนย์หรือดัดแปลงจากแกลเลอรีของชุมชน (มีแอปหลายร้อยรายการ รวมถึงที่ผู้เรียนสร้างเอง) กำกับพฤติกรรมของแต่ละแอป ทั้งอินพุตภาพและเสียง หน่วยความจำและโปรไฟล์ หรือ Avoid Answer Generation ที่ชี้นำผู้เรียนไปสู่คำตอบแทนที่จะยื่นให้ นอกจากนี้ยังมีโปรแกรมแก้ไขเอกสารที่ส่งออกเป็น Docx และ Drive ได้ การรัน Python อินพุตคณิตศาสตร์ และการประมวลผลภาพ ครูสามารถ[[human-in-the-loop-ai|ตรวจบทสนทนาของผู้เรียนทุกบท]] และการแจ้งเตือนอัตโนมัติสามารถหยุดบทสนทนาหนึ่งและแจ้งครูได้ รายชื่อผู้เรียนเชื่อมต่อผ่าน Clever, ClassLink หรือ Google SSO

## เหมาะสำหรับใคร

ครูระดับ K-12 และเขตการศึกษาที่ต้องการการควบคุมในชั้นเรียนและการยึดโยงกับหลักสูตรโดยไม่ต้องสร้างโครงสร้างพื้นฐาน อาจารย์มหาวิทยาลัยและนักออกแบบการเรียนการสอนที่ต้องการเครื่องมือรายวิชาแบบกำหนดเองหนึ่งชิ้น และผู้เรียนอายุ 13 ปีขึ้นไป (ต้องได้รับอนุญาตจากผู้ปกครองหากอายุต่ำกว่า 18) ที่สร้างแอปด้วยตนเอง องค์กรเป็นมูลนิธิไม่แสวงหากำไร 501(c)(3) บัญชีสำหรับนักการศึกษาใช้ฟรีตลอดไป ส่วนระดับโรงเรียนและเขตการศึกษาเป็นแบบเสียค่าใช้จ่าย

## ข้อสังเกต

การเข้าถึงเครื่องมือสร้างมีขั้นตอนกำกับ หน้าเริ่มต้นขออีเมลและที่นั่งในเวิร์กช็อปปฐมนิเทศ หรือรหัสเชิญ ข้อกล่าวอ้างด้านการปฏิบัติตามข้อกำหนด (FERPA, COPPA, GDPR, CCPA, SOC 2 Type II) คำมั่นว่างานของคุณจะไม่ถูกนำไปฝึกโมเดลภายนอก และการโอนสิทธิ์ในผลลัพธ์ให้ผู้สร้าง ควรอยู่ในข้อตกลงการประมวลผลข้อมูล มิใช่เพียงหน้าโฆษณา ส่วนการเปรียบเทียบความสามารถกับ MagicSchool และแชตบอตรายใหญ่เป็นข้อมูลของ Playlab เอง ลงวันที่กลางปี 2026 ผลิตภัณฑ์เติบโตจากงานด้านการเขียนโปรแกรมโดยผู้ใช้ปลายทางที่เชื่อมโยงกับ Scratch และ MIT Media Lab
