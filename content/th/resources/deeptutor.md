---
title: "DeepTutor"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "ฉบับโอเพนซอร์สของกรอบการติวด้วยเอเจนต์ DeepTutor: พื้นที่ทำงานเดียวสำหรับการติว การสร้างคำถาม การฝึกจนชำนาญ การค้นคว้า และการสร้างภาพ พร้อมหน่วยความจำผู้เรียนที่ตรวจสอบได้"
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
connected_videos: [deeptutor-ollama-lifelong-tutoring]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent

---


*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**DeepTutor** คือการนำกรอบการติวด้วยเอเจนต์ที่ได้รับการประเมินใน[[intelligent-tutoring|งานศึกษา DeepTutor]] มาทำเป็นซอฟต์แวร์โอเพนซอร์ส และได้เติบโตเกินขอบเขตของบทความนั้นไปมากจนกลายเป็นพื้นที่ทำงานการเรียนรู้ที่ขับเคลื่อนด้วยเอเจนต์แบบทั่วไป การติว การแก้ปัญหา การสร้างแบบทดสอบ การฝึกฝนจนชำนาญ การค้นคว้า และการสร้างภาพ ใช้รันไทม์ความสามารถและบริบทของเซสชันร่วมกันชุดเดียว ดังนั้นโปรไฟล์ผู้เรียนที่สร้างขึ้นระหว่างการแก้ปัญหาจึงกำหนดคำอธิบายและข้อฝึกหัดที่ตามมา

## สิ่งที่คุณทำได้กับเครื่องมือนี้

โหมดทั้งสิบ — Chat, Ask Questions, Quiz, Research, Visualize, Solve, Course Study, Mastery Path, Immersive Reading และ Immersive Watching — ทำงานบนรันไทม์เดียวกัน โดยดึงจากฐานความรู้ หนังสือ ฉบับร่าง สมุดบันทึก คลังข้อสอบ และเพอร์โซนาที่นำกลับมาใช้ซ้ำได้ การดึงข้อมูลใช้หลายเอนจินโดยเจตนา: ไลบรารี RAG แบบมีเวอร์ชันบน LlamaIndex, PageIndex, GraphRAG, LightRAG หรือเซิร์ฟเวอร์ LightRAG ระยะไกล พร้อมกับฐาน WeKnora ที่โฮสต์เอง ไลบรารี Tencent IMA หรือ MarginNote หรือคลัง Obsidian ที่เชื่อมไว้ หน่วยความจำตรวจสอบได้แทนที่จะทึบตัน: ร่องรอย L1 บทสรุปผิวหน้า L2 และการสังเคราะห์ L3 ล้วนมองเห็นและแก้ไขได้ พร้อมกราฟหน่วยความจำที่เชื่อมแต่ละบทสรุปกับหลักฐานเบื้องหลัง ไบนารี `deeptutor` ให้ REPL ในเทอร์มินัลและสตรีม NDJSON สำหรับเอเจนต์ใดก็ตามที่ต้องการขับมันเป็นเครื่องมือ และชุมชน EduHub แจกจ่ายสกิลที่ติดตั้งได้

## เหมาะสำหรับใคร

คณาจารย์และนักวิจัยระดับอุดมศึกษาที่ต้องการเวอร์ชันที่นำไปติดตั้งได้ของกรอบที่บทความรายงาน นักพัฒนาที่สร้างบนรันไทม์แบบเสียบปลั๊กได้ และผู้เรียนที่กำกับตนเองซึ่งยินดีรันอินสแตนซ์ของตนเอง เอกสารอยู่ที่ deeptutor.info

## ข้อสังเกตและข้อควรระวัง

เผยแพร่ภายใต้สัญญาอนุญาต Apache 2.0 อยู่ที่เวอร์ชัน 1.6.9 ณ เดือนกันยายน 2026 โดยมีดาว GitHub ประมาณ 40,000 ดาว การประเมินที่ตีพิมพ์ซึ่งรองรับเครื่องมือนี้ — การปรับปรุงเฉลี่ย 10.8% ในตัวชี้วัดด้านการปรับให้เหมาะกับบุคคลเหนือเส้นฐานที่แข็งแกร่ง และการให้เหตุผลแบบเอเจนต์ทั่วไปที่แข็งแกร่งกว่า 29.4% ในแบบจำลองแกนหลักห้ารุ่น บนเกณฑ์มาตรฐาน TutorBench — สรุปไว้ที่[[zhao-deeptutor-agentic-personalized-tutoring-2026|หน้าบทความ]] ซึ่งข้อจำกัดของหน้านั้นใช้บังคับที่นี่ด้วย เช่นเดียวกับสแตก AI โอเพนซอร์สทุกชุด คุณต้องจัดหาคีย์ผู้ให้บริการแบบจำลองเอง และการติดตั้งบนเดสก์ท็อปหรือเซิร์ฟเวอร์ต้องใช้ Python 3.11 และ Node
