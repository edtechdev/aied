---
title: 形成性評量
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/formative-assessment"
source_updated: "2026-12-17T11:19:28-05:00"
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
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, human-in-the-loop-ai, learning-analytics, llm, personalized-learning]
assessment: [ai-feedback-quality, assessment, automated-assessment, feedback, formative-assessment]
connected_faqs: [ai-feedback-at-scale, ai-diagnosing-student-misconceptions, developing-ai-tutor]
connected_resources: [snorkl, ai-infused-assignment-playbook, embed-my-lesson]
confidence: high
connected_concepts: [pedagogical-patterns, assessment, educational-measurement, automated-assessment, automated-question-generation, assessment-validity, feedback, ai-feedback-quality, feedback-literacy, self-assessment, learning-analytics, personalized-learning, adaptive-learning, scaffolding, self-regulated-learning, human-in-the-loop-ai, intelligent-tutoring, ai-ed-evaluation, summative-assessment, reflection]
connected_articles: [llm-multi-agent-conversation-assessment-2025, causal-modeling-competency-assessment-2026, nicola-richmond-programwide-assessment-genai-2025, ai-feedback-enactment-workflow-2026, care-full-feedback-genai, feedback-futures-genai, sequenced-ai-feedback-learning, learner-centered-feedback-ai, automated-scoring-learning-diagnosis-mechanism-2026, ai-internal-feedback-evaluative-judgments, cotal-formative-assessment-scoring-2026, automated-formative-assessments-a-level-sciences, ai-generated-feedback-higher-ed, ai-learning-tools-engineering-education-needs, genai-teacher-feedback-comparison, chatgpt-feedback-engagement-genai, code-gen, responsible-assessment-ai-era-stanford-2026, zhan-boud-du-authentic-assessment-scoping-review-2025, automated-grading-linux-bash-examinations-large-language-models, instructor-ai-roles-chatgpt-formative-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, roe-assessment-twins-2026, harmogen-ai-assessment-rubric-generation, ai-assisted-instructor-supervised-grading-feedback, adaptive-scaffolding-cognitive-engagement-its, yasar-llms-iterative-pedagogical-design-2026, auto-marking-short-answer-science-2026, gpt4-feedback-student-activation-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, mesny-innovative-assessment-grading-management-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, ai-feedback-adaptivity-children-plans-2026, chen-automated-scoring-interpreting-self-regulated-learning-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, mendonca-llm-feedback-perceived-usefulness-programming-2026, zhu-adaptive-teaching-assistance-genai-big-data-2026, student-llm-use-ai-question-difficulty-data-science-2026, mcnamara-aim-cai-continuous-assessment-2026, etq-ai-conversational-teacher-training-2026, assessment-feedback-trilemma-model-2026, lee-ai-music-quiz-disciplinary-thinking-2026, cassano-llm-mcq-video-transcripts-2026, fudge-teaching-machine-learning-electrical-engineering-2025, shi-ai-efl-formative-assessment-2026, agrati-use-assisted-writing-tools-student-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **形成性評量** —— 旨在為持續進行的教學與學習提供資訊的評量，有別於[[summative-assessment|總結性]]評量。在教育中的 AI 領域，形成性評量既被 AI 轉化，也對 AI 至關重要：AI 系統能大規模生成、驗證並調整形成性題項與回饋，而形成性回饋正是[[intelligent-tutoring|AI 家教]]與[[adaptive-learning|適性系統]]支持學習的主要機制。[[research-methods-aied|研究]]檢視 AI 生成的形成性題項、AI 生成的回饋，以及這些系統的設計與評估。

## 值得思考的問題

- 形成性評量的用意在於閉環——把學生還不會的地方浮現出來，並在*學習仍在進行時*給予他們能據以行動的回饋。這與總結性評量根本上有何不同？實務上兩者又可能在何時被混淆？
- AI 能在可驗證的面向以驚人的準確度生成選擇題，但在教學判斷的面向最為薄弱。如果機器擅長給出正確答案，卻在[[pedagogy|教學]]判斷上較弱，那麼我們該信任它做什麼——又該由人繼續做什麼？
- AI 生成的回饋，只有在學生真正付諸行動時才有幫助——「付諸行動的回饋」條件下，學生會挑選、評估並應用建議，成效優於單純收到回饋。如果付諸行動比回饋本身更重要，這對形成性回饋該如何設計意味著什麼？
- 回饋被描述的並不是資訊傳遞，而是一種[[ethics|倫理]]的、關係性的實踐。當形成性評量被大量生產成「AI 垃圾」時，流失了什麼——而人類評語庫與關係性的關懷又能保住什麼？

## 引言

形成性評量對[[ai-education|教育中的 AI]] 至關重要，因為它位於[[assessment|評量]]與[[feedback|學習回饋]]的交會處。其目的在於閉環：浮現學生會什麼、不會什麼，並提供他們能據以改進的回饋。AI 讓這件事在大規模下可行——生成題項、評分作答、傳遞個別化回饋——但研究顯示，品質因題型而有極大差異，而且回饋只在學生真正付諸行動時才有幫助。

[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti 等人（2026）]] 提供證據顯示，一套自動化寫作系統能服務真實的形成性目的：成長出現在修改品質上，而不只是特徵分數上，但僅限於教師把回饋納入課堂討論的地方。

