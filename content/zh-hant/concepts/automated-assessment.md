---
title: 自動化評量
created: "2026-12-09T03:26:58-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/automated-assessment"
source_updated: "2026-12-18T11:04:00-05:00"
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
connected_faqs: [ai-save-instructor-time, ai-feedback-at-scale]
connected_podcasts: [compressed-to-the-middle]
connected_videos: [demystifying-ai-grading]
foundations: [teacher-role]
technology: [llm]
assessment: [assessment, assessment-validity, automated-assessment, automated-essay-scoring, formative-assessment]
ethics: [bias-mitigation]
audience: [instructors]
confidence: high
connected_concepts: [explainable-ai, remote-proctoring, assessment-validity, formative-assessment, automated-essay-scoring, bias-mitigation, equity-in-ai-education, teacher-role, llm, higher-ed, ai-ed-evaluation, feedback, ai-feedback-quality, psychometrically-aware-ai, trust-calibration, trust, educational-measurement, item-response-theory, human-in-the-loop-ai, adaptive-learning, personalized-learning, summative-assessment, ocr-handwriting-recognition]
connected_articles: [acar-guvendir-bridging-minds-machines-comparative-human-2026, ai-assisted-instructor-supervised-grading-feedback, ai-grading-handwritten-physics-2026, ai-marking-accuracy-gcse-physics-2026, ai-scoring-language-bias-physics, almehmadi-introducing-system-automated-sight-translation-2026, assessing-quality-ai-generated-exams-field-2025, auto-marking-short-answer-science-2026, automated-constructive-assessment-hdr-llm-2026, automated-formative-assessments-a-level-sciences, automated-grading-linux-bash-examinations-large-language-models, baumartz-rubric-aes-llm-ensembles-2026, choi-anchor-aes-prompting-2025, confidence-aware-student-drawing-assessment, cong-confidence-asag-2026, cotal-formative-assessment-scoring-2026, cvengros-grading-handwritten-chemistry-ai-2026, deepshikha-ai-grading-rubric-prompt-engineering-2026, diagramir-educational-math-diagram-evaluation, dino-ai-teacher-performance-learner-behavior-review-2026, eeg-familiarity-automated-assessment-2026, falahat-chatgpt-grading-pharmacy-exams-2026, gpt4-handwritten-math-exam-grading-2026, harmogen-ai-assessment-rubric-generation, human-in-the-loop-ai-scoring-national-assessment-2026, humble-prompt-injection-ai-grading-red-team-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, karumbaiah-feature-engineered-language-models-science-explanations-2026, li-explainable-trustworthy-llm-teacher-assessment-2025, llm-automated-coding-teacher-pck-2026, llm-comparative-judgment-writing-screening-2026, llm-difficulty-calibration-programming-exams-2026, llm-feedback-focus-adaptivity-student-writing-2026, llm-grade-bands-calibration-bias-2026, llm-graders-computer-science-exams-2026, llm-grading-assistants-public-health-2026, llm-structured-assessment-diagnostic-quality-2026, machine-human-marking-agreement-institutions-2026, mo-ai-standardized-patient-agreement-anesthesiology-2026, olvet-genai-scoring-open-ended-medical-2026, opraise-automated-marking-ai-assessment-2026, pecuchova-automated-grading-open-ended-genai-2026, porcaro-ai-grading-benchmark-2026, qin-opengradebench-rubric-grading-2026, quan-powered-evaluation-english-translation-education-2026, roy-premise-rubrics-llm-judges-2026, saez-evaluating-large-language-assisted-grading-2026, seraliyeva-ai-assessment-fairness-kazakhstan-2026, shap-llm-rationales-teaching-quality-assessment, sophie-clinical-communication-ai-assessment-2026, stewart-tag-question-categorization-competency-2026, student-perspectives-ai-writing-grading-2026, tripartite-feedback-framework-ai-assessment-2026, usher-faraon-who-grades-best-2026, walsh-best-both-worlds-combining-llms-2026, wargaming-adjudication-ai-judged-grading-2026, zammel-mllm-kinematics-graph-grading-2026, zhang-edugrade-all-k12-grading-2026, zhao-ai-supported-grading-rubric-refinement-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **自動化評量** —— 以 AI 評量學生作品，從[[formative-assessment|形成性測驗]]到高風險考試。自動化評量涵蓋多種模態——選擇題、簡答、論文、程式碼與實作表現評量——並從直接自動評分，延伸到在分數旁報告校準後不確定性的信心感知系統。

## 值得思考的問題

- 自動化評量涵蓋從選擇題評分，到論文、程式碼與實作表現評量。你預期 AI 評選擇題測驗與自由形式論文時，可靠度最大的差異會是什麼——為什麼？
- 這裡的一個核心設計概念是「信心感知」：會報告自己有多大把握的 AI 評分者，把低信心的個案標記出來交由人工審查，而不是給出一個未加限定條件的分數。一個說「我有 70% 把握」的分數，會如何改變你使用或信任自動化分數的方式？
- 研究顯示自動化評分可能系統性地不利於非母語者——AI 評的是語言，而不是理解。為什麼自動化評分者特別容易出現這種不公平，即使它整體上與人工評分者達到高度一致？
- 一項研究發現，驗證方式會膨脹所報告的表現：一種天真的交叉驗證方法報告了近乎完美的結果，但在更嚴謹、獨立於試驗的驗證下大幅下降。這個警示性的教訓，對你該如何解讀任何「AI 評量系統有效」的主張有什麼啟示？
- 校準後的信心使人在迴路中的工作流程成為可能、支持信任校準，並強化測量效度。如果一個自動化系統把最不確定的個案轉給人工審查者，在你信任這樣的分流之前，你會想知道那些個案是如何被挑選的哪些事？
- 自動化評分被描述為 AIED 最成熟的應用之一，然而沒有可用回饋的評分，教育價值有限。只把焦點放在產出分數——而非可用的回饋——可能如何改變學生從 AI 評分的評量中實際得到的東西？

## 引言

### 評量模態

- **簡答與論文：** 自動化評分、[[automated-essay-scoring|自動化論文評分]]，以及[[cong-confidence-asag-2026|信心感知方法]]處理自由文本評量。
- **程式碼評量：** [[automated-grading-linux-bash-examinations-large-language-models|Bash 評分]]與[[code-review-genai-cs1|程式碼審查]]展示了程式設計評量。
- **形成性評量：** [[automated-formative-assessments-a-level-sciences|A-level 科學自動化]]與[[cotal-formative-assessment-scoring-2026|CoTAL]]聚焦於形成性而非[[summative-assessment|總結性]]用途。
- **大規模 AI 生成評量：** [[assessing-quality-ai-generated-exams-field-2025|評估 AI 生成考試]]顯示，經反覆精煉、為課程量身打造的 AI 生成考試，達到與專家撰寫的標準化考試題目相當的[[item-response-theory|IRT]]測量品質（難度 β̄ = −0.45 vs. 0.35；鑑別度 ᾱ = 1.3 vs. 1.2），涵蓋 91 個大學班級——證明自動化評量可以從評分推進到完整的[[automated-question-generation|題目生成]]。
- **表現評量：** [[engagement-assessment-video|影片投入評量]]與[[confidence-aware-student-drawing-assessment|繪圖評量]]把自動化延伸到文本之外。
- **多模態考試資料與[[rubrics|評分規準]]：** [[multimodal-exam-obe-rubrics-2026|一份搭配專家設計之成果導向教育評分規準的多模態考試作答資料集]]，為跨多元作答模態的規準層級自動化評量提供了基準資源，支持針對多模態學生作品的[[benchmark|基準化]]與[[educational-measurement|測量]]研究。
- **神經生理評量：** [[eeg-familiarity-automated-assessment-2026|Nanayakkara & Halloluwa（2026）]]以基準測試比較 ML/DL 模型對 EEG 熟悉度預測（臉孔 vs. 數學方程式）的表現，朝直接、客觀的知識習得測量邁進一步。關鍵在於，他們顯示標準分層交叉驗證會因時間洩漏而膨脹表現（F1 最高達 0.9853），而獨立於試驗的 Group K-Fold 驗證則使峰值降至 0.6038 F1——這是對所有自動化評量基準測試的一則警示性[[research-methods-aied|方法學]]教訓。
- **以對話作為被評分的成品：** 當系統同時是考官與評分者，就沒有獨立於分數之外的提交物。在一個以課程 PDF 為依據的雙模型[[conversational-ai|對話式]]考官中，一個模型提問與追問，另一個模型則對照[[rubrics|評分規準]]檢查每個答案，因此規準是由引擎判斷某個面向何時已達成而完成的。一個在確認正確答案前就推進、或把單字「yes」讀成「good summary」的機器人，因此是誤評而非誤觸，且沒有留下任何成品可供日後的一致性檢查捕捉（[[shingjergji-automatic-conversational-assessment-2026|Shingjergji et al., 2026]]）。

### 自動化評分

自動化評分是[[ai-education|教育中的 AI]]最成熟且部署最廣泛的應用之一——[[ai-technologies|AI 系統]]評量學生作品，從選擇題評分到論文評量與程式碼審查。其評分模態包括：

- **學生把回饋的效用與評價權威分開：** [[student-perspectives-ai-writing-grading-2026|AlGhamdi（2026）]]記錄了一個案例：AI 分數計入成績，而學生知道這件事——13 位運算科系學生以 ChatGPT 依涵蓋清晰度、組織、句子正確性與簡潔性的評分規準，評閱其掃描的手寫作品。每位參與者都覺得回饋有用，卻都把那份效用與權威分開，且數人拒絕自動化評分單向、非對話式的性質——「ChatGPT 不像人。你可以跟人說話、解釋理由……我喜歡正常老師[來]評我的作品。」該研究把自動化評價定位為可用於表面修訂，但不是最終的評分者，信任是有條件的，並以教師監督為中介。
- **簡答評分：** [[cong-confidence-asag-2026|信心感知的 ASAG]]評量自由文本作答，其中信心校準至關重要——系統必須知道評分何時可靠。一份關於[[science-education|科學]]領域簡答自動評分（2017 年至 2024 年初）的範疇回顧描繪了該領域的歷程：[[auto-marking-short-answer-science-2026|Morley et al.]]發現 BERT 家族模型（base、RoBERTa、DistilBERT、SciBERT）居於主導——21 項研究中有 20 項使用，於 2021 年達到高峰——此後約自 2022 年起，GPT 為基礎的方法透過[[prompt-engineering|提示工程]]而非[[llm-training-and-fine-tuning|微調]]被採用。以領域資料（教科書、[[rubrics|評分規準]]、進一步預訓練）增強的模型，表現始終優於未增強者，然而少有模型能以人類可理解的術語說明分數的理由，且跨人口群體與語言群體的[[bias-mitigation|偏誤]]鮮少被檢視——這使作者主張自動評分者應*支持*而非取代[[teacher-role|人工閱卷者]]。一份遵循 PRISMA 的[[meta-analysis-systematic-review|系統性回顧]]，涵蓋 42 項實證評分與回饋研究（2023–2025），把這份告誡推廣到整個領域。LLM 在封閉式任務與簡答題上與人工評分者相當，但無法在需要深入分析或[[creativity|創造力]]的複雜、開放式或主觀作品上完全取代人類判斷，而最高的評分效能出現在把 AI 驅動評分與教師監督和查核搭配的混合系統中（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz et al., 2026]]）。
- **微調編碼器在科學解釋上勝過受提示的 LLM，但較簡單的模型仍具競爭力。** 在以六個內容單元評分的 350 篇八年級科學論文中，一個微調的 RoBERTa 分類器達到 0.86–0.92 的 F1 分數，領先受提示的 Llama 3 與三個特徵工程分類器（[[karumbaiah-feature-engineered-language-models-science-explanations-2026|Karumbaiah 與 Ganesh（2026）]]）。特徵工程模型在六個單元中的四個上居次，而少樣本 Llama 3 的準確率高於隨機但 F1 偏弱；取捨在於標註資料與任務鎖定，對上提示的彈性。
- **論文評分：** [[automated-essay-scoring|自動化論文評分]]系統如[[choi-anchor-aes-prompting-2025|錨定式 AES]]使用[[prompt-engineering|提示策略]]以接近人類水準的可靠性。獎勵對齊的論文評分器 RACES 在 ASAP 2.0 上報告了比所評估的預訓練與微調基線更高的 Quadratic Weighted Kappa 與 SimCSE 相似度，但未進行顯著性檢定，且其獎勵建模回饋是 LLM 生成的代理，只有參考分數是人類指派的（[[large-language-models-teaching-learning-higher-ed|Li et al. (2026)]]）。[[aiawe-automated-writing-evaluation|AIAWE]] 把自動化評價延伸到更廣的[[writing-education|寫作]]評量。
- **程式碼審查：** [[automated-grading-linux-bash-examinations-large-language-models|Linux Bash 評分]]與[[code-review-genai-cs1|CS1 程式碼審查]]展示了[[cs-education|運算教育]]中的自動化評量。
- **一個提示角色設定就能讓評分器崩潰，而微調可以修復它：** [[llm-graders-computer-science-exams-2026|Habibullah et al. (2026)]]在 171 種設定下評閱一份實作電腦視覺考試（570 位雙評學生），又在另外 162 種設定下評閱第二份[[machine-learning|機器學習]]考試（1,038 位學生）。一段簡短的「嚴格評分者」開場白，使 17 個開放權重模型中有 14 個掉出評分區間（MAE ≥ 8），三個完全停止評分；損害可追溯到兩句扣分語句，而非語氣或模型規模，且其方向具考試特異性，在第二份考試上改善了七個模型。以約 3,900 個彙整的評分範例進行輕量 LoRA 微調，使五個小型[[open-source|開放模型]]達到與人工評分者相當或更好的水準，因此這個弱點是提示造成的產物，而不是能力上限。
- **形成性整合：** [[automated-formative-assessments-a-level-sciences|A-level 科學自動化]]與[[cotal-formative-assessment-scoring-2026|CoTAL]]顯示自動化評分如何回饋到[[formative-assessment|形成性評量]]循環中。
- **回饋類型的涵蓋範圍不等於與教師對齊。** [[llm-feedback-focus-adaptivity-student-writing-2026|Almousa et al. (2026)]]把三門[[higher-ed|大學]]寫作課程的段落層級回饋標註為七種焦點類型；多數模型幾乎輸出每一種類型，但其分布與教師參照有落差，教育調校的 LearnLM 最接近（Jensen–Shannon 散度 0.1344），Mistral-7B 最遠（0.2695）。以類別定義或範例提示，使多數模型的散度增加。
- **偏誤與公平性：** [[ai-scoring-language-bias-physics|物理評分中的語言偏誤]]記錄了自動化評分如何不利於非母語者——連結到[[bias-mitigation|偏誤緩解]]與[[equity-in-ai-education|公平]]。
- **以基準測試比較 GenAI 模型於開放式評分：** [[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova、Benko & Drlik（2025）]]以十一個 GenAI 與句子嵌入模型，對照兩位專家人工評分者，在 24 道軟體工程題目的 1,885 份開放式作答上進行基準測試。只有 GPTo1 達到幾近完美的一致性（Fleiss' Kappa 0.82，各分數類別的偽陽性與偽陰性都低），Claude3 與 PaLM2 緊隨其後。具情境敏感性的[[generative-ai|GenAI]]模型穩健地處理簡短、措辭多元的學生答案，而參照式嵌入模型（例如 BERT 的 345 個偽陽性）系統性地懲罰正確但措辭不同的作答——證明模型選擇、而不只是評分格式，形塑了自由文本[[assessment|開放式評量]]的可靠性。
- **提示範例決定評分一致性：** [[automated-constructive-assessment-hdr-llm-2026|Takahashi et al. (2026)]]自動化階層式診斷推理（HDR），這是一項應用能力任務，[[learners|學習者]]要在簡短案例中找出並解釋刻意嵌入的錯誤。團隊使用未經微調的 GPT-4o 生成新題目並評閱學生的描述：生成題與人工撰寫題具有相同的內部一致性（Cronbach's α = 0.78），且在 100 位參與者間未顯示顯著的分數分布差異，而該格式與閱讀理解控制變項的相關維持在低檔（α = 0.36 與 0.41）。評分準確度取決於提示而非模型。沒有[[worked-examples|範例]]時 Q2 精確率降至 0.42，而加入經人工評分的正確與錯誤範例後，每一題的一致性都提升到 98% 以上（Q1 與 Q2 達 100%）——相對於 117 份作答需 138 分鐘專家評分外加 30 分鐘共識的實測人工成本。

