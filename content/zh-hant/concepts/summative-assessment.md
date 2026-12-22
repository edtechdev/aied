---
title: 總結性評量
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/summative-assessment"
source_updated: "2026-12-16T03:20:22-05:00"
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
assessment: [assessment, authentic-assessment, summative-assessment, educational-measurement, academic-integrity]
level: [higher ed, k 12]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
connected_concepts: [remote-proctoring, assessment, formative-assessment, authentic-assessment, automated-assessment, assessment-validity, academic-integrity, ai-ed-evaluation, higher-ed, k-12]
connected_articles: [llm-grading-assistants-public-health-2026, academic-dishonesty-automated-proctoring-ai-2026, automated-online-exam-proctoring-decade-review-2026, fenton-oral-exams-ai-authentic-assessment-2025, stromberg-generative-ai-learning-penalty-secondary-2026, chirikov-ai-grade-inflation-2026, generative-ai-reduced-study-time-math, generative-ai-guardrails-harm-learning, assessing-quality-ai-generated-exams-field-2025, llms-do-not-grade-essays-like-humans-2026, llm-automated-assessment-student-self-explanations, cong-confidence-asag-2026, psyscore-essay-scoring-zpd-feedback, socratic-tests-conversational-assessment, code-review-genai-cs1, responsible-assessment-ai-era-stanford-2026, test-driven-ai-assisted-learning, genai-oop-programming-assessments-2026, brcic-effortless-trap-productive-struggle-2026, ai-vs-human-assessment-efl-tpck-2026, roe-assessment-twins-2026, ai-grading-handwritten-physics-2026, mesny-innovative-assessment-grading-management-2026, cvengros-grading-handwritten-chemistry-ai-2026, vogt-ai-mcq-recognition-medical-assessment-2026, henadirage-changing-assessment-landscape-management-education-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **總結性評量** —— 用於在單元、課程或學程結束時評估並認證學習者所學的評量，相對於在教學過程中支持學習的[[formative-assessment|形成性評量]]。總結性評量通常採取高利害考試的形式——筆試、口試、監考或閉卷——用以給分、管制晉級並認證能力。在 AI 時代，總結性評量已成為圍繞[[academic-integrity|學術誠信]]與效度的核心戰場：[[generative-ai|生成式 AI]] 能膨脹無監考或帶回家作業的表現，使得總結性形式的選擇——以及它如何抵抗 AI 替代——成為關鍵的設計決定。

## 值得思考的問題

- 總結性評量認證學生在一門課程結束時學到了什麼，而形成性評量則在課程進行中支持學習。你在哪裡看過這兩者之間的界線變得模糊，而它們承擔不同功能這件事為什麼可能重要？
- 生成式 AI 正同時朝兩個方向重塑總結性評量：AI 為考試評分，而學生用 AI 規避以考試為基礎的[[educational-measurement|測量]]。你認為這兩股壓力中，哪一個對效度的威脅更大，為什麼？
- 如果無監考或帶回家的任務因為 AI 能產出答案而失去效度，這對評量該如何設計意味著什麼——而在這個過程中可能犧牲什麼？
- [[research-methods-aied|研究]]發現自動評分者與人類評分者的判斷不一致。如果自動評分既快速又一致，但評出的分數不同，這是[[bias-mitigation|公平性]]問題、機會，還是兩者皆是？
- 如果一項高利害結果（成績、證書、入學許可）背後的作品可能由 AI 產出，這個結果還意味著什麼？你會如何設計一份你真正能信任的評量？

## 引言

總結性評量承擔的功能與形成性評量根本不同：它測量並認證成就，而不是指引下一步。它包含單元結束測驗、期末考試、標準化與高利害測驗（例如入學考試）、口試答辯，以及累積性的表現評量。由於總結性結果帶有真實的後果（成績、晉級、證書、[[higher-ed|大學]]入學），它們在 AI 時代面臨特別的壓力——既作為自動評分的*目標*，也作為學生可能試圖用生成式 AI 加以操弄的*脆弱*測量。

## AI 時代的關鍵：效度與誠信

研究記錄了生成式 AI 如何從兩個方向根本重塑總結性評量的版圖：AI 被用來大規模**評分**考試，而學生也能用 AI **規避**以考試為基礎對自身學習的測量。

- **AI 作為評分者。** 總結性評量日益依賴對考試、論文與簡答的[[automated-assessment|自動評分]]。[[llms-do-not-grade-essays-like-humans-2026|關於 LLM 論文評分的研究]]發現 [[llm|LLM]] 評閱論文的方式與人類不同，為高利害的自動評分提出效度與公平性問題。[[llm-automated-assessment-student-self-explanations|LLM 評估學生的自我解釋]]與[[cong-confidence-asag-2026|自動簡答評分]]探討 LLM 評分在總結性情境中的可靠性，而[[psyscore-essay-scoring-zpd-feedback|具心理計量意識的架構]]則試圖讓自動評分保持可信且具調適性。一場有 296 名學生應考的手寫普通[[chemistry-education|化學]]考試，說明了為何需要選擇性的監督：一個[[multimodal|多模態]] LLM 的總分與教學助理評分的吻合度很高（R² = 0.91），但項目層級的可靠性卻隨題型劇烈變動。偽陽性（AI 把確實錯誤的答案判為正確）往往不會被發現，因為學生很少對其提出異議——因此，一個一律「全部評分」的 AI 評分者，若不以信心為基礎把個案轉交人類，在高利害用途上便站不住腳（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 等人，2026]]）。
- **結果層級的吻合，可以在項目評分不精確時存續。** 對照經審議的官方分數，一個多模態 LLM 評閱 10,364 頁手寫的物理奧林匹亞與大學考卷，相關係數為 r = 0.93–0.96，並還原出同樣的五人國際代表隊，儘管在題目子部分層級的完全吻合率達到 70%——評分者是以它所影響的決定來評價的（[[ai-grading-handwritten-physics-2026|Pathak 等人（2026）]]）。
- **AI 作為規避。** 由於生成式 AI 能為書面題目產出答案，無監考與帶回家的總結性任務便失去效度：[[generative-ai-reduced-study-time-math|監考、無輔助的測量至關重要]]，因為非監考的表現會被 AI 膨脹，而[[generative-ai-guardrails-harm-learning|有護欄（只給提示、不給答案）的工具]]則能消除無護欄 AI 所造成的考試懲罰。[[chirikov-ai-grade-inflation-2026|Chirikov（2026）]] 針對 500,000 多筆成績的準實驗提供了這個機制的細緻視角。ChatGPT 發布之後，AI 暴露程度較高的課程，A 等成績的占比上升了 13 個百分點，而效果集中在**作業繁重的課程**（在三重差分估計中另增 16 個百分點）——這是「膨脹總結性結果的是無監考的作業、而非真實的[[learning-gains|學習增益]]」的直接證據。
- **應試者與評分者是同一種能力。** 在一門 Java OOP 入門課程自有的測驗與考試上，五個 2026 年的系統以學生的[[rubrics|評分規準]]評分，除了一個案例之外，每個案例都擊敗了全班的平均（測驗 1 為 14.61 對 13.76；測驗 2 為 14.87 對 13.39）。它們往往在較長的任務上拿到滿分，卻仍在介面、抽象類別與圖像題上失分（[[genai-oop-programming-assessments-2026|Lepp 與 Kaimre（2026）]]）。
- **AI 生成的考試。** [[assessing-quality-ai-generated-exams-field-2025|一項大規模田野研究]]與[[ai-vs-human-assessment-efl-tpck-2026|EFL 評量研究]]檢視 AI 能否*生成*高品質的考試與評量任務——這是 AI 在總結性設計上新興的用途。
- **學生無法可靠地辨識 AI 草擬的題目。** 在一場計分的家庭醫學考試中，[[vogt-ai-mcq-recognition-medical-assessment-2026|Vogt 等人（2026）]] 發現，30 道 AI 生成與 30 道證照考試選擇題之間的來源歸屬沒有顯著差異，平均正確辨識率為 68.6 至 77.5%，而有 18.2% 的生成題目在[[human-in-the-loop-ai|人類審查]]中被剔除。

