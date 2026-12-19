---
title: "Amplify GenAI"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/amplify-genai"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "Vanderbilt 以 MIT 授權釋出的企業級生成式 AI 平台，部署在機構自家的 AWS 帳號中：可針對本地文件建立自訂助理、提供檢索增強的回答、在組織內共用，並把成本核算細到單一訊息。"
url: https://www.amplifygenai.org/
source_code: https://github.com/gaiin-platform
author: "Vanderbilt University (gaiin-platform)"
author_url: https://www.vanderbilt.edu/agi/platforms/amplify/
resource_type: [developer tool, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source, rag]
audience: [administrators, instructors, faculty developers, educational technology developers]
level: [higher ed]
connected_resources: [mindrouter]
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
connected_concepts: [rag, open-source, edtech-platform, governance]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

Amplify [[generative-ai|GenAI]] 下的注與「全校授權商用助理」相反：由機構自己在自家的 Amazon Web Services 帳號內執行平台，用多少付多少。Vanderbilt 為自己的社群打造它，以 MIT 授權分三個儲存庫釋出，如今也提供給其他組織，作為按席位計價的企業合約之外的替代方案；其論點是，昂貴的應該是模型，而不是席次數。

## 你可以用它做什麼

使用者可透過上傳文件或連接資料來源來建立自訂助理，助理會以[[rag|檢索增強生成]]根據這些素材回答，而不只依賴一般訓練所得的知識。助理可在組織內共用、串接進同一段對話，並套用提示範本；平台也能產出 PowerPoint 與 Word 檔案、圖表與[[visualization|視覺化]]。管理者則得到共享服務所需的功能：細到單一訊息層級的成本核算、每位使用者的額度上限、資料夾與工作區，以及 SSO，而且全都部署在機構自己掌控的環境中。

對[[higher-ed|大學]]而言最重要的設計決定是計價模式。Vanderbilt 報告指出，在 1,300 名試辦使用者下，含 AWS 在內每人每月成本約 \$3，其中半數使用者每月用掉的 token 不到 \$1。該校把這些數字當成案例分享，而非經稽核的基準值。按用量計價有利於這樣一種校園：少數使用者做了大部分的事——這正是 AI 採用的常態形狀——也讓財務單位的問題（「每個學生要花多少錢？」）可以從紀錄檔回答，而不是從合約回答。

## 適用對象

已經在 AWS 上執行工作負載、且想要一個由社群支援的商用企業助理替代品的中央 IT 與 CIO 辦公室；需要以課程素材為依據、又不想把素材送進廠商消費級產品的教師；以及想要有一個地方統一看見大家拿模型做了什麼的機構。由於它部署在機構自己的帳號內，資料存放地點的問題由部署方式回答，而不是靠廠商的承諾。

## 注意事項與限制

授權免費，執行不免費：機構要付 AWS 與模型供應商的錢。模型選擇經由 Amazon Bedrock（Anthropic、Mistral）或 OpenAI 與 Microsoft Azure，並未實作執行自家地端模型。專案明白表示無法支援個別部署，並請組織轉向商業夥伴，因此實際成本還包括人力或外包。它是三個儲存庫的部署（前端、後端、基礎設施），星數是數十而非數千；上述成本比較是 Vanderbilt 自身的經驗，而非對照研究。比較想把推論留在自家硬體上的機構，應看看 [MindRouter](/aied/resources/mindrouter/) 並把兩者對讀：Amplify 是架在廠商模型上的應用層，MindRouter 則是架在自家 GPU 上的閘道。
