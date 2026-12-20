---
title: 主動學習
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/active-learning"
source_updated: "2026-12-15T20:30:00-05:00"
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
connected_faqs: [does-ai-help-students-learn, designing-ai-into-learning]
type: concept
foundations: [ai-education, learning-design]
pedagogy: [active-learning, scaffolding]
audience: [learners]
level: [higher ed, k 12]
confidence: high
connected_resources: [education-agent-skills]
connected_concepts: [learning-gains, problem-based-learning, learning-by-teaching, scaffolding, constructivist, learning-design, intelligent-tutoring, student-experience, higher-ed, k-12, stem-education, generative-ai, feedback, cognitive-offloading, collaborative-learning, learning-theories, icap-framework, student-engagement, project-based-learning, experiential-learning, embodied-learning, simulation, game-based-learning, help-seeking, pedagogy]
connected_articles: [kestin-ai-tutoring-outperforms-active-learning-rct-2025, ai-pbl-computational-thinking-2026, beck-genai-literacy-economics-hands-on, lak2026-hint-button-unproductive-use, efficiency-gain-illusion-ai-overreliance, neurodivergent-computing-students, genai-mindtool-generative-learning, test-driven-ai-assisted-learning, curiobot-llm-tutoring-exploratory-learning, genai-assisted-problem-posing-physics-2026, ai-assisted-learning-modes-eeg, supplynet-visual-exploratory-learning, knowloop-confusion-to-consolidation-2026, academic-league-of-ai-2026, mujib-ai-ibl-creative-math-2026, watanabe-dialogue-format-learner-characteristics-2026, instructional-guidance-genai-learning, assigned-ai-preclass-student-engagement-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **主動學習** —— 讓學生動手做、並思考自己在做什麼，而不是被動接收資訊的教學取徑。在[[ai-education|教育中的 AI]] 裡，主動學習研究同時檢視兩件事：AI 工具如何支持主動學習的教學法，以及主動投入 AI 工具——而不是被動消費——如何影響學習成果。

## 值得思考的問題

- 你大概聽過「主動學習」被稱讚。但一個點閱儀表板、或直接接受生成答案的學生，真的在主動學習嗎？要讓那樣的活動在意義上算得上「主動」，需要什麼？
- ICAP 架構區分主動、建構與互動三種投入——只有較深的層次才會建立持久的知識。你上一次用 AI 工具學東西時，它實際上把你推向哪一個投入層次？
- AI 可以規模化地促成主動學習，但設計不良的 AI 也可能替學生做掉認知工作。你在哪裡看過 AI 讓學習者變得更被動，而不是更投入？
- 一項 EEG 研究發現，互動式的學生—AI 協作產生最高的認知投入，而全自動化則降低了它。為什麼「與 AI 一起做」可能勝過「看著 AI 做」？
- 回教——讓學習者解釋自己所理解的內容——比被動重讀更能浮現落差。什麼時候，促使學習者向 AI 解釋，會比讓 AI 替他們回答更是好的學習動作？
- 主動學習依賴經過校準、並隨能力成長而淡出的鷹架。對 AI 家教而言，知道何時該退後有多難——而如果它從不退後，風險是什麼？

## 引言

主動學習是教育研究中一項基礎原則，根植於把[[learners|學習者]]視為知識主動建構者的[[constructivist|建構主義]] 理論。在教育中的 AI 脈絡裡，這個概念具有雙重意義：AI 工具可以規模化地支持主動學習（透過[[intelligent-tutoring|互動式家教]]、[[simulation|模擬]] 與[[adaptive-learning|適性回饋]]），但設計不良的 AI 工具也可能替學生[[cognitive-offloading|做掉認知工作]]，因而侵蝕它。AI 協助與主動認知投入之間的張力——在[[lak2026-hint-button-unproductive-use|An 等人（2026）]] 關於過早使用提示、以及[[efficiency-gain-illusion-ai-overreliance|Yu 等人（2026）]] 關於[[cognitive-offloading|過度依賴]] 的文章中有所探討——是一項核心關切。

AI 促成的主動學習有幾種形式：讓學生投入解題而非給予答案的[[intelligent-tutoring|智慧家教]] 系統、[[genai-mindtool-generative-learning|Dabbagh 等人（2026）]] 那種讓學生把 AI 當成思考工具而非替代品的取徑、[[test-driven-ai-assisted-learning|Liu 等人（2026）]] 那種由學生驅動[[student-ai-interaction|AI 互動]] 而非跟隨它的取徑，以及[[curiobot-llm-tutoring-exploratory-learning|Ganganath 等人（2026）]] 的探索式學習環境。[[scaffolding|鷹架]] 概念與它緊密耦合：主動學習需要經過校準、並在學習者獲得能力後撤除的支援，而 AI 家教必須學會那個時機。

## 主動學習在研究中的樣貌

- **互動模式決定認知投入。** [[ai-assisted-learning-modes-eeg|一項針對高中生的 EEG 研究]] 比較了 Auto（AI 自行解題）、Interactive（學生—AI 協作並有鷹架）與 Manual（不使用 AI）三種模式：**Interactive 產生最高的認知投入與任務正確率**，而 Auto 降低了投入並有過度依賴的風險。這為「AI 必須讓學生*動手做*，而不是觀看」的論點，提供了一個神經生理的向度。

- **AI 支持的探究不會自動變成高層次。** 一項以 120 位 8 年級學生進行的準實驗發現，AI 支持的[[inquiry-based-learning|探究式學習]] 提升了創造性數學表現與對[[math-education|數學]]的態度，但在批判性[[problem-solving|問題解決]] 上沒有顯著增益——這提醒我們，不要把[[creativity|創造力]] 與情意的增益讀成更深層推理的證據（[[mujib-ai-ibl-creative-math-2026|Mujib 等人，2026]]）。

- **取用不等於結構。** 在一項營建工程的文獻回顧任務中，同一個[[rag|檢索增強]] 系統在以五步[[prompt-engineering|提示]] 結構執行時，於開放式題項得到 12.41 分，沒有此結構時為 10.45 分，而以投影片為基礎的研讀得 9.68 分，選擇題回憶則沒有差異（[[instructional-guidance-genai-learning|Hou 等人（2026）]]）。未經提示的 AI 回顧沒有勝過投影片，因此這項增益來自互動的結構，而不是模型的取用。

- **複製是另一項獨立的作用成分。** Physics AI-Replication 協議讓學生取得一個難題的 AI 解說、要求一到兩個類似的題目，然後在核對之前獨立解出這些題目。在美國四所機構的 11 個物理導論班次中，231 位受訪者裡有 90.9% 認為它帶來更好的概念理解，213 位中有 97.7% 覺得複製的練習有幫助，兩者的相關為 r_s = 0.58（[[paul-pair-framework-genai-active-learning-physics-2026|Paul 等人，2026]]）。學習者端的作用機制很重要：18.7% 的開放式回答描述了必須先理解一個問題的結構，才能生成類似的題目。事後信心與這兩項助益相關（r_s = 0.37 與 0.35），而與使用頻率無關（r_s = 0.02）。

- **探索式與模擬式的主動學習。** [[supplynet-visual-exploratory-learning|SupplyNet]] 使用一個情境化的[[agentic-ai|多代理]][[llm|LLM]] 模擬，在供應鏈教育中支持視覺探索式學習，把互動式的網絡視圖與分支的「what-if」時間軸配對，讓學習者追蹤因果動態，而不是消費抽象內容。[[curiobot-llm-tutoring-exploratory-learning|Curiobot]] 與[[genai-assisted-problem-posing-physics-2026|物理中的問題提出]] 同樣把學習者驅動的探索推到前面。

- **為主動複習而設計的結構化對話流程。** [[knowloop-confusion-to-consolidation-2026|KnowLoop]] 把課後複習結構化為三個階段——辨識（標記當下的困惑）、解決（釐清）與鞏固（回教）——顯示回教促使學習者闡述並揭露概念落差，而具備脈絡依據的 AI 在針對性支持上優於通用型 AI。回教具體化了[[learning-by-teaching|透過教學來學習]]。

- **主動學習作為一種專題式、社群式的結構。** [[academic-league-of-ai-2026|AI 學術聯盟]] 以競賽團隊、讀書小組與 AI 社會影響專案來組織課外的 AI 教育，體現主動學習與[[project-based-learning|專題式學習]]，其方式是透過民主的學生自治，而非由上而下的[[curriculum-design|課程]]設計。

- **心智工具與生成式投入。** [[genai-mindtool-generative-learning|把 GenAI 當成心智工具]] 把 AI 定位為學生*用來*思考的裝置，而不是答案的來源，讓主動學習與生成式學習理論對齊——在那些理論裡，學習者把新想法整合進既有的知識。

- **把家教的建構本身當成主動學習的任務。** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari 等人（2026）]] 倒轉了習見的 AI 家教安排：在一門 700 人的軟體課程中，345 位學生不是去使用家教，而是各自設計一個[[conversational-ai|對話代理]]，教同儕三個設計模式，因此主動學習的工作就是代理的建構——預想使用者的需求、把抽象概念轉譯成可教學的片段。開放式的設計自由得到最多正面評論（22.3% 是最高的正面主題），而指示不清得到最多抱怨（23.7%）；作者提醒，這項無對照組、自願樣本的設計只支持關於投入的主張。

