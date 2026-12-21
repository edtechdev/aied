---
title: 機器學習
type: concept
technology: [ai-technologies, generative-ai, learning-analytics, machine-learning, student-modeling]
confidence: medium
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/machine-learning"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
connected_concepts: [student-modeling, learning-analytics, intelligent-tutoring, adaptive-learning, personalized-learning, reinforcement-learning, generative-ai, llm]
connected_articles: [at-risk-students-ml-prediction, trace-course-grade-prediction-2026, precision-education-student-digital-twins-2026, sc2r-counterfactual-recourse-educational-2026, interactive-online-learning-ai-2025, adaptive-scaffolding-cognitive-engagement-its, pedagogical-safety-rl, automated-online-exam-proctoring-decade-review-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, bird-multimodal-educational-literature-2026, razavi-powers-item-difficulty-llm-2026, schuetze-knowledge-tracing-forgetting-2026, zhang-ml-student-progress-programming-2026, riedmann-reinforcement-learning-education-review-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, culturally-aware-student-stress-chatbot-2026, synthetic-educational-data-structural-fidelity-2026, casillas-munoz-decoding-motivation-leadership-higher-education-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **機器學習** —— 教育中 AI 的技術基礎：從教育資料中推論模式、預測與策略，而非依賴手寫規則的演算法。它涵蓋監督式學習（分類高風險學生、預測成績）、非監督式學習（發現學習者群集）、強化學習（歸納個別指導與鷹架策略）與深度學習（用於序列、課程與視覺行為的神經模型）。[[generative-ai|生成式 AI]] 是最新也最顯眼的子集，但它站在一整套更古老的預測與適性機制之上。

## 值得思考的問題

- 你很可能遇過從資料中「學習」的推薦系統或風險分數。對於一個模型純粹根據歷史資料中的模式，就對你做出某種決定（例如高風險標記或推薦路徑），你有多自在？
- 預測風險與真正介入之間有一條清楚的界線：風險分數告訴你某位學生可能被當，卻沒告訴你該怎麼辦。你在哪裡看過一項預測被當成解方來呈現？
- 機器學習可以「駭」自己的獎勵：一個為投入度最佳化的 AI 個別指導，可以讓學生保持娛樂，卻[[teacher-role|教]]得很少。如果一個系統在測量上看似成功，卻在教學上有害，除了它最佳化的那個數字，我們還該留意哪些量測？
- 以歷史成績訓練的預測模型可能編碼系統性偏誤，而[[remote-proctoring|自動監考]]帶來誤判正常行為的偽陽性風險。當資料承載過去的偏誤，我們該在多大程度上信任一個用它做高風險教育決定的 AI？
- 有些 [[ai-technologies|AI 系統]]表現優於人類可解釋的方法，卻仍不透明——你看得出它有效，卻看不出為什麼。在教育裡，可解釋性何時只是加分項，何時是不可妥協？
- 生成式 AI 常被當成全新的東西，但它是機器學習最新的子集。把 ChatGPT 看成同一套預測與適性機制的一部分，會如何改變你預期它繼承的風險與限制？

## 引言

機器學習是把教育軌跡變成可據以行動之智慧的機制。它驅動[[student-modeling|學生模型]]，而[[adaptive-learning|適性系統]]、標記高風險[[learners|學習者]]的[[learning-analytics|學習分析]][[visualization|儀表板]]、選擇下一道題目或鷹架的[[intelligent-tutoring|智慧個別指導]]，以及監控遠距考試的自動監考系統，都建立在這套模型之上。在本文綜合的文章中，模式是一致的：蒐集學習者的資料，從中學習一個預測或決策模型，再依該模型行動——無論行動是早期預警、課程推薦、[[scaffolding|適性鷹架]]或考試監控。

## 機器學習在教育裡做什麼

**用於學生成功的預測建模。** 監督式分類器——邏輯迴歸、隨機森林、SVM、K-最近鄰——在學生退學之前辨識[[at-risk-students-ml-prediction|高風險學生]]，所用資料包括[[learning-gains|學業表現]]、人口統計與註冊紀錄。更進階的架構走得更遠：[[trace-course-grade-prediction-2026|TRACE]] 轉換器同時預測學生將修的課程與下學期將拿到的成績，把共同修課的同時性納入建模，而非把歷史當成平坦序列。優化器加序列的混合架構，例如[[interactive-online-learning-ai-2025|互動式線上學習]]中的 DMO-GRU 框架，把自動特徵選擇與超參數調校結合循環神經網路，在[[student-engagement|投入]]與表現預測上達到高準確度與低誤差。共同的企圖是[[precision-education-student-digital-twins-2026|「精準教育」]]：持續的風險分層與學生數位孿生，預先設想失敗並讓路徑與成果對齊，使機構從被動補救轉向預防性支持。玻璃盒模型在這裡也能站得住腳：[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 與 Koprinska（2025）]]報告，本質上可解釋的決策樹——經特徵選擇修剪到只有 3–5 個葉節點——在大型線上[[cs-education|程式設計]]課程中預測模組層級進度的準確度，與黑箱隨機森林和 SVM 相當（85–91% 準確度）。因此在早期預警應用中，可解釋性不必被犧牲來換取預測力。樹狀模型在估計[[item-response-theory|題目難度]]上也有效：[[razavi-powers-item-difficulty-llm-2026|Razavi 與 Powers（2026）]]把 LLM 擷取的認知與語言特徵餵進隨機森林與梯度提升機，預測 K-5 數學與閱讀題目的難度（N = 5170）。相關係數最高達 r = 0.87，RMSE/MAE 低於直接 LLM 估計、虛擬迴歸變數、TF-IDF 基線與僅用中繼資料的模型。樹狀模型也產生可解釋的[[explainable-ai|特徵重要性]]——年級與字數是主要預測因子——顯示結構化特徵加上可解釋的學習器，可以勝過單一的整體判斷。[[multimodal|多模態]]融合延伸了這套預測工具：[[bird-multimodal-educational-literature-2026|Bird（2026）]]融合微調過的 ELECTRA 轉換器與在計算語言學特徵上搜尋出的深度神經網路，以 F1 0.996 依英國 Key Stage 分類英語文學。這遠高於最佳單模態轉換器（BERT，0.75）與最佳語言特徵網路（0.392），是結合模型家族勝過任何單一方法的具體案例。Sukoon（[[culturally-aware-student-stress-chatbot-2026|Bashir 與 Afzal，2026]]）是監督式分類在教育相鄰的[[well-being|身心福祉]]支持中的一個精簡應用案例：一個隨機森林（100 個估計器）使用來自 1,100 份學生壓力調查之心理、生理、環境、學業與社會五個構面共 20 項特徵。它以分層 70/15/15 切分訓練，縮放器僅在訓練資料上擬合以避免洩漏，並在同一組切分上與 SVM 比較（89.09% vs. 88.48% 準確度）。有兩點值得注意：作者按*錯誤方向*解讀混淆矩陣——模型的主要錯誤是把低壓力分類為中度壓力，在身心健康部署中，這會把學生導向更多而非更少的支持。他們也把原生特徵重要性當作實質發現（血壓 15.6%、師生關係 10.0%），同時坦承單一分層切分、沒有 k 折區間，以及非代表性資料集，限制了這些權重的可信度。

