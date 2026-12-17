---
title: "Learning Commons"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-02T21:30:00-05:00"
translation_of: "resources/learning-commons"
source_updated: "2026-11-05T02:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "為教育產品提供的開放 AI 基礎設施：涵蓋標準與課程的知識圖譜、為 LLM 輸出打分的評估器、供教師工作流程使用且不綁定模型的代理技能，以及可把課程載入學習管理系統的 Curriculum Sync。"
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-11-04"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Learning Commons** 發布三項開放工具，用來把 AI 功能架在真實的課程內容之上——一套涵蓋學術標準、課程與學習科學研究的**[[knowledge-graph|知識圖譜]]**、一個用來評判生成文字的 **Evaluators** 函式庫，以及供常見教師工作流程使用、不綁定特定模型的**[[agentic-ai|代理技能]]**（Agent Skills）——並營運一個平台，加上可把課程載入[[edtech-platform|學習管理系統]]的 Curriculum Sync。

## 你可以用它做什麼

**把生成內容對齊到課程標準。** 知識圖譜以單一共用結構描述（schema），把標準、[[curriculum-design|課程]]與研究建模為實體與關係。產品可以查出某個項目該對應的標準、沿著先修關係移動，或把輔導內容扎根於它理應教授的那套課程，而不必自行建置與維護資料管線。

**在學生看到之前先為生成輸出打分。** **Evaluators** 量測 [[llm|LLM 輸出]]的各種屬性——文本複雜度、[[feedback|回饋]]、標準對齊與可遷移能力（durable skills）——並以 Python 與 TypeScript SDK 的形式發布於 npm 與 PyPI。實務上，它們可在提示或模型更動時作為回歸檢查、在候選模型之間做比較，或作為生成題目與說明的過濾器。

**把教師工作流程打包。** **Agent Skills** 以開放、不綁定模型的格式，打包指示、參考資料與[[guardrails|護欄]]：理解檢核、分層的課程差異化、符合標準的教案，以及備課。它們可以直接放進代理框架，也可以當作現成的範本，用來了解一套可靠的課堂工作流程需要多少結構。

**把課程搬進學習管理系統。** Curriculum Sync 是平台端的步驟，把一份標準對照圖變成課程在 LMS 裡真正可用的東西。

## 適用對象

為課程與[[assessment|評量]]產品打造 AI 功能的開發者，以及提供這些產品所對齊之資料的課程或標準團隊。[[teacher-role|教師]]可以自行使用 Agent Skills，但儲存庫本身的定位是給「要把工具送上線的人」用的基礎設施。

## 說明與注意事項

[[open-source|開放原始碼]]並不代表資料也開放。知識圖譜與 Evaluator 的程式碼採 MIT，Agent Skills 採 Apache-2.0，而每一份資料集各有自己的取用標籤——Open、Open + Gated 或 Gated——Gated 內容不在儲存庫所引用的開放授權範圍內，因此在使用前請先查閱資料集目錄，別直接假定可以再利用。Evaluator 的提示內容為 CC BY 4.0，但它使用的標註語料 CLEAR 與 PERSUADE 2.0 為 CC BY-NC-SA 4.0。平台及其背後的資料集都需要帳號。
