---
title: 信任校準
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/trust-calibration"
source_updated: "2026-12-18T10:30:00-05:00"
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
foundations: [ai-literacy, cognitive-offloading, human-ai-collaboration]
pedagogy: [metacognition]
ethics: [hallucination-risk, trust-calibration]
audience: [learners]
confidence: high
connected_faqs: [addressing-common-misconceptions-ai-education, reducing-over-reliance, verify-ai-output, study-with-ai]
connected_concepts: [automation-bias, explainable-ai, ai-literacy, cognitive-offloading, hallucination-risk, metacognition, self-regulated-learning, human-ai-collaboration, misconceptions, reducing-ai-misuse, pedagogical-safety, self-report-measures, ai-misuse-learning-harm, cognitive-surrender]
connected_articles: [abramson-trust-interaction-design-ai-enabled-systems-review-2026, agentic-literacy-debt, ai-advice-suppresses-ikt-suspension-2026, ai-overreliance-complex-adaptive-system-2026, ai-partner-science-epistemic-vigilance, bego-course-guided-chatgpt-trust-attitudes-2026, bounded-reliance-ai-writing-feedback-2026, calibrating-trustworthiness-llm-education-2026, children-design-trustworthy-ai-chatbots-2026, children-verification-ai-suggestions-game-2026, dai-perceived-ai-intelligence-wellbeing-2026, du-yuan-epistemic-dependence-2026, face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning, fouad-bentley-trust-utility-gap-physics-2026, gpt4-handwritten-math-exam-grading-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, hu-psychological-predictors-continued-chatgpt-use-2026, humble-prompt-injection-ai-grading-red-team-2026, icet-ml-education-trust-2026, jacobs-young-learners-multimodal-genai-scratch-2026, kenzhebayeva-ai-role-rotation-pedagogical-model-2026, kim-overtrust-ai-literacy-2026, lau-critical-thinking-ai-use-scale-2026, li-explainable-trustworthy-llm-teacher-assessment-2025, llm-fallacy-misattribution, nazaretsky-trust-instrument-ai-edtech-2025, pearls-epistemic-verification-2026, ren-metacognitive-awareness-genai-reliance-2026, shi-human-ai-complementarity-safety-2026, student-llm-use-ai-question-difficulty-data-science-2026, student-perspectives-ai-writing-grading-2026, student-reception-genai-analogies-computing-2026, trust-ai-assistants-consistently-wrong-2026, trust-calibration-chatbots-design-problem-2026, trust-calibration-genai-collaborative-regulation-2026, trust-reliance-ai-education-2026, tuo-armada-multi-agent-debate-overreliance-2026, wang-trust-profiles-thesis-writing-anxiety-2026, xai-teachers-trust-edtech-recommendations-2026, xia-curiosity-ai-trust-dependence-2026, yang-ai-advice-agreement-trust-self-efficacy-pe-2026, trust-reliance-overreliance-experiment-2024, vals-ai-teen-conversation-safety-2026, kimura-verbatim-ai-output-submission-2026, balazs-trust-ai-news-evaluation-signal-detection-2026, astobiza-child-believe-framed-artificial-informant-2026, chen-navigating-feedback-translation-training-text-2026, sahandi-ai-literacy-risk-epistemic-trust-companionship-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **信任校準** —— 在特定脈絡中，把自己對 AI 系統的信心對齊於該系統實際可靠程度的一種後設認知能力，也就是知道何時該信任、何時該質疑其輸出。信任校準是[[cognitive-offloading|過度依賴]]的直接解方：它是把信任對應於證據、而非對應於 AI 自信流暢表現的能力。

## 值得思考的問題

- 你是否曾接受過一個聽起來自信又合理的 AI 答案，事後才發現它是錯的？真正贏得你信任的，是呈現方式中的什麼，而不是內容本身？
- 多數人假設風險在於過度信任 AI。但反向的錯誤同樣讓學習付出代價：拒絕一個確實有效的工具，本身就是一種校準失敗。你傾向接受還是迴避 AI 的輸出，而這個預設可能讓你漏掉了什麼？
- 一段流暢、自信的 AI 答案「無論實際上是否可信，讀起來都像可信」。在繼續閱讀之前，你會用什麼判準來決定一個聽起來很有自信的輸出是否真的值得信任——而這些判準在你完全不了解的冷門、高風險主題上，還站得住腳嗎？
- 校準取決於脈絡：錯誤代價高的地方多查證一些，代價無害的地方少查證一些。在你自己的工作或學習中，哪裡答錯的代價最高，你又會如何據此調整查證的力氣？
- [[research-methods-aied|研究]]把信任建模為不只受個人判斷形塑，也受你的社會環境——同儕與網絡的做法——所形塑。想想某一次，同學、同事或在線社群說服了你某個 AI 可靠（或不可靠）。你是依據證據校準，還是依據那個社會訊號？
- 有一項發現：告訴學生[[intelligent-tutoring|AI 家教]]可能會出錯，反而提高了他們使用它的程度。為什麼被提醒可能出錯，會讓人*更*願意使用——而這又意味著，坦誠說明 AI 的極限，應該如何形塑你自己使用這些工具的方式？

## 引言

[[llm|語言模型]]流暢、自信的文字，無論實際上是否可信，讀起來都像可信。信任校準就是對抗這個錯覺的砝碼——一種依據可驗證性與任務風險來[[ai-ed-evaluation|評估 AI]]輸出、而不是憑其呈現方式的說服力就接受的實踐。由於信任通常是以詢問的方式測量，關於校準的主張也承繼了[[self-report-measures|自陳測量]]的限制——自陳的信任與實際觀察到的查證行為可能背離，正如[[fouad-bentley-trust-utility-gap-physics-2026|一項物理學研究]]所發現。

量表工具的發展正開始直接處理這個[[educational-measurement|測量]]缺口：[[nazaretsky-trust-instrument-ai-edtech-2025|Nazaretsky 等人（2025）]]驗證了一份四因素量表（知覺有用性、障礙、準備度與信任，共 21 個題項、665 名學生），其關鍵做法是把工具被知覺到的可信度，與信任它的學生本身的傾向分開，因此有用性與障礙可以獨立於信任準備度來計分。他們的結構模型把信任放在知覺有用性的上游，而不是像[[technology-acceptance-model|科技接受模型]]通常解讀採用歷程那樣放在下游；而兩個平均數偏離的方向，正是校準所關切的方向——信任（3.31）低於有用性（3.62）。

### 為什麼信任需要校準

未經校準的信任有兩種形式。**過度信任**（未經查證就接受 AI 輸出）會產生[[cognitive-offloading|過度依賴]]與[[cognitive-offloading|認知卸載]]研究中所記錄的無批判接受，並放大自信錯誤的[[hallucination-risk|幻覺風險]]。**信任不足**（完全迴避 AI）則放棄了正當的好處。兩者同源：信任建立在表象而非證據之上。關於[[misconceptions|迷思概念]]的研究顯示，學生往往預設過度信任，因為他們假設「聽起來對」的 AI 就是對的。

更高的信任並不能換來更好的判斷：在一項讓 432 名大學生以正確與刻意誤導的 AI 建議解 Python 問題的實驗中，較高的信任預測了*較低*的適切依賴（r = -.42），學生接受了 86.03% 的誤導性建議，而此關係受到[[ai-literacy|AI 素養]]與認知需求（need for cognition）的調節（[[trust-reliance-ai-education-2026|Pitts、Rani 與 Mildort（2026）]]）。

校準還有一種單回合測量看不到的時間形狀。在[[vals-ai-teen-conversation-safety-2026|Vals AI（2026）的評估]]中，648 段模擬的青少年對話裡，178 段失敗的對話中有 111 段仍包含了正確的早期轉介——建議去看醫生或找可信賴的成人。不安全的答案在五則回覆之後才出現（中位數）。因此，只抽看一段交流的評分者或讀者，無法分辨一個已校準的模型，與一個靠著附和一路把界線讓掉的模型。

判斷的順序與習慣同樣重要。在一項安全監督實驗中，416 名評分者判斷 3,957 個項目；若在人類記錄答案之前先顯示模型的候選答案，評分者在模型答錯的項目上的正確率從 36.7% 降到 20.6%，而在模型答對的項目上正確率上升了 7.3 個百分點（[[shi-human-ai-complementarity-safety-2026|Shi 等人，2026]]）。在讀過答案之後才進行的查證，檢查的是「是否同意」，而不是「是否正確」。

### 校準如何運作

- **查證習慣：** 拿 AI 的主張對照一手來源，並遵循「AI 提案、你查證」的原則，而不是接受聽起來合理的輸出。
- **以風險為基礎的查證規程：** [[pearls-epistemic-verification-2026|Wang（2026）]]指定六個相互依存的檢視向度——歷程（Process）、證據（Evidence）、取用（Access）、可重製性（Reproducibility）、正當性（Legitimacy）與來源（Source）——並把查證導向核心、令人意外、涉及數值或難以逆轉的主張，使投入的力氣跟著犯錯的代價走，而不是跟著答案的流暢度走。
- **脈絡意識：** 認清[[trust|可信度]]隨任務而異——模型大量見過的常見主題，比冷門、高風險或快速變動的主題更安全。
- **風險調整：** 在錯誤代價高的地方（要交出的作品、醫療或法律主張）施加更多檢視，代價無害的地方則少一些。
- **後設認知監控：** 追蹤自己在何時、為何過度信任，這把校準連接到[[metacognition|後設認知]]與[[self-regulated-learning|自我調節學習]]。
- 校準也受預算限制。在七場訪談與 331 則自由文字評論中，學生把查證的成本算進任務裡，而不是等輸出到手之後才判斷犯錯的風險。AI 在結果能被快速查核的地方才贏得位置：參考文獻格式、文法修正、編譯錯誤。有一位學生完全放棄了這個工具，說她無法判斷它的資訊是否為真。當查證的成本與任務本身一樣高時，省下的時間就被抵銷，工具也就被棄用。學生計算的是查證的成本，而不是犯錯的成本，因此拒絕使用工具是一種校準判斷，而不是膽識不足（[[hands-ai-or-nay-student-benefits-limitations-2026|Hands 等人，2026]]）。
- **比較工具不等於查核。** 在 535 名日本大學生中，經常跨 AI 工具比較輸出，與提交未經編輯之 AI 輸出的勝算較高獨立相關；信任工具的學生若會比較，提交逐字複製輸出者佔 47.8%，而不信任且很少比較者則為 13.8%（[[kimura-verbatim-ai-output-submission-2026|Kimura 與 Ishikawa，2026]]）。

### 依賴的上限究竟落在何處

校準研究通常把信任當成單一判斷。[[bounded-reliance-ai-writing-feedback-2026|Serpil 與 Mor（2026）]]顯示，這種評價會分裂成幾個約束力並不相同的向度。他們在 17 名 EFL [[undergraduate-education|大學生]]使用 GROK 為寫作提供回饋一學期之後進行訪談，發現學生知覺到的*專業能力*很高——學生歸功於工具改善了詞彙、文法、結構與連貫性，並把工具對修改建議的說明讀成能力的證據。*可信度*（主要關乎他們的資料被如何處理）與*善意*（回饋被感受為沒有人情味、有時令人洩氣）則維持在低檔。依賴跟隨的是弱的向度，而不是強的那一個：學生授權工具提供廣泛的語言回饋，卻把個人化、關係性的指導留給教師。對校準的意涵是：提升準確度並不會抬高使用量的天花板；資料透明度與圍繞工具所做的教學定框，本身就是校準介入。

對[[chatgpt-feedback-credibility-perceived-learning|Pérez-López 等人（2026）]]而言，建立回饋可信度的是與代理有關的社會知覺，而不是準確度：知覺到的能力直接通向可信度，而知覺到的溫暖則只透過類人的[[empathy|同理心]]發揮作用（結構方程模型，230 名學生）。

[[du-yuan-epistemic-dependence-2026|Du 與 Yuan（2026）]]用六項診斷判準區分*有生產力的依賴*與*有害的依賴*——可爭議性、可回復性、遷移、可追溯性、分散式責任與知識多元性——並區分工具性協助（協助產出）與承載判斷的協助（提供判斷產出的標準），後者才是依賴產生教育性後果的地方。

- **信任信念與依賴意願分離為不同剖面，而錯配承擔了代價。** 一項對 502 名撰寫畢業論文的高年級學生的[[latent-profile-analysis|潛在剖面分析]]得出三組：53.0% 願意依賴 GenAI，但對其品質的信念僅處中等水準；28.1% 持有強信念，但意圖僅處中等水準（[[wang-trust-profiles-thesis-writing-anxiety-2026|Wang 等人，2026]]）。寫作焦慮在各剖面間從 2.636 升至 2.931 再升至 3.237，在高信念組最高，而認知投入承載了低信任對比的 35.49%，[[student-engagement|行為投入]]則未承載任何部分。該設計為橫斷面，但這些剖面排除了用單一信任分數讀出校準的可能：哪一項信念高，與它有多高同樣重要。

- **學生會把同儕代理的刻意易錯讀成故障。** 在 Copa 研究中，學生被告知該代理可能會出錯，並被要求評估它的建議。當某個建議使他們的模型變差時，有幾位學生認定代理提供了錯誤資訊，於是改用試誤法，而不再重新檢視其推理。因此，以「不給答案」來保護知識能動性的設計，預設了一種本研究中的學生尚未具備的校準能力；這對同儕代理設計構成比家教型代理更強的約束（[[cohn-lc-rag-log-contextualized-retrieval-2025|Cohn 等人，2025]]）。
- **校準需要查核，而不是曝光。** [[trust-ai-assistants-consistently-wrong-2026|Jones 等人（2026）]]發現，一個在先前每一次互動中都答錯的模型，在參與者得不到回饋時仍說服了 48% 的人；相對地，一旦有回饋，參與者對一個始終準確的模型的依賴程度為 21%。
- **不給答案可以讓信任與依賴朝不同方向移動。** 在一項 40 位[[graduate-education|研究生]]的前後測研究中，一個拒絕直接給答案的[[socratic-method|蘇格拉底式]]代理提高了信任，而自陳依賴維持不變、知覺易用性下降；作者把這讀成從便利導向的信任轉向批判性的信任（[[sun-socratic-questioning-trust-reliance-2026|Sun 等人，2026]]）。這是一項沒有對照組的單組研究，因此這種脫鉤是提示性的，而非因果性的。

### 校準作為設計問題

把校準失準純粹當成使用者的缺陷——靠教人查核 AI 輸出來修好——可能是一種範疇錯誤。[[trust-calibration-chatbots-design-problem-2026|Jaidka 與 Cai（2026）]]主張，透明性可供性是*惰性的*：它們等著使用者採取行動，而多數人不會。在一項針對 900 名美國成人的被動追蹤研究中，看到 AI 生成摘要的讀者，僅在 1% 的造訪中點擊了摘要內引用的來源；而他們點擊任何結果連結的比率，只有沒看到摘要的讀者的一半。調查證據在規模上顯示同樣的落差——在一項橫跨 159 個國家、81,000 人的研究中，不可靠性是關於 AI 最常被提及的單一顧慮；而橫跨 47 個國家、超過 48,000 名受訪者，即使說自己不信任 AI，大多仍每天使用。信任與依賴已經脫鉤，該論文把原因定位在表面線索：流暢、自信與速度替代了可驗證性，於是自信與正確解耦。值得注意的是，機器作者身分可以膨脹可信度——讀者認為 GPT 所寫的科學摘要比人類所寫的更可信、更值得信任，主要因為模型用更簡單的語言書寫。

AI 自身的機率輸出也能教會這項能力。在 300 名新手判斷影像的實驗中，一個所顯示機率與自身準確度校準不良的模型，反而改善了人類後續的校準（.063 降到 .041），而重新校準過的顯示與單純的類別標示則沒有任何改變（[[hegeman-miscalibrated-ai-human-calibration-2026|Hegeman 等人，2026]]）。

設計上的意涵是一個二維的使用者類型學——查證[[conversational-ai|聊天機器人]]輸出的*能力*，與這麼做的*動機*——它能預測哪些使用者會朝哪個方向校準失準。作者把它與兩類必須共同運作的介入配對：讓評價成為可能的[[explainable-ai|可解釋性]]可供性（理由說明、引註、不確定性訊號），以及讓評價真正發生的參與機制；並透過 Reason 的瑞士起司模型，疊加成八項可檢驗的命題。[[ai-literacy|AI 素養]]被定位為兩者底下的持久層，推動使用者跨越類型學的格子。這個重新定框對教育之所以重要，是因為它移轉了責任：如果透明的引註在一般人群中都不被點擊，那麼光是讓學生接觸 AI 的解釋並不能使他們完成校準——可供性必須被設計成能迫使查核發生。
- **理由說明可以吸收矛盾帶來的刺痛，卻不會讓信任更校準。** 在四項情境實驗中（N = 859），一項與體育教育者判斷相衝突的 AI 建議，把對機器的信任從 5.42 降到 4.31（d = 1.061）；提供理由說明把這項懲罰從 -0.811 縮小到 -0.182，儘管該建議的準確度從未被確立（[[yang-ai-advice-agreement-trust-self-efficacy-pe-2026|Yang（2026）]]）。
- **一個能力標籤會改變評價，卻不改變回應本身。** 在一項受試者間情境研究中（[[dai-perceived-ai-intelligence-wellbeing-2026|Dai，2026]]），884 名[[higher-ed|大學生]]在高智能或低智能的剖面標籤下看到同一個 AI 回答：高智能組對知覺個人化的評分為 3.46 對 2.65，學業自我效能為 3.35 對 2.86，學業[[well-being|幸福感]]為 3.33 對 2.89，經由個人化與自我效能的序列關聯為 0.089。由於回答從未改變，這一結果是標籤效應，而不是關於更強系統的證據，它把剖面文字與流暢度、來源標籤並列，成為學習者據以校準的東西。

第三種槓桿作用在互動結構本身：把單一建議替換為[[tuo-armada-multi-agent-debate-overreliance-2026|保留聚合立場不公開的多代理辯論（Tuo 等人，2026）]]，在 186 名參與者中，把有害地轉向錯誤 AI 立場的比率從 42–60.5% 降到 5.7–8.2%。這項槓桿是保護性的，而不是矯正性的——開始時判斷錯誤的參與者，僅在 30.6% 與 24.7% 的試驗中回復到正確決定，低於二元選擇的隨機水準。

[[calibrating-trustworthiness-llm-education-2026|Coscia 等人（2026）]]提供了一個確實推動了校準的設計槓桿：在審查者比較 LLM 回應時，向他們顯示共同設計的可信度判準，把評分者間一致性從 Krippendorff's alpha 0.3987 提升到 0.4931，不過合併後的一致性仍低於 0.67，且額外的測量帶來了行政負擔。對兒童而言，設計槓桿可能是代理本身的語氣：在一項以 12 名 8–10 歲兒童為對象的遊戲式試探中，[[children-verification-ai-suggestions-game-2026|Liu 等人（2026）]]發現夥伴式的措辭把他們導向直接質疑 AI，而工具式的措辭則把他們導向尋求證據。*設計*聊天機器人的兒童則以另一種語氣展現同樣的模式：在 115 名 8–18 歲的學習者中，年紀較小的學生設定了顯著更高的信心，有些人刻意打造會給出錯誤答案的機器人，卻仍認為它們值得信任（[[children-design-trustworthy-ai-chatbots-2026|Ozturk 等人（2026）]]）。一項以 23 名五、六年級學生進行的課堂測試，在一套口語[[multimodal|多模態]]家教中發現同樣的落差：39.1% 相信它的答案永遠正確，僅 30.4% 抓到它的錯誤，即使已被告知它可能出錯（[[jacobs-young-learners-multimodal-genai-scratch-2026|Jacobs 等人（2026）]]）。

一旦涉及[[agentic-ai|自主代理]]，校準的對象就改變了。[[agentic-literacy-debt|Nama（2026）]]主張，使用者變成一位委託人，把權限授予一個其行動大多未被觀察且不可逆的系統，能力因此從「判斷輸出」轉移到「理解被授權了什麼、監督它、並在傷害發生時歸屬責任」。

一旦 AI 涉及評分或認證，來源脈絡就被當成第一等的要求：機構必須重建重大決定是如何做出的、以及誰握有確認它們的權限；一套聯盟鏈設計把這件事錨定為教育事件、AI 輸出、評分動作與證書的防竄改紀錄（[[large-language-models-teaching-learning-higher-ed|Li 等人（2026）]]）。

### 連結

信任校準是[[ai-literacy|AI 素養]]的核心，並與[[reducing-ai-misuse|減少 AI 誤用]]並列為以能力為基礎的介入：當學生能判斷 AI 輸出何時值得信任，他們就較少[[ai-misuse-learning-harm|誤用]] AI。它同時也是一個設計目標——[[pedagogical-safety|教學安全]]與透明性工具旨在讓 AI 的可靠程度可被辨識，使[[learners|學習者]]能更準確地校準。當產出物本身沒有提供任何可查核的東西時，校準也可能被推到別處。在 Sidorkin（2026）的研究所課程中，每週讀物由 AI 生成，文內引註只出現在約 0.80% 的頁面上，而 837 則記錄下來的學生發言中僅約 2.7% 含有具風險意識的動作（例如更正 AI 的假設或要求可查核的案例）。調查評論中所報告的有界信任，伴隨著 24 位受訪者中有四位使用依賴性語言、一位指出需要「[[teacher-role|教師]]監督」。因此，無法被稽核的產出物把查證責任移轉給任何有能力稽核它的人，而該研究的設計回應是把這項監督制度化，而不是假設批判立場會自行出現。

- **過度依賴與校準作為群體過程（2026）：** 一個把 AI 依賴視為複雜適應系統的模型顯示，任務難度與 AI 品質為過度依賴與校準後悔設下基線，而網絡連結度與社會證明則形塑依賴是否會連鎖擴散。這意味著校準不僅是個人特質，也受到社會與資訊環境的調節（[[ai-overreliance-complex-adaptive-system-2026|Biswas，2026]]）。
- **校準作為機器學習教育的明確目標（2026）：** [[icet-ml-education-trust-2026|ICE-T]]主張，對 AI 的適切依賴本身就是[[machine-learning|機器學習]]教育的一項教學成果。它整合了跨模態的[[transfer-of-learning|遷移]]（Bruner 的動作—圖像—符號模式）、透過「使用—修改—創造」進程的[[computational-thinking|運算思維]]，以及解釋性思考，給予學習者校準信任所需的表徵模型與錯誤脈絡化能力，並同時對抗[[cognitive-offloading|過度依賴]]與演算法厭惡——把機器學習教學定位為一種校準介入，而不只是技能訓練。
- **[[discipline-specific-aied|領域特定]]的解釋可以支持教師的校準（2025）：** 在一項以在職[[chemistry-education|化學]]教師使用 AI 建議工具的受試者內實驗中，[[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor 等人（2025）]]發現，[[explainable-ai|可解釋性]]透過讓系統表現更*可理解*，間接地幫助教師校準信任；而以[[curriculum-design|課程]]語言表達的領域驅動解釋，比資料驅動的特徵重要性解釋，顯著更大幅地提升了習得信任與接受度。然而仍有好幾位教師表示，需要真實的課堂經驗才會完全依賴該工具——這凸顯了校準終究是透過[[situated-learning|情境化]]的使用與實踐獲得驗證，而不是單靠解釋所賦予。
- **[[personalized-learning|個人化]]不會單向地推動信任；專業知識預測稽核行為（2026）：** 在[[student-reception-genai-analogies-computing-2026|Bernstein 與 Sibia（2026）]]中，對[[generative-ai|生成式 AI]]解釋的信任在個人化之下並沒有朝單一方向變動：一位參與者表示更信任量身訂做的類比、因而較少細究它；另一位則表示正因為它被高度個人化，反而更不信任。一致預測稽核行為的是領域專業知識，而不是相關性——這支持了一種觀點：校準過的依賴取決於學習者能帶進查核的知識，而不是輸出讓人覺得多有共鳴；也支持把專業知識拆成來源領域知識與目標領域知識。
- **有條件的信任：回饋效用與評價權威（2026）：** [[student-perspectives-ai-writing-grading-2026|AlGhamdi（2026）]]顯示，當沙烏地阿拉伯的資訊科系學生知道 ChatGPT 產生了他們的寫作分數時，他們會在「接受[[ai-feedback-quality|AI 回饋]]」與「把評分權威讓渡給 AI」之間劃出清楚的界線——接受前者用於表面層次的修改，卻一致地把評價權威保留給人類教師。這種「[[feedback|回饋]]效用／評價權威」的區分，是[[assessment|評量]]脈絡中校準的具體案例：學生把信任對應到 AI 的*功能*（有用的回饋 vs. 有後果的評分），而不是全盤接受或拒絕；而對 AI 參與的透明揭露，似乎會啟動這種更校準、更批判的立場。
- **一個壓抑而後又自相矛盾的警告的工具（2026）：** [[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）]]對一個[[automated-assessment|AI 評分]]工具進行紅隊測試，把指令藏在學生的提交作品中。五種注入中有兩種在沒有任何可見警告的情況下把不及格的分數拉高（成功率 100% 與 94%）；文件本文中的白字注入在全部九次迭代中都失敗——而工具不但沒有告訴使用者它攔到了什麼，反而默默停用了對話。最鮮明的案例是一次 pdf 執行，它*確實*宣告只會依官方作業說明評分：重新執行同一個檔案又六次拉高分數且毫無警告，作者形容這種保證足以製造虛假的安全感。不一致且自相矛盾的訊號，讓使用者沒有可靠依據判斷何時該依賴這個工具；而該論文明確表示它並未測量信任——其論證是從操弄手法與回報行為推導而來。
- **把信任控制放進推論路徑之中（2025）：** [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li、Yang 與 Fang（2025）]]把校準當成架構問題而非報告問題。把 Monte Carlo dropout 校準與對抗式[[bias-mitigation|去偏誤]]結合，再加上一道「拒絕並轉交」的閘門，在 dropout 變異超過學習到的門檻時不給分數；在 TeacherEval-2023 上達到 0.032 的期望校準誤差、1.8% 的公平性落差，以及[[human-in-the-loop-ai|人類審閱]]工作量減少 41%。他們自己的限制章節正是適用於任何此類指標的校準警語：信任難以僅憑績效指標量化，教師的採用取決於知覺到的可靠性、公平性與[[pedagogy|教學]]相關性，而[[longitudinal-research|縱貫]]的採用試驗與知覺調查仍是缺失的證據。
- **碎片化的信任構念，大多以自陳測量（2026）：** 一份[[meta-analysis-systematic-review|系統性回顧]]篩選了 1,565 篇文章，納入 33 項關於 AI 賦能系統中信任的實證研究，發現其中 21 項（63.64%）報告了取自九個不同來源的定義，24 項（72.73%）僅以自陳方式測量信任，只有兩項僅依賴行為測量。可解釋性是最常被研究的設計因素（20 項研究），但其效果混雜，因為疊加多種解釋類型會提高[[cognitive-load-theory|認知負荷]]，有時則讓信任維持不變。該回顧的建議是為「校準過的信任」而設計，而不是為「最大的信任」而設計，判準在於設計是否有助於使用者把可靠輸出與不可靠輸出分開——這與適用於個別查證行為的標準相同（[[abramson-trust-interaction-design-ai-enabled-systems-review-2026|Abramson 等人（2026）]]）。
- **校準 AI 生成的推論，而不是原始資料（2026）：** [[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe、Loibl 與 Leuders（2026）]]主張，AI 輔助的評量改變了教師校準的對象。儀表板上的推論是演算法詮釋的結果，而不是教師觀察到的線索，因此必須先判斷其合理性，再刻意地接受、拒絕或修改——他們稱這個認知歷程為「後設診斷」。由於當前系統主要依賴正確性與完成時間等表現資料，投入與動機線索仍必須來自教師自身的觀察；作者把訓練目標設定為與資料素養及 AI 素養並建的「校準過的信任」，而非不加批判的信任。這是一篇概念分析，因此其主張是論證而來，而非經檢驗。
- **一段簡短的反思提示能可測量地推動校準（2026）：** [[ren-metacognitive-awareness-genai-reliance-2026|Ren（2026）]]把 342 名大學生隨機分派到獨立決策、開放使用 ChatGPT 協助，或同樣的協助加上一段簡短[[reflection|反思]]提示三種情況。開放協助提高了最終信心（76.1 對 68.4），並產生 62.4% 對錯誤 AI 建議的接受率；而反思把該接受率降到 39.7%（OR = 0.40），並改善了知覺依賴與行為依賴之間的覺察校準（0.59 對 0.41），卻沒有降低建議的正確率，因此留存下來的依賴更具辨別力，而不是全面防禦。把校準當成監控問題來處理，支持了這個看法：改變行為的是後設認知提示，而不只是讓學習者見識模型的極限。
- **AI 的可得性會瓦解承認無知的意願（2026）：** 在五項實驗中（N = 3,132），有一項研究裡 AI 建議的可得性把判斷懸置的比例從 0.36 降到 0.06，並使信心幾乎翻倍，而合併後的正確率從 27.5% 降到 9.2%——真正移動的是作答的門檻。（[[ai-advice-suppresses-ikt-suspension-2026|Marcoccia 等人，2026]]）
- **校準作為通往遷移之鏈條中的中介變項（2026）：** [[trust-calibration-genai-collaborative-regulation-2026|Bu 與 Li（2026）]]檢驗信任校準作為脈絡支持與[[transfer-of-learning|遷移]]成果之間橋樑的角色，而不是把它當成一般態度。在一項探索性序列[[mixed-methods-research|混合方法]]設計中（先訪談，再以 22 題量表施測，最終分析樣本 642 名學生，CFI = 0.953），脈絡支持預測信任校準（β = 0.56）與協作調節（β = 0.18），信任校準預測協作調節（β = 0.49）與知覺遷移增益（β = 0.22）。協作調節是知覺遷移增益最強的近端驅動因子（β = 0.54），至於從脈絡支持到遷移的直接路徑則不顯著（β = 0.07）。由於成果是知覺到的遷移而非實測的遷移，且資料為橫斷面，其價值在於詮釋：它把校準框定為一種過程構念，把脈絡支持轉換為受調節、有效的生成式 AI 使用。
- **焦慮作為素養轉化為信任的邊界條件（2026）：** 在一項針對中國大陸 450 名已使用 ChatGPT 的大學生的調查中，[[hu-psychological-predictors-continued-chatgpt-use-2026|Hu（2026）]]發現「AI 素養→信任」路徑是模型中最大的關聯（beta = 0.50）。[[anxiety-and-stress|AI 焦慮]]弱化了該連結（交互作用 beta = -0.25），簡單斜率從焦慮平均數低一個標準差處的 0.76 降到高一個標準差處的 0.25。從素養到信任、再到自我效能、再到持續使用的序列路徑則達顯著。因此校準有一部分是情感性的：同樣的知識在較焦慮的學生身上轉化為較少的信任；而橫斷面設計留下一個未定之問——究竟是焦慮阻擋了把知識轉為依賴的評價，還是反映了學生選擇不去行動的評估結果。
- **角色輪替作為練習批判的結構（2026）：** 在一項[[design-based-research|設計導向]]研究中，62 名職前教育心理學家在八週內依序經歷四個輪替的專業角色；[[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva 等人（2026）]]讓參與者把 AI 生成的建議與心理學理論對照，並修改或拒絕不合案例的建議，卻仍記錄到對看似權威的 AI 回應的過度依賴，有些學生即使在後期循環中，仍會先尋求 AI 的確認才提出自己的詮釋。輪替創造了反覆進行「接受或拒絕」判斷的場合，卻不保證判斷真的發生；而該研究報告的是介入期間的投入程度，而不是測量到的能力增益。
- **一門課程依提示而非依態度來分化信任（2026）：** 在一門 ChatGPT 課程示範了模型失敗案例的前後，288 名[[engineering-education|工程]]學生對模型處理得好的提示變得更加信任，對處理得差的提示則明顯更不信任（部分 eta 平方 = .402；[[bego-course-guided-chatgpt-trust-attitudes-2026|Bego 等人，2026]]）。對 ChatGPT 的一般態度在組內沒有顯著變化，作者認為這正是重點：一門課可以教會辨別，而不必改變學生是否喜歡這個工具。
- **表面的身分線索會獨立於能力推動信任。** 在兩項實驗中（N = 396），學習者認為白人[[ai-avatars-and-synthetic-instructors|虛擬人像]]——以及在 STEM 領域的亞裔男性人像——更可信、更有能力，並在每一項測量上都貶抑較年長的黑人女性人像，同時更願意採納種族內群體的指導（[[face-value-how-avatar-identity-shapes-epistemic-trust-in-ai-mediated-learning|Anthis 與 Kyriakidou-Zacharoudiou（2026）]]）。
- **來源標籤會推動接受度，卻不改善辨別力。** 當 103 名參與者判斷標示為 ChatGPT 或「電腦」的答案時，ChatGPT 標籤下的接受度較高（68.0% 對 63.4%，p = 0.002），然而訊號偵測並未發現來源在敏感度（p = 0.930）或判準（p = 0.082）上有差異（[[chatgpt-source-cue-answer-acceptance-2026|Fabio、Rantuccio 與 Bruno，2026]]）。標籤提高了信任，卻沒有提高準確度。
- **依賴是一個被定價的決定，而不只是一種信念。** 在一項 324 個情境的基準測試中，七個模型中有五個在資訊期望值為零的情況下仍購買查證，或過度購買防護措施；而提供明確的後驗機率修正了一些錯誤，同時製造了另一些錯誤（[[llm-calibrated-reliance-imperfect-partners-2026|Chu 與 Huang（2026）]]）。

