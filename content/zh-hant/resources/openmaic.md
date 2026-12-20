---
title: "OpenMAIC"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/openmaic"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "MAIC 的開源釋出版本：一套多代理教室，能把一個主題或文件變成投影片、測驗、互動式模擬與專題式活動，並由 AI 教師與 AI 同學實際授課。"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**OpenMAIC** 是 [[intelligent-tutoring|MAIC 研究]]所述 MAIC 多代理教室的開源釋出版本：只要描述一個主題或附上自己的教材，它就會生成一整堂課——投影片、測驗、互動式 HTML 模擬與專題式活動——再由會說話、會在白板上畫圖、也會參與討論的 AI 教師與 AI 同學實際授課。這是一間可以真的跑起來、而不只是讀介紹的教室背後的程式碼。

## 你可以用它做什麼
一鍵生成能在幾分鐘內，從一段提示或上傳的文件、音訊、影片產出一堂課。多代理層再加上學習者可以加入或被點名的課堂討論、角色之間搭配白板插圖的圓桌辯論，以及由教師用投影片或圖解回答的自由問答。工作階段支援投影片組、測驗、互動模擬與 PBL，並可匯出成可編輯的 `.pptx` 或互動式 `.html`。1.0.0 版（2026 年 8 月）新增了代理工作台：一個以對話為先的工作區，能規劃與修改整門課程；可取消、續跑或調整方向的伺服器端持久工作階段；以及 24 項內建技能，涵蓋投影片、測驗、互動元件、圖像、影片與語音。`SKILL.md` 套件則讓代理框架能從通訊軟體裡建構教室。

## 適用對象
想要生成後仍能自行編輯教材的教師與課程團隊、為多代理活動做原型的教學設計師，以及需要可自架教室而非託管產品的開發者。學校可以用 Vercel 或 Docker 部署，專案也在 open.maic.chat 提供託管示範。

## 說明與注意事項
採 MIT 授權，附英文與中文使用指南，並在 Discord 與飛書有活躍社群。它對模型中立：你至少得提供一組 LLM 供應商金鑰，而可選的本機元件（以 Lemonade 跑本機模型、以 FunASR 做語音辨識）能讓更多環節離線運行——所以「免費」說的是軟體，不是推論費用。背後的論文發表於 *Journal of Computer Science and Technology*（2026，DOI 10.1007/s11390-025-6000-0），截至 2026 年 9 月，該儲存庫已有超過 38,000 顆星。
