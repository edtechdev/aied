---
title: 評量效度
created: "2026-12-09T03:26:58-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/assessment-validity"
source_updated: "2026-12-19T10:51:21-05:00"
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
connected_faqs: [redesign-assessment-ai-era, reporting-interpreting-aied-research, asynchronous-online-courses-ai, checking-whether-educational-ai-works, choosing-and-testing-educational-ai-models, evidence-against-ai-detectors-education]
connected_podcasts: [compressed-to-the-middle, photo-at-the-finish-line, the-async-vacuum]
connected_videos: [authentic-assessment-ai, demystifying-ai-grading]
type: concept
connected_resources: [vfwa]
assessment: [authentic-assessment, automated-assessment, formative-assessment, academic-integrity]
ethics: [bias-mitigation, equity-in-ai-education]
confidence: high
methods: [rct]
connected_concepts: [pedagogical-patterns, interpreting-and-applying-aied-research, authentic-assessment, automated-assessment, formative-assessment, academic-integrity, rct, bias-mitigation, equity-in-ai-education, ai-ed-evaluation, educational-measurement, legal-issues-and-risks, llm, feedback, self-report-measures, prior-knowledge, student-engagement, assessment, ocr-handwriting-recognition]
connected_articles: [ai-agents-complete-lms-assessment-validity-2026, ai-agents-joyful-assessment-third-space-2026, ai-assisted-physics-lab-report-assessment-2026, ai-particle-physics-education-redesign-2026, ai-scoring-language-bias-physics, ansari-policing-provenance-designing-for-evidence-2026, assessing-quality-ai-generated-exams-field-2025, assessment-latent-structure-human-llm-2026, balcerzak-genai-task-performance-decision-making-2025, bayraktar-beyond-ai-proofing-assessment-validity-2026, black-box-assessment-winstone-2026, borchers-learning-aware-reliability-estimation-tutor-2026, brunnstrom-ai-interaction-literacy-srl-2026, budhiraja-automated-quizzing-outsourced-writing-2026, can-ai-evaluate-assessment-llm-meta-assessment-2026, cassano-llm-mcq-video-transcripts-2026, chen-pbl-pjbl-genai-meta-analysis-2026, chirikov-ai-grade-inflation-2026, corbin-ai-glasses-wearable-ai-assessment-2026, du-code-similarity-ai-programming-2026, edubehaviors-auditable-coding-educational-dialogues-2026, el-salvador-ai-tutoring-selection-claim-2026, embedding-similarity-clustering-handwritten-physics-2026, end-of-assessment-ai-disruption-transformation-2026, falahat-chatgpt-grading-pharmacy-exams-2026, genai-english-proficiency-validity-2026, genai-performance-vs-learning, gifted-potential-ai-assisted-work-attributional-validity-2026, guo-aicg-ai-aware-cognitive-supervision-math-grading-2026, hadra-ai-detector-accuracy-efl-2026, how-llms-distort-written-language-2026, human-in-the-loop-ai-scoring-national-assessment-2026, illmann-log-data-critical-online-reasoning-validation-2026, ironsi-ai-writing-analytics-validity-formative-assessment-2027, islam-human-vs-ai-sba-dental-2026, ivory-psychology-assessment-integrity-2026, jiao-ai-supported-assessment-online-learning-review-2026, koretsky-genai-stem-assessment-2026, kumar-genai-computing-education-systematic-review-2026, le-cognitive-offloading-competence-assessment-2026, liang-correct-answer-unaided-performance-2026, liu-argumentative-work-visible-genai-assessment-2026, llm-grade-bands-calibration-bias-2026, llm-grading-assistants-public-health-2026, llm-tutor-pedagogical-metric-degradation-2026, luo-dawson-value-judgments-grading-2026, making-ai-work-for-students-ofs-2026, mohamed-temimi-assessment-imperfect-information-disclosure-2026, multimodal-embodied-cognition-oral-explanations-2026, munoz-misconduct-allegation-evidence-2026, newton-genai-assessments-scoping-2026, nissan-nursing-empathy-computer-vision-2026, opraise-automated-marking-ai-assessment-2026, performance-without-capability-genai-assessment-validity-2026, porcaro-ai-grader-reliability-2026, porcaro-ai-grading-benchmark-2026, pugh-cognitive-model-mcq-clinical-reasoning-2026, qureshi-better-writing-greater-suspicion-ai-authorship-2026, ragusa-explainability-contestability-automated-assessment-2026, rodemer-ai-generated-mcq-chemistry-assessment-2026, rodriguez-longarela-genai-unsupervised-assessment-finance-2026, roy-premise-rubrics-llm-judges-2026, sarne-submitted-code-author-explanation-2026, semantic-variability-llm-conversation-assessment-2026, sharma-judgment-visible-genai-assessment-2026, smith-online-pretests-generative-ai-physics-2026, student-llm-use-ai-question-difficulty-data-science-2026, student-perspectives-ai-writing-grading-2026, teichmann-detecting-undetectable-misconduct-2026, van-rijnsoever-peradex-performance-assessment-adaptive-expertise-2026, varia-construct-equivalent-assessment-variant-generation-2026, villanueva-ai-vulnerability-assessment-audit-2026, vogt-ai-mcq-recognition-medical-assessment-2026, webb-davies-voice-first-written-assessment-2026, weidlich-inference-at-risk-assessment-validity-2026, williams-coding-curriculum-critique-2026, wood-learning-consequential-assessment-2026, wright-transcription-not-generation-2026, xu-ai-teaching-evaluation-systematic-review-2026, zammel-mllm-kinematics-graph-grading-2026, zou-is-this-a-trap-student-teachers-genai-2026, yeadon-validity-llm-judge-physics-assessment-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **評量效度** —— 評量是否測到它宣稱要測的東西。[[ai-education|教育中的 AI]] 帶來根本的效度問題：由 [[automated-assessment|AI 評分]]的評量，評的是學生的學習，還是[[prompt-engineering|AI 提示技巧]]？AI 的使用是否使傳統評量的假定失效？

## 值得思考的問題

- 效度問的是：一項評量是否測到它宣稱要測的東西。在閱讀之前，如果你看到學生交來一篇打磨得很精緻、你懷疑有 AI 協助的論文，你會認為更大的問題是作弊，還是這項作業已經不再測量你原先以為它在測量的東西？
- 一個尖銳的問題：當學生使用 AI，分數反映的是學生的知識，還是 AI 提示技巧？你能不能想到某項你設計過或參加過的評量，如今分數可能透露更多關於工具、而非關於學習者的訊息？
- 一項關鍵發現是：相同的學習者輸入，會因為背後使用哪一個 LLM 而得到語意上不同的回覆——這引入了「構念無關變異」，威脅信度與[[bias-mitigation|公平性]]。如果兩位學生得到的 AI 支持不同，純粹是因為背後的模型不同，那麼據此形成的比較有多公平？
- 即使 LLM 評分表現良好，要移轉人類分數的詮釋，仍需回覆在潛在結構上相似，而 LLM 在這一點上與人類分歧。這對於「信任一個通過了為人類設計的考試的 AI」有什麼啟示？
- 解方不是設法偵測 AI 使用，而是重新設計評量，使其對具備 AI 能力的學生仍然有效。為什麼重新設計作業，可能比查緝是否使用了 AI，更能保住效度？
- AI 如今同時扮演應試者、出題者、評分者與分析者——使詮釋鏈變得不可透視。當一項評量中的每個角色都由 AI 擔任，說這項評量對夾在中間的人類學習者「有效」，究竟是什麼意思？

## 引言

### 效度挑戰

- **構念效度：** 當學生在評量中使用 AI，分數反映的是學生的知識，還是 AI 的能力？[[genai-performance-vs-learning|表現與學習]]的[[research-methods-aied|研究]]直接處理這個問題。重建型測量可以對正確性敏感，卻不是一個正確性分數：[[seeing-cognitive-representations-eeg-reconstruction|Su 等（2026）]]發現，正確題目的 EEG 重建相似度（M = 71.43, SD = 4.61）高於錯誤題目（M = 62.30, SD = 5.91），然而有一位學習者的高品質重建，卻伴隨著錯誤的答案。
- **對話式評量中跨 LLM 的構念無關變異：** [[semantic-variability-llm-conversation-assessment-2026|Hao（2026）]]指出，即使只有單一對話輪次，[[llm|LLM]] 所產生回覆的語意內容，也會隨模型與對話脈絡條件而變。模型內的相似度一貫高於模型間的相似度（0.715–0.795 對 0.443–0.604），而加入聊天歷史會實質改變回覆內容（跨歷史相似度中位數約 0.40–0.45）。由於相同的學習者輸入會因底層模型不同而得到語意不同的回覆，單靠提示與脈絡無法維持回覆的一致性——這引入潛在的**構念無關變異**，威脅效度、信度與公平性。因此，在 LLM 演進的過程中維持一致的評量條件，是一項*基礎設施*挑戰（象徵規則、回覆範本、驗證層），而不只是[[prompt-engineering|提示工程]]的問題。
- **證據存在，卻從未送達評分者：** [[ai-assisted-physics-lab-report-assessment-2026|Abreu、Stari 與 Martí（2026）]]指出一個先於任何推理的構念無關威脅。在[[physics-education|物理]]實驗課報告的 AI 審閱中，某個方程式、圖形、表格或單位可能正確地出現在報告裡，卻沒有從模型據以工作的處理後內容中被取回。由於正負號、數值或單位的改變會改變物理詮釋，與教師的判斷不一致未必表示推理錯誤。他們的補救之道是程序性的——使用高解析度 PDF 而非拍照掃描、以方程式編輯器撰寫方程式、圖內座標軸與單位清晰可辨，以及要求在評分說明中為每個分數提出具體引註——因為文件品質決定了所得分數能支撐的效度主張之上限。
- **人類與 LLM 之間的潛在結構效度：** [[assessment-latent-structure-human-llm-2026|Strugatski 等（2026）]]追加了一個更深的效度條件：即使 LLM 評分表現良好，要移轉人類分數的詮釋，仍需回覆的*潛在結構*相似。他們比較六個[[multimodal|多模態]] LLM 與人類樣本在[[chemistry-education|化學]]與[[quantitative-research|量化]]推理工具上的表現，發現 LLM 與人類的因素結構一貫分歧（LLM 與人類的一致性低於人類與人類的基線），因此一個以人類常模建立的考試上的表現，只能算微弱的證據，不足以說明 LLM 在這些題目原初設計要測量的構念上的能力。
- **後果效度：** 由 AI 中介的評量是否帶來公平的後果？[[ai-scoring-language-bias-physics|語言偏誤研究]]顯示，AI 評分可能使非母語者處於不利地位。

- **歷程資料指標需要自己的效度證據。** 在 26 位學生的[[sensor-and-gaze-analytics|眼動追蹤]]中，停留在結果頁面的時間與捲動情形，能追蹤受檢視的搜尋摘要數量，而快速跳視與特定資訊指標則未與其眼動測量收斂（[[illmann-log-data-critical-online-reasoning-validation-2026|Illmann 等，2026]]）。對臨床行為的自動化觀察也面臨同樣的檢驗：在護理學生錄製的[[simulation|模擬情境]]中，微笑偵測器的走向與觀察者評定的同理心相反，而眼神接觸與熱區圖測量則與受訓評分者沒有可靠關聯（[[nissan-nursing-empathy-computer-vision-2026|Nissan 等（2026）]]）。在評分者於脈絡中完成校準之前，一個看得見的行為並不等於它所代表的那個構念。
- **語言測驗中已被移動的標的。** 像 TOEFL iBT、IELTS、PTE Academic 與 Duolingo English Test 這類高風險測驗，仍要求無輔助、限時的閱讀與[[writing-education|寫作]]，而學生如今在學術生活中已用生成式 AI 處理這些任務，因此受影響最大的是外推推論——從無輔助分數外推到真實的學術表現（[[genai-english-proficiency-validity-2026|Gonulal（2026）]]）。
- **這條規則禁止了什麼？** [[wright-transcription-not-generation-2026|Wright（2026）]]主張，全面禁止[[higher-ed|高等教育]]中的[[generative-ai|生成式 AI]]，可能無意間涵蓋[[ocr-handwriting-recognition|手寫文字辨識]]與[[speech-and-voice-technologies|語音轉文字]]。如果學生使用其中一種來提交他們自己撰寫的說明，什麼證據能支持指控他人代寫？這項區分對依賴該軟體取得[[accessibility|可及性]]的[[learners|學習者]]尤其重要。Wright 建議在情況不明時檢查忠實性、不擴增、可追溯與具結。
- **代理式完成抽掉了「由人類產出」的假定：** [[ai-agents-complete-lms-assessment-validity-2026|Hadjisolomou 與 El-Haddad（2026）]]把效度分析從生成式*協助*擴展到代理式*完成*。自主的[[agentic-ai|AI 代理]]如今可以登入 LMS、讀取教材，並端到端完成無監考的非同步作業（在一門實際課程上示範——一次小考在 5 分鐘內拿到 10/10，以及一篇捏造卻可信的討論板反思）。他們把「由人類產出」的假定放在 Kane 論證式推論鏈的底層，顯示代理完成會悄悄移除*評分*推論的支撐，而一般化、外推與決策推論全都建立在該推論之上——因此每一個無監考的非同步分數，包括誠實取得的那些，都失去了詮釋支持，因為作者身分無法驗證。他們的關鍵一步，是把這件事歸類為**效度失效而非誠信問題**：機構可以懲處不當行為，卻仍然沒有理由報出它所報的分數。偵測在結構上並不足夠（分類器不可靠且有偏誤；LMS 監控看到的點擊與學生本人會做的一樣），因此解方是為可驗證的人類在場而重新設計評量（簡短的口試成分、歷程可見的草稿、與課堂場次相關的引用），並提供一套保住公平性的選項選單，而不是強制監考。
- **人類評閱[[generative-ai|生成式 AI]] 協助作品時的構念無關變異：** [[luo-dawson-value-judgments-grading-2026|Luo 與 Dawson（2026）]]提供了直接的實證示範：人類對生成式 AI 協助作品的評分，充滿構念無關變異。在對 33 位大學教師的情境式訪談中，評分決定受到以人為本（學生誠實、勤勉）、以能力為本（獨立於 AI、生成式 AI 技能、學科掌握）、以關係為本（與學生建立的信任）與以正義為本（公平、善意）的價值所驅動——這些都可能讓分數隨與受評成果無關的因素而變。他們主張，唯有當 AI 的使用使學生無法展示受評成果時，才*正當*可以對生成式 AI 協助的作品扣分；否則價值驅動的評分會威脅效度。這項研究把效度框架扎根於真實的[[teacher-role|教師]]實務，並呼籲「雙向的[[explainable-ai|透明性]]」——教師要說明生成式 AI 的使用將如何影響分數，而不只是學生宣告使用。
- **規模化變異要求生成構念等價的變體：** [[varia-construct-equivalent-assessment-variant-generation-2026|VARIA（Lee 2026）]]對 AI 整合式真實評量（AIAA）的「規模化變異」前提——以每位學生各自的作業變體取代監控式監考——進行實證、可否證的檢驗。由於每位考生拿到的是獨特但等價的實作任務，誠信保證取決於 LLM 所生成的變體能否同時做到表面有別、構念等價、[[rubrics|可套用評分規準]]且難度相稱。VARIA 以四種提示策略對三個前沿模型家族進行[[benchmark|基準測試]]，共 600 個變體，發現前沿生成器只在邊緣上滿足聯合誠信準則（聯合分數 0.81–0.88），而非前沿的參照模型則崩落（0.50–0.55）。沒有任何單一提示策略能在四項性質上全面勝出，因此若把多樣性門檻設得積極，「規模化變異無法只靠提示解決」，機構必須驗證自己特定的模型—提示組合。
- **HITL AI 評分中的壓低偏誤是效度特性，不是缺陷：** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi 等（2026）]]顯示，在一項大規模全國寫作評量中，LLM 評分者系統性的保守（壓低）偏誤，雖然作為最終決定很有問題，卻正是使安全委派得以成立的原因。AI 判為「通過」的回覆可以放心接受，而 AI 判為「不通過」的回覆（占 15.3–16.5% 的案例）則轉交專家審閱——使 AI 錯誤的效度威脅不落到最終結果上。他們的[[item-response-theory|IRT]] 與 Bookmark 流程，讓 AI 評分對[[educational-measurement|能力等級]]的影響變得可讀，而不是把原始分數一致性當作唯一的效度訊號。
- **AI 驅動的分數膨脹作為效度威脅：** [[chirikov-ai-grade-inflation-2026|Chirikov（2026）]]指認出一種新穎、由技術驅動的[[summative-assessment|分數]]膨脹機制，它運作於*評分之前*——作用在受評作品的產出上。在一項涵蓋 319 門課程、500,000 多筆成績（2018–2025）的雙重差分研究中，AI 暴露程度較高的任務（寫作、程式設計）所在課程，在 ChatGPT 發布後 A 等第的比例上升了 13 個百分點，且分數分布壓縮。三重差分分析顯示效果集中在作業量大的課程——這是 AI **任務置換**（AI 在教師觀察之前就完成受評任務）使分數膨脹、而技能並未相應提升的證據。這降低了分數在課程之間的可比性，並以單看分數分布難以偵測的方式侵蝕成績單的資訊價值。
- **AI 取用可以提高分數，同時侵蝕它們所測量的東西。** [[balcerzak-genai-task-performance-decision-making-2025|Balcerzak 等（2025）]]讓經濟學學生在允許使用 AI 的情況下重考同一份考試，結果平均分數從 56% 升至 87%，而分數分散程度與內部一致性崩解；考試不再能區辨獨立的推理。
- **未受監督、無法遷移的進步，是工具的效度失效，而不只是誠信問題。** 在八個梯次、75,404 筆題目成績中，[[rodriguez-longarela-genai-unsupervised-assessment-finance-2026|Rodríguez Longarela 與 McGrath（2026）]]發現小考與考試的差距在 ChatGPT 之後加倍——在 0.090 的前生成式 AI 優勢上出現 0.089 的交互作用——而受監督的題目維持在 −0.002，沒有學習的證據。相對於剩餘的差距邊際，未受監督實現了它可能的 60%，2024 年梯次升至 70%，且增益集中在理論題（25.1 分）而非計算題（4.9）。作者給這些小考分數的名字是虛榮指標。
- **在有助理在場時，練習中的正確答案對下一道無輔助題目的預測力大幅下降。**[[liang-correct-answer-unaided-performance-2026|Liang（2026）]]重新分析來自 839 位[[secondary-education|高中生]]的 11,596 組配對的練習—測驗配對。在保留部分給分的條件下，正確（而非錯誤）的練習在教科書與筆記支持下與高出 18.83 分的無輔助成績相關，但在通用型 AI 下只高出 5.89 分，相差 −12.94 分（95% CI −16.90 至 −8.97）。以輔導為導向的 AI 把正確的練習回答提高到 67.0%，卻未在正確性所揭示的內容上確立優勢（21.6% 對 16.2%，區間跨越零）。一個正確答案所證明的事情是其產製條件的屬性，因此練習分數可以上升，同時所攜帶關於無輔助能力的證據卻更少。
- **計畫層級的及格／不及格易感性，以及決定它的評分規準：** [[ivory-psychology-assessment-integrity-2026|Ivory 等（2026）]]以二元及格／不及格——評分者初讀時實際做的決定——評判一個三年制心理學學位中每一項課堂評量的 ChatGPT 產出（40 項評量、16 種類型）：40 項中有 36 項通過。隨之而來的是兩項效度意涵。第一，起作用的是及格界線，而不是偵測。當評分獎勵結構流暢與分析方法的正確選擇，卻縱容錯誤的數值時，捏造的統計與幻覺的參考文獻就能通過，於是評量之所以把工具產出認證為學生的理解，是因為評分的方式，而不是因為有人被騙。第二，選擇題洩漏了自己的答案：ChatGPT 在未向學生展示圖形或輸出表的情況下就正確回答了統計題，因為題幹與選項暗示了答案，這使答案選項的設計成為題目的效度屬性，而不是 AI 的屬性。
- **準確率與一致性是兩種不同的效度訊號：** [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat、Das、Bhaumik 與 Thambi（2026）]]以 ChatGPT-5 評閱一份 21 題的藥學考試，發現中等的百分比準確率經常與低落的 concordance 相關係數並存——這是*評分準確率*與*一致性*之間的方法學區分，即使原始準確率看起來可以接受，也限制了 AI 作為評分替代品的可靠性。一致性在客觀題上很強（CCC 0.935–1.000），在簡答題上近乎為零，在論文題上中等（0.341–0.854），而提供評分規準並未一貫地縮小差距。
- **一致性可以與可利用性並存。** [[roy-premise-rubrics-llm-judges-2026|Roy 等（2026）]]稽核四個偏好資料集上的六個評分規準來源，發現沒有一個同時可靠、能預測偏好且能抵抗對抗：評審可以在一個有缺陷的讀法上取得一致，而評分規準的措辭卻容許以違反構念的方式取得高分的回覆（46.4% 經查證的可利用案例，經精煉後降至 36.0%）。
- **AI 生成題目的效度：** [[assessing-quality-ai-generated-exams-field-2025|《評估 AI 生成試題》]]顯示，經貝氏[[item-response-theory|IRT]] 驗證的 AI 生成題目，其難度與鑑別度與專家撰寫的標準化考試題目相當（信度 0.79 對 0.72）——在有心理計量評估支撐時，這支持了為課程量身打造的 AI 生成評量的效度。
- **知覺品質不是效度論證。** [[cassano-llm-mcq-video-transcripts-2026|Cassano 等（2026）]]請七位講師就清晰度、誘答項合理性、相關性與難度，評定 257 道生成題目；這些題目從未對學生施測，因此它測量的是講師的知覺，而不是題目所評的東西。
- **模擬的專家小組是較弱的評分依據。** ChatGPT 起草的腳本一致性題目通過了專家審閱，但它的 15 位虛擬專家評分依據內部一致性較低（alpha 0.27 與 0.43，對照 0.55 與 0.59），且無法像人類小組那樣區分專科醫師與住院醫師（[[keskin-chatgpt-script-concordance-anesthesiology-2026|Keskin 等（2026）]]）。

