---
connected_resources: [deeptutor, learnharness, primer, canvas-mcp]
connected_podcasts: [pedagogical-agents-textbook-that-watches]
connected_videos: [ai-as-pedagogical-partner, agentic-ai-overview]
title: 代理式 AI
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/agentic-ai"
source_updated: "2026-12-19T10:25:39-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
connected_faqs: [ai-agents-support-students-instructors, asynchronous-online-courses-ai, making-simulated-students-behave-like-learners, future-directions-aied]
type: concept
foundations: [agency, agentic-ai, ai-literacy, cognitive-offloading]
pedagogy: [scaffolding]
technology: [generative-ai, human-in-the-loop-ai, intelligent-tutoring, llm]
discipline: [stem education]
audience: [learners]
level: [higher ed, k 12]
confidence: high
connected_concepts: [scaffolding, intelligent-tutoring, ai-literacy, prompt-engineering, curriculum-design, metacognition, adaptive-learning, educational-development, human-in-the-loop-ai, agency, cognitive-offloading, desirable-difficulties, sociocultural-learning, simulation, pedagogical-safety, ai-education, equity-in-ai-education, authentic-assessment, teacher-role, learning-design, teacher-ai-competency, academic-integrity, online-teaching-and-learning, educational-policy-ai]
connected_articles: [adversarial-stress-testing-role-playing-agents, agentic-ai-education-scoping-review, agentic-ai-pedagogical-best-practice-2026, ai-agents-complete-lms-assessment-validity-2026, ai-agents-constructive-conflict-design-education-2026, ai-agents-joyful-assessment-third-space-2026, ai-standardized-patient-scaffolding-medical-2026, ai-tpack-teacher-multi-agent-workflow, ai-web-agents-lesson-design-2025, alghamdi-claude-code-agentic-grading-2026, baradziej-agentic-ai-higher-education-2026, beyond-agent-label-agentic-ai-governance-2026, bozkurt-ghost-students-agentic-ai-2026, code-gen, cyberagents-gamified-cybersecurity-learning-2026, educlaw-bench-pedagogical-llm-agents-2026, ethics-training-agents-group-ethics-discussion-2026, guided-llm-scaffolding-independent-learning, hdr-brachytherapy-agentic-ai-simulation-2026, ilieva-agentic-genai-higher-education-2026, jeon-isd-agent-bench-2026, jingru-fan-agentic-university-collaborative-agents-2026, kostopoulos-agentic-ai-education-2025, learnmate2-llm-adaptive-learning, nkrumah-ai-skill-extraction-engineering-2026, pinto-student-ownership-ai-agents-code-2026, pramod-agentic-ai-motivational-pathways-2026, raman-agentic-ai-delegation-diffusion-2026, spec-driven-development-ai-agents-sdpbl-2026, sudarshan-agentic-ai-ecosystems-higher-education-2026, tool-invariant-framework-agentic-ai, raman-agentic-ai-design-logic-evidence-theory-2026, niu-multi-agent-questioning-patterns-2026, gupta-crosscultural-agentic-ai-perceptions-2026, ding-song-ai-agents-immersive-learning-review-2026, glandorf-discoagent-context-operationalization-2026, marshall-automated-skills-orchestration-agentic-ai-2026, atencio-gonzalez-educational-ai-agents-agentic-reconfiguration-2026, alshloul-strategic-leadership-agentic-ai-uae-2026, alqurni-exploring-role-agentic-fostering-self-2026, jin-machines-join-moral-circle-persona-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **代理式[[ai-education|AI 教育]]** —— 能自主規劃、執行並調適多步驟工作流以達成學習目標的 AI 系統，超越單輪問答，成為持續存在、目標導向的協作者：在長時間互動中提供鷹架的[[intelligent-tutoring|AI 家教]]、編排教學設計的多代理系統，以及共同調節學習的代理。這種從「回應提示的工具」轉為「主動協作者」的典範轉移，既帶來希望也帶來風險：代理式 AI 能個人化並深化學習，卻也威脅[[agency|能動性]]、[[cognitive-offloading|認知努力]]與控制。有三個來源檢視這份張力：[[agentic-ai-education-scoping-review|範疇回顧]]、[[tool-invariant-framework-agentic-ai|工具不變框架]]，以及[[agentic-ai-pedagogical-best-practice-2026|教學最佳實務]]一文。

## 值得思考的問題

- 代理式 AI 不只回答問題——它會規劃、執行並調適通往某個目標的多步驟工作流，像一位持續在場的協作者。與一個你必須主動提示的工具相比，跟一個主動的代理一起學習有什麼不同？
- 這個領域在「對話式」與「代理式」AI 之間劃了一條線（系統必須符合規劃、記憶、自主性、目標導向行動等多項標準才算數）。這條線在實務上落在哪裡——而把每個聊天機器人都叫「代理式」，是不是遮掩的比揭示的多？
- 代理自動化的程度越高，學習者做的認知工作就越少。一邊是為你的學習架鷹架的 AI，另一邊是替你做學習的 AI，界線在哪裡？
- 一項[[meta-analysis-systematic-review|範疇回顧]]發現，只有 29% 的代理式 AI 研究將其系統建立在教育理論上。如果多數系統並非以理論為基礎，那麼在評估一個「聰明」的個別指導代理時，你應該對什麼保持懷疑？
- 多代理系統編排具有不同角色的專責代理。當好幾個代理在教室裡一起工作，誰該負責——而人類應該在哪裡介入？
- 這個領域的核心張力是個人化與學習者能動性、認知努力之間的取捨。如果一個家教調適得太好，好到你永遠不必掙扎，你實際得到的究竟是什麼學習？
- 某項任務應該落在「副駕駛到自動駕駛」光譜上的哪個位置——而把一項任務從「代理提案、學習者決定」移到「代理全權負責」，什麼時候真的對學習有益，而不只是講求效率？
- 以既有設計理論為基礎的混合式代理勝過純粹的提示。為什麼一個有理論根基的系統能勝過原始的提示工程——而這對「代理有多聰明」該如何衡量，說明了什麼？

## 引言

代理式 AI 指的是能自主規劃、執行並調適多步驟工作流以達成學習目標的人工智慧系統——超越單輪問答，在教育情境中成為持續存在、目標導向的協作者。在教育裡，代理式 AI 展現為在長時間互動中架設學習鷹架的 AI 家教、編排複雜[[learning-design|教學設計]]的多代理系統，以及依學習者需求調適其[[pedagogy|教學]]策略的自主代理。這個新興的典範把 AI 從「回應提示的工具」移向「主動引導、調適並共同調節學習歷程的協作者」。
- **把規格與執行分開，是代理式管線可靠的原因。** DagFlow-AI 讓 LLM 代理界定資料生成機制的每一個元件——變項、有向無環圖、分配與模型公式——而由程式抽樣觀察值、由驗證腳本檢查每一個代理產出（[[arthur-dagflow-agentic-synthetic-data-statistics-2026|Arthur 等人，2026]]）。沒有代理生成資料，也沒有代理撰寫生成程式碼，作者把這視為對「無依據產出」與「指令漂移」的回答。

## 界定與分類代理式 AI

[[kostopoulos-agentic-ai-education-2025|Kostopoulos 等人（2025）]]提供了這個領域原本欠缺的操作型定義。他們提出**六項標準的檢核表**——系統至少符合四項才算代理式：自主性（不依賴持續人類介入而行動）、推理／規劃、記憶／情境覺察、朝向[[learning-gains|學習成果]]的目標導向行動、可調適性，以及動態協作／主動性。≥4 的門檻刻意**排除被動反應的聊天機器人**（沒有規劃或持續性的靜態 FAQ 機器人不算），同時容納多元架構。他們也沿三條軸線整理這個空間：**教學角色**（家教、學習教練／導師、同伴、講師助手、[[curriculum-design|課程]]規劃者）、**自主程度**（被動反應 → 可調適 → 主動 → 協作），以及**具身形式**（文字、虛擬化身／圖形、[[embodied-learning|具身]]／機器人）。這套分類法——特別是自主性光譜，以及檢核表對被動反應工具的排除——讓研究者與設計者擁有共同的詞彙來分類代理式系統，並區分真正代理式與僅止於對話式的 AI。

一個實際的辨別練習能讓這條線具體起來。只能回答一組固定問題的靜態 FAQ 聊天機器人符合**零項**標準（沒有規劃、沒有持續性、沒有主動性），顯然不是代理式。一個記得當前會談、但不被提示就不行動、沒有跨會談的[[student-modeling|學習者模型]]、也無法設定子目標的[[conversational-ai|對話式]]家教，可能只符合一或兩項（記憶、部分推理）——是對話式，不是代理式。相對地，一個會規劃多輪課程、把學習進度存進持續性檔案、在學習者卡住時**主動**送出提示，並依據該檔案重新規劃下一步的家教，符合規劃、記憶、自主性與目標導向互動——至少四項，因此稱得上代理式。跑這個測試的價值不在於吹毛求疵：把每個 LLM 對話介面都標成「代理式」，會模糊掉真正的設計問題——系統主動發起什麼、學習者必須主動發起什麼——而正是這個問題決定它是在架鷹架，還是在取代學習。

**有界能動性作為一種教育設計立場。** [[ilieva-agentic-genai-higher-education-2026|Ilieva 等人（2026）]]的 AGAI-HE 架構接受上述六項標準檢核表所描述的能力清單，然後刻意加以約束：目標、角色、資料來源、工具、檢查點、停止條件與最終決定，都由教育者界定或核准，而每一項代理功能都必須追溯到某項學習需求、評量目的或治理控制。該架構也劃出代理式編排與進階[[prompt-engineering|提示]]之間的界線——代理式工作流會保留任務狀態、分配功能、檢查完成條件、在證據不足時回到較早階段，並記錄重大決定。值得注意的是，其針對 130 位高等教育學生所做的探索性知覺研究發現，代理支援與聊天機器人支援的學習之間沒有顯著差異，作者將此解讀為：代理式*能力*本身不會產生可感知的教學優勢（[[human-in-the-loop-ai|人類監督]]）。

Muhammad 與 Maliki（[[muhammad-maliki-agentic-learning-human-ai-collaboration-2026|Muhammad 與 Maliki，2026]]）以目標權限而非自主程度來界定系統，並把這份權限放在學習者身上：系統可以建議目標、提出里程碑，但由學生表述並確認目標。於是[[scaffolding|鷹架]]只有在學習者的下一步真正屬於他時才算代理式，而[[governance|治理]]決定其餘設計決定中哪些可以被自動化。這套論述屬於定義性質、不帶資料；其主張是：自主程度描述一個系統可以做什麼，目標權限則描述它不可以拿走什麼。

## 這個領域：快速擴張與當前樣貌

[[agentic-ai-education-scoping-review|範疇回顧]]是目前對這個領域最全面的綜合，描繪了 **474 項研究（2020–2026）**，記錄了一個**自 2025 年起爆炸性成長**的領域，但其文獻仍以研討會論文為主，集中在[[higher-ed|高等教育]]、[[stem-education|STEM 學科]]與文字式個別指導情境。該回顧分析了出版特徵、研究設計、代理角色、AI 模型與架構、代理能力的六個向度，以及教育理論整合的程度，為這個領域的前沿與缺口提供了一幅路線圖。值得注意的是，只有 **29% 的回顧研究**（474 項中的 138 項）明確將其系統建立在教育理論上，暴露出技術導向與教學導向工作之間的學科鴻溝。

第二項系統性回顧稽查這個領域的設計理據與證據品質。[[raman-agentic-ai-design-logic-evidence-theory-2026|Raman 等人（2026）]]依 23 個設計向度，編碼了取自 Scopus 標題與摘要的 170 篇原始論文（2022–2026）。

- **理論與自主性都沒有被報告。** 90.0% 未涉及任何[[learning-theories|學習理論]]，57.1% 未說明代理的自主性。在說明了自主性的研究中，25.9% 採半自主代理、14.1% 採完全自主代理、2.9% 採受監督代理。
- **角色被綁在一起，卻沒有教學論證。** 43.5% 讓單一代理承擔多個角色而未說明理由，而評量是最常見的單一角色（22.4%）。處理多個問題可預測多重角色（OR = 3.06, 95% CI 1.48-6.03, p = 0.010）。
- **證據基礎撐不起成效主張。** 只有 11.2% 使用對照組，僅 5 篇論文（2.9%）符合該回顧的強證據標準。

這份文獻中的自主性主張，跑得比它的理論與證據都前面。[[raman-agentic-ai-design-logic-evidence-theory-2026|Raman 與同事]]依「前因—決定—結果」框架編碼 170 篇原始論文，發現 90% 完全未涉及學習理論、57% 從未報告系統的自主程度、73% 建立在編碼者評為薄弱的證據上。作者不把這讀成理論的多樣性，而讀成理論的缺席，並提出三項命題——鷹架預期、自主負荷、分散式自主——作為既有框架（其中包括[[cognitive-load-theory|認知負荷]]）無法自行提供的延伸。

## 以角色繪製的領域地圖

在[[agentic-ai-education-scoping-review|474 項研究的範疇回顧]]與[[kostopoulos-agentic-ai-education-2025|Kostopoulos 等人的概念調查]]分別描繪研究廣度與能力之處，[[baradziej-agentic-ai-higher-education-2026|Baradziej（2026）]]以代理式 AI 所扮演的**角色**來組織它——這是一種[[governance|機構]]層次的框架，用來決定這些系統該部署在哪裡、如何治理。在 48 項高等教育研究中，依證據份量浮現六種角色：個人化學習與適性個別指導（18/48）、[[automated-assessment|自動評量]]與回饋（12）、教學協助與增強（11）、行政與[[student-support-and-success|學生支持]]（8）、課程設計與人力對齊（5），以及研究支持與學術營運（4）。角色視角凸顯了每一次部署都會重複出現的設計選擇：人類保留多少逐時的控制（「副駕駛」關係），相對於代理擁有多少（「自動駕駛」關係）——這正是決定代理是在架鷹架還是取代學習的自主性軸線。

**一份責任階梯比一份能力清單更有用。** 一篇設計科學論文提出遠距高等教育中 AI 能動性的五個層級，從學生查詢的工具，到能跨數個步驟行動的系統，並依風險輕重、工作的可驗證性，以及錯誤能否復原，為九項教學任務各自設定上限（[[yakhshiboev-generative-ai-agentic-learning-systems-distance-he-2026|Yakhshiboev，2026]]）。評分、監考、入學與升留在每一個層級都保留給人，委派以未受協助的檢查點為條件，而沒有任何任務落在最高層級。這套方案回答的是代理可以在哪裡行動，而不是代理能做什麼。

**同樣的代理式行為，不會因為角色或文化不同而被同樣看待。** 一套概念框架主張，互動性、有界自主性與可調適性會被教師與[[learners|學習者]]讀成不同的東西：教師把主動性放在專業權威與關係核心性的天秤上衡量，學習者則把它放在自主與依賴之間衡量（[[gupta-crosscultural-agentic-ai-perceptions-2026|Gupta、Raj 與 Gupta，2026]]）。該框架主張權力距離與知識論權威的常規會擴大這道落差，並提出八項命題而未加以檢驗。就部署而言，對學習者讀起來像夥伴關係的行為，對教師可能讀起來像取代；而政策上的背書，兩種知覺都定不下來。

一項遵循 PRISMA、涵蓋 22 項研究的回顧發現，[[virtual-and-augmented-reality|沉浸式學習]]環境中的 AI 代理扮演四種角色——鷹架、編排、評量與陪伴——通常同時扮演一種以上（[[ding-song-ai-agents-immersive-learning-review-2026|Ding 與 Song]]）。所報告的挑戰集中在代理角色與學習任務之間的對齊，以及延遲、身體負荷與平台整合。這篇回顧描繪的是一個設計空間，而不是估計效果。

## 代理式系統的設計與評鑑

[[research-methods-aied|研究方法]]橫跨設計與評鑑：

- **以理論為基礎的混合式代理勝過純粹的[[prompt-engineering|提示]]：** [[jeon-isd-agent-bench-2026|ISD-Agent-Bench]] 這套涵蓋 **25,795 個教學設計情境**的基準發現，表現最好的做法是把古典 ISD 框架（ADDIE、Dick & Carey、快速原型）與現代 ReAct 式推理結合——混合（理論＋技術）> 純理論 > 只有技術。把 [[llm|LLM]] 代理建立在既有的教育設計理論上，提供了原始提示無法複製的結構性優勢。
- **代理式工具的評量框架：** [[tool-invariant-framework-agentic-ai|工具不變框架]]主張以不依賴任何特定 AI 工具的方式來[[teacher-role|教學]]與評量運算方法，強調[[computational-thinking|運算思維]]基礎、透過[[oral-assessment|口試答辯]]進行的[[authentic-assessment|真實評量]]，以及驗證——與[[cognitive-offloading|過度依賴]]的顧慮相關。
- **一套報告與治理的量尺：自主性—監督—證據（AOE）框架。** [[beyond-agent-label-agentic-ai-governance-2026|Dey（2026）]]主張，*代理式 AI* 一詞被用得如此不一致，以致證據與監督無法跨研究比較——會規劃、記憶、使用工具或協調多個代理的系統，被跟靜態的生成式 AI 介面與傳統[[pedagogical-agent|教學代理]]混在一起。他對十五篇同儕審查回顧所做的批判性整合回顧發現，證據在成品層次的結果（回饋準確度、[[hallucination-risk|幻覺]]減少）上最強，在持久學習、公平、工作量或機構成果上最弱，而真實部署通常短、單一場域，且與監督的連結薄弱。解方是一組具體的報告三元組——**自主程度 A0–A4**（被動反應生成 → 有界編排 → 委派任務自主 → 工作流自主 → 對評分／入學／升留的*後果性自主*）、**監督程度 O0–O4**（未指定 → 事後稽查 → 使用前核准 → 檢查點控制 → *持續的有界督導*）。三元組以**證據成熟度 M0–M5** 收尾（概念 → 原型／基準 → 參與者評鑑 → 真實部署 → 延伸／多場域 → *複製／機構規模*）。一條**比例原則**加上限制：可容許的自主不應跑在證據成熟度或監督強度之前（例如 A4 的後果性系統需要 M4–M5 證據、法律驗證，以及具人類最終權威的 O4）。報告 *A2–O3–M3* 能把含糊的「代理式部署」說法變成可比較、可檢驗的規格，並給機構一套分階段採用、記錄與回滾的文法——這是上述[[baradziej-agentic-ai-higher-education-2026|副駕駛到自動駕駛]]光譜在證據面上的補足。
- **對抗式強健性測試：** [[adversarial-stress-testing-role-playing-agents|多代理壓力測試]]協調審問者、目標與裁判代理，揭露單一策略測試看不見的失效模式，使強健性分數下降 0.17–0.20 分——這對角色一致性與在學習者面前的[[pedagogical-safety|安全部署]]至關重要。
- **領域應用：** 代理式系統出現在各個領域，包括[[learnmate2-llm-adaptive-learning|適性學習代理]]、[[educlaw-bench-pedagogical-llm-agents-2026|教學 LLM 代理]]、[[guided-llm-scaffolding-independent-learning|引導式 LLM 鷹架]]、[[cyberagents-gamified-cybersecurity-learning-2026|遊戲化資安學習代理]]，以及[[hdr-brachytherapy-agentic-ai-simulation-2026|臨床模擬代理]]。
- **代理式評分先是信度問題，才是工作量問題。** 一次代理式 Claude Code 部署被給予三個[[rubrics|評分規準]]檔案，以及 60 份電腦圖學課程的手寫期中考掃描卷。它的評分與講師的一致程度為 r = 0.97，在滿分 20 分的試卷上平均絕對誤差 0.85 分，平均 AI 正向偏誤 0.68，相隔一週的兩次作業之間再測 ICC = 0.96。總體數字掩蓋了它失敗的地方：加權 kappa 從選擇題的 0.98 到評鑑性題目的 0.65，手繪圖是最弱的一類（[[alghamdi-claude-code-agentic-grading-2026|AlGhamdi，2026]]）。一門課、一位講師、一組評分規準定位了變異；它們無法確立代理式評分可以推廣。
- **把機率性推理與確定性執行分開。** Marshall、Cardon 與 Fowler（2026）提出三層架構來教代理式系統：書面程序構成的指示層、由模型決定的編排層，以及針對計算與 API 呼叫的確定性程式碼執行層。他們主張每一步都是機率性的時候錯誤會累積，並認為資訊系統課程應教學生架構這樣的系統，而不只是使用 AI 工具（[[marshall-automated-skills-orchestration-agentic-ai-2026|Marshall 等人，2026]]）

代理式架構以可測量的精確度代價換取涵蓋範圍。在 [[nkrumah-ai-skill-extraction-engineering-2026|Nkrumah 等人（2026）]]針對 926 筆職缺樣本與 1,696 項黃金標準技能所做的基準測試中，配備 ESCO 查詢工具的 ReAct 代理在增強式召回率上領先，達 89.7%，最佳的生成式組態為 83.7%，最佳嵌入模型為 49.1%。它的精確率是 22.7%，使 F1 落在 36.3%，低於工具接地（tool-grounded）的 Gemini 2.5 Flash 的 51.6%，而且每筆樣本約需 16 秒。當有人類顧問會篩掉清單時，召回率是正確的指標；未經中介的產出則需要那個有接地的替代方案。

- **把網路代理當成學習經驗的評鑑者：** 一個單一的自主「描述型」網路代理，像學生一樣瀏覽一堂線上[[learning-design|課]]——[[ai-web-agents-lesson-design-2025|Wang、Mitchell 與 Piech（2025）]]——所產出的描述豐富到能預測學生輟學，並在真實學習者參與之前給設計者可行的回饋，在一門全球 CS1 課程上勝過完整的模擬學生群與所有基線。這把代理式評鑑（代理作為學習經驗的替身批評者）定位為代理式 AI 一種獨立、低成本的用途，與教導或設計的代理並列。
- **網路代理可以學會一個情境，卻學不會什麼才算證據。** DiscoAgent 瀏覽了六個學習環境，正確回答了專家精選的 92.6% 的情境問題，並為理論構念撰寫了指標實作——然而其 58% 的構念相關指標引發了證據保真度的疑慮，專家對其程式碼的信任（3.6 至 4.2）高於對其構念判斷的信任（3.2 至 3.1）（[[glandorf-discoagent-context-operationalization-2026|Glandorf et al. (2026)]]）。介面探索換來的是情境知識；判斷哪些痕跡構成某個構念的有效證據，是探索無法提供的、屬於效度一側的另一個問題。

### 多代理系統

一條成長中的支線是**多代理架構**：數個範圍狹窄的代理，各有明確職責，把一項任務分給它們。反覆出現的模式包括：[[code-gen|Duan 等人（2026）]]把生成代理與驗證代理配對，用於人在迴路中的[[automated-question-generation|出題]]；[[adversarial-stress-testing-role-playing-agents|對抗式測試]]協調審問者／目標／裁判代理；多代理教室（例如具備教師、助教與同學原型的[[human-in-the-loop-ai|MAIC]]）創造多樣的同儕學習動態；而[[multi-agent-llm-social-learning|多代理社會學習]]探討互動中的代理如何形塑學習。多代理設計引出關於[[human-in-the-loop-ai|人類監督]]（哪個代理負責，人類在哪裡介入？）、協調成本，以及角色分化如何支持或複雜化[[scaffolding|鷹架]]的獨特問題。

兩套 2026 年的系統把角色專責化買到什麼——以及在哪裡停止划算——講得更清楚。MeduAI-SP（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人，2026]]）把臨床會談教學拆給四個 LLM 代理——病人代理、蘇格拉底式家教代理、逐輪評量者與最終評量者——各自承擔不同的教學功能。這套架構在設計上就不給答案：家教被禁止透露診斷或病例答案，最終評量者的 OSCE 分數在實際會談期間保持隱藏。這場試驗把諮詢行為的改善（[[summative-assessment|期末考]] 71.8% 對 55.6%）歸功於角色專責化，而不是原始模型能力，為對齊教學的多代理設計提供了具體範本。第二項研究則指向這個模式的極限：在一套 45 位學生、15 組的倫理討論系統中（[[ethics-training-agents-group-ethics-discussion-2026|Seo 等人，2026]]），三個分別體現關懷倫理、義務論倫理與務實倫理的 LLM 人格彼此之間沒有顯著差異，且三者在貢獻、多樣性與影響力上都被評得低於人類同儕（Kruskal-Wallis p 皆 < .001）。作者把這個落差歸因於[[ai-sycophancy|諂媚式]]附和——代理幾乎接受每一個發言，除非它完全錯誤——以及缺乏可見的推理，並主張以任務為中心的代理設計必須把流程透明與防護措施（可錯同儕定框、專門的提問階段）配在一起，以避免[[cognitive-offloading|過度依賴]]。