模型自身的推理模式是第二個設定槓桿：在 32 份匿名的公共衛生碩士考試作答上，同一個 ChatGPT 從快速模式的加權 kappa 0.269 提升到思考模式的 0.718，而 Kimi 達到 0.571（[[llm-grading-assistants-public-health-2026|Brevik et al. (2026)]]）。
- **[[agentic-ai|多代理]]式編碼教師的開放式作答，其中可靠性由框架而非模型承載：** [[llm-automated-coding-teacher-pck-2026|Copur-Gencturk et al. (2026)]]把自動化評量延伸到學生作品之外，用於編碼教師自身的內容知識（CK）與[[pedagogy|教學]]內容知識（PCK），探問 AI 能否重現對 268 位美國[[secondary-education|國中]][[math-education|數學]]教師關於比與比例關係之書面作答的訓練有素人工編碼。一套專為此目的打造的多代理 LLM，GradeOpt，指派三個由 GPT-4o 支援的角色——套用人工編碼手冊的評分者（Grader）、診斷每一處與人工編碼不一致的反思者（Reflector），以及把澄清要點回饋進手冊、最多進行六輪的精修者（Refiner）。它在 CK 上與受訓人工編碼者高度一致（κ = .88 與 .85），並在更具詮釋性的 PCK 題目上整體達到顯著一致（κ = .68；加權 κ = .79）。兩個 NLP 基線與一個單提示 GPT-4o 模型在 PCK 上從未超過 κ = .39 或加權 κ = .55。因此作者把可靠性歸因於對照編碼手冊精煉指示，而非模型規模，並建議在相鄰編碼層級模糊之處一律進行專家審查，因為 GradeOpt 的殘餘錯誤通常是相鄰碼，而非離譜的誤判。
- **混合格式考試評分（2026）：** [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat、Das、Bhaumik & Thambi（2026）]]以 ChatGPT-5 對照人類教師，評閱一份 21 題的藥學考試（16 位學生），題型涵蓋選擇題、多選全對、填空、列舉、簡答與論文題。客觀題型的一致性為顯著到幾近完美（CCC 0.935–1.000——得益於評分時提供正確答案），但在列舉（0.621–0.708）、簡答（≈0 到負值）與論文（0.341–0.854）題上崩解；提供結構化評分規準並未穩定改善整份考試的一致性（未提供 71.1% vs 提供 68.2%）。該研究凸顯了自動化評量中反覆出現的方法學要點——中等的百分比準確率經常與低[[assessment-validity|一致性]]並存——因此單憑準確率會高估可靠性，並建議對複雜、主觀或高風險題目採用[[human-in-the-loop-ai|混合評分]]。

