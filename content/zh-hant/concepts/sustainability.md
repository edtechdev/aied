---
title: 永續性
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/sustainability"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
connected_podcasts: [learnification-trap]
connected_videos: [critiques-of-ai-in-education]
type: concept
foundations: [ai-education]
technology: [generative-ai]
ethics: [ethics, sustainability]
discipline: [teacher education]
level: [higher ed, k 12]
confidence: high
institutions: [educational-policy-ai, governance]
connected_concepts: [ethics, governance, ai-education, higher-ed, k-12, teacher-education, teacher-role, learning-design, engineering-education, critical-thinking, cognitive-offloading, agency, open-source, critiques-of-ai-in-education]
connected_resources: [learn-with-ai]
connected_articles: [lim-ai-wearables-environmental-empathy-2024, gillette-partnership-ethics-genai-higher-education-2026, daniel-ai-sustainability-scoping-review-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, llm-environmental-impact-student-usage-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, komodromos-generative-ai-pedagogical-sustainability-2026, de-koning-greening-genai-higher-education-2026, alqurni-sustainable-adoption-artificial-intelligence-metaverse-2026, pinzon-salazar-integrating-gamification-artificial-intelligence-sustainability-2026, dewa-thinking-acting-rationally-hcai-sustainability-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **永續性** —— 兩個關切的交會：一是 AI 如何被用來*促成*教育中的永續成果（「AI 促進永續」，包含永續發展教育與綠色教育），二是如何讓 AI 本身*永續*（「永續 AI」，降低教育中 AI 系統的環境、倫理與社會足跡）。教育機構既是 AI 的使用者也是開發者，必須推進環境與社會目標，同時確保負責、合乎倫理的 AI 使用。

## 值得思考的問題

- 這個領域區分兩條路徑：「AI 促進永續」與「永續 AI」。你能想到某個 AI 工具在推進其中一個目標的同時，卻侵蝕另一個目標的情況嗎？
- 訓練與運行[[llm|大型語言模型]]會產生真實的碳足跡與水足跡。當一所機構一方面把永續當成價值來倡導，另一方面卻部署高耗能的 AI，會出現哪些張力——而這些張力該由誰來權衡？
- 在繼續閱讀之前，你會如何定義「永續教育」？本頁把它視為一個以價值為本、以人為中心的計畫，有別於把教育當成追求永續的工具——這兩者有何不同？
- 如果教育被期待培養[[learners|學習者]]的「永續意識」，AI 可以在其中扮演什麼角色——而把 AI 整合進課程，是否可能在教永續的同時，自身的足跡卻悄悄與這堂課相矛盾？
- 對一所教育機構而言，在 AI 使用上真正做到永續意味著什麼？你認為它的哪些決定（採購、部署、教學）最為關鍵？

## 引言

AIED 中的永續性涵蓋三個相互重疊的框架：**永續教育**（以價值為本、以人為中心的教育計畫）、**教育中的永續**（把教育當成追求永續的工具），以及**永續發展教育**（ESD，全球政策議程，尤其是[[k-12|永續發展目標 4]]）。AI 與這三者的交會方式各不相同——而這個領域區分出兩條核心路徑：**AI 促進永續**（把 AI 當成達成永續成果的工具）與**永續 AI**（降低 AI 自身的環境與倫理足跡）。

環境這條路徑有一個已記錄在案的缺口：[[gillette-partnership-ethics-genai-higher-education-2026|Gillette 等人（2026）]] 指出，在其研究場域的大學[[educational-policy-ai|政策文件]]中，[[generative-ai|生成式 AI]] 的環境後果並未被討論；他們主張，省略這一點的機構指引，無法回應教師與學生所抱持的關切。

## 雙軌分類架構

[[daniel-ai-sustainability-scoping-review-2026|Daniel 等人（2026）]] 的範疇回顧把這個領域組織成兩條相互連結卻彼此不同的路徑：

- **AI 促進永續** —— 用 AI 推進永續成果。在教育中，這包括用於能源管理、氣候監測、綠色校園方案的 AI，以及能培養學習者永續意識的 AI 整合課程（例如用於永續[[engineering-education|工程教育]]的 AI-SEE 架構）。它立足於永續發展教育的全球議程。
- **永續 AI** —— 降低 AI 本身直接的環境與倫理衝擊。這涵蓋大型語言模型的碳足跡與水足跡、節能與地端部署，以及確保教育中的 AI 使用本身負責且永續所需的倫理與治理架構。

## 以 AI 促進教育中的永續

越來越多的研究把 AI 視為*促進*[[environmental-education|永續教育]]與相關成果的工具：

- **培養永續意識的 AI 整合課程。** [[liu-ai-sustainable-engineering-education-2026|Liu 等人（2026）]] 提出 AI-SEE 架構（智慧驅動、綠色賦能、責任引領、實踐整合），把 AI 橫向整合進[[curriculum-design|課程]]，作為系統層級永續分析的認知[[scaffolding|鷹架]]與資源。在一項 144 名學生的工程案例中，它提升了永續意識，並在個人、學業、專業與社會層面產生行為上的[[student-engagement|投入]]，且產生課堂之外的社會擴散。
- **綠色與永續教育中的 AI。** [[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]] 發現，在永續發展教學法的限制條件下，AI 輔助的[[learning-design|教學設計]]改善了教師的工作流程與[[pedagogy|教學]]設計。[[riandi-teacher-ai-green-energy-education-2026|Riandi 等人（2026）]] 發現，教師在科學／綠色能源情境中對 AI 的實際使用，以及他們參與開發符合 ESD 教材的程度，比抽象的 AI 知識或態度更能預測他們把 AI 整合進[[k-12|綠色能源教育]]的能力。
- **永續性作為以價值為本的計畫。** [[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami 與 Atallah（2026）]] 主張，AI 對永續教育的貢獻是有條件的，且以治理為中介：唯有當採用被置於明確的教育價值與以人為中心的目的之下，而非臣屬於技術化與商品化時，AI 才支持永續性。這把永續性與[[ethics|倫理]]和[[critical-pedagogy|批判教育學]]連結起來。

支持這套框架的情感路徑證據，比框架本身薄弱。在一項小型示範中，用生成式工具填補的污染地景影像，所引發的皮膚電反應約為真實照片的兩倍，而[[empathy|同理心]]與守護意願則未被測量（[[lim-ai-wearables-environmental-empathy-2024|Lim 等人，2024]]）。

## 讓 AI 本身永續

第二條路徑關注 AI 自身在教育場域中的足跡：

- **大型模型的環境衝擊。** [[llm-environmental-impact-student-usage-2026|關於 LLM 使用的研究]]記錄了大型語言模型的碳足跡與水足跡；考量到大學生的高採用率，這個足跡相當可觀。這是永續 AI 直接的環境向度。
- **節能與地端部署。** [[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen 等人（2026）]] 證明，AI 知識庫助理可以搭配[[open-education|開放教育資源]]、在消費級硬體上運行，降低教育中 AI 的環境與成本足跡——這是一個具體的永續 AI 設計模式。
- **倫理與治理架構。** 永續 AI 不只是環境問題：它需要[[governance|治理]]與[[ethics|倫理]]架構，以確保透明、可答責、[[human-in-the-loop-ai|人類監督]]與[[equity-in-ai-education|公平]]取用，而[[daniel-ai-sustainability-scoping-review-2026|Daniel 等人（2026）]] 指出，這些在當前大學的應用中經常付之闕如。

## 永續學習作為教學目標

一條相關的研究脈絡不把永續性只當成環境或機構層面的關切，而把它視為學習本身的屬性。「這種重新定框服務於特定利益」這個更大的論證，彙整於[[critiques-of-ai-in-education|對教育中 AI 的批判]]。[[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu 等人（2026）]] 主張，AI 輔助學習有認知外包與脫離真實情境的風險，並提出**永續學習**的架構（E3-HOT）——這種學習能持續、能遷移，且始終與真實問題相連，而不是被[[cognitive-offloading|認知卸載]]短路。這把永續性連結到[[agency|能動性]]與[[critical-thinking|批判性思考]]。

- **一種守門式的論述。** [[komodromos-generative-ai-pedagogical-sustainability-2026|Komodromos（2026）]] 把教學永續性定義為：在可維持的經濟、社會、環境與機構條件下所產生的持久學習價值，接著把這項價值設定為不可補償的門檻，而非五根支柱中的一根。

## 與相關概念的連結

永續性與教育中的 AI 位於[[ethics|倫理]]、[[governance|治理]]、[[ai-education|AI 教育]]與環境／能源科學的交會處。它借用[[teacher-education|師資培育]]與[[teacher-role|教師角色]]來建構能力，借用[[learning-design|學習設計]]來處理教學，並透過「永續學習」的視角連結[[cognitive-offloading|認知卸載]]與[[critical-thinking|批判性思考]]。由於兩條路徑都是橫向貫穿的，永續性是一個基礎主題，出現在[[higher-ed|高等教育]]、K-12 與專業情境之中。

## 對實務的啟示

行政主管可以在 AI 政策與每一份採購需求中要求碳與水資源數據，因為省略這些數據的指引，會讓教師與學生已經看見的張力持續未獲處理。

教師教育者可以把工作坊圍繞在用 AI 製作一項永續教學資源，而不是圍繞 AI 概念。教師對這項科技的掌握，對綠能教學的重要性不如他們實際參與製作對齊的材料。

教師發展人員可以在任何 AI 輔助的課程設計中加入一道篩檢步驟，檢查生成任務是拓寬了永續思考，還是重複了教科書慣用的例子。除非有審閱者介入，模型會繼承其來源材料的優先順序。

教師可以給班級一項用 AI 處理校園或系統問題的任務，並要求學生將它的輸出對照真實限制來查核，好讓工具服務於永續內容，而不是成為課程本身。

行政主管可以為例行助理選擇在普通機器上、使用開放授權材料的本地部署。同樣的安排同時降低能源與支出，並把學生資料留在本地。

## 常見誤解

- **「抽象的 AI 知識能預測教師教永續的能力。」** [[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]] 發現，教師在科學與綠色能源情境中**對 AI 的實際使用**，以及他們**參與開發符合 ESD 教材的程度**，**比抽象的 AI 知識或態度更能預測**其能力。知道 AI 與能夠動手用 AI 打造東西，兩者出現分歧，而實作路徑的預測力較高。
- **「在永續教學法下使用 AI 輔助教學設計，就會產出永續教學法。」** 同一項研究發現，在永續發展教學法下，AI 輔助的[[learning-design|教學設計]]反而以特定方式**限制**了設計，而不是擴展它。以常規教材訓練的模型會複製常規的定框，除非設計工作主動加以修正。
- **「永續性只是一個課題，而不是橫向貫穿的主題。」** 由於兩條路徑都跨越各層級，永續性出現在[[higher-ed|高等教育]]、K-12 與專業情境中——這意味著它是必須在每個學科內部處理的基礎主題，而不是當成一門獨立科目來教。
