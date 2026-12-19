---
title: "Claw-ED"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一個本地優先的 AI 教學助理，能把你自己的課程材料轉化為可編輯的教案草稿、學生教材與投影片，並由你自行選擇模型。"
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
translation_of: "resources/claw-ed"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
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
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Claw-ED** 是一個本地優先的教學助理，會從你自己的課程材料起草教案。教師匯入自己的來源資料、提出教案需求，就會得到可編輯的草稿，以及面向學生的教材與投影片；這些內容以教師自行選擇的模型生成，而不是綁定單一廠商。

## 你可以用它做什麼

工作流程從匯入、起草、審閱到匯出，草稿被視為教師後續編輯的起點，而不是可直接發放的成品講義。教案工作會排入佇列且可回復，因此長時間生成若中斷，可以續跑而不必重來，生成的產物也能下載。它也會透過 MCP 伺服器把工具開放給一個 [[agentic-ai|代理]]，並可連接 Google Drive，讓學校把它接上既有的儲存與排程系統。

本專案刻意保持模型中立。它並列說明本機 Ollama 模型、低價的 OpenRouter 路由與託管選項，且其模型指南標有日期，清楚表明這些建議是依型錄整理的起點，而非由教師評分得出的品質判斷。

## 注意事項與限制

這套軟體可免費使用，其原創程式碼以 MIT 授權釋出為 [[open-source|開放原始碼]]，但第三方元件仍依其各自條款；若使用託管模型，執行時需自行支付模型推論費用。專案自稱為經教師審閱的 beta，並在 README 中明白表示：通過其 CI 並不代表在實際模型上具備教學品質——這正是看待此領域綠色測試結果的正確方式：它驗證的是軟體，而不是[[pedagogy|教學法]]。專案由 MacxLabs 維護，並接受經教師審閱的示範教案作為貢獻。