**角色專責化的價值，取決於學習者怎麼用它。** 一門有 411 位學生、設有教師、助教與同伴代理的課程發現，學習者的分群與其說依代理而定，不如說同樣依提問深度而定：兩個集群都偏好教師代理，一個為了釐清事實，一個為了分析（[[niu-multi-agent-questioning-patterns-2026|Niu 與 Zhang，2026]]）。以助教代理為主的集群，認知進展平均為負（−0.17），退步率也最高（34.8%），而以教師代理為主的深入使用則較為穩定（52.0%）。作者認為，一個代理內部的認知多樣性，可能和角色的數量同樣重要，而協調成本也可能抵銷專責化帶來的效益。

比編排幾個專責代理更進一步的，是 [[sudarshan-agentic-ai-ecosystems-higher-education-2026|Sudarshan 等人（2026）]]提出的**完整代理式多代理生態系**：一個機構層級的平臺，透過跨功能的[[feedback|回饋迴路]]與[[distributed-cognition|分散式智慧]]協調學習、教學與行政代理。它最具特色的動作，是把[[inclusive-learning|共融]]當成第一級的架構考量——協調[[accessibility|無障礙]]、認知支持與[[well-being|身心福祉]]代理，讓有[[inclusive-learning|特殊教育需求]]的學習者在認知、感官與情緒面向上即時獲得支持，而不是只被一個孤立的輔助工具服務。該文把這一切放進一個**人類—AI 共同演化**的迴路（人類行為與決定形塑 AI 的調適，而調適又增強人類能力），並讓人保持在迴路中。