## 抗 AI 的總結性評量形式

研究中一個關鍵主題是：**總結性形式決定抗 AI 的程度**——任務越要求臨場、面對面、逐一探問的表現，學生就越難用 AI 替代自己的學習。

可傳播性是答案的屬性，而不是題目難度的屬性。一個模型獨自就能作答的題目，是請教它的那位學生的問題；而一個答案可被貼到班級頻道的題目，則是所有修課者的問題，因為流通的是答案而非模型，這會把一位學生的捷徑變成全班級的[[academic-integrity|誠信]]問題。Wood 主張，只要有一、兩位參與者在課程的[[social-norms-ai-use|聊天伺服器]]上貼文，就足以設定一個班級的天花板，而那款免費模型早已讓他自己 PHIL 007 的題目拿到 C- 到 C+（[[wood-genai-online-summative-assessment-discord-2025|Wood，2025]]）。

閉卷測驗把助理從應試現場移除，卻沒有把它從準備過程中移除。在一門三年級免疫學課程中，一個班級被鼓勵在占期末成績 20% 的閉卷測驗之前，用 Copilot 演練結構化的複習題；測驗 2 的平均分數在沒有鼓勵時為 14.31 分（滿分 20），有鼓勵時為 14.60，兩者沒有顯著差異。由於應試現場沒有助理可用，這項比較涉及的是複習而非替代，而成績認證的是該場次中無輔助的表現，並未顯示其背後的學習是如何產生的（[[assessment-validity|評量效度]]）（[[zhang-closed-book-test-preparation-genai-2026|Zhang 等人，2026]]）。

