---
title: "Knowledge Spaces（知識空間）"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/knowledge-spaces"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一套免費、MIT 授權的十個 Claude Code Agent Skills，可把課程材料轉成知識空間理論的知識圖譜、適性評量與個人化教學計畫。"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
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
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Knowledge Spaces**（知識空間）是 Vanderbilt 大學資料科學研究院（Vanderbilt Data Science Institute）的一套十個 Claude Code Agent Skills，能在[[curriculum-design|課程]]自身的教材上執行完整的知識空間理論（Knowledge Space Theory）流程。給它一份教學大綱、教科書或課程標準文件，這些技能就會擷取原子知識項、提出先修關係、建構可行的知識狀態，再以這個結構進行適性評量與教學規劃。輸出是一份 JSON 的[[knowledge-graph|知識圖譜]]。

## 你可以用它做什麼

這些技能由四個階段組織。領域分析擷取知識項並分解學習目標；結構建構建立先修關係，並列舉可行狀態、邊界（fringes）與學習路徑；應用階段涵蓋以 BLIM 或 PoLIM 進行的適性評量、個人化教材生成與即時講授規劃；維護階段則在課程變動時更新結構。另有一項驗證技能，會在結構被使用之前檢查其數學與教育性質。該專案把整條流程建立在知識空間理論、能力導向知識空間理論（Competence-Based KST）、形式概念分析（Formal Concept Analysis）與證據中心設計（Evidence-Centered Design）之上，並附有超過 60 篇參考文獻的書目。

## 適用對象

想看見一門課程背後先修結構的教師、建構[[adaptive-learning|適性]]學習路徑的[[stakeholders|教學設計師]]，以及需要一套有原則的模型、而非臨時標記的開發者。研究者可以用這條流程為研究生成結構，但應把產出的圖譜視為假設，而不是經過驗證的領域模型。

## 說明與注意事項

該儲存庫採 MIT 授權、可自由複製，但它不是獨立工具：它需要 Claude Code CLI 與 Python 3.9 以上版本，而使用這些技能會消耗 Anthropic 的模型用量，所以軟體免費、推論不免費。提出先修關係時，Claude 扮演領域專家，而驗證技能檢查的是內部的數學與教育性質，並非這些關係對某一門課程是否正確；教師仍需自行審閱圖譜。這個專案很年輕——三次提交、沒有發行版本，2026 年 11 月 27 日檢視時有 35 個星號與 5 個分支——其貢獻說明也把「以真實學生資料進行實證驗證」與「LMS 整合」列為尚待完成的工作。

## 相關概念

[[adaptive-learning|適性學習]]、[[knowledge-graph|知識圖譜]]、[[assessment|評量]]、[[personalized-learning|個人化學習]]、[[learning-analytics|學習分析]]、[[curriculum-design|課程設計]]、[[intelligent-tutoring|智慧個別指導]]