- **單一最佳答案格式在情境知識上吃緊。** 同一套框架能乾淨地生成陳述性、明確表述的知識，但針對脈絡性、程序性或推論性知識的題目，則產生歧義與重疊的選項（[[cassano-llm-mcq-video-transcripts-2026|Cassano 等，2026]]）。
- **可爭議性是一項效度要求，而不是外部的保障機制。** 一篇概念分析主張，AI 中介的判斷只有在學生能對它提出爭議時才稱得上有效：個別的反駁證據是透過那套程序進入效度論證的，而取得反駁機會的不平等，會在分數使用推論上引入構念無關變異，這是評分階段的同意度無法偵測的（[[ragusa-explainability-contestability-automated-assessment-2026|Ragusa、Masi 與 Nico，2026]]）。
- **真實評量：** [[authentic-assessment|真實評量]]與[[ai-assessment-scale-reform|AI 評量量表]]提出了保住效度的評量重新設計。
- **信心與校準：** [[automated-assessment|具信心意識的系統]]透過標記不確定的評量來提升效度。
- **[[embodied-learning|具身]]與多模態證據：** 純口語的評量可能把語言流暢誤認為概念知識；[[multimodal-embodied-cognition-oral-explanations-2026|Morphew 等]]顯示，把電腦視覺的手勢分析與 LLM 的語音分析結合，能提升構念效度與[[equity-in-ai-education|公平性]]，因為它捕捉到透過手勢、而不只是透過言語表達的理解——減少對以非口語方式表達理解的學習者之偏誤。
- **當模型能解題時，作業就不再認證能力：** [[ai-particle-physics-education-redesign-2026|Mikhasenko 等（2026）]]記錄了波鴻（Bochum）一門粒子[[physics-education|物理]]課程中，作業作為能力測量的具體失效：一旦[[generative-ai|生成式模型]]能產出正確解答，一份交上來的推導就不再證明學生能獨立解題。他們的回應是把兩種功能分開——研究導向、允許 AI 的作業保留為探索性、可加分的活動，而最終成績唯一由一場不得使用工具的筆試決定——這是效度驅動的分工，而不是偵測體制。
- **大規模 AI 評分的決策導向效度：** [[human-in-the-loop-ai-scoring-national-assessment-2026|Curi 等（2026）]]在 Acredita EB 全國寫作評量中展示了決策導向的效度觀：他們不只問[[automated-assessment|AI 分數]]是否與人類一致，更問 AI 的錯誤是否可能改變一項認證決定。自動化的[[item-response-theory|IRT/Bookmark]] 切截分數相當貼近實際運作的切截分數，而系統性的 AI 壓低則藉由把不通過的 AI 結果轉送[[human-in-the-loop-ai|人工審閱]]而中和——值得注意的是，這是在一個本身仍有爭議的參照標準下成立的，因為十位專家評分者對同樣 50 篇文本評分，從未在任何一個評分規準項目上達成全體一致。
- **學生端對 AI 評分的效度疑慮：** [[student-perspectives-ai-writing-grading-2026|AlGhamdi（2026）]]把學習者的聲音加入效度問題：13 位資訊學系學生（其手寫寫作作業由 ChatGPT 評分）質疑，AI 評分者能否有效詮釋意圖、努力與機構的評分規範——其中一位直白地問：「如果 ChatGPT 在改考卷，我們為什麼還要上大學？」
- **允許使用本身不會使作業退化，而使用率是錯誤的效度訊號：** [[zou-is-this-a-trap-student-teachers-genai-2026|Zou 等（2026）]]調查 85 位師資生，其評量明確允許生成式 AI，發現評量投入程度高，且在統計上不受學生是否使用而影響（平均 4.21/5，SD 0.46；Mann–Whitney U = 781.5, r = 0.07, p = 0.536）。有 62.4%（53 人）完全不用生成式 AI，而採用者的使用大多限於校對（43.8%）與清晰度檢查（34.4%），因此採用率幾乎不帶有關於「該評量是否仍值得對學習作出推論」的資訊。因害怕被誤指抄襲（未採用者的 41.5%）所驅動的不使用，同樣不是效度的證據。
- **一項設計本已提供的比較，卻未被分析。** 五十七位三年級的[[arts-and-media-education|數位媒體藝術]]學生分成十二個製作組，六組被教導把擴散模型納入專題實作，六組被告知使用傳統方法，全部依同一份任務說明與同樣三項評分規準。每個專題都被評了分，但論文中沒有出現任何專題分數、評分規準總分，或實驗組與對照組的作品比較；摘要中「成果有所提升」的說法，建立在關於重複性工作與工具易用性的問卷分布上。當相同的評分規準已能產出可比的評分作品時，成就比較是一個分析上的決定，而不是重新設計（[[leng-digital-art-education-computational-art-module-2026|Leng，2026]]）。

