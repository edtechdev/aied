---
title: 智慧個別指導
created: "2026-12-09T03:26:58-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/intelligent-tutoring"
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
connected_resources: [deeptutor, openmaic, learnharness, ai-tutor-pro-teaching-assistant-pro]
connected_faqs: [ai-agents-support-students-instructors, developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, making-simulated-students-behave-like-learners, when-should-an-ai-tutor-help, ai-tutor-memory, ask-ai-for-help-not-answers, future-directions-aied]
type: concept
pedagogy: [scaffolding]
technology: [adaptive-learning, intelligent-tutoring, knowledge-tracing, student-modeling]
assessment: [feedback]
discipline: [stem education]
level: [higher ed, k 12]
confidence: high
connected_concepts: [scaffolding, adaptive-learning, cognitive-diagnosis, llm, student-modeling, knowledge-tracing, feedback, ai-feedback-quality, socratic-method, personalized-learning, self-regulated-learning, generative-ai, ai-education, metacognition, pedagogical-safety, privacy, educational-policy-ai, guardrails, k-12, speech-and-voice-technologies, ocr-handwriting-recognition]
connected_articles: [tararina-its-educational-achievement-systematic-review-2026, rai-calibrating-tutor-initiation-2026, rotter-access-timing-scaffolding-2026, west-spark-support-clarity-asynchronous-2026, owston-ai-tutor-pro-pedagogy-privacy-trust-2026, leite-its-k12-meta-analysis-2025, learnlm-eedi-expanded-rct-2026, cen-sonkar-muse-llm-tutors-multi-solution-2026, ai-proof-learning-cognitive-offloading-2026, tutor-case-bench-challenging-behaviors-2026, visual-access-proactive-ai-tutoring-handwritten-math-2026, rho-disengaged-conversational-behaviors-2026, kestin-ai-tutoring-outperforms-active-learning-rct-2025, ai-standardized-patient-scaffolding-medical-2026, ko-hughes-vsd-student-centered-its-2026, prompt-engineering-personalization-ai-teaching-assistant-2026, deceptive-overgeneralization-adaptive-learning-2026, turano-ai-tutoring-not-a-monolith-2026, real-time-ai-feedback-technical-skills-2026, mishra-control-vs-agency-history-2025, making-ai-tutoring-productive-mastery-math-2026, one-click-away-khanmigo-two-year-school-experiment-2026, yasir-llm-tutoring-agents-2026, instructor-designed-ai-tutors-foreign-language-sdt-2026, measuring-llm-tutors-teach-vs-solve, ai-tutoring-quality-k12-methodologies-2026, zhang-tutormoments-2026, graph-its-adaptive-algorithms-2026, adaptive-scaffolding-cognitive-engagement-its, stanford-evidence-base-ai-k12-2026, hazra-safetutors-pedagogical-safety-2026, kar-mathbuddy-affective-math-tutoring-2025, virtual-tutoring-computer-assisted-learning-takeup-2026, learnlm-improving-gemini-learning, teachlm-post-training-llms-education, pradeesh-outcome-knowledge-tracing-affinity-2026, reddig-maclellan-personalized-feedback-llm-2026, schuetze-knowledge-tracing-forgetting-2026, riedmann-reinforcement-learning-education-review-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, ai-tutoring-micro-rct-gcse-science-2026, misconception-acquisition-dynamics-llms-2026, studentbench-ai-human-tutoring-gre-2026, guardrails-ai-teaching-assistants-programming-2026, liu-course-integrated-ai-tutoring-rct-2026, guided-ai-tutor-impasse-resolution-2026, lyu-data-driven-redesign-tutoring-2026, regulatutor-long-term-personalized-tutoring-2026, alam-goblins-math-platform-2026, llm-tutors-process-synthesis-2026, worden-foundationalassist-knowledge-tracing-dataset-2026, multi-sourced-ai-tutor-non-native-english-2026, wu-hybrid-human-ai-tutoring-architecture-2026, gnadlinger-educator-perspectives-its-design-2026, asher-llm-tutoring-scaffolded-error-correction-2026, muttineni-llm-tutor-cross-session-leakage-2026, li-ai-vs-human-tutor-mathematics-2026, robledo-ai-tutoring-foundational-literacy-2026, hooshyar-neuro-symbolic-ai-education-third-wave-2026, nguyen-deepe-f-vietnamese-agentic-llm-2026, watanabe-dialogue-format-learner-characteristics-2026, li-tutor-engagement-rl-2026, lyu-ai-learning-modes-gemini-2026, garcia-ortiz-adaptive-tutoring-reengagement-2026, zhu-genai-tutoring-message-sequences-unaided-math-2026, castanares-decision-models-short-answer-grading-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AI 個別指導／智慧個別指導** —— 運用 AI 提供個人化、適性且可規模化的教學支持：從會建模學生知識、調適教學並為[[problem-solving|問題解決]]架設鷹架的古典智慧個別指導系統（ITS），到以[[llm|LLM]] 建構的對話式與代理式家教。成效取決於[[pedagogy|教學法]]設計（[[scaffolding|鷹架]]、回饋品質、自主與引導的平衡），而非模型本身——見[[measuring-llm-tutors-teach-vs-solve|Yao 等人（2026）]]與[[socratic-method|蘇格拉底式教學法]]。

## 值得思考的問題

- 有人說，AI 家教的成效取決於教學法設計——鷹架、回饋品質、自主與引導的平衡——而非底層模型。如果只能選一項，你認為哪一個設計選擇最能決定學生是否真的學到東西？
- 古典 ITS 因精確與透明而受讚許，卻因缺乏彈性而受批評；LLM 家教則有彈性，但可能產生幻覺或繞過學習。你認為適當的平衡在哪裡，為什麼？
- 大規模現場證據發現，學生試過 AI 家教，卻很少以有生產力的方式使用——只在少數犯錯的練習回合中求助，而且往往只拿到光禿禿的答案。為什麼學生明明能取得強大的家教，卻不以有助於學習的方式使用它？
- 會建模學習者並調適教學的傳統 ITS，與開放式的對話家教形成對比。當一個家教能進行自然對話，卻不確切知道自己為何做出某個決定時，得到了什麼、又失去了什麼？
- 一項研究發現，AI 造成了「有生產力的減速」——每題花更多時間——但只有在嵌入讓錯誤產生後果的精熟流程時，學習才真正改善。這對於「如何安排努力，使它有所回報」有何啟示？
- 如果提示設計可能在不經意間讓學生繞過學習，那麼一個設計良好、既能支持學生掙扎又不洩漏答案的提示系統，會是什麼樣子？

## 引言

AI 個別指導涵蓋運用人工智慧——尤其是[[llm|大型語言模型]]與結構化的智慧個別指導系統——為[[learners|學習者]]提供個人化、適性且可規模化的教學支持。AI 家教有許多形式：進行蘇格拉底式對話的對話型家教、引導問題解決的鷹架式回饋系統、會個人化內容排序的[[adaptive-learning|適性學習平台]]，以及維持長期[[student-modeling|學習者模型]]的代理式家教。AI 個別指導的成效關鍵取決於教學法設計的選擇——鷹架、[[ai-feedback-quality|回饋品質]]，以及[[agency|自主]]與引導之間的平衡——而非僅取決於底層模型。

就歷史而言，**[[mishra-control-vs-agency-history-2025|Mishra 等人]]**把 ITS 定位在 AIED 的系譜之中：從 1960–70 年代的專家系統，到 Anderson 的 ACT/ACT-R 認知家教，其結構化控制與 Papert 的[[constructivist|建構主義]]形成對比。

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi 與 van der Merwe（2026）]]指出，個別指導的角色是由任務設計、而非由系統決定的：同一個語言模型、以完全相同的方式設定，在問題導向的九年級（Grade 9）數學任務中能維持長篇對話，在結構化的程序性任務中卻退化為交易式的答案。

