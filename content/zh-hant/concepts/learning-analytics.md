---
title: 學習分析
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learning-analytics"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
type: concept
pedagogy: [student-engagement]
technology: [knowledge-tracing, student-modeling, edtech-platform]
assessment: [feedback, formative-assessment]
ethics: [privacy]
page_kind: [evaluation]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
methods: [ai-ed-evaluation]
connected_concepts: [automation-bias, explainable-ai, knowledge-tracing, student-modeling, formative-assessment, privacy, edtech-platform, student-engagement, ai-ed-evaluation, feedback, higher-ed, k-12, llm, simulating-students, self-report-measures, recommender-systems-and-learning-paths, student-support-and-success, sensor-and-gaze-analytics]
connected_articles: [radmehr-clicksight-clickstream-learning-strategies-2026, taufer-human-ai-interaction-haidl-2026, ai-integrated-math-argumentation-teacher-noticing-2026, factria-responsible-institutional-analytics-2026, ai-supported-lecturer-decision-making-2026, villegas-ch-federated-explainable-learning-analytics-2026, llm-interaction-depth-task-quality-recall-2026, learning-analytics-to-educational-interventions-2026, claassen-learning-analytics-genai-learning-design-2026, at-risk-students-ml-prediction, engagement-intensity-learner-modeling, misiejuk-cognitive-offloading-prompting-2026, teaching-feedback-classification-benchmark, wordstream-glass-learning-analytics, trace-course-grade-prediction-2026, student-llm-interaction-taxonomy-review-2026, sc2r-counterfactual-recourse-educational-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, distilling-self-explaining-lm-learning-analytics-2026, lopez-pernas-llm-appropriate-student-support-2026, llm-agents-collaborative-problem-solving-simulation-2026, astra-multi-agent-tutoring-benchmark-2026, determinants-chatgpt-use-higher-education-2026, mejia-domenzain-ml-findings-teachers-blended-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, an-goel-self-directed-modeling-2026, schuetze-knowledge-tracing-forgetting-2026, zhang-ml-student-progress-programming-2026, learning-paths-patterns-learning-design-2026, pulla-parsons-problem-tool-2026, a4l-analytics-pipeline, league-ethical-governance-student-data-2026, learning-analytics-genai-secondary-writing-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026, akcapinar-ai-cheating-risk-lms-prediction-2026, thomas-breaking-learning-system-wall-2026, liu-course-integrated-ai-tutoring-rct-2026, kim-ai-embodied-learning-review-2026, liu-teaching-analytics-dashboard-2026, wang-yi-semantic-learning-analytics-moral-reasoning-2026, reding-discussion-boards-tam-ai-analytics-2026, wyszynski-genai-user-input-engineering-statics-2026, konca-digital-traces-critical-online-reasoning-2026, lluch-learning-analytics-self-regulation-2026, martinez-martinez-valuable-resources-feature-selection-2026, glandorf-discoagent-context-operationalization-2026, boujmiraz-student-performance-prediction-review-2026, borchers-writer-relative-pace-srl-writing-2026, peng-collaborative-learning-analytics-dashboards-2026, yucepur-student-facing-learning-analytics-indicators-2026, alj-bouayad-explainable-ai-lightgbm-shap-2026, singh-digital-solidification-learning-analytics-south-africa-2026, bucalon-applying-generative-learning-analytics-cycle-2026, polat-predicting-student-outcomes-open-high-2026, boulhrir-education-mapping-adaptive-learning-learning-2026, harrington-user-wants-needs-resistance-postdigital-2026, omarbekova-temporal-attention-hybrid-deep-learning-2026, yang-machine-learning-predictive-school-management-2026, ovtsarenko-forecast-student-dropout-risk-technical-2026, xu-evaluating-21st-century-competencies-postsecondary-2026, ren-fine-grained-causal-effect-estimation-2026, cohn-multimodal-methods-mmla-review-2026, sivenas-yolo-detector-baselines-scb-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習分析** —— 針對[[learners|學習者]]及其情境之資料的測量、蒐集、分析與報告，目的在於理解並最佳化學習。AI 已把學習分析從描述性儀表板，轉變為預測性與處方性系統。

## 值得思考的問題

- 多數人假設蒐集更多學習資料就會自動改善教育。分析唯有回饋到介入之中才有意義——否則只是描述或標記，並未改變學習。你在哪裡看過資料被蒐集，卻從未促成任何行動？
- 想像某個儀表板告訴你某位學生「有風險」——這是一個預測。這與教師或機構真正能執行、可據以行動的指引，差別在哪裡？單靠預測並不足夠。
- AI 已把這個領域從描述發生了什麼，推向預測將發生什麼，並指示下一步該做什麼。這三個世代中，你經歷過哪一個？其他世代又缺了什麼？
- 在一項研究中，三個不同的 AI 模型對同一批學生資料提出差異極大的支持方案，而分析指標與建議協助之間的連結大多薄弱。這對「直接採信 AI 的建議」意味著什麼？
- 學習分析處於隱私張力之中：資料越細緻，揭露越多——介入也越有力。對於自己或學生的資料該蒐集到哪裡，你會把界線畫在哪裡？又該由誰決定？

## 引言

## AI 強化的分析

- **預測性分析：** 對學習者互動資料套用[[machine-learning|機器學習]]來預測成果——從[[at-risk-students-ml-prediction|高風險辨識]]到[[knowledge-tracing|知識狀態估計]]。
- **驗證與預測同等重要。** [[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]指出，預測性知識狀態模型（BKT、BKT-with-Forgetting、AFM）在以完整工作階段歷程事後配適時看似準確，但在**以時間為基礎的交叉驗證**之下——亦即以先前的工作階段預測下一個工作階段，也就是分析實際部署的方式——它們會高估學習者表現、漏掉間隔／遺忘動態，並可能錯置練習條件的順序。對分析的告誡是：事後配適可能掩蓋[[longitudinal-research|縱貫]]資料上糟糕的前向預測效度，因此指標與儀表板模型應以逐步向前（walk-forward）的方式驗證。

- **驗證估計背後的題目—屬性對應。** 連結題目與屬性的 Q 矩陣是一項假設，而非資料：918 道分析性思考題目中有 14 道的登錄被駁回，修正後使一個虛假的知識狀態模式從 14.2% 降到 3.8%——因此精熟度分析應稽核其 Q 矩陣，而不只是檢視預測配適（[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang，2026]]）。
- **以[[curriculum-design|課程]]為錨的預測性分析：** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]在成果導向教育（OBE）中估計知識狀態，直接從 LMS 互動與達成資料追蹤課程成果，以 OBE 親和對應（課程—學程成果關係）建構概念連結，並以記憶增強網路建模跨成果影響。其在大學工程領域的即時資料上達到 89.81% AUC，勝過 DKT、DKVMN、EKT 與 SimpleKT，但在通用 ASSISTments 資料上僅具競爭力（而非更優）。
- **具行動窗口的可解釋進度預測：** [[zhang-ml-student-progress-programming-2026|Zhang、Jeffries & Koprinska（2025）]]以內容互動日誌特徵，預測大規模線上[[cs-education|程式設計]]課程中模組層級的學生進度，採用玻璃箱決策樹，準確率與黑箱模型相當（85–91%），並能在模組截止日前 7–8 天標示「未繳交」的退課結果——這是一個明確、即時的[[teacher-role|介入]]窗口，而非單純的風險標記；研究也提出探索性的類型學：未投入的高風險者、未投入但成功者，以及投入的高表現者。
- **這個領域的預測文獻實際包含什麼。** 一項涵蓋 2017 至 2024 年間 72 項研究的 [[meta-analysis-systematic-review|PRISMA]] 回顧發現，該領域多數在預測類別而非成績，機器學習被報告的次數約為深度學習的三倍，而隨機森林（31 次提及）與決策樹（30 次）是最常見的模型（[[boujmiraz-student-performance-prediction-review-2026|Boujmiraz、Darhmaoui 與 Drissi el Maliani，2026]]）。八項研究使用 OULAD，五項使用 UCI 資料集，且超過 74% 的資料集不到 4,000 筆實例，因此沒有任何演算法能在所有資料集上勝出，跨機構的泛化仍未受檢驗。

