---
title: "Primer"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/primer"
source_updated: "2026-11-13T17:40:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "華頓商學院生成式 AI 實驗室開發的開源編寫系統：把與教育工作者的一場結構化訪談，轉成可實際運行、能自我調適的學習模擬，並自帶導師、練習與回饋代理。"
url: https://gail.wharton.upenn.edu/primer/
source_code: https://github.com/wharton-generative-ai-labs/primer
author: "Wharton Generative AI Labs, University of Pennsylvania"
author_url: https://gail.wharton.upenn.edu/
resource_type: [custom app builder, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [scaffolding]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers, researchers, software developers]
level: [higher ed]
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
connected_concepts: [simulation, open-source, agentic-ai, learning-design, scaffolding, teacher-role]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

Primer 是一套[[open-source|開源系統]]，用「向 AI 描述一堂課」的方式建構教育[[simulation|模擬]]，而不必寫程式。教育者的判斷決定模擬要教什麼：訪談會引出教師對這堂課與學生的了解，設計文件讓這些知識可被檢視，而在教育者核可之前不會建構任何東西。

## 你可以用它做什麼

訪談一次只問一個問題：這堂課、學生的程度與[[prior-knowledge|先備知識]]、常見的[[misconceptions|迷思概念]]、教師的做法，以及成功將如何被評估。教育者可以說話或打字，也可以上傳課程大綱、教案或 [[rubrics|評分規準]]。回傳的是一份設計文件，涵蓋目標、情境流程、角色、利害關係與調適邏輯；教育者像修改教案一樣修改並核可它。接著由五個代理建構：Intake、Design、Casting Director、Image Generation 與 Experience Builder，後者負責把成果組裝給一位學生或整個班級。

執行時有三個代理面對學生。導師代理會啟動先備知識並讓迷思概念浮現。練習代理扮演角色扮演的對手，或 teachback 情境裡被教的學生——由學生解釋一個概念，並在被追問時修正說法。回饋代理從對話紀錄出發，討論具體的片段，以及所學如何延伸到情境之外。每個代理都有世界觀內的角色，以及一層追蹤目標、蒐集證據的教學層，教育者則會拿到個別與彙總報告。

## 適用對象

教師、教學設計師與教師發展人員，可以詳細描述一堂課，而不必為此寫程式。研究教育者參與式編寫或 [[agentic-ai|多代理工作流程]]的研究者，能得到一套可檢視的可用系統；開發者可以擴充它，因為提示、範本、檢核清單、協作編排模式與 TypeScript 程式碼全都開源。

## 注意事項與限制

作者稱 Primer 是實驗性原型，而非經審核的課堂產品。它尚未在課堂中作為學習介入被評估，也沒有人就 FERPA、COPPA、州級學生隱私法或學區政策審查過它，因此把它用在學生身上的機構必須自行承擔這項審查。軟體採 MIT 授權且免費，但執行模擬需要模型存取，這要花錢。由於它對模型中立，也可跑在本機或開放權重模型上，因此能部署在隱私規範較嚴格的地方。專案頁面連結了一份說明架構與提示的白皮書。2026 年 11 月查看時，儲存庫有 98 顆星與 16 個分支（fork）。
