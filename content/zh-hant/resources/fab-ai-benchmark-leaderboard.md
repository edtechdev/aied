---
title: "Fab AI 基準測試排行榜"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/fab-ai-benchmark-leaderboard"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一份以中低收入國家教育基準為對象的模型排行榜，涵蓋教學法、基礎讀寫、SEND、視覺數學與多語言表現，並附上價格與開放權重欄位。"
url: https://www.fab-ai.org/benchmarks
author: "Fab AI"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
technology: [generative-ai]
level: [primary education, secondary]
audience: [policymakers, researchers, educational technology developers]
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
connected_concepts: [benchmark, digital-divide, equity-in-ai-education]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

Fab AI 用教育任務來評估模型，而這些任務在預算、頻寬與語言涵蓋都受限的地方才真正要緊——也就是這項[[benchmark|基準]]所針對的[[global-south|中低收入國家]]——並把結果發布成一份可排序的排行榜，而不是一篇論文。核心表格為[[pedagogy|教學]]法基準打分，與 SEND、視覺數學和視覺推理並列，另外還有涵蓋多語言教學法、基礎讀寫與朗讀評量的獨立分頁。

## 你可以用它做什麼

在大約 300 個模型之間比較教學法得分——目前從九十出頭一路低到 21%——然後依教育部真正必須權衡的指標排序：每百萬 token 的價格、參數量、是否開放權重以及發布日期。底部那一段的分布才是有用的部分。參數量低於 2B 的[[open-source|開放模型]]在教學法基準上落在 21% 到 43% 之間，而前沿模型位於九十出頭的區間，這就把「我們能不能在便宜硬體上離線執行它」變成一個可量化的取捨，而不是憑猜測。

值得把這一頁加入書籤的理由，是那個[[multilingual-learning|多語言]]教學法分頁。多數教育基準只測英語，而一個模型的教學法能力能否經得起翻譯，恰恰是多語言體系裡的教育部需要得到回答的問題。資料可以下載為 CSV，因此這些比較可以在本機重新執行。

## 適用對象

為國家體系挑選模型的決策者與採購團隊、研究 AI 支援教育中[[digital-divide|近用落差]]的研究者，以及需要一個不是英語考試的教學法目標的開發者。

## 說明與注意事項

排行榜是在基準自己的任務上衡量模型：一個高的教學法得分是關於這些題目的證據，而不是關於一間教室的證據。價格欄位按 3:1 的比例混合輸入與輸出 token 價格，這是一種建模選擇，而不是任何具體部署的實際花費。語言涵蓋與在地代管模型的涵蓋範圍會隨著新模型出現而變動，而小模型在低端的得分有相當一部分反映的是任務形式，而不只是能力。Fab AI 的定位明確針對中低收入國家，因此基準的題目集反映的是那個脈絡，不應被讀成一份通用的教育排名。留意發布日期：若干條目早於當前這一代模型。