- **核准與否無法預測投入型態。** 在一門獲 GAI 支援的程式設計課程中，某個面向學習者的分析工具所產生的軌跡資料，把 27 位學生分成深度探索者、自我導向探索者與同儕導向探索者，另有末期的有限探索者型態；然而對助理的好感在各型態之間並無顯著差異（[[sun-gai-learning-analytics-behaviors-2026|Sun 等人（2026）]]）。
- **跨機構的聯邦式可解釋風險建模（2026）。** [[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch 等人（2026）]]把風險建模從單一機構預測推進到跨機構：透過聯邦學習在模擬機構上訓練多任務（表現 + 輟學）模型，使原始學生資料不必離開各機構。在受控的異質性下（標籤偏斜、類別不平衡、時間漂移、結構性缺失），模型維持排序準確度（OULAD AUC 0.918）與結構穩定的特徵重要性排序，但機率校準會漂移——使排序表現與機率可靠性脫鉤。對預警系統而言，這是個告誡：以閾值為基礎的介入可能需要逐機構校準；也支持同時從區辨力、校準、穩健性與可解釋性四個面向評估分析。

- **合成資料驗證是隱私保護分析的前提。** 對四個年度的讀書習慣世代（117-120 位學習者，為期十八週）的合成版本進行結構檢查，發現四個世代中有兩個的分割描述高度一致，而逐週變異則無一例外地低了 2.6 至 4.9 倍（變異係數 0.086-0.152，相對於真實世代的 0.399-0.539）。在二十五次驗證請求中，僅 36% 於合成試驗資料得到的發現能在真實資料上獲得確認（[[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake（2026）]]）。
- **訊號只落在目錄中的一小部分，而由選擇器決定是哪一部分。** 在一門課程的最終階段保留 286.91 項平均資源中的 20 項，把四類成果的準確率從早期約 50% 提升到後期約 70%——但只有在由遺傳搜尋挑選時才如此。一個由五個選擇器組成的投票集成，在早期與最後階段至少比全資源基線低 2%。遺傳選擇器則比該基線高出 5% 到 10%，並比投票選擇器高出多達 8%（[[martinez-martinez-valuable-resources-feature-selection-2026|Martínez-Martínez、Montoliu 與 Remolar（2026）]]）。核心的 `oucontent` 教材在兩種選擇中都居主導地位，然而投票選擇器約有一半的選擇來自這些教材，且只用到 20 種資源類型中的 10 種——因此哪些資源「重要」，是選擇方法的產出，而不是課程本身的屬性。
- **投入分析：** [[student-engagement|投入測量]]與[[engagement-intensity-learner-modeling|強度建模]]量化學生如何與 AI 系統互動。
- **完成率可能掩蓋投入的崩跌。** 在一項群體隨機分派的[[higher-ed|大學]]試驗中，課程整合式[[intelligent-tutoring|AI 家教]]並未改變作業繳交情況，平台參與卻大幅下滑——頁面瀏覽量下降 0.37 個標準差，活躍天數下降 0.51——因此真正有意義的分析訊號，是工具所排擠掉的活動，而不是維持平盤的完成率指標（[[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]）。
- **回饋分析：** [[teaching-feedback-classification-benchmark|回饋分類]]與[[ai-feedback-quality|品質評估]]分析學生所收到的回饋。
- **回饋作為教學的證據。** 一套[[rag|檢索增強]]流程把四個世代、6,072 筆評分回饋轉化為與課程對齊的錯誤型態，在 89.1% 的紀錄上與人類審閱者一致，而專家設計的分類法為 74.7%；教學團隊並運用這些型態提出課程修訂（[[hua-curriculum-aligned-feedback-rag-2026|Hua 等人，2026]]）。
- **網路分析：** [[misiejuk-cognitive-offloading-prompting-2026|共現網路分析]]與[[epistemic-emotions-collaborative-problem-solving|認識論網路分析]]揭示互動型態。
- **隱私張力：** 隨著分析越來越細緻、越來越由 AI 驅動，[[privacy|隱私]]顧慮也隨之升高。
- **學生資料的治理審查框架。** LEAGUE 提出六大支柱——合法性、[[equity-in-ai-education|公平]]、能動性、治理、效用與設計即倫理——把 FERPA 與 GDPR 遵循視為底線，並建議在模型漂移時定期重新評估（[[league-ethical-governance-student-data-2026|Varadaraju & Vijayakumar（2026）]]）。

感測與凝視分析是餵養同一批學習者模型的第二類工具家族，運用眼動追蹤、EEG、皮膚電活動與心率來估計注意力、投入與[[cognitive-load-theory|認知負荷]]（[[sensor-and-gaze-analytics|感測與凝視分析]]）。其效度與知情同意問題比軌跡資料更嚴峻，因為測量屬於生物特徵，而從身體到心智狀態的那一步是一種詮釋。

**要為課程的並行性建模，而不只是序列。** TRACE 給一學期中的每門課程相同的位置編碼，並聯合預測課程與成績，把成績預測誤差降到 0.1339 MAE——相較於僅用成績的 transformer 降低 46.4%——資料來自十年的機構紀錄（[[trace-course-grade-prediction-2026|Savala（2026）]]）。

**互動資料首先是表徵問題，其次才是建模問題。** [[taufer-human-ai-interaction-haidl-2026|Taufer 等人（2026）]]把每一次人機交流視為一筆結構化紀錄，承載促成該請求的計算、請求、回應、使用者的回饋，以及隨後的執行，而不是一個孤立的提示。在 35 位學生的部署中、140 組學生—作業配對裡，單看互動次數與成功執行的儲存格相關為 r = 0.12；而同一個呼叫可能視周遭狀態而定，是錯誤復原、下一步、概念檢查或驗證。三十七組雖有存取權卻完全沒有互動，因此日誌中沒有 AI 使用，不能讀成沒有需求。

## 學習分析循環

學習分析的典型框架是一個循環：學習者活動產生資料，資料經處理轉化為測量與指標，再轉譯為**介入**——而介入又回饋到學習者活動，閉合迴路。介入這一步正是分析有別於單純的監控或預測之處：少了它，分析只會描述與標記，永遠不會改變學習。這個循環是理解 AI 工具（儀表板、回饋產生器、處方性推薦系統）位於流程何處、自動化了哪一步的組織框架。

**指標之前的那一步——決定哪些軌跡能操作化一個構念——可以委派，但結論不能。** 名為 DiscoAgent 的 [[agentic-ai|LLM 智慧體]]會瀏覽學習環境及其日誌，記錄任務要求、鷹架與介面限制，然後為一份構念清單寫出指標規格與 Python 實作（[[glandorf-discoagent-context-operationalization-2026|Glandorf et al. (2026)]]）。在六個情境、1,064 名學習者中，它正確回答了專家編排的情境問題中的 92.6%，專家判定其 72 個指標中有 86% 與構念相關，其中 53% 主要由構念驅動。限制在於證據而非情境：58% 的相關指標引發了證據忠實度的疑慮，最常見的是軌跡過濾器過窄或過寬，而十位專家對生成程式碼（在該場次的量表上為 3.6 至 4.2）的信任高於對構念判斷（3.2 至 3.1）的信任。

兩個程式代理拿到同一份課程資料與三份規格書，各自建出可用的儀表板，而兩者都新增了一個規格未要求的風險欄位：On Track、Monitor 與 At Risk。該欄位是在合併六個 CSV 檔的程式碼中建立的，因此它先於每一張圖表，而介面審查永遠不會遇到設定其閾值的規則（[[bakharia-hidden-inference-agentic-dashboards-2026|Bakharia，2026]]）。

面向學習者的儀表板，其好壞取決於觸及範圍：在香港一項 9 年級[[writing-education|寫作]]研究中，提示分類器達到 0.757 的 macro F1，46 位學生中約三分之一開啟過三個 GenAI 使用儀表板，而各組在抄寫與學習導向[[prompt-engineering|提示]]上的差異並不可靠（[[learning-analytics-genai-secondary-writing-2026|Fong 等人（2026）]]）。

分析可以在學生接觸作業之前先稽核作業。在四場共 26 位 STEM [[undergraduate-education|大學部學生]]的焦點團體中，對討論區的[[technology-acceptance-model|知覺有用性]]取決於提示的認知要求，而非平台；因此設計上的回應是給教師一個儀表板，能分類草擬的提示並建議修訂（[[reding-discussion-boards-tam-ai-analytics-2026|Reding、Gartner 與 Nugent，2026]]）。[[ai-detection|偵測]]則有鏡像的盲點：把 5,000 多個提示與 572 題題庫比對，有 121 個通過 75 的相似度門檻，人工審查確認其中 74 個為尋求解答，因此逐字抄寫看得見，改寫則看不見（[[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski、Barry 與 Dosse，2026]]）。

對[[qualitative-research|質性]]資料做頻率編碼是切入點，不是定論：在一項十人研究中，有些講師把頻率編碼讀成有效的切入方式，另一些則警告它會掩蓋罕見卻關鍵的回應，因此設計上讓每個彙總檢視都連回學生的逐字文本（[[wordstream-glass-learning-analytics|Nguyen 等人（2026）]]）。

## 從描述到介入

- **證據基礎還不是介入證據。** [[learning-analytics-genai-learning-design|Rienties、Divjak 與 Law（2026）]]綜合學生、學科、教育者與機構四個層級的四項研究，發現該領域以橫斷面、[[self-report-measures|自我報告]]、論述取向與專家判斷的設計為主，並呼籲進行能檢驗因果機制與較長期、分布性成果的介入研究。
- **介入類型不可互換。** 一項涵蓋 39 項實驗與準實驗研究的 PRISMA 回顧發現：提示（prompts）連結到[[self-regulated-learning|自我調節]]與知識成果，線索（cues）連結到注意力歷程，輕推（nudges）連結到行為投入，因此介入應依其所針對的成果來選擇（[[rako-prompts-cues-nudges-systematic-review-2026|Rako、Šimić 與 Rienties，2026]]）。

**隨機鼓勵設計提供了因果錨點。** 在 ASSISTments 上的一項隨機鼓勵實驗中，[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|Lim、Heffernan & Sales（2025）]]隨機提示新加入平台的老師，在建立作業後查看作業報告。
在 330 位教師的分析樣本中（156 位對照組、174 位鼓勵組；281 位用於加值分析），查看第一次作業報告顯著提高了下一次作業的完成率（Anderson-Rubin F = 4.092，p = 0.044）——整體至少提高 2 個百分點。
在學生數低於 44 人的班級中，增幅至少為 24.5 個百分點（AR F = 7.475，p = 0.007）；然而 121,890 份作業中僅 54.0% 的報告被查看，起始與加值成果則沒有變動。同一平台的資料也承載了該領域最大的閉環評分案例：[[johnson-student-ratings-automatically-generated-questions-2025|Johnson 等人（2025）]]分析 5,214,211 次學生—問題會話，其中倒讚（每 1,000 次 2.00 次）與生成器控制的特徵相關，且學生層級變異主導了問題層級變異（BIC 101,572.9 對 123,342.0）。

