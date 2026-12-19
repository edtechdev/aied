---
title: "AI 偏誤與不公平如何出現在教育中，我們又能做什麼？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/ai-bias-fairness-education"
source_updated: "2026-12-02T10:36:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: faq
connected_faqs: [ai-grading-fairness-reliability, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works]
connected_podcasts: [correct-answer-trap]
connected_videos: [ai-in-the-feedback-loop]
weight: 80
foundations: [ai-education]
technology: [generative-ai, intelligent-tutoring]
ethics: [bias-mitigation, equity-in-ai-education, privacy, inclusive-learning]
audience: [instructors, administrators, software developers, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

教育 AI 中的偏誤與不公平不是單一問題。研究記錄了偏誤進入系統生命週期幾乎每個階段的方式——訓練資料、模型行為、[[prompt-engineering|提示]]、評分、回饋、分配決策，以及它們底下的基礎設施——而它對講師、開發者、研究者與行政人員的影響各不相同。貫穿這一切的模式一致到可以直說：要子群數字，不要平均值；用結果而非群體規模來定義「弱勢」；把公平當成你設計與稽核出來的東西，而不是事後才拴上去的東西。

## 偏誤與不公平出現在哪裡

**評分與評量。** AI 評分可能懲罰學生書寫所用的語言，而不是它表達出的理解：物理評分系統性地低估解釋較不流暢的學生，為了他們懂什麼而懲罰非母語與較沒自信的寫作者（[[ai-scoring-language-bias-physics|自動評分中的語言偏誤]]）。自動評分也會向分配的中間壓縮，讓最強與最弱的學生暴露最多，而它與人工評分者的不一致程度，會隨成就水準與詞彙量等表面語言特徵而變（[[opraise-automated-marking-ai-assessment-2026|OpRaise，2026]]）。完整的評分圖像，見[[ai-grading-fairness-reliability|評分公平性與可靠性常見問答]]。

**家教、回饋與適性系統。** 適性家教的內部[[student-modeling|學生模型]]可能在不被看見的情況下使整個群體處於不利：對 MATHia 兩個學年、8,549 名學生紀錄的[[knowledge-tracing|貝氏知識追蹤]]公平性稽核發現，整體統計均等值為 −0.077，卻掩蓋了 50 項技能中有 36 項對新興讀者不利，技能層級的偏誤最高達 −0.262——該家教沒有閱讀技能元件，所以閱讀較不流暢的學生在數學上落後（[[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人，2026]]）。回饋工具有自己已記錄的偏斜：四個廣泛使用的 LLM 在收到學生身分資訊時，會以符合刻板印象的方式改變[[ai-feedback-quality|寫作回饋]]——更多讚美、更少批判、假定能力有限——即使作文完全相同（[[marked-pedagogies-linguistic-bias-writing-feedback|Tan 等人，2026]]）。LLM 家教也會隨學習者的人口標籤而變：在 EduFair-Bench 中，每個模型在化學與物理的糾正語氣偏移都超過 0.10，數學中的步驟鷹架與人口條件的相關最高達 |r| = 0.144，而語氣追隨的是標籤，不是推理品質（[[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]]）。甚至對話歷史中隱形存在的人口脈絡也會改變輸出：隱含制約讓某個模型的[[automated-essay-scoring|自動作文分數]]最多膨脹 1.57 分，因為攜帶訊號的是脈絡，而不是明示的屬性（[[demographic-signals-llm-student-assessment-2026|Rooein、Benedetto 與 Hovy，2026]]）。

**儀表板與早期預警。** [[fairness-theatre-early-warning-systems-2026|McConvey 等人（2026）]]在一套以 168,550 筆學生紀錄重建的早期預警系統上，對六種事後公平介入做了壓力測試：沒有一種帶來一致的增益。差距被重新分配，而不是縮小；有兩種方法用群體規模定義弱勢，把全部 706 次修正都指向國際學生，而他們的預測成功率原本就比較高（0.916 對 0.756）；有一種方法則是靠把女性偽陽性率從 0.561 推到 0.837，才達成其性別均等機會目標。被歸入「性別未知」的學生，在每一種方法下的真陽性率都最低。

**生成式產出：文字、圖像與頭像。** 模型會複製主流規範，除非明確檢查。一項涵蓋 31 項教育用文字轉圖像工具研究的系統性回顧發現，圖像一致以白人、男性、西方、瘦、非障礙者為中心，年齡、體型與能力多樣性大致缺席（[[bias-representation-text-to-image-education-2026|Alon 等人，2026]]）。分組助理把學生導向不同的經驗：三個 LLM 在安排 11,200 份軟體工程作業時，把男性送到介面設計而非核心開發的比率至少比女性低 80%，而國籍會獨立於能力改變分配（[[genai-social-bias-software-engineering-education-2026|Entezami 等人，2026]]）。甚至頭像的身分線索也會改變信任：在兩項實驗（N = 396）中，白人頭像被評為更可信、更有能力，而年長的 Black 女性頭像則受到懲罰，這個效果在 STEM 任務中被放大（[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 與 Kyriakidou-Zacharoudiou，2026]]）。寫作工具會把偏誤轉移到學生自己的作品裡：帶有性別偏見的提示會產出更多性別刻板印象的作文，於是工具的偏誤成了學習者的產出（[[gender-bias-transfer-llm-writing|LLM 輔助寫作中的性別偏誤轉移]]）。