形成性的使用也曾以對話而非書面作業的形式進行。在一門為期七週的學士層級統計課程中，十九位學生裡有十一位在考試前一週使用課程本位的對話式考官進行練習，每次會談平均 53 回合。那些對話中沒有任何內容被計為學習——沒有前測、沒有後測、會談也不計分——因此唯一的結果變項就是每位註冊學生本來就會應考的紙筆[[summative-assessment|考試]]。十一位中有六位回來進行第二次會談，平均 42.57 分（滿分 46），其餘十三位平均 39.2 分；作者報告這個自我選擇的比較達顯著，p 值為 0.046（[[shingjergji-automatic-conversational-assessment-2026|Shingjergji 等人，2026]]）。

## AI 生成的形成性題項

AI 系統會跨模態生成形成性評量題項，可靠性因類型而異：

- **選擇題：** [[code-gen|Duan 等人（2026）]] 顯示，[[agentic-ai|代理式 AI]] 在跨七個教學面向驗證後，能可靠地為程式碼理解生成選擇題——概念對齊的成功率達 **98.6%**，回饋品質達 **79.9%**——這意味著 AI 在可驗證的面向最強，在教學判斷的面向最弱。這更廣泛地連結到[[automated-question-generation|自動出題]]。
- **每個選項附帶回饋。** [[cassano-llm-mcq-video-transcripts-2026|Cassano 等人（2026）]] 建構選擇題，其生成提示內嵌 Item-Writing Flaws 檢核表，並回傳自足的題幹、一個正確答案、三個誘答，以及每個選項的簡短回饋。
- **精修，而非從頭撰寫。** 在同一項研究中，七位教師評判了取自他們自己 [[online-teaching-and-learning|MOOC]] 影片的 257 個題項，並估計備課時間最多減少 80%，他們把自己的角色描述為精修一份可用的草稿，而不是從頭撰寫。

- **過於簡單的生成題庫不提供任何形成性訊號。** 在一項為期 10 週的部署中，約 70% 的 AI 生成練習題被每位學生答對（p = 1.0），因此每 15 到 20 分鐘執行一次的低風險小測雖然廣受好評，卻幾乎不帶有可用於調整教學的區辨資訊（[[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang（2026）]]）。
- **自動作文評分：** 多代理架構（例如 MASS）比獨立的[[llm|LLM]] 更能提升[[automated-essay-scoring|作文評分]]的一致性，不過多代理評分決策的[[explainable-ai|可解釋性]]仍是未解課題。
- **形成性評分流程：** [[cotal-formative-assessment-scoring-2026|CoTAL]] 把思維鏈提示與[[active-learning|主動學習]]及證據中心設計結合，產出可推廣的形成性評量評分，並搭配人在迴路中的[[prompt-engineering|提示工程]]。
- **高頻、[[automated-assessment|自動評分的評量]]：** [[automated-formative-assessments-a-level-sciences|A-level 科學領域的自動化形成性評量]]檢視高頻、自動評分的形成性評量對[[learning-gains|學習成果]]的影響。一項關於[[science-education|科學]]領域簡答自動評分的範圍回顧（2017 年至 2024 年初）確認，這個形成性簡答的用例是一個確有實效的領域：BERT 系列模型在 2021 年之前主導自動評分，之後約自 2022 年起改以提示較大型的[[llm|LLM]]，而領域增強、[[rubrics|評分規準感知]]與思維鏈模型表現最佳。然而，該回顧呼籲全面評估，且[[bias-mitigation|公平性]]與可解釋性的缺口仍未解決，這警示我們不要把此類系統延伸到未經中介的[[summative-assessment|總結性]]或高風險用途（[[auto-marking-short-answer-science-2026|Morley 等人，2026]]）。

