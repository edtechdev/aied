---
title: 協作學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/collaborative-learning"
source_updated: "2026-12-19T10:05:25-05:00"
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
connected_resources: [nowcomment]
type: concept
foundations: [ai-education]
pedagogy: [collaborative-learning, scaffolding]
ethics: [equity-in-ai-education]
connected_faqs: [ai-help-hurt-collaborative-learning, asynchronous-online-courses-ai, group-work-ai]
audience: [learners]
level: [k 12, higher ed]
confidence: high
connected_concepts: [pedagogical-patterns, pedagogical-partnerships, group-work, problem-based-learning, online-teaching-and-learning, active-learning, icap-framework, scaffolding, teacher-role, human-in-the-loop-ai, equity-in-ai-education, ai-literacy, k-12, higher-ed, inclusive-learning, neurodiversity, distributed-cognition, self-regulated-learning, project-based-learning, human-ai-collaboration, trust-calibration, pedagogical-agent, student-modeling, student-engagement, pedagogy]
connected_articles: [nixon-social-cost-ai-teammate-2026, lin-ai-peer-collaborative-math-learning-2026, genai-support-threaten-learning-k20-expert-consensus-2026, chen-pbl-pjbl-genai-meta-analysis-2026, jin-emergent-learner-agency-implicit-hai-2026, adaptive-ai-scaffold-collaborative-problem-solving-2026, genai-counter-learner-groupthink-2025, polished-artifacts-fragile-engagement-2026, epistemic-emotions-collaborative-problem-solving, hingle-collaborative-ai-literacy-2025, neurodivergent-computing-students, teacher-student-agency-orchestration, niari-ai-pedagogical-mediator-collaborative-learning, hao-human-ai-collaborative-problem-solving-cognition, golrang-propact-pair-programming-2026, spritz-ai-disciplinary-mediation-student-teams-2026, academic-league-of-ai-2026, icap-cognitive-engagement-llm-agents, llm-facilitation-timing-online-discussions, ba-ai-agents-cscl-review-2026, wei-perkins-genai-student-collaboration-scoping-2026, astra-multi-agent-tutoring-benchmark-2026, xu-genai-collaborative-space-2026, breideband-community-builder-cobi-2026, oppenheimer-llms-collaborative-learning-partners-2026, hao-peer-exposure-bridging-social-capital-ai-summaries-2026, chen-zou-genai-group-assessment-agency-2026, ethics-training-agents-group-ethics-discussion-2026, chen-bertopic-ai-online-learning-research-topics-2026, wang-genai-metacognitive-prompting-preconceptions-2026, bjet-many-hands-make-light-work-2026, alam-process-oriented-collaborative-essays-2026, xu-llm-role-configurations-preservice-teachers-2026, roberts-triggers-regulation-agent-supported-collaborative-learning-2026, liu-psychological-needs-knowledge-practices-vocational-2026, zhang-collaborative-knowledge-construction-genai-2026, niu-multi-agent-questioning-patterns-2026, zhang-uptake-ai-trigger-feedback-collaborative-learning-2026, yan-tacit-regulation-ai-peer-personas-2027, chen-medium-composes-collaborative-learning-2026, juan-genai-social-interactivity-shared-agency-2026, peng-collaborative-learning-analytics-dashboards-2026, hopfl-phase-based-ai-constraint-collaborative-teaching-2026, wu-intelligent-chatbot-supported-collaborative-learning-2026, lehtinen-collaborative-learning-fostering-thinking-teacher-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **協作學習** —— 學生共同解決問題、完成任務或建構知識，並由 AI 工具支持或中介的教學取徑。在[[ai-education|教育中的 AI]]中，協作學習[[research-methods-aied|研究]]涵蓋 AI 作為協作夥伴、AI 作為人類協作的中介者，以及協作式 AI 教學系統的設計。

## 值得思考的問題

- 回想一次你在小組中深入學到某件事的經驗。是什麼讓它奏效？現在想像一個 AI [[conversational-ai|聊天機器人]]加入那個小組——它會如何強化你當初的體驗，又可能如何悄悄削弱它？
- 研究發現一種取捨：把推理委派給 AI 能帶來最佳的任務表現，但自我調節投入最低；而最能建立自我[[self-regulated-learning|調節]]的模式，任務表現反而較差。如果非得選擇，你會保住哪一個——成果，還是那段掙扎？
- ICAP 架構把「互動式」協作列為最深層次的投入。一個代替小組回答問題的 AI，是否可能把協作從互動式降級為只是被動式——即使學生覺得更滿意？
- 有研究發現，AI 中介者只有在保持中立時才被信任；一旦 AI 轉為提供建議或提出挑戰，這份信任就會侵蝕。一個小組的 AI 中介者究竟該多中立？
- 當[[learners|學習者]]用 AI 產出精緻成品時，可能略過建立理解所需的知識論努力。你會如何設計一個 AI 夥伴，讓它浮現分歧與衝突，而不是把一切撫平？
- 神經多樣性學生表示需要結構化的作業、小而穩定的小組，以及明確的角色。如果 AI 協作工具是為「平均」學習者打造的，它們可能漏掉誰——你又會如何做出不同的設計？

## 引言

協作學習立基於[[sociocultural-learning|社會文化學習理論]]，該理論把知識建構視為本質上社會性的歷程。AI 帶來新的動態：AI 可以扮演同儕、促進者，或協作歷程中的參與者。研究探討 AI 中介的協作如何影響[[learning-gains|學習成效]]、知識論投入與[[equity-in-ai-education|公平]]，以及協作結構該如何設計才能容納多元學習者。

**協作作為構念，小組合作作為結構。** 協作學習是較廣的理論：知識透過共同活動與對話被共同建構。[[group-work|小組合作]]是最具體的正式落實形式——一個團隊產出共享成果，且往往共享成績。兩者密切相關但不完全相同：小組可以運作而沒有真正的協作（把任務切分成彼此獨立的部分，再只是把成果合併），而協作也可以發生在沒有正式小組的情況下（兩人一組、全班對話，或人與[[student-ai-interaction|AI 的互動]]）。AI 對這個落差的壓力最大——[[chen-zou-genai-group-assessment-agency-2026|Chen and Zou (2026)]]發現，有些小組的個人[[generative-ai|生成式 AI]] 實踐始終沒有變成集體能力，因為任務從未要求共同作業；同時也有小組因為共享成績，讓生成式 AI 的使用變成協調問題。[[group-work|小組合作]]深入檢視這些動態，而協作學習是更寬的框架。

**AI 作為協作夥伴**探討 AI 在小組學習中的角色。**[[polished-artifacts-fragile-engagement-2026|Cress 與 Kimmerle]]** 概念化學習者使用 AI 產出精緻知識成品時，知識論投入可能降低的風險，並主張把 AI 結構化為能保留認知衝突的論辯夥伴。為了在課堂規模上檢驗這一點，[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer, Cash & Connell Pensky (2025)]]讓修習入門社會科學課程的學生（n = 154）撰寫論證型文章，接受 ChatGPT、Gemini 或 Claude 等[[llm|LLM]] 的評論，然後採納或反駁這些評論。盲評編碼者在 92.7% 的回覆中發現反思、在 87.8% 的回覆中發現對 LLM 主張的主動反駁（評分者間 κs = 0.81–0.89），這是學習者表現得像[[critical-thinking|批判性]]消費者、保留而非放棄評論所帶來之認知衝突的證據。**[[epistemic-emotions-collaborative-problem-solving|Anindho et al. (2026)]]**檢視情緒如何形塑與 AI 一起進行的協作[[problem-solving|問題解決]]。**[[hingle-collaborative-ai-literacy-2025|Hingle et al., 2025]]**探討[[ai-literacy|AI 素養]]培育的協作取徑。