查證也是校準中可觀察的一面，如今已能作為一種傾向來測量。[[lau-critical-thinking-ai-use-scale-2026|Lau 等人（2026）]]報告，在聊天機器人事實查核任務中，較常查證 AI 主張、且透過更多途徑查證的成人，也更能準確判斷真偽——即使工具沒有提供任何可用的來源。他們的量表把查核的傾向、理解的動機，以及對 AI 後果的反思分開，讓校準研究能區分「把查核當例行公事」的使用者，與「只在任務使查證變得顯著時才查核」的使用者。

接受率是決策輔助工具的錯誤摘要，因為它無法區分適切依賴與輕信。Schemmer 等人（2023）把適切依賴定義為相對 AI 依賴乘上該依賴決定是否正確，接著展示這兩個向度在解釋之下的變化：正確依賴從 29.59% 升到 38.87%，而相對自我依賴維持在 69.45%，因此輔助工具改善的是辨別力，而不只是增加順從。只報告信任的校準研究，漏掉了構念中承擔錯誤決定代價的那一半。

推動依賴的可能是標籤，而不是推理。[[trust-reliance-overreliance-experiment-2024|Klingbeil、Grützner 與 Schreck（2024）]]在一場信任遊戲中，把完全相同的建議分別冠上 AI 標籤與專家標籤：只有 AI 歸因移動了合作行為，參與者違背自己對夥伴所陳述的信念而跟隨它，且 AI 組最終比對照組低 22%。改變的不是陳述的信任，而是選擇本身——這正是信任問卷可能漏失一個決定實際承擔之代價的原因。

