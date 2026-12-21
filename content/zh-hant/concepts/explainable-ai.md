---
title: 可解釋 AI
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/explainable-ai"
source_updated: "2026-12-18T09:44:42-05:00"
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
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, boujmiraz-student-performance-prediction-review-2026, karran-multi-stakeholder-responsible-ai-2025, cai-eduagent-visual-feedback-python-2026, darban-enhancing-knowledge-gain-virtual-learning-2026, qiang-explainable-education-integrating-educational-domain-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育中的可解釋 AI（XAI）** 是讓 AI 系統的決策對其教育利害關係人——[[learners|學習者]]、教師、[[administrator|行政人員]]、[[parents-and-families|家長]]、研究者與[[stakeholders|政策制定者]]——可辨讀的設計與研究。這個領域堅持的核心區分是：解釋**學科內容**（某項事實為何為真）不同於解釋**AI 系統的決策**（為何這位學習者被指派這項活動、為何這則回應被判為錯誤、有什麼證據支持某項風險預測）。教育帶來獨特的可解釋性需求——帶雜訊的學習資料、能直接支持[[metacognition|後設認知]] 與[[self-regulated-learning|自我調節學習]] 的解釋，以及需要根本不同類型解釋的利害關係人。操作性的設計問題是**解釋品質**，而不只是解釋的有無：一個技術上存在、卻難以閱讀、具誤導性或與其對象錯位的解釋，可能比完全沒有解釋造成更大的傷害。

## 值得思考的問題
- 當[[intelligent-tutoring|AI 家教]] 告訴你為什麼給出某個提示時，那是在解釋*學科內容*，還是在解釋*系統的決策*？你能在自己使用教育 AI 的經驗中，各舉三個例子嗎？
- 教育中誰需要解釋——而學習者、教師與政策制定者需要的是*同一種*解釋嗎？他們各自會拿解釋來做什麼？
- AI 把一位學生標記為有輟學風險。[[teacher-role|教師]] 需要知道什麼才能據以行動，學生又需要知道什麼？同一份解釋對兩者都合適嗎？
- 解釋的*品質*比解釋的*有無*更重要。一個技術上存在的解釋為什麼會失敗——你能想到某次解釋明明在，卻毫無用處、甚至更糟地造成誤導嗎？
- [[trust-calibration|信任]] 與解釋相關，但並不相同。為什麼一個自信、流暢的解釋，會讓人對一個有缺陷的系統產生*虛假的*信心——你又會如何偵測這種情況？

## 引言
教育中的[[ai-education|可解釋 AI]] 指的是一項日益高漲的期待：課堂裡的 AI 系統不該是黑箱。由於教育中的 AI 影響著後果重大的決定——成績、風險標記、[[recommender-systems-and-learning-paths|學習路徑]]、資源推薦——利害關係人日益要求知道系統*做了什麼*結論，也*為什麼*如此。教育把這件事銳化成兩個不同的問題：解釋正在學習的學科內容，以及解釋 AI 系統自身的決策。把兩者混為一談是一種範疇錯誤，且有實際後果：一個把[[physics-education|物理]] 答案解釋得完美無缺的 AI，仍然沒有讓學生和教師看懂*系統*為何把他們列為高風險、為何推薦某項活動，或為何把某則回應判為錯誤。

## 解釋學科內容 vs. 解釋系統的決策
這個領域奠基性的貢獻——XAI-ED 架構（Khosravi et al., 2022）——堅持教育在通用 XAI 之外，有*獨特*的可解釋性需求。其中最核心的，是兩種解釋標的之分：

- **學科內容解釋** 釐清的是*內容*：某個提示為何針對一項[[misconceptions|迷思概念]]、某個答案為何不正確、某項物理結果如何由原理推出。這些是支持[[scaffolding|鷹架]]、[[feedback|回饋]] 與[[metacognition|後設認知]] 的[[pedagogy|教學]] 解釋。
- **系統決策解釋** 釐清的是*模型*：為何這位學習者被指派這項活動、為何系統預測這位學生有風險、有什麼證據支持某項知識追蹤或[[learning-analytics|學習分析]] 預測。這些是支持[[trust-calibration|信任校準]]、[[bias-mitigation|偏誤緩解]] 與問責的透明性解釋。