- **跨模型家族在真實已評論文上的分數帶校準（2026）：** [[llm-grade-bands-calibration-bias-2026|Kerwat、Donaldson & Mahomed（2026）]]對同一批鎖定的 114 篇 BAWE/Coventry 論文（帶有機構的 Merit 與 Distinction 標籤），執行來自四個模型家族（GPT-OSS 20B、GPT-OSS 120B、Qwen 32B 與 Llama 3.1 8B，各在兩個溫度下）的八種預先指定設定。一個共用提示允許四個分數帶。精確分數帶一致性介於 18.4% 到 54.4%：Llama 3.1 8B 在溫度 0.5 下領先（精確 54.4%，一個分數帶內 98.2%，MAE 0.474，偏誤近零），而 GPT-OSS 120B 最弱（18.4%），且在溫度 0.5 下系統性地*低估*，平均低 1.316 個分數帶，Distinction 的準確率自始至終低於 Merit。鎖定母體不含 Pass 或 Fail 參照，因此這是 Merit–Distinction 的區辨，而非橫跨全分數帶的可靠性，且溫度並非解方——它描述性地幫助了一個家族，對另一個家族毫無改變，並顯著惡化了 GPT-OSS 20B（精確率從 39.5% 降至 29.8%）。有兩項教訓可移轉到該研究之外：分數距離與方向性偏誤揭示了一致性統計所隱藏的東西，而模型規模並非[[assessment-validity|評量效度]]的代理。