- **當校級測驗被讀成系統證據時的抽樣框效度：** [[el-salvador-ai-tutoring-selection-claim-2026|Restrepo Morales 等（2026）]]對「從分數推論到關於一個*系統*的主張」做了量化處理。一項針對 171 所薩爾瓦多[[k-12|學校]]、1,198 位自願參與學生的 PISA 學校版測驗先導評量，其結果被宣布為可與德國、瑞典相比。但該工具產生的是學校層級的估計，且並非在全國抽樣框下施測——沒有其回應率標準、排除上限與加權。因此把學校層級的估計拿來與一國平均值比較，至少帶有三個未報告的不確定性來源（學校層級的抽樣誤差、國平均值的抽樣誤差，以及量表等化的連結誤差）。作者與其檢驗學習主張，不如為它設界：在零學習的情況下，薩爾瓦多[[math-education|數學]]分布前 5.5% 即對上德國平均值，而自願參與被理解為會使[[learning-gains|成就]]測驗向上偏誤，因此已發表的證據無法把真實效果與選擇性樣本分開。這是比較之效度推論的失效，而不是學生或工具的失效。

一項概念性提案提出了一個適用於每一種 AI 中介評量的效度邊界：[[ai-agents-joyful-assessment-third-space-2026|El Khoury 與 Ma（2026）]]主張，速度不是效度，AI 生成的提示、範例與基於逐字稿的報告，仍須就準確性、文化回應性、[[accessibility|可及性]]、可詮釋性與課程成果的對齊接受檢驗。他們也擴大了何謂證據：當對話本身成為受評產物時，逐字稿就是一份歷程紀錄，判斷、[[empathy|同理心]]、釐清與共同決策在其中於脈絡裡展開。設計問題於是變成：那份證據是否支撐了從它得出的推論——這正是自動化評分面臨的同一個問題，而它的回答取決於任務、[[feedback|回饋]]與學習證據之間的對齊，而不是技術的新穎程度。