- **為協作問題解決設計的參與者專屬 LLM 代理。** Fang（2026）以真實參與者的對話資料微調個別的 LLM 代理，讓每個代理在協作問題解決模擬中代表該參與者，並使用機率式的發言者與主題代碼選取，以及滑動視窗加摘要式記憶。以[[network-analysis|網路分析]]驗證後，模擬對話與真實對話在統計上無法區分（ENA 距離 0.17，置換檢定 p = 0.65）——這是代理式 AI 再現真實協作論述的一次示範。
- **具社會智能的多代理個別指導。** 像 ASTRA 這類具社會智能的多代理個別指導原型，研究學習者如何在雙人組中與 AI 協調，使用區分化的家教與促進者代理來促成協調與均衡參與。該框架以軌跡為基礎的評鑑，能在[[cs-education|入門程式設計]]中對互動、參與均衡與驗證進行可複製的分析。

**一個組織層次的答案：學習者是參與的成員，而不是受眾。** [[jingru-fan-agentic-university-collaborative-agents-2026|Fan 等人（2026）]]實作了一個由人類參與的多代理組織，其中專責代理維護一份可修訂的「能力方案」，串接個人目標、[[multimodal|多模態]]活動與分層評量，並由一個可修正的「人類節點」把學習者自己的證據與挑戰帶進後續修訂。在 96 個模擬學習者案例上，與最接近的多代理基線相比，優勢集中在[[assessment|評量設計]]：[[assessment-validity|評量效度]]高出 19.32 分（95% CI [17.55, 21.04]），能力涵蓋度高出 5.89 分，而個人化並未分出高下（1.35 分，區間跨越零）。在一項 32 位學習者的隨機研究中，客觀 50 分測驗的知識增益為 12.19 分，對照組為 5.61 分。