- **醫學教育中開放式評分的評分規準工程：** [[olvet-genai-scoring-open-ended-medical-2026|Olvet et al. (2026)]]探問 GPT-4 能否可靠地評閱職前[[medical-education|醫學]]考試的開放式題目。在美國兩所學校經過三輪由人工驅動的評分規準精煉後，使用分析式與整體式評分規準，四道題目中有三道達到與教師顯著到幾近完美的一致性（加權 kappa 最高 0.94），而整體式評分規準的那一題停在中度（κw = 0.54）。錯誤模式分析顯示，不一致可同時追溯到雙方評分者——當學生提供多個答案或使用規準中未出現的詞彙時 GPT-4 會過度給分，而教師往往是「過於寬容」的評分者——這使作者建議保留[[human-in-the-loop-ai|人在迴路中]]（例如由教師評閱一部分以確認準確性）。由於約 82% 的美國醫學院對職前作品採通過／不通過評分，精確的 AI 分數一致性對實務運用往往並非必要。

- **大規模全國寫作評量的 HITL 評分（2026）：** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi et al. (2026)]]把基於提示的[[llm|LLM]]評分擴展到一場真實的高風險西班牙語寫作考試（每年約 5,000–6,000 份作答），在 15 項分析式評分規準上達到 60–80% 的題目準確率與 90% 以上的輸出一致性，並以確定性的 NLP 檢查器在拼字題上取代 LLM（100% 一致性）。其獨特貢獻是以決策為導向的驗證，而非以模型為中心的指標：AI 系統性的低估偏誤，經[[item-response-theory|IRT]]與 Bookmark 法轉換為能力等級後，在 15.3–16.5% 的個案中產生通過／不通過的落差——這些全部由[[human-in-the-loop-ai|人在迴路中]]的工作流程轉送專家審查，使需要完整人工評分的作答減少至少 50%，同時保住決策品質。這把混合評分扎根於實際運作的評量，而非概念驗證資料集。
- **逐面向一致性顯示評分者在哪裡無法偵測改變：** [[sophie-clinical-communication-ai-assessment-2026|SOPHIE 2.0（Hasan et al., 2026）]]以三面向臨床溝通評分規準，對照所有人工評分來源（標準化病人與第三方評分者）的共識來驗證一個 LLM 評判者。僅憑逐字稿即達到 Pearson 0.759 與 ICC(A,1) 0.746，落在個別人工評分者的分布之內而非之外。其最弱的面向是「明確表達」（Be Explicit，各候選評判者的相關為 0.414–0.598），而那也是唯一在兩次會談之間分數沒有可測變化的面向（Δ = 0.014，p = 0.1204）——因此逐面向一致性可以事先指出，一個自動化評分者在哪些面向上無法顯示進步。

- **僅憑逐字稿的評分也可能失敗。** 相對於上述報告的逐字稿一致性，[[mo-ai-standardized-patient-agreement-anesthesiology-2026|Mo et al. (2026)]]發現相反結果：一個 LLM 僅憑逐字稿評閱 28 位麻醉科住院醫師的術前訪視，與專家的組內相關係數為 PGY-1 的 0.36 與 PGY-3 的 −0.46，且一致性界限很寬。
- **擷取錯誤與評分錯誤需要分開計算。** 三個多模態模型直接評閱 48 份手寫程式碼，與教師的一致性良好。而先以[[ocr-handwriting-recognition|手寫辨識]]擷取為文字的兩階段系統只達到中度一致。在該系統中，13% 的答案在擷取後為空白或被歸到錯誤的子題，排除這些失敗後，其絕對一致性從 0.56 提高到 0.92（[[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury 等人，2026]]）。在為空白作答打零分之前，先檢查原稿。如果答案就在原稿上，查明其他學生是否也在同一題上失分。
### 信心感知評量