- **圍繞模型的錯誤來設計。** 一個五步序列（獨立分析、一段標準化的[[generative-ai|ChatGPT]] 提示、對輸出的[[critical-thinking|批判性評價]]、精煉，以及課堂討論）之所以有效，是因為 AI 的錯誤是可以預期的：ChatGPT 把一句歌詞裡的非彈性需求標成「完全彈性」，而這個落差教會學生驗證輸出（[[beck-genai-literacy-economics-hands-on|Beck 與 Brodersen，2025]]）。

- **一個經教學設計的 AI 家教，可以勝過主動學習的課堂本身。** 哈佛[[physics-education|物理]]導論課的一項交叉[[rct|隨機對照試驗]]，把一個客製的 AI 家教對上該課程本身在課堂上進行的主動學習課，那是同一套研究本位的教學法，而不是講述。結果在更短的時間內學得顯著更多：後測中位數 4.5 對 3.5，以線性迴歸估計的效果量為 0.63，任務時間中位數為 49 分鐘，對上課堂的 60 分鐘（[[kestin-ai-tutoring-outperforms-active-learning-rct-2025|Kestin 等人，2025]]）。作者把功勞歸於設計而不是媒介，因為這個家教被設計成承載與課堂相同的七項研究本位實務，只額外加上隨需的個人化回饋與自我步調。