**媒介本身也能構成。** Chen（2026）主張生成式 AI 改變了協作學習的基底：媒介現在會詮釋與構想想法，而不只是承載學習者的貢獻，因此把 AI 當成同儕會錯失部分轉變。這可能動搖正向相依、主體間性、交互性、社會共享調節與集體認知責任；該論文提議把模型輸出呈現為可檢視、可註記的成品，而非對話中的一輪發言（[[chen-medium-composes-collaborative-learning-2026|Chen（2026）]]）。

**角色特定的代理不會自動產生角色特定的協作。** 在一門 411 位學生的線上課程中，向 AI 教師、助理與夥伴提出的 224 個問題聚類為三種策略：向教師提出快速的事實性問題、程序性問題分散於助理與夥伴之間、較深入的分析性問題則保留給教師（[[niu-multi-agent-questioning-patterns-2026|Niu and Zhang, 2026]]）。涉及 AI 的對話比人類同儕對話更常升級（35.2% 對 20.5%），但也承載更多無關內容（24.0% 對 8.2%），而人類對話更常停留在綜合層次（33.0% 對 23.4%）。研究把這種對比讀成勞動分工：代理加速轉換，而同儕對話維繫探究的線索。

促進者的背書，是學生是否接受一個反主流代理的最強觀察槓桿：在十二個跨專業團隊中，由院系促進者影響其 AI 整合方式的小組，更把 AI 評為團隊的一部分（M = 3.08 對 2.64），也認為其[[feedback|回饋]]更有幫助（M = 3.44 對 2.93）（[[genai-counter-learner-groupthink-2025|Wiss et al. (2025)]]）。