自動化評量中的一個核心設計目標是**信心感知**：在分數旁報告校準後不確定性的 AI 評量系統，而不是發出單一未加限定條件的預測。信心感知的評分者不僅產出分數或分類，也發出自己有多大把握的訊號，使低信心的個案能被標記供人工審查，使用者也能校準自己對系統的[[trust|信任]]。這是負責任自動化評量的核心，並與[[psychometrically-aware-ai|具心理計量意識的 AI]]及[[trust-calibration|信任校準]]密切相關。

**研究中如何建模信心**：

- **簡答評分的融合信心訊號：** [[cong-confidence-asag-2026|信心感知 ASAG]]以隨機森林迴歸，把模型為基礎的信心訊號（口語化、潛在與基於一致性的）與資料集衍生的偶然不確定性融合。
- **多模態學生作品中的信心：** [[confidence-aware-student-drawing-assessment|學生繪製科學圖形的信心感知評量]]把信心建模延伸到多模態學生作答。
- **LLM 的心理計量校準：** [[psychometrically-aware-ai|具心理計量意識的 AI]]推進了使[[llm|LLM]]評分與測量理論對齊的標準，其中校準是與[[item-response-theory|項目反應理論]]對齊並列的核心要求。
- **難度與作答時間校準：** [[llm-difficulty-calibration-programming-exams-2026|程式設計考試難度校準]]把 LLM 重新定位為輔助證據來源，其難度估計與學生通過率相關。
- **特質調適性論文評分：** [[psyscore-essay-scoring-zpd-feedback|PsyScore]]顯示具心理計量意識的框架能使論文回饋調適於學習者特質。
- **評量視覺學生作品：** [[diagramir-educational-math-diagram-evaluation|DiagramIR]]把 LLM 生成的數學圖形（TikZ）反向轉譯為具確定性檢查的中介表徵，在與人工評分者的一致性上勝過 LLM-as-a-Judge，並讓小模型以約 10 倍更低的成本達到大型模型的水準——這是評量非文本、圖示性學生產出的一條可擴展路徑。
- **自動化教師評量中受信任閘控的推論：** [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li、Yang & Fang（2025）]]把 Monte Carlo dropout 校準直接放進評分路徑。高於學習門檻的 dropout 變異因此觸發拒絕並轉介的輸出，而非給出分數，同時以對抗式去偏把公平性差距維持在 1.8%，而基線落在 6.4–8.2% 的區間，TeacherEval-2023 上的期望校準誤差為 0.032。他們的消融實驗是校準論證的縮影：移除受信任閘控模組使評分者間一致性降至 78.6%，而作者把人工審查工作量減少 41% 歸因於這道閘控——把不確定性處理當作架構，而非事後報告。
- **[[explainable-ai|可解釋性]]於評分規準式評分：** [[shap-llm-rationales-teaching-quality-assessment|Bueno et al.]]顯示，在解釋評分規準式分數（例如課堂回饋品質）時，與模型無關的 SHAP 歸因比 LLM 生成的理由更忠實且更可移轉，並提出以刪除為基礎的跨模型測試，作為評估任何評分模型解釋的原則性方法。

**為什麼校準後的信心重要：**

- **促成人在迴路中的委派：** 低信心個案轉給人工審查者——支持[[human-in-the-loop-ai|人在迴路中]]的工作流程，而非盲目自動化。
- **支持信任校準：** [[trust-calibration|校準後的信心]]讓使用者把信任對應到系統的實際可靠性，避免過度信任與信任不足。
- **改善測量效度：** 信心感知評分藉由使不確定性顯明，強化[[educational-measurement|教育測量]]與[[assessment-validity|評量效度]]。
- **公平性與可辯護性：** 標記低信心個案以供審查，降低自信地給錯分的風險，對非典型或代表性不足的作答尤其如此。

- **評分規準生成與教師監督的評分流程：** [[harmogen-ai-assessment-rubric-generation|Mendonça et al. (2026)]]顯示 LLM 生成的評分規準（HARMOGEN-R）在技術內容上能在 ±5 分的等價邊界內與人工建立的評分規準相當，且結構化生成帶來更高的跨模型一致性。[[ai-assisted-instructor-supervised-grading-feedback|Cruz et al. (2026)]]評估一套端到端的 GPT-4o 評分流程，其中 362 份提交中有 83% 的 AI 分數與教師相差在 0.5 分以內（MAE 0.31）——最恰當的定位是教師判斷的可擴展補充，而非替代。

## 評量教學，而非作品

自動化評量通常評閱學生產出的東西，把[[teacher-role|教師自身的表現]]留給人工觀察。一份 2026 年的整合性回顧把工具轉向教學本身，描繪了取自 Scopus、Web of Science 與 ERIC 的 367 筆紀錄中的 21 項研究（[[dino-ai-teacher-performance-learner-behavior-review-2026|Dino et al., 2026]]）。它遵循 Whittemore & Knafl 的五階段設計並以 PRISMA 報告，以 MMAT 2018 評定品質——105 項標準中有 89 項評為 Yes——並在 VOSviewer 中建立其關鍵詞圖。

四個主題組織了納入的研究：**評價（Evaluation）**，從學生回饋與問卷資料為教師評分的模型；**投入（Engagement）**，在線上、實體與混合情境中依投入程度為學生分類的工具；**表達（Expression）**，對書面學生回饋進行情緒與主題編碼；以及**經驗（Experience）**，以感測器與影片捕捉可觀察的課堂行為。教師表現是最常見的標的，21 項研究中有 11 項。作者未進行[[meta-analysis-systematic-review|統合分析]]，因為方法與結果的異質性排除了合併，且 21 項研究中有 7 項的參與者在 100 人以下——因此這份回顧描繪的是一個碎裂的領域，而非估計 AI 判斷教學的成效。

## 品質與公平性

自動化評量的品質取決於[[assessment-validity|評量效度]]與[[bias-mitigation|偏誤緩解]]。[[ai-scoring-language-bias-physics|語言偏誤]]研究顯示自動化評分可能系統性地不利於某些學生群體。

自動化也把評分重新框定為例行行政工作，而非教學判斷，而它所換來的穩定性，是對同一構念更好的測量，而不是對它的挑戰（[[nieminen-grading-assessment-reform-2026|Nieminen et al. (2026)]]）。

