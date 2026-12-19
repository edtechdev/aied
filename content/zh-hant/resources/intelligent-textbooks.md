---
title: "建構智慧型教科書"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Dan McCreary 的開放原始碼指南，教人建構智慧型教科書：具備搜尋、導覽、術語表、測驗、概念圖譜與嵌入式模擬的線上教科書，以 MkDocs Material 與生成式 AI 打造，並附有一個由 AI 生成的互動式 MicroSims 庫。"
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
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
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Intelligent Textbooks** 網站是 Dan McCreary 的逐步指南，教人建構*智慧型教科書*——一種超越靜態 PDF 的線上教科書，加入了搜尋、站內導覽、術語表、目錄、測驗管理、公式呈現、社群媒體預覽、連結檢查，以及一張易於視覺化的**概念圖譜**，呈現一門課程中的所有概念及其相依關係。這份指南主張，今日許多課程都能受益於具備這些功能的高品質線上教科書，並示範如何以 [MkDocs](http://mkdocs.com/) 建置系統搭配 Material 主題與生成式 AI 來建立並維護內容。

關鍵做法在於：教科書是*以 Markdown 撰寫、由 AI 生成*，這是 [[vibe-coding|AI 輔助撰寫]]模式套用於[[curriculum-design|課程內容]]的具體實例——你不必親手維護一個大型網站，只要描述課程，讓生成式 AI 產出並維護頁面，由工具鏈負責導覽、搜尋與概念圖譜。搭配的 [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) 技能庫聲稱，能把「依課程描述建構第 2 級教科書」所需的任務自動化九成以上。

## 配套資源：MicroSims

這份指南最自然的配套，是 McCreary 的 **MicroSims** 庫（<https://dmccreary.github.io/microsims/>，原始碼：[github.com/dmcreary/microsims](https://github.com/dmcreary/microsims)），它提供智慧型教科書所嵌入的互動式模擬。*MicroSim*（微型模擬）是一種以 AI 生成的簡易互動式模擬，用來協助教師講解某個概念，可嵌入智慧型教科書或任何接受 `iframe` 的網站。MicroSims 有三點獨特之處：**AI 輔助生成**（標準化的設計樣式能把一段自然語言描述的模擬轉為可分享的資產）、**通用嵌入**（單一 HTML `iframe` 元素即可放進任何頁面），以及**透明且可修改的程式碼**（沒有黑箱——點一下就能在網頁編輯器中開啟該模擬，而 Creative Commons 授權讓多數教師無須支付授權費即可使用）。這個詞由 Valerie Lockhart 於 2023 年提出，當時她發現教師與學生幾乎不需訓練，就能用 p5.js JavaScript 程式庫做出模擬。

該專案也發布 MicroSim 中繼資料的 JSON Schema，讓 AI 工具能生成可搜尋的描述，並把分面式的 MicroSim 登錄庫列在發展藍圖上。描述這套框架的論文——*MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support*——發表於 arXiv（[2511.19864](https://arxiv.org/abs/2511.19864)）。範例模擬包括 Bouncing Ball、Projectile Motion、String Harmonics、Conway's Game of Life、Euler's Formula，以及股市報酬率圖表，每一項都在網站上即時運作。

## 適用對象

想建構或維護課程教科書的教師與教學設計師，尤其是在高等教育與專業訓練領域，再加上教師發展人員，以及任何以生成式 AI 撰寫教育內容的人。它適合熟悉 Markdown 與 Git 工作流程（或願意學習）的教育工作者，也適合希望由 AI 處理網站底層管線——搜尋、導覽、概念圖譜——以便專注於教學法的人。

## 說明與注意事項

這是一份實務者指南與工具鏈，而非同儕審查過的研究——它提出的是一套工作流程與自身的教育理據（「智慧型教科書引導學生在求知路上穿越各個概念」），而不是學習成效的證據。MicroSim 研究論文是最接近實證依據的東西，而它是自行發表在 arXiv 上。兩個專案都是開放原始碼（intelligent-textbooks 儲存庫標示 MIT 授權與 38 個星號；MicroSims 標示 Creative Commons 授權與 13 個星號），且都在積極維護。概念圖譜與術語表優先的結構對可發現性確實有幫助，但這份指南假設了一套相當技術性的撰寫流程——MkDocs、Git 與生成式 AI 工具——對部分教師可能構成門檻。截至收錄時，MicroSims 的登錄庫仍只列在發展藍圖上，因此要尋找某個既有的模擬，仍得靠網站本身的搜尋與導覽。
