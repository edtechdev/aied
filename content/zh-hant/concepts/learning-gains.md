---
title: 學習成效
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learning-gains"
source_updated: "2026-12-15T07:57:47-05:00"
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
assessment: [assessment]
audience: [learners]
level: [higher ed, k 12]
page_kind: [evaluation]
connected_faqs: [top-10-findings-ai-education-instructors, research-gaps-aied, does-ai-help-students-learn, evaluating-ai-interventions-methods]
connected_podcasts: [the-performance-gap]
connected_videos: [ai-performance-gap]
confidence: high
methods: [ai-ed-evaluation]
connected_concepts: [rct, meta-analysis-systematic-review, formative-assessment, summative-assessment, cognitive-offloading, math-education, human-in-the-loop-ai, affective-tutoring, theory-development-aied, self-report-measures, research-methods-aied, social-emotional-learning, student-support-and-success]
connected_articles: [absent-cognitive-baseline-2026, ai-assisted-collaborative-learning-model-dbr, ai-changing-teaching-workflows, ai-education-effects-second-order-meta-analysis-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, ai-feedback-critical-thinking-writing-2026, ai-literacy-assessment-misalignment, ai-supported-instruction-stem-meta-analysis-2026, bartos-ai-learning-meta-meta-analysis-2026, burneo-can-edtech-close-learning-gaps-2026, ccct-cooperative-learning-technique, chatgpt-hints-human-tutor-learning-gains-2024, chen-genai-programming-understanding-2026, computational-thinking-aica-2026, contractor-learning-impact-generative-ai-2026, epistemological-audit-genai-meta-analyses-2026, gardella-copilot-fast-forgettable-2026, genai-can-harm-teaching-rct-2026, genai-educational-outcomes-meta-analysis, genai-meta-analysis-programming-learning, genai-performance-vs-learning, generative-ai-guardrails-harm-learning, generative-ai-reduced-study-time-math, gpt4-feedback-student-activation-2026, jost-llm-programming-education-learning-outcomes, kestin-ai-tutoring-outperforms-active-learning-rct-2025, learner-ai-interaction-patterns-oop, liu-ai-literacy-interventions-meta-analysis-2026, making-ai-tutoring-productive-mastery-math-2026, mujib-ai-ibl-creative-math-2026, oecd-digital-education-outlook-2026, one-click-away-khanmigo-two-year-school-experiment-2026, oneill-presumed-effective-meta-analysis-2026, oppenheimer-llms-collaborative-learning-partners-2026, pedagogy-ai-mistakes, rachatasumrit-example-problem-ratio-2026, robot-assisted-language-learning-meta-analysis-2026, rodrigues-aied-unplugged-numeracy-2026, scaffolding-srl-feedback-genai-human-peers, smith-online-pretests-generative-ai-physics-2026, stanford-evidence-base-ai-k12-2026, stromberg-generative-ai-learning-penalty-secondary-2026, studentbench-ai-human-tutoring-gre-2026, virtual-tutoring-computer-assisted-learning-takeup-2026, weidlich-chatgpt-effect-search-cause-2025, young-people-learning-generative-ai-rapid-review-2026, zhao-genai-higher-order-thinking-meta-2026, ma-ai-cal-rct-rural-china-2026, chatgpt-writing-feedback-english-majors-2027, ticha-llm-use-during-exam-preparation-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習成效** —— 學生因教育介入（包括 AI 輔助教學）而在知識、技能或能力上可測量的提升。在[[ai-education|教育中的 AI]] 研究中，學習成效是評估 AI 工具是否真的改善學習的主要結果指標——而不只是[[student-engagement|學生投入]]或滿意度。

## 值得思考的問題

- 你是否曾有過這種經驗：覺得自己從某個活動中學到很多，卻在一場測量另一件事的考試上失利？AI 輔助下的即時表現與持久的學習是兩回事：在你的自身經驗裡，這兩者可能如何分歧？
- 一項核心發現是：生成式 AI 可能膨脹 AI 輔助作業的分數，同時壓低在監考、閉卷情境下的分數。如果你要評估某個 AI 工具是否真的幫助學生學習，你會信任哪一個結果，為什麼？
- 研究顯示，無引導地依賴 AI 可預測較差的學習成效，而結構化使用則可預測較好的成效——同一個工具，相反的結果。在真實的課堂裡，「結構化」與「無引導」的使用有何區別？
- 提示按鈕與學習減少相關：提示越多，學習越少。你是否曾在卡住的當下就想伸手去按提示或取得答案？這對「學習究竟需要多少掙扎」暗示了什麼？
- 一項大型統合分析彙整了許多研究，發現 AI 賦能的[[edtech-platform|教育科技]]讓學習有小幅提升，而生成式 AI 相較於較早的自適性工具並無優勢。這個審慎的彙整估計，應該如何改變你解讀某個單一 AI 產品效能之亮眼宣稱的方式？

## 引言

學習成效是任何教育科技的最終考驗。在研究裡，它以[[rct|隨機對照試驗]]的依變項、準實驗研究中的前後測比較，以及把 AI 工具使用與學業結果連結起來的相關分析等形式出現。

**術語。** 「成就」的*結果*義——學生學習成就、學業成就、學習成就、先前成就、成就落差——被視為學習成效的同義詞，這些說法指的是同一個被測量的結果。「感受」義（「成就感」）是一種動機經驗，而非被測量的結果；見[[motivation|動機]]與[[self-efficacy|自我效能]]。成就目標理論（「成就目標」、目標導向）同樣是動機構念，連結到[[motivation|動機]]。

研究中的關鍵發現：

- **[[adaptive-pretesting-retention|自適性前測]]**研究檢視[[generative-ai|生成式 AI 賦能]]的[[retrieval-spacing-interleaving|前測]]是否能產生超越即時測驗、持續存在的持久學習成效。
- **[[genai-meta-analysis-programming-learning|生成式 AI 在程式設計中的統合分析]]**發現，結構化使用 AI 帶來正向學習成效，但無引導的依賴則帶來負向效果——這是生產力與持久學習之間的關鍵區別。
- **[[lak2026-hint-button-unproductive-use|提示按鈕研究]]**顯示，濫用提示與學習成效之間存在負向關聯——提示越多，學習越少。
- **[[instructional-guidance-genai-learning|教學引導]]**研究證明，學習成效取決於 AI *如何*被使用，而不只是它*是否*可得。
- **[[burneo-can-edtech-close-learning-gaps-2026|世界銀行統合分析]]**彙整 14 項隨機對照試驗的 191 個效果量，估計自適性與 AI 賦能的教育科技平均讓學習提升約 0.125 sd——高於教育類隨機對照試驗的中位數——但同時發現生成式 AI 相較於較早的自適性工具並無優勢。
- **成效是內容與處理之間的交互作用，而非常數。** [[rachatasumrit-example-problem-ratio-2026|Rachatasumrit 等人（2025）]]顯示，最佳的範例—問題比例取決於知識內容。純粹的[[retrieval-spacing-interleaving|提取練習]]對逐字事實帶來較高成效，而整合範例的練習（交替進行[[worked-examples|解題範例]]與問題）則對可類化的技能帶來較高成效——這直接證明「練習越多」不一定越好，成效取決於把訓練安排與正在學習的知識成分相互匹配。

## AI 時代的測量難題

學習成效研究的一個核心主題是：**生成式 AI 可以膨脹表面的表現，卻不產生學習成效**——而結果指標的選擇，決定了這個落差是否會顯現。[[generative-ai-reduced-study-time-math|研究]]與[[stromberg-generative-ai-learning-penalty-secondary-2026|大規模實地資料*]]顯示出鮮明的分歧：使用 AI 提高了 AI 輔助作業的分數，卻*降低*了在監考、閉卷、無輔助情境下的分數。因此，[[genai-performance-vs-learning|表現與學習之別的研究]]與[[young-people-learning-generative-ai-rapid-review-2026|快速綜述]]區分即時的 AI 輔助表現與持久的學習，並把無輔助的總結性指標（見[[summative-assessment|總結性評量]]）視為真實學習成效的可靠訊號。

基線同樣可能被膨脹。在 39 道[[physics-education|物理]]前測題目中，自 2024 年秋季以來正確作答最多上升 36%——平均約 15%——而在工具答錯的題目上則出現下降，因此前後測比較可能記錄到教學從未產生的成效（[[smith-online-pretests-generative-ai-physics-2026|Smith 等人，2026]]）。用來固定起點的前測，需要與後測相同的無輔助條件。

## 效能研究顯示了什麼

綜觀各項[[rct|隨機對照試驗]]、[[meta-analysis-systematic-review|統合分析]]與實地研究，一幅關於**學習效能**的一致圖像逐漸浮現（哪些 AI 介入真正產生學習成效，以及幅度多大）：

- **統合分析呈現大致正向、但有條件的圖景。** [[genai-educational-outcomes-meta-analysis|一項涵蓋 53 項研究的綜合統合分析]]（Dong 2026）報告，在學業成就、[[critical-thinking|高層次思考]]與[[writing-education|寫作]]上優於傳統教學的增益——其中[[ai-feedback-quality|AI 回饋]]特別強——不過遊戲輔助的生成式 AI 並未帶來顯著的額外效益，且結果因國家與結果指標而異。[[genai-meta-analysis-programming-learning|生成式 AI 與程式設計的統合分析]]發現生產力大幅提升，但沒有顯著的學習成效（g ≈ 0），把任務效率與持久學習區分開來。[[robot-assisted-language-learning-meta-analysis-2026|一項語言學習統合分析]]發現，AI 增強的[[embodied-learning|具身]][[educational-robotics|機器人]]帶來正向但幅度不大的學習成效。就[[ai-literacy|AI 素養]]而言，[[liu-ai-literacy-interventions-meta-analysis-2026|一項涵蓋 59 項研究的三階層統合分析]]估計整體效果量很大（g = 0.837）。寬廣的預測區間，以及「以知識為焦點的介入優於針對技能、態度或[[ethics|倫理]]的介入」這項發現，提醒我們*被測量的結果*會形塑表面上的成效，這也呼應了更廣泛的論點：與 AI 相關的成效取決於你評量什麼、以及如何評量。
- **設計良好的 [[intelligent-tutoring|AI 家教]]能產生真實成效。** 一項為期兩年的叢集隨機對照試驗（[[one-click-away-khanmigo-two-year-school-experiment-2026|Khanmigo]]）發現，AI 家教每學期讓數學成就提升約 1.3 個全國百分等級（約每學年 0.06–0.08 SD，整年約 0.14 SD），這樣的效果類似於沒有 AI 的練習——這說明真正的限制條件是*投入*，而不是模型能力。[[making-ai-tutoring-productive-mastery-math-2026|NUMI]]顯示，AI 支持讓學生在犯錯後的下一回合作答更正確，且每題花費更多時間——這是一種能建立持久精熟的「有生產力的慢下來」。[[virtual-tutoring-computer-assisted-learning-takeup-2026|虛擬家教]]則發現，真正的限制條件是採用率與持續參與，而不是家教品質。
- **一套依課堂自身教學法打造的 AI 家教，勝過[[active-learning|主動學習]]，而不只是勝過講述。** 在哈佛大學普通物理課程的一項交叉設計[[rct|隨機對照試驗]]中，使用客製化 AI 家教學習的學生在後測的中位數為 4.5，而該課程的課堂主動學習教學為 3.5（基線中位數 2.75）。線性迴歸的效果量為 0.63，學生在任務上的時間中位數為 49 分鐘，課堂上則為 60 分鐘（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 等人，2025]]）。由於對照組是以研究為基礎的主動學習而非講述，這項試驗等於是用一個高標準的比較對象來檢驗這套家教——作者歸功於其設計的關鍵，在於以與該課程相同的研究本位實務來打造家教，再加上隨需的個人化回饋與自訂步調。
- **AI 可以比得上人類的協助。** [[chatgpt-hints-human-tutor-learning-gains-2024|ChatGPT 生成的協助]]在[[math-education|數學]]技能上產生的學習成效，等同於人類家教撰寫的協助——這證明在適切使用時，生成式 AI 可以與人類的[[scaffolding|鷹架]]一樣有效。
- **成效取決於由誰來用它教學。** 經驗較少的家教在獲得 AI 支持後，讓學生通過率提高 9 個百分點，而經驗較豐富的家教獲益較小——這是一種對最沒經驗者助益最大的增能模式（[[oecd-digital-education-outlook-2026|OECD，2026]]）。
- **毫無防護的 AI 可能傷害學習。** 該項護欄隨機對照試驗（[[generative-ai-guardrails-harm-learning|PNAS 2025]]）發現，無防護的 ChatGPT 式家教讓有輔助的練習提升 +48%，卻*降低*了無輔助考試分數 −17%，而設有護欄（只給提示、不給答案）的家教則消除了這項傷害。這是最鮮明的示範，說明**學習效能取決於設計**：同一類工具，可能帶來強勁的學習成效，也可能造成淨傷害，端看它如何被配置。
- **但無防護的取用也可能有持久助益。** 一項使用現成 ChatGPT 帳號的隨機對照試驗發現，學生在可使用期間的無輔助測驗成績高出 0.27 SD，且這項成效在一週後仍然維持——是 747 項教育類隨機對照試驗中位數 0.10 SD 的兩倍以上（[[contractor-learning-impact-generative-ai-2026|Contractor & Reyes，2026]]）。
- **知覺效能與實際效能會分歧。** [[ai-literacy-assessment-misalignment|自陳表現與測得表現並不一致]]，而[[absent-cognitive-baseline-2026|缺席的認知基線]]顯示 AI 原生的學生會高估自己的學習——因此，沒有客觀結果指標時，基於自陳的效能宣稱並不可靠。[[self-report-measures|自陳測量]]蒐集了回報結果與測量結果彼此脫節的案例。