這個區分之所以重要，是因為兩者服務不同的利害關係人、不同的目的。一個問「為什麼這樣算錯？」的學習者，主要需要的是*學科內容*解釋；一位要決定是否對風險標記採取行動的教師，或一位要稽核偏誤的政策制定者，需要的則是*系統決策*解釋。要設計一份同時服務兩者的解釋，幾乎不可能——這正是多重利害關係人設計成為 XAI-ED 核心主題的原因。

## 誰需要解釋：多重利害關係人設計
- **學習者** 需要的解釋，要能支持他們自己的學習與自我調節——為何給出這個提示、為何自己的答案被判為錯誤、為何推薦這項資源（支持[[self-regulated-learning|自我調節學習]]）。[[student-perspectives-ai-writing-grading-2026|學生視角的證據]] 顯示，學習者在接受 AI *回饋*（有助於修改）與讓渡*評分權威*（保留給人類教師）之間劃出清楚的界線——這是一種經過校準、依功能而定的立場，並由「AI 涉入」的透明揭露所啟動。[[ko-hughes-vsd-student-centered-its-2026|與社區大學學生進行的價值敏感設計研究]] 把這一點說得更清楚：學生偏好*協作式、人性化*的解釋（例如「AI 在這裡可能不確定，我們一起來檢查」），勝過原始的模型信心值或技術性透明，因為透明本身價值不大，除非它直接支持他們的學習。這項研究浮現了透明性 vs. 可解釋性的張力，把解釋設計推向面向學習者的語意，而不是特徵重要性輸出。

EduAgent 提供了一個具體例子：把面向學習者的解釋建進教學之中，而不是事後附加。在其 Python 家教中，Cai 等人（2026）在每次回覆旁向學生展示一條 83 個概念構成的知識圖譜路徑，以及一份可排序、可追溯的檢索來源清單，因此提示背後的證據可以在同一個介面中檢視（[[cai-eduagent-visual-feedback-python-2026|Cai 等人，2026]]）。六人試點對這個介面給了正面評價，但它並沒有測試學生是否善用了證據、或學得更多；可見的來源出處，是一個關於解釋品質的設計假設，而不是它能校準信任的證據。

- **教師** 需要的解釋，要能支持介入——哪些學生有風險，以及*為什麼*、基於什麼證據。[[xai-teachers-trust-edtech-recommendations-2026|與教師進行的可解釋性研究]] 顯示，[[discipline-specific-aied|領域特定]]、以[[curriculum-design|課程]] 語言表述的解釋，比通用的特徵重要性解釋更能建立接受度與校準過的[[trust|信任]]，但教師在完全依賴之前，仍想要真實的課堂經驗——單靠解釋並不能賦予[[trust-calibration|校準]]。

- **可解釋性是透過知覺到的效益發揮作用，而且只在某些情境中。** 在 Karran 等人（2025）的四情境小故事調查中，可解釋性在中介模型中並未直接預測使用意圖（[[karran-multi-stakeholder-responsible-ai-2025|Karran 等人，2025]]）。它提高了教師在評分情境、學生在情緒支持情境中的知覺整體效用與有用性，而在家教情境中則沒有作用，因此解釋的對象與應用，比它是否可得更重要。
- **開發者與研究者** 需要解釋來除錯模型行為、偵測[[bias-mitigation|偏誤]]——讓驅動預測的特徵浮現出來。
- **行政人員與政策制定者** 需要解釋來問責、處理[[privacy|隱私]] 與[[regulation|法規]] 遵循（例如獲得解釋的權利），並稽核 AI 驅動的決定是否公平、是否[[equity-in-ai-education|公平分配]]。

## 取徑與形式
XAI-ED 架構歸納整理了主要的解釋模態：**視覺**（熱力圖、決策樹）、**文字**（自然語言理據）、**以範例為基礎**（反事實、最近鄰）、**特徵重要性** 排序、**規則抽取** 與**模型簡化**。它同時把各種取徑對應到模型類別：

- **白箱** 模型（決策樹、線性模型、規則式）本身即可解釋。
- **黑箱** 模型（[[machine-learning|神經網路]]、集成模型）需要事後的解釋方法。
- **玻璃箱** 取徑試圖在準確率與透明性之間取得平衡。

