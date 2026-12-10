---
title: "Knowledge Spaces"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "ชุดสกิล Claude Code Agent Skills จำนวนสิบสกิลที่ใช้ฟรีภายใต้สัญญาอนุญาต MIT ซึ่งเปลี่ยนเนื้อหาคอร์สให้เป็นกราฟความรู้ตามทฤษฎี Knowledge Space Theory การประเมินแบบปรับเหมาะ และแผนการสอนเฉพาะบุคคล"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
translation_of: "resources/knowledge-spaces"
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**Knowledge Spaces** เป็นชุดสกิล Claude Code Agent Skills จำนวนสิบสกิลจาก Vanderbilt Data Science Institute ที่ดำเนินกระบวนการ Knowledge Space Theory ครบวงจรบนเนื้อหาของคอร์สเอง ป้อนหลักสูตร หนังสือเรียน หรือเอกสารมาตรฐานให้สกิลเหล่านี้ แล้วสกิลจะสกัดรายการความรู้ระดับอะตอม เสนอความสัมพันธ์เชิงพื้นฐานก่อนเรียน สร้างสถานะความรู้ที่เป็นไปได้ แล้วใช้โครงสร้างนั้นเพื่อการประเมินแบบปรับเหมาะและการวางแผนการสอน ผลลัพธ์คือ[[knowledge-graph|กราฟความรู้]]ในรูปแบบ JSON

## สิ่งที่คุณทำได้กับเครื่องมือนี้

สี่ระยะจัดระเบียบสกิลเหล่านี้ ระยะการวิเคราะห์โดเมนสกัดรายการและแยกวัตถุประสงค์การเรียนรู้ ระยะการสร้างโครงสร้างสร้างความสัมพันธ์เชิงพื้นฐานก่อนเรียนและแจกแจงสถานะที่เป็นไปได้ ชายขอบ และเส้นทางการเรียนรู้ ระยะการประยุกต์ใช้ครอบคลุมการประเมินแบบปรับเหมาะด้วย BLIM หรือ PoLIM การสร้างเนื้อหาเฉพาะบุคคล และการวางแผนการบรรยายแบบทันเวลา ระยะการบำรุงรักษาปรับโครงสร้างเมื่อ[[curriculum-design|หลักสูตร]]เปลี่ยน สกิลการตรวจสอบความถูกต้องตรวจคุณสมบัติทางคณิตศาสตร์และการศึกษาก่อนนำโครงสร้างไปใช้ โครงการนี้ยึดกระบวนการบน Knowledge Space Theory, Competence-Based KST, Formal Concept Analysis และ Evidence-Centered Design พร้อมบรรณานุกรมมากกว่า 60 รายการ

## เหมาะสำหรับใคร

ผู้สอนที่ต้องการเห็นโครงสร้างเชิงพื้นฐานก่อนเรียนที่อยู่เบื้องหลังคอร์ส [[learning-design|นักออกแบบการเรียนการสอน]]ที่สร้างเส้นทาง[[adaptive-learning|แบบปรับเหมาะ]] และนักพัฒนาที่ต้องการแบบจำลองที่มีหลักการแทนการติดแท็กแบบเฉพาะกิจ นักวิจัยใช้กระบวนการนี้สร้างโครงสร้างเพื่อการศึกษาได้ แต่ควรถือกราฟที่ได้เป็นสมมติฐานมากกว่าแบบจำลองโดเมนที่ผ่านการตรวจสอบแล้ว

## ข้อสังเกตและข้อควรระวัง

ที่เก็บโค้ดใช้สัญญาอนุญาต MIT และโคลนได้ฟรี แต่ไม่ใช่เครื่องมือที่ใช้ได้ด้วยตัวเอง: ต้องมี Claude Code CLI และ Python 3.9 ขึ้นไป และการใช้สกิลเหล่านี้กินโควตาการใช้งานโมเดลของ Anthropic ซอฟต์แวร์จึงฟรีแต่การอนุมานไม่ฟรี Claude ทำหน้าที่เป็นผู้เชี่ยวชาญโดเมนเมื่อเสนอความสัมพันธ์เชิงพื้นฐานก่อนเรียน และสกิลการตรวจสอบตรวจคุณสมบัติภายในทางคณิตศาสตร์และการศึกษา ไม่ได้ตรวจว่าความสัมพันธ์เหล่านั้นถูกต้องสำหรับหลักสูตรหนึ่ง ๆ หรือไม่ ผู้สอนยังต้องตรวจทานกราฟเอง โครงการนี้ยังใหม่ — สามคอมมิต ไม่มีการออกเวอร์ชัน และมี 35 ดาวกับ 5 ฟอร์กเมื่อตรวจเมื่อวันที่ 27 พฤศจิกายน 2026 — และบันทึกการมีส่วนร่วมของโครงการเองระบุว่าการตรวจสอบเชิงประจักษ์กับข้อมูลผู้เรียนจริงและการเชื่อมต่อกับ LMS ยังเป็นงานที่ต้องทำ

## แนวคิดที่เชื่อมโยง

[[adaptive-learning]], [[knowledge-graph]], [[assessment]], [[personalized-learning]], [[learning-analytics]], [[curriculum-design]], [[intelligent-tutoring]]
