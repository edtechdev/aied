---
title: "OmniEdu"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "โมเดลพื้นฐานแบบเปิดสำหรับ K–12 ขนาด 4B, 9B และ 27B ที่เผยแพร่พร้อมชุดคำสั่งสอน กระบวนการจัดการข้อมูล การตั้งค่าการปรับละเอียด และชุดเครื่องมือประเมิน"
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"

---


*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

**OmniEdu** คือส่วนที่เผยแพร่ของ[[omniedu-open-educational-foundation-models-2026|บทความ OmniEdu]] ได้แก่โมเดล K–12 สามขนาดที่ 4B, 9B และ 27B บนเบ็กโบน Qwen ซึ่งเผยแพร่พร้อมชุดคำสั่งสอน 69,999 ตัวอย่าง กระบวนการหกขั้นตอนที่สร้างชุดนั้น การตั้งค่าการปรับละเอียด และชุดเครื่องมือประเมิน บทความรายงานว่าโมเดลได้คะแนนเท่าใด ส่วนคลังโค้ดคือสิ่งที่ทำให้ห้องแล็บหรือเขตการศึกษาสามารถโฮสต์และฝึกโมเดลเหล่านี้ใหม่ได้

## สิ่งที่คุณทำได้กับเครื่องมือนี้

คุณรันขนาดใดก็ได้ในสามขนาดด้วยตนเอง น้ำหนัก BF16 มีขนาดรวม 8.46, 17.53 และ 50.96 GiB ในรูป safetensors และบิลด์ FP8 ลดขนาดดาวน์โหลดลง 37–44% (5.14, 11.09 และ 28.30 GiB) โดยรีลีส Pro ในเดือนพฤศจิกายน 2026 เพิ่มบิลด์ GGUF สำหรับการอนุมานในเครื่อง คลังโค้ดมีสูตร vLLM สำหรับปลายทางที่เข้ากันได้กับ OpenAI ที่บริบท 32,768 โทเคน และปิดโหมดคิด เนื่องจากการฝึกใช้แม่แบบที่ไม่คิด แพ็กเกจ Python ชื่อ `omniedu` ห่อการแชต อินพุตภาพ คำสั่งสอนเฉพาะงาน การรันแบบกลุ่มด้วย JSONL และชุดการประเมินที่ครอบคลุมเกณฑ์มาตรฐานทางการศึกษาและทั่วไปสิบสองรายการ พร้อมการให้คะแนนคำตอบแบบเปิด ชุดคำสั่งสอนโหลดจาก Hugging Face ในชื่อ `core_v6_full_system_prompted` และโฟลเดอร์ `data_preparation/` กับ `training/` เก็บกระบวนการและคอนฟิก LLaMA-Factory ที่อยู่เบื้องหลังการ[[llm-training-and-fine-tuning|ปรับละเอียด]]แบบปรับทุกพารามิเตอร์

## เหมาะสำหรับใคร

อาจารย์และนักวิจัยที่ต้องการเส้นฐาน K–12 ที่ทำซ้ำได้และตรวจสอบเองได้ แทนที่จะเป็นการเรียกผ่าน API นักพัฒนาที่สร้างชั้น[[intelligent-tutoring|การสอนแบบชาญฉลาด]]หรือ[[scaffolding|นั่งร้านการเรียนรู้]]บนน้ำหนักที่พวกเขาโฮสต์เอง และกลุ่มที่ศึกษาการออกแบบการกำกับดูแล เนื่องจากทุกตัวอย่างในชุดคำสั่งสอนถูกติดป้ายตามความสามารถ มิใช่ตามรายวิชาหรือแหล่งที่มา

## ข้อสังเกตและข้อควรระวัง

โค้ดเป็น Apache-2.0 ส่วนน้ำหนักและชุดข้อมูลและเกณฑ์มาตรฐานของบุคคลที่สามทุกชุดยังคงสัญญาอนุญาตของตนเอง การนำไปใช้เชิงพาณิชย์จึงต้องมีการตรวจสอบแยกต่างหาก การดาวน์โหลด FP8 ที่เล็กกว่าไม่ได้ยืนยันว่าจะใช้หน่วยความจำในการให้บริการน้อยลง เพราะ Transformers อาจคลายน้ำหนัก FP8 แบบเป็นบล็อกเมื่อโหลด ซึ่งเป็นเหตุผลที่คลังโค้ดชี้ไปที่ vLLM สำหรับรูปแบบนั้น และหอคอยภาพยังไม่ถูกควอนไทซ์ ผู้เขียนระบุว่าคะแนน[[benchmark|เกณฑ์มาตรฐาน]]ไม่ได้ยืนยัน[[learning-gains|ผลการเรียนรู้]]ในชั้นเรียน และผลลัพธ์ต้องได้รับการตรวจทานจากนักการศึกษาก่อนนำไปใช้ในเรื่องที่มีผลสำคัญ ผลลัพธ์ของพวกเขาเองก็ไม่สม่ำเสมอ โมเดลเชิงพาณิชย์ยังคงนำในอัตราการชนะของนั่งร้านการเรียนรู้ และการวินิจฉัยสภาวะความรู้สูงสุดอยู่ที่ประมาณ 54%