- **遊戲化小測可以被享受，卻沒有教學效果。** 三十四位音樂學[[undergraduate-education|大學部]]學生在與傳統輔導教學比較時，對適性 AI 小測的評分最低（滿分 5 分中 M = 2.74），並以 21 比 13 分裂於是否願意推薦它，而推薦與否取決於 app 用起來的感覺（未來使用 3.52 對 1.54），而非對主題的理解（3.81 對 3.62，p = 0.420）（[[lee-ai-music-quiz-disciplinary-thinking-2026|Lee 等人（2026）]]）。

## AI 生成的回饋

大量研究檢視 AI 生成的形成性回饋：

- **付諸行動的問題：** [[ai-feedback-enactment-workflow-2026|讓 AI 生成的回饋真正發揮作用]]（13,037 位學生；51,296 份資源）顯示，回饋的價值取決於學生是否*付諸行動*——**付諸行動的回饋**條件下，學生挑選、評估並應用 AI 回饋建議，成效優於單純的直接回饋。
- **當評分規準承載了判準，AI 回饋可以匹敵專家教師。** 在對來源盲測、並隨機分派於 47 個大學專題小組的設計中，一個被給予共同建構之 0–30 評分規準與範例的 LLM，其回饋不劣於*且*等同於專家回饋（+0.23，90% CI [−0.46, 0.91]）——校準的是評分規準，而不是模型（[[ai-generated-feedback-higher-ed|Grion 等人（2026）]]）。
- **回饋不是資訊傳遞：** [[care-full-feedback-genai|回饋的用心技藝]]主張，回饋是一種倫理的、關係性的實踐，而不是資訊傳輸——唯有當學生理解它並據以行動，回饋才構成回饋；該文並把大量生產的「AI 垃圾」與人類評語庫的捷徑並置對比。
- **序列化回饋可能適得其反：** [[sequenced-ai-feedback-learning|序列化 AI 回饋]]（先鼓勵、再提示、最後給正確答案，設計用意在促進自主）在隨機實驗（N=199）中反而**損害了學習**，儘管它提升了[[student-engagement|學生投入]]與正面感受——這是關於回饋設計的警示性發現。
- **學習者中心的工具：** [[learner-centered-feedback-ai|PolyFeed]] 結合 ML 建議模型與[[teacher-role|教師]]實務，展示教師如何採用並調整 AI 回饋建議；[[ai-internal-feedback-evaluative-judgments|AI 支持的內在回饋]]幫助大學生發展[[evaluative-judgment|評價判斷]]。
- **評分規準引導的提示與角色感知的回饋：** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]] 顯示，迭代式的評分規準共同精修——釐清表現描述詞，並明確接受學習的隱性指標——把 LLM 與人類對學生設計作品評分的一致度從 54.75% 推升到 81.25%（Cronbach's Alpha 從 0.393 升至 0.798），其中增益最大的是認知要求最高的「迭代與反思」類別。以講師、同儕審閱者與補助審查者三種角色提示同一個模型，會產生不同的評價性回饋；而在修訂之後，LLM 在套用表現門檻上比某些人類評分者更一致——這把評分規準引導的 LLM 定位為形成性回饋環境中的校準與共構夥伴，而人在迴路中的監督仍不可或缺。
- **一致率數字掩蓋了方向：模型可能往中間類別靠攏。** 一位 LLM 評分者在對話式評量中標記對話回合，在 155 個事件中有 52.2% 與人類編碼一致，但比評分者更常使用帶保留的 PARTIAL_CORRECT 標籤（53.5% 對 41.3%），並把 5.4% 的回合標為 IRRELEVANT，而人類評分者一個也沒標（[[llm-multi-agent-conversation-assessment-2025|Hou 等人，2025]]）。
- **AI 回饋能維持參與並在大規模下帶來增益：** [[gpt4-feedback-student-activation-2026|Geschwind 等人（2026）]] 在大學輔導課中進行整學期的實地實驗，發現個別的 GPT-4 形成性回饋（涵蓋 Hattie & Timperley 的三個面向——回饋、向上回饋、向前回饋）在八項開放式任務中維持了最高的參與度、拉長了學生的回答，並產生最強的內容學習增益。這個效果由可靠、一致的 AI 供給所驅動：當高品質的文字同儕回饋真的被收到時，同儕的結果與 AI 相當。
- **回饋的未來：** [[feedback-futures-genai|回饋的未來]]綜合了一期特刊，主張問題不在於[[generative-ai|生成式 AI]] *能否*產生回饋，而在於如何設計出支持學習的回饋，並梳理了貫穿整個領域的反覆張力。