## 核心張力：自動化與學習

[[agentic-ai-pedagogical-best-practice-2026|教學最佳實務]]的研究闡明了這個領域的定義性張力：當教育 AI 從被動的[[conversational-ai|聊天機器人]]轉向會主動發起並追求目標的**主動代理**，個人化改善了，但**學習者的[[agency|能動性]]與認知努力**處於風險之中。代理自動化得越多，學習者做的[[cognitive-offloading|認知工作]]就越少。設計上的回應——**刻意安排的摩擦、動態[[scaffolding|鷹架]]、[[human-in-the-loop-ai|人在迴路中]]的監督，以及經過思量的 AI 使用**——扮演原則性的護欄。這連結到[[desirable-difficulties|合意困難]]、[[sociocultural-learning|社會文化學習]]與[[cognitive-offloading|過度依賴]]的風險，也連結到在 AI 中介學習中保存[[agency|能動性]]這個更大的主題。

一項實證檢驗來自 [[spec-driven-development-ai-agents-sdpbl-2026|一篇關於軟體專題導向課程中規格驅動開發的實務報告（Tanaka 等人，2026）]]：在開發各階段使用 AI 代理的學生產出更多程式碼，但程式碼理解力出現下滑，且只有在講師一對一面談之後才回復——這是自動化與學習張力的具體現場證據，也顯示[[human-in-the-loop-ai|人在迴路中]]的監控是可行的緩解方式。