**資料、標籤與基礎設施。** 偏誤在任何模型開始訓練之前就存在。現成的姓名偵測工具對非洲名字的召回率為 0.7647、亞洲名字 0.8640，對照歐洲名字 0.9024、美國名字 0.9091，而微調過的模型消除了這些落差（[[ji-de-identification-personally-identifiable-information-2025|Ji 等人，2025]]）。訓練資料與分詞在結構上使代表性不足語言的說話者處於不利（[[structural-silence-underrepresented-language-ai-2026|結構性沉默]]），LLM 生成的學習者輪廓帶有區域與性別先驗，並向下游傳播（[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas 等人，2026]]），而模型背後的基準真值標籤，值得和模型本身受到同樣的檢視（[[ground-truth-reliability-aied|基準真值的可靠性]]）。

**偵測工具對多語寫作者的打擊最重。** 因為[[ai-detection|偵測器]]依文本可預測性分類，第二語言寫作的低困惑度與公式化密度會觸發錯誤的「AI」標記：已有研究誤判大量非母語者的真實 TOEFL 作文（[[angelier-ai-detection-pitfalls-inclusive-assessment-2026|Angelier，2026]]），而編輯一篇非母語論文會讓判定雙向移動——在其中一個偵測器下被標記的機率降低 10.7 個百分點，在另一個之下則提高 5.8 個百分點（[[park-style-confound-ai-detection-non-native-writing-2026|Park、Jeong 與 Kim，2026]]）。

**取用與工具品質也是公平問題。** 數位落差是根本（[[digital-divide|數位取用]]），而品質落差會疊加上去：同一個模型的免費方案在 150 則回應中有 49 則不正確（32.7%），付費方案則是 150 則中 18 則（12%），讓教師稱它「在數學上幾乎沒用」（[[canonigo-teacher-mediation-generative-ai-mathematics-2026|Canonigo，2026]]）。教師一面倒地預期生成式 AI 會擴大不平等——1,057 位受調查教師中有 81% 這麼說，58% 說會大幅擴大（[[watson-rainie-ai-challenge-faculty-survey-2026|Watson 與 Rainie，2026]]）。而 AI 家教的好處不會自動被分配：增益集中在分配跟著需求走的地方，例如以主動的人類家教瞄準門檻以下最遠的學生時，正好在該群體產生略高的成長（75%，p = .065）（[[gurung-hybrid-human-ai-tutoring-2026|Gurung 等人，2026]]），或當專家驗證過的 AI 學習材料把 2.34 分成長的最大比例移到底部五分之一時（[[verified-study-materials-learning-gains-2026|Dang 與 Nguyen，2026]]）。

## 該怎麼辦——依你的角色

**如果你是講師：** 對任何你要採用的工具，問它在你實際教的子群上的錯誤率是多少，而不只是整體準確率。在接受偵測器判定之前，仔細檢查多語寫作者的作品——那些工具會誤判第二語言寫作。生成教材時使用中性提示（中性提示大致能避免誘發性別分化的語言），並把 AI 產出與你自己的標準相比，而不是把它當權威（[[verify-ai-output]]）。評分時，在邊界個案上保留[[human-in-the-loop-ai|人在迴路中]]。

