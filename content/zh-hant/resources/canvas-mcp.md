---
title: "Canvas MCP"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/canvas-mcp"
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個開放原始碼的 MCP 伺服器，讓 Claude、Cursor、Codex 及其他代理能在 Canvas LMS 內讀取與操作——內含學生、教師與教學設計師工具，寫入動作受到管制，學生資料則可選擇匿名化。"
url: https://github.com/vishalsachdev/canvas-mcp
source_code: https://github.com/vishalsachdev/canvas-mcp
author: "Vishal Sachdev"
author_url: https://github.com/vishalsachdev
resource_type: [developer tool, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-16"
foundations: [agentic-ai]
technology: [llm]
audience: [instructors, instructional designers, administrators, learners]
level: [higher ed]
connected_resources: []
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
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Canvas MCP** 是 Vishal Sachdev 開發的[[open-source|開放原始碼]] Model Context Protocol 伺服器，把 AI 用戶端連上一個 Canvas LMS 實例：代理可以列出學生即將到期的作業、讀取某門課的作業與繳交內容、向全班發訊息，或稽核一門課的無障礙狀況；這些全都透過伺服器公開的工具完成，而不是臨時抓取畫面。

## 你可以用它做什麼

伺服器提供三大類工具。學生工具針對 Canvas 本身的 `self` 端點回答「這週有什麼要交」、「我是不是都交了」、「我還剩幾次測驗作答機會」。教師工具可列出與建立作業、讀取繳交內容、批次評分、發送對話，以及取得作業[[learning-analytics|分析]]。教學設計師工具則涵蓋課程品質檢核與 WCAG 無障礙掃描。總計最多可提供 128 項工具，不過預設設定檔註冊的數量較少，啟用受功能旗標控管的工具才會增加數量。在工具之外，還有八項代理技能把多步驟做法打包成套——每週計畫、早晨課程健康檢查、批次評分決策樹、同儕審查流程、學期前課程稽核——可透過 `skills.sh` 安裝到 40 多個代理中。

## 適用對象

想讓代理處理課程周邊例行讀取與訊息往來的教師，以及正在評估連上 LMS 的代理究竟能觸及什麼的[[institutional-ai-infrastructure|機構團隊]]。教學設計師在這裡得到的是最接近自動化課程審查的東西。這個專案是[[agentic-ai|代理式工具]]的實例，層級落在單一機構的 LMS，而不是一個通用[[conversational-ai|聊天機器人]]。

## 注意事項與限制

安裝是在本機進行：需要 Python 3.11 以上、Canvas API token 與 URL，以及一個 MCP 用戶端，另有一個可雙擊安裝的 Claude Desktop 擴充套件。公開託管的伺服器已退役，因此若要共用部署，就得在機構自己的身分驗證機制後方自行架設。寫入工具受到管制——HTTP 伺服器除非明確允許寫入工具，否則為唯讀；刪除需要確認 token；程式碼執行在一個失效即關閉的沙箱中進行。隱私控制需自行開啟：回應匿名化、電子郵件遮蔽與 PII 過濾都必須啟用；README 也謹慎說明，這些措施可以支援 FERPA 的義務，但不構成法遵的成立，因為那取決於部署方式與所選的 AI 供應商。伺服器本身沒有遙測，但 Canvas 與所選的用戶端各自保留紀錄。本專案採 MIT 授權、持續開發中，關於目前的工具名稱與設定，以其自家的指南為準。
