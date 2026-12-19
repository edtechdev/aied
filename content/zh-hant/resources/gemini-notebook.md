---
title: "Gemini Notebook"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/gemini-notebook"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Google 以來源為根據的筆記本助手（2026 年 7 月前名為 NotebookLM）：上傳一組文件後即可提問、產生學習輔助材料，並產出以這些來源為根據的音訊、影片與投影片。"
url: https://notebook.google/
author: "Google Labs"
author_url: https://notebook.google/
resource_type: [custom app builder, application]
access: [free with account, freemium]
last_verified: "2026-09-22"
technology: [generative-ai, rag, llm, multimodal]
foundations: [ai-literacy]
pedagogy: [self-directed-learning, retrieval-spacing-interleaving, video-education]
audience: [learners, instructors, researchers]
level: [secondary, higher ed]
confidence: high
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
verified: [links]
connected_concepts: [rag, ai-literacy, self-directed-learning, retrieval-spacing-interleaving, generative-ai, multimodal, video-education, hallucination-risk]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Gemini Notebook** 是 Google Labs 的 [[rag|檢索增強]]（retrieval-augmented）學習與研究助手，2026 年 7 月更名前名為 NotebookLM。一個筆記本就是一組由讀者自選的來源——PDF、文件、投影片、網站、貼上的文字，或 YouTube 影片的文字記錄——助手的每一個回答都從這些材料中提取，並附上指回原文的引用。一般用途的 [[conversational-ai|聊天助手]]依訓練資料作答，Gemini Notebook 則依讀者自己書架上的文件作答，而這項限制本身就是產品。

## 你可以用它做什麼

就整組來源提問、摘要長文件，並順著引用核對回答與其出處段落是否相符。除了聊天，Notebook 還會產出學習與簡報材料：音訊概覽（Audio Overviews），是兩位合成主播之間的播客式對話，可隨時插話提問；[[video-education|影片概覽]]（Video Overviews），包括 2026 年新增的直式短影片版本；[[visualization|心智圖]]（Mind Maps）、報告、[[retrieval-spacing-interleaving|快閃卡]]（Flashcards）、測驗、資料表、資訊圖表與投影片。2026 年 7 月的更新為每個筆記本配備一台安全的雲端電腦來執行程式碼，使該工具從「摘要來源」進一步走向「分析來源」。

## 適用對象

用自己課程材料複習的 [[self-directed-learning|自主學習者]]、把閱讀材料彙編成（品質仍待檢驗的）摘要的教師，以及需要通讀一批文獻的研究者。免費方案開放給任何擁有個人 Google 帳號的人，課堂使用的對象主要落在這一層；更高的額度、更長的來源與共享功能則屬於付費的 Workspace 與 Google One AI 方案。

## 說明與注意事項

Google 聲明：除非使用者主動提交意見回饋，個人帳號的內容不會用於訓練其模型；Workspace 的上傳、查詢與回答即使提交了回饋也不會用於訓練；[[privacy|資料不與第三方共享]]。然而，刪除的筆記本無法復原。上文的能力宣稱都出自廠商之口，學區或機構應對照自己的資料處理協議、而非產品頁面來核實。2026 年的報導還提到一場關於生成式播客所用聲音的訴訟（Google 已否認），這提醒我們音訊產出會引發 [[legal-issues-and-risks|肖像與聲音權問題]]，與來源根據（source-grounding）的保護措施是兩回事。生成的快閃卡、測驗與摘要都應視為需要對照來源核對的草稿；另外，免費方案的額度會無預警變動。
