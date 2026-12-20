---
title: 知識追蹤
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/knowledge-tracing"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
connected_faqs: [making-simulated-students-behave-like-learners, ai-tutor-memory]
technology: [adaptive-learning, intelligent-tutoring, knowledge-tracing, learning-analytics, llm, personalized-learning, student-modeling]
audience: [learners]
confidence: medium
connected_concepts: [learners, student-modeling, knowledge-graph, adaptive-learning, personalized-learning, intelligent-tutoring, learning-analytics, formative-assessment, ai-education, ai-ed-evaluation, multimodal, teacher-role, cognitive-offloading, llm, simulating-students, recommender-systems-and-learning-paths, student-support-and-success]
connected_articles: [deceptive-overgeneralization-adaptive-learning-2026, huang-interpretable-knowledge-tracing-2026, thymen-temporal-hypergraph-knowledge-tracing-2026, skill-acquisition-without-temporal-info, xie-hillm-cd-2026, zerkouk-comprehensive-review-its-2025, graph-its-adaptive-algorithms-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, schuetze-knowledge-tracing-forgetting-2026, exrec-exercise-recommendation-knowledge-tracing-2025, colearn-agentic-tutor-co-learning-loop-2026, crediting-assisted-work-inflates-mastery-2026, system-one-llm-knowledge-tracing-2026, knowledge-tracing-compression-math-2026, pitts-behavior-informed-student-modeling-programming-2026, zhou-knowledge-tracing-conversational-assessment-2026, mohammadi-care-kt-knowledge-tracing-2026, archebasov-kc-kit-knowledge-components-2026, nataraj-proficiency-knowledge-tracing-math-2026]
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

> **知識追蹤** —— 透過追蹤[[learners|學習者]]在練習題上的表現，對其隨時間所知進行建模，並預測未來的精熟程度。它是這批文獻中最豐富的建模脈絡，涵蓋貝氏、深度學習與[[llm|LLM 增強]]等取徑，用以追蹤學生知識的演變。

## 值得思考的問題

- 知識追蹤會從你在練習題上的表現，建模你隨時間所知，追蹤知識何時取得、何時衰退。你的答案能透露什麼，關於你是真正「懂」了某件事，還是只是這次答對了？
- 學習者可能看起來已經精熟，卻在某個隱藏條件被違反時誤用技能。你何時看過某人（或你自己）看起來理解了某件事，其實並沒有？
- 如果知識追蹤餵入適性系統、由系統決定接下來教什麼，那麼當模型把答對誤認為真正精熟、讓學生過早前進時，會出什麼錯？
- 知識追蹤有許多形式——貝氏、神經、超圖、對話式、LLM 增強。對於一個你能解釋的透明模型，與一個強大但不透明的模型，你會預期什麼取捨？
- 知識追蹤也與模擬學生相連，後者生成追蹤通常從真實資料推論出的知識狀態。模擬學習者如何有助於在真實學生之前測試一套家教？
- 既然知識會隨時間衰退，當學生遺忘之後，適性系統該如何處理過去的「精熟」？你會如何為遺忘而設計，而不是假定知識會持續存在？

## 引言

知識追蹤把原始的練習作答轉化為估計：學生已精熟什麼、還需要學什麼。不同於單純的正確性追蹤，知識追蹤對學習的時間動態建模——知識何時取得、何時衰退，以及概念之間如何相互關聯。

## 研究中呈現的取徑