具體的 AIED 證據基礎橫跨上述所有取徑。**可解釋的[[knowledge-tracing|知識追蹤]]** 讓學習者知識模型可以直接被檢視（[[huang-interpretable-knowledge-tracing-2026|Huang et al. (2026)]]、[[explainable-probabilistic-kt|Wu et al. (2026)]]、[[neural-symbolic-knowledge-tracing|Hooshyar et al. (2026)]]）。**自我解釋的替代模型** 把黑箱模型蒸餾成一個小型、可解釋、用於[[learning-analytics|學習分析]] 的[[llm|語言模型]]（[[distilling-self-explaining-lm-learning-analytics-2026|Pan et al., 2026]]）。**反事實解釋**——「要改變什麼才會有不同的結果」——支持教育決策輔助與救濟（[[sc2r-counterfactual-recourse-educational-2026|Le et al., 2026]]）。**聯邦式加上可解釋的學習分析** 顯示，即使排序穩定性維持，解釋品質也可能漂移（校準退化），這凸顯解釋不是固定屬性，而是必須被測量的系統輸出（[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch et al., 2026]]）。而**可解釋的[[affective-computing|情感]] ITS** 展示了[[affective-tutoring|情緒感知]] 家教中的解釋（[[multimodal-affective-its-presentation|Suen et al. (2026)]]）。
- **這個領域自己的預測文獻幾乎什麼都沒有解釋。** 一份針對 72 項學生表現預測研究的 [[meta-analysis-systematic-review|PRISMA 回顧]]統計，在建立神經網路或集成模型的研究中，只有 6 項提供了事後解釋，占 14%，其中 SHAP 有 5 項、LIME 有 1 項，Anchors 與 integrated gradients 則一項都沒有（[[boujmiraz-student-performance-prediction-review-2026|Boujmiraz 等人，2026]]）。該回顧把這個落差解讀為組織問題：解釋是在單一機構內部建構的，而可解釋性既不會修復一個不平衡的資料集，也不會修復一個不公平的標籤。

- **外部測量繞開了不忠實陳述的問題。** 過濾式決策日誌把工具軌跡重建為一棵來源樹，並以四項決定性訊號排序證據，使影響分數能獨立於推薦本身被驗證，而以反事實方式移除工具，也確認了排序確實追蹤依賴關係（[[filtered-decision-logs-transparency-genai-2026|Anbalagan et al. (2026)]]）。

## 解釋品質，而非解釋的有無
證據中反覆出現的教訓是：**有解釋還不夠**；解釋必須適合其對象、準確，並與利害程度相稱。XAI-ED 架構明確指出這些陷阱：

- **解釋超載** —— 資訊太多會淹沒使用者，抵銷了原本的好處。
- **誤導性解釋** —— 事後解釋可能不反映模型實際的推理，帶來虛假的信心。
- **確認偏誤** —— 使用者會選擇性地注意那些印證既有信念的解釋。
- **過度信任** —— 流暢的解釋會在有缺陷的系統上製造虛假的信心，助長[[cognitive-offloading|過度依賴]]（[[trust-calibration|信任校準]] 的反面）。
- **鑽系統漏洞** —— 學生可能利用解釋來繞過真正的學習。

解釋品質也有公平的向度：一個技術上存在、但對某位利害關係人而言難以閱讀的解釋——或掩蓋了預測中[[bias-mitigation|偏誤]] 的解釋——就沒能達成它的目的。這就是為什麼設計問題是*品質與契合*，也是為什麼以人為中心、依利害關係人量身設計的解釋，與解釋的技術生成不可分割。有效的 XAI 是一種為接收者認知需求量身設計的溝通行動，而不只是技術產物。

解釋並不總是能拉平差距。在一項 250 名七年級學生參與的 2 × 2 情境實驗中，針對[[math-education|數學]]分數的書面理據在兩種條件下都提高了接受度與感知公平性，卻反而擴大了、而非縮小了[[teacher-role|教師]] 決定與 AI 決定之間的落差（[[decision-making-agent-student-decision-acceptance-2026|Zhang et al. (2026)]]）。