## ITS 在學習者建模家族中的位置

智慧個別指導是[[student-modeling|學習者建模與適性教學]]家族中典型的*應用端*成員。它的經典架構——領域模型、[[student-modeling|學生模型]]與教學模型——正是該家族所描述的「先建模學習者，再調適教學」流程。ITS 會取用[[knowledge-tracing|知識追蹤]]與[[cognitive-diagnosis|認知診斷]]所產生的學習者表徵，據以選擇題目並架設引導，這也是個別指導與這些建模方法如此緊密扣連的原因。在這個家族中，ITS 與[[adaptive-learning|適性學習]]（即時調適機制）及[[personalized-learning|個人化學習]]（更宏觀的目標）並列，作為把學習者模型轉化為教學的[[edtech-platform|平台]]。

這套經典藍圖裡沒有教育者的位置。在 21 項課堂部署的 ITS 研究與 435 條擷取陳述中，有 160 條涉及教育者，但其中 66 條談的是學習分析與監控、23 條是內容編寫與設定、18 條是[[educational-development|專業發展]]，只有 5 條是教學支持（[[gnadlinger-educator-perspectives-its-design-2026|Gnadlinger 與 Kriglstein，2026]]）。儀表板告訴教師學生做了什麼；那份文獻中幾乎沒有任何內容告訴他們如何用這套系統教學——而這正是作者所提出的「教育者介面」要補上的缺口。

## ITS 與 LLM 家教的對比

[[llm|LLM]] 的出現，在個別指導領域中製造了一股有生產力的張力。傳統的智慧個別指導系統（ITS）提供精確與透明——你確切知道系統為何做出某個決定——但缺乏彈性。LLM 家教提供自然對話與廣博知識，卻可能產生幻覺、過度架設鷹架，或完全繞過學習。現代[[research-methods-aied|研究]]愈來愈常探索**混合式取徑**，把結構化的 ITS 元件與 LLM 的彈性結合起來。[[reddig-maclellan-personalized-feedback-llm-2026|Reddig、Arora 與 MacLellan（2025）]]在 Apprentice Tutor College Algebra ITS 中具體展示了這一點。在提示中提供 GPT-4 該家教的介面結構與貝氏[[knowledge-tracing|知識追蹤]]的技能估計，使因式分解的邏輯錯誤診斷率從 40% 提升到 81%（整體錯誤辨識率達到 87.8%），並產生約 66% 針對錯誤的提示。這是直接證據，說明把 LLM 嵌入 ITS 的結構化框架能為生成提供依據、抑制幻覺診斷，並產生情境感知的矯正性回饋，儘管仍有大約三分之一的提示過於籠統、錯誤，或洩漏了答案。

混合不是單一架構。[[hooshyar-neuro-symbolic-ai-education-third-wave-2026|Hooshyar 等人]]於 2026 年發表的立場論文區分了寬鬆、緊密與混合式整合，並為有意義的神經符號設計設下三項檢驗：教育知識必須是機器可執行的；它必須以可辨識的方式影響學習或推論；它的貢獻必須可檢視、可修訂。依此標準，把一份評分規準或課程文件放進提示並不算整合；一條約束學習者模型的先備條件規則，或一項檢查生成提示的明確教學法限制，才算整合。這個區分讓設計者得以說明：一個混合式家教的哪一部分在做教育工作，哪一部分只是流暢的介面。

護欄通常校準在錯誤的單位上。[[muttineni-llm-tutor-cross-session-leakage-2026|Muttineni 等人（2026）]]顯示，逐輪與逐次會談的檢查都會把一份完整解法放行到重新編號的練習變體上，因為指定題目的數值一個都沒出現在裡面；改為比對回覆中打出的解法結構、且以每位學習者跨會談進行，使這類洩漏分別降低 86% 與 82%，而誠實完成的比率維持在 98%。

把教學法訓練進模型，與用提示把教學法提示給模型，是兩條不同的路徑：LearnLM 把教學法資料混入 Gemini 的[[llm-training-and-fine-tuning|後訓練]]，在教育專家的偏好評價上勝過 GPT-4o（+31%）、Claude 3.5 Sonnet（+11%）與基礎版 Gemini 1.5 Pro（+13%），而且因為是共同訓練而非事後微調，這些增益在未來基礎模型釋出後依然存在（[[learnlm-improving-gemini-learning|LearnLM 團隊（2025）]]）。

TeachLM 主張，稀缺的要素是真實的學習者—家教互動：以 100,000 小時的一對一教學資料微調後，學生說話時間約增加為兩倍、對話輪次增加 50%，而先前一個以提示工程打造的家教始終無法拉近與人類家教的差距（[[teachlm-post-training-llms-education|Perczel、Chow 與 Demszky（2025）]]）。
- **提供參考策略能拉抬弱家教，卻拉不動強家教。** 把個案文獻中記載的策略提供給模型，使 11 個模型中有 10 個的即時回應成功率平均提高 9.9 個百分點——Llama 4 Maverick 從 41.0% 升到 64.8%——而最強的模型維持在 71.3% 不變（[[tutor-case-bench-challenging-behaviors-2026|Park 等人（2026）]]）。
- **能取得家教，並不等於能從家教中學習。** 把 153 位證明課程的學生隨機分派到較早取得聊天機器人與回饋介面的組別，作業成績提高 2.56 分，而未獲支持的考試成績不變，且每 100 則聊天機器人訊息對應低 3.02 分（[[ai-proof-learning-cognitive-offloading-2026|Chen 等人（2026）]]）。
- **存在有效替代解法時，回應能力不足就無所遁形。** 在 150 道有多個正解程式題上模擬對話，四個開放權重家教有 22.2% 到 32.1% 的時間以暴力法開場，只有 13.0% 到 19.4% 的時間採用最佳解法（[[cen-sonkar-muse-llm-tutors-multi-solution-2026|Cen 與 Sonkar（2026）]]）。

智慧個別指導系統是[[ai-education|教育中的 AI]] 最古老、也研究最透徹的領域之一。不同於通用型 LLM 家教，ITS 傳統上採用結構化取徑：領域模型（教什麼）、[[student-modeling|學生模型]]（學習者知道什麼）與教學模型（怎麼教）。這些元件使細緻的學習進度追蹤、迷思概念診斷與適性排序成為可能。

### 關鍵 ITS 研究