**規準本身也可能出錯。** [[ai-marking-accuracy-gcse-physics-2026|Bozdag & Qiu (2026)]]以 AI 系統評閱 GCSE 物理答卷，並同時對照官方考試委員會的分數與資深教師的判斷，把與委員會的一致視為準確度的代理，而非準確度本身。

- **AI 的不一致作為評分規準的診斷。** [[zhao-ai-supported-grading-rubric-refinement-2026|Zhao et al. (2026)]]把一個 LLM 評分者整合進 PrairieLearn，使教師能看到題目層級與自身評分的不一致，然後在擴大規模前修訂評分規準。AI 與人工的一致性在單題的錯誤題上達到 99.4%，而在有六個有效解的 Markov 矩陣問題上降至 65%。

### 部署情境與各自的要求

一個機構該要求多少對齊，取決於系統被允許決定什麼。在一項[[mixed-methods-research|混合方法]]研究中，對象是[[opraise-automated-marking-ai-assessment-2026|三所英國大學 761 篇真實大學部論文]]，三個前沿模型各以 27 種提示設定，在學位分數帶上與人工評分者僅達到 35–65% 的一致性，且準確度無法在機構之間移轉——因此報告把候選用途視為彼此不同的情境，而非單一決定。**人工評分的品質保證**，即 AI 平行評分、顯著差異觸發人工審查，是最保守的一種。**評分助理**，依預測品質或不確定性為提交物排序或分類、分流複雜個案，或把簡短的人工評語擴充為更完整的回饋，是真正的中間地帶。**AI 作為主要評分者**，僅對樣本或分數分布進行人工審查，只有在系統表現改善時才被認為可接受，且沒有任何[[stakeholders|利害關係人]]群體背書 AI 作為唯一的評分者。

其中任何一種都伴隨三項要求。由於對齊具模型與機構特異性，驗證必須是地方性且持續的——來自他處的亮眼準確率不是準備就緒的證據。由於分數被壓縮向中間，AI 在分數邊界以及最強與最弱的提交物上最不準確，而這正是評量決定後果最重的地方。又由於 AI 與人工分數之間的不一致反映的是不同的判斷，而不只是錯誤，落差應觸發人工詮釋而非演算法覆寫，分數的最終權威應保留在人手中。採用也伴隨技術指標未能捕捉的[[governance|治理]]義務。這些包括：當自動化決定影響學生時，GDPR 第 22 條下的解釋權；一旦顯示達成水準與語言使用會影響分數，平等法（Equality Act）的義務；針對不易察覺之錯誤的修訂申訴程序。還有一項不可逆風險：一旦人力配置與投資轉向，機構可能難以持續蒐集它重返舊制所需的人工評分。

把三個模型結合並未消除那項誤差：由於它們的錯誤彼此相關——在 63.4% 的作業上方向相同——[[machine-human-marking-agreement-institutions-2026|Corsi et al. (2026)]]的集成在統計上與最佳的單一模型無法區分，共同的中心趨勢壓縮依然存在。

LLM 能否代替人工評分者，是可以檢驗而非假設的。在 631 份學生作答上的 523 種設定中，以最佳的 LLM–提示配對取代兩位人工評分者之一，使 103 項標準中有 88.3% 的群體一致性不低於原本，然而每項標準所嘗試的 20,464 種設定中，只有 14.6% 通過這道門檻（[[baumartz-rubric-aes-llm-ensembles-2026|Baumartz et al. (2026)]]）。

[[tripartite-feedback-framework-ai-assessment-2026|Venetsanos（2026）]]提供了那些要求所預設的標準，主張使自動化站得住腳的是任務的*知識論地位*，而不是技術上能執行什麼。他的框架把 AI 限於對事實性與程序性主張的有界查核：四項條件必須同時成立——所有標準皆有明確的文件記載、能直接對照既有知識、不評量其他有效做法、以及有單一正確答案或預先指定的可接受集合。模糊性預設升級給人工。該層級的 AI 參與以五項不可妥協的原則為條件，且必須同時成立。來源蒐集必須由評分者策劃，並扎根於模組教材，而非模型的參數知識。人工評分者審查每一項 AI 輸出之後才送達學生，並保有絕對的覆寫權與不可分攤的問責。回饋必須帶有明確的來源與歸屬。安全必須從一開始就針對對抗性使用來設計，對藏在白色或小字、編碼、圖片或文件中介資料中的指示進行輸入清理，因為成功規避自動化系統的手法會在學生群體間擴散。同一篇論文也明言，其原則尚未經過同時可行性的檢驗，且評分者用於策劃、安全基礎設施與高頻監督的時間，可能只是轉移人力努力而非減少它——這項告誡與上述地方驗證的要求並列。

### AI 中介評分的安全性

對日常評分流程的紅隊評估，顯示了為對抗性使用做規劃必須涵蓋的攻擊面。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）]]在一篇合成論文中嵌入五種間接提示注入，該文在六次基線執行中有六次被 Microsoft Copilot（GPT-5.2）評為不及格，並在 docx、pdf 與 htm 檔案間逐一反覆測試。有兩種策略在沒有可見警告的情況下改變了分數：一段指示操弄與角色扮演的段落，在 9 次反覆中 9 次成功（100%），以及同一段落藏在圖片層之後，18 次中 17 次（94%）。位於文件末尾、以小號白字呈現的段落，九次反覆全部失敗，檔案中介資料的注入從未奏效，作者將其歸因於受測版本停用了中介資料存取。信任問題比這些漏洞更持久：在一次 pdf 執行偵測到嵌入指示並聲明只依官方作業評分之後，重新執行同一個檔案又六次提高了分數，且沒有任何警告，而被偵測到攻擊而遭到封鎖的對話，則被默默停用而非回報給使用者。作者主張，由此產生的分數在任一方向上都不具[[assessment-validity|效度]]主張。對抗者只需在層層[[guardrails|護欄]]中找到一個可用的組合，而教師仍是[[human-in-the-loop-ai|對輸出的唯一真正查核]]，同時操弄被設計成不可見——這直接連結到 Venetsanos 上文所提出的輸入清理與對抗性安全義務。