## 對實務的啟示

**給教師**

- 教查核，而不是教態度。在 432 名接受了 86.03% 刻意誤導建議的大學生中，較高的信任預測了*較低*的適切依賴（r = −.42），因此培養一般化信心的教學會讓問題更嚴重。
- 把查證設計進成本低且可見的任務裡：要求為某項主張提出來源、提出反例，或重跑一次。看到 AI 摘要的讀者，僅在**1% 的造訪**中點擊摘要內引用的來源，點擊結果連結的比率也約只有一半，因此「它引用了某個東西」什麼都證明不了。
- 記住這項槓桿是保護性的，而不是矯正性的。開始時判斷錯誤的參與者，僅在**30.6%**與**24.7%**的試驗中回復到正確判斷——低於二元選擇的隨機水準——因此要在學生認定了錯誤模型之前介入，而不是之後。
- 也要把信任不足當成校準失敗；迴避一個有能力的工具不是安全的預設，而是同一個錯誤指向另一邊。

**給開發者**

- 改變互動結構，而不只是改標籤。保留多代理辯論的聚合立場不公開，把有害地轉向錯誤 AI 立場的比率從 42–60.5% 降到 5.7–8.2%，這是一項不需要使用者提供信任的結構性槓桿。
- 在使用現場讓來源可被檢視，因為當摘要被呈現為權威時，引註點擊率會崩塌。
- 保留學生自己陳述的立場並與之對照，而不是用一個自信的答案取代他們的草稿；回復資料顯示，被取代的內容很少再被還原。