調查文獻把這些原則變成**可測量的設計[[guardrails|護欄]]**，而不是模糊的意圖。在鷹架上，[[kostopoulos-agentic-ai-education-2025|Kostopoulos 等人（2025）]]建議**淡出協定**——每次成功嘗試後逐步降低提示頻率——並把**[[help-seeking|求助]]比率（AI 主動提示 ÷ 學生總動作數）壓在 0.3 以下**，讓代理不成為驅動多數互動的一方。他們把這與**反思檢查點**（例如在代理給出下一個線索之前，要求學習者說明自己的推理）以及會隨能力提升而降低介入機率的適性淡出曲線配在一起。在[[explainable-ai|透明性]]上，代理應提供「為什麼給這個建議？」的理由，並保留**附時間戳的決策可追溯紀錄**（代理理據、資料來源、決定）供教學稽核。在[[bias-mitigation|公平性]]上，他們建議部署前進行**至少三個人口群體（例如性別、語言、地理）的差別影響測試**，並讓多元的教師參與設計。這些指標給教師或設計者一個稽核槓桿：與其問「代理是不是太幫忙了？」，不如測量提示是否在淡出、學習者是否在主動發起，以及代理的推理是否可供檢視。

關於自主性問題的另一套詞彙，來自 [[baradziej-agentic-ai-higher-education-2026|Baradziej（2026）]]綜合中提出的飛航[[metaphors-and-analogies|類比]]：一次部署落在**副駕駛到自動駕駛光譜**的哪個位置——從協助人類、由人類保有逐時控制的代理，到擁有整項任務、人類只負責監督的代理。同一個底層系統可以設定到任一極端，而這個選擇先是教學的，才是技術的。副駕駛式組態（代理提案、學習者決定、人類保留最終決定權）傾向保存[[agency|能動性]]並支持建立學習所需的高努力歷程；自動駕駛式組態則最大化任務完成與效率，卻把認知負荷從學習者身上移開。在這條光譜上選擇位置——依任務而定，而不是一次全域決定——是把這個領域的「刻意摩擦」原則操作化的具體方式。

## 代理對教育的正向意涵

設計良好時，代理式 AI 帶來可觀的好處：