抗 AI 的形式是在捍衛成績，而不是重新思考它：監考的考試與口試穩定既有的價值與實務，因此改革停在成績單上，而未觸及成績所代表的東西（[[nieminen-grading-assessment-reform-2026|Nieminen 等人（2026）]]）。

- **[[oral-assessment|口試]]與口頭評量。** [[fenton-oral-exams-ai-authentic-assessment-2025|Fenton（2025）]] 主張，口試是一種低科技、本質上抗 AI 的總結性形式：它即時、互動的對話測驗的是理解、[[critical-thinking|批判性思考]]與推理，而非記憶；它防止學生用 AI 生成並背誦答案，也貼近專業實務。[[socratic-tests-conversational-assessment|蘇格拉底式測驗]]與[[code-review-genai-cs1|程式碼審查面談]]把這一點延伸到動態、對話式與面談式的總結性評量。
- **閉卷、監考、無輔助的測量。** [[generative-ai-reduced-study-time-math|證據]]與[[stromberg-generative-ai-learning-penalty-secondary-2026|大規模田野資料*]]顯示，在學生使用 AI 時，監考的閉卷考試——而非被膨脹的作業或帶回家作業——才是實際學習的可靠訊號。[[responsible-assessment-ai-era-stanford-2026|負責任的評量]]架構把這些無輔助的測量嵌入以效度為驅動的重新設計之中。若考試仍在線上進行，[[remote-proctoring|遠端監考]]便接下這個角色，而兩篇關於自動監考的綜述在偵測能力的進展之外，也發現[[privacy|隱私]]與[[bias-mitigation|公平性]]的顧慮（[[automated-online-exam-proctoring-decade-review-2026|Malhotra 等人（2026）]]、[[academic-dishonesty-automated-proctoring-ai-2026|Malhotra 等人（2026）]]）。
- 對話式考官也曾被嘗試用在總結性角色上，而實際運行它並不等同於檢驗它。同一個依據課程內容、執行練習對話的機器人，主持了一場從評分規準抽出、移除考試題目的十五題模擬測驗，僅由六位學生在正式考試之後參加，不帶任何後果，且無論表現如何都給付 50 歐元禮券。該場次由人類評分所得的分數與考試的相關為 ρ = −0.14——這個虛無結果，六個案例無法分辨它究竟是零關聯還是中等程度的關聯。那是在零利害下的可行性與排序吻合，而不是正式成績（[[shingjergji-automatic-conversational-assessment-2026|Shingjergji 等人，2026]]）。

- **把脆弱的任務與一個確認性的孿生任務配對。** [[roe-assessment-twins-2026|Roe、Perkins 與 Giray（2026）]] 保留一項易受 GenAI 影響的任務以取得其學習價值，但搭配第二項評估相同成果的任務，透過確認門檻或加權使成績相互依存，讓孿生任務來認證結果。

## 高利害與標準化的總結性評量

