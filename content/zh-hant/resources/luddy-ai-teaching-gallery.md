---
title: "Luddy AI 教學展示館"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/luddy-ai-teaching-gallery"
source_updated: "2026-11-28T17:08:50-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Akesha Horton 為印第安納大學 Luddy 學院師生打造的 AI 教學工具索引：一個課程稽核顧問、一個結構化的 AI 回應活動、十一個 Canvas 外掛、一個為期六個月的教師方案，以及教師指南；每一項都有線上頁面，多數附有原始碼。"
url: https://akesha.github.io/gallery/
source_code: https://github.com/akesha
author: "Akesha Horton"
author_url: https://akesha.github.io/drkesha/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-28"
foundations: [ai-literacy, curriculum-design]
pedagogy: [reflection]
assessment: [process-oriented-assessment]
technology: [generative-ai, conversational-ai]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_concepts: [educational-development, ai-literacy, teacher-ai-competency, curriculum-design, process-oriented-assessment, academic-integrity, feedback, reflection, generative-ai]
connected_faqs: [faculty-development-ai, faculty-ai-competencies, redesign-assessment-ai-era]
connected_resources: [ai-infused-assignment-playbook, master-instructional-design]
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
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Luddy AI Teaching Gallery** 是 Akesha Horton 為印第安納大學 Luddy 資訊、計算與工程學院（Luddy School of Informatics, Computing, and Engineering）師生所做的 AI 作品精選索引。內容混合了實際運作的計畫、可用的工具、原型與個人專案，其中教學相關的那一部分，才是讀者能真正拿來用的。每一項都會開啟一個線上頁面，而多數工具是以獨立儲存庫的形式發布於 [github.com/akesha](https://github.com/akesha) 底下，並未直接從展示館連過去。

## 你可以用它做什麼

對課程設計最有用的項目是 **Luddy Course Coach**（[course-coach-2ms.pages.dev](https://course-coach-2ms.pages.dev/)），一個能在約 45 分鐘內稽核一門課程的 AI 顧問。它把每個計分項目分成 *Bedrock*（學生必須獨立完成的工作）與 *Signature*（AI 是協作者的工作），再逐一評估被 AI 取代的風險。它會用「偷懶的 AI」與「精明的學生」對大型專案做壓力測試，最後產出一份策略稽核報告，為每項作業附上可直接貼用的 AI 使用狀態說明。頁面聲明每一個成績都由真人簽核、不使用任何 AI 偵測器，並且在印第安納大學的資料規範內運作。

**DAIL**（[akesha.github.io/dail](https://akesha.github.io/dail/)）是面向學生的對應版本：對一則 AI 回應做結構化檢視，學習者先寫下自己的答案、精心設計一則[[prompt-engineering|提示]]、標出輸出哪裡對哪裡錯、給它評分，然後修改。它會匯出一份「AI 使用紀錄」，載明學習者接受了什麼、否決了什麼，這使它成為一份[[process-oriented-assessment|歷程]]紀錄而非分數，也是通往[[ai-literacy|AI 素養]]的一條具體路徑。

**Canvas 外掛**展示館（[akesha.github.io/canvasplugins](https://akesha.github.io/canvasplugins/)，原始碼：[akesha/canvasplugins](https://github.com/akesha/canvasplugins)）收錄十一個單一檔案的 HTML 工具——每週排程、工作流程圖、短衝看板、估算校準、回顧會議。每一項都根據學生輸入的內容算出些什麼，並在工作還來得及改變時把結果交回；每一項也都不在學生的瀏覽器之外儲存任何資料。

教師端包括 **100 Days of #AIinED**（[akesha.github.io/100daysofAIinED](https://akesha.github.io/100daysofAIinED/)，原始碼：[akesha/100daysofAIinED](https://github.com/akesha/100daysofAIinED)），這是一個為期六個月、從十月到三月的[[educational-development|教師學習方案]]，四月有成果展示；它把「有充分理由決定*不*使用 AI」也算作一種正確的完成。旁邊還有三份指南：一份內建問答助理的實戰指南、一個給資訊工程教師的證據中心，以及一份回顧 176 篇教學部落格文章的總回顧。

學生工具涵蓋專業對話的 AI 角色扮演練習（[akesha/scenario](https://github.com/akesha/scenario)）、一個刻意拒答的課業輔導工具，以及終端機與 Git 的瀏覽器內教學。

## 適用對象

正在決定一門課裡哪些環節該由 AI 介入的教師與[[learning-design|教學設計]]師，以及辦理整期同儕方案（而非一小時工作坊）的教師發展人員。學生工具適合目標在於對 AI 輸出做出[[evaluative-judgment|判斷]]、而非熟練操作某個模型的課程。

## 說明與注意事項

- **這是展示，不是產品線。** 展示館自己就這麼說：有些是運作中的計畫、有些是可用工具、有些是帶模擬資料的原型。同一頁上的塔羅應用、願景板與音樂影片屬於個人作品。
- **沒有授權，也幾乎無人採用。** 2026 年 11 月 28 日檢視時，這些教育類儲存庫都未標示授權，也沒有任何星號；該帳號下只有一個儲存庫採 MIT。公開程式碼可以閱讀，但未授權再利用。
- **這是一位設計師的作品集。** 它不是有支援管道的維護型生態系，各項目的成熟度從已發布的工具到原型都有。
- **合規說法出自作者。**「WCAG 2.2 AA」、「符合印第安納大學資料政策」與「永不使用 AI 偵測器」都出現在頁面上；這些說法都沒有經過獨立稽核。
- **Course Coach 給的是建議，不是證據。** 它無法證明重新設計能改善學習，其建議也承襲了所附[[assessment|評量]]材料的說法。
- **部分項目有管制。** Syllabus Studio 需要印第安納大學登入，校外的讀者只能看到說明。
