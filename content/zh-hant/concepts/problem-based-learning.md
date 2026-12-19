---
title: 問題導向學習
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/problem-based-learning"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, collaborative-learning, scaffolding]
technology: [generative-ai]
discipline: [medical education, engineering education]
level: [higher ed]
confidence: high
connected_concepts: [project-based-learning, case-based-learning, active-learning, collaborative-learning, scaffolding, critical-thinking, metacognition, cognitive-offloading, authentic-assessment, generative-ai, ai-literacy, medical-education, engineering-education, higher-ed, productive-failure]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, educators-engagement-ai-pbl-review-2026, genai-simulate-patient-history-pbl-2026, learn-framework-responsible-genai-pbl-2026, ai-enhanced-pbl-chatgpt-scaffolding-2026, pbl-biomedical-engineering-genai-2026, ai-pbl-computational-thinking-2026, genai-counter-learner-groupthink-2025, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, genai-scenario-based-healthcare-education-2026, chen-osman-preservice-physics-tpack-ctd-pbl-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026]
connected_faqs: [ai-help-hurt-collaborative-learning]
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

> **問題導向學習（PBL）** —— 一種以學習者為中心的教學法，學生透過理解並解決一個貼近現實、通常結構不良的問題來習得知識與技能，並由促進者引導探究，而非直接講授。在 AI 時代，PBL 的結構特徵——問題驅動的探究、[[collaborative-learning|協作知識建構]]、以促進取代講授，以及[[reflection|後設認知反思]]——已成為[[generative-ai|生成式 AI]]整合得以具教育生產性、而非取代學習的同一組條件。

## 值得思考的問題

- 在問題導向學習中，*問題*是[[curriculum-design|課程]]的驅動力——而不是用來舉例說明在別處所教的內容。你是否能回想起某次經驗：你因為先解決了一個真實問題，才深入學會了某件事？
- PBL 的特徵（問題驅動的探究、協作、促進、反思）正是 AI 得以成為有生產力的夥伴、而非捷徑的條件。為什麼會這樣？
- AI 切斷了所繳交成品與產出該成品所付出努力之間的連結——也就是「成品即代理」的問題。改為評量歷程而不只是成品，為什麼有幫助？而歷程[[assessment|評量]]又為何困難？
- PBL 起源於醫學教育，部分原因是專業能力需要調適性判斷，而不是例行執行。這兩者差在哪裡，而 AI 又如何改變我們該訓練哪一種？
- 如果 AI 現在能讓「棘手問題」與複雜的真實世界案例對更多學生變得可及，那麼當挑戰變得更容易觸及時，可能失去了什麼？
- 在 PBL 情境中，AI 應該在哪裡劃出界線——是給出問題、給提示，還是給答案？又是什麼決定了當下哪一種才是正確的做法？

## 引言

PBL 起源於醫學教育（McMaster University，1960 年代），此後擴展到[[medical-education|健康專業]]、工程與[[k-12]]。學習者負責診斷自身的學習需求、辨識資源並建構解決方案，而促進者為這段歷程搭建鷹架。PBL 的獨特主張在於：*問題*是課程的驅動力——它不是為了說明在別處所教的內容，而是學習內容得以被學習的情境。

