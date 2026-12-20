---
title: "DeepTutor"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "DeepTutor 代理式家教框架的開源釋出版：單一工作區涵蓋家教、出題、精熟練習、研究與視覺化，並具備可檢視的學習者記憶。"
url: https://deeptutor.info/
source_code: https://github.com/HKUDS/DeepTutor
author: "HKU Data Intelligence Lab (HKUDS)"
resource_type: [ai tutor, developer tool, collection of tools, agent skill]
access: [free]
license: "Apache 2.0"
last_verified: "2026-12-20"
foundations: [agentic-ai, ai-literacy]
pedagogy: [mastery-learning, self-regulated-learning, scaffolding]
technology: [intelligent-tutoring, personalized-learning, rag, llm]
assessment: [automated-question-generation]
level: [higher ed]
audience: [instructors, learners, researchers, instructional designers, educational technology developers]
confidence: high
connected_resources: [openmaic]
translation_of: "resources/deeptutor"
source_updated: "2026-09-20T17:30:00-04:00"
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
connected_videos: [deeptutor-ollama-lifelong-tutoring]
connected_articles: [zhao-deeptutor-agentic-personalized-tutoring-2026]
connected_concepts: [agentic-ai, intelligent-tutoring, personalized-learning, rag, open-source, mastery-learning, knowledge-tracing, automated-question-generation]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**DeepTutor** 是[[intelligent-tutoring|DeepTutor 研究]]所評估之家教框架的開源實作，其規模早已超出該論文範圍，成長為一個通用的代理原生學習工作區。家教、解題、測驗生成、精熟練習、研究與視覺化共用同一套能力執行環境與同一個工作階段脈絡，因此在解題過程中建立的學習者檔案，會影響後續的解說與練習題目。

## 你可以用它做什麼

十種模式——Chat、Ask Questions、Quiz、Research、Visualize、Solve、Course Study、Mastery Path、Immersive Reading 與 Immersive Watching——執行於同一套執行環境，取用可重複使用的知識庫、書籍、草稿、筆記本、題庫與人物設定。檢索刻意採多引擎：以 LlamaIndex、PageIndex、GraphRAG、LightRAG 或遠端 LightRAG 伺服器建立的版本化 RAG 函式庫，外加自架的 WeKnora 知識庫、Tencent IMA 或 MarginNote 函式庫，或連結的 Obsidian vault。記憶是可檢視而非不透明的：L1 軌跡、L2 表層摘要與 L3 綜整都可看見並可編輯，並有 Memory Graph 把每則摘要連到其背後的證據。`deeptutor` 執行檔提供終端機 REPL，並以 NDJSON 串流輸出，供任何想把它當工具驅動的代理使用；EduHub 社群則散布可安裝的技能。

## 適用對象

希望取得論文所報導框架之可部署版本的高等教育教師與研究者、以可插拔執行環境為基礎進行開發的開發者，以及願意自行架設實例的自主學習者。文件位於 deeptutor.info。

## 備註

以 Apache 2.0 授權，2026 年 9 月時版本為 1.6.9，GitHub 星數約 40,000。其背後的已發表評估——在 TutorBench 基準上，個人化指標相對強基線平均提升 10.8%，並在五個主幹模型上讓通用代理推理能力增強 29.4%——摘要於[[zhao-deeptutor-agentic-personalized-tutoring-2026|文章頁]]，該頁的限制同樣適用於此。如同任何開源 AI 技術堆疊，模型供應商的金鑰須由你自行提供，且桌面或伺服器部署需要 Python 3.11 與 Node。