- **AI 指派的題目中介資料不是心理計量證據。** 在一項為期 10 週、涵蓋 311 道實際施測選擇題的[[statistics-and-data-science-education|資料科學]]研究中，LLM 的難度評等與模型自己的 Bloom 標籤一致（rho = 0.90），卻與實證題目難度無關（rho = 0.06），因此題目難度必須由作答資料建立，而不是取自生成模型的標籤（[[student-llm-use-ai-question-difficulty-data-science-2026|An 與 Wang，2026]]）。

- **學生對課程對齊的判斷追蹤的是難度，不是內容。** [[vogt-ai-mcq-recognition-medical-assessment-2026|Vogt 等（2026）]]請學生評定一份 60 題計分考試中每道題目是否與課程[[curriculum-design|課綱]]對齊，發現評定與題目難度相關，ρ = 0.762（較容易的題目被判定為對齊，較難的題目被判定為不對齊，ρ = −0.762, p < 0.001），而評定不因題目來源而異。當一項工具請學生判斷某份評量的課程適切性時，所得分數有一部分是難度評等，不能讀成對齊的獨立證據。

- **重新對齊評量三角，而不是修補其中一個頂點。** [[koretsky-genai-stem-assessment-2026|Koretsky 等（2026）]]以評量三角——認知（評什麼）、觀察（如何引出學習證據）與詮釋（得出什麼推論）——來框定[[generative-ai|生成式 AI]]的問題，並主張三個頂點必須一起重新對齊，因為只重新設計任務而不修復詮釋，推論仍然得不到支撐。他們的[[meta-analysis-systematic-review|範疇回顧]]也讓 AI 生成評量素材的忠實度本身成為一項效度屬性，編目了內容、語言、認知、行為、結構與教學等面向，並要求在這樣的任務作為評量基礎之前，先進行人機協作迴路中的評估。
- **生成的題目可以配適，卻沒有測到東西。** [[baghaei-generative-operationalism-2026|Baghaei 與 Eryilmaz（2026）]]指出*生成式操作主義*——輸入構念標籤、輸出題目、再把事後配適讀成保證——並顯示語意冗餘與構念代表性不足，如何在屬性並未驅動作答的情況下，產出令人滿意的心理計量結果。

一個成功準則可能在尚未評任何工具之前就已經失效。[[williams-coding-curriculum-critique-2026|Williams 與 Prishtina（2026）]]回顧 Ch'ng（2023）關於 AI 在[[learning-design|教學設計]]中的五階段論述，該論述把投資報酬率當成成功整合的衡量標準，而他們主張，一個成本數字無法證明學習經驗有所改善。他們的異議在於該研究能得出什麼結論，而不在於它發現了什麼：各機構之間資源可得性的差異，大到足以限縮移轉，而 ADDIE 的每一個階段都留下一個未被處理的使用條件——工具取用、教育者培訓、課程契合、連線能力、高階成果的評估。

門檻式合規與題目品質可以朝相反方向移動。在一項配對的牙醫科比較中，平台起草的單一最佳答案題目有 94% 達到 0.20 以上的鑑別度，而人工題目為 81%，但平均點二系列鑑別度較低（0.24 對 0.26），平均難度也下移（0.40 對 0.46）（[[islam-human-vs-ai-sba-dental-2026|Islam 等（2026）]]）。這些統計是以描述性方式，從低風險的形成性表單計算而來，沒有測驗層級的信度，因此「通過某個切截值」描述的是這個題庫，而不是確立可互換的考試。

### 重新設計優先於偵測

維持評量效度，需要為具備 AI 能力的學生重新設計評量，而不是[[ai-detection|偵測 AI 使用]]。研究測量中同樣貫穿著一個平行的效度問題：許多教育中 AI 的主張建立在[[self-report-measures|自陳資料]]上，而不論工具本身獲得多少驗證，自陳資料都無法支撐關於學習或能力的推論。[[beyond-detection-authentic-assessment-ai-2025|超越偵測的取徑]]與[[assessment|評量]]代表了以效度為先的思考。

**帶回家的作品與[[qualitative-research|質性]]／量化之分。** [[brunnstrom-ai-interaction-literacy-srl-2026|Brunnström 與 Palmqvist（2026）]]為重新設計的論證提出一個以 SOLO 分類法為基礎的具體方案。他們以[[conversational-ai|聊天機器人]]處理一道認知科學的帶回家考題，發現生成式 AI 恰好在分類法最低的層次最強——在*量化*（多結構）層次產出全面、流暢、事實型的內容——而*質性*層次（關聯、評價、類化）只有在學習者反覆驅動的校準中才會浮現。因此他們的建議依構念而異：帶回家的評量應強調質性理解的證據，而量化的記憶型知識則更適合在生成式 AI 不可得的課堂上評量。這項示範也凸顯，一份打磨精美的交件在兩個方向都是微弱證據，而有效的重新設計必須考慮到，合法的 AI 輔助學習實際上有多高的要求（[[summative-assessment|總結性評量]]、[[academic-integrity|學術誠信]]）。

一個設計層面的對應案例，來自重新設計論證通常忽略的同一群人。[[zou-is-this-a-trap-student-teachers-genai-2026|Zou 等（2026）]]發現，反思性與個人化的任務普遍被認為過於私密、不宜由 AI 代勞，而另一門課以知識為重的評量，則引發強烈想用生成式 AI 找參考文獻的意圖——因此學生用 AI 做了什麼，會追蹤作業要求他們提出證據的那個構念。對效度的教訓是精確的，而非值得慶賀的：設計可以移除通用代寫的報酬，但同一項研究也警告，不要把一個選擇不用的群體讀成「設計確實做到了」的證明，因為相當比例的不使用，被歸因於害怕被誤指抄襲，而不是對該作業的[[critiques-of-ai-in-education|抗拒 AI]]。

[[sharma-judgment-visible-genai-assessment-2026|Sharma（2026）]]從誠信這一側提出一套重新設計的論證，把誠信證據轉化為效度證據。他把 Eaton（2023）的「後抄襲」框架延伸到評量設計，主張以偵測與驗證為本的誠信模型，與人類判斷和機器生成彼此糾纏的作品並不相稱，並把誠信重新框定為一種[[pedagogy|教學]]實踐，透過[[evaluative-judgment|評價判斷]]來落實——即在知識論不確定性下權衡選項、為學術選擇提出理由並承擔責任的能力。設計上的後果是：誠信應該被提出證據，而不是被推論出來——附註解的決策軌跡、對生成式 AI 貢獻之主張的查證、[[oral-assessment|口試答辯]]與版本歷程，都被提出作為誠信的產物。他明白指出，與[[authentic-assessment|真實評量]]的差別在於知識論：真實性問的是任務是否反映真實世界的實務，而誠信導向的設計問的是學習者能否依學科標準為決定提出理由並承擔責任，於是誠信成為嵌入任務架構之中的可評準則。他也點名自己提案的效度風險，而不是讓它隱而不顯：要求記錄推理，會優待擅長[[reflection|反思性論述]]的學習者，並有「以一套遵循體制取代另一套」之虞。判斷作為證據「仍是關係性的、情境中的，而非機械可驗證的」——這是每一種 AI 中介評量都面臨的同一種詮釋可靠性問題。