- **多數形成性回饋是短暫的，而非可持續的。** 在一項涵蓋 37 篇真實性評量研究的範圍回顧中，23 篇把形成性回饋用於立即改進，但只有四篇使用學生能[[transfer-of-learning|遷移]]到未來情境的可持續回饋——這正是當前 AI 回饋工具所複製的、反應式的模式（[[zhan-boud-du-authentic-assessment-scoping-review-2025|Zhan、Boud 與 Du（2025）]]）。
- **針對開放式[[quantitative-research|量化]]問題的先診斷後回饋：** [[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin 等人，2026）]] 針對工程經濟學計算公式題提供即時、個人化的形成性回饋，這個領域先前因為手寫、非結構化的解法而無法獲得 AI 支持。每道題目各有一個[[machine-learning|XGBoost]] 主幹，從學生提交的數值答案診斷可能對應到評分規準標籤的錯誤（平均精確率 0.81，召回率 0.79），而一套對話式機制只在預測信心低時才要求中間答案——在題庫網頁介面中平衡回饋準確度與蒐集效率。
- **LLM 形成性回饋的規模與限制（系統性證據）：** 一項遵循 PRISMA 的[[meta-analysis-systematic-review|系統性回顧]]涵蓋 42 項實證研究（2023–2025），發現 LLM 能減輕教師負擔，並在大規模下提供快速、個人化的回饋——特別是在大型或[[higher-ed|高等教育]]班級中——但這些回饋有時過於籠統，或與指定的成績不一致，而且在較長、[[multilingual-learning|多語]]或細緻的任務上可靠性會下滑，再次印證形成性 AI 回饋最好在教育者監督下部署（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 等人，2026]]）。
- **適性是可分離的成分，而不是裝飾：** [[ai-feedback-adaptivity-children-plans-2026|Sukjaitham、Schaaf、Brod 與 Breitwieser（2026）]] 提供了多數 LLM 回饋研究都預設可略過的直接因果檢驗，讓 GPT-4 的依反應調整回饋，與專家撰寫、且在結構、語氣、長度與[[motivation|動機]]措辭上都配對的通用指引對決（以五面向品質規準驗證，κ = .76–1.00）。在一項預先註冊的受試者內實驗中，155 位德國五、六年級學生（M = 12.08 歲）修改了六份「如果—那麼」計畫：在適性回饋下，計畫品質的中位數從 **2 → 5** 提升，而在通用指引下為 **2 → 3**（受試者內 V = 10,440，p < .001，r = .86；條件 × 時間交互作用估計值 = 1.68，SE = 0.14，p < .001，且前測支持無差異）。兒童認為適性回饋既有幫助（r = .67）又有動機效果（r = .74），而逐次嘗試的感受預測了修改增益的幅度——這使[[technology-acceptance-model|知覺有用性]]成為路徑的一部分，而不是情感上的副產品。由於對照組本身設計良好，這項研究顯示的是*超越*良好非依反應指引的附加價值，而不是「有回饋」與「什麼都沒有」的差別：通用指引是真實但有限的替代品，會在自己本身的中位數上停滯。以規劃作為測試案例，是因為它是[[self-regulated-learning|自我調節學習]]的核心策略之一，且具有明確的品質判準，這使得依反應性——區分[[scaffolding|鷹架]]與靜態支持的那個性質——能在一句作答上被直接測量。作者把適性狹義定義為回饋內容依學習者的具體反應而調整，並與對話互動性、語氣及穩定特質的[[adaptive-learning|適性學習]]區分開來。
- **知覺有用性追隨著可行動性：** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça 等人（2026）]] 讓 144 位[[cs-education|程式設計]]學生在五個面向評價 893 則 LLM 生成回饋、在六個面向評價 237 份彙整報告，同時控制領域、任務與工具不變，只讓教育層級變化。評分整體偏向正面，個別答案的學生層級平均為 4.24 至 4.43，報告為 4.11 至 4.38。然而，可行動性與有用性得到最低的評分，即使可行動性與知覺準確性在一個能解釋知覺有用性 76% 變異的模型中承載了最大的相對權重（32.6% 與 29.0%），而動機與[[personalized-learning|個人化]]則主導了一個解釋使用意圖 53% 的報告層級模型。由於可行動性正是[[feedback|回饋]]研究認為最難提供的面向，這個模式讀起來像是把[[technology-acceptance-model|科技接受]]套用到回饋上：有用性取決於學習者能否據以行動，而不是回饋聽起來多麼精緻。