引用文獻的行為比較像可信度線索，而不是正確性的證據：在一個辯論介面上附加引用與權威訊號，使人們放棄正確判斷、轉而接受 AI 立場的比率從 15.0% 升到 31.8%，而被引用的案例有時被錯誤歸屬，甚至是虛構的（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]）。

推理過程的展示，在面向教師的測試中也沒有比較好。[[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] 讓 303 位國小教師在每個 AI 答案之前看一段思維鏈軌跡、之後看一個來源連結：兩者都沒有改變錯誤偵測或信任，而拿到連結的人只有 8.8% 實際點擊，平均停留 1.4 秒。

兩項告誡把這一點說得更銳利，而兩者都是這個主題最新研究的核心。第一，解釋的機制本身並不中立：LIME 與 SHAP 這類事後方法可能不忠實於模型的實際行為，因此一個技術上存在的解釋，可能造成誤導而非提供資訊（[[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]]，援引 Chuan et al. 2024）。第二，**解釋不等於問責**。一份說明哪些特徵驅動預測的陳述，並不揭示那些特徵是否適合使用、訓練資料是否具代表性，或系統的設計是否反映了健全的判斷；解釋可以製造透明的表象，卻讓產生某項決定的結構條件原封不動（Mittelstadt et al. 2019）。對教育而言，這意味著要持續追問的不是有沒有產出解釋，而是收到解釋的人——學生、教師、輔導人員——是否能理解它、據以行動，或質疑它背後的決定。同樣的可辨讀性失效，也出現在[[automated-assessment|自動化評量]] 的安全面：[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）對 AI 評分工具的紅隊測試]] 發現，它在阻擋一次提示注入之後，默默關閉了對話功能。儘管它已宣稱絕不會遵從內嵌的指令，卻在同一份檔案上又六度遵從了它們，讓使用者沒有任何可靠的訊號可以據以決定信任。