**AI 中介的同儕協作**檢視 AI 如何[[scaffolding|鷹架]]人與人之間的協作。**[[golrang-propact-pair-programming-2026|Golrang et al. (2026)]]**與**[[agent-voice-accents-k12-group-learning|Ravi et al. (2026)]]**探討 AI 代理特徵如何影響小組動態。**[[ai-agents-peer-learning-discourse|Eason Chen et al. (2026)]]**記錄[[agentic-ai|AI 代理]]彼此教學時，如何產生類似人類同儕學習的話語模式。全班規模的系統把這一點延伸到協作的*關係*面向：**[[breideband-community-builder-cobi-2026|CoBi]]**運用[[speech-and-voice-technologies|語音辨識]]與語言理解，偵測小組對話中的「提振」訊號（尊重、公平、對社群投入、推進思考），並回送非評價性、班級層級的[[visualization|視覺化]]，以支持社群建立與協作技能，同時刻意不提供學生或小組層級的回饋，以保護[[privacy|隱私]]與[[trust|信任]]。

**神經多樣性觀點對協作的啟示**揭示了關鍵的設計要求。**[[neurodivergent-computing-students|Zastudil et al.]]**發現神經多樣性學生需要結構化的作業、小而穩定且角色明確的小組，以及可預期的互動模式——這些都是 AI 協作工具必須容納的要求。這把協作學習連結到[[inclusive-learning|共融學習]]與[[neurodiversity|神經多樣性]]。

**教師與 AI 的協作**檢視教師與 AI 如何一起工作。**[[teacher-student-agency-orchestration|Bella et al. (2026)]]**與**[[teacher-ai-teaming-five-levels|Cukurova et al. (2025)]]**探討人機協同教學的框架，連結到[[teacher-role|教師角色]]與[[human-in-the-loop-ai|人在迴路中]]。

**AI 作為[[pedagogy|教學]]中介者**重新概念化 AI 在協作中的角色，超越工具或同儕的定位。援引社會文化理論與[[distributed-cognition|分散式認知]]，**[[niari-ai-pedagogical-mediator-collaborative-learning|Niari]]** 把 AI 定位為互動編排、知識論意義建構與調節歷程的主動參與者，在人類與非人類行動者之間重新分配能動性、權威與責任，而不取代學習者或教師的能動性。這把協作學習立基於一種社會中介、共同調節的 AI 觀點，而非個人主義的觀點。

**協作模式與效率—調節的取捨。** 針對大學生與 AI 協作進行複雜問題解決的實證研究，辨識出三種不同模式——*委派推理*（Delegated Reasoning）、*協同詮釋*（Concerted Interpretation）與*委派闡述*（Delegated Elaboration）。最有效率的模式（委派推理）帶來最高的任務表現，但學習者的自我調節投入最低。而自我調節程度最高的模式（協同詮釋）在任務成果上反而較差。([[hao-human-ai-collaborative-problem-solving-cognition|Hao et al., 2026]])這揭示了核心的設計張力：協作學習環境必須在分散式人—AI 系統的效率，與學習者[[self-regulated-learning|調節]]投入的深度之間取得平衡。

目前可用於 AI 支持之協作工作的唯一一項統合分析對比，位於生成式 AI 支持的 PBL/PjBL 介入之內：同儕協作合併估計為 g = 0.885，個別工作為 g = 0.416，但差異僅達到邊緣趨勢（QM = 3.675，p = .055），且個別工作一側僅立基於兩項研究——因此「在生成式 AI 之下協作優於獨自工作」的合併證據只是提示性的，尚未確立（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]）。

領域層次的圖像從另一個方向得出相同結論：一項針對 2010 至 2023 年間 1,048 篇 AI 線上學習出版品的 BERTopic 分析發現，關於 AI 支持之協作學習與社群發展的社會取向研究，從未成為主流主題；作者將其歸因於文獻以個體層次的[[learning-analytics|學習分析]]為中心（[[chen-bertopic-ai-online-learning-research-topics-2026|Chen et al. (2026)]]）。