- **離線一致率高估了實際表現：** [[ai-assisted-instructor-supervised-grading-feedback|Cruz 等人（2026）]] 的 GPT-4o 回饋流程在 362 份提交中，有 83% 在 0.5 分以內重現了講師的評分，然而校正機率後的一致度只有中等（ICC(2,1) = 0.49），並從歷史稿件上的 r = 0.92 下降到實際由講師監督使用時的 0.57。
- **在通往修改的路上，理解跑得比可行動性更前面：** [[automated-scoring-learning-diagnosis-mechanism-2026|Yao 與 Fan（2026）]] 把問題層級的診斷與建議分開，並在學生獨立修改、結構化教師審閱、重新評量與反思之前，發給他們一份書面解讀單（重述、效果說明、不確定性辨識、修改計畫）。在兩個原班級、三個寫作循環中（96 位學生；288 筆循環層級觀察），回饋理解與修改品質的關聯最強（r = 0.501，高於可行動性的 0.480 與診斷準確度的 0.445）。診斷組增加了 5.92 個寫作分數，對照組為 3.58（Hedges' g = 1.12），把槓桿定位在學生對診斷的理解，而不只是診斷的可行動性。

## 課程本位與教育者在迴路中的設計

[[ai-learning-tools-engineering-education-needs|LearnLens]] 處理 AI 形成性評量中三個持續存在的問題：**錯誤感知的評量**（捕捉細緻的推理錯誤，而非表面失誤）、**主題連結的記憶鏈**（取代嘈雜的相似度[[rag|RAG]]，改用結構化的[[curriculum-design|課程]]本位檢索），以及**教育者在迴路中**的設計（教師可自訂與監督，而非全自動化）。這連接到[[human-in-the-loop-ai|人在迴路中]]更廣泛的張力：可擴展的自動化搭配專家驗證。

[[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe、Loibl 與 Leuders（2026）]] 把「教育者在迴路中」的意義講得更清楚：當工具產出的是它自己的主張，而不是原始觀察時，這件事意味著什麼。他們的概念分析主張，AI 生成的診斷推論是性質上不同的證據，因為它們已經是演算法詮釋的產物，因此教師需要另一層作者稱之為**後設診斷**的能力：刻意接受、拒絕或修改一項推論，並把它與自己的脈絡知識整合。為此把 DiaCoM 架構具體化，會把 AI 生成的推論視為一種情境特徵，把接受、拒絕或修改的決定視為診斷行為，同時擴充教師所需的人員特徵，納入 AI 系統實際如何運作的知識。由於當前系統大多建立在任務正確性與完成時間等表現資料上，動機狀態與課堂動力仍大多缺席，因此該文仍把教師——而非儀表板——當作負責任的反思性行動者，並把判斷演算法主張框定為[[educational-development|教學專業發展]]的目標。

