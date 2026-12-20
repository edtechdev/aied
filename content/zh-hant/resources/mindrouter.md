---
title: "MindRouter"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/mindrouter"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "愛達荷大學的 Apache-2.0 推論閘道，把校園中由 vLLM 與 Ollama GPU 節點組成的叢集收攏在單一 OpenAI 相容 API 之後，加上公平分配排程、每位使用者的權杖配額、SSO、稽核紀錄與即時的 GPU 與能源監控。"
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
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
connected_concepts: [llm, open-source, edtech-platform]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

多數校園 AI 討論都從「該買哪個模型」開始，卻在更難的問題之前就停了：它跑在哪裡、誰來計量、誰看得到紀錄。MindRouter 是對第二個問題的回答。它是一個自行架設的閘道，位於一組異質的[[llm|LLM]] 伺服器之前（機構自有 GPU 上的 vLLM 與 Ollama 節點），對外提供單一 API，可通 OpenAI、Anthropic 與 Ollama 三種方言，並在之間轉譯，讓既有的用戶端程式碼繼續運作。

## 你可以用它做什麼

把工具指向這個閘道，而不是指向廠商端點。在其背後，MindRouter 處理共享部署需要的部分：以加權赤字輪詢進行的公平分配排程、每位使用者的權杖與請求配額、以角色為基礎的存取控制並可選擇透過 Azure AD/Entra、Google、任何 OIDC 提供者或 SAML 2.0 進行 SSO，以及對提示、回應與產出物的完整稽核紀錄。GPU 側車代理會回報各節點的利用率、記憶體、溫度與功耗，讓[[administrator|管理者]]看得到每次請求的能源成本，並在排定維護時平順地排空後端。它涵蓋的不只聊天：嵌入、視覺、影像與影片生成、[[speech-and-voice-technologies|語音合成]]與語音轉文字、文件 OCR。它也為編碼助理提供 MCP 伺服器與代理技能。

對大學而言，理由正是專案自己點名的：[[institutional-ai-infrastructure|機構 AI 主權]]。提示與文件留在機構自行營運的基礎設施上，而不是經過第三方雲端，這在向教師評議會或[[privacy|隱私]]辦公室說明時，比一份與廠商簽的資料處理協議容易辯護。這個論點是否成立，取決於機構有沒有 GPU、電力與人力。這個閘道讓地端託管變得可管理，而不是變得便宜。

## 適用對象

已有 GPU 容量的研究運算與中央 IT 團隊、想要有一個地方統一計量教師與學生用量的教學與學習中心，以及在託管企業平台與自行執行推論之間權衡的管理者。它是 Docker Compose 部署，附有已記錄的 SSO 設定與自訂品牌，由愛達荷大學維護，作者曾在 PEARC '26 發表；截至 2026 年 11 月，專案有 22 顆星與 3 次分支。

## 注意事項與限制

以 Apache-2.0 免費[[open-source|開放原始碼]]，但成本只是轉移而非消失：硬體、電費，以及維運叢集的人力時間。以基礎設施的標準來看，這套軟體還很年輕，只有三位貢獻者、單一來源機構，發行版標籤編到數百個，因此大學應把它與既有服務並行試辦，而不是當成取得模型的唯一途徑。儲存庫裡沒有關於排程與配額行為在真實校園負載下的公開評測；作者自己的說法要看 PEARC 論文。