- **個別指導平台的微隨機試驗：** [[ai-tutoring-micro-rct-gcse-science-2026|Harrison 等人（2026）]]在 GCSE 的[[biology-education|生物]]、[[chemistry-education|化學]]與[[physics-education|物理]]科，對 Medly 進行為期四週、多校區的個別隨機評估計畫，929 位學生中有 644 位完成後測。相對於照常運作的[[self-directed-learning|自我導向]]複習，分派至該平台產生 Hedges' g = 0.33（95% CI 0.18 至 0.48），三個科目皆為正向估計，且沒有證據顯示弱勢身分造成差異化影響（Pupil Premium 組 g = 0.28，非 Pupil Premium 組 g = 0.35）。
- **美國 K-12 的一項統合分析把平均效果定在 g = 0.271。** 在 18 項實驗中，效果由範例解題與學生主動要求的提示所承載，自動觸發的提示則否，而實施超過六個月的方案效果衰減為不顯著的 g = 0.110（[[leite-its-k12-meta-analysis-2025|Leite 等人，2025]]）。
- **比較界線畫在哪裡，決定了標題數字。** 2015–2026 年的 89 項研究中，有 80% 報告正向優勢，但若把 15 項以「同一套軟體關閉某個模組」為對照的研究計入主動比較，這個比例便從 85% 降到 39%（[[tararina-its-educational-achievement-systematic-review-2026|Tararina 等人（2026）]]）。
- **犯錯之後，該為練習架設鷹架，而不是解釋錯誤。** 一項有 400 位成人參與的預註冊實驗發現，蘇格拉底式的練習—回饋循環比個人化錯誤解釋多出 0.24 SD，而把解釋個人化，相較於一般化解釋並沒有增加任何效果（[[asher-llm-tutoring-scaffolded-error-correction-2026|Asher 等人（2026）]]）。
- **[[lak2026-hint-button-unproductive-use|提示按鈕研究]]** 顯示，傳統 ITS 的提示設計可能在不經意間促成繞道策略，因而需要更細緻的[[scaffolding|鷹架]]取徑。
- **[[deeptutor]]** 提供完全[[open-source|開源]]的代理式個別指導框架，具備有引用依據的個別指導與難度校準的[[automated-question-generation|題目生成]]。
- **[[huang-interpretable-knowledge-tracing-2026|可解釋知識追蹤]]** 透過從 LLM 的 logits 產生可解釋的認知量，處理不透明性的問題。
- **限制性條件是投入與結構，而非能力（大規模現場證據）。** [[one-click-away-khanmigo-two-year-school-experiment-2026|Khanmigo（Oreopoulos 與 Low，2026）]]——一項在 18 所國中進行的兩年期叢集[[rct]]——發現 96% 的學生試過該 AI 家教，但中位數學生使用它的犯錯回合僅約 17%（且多為光禿禿的答案或點擊提示），因此增益（約 0.06–0.08 SD）等同於沒有 AI 的練習。[[making-ai-tutoring-productive-mastery-math-2026|NUMI（Oreopoulos 等人，2026）]]發現 AI 造成了「有生產力的減速」——每題花更多時間、犯錯後的恢復也改善——但延宕的學習唯有在讓錯誤產生後果的精熟流程中，才會穩定上升。教訓是：AI 個別指導的價值取決於**讓學生以有生產力的方式使用它**，並把流程安排得讓努力有所回報，而不是取決於模型的原始能力。（[[virtual-tutoring-computer-assisted-learning-takeup-2026|Oreopoulos 等人，2026]]）
- **教學框架能幫助弱的骨幹模型，卻可能傷害強的骨幹模型。** [[regulatutor-long-term-personalized-tutoring-2026|RegulaTutor（Li 等人，2026）]]把模型包裝在以證據連結、以[[self-regulated-learning|自我調節學習]]為基礎的階段之中，在四個本地檢查點上把歷史證據的準確率平均提高 25.7 個百分點。教學品質的評判分數幾乎沒有變動（+0.016），而證據上的增益在最強的骨幹模型上反轉（GPT-5.6-sol −4.87 個百分點）。

- **為 OBE 家教設計的成果導向知識追蹤。** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]以一個遞迴模型追蹤學生對「成果導向教育」課程成果的精熟度，該模型以經[[curriculum-design|課程]]驗證、介於課程與學程成果之間的 OBE「親和對應」取代學習到的概念關係，並加入記憶增強神經網路來處理跨成果影響。它在真實[[engineering-education|工程]]學程資料上達到 89.81% 的 AUC，勝過 DKT、DKVMN、EKT 與 SimpleKT 等基準——這是一種與學程自身成果對齊的精熟訊號，可驅動成果導向個別指導中的適性選題。
- **精熟模型要在未來會談上驗證，而不是只看回溯配適。** ITS 用來選題的精熟估計，可能無法跨時間類推。[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]發現，BKT、帶遺忘的 BKT 與 AFM 只有在對一個連續再學習資料集的所有會談做回溯配適時，才重現得了學習趨勢。但在**以時間為基礎的交叉驗證**下（以某一次會談訓練、預測下一次，也就是真實的個別指導情境），它們會高估表現 47–58%、無法捕捉[[retrieval-spacing-interleaving|間隔效應]]，還可能把練習條件的順序排錯。依賴這類追蹤器的家教，應以逐期向前（walk-forward）的方式接受評估，並考慮保留間隔與跨會談遺忘，而不是假設精熟會持續存在。
- **在非結構化、手寫解法的題目上診斷錯誤。** [[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin 等人，2026）]]把 ITS 式的回饋延伸到工程經濟課程的計算公式題（Calculated Formula Questions），這個領域的紙筆解法缺乏先前 AI 個別指導工作所依賴的結構化數位資料。它不用通用型 LLM，而是為每道題配置專屬的[[machine-learning|XGBoost]]「解法診斷骨幹」，以精選、經隨機遮蔽增強的已評分作答訓練，僅從學生提交的數字預測教師[[rubrics|評分規準]]的錯誤標籤（精確率 0.81、召回率 0.79）。這個骨幹搭配一套對話式互動，僅在診斷信心低於 0.8 門檻時反覆索取中間答案。這是一個更普遍原則的具體案例：以知識為依據的分類器，即使沒有完整的書面解法，也能處理解法診斷。
- **以背景評估者進行逐輪適性個別指導。** MeduAI-SP 的[[pedagogical-agent|家教代理]]（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人，2026]]）體現了這個模式：一個獨立的評估者拿 30 項與 OLDCARTS 連結的病史檢核表加上溝通標準，逐一比對學生的每句話，只在有需要時觸發提示（4,815 則訊息中的 24.1%）。語料分析揭露了這類支持最需要的地方——學生的談話有 62.2% 是現病史，卻只有 4.3% 是同理／支持性溝通、2.6% 是身體[[summative-assessment|檢查]]。這暗示 ITS 式的[[medical-education|臨床]]家教應鎖定未被充分利用的會談成分與會談後段的推理階段，而不只是症狀蒐集；同時也說明模擬病人的逼真度已足以支持成果研究（僅約 0.68% 的病人話語出現明顯的逼真度問題）。
- **以班級自身教學法打造、並勝過該班級的 AI 家教：一場對照[[active-learning|主動學習]]的 RCT。** 在哈佛最大的普通物理課程中（194 位符合資格的學生）進行交叉設計的[[rct]]，一個依課堂教學所用的七項研究導向實作打造的家教，後測中位數為 4.5，而該課程的課堂主動學習為 3.5（基線中位數 2.75）。以線性迴歸估計的效果量為 0.63，作答時間中位數為 49 分鐘，課堂上則為 60 分鐘，且自陳投入（4.1 對 3.6）與[[motivation|動機]]（3.4 對 3.1）都更高（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 等人，2025]]）。作者把優勢歸因於課堂無法維持的兩項實作——隨需的個人化回饋與自訂步調——並提醒這個家教應該增補、而非取代課堂教學。
- **教師中介使實施保真度大約加倍（全學區現場證據）：** [[alam-goblins-math-platform-2026|Goblins（Alam 等人，2026）]]——一個由教師中介的[[multimodal|多模態 AI]] 數學平台，在亞利桑那州一個大型學區推廣到所有六至八年級（grades 6–8）的數學教師——在每週 2 題這個不算高的投入門檻下，觸及 6,065 位學生中的約 51%，而先前評估計畫中的門檻是 5%（Khan Academy）與 12%（IXL）。
- **而在其中，劑量又驅動了效果（同一項研究）：** 一項加權傾向分數設計把使用情形與學區內 MAP 成長 0.11 SD 連結起來（在全國條件成長指數上為 0.24 SD），並呈現乾淨的劑量梯度——每週 10–19 題時為 0.18 SD，20 題以上為 0.31 SD，每週 3 題以上的所有劑量皆顯著（p < 0.01）。探索性次組分析顯示，IEP 學生（+0.122 SD）、[[multilingual-learning|英語學習者]]（+0.191 SD）與西班牙裔學生（+0.084 SD）的關聯較大。該設計是準實驗性的——作者自己指名的弱點是自我選擇進入使用——但保真度與劑量反應直接具體化了「限制性條件」這項教訓。