- **成效可能來自重新分配教師時間，而不是來自[[automated-assessment|AI 評分]]。** 在一項涵蓋 178 所巴西學校（約 19,000 名高三生）的隨機實驗中，AI 與人類的[[automated-essay-scoring|作文評分]]產生相同的考試成效，但 AI 組的課堂多了約 35% 關於寫作的一對一師生對話，而最低四分位組在兩種條件下都沒有改善（[[ai-changing-teaching-workflows|Ler，2026]]）。
- **在教師中介的 AI 中，改變成效的是備課，而不是工具本身。** 在 19 個巴西公立學校的數學素養班級中，由受過訓練的教師任教的學生優於對照組，但在這項訓練之上再加裝 AIED-U 系統並未帶來進一步的學習成效，而教師工作量與成效呈負向關聯（[[rodrigues-aied-unplugged-numeracy-2026|Rodrigues 等人（2026）]]）。
- **回報的支持，可能與測得的成績分歧。** 在越南一所[[higher-ed|大學]]的兩個完整[[language-learning|英語主修]]班級中，[[chatgpt-writing-feedback-english-majors-2027|Dinh（2027）]]發現，使用 ChatGPT 提供寫作回饋的班級與傳統授課的班級，在期末沒有可測量的差異；而[[reflection|反思]]日誌與訪談描述了在文法、組織、修改與選擇性評估建議上的幫助，同時也提到泛泛的產出與習慣性依賴。這項研究每個條件只有一個班級，並使用接續課程的成績，因此這項關聯是探索性的——但學生所回報的與成績所顯示的之間的落差，正是測量問題的縮影。