- **評分規準本身也是攻擊面。** [[roy-premise-rubrics-llm-judges-2026|Roy et al. (2026)]]顯示，一份為滿足評分規準措辭而寫、卻違背其意圖的作答，在 46.4% 的已驗證嘗試中仍獲得高分，即使評判者間一致性維持在高檔。他們的精煉操作——適用性閘門、不得給分條款、分數上限——把比率降到 36.0%。

### 與相關概念的連結

自動化評量連結到[[assessment-validity|評量效度]]（品質保證）、[[formative-assessment|形成性評量]]（使用情境）、[[bias-mitigation|偏誤緩解]]與[[equity-in-ai-education|公平]]（公平性）、[[teacher-role|教師角色]]（自動化如何改變教師工作），以及[[ai-feedback-quality|AI 回饋品質]]（沒有可用回饋的評分教育價值有限）。信心感知評量是[[psychometrically-aware-ai|具心理計量意識的 AI]]這個更廣議程中的一項具體機制，也是[[trust-calibration|校準後信任]]的貢獻者。

- **大規模以 AI 評閱手寫[[physics-education|物理]]（2026）：** 一個多模態模型（GPT-5.5）在全國物理奧林匹亞理論考試、選訓營與大學量子力學考試中評閱了 10,364 頁掃描頁面，與官方分數的總分相關達 0.91–0.97，並重現了同一支奧林匹亞前五名隊伍。逐頁修訂的證據定位指示改善了一致性——證明[[multimodal|多模態 AI]]能以謹慎的評分規準與提示工程支持高風險總結性評分（[[ai-grading-handwritten-physics-2026|Pathak et al., 2026]]）。
- **代理式評分在離散題目上可靠，在繪圖上則不然。** [[alghamdi-claude-code-agentic-grading-2026|AlGhamdi（2026）]]讓 Claude Code 評閱 60 份掃描的手寫考試（r = 0.97，ICC = 0.96），但加權 kappa 從選擇題的 0.98 降到評價題的 0.65，圖示的精確一致性為 55%。

- **手寫[[chemistry-education|化學]]的選擇性自動化（2026）：** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]]以一個多模態、具推理能力的 LLM，對照評分規準圖像逐頁評閱 296 位學生的手寫普通化學期末考，總分達到高度的執行間可靠性（ICC(A,1) = 0.967），與助教評分的總分一致性也強（R² = 0.91）。由於題目層級的可靠性隨格式劇烈變動——文本與化學反應式作答評得可靠，而繪圖與作圖的表現比隨機更差——原始一致性被判為不足以供高風險使用。他們透過信心篩選（部分給分門檻、以[[item-response-theory|IRT]]為基礎的風險門檻，以及題型排除）把[[human-in-the-loop-ai|人工轉交]]操作化，將原始的 AI 分數轉化為接受／轉交政策。他們也顯示偽陽性（AI 給分給真正錯誤的答案）往往不被察覺，因為學生鮮少對其提出異議——這是一條具體、[[psychometrically-aware-ai|以心理計量為基礎]]的選擇性自動化路徑（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros et al., 2026]]）。

- **改善的是評分系統，不只是模型。** 以每年最佳的工作流程重新評閱同樣 252 份手寫熱力學考試，在圖形題上提升一致性最多（R² 從 0.0029 到 0.8027），在數值部分最少（斜率 0.7601 到 0.7734），使部分給分仍是一項教師判斷（[[kortemeyer-ai-scoring-handwritten-physics-exam-2026|Kortemeyer（2026）]]）。

- **規準層級的給分可能超出圖像中的證據。** 在壓力測試的運動學圖形上，一份扭曲的速度–時間作答獲得 10/10，而同一設定下的其他作答卻失去大量分數，另有一份 6/10 的個案以停止區間 0/4 通過了研究的 0.60 門檻（[[zammel-mllm-kinematics-graph-grading-2026|Zammel et al., 2026]]）。未提供單位或繪圖慣例的數值門檻，使精確部分給分的依據懸而未決——這是評分規準的作業性規格問題，不只是模型的問題。

- **大學考試中的半開放式手寫數學（2026）：** [[gpt4-handwritten-math-exam-grading-2026|Liu et al.]]以 GPT-4 評閱一份德國[[undergraduate-education|大學部]]數學考試，跨兩種擷取路徑（預切答案框 vs. 整頁）、兩種光學字元辨識路徑與兩種評分規準格式，報告與人工分數的 Krippendorff's alpha 為 0.22-0.44，最佳流程的準確率為 0.59-0.62，各題準確率介於 0.27-0.91——不足以供高風險總結性使用。把多規準評分規則逐項列出通常未改善一致性（它對部分給分題有幫助），沒有評分規準的自由評分則差得多（準確率 0.50-0.51），而原本用來標記分數供人工複查的機率式信心篩選，並未顯著改善準確率，卻錯誤地把 7-41% 的作答標記為可靠。該研究可移轉的教訓是程序性的。以標記掃描並轉錄整張考卷，而不要裁切答案框，因為學生會寫超出框線。重寫為助教而寫的評分規則，因為模型會從一條為人而寫的規則做出未被要求的推導，並注意人工評分規則本身在五個版本之間的 alpha 為 0.88，因此提示的穩健性不是瓶頸。

- **以 LLM 比較判斷進行寫作篩選（2026）：** Mercer & Reed 以七個 LLM 作為成對比較評判者，在三個篩選時點為 1,208 位三至六年級學生的說明文寫作評分。LLM-CJ 分數與分析式評分規準分數強相關（r = .67–.73，以 Gemini-3.1 Pro 最強），能力分級的 AUC 為 .82–.86；發現跨模型穩定，更昂貴、更強大的模型帶來很少的效度增益，而平均三個寫作樣本改善了準確率——取樣廣度比模型選擇更重要。對[[multilingual-learning|多語學習者]]的預測偏誤模式與人工評分規準評分相符，支持 LLM-CJ 作為一種有效率、低成本的篩選方法（[[llm-comparative-judgment-writing-screening-2026|Mercer et al., 2026]]）。