- **與專家真人教學在統計上等效。** 在來自 2,383 位成人的 2,469 次會談中，彙整後的 AI 個別指導在 GRE [[learning-gains|學習增益]]上與真人一對一專家教學相當（p=.015，對照 ±0.25 SD 的界線；調整後差異為 -0.58 個百分點），且兩者都比影片對照組高出約六分。十二個家教中有六個通過個別等效檢定，其中 Gemma 4 31B 以每百分點低 918 倍的成本達到與人類相同的增益（[[studentbench-ai-human-tutoring-gre-2026|Northcutt 等人（2026）]]）。

- **等效的增益可能掩蓋較稀薄的交流。** 一項針對 24 位中學生的學生內比較發現，AI 家教在 434 個數學產出中答對 405 個（93.32%），但在 307 次對學生作品的判斷中只答對 272 次（88.60%），其中 13 次是徹底的錯誤（[[li-ai-vs-human-tutor-mathematics-2026|Li 與 Johnson，2026]]）。會談進行到 19 個對話輪次，專家真人則為 47 個，學生使用了 108 個字，對比 294 個字。

- **LLM 家教的提示式微型個人化（2026）：** [[prompt-engineering-personalization-ai-teaching-assistant-2026|Basu、Kakar 與 Goel（2026）]]完全透過提示工程，在個別問題的層次上個人化 Jill Watson 這套[[llm|LLM]]／[[rag|RAG]][[teacher-role|教學]]助理——以六個學習者向度（[[metacognition|後設認知]][[self-assessment|自我評估]]、抽象程度、冗長程度、感知、處理、理解）來調節回應，並以[[bloom-taxonomy|布魯姆分類]]分類器判定每個提問的認知需求，在不重新訓練模型的情況下產生 96 種學習者樣貌。對 2,910 則回應的 NLP 分析與一項人類研究發現，回應的抽象程度、冗長程度、複雜度與處理風格有可測量、可感知的差異，且與預期效果一致。它展示了以回應形式（而非內容）的調適，作為在已部署家教中達成[[adaptive-learning|適性行為]]的可規模化、模組化路徑。

- **在課堂規模下有近遷移，卻沒有標準化測驗的增益。** [[learnlm-eedi-expanded-rct-2026|LearnLM 團隊、Google 與 Eedi（2026）]]把英國 10 所公立學校的 1,179 位學生隨機分派到四個組別，為期 10 週。在支持之後，56.5-56.9% 的學生正確回答第二道診斷題，標準補救教學下則為 43.4%；Star Maths 的效果為 -0.01 到 +0.02 SD。教師未經修改即核准了 94,385 份草稿中的 94.7%，而有 6 個錯誤在 114,935 份草稿中被攔下，未送達學生。

### 關鍵 ITS 概念

- **[[knowledge-tracing|知識追蹤]]** —— 隨時間建模學生知道什麼（貝氏、深度學習、以 IRT 為基礎）
- **[[cognitive-diagnosis|認知診斷]]** —— 細緻評估學習者持有哪些知識成分與[[misconceptions|迷思概念]]；這是[[knowledge-tracing|知識追蹤]]在評量端的對應物，供家教的教學決策使用
- **[[student-modeling|學習者建模]]** —— 更廣的學習者表徵，包含情意、投入與迷思概念
- **[[adaptive-learning|適性學習]]** —— 依學習者狀態個人化內容排序的系統
- **[[scaffolding|鷹架]]** —— 提供剛好足夠的支持，使學習者能前進，又不洩漏答案
- **[[desirable-difficulties|有生產力的掙扎]]** —— 讓學生與困難搏鬥，而不是過度協助
- **[[feedback|回饋迴路]]** —— 診斷、引導並驗證的 ITS 回饋循環

### 歷史脈絡

ITS 領域產出了若干里程碑系統（Cognitive Tutors、Andes、AutoTutor），並持續演進。[[zerkouk-comprehensive-review-its-2025|Zerkouk 等人的 ITS 綜合回顧]]整理了這段演進。結構化 ITS 與開放式 LLM 個別指導之間的張力，則在[[correct-answer-trap-ai-tutor|正確答案陷阱]]研究與[[rethinking-scaffolding-llm-tutors|重新思考 LLM 家教的鷹架]]中探討。

### 運用 LLM 進行 AI 個別指導：實務指引

對於部署 AI 家教的教師與打造 AI 家教的開發者，這些發現可以轉化為具體實務：

**以「會不會教」而非「會不會解」來評估家教。** 在解題排行榜上稱霸的模型，未必是好家教——解題能力與支持學習的行為只有部分相關（r ≈ 0.42），而且若干模型改以教學法評分後排名就會變動。分別報告並嚴格檢視**解題分數與教學法分數**，並優先選擇在引導性提問、校準過的提示與不洩漏答案的鷹架上得分高的家教，而非那些快速給出答案的家教。([[measuring-llm-tutors-teach-vs-solve|Yao 等人（2026）]])([[ai-tutoring-quality-k12-methodologies-2026|Udeshi 等人，2026]])

- **教學品質是下限，不是學習的證明。** 一項對 88 項 LLM 個別指導研究的結構化稽核，把這個領域編碼為五階段迴路——學習者狀態推論、教學行動、家教訓練、評估、[[simulating-students|學生模擬]]——發現教學法評估相當普遍（77/88），但只有 10 項研究測量了人類學習增益，只有一項測量了遷移或延宕保留（[[llm-tutors-process-synthesis-2026|Adak 等人（2026）]]）。

- **家教被測得的教學法，取決於它被訓練與測試時所面對的學生。** TutorRL-7B 原本被訓練成面對一個配合的助理 LLM 學生時保留答案，結果它與該學生的對話中有 8.2% 洩漏了解答，而面對一個能結束對話的使用者模型時，這個比例達到 53.2%；這些對話中有 22.4% 提早結束（[[li-tutor-engagement-rl-2026|Li 等人，2026]]）。改用逐輪的投入度獎勵——可直接從學生模擬器發出結束對話 token 的機率中免費讀取——再加上一項經評判的學習獎勵來訓練後，面對同一個會脫離的學生，洩漏率降到 1.1%、退出率降到 4.6%，經評判的學習也從 0.080 提升到 0.142。這項評估教訓適用於該系統之外：用一個從不離開的學生測得的洩漏率，只是最理想的情況。