**重點摘要：** 證據的整體重量支持 AI 帶來**幅度不大、有條件、且取決於設計的學習成效**——當 AI 被設計成教練而非答案提供者、設有護欄，並搭配無輔助的結果指標時，成效是真實的；當它取代學習者自身的努力時，成效則不存在或為負。這就是為什麼學習成效作為一種結果，必須以有效、且能抵抗 AI 干擾的工具來測量，也是為什麼[[ai-ed-evaluation|AI 教育評鑑]]會把效能宣稱與[[research-methods-aied|方法論]]的嚴格檢視配在一起。

- **AI 家教在標準化測驗成效上可以比得上專業人類家教。** 在一項 2,383 名參與者的評估中，彙整後的 AI 家教在 GRE 學習成效上與專業人類家教在統計上等效（p = .015），兩者都高於無家教對照組；作者提出以「每提升一個百分點的成本」作為比較家教的單位（[[studentbench-ai-human-tutoring-gre-2026|Northcutt 等人，2026]]）。

## AI 對學習與成就之影響的領域全貌

來自統合分析、隨機對照試驗、準實驗與實地研究的整體證據，支持一幅細緻、有時相互矛盾的圖像。研究發現可歸為正向、負向與條件性效果三類。

**正向效果（AI 能產生真實的學習成效）：**
- **統合分析證據大致正向，但有條件。** [[genai-educational-outcomes-meta-analysis|一項涵蓋 53 項研究的統合分析]]（Dong 2026）發現，生成式 AI 在學業成就、高層次思考與寫作上普遍優於傳統做法，其中 AI [[feedback|回饋]]特別有效。一項涵蓋 29 項實驗的統合分析（[[zhao-genai-higher-order-thinking-meta-2026|Zhao 等人，2025]]）發現對高層次思考有中度正向效果，以[[problem-solving|問題解決]]最強，但對[[creativity|創造力]]的效果有限。
- **針對家教情境設計的 AI 穩定優於通用型 AI。** [[stanford-evidence-base-ai-k12-2026|史丹佛 SCALE 回顧]]與傘狀回顧（[[genai-higher-education-systematic-review-2026|Rathnayake，2026]]）得出相同結論：具教學設計、提供提示與逐步鷹架的代理能產生真實成效，而開放的[[conversational-ai|聊天機器人]]往往做不到。
- **設計良好的 AI 家教能產生真實、可測量的成效。** 為期兩年的 Khanmigo 隨機對照試驗（[[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos 等人，2026]]）每學期讓數學成就提升約 1.3 個全國百分等級；[[making-ai-tutoring-productive-mastery-math-2026|NUMI]]改善了犯錯後下一回合的正確率；[[virtual-tutoring-computer-assisted-learning-takeup-2026|虛擬家教]]則顯示採用率才是真正的限制條件。
- **AI 可以比得上人類的協助。** [[chatgpt-hints-human-tutor-learning-gains-2024|ChatGPT 生成的協助]]在數學技能上產生的學習成效，等同於人類家教撰寫的協助。
- **以回饋為焦點的 AI 有效。** [[genai-educational-outcomes-meta-analysis|AI 回饋]]是最有效的生成式 AI 應用之一；[[ai-feedback-critical-thinking-writing-2026|寫作領域的 AI 回饋]]在搭配教學指示時能改善批判性思考。在一項實地實驗中，[[gpt4-feedback-student-activation-2026|Geschwind 等人（2026）]]發現，在開放式任務上獲得個別 GPT-4 回饋的學生，展現出最大的內容學習成效（約 0.11，p < 0.10；在實際先收到回饋的學生中升至 0.16）——這項效果來自可靠而一致地提供 AI 回饋，而非 AI 本身較優越，因為當高品質的[[peer-assessment|同儕回饋]]真正被送出時，同儕的結果與 AI 相當。寫作中的 LLM 評論夥伴把這件事延伸到迭代式、協作式的回饋。[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]發現，一學期下來在論證寫作、[[prompt-engineering|提示工程]]與回應 AI 回饋的品質上都有顯著進步（全部 p < .001，每個面向約達一個標準差），且即使是沒有 LLM 協助寫成的文章也出現進步——這是持久技能而非單純工具依賴的證據，不過缺乏對照條件限制了因果歸因。
- **結構化的鷹架能帶來成效。** [[scaffolding-srl-feedback-genai-human-peers|鷹架式自我調節回饋]]與[[learner-ai-interaction-patterns-oop|互動設計]]顯示，當 AI 被設計成教練時，能帶來小幅但顯著的成效。
- **在協作與問題導向情境中，AI 只要有結構就能幫上忙。** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|AI 增強的 PBL]]、[[ai-assisted-collaborative-learning-model-dbr|AI 輔助的協作學習]]與[[ccct-cooperative-learning-technique|AI 設計的合作學習技法]]都報告了有意義的成效。