當推論是關於教師自己的迷思概念、而不是學生作品時，這場較量是雙向的。ETQ-AI 把一份診斷問卷搭配一層被提示要引用[[meta-analysis-systematic-review|統合分析]]證據的 Gemini，讓教師能夠回辯；其判斷在 96.8% 的基準題目上與專家小組一致，而教師認為那些回覆比靜態的作者評語更清楚、更可行動（[[etq-ai-conversational-teacher-training-2026|Miranda 與 Calvani（2026）]]）。

把 AI 的角色與成就水準配對是相關的設計手法：職前科學教師把 ChatGPT 描述為低成就者的「耐心家教」、中等成就者的「個人教練」，以及高成就者的「智識練球夥伴」，而講師保留對困難內容的最終解釋權（[[instructor-ai-roles-chatgpt-formative-assessment-2026|Ratniyom 等人，2026]]）。

## 設計取捨

| 面向 | AI 適用性 | 人類需求 |
|-----------|----------------|-------------------|
| 事實正確性 | 高 | 低 |
| 概念對齊 | 高 | 中 |
| 誘答品質 | 低 | 高 |
| 回饋深度 | 低 | 高 |
| 評分規準一致性 | 中 | 中 |

## 評量、回饋與學習

形成性評量在教育中的 AI 裡，連接到學習歷程本身：

- **回饋迴路：** [[feedback|回饋迴路]]是形成性評量為學習提供資訊的機制；AI 家教與適性系統在大規模下閉合這些迴路。
- **自我調節學習：** 當學生監控進度並據以調整時，形成性回饋支持[[self-regulated-learning|自我調節學習]]；AI 回饋應培養[[ai-internal-feedback-evaluative-judgments|評價判斷]]，而不是取代它。
- **自動評分只觸及循環的某些階段，而非全部：** [[chen-automated-scoring-interpreting-self-regulated-learning-2026|Chen 與 Liu（2026）]] 進行一項為期 14 週的準實驗，46 位口譯學生每週把口譯作品提交給自動評分系統，系統回傳立即分數、轉錄稿、標記的錯誤與參考譯文，而對照組只收到全班性的教師回饋。自動化組整體進步較多（d = 1.03），但增益停留在缺陷可分解、訊號可靠、量尺靈敏的地方：語言準確性與邏輯連貫性上升，而資訊忠實度（與人類評分者的一致度 r = 0.12）與表達流暢度則沒有變動。[[self-regulated-learning|自我調節學習]]也以相應的方式不均勻，執行與監控與分數增益相關（r = 0.42），而規劃與情緒動機則落在量尺中點附近，且幾位學生在低分之後延後投入，而不是分析原因。該系統觸及了循環的表現階段，卻沒有觸及它之前的規劃。
- **從自動診斷到生成練習：** [[zhu-adaptive-teaching-assistance-genai-big-data-2026|Zhu、Luo 與 Li（2026）]] 把音訊—樂譜對齊、錯誤量化，以及一層近端策略優化串成[[music-education|音樂教育]]的一個閉環，把節奏錯誤訊號（召回率 91.2%，特異度 98.4%）轉成獎勵，用來引導生成的練習軌。他們報告在為期 12 週、120 位音樂主修大學生的準實驗中，群組 × 時間的交互作用顯著有利於系統組（beta = 0.52）。作者把這框定為技術可行性，而實務上的讀法是分診而非評量。89.7% 的精確率意味著大約每十個被標記的節奏錯誤，就有一個是誤報，而該研究的專家審閱者把對音樂表現的支持評為最弱的一環，因此自動化迴路適合技術演練，而表現性的判斷仍留在教師身上。
- **鷹架：** [[scaffolding|鷹架]]與形成性評量協同運作——AI 能提供即時提示與引導，不過序列化回饋的研究提醒我們不要過度結構化。
沒有任何形成性系統應該把它的兩個受眾收斂成同一個判定。在一項第一學期[[physics-education|物理]]課的部署中，課前檢核、課堂投票、練習回合與小測全都對照同一份[[misconceptions|迷思概念]]目錄回報。學生迴路（依反應的提示、個人的迷思概念側寫、考試準備度檢視）與教學迴路保持分離；教學迴路會在下次上課前呈現全班每個迷思概念的普遍度、自信但答錯的人數，以及分群的「最困惑點」（[[benslama-depthstem-misconception-anchored-physics-2026|Benslama，2026]]）。課前檢核以完成度而非正確性計分，因為它的工作是診斷；而練習資料依設計對講師不可見，好讓練習保持誠實。