[[weidlich-inference-at-risk-assessment-validity-2026|Weidlich（2026）]]把重新設計重新框定為：一項改變究竟要保護哪一個推論。他從 Kane 的論證式效度出發，把辯論中常被擠壓成一個的五種壓力分開：構念代表性不足、構念無關變異、表現的歸屬、條件式外推，以及缺乏支持的分數使用。AI 的使用並不自動構成威脅，因為當預定的構念是 AI 支持下的專業判斷時，工具使用是切題的；而當目標表現是無輔助的推理時，工具使用就繞過了它——因此構念與 AI 條件必須一起界定。他對重新設計的告誡隨之而來：介入措施常是以一種壓力換另一種壓力，口試答辯可能強化歸屬，卻同時降低信度或可及性。
**分開一項評量所保證的主張，而不只是構念。** Wood（2026）區分獨立能力、學習者主導的產出與可課責的驗證，指出其一之證據並不確立其二，並以陳述理由與作品之間的一貫性作為核心檢驗（[[wood-learning-consequential-assessment-2026|Wood，2026]]）。

實驗實作會在完全沒有生成式工具參與的情況下產生構念代表性不足。當成績取決於在固定時間內達到目標產率與目標純度時，報告記錄的是對一份印好方法的忠實度。儀器操作、故障排除與安全判斷，都落在分數所宣稱的範圍之外，而一次滴定過了頭，會被評為失敗，而不是被保留為該組最有資訊價值的紀錄。Luzyanin 主張保留實作、改寫評分規準，讓診斷與復原算作[[process-oriented-assessment|歷程證據]]，而不是扣分。這套論證是由引用的研究與教學經驗拼組而成，並非來自一項評估（[[luzyanin-beyond-burette-practical-assessment-analytical-chemistry-2026|Luzyanin，2026]]）。

**決定一份產物能證明什麼的是任務，而不是偵測器。** [[liu-argumentative-work-visible-genai-assessment-2026|Liu 與 Liu（2026）]]讓一個模型在三種任務格式與三種 AI 使用情境下寫了 148 篇文本：證據整合備忘錄（3.16）與後續修訂答辯（3.10）的分數高於立場論文（2.63），因為那些格式要求說明來源或回應反駁。他們建議在作業對學生實施之前，先以模型模擬作為任務的[[retrieval-spacing-interleaving|前測]]。

成果構念也會移動估計值：在一項關於生成式 AI 支持之問題導向與[[project-based-learning|專題導向學習]]的三層次統合分析中，[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen 等（2026）]]發現學習者內部的成果匯總為 g = 0.819，而對人機共同產物的測量則得到 g = 1.958，其預測區間跨越零；之所以分開建模，正是因為該產物不是內化的學習。

具 AI 意識的評分在重新設計與偵測之間走出第三條路。AICG 估計每一個回覆的 AI 使用機率，並以 `max(δ, 1 − pAI)` 折扣認知證據，而不是直接扣分，使 MAE 相對於未加權的認知模型降低 4.2%，並讓 AI 協助的回覆仍可評分（[[guo-aicg-ai-aware-cognitive-supervision-math-grading-2026|Guo 等，2026]]）。

**政策已轉向分級允許，以及以保證取代摩擦。** [[ansari-policing-provenance-designing-for-evidence-2026|Ansari（2026）]]編碼 55 份機構文件，發現有 4 份預設禁止 AI、31 份界定具名的使用類別，而在 23 份對[[ai-detection|偵測]]表態的文件中，有 16 份否定了偵測器。照這樣讀，重新設計是「重新設計加上一套保證機制」，而不是單靠摩擦。

**機構採用雙軌模型。** [[making-ai-work-for-students-ofs-2026|OfS 與 Advance HE（2026）]]記錄巴斯大學（University of Bath）於 2026 年九月，以一套最早在雪梨發展的雙軌模型取代其三類紅綠燈方案：每一項評量不是封閉的（附有把 AI 擋在外的條件），就是開放的（允許 AI），因為教職員發現中間層級的允許無法可靠地查核。巴斯的框架仍把效度檢驗放在眼前，因為每一項評量——包括封閉軌——都是圍繞預定學習成果設計的：把任務與 AI 圈隔開來，並不會使它測到對的東西。

### 連結

評量效度連結到[[authentic-assessment|真實評量]]、[[automated-assessment|自動評分]]、[[automated-assessment|具信心意識的 AI 評量]]、[[formative-assessment|形成性評量]]、[[academic-integrity|學術誠信]]，以及[[rct]]（後者依賴有效的成果測量）。

AI 在知識論層次挑戰效度：[[end-of-assessment-ai-disruption-transformation-2026|Hathcoat、Slotnick 與 Miller（2026）]]主張，當 LLM 同時擔任應試者、出題者、評分者與分析者時，詮釋鏈變得不可透視，測量的對象也失去定義——他們因此把效度重新框定為需要具備 AI 素養的「賽伯格」判斷；而[[can-ai-evaluate-assessment-llm-meta-assessment-2026|Green 等（2026）]]顯示，AI 分數可以與人類評分者一致（檢核表 87%），其背後的理據卻分歧，在測量品質與薄弱報告上尤其如此。

**當 AI 生成可評的產物。** [[kumar-genai-computing-education-systematic-review-2026|Kumar、Wongsirichot 與 Nanthaamornphong（2026）]]給了效度問題最尖銳的學科案例：在[[cs-education|資訊教育]]中，AI 產出的正是被評的產物——原始碼——於是工具使用、學習與評量融為單一互動，一份交上來的程式碼庫不再能區分學習與委派。在 72 項研究中，他們發現效率提升並未遷移到無輔助表現（21 項研究）、[[prior-knowledge|先備知識]]調節 AI 協助能否變成技能（6 項研究），而偵測研究在證據基礎中實質缺席（3 項研究），相較之下評量重新設計的證據相對充分（25 項研究）。他們對實務的結論是構念特定且低科技的：在每門課至少一項高風險評量中加入口試成分或其他歷程可見的元素——這是該回顧中槓桿最高的單一介入——並要求對 AI 產出進行批判性的[[student-engagement|投入]]，作為計分且可觀察的成分，而不是可有可無的傾向（[[academic-integrity|學術誠信]]、[[assessment|評量]]）。

[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti 等（2026）]]在路易斯安那州八個教區的 34 位教師與 609 位學生身上，重複並延伸 eRevise 的效度論證——那是一套用於高年級[[primary-education|小學]]論證寫作的[[automated-essay-scoring|自動寫作評量]]系統——檢驗同樣的[[sociocultural-learning|社會文化]]機制是否在三種不同的寫作成果上（而非只有一種）都成立。

自動化的教學評鑑是同一個問題的機構版本。[[xu-ai-teaching-evaluation-systematic-review-2026|Xu 與同事]]回顧 2015 至 2025 年的 60 項實證研究，篩選出 19 項報告了信度、效度或展示了教育影響的研究；其餘的只展示了一種技術。他們的發現是：與人類評分者的一致性被當成驗證提出、偏誤被討論的次數遠多於被檢驗是否對不同教師群體有差異表現，而人與 AI 的分工是被宣稱的，而不是被設計的。由於學生評鑑教學本身已帶有已知的分數偏誤，再加一個模型只會繼承偏誤，並把它藏在一個數字後面。

## 不完美資訊下的效度

近期最鋒利的重新框定，把生成式 AI 的問題當成證據問題。學生知道自己的一份作品是如何產出的；機構觀察到的是產物，最好情況下也只是歷程的部分痕跡——這個產物與歷程之間的落差，被[[mohamed-temimi-assessment-imperfect-information-disclosure-2026|Mohamed 與 Temimi（2026）]]形式化為不完美資訊下的評量效度。在這個理解下，問題不是有沒有規則被違反，而是這項評量是否仍能產生關於學生推理、努力與判斷的可信證據；而每一種[[governance|機構]]機制——禁止、監控、揭露、重新設計——都依「它使哪一種學生反應最具吸引力」來評估。效度視角也化解了一種錯誤的切割：誠信與效度是從兩端看到的同一個問題，因為不當行為的認定本身，就是一項關於作品能證明什麼的效度主張。

穿戴式 AI 是把最後一道證據缺口補上，而不是把它擴大：[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等（2026）]]主張，AI 眼鏡與耳機提供的協助沒有任何外部訊號，因此考生可以在場、受監督，卻仍然沒有展現無輔助的能力，這瓦解了監考形式所假定的可分隔性與可觀察性。

