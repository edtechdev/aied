---
title: 技術
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/ai-technologies"
source_updated: "2026-12-15T17:05:00-05:00"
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
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **技術** —— 驅動 AI 教育系統的模型、架構與方法，也是技術層的傘形概念。[[pedagogy|教學法]]與[[learning-theories|學習理論]]關切的是*教學與學習如何發生*，[[ai-ed-evaluation|AI 教育評估]]關切的是*AI 是否奏效*，而*技術*這條支線涵蓋 AI 系統（[[llm|大型語言模型]]、[[generative-ai|生成式 AI]]、[[multimodal|多模態模型]]、[[educational-robotics|機器人]]），以及用來打造、控制與部署它們的技術（[[prompt-engineering|提示工程]]、[[rag|檢索增強生成]]、[[reinforcement-learning|強化學習]]、[[educational-nlp|教育自然語言處理]]、[[knowledge-graph|知識圖譜]]、[[agentic-ai|代理式編排]]）。

## 值得思考的問題

- 教得好不需要自己打造 LLM，但 AI 工具底下的模型與檢索選擇，仍決定它能在你的課堂上做什麼。即使你從未看過程式碼，AI 工具的底層技術可能以哪一種方式悄悄改變學生的學習？
- 常見的假設是「模型就是全部」——但檢索增強生成（RAG）與提示工程之類的技術，存在的目的正是控制並支撐 LLM 的輸出。在你繼續閱讀之前，當你要求 AI「更準確一點」或「用這份資料」，你認為背後實際上發生了什麼？
- RAG 被描述為降低幻覺、提升安全性的核心技術。你認為為什麼把相關知識抓進來「支撐」AI 的答案，對教育會比對一般閒聊更重要——而如果這種支撐失效，可能出什麼問題？
- 技術選擇體現教學假設：以蘇格拉底式提示打造的導師，會與[[learners|學習者]]一起推理，而生成答案的模型可能直接把解答交出去。你能不能想起某個用過的 AI 工具，似乎「假定」了某種教學哲學——而那與你真正想教或想學的方式一致嗎？
- 除了單純的準確率，AI 系統還應在可靠性、教學法與公平性上被評估。你猜多數人（包括許多教育者）在判斷 AI 工具「有沒有用」時，預設看的是哪一個最醒目的指標——而為什麼那項指標可能掩蓋的比揭露的多？
- 代理式 AI 被描述為把 AI「從回應提示的工具，轉變為主動的協作者」。一個會自行啟動並編排多步驟工作流程的系統，可能如何改變你（身為講師或學習者）要負責的事——而誰來對它問責？

## 引言

[[ai-education|教育中的 AI]] 運行在一套特定的技術堆疊上，而理解這套堆疊對[[teacher-role|教育者]]與研究者都很重要，即使他們自己並不打造系統——因為技術選擇形塑 AI 在課堂上能做與不能做什麼、它帶來哪些風險，以及該如何評估它。技術層涵蓋 AI 系統、用來調適與控制它們的技術，以及它如何與教學法、評量及評估相連。

**這個詞涵蓋什麼。** 人工智慧同時命名一個領域與一類系統：透過從資料中學習統計模式、而非依每個情況寫好的規則，來執行與人類認知相關任務（分類、預測、生成、決定）的軟體。這些詞是層層嵌套的，而實務工作者需要的正是這層嵌套關係。人工智慧是最外層的傘；[[machine-learning|機器學習]] 是從資料中改進的子集；深度學習是以多層神經網路打造的機器學習；[[generative-ai|生成式 AI]] 是產出文字、圖像、音訊或程式碼的子集；而 [[llm|大型語言模型]] 則是該子集中產製文字的成員。課堂上關於「AI」的說法，幾乎總是指某個以 LLM 為後端的工具，而通用人工智慧——在跨領域上能達到或超越人類表現的系統——描述的是一種當前教育研究並未檢驗的假設性存在。

