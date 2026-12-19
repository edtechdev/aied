---
title: "公共 AI 圖書館"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/public-ai-libraries"
source_updated: "2026-11-05T07:06:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "2025–2026 年的一項全國試辦計畫，在美國公共圖書館設置共用的 Public AI 工作站——聊天、圖像、音樂與影片生成、程式 IDE 與教學指南——並為每位讀者提供私人帳號。"
url: https://libraries.publicai.co/
source_code: https://github.com/forpublicai/libraries-kiosk
author: "Public AI"
author_url: https://libraries.publicai.co/
resource_type: [application, collection of tools]
access: [freemium]
license: "GPL-3.0 (kiosk site); MIT (inference utility)"
last_verified: "2026-11-05"
foundations: [ai-literacy]
technology: [llm, generative-ai]
ethics: [digital-divide, equity-in-ai-education]
level: [adult learning]
audience: [librarians, administrators, learners]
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
connected_concepts: [libraries, digital-divide, ai-literacy, equity-in-ai-education, open-source, lifelong-learning, llm]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Public AI Libraries**（公共 AI 圖書館）是 2025–2026 年的一項全國試辦計畫，把一台稱為 kiosk 的共用 AI 工作站放進美國各地的 [[libraries|公共圖書館]]。它由美國國會圖書館、Metagov 與 Public Knowledge 合作推動，猶他州與紐澤西州立圖書館隨後加入；計畫頁面最後一次瀏覽時，五個州共有八所圖書館正在運行 kiosk。其前提是「提供」而非「訓練」：[[digital-divide|圖書館提供]]個別讀者買不起的取用機會，而且是在有人可以幫忙的有人員駐點場所。

## 你可以用它做什麼

每台 kiosk 都是雲端託管的工作站，跑在圖書館既有的電腦上。它提供用於研究、學習與一般問題的聊天助理；圖像、音樂與影片生成；用於寫程式與小型應用專案的線上 IDE；以及含互動學習指南與圖書館審核素材的教學專區。每位讀者都有獨立帳號，因此即使共用機器，作品與紀錄仍屬私人——計畫表示，它不會在自己的平台上儲存讀者的對話或生成內容。

## 適用對象

想設置 kiosk 的公共圖書館（計畫開放試辦點申請），以及協助讀者使用的工作人員。已公布的用途包括求職申請、商業計畫、課程作業與創作專案。對於任何在建構公益 AI 服務的人，這份程式碼也值得一讀：計畫網站與 kiosk 前端以 GPL-3.0 釋出於 [libraries-kiosk](https://github.com/forpublicai/libraries-kiosk)，聊天服務則是[[open-source|開源]]的 Public AI Inference Utility（MIT），位於 [chat.publicai.co](https://github.com/forpublicai/chat.publicai.co)，那是一套 Open WebUI 部署，任何人用免費帳號都能使用。

## 注意事項與限制

- 參與的圖書館每年每台 kiosk 部署需分攤 **\$1,000**；試辦本身僅限於提出申請的站點。
- 隱私聲明是計畫的說法，不是經稽核的結論；圖書館應在自己的資料處理協議中確認保留期限與兒少安全條款。
- 藍圖中的第二與第三階段——讓圖書館匯入地方檔案，並治理隨之產生的系統——屬於規劃中，尚未上線。