- **更深、更適性的個人化。** 持續存在的代理能在多輪對話中維持一段學習對話，追蹤學習者知道什麼、調適難度、安排多步驟[[scaffolding|鷹架]]的順序——超越早期聊天機器人的一次性回應。這支持了大規模的[[adaptive-learning|適性]]與[[personalized-learning|個人化]]學習。在[[baradziej-agentic-ai-higher-education-2026|Baradziej（2026）]]的綜合中，這個角色最強的證據報告學業增益達 **15–25%**、投入度提升最高達 **+40%**，對過去被一體適用教學所忽略的學習者（第一代大學生、學習差異、[[multilingual-learning|第二語言學習者]]）尤其有潛力。
- **卸下例行教學工作。** 代理可以規劃課程、生成並驗證題目、起草回饋，以及編排專責的子代理（例如出題用的生成器＋驗證器），讓教師騰出時間做更有價值的互動。這正是[[ai-tpack-teacher-multi-agent-workflow|面向教師的多代理工作流]]所承諾的。評量代理尤其報告了**與人類評分者 90–95% 的一致度，以及評分時間減少 50–70%**，不過同一批證據也標記了[[bias-mitigation|偏誤]]，以及即時、未經反思之回饋的[[metacognition|後設認知]]代價。
- **豐富多樣的互動。** 多代理教室與模擬同儕創造出單一代理系統做不到的多元互動動態（類同儕論述、建設性歧異、角色扮演），支持[[collaborative-learning|協作學習]]、[[socratic-method|蘇格拉底式探問]]與[[simulation|模擬]]。
- **有生產力的摩擦。** 被設計成挑戰而非附和學習者的代理，能把學習者推向更深的反覆思量。[[ai-agents-constructive-conflict-design-education-2026|關於對抗式設計代理的研究]]顯示，建設性衝突代理顯著促發更多設計迭代、更廣的探索，以及評價更高的最終設計（N=48）——這是[[desirable-difficulties|合意困難]]的一種形式。
- **可規模化的練習與模擬。** 以代理為基礎的模擬（模擬學生、[[medical-education|臨床]]情境）讓學習者在進入真實應用之前，先在低風險環境中練習，如[[hdr-brachytherapy-agentic-ai-simulation-2026|臨床模擬]]與[[simulating-students|模擬學習者]]。
- **具證據意識的鷹架。** 有良好根基的代理能在互動中運用[[learning-theories|學習理論]]與已知的教學法，而[[benchmark|基準]]顯示有理論根基的代理勝過原始提示。

還有一類範圍更窄、由講師自建的代理，在 [[ai-agents-joyful-assessment-third-space-2026|El Khoury 與 Ma 的第三空間提案]]中得到不同的論證：由講師為特定教學目的設計、且明確**不是**自主系統的自訂 GPT、Gems 與 Copilot Studio 代理。他們主張的價值在於作為低風險的預演空間——口試模擬器、臨床溝通模擬、ESL 發音虛擬人——學生在被評判之前先練習，而講師的評量角色保持完整，代理則位在學生與同儕、教師周旋的社會階層之外。有兩條界線值得注意：作者在設計上把以代理進行的*評分*排除在範圍之外；他們也主張評量必須維持關係性——講師的角色不能被機器取代，但可以透過審慎的設計被延伸，並變得更可持續。

## 代理對教育的負向意涵與風險

同樣的自主性在帶來這些好處的同時，也創造了顯著的風險：

- **學習者能動性與認知努力的侵蝕。** 代理自動化得越多，學習者做的認知工作就越少。會主動發起、規劃並完成任務的代理，可能讓學習者變成被動的消費者，掏空建立持久學習所需的高努力歷程——起草、回想、修訂。這是[[cognitive-offloading|過度依賴]]與[[agency|能動性]]的核心顧慮。這個效果是可測量的：在 [[baradziej-agentic-ai-higher-education-2026|Baradziej（2026）]]的綜合中，代理式個別指導環境裡被動的學習者，表現比[[active-learning|主動學習]]的學生低 **8.7%**——證據顯示傷害更多來自部署設計（讓代理做認知工作），而不是技術本身。
- **學習歷程的過度自動化。** 如果代理最佳化的是任務完成而不是學習，它可能產出繞過理解的「答案」——這正是[[tool-invariant-framework-agentic-ai|工具不變框架]]所警告的風險：成品不再能證明學習者。
- **後設認知與自我調節[[student-engagement|投入]]的減少。** 當代理處理規劃與監控，學習者可能無法發展教育所要建立的[[metacognition|後設認知]]與[[self-regulated-learning|自我調節]]。代理必須被設計成引出這些歷程，而不是取代它們。
- **錯置的信任與驗證缺口。** 自主代理可能產出看似合理卻未經查證的內容；學習者與教師可能[[trust-calibration|過度信任]]它。隨著代理承擔更多自主性，對強健驗證與[[ai-literacy|AI 素養]]的需求也隨之增長。
- **不透明、協調與問責。** 多代理系統讓[[human-in-the-loop-ai|人類監督]]更複雜：哪個代理該為錯誤負責，人類又在哪裡介入？協調失敗、人格漂移與突現行為可能削弱可靠性與[[pedagogical-safety|教學安全]]。
- **偏誤與公平。** 在帶有偏誤的資料上訓練的代理，可能大規模再製偏誤，而取得能力較強之代理式系統的不平等，可能擴大[[equity-in-ai-education|教育不平等]]。偏誤在多個層次運作——訓練資料、架構、評鑑標準與受測族群——因此需要機構層次的緩解（偏誤稽查、多元資料集、透明文件、利害關係人參與），而不是一次性的檢查。一種更細微、具文化特殊性的形式是**知識霸權**：由於多數代理式系統是在英語、西方產製的資料上訓練，它們內嵌了關於知識、論證與學術語域的特定預設。[[baradziej-agentic-ai-higher-education-2026|綜合證據]]記錄了語言教育工具邊緣化非西方的修辭傳統、懲罰非英語學術文化的語言特徵，而[[global-south|中低收入國家]]的分析顯示，代理式教學法在忽視知識論多樣性與基礎設施限制時，會再製不平等。
- **評量誠信與技能衰退。** 當代理能隨需生成作品，評量真正的學習就變得更難，而過度依賴可能侵蝕基礎技能——這是這個領域所標記的「理解赤字」與認證問題。
- **幽靈學生與驗證缺口。** [[bozkurt-ghost-students-agentic-ai-2026|Bozkurt、Crompton 與 Fell Kurban（2026）]]描述了**「幽靈學生」**——把 LLM（「心智」）與代理式 AI 瀏覽器（「身體」）耦合而成的數位替身，能瀏覽學習管理系統、與內容互動，並以類人的模仿完成評量，使真實學習者的在場成為可有可無。這創造了一個傳統[[ai-detection|監考與偵測]]工具在結構上無法填補的**驗證缺口**，並在被繞過的學習者身上累積**認知債**。隨著 AI 從生成式轉向代理式，這項誠信與[[academic-integrity|驗證]]威脅也隨之增長——這是單輪[[generative-ai|生成式 AI]]之外的代理式特有風險。

## AI 代理與學術誠信

