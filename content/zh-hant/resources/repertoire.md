---
title: "Repertoire"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/repertoire"
source_updated: "2026-11-19T10:52:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一套用來建構逐步式 AI 作業的網頁應用程式：由教師設定模型扮演的角色與學生使用上的關卡，而學生的身分不會進入模型的脈絡。"
url: https://repertoirebuilder.org/
author: "Joseph Slade"
author_url: https://repertoirebuilder.org/overview
resource_type: [custom app builder, application]
access: [free with account]
last_verified: "2026-11-19"
foundations: [learning-design]
technology: [llm]
ethics: [privacy, ai-use-disclosure]
audience: [instructors, instructional designers]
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
connected_concepts: [learning-design, guardrails, ai-use-disclosure]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

Repertoire 是一套打造 AI 融入式作業的建構工具，由奧勒岡州立大學（Oregon State University）的 Joseph Slade 開發，並由 AI Education Labs, Inc. 營運。它的前提是：放任使用的[[conversational-ai|聊天機器人]]，替代方案並不是禁止，而是結構——教師定義學生會依序走過的步驟、決定模型在每一步扮演什麼角色，並設定學生可以依賴它到什麼程度。作業接著以加入連結的形式發布，而不是以提示文件的形式發放。

## 你可以用它做什麼

- **為每份作業設定模型的角色。** 建構工具提供家教、[[socratic-method|蘇格拉底式]]提問者、回饋提供者與研究助理等預設，另可自訂提示，讓助理的行為符合任務需要。
- **在步驟之間設置關卡。** 某一步可以要求學生先說明自己的推理才能繼續，AI 協助也能按步驟設定上限——介面顯示的是剩餘次數，而不是無限制的取用。
- **選擇工作介面。** 學生在文件頁面上書寫，評註放在頁邊；若聊天或筆記本版面對任務更合適，也可以改用。
- **發布作業，並觀察推理而不只是產出。** 加入連結會讓學生註冊，進度會隨操作儲存，教師可以讀取每位學生的對話紀錄，並匯出為 CSV 或 Markdown。
- **先用 AI 草擬，再細修。** 設定可以從幾個問題、上傳的現有作業或先前的作業開始，由教師端的助理填出第一版草稿。

已發布的範例顯示了預期的範圍：一份物理學的證據與證詞任務、一個診斷 AI 實習生說明中推理錯誤的[[biology-education|生物]]學練習，以及一項檢查新聞報導是否正確描述研究設計的心理學任務。

## 適用對象

希望由[[learning-design|教學設計]]承載 AI [[educational-policy-ai|政策]]的[[higher-ed|高等教育]]教師，也就是寧願在任務內部限制模型可以怎麼用，而不願事後追查是否被使用的人。關卡與角色設定是[[guardrails|護欄]]在設計階段的體現，而這套應用瞄準的是課程作業，而非機構層級的聊天服務部署。

## 注意事項與限制

- **試驗階段。** 服務條款載明，目前是在試驗期間免費提供服務，並可能經通知後推出付費方案，功能也可能變更或下架。網站沒有公開的定價頁面；必須登入後才看得到價格。
- **隱私主張是架構性的，值得仔細閱讀。** 每位學生在每份作業會取得隨機的作業階段識別碼，學生帳號與該識別碼的對應留在 Repertoire 的伺服器上，模型只會收到匿名的作業階段、作業脈絡與學生的書寫內容。但政策本身也寫明了但書：學生自行輸入、足以辨識身分的文字，會和其他文字一樣被送出，而授課教師可以讀取對話紀錄。
- **第三方推論。** 回覆是透過 Anthropic 的 Claude API 產生，並以 OpenAI 的 API 作為備援；政策表示，截至 2026 年 9 月，商業條款排除以 API 輸入與輸出進行訓練。機構應透過自己的合約確認此事，而不是只憑網頁說明。
- **它不是評分工具。** 政策與條款都把「已達成目標」這類助理判斷描述為教師的輔助；成績與學術決定仍屬教師與機構，而是否向學生[[ai-use-disclosure|揭露 AI 使用]]則交由教師決定。
- **主機位於美國。** 資料存放於 Google Cloud Firestore，並由 Vercel 代管；政策說明了服務處理教育紀錄時所負的 FERPA 義務；美國境外的使用者會被告知其資料在當地處理。