- **評分規準品質比模型選擇更能推動自動評分的一致度。** 在 1,200 份 Linux/bash 考試作答上，[[automated-grading-linux-bash-examinations-large-language-models|Alonso-Carracedo 等人（2026）]] 發現，加上完整評分規準與參考答案能提升每一個模型（最佳者：Gemini 3.0 Pro，ICC(3,1) = 0.888，對比人類上限 0.949），而一致度隨著題目的認知層級升高而單調下降。

- **AI 生成的評分規準只在某個邊界內與人類評分相符。** 四份 AI 評分規準在 308 份程式作答上，於 ±5 分內達到與人類基線的彙總等效（相關係數 0.948–0.973），但有五組「評分規準＋作業」的組合超出這個範圍，且 GPT-4.1/4o 在結構化評分規準上系統性地評得更嚴（−4.46，對比自由形式的 −0.66）（[[harmogen-ai-assessment-rubric-generation|Mendonça 等人，2026]]）。
- **效度與品質：** AI 生成的形成性題項與回饋的[[ai-feedback-quality|品質]]與[[assessment-validity|效度]]必須被評估；[[ai-ed-evaluation|AI 教育評估]]提供了方法。

- **AI 評分增加了一項效度威脅。** 由於 AI 評分者可能獎勵與構念無關的特徵（例如語言流暢度），而不是科學推理，一份由約 100 位領導者會議濃縮而成的史丹佛／ETS 白皮書主張，評量應累積連續、富含脈絡的證據，而不是認證一次性的產出（[[responsible-assessment-ai-era-stanford-2026|McGee 等人（2026）]]）。

- **保留脆弱的任務，再加一個孿生任務。** [[roe-assessment-twins-2026|Roe、Perkins 與 Giray（2026）]] 主張，帶回家完成的論文與研究報告具有可觀的形成性價值，應為了學習而保留，並搭配第二項評量相同成果的任務，以提供可靠的總結性證據。
- **科技支持的形成性評量是一種系統屬性，而不是一項工具。** [[bulut-technology-supported-formative-assessment-2026|Bulut（2026）]] 把它定義為技術能力、教學調節、學習者能動性與人類判斷的共同產物，並主張其價值在於維持證據—回饋—反思—行動的循環，而不是在於自動化。

- **把評量設計成讓成品無法代替過程：** [[huda-formative-assessment-cognitive-offloading-2026|Huda 與 Syafira（2026）]] 把一門大學課程的形成性評量重建為三份草稿、每份五分鐘的錄音答辯，以及與學生自己先前推理的比較。他們報告的是單一班級 30 位學生的可行性，而不是測得的成效。這個原則可以移植：當[[cognitive-offloading|認知卸載]]是風險時，學習的證據必須是一個模型無法代學生產出的過程。
- **把訂正計入成績。** [[fudge-teaching-machine-learning-electrical-engineering-2025|Fudge 等人（2025）]]允許作業重複提交、每次重交扣 10%，並把一份筆試與口試的更正考試和原本的期中考一起照滿分 100% 評分後取平均。這是一項評分政策機制，而不是回饋介入：它在班級規模大、許多學生先備條件落下的課程裡，讓嘗試訂正本身值得分數。