這個領域的三個世代是描述性（發生了什麼？）、預測性（將發生什麼？）與處方性（我們該做什麼？）。AI 促成了處方性層次——能直接觸發[[feedback|教學介入]]的分析。一個關鍵前沿是**可行動性落差**：[[sc2r-counterfactual-recourse-educational-2026|SC2R（Le、Abel & Laforge 2026）]]指出，單靠預測不足以支持決策，而反事實補救唯有在建議於語意上可行且可由機器檢核時，才具有運作上的意義——受時機、預算、不可變性與可得性所約束，並透過 SHACL 驗證，而不只是模型上有效。這把該領域從風險分數推進到機構真正能落實的建議，同時保留[[human-in-the-loop-ai|人類監督]]。

對處方性層次的直接實證檢驗來自[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人（2026）]]，他們要求三個 LLM 為 4,500 個[[simulating-students|合成學生]]情境推薦支持方案。

另一項互補的、以教師為中心的檢驗，探討分析如何進入課堂，出自[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain 等人（2026）]]，他們設計了一套學習分析儀表板（DashED），在兩種混合情境中向教師傳達由 ML 推導的[[self-regulated-learning|自我調節學習]]型態。其 100 位教師的研究顯示，分析的*呈現方式*本身就是行動的障礙：教師系統性偏好較簡單、較傳統的圖表（長條圖、圓餅圖），即使較複雜的設計（例如熱圖）能帶來更豐富的洞見；而較高的[[visualization|視覺化素養]]能預測更深入、更細緻的詮釋（例如更多教師能辨識時間序列資料中的趨勢）。就群組比較而言，教師偏好疊合而非並置，也偏好全資訊圖形而非明確的差異編碼。教師提出的行動，取決於所表徵的內容與其[[teacher-role|教師角色]]層級，而非圖表類型——大學教師偏好每週測驗與課程層級的調整，技職教師則提出直接、個別化的教練——因此處方性這一步，既取決於分析如何被視覺化，也取決於模型本身。他們的發現帶有告誡意味：LA 指標與建議支持之間的相關大多薄弱，同一名學生的建議在不同模型間差異極大，而支持往往不論誰最需要都會被分配。作者結論認為，當前 LLM **尚不足以作為大規模學生支持的可靠處方性模型**，並再次強調處方性這一步仍需驗證、[[llm-training-and-fine-tuning|微調]]與人類監督，而不是即插即用的自動化。