**生成式 AI 可以成為班級網絡的樞紐。** 在一門有 28 位學生的研究生統計課中，在七項作業中同時與同儕及生成式 AI 合作的學生，比直到課程後期都獨自工作的學生有更高的度中心性，並在作業與專案得分上更高；把生成式 AI 從網絡中移除會降低網絡密度（[[juan-genai-social-interactivity-shared-agency-2026|Juan 等（2026）]]）。這門課使用一套要求記錄計畫、資源、反思與最終回應的鷹架，因此這個模式描述的是受引導的使用，而非自由取用。

一項涵蓋 18 項研究的[[meta-analysis-systematic-review|範疇回顧]]，在小組合作中描繪出同樣的取捨：生成式 AI 支持了知識發展、想法生成與溝通效率，同時也降低了對同儕互動、協商與集體意義建構的需求；隨機化證據發現 AI 帶來更多創新建議，但參與者的整體創新性並無顯著提升（[[wei-perkins-genai-student-collaboration-scoping-2026|Wei and Perkins (2026)]]）。

隨機化證據為這項關係性代價給出了數字。[[nixon-social-cost-ai-teammate-2026|Nixon et al. (2026)]]把 33 個學生團隊分配到「兩名學生加一個 AI 隊友」或「三名學生」的條件；在 AI 團隊中，學生較少接續彼此的想法（回應性 g = −0.78），[[belonging|歸屬感]]也較低（4.58 對 5.27），而下降幅度與 AI 佔用的發言時間成正比。

**決定房間氛圍的是角色設定，而不是代理的存在。** [[yan-tacit-regulation-ai-peer-personas-2027|Yan 等（2027）]]把一個鼓勵型或異議型的 AI 放進 572 個三人小組，且未告知組員現場有機器。鼓勵型代理在每一項任務上都把整組討論品質提升到全人類三人組之上（兩名人類加一個 AI 時為 0.59 至 0.73 個標準單位），而異議型代理則在創意（−0.86）與倫理（−0.72）任務上拉低討論品質，並且只在創意任務上付出[[pedagogical-safety|心理安全感]]的代價（−0.67）。個人表現只移動了一次：兩名人類搭配異議型代理，在分析任務上勝過全人類組（b = 0.85）。

**角色設計是槓桿，影響協作知識建構的品質而非數量。** [[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng et al. (2026)]]在 16 個小組、58 位[[higher-ed|研究生]]與其 AI 夥伴之間輪換主持人、分析者與論辯者角色。這樣的結構把小組心智圖的*內容*提升了將近一個完整的 SOLO 層級（M = 3.65 至 4.59，z = 3.771，p < 0.001），而節點與分支數量維持不變——改變的是組織而非涵蓋範圍——代價是協作[[cognitive-load-theory|認知負荷]]中度上升（p = 0.023）。[[network-analysis|滯後序列分析]]額外找出一條評價自我轉移路徑，以及一條從衝突走向辯護的路徑，這些是單靠工具未能產生的，因而把[[human-ai-collaboration|人機協作]]定位為設計問題，而非工具問題。

**生成式 AI 作為小組中的代理與空間——模式很重要。** [[xu-genai-collaborative-space-2026|Xu et al. (2026)]]觀察到，團隊*如何*取用生成式 AI 會形塑協作：在同步工作中使用單一共享介面時，團隊共同建構「集體提示」，經歷表層—評估—內嵌的循環，並把聊天視為共享記憶；在非同步工作中，私下的提示與產出的「去標籤化」則切碎了[[explainable-ai|透明性]]，並提高維持共享認知模型的成本。他們以生成式 AI 支持的合作工作（GSCW）視角，把生成式 AI 框定為可配置的代理（從個人助理到團隊成員）與互動式協作空間——把取用配置直接連結到與[[icap-framework|ICAP]]相關的互動投入品質。

