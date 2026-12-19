---
title: "OnMicro.AI"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/onmicro-ai"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個無程式碼建置工具，讓教育工作者製作聚焦的 AI 應用、以連結發布、透過 LTI 嵌入 LMS，並查看學生如何使用。"
url: https://onmicro.ai/
source_code: https://github.com/onmicroai/micro_ai
author: "The OnMicro.AI project"
resource_type: [custom app builder, application, collection of tools]
access: [freemium]
license: "AGPL-3.0"
last_verified: "2026-09-23"
foundations: [ai-literacy, ai-education]
pedagogy: [scaffolding, active-learning]
technology: [open-source, edtech-platform]
audience: [instructors, instructional designers, administrators]
level: [higher ed]
confidence: high
connected_resources: [vibes-diy]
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
connected_concepts: [teacher-ai-competency, learning-design, open-source, intelligent-tutoring, scaffolding, ai-literacy, edtech-platform]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**OnMicro.AI** 是一個給教育用的無程式碼建置工具，產出的是狹窄、目的明確的 AI 應用，而不是開放式聊天。教師設計一個結構化的工作流程、控制應用接受與回傳什麼、把它發布成學生不需帳號或授權就能打開的連結，然後查看這個應用本身的使用量、成本、滿意度與準確度。

## 你可以用它做什麼

應用可以嵌入 Canvas、Moodle、Blackboard 或任何[[edtech-platform|支援 LTI 的平台]]，成績與存取權限可同步；已發布的示例包括一個病人溝通[[simulation|模擬]]、一個在學生前進之前先評量理解程度的案例研究回饋應用，以及一個簡短的語言練習挑戰。使用分析正是專案主張以應用取代自製[[conversational-ai|聊天機器人]]的理由：設計過的流程可以被觀察與修正，開放式聊天則不能。可選擇主要供應商的模型，平台也會追蹤每個應用的執行成本。

## 適用對象

適合想要有界、可重複互動的教師與學習設計者，以及需要可支援部署路徑的管理者。這個儲存庫所記錄的是一項託管的商業服務：原始碼開放，平台同時以訂閱方式販售。

## 注意事項與限制

免費方案僅限 10,000 點 AI 額度與三個應用；無限應用與進階模型從 Pro 方案起，而 LTI 整合、單一登入與進階分析列在 Enterprise 方案，因此機構最需要的功能正是要付費的那些。依其 `LICENSE` 檔，儲存庫採 **AGPL-3.0** 授權，這對打算自行架設或修改的人很重要；其 README 仍寫著變更前的 LGPL，因此請讀授權檔而不是 README。機構也應在把學生作品送經託管第三方服務之前，確認自己的資料處理條款。
