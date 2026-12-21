---
title: SAMR 模型
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [educational-development, learning-design, teacher-ai-competency]
technology: [ai-technologies, technology-acceptance-model]
page_kind: [framework]
audience: [instructors, curriculum designers, researchers]
level: [k 12, higher ed]
confidence: high
pedagogy: [tpack]
translation_of: "concepts/samr-model"
source_updated: "2026-12-18T10:30:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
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
connected_concepts: [ai-education, tpack, technology-acceptance-model, icap-framework, ai-technologies, teacher-ai-competency, educational-development, learning-design, k-12, higher-ed, generative-ai]
connected_articles: [alsheikh-mapping-ai-integration-higher-education-2026, thermomix-genai-education-analogy-2026, rewriting-curriculum-genai-pedagogy-2026, crompton-faculty-technology-integration-standards-2026, elsayed-pedagogical-symbiosis-posthuman-learner, reclaiming-epistemic-agency-co-agency-2026, genai-use-changing-institutional-policy-physics-2026, jita-ai-mathematics-classrooms-inclusion-2026, an-faculty-genai-adoption-samr-2026, levy-nadav-teachers-perspectives-practices-regarding-integration-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **SAMR 模型** —— 由 Ruben Puentedura 發展的科技融入架構，依四個層級分類一項科技對學習的轉化程度：**替代（Substitution）、增強（Augmentation）、修改（Modification）與重新定義（Redefinition）**。較低的兩個層級（替代、增強）*強化*既有的任務——科技把原本做的事做得更好或更便利；較高的兩個層級（修改、重新定義）則*轉化*任務——任務本身變成先前不可能的樣子。在 [[ai-education|教育中的 AI]] 裡，SAMR 是追問 [[generative-ai|生成式 AI]] 究竟被用來漸進改善既有實務、還是被用來重新構想學習的標準視角；它與 [[tpack|TPACK]] 並列，用以描述教師*如何*融入科技，而不是*為何*接受科技。

## 值得思考的問題

- 當 AI 被引入一門課程時，它是替代（一個 [[conversational-ai|聊天機器人]] 取代搜尋框），還是重新定義（一項原本不可能的任務變成可能）？是什麼決定哪個層級才恰當——而轉化是否總是目標？
- SAMR 與 [[technology-acceptance-model|科技採納模型]] 回答不同的問題：採納理論問的是教師或機構*為何*接受某項工具；SAMR 問的是工具*多深*地改變了學習。一項特定的 AI 融入研究，實際上回答的是哪個問題？
- 一篇關於 [[higher-ed|高等教育]] AI 融入的 [[meta-analysis-systematic-review|系統性回顧]] 發現，多數應用落在替代或增強層級，只有一項研究接近重新定義。如果這是常態，它對 AI 的潛力與課堂現實之間的落差說明了什麼？
- SAMR 常被援引於 [[teacher-education|教師]] [[educational-development|專業發展]] 中，協助教育者規劃科技使用。為一堂課的 SAMR 層級分類，真的會改變教師的作為，還是它主要只是一個描述性的標籤？
- 批評者主張，SAMR 如同 [[tpack|TPACK]]，建立在一個人文主義本體論上，預設認知不因科技而改變，且對權力、資料所有權或公平性隻字未提。一個「融入層級」的視角是否足夠，還是 AI 時代的融入需要更具批判性的框架？

## 引言

SAMR 描述學習任務被科技轉化的深度。它的四個層級構成從強化到轉化的上升尺度：**替代**（工具取代另一項工具而無功能改變——聊天機器人取代搜尋引擎）。**增強**（工具取代並改進——文書處理器的拼字檢查取代打字機）。**修改**（任務被大幅重新設計——學生即時協作於一份共享的 AI 生成草稿）。以及**重新定義**（先前難以想像的新任務成為可能——學習者與生成式模型共創，其方式沒有非 AI 的對應物）。此模型廣泛用於 [[ai-technologies|教育科技]] [[research-methods-aied|研究]] 與 [[educational-development|教師專業發展]]，作為規劃與評估科技融入的詞彙，也是 [[tpack|TPACK]] 與 [[technology-acceptance-model|科技採納]] 架構的標準搭檔——儘管它回答的是與兩者都不同的問題。

## 四個層級代表什麼

- **強化（下半部）：** 替代與增強在不改變任務本質的情況下改善既有任務。多數例行的 AI 使用——[[automated-question-generation|題目生成]]、快速文字生成、摘要——都落在這裡：它更快、更便利，但並未改變學習者被要求做的事。
- **轉化（上半部）：** 修改與重新定義改變任務本身。[[vibe-coding|氛圍編程]]、與模型的即時共構，以及適性互動對話，都是生成式 AI 出現之前不可能的任務，代表此尺度的轉化端。

SAMR 常與 [[icap-framework|ICAP 架構]] 搭配，因為兩者相互對應：[[thermomix-genai-education-analogy-2026|Rummel、Nachtigall 與 Panadero（2026）]] 中四個從烹飪到學習的情境，把 ICAP 的 [[student-engagement|投入]] 模式對應到 SAMR 層級——ICAP 的*被動*對應 SAMR 的*替代*、*主動*對應*增強*、*建構*對應*修改*、*互動*對應*重新定義*——說明了一條從被動委派走向互動共構的進程。

## 來自研究的證據

- **高等教育的 AI 融入大致上是漸進的，而非轉化的。** [[alsheikh-mapping-ai-integration-higher-education-2026|AlSheikh 等人（2026）]] 在一篇 PRISMA 系統性回顧中，從 959 筆紀錄篩選出 22 項介入研究，以 SAMR 模型為 AI 融入評級，發現多數研究集中在**替代或增強**層級，較少落在修改，只有一項接近重新定義。AI 通常被引入以改善既有實務——以 [[automated-assessment|評量自動化]] 與 [[personalized-learning|個人化學習支援]] 為大宗——而不是重新構想課程或 [[learning-gains|學習成效]]。
- **具 AI 專長的教師仍大多只是增強。** 在一項招募具 AI 專長的美國 150 位教師調查中，對其開放描述做 SAMR 編碼，53.8% 的報告使用落在增強，23.7% 在修改，4.8% 在重新定義（[[an-faculty-genai-adoption-samr-2026|An、Oh 與 Schlitz，2026]]）。
- **SAMR 是分析 GenAI 驅動 [[curriculum-design|課程]] 變革的常見視角。** [[rewriting-curriculum-genai-pedagogy-2026|Sabani 等人（2026）]] 把五項課程轉變（從靜態到動態、從傳遞到能力、從在地到 [[governance|機構]]）對應到包括 SAMR 與建構式對齊在內的既有視角，用此模型釐清 GenAI 重塑課程所憑藉的 [[pedagogy|教學]] 機制。
- **SAMR 與 TPACK 支撐教師科技融入標準。** [[crompton-faculty-technology-integration-standards-2026|Crompton 等人（2026）]] 把他們的六項教師科技標準置於既有架構——[[tpack|TPACK]]、RAT、SAMR、SETI——與標準（ISTE、UNESCO、DigCompEdu）的脈絡中對照，其中多數針對 [[k-12]] 教育者，或只涵蓋教師角色中的 [[teacher-role|教學]] 部分，在高等教育教師發展上留下缺口。
- **SAMR 是後人文主義批判的對象。** [[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed（2026）]] 批判 TPACK、SAMR 與 [[ai-literacy|AI 素養]] 模型共享一套人文主義本體論，預設一個有界的學習者，其認知基本上不因科技中介而改變，並主張這些工具論架構無法處理 AI 在認知中的構成性角色。
- **是融入的架構，不是權力的架構。** [[reclaiming-epistemic-agency-co-agency-2026|Poudyal（2026）]] 將 SAMR 與 TPACK 及其他融入架構並列評估，發現它們都未處理公平的權力、資料所有權或課責，因而促生一個替代性的生態共能動架構。
- **學生的使用同樣對應 SAMR，而[[feedback|回饋]]橫跨每一層級。** 對一個 [[physics-education|物理]] 單元中 31–36 位學生的 GenAI 使用聲明進行編碼，把學習歸於替代至增強、排版歸於替代、任務執行歸於修改至重新定義，而回饋——檢查、釐清、驗證——則出現在全部四個層級（[[genai-use-changing-institutional-policy-physics-2026|Quince 與 Faulconer（2026）]]）。
- **深度與包容是兩條不同的軸。** [[jita-ai-mathematics-classrooms-inclusion-2026|Jita、Jita 與 Omoniyi（2026）]] 在 38 份文獻中把 SAMR 與 [[universal-design-for-learning|UDL]] 搭配，主張重新定義層級的任務仍可能排除語言、裝置或連線條件不符設計的學生。

## SAMR、TPACK 與科技採納：三者的差異

三個架構常被混為一談，但回答不同的問題：

- **[[technology-acceptance-model|科技採納模型]]**（TAM、UTAUT）解釋個人或機構*為何*接受並持續使用某項科技——知覺有用性、易用性與社會影響。
- **[[tpack|TPACK]]** 描述教師有效融入科技所需的*知識*——科技、教學與內容知識的交互作用，在 AI 時代延伸為 AI-TPACK／GenAI-TPACK。
- **SAMR** 分類一項科技*多深*地轉化學習任務，從強化到重新定義。

SAMR 最好被理解為一種融入深度的視角，用於規劃與評估，補充採納理論（解釋採用）與 TPACK（解釋教師能力）。在 AI 時代，它最有生產力的用法是追問生成式 AI 究竟被用來強化既有任務，還是被用來促成真正新的任務——這個區分貫穿整個[[assessment|評量]]與課程研究。

## 實務意涵

- **用 SAMR 問深度的問題，而不是規定轉化。** 強化本身並不較差；許多例行的 AI 使用是正當的替代。此模型是診斷性的，釐清某項使用實際改變了什麼。
- **與 ICAP 搭配。** SAMR 描述*任務*變成什麼；ICAP 描述學習者*如何投入*。兩者並用，可區分表面的替代與深度的互動共構。
- **以採納與公平的視角補足。** SAMR 對工具為何被採用、誰受益隻字未提。把它與 [[technology-acceptance-model|採納模型]] 及 [[equity-in-ai-education|公平性]] 分析搭配，避免以深度標籤取代 [[critical-thinking|批判性評估]]。
- **把漸進融入的證據視為一項發現，而不是失敗。** 若多數 AI 融入集中在替代／增強，設計任務就不是強推重新定義，而是認知到轉化性的使用需要不同的任務設計，而不只是更好的工具。

## 常見誤解

**「SAMR 層級越高代表教學越好。」** SAMR 是一個追問 AI 究竟*重新構想*學習還是*改善*既有實務的視角；它不是品質排名，重新定義也不是每個任務的正解。一個去除無效益步驟的替代，是以學習來判定的成功，而不是以它佔據的層級來判定。

**「AI 的採用正沿著階梯往上爬。」** 分布集中在底部。一篇關於 [[higher-ed|高等教育]] AI 融入的系統性回顧發現，**多數應用落在替代或增強，只有一項研究接近重新定義**。因此 SAMR 在此文獻中的實際用途大體上是診斷性的——它指出這個領域實際所在的位置。

**「SAMR 與 TPACK 是相互競爭的架構。」** 它們描述不同的事物：SAMR 描述任務的*轉化程度*，而 [[tpack|TPACK]] 描述教師良好融入科技所需的*知識*。一位教師可以具備高 TPACK 能力卻仍停留在替代層級，這就是兩者被一起使用、而非從中擇一的原因。

**「在一層級具轉化性的工具，在所有層級都具轉化性。」** 同一項生成式工具可以在一門課支持替代，在另一門課支持重新定義，因為層級是任務設計的屬性，而不是科技的屬性。把層級歸因於工具，會產生採納決策來取代設計決策。