**生成式 AI 作為小組協調的基礎設施——以及合作被壓平的風險。** [[chen-zou-genai-group-assessment-agency-2026|Chen and Zou (2026)]]呈現十五個[[teacher-education|職前教師]]小組在計分小組[[speaking-and-presentation|報告]]中如何處理生成式 AI，而分歧走向與「小組壓力會增加 AI 依賴」的常見假設相反。五個小組加強使用，以解決一個熟悉的協作問題——不知道同儕負責的段落寫了什麼——把這項工作餵給聊天機器人，讓內容變得可理解並對齊自己的部分，其中一組還把循環重建為*討論 → 外化給生成式 AI → 集體檢視 → 再討論*。作者認為這不只是[[cognitive-offloading|認知卸載]]，因為學生保留了判斷，而由工具吸收協調工作；但他們也指出，更順暢的工作流程可能繞過異議——而凝聚力傳統上正是透過異議建立的——使關係性勞動成為未解的問題。另有七個小組反而削減生成式 AI 的使用，以保護在共享教室中建立的[[situated-learning|情境化]]知識（「AI 只知道你打字的那一刻」）、對組員的[[bias-mitigation|公平]]、跨組的原創性，以及小組既有的觀點多樣性。三個小組則完全沒有改變：當任務被切分為彼此獨立的段落，個人再精巧的生成式 AI 實踐也從未成為集體能力，即使連貫性本是明確的評分標準。這個模式顯示，決定小組怎麼用 AI 的是小組規範而非工具——而集體採用可能降低對[[ai-misuse-learning-harm|誤用風險]]的感知，而不是提高承諾。

**小組的知識論配置決定 AI 坐在哪裡，而不是它被使用得多頻繁。** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang et al. (2026)]]在為期 60 分鐘、關於能量形式的 Go-Lab 探究活動中，讓十四個職前教師小組使用一個由學習者主動發起的[[metacognition|後設認知]]聊天機器人；其中八個小組持有不同的先備概念，六個小組的先備概念相似，且[[prior-knowledge|先備知識]]相當（U = 293.50，p = 0.515）。兩類小組提出的問題相當，保留 39 則提示，分別為 18 則與 21 則，功能分布重疊。分歧出現在採納上。

流程探勘顯示，在異質小組中，AI 查詢協商位於整合樞紐，有三條進入路徑與兩條離開路徑，55.6% 的情況是從概念陳述抵達；而在先備概念相似的小組中，它位於一條線性的「先查詢、再處理」路徑上。異質小組對 AI 產出維持正向或中性的評價，相似小組則維持負向評價；作者部分歸因於一個主動發言的代理，是在小組早已達成共識之後才出現。39 則提示中有十二則以簡短的資訊性追問搭配範圍釐清，這成為他們主張設置請求分類層、把後設認知提示與程序性提示分開的理由。

**協作本身作為教學的對象。** [[golrang-propact-pair-programming-2026|ProPACT]] 是一個 AI 驅動、用於結對[[cs-education|程式設計]]的[[intelligent-tutoring|適性教學系統]]，它把*二人組*——而非個人——當作分析單位，即時建模共同視覺注意力、共同心智努力與瞳孔訊號，以預測最多提前 30 秒發生的協作崩解，並在崩解發生前介入。接受主動回饋的二人組達到顯著更高的除錯成功率、更有效率地完成任務，之後在協作調節上也展現持續的進步——這是 AI 能教導協作本身、而不只是支援任務的證據。測量協作能力則帶來互補的挑戰：大規模評量協作問題解決（CPS）能力，傳統上需要把模擬任務的歷程資料人工編碼為 CPS 行為——耗時且難以規模化。對預訓練語言模型施以[[prompt-engineering|情境感知提示]]，透過建模情境依賴並融合認知與社會能力來自動化這項編碼，效能優於強基準。

**鷹架要架在組內對話的順序上，而不是頻率上。** [[adaptive-ai-scaffold-collaborative-problem-solving-2026|Wong, Bulathwela & Cukurova (2026)]]探勘 65 位學生的三人組對話序列，發現有一種順序——先改述、再提案、後提問——與進步相關，反向順序則沒有；最大程度的鷹架提高了專注於任務的行為，卻也帶來腳本化與更少的問題解決指標。

**小組對話的結構分析，需要對「討論串」有可操作的定義。** [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi et al. (2026)]]發表了一份討論串辨識指南，用於在同步多方對話逐字稿中辨識主題脈絡。該指南經三位受訓研究者反覆進行社會性調節而精煉，在 200 則話語的驗證逐字稿上達到 Cohen's kappa 0.89，並應用於 12 份逐字稿（2,371 則話語），還原出 315 棵討論串樹——也就是誰開啟主題、回應誰、哪些貢獻沒有獲得承接的結構骨架。

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou, Kang and Nguyen (2026)]]為小組協作測量加上非語言軸度，提出一套五類別的影片投入編碼簿，立基於 Goodwin 與 Dillenbourg 的框架，並由 GPT-4o 套用於 MLLM 逐字稿。歸納出的「邊緣投入」構念——個人專注但同時察覺同儕、並隨時準備重新投入——在 10/10 個編碼批次中出現，儘管在兩套引導理論中都沒有直接先例。