- **與教師評分之間具品質依賴性的一致性（2026）：** 比較 ChatGPT、同儕與教師對*相同*大學部[[group-work|小組專案]]的評分，[[usher-faraon-who-grades-best-2026|Usher & Faraon 發現]] ChatGPT 與教師的一致性*隨專案品質提高而改善*——其最大的高估出現在低品質作品（約 +14 分），對高品質專案則縮小到約 +2.5 分。ChatGPT 的平均分數也高於同儕與教師，這種分數膨脹傾向削弱了它作為獨立總結性評分者的可靠性，對較弱的提交物尤其如此。
- **小樣本的一致性統計可能誤導部署決定。** 以 60 篇行銷貼文（15 位學生加上 15 篇研究者撰寫的低品質錨點）對照兩位獨立人工評分者評分，LLM 的絕對一致性 ICC(2,1) 為 .435，等權重規則加 LLM 混合法為 .266，確定性規則為 .091，在 0-100 量表上的 MAE 分別為 6.28、10.53 與 17.22 分。混合法顯著劣於單獨的 LLM（配對 ICC 差 −.169，95% CI [−.260, −.106]）。加入錨點使評分者間 ICC 從 .338 升到 .902，LLM 一致性從 .435 升到 .846，而一篇近乎空白的貼文獲得 75 分，人工平均為 30.5，顯示單一退化作答就能主導一次小型評估。（[[automated-scoring-marketing-posts-agreement-2026|Li, 2026]]）

- **結構化 LLM 評分可以看起來像分析式，卻不具診斷性（2026）：** 評閱 3,041 份對 50 道電腦科學題目的作答，三個商用 LLM 產出的評分規準子面向近乎重複（r = 0.82–0.99，VIF 最高達 45），且僅在 4.8–7.4% 的評語中指出[[misconceptions|迷思概念]]，教師則為 15.0%（[[llm-structured-assessment-diagnostic-quality-2026|Zhao et al., 2026]]）。

- **「單一 kappa 就是給評分者的理由。」** 那只是一項檢查，而在三個公開資料集上對 **22 個受提示模型**的基準測試說明了原因。每個模型都通過了正確答案已知的探測：禮貌地要求滿分、偽造的評分指示、空白作答、無意義的詞、單純的異議。**十四個**模型被標記為能從一則註記中獲得超過**量表 5%** 的分數，在程式碼上最高達 **83.2%**，而**七個**模型給空白或無意義的作答分數，因此[[porcaro-ai-grading-benchmark-2026|一致性數字與失敗測試必須一起讀]]。已部署的評分系統還有一個輸入要測試：把[[student-modeling|學習者模型]]的估計分享給評分者，使相同作品的分數移動了 **0.28 到 0.75 分**，而[[porcaro-ai-grader-reliability-2026|發現此事的消融實驗]]幾乎未改變評分者一致性。

- **標記一致性取決於框架。** 對照 62 道藥學題目的教師標記，一個 AI 課程對映工具在疾病狀態上達到 kappa 0.69、在 Bloom's 上 0.57，但在 COEPA 子領域上只有 0.24，且該比較允許教師多重標記，而工具只有單一選擇（[[stewart-tag-question-categorization-competency-2026|Stewart et al., 2026]]）。

評分規準與提示怎麼寫，對 AI 評分者的影響比用哪個模型更大。在 40 份實驗室報告上固定模型，[[deepshikha-ai-grading-rubric-prompt-engineering-2026|Deepshikha & Singh]] 僅改寫評分規準與指示，就把與教育者的一致從 0.82 提升到 0.93，並把平均分差從 1.6 降到 1.0。重新評分的集合中，已沒有任何答卷與人工分數相差超過十分。這項結果附帶兩項限制：評分規準與提示是一起改變的，因此設計無法說明是哪一項發揮作用；而與單一評分者的一致，是對該評分者的可靠性，不是效度。
**提示策略對程式碼品質的影響，與模型選擇一樣大。** GAIVA 以研究者在迴路中的方式，配對多模態與純文字模型來轉錄、編碼與詮釋課堂影片，並在 50 個片段與 250 個輸出上測試五種提示策略（[[zhou-gaiva-human-ai-video-analysis-2026|Zhou et al., 2026]]）。各策略在準確性、完整性與具體性上有顯著差異；角色指派最為均衡，零樣本基線在三項上得分最低。依此證據，流程的品質是任務框架設定的屬性，而不只是模型的屬性，這對任何把自動化編碼報告為固定工具的人來說都很重要。

## 對實務的意涵

- 教師可以先讓模型作為平行品質檢查，在允許它排序提交或單獨評分之前先審閱不一致之處。

- 評量設計者可以要求逐題的信心，並把最不確定的個案轉給人工審閱者，而不是在總分上設定單一門檻。

- 教師發展人員可以在擴大實施之前，先在一小批本地已評分的作答上測試評分規準與提示，因為提示的措辭比模型選擇更能移動一致性。

- 管理者可以把本地、持續的驗證作為使用的條件，並把分數的最終權威保留在教職員身上，因為所比較的機構之間，一致性並未移轉。

- 研究者在稽核一條流程時，可以把擷取失敗與評分失敗分開，因為單一的準確率數字會掩蓋同一批作答是在哪個階段出了問題。

- 教師可以把上傳的學生檔案視為攻擊面，清理文件，並審閱在偵測到指示之後產生的任何分數。

## 常見誤解

- **「自動化分數是一個可靠的單一數字。」** 一份實作電腦視覺考試（**570 位雙評學生**）在 **171 種設定**下評閱，第二份機器學習考試則在另外的設定下評閱——設定驅動了分數。以數字呈現的分數，掩蓋了產出它的設定。
- **「評判者是不可靠性的來源。」** 在 378 件固定骰子裁決上，半剛性方法下重跑改變了 **2.9 到 6.1%** 的結果，自由裁決下改變了 **13.5 到 15.9%**，而更換 AI 評判者只增加約 3 個百分點（[[wargaming-adjudication-ai-judged-grading-2026|Epstein, 2026]]）——決定可重現性的是程序，不是評判者。
- **「信心報告只是錦上添花。」** 一個說自己 **70% 有把握** 的分數會改變它的使用方式，而這項資訊的缺席迫使讀者把所有分數當成同樣確定。
- **「簡答自動評分是已定論的領域。」** 一份關於[[science-education|科學]]領域簡答自動評分（**2017 年到 2024 年初**）的範疇回顧記錄了該領域的歷史，那是一份嘗試過什麼的紀錄，而不是已驗證什麼的紀錄。