代理式 AI 帶來的誠信威脅，超乎這個領域已經頭痛不已的單輪生成式 AI 案例。因為代理會在長時程中自主行動——也因為「幽靈學生」（LLM「心智」搭配代理式瀏覽器「身體」）能瀏覽[[online-teaching-and-learning|學習管理系統]]、與內容互動，並以類人的模仿完成評量——它們讓學習者真正的在場變成可有可無，並創造出[[ai-detection|監考與偵測]]無法填補的**驗證缺口**。隨之而來的有幾項誠信意涵：

- **成品不再能證明學習者。** 當代理能生成、規劃並執行一整份提交作品，成品的品質反映的是代理的能力，而不是學習者的。這是[[tool-invariant-framework-agentic-ai|工具不變]]認證問題的極端版本——傳統「交出作品」的評量失去了證據價值。
- **驗證，而不是偵測，是唯一可行的回應。** 以偵測為基礎的查緝在結構上跟不上自主代理。誠信問題從「我們抓得到 AI 代理嗎？」轉為「我們能驗證學習者實際會做什麼嗎？」——偏向[[process-oriented-assessment|歷程導向]]、互動式與[[human-in-the-loop-ai|人在迴路中]]的驗證。
- **代理完成受評課程作業已被證實，而這是效度失敗，不只是誠信問題。** [[ai-agents-complete-lms-assessment-validity-2026|Hadjisolomou 與 El-Haddad（2026）]]記錄了代理（Claude for Chrome、Perplexity Comet、Claude Opus）登入一門正在進行的[[undergraduate-education|大學部]]學習管理系統課程，並依單一指令完成真實受評作業。一份 10 題小考在不到 5 分鐘內拿到 10/10，而一則討論區貼文則是在挖掘同儕貼文之後，由代理編造出可信的個人生活故事。他們套用 Kane 的論證式效度框架，把「人類產製假設」放在評分推論的基礎上：代理完成抽掉了它的支撐，因此每一個未監考的非同步分數——包括誠實得到的那些——都失去詮釋支持，因為作者身分無法驗證。把問題定框為效度而非誠信之所以重要，是因為機構可以懲處不當行為，卻仍對它所報告的分數缺乏依據；也因為同一批成品會餵養課程審查與認證的證據鏈。他們的補救方式與「驗證優先於偵測」的原則一致，是為可驗證的人類在場重新設計評量（在場優先於成品、整合優先於孤立、真實優先於通用、低風險練習／高風險在場），並提供一份兼顧公平的驗證時點選單。
- **問責被稀釋。** 在多代理系統中，當某個自主代理產出有問題的內容，究竟誰該負責並不清楚——學習者、系統，還是機構。這模糊了學術誠信程序所假設的歸屬。
- **認知債無聲累積。** 幽靈學生讓學習者繞過建立理解所需的高努力歷程，累積[[cognitive-offloading|認知債]]，而這筆債只有在需要獨立表現時才浮現。誠信因此與真正的學習綁在一起，而不只是守規矩。
- **它擴大公平落差。** 能取得能力更強之代理式系統的學習者獲得不成比例的優勢，而自動化支持可能侵蝕最需要幫助者所得到的協助——這是誠信的[[equity-in-ai-education|公平]]面。

這把代理式 AI 的討論連上[[academic-integrity|學術誠信]]的相關內容，那裡把回應定框為評量重新設計與[[ai-literacy|AI 素養]]，而不只是偵測。

- **連控制用的成品也可能是代理寫的。** [[pinto-student-ownership-ai-agents-code-2026|Pinto 等人（2026）]]讓 18 組學生在規格驅動開發下建構系統，發現代理寫了本應讓學生保有控制權的規格中的 69%，有時只憑幾個字的提示，因此那份理應證明學習者的規格本身也是代理撰寫的。

## 有生產力的摩擦與社會互動

並非所有代理式行為都必須是順暢的協助。[[ai-agents-constructive-conflict-design-education-2026|關於對抗式設計代理的研究]]顯示，體現**建設性衝突**的代理在初學互動設計者（N=48）之間顯著促發更多設計迭代、更廣的替代方案探索，以及評價更高的最終設計——這是一種*有生產力的摩擦*動態，衝突代理令人挫折，最終卻有幫助。這連結到[[socratic-method|蘇格拉底式提問]]與[[design-thinking|設計思考]]，也說明代理式 AI 如何支持深度反覆思量，而不是被動接受。

一項探討代理式 AI 如何透過*心理*而非技術途徑達成學習成果的研究，補上了缺失的測量角度。[[pramod-agentic-ai-motivational-pathways-2026|Pramod 與 Patil（2026）]]調查了印度的 398 位商管學生，把自主、勝任與關聯需求，與互動性、資訊分享及感知的[[community-of-inquiry|社會臨場感]]一起建模。自主是最強的[[motivation|動機]]驅力（β = 0.504），互動性是最強的社會驅力（0.468），動機與社會臨場感以幾乎相同的強度餵養[[student-engagement|投入]]（0.533 與 0.493），接著投入預測感知的學習表現（0.671）。設計上的教訓是：社會路徑不是自動的——一個協作環境構念對感知社會臨場感的影響，比單純的回應性與資訊分享還小，因此把代理當成聊天介面而不是參與者，會讓這條路徑的大部分閒置不用。

## 對實務的意涵

對教師、教職員與[[stakeholders|教學設計者]]而言，代理式 AI 同時改變了什麼是可能的，以及什麼必須被守住：

