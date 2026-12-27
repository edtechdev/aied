---
connected_resources: [mglearn]
title: 多語言學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/multilingual-learning"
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
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> AI 教育中的多語言學習，關注教育[[ai-technologies|科技]]與 LLM 系統如何支持跨越語言、方言與低資源語言情境的學習者——以及當 AI 系統主要為主流語言打造時，語言排斥的風險。

## 值得思考的問題

- 多數 AI 模型主要以英語等資源豐富的語言訓練。如果你用另一種語言思考、學習或接受評量，這可能如何系統性地使你處於劣勢——即使工具「在英語上看起來可用」？
- 真正的公平，除了把 AI 內容翻譯成另一種語言之外，還需要什麼？
- 自動評量可能帶有語言偏誤，即使推理相同，也會懲罰非母語者。如果你要導入 AI 評分，你會檢查什麼，以確保它在各語言間是公平的，而不只是在某一種語言中準確？
- 即使是低資源語言，也可以在實務硬體限制下，透過在策劃過的語料上[[llm-training-and-fine-tuning|微調]]模型來提供服務。你會預期效率與模型處理低資源語言時的保真程度之間有什麼取捨？
- 多語言 AI 必須超越翻譯，反映文化回應教學——內容要在語言上*與*情境上都恰當。如果內容忽略了在地情境與文化，即使翻譯得完美，仍可能如何讓學習者學不到？

## 引言

多語言學習關注的是以主流語言以外的語言學習或思考的學習者之教育，而它是 AI 教育中核心的公平向度：[[generative-ai|生成式 AI]] 絕大多數以資源豐富的語言訓練與調校，這可能系統性地使其他人處於劣勢。這個主題涵蓋技術工作（把模型調適到低資源語言與方言語料、以非主流語言進行[[rag|檢索]]）、教學關切（[[culturally-relevant-pedagogy|在地扎根的教學]]），以及結構性公平（誰能取用有用的教育 AI）——這使它與[[digital-divide|數位落差]]和[[equity-in-ai-education|公平]]密不可分。

## 概述

多語言學習是[[ai-education|AI 教育]]中核心的公平向度。生成式 AI 與[[llm|LLM]] 絕大多數以資源豐富的語言訓練與調校，這可能系統性地使以其他語言學習或思考的學習者處於劣勢。這個主題涵蓋技術挑戰（把模型調適到低資源語言、方言語料、以非主流語言進行的 [[rag|RAG]]）、[[pedagogy|教學]]關切（文化回應且在地扎根的教學），以及結構性公平（誰能取用有用的教育 AI）。

## 技術取徑

- **為低資源語言微調：** Nwogo 等人（2026）[[multilingual-adaptive-learning-nigeria-2026|以策劃過的奈及利亞洋涇浜英語語料微調了一個指令微調過的 LLM]]，部署於一個[[adaptive-learning|適性學習]]平台，並系統性分析量化（4/5/8 位元）在語意保真與運算效率之間的取捨——顯示低資源語言可以在實務硬體限制下獲得服務。另見[[bilingual-llm-lecture-companion-srl-2026|雙語 LLM 授課輔助工具]]，其用於[[self-regulated-learning|自我調節學習]]。
- **語料與資料公平：** 建立策劃過的語料（例如奈及利亞洋涇浜英語，或透過[[iks-instruct-dataset-indian-knowledge|IKS-Instruct]] 建立的印度知識體系語料）是讓模型能以學習者自身語言輸出的常見策略。
- **[[speech-and-voice-technologies|語音優先]]與口語情境：** [[kutti-ai-voice-first-learning-companion|語音優先的學習夥伴]]與[[structural-silence-underrepresented-language-ai-2026|結構性沉默分析]]，處理以文字為主的 AI 對使用代表性不足語言的說話者失效的情境。

## 公平與教學

多語言 AI 必須超越翻譯，反映[[culturally-relevant-pedagogy|文化回應教學]]——生成在語言與情境上都恰當的內容。關於[[llm-cultural-relevance-k12|K-12 中 LLM 文化相關性]]與[[scaffolding-critical-engagement-genai-minority-students|少數群體學生對 GenAI 的批判性投入]]的研究顯示，語言與文化的對齊，決定學生是否真的受益。若未處理，AI 的單語偏誤會加深[[digital-divide|數位落差]]，並侵蝕[[equity-in-ai-education|公平]]在[[global-south|全球南方]]各地的落實。

一項針對 28 所澳洲[[higher-ed|大學]]教育相關 AI 原則的稽核發現，這 28 所中沒有任何一所處理非英語背景的學生。唯一提到語言的地方，是伊迪斯科文大學（Edith Cowan）允許的一項使用，以及邦德大學（Bond）對 AI 翻譯的禁止；這使該問題留給個別課程，而非機構原則（[[gu-cultural-sensitivity-ai-principles-2026|Gu，2026]]）。

跨語言實踐（translanguaging）是生成式[[conversational-ai|聊天機器人]]新增、而較早的語言工具所欠缺的一項可供性。在一項涵蓋 24 項研究的[[meta-analysis-systematic-review|系統性回顧]]中，學習者要求以自身語言提供情境化的片語與解釋，作為通往[[language-learning|目標語言]]的橋樑——回顧者把這種用法歸類為新的子可供性，而非舊做法的重新包裝（[[genai-chatbots-language-learning-affordances-review-2026|Lopez 與 Arabadzhy（2026）]]）。