一個學習者端的框架，點名了產物本身無法決定的推論目標。[[gifted-potential-ai-assisted-work-attributional-validity-2026|Sak（2026）]]為從 AI 協助作品判斷資優潛能，提出*歸因效度*：能力與產物之間的關係是多對一的，因為學習者能力、模型能力、學習者的主導方向、人機契合度與脈絡，會以不同方式組合而產出等價的產物，因此產物無法指認其背後的能力。該框架區分四種推論目標——獨立能力、智識[[agency|能動性]]、混合能力與發展性延續——並點名當某一目標的證據被讀成另一目標時隨之而來的三種錯誤：過度歸因、發展假象，以及能力等價的預設。它對紀錄的要求，呼應了從不當行為文獻中得出的證據紀律：說清楚判斷所針對的是哪一種能力、記錄作品是如何產出的（模型與版本、介面、允許的功能、成人中介、取用條件），並要求日後[[transfer-of-learning|遷移]]的證據，才能把受協助的表現讀成學習者的改變。

[[teichmann-detecting-undetectable-misconduct-2026|Teichmann（2026）]]引出程序上的後果：當被禁止的使用無法被偵測時，一個仍舊依據偵測分數提出指控的體制，無法保證它所得的推論，於是產生既不公平又無效的結果。他主張以效度問題——學生是否展現了這項任務原初要認證的能力？——取代鑑識問題——學生是否用了 AI？——這會把機構的努力轉移到跨連貫任務的計畫層級評量、認證點上的口試與受監督成分，以及把[[evaluative-judgment|評價判斷]]當成明確的評量對象。

一份依國家課程生成、共 27 題的化學測驗，乾淨地把效度的兩半分開。這些題目平均通過 22 項二元命題準則中的 87.71%。然而 GPT-4 被指示對準的能力等級，與實證難度所隱含的等級之間，一致率恰好是 25.93%，把相鄰類別合併後為 50.00%（κ = 0.429），而 27 題中只有七題在至少 70% 的拔靴樣本中維持其分類（[[rodemer-ai-generated-mcq-chemistry-assessment-2026|Rodemer 等（2026）]]）。表面品質與構念對齊是彼此獨立的性質，只有後者才授權一項關於學生能做什麼的推論。

評分規準中的數值準則，可能無法由它所評的作品充分決定。在經過壓力測試的運動學評分中，一個多模態評分者對一張扭曲的速度—時間圖給了 10/10，該圖的軌跡分岔、零速度參考也不清楚；它還給了部分曲率分數，同時指出座標軸未標號使數值測量無法進行——援引了一套提示中從未定義的格線間距慣例（[[zammel-mllm-kinematics-graph-grading-2026|Zammel 等，2026]]）。以門檻形式寫成的準則，帶有一個隱含的座標系統；讓它保持隱含，會使確切給分無法驗證，而不只是不夠精確。

同一段證據基礎提供了案卷方面的對應案例，而它比單看偵測文獻更令人不安。[[munoz-misconduct-allegation-evidence-2026|Munoz 等（2026）]]編碼了澳洲某區域性大學三年間每一件生成式 AI 不當行為案——1,162 件案例、載有 1,855 項離散證據——並就相關性、可信度與推論力，為每一項證據評定證明價值。最強的類別，是不依賴文本機率分類的那些（學生自白、觀察到的考場違規行為，以及經獨立查證的捏造參考文獻），而[[ai-detection|偵測器]]輸出則是所有類別中評價最弱的。相似度或 Turnitin 報告在推論力上全屬薄弱，單獨的偵測器輸出在可信度上全屬低，其占比從 2024 年的 8.8% 降至 2025 年的 0.5%。這項效度失效既是程序上的，也是工具上的——流程中沒有任何階段設定最低證據門檻，或要求調查人員在推進指控之前權衡證明價值，因此證據品質與案件結果之間沒有可靠關係，而這正是[[legal-issues-and-risks|法律議題與風險]]上所編目的證據標準問題。他們主張在*指控*時、而非只在裁決時套用憑證框架，這是一項效度要求：指控是一項關於作品能證明什麼的主張，應由足以支撐它的材料來保證。[[hadra-ai-detector-accuracy-efl-2026|Hadra、Cambridge 與 Mesbah（2026）]]顯示該工具離這個標準有多遠：在 192 篇文本上，整體準確率為 0.69（Originality）對 0.61（Turnitin）。對人機混合寫作近乎完全失效（敏感度 0.02 與 0.31），準確率隨文本長度與科學寫作而下降，並有把 EFL 學生寫作誤判為 AI 的邊緣傾向——因此偵測器分數無法確立一項不當行為認定所斷言的事實。

### 人工評閱基準及其上限

[[opraise-automated-marking-ai-assessment-2026|OpRaise 以三個前沿模型對照英國三所大學 761 篇真實論文的比較]]，把基準本身變成效度論證的一部分。人類分數被當成真值，明確的理由是學術判斷是社會公認的標準，而作者也承認人類評閱者彼此之間只有中度一致。這為可以合理要求的 AI 與人類一致性設了上限，也意味著沒有參照點時，相關係數不能讀成「可用或不可用」。在這個框架內，失效呈現為系統性的結構，而非隨機誤差：分數向中間壓縮，因此最好與最差的論文被誤判得最嚴重；一致性在等第界線上最弱；而 AI 分數追蹤詞彙廣度、連接詞與句型複雜度，人類分數則大致對這些不敏感。實務教訓是雙面的，因為同一項研究發現信度極佳——跨時間的重複評分完全一致，模型之間的一致性也高。因此，自動評分的效度論證不能建立在穩定性或平均一致性上；它必須證明不存在系統性偏差，而這正是這批證據沒有找到的東西。

彙總的一致性可能掩蓋了決定該主張的那個面向。兩位評分者重新評閱二十篇[[undergraduate-education|大學部]][[engineering-education|工程]]論文，就五個[[rubrics|評分規準]]面向評分；整體的組內相關係數為 0.784，而[[critical-thinking|批判性思考]]為 0.471（95% CI -0.394 至 0.794），[[information-and-media-literacy|資訊素養]]為 0.706。論文報告為顯著的那個差異，落在兩位受訓評分者無法穩定評分的面向上；另一個差異則落在他們評得穩定的那個面向。單一的彙總係數，無法告訴讀者在同時出現的幾個差異中，工具能支撐哪一個（[[pang-transferable-skills-academic-integrity-genai-2025|Pang 等，2025]]）。

提供人類分數與評閱者的回饋，修復了平均值，卻沒有恢復排序：[[kay-genai-mimic-human-markers-2026|Kay 等（2026）]]發現校準斜率為 0.038，而完美一致應為 1，因此脈絡內的校準無法突破基準的上限。

然而，逐次執行的穩定性並不保證：對完全相同的繳交作品，相隔五天重複同一套評分，得到 Krippendorff's alpha 0.625，變異集中在中等成績，而重複場次的計數中完全沒有 A 與 F（[[llm-grading-assistants-public-health-2026|Brevik 等（2026）]]）。

- **模型大小不是評量效度的代理指標。** 在四個家族、八種設定對 114 篇已評分論文的測試中，完全等第一致率從 18.4% 到 54.4%，並追蹤家族而非參數量——最大的模型 GPT-OSS 120B 壓低了 1.316 個等第，而調整溫度也無濟於事（[[llm-grade-bands-calibration-bias-2026|Kerwat 等（2026）]]）。

- **一致性與基準誤差會偽裝成學習。** 兩項 2026 年的研究顯示，一個分數可以看起來有效、實際上卻在確立別的東西，路徑各有不同。一項開放式行銷寫作研究發現，LLM 與人類的絕對一致性僅 ICC(2,1) .435，而混合模式顯著劣於單獨的 LLM，錨定的作文則使一致性從 .338 移至 .902（[[automated-scoring-marketing-posts-agreement-2026|Li，2026]]）。一項對六個物理基準的專家稽核，把 95.20% 經稽核的剔除歸因於有缺陷的題目或評分者，而非模型錯誤，使 CritPt mean@5 從 32.29% 提升到 87.50%（[[frontier-models-physics-benchmark-audit-2026|Ansari 等，2026]]）。在這兩個案例中，威脅都是受評模型之外的構念無關變異。
- **LLM 編碼者之間的一致是穩定性，不是效度。** 在一組由專家標註的教育對話上，一個跨模型一致性篩選器只保留了 74 項由對話衍生的行為斷言中的 33 項，以及 48 項由構念衍生的斷言中的 11 項，而共有的模型錯誤仍存活於篩選之後，因此模型間的一致不能代替構念效度（[[edubehaviors-auditable-coding-educational-dialogues-2026|Bernado 等，2026]]）。
- **自動化的情感標籤是一項測量主張，不是一種描述。** 在 1,220 份開放式學生問卷回應上，最好的現成情感工具（BERT-nlptown）與人工編碼只達到中度一致（κ = .42），而詞典式工具因詞彙覆蓋不足，誤分類了約 20% 的回應（[[aalhe-ai-sentiment-analysis-student-voice-2026|You 與 Horissian，2026]]）。情感標籤是一項測量結果，因此分類錯誤是效度威脅，而不是調參問題。
- **汙染是彙總資料所掩蓋的效度威脅。** 當學生用 AI 完成受評作業，平均評分規準分數的上升是關於工具的證據，而不是關於學習；由模型去評模型的產出，是「鏡廳」而不是評量（[[aalhe-genai-assessment-continuous-improvement-2026|Jenkins 與 de Mello-e-Souza Wildermuth，2026]]）。作者指出，汙染在計畫通常使用的彙總資料中是不可見的。