- **貝氏取徑：** [[stanbkt-bayesian-knowledge-tracing|Pradhan 等人（2026）]]將 BKT 實作標準化，而[[mbp-kt-meta-behavioral-knowledge-tracing|Jia 等人（2026）]]納入後設行為訊號
- **以 BKT 參數作為介入—結果測量：** [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|Zhang 等人（2026）]]對 688 名六年級學生的 19,952 個資料點配適線索條件化的貝氏知識追蹤，使猜測、失誤、學習與遺忘參數本身成為知覺線索數學介入的結果測量。一致的線索提高了猜測、降低了失誤——這是立即性的[[scaffolding|鷹架]]——而不一致顏色的條件則展現合意困難的特徵：猜測為 0.190，但學習率最高（0.0379）、遺忘率最低（0.0054），為全部九個條件之最。以 BKT 為基礎的線索條件分類，在八個條件中的五個與基於行為的分類一致，支持這些參數可作為審視協助困境的透鏡。
- **以 LLM 觀測函數處理軟證據的 BKT：** [[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He 等人，2026）]]保留 BKT 結構，但把標準 BKT 的二元對／錯觀測——其輸入——換成連續觀測。一個[[llm|LLM]]評分器輸出分級的精熟證據與信心權重，混合進以信心收縮的後驗，並加上閘門，使明顯錯誤的答案無法拉高估計，這使該更新成為標準 BKT 的推廣變體，而非其嚴格化約。這個觀測函數是否可信取決於學習者：平均證據能清楚區分能力層級（0.25 弱／0.67 混合／0.77 強），而層級內與真實精熟的相關僅為 r ≈ 0.15／0.48／0.41，使被追蹤的狀態成為代理人對學習者的信念，而非經校準的[[educational-measurement|測量]]。
- **神經與混合模型：** [[neural-symbolic-knowledge-tracing|Hooshyar 等人（2026）]]結合符號推理與[[machine-learning|神經網路]]；[[explainable-probabilistic-kt|Wu 等人（2026）]]推進可解釋的機率模型
- **帶有可解釋 IRT 層的深度 KT：** [[gharahighehi-personalized-second-language-learner-preferences-2026|Gharahighehi 等人（2026）]]在 NedBox（一個荷蘭語作為第二語言的平台）上比較五個知識追蹤模型；在約 80% 不平衡的練習資料上，深度模型占優勢：DeepIRT 達到 AUROC 0.76、正確率 0.81、F1 0.89，Matthews 相關係數（MCC 0.34）最佳，遠勝貝氏 KT（0.05）與解釋性 IRT（0.07）。附加的 IRT 層正是 DeepIRT 可解釋的原因——它在預測之外同時輸出能力與難度估計，而這些估計與解釋性 IRT 參數高度相關（難度：最後作答 0.51、平均 0.66；能力：最後作答 0.51、平均 0.56；所有 p < .001）。
- **超圖記憶網路：** [[thymen-temporal-hypergraph-knowledge-tracing-2026|THyMeN]]以時間超圖推理擴充以記憶為基礎的追蹤（DKVMN），對在多技能題目中共同出現的概念之間，建模動態的高階交互作用
- **具相關性連續性的檢索增強知識追蹤：** [[mohammadi-care-kt-knowledge-tracing-2026|CaRe-KT（Mohammadi 等人，2026）]]保留了在預測之前從被選出的跨學習者證據中不被丟棄的相關性。它的證據圖快取結合了持續的題目相容性與時間衰減的互動有效性，其注意力既承載獲得相關性，也承載學得的查詢—證據相容性。在五項基準上，它在 AUC 與 AP 上領先，並在題目或學習者歷史稀少時擴大了差距。