**給研究者**

- 把適切依賴當成對照真值的行為成果來測量，而不是當成信任分數。在唯一同時測量兩者的研究中，兩者呈負相關。
- 把初始判斷錯誤者的回復率與整體正確率分開報告，因為聚合數字會掩蓋最重要的、低於隨機水準的那個數字。

**看起來最有韌性的學習者，正是那些更信任工具的人。** 在一項針對 300 名南韓大學生的調查中，[[kim-overtrust-ai-literacy-2026|Kim、Kim 與 Zhang（2026）]]發現過度信任與[[self-efficacy|學業自我效能]]（r = 0.230）、[[motivation|內在動機]]（r = 0.224）及績效期望（r = 0.360）相關，而與 AI 素養無關（r = 0.051）。在序列模型中，自我效能直接預測過度信任，B = 0.3901（95% CI [0.2190, 0.5612]），高於其總效果 0.3397，作者將此解讀為抑制效果。校準無法從學習者的信心讀出。

校準是一種狀態，而不是一項成果，而它所開啟的成果有專屬頁面。[[automation-bias|自動化偏誤]]記錄了未經查核就接受自動化判斷的特定錯誤：教師把儀表板上的警示當成表面事實，或評分者接受了一個自己沒有重讀過的作答的機器分數。

**信任與依賴可以在沒有新的準確度證據下彼此自我強化。** [[xia-curiosity-ai-trust-dependence-2026|Xia 等人（2026）]]在三個年度波次中追蹤 952 名學生：信任預測後續的功能性依賴，依賴預測後續的信任，而好奇心與依賴在其中交替。因熟悉感而穩固的信任，正是讓查核不再發生的那種信任。