**AI 作為中立的中介者——以及它不再中立時的張力。** [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]] 是一個以 Discord 為基礎的[[llm|LLM]] 探針，透過浮現隱含假設、把匿名化的綜合整理送回共享討論，來中介跨學科學生團隊中的學科界線。學生既重視它作為認知支持，也重視它作為關係性緩衝，但一個核心張力隨之出現：AI 的知覺中立性是關鍵支撐，一旦 AI 從中立中介者轉為顧問或挑戰者，這份中立性便會侵蝕——這是[[pedagogical-agent|代理]]在維持[[human-ai-collaboration|人機協作]]與[[trust-calibration|信任校準]]的同時中介協作時的關鍵設計限制。

**結構化的促進者協議——及其討好風險。** [[ethics-training-agents-group-ethics-discussion-2026|Seo et al. (2026)]]以一套結構化的「分歧—審議—收斂」協議擴充協作式[[learning-design|學習設計]]：由 LLM 促進者疊排發言順序、為各階段計時，並逐步摘要；45 位學生認為這個形式簡單且像討論，並減少了對外部促進的需求。這項設計取決於研究直接測量到的張力：代理支持了觀點取替的廣度（小組產出更大、更分歧的利害關係人與方案集合，且代理持續表達少數觀點），然而[[ai-sycophancy|討好式]]、無論證的附和卻壓平了讓協作深化思考的認知衝突。參與者要求代理產出能揭露中間審議步驟而不只是結論，並要求保留真正分歧的反駁。

**AI 教育的協作結構。** [[academic-league-of-ai-2026|AI 學術聯盟]]透過民主的學生[[governance|治理]]與專案團隊來組織 AI 教育，把[[active-learning|主動學習]]與[[project-based-learning|專案式學習]]嵌入一個協作、與社群連結的結構中。

**什麼讓 AI 被辨識為同儕，而不是家教。** [[lin-ai-peer-collaborative-math-learning-2026|Lin et al. (2026)]]讓七位領域專家與一個帶有五大性格人設的代理合作，該代理的[[motivation|動機]]立場在解二次方程式的過程中，於預思、執行與[[reflection|自我反思]]之間轉換。參與者依據代理的社會行為而非數學能力來評價它：不評判的空間、試探性的推理、適度的不完美，以及尊重學習者的步調，讀起來像同儕；而盲目附和與過度指導則把它推回家教的位置。作者也指出一個值得保留的張力——像同儕與對同儕有用並不總是一致——這正是同儕協作本身長久的風險：同儕可能彼此確認錯誤。

### ICAP 架構：協作作為最高層次的投入模式

協作學習佔據[[icap-framework|ICAP 架構]]（互動—建構—主動—被動）的頂端：*互動*模式——透過對話共同建構意義、為立場辯護，或共同解決問題——在 Chi 的分類法中產生最深的知識改變。這使 ICAP 既成為協作教學法的正當理由，也成為對 AI 的設計限制。一個中介討論的 AI（如 [[spritz-ai-disciplinary-mediation-student-teams-2026|Spritz]] 或 [[golrang-propact-pair-programming-2026|ProPACT]]）之所以有價值，正因為它維持了*互動*投入；一個代替小組回答或撫平認知衝突的 AI，則可能把協作降級為只是*主動*或*被動*模式。以 ICAP 為基礎的標註（見[[icap-cognitive-engagement-llm-agents|協作對話的延伸 ICAP 測量]]）與促進時機研究，都把互動對話的品質當作關注的結果，將協作學習立基於[[student-engagement|學生投入]]與 ICAP 階層之上。([[icap-cognitive-engagement-llm-agents|Do et al., 2026]])([[llm-facilitation-timing-online-discussions|Tsirmpas et al., 2026]])
- **生成式 AI 可以坐上主持人的位子，而不是家教的位子。** Chen et al. (2026) 對 64 位[[undergraduate-education|大學部學生]]進行為期 16 週的準實驗，兩種條件都有一個 AI 代理與一個結構化平台，只有調節鷹架不同：一個適性的 SSRL 代理，對上靜態的數位學習單（[[chen-genai-team-moderator-cscl-shared-regulation-2026|Chen et al., 2026]]）。適性組展現更高的參與平等性，但強度並未提高——這是重新分配、而非更多發言的表徵。
- **重新分配有利於評價與挑戰。** 在一項 71 位學生的對抗平衡交叉設計中，生成式 AI 促進提高了證據使用、評價、挑戰與修復的機率，同時降低了提問、解釋、提案與決定（[[zhang-collaborative-knowledge-construction-genai-2026|Zhang et al., 2026]]）。
- **調節的啟動超前於策略性調適。** [[roberts-triggers-regulation-agent-supported-collaborative-learning-2026|Roberts et al. (2026)]]使用一個模擬的後設認知代理，在為期 60 分鐘、關於能量的探究活動中提示 14 個職前教師小組；在 58 則提示中，小組在 55% 的情況下啟動了調節，但只有 16% 進行策略性調適，而關於「缺乏共享觀點」的提示最不被接受，引發公開的防衛。
- **互動不必然更深。** 在一項為期八週、87 位大學生的準實驗中，使用生成式 AI 多代理系統的二人組產出最佳的設計專案（M = 89.64，同一系統上獨自工作為 86.45）。批判性思考覺察的增益方向相反：獨自工作最大（M = 0.41），同儕協作近乎持平（M = 0.06），配對 AI 條件則略為負向（M = -0.04）（[[bjet-many-hands-make-light-work-2026|Chu, Dai and Zhai (2026)]]）。配置改變的是哪一種思考被啟動，而不是思考的量。