工具入門的語言成本是可測量的：[[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari 等人（2026）]] 發現，英語學習者在有鷹架輔助的[[agentic-ai|代理建置]]教學上花的時間顯著多於母語者，而在開放式設計任務上則沒有差異。

即使在四種語言日常並用的地方，英語仍占主導。在古拉索與阿魯巴的 42 名學生中，三分之二表示英語是他們使用 AI 時偏好的語言，而只有在 GPT 的場次中，當對話轉向在地內容時，才轉向帕皮阿門托語（[[bush-quadrilingual-code-switching-conversational-ai-2026|Bush 等人（2026）]]）。

**缺乏支援的語言是一道結構性的牆，而不是提示的問題。** 在對南非、台灣與美國 30 位 [[k-12|K-12]] [[teacher-role|教師]]的訪談中，有八位無法取得可用的塞佩迪語、塞索托語或南非荷蘭語輸出，而一位台灣教師則完全無法取得兩種本地語言中的任何一種（[[xiao-k12-teachers-genai-cultural-distance-2026|Xiao 等人（2026）]]）。作者把模型預設的文化儲備與教室需求之間的落差稱為**文化距離**，並依教師投入的努力、以及該努力能否產出可用結果來分級。小幅修改代表低距離，持續重新提示代表中距離，而缺乏語言、未數位化的知識與內容過濾則代表高距離，任何教師的努力都無法跨越。距離附著在任務上，而不是工具或文化上，因此同一位教師會落在好幾個層級。

## 評量偏誤

多語言的顧慮也影響[[automated-assessment|自動評量]]：[[ai-scoring-language-bias-physics|AI 評分可能帶有語言偏誤]]（例如在[[physics-education|物理]]中），懲罰非母語者。確保評量工具在各語言間公平，是[[assessment-validity|評量效度]]的一部分。

以 LLM 進行的比較判斷，是一個偏誤追隨人類基準而非模型的案例：針對 3–6 年級[[writing-education|說明文]]的評分，與研究者的[[rubrics|評分規準]]收斂（r = .59–.73），並在多語言學習者身上顯示出與人類評分相似的預測性偏誤模式，且沒有證據顯示更高的模型能力或成本能改善效度（[[llm-comparative-judgment-writing-screening-2026|Mercer 與 Reed（2026）]]）。

## 實務意涵

- **把 AI 延伸到學習者自己的語言，而不只是英語。** 為低資源與非主流語言微調或配置模型（[[multilingual-adaptive-learning-nigeria-2026|奈及利亞洋涇浜英語平台]]），而不是強迫使用僅支援英語的工具；盡可能讓 AI 搭配 [[rag|RAG]] 與在地語料。
- **保護評量不受語言偏誤影響。** [[ai-scoring-language-bias-physics|AI 評分]]可能懲罰非母語者——採用語言感知或由人主持的評量，以保住[[assessment-validity|評量效度]]與[[equity-in-ai-education|公平性]]。
- **反映文化與情境，而不只是翻譯。** 多語言 AI 必須超越翻譯，走向[[culturally-relevant-pedagogy|文化回應教學]]——生成在語言與情境上都恰當的內容（[[llm-cultural-relevance-k12|K-12 文化相關性]]）。
- **讓 AI 搭配多語言支持結構。** 在以文字為主的 AI 失效之處，採用語音優先與口語模式（[[kutti-ai-voice-first-learning-companion|語音優先學習夥伴]]），並在雙語情境中支持[[self-regulated-learning|自我調節]]（[[bilingual-llm-lecture-companion-srl-2026|雙語授課輔助工具]]）。
- **留意數位落差。** AI 的單語偏誤會加深[[digital-divide|數位落差]]，並侵蝕[[global-south]]各地的取用機會——在選擇工具的同時，也要規劃公平的基礎設施與取用。

- **調適的勞動落在教師身上。** [[wang-lote-teachers-generative-ai-engagement-2026|Wang、Ding 與 Liu（2026）]] 發現，教授英語以外語言的大學教師，會調整提示、修正模型的語言、在文化上重新脈絡化內容，並更換工具，這些都是家常便飯。這份工作源於語言位階，而非數位能力不足，而且在只計算工具是否被使用的採用統計中完全看不見。

## 常見誤解

- **「從第一天起就該以目標語言為主。」** 在一項**涵蓋 24 項研究的系統性回顧**中，學習者要求**以自身語言提供情境化的片語與解釋，作為通往目標語言的橋樑**——回顧者把這種用法歸類為真正新的子可供性，而非權宜之計。母語支持發揮的是[[scaffolding|鷹架]]作用，而不是迴避。
- **「AI 語言評量對多語言寫作者有偏誤。」** 在這裡，偏誤追隨的是**人類基準而非模型**：以 LLM 對**3-6 年級說明文**進行的比較判斷**與研究者的評分規準收斂（r = .59-.73）**，並顯示出與人類評分者相同的模式。這不是絕對意義上的公平證據——而是模型沒有在既有扭曲之上再加一層新扭曲的證據。
- **「翻譯品質的產出才是有用的部分。」** 這種橋樑式用法是解釋性的、情境化的，而不是替代性的。一個取代學習者自身產出的工具，移除的正是橋接原本要促成的練習。