分數之後的那一步——誰獲得支持，以及支持是否被分配到需要的地方——屬於[[student-support-and-success|學生支持與成功]]，那裡承載了處方性層次所餵養的關懷、轉介與分配證據。

誠信結果也進入同一個預測層次。[[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar（2026）]]以前八週的 [[video-education|Moodle 與影片播放器]]軌跡，預測 AI 輔助作弊風險，以邏輯迴歸達到 AUC 0.763，並主張這個訊號之所以可用，正因為它在考試之前而非考試期間出現。
一條互補的路線則針對分析本身的*詮釋*。[[factria-responsible-institutional-analytics-2026|Marques 等人（2026）]]的 FACTRIA 框架整理了指標背後的偏誤因素——流程、機構、課程與人口統計——而一個[[reflection|促發反思]]的聊天機器人，把 11 位利害關係人每案考量的子因素從 1.41 提高到 3.45（d = 2.15），使他們從直接解讀轉向有條件的解讀。

- 為回饋而蒐集的軌跡，與為成績而蒐集的軌跡，是不同行為：學習者一旦知道紀錄可能被評分，就會管理它顯示出什麼，因此日誌所測量的，既是學習，也同樣是學習的呈現（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura，2026]]）。

[[lluch-learning-analytics-self-regulation-2026|Lluch Molins 與 Lindín Soriano（2026）]]發現，學生期待教職員與機構對高風險分析採取行動的程度，高於他們期待自己用同一批資訊做決定，這指向一種期待落差，出現在分析被呈現為自我調節支持的時候。