- **單一次接觸，可能壓抑它原本要提升的參與。** 在一項有 759 位 MBA 學生參與的前註冊田野實驗中，指派學生在課前用一個會替反方立場辯護的語音 AI 夥伴演練，在第二次指派使用之後，讓自願的課堂發言增加約 31%。在它所預備的那一堂課裡什麼都沒變，而僅有一次使用之後，參與反而下降（[[assigned-ai-preclass-student-engagement-2026|Wang 等人（2026）]]）。劑量在這裡是一個設計參數，而不是實作細節。

### ICAP 架構作為組織視角

主動學習被[[icap-framework|ICAP 架構]]（Interactive–Constructive–Active–Passive）精確地操作化，該架構依認知投入的模式與知識改變來分類學習者行為。在 ICAP 之下，口語所稱的「主動學習」其實橫跨三個彼此不同、有次序的投入層次：*主動*（對材料採取行動，例如做筆記或回答一個提示）、*建構*（產出超出給定內容的新輸出，例如自我解釋或繪圖），以及*互動*（透過對話共構意義）。這對教育中的 AI 很重要，因為一個 AI 工具可以偽裝成「主動」，卻讓學習者停留在最淺的模式：點閱儀表板或接受生成答案，最多只是主動，而不是建構或互動。ICAP 因此磨利了主動學習的核心設計目標——**把學習者從主動推向建構與互動的投入**。它警告提防*替*學習者回答的 AI 系統，因為那會讓他們保持被動。（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）這把主動學習直接連到 [[icap-framework|ICAP 架構]]、[[student-engagement|學生投入]] 與[[collaborative-learning|協作學習]]，後者的最高 ICAP 模式就是互動式對話。