**負向效果（AI 可能降低學習或無法改善學習）：**
- **毫無防護的 AI 可能傷害學習。** PNAS 的護欄隨機對照試驗（[[generative-ai-guardrails-harm-learning|Bastani 等人（2025）]]）發現，無防護的 ChatGPT 式家教讓有輔助的練習提升 +48%，卻*降低*了無輔助考試分數 −17%；[[guardrails|護欄]]消除了這項傷害。
- **完成得更快不等於學得更多。** [[generative-ai-reduced-study-time-math|生成式 AI 縮短了]]學生花在數學問題及其所建立知識上的研讀時間；[[genai-performance-vs-learning|表現與學習之別的研究]]顯示，AI 膨脹了 AI 輔助下的表現，同時壓低了監考、閉卷、無輔助情境下的分數。
- **把作業外包會傷害學習。** [[stromberg-generative-ai-learning-penalty-secondary-2026|實地資料*]]顯示，當學生把作業外包時，生成式 AI 會帶來學習懲罰。
- **[[llm|LLM]] 依賴與較低成績相關。** [[jost-llm-programming-education-learning-outcomes|Jošt 等人]]發現「以 LLM 生成程式碼」（rho = −0.305）與「以 LLM 除錯」（rho = −0.360）兩者都與期末成績呈顯著負相關。
- **AI 可能傷害某些人的[[teacher-role|教學]]與成就。** [[genai-can-harm-teaching-rct-2026|一項以教師為對象的生成式 AI 隨機對照試驗]]發現，成績低於中位數的教師，其學生成績退步（−0.129 SD）。
- **濫用提示與較少的學習相關。** [[lak2026-hint-button-unproductive-use|提示按鈕研究]]顯示，提示越多、且以無生產力的方式使用，與學習越少相關。
- **統合分析中的程式設計成效是虛幻的。** [[genai-meta-analysis-programming-learning|生成式 AI 與程式設計的統合分析]]發現生產力大幅提升，但沒有顯著的學習成效（g ≈ 0），把任務效率與持久學習區分開來。

