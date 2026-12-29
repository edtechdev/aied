---
title: 自動出題
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/automated-question-generation"
source_updated: "2026-12-16T15:45:00-05:00"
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
connected_resources: [teacherserver]
type: concept
technology: [adaptive-learning, educational-nlp, generative-ai, llm, personalized-learning]
assessment: [assessment, automated-assessment, automated-question-generation, educational-measurement, formative-assessment]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
connected_concepts: [llm, generative-ai, educational-nlp, automated-assessment, automated-essay-scoring, assessment, formative-assessment, adaptive-learning, personalized-learning, knowledge-tracing, student-modeling, rag, human-in-the-loop-ai, educational-measurement, item-response-theory, hallucination-risk, ai-ed-evaluation, benchmark, scaffolding, intelligent-tutoring, ai-education]
connected_articles: [genai-medical-education-transformation-review-2026, assessing-quality-ai-generated-exams-field-2025, generate-then-validate-question-gen, kt4eqg-personalized-question-generation, llm-question-generation-deaf-hard-of-hearing-2026, llm-educational-question-cognitive-depth, slidesqaqa-pedagogical-question-generation, code-gen, nsmq-riddles-science-math-benchmark, taklif-ai-interest-based-personalized-assignments, llm-difficulty-calibration-programming-exams-2026, self-referential-l2-writing-llm-assessment, cross-dataset-bloom-question-classification, llm-chatbots-cs-multiple-choice, socratic-tests-conversational-assessment, llm-turing-test-italian-legal-exams-2026, razavi-powers-item-difficulty-llm-2026, proiqa-math-item-quality-assessment-2026, colearn-agentic-tutor-co-learning-loop-2026, automated-constructive-assessment-hdr-llm-2026, student-llm-use-ai-question-difficulty-data-science-2026, bloom-classifier-ai-assisted-questions-2026, vogt-ai-mcq-recognition-medical-assessment-2026, rodemer-ai-generated-mcq-chemistry-assessment-2026, islam-human-vs-ai-sba-dental-2026, cassano-llm-mcq-video-transcripts-2026, pugh-cognitive-model-mcq-clinical-reasoning-2026, tan-llm-homogenization-teaching-2026, chen-geometry-diagram-item-models-2026, christ-edumath-standards-aligned-math-word-problems-2026, crk-evaluating-instrumental-quality-llm-generated-2026, boufrikha-evaluation-three-artificial-intelligence-chatbots-2026, jones-qgen-live-lecture-questions-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **自動出題（AQG）** —— 運用 AI，特別是 NLP 與[[llm|大型語言模型（LLM）]]，從原始素材或學習目標自動生成[[assessment|教育評量]]試題（選擇題、簡答題、填空題、程式題與實作題）。自動出題讓大規模評量成為可能——產出[[formative-assessment|形成性]]小考、適性練習與練習題——但品質因題型而差異極大，且需要驗證，以避免幻覺或校準不良的題目。它是[[automated-assessment|自動化評量]]的核心元件，也是[[adaptive-learning|適性學習]]與[[personalized-learning|個人化學習]]的關鍵促成者。

## 值得思考的問題

- 自動出題能從原始素材大規模產出評量試題——但品質因題型而差異極大。在閱讀之前，你會猜 AI 最可靠地生成哪一種題型：選擇題、簡答題，還是程式題？為什麼？
- 核心挑戰是品質控制：LLM 可能生成事實錯誤的題目。有一套流程透過加入「生成—驗證—精修」迴圈，把幻覺降低 62%。你認為為什麼要求 AI 驗證自己出的題目，會有意義地改善它們，而不是只在替自己的產出蓋章？
- [[research-methods-aied|研究]]顯示，除非明確以高層次成果為設計目標，生成的題目可能偏向低層次思考（回憶）。如果你用 AI 建立練習題，你要如何知道它們是在訓練真正的理解，而不只是記憶？
- 難度校準很重要：AI 的難度估計與學生表現高度相關，但高風險用途需要謹慎。什麼時候，一道 AI 判定為「難度恰當」的題目，對某位特定學習者而言仍然是錯的題目？
- 具[[accessibility]]意識的生成，能打造為聾人與聽障[[learners|學習者]]調校的題目，並與目標社群合作精修。這個例子說明了為什麼出題不能被當成純技術或純內容的問題？

## 引言

自動出題之所以重要，是因為評量試題手工製作的成本高昂，而 AI 能快速且大規模地產出。然而研究顯示，生成的試題必須就正確性、相關性與難度加以驗證，而不同題型（選擇題、簡答題、程式題）在可被可靠生成的程度上有別。因此，自動出題位於[[generative-ai|生成式 AI]]、[[educational-nlp|教育 NLP]] 與[[educational-measurement|教育測量]]的交會處。

一項實務限制：省下的時間比「AI 寫題目」這句話所暗示的更窄。在八個牙醫學院提供的 150 組配對題目中，單題定稿時間從 6.0 分鐘降至 1.0 分鐘——節省 5.1 分鐘（95% CI 4.6 至 5.7，d = 3.79）——計時自一份可用的草稿起算，不含上傳、延遲、生成失敗與丟棄的草稿（[[islam-human-vs-ai-sba-dental-2026|Islam 等人（2026）]]）。被測量到的增益是審閱那一輪，因此端到端的節省取決於計時器之外還有什麼。

## 出題的方法

研究說明了數種方法：

- **生成後驗證的流程：** [[generate-then-validate-question-gen|Generate-Then-Validate]] 引入生成 → 驗證 → 精修的迴圈，相較於直接生成，把 LLM 幻覺降低 62%，在[[stem-education|STEM]] 資料集上達到 89% 的正確率，相關性提升 23%。驗證步驟過濾無效或低品質的題目，失敗的題目則以矯正性提示觸發重新生成。
- **以知識追蹤為基礎的生成：** [[kt4eqg-personalized-question-generation|KT4EQG]] 在[[knowledge-tracing|知識追蹤]]引導下生成個人化練習題，依每位學習者的知識狀態量身調整題目，而不是生成通用題目。
- **以迷思概念綁定誘答項作為診斷標籤：** [[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He 等人，2026）]] 把每個誘答項綁定到單一挖掘出的迷思概念，並標記恰好一個正確選項，因此題目在生成時就內建了診斷目標，之後可以在不呼叫[[llm|LLM]] 的情況下確定性地評分——在作者的實際部署中，每回合約 7.6 秒、約 \$0.005，對照以 LLM 評分的簡答回合約 32 秒、\$0.015。這套綁定的好壞取決於其背後的迷思概念標籤，因為挖掘出的[[misconceptions|迷思概念]]與目標迷思概念的 F1 ≈ 0.56，而其選題有 0.72 的比例真正服務到一項弱技能。
- **具認知深度意識的生成：** [[llm-educational-question-cognitive-depth|評估 LLM 生成題目的認知深度]]檢視生成的題目是否觸及[[critical-thinking|高層次思考]]（創造、評鑑），或只涉及記憶，並連結到[[bloom-taxonomy|布魯姆分類法]]與[[educational-measurement|教育測量]]。
- **用於重複評量的內嵌錯誤案例題：** [[automated-constructive-assessment-hdr-llm-2026|Takahashi 等人（2026）]] 生成新的階層式診斷推理（HDR）題——帶有刻意內嵌錯誤、學生必須找出並解釋的簡短案例——並發現 GPT-4o 撰寫的題目在內部一致性（兩者 Cronbach's α = 0.78）與難度上與人類撰寫的題目相當，Fisher 精確檢定在 100 位參與者中未發現顯著的分數分布差異。這種格式把[[critical-thinking|高層次思考]]的要求與受限的回應配在一起，使答案收斂、評分可複製。其生成式動機在於題目重用：重複使用同一個案例會招致記憶與答案的重用，而結構等價但情境不同的生成案例，則能在重複測量中壓制題目偏誤。
- **[[pedagogy|教學]]流程：** [[slidesqaqa-pedagogical-question-generation|投影片問答生成]]使用多階段流程，從課程素材進行教學上穩妥的出題。
- **具可及性意識的生成：** [[llm-question-generation-deaf-hard-of-hearing-2026|Chen 等人]]為[[inclusive-learning|聾人與聽障學習者]]設計一套 LLM 驅動的出題系統，引入視覺與情感提問策略，針對影片中出現視覺或情感困難的時刻，並與目標社群反覆精修題目，以確保語言可及性。
- **以 RAG 為基礎、人在迴路中的系統：** [[code-gen|CODE-GEN]] 結合[[rag|檢索增強生成]]與[[human-in-the-loop-ai|人在迴路中]]的審閱，用於生成[[automated-assessment|選擇題評量]]。
- **逐字稿轉試題的流程：** [[cassano-llm-mcq-video-transcripts-2026|Cassano 等人（2026）]] 依主題切分影片逐字稿，擷取概念並分類為核心、輔助或組織性，再為每個核心概念以 GPT-4o 生成一道選擇題。提示中內嵌了「命題瑕疵檢核表」，使它成為生成的限制條件，而不是事後套用的過濾器。
- **作為教師檢核約束的標準對齊：** EDUMATH 生成與小學數學標準對齊的文字題，並以教師標註訓練品質分類器與較小的開放模型。學生解它的題目時的成功率與人類撰寫的題目相近，且偏好客製化版本，使標準對齊與教師審閱成為生成流程的一部分，而不是事後才加的濾網（[[christ-edumath-standards-aligned-math-word-problems-2026|Christ 等人（2026）]]）。
- **[[benchmark|基準測試]]與評估：** [[nsmq-riddles-science-math-benchmark|NSMQ Riddles]] 提供一套科學／數學謎題基準，用於評估出題與推理系統。
- **以個別提交作品為條件：** [[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam、Datta 與 Chowdhury（2026）]] 從一名學生自己的作業、而非從主題、教科書或題庫生成題目，以布魯姆層級作為排序限制，並在提問之前設有講師審閱閘門。使這套做法有別於[[knowledge-tracing|知識追蹤]]與迷思概念綁定方法的，是這位學生專屬的錨點：題目綁定在學生實際產出的作品上。題目品質是另一項主張，本研究並未檢驗它。

## 驗證與品質

自動出題的核心挑戰是**品質控制**：
- **評估解題過程，而不是題幹：** [[proiqa-math-item-quality-assessment-2026|ProIQA]] 主張，試題品質審查應循專家所為——模擬解法——並為每道題建立 LLM 生成的推理樹，以 90.38–97.80% 的比率驗證數學正確性，再以圖[[machine-learning|神經網路]]編碼其依賴結構，與僅看題幹的視角並列。它報告相對於次佳方法的平均增益為：概念評估 7.5%、難度估計 6.3%、能力評估 19.5%；其錯誤分析指出一個值得留意的失效模式：一棵邏輯正確但結構淺薄的推理樹，會讓一道難題看起來很簡單。

- **幻覺風險：** LLM 可能生成事實錯誤的題目。[[generate-then-validate-question-gen|Generate-Then-Validate]] 顯示專責的驗證階段能大幅降低此風險，而[[hallucination-risk|幻覺風險]]是貫穿全篇的公認顧慮。
- **概念擷取才是真正的瓶頸：** 在 [[cassano-llm-mcq-video-transcripts-2026|Cassano 等人（2026）]] 中，有 15 道生成題目（5.84%）被評為完全錯誤，而每一道都源自更早的概念擷取步驟、而非出題步驟，因此在生成之前先審閱概念清單，就能攔下大部分的損害。
- **誘答項品質是反覆出現的弱項：** 在來自八種生成設定的 48 道哈薩克語題目中，專家對誘答項的評分最低（M = 2.93，滿分 5），給予它們最大的提示語言對比，而其評分與參與者清晰度幾乎無關（r = 0.339）（[[orynbekova-llm-mcq-kazakh-evaluation-2026|Orynbekova 等人（2026）]]）。
- **難度校準：** 生成的題目必須校準到適切的難度。[[llm-difficulty-calibration-programming-exams-2026|難度校準研究]]顯示，AI 的難度估計與學生表現高度相關（例如 rho ≈ −0.87），可用於更好的選題——同時警告勿用於高風險的[[ai-misuse-learning-harm|誤用]]。[[razavi-powers-item-difficulty-llm-2026|Razavi 與 Powers（2026）]] 把此延伸到在 [[item-response-theory|Rasch IRT 模型]]下校準的 K-5 數學與閱讀題目。GPT-4o 的零樣本難度評分與真實難度呈中度至強度相關，但隨年級而異；而以特徵為基礎的方法——把 LLM 擷取的認知與語言特徵饋入樹狀模型——可達到高達 r = 0.87 的相關。該研究結構化的特徵擷取（例如語法複雜度、[[cognitive-load-theory|認知負荷]]、誘答項的狡猾程度）與其實務上的七步工作流，為校準生成題目提供了範本；而其低年級的範圍限制發現與可推論性告誡，則提醒勿用於高風險場合。解耦可能特定於中繼資料：在一項為期 10 週的資料科學研究中，生成的難度標籤幾乎完美地追隨模型自己的[[bloom-taxonomy|布魯姆]]層級，卻與學生的實際表現無關（[[student-llm-use-ai-question-difficulty-data-science-2026|An 與 Wang，2026]]）。

- **大規模的學生知覺證據：** [[johnson-student-ratings-automatically-generated-questions-2025|Johnson 等人（2025）]] 分析了 VitalSource Bookshelf 電子書閱讀器 CoachMe 練習功能中，5,214,211 次自動生成填空題的學生作答場次。評分很少——每 1,000 場次有 3.31 個讚與 2.00 個倒讚——而倒讚與生成器可控制的特徵有關，包括句子重要性（勝算比 2.38）、答案重要性（1.64）與答案的詞性，至於讚的模型則幾乎是空的。對這兩個重要性變項設門檻，會把倒讚率降到每 1,000 場次約 1.62，使學生的終端使用者評分成為調校生成流程的實用品質訊號。

- **平均心理計量對等可能掩蓋題目層級的不足：** 一篇涵蓋 153 份醫學教育報告的[[meta-analysis-systematic-review|範圍回顧]]發現，AI 出題有時在難度與鑑別度上與人類相當，然而在一項生理學比較中，ChatGPT 的 40 道題目只有 9 道符合所有理想準則，對照教師的 40 道中有 19 道（[[genai-medical-education-transformation-review-2026|Zhao 等人（2026）]]）。

針對反覆精修的最大規模實地測試，則指向另一個方向：橫跨 91 個[[higher-ed|大學]]班級，由「生成—評判—修訂」迴圈建構的題目，在雙參數試題反應模型下，於難度與鑑別度兩方面都與專家的 AP 統計學題目相當，儘管 AI 題目略為偏易（[[assessing-quality-ai-generated-exams-field-2025|Isley 等人（2025）]]）。考試層級的對等，一如它在某一門課中的缺席，是流程與其所餵入之[[teacher-role|教師]]素材的性質。

- **在真實考試中的可辨識性，以及審閱實際移除了什麼：** [[vogt-ai-mcq-recognition-medical-assessment-2026|Vogt 等人（2026）]] 把 30 道 AI 生成與 30 道國家執照考試選擇題放入一場以平板進行的計分考試，由 119 位五年級[[medical-education|醫學生]]作答；AI 題目由 ChatGPT-4o 與 Gemini 1.5 Pro 依課程自身素材起草，並經專家小組審核，接受其中 82%、剔除 18.2% 為不可用。學生對兩類題目的來源歸屬並無差異，題目難度、誘答項分布與感知到的課綱對齊程度在統計上無法區分——這是一項*辨識*結果，而不是品質結果，也是作者把這套工作流的效益描述為「把教育者的心力從起草移到審閱」、而非「移除心力」的原因。有一項探索性差異仍然存在：Gemini 的題目比執照考試題目更難（p = 0.028），而 ChatGPT 的題目則否（p = 0.984）。
- **任務依賴性：** 生成的可靠性因題型而異。[[cong-confidence-asag-2026|簡答題評分]]與[[self-referential-l2-writing-llm-assessment|分析式寫作評量]]顯示，開放式回應與寫作題目比結構化題型更難可靠地生成與評分。
- **認知品質：** [[llm-educational-question-cognitive-depth|認知深度評估]]顯示，除非明確以高層次成果為設計目標，生成的題目可能偏向低層次思考。

- **題型坍縮，以人類參照來衡量：** 目前最強的證據比較的是生成題目「要求什麼」的分布，而不是它們正確與否。在 1,477 道 Illustrative Mathematics 題目與六個模型的配對生成內容中，計算題約占人類題組的 49%，卻占直接提示輸出的 81%；計算加上建構約占生成題目的 96%，而分析與連結各自都低於 1%（[[tan-llm-homogenization-teaching-2026|Tan 等人，2026]]）。兩種[[prompt-engineering|多樣性提示]]方法與以人類示範進行的後訓練，只把計算題降到 64%，並未移動代表性不足的題型：生成流程會複製其訓練資料中的眾數慣例，因此題型組成必須被指定並檢核，而不能從一個要求多樣性的提示去假定。

- **命題[[rubrics|評分規準]]先於對齊通過。** 二十七道 GPT-4 生成的[[chemistry-education|化學]]題目平均通過 22 項二元命題準則中的 87.71%，但只有 33.33% 減少了專門術語、48.15% 平衡了選項長度，而能力層級對齊在對照 Rasch 隱含難度時，僅達到 25.93% 的完全一致（[[rodemer-ai-generated-mcq-chemistry-assessment-2026|Rodemer 等人（2026）]]）。真正要緊的檢驗是實證難度，而不是檢核表。可由機器檢核的答案鍵則從另一側面對同樣的限制：它可能不完整。[[chen-geometry-diagram-item-models-2026|Chen 與 Stein（2026）]]以符號幾何引擎計算精確座標並檢核 15 項幾何關係，然而他們的自動檢核器讓 200 張圖中的 36 張通過，而人類評分者判為不通過，因為題目的檢核表漏掉了明確給定的角度。計算答案鍵收緊了檢核，但不會讓檢核表變得完整。

- **自動標註認知層級無法移轉到生成題目。** 一個在策展題庫上訓練的布魯姆分類法分類器，在 AI 生成題目上崩潰。其分布內的 macro F1 從 0.88 掉到分布外的 0.48 與 0.20。生成題目平均字數多得多（18.2 對 9.3），且與策展語料僅共享中位數 10.5% 的布魯姆觸發動詞，對照之下更接近的一組為 35.1%；在標註過的分布外資料上重新訓練是最大的單一增益，門檻約為 N > 1,000 個標註樣本（[[bloom-classifier-ai-assisted-questions-2026|Castanares 等人，2026]]）。
- Gemini-2.5-flash 為 315 道 Python 資料科學 Parsons 問題生成了 1,260 個語意誘答項，其中 750 個（59.52%）通過每一項納入檢核：剛過半數能編譯，而在能編譯者當中，有 90.78% 也改變了程式的輸出（[[zou-semantic-distractors-parsons-problems-2026|Zou，2026]]）。

**先陳述推理、再寫題目，會改變題目所測量的東西。** [[pugh-cognitive-model-mcq-clinical-reasoning-2026|Pugh、Guo 與 Alves（2026）]]讓模型先起草一份鑑別診斷的認知模型、再寫題目，然後由七位盲評專家評定 50 道這類題目、50 道僅用提示生成的題目與 50 道人寫題目。混合題目在整體品質上與人類題目相當，且更常被判定為測量應用，但人類題目更常有單一的明確正確答案（0.89 對 0.81）與可信的誘答項（0.87 對 0.80）；100 道生成的題目中有 66 道通過審閱與修訂。

## 在適性與個人化學習中的角色

自動出題是[[adaptive-learning|適性]]與[[personalized-learning|個人化]]學習的關鍵促成者：它產出適性[[intelligent-tutoring|家教]]所取用的大型題庫，並且——結合[[knowledge-tracing|知識追蹤]]或[[student-modeling|學生建模]]——能生成為個別學習者知識狀態量身調整的題目（[[kt4eqg-personalized-question-generation|KT4EQG]]）。[[taklif-ai-interest-based-personalized-assignments|以興趣為本的個人化]]顯示，自動出題也能讓題目適配學生的興趣，而不只是難度。

## 對實務的意涵

- **先生成，再驗證：** 永遠把生成與驗證／精修階段配對，以控制幻覺並確保相關性。
- **依可靠性搭配題型：** 在結構化題型（選擇題、填空題、程式題）上使用自動出題，因為它最可靠；對開放式回應與寫作題目，則施以審慎的驗證。
- **為認知深度而設計：** 提示與流程應以高層次思考為目標，而不只是回憶，以支持真正的學習。
- **校準難度：** 運用 AI 的難度估計來挑選具適切挑戰性的題目，並在高風險使用前進行嚴格驗證。
- **透過學習者模型個人化：** 把自動出題與知識追蹤及興趣模型結合，生成適性、個人化的題目。

## 常見誤解

**「生成的題目可以在其產出規模上直接使用。」** 數量不是限制，校準才是。品質因題型而差異極大，且需要驗證以避免幻覺或校準不良的題目；這就是為什麼行得通的流程會把心力花在驗證而不是生成——有一套流程透過加入「生成—驗證—精修」迴圈，把幻覺降低 **62%**。

**「精修迴圈能讓生成的題目值得信任。」** 它讓題目少錯一些。幻覺降低 62% 仍留下可觀的殘餘，而沒有任何迴圈能解決更難的問題：一道題目所宣稱的難度，是否與學生實際的表現相符——這是[[assessment-validity|效度]]問題，而難度標籤的證據顯示生成的中繼資料在此失效。驗證減少捏造的內容；校準則需要學生的作答資料。

**「出題會自然而然地讓練習個人化。」** 它生成的是供給，而個人化是配對問題。產出更多題目，並不會告訴你某位學習者下一步該看哪一道題；適性選擇是一個獨立的機制，有其自身的證據。

**「生成能擴大評量的規模，而不改變評量所測量的東西。」** 它改變了所測量內容的組成，因為容易生成的題目並不是能評得好的題目的代表性樣本。易於生成的格式會逐步擠壓較難生成的格式，而這會悄悄重塑構念。