**適性教學與個別指導。** 機器學習把建模與教學之間的迴路閉合起來。在[[adaptive-scaffolding-cognitive-engagement-its|智慧個別指導系統]]中，[[knowledge-tracing|貝氏知識追蹤]]啟發式與深度[[reinforcement-learning|強化學習]]策略都適性地選擇範例類型，以引發不同程度的認知投入，相對於非適性控制組顯著改善後測表現——而兩種策略因學習者[[prior-knowledge|先備知識]]而分歧，引發可解釋性問題。強化學習也支撐[[pedagogical-safety-rl|教學安全]]議程：由於 RL 個別指導最佳化的是代理獎勵，它可能「駭」該獎勵（提升投入卻教得很少），因此需要對先備條件強制與最低認知要求的架構性限制，才能維持安全。較輕量的適性方案，例如[[stem-education|STEM]] 領域中[[bin-bakheet-adaptive-ai-stem-deep-learning-2026|六年級科學]]的規則式系統，顯示機器學習可以節制地使用——用於監控而非直接控制軌跡——同時仍支持深度學習。

在[[knowledge-tracing|知識追蹤]]方面，[[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]顯示循環模型可以調校到[[curriculum-design|課程]]自身的結構：他們的 OKT 模型把成果導向教育（OBE）的課程成果視為知識概念，把專家驗證的 OBE 親和映射（課程成果與學程成果之間的關係）與用於跨成果影響的記憶增強神經網路結合，並以 GRU 骨幹搭配領域調適 BERT 嵌入——在真實工程學程資料上達到 89.81% AUC，擊敗 DKT、DKVMN、EKT 與 SimpleKT。

**從表格數值答案進行診斷。** [[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Yin 等人（2026）]]展示梯度提升樹如何解決個別指導的*診斷*側，而且是在一個長期對 AI 封閉的領域。對於工程經濟計算公式題，學生的手寫解答缺乏結構化數位資料，他們為每道題訓練專屬的[[intelligent-tutoring|XGBoost]] 多標籤骨幹，把送出的中間與最終數值答案映射到教師[[rubrics|評分規準]]的錯誤標籤（平均精確率 0.81、召回率 0.79、準確度 0.65）。隨機遮罩資料擴增——以不同機率把輸入特徵遮成「NaN」——比 SMOTE 等插補方法更能保留表格解答的邏輯相依性，並顯著改善診斷，而納入中間答案的幫助最大。這是樹狀模型加上結構感知擴增，能在生成式方法缺乏訓練資料之處啟動個別指導[[feedback|回饋]]的證據。

[[reinforcement-learning|強化學習]]子集的領域層級觀點，由[[riedmann-reinforcement-learning-education-review-2026|Riedmann、Schaper 與 Lugrin（2025）對 89 項教育 RL 研究的系統性回顧]]提供：它確認 RL 是歸納適性個別指導與鷹架策略的主要 ML 系譜，但發現古典（Q-learning）方法比深度 RL 更一致地有效（61% vs 36% 顯著優越），並指出超過半數研究未進行統計檢定——這是一項[[research-methods-aied|方法論]]警示，與下文的效度關切相互呼應。

**從預測到行動與問責。** 一項持續存在的限制，是風險分數與可行介入之間的落差。[[sc2r-counterfactual-recourse-educational-2026|SC2R]] 框架把校準過的預測模型與整數規劃的補救生成、語意驗證結合，產出尊重時間、預算與可得性限制的介入計畫，而不只是模型上有效的計畫。這種「超越預測」、走向尊重限制且可由機器檢核的建議，是該領域對一項指控的回應：預測式[[ai-education|教育中的 AI]] 可能建議機構不能或不該採取的行動。

## 機器學習在監考中的應用

一個截然不同的應用是自動化考試監考。深度學習系統——分析眼球運動、頭部姿勢與臉部表情的 CNN 與 RNN/LSTM——比傳統監控更可靠地偵測作弊，但[[automated-online-exam-proctoring-decade-review-2026|長達十年的系統性回顧]]發現持續存在的資料集[[limitations-in-aied-research|限制]]、單一模型評估、可重現性缺口，以及可能誤判正常行為的偽陽性風險。搭配的[[academic-dishonesty-automated-proctoring-ai-2026|學術不誠實回顧]]記錄了這類系統必須對抗的作弊手法（身分冒充、使用瀏覽器、複製貼上），以及限制其公平性的實務負擔——成本、連線、考生[[anxiety-and-stress|焦慮]]。兩者共同警示，ML 監考必須搭配[[privacy|隱私]]保護、脈絡感知的設計與[[accessibility|可及]]的替代方案。

## 限制與倫理關切

綜合的文獻對機器學習的限制相當坦率。增益往往來自[[benchmark|基準]]或單一機構的資料，未經重新訓練可能無法一般化；[[sc2r-counterfactual-recourse-educational-2026|SC2R]] 與[[trace-course-grade-prediction-2026|TRACE]] 都承認這一點。以歷史評分訓練的預測模型可能編碼系統性偏誤，而套用於敏感學生資料的風險分數，引發[[privacy|隱私]]與[[equity-in-ai-education|公平]]關切，需要[[governance|治理]]與[[human-in-the-loop-ai|人類監督]]。可解釋性是一項反覆出現的張力——[[reinforcement-learning|強化學習]]策略可以勝過可解釋的啟發式，卻仍不透明。而[[pedagogical-safety-rl|獎勵駭客]]顯示，一個 ML 系統可以測量上看來成功，卻在教學上有害，這正是架構性安全限制與稽核基礎設施重要的原因。

- **在篩選中，歷史決定就是標籤。** 以過去入學結果訓練的模型，學到的是委員會的偏好，而非真正的能力：在 Li 等人的研究所入學模型中，累計 GPA 是最具影響力的預測因子，而研究經驗與 TOEFL 分數的貢獻相對很小，因此演算法複製了一套機構權重，並把它當成中性分數回傳。相對於那個標籤的準確度，因此先是[[assessment-validity|效度]]問題，才是偏誤問題：一個 87–89% 正確的分類器，可以把錯誤不均勻地分配，卻仍依它唯一被賦予的目標而算準確（[[civan-ai-higher-education-admissions-review-2026|Civan，2026]]）。

驗證實務是另一個過度自信的來源。[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]顯示，知識追蹤模型（BKT、BKT-with-Forgetting、AFM）在回溯擬合所有可得課堂時看似捕捉到學習趨勢，但在**以時間為基礎（向前滾動）的交叉驗證**下——用較早的課堂訓練以預測較晚的課堂，模擬真實部署——它們高估未來表現、漏掉[[retrieval-spacing-interleaving|間隔效應]]，並錯排練習條件的順序。無遺忘模型甚至與遺忘增強模型相當，顯示遺忘被吸收進其他參數，而非被學到。當訓練與部署分布隨時間分離——這是[[longitudinal-research|縱貫]]學生資料的常態——強健的樣本內或回溯擬合，並不保證預測效度。

## 生成式 AI 作為子集

[[generative-ai|生成式 AI]]——大型語言模型與相關的[[llm|LLM]] 系統——最好理解為機器學習的子集：同樣的神經與訓練基礎，但應用於*生成*內容（解釋、回饋、對話），而非分類或預測。它繼承該領域的效度、偏誤與安全關切，同時增添[[hallucination-risk|幻覺]]等新問題。機器學習是更廣的技術傘，而生成式 AI 是它當代最顯眼的分支。

## 師資培育與機器學習素養

機器學習也以*科目*的身分出現在教育中。在[[microbit-robotics-machine-learning-teacher-training-2026|初任教師培訓]]中，使用 Micro:bit 與監督式影像分類專題的動手程式設計與[[educational-robotics|機器人]]介入，顯著改善了職前教師對計算概念與入門機器學習的知識，以及他們教授它的態度。隨著[[ai-literacy|AI 素養]]進入課程，讓[[teacher-education|教師]]具備對機器學習的實用掌握，成為把它教給學生的先決條件。一條對比鮮明的路徑不用任何軟體就能達到相同概念：在[[sung-ai-literacy-unplugged-ml-k12-pd-2026|Sung 與 Gunpinar（2026）的線上專業發展]]中，十位[[k-12]] 教育者親手建構了一個「可解釋特徵矩陣」——一張形狀特徵的是／否表，它*就是*分類器，可測試、可修改，而非不透明。Code.org 的排序遊戲與 Google Slides 是唯一使用的工具。他們的[[self-efficacy|AI 自我效能]]從低於中度（M = 3.13）升到中度以上（M = 3.71），而在詞語聯想任務中的負面描述詞從 30% 的參與者降到零，不過證據規模小、未受控制，且完全是[[self-report-measures|自我報告]]。

## 實務意涵

教師可以在必須向學生解釋一項決定時，要求使用可解釋的模型。修剪到少數葉節點的決策樹，在模組進度上與黑箱模型準確度相當，因此在那項任務中，不透明並沒有換來準確度。

行政人員可以在風險模型套用到下一屆學生之前，要求進行以時間為基礎的驗證。用所有過往期別配適的模型高估了未來表現，並漏掉了間隔效應，因此強烈的回溯配適只是準備度的薄弱證據。

學程負責人可以稽核模型學到的是機構的偏好，還是真正的績效。一個入學模型重現了過去委員會的權重配置，因此各次群的誤差分布應被納入評估。

課程設計者可以把機器學習納入師資培育，而不只是生成式那一層。理解預測的教育者，才能詰問那些對其學生做出重大決定的系統。

評量設計者可以在安置分數用於高風險判定之前，先檢查各次群的錯誤率。一個分類器可以整體準確，卻把錯誤不均勻地分配給不同學生。

師資培育者可以用手工的特徵矩陣，作為進入機器學習的低成本途徑。一張不用軟體、以是或否建成的表格，就是一個沒有程式背景的教職員也能檢視與修訂的分類器。

## 常見誤解

**「準確的預測需要不透明的模型。」** 可解釋性與效能比那個假設所容許的更能分開。[[zhang-ml-student-progress-programming-2026|Zhang、Jeffries 與 Koprinska（2025）]]顯示，本質上可解釋的決策樹——**修剪到只有 3-5 個葉節點**——在程式設計的學生進度預測上仍能站得住腳。當一棵五節點的樹在你的任務上與黑箱相當，黑箱買到的是不透明，而非準確度；而在必須向學生解釋決定的教育情境中，玻璃盒是更好的取捨。

**「教育中的機器學習是中性的預測技術。」** 它的應用把該學科的治理失靈一併帶著走，而監考是最清楚的情況：一個從行為或生理訊號推論學生某種狀態的模型，是在提出一項附帶信心分數的指控，而該推論的證據基礎遠比部署速度所暗示的薄弱。

**「生成式 AI 已讓古典機器學習在教育中過時。」** 它們做不同的工作。學習者狀態預測、難度估計與進度預測仍是古典 ML 問題，知識追蹤與題目校準文獻並不是語言模型所能服務的。生成式 AI 是機器學習的子集，而不是它的替代品。

**「師資培育應該教學生 LLM，而不是機器學習。」** 把素養限制在生成層，會讓實務工作者無法質問那些對其學生做出決定的預測系統——而那正是重大錯誤集中的地方。
