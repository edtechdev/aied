---
title: 認知診斷
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/cognitive-diagnosis"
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
technology: [intelligent-tutoring, knowledge-tracing, learning-analytics, student-modeling]
assessment: [assessment, educational-measurement, psychometrically-aware-ai]
confidence: high
connected_concepts: [knowledge-tracing, knowledge-graph, student-modeling, educational-measurement, item-response-theory, assessment, intelligent-tutoring, adaptive-learning, personalized-learning, automated-assessment, learning-analytics, ocr-handwriting-recognition]
connected_faqs: [ai-diagnosing-student-misconceptions]
connected_articles: [llm-cognitive-diagnosis-handwritten-math, correct-answer-trap-misconceptions, llm-misconception-difficulty-easy-trap, llm-student-misconception-identification, student-math-competence-clustering, moon-cognitive-agent-compilation-problem-solver-modeling-2026, educlaw-bench-pedagogical-llm-agents-2026, huang-interpretable-knowledge-tracing-2026, xie-hillm-cd-2026, yasir-llm-tutoring-agents-2026, zhang-ct-ai-training-test-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, personalized-neural-cognitive-architecture-search-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026, llm-common-modeling-mistakes-formalisms-2026, mechanics-cognitive-diagnostic-physics-2026, exrec-exercise-recommendation-knowledge-tracing-2025, llm-distractor-generation-student-reasoning-2026, misconception-acquisition-dynamics-llms-2026, pivot-generative-video-tutors-stem-2026, colearn-agentic-tutor-co-learning-loop-2026, omniedu-open-educational-foundation-models-2026, culturally-embedded-ai-diagnostic-assessment-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*


> **認知診斷** —— 從學習者的作答或行為推論其潛在知識狀態——他們具備或缺乏哪些特定概念、技能與迷思概念。它是[[knowledge-tracing|知識追蹤]]在評量一側的對應物，重點在於描述學生*知道什麼*，而不只是預測其下一次表現。

## 值得思考的問題

- 認知診斷從學習者的作答推論其潛在知識狀態——他們具備或缺乏哪些特定概念、技能與迷思概念——而不只是預測下一次分數。在閱讀之前，你認為「預測學生的成績」與「診斷他們實際不懂什麼」之間有何差別？
- 一個關鍵概念是「正確答案陷阱」——正確答案掩蓋了有瑕疵的推理。你是否曾有過因為學生答對而確信他懂了，後來卻發現底下藏著迷思概念？診斷可以如何在分數做不到的地方揭露這一點？
- 認知診斷是關於學習者當前持有什麼的靜態、細緻快照；知識追蹤則追蹤精熟度隨時間變化的動態。為什麼一個智慧家教兩者都需要——既知道哪裡錯了，也知道接下來該教什麼？
- 這裡的一項設計原則是將診斷與回饋分離：LLM 家教會確認正確的步驟，卻過度否決有效的推理、過度認可錯誤，而準確的診斷並不必然產生可採取行動的回饋。為什麼知道哪裡錯了，仍可能無法產生有幫助的下一步？
- LLM 時代的診斷從選擇題延伸到開放式、手寫與對話式作品。如果 AI 從它無法完全理解的作品診斷出迷思概念，可能出什麼錯——而你要如何驗證診斷本身值得信任？

## 引言

知識追蹤通常估計隨時間變化的單一精熟度數值，認知診斷則產生更細緻的側寫：哪些知識成分已精熟、哪些仍然脆弱、哪些迷思概念存在。這份側寫是[[personalized-learning|個人化學習]]、[[intelligent-tutoring|智慧家教]]與[[adaptive-learning|適性學習]]的基底。

### 認知診斷如何運作

- **診斷模型：** 心理計量模型（通常屬於[[item-response-theory|項目反應理論]]與[[educational-measurement|教育測量]]）從正確與錯誤作答的模式推論潛在技能狀態，有時透過把題目對應到多個知識成分的認知診斷模型。
- **自動化模型搜尋：** 由於沒有單一診斷模型能適用於每位學習者，[[machine-learning|AutoML]] 驅動的取徑（例如個人化神經認知架構搜尋）為異質的學習者側寫生成診斷模型——整合[[multimodal|多模態]]教育資料，以實現學習過程的動態分析與逐位學習者的認知診斷，而不是依賴靜態的[[summative-assessment|考試]]結果與簡單的統計指標（[[personalized-neural-cognitive-architecture-search-2026|Jia 等人，2026]]）。
- **作答資料：** 診斷取材於評量作答、提示、[[help-seeking|求助行為]]與任務時間——比原始分數更豐富的訊號。
- **以 LLM 為基礎的診斷：** 較新的取徑使用[[llm|大型語言模型]]從開放式或手寫作品進行診斷，並辨識錯誤背後的特定[[misconceptions|迷思概念]]（例如「正確答案陷阱」，即正確答案掩蓋了有瑕疵的推理）。兩項 2026 年的結果界定了這種診斷能達到多遠。[[omniedu-open-educational-foundation-models-2026|OmniEdu（Liang 等人，2026）]]把診斷推理作為四項技能之一加以訓練，模型是一個包含 4B、9B 與 27B 變體的開放家族。知識狀態診斷在這些能力中墊底，27B 為 54.04%，9B 為 53.55%，兩者接近到即使參數增加三倍也無法縮小差距。[[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He 等人，2026）]]的 LLM 評分器在合併作答上與真實精熟度的相關為 r = 0.68，但在最弱能力層級內僅有 r ≈ 0.15（混合層級 r ≈ 0.48，強層級 0.41）。診斷的信賴度既取決於學習者的能力水準，也取決於模型。
- **這是誰的錯？** 如果[[ocr-handwriting-recognition|手寫辨識]]軟體把被劃掉的答案讀成最終答案，家教可能診斷出學生剛剛更正的[[misconceptions|迷思概念]]。在更新其[[student-modeling|學習者剖面]]之前，先問學生保留了哪個答案以及為什麼。
- **生成的精熟度剖面不會自動是穩定的。** 三個 LLM 針對 69 位學生估計 12 項[[cs-education|程式設計]]技能的精熟度，其剖面與 DINA 參照只呈弱一致，平均絕對誤差為 13.18 至 14.58 個百分點——比一個對每位學生都預測 DINA 中位數的常數基線（9.01 個百分點）還差（[[mrittika-llm-programming-skill-profiles-stability-2026|Mrittika 等人，2026]]）。重複同一個提示使 10% 至 34% 的精熟度判定跨越 50% 門檻，因此單次生成的剖面應被視為一筆雜訊觀測，而不是學習者狀態。
- **在整個群體規模上診斷常見錯誤，而非一次一則作答。** [[llm-common-modeling-mistakes-formalisms-2026|Killich 等人（2026）]]把通常的方向倒轉過來：不是診斷單一學習者的錯誤，而是由[[llm|LLM]]提出候選的錯誤修正轉換，把不正確的形式化對應到正確的形式化，橫跨整個教育資料集，而每個候選在保留之前都先以演算法驗證。在 6,106 對正確與不正確的命題邏輯形式化上，這套流程發現 248 個轉換叢集，解釋了 5,156 對（84.44%），對照前一最佳狀態由人工挑選的錯誤為 4,370 對（71.57%），而它也找回了領域專家在文獻中手動指認的錯誤。分群把候選排序為單一轉換、等價轉換與階層群組，所得的相關圖可視覺化供講師使用；同一套流程也移轉到模態邏輯與正規表達式，其中單一個「析取換合取」轉換就涵蓋了其 334 對叢集的 98.80%。這是通往診斷模型在能夠配適之前所需的迷思概念清冊的一條路。

- **正確解答的復原，而非錯誤模擬，才是瓶頸。** 模型在 95.2% 的干擾項軌跡中建構出解答，並以 0.92 的準確率模擬某一特定的 Eedi 迷思概念，然而提供正確答案仍只把與人類干擾項的吻合度從 0.52 提高到 0.56——失敗位於上游，在於復原解答（[[llm-distractor-generation-student-reasoning-2026|Zengaffinen 等人（2026）]]）。
- **OBE 課程中的成果層級診斷：** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh 等人（2026）]]在成果導向教育（OBE）中診斷學習者達成了哪些課程成果，做法是把成果當作知識概念、透過專家驗證的 OBE 親和對應提供課程與學程成果之間的概念關係（這是相對於隱式學習的注意力或圖關係的明確替代方案）。他們使用記憶增強模組估計某一成果的達成如何影響其他成果，在真實工程學程資料上勝過 DKT、DKVMN、EKT 與 SimpleKT 基線（89.81% AUC）。