- **暴露程度是可測量的，而解方是充分的證據，而不是最大的安全。** [[villanueva-ai-vulnerability-assessment-audit-2026|Villanueva（2026）]]依公布格式、監督方式與分數權重，為 53,915 個評量項目評分，發現多數受評分數所依託的作品，其作者身分在繳交後無法驗證；他主張計畫需要在關鍵階段取得足夠的學習證據，而不是把每一個單元都上鎖。
- **模型可以預試題目，並揭露教師審閱漏掉的缺陷。** 某所機構讓[[institutional-ai-infrastructure|企業 AI 平台]]在施測前先作答考試題目，再把它推理的內容與預定構念及標準答案比對（[[aalhe-ai-co-designer-feedback-partner-2026|Ford、Helms 與 Moseley，2026]]）。這項演練揭露了措辭歧義、多個看似合理的答案、非預期的線索，以及標準答案無法清楚辯護的題目。作者把模型的回覆當成重新檢視題目的提示，而不是題目有缺陷的證明。
- **一個有效的測量，仍可能不宜作為最佳化目標。** [[llm-training-and-fine-tuning|微調]]一個 LLM 家教，使其對準評分規準式的[[adaptive-learning|適性化]]指標，提升了指標（+0.05 到 +0.42），盲評的專家評分卻下降（4.46 到 3.03），因為一個獨立評判每個決定的指標，會因重複那一個最佳決定而被最大化（[[llm-tutor-pedagogical-metric-degradation-2026|Domínguez Figaredo 與 Fernández De la Cruz，2026]]）。
- **嵌入的幾何不是評分規準的區辨。** 以五種文本表徵與九種嵌入機制對照 992 份手寫物理解答，[[embedding-similarity-clustering-handwritten-physics-2026|Tauschhuber 與 Kortemeyer（2026）]]報告與人類分數的最佳加權 Spearman 相關為 0.198，且分群只是分數集中，而非分數等價。

- **「通過標準檢查就解決了評分者。」** 在同一個基準上，**沒有任何模型**在任何任務上通過全部三項：QWK 至少 **0.70**、與評分者自身一致性的差距不超過 **0.10**，以及標準化平均差在 **0.15** 以內。在程式碼上，**八個模型**通過了前兩項，然後評得比評分者低；在簡答題上，**22 個中有 21 個**評得較低，因此[[porcaro-ai-grading-benchmark-2026|偏離的方向與其幅度同樣重要]]。

- **「一致性可以偵測出有偏誤的評分者。」** 在一項題目內消去實驗中，它並沒有。只在提示中加入真實或調換過的成就標籤，就使每一個受測模型在十分制上的分數移動 **0.28 到 0.75 分**，而真實標籤只讓 QWK 提升 **0.029 到 0.046**。在沒有標籤的情況下擬合的重新縮放，也能達到同樣的增益。[[porcaro-ai-grader-reliability-2026|不變性必須與一致性並列報告]]，因為評分者可能在讀學生、而不是讀作品的情況下，給出更接近教師的分數。

- **效度問題是證據是否充分，而不是產物是否純淨。** [[bayraktar-beyond-ai-proofing-assessment-validity-2026|Bayraktar（2026）]]主張，當 AI 能產出看似合理的產物時，打磨過的成品不再足以保證一項關於學習的主張；她的框架在證據基礎上加入以判斷為核心的任務、歷程證據、[[metacognition|後設認知]]說明與對回饋的回應。這是一套設計啟思，而不是經過檢驗的介入。

Webb-Davies、Ratner 與 Bassett 對書面任務做了同樣的動作。在他們的說法中，一篇最終論文若無法顯示主張是如何生成的，就低度代表了構念；而設計上的回應是結構性的，不是程序性的：在受觀察的情況下，以學生選擇的任何語言或模態捕捉一次推理，然後對照那個基線去評後來的繳交作品。他們借用 Dawson 對「驗證」與「情境控制」的區分，主張一個受保全的查核點，對效度的貢獻勝過任何關於允許使用的規則（[[webb-davies-voice-first-written-assessment-2026|Webb-Davies 等，2026]]）。

Winstone、Gravett 與 Elkington 把生成式 AI 的評量問題，框定為 Rittel 與 Webber 意義下的「棘手問題」。紅綠燈系統與宣告這類論述式回應無法保住效度，因為它們無法執行，並讓學生去做邊界工作。效度必須在結構上重建——在任務要求學生繳交什麼、以及評分規準如何讀它之中重建（[[black-box-assessment-winstone-2026|Winstone 等，2026]]）。

- 反應性是「不完美資訊」沒有點名的威脅：當痕跡被評分，觀察本身就改變了構念，因為學習者會隱藏困惑、[[help-seeking|求助]]與被放棄的嘗試，於是紀錄變成對測量的回應，而不是學習的殘留（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura，2026]]）。

威脅也可能降臨在工具上，而不是產物上。華盛頓大學二十年的物理前測一向穩定到足以充當基線；但從 2024 年秋季起，正確作答上升了多達 36%，在兩門代數基礎課程的 39 道題目上平均約 15%，而在 ChatGPT 4.0 答錯的那兩道題上則下降。前測建立的是判斷教學成效的起點，因此一場無人監考的線上前測，可能膨脹那個基線，並在後來的紙筆後測上製造出表面上的增益；作者建議，任何用於研究或課程評鑑的前測都應以紙本施測（[[smith-online-pretests-generative-ai-physics-2026|Smith 等，2026]]）。

跨年比較可能在讀到任何後測之前，就先過不了等價性檢驗。一門三年級免疫學課程的連續兩個梯次，都考一份依同一份命題藍圖建構的[[summative-assessment|閉卷測驗]]；在尚未鼓勵使用生成式 AI 之前，較晚的梯次平均已達 15.12 分（滿分 20），對照 14.19。在鼓勵之後的那次測驗中，差距縮小到 14.60 對 14.31，兩者都不顯著。由於介入前的差距大於介入後的差距，較晚的分數不能被歸給工具；而一個沒有這條基線的設計，會把同樣的數字讀成增益（[[zhang-closed-book-test-preparation-genai-2026|Zhang 等，2026]]）。

**八年的考試紀錄讓效度問題變成實證問題。** 克羅埃西亞一所[[business-education|商學院]]把同一門統計課的筆試與口試成績從 2017/18 保存到 2025/26，而在 ChatGPT 之後，第一次期中考的筆試分數從 0.684 降至 0.462，口試則從 0.600 升至 0.704（[[ivankovic-cognitive-offloading-statistics-exams-chatgpt-2026|Ivanković，2026]]）。2022 年底之前什麼都沒動，落差出現在發布日期，而不是逐漸漂移。筆試表現相對於未受保護的口試條件下降，這正是構念無關之位移的樣子。

**高可見度、高責任的角落，有一套已完成的設計。** 一門印尼的大學部課程結合歷程[[eportfolio|作品集]]、AI 稽核日誌與五分鐘口試答辯，使任何單一產物都無法承載被委派的論證：草稿顯示主張如何改變，日誌記錄查核了什麼，答辯則檢驗學生在無輔助下能解釋什麼（[[huda-formative-assessment-cognitive-offloading-2026|Huda 與 Syafira，2026]]）。授課教師的基線是兩年來日益流暢卻日益淺薄、參考文獻根本不存在的論文。這裡的效度不是任務類型的屬性，而是課程所要求的證據鏈的屬性。

**AI 生成的文本可能比它所取代的文本更難讀，而這是一個效度問題。** 在一項隨機比較中，110 位大學生評定一篇由 ChatGPT 撰寫、關於庫斯克號潛艦災難的文章，負擔高於 BBC 就同一事件撰寫的人類文章：在六題組合量表上為 3.20 對 2.05，並有 38.2% 通報心智疲勞，對照 10.9%（[[haguma-reader-burden-ai-text-2026|Haguma 等，2026]]）。語言差異依語域朝不同方向移動，因此沒有單一的易讀性公式能捕捉這個效果。一份由流暢模型輸出拼成的測驗，可能測的是閱讀耐力，而不是它點名的那個構念。

**題目品質不是單一分數，而生成題目會沿著它分裂。** [[pugh-cognitive-model-mcq-clinical-reasoning-2026|Pugh、Guo 與 Alves（2026）]]發現，在一份 115 題的準備考試中，AI 生成的題目在難度與鑑別度上與人類題目相當，但在決定效度的地方較弱：較少題目具有單一最佳答案，較少題目有可信的誘答項，而內部一致性從人類題目的 0.782 降到混合題目的 0.639、僅用提示生成的 0.563。作者推估，以同樣方式拼成的一份 30 題測驗，會降到 0.596 與 0.563。