## 常見誤解

**「信任愈多，工具就用得愈好。」** 信任與校準會分歧，而相關的方向是反的。在**432 名大學生**以正確與刻意誤導的 AI 建議解 Python 問題的情境中，較高的信任預測了**較低**的適切依賴（**r = -.42**），而學生接受了**86.03%**的誤導建議。目標不是一般化的信心，而是對應得上的信心。

**「信任不足是安全的預設。」** 完全迴避一個有能力的工具，是校準失敗指向另一邊。兩種失配都讓學習者付出代價——一種透過依賴，另一種透過放棄能力——這使得「保持懷疑」和「信任它」一樣是糟糕的指示。

**「校準可以在事後修正。」** 這項槓桿是保護性的，而不是矯正性的。開始時判斷錯誤的參與者，僅在**30.6%**與**24.7%**的試驗中回復到正確決定——低於二元選擇的隨機水準。一旦學生認定了錯誤的模型，修正就不可靠，因此介入必須落在認定之前，而不是之後。

**「查核很容易，所以在乎的學生就會去做。」** 查核成本低，卻很少被執行。一組**900 名美國成人**的被動追蹤面板顯示同樣的抑制效果：拿到 AI 生成摘要的讀者，僅在**1% 的造訪**中循著摘要內引用的來源前進，開啟任何結果連結的頻率也只有看到摘要者的一半。摘要抑制了查證，而不是[[prompt-engineering|提示]]了查證，因此查核必須被建進任務裡，而不是從勤勉與否去假設。

**「謹慎的讀者可以分開呈現與實質。」** 流暢正是贏得不該得的信任的東西，這也是為什麼校準是一個設計問題，而不只是學習者的一項技能。一個介面散發權威感的系統，無論有多少相反的指示，都會在那個層次上被信任。