**如果你是軟體開發者：** 跨身分條件稽核——語言、性別、文化、障礙——使用只改變學生脈絡的輸入（隱含訊號的結果顯示，明示屬性不是唯一的通道）。在留出的受試者上測試，而不只是在留出的題目上：在驗證切分上成立的公平增益，在一個真實的學生注意力模型上，10 次執行中有 4 次蒸發（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人，2026]]）。優先在模型內做緩解——微調、方言不變訓練、像 GroupDRO 這種公平感知目標——而不是事後調整輸出（[[bias-mitigation|偏誤緩解方法]]）。絕不從群體規模推斷弱勢，並報告子群指標，包括因為樣本太小而不得不排除的群體（[[ye-fine-tuned-bert-coding-comparison-gpt4-2026|Ye 等人，2026]]正是因此排除了英語學習者與 IEP 學生——你這麼做時要說出來）。

**如果你是研究者：** 報告一個公平指標，就這樣——一份涵蓋 421 項將 NLP 應用於學生評鑑研究的範疇回顧發現，只有 8 項（1.9%）有正式的公平指標（[[nlp-student-evaluation-teaching-scoping-review-2026|Eicher 與 da Silva，2026]]），而在 12 項 AI 與人工評分對照研究中，有十項對人口、語言或社會偏誤隻字未提（[[xu-recentering-humans-ai-assisted-writing-scoring-2026|Xu、Lu 與 Abdi，2026]]）。跨人口維度測試，不只在性別上；報告小組排除情形；並把公平與準確率一起評估，而不是當成事後補記。當你把模型當成歷史家教或不同情境中的家教來稽核時，先做身分條件測試再下結論（[[paternalistic-filter-llm-history-education|家長式過濾]]是那個警惕性的例子）。

**如果你是行政人員：** 採購預測性或生成式工具時，把子群報告與採用前稽核寫成合約條款——早期預警研究的作者把[[governance|採購治理]]、而不是指標最佳化，視為主要防線（[[fairness-theatre-early-warning-systems-2026|McConvey 等人，2026]]）。留意品質分級造成的落差，那會讓資源不足的教室實質上得到更差的工具表現，並把取用與支持及訓練配在一起，而不是只發授權。用[[institutional-ai-policy|機構 AI 政策]]裡的槓桿要求[[ai-use-disclosure|揭露]]與公平報告，並把研發與監督的討論導向[[equity-ethics-pedagogical-safety-research|公平、倫理與教學安全研究慣例]]。

## 什麼沒有用

**整體準確率的說法。** −0.077 的整體均等值，與 50 項技能中有 36 項對某群體不利同時存在；一個看起來均衡的模型，在失衡的切分上幾乎完全漏掉掙扎中的學生（[[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar 等人，2026]]在 80% 精確率下，對低表現者的召回率分別是 8%、12%、16%）。平均值與集中的傷害可以並存。

**事後均等修補。** 早期預警研究裡的每一種介入，不是重新分配錯誤，就是修正本來就占優勢的人，或是靠讓某個群體更不可見來達成均等。修好管線勝過補貼輸出。

**只做一次的緩解。** 偏誤會經由資料、提示、評分與部署重新進入；研究顯示互補策略（公平的訓練目標、提示設計、方言不變性、把理解與語言分開的評分、可解釋性、人類監督）之所以必要，正是因為沒有單一修補能覆蓋整條管線（[[bias-mitigation|偏誤緩解]]）。

## 到哪裡深入

[[bias-mitigation|偏誤緩解]]頁面編目了貫穿整條管線的來源與緩解方法；[[equity-in-ai-education|公平性]]涵蓋取用、表徵與結果三個維度，並為每個維度提供證據；[[automation-bias|自動化偏誤]]涵蓋讀者端的失效——過度信任一個有偏誤或只是錯誤的建議；而[[differential-effects-across-learner-groups|不同學習者群體間的差異效應]]收集了追蹤同一工具如何在不同群體上產生不同落點的研究。