- **一項大型[[adaptive-learning|自適性]] CAL 試驗中的精確零效果。** 在中國 105 所鄉村小學的 8,647 名學生中，一套 AI 驅動的自適性方案相對於配對的非自適性版本得分為 -0.037 SD，其信賴區間排除了高於約 +0.01 SD 的任何效果。相對於完全沒有 CAL，估計值為 -0.036 SD，且沒有任何基線成就三分位組顯示正向效果；不過一般 CAL 對中間三分位組的學生確實帶來小幅成效（[[ma-ai-cal-rct-rural-china-2026|Ma 等人，2026]]）。

**條件性與混合效果（情境決定方向）：**
- **設計具有決定性。** 同一類工具可能帶來強勁成效，也可能造成淨傷害，端看如何配置（[[generative-ai-guardrails-harm-learning|Bastani 等人（2025）]]、[[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]]）。
- **AI 如何被使用，比是否被使用更重要。** [[jost-llm-programming-education-learning-outcomes|用於取得解釋是無害的；用於生成程式碼則有害]]；[[genai-over-reliance-learning-2026|過度依賴]]會侵蝕成效。
- **持續時間與自我[[regulation|調節]]會調節效果。** [[zhao-genai-higher-order-thinking-meta-2026|效果在 8–16 週時最強]]，且對[[self-regulated-learning|自我調節學習]]程度較高的[[learners|學習者]]更強。
- **[[computational-thinking|運算思維]]程度會調節 AI 輔助的成效。** 在一門為期四週的八年級 AI 程式助理課程中，高運算思維學生在後測上優於低運算思維同儕（72.54 對 61.73，p = .031），儘管先前的程式知識相當；高運算思維學生用助理來理解程式碼，低運算思維學生則用來取得答案（[[computational-thinking-aica-2026|Zhao 等人（2026）]]）。
- **AI-IBL 支持創造力，但未必支持問題解決。** [[mujib-ai-ibl-creative-math-2026|Mujib 等人]]改善了創造性表現與態度，但未改善批判性問題解決。
- **[[student-experience|學生經驗]]與測得的成效會分歧。** [[absent-cognitive-baseline-2026|AI 原生學生會高估自己的學習]]，而[[ai-literacy-assessment-misalignment|自陳與表現並不一致]]——對成效的知覺並不是成效的可靠證據。

