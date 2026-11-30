---
title: "Skills for Real Engineers"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-11-30T15:47:40-05:00"
type: resource
summary: "คอลเลกชันสกิลเอเจนต์ขนาดเล็กที่ประกอบกันได้แบบโอเพนซอร์สของ Matt Pocock รวมถึงสกิลการสอนที่ทำงานข้ามหลายเซสชัน สกิลการถามแบบไม่ผ่อนปรน และคำแนะนำในการเขียนเอกสารที่เอเจนต์ทำตามได้"
url: https://github.com/mattpocock/skills
source_code: https://github.com/mattpocock/skills
author: "Matt Pocock"
author_url: https://github.com/mattpocock
resource_type: [agent skill, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, human-ai-collaboration, teacher-ai-competency]
pedagogy: [self-directed-learning, metacognition, socratic-method]
technology: [generative-ai, prompt-engineering, pedagogical-agent]
audience: [instructors, learners, software developers]
level: [higher ed, adult learning]
confidence: high
translation_of: "resources/matt-pocock-skills"
source_updated: "2026-11-12T16:55:00-05:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_resources: [clarity, education-agent-skills]
connected_concepts: [socratic-method, self-directed-learning, metacognition, prompt-engineering, generative-ai, pedagogical-agent, ai-literacy, human-ai-collaboration, open-source, teacher-ai-competency]
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**Skills for Real Engineers** คือไดเรกทอรีสกิลเอเจนต์ที่ Matt Pocock เผยแพร่: ไฟล์คำสั่งขนาดเล็กที่ประกอบกันได้ ซึ่งติดตั้งใน Claude Code, Codex หรือเอเจนต์อื่น และเขียนขึ้นเพื่อให้ดัดแปลงมากกว่ารับไปใช้ทั้งชุด ส่วนใหญ่ของคอลเลกชันนี้รับใช้การทำงานซอฟต์แวร์ แต่มีหลายสกิลที่เป็นเครื่องมือทางการศึกษาซึ่งสร้างขึ้นเพื่อการสอนและการถาม ไม่ใช่เพื่อโค้ด

ตัวอย่างที่ชัดที่สุดคือ `teach` ซึ่งทำงานข้ามหลายเซสชันและถือว่าไดเรกทอรีที่ทำงานเป็นพื้นที่สอนที่มีสถานะ ความก้าวหน้าและคำถามที่ยังเปิดอยู่ของผู้เรียนจึงคงอยู่ระหว่างบทสนทนาแทนที่จะเริ่มใหม่ทุกครั้ง `grill-me` และ `grilling` ที่เป็นแกนของมัน สัมภาษณ์ผู้ใช้อย่างไม่ลดละเรื่องแผนจนทุกทางแยกคลี่คลาย ซึ่งคือ[[socratic-method|การถามแบบโสคราตีส]]ในฐานะกระบวนการที่ใช้ซ้ำได้ ไม่ใช่อารมณ์ของการสนทนา `wait-what` ตอบทันทีที่ข้อความหนึ่งสื่อไม่ถึง โดยอธิบายใหม่ด้วยภาษาธรรมดาพร้อมบริบทที่ขาดหาย ซึ่งเป็นการเคลื่อนไหวที่ผู้สอนทุกคนรู้จักจากการเห็นคำอธิบายพลาดในครั้งแรก `writing-for-agents` ครอบคลุมวิธีเขียนเอกสารที่[[prompt-engineering|เอเจนต์]]ทำตามได้ ซึ่งตอนนี้เป็นรูปแบบปฏิบัติของการเขียนคำสั่งสำหรับเนื้อหาคอร์สที่ทำด้วย[[pedagogical-agent|เอไอ]] `to-questionnaire` เปลี่ยนการตัดสินใจหนึ่งเรื่องให้เป็นแบบสอบถามสำหรับคนที่ตอบได้ `handoff` ย่อบทสนทนาให้เป็นเอกสารที่เอเจนต์ตัวอื่นทำต่อได้ และ `wizard` สร้างการแนะนำแบบมีปฏิสัมพันธ์สำหรับขั้นตอนที่มีแต่คนทำได้ ถ้าสิ่งที่คุณต้องการคือวงจรการสอนกวดวิชาเพียงอย่างเดียว ไม่ใช่ไดเรกทอรีให้ดัดแปลง Jane Street เผยแพร่[สกิล `socratic-tutor`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md)ที่ทำหน้าที่เดียว ซึ่งดำเนินการวินิจฉัย จัดระดับทักษะย่อยแต่ละตัวที่ระดับ 0-5 ตั้งตารางการทบทวนแบบเว้นช่วง และปิดท้ายด้วยการประเมิน โดยไม่มีกรอบแบบวิศวกรรม และมีกลไกป้องกันการทดสอบผู้เรียนที่เพียงต้องการคำตอบเร็ว ๆ

## สิ่งที่ควรรู้ก่อนรับไปใช้

ทุกอย่างเป็น[[open-source|โอเพนซอร์ส]]ภายใต้ MIT และหยิบไปเป็นจุดตั้งต้นสำหรับ[[ai-literacy|ความรอบรู้เอไอ]]ในท้องถิ่นหรือ[[self-directed-learning|การเรียนรู้ด้วยตนเอง]]ได้ฟรี การนำไปใช้มีวงกว้างและเคลื่อนเร็ว: ราว 270,000 ดาวและ 23,000 ฟอร์กเมื่อตรวจในเดือนกันยายน 2026 โดยคอมมิตล่าสุดวันที่ 18 กันยายน 2026 ข้อควรระวังคือขอบเขต สกิลเหล่านี้ถือบริบทการทำงานแบบ[[human-ai-collaboration|วิศวกร]] และถูกจัดเป็นกลุ่มวิศวกรรม ผลผลิต ผลลัพธ์เลิกใช้ และงานที่กำลังทำ ดังนั้นบางรายการยังไม่เสร็จหรือถูกปลดระวางอย่างชัดเจน และ README ก็ทำหน้าที่เป็นแบบลงทะเบียนรับจดหมายข่าวไปด้วย ควรถือสกิลด้านการสอนและการถามเป็นส่วนที่ถ่ายโอนไปใช้ได้ และคาดว่าจะต้องเขียนใหม่ทุกตัวก่อนนำไปวางต่อหน้านักศึกษา
