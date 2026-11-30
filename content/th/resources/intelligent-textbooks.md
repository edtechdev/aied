---
title: "Building Intelligent Textbooks"
created: "2026-11-30T15:47:40-05:00"
updated: "2026-11-30T15:47:40-05:00"
type: resource
summary: "คู่มือโอเพนซอร์สของ Dan McCreary ว่าด้วยการสร้างหนังสือเรียนอัจฉริยะ: หนังสือเรียนออนไลน์ที่มีการค้นหา การนำทาง อภิธานศัพท์ แบบทดสอบ กราฟแนวคิด และการจำลองฝังในหน้า สร้างด้วย MkDocs Material และเอไอเชิงสร้างสรรค์ พร้อมคลัง MicroSim แบบปฏิสัมพันธ์ที่เอไอสร้างขึ้น"
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---

*คำแปลนี้สร้างด้วยเครื่องแปลอัตโนมัติจากหน้าภาษาอังกฤษ และยังไม่ผ่านการตรวจทานโดยเจ้าของภาษา*

เว็บไซต์ **Intelligent Textbooks** เป็นคู่มือทีละขั้นของ Dan McCreary ว่าด้วยการสร้าง*หนังสือเรียนอัจฉริยะ* — หนังสือเรียนออนไลน์ที่ไปไกลกว่าไฟล์ PDF นิ่ง ๆ ด้วยการเพิ่มการค้นหา การนำทางเว็บไซต์ อภิธานศัพท์คำศัพท์ สารบัญ การจัดการแบบทดสอบ สูตรที่เรนเดอร์แล้ว ตัวอย่างก่อนแชร์บนโซเชียลมีเดีย การตรวจลิงก์ และ**กราฟแนวคิด**ที่ดูภาพได้ง่ายซึ่งแสดงแนวคิดทั้งหมดในคอร์สและความสัมพันธ์เชิงพึ่งพากัน คู่มือนี้ให้เหตุผลว่าคอร์สจำนวนมากในปัจจุบันได้ประโยชน์จากหนังสือเรียนออนไลน์คุณภาพสูงที่มีคุณสมบัติเหล่านี้ และแสดงวิธีสร้างด้วยระบบ[MkDocs](http://mkdocs.com/)ควบคู่กับธีม Material และเอไอเชิงสร้างสรรค์เพื่อสร้างและดูแลเนื้อหา

การเคลื่อนไหวที่นิยามโครงการคือหนังสือเรียนถูก*เขียนใน Markdown และสร้างโดยเอไอ* ซึ่งเป็นตัวอย่างรูปธรรมของรูปแบบ[[vibe-coding|การเขียนเนื้อหาด้วยความช่วยเหลือของเอไอ]]ที่นำไปใช้กับ[[curriculum-design|เนื้อหาคอร์ส]]: แทนที่จะดูแลเว็บไซต์ขนาดใหญ่ด้วยมือ คุณอธิบายคอร์สแล้วให้เอไอเชิงสร้างสรรค์ผลิตและดูแลหน้าเหล่านั้น โดยชุดเครื่องมือจัดการการนำทาง การค้นหา และกราฟแนวคิด คลัง[Claude Code Skills](https://dmccreary.github.io/ibook-skills/)ที่มาคู่กันอ้างว่าทำงานอัตโนมัติได้กว่า 90% ของงานที่ต้องใช้สร้างหนังสือเรียนระดับ 2 จากคำอธิบายคอร์ส

## แหล่งข้อมูลเสริม: MicroSims

แหล่งที่มาคู่กันตามธรรมชาติของคู่มือนี้คือคลัง **MicroSims** ของ McCreary ที่ <https://dmccreary.github.io/microsims/> (ซอร์ส: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)) ซึ่งจัดหาการจำลองแบบปฏิสัมพันธ์ที่หนังสือเรียนอัจฉริยะฝังไว้ *MicroSim* (ไมโครซิมูเลชัน) คือการจำลองแบบปฏิสัมพันธ์อย่างง่ายที่สร้างด้วยเอไอเพื่อช่วยครูอธิบายแนวคิด และฝังได้ในหนังสือเรียนอัจฉริยะหรือเว็บไซต์ใดที่รับ `iframe` MicroSim โดดเด่นด้วยเหตุผลสามประการ: **การสร้างด้วยความช่วยเหลือของเอไอ** (แพตเทิร์นการออกแบบที่เป็นมาตรฐานเปลี่ยนคำอธิบายการจำลองด้วยภาษาธรรมชาติให้เป็นสินทรัพย์ที่แชร์ได้) **การฝังแบบสากล** (องค์ประกอบ `iframe` ของ HTML เพียงหนึ่งชิ้นวางมันลงในหน้าใดก็ได้) และ **โค้ดที่โปร่งใสและดัดแปลงได้** (ไม่มีกล่องดำ — คลิกเดียวเปิดการจำลองในโปรแกรมแก้ไขเว็บ และสัญญาอนุญาต Creative Commons ทำให้ครูส่วนใหญ่ใช้ได้โดยไม่ต้องจ่ายค่าอนุญาต) คำนี้บัญญัติโดย Valerie Lockhart ในปี 2023 หลังจากเธอพบว่าครูและนักเรียนสร้างการจำลองด้วยไลบรารี JavaScript ชื่อ p5.js ได้โดยแทบไม่ต้องฝึกอบรม

โครงการยังเผยแพร่ JSON Schema สำหรับเมทาดาทาของ MicroSim เพื่อให้เครื่องมือเอไอสร้างคำอธิบายที่ค้นหาได้ และมีทะเบียน MicroSim แบบหลายมิติอยู่ในแผนงาน บทความวิจัยที่อธิบายกรอบนี้ — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — อยู่บน arXiv ([2511.19864](https://arxiv.org/abs/2511.19864)) ตัวอย่างการจำลองรวมถึง Bouncing Ball, Projectile Motion, String Harmonics, Conway's Game of Life, Euler's Formula และกราฟผลตอบแทนตลาดหุ้น ซึ่งแต่ละอันทำงานสดบนเว็บไซต์

## เหมาะสำหรับใคร

ผู้สอนและนักออกแบบการเรียนการสอนที่ต้องการสร้างหรือดูแลหนังสือเรียนของคอร์ส โดยเฉพาะในอุดมศึกษาและการฝึกอบรมวิชาชีพ รวมถึงนักพัฒนาคณาจารย์และทุกคนที่ใช้เอไอเชิงสร้างสรรค์เขียนเนื้อหาการศึกษา เหมาะกับนักการศึกษาที่คุ้นเคยกับกระบวนการทำงานแบบ Markdown และ Git (หรือยินดีเรียนรู้) และต้องการให้เอไอจัดการงานโครงสร้างเว็บไซต์ — การค้นหา การนำทาง กราฟแนวคิด — เพื่อที่ตนจะได้โฟกัสที่หลักการสอน

## ข้อสังเกตและข้อควรระวัง

นี่คือคู่มือและชุดเครื่องมือของผู้ปฏิบัติงาน ไม่ใช่งานศึกษาที่ผ่านการทบทวนโดยผู้ทรงคุณวุฒิ — มันนำเสนอกระบวนการทำงานและเหตุผลรองรับทางการศึกษาของตัวเอง ("หนังสือเรียนอัจฉริยะพาผู้เรียนผ่านแนวคิดต่าง ๆ ในการแสวงหาความรู้") มากกว่าหลักฐานเกี่ยวกับผลลัพธ์การเรียนรู้ บทความวิจัย MicroSim คือสิ่งที่ใกล้เคียงหลักฐานเชิงประจักษ์ที่สุด และมันเผยแพร่เองบน arXiv ทั้งสองโครงการเป็นโอเพนซอร์ส (ที่เก็บโค้ด intelligent-textbooks ระบุสัญญาอนุญาต MIT และ 38 ดาว ส่วน MicroSims ระบุสัญญาอนุญาต Creative Commons และ 13 ดาว) และได้รับการดูแลอย่างต่อเนื่อง กราฟแนวคิดและโครงสร้างที่เริ่มจากอภิธานศัพท์มีประโยชน์จริงต่อการค้นพบเนื้อหา แต่คู่มือนี้ถือว่าผู้เขียนคุ้นเคยกับกระบวนการทำงานที่ค่อนข้างเทคนิค — MkDocs, Git และเครื่องมือเอไอเชิงสร้างสรรค์ — ซึ่งอาจเป็นอุปสรรคสำหรับคณาจารย์บางท่าน ณ เวลาที่นำเข้าเนื้อหา ทะเบียนสำหรับ MicroSim ยังอยู่ในแผนงานเท่านั้น การหาการจำลองที่มีอยู่แล้วจึงต้องพึ่งการค้นหาและการนำทางของเว็บไซต์เอง