## 統合分析的學習成效估計被膨脹——請謹慎解讀

主導效能證據的學習成效數字——尤其是統合分析彙整出的效果量——必須帶著強烈的保留來讀：一波後設研究顯示，這個領域正向的綜合估計被出版偏誤、構念不一致與方法上的捷徑所膨脹。

- [[bartos-ai-learning-meta-meta-analysis-2026|一項涵蓋 67 項統合分析、1,840 個效果量的研究層級後設統合分析]]發現，經出版偏誤校正後的平均 AI 效果約為所報告幅度的**三分之一**（SMD ≈ 0.196，對比中位數 0.67），其預測區間橫跨大幅傷害到大幅助益，且沒有任何調節變項能產生一致的成效。給定如此高的異質性，即使單一極端研究也幾乎不提供任何資訊——這意味著*同類型的研究再多也無法解決這個問題*；只有高品質、預先註冊、以複製為導向的試驗才行。
- **一項針對綜合層本身的二階統合分析。** [[ai-education-effects-second-order-meta-analysis-2026|Emslander 等人（2026）]]把慣常的分析單位反轉過來：把 45 項統合分析當作其資料，並校正研究重疊（818 項獨特原始研究，依獨特性加權而非逕予丟棄），彙整 129 個統合分析效果量得到 g = .57 [.50, .65]，結果叢集從 STEM 表現的 .35 到一般學業結果的 .68。有兩項結果與上述數字有關。AI 類型並未調節效果（p = .63）——[[intelligent-tutoring|智慧型家教系統]]、[[conversational-ai|聊天機器人]]與 ChatGPT 在這個層次上統計上無法區分，因此這個領域彙整出的成效並非由生成式 AI 本身所驅動——而唯一明確的調節變項是教育階段（高等教育 .61 對較年輕樣本 .30），這有一部分是研究設計的產物，因為彙整的研究中有 74% 檢驗的是高等教育學生，而[[k-12|K-12]] 證據相對薄弱。其品質評鑑是文獻中最尖銳的：這 45 項統合分析在改編自 AMSTAR 的量表上平均得 9.3 分（滿分 17），沒有任何一項預先註冊，且只有 45 項中的 23 項具有 80% 的檢定力來偵測它們自己所報告的效果。它的兩項出版偏誤檢定也彼此矛盾——對稱的漏斗圖（Kendall's τ = −.01，p = .868）對上顯示膨脹的 PET-PEESE（B = 0.9，p = .009）——因此這項 SOMA 自身的中度效果，頭上仍籠罩著一團未解的偏誤陰霾。
- [[oneill-presumed-effective-meta-analysis-2026|一項對 14 項高影響力 AIED 統合分析的鑑識性稽核]]發現，沒有任何一項為其彙整的學習成效宣稱提供了有效基礎。沒有一項具有一致的結果構念，全都存在未解決的極端異質性（在報告該指標的 13 項統合分析中，I² 從 77.2% 到 94.4%，而這 13 項中有 12 項超過 80%），十二項把相依效果量當作獨立處理，且沒有一項有效評估出版偏誤。隨機抽檢的原始研究中，多數與統合分析的宣稱並不相符。這些錯誤還進入了政策：被稽核的統合分析中有兩項把研究樣本數當成班級人數，並依據一項計算錯誤的原始研究，結論出 21 到 40 名學生是理想的介入規模，還建議生成式 AI 介入應依此人數來設計。
- **一項 2026 年的 [[stem-education|STEM]] 綜合分析修正了上述被稽核缺陷中的兩項——卻仍示範了第三項。** [[ai-supported-instruction-stem-meta-analysis-2026|Doğan 與同仁（2026）]]彙整 35 項實驗與準實驗 STEM 研究，每項研究只取一個效果量，以避免相依效果量的問題。他們也執行了一整套出版偏誤檢驗（漏斗圖、Begg 與 Egger 檢定、修剪填補法、Rosenthal 的失效安全 N = 2404），而非直接宣稱對稱——這正是上述稽核在它檢視的每一項統合分析中都發現的兩種捷徑。仍有兩點告誡。第一，作者未套用正式品質評鑑，而把納入標準當成品質門檻，因此設計差異極大的研究未依品質加權就進入彙整。第二，標題所稱的異質性完全取決於你讀的是哪個模型：同樣的 35 項研究，在固定效果模型下報告為 I² = 82.98%，在隨機效果模型下則為 I² = 15.75%，因此讀者若在不知模型標籤的情況下遇到這些數字，可能得出證據同質的結論，而事實並非如此。其彙整估計（g = 0.670，95% CI [0.491, 0.848]）因此正是上一節所描述的那種數字：建構得比多數研究好，但仍是一個上限。
- [[weidlich-chatgpt-effect-search-cause-2025|一篇媒體與方法學評論]]顯示，許多「學習成效」並未被有效測量——結果往往是自陳技能，或在 AI 協助*期間*測量的表現，而非持久、無輔助的學習。
- **第一波 ChatGPT 綜合分析測量的是表現，不是學習。** [[epistemological-audit-genai-meta-analyses-2026|Fütterer 等人（2026）]]重建了五項彙整 ChatGPT 教育效果之統合分析的證據基礎：在 69 項可分類的原始研究中，79.7% 只測量表現，僅 11.6% 測量學習。他們複製出的彙整估計（g = 0.83，95% CI [0.68, 0.97]，I² = 94.06%）因此描述的是測驗表現，而其預測區間 [−0.75, 2.41] 跨越零。