高利害的總結性評量——入學考試、標準化測驗與認證——帶有格外重大的後果，也是 AI 時代顧慮的焦點。[[stromberg-generative-ai-learning-penalty-secondary-2026|生成式 AI 學習懲罰研究*]]測量了[[k-12|高中]]（Zhongkao）與大學（Gaokao）入學考試的結果，發現長期使用 AI 之後，入學考試分數下降了 18–24%。[[brcic-effortless-trap-productive-struggle-2026|《毫不費力陷阱》]]與[[genai-performance-vs-learning|表現與學習之辨的研究]]警告，在 AI 輔助任務上的增益不會[[transfer-of-learning|轉移]]到無輔助的高利害測量。

## AI 時代的總結性與形成性評量

評量文獻一貫強調，[[assessment|評量]]在結合[[formative-assessment|形成性]]與總結性功能時最為有效——但 AI 時代使這個區別更為尖銳。由於 AI 會膨脹低利害、無監考與過程隱藏的任務之表現，**總結性（尤其是監考／閉卷／臨場）的測量成為學習是否真的發生的關鍵檢核**。這促成一種評量重新設計：保留真實、抗 AI 的總結性任務（口試、程式碼審查面談、監考考試、以過程為基礎的[[eportfolio|作品集]]）作為[[academic-integrity|誠信]]的錨點，同時用形成性評量在過程中支持學習。關於建設性的設計回應，見[[authentic-assessment|真實性評量]]。

## 對實務的意涵

- **總結性形式是效度與誠信的槓桿：** 抗 AI 的總結性形式（口試、監考、閉卷、臨場）保住了受評表現與實際學習之間的連結。
- **監考／無輔助的測量是可靠的訊號：** 當學生使用 AI 時，無輔助的總結性考試——而非作業——才能顯露真正的學習。
- **自動評分需要心理計量的檢視：** 用 LLM 為高利害考試評分，需要[[ai-ed-evaluation|評估]]可靠性、公平性與效度，而不只是準確度。
- 評分誤差也與成績高低有關：在 32 份公共衛生考試的提交作品中，LLM 避開了量表的兩端——快速模式下沒有出現任何 E 或 F——而最佳模型在 50.0% 的案例中與人類成績完全一致，並在 90.6% 的案例中落在 ±1 級之內（[[llm-grading-assistants-public-health-2026|Brevik 等人（2026）]]）。
- **AI 也能生成考試：** AI 輔助的考試與任務生成是一項新興的總結性設計應用，本身也需要品質評估。
- **重新思考評分的目的，而不只是形式。** [[mesny-innovative-assessment-grading-management-2026|Mesny、Roberge-Maltais 與 Galy（2026）]] 批評傳統的總結性、常模參照評分，認為它鼓勵表面而零碎的學習、讓學生少有掌控或透明可言、損害內在[[motivation|動機]]、助長壓力與[[anxiety-and-stress|焦慮]]、並延續不平等，且大多評的是記憶而非真實世界的應用。他們把重新評量、[[mastery-learning|標準參照評分]]與去評分定位為以評分為焦點的創新，能軟化總結性偏重的實務，同時承認這些做法在[[business-education|管理教育]]中因規範性障礙而仍屬邊緣——常態曲線給分、外部訊號（排名、實習、認證），以及學生的工具性[[mindset|心態]]——並建議在機構支持下進行漸進式的實驗。

## 常見誤解

- **「LLM 無法依官方標準評分。」** 對照**經審議的官方分數**，一個多模態 LLM 評閱 **10,364 頁手寫**的物理奧林匹亞與大學考卷，呈現強相關。結果層級的吻合可以在項目層級評分不精確時存續——這意味著有用的問題是：究竟哪裡才真的需要項目層級的精確度。
- **「AI 成績膨脹只是臆測。」** [[chirikov-ai-grade-inflation-2026|Chirikov（2026）]] 針對 **500,000 多筆成績**的準實驗讓機制更為具體：ChatGPT 發布之後，**AI 暴露程度較高的課程，較高分數的占比上升**。效果集中在任務暴露之處，而這正是機制所預測的模式。
- **「使用 AI 的學生與不用的學生無法分辨，所以來源證明毫無希望。」** 那項發現——AI 生成題目與證照考試題目之間的**來源歸屬沒有顯著差異**，正確辨識率為 **68.6-77.5%**，誤判率為 **18.2%**——說的是辨識失敗，而不是來源證明不必要。若有什麼影響，它反而提高了對可驗證來源證明的要求。