- **以圖為基礎的追蹤作為一個被調查的家族：** [[xu-graph-knowledge-tracing-survey-2026|Xu 等人（2026）]]調查建立於圖上的知識追蹤，以二維分類法組織這個領域——把建模[[motivation|動機]]與四種圖結構交叉——並在其重跑的基準中發現，以圖為基礎的模型在每一欄都取得最佳 AUC。在 ASSISTments2009、Junyi、ASSISTments2017 與 Statics2011 上，最佳 AUC 分別為 GRKT 0.7963、HGR-KT 0.7366、DyGKT 0.7624、DGEKT 0.9073。這套分類法——靜態對動態、同質對異質圖——是該回顧的綜合性貢獻，因為該調查並未報告新的資料蒐集。
- **對話式 KT：** [[huang-interpretable-knowledge-tracing-2026|Huang 等人（2026）]]為對話式家教調整知識追蹤
- **LLM 增強：** [[xie-hillm-cd-2026|HiLLM-CD]]使用 LLM 自動建構概念樹，並進行階層式精熟推論
- **語意、以推薦為導向的 KT：** [[exrec-exercise-recommendation-knowledge-tracing-2025|ExRec（Ozyurt、Almaci、Feuerriegel 與 Sachan，2025）]]把重點放在*輸入*而非架構上。LLM 以解題步驟與對齊 Common Core State Standards for Mathematics 的知識概念標註每一道題。對比學習對齊題目、解題步驟與概念嵌入（並透過預先分群概念變體，如「詮釋長條圖」與「從長條圖讀取資訊」，移除偽負樣本）。接著，知識概念校準損失讓追蹤器直接預測概念層級的知識狀態，而不是靠對該概念下每道題跑模型來推論。校準後的追蹤器再作為練習推薦的[[reinforcement-learning|強化學習]]環境，其中以模型為基礎的價值估計會用追蹤器本身初始化評價器。在 XES3G5M 的四項任務上、對 2,048 名測試學生取平均，非 RL 基線帶來邊際或負向的知識增益，以價值為基礎的連續方法勝過以策略為基礎的方法，而以模型為基礎的價值估計穩定改善它們——在最弱概念任務上最明顯，因為該任務的目標每一步都在改變。所報告的增益是知識改善占最大值的百分比，而非學習成果，且整條管線依賴生成的解題步驟，追蹤器也繼承了其品質。
- **以成果為基礎的知識追蹤（OKT）：** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]在成果導向教育系統中追蹤學生知識，把**課程成果本身當作知識概念**，並以專家驗證的 OBE「親和性對映」取代由注意力或圖推導出的概念關係（該對映連結課程成果與學程成果）。記憶增強神經網路（MANN）建模每一項成果的達成度如何影響其他成果，領域適性 BERT [[llm-training-and-fine-tuning|微調]]則豐富成果嵌入（GRU 主幹勝過 LSTM）。對照一套包含 2,416 名學生與 966 項成果的實際[[engineering-education|工程]]學程 LMS 資料集，OKT 取得 89.81% AUC，領先 DKT、DKVMN、EKT 與 SimpleKT，而在 ASSISTments 上這項優勢消失，證實其優勢與 OBE 特有的[[curriculum-design|課綱]]結構綁定。

- **單一新近性純量就捕捉了序列模型所換來的大部分效果。** 在 8,996 名芬蘭學生的 1,927,265 筆[[math-education|數學]]作答中，單憑題目身分即達到 AUC .8362；加入一項相對於[[item-response-theory|題目難度]]的新近性測量後提升到 .8669，回收了以查詢為條件的 transformer 之 .8690 增益的 93.5%，而以 128 維摘要表示歷史則只達到 .8687（[[knowledge-tracing-compression-math-2026|Lahtinen 與 McMullen（2026）]]）。
- **僅憑快照的追蹤。** [[skill-acquisition-without-temporal-info|Nagai 等人（2026）]]從學習者技能集合之間的包含關係，誘導出偽時間順序，把擴張中的技能集合視為學習進展，使單一時間點的快照仍可追蹤——但該形式化假定技能永不喪失，因此對會退步的學習者部署時，必須先有明確的遺忘機制。
- **知識元件粒度本身就是一項建模決定。** [[elhefny-knowledge-component-granularity-language-tutoring-2026|El Hefny 與 Meurers（2026）]]在語言家教階層的 11 個層級上，以 1,059 名七年級學生的 153,819 筆首次作答，比較 19 個知識元件模型。勝出者取決於預測目標：細粒度的 Actionable Element ID 在依學生分組的預測中領先（RMSE 0.4083），而語意扎根的 Property ID + Exercise Type 在依題目分組的預測中領先（RMSE 0.4243）。細粒度識別碼的平均學習率也接近零（Actionable Element ID 0.000）。