[[ngambi-ai-learning-ecosystems-domino-framework-2026|Ng'ambi 與 van der Merwe（2026）]]提出一組直接對照：十段以問題為基礎的聊天維持了對話，並達到更深入的解釋，而三十段結構化的程序性聊天則淪為「提問—回答—道謝」之後即告結束。

## AI 時代的 PBL

[[research-methods-aied|研究]]顯示，PBL 已成為思考如何有生產力地整合 AI 的焦點。

- **PBL 的結構條件使 AI 整合具生產性。** [[pbl-structural-conditions-ai-2026|Rowe（2026）]]主張，PBL 的核心特徵——問題驅動的探究、協作建構、促進、[[metacognition|後設認知]]反思——正是 AI 得以在[[educational-development|教學專業發展]]中作為夥伴、而非繞道捷徑的條件。這種契合是結構性的，而非事後追認：PBL 在 AI 出現之前就已圍繞這些條件設計，根源在於體認到專業能力需要調適性判斷，而非例行執行。
- **AI 提高了問題複雜度的上限。** 同一論證也主張，AI 擴大了 PBL 所能觸及的問題類別，使「棘手問題」與複雜的真實世界案例對過去無法觸及的學生成為可及。
- **成品即代理的問題。** AI 切斷了所繳交成品與產出它的[[student-engagement|學生投入]]之間的連結——這正是 PBL 擅長處理的問題，因為它評量的是*歷程*與所展現的理解，而不只是成品。這把 PBL 連接到[[authentic-assessment|真實性評量]]與[[process-oriented-assessment|歷程本位評量]]，也連接到[[cognitive-offloading|過度依賴]]的文獻。

把生成式 AI 支持的 PBL 與專題導向學習合併考量的三層次統合分析，刻意把成品與解題表現放在另一個獨立的模型中，正因為它衡量的是人機協作的產出，而不是內化的學習。該估計值是回顧者所報告的最大值（g = 1.958），卻只建立在六項研究之上，且其近似 95% 預測區間為 [−0.740, 4.656]、跨越零——這正是上述「成品即代理」告誡的[[quantitative-research|量化]]形態（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]）。
- **ChatGPT 作為[[scaffolding|適性鷹架]]。** [[ai-enhanced-pbl-chatgpt-scaffolding-2026|La Sunra 等人（2026）]]顯示，ChatGPT 在 AI 增強的 PBL 架構中被整合為適性鷹架，以改善 K-12（120 位八年級學生）的[[critical-thinking|批判性思考]]與[[personalized-learning|個人化學習]]。這種做法把 AI 視為 PBL 內部的支持，而不是答案機器。
- **能注入爭議的代理可反制團體迷思。** 一個生成式 AI 代理在跨專業 PBL 課程的三個設定時點發聲，引入具爭議性的觀點，學生表示反駁它讓他們有一種社會上可被接受的發言方式，而即使他們拒絕代理的回應，這種分歧仍激發了反思（[[genai-counter-learner-groupthink-2025|Wiss 等人（2025）]]）。
- **職前師資培育的準實驗證據。** [[chen-osman-preservice-physics-tpack-ctd-pbl-2026|Chen 與 Osman（2026）]]比較為期八週的 AI 支持 CTD-PBL 模組與傳統教學，對象是 130 位三年級職前[[physics-education|物理]]教師（每組 65 位），DeepSeek 透過任務特定的提示範本作為有界的鷹架——生成課堂構想、組織資源、比較解釋、提供同儕[[feedback|回饋]]提示與規劃修訂。每一項 AI 產出都必須通過內容正確性、教學適切性、可行性與[[ethics|倫理]]的查核，才能進入教學成品。修習該模組的組別在後測的[[tpack|TPACK]]較高（M = 4.04 vs. 3.40，d = 1.02），知覺的[[problem-solving|協作問題解決]]也較高（M = 3.62 vs. 3.05，d = 0.88），而最大的交互作用效果落在共享知識建構與社會調節上——正是上述結構論證預期 AI 應予強化而非繞過的協作歷程面向。作者明確指出，AI 並未被隔離為獨變項：差異化的改變附著於整個條件，即問題導向任務、結構化協作、[[teacher-role|教師]]鷹架、[[peer-assessment|同儕回饋]]與反思性修訂的組合，而兩項結果都是[[self-report-measures|自陳]]的知覺，而非觀察到的實務。
- **負責任使用架構。** [[learn-framework-responsible-genai-pbl-2026|Uden & Hwang（2026）]]提出受神經科學啟發的 **LEARN** 架構（[[lifelong-learning|終身學習]]、投入、主動處理、反思、神經科學本位設計），為 PBL 內的生成式 AI 使用提供倫理基礎，以反制[[cognitive-offloading|認知卸載]]與誠信的侵蝕。
- **領域實作。** 針對[[engineering-education|生醫工程]]的 PBL 架構運用生成式 AI 於摘要與程式撰寫支援，並附上可重製的套件（[[pbl-biomedical-engineering-genai-2026|Nnamdi 等人 2026]]）；AI 支持的 PBL 增強[[computational-thinking|運算思維]]，其應用場景為[[educational-robotics|教育機器人]]（[[ai-pbl-computational-thinking-2026|AI 支持的 PBL 與運算思維]]）；生成式 AI 驅動的虛擬病人支持病史詢問教學（[[genai-simulate-patient-history-pbl-2026|Mool 等人 2026]]）。
- **證據綜整。** [[educators-engagement-ai-pbl-review-2026|Amdan 等人（2026）]][[meta-analysis-systematic-review|系統性回顧]] 50 項研究（2015–2024），探討教育者在 PBL 中與 AI 的互動，並以[[human-ai-collaboration|人機互動]]架構為框架。
- **情境式 PBL 中的生成式 AI。** [[genai-scenario-based-healthcare-education-2026|Neto 與同僚（2026）]]在他們關於醫療照護教育中生成式 AI 的系統性回顧裡，把問題導向學習納入情境式取向之一，發現[[prompt-engineering|提示設計]]發揮了教學規格的功能，而混合式人機協作優於全自動化取向。該回顧強調，需要讓生成內容與教學架構更緊密對齊，並在 PBL 情境中採用更可重製的提示實務。

- **分階段撤除把最後的選擇變成判斷任務。** 在 [[abril-jimenez-human-centred-engineering-genai-2026|Abril-Jimenez 等人（2026）]]的研究中，105 位二年級工程學生使用生成式 AI 探索問題並建構原型，之後在刻意限制工具、且事先設定標準的情況下選定解決方案。作者把批判性評估歸功於那項限制，而不是工具。

- **AI 能承擔家教的知識傳遞，卻無法承擔團體學習的社會調節。** 在一項為期四週的藥理學準實驗中，[[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty 與 Rao（2026）]]發現 AI 中介的 PBL 在學業增益上與促進者帶領的 PBL 相當（組間 p = 0.474），但促進者帶領的組別在團體動力（26.51 對 24.74，p = 0.035）與批判性思考（14.75 對 13.09，p < 0.001）上仍保有優勢。

考試分數的證據如今與那些設計論證並列，而其設計無法隔離 AI 的作用。在一項針對 121 位四年級急診醫學生的自身對照研究中，兩個教學階段的期末考分數分別為：ChatGPT 輔助 PBL 的 68.97，對照其之前的 60.23，平均差為 8.74（95% CI 7.16–10.31），及格率則從 55.4% 升至 78.5%（[[cheng-chatgpt-problem-based-learning-emergency-medicine-2026|Cheng 等人，2026]]）。作者明確指出，PBL 與 ChatGPT 是在不同主題上、以固定順序一同引入的，因此增益附著於整個條件，而非模型本身。

## PBL 與相關教學法

PBL 與[[project-based-learning|專題導向學習]]密切相關——兩者都以學習者為中心、由問題或情境驅動——但 PBL 以結構不良的*問題*為核心，其解決需要探究與知識建構，而專題導向學習則以產出有形的*成品*或專案為核心。PBL 也與案例式學習及[[inquiry-based-learning|探究式學習]]相近，兩者共享問題驅動、由促進者引導的結構。支持有生產力 AI 整合的結構論證，適用於任何具備這些特徵的教學法，而不僅限於 PBL。

[[case-based-learning|案例式學習]]是更接近的鄰居：它從預備好的案例與明確的教學目標出發，而 PBL 讓問題更開放、探究更由學生主導。

## PBL 對 AI 整合為何重要

因為 PBL 凸顯歷程、協作與所展現的理解，而非成品產出，它自然是[[ai-literacy|負責任 AI 使用]]的天然場域：學生*與* AI 作為夥伴一起學習，而不是*從* AI 那裡取得替代品。促進者的角色與問題的設計，成為決定 AI 是支持學習或取代學習的槓桿——這與全領域反覆出現的[[human-in-the-loop-ai|人類監督]]與評量設計關切相同。

### 生產性失敗與 PBL

[[productive-failure|生產性失敗（PF）]]與 PBL 共享[[constructivist|建構主義]]核心——[[learners|學習者]]在教學之前先接觸問題——但結構不同：PF 刻意保留教學與鷹架，直到學習者費力生成解決方案*之後*才提供，而 PBL 則在整個過程中嵌入促進。AI 時代的 PF 文獻直接說明 AI 在問題導向情境中應如何行事：[[kim-ai-productive-failure-adult-2026|Kim 等人（2026）]]顯示，AI 應在 PF 各階段以非指令式支持保留[[desirable-difficulties|生產性掙扎]]；[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等人（2025）]]證明[[llm|LLM]] [[intelligent-tutoring|家教]]可被引導為保留答案並引出多次解題嘗試；而 [[rhaimi-productivemath-2025|ProductiveMath]] 運用 AI 協助設計高品質的 PF／PBL 式問題。這項設計問題——AI 何時該給出問題、提示或答案——為兩種[[pedagogy|教學法]]所共享。

