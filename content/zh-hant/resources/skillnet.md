---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "開源、可自架的課程建構器，把一個主題或上傳的文件變成課節、練習、有來源依據的導師，以及用 OpenUI 即時生成的介面。"
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**SkillNet** 是 ANFAIA 專案的一個[[open-source|開源]]適性課程系統，以 Apache 2.0 釋出，用 Docker 跑在你自己的基礎設施上。你給它一個主題，或上傳 PDF、DOCX、Markdown 或 TXT 材料；它會搭出一門帶課節與練習的課程，配備一名能檢索已收錄來源並給出來源的導師，並記錄選課、嘗試與掌握程度。網站把這個版本標為開發中。

## 你可以用它做什麼

與眾不同之處在介面。SkillNet 用 [OpenUI](https://github.com/thesysdev/openui) 組合每一次學習經驗，這是一個生成式介面框架，其 OpenUI Lang 是一種緊湊、以串流為先的格式，用於模型輸出的介面標記；元件庫會被轉成提示指令，渲染器則在權杖到達時把結果畫出來。SkillNet 把真實的套件 `@openuidev/react-lang@0.2.9` 與 `@openuidev/lang-core@0.2.10` 固定到確切版本，在建置步驟裡從自己的前端元件目錄產生提示，並把回傳的方言渲染到自己註冊的元件上。它的調適文件把反應層關掉：沒有工具提供者，沒有動作，沒有回流到模型的狀態更新，所以介面對每位學習者都不同，但介面之間並不對話。學習元件來自 Didact 的一個固定子集，那是一個為教學而建的 React 元件庫。設定了提供者之後，它也會產生播客、資訊圖、投影片與旁白影片，而一個 REST API 加上可選的 A2A 與 MCP 適配器，讓其他工具可以驅動它。

## 適合誰

想要檢視並自架整套堆疊、而不是呼叫 API 的[[adaptive-learning|適性學習]]團隊；寧願上傳自己的材料、而不是從空白模型起步的教師與課程設計者；以及把[[generative-ai|生成式介面]]當成一種可用模式的開發者，因為這是一個已發佈的學習產品，渲染的是模型生成的介面而不是模型生成的文字。它也適合組織新人訓練，網站把這一項與課堂和自學並列。

## 備註與提醒

自架就是取用模式：軟體免費，但模型推論要你自己付費，透過相容 OpenAI 的提供者或本機模型。OpenUI 處在 0.2.x 的 API 上，其自身的整合方都預期它會被破壞，這也是 SkillNet 固定確切版本並保留漂移測試的原因。反應層被關掉，是對[[personalized-learning|個人化]]的真實限制：系統能改變學習者看到哪一個介面，卻不能讓他們透過介面行動並把結果回饋回去。網站自己的說法是，把互動經驗生成得好仍然昂貴而緩慢，最早的例子是示範，而不是一種普遍能力。

## 相關概念

- [[generative-ai|生成式 AI]]
- [[adaptive-learning|適性學習]]
- [[personalized-learning|個人化學習]]
- [[open-source|開源]]