- **面向家庭的分析是一個不同的利害關係人問題。** 與 16 位[[secondary-education|國中]]學生及 10 位[[parents-and-families|照顧者]]的設計工作坊與訪談發現，精熟度長條圖若未連結到具體的支持決定，能給照顧者的指引很有限，而學生希望能控制照顧者參與何時被啟動（[[borchers-family-learning-analytics-homework-2026|Borchers 等人，2026]]）。因此同一個進度訊號，對一位家庭成員支持的是監控，對另一位則是目標修訂，這是可行動性問題，而不是視覺化問題。

## 方法與網路分析

網路方法是學習分析的核心：[[network-analysis|轉移網路分析（TNA）]]為學習者行動的時間序列建模（例如[[conversational-ai|聊天機器人]]鷹架寫作中的修訂與對話迴圈），而[[network-analysis|認識論網路分析（ENA）]]描繪各編碼／構念如何在活動中共同出現——兩者合起來揭示學習與學習者—[[student-ai-interaction|AI 互動]]的*過程*，而不只是其產物。（[[penny-transition-network-analysis-efl-writing-2026|Woollaston 等人，2026]]）（[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]）

- **在自主建模中對點擊流做分群。** [[an-goel-self-directed-modeling-2026|An、Hammock & Goel（2025）]]結合[[pedagogical-patterns|活動序列]]分析、階層分群與馬可夫鏈模型，分析 315 位線上學習者在 VERA 中建構 822 個生態模型的點擊流，把九個細微的、以轉移為基礎的行為叢集，濃縮為三種較大的型態（觀察、建構、探索）。其研究顯示，結合序列分析與馬可夫鏈建模，即使在完全沒有人口統計或情境資料的情況下，也能在非結構化的[[self-directed-learning|自主學習]]任務中發掘有意義的行為。

- **合併相關會高估軌跡所能預測的內容。** 在 424 位大學生瀏覽工作階段的 576 組模型設定中，跨任務合併的相關中位數比任務內相關高出 0.169，因此高合併相關所排序的是學生面對哪一項任務，而不是該學生表現得多好（[[konca-digital-traces-critical-online-reasoning-2026|Konca & Mehler（2026）]]）。