- **一項大型多學科隨機試驗發現，基礎紮實的家教也會造成負向效果。** [[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]把美國一所公立大學 12 個學院中 11 個學院的 2,379 位[[undergraduate-education|大學生]]與 30 位教師，隨機分派到 13 個區塊，取得一個以 GPT-4o 為基礎、可對各教師自身課程教材做檢索的家教，它嵌入 LMS，並附上投影片與講課影片時間戳的引用。在完全配對的樣本中——同一門課的班級——取得使用權使期末成績降低 4.12 分（0.37 SD），GPA 量表的等第成績降低 0.13 SD，而全樣本則沒有顯著的成就效果；兩個樣本的投入都下降（記錄到的參與次數 −0.90 SD，活躍天數 −0.51 到 −0.61 SD）。只有約 15% 的處理組學生使用了這項工具，使用者平均約四次會談，然而班級層次的行為差異很大，且 3,460 筆被分類的請求中有 73.8% 是直接要答案，而非針對學生自身嘗試的練習或回饋。作者把它讀成一種技術與教學之間的整合落差：沒有任何處理組教師報告把這項工具整合進作業，多數教師讓它停留在預設的直接講述模式，因此課程依據與便利的取用並未帶來有生產力的使用。

**為教學結構而設計，而非為使用頻率而設計。** AI 個別指導的教育回報，取決於工具*如何*被使用與設計，而不是被使用的頻率。針對課程目標、學習者能力與精選知識庫而設計的教師自製家教，表現優於無結構的通用型[[conversational-ai|聊天機器人]]使用 ([[instructor-designed-ai-tutors-foreign-language-sdt-2026|Lee 等人，2026]])。一項預註冊的隨機田野實驗，把這個主張拿去對照現實中的替代方案，而不是對照一個沒有 AI 的基線：一門線上 MBA 公司理財模組的 86 位學生，被分派到一個以該模組自身講課、讀物與題組為依據的家教，或是一個保留標準資源、同時可自由使用消費級 AI 的對照組。受教導的學生在 55 分中多得了 6.63 分（95% CI [+1.95, +11.31]，p = .007），而達到關聯性品質或以上的簡答比例從 8% 升到 49%，對照組則從 8% 升到 27%。交付媒介是沒有差異的面向——語音幾乎讓互動密度加倍，交付成本卻高出 2.8 倍，但每週精熟度只差 −0.01 分（滿分 11 分，p = .98）——這使交付形式成為採用與投入的槓桿，而不是學習技術。對照組也沒有縮小差距：九位自陳使用外部 AI 的學生，增益並未多於八位自陳未使用者的增益（+10.3 對 +12.8，滿分 55，p = .45）。

- **學習模式可以提高工具內表現，卻降低學習。** 在兩項以 54 位商業分析碩士生為對象的課堂研究中，Gemini 的 Guided Learning 模式使學習單分數高於教師主導的教學，但 Guided Learning 組在即時後測（67% 對 81%）與新情境題目（61% 對 82%）上的得分更低；46 位學生中仍有 30 位偏好教師（[[lyu-ai-learning-modes-gemini-2026|Lyu 等人（2026）]]）。作者把這個落差歸因於引導式提問雖建立了使用工具的流暢度，卻在無輔助的理解上留下缺口。

- **自架是部署上的限制，不只是隱私偏好。** 一個越南的家教框架之所以自架模型，是因為學生紀錄不能出境，而且通用模型並未以國家課程為依據（[[nguyen-deepe-f-vietnamese-agentic-llm-2026|Nguyen 等人，2026]]）。它的 LastSet 解碼器每輪只選取一小組快取的脈絡項目，在 256k token 下報告解碼速度最高快 3.1 倍，在報告的基準上與稠密模型的準確率相差約兩個百分點以內。這項評估是技術性的；並未測量任何學生學習成果。

**用迭代的即時評估持續改進。** 由於 LLM 不透明，應把評估當成改進的引擎：為一小組品質與[[student-engagement|投入指標]]裝設量測，對模型、[[prompt-engineering|提示]]、個人化與代理進行即時實驗，讓資料驅動改變——這正是 Khan Academy 對其[[k-12]]家教（Khanmigo）所採用的紀律。([[ai-tutoring-quality-k12-methodologies-2026|Udeshi 等人，2026]])

**支持學習者的自主、能力與關聯感。** AI 家教在感覺像一個安全、有結構的練習空間、而非答案販賣機時，效果最好。提供即時、不帶評判的[[feedback|回饋]]；把家教範圍限縮在學習者程度內，使能力感得以達成；並透過讓家教成為其他教學的補充（而非替代）來保衛學習者能動性。([[instructor-designed-ai-tutors-foreign-language-sdt-2026|Lee 等人，2026]])

**防範答案洩漏。** LLM 個別指導的核心失敗模式就是直接把答案送出去，這會膨脹立即表現，卻侵蝕持久的學習。使用蘇格拉底式提示、校準過的提示與不洩漏答案的鷹架——並在無輔助的[[transfer-of-learning|遷移]]任務上測量成果，而不只是在工具內的表現。([[measuring-llm-tutors-teach-vs-solve|Yao 等人（2026）]])([[socratic-method|蘇格拉底式教學法]])

**護欄唯有位於模型之外才站得住。** 一個物理科的部署用一個便宜的模型前分類器落實它的提示階梯，在昂貴的模型執行之前就擋掉離題訊息。它直接拒絕關於已收回作業或考試的提問，在三次拒絕後暫停家教直到當天結束，並依課程行事曆（而非學生所說的任何話）計算考試日期、在考試日鎖定解題功能（[[benslama-depthstem-misconception-anchored-physics-2026|Benslama，2026]]）。它的依據是講課清單、[[misconceptions|迷思概念]]目錄，以及學生可帶進考場的印刷公式表，因此「在考場裡可以查什麼」與「家教可以引用什麼」是同一份文件，而伺服器上不儲存任何逐字稿。
- **只有編號的引用會擊敗檢索。** 在一門 400 人資料科學課程的雙語 RAG 家教中，引用「P2 Q10」的貼文檢索效果很差，直到一個擷取階段把它們改寫成獨立的問題，之後 97.46% 的程式引用都能解析（[[multi-sourced-ai-tutor-non-native-english-2026|Shen 等人（2026）]]）。

- **讓學生把一條線畫完。** 試著在共享白板上寫一個分數。畫完橫線後暫停一下。如果家教對缺少的分母提出異議，就給學生一個在檢查作業時發出訊號的方式。等分數寫完整後，再測一次 [[ocr-handwriting-recognition|手寫辨識]]。

- **視覺通道把個別指導轉向檢查作品，也把主動性轉向修復。** 以手機相機對準學習單後，正確性回饋從家教訊息的 40% 升到 63-69%，錯誤辨識從 20-22% 升到 41%；而一個在 5,047 次紙本作業分析之後、有 96% 的情況選擇等待的主動型家教，被評為支持（7 分中 5.53）而非打擾（2.45）（[[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar 等人（2026）]]）。

**把診斷與回饋分開。** LLM 家教能可靠地確認正確步驟，卻過度否決有效但次優的推理，也過度認可錯誤的解法——而準確的診斷並不必然產生可據以行動的回饋。([[yasir-llm-tutoring-agents-2026|Yasir 等人，2026]])這種耦合也會反向作用：[[reddig-maclellan-personalized-feedback-llm-2026|Reddig 等人（2025）]]發現，GPT-4 即使在誤診錯誤之後（例如複述概念或預期的答案格式），仍有約 74% 的時間能給出相關、籠統但正確的回饋；然而幾乎所有事實上錯誤的回饋都跟在錯誤診斷之後——因此錯誤辨識仍是可據以行動的個別指導的關鍵。混合式架構效果最好：讓以知識為依據的分類器處理解法診斷，而 LLM 專注於開放式鷹架與對話。
- **公平性稽核正成為家教評估的一部分。** EduFair-Bench 固定模擬學生不變、只改變人口特徵屬性，顯示個別指導品質在不同學習者之間並不齊一，而獎勵微調的教學法也不會自動消除這些差異（[[edufair-bench-pedagogical-fairness-llm-tutors-2026|Zhao 等人，2026]]）。

- **更多鷹架與更多脈絡並不自動更好。** 一項有 132 位程式設計入門學生的 2×2 隨機試驗，比較四個僅在系統提示與提供脈絡上不同的 GPT-4o 教學助理。蘇格拉底式且具完整題目脈絡的助理——最貼近教學直覺的配置——在支持任務完成上被評為顯著低於其他三者（平均秩 48.63，μ = 3.53；χ²(3) = 12.14，p = .007）。蘇格拉底式條件送出更多提問（無脈絡時每題 μ = 11.1），而無脈絡的學生寫出更長的訊息、自己完成了脈絡化的工作；同時，任務後完整理解說明的比例最低（48%）與外部 LLM 使用比例最高（23%），也都落在蘇格拉底式＋完整脈絡的條件中（[[guardrails-ai-teaching-assistants-programming-2026|Eastwood 等人，2026]]）。

### AI 個別指導作為關係強度的光譜

[[turano-ai-tutoring-not-a-monolith-2026|史丹佛 SCALE／NSSA 簡報（Turano 等人，2026）]]提供一個統整視角，把 AI 個別指導重新框定為**不是單一物件，而是一道光譜**，並以*關係強度*——學生與家教之間人類連結的深度與一致性——來界定它。該簡報把各種模式排列起來：從完全由人主導的個別指導（實體或遠距），經過**人主導、AI 支持**（AI 在幕後協助家教）與**AI 主導、人支持**（由人監督並介入），到**純 AI 個別指導**（沒有直接的人類監督）。核心發現是：當直接的人際關係減少，證據基礎就變得更薄，而關於學生安全、發展影響與長期成效的未解問題則不斷累積。

- **AI 是增補、而非取代高影響力個別指導。** 該簡報的核心訊息是：AI 最好用來*提升家教效能與教育者量能*，且必須落在高影響力個別指導之內（固定於上課日的會談、小組比例不超過 1:4、訓練良好且固定的人類家教、資料驅動的教學、經審核的教材、穩固的學生—家教關係）——而不是取代那個驅動[[learning-gains|學習增益]]的人類主導關係。這與更廣泛的發現一致：經教學法設計的 AI 家教優於通用型聊天機器人（[[stanford-evidence-base-ai-k12-2026|史丹佛證據基礎]]、[[genai-higher-education-systematic-review-2026|傘狀回顧]]）。
- **限制性條件是劑量，而非模型能力。** [[turano-ai-tutoring-not-a-monolith-2026|該簡報]]指出，AI 主導的個別指導唯有在學校日程中被排定、被監督、被保護時，才繼承了劑量的證據基礎（每週約 90 分鐘）；在一項涵蓋 181,000 位學生、使用補充數學平台的研究中，只有 5% 達到建議分鐘數，41% 從未登入，而教師／學校／學區因素解釋了使用變異的 57%。這與上述田野實驗證據（[[one-click-away-khanmigo-two-year-school-experiment-2026|Khanmigo]]、[[making-ai-tutoring-productive-mastery-math-2026|NUMI]]）匯流：決定 AI 個別指導是否有幫助的，是投入與整合，而非原始能力。
- **人類監督改善投入與對齊，卻不改善劑量。** 該簡報引用的 RCT 發現，人類的定期關心提高了[[primary-education|小學]]生對 AI 平台的投入，但既未達到與增益相關的劑量，也未改善閱讀成就。實務意涵是：以與人類主導個別指導相同的條件來排定並監督 AI 個別指導，並為投入的強制執行而設計——裝置端 AI 家教重新引入的「須主動加入」要求，正是現場上課日個別指導所能消除的東西。
- **關係是不可化約的元素。** [[turano-ai-tutoring-not-a-monolith-2026|該簡報]]強調，AI 尚未複製人類關係，而關係的建立（尤其是固定配對的家教—學生）能改善投入、出席、動機與成果。開發者描述的做法是運用 AI 的長處，而非取代關係——這種設計立場也迴響於[[hazra-safetutors-pedagogical-safety-2026|SafeTutors]]與[[kar-mathbuddy-affective-math-tutoring-2025|情意式個別指導]]研究之中。
- **安全與隱私是不可協商的護欄。** 對於直接面向學生的 AI，該簡報呼籲嚴格的學生資料隱私保障、學生安全上的[[guardrails|護欄]]，並關注未受監督互動的深度——關於 AI 陪伴對發展中心智與親社會發展的影響，仍有未解的問題。
- 在 149 位隨機分派到人類家教、Khanmigo Lite 或無引導搜尋的學生中，人類個別指導在兩個授課班級中都得到最低的感知難度，壓力為 5.8%，AI 家教為 19.2%，搜尋為 32.0%——這是一道追隨關係強度的梯度，而自陳努力的方向恰好相反（[[ennion-human-tutoring-genai-tutoring-search-2026|Ennion 與 McLellan，2026]]）。

這套關係強度的框架，是這個領域的「不是單一物件」對照面：評估任何 AI 家教，都應先問*它重現、改變或丟掉了有效個別指導的哪些條件*——而不是抽象地問「AI 個別指導有沒有用」。該簡報的人類主導基線甚至可能完全不存在：一項在夸拉州（Kwara State）三所教育學院進行的六週前後測研究，讓 240 位[[vocational-education|技職教育]]學生使用一個以奈及利亞技術課程微調的在地化家教，結果其技能實作增益約為 120 位傳統教學同儕的兩倍。當地的實作課師生比超過 100:1，回饋延遲數日，因此作者的理由不是增補，而是以[[equity-in-ai-education|公平]]的*替代*來填補稀缺的教學人力——把家教定位為鄉村學院的量能補貼，而非充足人類個別指導的補充。兩個設計選擇承載了實務教訓：家教會解釋錯誤，而不只是標記錯誤；「釐清」（Clarify）功能會用約魯巴語或努佩語重述技術詞彙，調適的是學習者的語言情境，而不只是他們的知識狀態。提示而非答案，以及一個容許失敗的空間，被歸功為 AI 協助組多數學生信心提升、對照組則不到半數的原因。這些證據只是指示性的——沒有報告效果量、基礎模型未具名、信心是[[self-report-measures|自陳]]的——但它標記了該簡報留下未決的邊界，也就是 AI 被要求代替缺席之教學量能的情境。它把這一頁個別指導連結到[[k-12]]政策（[[educational-policy-ai|教育 AI 政策]]）、[[privacy|隱私]]、[[pedagogical-safety|教學安全]]，以及通篇的人類監督關切（[[real-time-ai-feedback-technical-skills-2026|Muritala 等人，2026]]）。

**單一維度的光譜會掩蓋哪些功能被重新分派。** [[wu-hybrid-human-ai-tutoring-architecture-2026|Wu 等人（2026）]]保留了關係強度的問題，但加上一套功能層次的說明，區分四種混合架構：AI 交付加上人類審查（Eedi + LearnLM）、AI 交付加上人類支持（一套 AI 素養家教；PLUS）、人類與 AI 交替的會談（Saga Technology），以及人類交付加上 AI 增補（Tutor CoPilot）。真正重要的區別在於：兩個方案可以落在參與光譜上的同一點，卻把完全不同的工作分派給人——在他們的 AI 素養家教中，人只提供投入與問責；而在 PLUS 中，虛擬家教也會讀取學習資料並進行針對性的教學介入。

因此，設計問題是：五項個別指導功能——診斷與調適、回饋與鷹架、練習、關係、問責——各由誰執行，而交接又如何協調。他們的證據回顧提供了同一論證的成本面：人類個別指導每生每年約 \$1,022 到 \$3,100，而 Khanmigo 每生每年為 \$15；同時，800 篇關於 LLM 式 K-12 個別指導的論文中，只有 20 篇提供了強力的因果證據，而且沒有任何一篇是在美國 K-12 情境中做到。

**基礎讀寫素養另外加上一道語言特定的品質門檻。** 一份 2026 年 Fab AI 的 AI 閱讀家教指引，橫跨八個領域（從聲—符對應的準確性到調整支持），明訂兩大支柱——內容與知識庫，以及[[pedagogical-patterns|教學序列]]——同時指出多數證據來自人類個別指導（[[robledo-ai-tutoring-foundational-literacy-2026|Robledo 與 Davidson，2026]]）。

### 實務設計與開發指引

**為學習而設計，不只為表現而設計。** 最強烈的因果發現是：缺乏護欄的 AI 家教提高了有協助的練習表現，卻*降低*了無協助的學習——這就是[[ai-misuse-learning-harm|表現—學習落差]]。以防範抄答案的方式架設護欄，也就是提供**提示而不是答案**（要求學生先嘗試，才揭露產出），並在無協助、閉卷的測量上驗證增益，而不是只看工具內的表現。([[generative-ai-guardrails-harm-learning|Bastani 等人（2025）]])([[genai-performance-vs-learning|Yan 等人（2025）]])

**讓提示真正有生產力，而不是可繞過。** 經典的提示設計可能促成「一路按鈕」、跳過學習的策略。相對於直接供給下一個答案的提示，寧可採用逐步揭露推理的提示（蘇格拉底式提示），並保住有生產力的掙扎，而不是過度協助。([[lak2026-hint-button-unproductive-use|An 等人（2026）]])([[rethinking-scaffolding-llm-tutors|Neagu 等人（2026）]])

**讓[[human-in-the-loop-ai|人留在迴路中]]。** 讓教師編寫或篩選家教所依據的題組與迷思概念提示，並把家教的推理攤開來，使其決定可被稽核。可解釋的[[knowledge-tracing|知識追蹤]]與明確、外部的教學層，使 LLM 家教的行為可追溯、可重現。([[huang-interpretable-knowledge-tracing-2026|Huang 等人（2026）]])([[didactical-teacher-assistant-dimensional-modeling|Brisson 等人，2026]])

**建模學習者，而不只是對話。** 把結構化的[[student-modeling|學習者建模]]與[[knowledge-tracing|知識追蹤]]元件接到 LLM 對話上，使系統能依證據調適難度並診斷迷思概念，而不是流暢卻盲目地回應——品質取決於基礎模型，也取決於它如何被調適。([[educlaw-bench-pedagogical-llm-agents-2026|Lee 等人，2026]])

然而，現成模型未必供應得了那些證據：[[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden 等人（2026）]]以零樣本方式，讓四個前沿系統對照 2,548 道數學題的 IRT 真值，發現知識追蹤勉強勝過 51.3% 的「永遠答對」基線，最好也只達到 56.2%。

**盡可能從開放工具起步。** 開源代理式個別指導框架（例如 [[deeptutor]]）降低了門檻，讓你得到一個可檢視、可擴充、有引用依據且難度校準過的家教。([[zhao-deeptutor-agentic-personalized-tutoring-2026|Zhao 等人，2026]])

**用學習曲線稽核知識成分模型，再依資料所顯示的內容重新設計。** 一項課堂交叉研究把 Huang 等人的資料驅動重設計流程，套用到一所國中數學 ITS 的四個單元，而這些單元是依主題、而非依重設計的適合度挑選的。DataShop 中的學習曲線分析揭露了一個未被建模的內插技能，以及混淆的符號處理情形；把這些知識成分拆開，並加入跳過已精熟步驟的聚焦練習，產生了更有生產力的在任務時間（38.9 對 31.6 分鐘，p < .001），並在同一個課堂時間內多精熟了五項技能——但學習增益沒有差異。這個虛無結果可由練習劑量太薄（兩個條件都未達 70% 的 AFM 精熟）以及後測缺少新拆出技能的題目來解釋。對開發者的兩個教訓是：後測必須涵蓋新發現的技能；而適性帶來的好處，受學生實際獲得的練習所限。（[[lyu-data-driven-redesign-tutoring-2026|Lyu 等人，2026]]）

有效的個別指導需要持續調適：[[zhang-tutormoments-2026|Zhang 等人（2026）]]評估語言模型家教是否會在教師標註的決策點上，調適學習者演變中的理解。他們發現前沿模型預設傾向過度協助，很少要求嚴謹，而具評估意識的提示能改善、卻無法完全解決調適性。每一個額外的僵局輪次使下一輪恢復的勝算降低 12.7%，而提問的價值隨深度衰減（腳本化提問 × 深度的 AOR = 0.78），同時針對學生錯誤的回應變得更有益（AOR = 1.14）——隨著僵局持續，家教的升級方式、而不只是它扣住答案的方式，都必須改變（[[guided-ai-tutor-impasse-resolution-2026|Ahtisham 等人（2026）]]）。關於這條調適路徑中由 RL 驅動的分支，系統性觀點來自[[riedmann-reinforcement-learning-education-review-2026|Riedmann、Schaper 與 Lugrin（2025）]]；他們回顧 89 項教育中的 RL 研究，發現古典 RL 策略比深度 RL 更穩定有效，而 RL 調適在引導相關任務（提示、[[feedback|回饋]]）上比在內容排程上更常帶來顯著增益。這說明 ITS 如何調適鷹架，與它用哪個演算法同樣重要。
- **調適認知投入的類型，而不只是強度。** [[adaptive-scaffolding-cognitive-engagement-its|Tithi 等人（2026）]]固定難度、只改變範例解題的形式——引導式（主動）或錯誤示範式（建構）——並透過 BKT 規則與深度 RL 策略來決定，兩者都勝過隨機分派（後測 72.3 與 72.5，對比 65.7）。

- **[[deceptive-overgeneralization-adaptive-learning-2026|欺騙性的過度類化（An 等人，2026）]]** 顯示，ITS 的精熟停止規則（BKT、95% 門檻）可能在學習者學會*何時該克制*某項技能之前就結束練習：過度類化的學習者在第一次「不可行動」題目上誤用行為的比例達 61.5%–100%，而具約束命名的[[feedback|回饋]]之針對性克制練習，把這個比例壓到接近地板。以正確性為基礎的精熟推論，對 ITS 的調適性是必要而不充分的。
- **動態領域中的圖形化 ITS。** [[graph-its-adaptive-algorithms-2026|一套圖形化智慧個別指導系統]]結合演化知識空間圖、[[generative-ai|生成式 AI]] 內容創作與貝氏知識傳播——其中知識傳播顯示出最高的知識增益——支持動態課程中的適性學習。
- **程序性領域中的規則整合式 LLM 個別指導。** Looi、Liu 與 Sun（2026）以小學[[math-education|數學]]為場域，透過一項設計科學研究處理 LLM 家教的不一致與教學不透明問題，其系統以三層架構組織——*診斷 → 意圖選擇 → 受限的回應生成*。他們形式化了**規則引導的鷹架**（受可稽核、可複製的規則治理）與**臨時性鷹架**（有幫助卻難以稽核或複製的舉動）之間的區別。經由人物誌式模擬對話與 40 位五年級（Grade 5）學生的課堂試行評估，規則引導的鷹架改善了互動一致性、減少過早給答案與提早結束，並維持認知投入——而課堂試行暴露出[[simulation|模擬]]所漏掉的互動複雜性、破碎的輸入與注意力波動。這是在界定良好的程序性領域中為[[llm|LLM]] 家教加上[[guardrails|護欄]]的具體藍圖。
- **[[agentic-ai|多代理]]個別指導與[[automated-assessment|自動評量]]。** 多代理個別指導系統正以合成、軌跡式的評估接受基準測試。ASTRA 支援單人—家教、雙人—家教與雙人—多代理等配置，並使用社會分化代理，使[[cs-education|程式設計入門]]中的互動與參與均衡得以被可複製地分析。與此同時，情境感知提示從歷程資料自動編碼[[collaborative-learning|協作問題解決]]技能，支持大規模的個別指導評量。
- **以學習者的價值而設計，而不只為學習者表現而設計。** [[ko-hughes-vsd-student-centered-its-2026|價值敏感設計]]研究與社區大學發展性數學的[[higher-ed|學生]]及教師合作，顯示 ITS 的[[ethics|倫理]]向度不是可分割的附加物。直接讓學生與教師參與，產生了 16 項價值對齊的功能，橫跨[[explainable-ai|可解釋性]]（理解檢核的詮釋、學習路徑的連結、溝通模型的信心）、[[agency|學習者控制]]（對重新評量、複習、步調與 AI 協助程度的控制）與[[privacy|隱私]]（資料再利用的控制、分享[[learning-analytics|學習分析]]與[[affective-computing|情意]]狀態的權限提示）。該研究框出一道持續的設計張力——[[agency|學生能動性]]對比系統引導的鷹架——並指出多數機構完全關閉適性個別指導，因此價值導向的設計也取決於 ITS 的 AI 能力實際上如何（以及是否）被部署。

- **可教代理與不投入對話的分類：** [[rho-disengaged-conversational-behaviors-2026|Rho 等人（2026）]]在 Math Nation（代數與幾何）中運行一個 GPT-4-Turbo 可教代理，讓學生指認兩份範例解法中哪一份含有迷思概念、為更正提出理由，並教導該代理——這是一種[[learning-by-teaching|以教為學]]的結構，另有一個導師代理為解釋品質評分。在開啟的 6,933 道題目與記錄到的 22,143 次互動中，他們建構了一個六類別的對話不投入分類器（人在迴路中：1,682 則標註話語、微調 LLaMA 3、加權 F1 = 0.910、模型與人類的 κ = 0.624），並用它研究 246 位國中生。方法論上的貢獻與發現同樣重要：當一個分類器標記了樣本的大部分，盛行率的結果必須用人類標註的子集做壓力測試——而在這裡，頭條關聯（假回答與嘲諷預測較高的後測）恰恰在那項測試下消失了。

- **一門課程專屬的蘇格拉底式助理帶來小幅的感知增益。** 在 4,587 份課程期末問卷中，使用 Spark 的學生對支持與清晰度的評價略高於未使用者（Cliff's delta 0.041 與 0.079），留言情緒則沒有差異，作者把它讀成與「更有能力的他者」角色一致，而非學習的證據（[[west-spark-support-clarity-asynchronous-2026|West 等人，2026]]）。
- **把設計理由當成一種信任主張。** [[owston-ai-tutor-pro-pedagogy-privacy-trust-2026|Owston（2026）]]把提取練習、引導對話與語音對話分成三種模式，並主張匿名、僅限 OpenStax 的答案與 Wolfram Alpha 驗證，才是讓一套免費學習工具值得推薦的原因；該文報告了採用例子，但沒有學習成果。

兩項新研究檢驗誰控制求助的時機，而兩者都沒有找到單純的勝出。在一項有 90 位學生的控制實驗中，主動發起的家教相較於被動支持，平均沒有帶來增益（虛擬碼的 CT 能力成長 .14 對 .13，p = .81），且與初始能力呈負向交互作用（β = −0.48）（[[rai-calibrating-tutor-initiation-2026|Rai 等人，2026]]）。一個決定學生何時可以開啟 LLM 的[[reinforcement-learning|強化學習]]策略，在無協助後測上得分 5.11，無限制取用則為 4.03（t(71) = 2.51，p = .014，d = 0.59），且與完全不得取用沒有顯著差異（[[rotter-access-timing-scaffolding-2026|Rotter 等人，2026]]）。

**精熟估計會繼承模型所略去的一切。** 對 8,549 位學生兩年份 MATHia 紀錄所做的貝氏知識追蹤，追蹤到新興讀者與非新興讀者之間首次作答精熟度的真實差距，.687 對 .776，並預測出大致相同的差距（[[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人，2026]]）。整體的公平指標看起來溫和，統計均等性為 -0.077，但像指數律應用這樣的個別技能，預測差距卻達 26%。知識追蹤模型並沒有製造這個不利，它重現了一個自己從未建模的閱讀困難——而這已足以讓練習順序對那些學生而言是錯的。

以 LLM 與[[speech-and-voice-technologies|文字轉語音]]生成聲音的對話式課程，以三種形式——教師對學生、學生對學生、教師對教師——呈現給 222 位[[secondary-education|高中]]一年級學生（[[watanabe-dialogue-format-learner-characteristics-2026|Watanabe 等人]]）。與學習者特徵的交互作用只出現在動機上；理解程度評分不因形式而有差異，且未採取任何客觀或延遲測量。形式因此表現為一項設計變數，而不是一條媒合規則。

## 對實務的意涵

- 教師可以把家教安排在一次計分嘗試與對該次嘗試的簡短反思之後，因為一項課程層級的試驗發現，沒有這種整合的免費取用會降低期末成績。
- 行政人員可以衡量排定時段內的參與情況，而不是計算授權數，因為一項兩年期試驗發現幾乎每位學生都試過家教，而中位數學生只在少數犯錯回合中使用它。
- 行政人員可以要求供應商分別報告教學品質與解題分數，因為兩者只是鬆散地相互跟隨，一個強大的解題者可能是一個差勁的引導者。
- 計畫主持人可以檢查擬議的家教是否重現它所宣稱要取代的有效個別指導條件，因為隨著直接的人類參與減少，證據基礎也隨之變薄。
- 教師發展人員可以先讓家教執行課程實際會指派的任務，再擴大規模，因為同一個模型在一種任務設計下能維持對話，在程序性任務中卻退化為直接給答案。
- 研究者可以用一個能結束會談的學生來測試家教的教學防護，因為用一個配合的模擬學生測得的洩漏率，會大幅低估實際洩漏。

## 常見誤解

**「模型越強，家教越好。」** 成效取決於教學法設計——[[scaffolding|鷹架]]、回饋品質與自主和引導的平衡——而非底層模型。最清楚的示範是 Apprentice Tutor College Algebra ITS：把家教的*介面結構*與貝氏[[knowledge-tracing|知識追蹤]]的技能估計提供給 GPT-4，產生了單靠模型得不到的增益，因為「如何教」的知識存在於模型周遭的系統裡。

**「把教學法訓練進模型，與用提示向模型提示教學法，是同一種介入。」** 它們是兩條不同的路徑，各有不同的證據。LearnLM 把教學法資料混入 Gemini 的後訓練，在教育專家的偏好上勝過 GPT-4o（**+31%**）、Claude 3.5 Sonnet（**+11%**）與基礎版 Gemini。提示指令是這件事的廉價版本；它們無法複製一個性情曾在教學法資料上被塑造過的模型。

**「智慧個別指導是前 LLM 時代的技術，已被 LLM 取代。」** 系譜是連續的，而 ITS 的貢獻正是 LLM 時代仍然欠缺的東西。ITS 提供了學習者模型、介面限制與精熟估計；把 LLM 加到這些元件上的現代系統，表現優於單靠 LLM，這使這門較早的學科成為一種成分，而不是前身。

**「AI 家教是單一種東西。」** 個別指導橫跨一道關係強度的光譜，從提示生成到長篇對話，而光譜上一點的設計結論不會轉移到另一點。因此，教學法設計的問題永遠是「哪一種個別指導、在做什麼任務」，而不是「AI 個別指導有沒有用」。