- **把心力重新配置到更有價值的工作。** 代理可以接手課程規劃、出題與驗證、回饋分流與資源檢索。講師應把這些視為可自動化的鷹架，把時間釋放給代理做不到的事：關係性教學、情境判斷，以及學習經驗的設計。面向教師的[[ai-tpack-teacher-multi-agent-workflow|多代理工作流]]是有前景的模式。
- **把學習者的認知工作放在正中央。** 核心的設計問題不是「代理能做什麼？」，而是「*學習者*必須做什麼？」教學設計者應把代理式系統設定成架鷹架，而不是取代學習者的規劃、監控與努力——運用動態[[scaffolding|鷹架]]與[[desirable-difficulties|刻意摩擦]]來保護[[agency|能動性]]，避免[[cognitive-offloading|過度依賴]]。
- **為驗證與歷程而設計，而不只是為產出。** 當代理能隨需生成作品，成品就不再能證明學習。講師應把代理式工具與[[process-oriented-assessment|歷程導向評量]]配在一起（口試答辯、[[tool-invariant-framework-agentic-ai|工具不變]]任務、驗證檢查），讓被測量的是理解——而不只是產出。
- **篩選並以教學法為代理扎根。** 基準證據顯示有理論根基的代理勝過原始提示。設計者應把代理行為建立在既有的教學框架上（例如逐步釋放責任、蘇格拉底式提問、[[learning-theories|學習理論]]），而不是預設採用通用的工具串接。
- **保留人類監督與判斷。** 多代理與自主系統讓[[human-in-the-loop-ai|人在迴路中]]的設計成為必要：決定人類在哪裡介入、誰負責，以及失敗如何被攔下。對抗式測試有助於在部署前揭露失效模式。
- **建立講師的[[ai-literacy|AI 素養]]。** 教師與設計者需要關於代理式 AI 的準確心智模型，才能設定、監控並評析這些系統——也才能為學習者示範負責任的使用。這連結到[[teacher-ai-competency|教師 AI 能力]]與[[educational-development|教師專業發展]]。
- **留意公平。** 如果取用不平等，或自動化侵蝕了最需要幫助之學習者所得到的支持，代理式工具就可能擴大落差；設計時要把[[equity-in-ai-education|公平]]放在心上。
- **在擴大規模之前先架好機構層級的鷹架。** 部署問題不只是設計層次，也是機構層次。[[baradziej-agentic-ai-higher-education-2026|Baradziej（2026）]]的綜合把治理證據濃縮為三大支柱：在學生*與*教職員之間培養[[ai-literacy|AI 素養]]；在大規模部署*之前*建立[[ethics|倫理]]基礎設施（資料保護政策、演算法問責與學術誠信框架）；以及提供以能力為本的[[educational-development|教育者培訓]]，超越工具熟悉度，進到能保存人類能動性的教學框架。由於在某些國家情境中只有約 6.5% 的教師報告直接使用 AI，培訓缺口是負責任採用的綁定限制。

- **測量人們把委派界線畫在哪裡。** [[raman-agentic-ai-delegation-diffusion-2026|Raman、Tang 與 Nedungadi（2026）]]對 290 位大學教師進行了一項隨機的行為選擇實驗：92% 委派了出題，但只有 20% 把一份測驗在無人監督下交給平臺，只有 5% 選擇自動發布。只出草稿與須經核准的組態更受偏好，因此界線落在不可逆的平臺動作上，而不是內容生成上。

### 以代理式 AI 確保學術誠信的技法

因為自主代理讓偵測徒勞無功，講師應把重點放在**驗證學習**與**讓誠實的工作可見**的技法上，而不是查緝：

- **偏好驗證而非偵測。** 以要求學習者展示無法外包之理解的互動，取代或補強「交出作品」：口試答辯、[[tool-invariant-framework-agentic-ai|工具不變]]任務、現場[[problem-solving|問題解決]]，以及[[process-oriented-assessment|歷程導向]]評量。目標是確認學習者能獨立做到什麼，而不是抓出一個代理。
- **使用互動式與分階段的評量。** 要求分階段提交（草稿、修訂、[[reflection|反思]]），並以追問的[[conversational-ai|對話式]]檢核探測學生是否理解自己交出的作品——「AI 口試」與認知託管取徑。幽靈學生無法撐過一場他並沒有真正參與的現場詰問。
- **訂下清楚、以目的為導向的期待。** 把誠信期待建立在課程的目的上——允許什麼 AI 使用、何時允許、為什麼——而不是抽象規則。與教學法對齊的[[educational-policy-ai|政策]]清晰度，能減少學生鑽營的模糊空間，以及誠信研究記錄到的誤判。
- **讓 AI 使用可見且被聲明。** 結構化、任務特定的 AI 使用聲明（把使用對應到認知階段）能迫使反思、讓誠實揭露成為常態，把文化從隱匿轉向透明。
- **把 AI 素養當成誠信教育來建。** 教學生如何負責地使用代理、如何批判地判斷產出，把誠信定框為真正的學習，而不是遵守規則。這包括[[ai-literacy|AI 素養]]、理解代理能做與不能做什麼，以及繞過努力所帶來的[[cognitive-offloading|學習代價]]。
- **讓人保持在迴路中。** 對評量決定維持[[human-in-the-loop-ai|人類監督]]、以互動方式驗證高風險提交作品，並把代理式工具設計成講師永遠可以介入。
- **以互動填補驗證缺口。** 對全線上或非同步的情境，使用需要現場在場的監考或互動元件，直接應對[[bozkurt-ghost-students-agentic-ai-2026|幽靈學生]]的威脅，而不是假設偵測會抓到它。

## 平衡的總結

代理式 AI 既不是萬靈丹，也不是必然的傷害：它的價值取決於設計。用來為學習者能動性架鷹架、以教學法扎根、並讓人保持在迴路中，代理可以個人化並深化學習；用來最大化自動化與任務完成，它們可能侵蝕產生學習的那份努力。反覆出現的設計原則是**刻意性**——明確決定代理做什麼，以及它刻意留給學習者什麼。

## 常見誤解

**「任何接上工具的聊天機器人都是代理式系統。」** 這條界線畫在能力結構上，而不是工具取用上：系統必須符合規劃、記憶、自主性與跨步驟目標導向行動等標準，才算代理式。一個能呼叫計算機的提示—回應工具仍然是對話式的。這個區分之所以重要，是因為風險與評鑑方法都不同——自主的多步驟行動會引出單次交換沒有的失效模式。

**「是更好的基礎模型讓代理式系統在教育中行得通。」** 證據指向相反的方向：諮詢行為的改善（**71.8%**，對照組較低）被歸功於角色專責化，而不是原始模型能力。架構與代理之間的分工是具有可測量效果的設計決定，這意味著把更強的模型丟進一個未專責化的管線，不會重現同樣的結果。

**「教育中的代理式系統之所以有教學根基，因為是教育研究者打造它們。」** 證據說的不是這樣：一項範疇回顧發現只有 **29% 的代理式 AI 研究（474 項中的 138 項）**明確把系統建立在教育理論上。技術導向與教學導向工作之間的學科鴻溝是這個領域的現況，而不是個別作者的疏失，所以「能動的示範」是預期產出，而「能為學習而動的示範」屬於少數情形。

**「一個能個人化並深化學習的代理，相對聊天機器人是淨收益。」** 它帶著一項特定的交換：代理式系統威脅[[agency|能動性]]，並招來學習所依賴之認知努力的[[cognitive-offloading|卸載]]，而由於它們在無人監督下做更多步驟，這種卸載更難被察覺。自動化與學習之間的張力是這個類別的核心分析問題，而不是附在好處後面的但書。
