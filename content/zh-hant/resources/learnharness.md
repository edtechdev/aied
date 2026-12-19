---
title: "LearnHarness"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/learnharness"
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一款免費、開放原始碼（AGPL-3.0）的桌面應用程式：AI 代理會測量學習者已經理解什麼、規劃通往目標的相依圖、一次只教一個推理步驟，並調整練習——同時維護一張由命題與推理鏈構成的持續性知識圖譜，讓後續會話直接讀取，而不必從頭開始。"
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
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
connected_videos: [learnharness-agent-harness]
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**LearnHarness** 是一款用於[[agentic-ai|代理輔助]]學習的桌面應用程式，它圍繞[[prior-knowledge|學習者既有的理解]]、而非一份主題清單來組織一堂課。專案描述了四個動作：**測量**，探查目標所依賴的各個觀念，找出理解斷在哪裡；**規劃**，推導出通往目標的相依圖，並以課程地圖呈現；**教學**，以「預測—解釋—核對」的節奏一次推進一個推理步驟，讓混淆在有任何東西疊上去之前先被修補；以及**練習**，針對學習者自身難題的一連串題目。

## 你可以用它做什麼

它最具特色的輸入是「思考欄」（thinking field）：學習者書寫或口述自己的推理與不確定之處，而不是只給答案；專案把這視為代理描繪推理樣貌的方式，而非一份對錯紀錄。它也能在背景研究問題、生成視覺化說明，並建構互動式示範。

累積下來的是一張由命題與推理鏈構成的[[knowledge-graph|知識圖譜]]，各條推理鏈都連回其來源會話，並由後續的教學與練習代理讀取作為脈絡；筆記可以匯入。專案表示，這張圖譜儲存的是觀念與其連結，而不是對能力的評分。

## 適用對象

獨自鑽研困難教材的學習者，以及想看看一個代理原生的[[intelligent-tutoring|AI 課業輔導]]在提示與狀態都可檢視時長什麼樣子的教師或開發者。它以 TypeScript 寫成、從原始碼執行，其測試文件記載為確定性測試，不呼叫模型。

## 說明與注意事項

免費指的是軟體，而非推論：學習者自備供應商金鑰、訂閱、本機的 Claude Code CLI 或任何 OpenAI 相容端點，並直接付費給供應商、沒有加價；即時計量表只估算已知的 API 成本。紀錄、對話與金鑰都以純文字檔留在本機，但專案提醒，本機儲存不等於離線處理，因為模型請求、可選的口述與網路研究都會連到外部服務。Windows x64 安裝程式未簽章，因此 Windows 會提出警告。專案未報告任何成效研究，因此其說法建立在陳述的理據上，而非實測結果；2026 年 11 月 2 日檢視時，該儲存庫約有 4,800 個星號。