- **LA 與 GenAI 以不同方式形塑學習設計（2026）。** [[claassen-learning-analytics-genai-learning-design-2026|Claassen 等人（2026）]]對 11 場講師焦點團體運用 ENA，比較學習分析與[[generative-ai|生成式 AI]]如何影響[[learning-design|學習設計]]的決策。LA 討論聚焦於情境資訊、課程層級設計與創造性[[problem-solving|問題解決]]（以 LA 診斷投入並鎖定支持），GenAI 討論則聚焦於[[assessment|評量設計]]與為學生[[self-determination-theory|自我決定]]而設計（以 GenAI 發想與發展評量）。情境與[[creativity|創造力]]在兩者中都是核心——這提醒我們，分析唯有在[[pedagogy|教學]]情境與講師自主性之內，才能影響設計。
- **當構念是社會性的，對話勝過融合；而最佳來源因構念而異。** 與其最大化模態，一項 LAK26 研究比較[[collaborative-learning|協作]]建模片段上的五種特徵配置，發現純文字嵌入整體最強（平均 ROC AUC 0.650，95% CI 0.615 至 0.685），優於文字加日誌（0.613）與文字加日誌再加情境視窗（0.623）。日誌單獨為 0.526，對一個社會性構念而言接近隨機，然而它是唯一能改善反思偵測的來源（0.5862）；規劃則取決於周遭的對話，而非環境軌跡。特徵選擇是關於構念的主張，不是預算決定（[[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang 等人，2026]]）。
- **行為軌跡不是認知狀態的測量——對特殊需求學習者尤其如此。** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou 等人（2026）]]警告，互動軌跡（任務時間、重複錯誤、[[help-seeking|求助]]、不規則進展）可以幫教師定位學習者需要支持之處，但並非內在狀態的透明測量：反應緩慢可能反映審慎思考、語言處理、分心、無障礙設計不足或技術困難。「演算法不應僅憑行為資料就推斷執行功能缺陷或診斷身分」——分析作為專業評量與學習者對話之中的一項資訊來源，才站得住腳。

- **設計分析：挖掘規劃中的活動序列，而非軌跡（2026）。** [[learning-paths-patterns-learning-design-2026|Divjak、Svetec 與 Horvat（2026）]]對一個開放學習設計工具中 554 門課程所規劃的 29,064 個教學活動的*設計*序列，套用馬可夫鏈與序列樣式探勘。轉移矩陣在「評量→討論」達到峰值（0.332），自我轉移主導了「練習」（0.317）與「習得」（0.292），最強的連續規則是「習得→評量→練習→練習」（信心 0.743，提升度 1.449），而最頻繁的四步路徑是「習得、練習、練習、評量」（120 次）。討論與評量是最易到達的類型，生產則最遙遠且零散。這項研究提醒我們，學習分析不必從 LMS 軌跡開始：設計階段的資料可以在任何學生到來之前，揭露一門課程的教學語法；不過作者強調，與翻轉、探究式或[[project-based-learning|專題導向]]設計的相似性，並不構成意圖的證據。

- **可自我解釋的蒸餾 LLM（2026）：** 一套兩階段流程把黑箱學習分析估計器及其事後詮釋，蒸餾成一個小型、開放權重的[[llm|LLM]]，同時回傳個體層級的估計與自然語言解釋。以忠實性為先的稽核評估敘述是否與其所描述的歸因相符；[[simulation|模擬]]顯示在具神諭導師的情況下可近乎無損地還原（r > .90），為分析提供一條更透明、可部署的路徑（[[distilling-self-explaining-lm-learning-analytics-2026|Pan 等人，2026]]）。

