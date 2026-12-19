---
title: "Moodle AI 文字題型"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/moodle-qtype-aitext"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個以 GPL v3 釋出的開源 Moodle 題型，用大型語言模型依每道題目各自的提示與選用評分方案來為簡答題評分，可使用 OpenAI、Azure 或自架的 Ollama 模型，並把 AI 的回饋顯示給人工評分者。"
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment, academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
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
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

多數 AI 測驗整合會把每一份答案送進固定的評分呼叫。這個 Moodle 題型正好相反：[[rubrics|評分規準]]由教師撰寫。每道題目都帶有一個**[[prompt-engineering|提示]]**，告訴模型如何評估作答，以及一份選用的**評分方案**，說明分數如何給出，因此一道「用過去式寫一個句子」的題目可以規定：全對給十分、文法支離破碎給零分、每個拼字錯誤扣一分。模型回傳分數與[[feedback|回饋]]，教師手動評分時可以把該回饋與作答並列檢視。

## 你可以用它做什麼

在任何 Moodle 測驗中加入 AIText 題目，寫好提示與評分方案，並在編輯表單中用 AJAX **提示測試器**測試提示，而不必反覆預覽作答。評分透過兩個搭配的題目行為（立即與延後）執行，這兩個行為必須與題型一起安裝，藉此讓 AI 評分與 Moodle 的核心行為隔離；使用舊版 `interactivecountback` 行為的既有作答會在升級時移轉。若模型無法連線，評分會降級而不是報錯，因此作答不會遺失。由於這是原生的測驗題型，結果會像其他題目一樣進入成績簿，這正是課程團隊在把[[automated-assessment|自動評分]]當成試辦而非展示之前所需要的。

這個設計也把[[ai-feedback-quality|回饋品質]]的決定位置放對了：在教師撰寫的提示裡，而不是在廠商的預設值裡。準則可以檢視、可以修改，不過品質上限就是評分規準本身，提示含糊，評分就含糊。機構會把它用在[[formative-assessment|形成性評量]]所依賴的低風險、高頻檢查上——那些原本要有人每晚讀四十份簡答的場合。

## 適用對象

已經在維運網站的 Moodle 管理者與開發者、想要 AI 評分但不想另開平台或買商業授權的教師，以及需要可控制評分流程來做研究的學者。它需要 Moodle 4.5 或更新版本，以及模型的 API 存取權：透過 Moodle 的 AI 子系統使用 OpenAI 或 Azure，或透過 Local AI Manager 使用自架的 Ollama 實例，後者會讓學生文字留在本地基礎設施上。此外掛由 Marcus Green 維護，已上架 Moodle 外掛市集，撰寫時有 33 顆星與 36 次分支。

## 注意事項與限制

以 GPL v3 或更新版本[[open-source|開放原始碼]]，但免費不等於免費維運：模型 API 總得有人付費，而評分品質取決於模型選擇與提示設計。使用遠端供應商時，簡答會離開 Moodle 伺服器，因此機構的資料協議決定了什麼可以送出；無法把學生作品送出去的自架站點，則有 Ollama 這條路。儲存庫聲明沒有公開的準確度或一致性研究，因此不應在假定 [[llm|LLM]] 評分等同人工評分的前提下採用此外掛。任何成績要具有份量之前，[[assessment-validity|效度]]都必須在在地以人工分數建立。搭配的行為是硬性依賴：只安裝題型會讓題目無法評分。