**篩選準確性不是裁決證據。** Budhiraja 與同事報告一個篩選測驗要可用所需的敏感度與特異度，然後說明為何兩者都不支持一項認定：在班上 50 人、盛行率 15% 的情況下，他們自己的例子漏掉 8 份外包提交中的 3 份，並標記 42 位自己寫作的學生中的 9 位（[[budhiraja-automated-quizzing-outsourced-writing-2026|Budhiraja 等，2026]]）。他們把結論性測驗放在 0.90–1.00 的區間，遠高於其工具達到的 0.71 至 0.79。


## 近期證據

在一項 2026 年的評分者研究中，被感知的 AI 作者身分成為一個特定於產物的構念無關變異來源：品質與懷疑程度相關 r = .33，而在作者身分判定門檻為 4 個教師標記時，66 個陽性中有 41 個偽陽性（偽發現率 62.1%）。該研究主張，針對評分規準評分的寫作，其效度論證必須把評分者的作者身分推論建模進去，而不只是建模評分者的嚴苛或寬鬆。見[[qureshi-better-writing-greater-suspicion-ai-authorship-2026]]。

**一致性是評分穩定性，不是效度。** 一項關於生成式 AI 在數學評量中的系統性回顧（[[genai-mathematics-assessment-systematic-review-2026|Mensah 等，2026]]）發現，高一致性數字是在狹窄條件下取得的，同時 28 項研究中有 13 項出現錯誤計算與誤讀符號；人工查核是最一貫的條件，但多半是作為預防措施，而不是已被證明的必要性。

**與 AI 對話的相似度不是能力分數。** 一項關於大學部 AI 課程的[[longitudinal-research|縱貫]]研究，把 203 位學生的 16,851 次聊天互動，連結到 156 位學生的 921 份程式作業（[[du-code-similarity-ai-programming-2026|Du，2026]]）。學生自己的程式碼與自己助理對話的重疊程度，高於作業配對的同儕程式碼——在詞彙測量上平均差 21.5 個百分點，在結構測量上差 20.1——因此可以觀察到一種特定於學生的關係。但相似的程度並不能可靠預測課程成績：彙總關聯為負（−0.106），而學生內部的估計為 −0.047，信賴區間跨越零。與後續考試的完全調整後關聯為 0.034（95% CI [−0.084, 0.151]），而把相似度加入以學生分組的預測模型，並未改善留出資料的 R²（0.359 對 0.356）。

效度的教訓是：對話與產物之間的吻合，可以支撐一項關於受協助表現的主張，卻不能支撐一項關於無輔助理解的主張；它無法區分查證與調適和未經批判的接受，也無法確立來源。

**一次文法編輯就能改變論證。** 在一項非教育情境的隨機研究中，100 位美國成人就「金錢是否帶來快樂」寫一篇短文；重度 LLM 使用者更可能以中立作結（66.7% 對 39.5%），並在滿意度相同的情況下，回報較少的個人聲音與[[creativity|創造力]]。對 86 篇前 LLM 時期短文的反事實分析發現，即使只是文法提示，也改變了結論，並使文本朝共同的語意方向移動（[[how-llms-distort-written-language-2026|Abdulhai 等，2026]]）。就效度而言，交出的產物可能不再支撐「作者提出了這個論證」的主張；那項教育上的推論是我們加的，不是該研究的結論。

## 有表現而無能力

一套 2026 年的概念框架主張，[[generative-ai|生成式 AI]] 對效度沒有齊一的效果，因為同一個工具會隨評量如何配置，而成為投入的放大器或認知的替代品。它交錯兩個面向：學生保留多少**認知責任**，以及評量者能看到多少**歷程**。由此得出四種條件，其中兩種是陷阱：*認知替代*（低責任、低可見度）產生有表現而無能力；*受限的投入*（低責任、高可見度）則顯示，一份記錄了未經批判接受模型輸出的可見推理軌跡，仍然是替代的證據。有責任卻沒有證據捕捉，是鏡像的失效：教育上合理，證據上無用。（[[performance-without-capability-genai-assessment-validity-2026|Kearney，2026]]）

一項系上的先導計畫提供了量級。可選、無[[rag|檢索增強]]的聊天機器人，讓 19 位受調查學生中的 74% 同意該工具有助於考試準備、68% 回報節省時間，而在 116 位註冊學生中的 35 位使用者，與非使用者之間並無可偵測的考試差異（d = 0.08）。在 70 位學生的互動日誌中，四種輪廓把夥伴關係與委派分開，而[[cognitive-offloading|被動委派]]可以伴隨一篇可接受的論文出現——這是產物分數看不見的變異（[[sadowski-assessment-validity-governance-framework-2026|Sadowski 與 Oliveira，2026]]）。

實務上的主張既窄且可檢驗：效度取決於證據是否足以保證所主張的推論，而不取決於是否涉及 AI。當 AI 支持的實務*正是*被認證的能力時，排除該工具只會降低真實性，而不是保護它。

那道落差，正是一篇 2026 年關於 AI 中介評量之概念論文的全套論證。[[le-cognitive-offloading-competence-assessment-2026|Le]] 區分產物被接受、學習機會與能力被認可，並顯示一個可靠的檢查器可以保證接受某個結果，卻支撐不了一項關於理解的推論——而一個設計良好的錯誤分析任務可以創造真正的學習機會，即使沒有學習曾經發生的證據。該論文沒有提供資料；它的價值在於點名一份繳交產物常被要求同時承載的三種推論。

同一主張在回應層次的版本，來自對 Bastani 等（2025）背後數學實驗的重新分析。[[liang-correct-answer-unaided-performance-2026|Liang（2026）]]連結 11,596 組練習測驗配對，發現通用 AI 下的正確練習，有 16.2% 的時候在配對的無輔助題目上獲得滿分，對照使用教科書與筆記時的 36.8%。

## 實務意涵

- 講師可以在高風險任務中加入一項口試答辯或歷程可見的成分，因為設計上的改變能恢復偵測器分數從未支撐的推論。

- **講師。** 把評分者讀到的作品與原件比較，即使你同意分數。一項[[sun-edu-circuit-hw-handwritten-solutions-2026|手寫電路題目的研究]]發現，不在評分規準範圍內的錯誤可能未被偵測。你會信任同一套系統對該步驟提出評語嗎？

- 評量設計者可以撰寫要求正確數值與已查證參考文獻的及格規準，因為只獎勵結構的評分讓捏造的統計與虛構的引用通過及格。

- 教師發展者可以帶領課程團隊走過評量三角形，檢查認知、觀察與詮釋是否一起重新對齊，而不是只修補一個頂點。

- 行政人員可以用以功能為本的規則，取代對具名工具的禁令，並提供一套保公平性的替代方案選單，使轉錄或無障礙用途不會一併被歸入生成。

- 研究者可以在任何 AI 與人類一致性統計旁，報告人類評閱者一致性的上限，因為中等的評閱者間一致性限制了該比較能證明什麼。

- 政策制定者可以在自動分數被承認為資格前，要求課程證明不存在系統性偏差，而不只是穩定性或平均一致性。

## 常見誤解

- **「LLM 的評分偏誤是放棄它的理由。」** 在一項**大規模全國寫作評量**中，LLM 評分者展現了**系統性的保守（壓低）偏誤**——作為最終分數很有問題，卻可能**可作為篩選訊號**。方向已知的偏誤，與無法預測的偏誤是不同的工具。
- **「AI 之後的分數膨脹只是揣測。」** 在一項**涵蓋 319 門課程、500,000 多筆成績（2018-2025）的雙重差分研究**中，AI 暴露任務較多的課程（寫作、程式設計）**A 等第的比例上升**。效果集中在任務暴露的地方。
- **「教師已廣泛採用 AI。」** **62.4%（53 人）**完全不用生成式 AI，而採用者的使用**大多限於校對（43.8%）與清晰度檢查（34.4%）**。採用模式既謹慎又狹窄，這改變了效度論證需要涵蓋的範圍。

**接近 1.0 的效果量，先是測量上的發現，才是教學上的發現。** 一項為期十二週、60 位十年級 STEM 學生的準實驗，報告其認知測驗的 eta-squared 為 0.998、觀察評分規準為 0.988，這些數值意味著組別變項幾乎解釋了後測的全部變異（[[abouelenein-3d4e-generative-ai-visual-thinking-stem-2026|Abouelenein 等，2026]]）。對所報告的 t 統計量做算術，會精確地以 t²/(t²+29) 重現這些數字，這使它們成為 t 檢定的重述，而不是對處理效果有多重要的獨立估計。當一份特製的測驗與一份未盲的教師評分規準產出這樣的型態時，有啟發性的問題是工具測了什麼，而不是增益有多大。