**對上述成效數字的底線：** 把大型的彙整 AI 效果量視為上限，而非點估計。優先採用來自設計良好的[[rct|隨機對照試驗]]與實地研究、且具無輔助標準化結果指標的學習成效證據（前述的護欄隨機對照試驗、Khanmigo 與 NUMI 實驗，以及世界銀行教育科技統合分析），並把統合分析得到的成效視為暫時性且很可能被高估，直到綜合品質改善為止。這個問題甚至在更正之後依然存在：在某項被稽核的統合分析被撤稿之後發表的論文中，仍有 60% 把它當作 ChatGPT 大幅學習成效的權威支持來引用，且沒有一篇承認該撤稿，於是一個已被撤回的估計持續傳播。這就是為什麼[[limitations-in-aied-research|AIEd 研究的限制]]頁面如今詳細記錄了這場統合分析證據危機。

## 測量真正重要的事

學習成效與[[assessment-validity|評量效度]]相連——如果[[assessment|評量]]無法捕捉較深層的理解，學習成效的測量就會誤導人。它們也與[[cognitive-offloading|過度依賴]]及[[cognitive-offloading|認知卸載]]交會，因為表面上的表現改善可能掩蓋學習的流失；並且與[[rct|隨機對照試驗]]（偵測因果學習成效的黃金標準設計）以及[[meta-analysis-systematic-review|系統性回顧]]（彙整跨研究的效果量以建立領域效能證據）相關。

- **以錯誤為基礎的 AI [[pedagogy|教學法]]帶來顯著的前後測成效：** [[pedagogy-ai-mistakes|Hosseini（2026）]]的資料庫設計課程（n=13）在相同的前後測題目上顯示大幅且顯著的學習成效（平均 4.25→6.83/7，Cohen's *d*=1.49，*p*<.001），且成效與先前的 AI 或資料庫信心無關——這套 AI 整合的批評—精煉設計讓學生受益，不論其初始知覺如何。