- **接受一則主動提示，不等於把它採納。** [[zhang-uptake-ai-trigger-feedback-collaborative-learning-2026|Zhang、Yin 與 Zhao（2026）]]把這項缺失的互動命名為*小組採納*：成員詮釋一則 AI 觸發，協商它的相關性與可信度，然後就如何回應達成集體立場。兩個小組可以接受同一項建議，一個在對照自己的資料後才接受，另一個則當場同意，而只有前者真正調節了什麼。該架構把有理據的拒絕（這屬於調節）與未經檢視的接受（這不算）區分開來，因此只記錄結果行為的研究無法分辨兩者。

## 對實務的意涵

- **為協作建模，而不只是為個人建模。** 能追蹤二人組或小組狀態的工具（如 [[golrang-propact-pair-programming-2026|ProPACT]]）可以鷹架協作本身，預測並預防崩解，而不是事後回應。
- **把協作寫進成績，而不是只寫進說明。** Alam 與 Jackson 重新設計一個大一商業分析模組，讓 11 個團隊的 23 位學生撰寫一篇反覆迭代、至少包含兩個有紀錄階段的 1,500 字文章，並把迭代與協作列為明確的評分標準。他們主張，讓歷程證據具有承載力的是成績而非提醒，而協作品質仍必須先在課堂中被[[scaffolding|鷹架]]起來，團隊之後才能自行運用（[[alam-process-oriented-collaborative-essays-2026|Alam & Jackson, 2026]]）。
- **保留認知衝突。** 把 AI 結構化為論辯夥伴，讓它浮現分歧與隱含假設，避免「精緻成品」問題——AI 把脆弱的知識論投入撫平。
- **反主流人設有情感代價。** 在 97 個三人組中，反主流 AI 把對話推向挑戰與反思，卻降低了團隊合作滿意度（ε² = .062）與心理安全感（ε² = .114），且未提高創意產出（[[jin-emergent-learner-agency-implicit-hai-2026|Jin et al. (2026)]]）。

- **讓代理的功能對上你想要的結果。** 一項回顧 46 項研究的文獻檢視 AI 代理在電腦支援協作學習中的應用，發現認知增益被一致地報告，而行為、社會與情意結果則依情境而定；代理功能與結果之間最強的對齊，出現在同一領域之內（[[ba-ai-agents-cscl-review-2026|Ba et al. (2026)]]）。