## 對實務的意涵

- **把學習者留在迴路裡。** 把 AI 互動設計成學生對輸出採取行動、並與輸出一起行動（互動、有鷹架的模式），而不是接收完成的答案；全自動化會可測量地降低認知投入。
- **把 AI 支援錨定在學習者自己的活動上。** 困惑點、學習者驅動的問題與問題提出，為複習與探索提供了個人化的切入點。
- **使用回教與解釋。** 讓學習者闡述自己所理解的內容；透過解釋浮現落差，比被動重讀更主動。
- **把主動投入與校準過的鷹架配對。** 支援應隨能力成長而淡出——從不撤除的[[scaffolding|鷹架]] 自身就可能變成被動的依賴。
- **偏好讓思考變得可見的工具。** 探索式模擬、心智工具與互動式問題空間，支持主動學習核心的因果追蹤與比較推理。

## 與相關概念的連結

主動學習與[[collaborative-learning|協作學習]]（許多主動學習是社會性的）、[[learning-by-teaching|透過教學來學習]]（向他人解釋是最徹底的主動）、[[project-based-learning|專題式學習]] 與[[experiential-learning|經驗學習]]（在真實脈絡中動手做）、[[embodied-learning|具身學習]]（身體的投入）、[[game-based-learning|遊戲式學習]] 與[[simulation|模擬]] 深度相連。它依賴[[scaffolding|鷹架]] 與及時的[[feedback|回饋]]，並在 AI 取代努力時受到[[cognitive-offloading|過度依賴]] 的威脅。它根植於[[constructivist|建構主義]] 與[[learning-theories|學習理論]]，橫跨[[higher-ed|高等教育]]、[[k-12|K-12]] 與[[stem-education|STEM 教育]]。

主動學習是 AI 時代對[[learning-gains|學習成效]] 最有力的槓桿之一。因為主動策略透過費力的動手做來建立理解，它們最能抵抗 AI 的短路——而證據顯示，保住那份努力能保護持久的學習，讓 AI 吸收它則會侵蝕學習（[[generative-ai-reduced-study-time-math|縮短的研讀時間]]、[[stromberg-generative-ai-learning-penalty-secondary-2026|學習懲罰*]]、[[lak2026-hint-button-unproductive-use|提示濫用]]）。把主動學習的設計與[[learning-gains|實測增益]] 在未受協助的成果上配對的[[teacher-role|教師]]，能最清楚地看出 AI 協助的活動是否真的改善了學習。

## 常見誤解

- **「把 AI 放進活動裡，活動就變主動了。」** 一項 EEG 研究發現，**互動式的學生—AI 協作產生最高的認知投入，而全自動化降低了它**。投入來自互動，而不是 AI 的存在；把學習者那部分的工作自動化，反而把投入推往錯誤的方向。
- **「AI 支持的探究自動就是高層次。」** 一項以 **120 位 8 年級學生** 進行的準實驗發現，AI 支持的[[inquiry-based-learning|探究式學習]] 提升了創造性數學表現**以及**一項較窄的測量——處理只移動了部分成果，而不是全部。與高層次標籤相關，不等於是一項高層次的任務。
- **「讓學生設計教學，是一項技術練習。」** 在那項倒轉的研究中，一門 700 人課程裡的 **345 位學生** 各自設計一個對話代理，教同儕三個設計模式。主動學習來自設計工作，而那是[[pedagogy|教學]] 推理，不是提示工程。
- **「投入的發現就是學習的發現。」** 同一個證據基礎提醒，**無對照組、自願樣本** 的設計只支持關於投入的主張。學生看重開放式的設計自由（**22.3%** 是最高的正面主題），也最抱怨指示不清（**23.7%**）——兩者談的都是體驗。
