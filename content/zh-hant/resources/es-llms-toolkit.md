---
title: "ES-LLMs 研究工具包"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/es-llms-toolkit"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "ES-LLMs 個別指導架構的 MIT 授權可重現工具包：教學規則、一套 24 個情境的安全基準、合成學生模擬器、評分規準，以及一個多 LLM 評審。"
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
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
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**ES-LLMs 研究工具包**（ES-LLMs Research Toolkit）是 [[intelligent-tutoring|智慧個別指導]]架構的官方可重現儲存庫；該架構見於 [[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]]，把[[pedagogy|教學]]決策與回覆的措辭分開。程式碼採 MIT 授權，並按研究工具包而非可部署的輔導系統來組織：內含以規則為基礎的編排程式與專門化代理程式、一套 24 個情境的[[pedagogical-safety|教學安全]]基準、一個帶四種合成學生原型的蒙地卡羅[[simulation|模擬]]器、一個採七個維度[[rubrics|評分規準]]的多 LLM 評審，以及論文中使用的真人評量材料。

## 你可以用它做什麼

`benchmark` 資料夾以 JSON 存放 24 個情境的安全集，包含提示濫用與離題干擾的案例。`simulator` 依 BKT 參數執行大批次的合成學生會話。`evaluator` 內含評審提示詞，以及一個用六個前沿模型為對話紀錄評分的腳本；`metrics` 則計算提示效率與約束遵循度。`evaluation` 資料夾提供真人評分規準，`examples` 資料夾收錄匿名化的專家評分與模擬輸出。一個 Colab 筆記本示範整條流程，儲存庫中也連結了一個公開沙盒。

## 適用對象

想重現或質疑論文中各項比較的研究者，以及正在打造約束條件繁重的 [[llm|LLM]] 輔導系統、想看到「確定性編排程式加單一渲染步驟」完整範例的開發者。教學設計師可以讀規則與評分規準，了解可稽核的[[agentic-ai|多代理程式]]輔導策略長什麼樣子，但這個儲存庫並不是可直接用於課程的應用程式。

## 說明與注意事項

這套工具包是研究原型，既不是 LMS 整合，也不是代管式輔導服務。執行它需要 Python，而 LLM 評審與渲染器還需要服務供應商的 API 金鑰；MIT 授權涵蓋程式碼，不涵蓋模型用量。沙盒與評量資料是作者自行發布的，2026 年 11 月 27 日檢視時，儲存庫沒有任何帶標籤的發行版本、只有兩個星號，因此應把它視為早期的可重現套件，而非持續維護的產品。基準與評分規準編碼的是本文的教學規則；拿它們去評判另一套輔導系統，等於假定這些規則就是正確標準，而這正是另一項獨立評量應該檢驗的問題。

## 相關概念

[[intelligent-tutoring|智慧個別指導]]、[[llm|大型語言模型（LLM）]]、[[agentic-ai|代理式 AI]]、[[knowledge-tracing|知識追蹤]]、[[assessment|評量]]、[[explainable-ai|可解釋 AI]]