## 風險：評量成為監控

形成性評量系統可能從學習支持工具，轉變為行為監控的基礎設施。讓適性家教得以實現的同一批資料流，如果[[governance|治理]]薄弱，也能讓懲罰性追蹤得以實現。這連接到[[privacy|隱私]]與[[well-being|學生身心福祉]]，並主張形成性系統應支持學習，而不是監控學習。

可觀察性可以在不監控的前提下被設計進去：它是評量為了對學習做出可辯護的判斷而實際產生的證據，被當作一項設計優先事項，其代價付在可行性上，而不是倫理上（[[assessment-feedback-trilemma-model-2026|Pedlow 等人（2026）]]）。

## 對實務的啟示

- **讓題型與 AI 的可靠性相配：** 把 AI 用在可驗證的面向（概念對齊、正確性），並把教學面向（誘答品質、回饋深度）留給人類判斷。
- **為付諸行動而設計，而不只是為提供而設計：** AI 回饋只在學生挑選、評估並應用它時才有幫助——設計能支持付諸行動的工作流程。
- **回饋設計比數量更重要：** 序列化或過度結構化的回饋可能適得其反；優先考慮支持學生理解與自主性的回饋。
- **讓教育者留在迴路中：** 課程本位、教育者在迴路中的系統能提升相關性並降低噪音。
- **評估品質與效度：** 評估 AI 生成的題項與回饋的品質、效度與[[equity-in-ai-education|公平性]]，而不只是生成速度。
- **把形成性評量當成一種哲學，而不是一套工具。** [[mesny-innovative-assessment-grading-management-2026|Mesny、Roberge-Maltais 與 Galy（2026）]] 把更廣泛的高等教育文獻綜合為「為學習而評量」的典範，把形成性、持續性與個別化的[[feedback|回饋]]框定為一種總體哲學，而不只是一套工具——在形成性與[[summative-assessment|總結性]]目的之間取得平衡，並凸顯[[agency|學生能動性]]、自我調節與[[metacognition|後設認知]]能力。他們指出五項相互增強的實務（[[authentic-assessment|真實性評量]]、自我評量與[[peer-assessment|同儕評量]]、重新評量、[[mastery-learning|標準本位評分]]、去評分化），這套哲學可藉以落實，同時指出這些實務在高等教育各領域的採行仍極不均勻。

- **持續性評量重新框定了形成性紀錄本身。** AIM-CAI 參考架構（一份立場文件，而非實作）提出以六層基礎設施，取代片段式評量作為主要的證據基礎：跨平台的證據生成、保留來源脈絡的序列化、AI 中介的語意轉譯、心理計量詮釋、縱貫的能力側寫，以及聯邦式治理。它的轉變表把變化講明白：逐作業的回饋變成支持諮詢與反思的縱貫回饋；成績變成持續演進的能力側寫；證書變成透明的發展紀錄。治理層是該文的堅持所在——七項具名的張力（互通性 vs. 在地自主、隱私 vs. 效用、學習者能動性 vs. 預測式自動化、監控 vs. 支持，等等）各自對應到風險與回應，並警告未受治理的持續推論會偏袒主流文化規範。其新穎性主張是整合性的：各個元件都已存在；貢獻在於架構與治理地圖。（[[mcnamara-aim-cai-continuous-assessment-2026|McNamara 等人，2026]]）

## 常見誤解

- **「生成的練習題能提供有用的形成性訊號。」** **過於簡單的生成題庫不提供任何形成性訊號**：在一項 **10 週的部署中，約 70% 的 AI 生成練習題被每位學生答對**。一個所有人都能通過的題庫，不帶任何關於誰需要什麼的資訊。
- **「題項生成的可靠性在所有格式間都一致。」** AI 系統跨模態生成形成性題項，**可靠性因類型而異**——選擇題也在其中。把生成的題項當成跨格式可互換，會掩蓋生成在哪裡可靠。
- **「把 AI 回饋給學生就會產生付諸行動。」** **付諸行動的問題**與回饋品質是分開記錄的：收到回饋與據以行動是兩個不同的步驟，而形成性評量的成敗就落在第二步。