- **以 LA 為基礎之教育介入的促能因素（2026）。** [[learning-analytics-to-educational-interventions-2026|Svetec、Divjak & Kadoić（2026）]]透過 Delphi + AHP + SNAP，辨識並排序七項可信賴 LA 教育介入的促能因素：[[governance|機構]]策略導向、教學與其他[[research-methods-aied|研究]]基礎、可用資源、教學支持、倫理與資料治理、利害關係人參與，以及品質保證。機構策略導向排名最高（且對其他促能因素影響最大），可用資源居次。[[trust|可信賴性]]（倫理遵循、透明／無偏演算法、教學效度）被定位為前提，缺少它，以 LA 為基礎的介入便不具意義。
- **LLM 互動深度可預測任務品質，但不能預測回想（2026）。** [[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]把回合層級的 LLM 對話遙測（深度／量／節奏）連結到[[learning-gains|學習成果]]：尋求解釋的「深度」能獨立預測另行評分的任務品質（β = 6.27），卻不能預測立即回想——這種「精緻化驅動的理解」與「提取驅動的鞏固」之間的解離，對 LA 中如何測量與評估[[llm|LLM]] 互動具有意涵。

- **缺少共通的互動單位。** 33 項研究的 46 種分類沒有共通的元特徵——相似的標籤指稱不同現象——因此該回顧提出以*互動事件*（一次有目標、有界的交流）作為將對話與技能習得相關連的單位（[[student-llm-interaction-taxonomy-review-2026|Borchers、Jansen & Weidlich（2026）]]）。
- **為學習分析模擬協作論述。** [[llm-agents-collaborative-problem-solving-simulation-2026|Fang（2026）]]使用微調過的、參與者專屬的 LLM 代理來重現協作問題解決對話，並以認識論網路分析驗證（ENA 距離 0.17，置換檢定 p = 0.65）。此法為學習分析研究者提供可擴展的方式，在無須蒐集新的人類資料下，生成真實的協作論述，以研究互動動態、發言輪替與主題編碼軌跡。
- **開放、可重現的資料與可軌跡化的分析。** [[astra-multi-agent-tutoring-benchmark-2026|ASTRA]] 釋出一套合成[[benchmark|基準]]，具備可軌跡化的結構（N=540；360 個工作階段；1,440 個事件），用於分析協作程式設計中的互動與參與平衡。日誌與軌跡資料是這類文獻中[[self-report-measures|自我報告]]的天然對照：同一個構念經常被測量兩次，一次靠詢問，一次靠觀察，而兩者未必一致。另外，一套結合 SHAP 分析的探索性 ML 框架，辨識出與大學生預期學術性 ChatGPT 使用最相關的學習構念，並以[[explainable-ai|可解釋性]]為優先（[[determinants-chatgpt-use-higher-education-2026|Verma 等人，2026]]）。
- **可重用的分析基礎設施，僅在自家驗證（2026）。** [[a4l-analytics-pipeline|Bai 等人（2026）]]透過更改設定值而非程式碼，重現了三套 Georgia Tech AI 助理已發表的研究發現；不過該主張建立在對既有單一機構資料集的再分析之上，而唯一的能力擴充是由內部人員完成的。

## 連結

學習分析連結到[[knowledge-tracing|知識追蹤]]（核心分析技術）、[[formative-assessment|形成性評量]]（分析驅動的評量）、[[student-modeling|學生建模]]（分析所填充的學習者表徵）、[[privacy|隱私]]（[[ethics|倫理]]約束），以及[[edtech-platform|教育科技平台]]（分析部署之處）。由於處方性分析越來越常在[[simulating-students|模擬學習者]]上被評估——以合成學生世代在受控試驗中取代真實世代——學習分析也連結到學生模擬。它是[[learning-environments-as-systems|學習環境即系統]]所汲取的傳統之一，而它所閉合的迴路，正是該立場要求與上一層級對齊的迴路。

- **儀表板讓什麼可見，決定了教師對什麼採取行動。** [[ai-supported-lecturer-decision-making-2026|Köroğlu 等人（2026）]]回顧 27 項實證研究（2016–2025），建構出 AI 支援講師決策的社會技術分類，涵蓋八種決策類型：教學、課程、評量、回饋、學習環境、情緒、行政與倫理。學習分析儀表板是最常被報告的系統，而編碼顯示支持集中在行為文本與日誌資料所能提供資訊的教學、回饋與評量決策；情緒、倫理、課程與學習環境決策則鮮少獲得支持。作者把這讀成一種注意力效應，而非能力限制：因為這些系統讓學生的行為資料變得可見且可行動，動機、[[metacognition|後設認知]]、情緒與環境等顧慮，就落在資料所邀請講師考量的範圍之外。

- **把 AI 分析轉化為課堂對話，本身就是一種教師技能。** 在四堂中學[[math-education|數學]]課中，一位教師的 47 次全班編排，透過選擇與排序學生的論據，把儀表板輸出轉化為集體論證；該研究並命名了四種反覆出現的類型（[[ai-integrated-math-argumentation-teacher-noticing-2026|Lee、Park 與 Lee（2026）]]）。

- **減輕教師負擔的分析，不等於減輕學習者負擔的分析。** 在一項涵蓋 23 項[[embodied-learning|具身學習]]中 AI 研究的文獻回顧裡，40 個角色標籤中有 62.5% 屬於感測角色，負責評估動作、軌跡或成品——這些工作原本落在教師身上——而作者警告，教師工作量的減少不應被讀成學習者負擔的減少。他們的理由是這類編碼根本上能顯示的東西有限：記錄一個系統執行什麼功能，並未說明它對學習者的影響，因此角色頻率無法判定該系統是卸載了認知，還是深化了認知（[[kim-ai-embodied-learning-review-2026|Kim 與 Han（2026）]]）。

流程層級的儀器化是描述層次的再下一步。[[pulla-parsons-problem-tool-2026|Prol 等人（2026）]]擴充了一個[[open-source|開源]] Parsons 問題平台，把每一次區塊放置、移除與提交記錄為時間序列軌跡，讓每次提交搭配逐區塊正確性著色與嘗試歷程，並可選擇讓軌跡通過一條[[llm|LLM]] 流程，標記反覆出現的困難型態供講師審閱。在 68 位高年級 Java 軟體設計課程學生與 36 位入門 Python 課程學生中，分析都浮現同樣三項困難——選錯例外類型、以 `return` 取代 `throw`，以及控制流程順序錯誤。正確性與嘗試次數無法揭露它們，因為它們回答的是排列*是否*正確，而非*過程是什麼*。AI 扮演的是[[teacher-role|講師]]的詮釋者，而不是學生的評分者，其輸出被定位為關於某個班級困難的可審閱假設，而不是成績。

- **學習系統之牆：日誌資料無法跨平台類推。** MATHia、i-Ready 與 IXL 連基本構念——「一次嘗試」、「一次提示」——的定義都不同，因此模型無法在它們之間移轉。一項進行中的回應從影片端切入問題：一條 Gemini 流程把家教螢幕錄影濃縮為單一腳本轉錄，並與原生 MATHia 日誌對齊作為地面真值。影片能還原而任何單一資料流都做不到的，是白板[[scaffolding|鷹架]]、在外部工具中無聲的計算機操作，以及原生日誌簡化為「閒置」的鏡頭外情境。時間錨定、時鐘漂移，以及把平台事件與其他學習歷程分離，仍是未解的挑戰。（[[thomas-breaking-learning-system-wall-2026|Thomas 等人，2026]]）
- **互動日誌可能輸給一個常數基準。** 來自 16,851 次 LLM 家教交流的學期層級特徵，僅比作業分數的中位數預測器好 0.114 分，區間跨越零，且 62.1% 的誤差落在最低四分位（[[llm-tutoring-interaction-predictive-value-2026|Dong 等人（2026）]]）。

儀表板與預警系統集中了[[automation-bias|自動化偏誤]]的風險：一個標記宣稱了一項判斷，而人可能因為它存在而接受，不是因為它被查核過。

在固定[[multimodal|多模態]]指標、僅加上敘述性解釋的情況下，職前教師的詮釋（η² = 0.166）與意義建構（η² = 0.220）都提高了，可據以行動的轉化卻沒有變動——瓶頸在詮釋層，不在資料（[[liu-teaching-analytics-dashboard-2026|Liu 等人，2026]]）。

**當教師能改變學生的作品時，儀表板才會改變實務。** 三位中學數學教師在同一項任務上使用同一個互動式儀表板，每次都遵循同一套順序——檢視提交、介入、促使反思——卻朝向不同目的：集體驗證、學生導向的測試，以及教師導向的確認（[[rohana-touma-dashboard-formative-assessment-mathematics-2027|Rohana-Touma & Olsher，2027]]）。讓他們的實務有別於一般分析的，是可編輯性。教師可以改動學生的提交，在一幅旨在呈現「正方形性」的圖形上加上一個矩形，把它投影回去，於是把學生推理的展示，變成全班必須回應的反例。只把推理視覺化的分析層，會讓介入只能靠教師當場即興。

## 對實務的意涵

- 教師在依高風險標記行動之前，可以先問是哪一條規則產生它的，因為程式代理在每一張圖表之前就插入了一個，而審查從未觸及閾值。
- 管理者可以要求查看進度模型在訓練之後所蒐集資料上的準確率，因為事後配適會美化一個必須預測下學期的儀表板。
- 教師可以讓以百分比為基礎的彙總與其所計數的留言只差一次點擊，因為頻率表會掩蓋罕見但影響重大的回應。
- 教學設計師可以讓教師在螢幕上改動一份提交，並把它當作反例送回去，因為只展示推理的儀表板會把介入留給即興。
- 管理者可以在檢查校準之後，為各機構分別設定預警閾值，因為聯邦式風險模型維持了排序，機率估計卻會漂移，單一固定切點無法通用。
- 管理者可以在購買儀表板之前先訂定分析策略，因為在可信賴介入的促能因素中，機構策略導向的排名高於資源。

## 常見誤解

- **「知識狀態估計的效度承襲自資料。」** **連結題目與屬性的 Q 矩陣是假設，不是資料**：**918 道分析題目中有 14 道**的登錄被駁回，意味著對應本身需要裁定。驗證對應是一個步驟，不是形式。
- **LLM 對照具名學習策略閱讀點擊流。** [[radmehr-clicksight-clickstream-learning-strategies-2026|Radmehr 等人（2026）]]架設一條[[llm|LLM]] 流程，在學生的軌跡中定位某項策略的證據、判斷遵循程度，並引用判斷背後的動作；在較難的模擬中整體品質達到 0.735，而平坦基準為 0.704。
- **「分析需要點擊流軌跡。」** 知識狀態可以在成果導向教育中，**直接從 LMS 互動與達成資料追蹤課程成果**來估計，運用 OBE 親和對應——機構紀錄本身就提供了訊號。
- **「沒有行動窗口的預測是有用的。」** 進度預測唯有**可解釋並搭配行動窗口**時才最可用：[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 與 Koprinska（2025）]]預測模組層級成果，這是顧問能據以行動的形式，不同於一個原始分數。

語意分析只有在類別定義得足夠嚴謹、足以評分時，才能對推理評分。在一場五小時、90 位學生的 AI 倫理模組中，人類編碼者在 1,094 個意義單元上達到 Krippendorff α = 0.82，而人機協作分類器在 17 個議題與解方類別上達到 macro-F1 = 0.83 [0.78, 0.87]，在最小的類別上降到 0.68（[[wang-yi-semantic-learning-analytics-moral-reasoning-2026|Wang & Yi（2026）]]）。單組前後測設計無法把觀察到的增益歸因於該模組。