- **從為其他目的而建的測量工具進行診斷。** [[mechanics-cognitive-diagnostic-physics-2026|Le 等人（2026）]]顯示，一個 CD 模型能從從不為診斷而寫的題目擷取目標層級的資訊。把 FCI、FMCE 與 EMCS 的題目對應到入門力學的 14 項細緻學習目標，並在來自 807 門課程的 24,394 份後測作答上配適 DINA，他們發現三項工具中有兩項配適良好（FCI RMSEA² = 0.033；EMCS = 0.022）。分類準確率在 22 個目標—評量組合中，有 19 個達到或高於低風險[[formative-assessment|形成性]]評量的基準。限制不在題目品質，而在屬性結構：專家編碼幾乎原封不動地通過模型檢驗——DINA 僅建議修訂 754 個題目—目標編碼中的 14%，而編碼者採納了其中 20 個（2.7%）。然而模型無法分離三個*概念上嵌套*的能量目標（位能 0.675、能量守恆 0.705、動能 0.745），因為任兩者共享約 70% 的題目（Jaccard 重疊 0.67–0.73），違反了 DINA 的合取獨立假設，而同一份工具上的動量目標則達到 0.820–0.917。更細緻的屬性反而配適得更好：14 目標結構在三項工具上都改善了同一團隊先前四項廣泛技能結構的模型配適。限制精熟度能被分離到多細的，是題目重疊，而不是編碼錯誤。
- **用於個人化學習路徑的貝氏 DINA：** [[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng 與 Huang（2026）]]把一個貝氏 DINA 模型（以 EdNet 資料集訓練，N=5,000）與知識空間理論及最短路徑補救演算法整合，以生成個人化學習路徑，並透過隱馬可夫模型的狀態轉移實證檢驗[[cognitive-load-theory|認知負荷]]的中介角色（在 120 位學生上驗證）——同時處理傳統 DINA 模型由稀疏性驅動的收斂問題，以及個人化路徑有效性背後未被檢驗的心理機制。
- **以語言為依據的診斷，取代 ID 嵌入。** [[process-grounded-language-cognitive-diagnosis-2026|Liu 等人（2026）]]以 LLM 建構的概念綱要與過程依據的證據，取代離散的學生、練習與概念識別碼，並從作答紀錄校準每位學生的後驗狀態。在三個[[math-education|數學]][[online-teaching-and-learning|平台]]資料集上，該架構在 XES3G5M 達到 83.51% ACC / 85.37% AUC，在 MOOC 達到 87.16% ACC，增益恰好集中在古典認知診斷模型退化的地方：新概念（較 KCD 高 +4.60 ACC）與缺失的 Q 矩陣條目（+4.52）。消融結構化證據會使 MOOC 準確率從 87.16% 崩落至 78.95%，因此改善來自語言衍生的結構，而非模型規模。（[[process-grounded-language-cognitive-diagnosis-2026|Liu 等人，2026]]）
- **文化嵌入的任務可以先於 AI 分析。** [[culturally-embedded-ai-diagnostic-assessment-2026|Anggara 等人（2026）]]讓印尼 178 位國中生在 AI 作答分析之前完成具文化脈絡的開放式任務；AI 診斷與專家評量一致（ICC = 0.81），而文化嵌入與符號數學表現（β = 0.42）及投入（β = 0.37）相關。
- **可被診斷的不只是知識狀態，還包括策略配置。** 從 36,234 次文法遊戲動作估計的五個向度，在排除當前錯誤計數的情況下，以 AUC 0.826 預測下一次成功，且變異存在於學生之內（ICC = 0.14），而非學生之間（[[configuration-aware-diagnostic-adaptive-scaffolding-2026|Geoffre 等人（2026）]]）。
- **診斷是被維護的，而不只是被配適的。** 圖診斷模型在學生、練習與概念之間傳遞訊息，因此新增一位學生就會擾動相隔數跳之鄰居的嵌入，而長期建立的精熟度側寫會在沒有任何關於那些學生的新證據下漂移。一個[[machine-learning|持續學習]]包裝器把每個節點的嵌入拆成階段專屬與階段通用的兩半，只在新階段更新而非更新完整歷史，在 AUC 上勝過樸素微調（ASSIST-17 上 0.7108 對 0.7046），而完整重訓仍在排序品質上領先（0.6950 對 0.6702）（[[liu-graph-continual-learning-cognitive-diagnosis-2026|Liu 等人，2026]]）。