最新的實驗為這個模式標出了界線，而不是推翻它。獲得 ChatGPT 的初學者通過的生成測試遠多於沒有它的初學者（410.7 對 80.7），但他們的理解並未改善，而中階學生則毫無收穫（[[chen-genai-programming-understanding-2026|Chen 等人，2026]]）。第二項實驗發現 Copilot 的 14.09 分優勢在一週後的無輔助重測中消失（[[gardella-copilot-fast-forgettable-2026|Gardella 等人，2026]]）。持續性是這批文獻中的例外，因此一項報告持續性的研究，是關於任務與支持設計的證據，而不是關於 AI 協助本身的證據。

## 對實務的意涵

**給教師**

- 把你給的分數與你做的宣稱分開。AI 輔助的課程作業可以公允地評量成品品質，卻對無輔助能力一無所知；如果你需要後者，就必須另行測量。
- 讓練習形式與知識類型相配。對事實使用提取練習，對可[[transfer-of-learning|遷移]]的程序使用解題範例交替，而不是兩者都用同一套預設。
- 把提示使用量當作診斷訊號，而不只是支持。提示使用上升而無輔助表現持平，正是「看起來有生產力的依賴」的典型特徵。

**給開發者**

- 把生產力與學習成果當成兩項不同的指標來報告，因為研究一再發現前者，卻找不到後者（[[cs-education|程式設計]]統合分析中 g ≈ 0）。把兩者混為一談的儀表板，會被讀成學習的證據。
- 不要假設你的系統能跨知識成分類化。範例—問題比例的結果意味著，最佳安排是內容的屬性，而不是平台的屬性。
- 讓教師看得見提示與鷹架的使用情況，因為使用量是少數在實證上與較差結果相關的行為訊號之一。

**給研究者**

- 預先註冊結果指標，並說明它是允許使用 AI 還是無輔助。單單這一項選擇，就可能讓發現的方向翻轉。
- 相對於具名的比較對象報告效果量，而不是相對於抽象的「傳統做法」。世界銀行的結果之所以可解讀，正是因為它說出了比較類別。
- 明確區分表現膨脹與學習位移，因為兩者意味著不同的補救方式——任務重新設計與重新教學。

## 常見誤解

**「分數上升了，所以這項介入產生了學習。」** 這是必須避免的定義性錯誤，而實地資料同時顯示了兩個方向：使用 AI 提高了 AI 輔助作業的分數，卻*降低*了在監考、閉卷、無輔助情境下的分數（[[generative-ai-reduced-study-time-math|Rismanchian 等人（2026）]]；[[stromberg-generative-ai-learning-penalty-secondary-2026|Strömberg 等人（2026）*]]）。指標的選擇決定了膨脹是否看得見，因此在一項允許使用 AI 的任務上取得的成效，是關於任務表現的宣稱，而不是關於[[genai-performance-vs-learning|學習]]的宣稱。

**「統合分析已經定論：效果很大。」** 彙整的方向與彙整的幅度是兩件不同的事實，而幅度很少經得起檢視。[[genai-meta-analysis-programming-learning|生成式 AI 在程式設計中的統合分析]]發現大幅的*生產力*成效，同時**沒有顯著的學習成效**（g ≈ 0）。[[burneo-can-edtech-close-learning-gaps-2026|世界銀行統合分析]]彙整 14 項隨機對照試驗的 191 個效果量，估計自適性與 AI 賦能的教育科技約為 0.125 sd——相對於教育類隨機對照試驗的中位數算是可觀，但**生成式 AI 相較於較早的自適性工具並無優勢**。把 GPT 時代的研究引用為一種類別上的躍進，誇大了彙整證據所顯示的內容。

**「練習越多、[[personalized-learning|個人化]]越多，總是越好。」** 成效的大小取決於正在訓練什麼，而不是供給了多少支持。[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit 等人（2025）]]報告，解題範例與問題的最佳組合會隨目標技能而移動：純粹的提取練習對逐字事實帶來較高成效，而交替範例與問題則對可類化的技能帶來較高成效。而[[lak2026-hint-button-unproductive-use|提示按鈕研究]]發現提示使用量與學習呈負向關聯。幫助某一種知識成分的同一種「支持」，可能浪費另一種。

**「延後後測的結果，自動就是持久學習的結果。」** 延後是必要條件，但不是充分條件。在這批文獻中，區辨持久學習的關鍵，是在延後情境下的*無輔助*測量，再加上證據顯示該效果不是由遷移時將不存在的鷹架所承載。