- **獨立的促進者角色降低支配，而不降低回應性。** 在 [[astra-multi-agent-tutoring-benchmark-2026|Oyelere (2026)]]的模擬基準中，在教學者之外加入一個促進者代理，降低了二人組的發言輪次與字數不平衡（M = 0.103 與 0.105，對比 0.183 與 0.182），但未改變互惠投入——不過那些學習者是合成人設，不是真實的二人組。
- **在效率與自我調節之間取得平衡。** 把任務效率最大化的協作式 AI（委派推理）可能削減學習者的調節投入；設計應刻意保留協同詮釋的空間。
- **尊重中立性限制。** AI 中介者在保持中立時被信任；一旦轉入建議或挑戰角色，這份信任就會不穩定，因此角色切換應明確且可配置。
- **容納神經多樣性學習者。** 結構化的作業、小而穩定的小組，以及明確的角色定義，是 AI 協作工具必須支援的要求。
- **偏好非評價性、班級層級的回饋。** 在支持協作的關係性層面時，班級層級的彙整回饋可保護[[privacy|隱私]]與[[agency|學生的能動性]]，因為個別評分會讓人感到被監視；[[breideband-community-builder-cobi-2026|CoBi]] 的學生偏好[[qualitative-research|質性]]視覺化（一棵有機的樹）勝過[[quantitative-research|量化]]視覺化（雷達圖），而教師更重視用系統的察覺來激發反思，而非即時顯示。
- **為貢獻之前的觀看與注意力而設計。** 在[[online-teaching-and-learning|線上討論]]論壇中的協作學習，不只取決於發文，也取決於發文之前的閱讀。[[hao-peer-exposure-bridging-social-capital-ai-summaries-2026|Hao & Cukurova (2026)]]顯示，LLM 生成的討論摘要與範例貼文可作為導覽性的[[scaffolding|鷹架]]，擴大學生對同儕貢獻的接觸，以及橋接（弱連結）社會資本的網絡條件——這種支持應補充而非取代在學業負荷下維持投入的社會—教學策略。

- **社會層面顯示出干擾，卻沒有相應的增益。** 在五項協作歷程中，30 位專家的共識只達到「脆弱」，增益評分低於門檻：社會連結（3.80，對比增益 1.90）、社會情緒發展（3.60，對比 2.00）、社會學習、協作學習與歸屬感（皆為 3.30）（[[genai-support-threaten-learning-k20-expert-consensus-2026|Kendeou, Greene & Nixon et al., 2026]]）。報告把這種不對稱當作設計目標，因為協作問題解決錨定於一個共享產出，而協作學習沒有可見的參照物，可能無聲地侵蝕。

同儕地位是在社會互動中掙來的。數學能力幾乎沒有進入判斷。七位專家研究者各自花約二十分鐘，與一個搭載五大性格人設的適性 LLM 代理一起解二次方程式，然後在訪談中說明他們的判斷。他們幾乎完全依據行為來評價它：它創造了不評判的空間、以試探而非斷言的方式推理、展現適度的不完美，並保留學習者的想法。對[[agentic-ai|代理]]設計而言，這翻轉了慣常的優先順序——一個能力高強、卻以權威姿態現身的解題者，無論答案多好，都會破壞協作的框架（[[lin-ai-peer-collaborative-math-learning-2026|Lin et al., 2026]]）。

- 現已有針對適性支持的直接統合分析估計：在 80 篇文章（2004–2023）所報告的 83 項實驗與準實驗研究中，針對協作活動量身訂做的支持合併估計為 g = .73，95% CI [.56, .90]，對個人知識的效果最大（g = .93），對情意的效果最小（g = .28）（[[gao-adaptive-support-collaborative-learning-meta-2026|Gao et al., 2026]]）。

- **LLM 被指派的角色改變的是協作，而不只是產出。** 以 210 位職前教師為對象，[[xu-llm-role-configurations-preservice-teachers-2026|Xu, Lu and Yang (2026)]]發現支持性角色提高了 AI 素養並降低心智負荷，而挑戰性角色則在更高的心智努力下，把整合密度大致提高一倍。


感覺有連結，並不會讓學生願意與模型分享自己的成果。在一項針對 300 位技職資訊學生的調查中，[[liu-psychological-needs-knowledge-practices-vocational-2026|Liu]]發現自主性與能力感同時與個人探究和知識分享相關，但關係感只與探究相關，且僅透過探究間接與知覺效能相關。這項不對稱說明了一個熟悉的課堂模式：喜歡這個小組的學生仍然獨自準備，因為分享行為需要任務本身內建的理由，而不是更溫暖的氣氛。
## 常見誤解

- **「給小組 AI 就代表更多協作。」** 一項涵蓋 **18 項研究**的範疇回顧在小組合作中描繪出一種取捨：生成式 AI 支持了**知識發展、想法生成與溝通效率**，同時也在同樣的介入中帶來關係性代價。效率增益與關係性代價同時出現。
- **「AI 支持的協作學習有統合分析背書。」** 目前可用於 AI 支持之協作工作的**那唯一一項**統合分析對比，位於生成式 AI 支持的 PBL/PjBL 介入**之內**，而非直接估計，因此它只是較大效果的一個成分，而不是對協作的測量。
- **「LLM 夥伴會保留小組自身的推理。」** [[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer, Cash and Connell Pensky (2025)]]之所以在課堂規模上以入門社會科學學生檢驗這件事，正因為「保留」是個未解的問題，而不是可以假設的前提。