## 教育中的 AI 系統

- **大型語言模型（LLMs）。** 現代 [[ai-education|AIED]] 多數系統的運算骨幹——[[llm|LLM]] 為個別指導、評量與內容生成產出類人文字，是這個領域最常被引用的技術。[[llm-training-and-fine-tuning|訓練與微調]] 則把通用 LLM 調適為教育用途。
- **生成式 AI。** 涵蓋範圍更大的系統類別，產出文字、程式碼、圖像與其他內容——[[generative-ai|生成式 AI]]（主要由 LLM 驅動）是當前這波 [[ai-education|AIED]] 研究背後的技術。另見 [[multimodal|多模態模型]]（文字、圖像、音訊）與 [[simulation|模擬]]。
- **機器人與[[embodied-learning|具身]]系統。** [[educational-robotics|教育中的機器人]] 增添了具身性，且往往帶來[[community-of-inquiry|社會臨場感]]——用於[[computational-thinking|運算思維]]的可程式化套件，以及用於個別指導、[[storytelling-in-education|說故事]]與角色扮演的人形／社交機器人。機器人學是獨立的技術支線，與 [[agentic-ai|代理式 AI]] 及 [[human-in-the-loop-ai|人在迴路中]] 設計重疊。
- **模擬環境與遠端實驗室。** [[simulation|模擬]]與[[virtual-and-augmented-reality|沉浸式環境]]提供原本昂貴、危險或不可得的練習；[[virtual-labs|虛擬與遠端實驗室]]是實驗室的情形，軟體必須同時重現儀器本身，以及儀器原本要教的推理。
- **知識本位系統。** [[knowledge-graph|知識圖譜]] 與 [[educational-nlp|教育自然語言處理]] 表徵並處理領域知識，日益與 LLM 結合，以實現有依據、可解釋的個別指導。

以功能為本的分類法，比一列模型架構更能走進教師[[educational-development|專業發展]]。[[jaksic-engaging-high-school-teachers-ai-2025|Jaksic、Ansaf 與 Massey（2025）]] 為九位[[secondary-education|高中]]教師規劃了一日工作坊，圍繞六類 AI 應用——分類、辨識、記憶、決策、最佳化與預測——每一類都搭配教師早已在用的應用，從垃圾郵件過濾到信用評分。教師一開始對 AI 是否構成威脅意見分歧：40% 認為是，40% 尚未決定，而每位參與者都回報學到了新東西。分類的組織單位是系統「做什麼」——這是教師即使不知道工具如何被訓練，也能在課堂工具中辨認出來的。

## 技術與方法

- **提示工程。** [[prompt-engineering|提示工程]] 是教育者與開發者形塑 LLM 輸出的方式——也是 LLM 互動中落實卸載與控制的主要機制。
- **檢索增強生成（RAG）。** [[rag|RAG]] 讓 LLM 的輸出以檢索到的知識為依據，降低幻覺並提升準確率——是讓教育部署[[pedagogical-safety|安全]]的核心技術。
- **強化學習。** [[reinforcement-learning|強化學習]] 訓練代理隨時間最佳化行為，用於[[adaptive-learning|適性系統]]與[[game-based-learning|遊戲式學習]]。
- **代理式編排。** [[agentic-ai|代理式 AI]] 系統會規劃並執行多步驟工作流程——往往編排多個專門化代理（見 [[agentic-ai|多代理系統]]）——正把 AI 從回應提示的工具，重塑為主動的協作者。
- **教育代理堆疊落後於前沿。** [[agentic-ai-education-scoping-review|Wang 等人（2026）]] 梳理了 474 項研究，發現 GPT 系列模型與 LangChain 居於主導，而有治理的工具編排、持續記憶與長時程規劃大致缺席——且 474 項中只有 138 項（29%）援引教育理論。
- **模型訓練與調適。** [[llm-training-and-fine-tuning|LLM 訓練與微調]]、[[educational-llm-alignment|教育對齊]]與[[cstutorbench-slm-tutors|小語言模型調適]]，把通用模型變成教育專用——不過證據顯示，在決策順序上，[[rag|檢索]]與[[prompt-engineering|提示]]優先於訓練，因為一個有充分依據的提示比一個調適過的模型更便宜。