## 為何重要

準確的診斷讓教學能針對實際的缺口，而不是一個整體的「能力」分數——促成能解釋學生*為何*犯錯的[[automated-assessment|自動評量]]，以及由[[feedback|回饋迴圈]]補救特定[[student-modeling|知識狀態]]的系統。診斷不良則產生相反的結果：教學指向錯誤的概念。這就是為什麼[[psychometrically-aware-ai|具心理計量意識的 AI]] 在預測準確之外，同樣強調[[assessment-validity|診斷效度]]。

### 與知識追蹤及智慧家教的關係

認知診斷位於[[intelligent-tutoring|智慧家教]]架構的核心，也是[[knowledge-tracing|知識追蹤]]在評量一側的對應物：

- **診斷與追蹤——互補的時間視角。** [[knowledge-tracing|知識追蹤]]追蹤精熟度的*時間動態*——估計單一知識狀態如何隨著練習演變，並預測下一次作答。認知診斷則產生*靜態、細緻的快照*，指出學習者當前持有哪些知識成分、技能或迷思概念。家教兩者都需要：知識追蹤用來排序接下來教什麼，認知診斷用來知道*什麼*真的錯了。以[[item-response-theory|IRT]] 與[[educational-measurement|測量]]為基礎的診斷模型，以及把題目對應到多個成分的認知診斷模型，都是診斷一側的實例。