## 對實務的意涵

教師可以在學生打開 AI 之前先設定評量標準，並在最後的選擇階段撤除工具，使在候選解法之間做選擇成為被評量的任務，而不是生成其中一個解法。

當 AI 承擔內容傳遞時，教師可以指派一位促進者明確負責團體動力與批判性思考，因為在藥理學試驗中，與 AI 中介條件不相符的正是這些結果。

教學設計者可以用任務特定的範本與一個驗證步驟來界定助理的範圍，使生成的課堂構想、資源或解釋在進入成品之前，必須通過正確性、教學適切性與可行性檢查。

評量設計者可以評分探究紀錄、提示、修訂與逐次嘗試，而不只是提交的成品，因為打磨好的成品不再顯示產出它的努力。

課程設計者可以把共享知識建構與社會調節任務寫進小組序列，因為職前物理研究發現其最大的效果落在那些歷程向度上。

師資發展人員可以訓練促進者判斷助理何時該提供問題、提示或答案，借重生產性失敗的發現——非指令式支持保住了生產性掙扎。


## 常見誤解

- **「PBL 的結果應與專題導向學習的結果合併計算。」** 該三層次統合分析刻意把**成品與解題表現放在另一個獨立模型**，正因為它衡量的是**人機協作**，而非學習者自身的推理。合併兩者，等於把共同產出的成品歸功於學生。
- **「協作增益是使用 AI 的副作用。」** 一項研究發現知覺的協作問題解決較高（**M = 3.62 vs. 3.05，d = 0.88**）、共享問題解決亦較高（**3.40, d = 1.02**），且**最大的交互作用效果落在共享知識建構與社會調節**——正是設計所預期的協作歷程面向。機制在於結構化的協作，而不是工具。
- **「結合 AI 的 PBL 主要節省促進者的時間。」** 可測量的增益在於歷程品質，而那些面向只有在團體結構被刻意設計時才存在。若 PBL 的實施只是加上 AI，而未結構化共享知識建構，就不應期待相同的效果。