Kainth（2026）主張，一項決定能否被質疑，在任何解釋寫下之前就已經定案，因為一個只以教育者本人評分訓練、逐題運作的分類器，其訓練資料完全可以被明確指定、輸出也可重複，而被提示的[[generative-ai|生成式]]評分器兩者皆無（[[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]）。問責於是成為架構選擇，而非溝通問題，而他為生成式模型找到的位置，是替評分者已經認可的評語進行撰寫。

**設計即可解釋** 是針對事後忠實性問題的一種答案。[[li-explainable-trustworthy-llm-teacher-assessment-2025|Li、Yang 與 Fang（2025）]] 讓解釋解碼器以決定[[assessment|評量]] 的同一份融合表徵與預測分數作為參數，因此[[formative-assessment|形成性]] 提問上的低分，會產生一份點名「探測性問題不足」的理據，並搭配對課程標準與學科特定[[rubrics|評分規準]] 動作的雙鏡注意力。注意力與評分規準的對齊率達 78.0%，相較於 GPT-4 零樣本的 41.7% 與 BERT 的 32.1%，而忠實性則以反事實刪除評分規準關鍵片段，加上人類在評分規準錨定檢核表上的評分來探測，得出解釋可信度分數 0.78——比 BERT-base 高出 0.31。這項稽核也顯示架構主張在哪裡變薄：在情緒線索上，模型分配了 28.4% 的注意力權重，而專家為 15.2%（對齊度 0.53），其中一個失敗案例把 28% 分配給 "frustrated" 這個詞元，作者將其解讀為對情感的過度擬合、而非對教學的關注，並指出這是待改進的領域。把解釋嵌入決策路徑，能讓它比事後理據更忠實；但這不使它正確。

**模型說它用了什麼，取決於模型家族，和取決於資料一樣多。** 在單一世代樣本上的七個模型中，[[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar 等人（2026）]] 發現符號式取徑倚重認知與[[motivation|動機]] 因素，次符號模型倚重認知面向、習得知識與性別，而兩者都大致忽略了後設認知因素，神經符號模型則使用了一組更整合的因素。同樣的學生、同樣的指標，卻產出不同的「什麼才重要」的陳述，因此與[[learning-theories|學習理論]] 的對齊，變成關於歸因的主張，而不是關於準確率的主張。

用來認證解釋品質的指標，並沒有測到契合度。在一項 166 位參與者、比較三種顯著性方法（LIME、Grad-CAM、Guided Backpropagation）的預註冊研究中，滿意度與信任評分在各條件間持平，一項任務測量偏好 Grad-CAM，而數學忠實性指標偏好 Guided Backpropagation——三類證據指向三種不同的方法（[[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]）。有些指標與表現的關係，方向與這些指標原本要認證的方向相反。忠實性分數是關於模型的證據，而不是關於使用者能否據以行動的證據。

一個推薦系統可以帶著解釋，卻仍然沒能達成這些解釋原本要支持的主張：在單一課程的 Moodle 日誌上，路徑式與反事實解釋讓排序品質維持高檔，但目錄層級的熱門度偏誤在公平性訓練與多樣性重排之後依然存在，而反事實穩定性只維持在中等程度（[[fair-explainable-edu-recommendations|Evangelista & Bukhari (2026)]]）。點名一項推薦背後的特徵，對它取材的池子是否公平，什麼也沒說。

檢驗的重點不是一則解釋是否被信任，而是它能否促成修正。Vasconcelos 等人（2023）比較了標示區域與書面理據，發現標示在中等難度任務上把過度依賴減少了 1.63 分，在困難任務上減少 1.632 分，而在困難條件下，顯著的錯誤把過度依賴降到平均值 0%；參與者更偏好的書面路徑解釋，移動的幅度反而較小。此處的解釋品質是對個案的可查核性，而不是理據的流暢度。

## 實務意涵
如果解釋品質決定 XAI 是否有用，那麼產出解釋就必須被當成一種專業習慣來教，而不是當成一項能力來展示。[[lund-socially-accountable-data-science-xai-2026|Lund 及其同僚（2026）]] 主張橫跨四大支柱來做這件事——**可回答性**（有義務向受影響者說明理由）、**責任**（在整個生命週期預先設想傷害，而非事後辯護）、**執行**（課程內部的後果）與**反身性**（對自身預設的書面檢視）——每一項都有自己的作業，也都有自己的課堂成本。

就可解釋性而言，真正要緊的是那些逼解釋離開筆記本的作業：與準確率指標並列計分的模型卡，以及結構化的解釋稽核——學生把可解釋性工具套用到自己的模型上，然後向一群沒有共同技術背景的聽眾呈現結果。執行是最常在倫理相關課程中缺席的支柱，也是讓其餘三者不只是象徵的支柱——獎勵負責任記錄的評分規準、可因[[ethics|倫理]] 理由退回修改的專題，以及依問責標準（而非僅依技術標準）進行的[[peer-assessment|同儕評閱]]。這篇論文也坦率指出，這些工具的成本差異極大：模型卡與立場聲明不需要新軟體，風險只在於流於形式的遵循，而同儕評議小組與利害關係人參與則需要協調與機構支持，這也是它建議分階段採用、而非全有或全無的原因。關於這些在學程中應落在何處，見[[curriculum-design|課程設計]]。

## 常見誤解
- **「引用文獻讓解釋變得可信。」** 引用文獻的行為比較像**可信度線索，而不是正確性的證據**：在一個辯論介面上附加引用與權威訊號，**使人們放棄正確判斷、轉而接受 AI 立場的比率從 15.0% 升到 31.8%**。來源資訊讓錯誤答案更有說服力，正好與原本的意圖相反。
- **「一個讓使用者滿意的解釋，就已經解釋了系統。」** 同樣的可辨讀性失效，也出現在[[automated-assessment|自動化評量]] 的安全面：[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）的紅隊測試]] 發現，一個日常的評分流程可以被注入的指令操弄。聽來合理的敘事與可稽核的敘事，是不同的東西。
- **「忠實性是一種不必探測就能宣稱的屬性。」** 被測量的忠實性需要**反事實刪除評分規準關鍵片段**，並搭配人類評分。注意力與評分規準的對齊率達到**78.0%，相較於 GPT-4 零樣本的 41.7% 與 BERT 的 32.1%**，這是那種探測所得的比較結果，而不是關於可解釋性的宣稱。

## 參考文獻
Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