## 技術層如何與這個領域連結

技術支線與這個領域的其他主題密不可分：

- **教學法：** 技術選擇體現教學假設——一個[[intelligent-tutoring|導師]]若建立在[[socratic-method|蘇格拉底式提示]]上，就會與學習者一起推理；而生成答案的模型可能預設直接提供答案（見[[pedagogy|教學法與教學策略]]）。
- **評量與評估：** [[ai-ed-evaluation|AI 教育評估]]與[[benchmark|基準測試]]決定 AI 系統是否真的奏效；[[assessment|評量]]與[[automated-assessment|自動化評量]]則用技術堆疊來評分與生成。
- **負責任的使用：** 技術手法是[[reducing-ai-misuse|減少 AI 誤用]]的核心——[[rag|RAG]] 的依據化、[[guardrails|護欄]]、[[prompt-engineering|提示工程]]的[[scaffolding|鷹架]]，以及[[human-in-the-loop-ai|人類監督]]，共同決定 AI 是支持還是侵蝕學習（[[cognitive-offloading|認知卸載]]、[[hallucination-risk|幻覺風險]]）。

**研究關注集中在工具生態系中很窄的一片。** 把 85 項 AI 工具對照 STEM 與工程文獻後，[[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky 等人（2026）]] 發現只有 36 項在任何程度上可見於研究，而[[conversational-ai|對話式 AI]]／LLM 佔 927 條論文—工具連結中的 73.7%，其中 23 篇發表於既有的實驗室情境。

## 對實務的意涵

- **技術素養支持批判性使用：** 理解底層的模型與技術，能幫助教育者與學習者妥善使用 AI，並批判性地評估它（見[[ai-literacy|AI 素養]]）。
- **依教學意圖選擇技術：** AI 系統與技術應跟隨[[pedagogy|教學策略]]，而不是反過來。
- **評估技術層：** [[ai-ed-evaluation|AI 教育評估]]與[[benchmark|基準測試]]研究，從可靠性、教學法與[[equity-in-ai-education|公平性]]來評估 AI 系統，而不只看最醒目的準確率。
- **機器人與代理是堆疊的一部分：** [[educational-robotics|具身]]與[[agentic-ai|代理式]]系統把技術配備延伸到文字之外——也帶來各自的安全與設計考量。

## 常見誤解

**「模型就是全部。」** 檢索增強生成與提示工程之類的技術，存在的目的正是控制並支撐 LLM 的輸出，而模型周圍的架構往往決定它能否在課堂上使用。兩個建立在同一模型上的系統，可能因為周圍的東西不同，而在可靠性上截然有別。

**「這個領域的技術成熟度已經確立。」** 在最要緊的地方，這張地圖是稀薄的：在 **474 項研究**中，GPT 系列模型與 LangChain 居於主導，而**有治理的工具編排、持續記憶與長時程規劃大致缺席**，且只有 **474 項中的 138 項（29%）**援引教育理論。正在被使用的堆疊，遠比這個領域所需的堆疊狹窄。

**「技術選擇是技術專家的事，不是教育者的事。」** 你可以是優秀的教育者，卻不會打造 LLM，而你的技術選擇仍然形塑 AI 能在你的課堂上做與不能做什麼。一個系統是否以課程材料支撐它的答案，是一項帶有教學後果、且必須有人做出的決定。

**「能力更強的模型會解決這個領域的缺口。」** 編排、記憶與長時程規劃是架構問題而非能力問題——文獻記錄的缺席，是「能隨時間治理自身工具使用」的系統，而這不是更好的模型自己就能提供的。