- **LLM 時代的診斷。** [[llm|LLM]] 把診斷從選擇題作答延伸到開放式、手寫與對話式作品，辨識錯誤背後的特定[[misconceptions|迷思概念]]（例如「正確答案陷阱」，即正確答案掩蓋了有瑕疵的推理）。[[xie-hillm-cd-2026|HiLLM-CD]] 使用 LLM 進行自動化概念樹建構與階層式精熟度推論，把診斷與追蹤銜接起來。[[privacy-preserving-multi-llm-federated-cognitive-diagnosis-2026|Boyapati 等人（2026）]]更進一步，以 ε-本地差分隱私在多個商用 LLM API 之間聯邦化診斷，顯示在沒有任何模型看見原始學生資料的情況下，準確且保護隱私的診斷是可行的。
- **把診斷與回饋分離是一項設計原則。** LLM 家教可靠地確認正確步驟，卻過度否決有效推理、過度認可錯誤——而準確的診斷並不必然產生可採取行動的[[feedback|回饋]]。因此 ITS 設計應把診斷成分與回饋／[[scaffolding|鷹架]]成分分開（[[yasir-llm-tutoring-agents-2026|Yasir 等人，2026]]）。

## 連結

認知診斷連結到[[knowledge-tracing|知識追蹤]]、[[student-modeling|學生建模]]、[[educational-measurement|教育測量]]與[[assessment|評量]]。它的洞見供給[[intelligent-tutoring|智慧家教]]與[[adaptive-learning|適性學習]]，而 LLM 時代的工作把它連到[[intelligent-tutoring|AI 家教]]中的迷思概念辨識。

## 對實務的意涵
**給教師**

- 把系統的診斷當成待檢核的假設，而不是判決。在一個為診斷而訓練的模型家族裡，知識狀態診斷仍是最弱的能力。
- 問問這項診斷指名的構念是不是你能據以行動的。對應到你學程的成果層級診斷，往往比細緻的迷思概念標籤更有用。
- 如果你的學科有規則，就預期以轉換為基礎的發現法會找出你沒預料到的錯誤模式；那 248 個被發現的叢集就是證據，說明人工整理的清冊並不完整。

**給開發者**

- 兩個方向都要埋設量測：辨識錯誤答案與產出正確答案。95.2% 的解答復原數字顯示，生成是容易的那一半，失敗模式落在辨識。
- 在領域結構允許之處，寧可採用發現法而非靜態清冊，並對照一組參考集報告涵蓋率，讓比較可以被讀懂。
- 不要只交出一個診斷分數，而不說明它測量哪個構念，以及它如何獨立於產生該訊號的來源而受到驗證。

## 常見誤解

- **「診斷對模型而言已是解決的能力。」** [[omniedu-open-educational-foundation-models-2026|OmniEdu（Liang 等人，2026）]]把診斷推理作為一個開放 4B/9B/27B 家族四項能力之一加以監督訓練，而**知識狀態診斷仍是四者中最弱的**。診斷正是那項抵抗了造就其他能力之訓練的能力。
- **「模型能模擬學生的錯誤，所以也能診斷它們。」** 瓶頸恰好相反。模型在 **95.2% 的干擾項軌跡**中建構出解答，並以 **0.92 的準確率**模擬某一特定的 Eedi 迷思概念，然而限制它們的是**提供正確解答**——而不是模擬錯誤。生成一個看似合理的錯誤答案，比辨識一個來得容易。
- **「診斷需要手工打造的迷思概念清冊。」** 在 **6,106 對**正確與不正確的命題邏輯形式化上，一套流程發現了**248 個轉換叢集，解釋 5,156 對（84.44%）**，對照參考集人工挑選錯誤的 **4,370 對（71.57%）**。發現法達到或超越了專家整理，而且移轉到模態邏輯——因此清冊是起點，不是上限。
- **「診斷只有在指出某項迷思概念時才有用。」** 診斷學習者達成了哪些課程成果，改把成果當作知識概念，並透過專家驗證的親和對應提供概念關係。對成果導向的學程而言，那是更能據以行動的單位，即使它比較粗糙。