- **開放式對話成了新的檢驗場景。** [[zhou-knowledge-tracing-conversational-assessment-2026|Zhou 等人]]（2026）標註了一門資料科學[[graduate-education|研究所]]課程（兩學期分別為 43 人與 22 人）的 398 個對話輪對，並在四級部分得分上比較 BKT、PFA、DKT、DKT-Sem 與基於 LLM 的模型（[[zhou-knowledge-tracing-conversational-assessment-2026|Zhou 等（2026）]]）。部分得分 LLM-KT 模型在多數指標上領先——RMSE 0.296、AUC 0.656、QWK 0.217——而二元 LLM-KT 的 AUC 為 0.603；但 RMSE 始終落在 0.296–0.313，與恆定預測基線 0.305 相差無幾，[[help-seeking|求助]]行為沒有帶來增益。承載訊號的是學生話語的語意內容，而不是他們是否求助這項事實。

- **程式行為只在適當時點提供訊號。** 在 912 名 CS1 學生的 Java 作業中，編譯錯誤、程式碼編輯與提交時間等嘗試層面特徵使跨學期的 AUC 由 82.14 提升到 83.51，而挖掘出的提交模式只有在預測首次可編譯提交時才有幫助，在後續提交上反而損失準確率（[[pitts-behavior-informed-student-modeling-programming-2026|Pitts 等（2027）]]）。
## 與相關概念的連結

知識追蹤與[[student-modeling|學生建模]]密切相關——知識追蹤專門對隨時間變化的認知知識建模，而學生建模是表徵學習者所有面向（[[affective-computing|情意]]狀態、[[student-engagement|投入]]、偏好）的更廣泛實踐。知識追蹤餵入需要知道接下來教什麼的[[adaptive-learning|適性學習]]與[[personalized-learning|個人化學習]]系統，也餵入以精熟估計選擇合適題目的[[intelligent-tutoring|智慧個別指導]]平台。它與[[learning-analytics|學習分析]]相連，用於儀表板與介入設計；也與[[cognitive-diagnosis|認知診斷]]相連，用於細粒度的技能[[assessment|評量]]。知識追蹤的構念也為[[simulating-students|模擬學生]]提供資訊——模擬學習者的認知狀態，往往以知識追蹤所建模的同一套精熟／衰退動態來形式化，因此[[simulation|模擬]]是一種*生成*知識狀態的方式，而那些狀態通常是追蹤方法從真實作答資料*推論*出來的。

**一項範疇警示：追蹤估計的是領域精熟，而非高階認知。** 一項涵蓋 127 項智慧個別指導研究的 15 年回顧發現，貝氏與深度學習追蹤在此期間有所改善，卻仍無法建模高階認知歷程、[[metacognition|後設認知]]或動機——而這些正是適性系統最需要瞄準的狀態（[[zerkouk-comprehensive-review-its-2025|Zerkouk 等人（2025）]]）。

**一項警示：精熟不等於正確。** [[deceptive-overgeneralization-adaptive-learning-2026|An、McLaren 與 Stamper（2026）]]顯示，BKT 的雙狀態（已學會／未學會）假定可能被*欺騙性過度類化*違反——學習者可能看似精熟，卻在隱藏的應用條件被違反時系統性地誤用技能。這主張當精熟估計驅動[[adaptive-learning|適性]]停止規則時，應追蹤有條件的理解（知道*何時該暫緩*行動），而不只是行動的正確性。

**一項公平性警示：未被建模的技能會使追蹤狀態對整個群體產生偏誤。** [[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人（2026）]]發現，對兩個學年、8,549 名學生 MATHia 紀錄所做的貝氏知識追蹤，整體上僅有輕微偏誤——統計均等 −0.077（2021–2022）與 −0.066（2022–2023）——儘管在閱讀密集的技能上落差大得多。差別影響為 0.885 與 0.878，而不同閱讀群體之間的校準差異雖然幅度很小（.0046 與 .0054），卻達顯著。傷害集中在技能層級的偏誤：分析的 50 項技能中有 36 項對新興讀者不利，其中以閱讀密集的「應用指數」模型為首，統計均等 −0.262、差別影響 0.609。

**一項相關警示，關於追蹤模型「如何被驗證」與「如何被部署」的差別。** [[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]把 BKT、帶遺忘的 BKT 與加成因素模型配適到一個多回合連續再學習資料集，發現當回顧式地對所有回合配適時，它們能重現學習趨勢（可接受的 AUC ≈ 0.74–0.79）。但在**以時間為基礎的交叉驗證**下——以一個回合訓練、預測下一個回合，也就是實際應用的情境——三者都高估未來表現約 47–58%，未能捕捉[[retrieval-spacing-interleaving|間隔效應]]，甚至可能預測出練習條件之間錯誤的次序關係。更能說明問題的是，*沒有*明確遺忘機制的模型，隨著回合累積，表現與加入遺忘的版本大致相當，這顯示遺忘部分被吸收進其他參數（例如 AFM 中的每位學生截距），而未被真正建模。作者把這連結到學習與表現的區別：流行模型把當下的高表現與高長期保留機率混為一談。實務意涵是，一個在回顧式配適上看起來很好的追蹤器，可能誤導消費其精熟估計的適性系統，這主張採用向前滾動評估，以及能納入保留間隔、間隔安排與回合間遺忘的模型。

**再一項警示，關於餵入更新的證據規則。** [[crediting-assisted-work-inflates-mastery-2026|Srivastava（2026）]]在完全相同的 ASSISTments 2012–13 事件序列上執行四種更新規則，差別僅在於如何計分那些在他人協助下完成的列，並在 12,716 名學生、985,813 筆計分事件的驗證半樣本上測試。把有提示或重試的列讀成首次嘗試失敗，最能預測後續的無協助表現（彙整 AUC 0.658）；把任何完成都計分則預測最差（0.604），僅略高於一個只知道技能難度的常數（0.595）。同樣的選擇也支配精熟計數：把完成都計分會宣告 113,428 個學生—技能配對中的 93.9% 已精熟，而嚴格規則下為 72.8%，且寬鬆規則宣告領先嚴格的配對，後續無協助正確率為 70.9%，兩者一致的配對則為 85.7%，低於 0.744 的基準率。因此，被追蹤的狀態部分是計分慣例的函數，而不只取決於學習者；所以當精熟估計被[[adaptive-learning|適性]]閘門消費時，應一併帶上產生它的規則。

**一項能力警示：通用語言模型追蹤知識的能力僅略高於平凡基線。** [[worden-foundationalassist-knowledge-tracing-dataset-2026|Worden 等人（2026）]]釋出 FoundationalASSIST，還原了完整題目文字、學生實際給出的作答及其錯誤選項選擇——這些是早期追蹤資料集所丟棄的——並測試四個前沿[[llm|LLM]]作為零樣本追蹤器。最佳的 GPT-OSS-120B 達到 56.2%，對比「永遠預測答對」規則已有的 51.3%（AUC-ROC 0.559），且更長的歷史並未帶來改善。Llama-3.3-70B 在學生答對時有 85.4% 的機率正確，但在學生答錯時只有 12.6%——這顯示現成模型追蹤的是樂觀傾向而非理解，因此追蹤器表面上的能力，必須對照其任務所允許的平凡基線來判讀。
- **單次通過的 LLM 可以在任何學習者被記錄之前追蹤知識。** 以單一鍵入問題查詢、不提供任何目標平台資料，Jev 達到平均 AUC .706，高於以 8 名學習者訓練的 28 個深度追蹤模型中的最佳者（.689），並持續領先，直到監督式追蹤在 64–128 名學習者時追上（[[system-one-llm-knowledge-tracing-2026|Lee 與 Park，2026]]）。

## 對實務的意涵

**給教師**

- 把精熟標籤當作一項有來源的主張，而不是事實。把完成都計分會宣告 **113,428 個學生—技能配對中的 93.9%** 已精熟，而嚴格規則下為 **72.8%**——且寬鬆規則判定領先的配對，後續無協助正確率只有 **70.9%**。你選的規則，會出現在你看到的數字裡。
- 偏好在你所處情境相似的環境中驗證過的模型。OKT 在實際[[engineering-education|工程]]學程 LMS 資料（2,416 名學生、966 項成果）上達到 **89.81% AUC**，優於 DKT、DKVMN、EKT 與 SimpleKT——但在 ASSISTments 上只給出有競爭力的結果。優勢具情境特定性，因此跨脈絡的正確率宣稱不應作為你的驗證依據。
- 記住精熟不等於正確：學習者可能看似精熟，卻在隱藏條件被違反時系統性地誤用技能。

**給開發者**

- 不要在沒有基線的情況下為序列模型的複雜度付費。在 8,996 名芬蘭學生的 1,927,265 筆數學作答中，單憑題目身分即達到 **AUC .8362**，加入一項相對於題目難度的新近性測量後提升到 **.866**——序列模型所換來的一大部分效果，只需一小部分的機制。
- 明確建模遺忘，而不是假定知識會持續存在；帶遺忘的 BKT 比較顯示，當保留被納入模型時，配適會改變。
- 在報告模型的同時，也報告部署規則。遺忘研究中驗證與部署的落差，既是建模的失敗，也是報告的失敗。

**給研究者**

- 在宣稱架構優越之前，先在多於一個資料集家族上報告結果，因為 OKT 的對比在工程 LMS 資料與 ASSISTments 之間會反轉。
- 把精熟計數規則當作結果的一項參數來報告，而不是方法學的註腳。

## 常見誤解

**「精熟標籤意味著學習者已經學會。」** 精熟不等於正確——學習者可能看似精熟，卻在隱藏條件被違反時系統性地誤用技能——而標籤的價值取決於背後的計數規則。把完成都計分會宣告 **113,428 個學生—技能配對中的 93.9%** 已精熟，對比嚴格規則下的 **72.8%**，而寬鬆規則判定領先的配對，後續無協助正確率只有 **70.9%**。兩套都站得住腳的規則，在「誰被宣告準備好了」上造成 21 個百分點的差距。

**「是序列模型讓追蹤變得準確。」** 表面增益的一大部分，其實比那便宜得多。在 8,996 名芬蘭學生的 1,927,265 筆數學作答中，單憑題目身分即達到 **AUC .8362**，加入一項相對於題目難度的新近性測量後提升到 **.866**。深度序列模型所換來的一大部分效果，其實可從題目難度基線加上新近性取得，因此架構比較需要這條基線才有意義。

**「在某個資料集上最好的模型，就是你課程最好的模型。」** 正確率具情境特定性。OKT 在實際[[engineering-education|工程]]學程 LMS 資料（2,416 名學生、966 項成果）上達到 **89.81% AUC**，擊敗 DKT、DKVMN、EKT 與 SimpleKT——但在 ASSISTments 上只給出有競爭力的結果。同一個架構在一個資料集家族上勝出，在另一個上卻平平無奇，因此來自他處的亮眼 AUC，對你的學生而言是薄弱的證據。

**「除非有遺忘的證據，否則知識會持續存在。」** 遺忘才是值得建模的預設。[[schuetze-knowledge-tracing-forgetting-2026|Schuetze、Yan 與 Carvalho（2025）]]把 BKT、帶遺忘的 BKT 與加成因素模型配適到一段多回合序列，發現當保留被表徵時模型配適會改變，而這些模型*被驗證*的方式與*被部署*的方式並不相同。
