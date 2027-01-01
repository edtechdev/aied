---
connected_resources: [liascript, code-viva]
title: 電腦科學教育
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/cs-education"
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
foundations: [ai-literacy, computational-thinking]
technology: [generative-ai, llm, prompt-engineering]
assessment: [automated-assessment]
discipline: [stem education, cs education]
level: [higher ed, k 12]
confidence: high
connected_concepts: [computational-thinking, vibe-coding, stem-education, information-technology, automated-assessment, prompt-engineering, ai-literacy, agentic-ai, curriculum-design, human-ai-collaboration, higher-ed, k-12, educational-robotics, game-based-learning, generative-ai, intelligent-tutoring, cognitive-offloading, teacher-education, professional-training, ai-education, collaborative-learning, prior-knowledge, scaffolding, assessment-validity]
connected_articles: [shakil-code-commits-complexity-genai-2026, mihaylova-llm-feedback-live-programming-course-2026, kumar-genai-computing-education-systematic-review-2026, vibe-coding-writing-cs-achievement-2026, tutortrace-learner-behavioral-states-2026, code-review-genai-cs1, dura-llm-cs2, reshaping-cs-education-genai, ase-26-agentic-software-engineering-curriculum, test-driven-ai-assisted-learning, genai-oop-programming-assessments-2026, trust-reliance-ai-education-2026, constructing-epistemic-ai-literacy-student-ai-co-programming, chatgpt-teachable-agent-programming-lbt-2024, llm-programming-support-governance-cs-education, conversational-agents-novice-programmers-scoping-2025, debugtracker-classroom-debugging, llm-automated-grading-programming-comparison-2026, ai-generated-traces-novice-programmers, student-misconceptions-conditionals-loops-taxonomy, jost-llm-programming-education-learning-outcomes, genai-meta-analysis-programming-learning, golrang-propact-pair-programming-2026, critical-engagement-code-completion, suacode-african-students-motivations, cross-cultural-student-perceptions-genai-computing, neurodivergent-computing-students, microbit-robotics-machine-learning-teacher-training-2026, computational-thinking-educational-robotics-secondary-2026, roboblockly-conversational-block-robotics-ct-2026, edusim-llm-robotic-simulation-education-2026, llm-computational-thinking-physics-2026, student-ai-inquiry-types-cs2-2026, chatgpt-qiskit-homework-autogradable-2026, llm-adaptive-programming-error-explanations-2026, soft-barriers-copying-ai-programming-2026, zhang-ml-student-progress-programming-2026, spec-driven-development-ai-agents-sdpbl-2026, student-reception-genai-analogies-computing-2026, milicevic-socratic-trap-strategic-misconceptions-2026, humble-prompt-injection-ai-grading-red-team-2026, algorag-rag-theoretical-cs-education-2026, llms-unplugged-teaching-resources-2026, instructional-governance-design-computing-education-2026, judgment-centred-software-engineering-education-2026, llm-graders-computer-science-exams-2026, student-llm-use-cs-subfields-2026, educator-guided-llm-pedagogical-agent-2026, socraticrepair-program-debugging-2026, browser-sized-agents-slm-webllm-tutor-2026, novice-se-students-oversight-genai-2026, porcaro-ai-grading-benchmark-2026, porcaro-ai-grader-reliability-2026, yalwa-genai-programming-education-sustained-use-2026, database-education-tools-genai-era-2026, misconceptions-cs-mental-models-code-completion-2026, aishy-genai-help-seeking-computing-2026, wu-curriculum-grounded-rag-programming-rct-2026, du-code-similarity-ai-programming-2026, frochte-ml-curriculum-census-2026, bringula-llm-programming-pedagogy-2026, albadarin-evaluating-effect-generative-assisted-debugging-2026, ak-use-generative-database-courses-role-2026, baig-chatgpt-computer-programming-education-current-2026, strang-student-limiting-artificial-intelligence-graduate-2026, oh-ai-co-educator-verification-ml-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **電腦科學教育** —— 電腦[[science-education|科學教育]]是這批文獻中研究量最大的 STEM 子領域，得益於 AI 工具與程式設計任務之間的自然契合。程式碼生成、除錯協助與自動化程式碼審查是其主要的 AI 應用。由於學生所學的正是他們所使用的工具，電腦科學教育正處於關於 AI 素養、課程重新設計、代理式軟體工程，以及真正學習與[[cognitive-offloading|過度依賴]]之間界線等辯論的核心。

## 值得思考的問題

- 如果 AI 現在能寫出通過真實程式設計考試的程式碼，學生還應該學會親手做什麼——而課程又該停止教什麼？
- [[research-methods-aied|研究]]發現，對 AI 編碼助理的信任度越高，反而預測出*更差*的辨別能力——更難分辨正確與誤導性的建議。信任與適切的依賴有何不同，你又會如何教後者？
- 在學生與 AI 共同程式設計時，近 80% 的互動依賴外包答案這類非學習策略，只有約 1/9 展現深度的知識論[[student-engagement|投入]]。為什麼在 AI 隨手可得的情況下，真正的學習很少自然發生？
- 一個能力過強的[[learning-by-teaching|教學式學習]]代理人反而削弱了學生的除錯練習。你會刻意讓 AI 家教出錯嗎——若會，又該怎麼做？
- 隨著 AI 自動化實作，課程正從撰寫程式碼轉向驗證與指揮 AI 生成的產出。這要求哪些新能力，而轉變過程中又可能失去什麼？
- 學生正在打造自己使用的工具。既是 AI 的建造者又是使用者，如何改變他們對 AI 極限——以及 AI 倫理——應有的認識？

## 引言

### AI 在電腦科學教育中的應用

- **程式碼生成與補全：** [[code-review-genai-cs1|CS1 程式碼審查]]、[[dura-llm-cs2|CS2 的 DURA]]與[[prompt-problems-nl-programming-mistakes|自然語言程式設計錯誤]]檢視學生如何用 AI 生成程式碼，以及從中學到什麼。
- **面向新手的對話式代理人（[[meta-analysis-systematic-review|範疇回顧]]）：** [[conversational-agents-novice-programmers-scoping-2025|Barzanji & Loitsch（2025）]]梳理 23 項研究（2019 年至 2024 年 6 月），探討用於新手程式設計者的[[conversational-ai|對話式代理人]]，記錄了從規則式聊天機器人轉向以[[llm|LLM]]與[[rag|RAG]]為基礎的代理人（其中[[rag|檢索增強生成]]降低[[hallucination-risk|幻覺]]風險），以及個人化教學支持（例如 InfoBot、ProbSol-Bot、Lint Bot、Profe Alex）。值得注意的是，23 項研究中只有 4 項以[[learning-theories|學習理論]]為設計依據，而 23 個原型中有 17 個僅支援英文，儘管多數研究源自英語國家以外——這顯示未來入門程式設計的對話式代理人設計在[[pedagogy|教學]]依據上偏弱，並存在包容性落差。
- **除錯支援：** [[debugtracker-classroom-debugging|除錯工具]]、[[chat-debugging-human-ai-collaboration-circuits|人機協作除錯]]與[[golrang-propact-pair-programming-2026|二人結對程式設計建模]]運用 AI 辨識與修復錯誤。
- **一次真實課程部署發現，可操作的變數是提示長度，而非模型選擇。** 在一門入門網頁開發課程中連續進行三次部署（o3-mini、GPT-5-mini 與 GPT-5.5，分別記錄 79,438、83,374 與 10,420 次提交），在多項比較中提示與較佳的立即結果相關。較長的訊息預測下一次提交的正確性較差、嘗試次數更多且重新提交更慢；在前幾個專案步驟收過提示的學生，完成最後一步的比例也較低，為 95.6% 對 98.1%（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova 等，2026]]）。
- **瀏覽器內建的工具增強型家教，是這個領域正在收斂的架構。** 一個工具增強型 SLM 設計，將小型微調規劃器（1B–7B）與四項確定性工具——程式碼執行器、測試執行器、文件檢索器、[[knowledge-tracing|知識追蹤]]模組——放置在四層升級政策之後（先工具、裝置端 SLM、需同意才使用的雲端 LLM、教師），把教學控制從模型轉移到可稽核的政策。一個初步的約 150M 補全模型在 HumanEval pass@1 達到 10.97%，高於數個 100M–150M 的程式碼基線（[[browser-sized-agents-slm-webllm-tutor-2026|Suvernev 等（2026）]]）。
- **小型微調家教能比更大的通用模型提供更好的鷹架。** 以 1,213 段合成教學對話微調 Qwen2.5-Coder-7B-Instruct，把過早揭露解答的比例從家教發言的 7.43% 降到 1.88%，並使逐步鷹架與除錯提問的品質高於 GPT-4o，不過可靠的教學計畫生成仍是未解問題（[[socraticrepair-program-debugging-2026|Kopytskyi 等（2026）]]）。
- **自動化評量：** [[automated-grading-linux-bash-examinations-large-language-models|Linux Bash 評分]]、[[llm-automated-grading-programming-comparison-2026|大規模 18 模型評分比較]]與[[llm-intervention-design-cs-review|LLM 介入回顧]]評估自動化程式碼評量。這套流程的安全性則是另一個問題。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）]]對一項例行 AI 評分任務進行紅隊測試，發現藏在提交檔案內的指令能提高一篇不及格論文的成績，且沒有任何可見警示——某一策略在 9 次測試中 9 次成功，另一策略在 18 次中成功 17 次——這顯示評分器的穩健性應與準確性並列，納入[[assessment-validity|評量效度]]檢核清單。
- **一句話的評分提示就能讓 LLM 崩潰，而微調可以修好它。** [[llm-graders-computer-science-exams-2026|Habibullah 等（2026）]]在 171 種設定下評閱一份實作型電腦視覺考卷（570 位雙評學生），又在另外 162 種設定下評閱一份[[machine-learning|機器學習]]考卷（1,038 位學生）。一段簡短的「嚴格評分者」開場白使 17 個開放權重模型中有 14 個掉出評分區間（MAE ≥ 8），其中三個完全停止評分；損害可追溯到兩句扣留分數的政策句，而這兩句的方向並未轉移到第二份考卷（有七個模型反而進步）。一個在約 3,900 個彙整評分範例上訓練的 LoRA 適配器，使五個小型[[open-source|開放模型]]達到與人類評分者相當的水準。
- **AI 生成的學習媒材：** [[ai-generated-traces-novice-programmers|生成的動畫追蹤]]顯示，AI 生成的[[visualization|視覺化]]能協助立即學習，但必須個人化——投入程度中等的學生出現與專長反轉效應一致的表現下降。
- **[[metaphors-and-analogies|GenAI 類比批判]]作為教學資產：** [[student-reception-genai-analogies-computing-2026|Bernstein & Sibia（2026）]]把 GenAI 類比的接受度建立在 CS2 情境中：十位已完成 CS2 的學生審查針對鏈結串列與遞迴的 GenAI 生成類比，並否決結構對應失敗的映射——一個島嶼路線類比映射到環狀而非單向鏈結串列，或是以羽毛球來回對打比喻遞迴，卻沒有保證縮減的輸入，其中一位學生改提議高爾夫。該研究主張，類比批判本身就是對概念理解的檢核，使有瑕疵的 AI 類比成為可用的教學資產，而非必須過濾掉的危害，並建議把它們指派為待檢視與修補的對象。
- **[[misconceptions|迷思概念]]建模：** [[student-misconceptions-conditionals-loops-taxonomy|條件與迴圈迷思概念的分類法]]為自動化系統提供診斷新手錯誤的精確詞彙。
- **模型生成的策略性迷思概念：** [[milicevic-socratic-trap-strategic-misconceptions-2026|Miličević 等（2026）]]以 ACM/IEEE CS2023 課綱中的 35 個概念——演算法、程式語言、資料庫、網路與作業系統——建構 SocraticTrap-CS，並要求七個開放權重模型提出流暢、權威但建立在細微錯誤上的解釋。七個模型中有六個對 91% 以上的提示概念產生經專家確認的策略性迷思概念（241 個片段中 221 個，91.7%），且各 CS 領域之間沒有顯著差異；概念性錯誤占多數（概念性 66.5% 對事實性 33.5%，且沒有純粹邏輯性的錯誤），說服力與錯誤類型則隨領域而異。因此作者建議採取對領域敏感的反制措施——程式設計比重高的課程採用聚焦推理的檢查，網路課程則與協定規格交叉比對——並建議以教學上的[[trust|可信度]]而非單只正確性，來評估[[automated-question-generation|自動出題]]與 AI 撰寫的解釋。
- **[[authentic-assessment|真實性評量]]的表現：** [[genai-oop-programming-assessments-2026|Lepp & Kaimre（2026）]]顯示，2026 年的[[generative-ai|GenAI]]系統在真實的入門 OOP [[assessment|評量]]上得分高於平均學生群體，並經常在較長的程式設計任務中拿滿分，但仍在介面、抽象類別、繼承與圖像題上掙扎——這些反覆出現的錯誤模式可供教師設計評量時利用。一項 CS1 [[longitudinal-research|縱貫研究]]強化了該發現中關於能力的一面：[[student-llm-code-detection-cs1-2026|Ye 等（2026）]]測得前沿模型在實驗作業上的表現為 98.93-99.99%，學生提交則為 76.37-88.03%。
- **儲存庫活動已不同於以往。** 在 260 個專題團隊儲存庫中（十個學期，2021-2025），學期末的程式碼庫大約增至三倍，從 2021-2023 年的約 3.4 KLOC 增加到 2024-2025 年的約 10 KLOC，同時循環複雜度與錯誤處理密度上升，註解密度則持平（[[shakil-code-commits-complexity-genai-2026|Shakil、Brabrand & Denny（2026）]]）。較晚的屆別提交次數更多、總量更大，但每次提交的修改量不變——這是專案課程在把儲存庫活動視為進展證據之前，應先衡量的開發節奏轉變。
- **為高風險學生提供預測性支持：** [[zhang-ml-student-progress-programming-2026|Zhang、Jeffries & Koprinska（2025）]]顯示，以內容互動日誌特徵訓練的本質可解釋決策樹，能準確預測大規模線上程式設計課程的模組層級進度（四門 K-12 課程的準確率為 85–91%），並標記出「未提交」的輟學結果，讓教育者在模組截止前有 7–8 天的窗口可以[[teacher-role|介入]]，協助落後與失去投入的[[learners|學習者]]——與上述自動評分及流失預測的研究相輔相成。
- **理論 CS 的檢索增強支持只適合非同步學習。** AlgoRAG 在 240 秒逾時限制內回答了全部 179 道教師自編考題，平均每題 38.0 秒；其整份題組的 BLEU-4 為 0.0000，這是數學證明上 n-gram 比對的特性，而非系統失效（[[algorag-rag-theoretical-cs-education-2026|Adhikari（2026）]]）。

**以課綱為依據的 RAG 改善了入門程式設計課程的對齊度。** 在一項有 106 位一年級 Python 學生的隨機試驗中，從課程教材檢索的聊天機器人相較於標準 LLM，產生了較少的超出範圍構念（7% 對 38%），並獲得較高的專家對齊評分。學生也提交得更頻繁，程式碼正確性更高（[[wu-curriculum-grounded-rag-programming-rct-2026|Wu 與 Lee（2026）]]）。

- **採用率跟隨作業，而非子領域。** 在七項作業、211 位學生中，[[student-llm-use-cs-subfields-2026|Nizamani 等（2026）]]測得 LLM 使用率從演算法課程的 89.6% 到軟體工程課程的 15.2%，並將差距歸因於作業複雜度、可驗證性與鷹架，而非學科本身。

- **回饋可以分階段釋出，讓診斷保持隱藏。** [[educator-guided-llm-pedagogical-agent-2026|Riazi & Rooshenas（2026）]]把以產出為依據的資料庫綱要診斷，與釋出診斷的工作流程分開，由教育者撰寫各階段內容；在 383 個事件中，71.1% 的回饋達到其目標層級。
- **十七種需求錯誤類型，跨 211 個團隊清點。** 優先順序錯誤居首（81% 的學士組），而一句零樣本 GenAI 提示在範疇、使用者故事格式、優先順序與工作量上，達到或超越這些團隊的表現（[[spichkova-genai-agile-requirements-2026|Spichkova（2026）]]）。

### 程式設計教學法：從積木到具身、遊戲式學習

程式設計教育涵蓋從入門的積木式程式設計到進階軟體開發，並日益把抽象的程式碼建立在具體、可觀察的成果上。

- **積木式視覺化程式設計：** Scratch 與 Blockly 等環境讓初學者拼接圖形積木，而不必輸入文字，消除語法錯誤並使程式結構可見——對年幼學習者與控制[[educational-robotics|教育機器人]]尤其有價值。在 AI 時代，它們日益與對話式 AI 代理人結合（例如[[microbit-robotics-machine-learning-teacher-training-2026|教師培訓中的 Micro:bit + MakeCode]]、[[cstutorbench-slm-tutors|小語言模型家教]]）。
- **[[embodied-learning|具身]]積木程式設計：** [[roboblockly-conversational-block-robotics-ct-2026|RoboBlockly Studio]]結合積木式程式設計、對話式 AI 教學代理人與具身機器人執行，形成撰寫—執行—觀察—修正的反覆循環，保住學習者的[[agency|能動性]]。
- **自然語言機器人控制：** [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]]讓初學者以自然語言指令控制模擬機器人，降低機器人程式設計的門檻，且不需要低階程式碼專業。
- **機器人與運算思維：** [[computational-thinking-educational-robotics-secondary-2026|Valls i Pou]]把運算思維與[[secondary-education|中等]] STEAM 課綱中的教育機器人連結，而[[microbit-robotics-machine-learning-teacher-training-2026|師資培育研究]]主張機器人與 ML 活動應納入[[teacher-education|師資培育]]。
- **遊戲式與遊戲化學習：** [[game-based-gamified-robotics-education-review-2026|一項系統性回顧]]比較機器人教育中的遊戲式學習（適合非正式情境）與遊戲化（適合正式課堂），該領域著重入門程式設計與模組化套件。
- **專案式機器人：** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]]透過一個橫跨學期、敏捷進行的[[project-based-learning|專案]]教授機器人程式設計，處理高等教育中的理論與實務落差。
- **LLM 對[[learning-gains|學習成果]]的影響：** [[jost-llm-programming-education-learning-outcomes|Jošt 等（2024）]]與[[genai-meta-analysis-programming-learning|GenAI 與程式設計學習的統合分析]]檢視 AI 輔助工具究竟有助於或削弱程式設計成就。

### AI 時代的課程轉型

- **資料庫課程中的工具落差。** 一項針對六個公開 SQL 學習工具的檢視發現，只有一個具備整合式 GenAI 助理，也只有一個涵蓋資料操作、綱要定義與設計，因此多數練習網站只教查詢就停在那裡（[[database-education-tools-genai-era-2026|Zahorodko，2026]]）。

「學生還應該學會親手做什麼？」這個問題如今正在重塑運算學程。

- **從實作到驗證：** [[reshaping-cs-education-genai|重塑大學部 CS 教育]]主張，隨著 GenAI 自動化實作層級的程式設計、除錯與測試，課程必須轉向*理解與驗證 AI 生成的產出*，保住系統設計、抽象化與[[critical-thinking|批判性評估]]，同時降低低階實作細節的比重。這與重視評估甚於生成的[[ai-literacy|AI 素養]]架構一致。
- **代理式軟體工程作為一門學科：** [[ase-26-agentic-software-engineering-curriculum|ASE-26]]把「指揮代理人而非撰寫程式碼」正式化——教授可稽核性、脈絡工程、驗證、多代理人工作流程與 AgentOps——並把[[agentic-ai|代理式 AI]]能力定位為結構化、有鷹架的課程，而非語法掌握。
- **ML 模組的教學成果很少要求評估結果。** 一項針對德國 134 所院校 224 門入門機器學習模組的普查發現，在以產品為目標的模組中，59% 的模組沒有任何成果要求學生評估或詮釋結果，且沒有任何模組包含基線比較（[[frochte-ml-curriculum-census-2026|Frochte，2026]]）。

- **從產出到判斷：理解債與 AASEE。** [[judgment-centred-software-engineering-education-2026|Mahmoud（2026）]]主張該領域應從以產出為中心轉向以判斷為中心的模式，並把理解債——當 AI 輔助的產出超出學習者解釋、測試、修改與辯護軟體的能力時，所延遲的學習與維護成本——延伸為一種[[assessment|評量]]視角，其依據是 207 位學生的 621 份反思日誌。該回顧把 AASEE 架構精煉為五個非線性的整合層級，並以四項證據義務交叉——解釋、驗證、修改與交代——同時報告一個有條件的證據基礎。一項異質性極高（I² = 96.32%）的 STEM [[meta-analysis-systematic-review|統合分析]]在矯正出版偏差後喪失其合併效益，而分別涵蓋 76、72 與 64 項研究的綜合分析顯示短期效率增益並不會[[transfer-of-learning|遷移]]到無輔助的表現。
- **新的教學法與評量模式：** [[test-driven-ai-assisted-learning|測試驅動的 AI 輔助學習]]以每週閉卷測驗作為關卡，用[[self-directed-learning|自主]]的 AI 輔助學習取代講授，在 AI 代理人於[[human-in-the-loop-ai|人類監督]]下擴充教材生產與評分的同時，保住個別的問責。
- **[[oral-assessment|口試]]作為問責機制。** 一個專案式 AI 工程學程讓二年級學生經歷七個為期兩週的衝刺，並在需求、架構、程式設計與測試各環節嵌入 AI；在三次實施顯示單憑產出已不足以證明理解之後，該學程將個別口試列為必修，平均未修學分（ECTS）從 25% 降到 3%（[[project-based-ai-engineering-curriculum-agile-2026|Rausch（2026）]]）。
- **離線教授模型的運作機制。** 一套實務資源以不插電方式教授完整的[[llm-training-and-fine-tuning|LLM 訓練]]→生成流程——手抄的 n-gram 表格與骰子抽樣，不假設程式設計或數學背景——並報告已對約 400 位參與者實施，而投入程度要到生成階段才開始（[[llms-unplugged-teaching-resources-2026|Swift（2026）]]）。
- **什麼能預測[[vibe-coding|vibe coding]]的成功——以及該繼續教什麼：** [[vibe-coding-writing-cs-achievement-2026|一項預註冊的 CHI 2026 研究（N=100）]]探討純「無程式碼」的 vibe coding，發現電腦科學成就（r = .39）與書面溝通能力（r = .29）各自獨立預測表現。即使在控制領域通用認知能力後，CS 成就仍然顯著，且其獨特變異量約為寫作能力的兩倍。由於該環境隱藏了生成的程式碼，CS 知識只能間接發揮作用（問題分解、演算法思考）——這使 CS 的估計值成為容許編輯的 AI 輔助工作流程的*下限*。作者主張課程應把書面溝通與 CS 基礎並重，而不是把 vibe coding 視為語法掌握已被淘汰。

### AI 素養、能動性與過度依賴的風險

正因為程式設計是 AI 輔助最有力的地方，它也是失敗模式最明顯可見的地方。

- **對工具本身的迷思概念。** 在一門入門 Python 課程與一門進階設計課程的 145 位學生中，56.6% 對補全建議為何失敗抱持錯誤信念，另有 29 位認為該工具會取用其他使用者儲存的程式碼——這種心智模型讓接受建議感覺像是在請教同事（[[misconceptions-cs-mental-models-code-completion-2026|Nabid 等，2026]]）。
- **信任 ≠ 適切依賴：** [[trust-reliance-ai-education-2026|對 AI 的信任與依賴（Pitts 等）]]發現，對 AI 助理的信任度越高，在 Python [[problem-solving|解題]]過程中對正確與誤導性建議的辨別反而*越差*——並受[[ai-literacy|AI 素養]]與認知需求調節。目標是校準，而非信心。
- **機制優先的不插電運算：** 五項紙筆與分數活動讓 19 位青少年計算下一詞機率，並用自身資料建立馬可夫鏈，部分學生隨後把生成描述為依機率挑詞，而非搜尋網路（[[noh-markov-chains-unplugged-teens-2026|Noh、Morales-Navarro 與 Kafai（2026）]]）。
- **知識論 AI 素養：** [[constructing-epistemic-ai-literacy-student-ai-co-programming|Wu（2026）]]顯示，在學生與 AI 共同程式設計時，78.8% 的互動依賴非以精熟為導向的目標與不可靠策略（外包、尋求驗證），只有 11.1% 展現高度知識論投入——若無刻意的設計支持，真正的學習很少出現。

- **AI 提問狹窄且呈現生成模式。** [[student-ai-inquiry-types-cs2-2026|Amoozadeh 與 Alipour（2026）]]以 Graesser 分類法對 830 則 CS2 提示進行分類，發現在兩個場次中皆以斷言、驗證與工具性提示為主，且第一代大學生提問較少、偏向驗證，而連續世代同儕則把 AI 當作主動的解題夥伴。
- **對抗複製貼上式過度依賴的結構性介入：** [[soft-barriers-copying-ai-programming-2026|AI 輔助程式設計中複製的軟性障礙]]評估輕量的設計介入（例如阻卻盲目複製貼上 AI 產出的機制），發現它們能降低過度依賴而不封鎖 AI 輔助——這證明 CS 教育中的[[cognitive-offloading|過度依賴]]風險可以用教學設計修正，而不只是教育學習者或全面禁用。

**與聊天機器人對話的相似度不是能力不足的證據。** 在一門大學部 AI 課程中，Du（2026）把一萬六千多筆 ChatGPT 互動紀錄連結到學生的程式設計提交，發現學生的程式碼與自己助理對話的相似程度高於與同儕程式碼的相似程度；但相似度無法可靠預測課程作業或考試表現（[[du-code-similarity-ai-programming-2026|Du（2026）]]）。這項測量只是一種可能有多種解釋的行為痕跡，而非對學習的評量。
- **可教導的代理人與有生產力的練習：** [[chatgpt-teachable-agent-programming-lbt-2024|以 ChatGPT 進行教學式學習]]改善了知識增益與程式碼品質，卻因代理人能力太強而削弱了錯誤修正的練習——這是一項設計教訓：讓代理人*刻意可錯*，才能保住除錯練習。
- **輔助治理：** [[llm-programming-support-governance-cs-education|一項涵蓋 90 個系統的範疇回顧]]提出 **PEA 架構**（政策、執行、權限），用以界定與控制 LLM 輔助——這是一套比較性詞彙，可用來設計限制過度依賴的[[scaffolding|鷹架]]。
- **思考的不同面向不會同步移動。** 在一個 58 位學生的八年級資訊科技班級中，一個包裹六階段專案模式的代理人提升了 26 題[[self-report-measures|自陳量表]]上的多元觀點、整合與創造分數，而[[critical-thinking|批判性思考]]則持平，為 19.05 到 19.52。唯有在改寫提示、要求學生修補壞掉的程式碼並詢問是否同意代理人提案之後，批判性思考才出現區隔：實驗班為 20.12，對照班為 18.41；整體為 86.50 對 77.80（[[wang-teaching-agents-deep-thinking-junior-secondary-2026|Wang 等，2026]]）。

- **治理的適配，而非嚴格程度。** [[instructional-governance-design-computing-education-2026|Dickey（2026）]]提出六個面向的治理輪廓——教學依據、AI 教學權限、人類問責、學習者能動性、情境界線與評估可見度——並在七項自製工具與四套已發表的程式設計系統中顯示，同一個模型可以非常不同地分配權限與問責。真正預測能否負責任地規模化的，是治理與教學功能的*適配*，而非工具多嚴格。
- **自適應 AI 家教的行為脈絡：** [[tutortrace-learner-behavioral-states-2026|Barron 等（2026）]]提出 **TutorTrace**，一套資料集與流程，能從 AI 輔助 Python 課程（N=480）的 IDE 遙測即時計算學習者的行為脈絡。它導出一個分類法，描述 AI 查詢之前、之間與跨查詢的活動，並能判斷即將提出的查詢屬於引導式或依賴式[[help-seeking|求助]]（AUROC=.717），以及預測即將發生的查詢（AUROC=.726）；在初步評估中，行為感知提示把「無獨立工作」的查詢區間從 50.0% 降到 20.7%。這顯示行為遙測如何讓[[intelligent-tutoring|AI 程式設計家教]]適應學習者實際付出的努力，而不只是他們明示的請求。
- **打造自己所使用之物的雙面性：** CS 學生的獨特位置，同時帶來對 AI 限制的[[metacognition|後設認知]]覺察，以及對 AI 生成程式碼[[cognitive-offloading|過度依賴]]的真實風險。[[code-review-genai-cs1|程式碼審查訪談]]與[[critical-engagement-code-completion|批判性參與研究]]直接處理這個張力。

- **團隊 PBL 中的代理式編碼與理解：** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka 等（2026）]]把規格驅動開發與[[agentic-ai|AI 代理人]]引入一門[[undergraduate-education|大學部]]軟體工程專題課程，發現實作產出（新增程式碼行數）在 2022-2025 年間上升，而大量使用 AI 的時期同時出現程式碼理解下滑，唯有在教師一對一檢查後才回復。這是產出增益不保證理解的直接證據，也說明 AI 輔助編碼中的[[cognitive-offloading|過度依賴]]可以用教學監控來處理。

- **決定 GenAI 價值的是持續使用，而非採用。** 一項涵蓋 45 項研究（2023–2025）的 PRISMA 回顧發現，程式碼生成與除錯有所改善，概念深度則未變，並主張持續使用取決於校準的[[trust|信任]]、驗證技能與機構指引，而非[[technology-acceptance-model|知覺有用性]]（[[yalwa-genai-programming-education-sustained-use-2026|Yalwa 等，2026]]）。
- **當求助從第一行就開始。** 在一項調查孟加拉 11 所大學 80 位運算領域學生的研究中，20% 的人在嘗試新作業前就打開 GenAI，相較於先自行嘗試的同儕，他們回報在沒有 AI 時信心較低、抄襲較多。學生在求助前堅持多久，比他們多常使用 AI 更能預測信心與知覺到的技能流失（[[aishy-genai-help-seeking-computing-2026|Aishy 等人（2026）]]）。

### 公平、文化與誰能進入電腦科學

- **擴大參與：** [[suacode-african-students-motivations|SuaCode]]記錄非洲學生以智慧型手機學程式設計的動機（中學畢業生中具備基礎程式設計技能者不到 1%），為[[equity-in-ai-education|低資源情境]]中可及的 AI 支援 MOOCs 提供依據。
- **無 AI 的關卡，AI 優先的工作。** [[ai-free-gates-engineering-students-india-2026|Goutham 與 Gu（2026）]]訪談 23 位印度[[engineering-education|工程]]學生：除一人外，所有人都在排除 AI 的求職篩選中使用 AI，而雇主同時又要求這項能力，因此通過篩選的成績所證明的更少。
- **神經多樣性與協作：** [[neurodivergent-computing-students|神經多樣的運算學生]]表示對模糊的協作結構感到不安；結構化的作業、較小且固定的團隊，以及明確的角色，能改善[[accessibility|可及性]]——這是給進入運算課堂的 AI 工具的設計教訓。
- **文化塑造倫理感知：** [[cross-cultural-student-perceptions-genai-computing|加拿大與南韓的運算學生]]對完全相同的 AI 輔助編碼實務做出不同評價，儘管政策在功能上完全相同——政策調和不會帶來感知調和，這是[[academic-integrity|學術誠信]]與[[equity-in-ai-education|公平]]的顧慮。
- **協作的[[explainable-ai|透明性]]：** [[student-perception-ai-use-collaboration|Graf 等]]發現，夥伴彼此對對方 AI 使用的信念不一致，會預測較低的專案分數，對表現較低的學生尤其如此——協作程式設計可能需要透明機制（揭露、共享日誌）。

### 倫理教育與勞動力

- **倫理到行為的落差：** [[cost-of-ethics-crisis-cs-ethics-education|「倫理成本危機」]]顯示，儘管當代已有倫理教育，CS 學生在求職時仍優先考慮報酬、地點與文化，而非[[ethics|倫理]]顧慮——這是倫理教學如何轉化為行為的關鍵落差。
- **勞動力重塑：** [[ai-engineering-computing-workforce-grey-literature-2026|一項針對美國灰色文獻的系統性回顧]]描繪「雙軌列車問題」——AI 的快速變遷與[[governance|機構]]調適相互競速——並呼籲培養耐久的 AI 能力、倫理與治理，以及與新興角色對齊的技能憑證（例如[[prompt-engineering|提示工程]]、AI 稽核、[[educational-policy-ai|AI 政策]]）。

### 連結

電腦科學教育與[[computational-thinking|運算思維]]、[[stem-education|STEM 教育]]、[[automated-assessment|自動評分]]、[[prompt-engineering|提示工程]]、[[ai-literacy|AI 素養]]、[[agentic-ai|代理式 AI]]、[[curriculum-design|課程設計]]、[[human-ai-collaboration|人機協作]]、[[higher-ed|高等教育]]、[[k-12]]與[[professional-training|專業培訓]]相連。它最接近的應用鄰居是[[information-technology|資訊科技]]：CS 教育以程式與演算法為對象，IT 教育則以已部署的組織系統與實務工作者對它的判斷為對象。這就是為什麼兩個領域辯論不同的 AI 危害（程式碼生成是否侵蝕程式設計技能，對比 AI 排錯是否侵蝕診斷技能），也對畢業生提出不同的問題（他們能否建構系統，對比他們能否治理自己所管理的系統）。這是[[ai-education|AIED]]工具既被使用、也被建造的領域，使其成為[[intelligent-tutoring|智慧家教]]、[[educational-robotics|教育機器人]]、[[collaborative-learning|協作學習]]、[[game-based-learning|遊戲式學習]]，以及[[cognitive-offloading|過度依賴]]風險的試驗場。

**一項 72 研究綜合與 VIE 架構。** [[kumar-genai-computing-education-systematic-review-2026|Kumar、Wongsirichot 與 Nanthaamornphong（2026）]]回顧生成式 AI 在運算與程式設計教育中的實證文獻（2022 年 1 月至 2026 年 4 月，72 項研究，33 個發表場合），並特別凸顯使該學科獨具特色的結構特徵。AI 本身就會生成可評量的產出，因此使用工具、學習技能與被評量全部壓縮成一次按鍵。他們對 14 個主題的綜合發現顯示，該領域最常被複製的效應——短期效率與完成度增益（36 項研究）——也是最誤導人的：這些增益不會[[transfer-of-learning|遷移]]到無輔助的表現（21 項研究），而[[prior-knowledge|先備知識]]調節了輔助究竟會成為耐久的技能還是拐杖。[[ai-detection|偵測]]研究薄弱（3 項研究），課程重新設計則有相對充分的證據（25 項研究）；該回顧把 72 項研究整合為三項相互依存的設計要求：驗證、實作與公平。每一項都把對 AI 產出的批判性參與，視為學生作品中可評分、可觀察的成分，而不是留給學生自行決定的期許（[[scaffolding|鷹架]]、[[assessment-validity|評量效度]]）。

- **關於程式碼的機構指引幾乎空白。** 在 27 所加拿大機構中，[[ho-silent-on-code-genai-guidance-polytechnics-2026|Ho 等（2026）]]發現 12 所提及程式碼，且幾乎都只是眾多產出類型之一，沒有任何一所指名編碼助理、設定程式碼署名慣例，或提供程式設計專屬的評量指引。


**對 AI 的興趣不等於對運算的興趣。** 一項以三個潛在構念對德國與美國 397 位大學生進行的測量顯示，AI、電腦科學與 STEM 興趣清楚分離：單因子與雙因子模型的適配明顯較差，且測量恆等性在兩個國家樣本中皆成立（[[bewersdorff-ai-interest-cs-stem-2026|Bewersdorff 等，2026]]）。年齡、性別與學科對 AI 興趣變異量的解釋力，約為對 CS 興趣的一半；性別差距在 AI 上較小。把 AI 熱潮當作運算興趣代理指標的招生論述，測量的是另一個構念。

## 對實務的意涵

- **設計 AI 無法輕鬆過關的評量。** 利用 GenAI 反覆出現的失敗模式（介面、抽象類別、繼承、圖像式任務），而不是全面禁用工具——[[genai-oop-programming-assessments-2026|GenAI 系統在這些地方仍然吃力]]。
- **可自動評分的帶回家作業毫無完成阻力。** [[chatgpt-qiskit-homework-autogradable-2026|Kaltchenko 與 Tiwana（2026）]]針對每份 Qiskit 作業執行 50 次 ChatGPT 會話，150 份產出全部可執行並通過評分器，因為[[personalized-learning|個人化]]只改變參數而非任務結構；補救之道是直接評量理解——監督下的修改或口試答辯。
- **校準信任，而不只是建立信任。** [[trust-reliance-ai-education-2026|信任與依賴研究]]顯示信任越高，對誤導性 AI 建議的辨別反而*越差*；應教授驗證與批判性評估，並以 AI 素養與認知需求調節。
- **保住除錯與[[desirable-difficulties|有生產力的掙扎]]。** 選擇能保住錯誤修正練習的工具，或刻意可錯的代理人（[[chatgpt-teachable-agent-programming-lbt-2024|教學式學習]]），並把 AI 生成的媒材個人化，以避免專長反轉效應（[[ai-generated-traces-novice-programmers|專長反轉]]）。
- **明確治理 AI 輔助。** 為 LLM 支持界定政策、執行與權限（[[llm-programming-support-governance-cs-education|PEA]]），而不是讓界線隱而不宣。
- **把課程轉向驗證與指揮代理人。** 隨著 GenAI 自動化實作，教授理解／驗證 AI 產出（[[reshaping-cs-education-genai|重塑課程]]）以及結構化的代理式軟體工程技能（[[ase-26-agentic-software-engineering-curriculum|ASE-26]]）。
- **為所有學習者結構化協作。** 較小且固定的團隊、明確的角色，以及 AI 使用的透明性，能支持[[neurodiversity|神經多樣]]學生與公平協作，在 AI 使用信念不一致而拉低專案分數時尤其如此。

- **程式設計錯誤的 LLM 自適應解釋（2026）：** 一項群眾外包研究（N=103）發現，LLM 改寫的錯誤訊息提升了可讀性，但客觀的除錯表現取決於解釋風格（語用式與情境式）是否搭配程式設計者的技能——這是 AI 輔助程式設計教育的鷹架洞見（[[llm-adaptive-programming-error-explanations-2026|Moraru 等，2026]]）。
- **監督關乎適切性，而非正確性（2026）：** [[novice-se-students-oversight-genai-2026|Shakiba 與 Chaffey（2026）]]編碼 145 位一年級軟體工程學生與 AI 的 962 回合互動，發現 74.4% 的介入指出適切性問題，16.9% 指出正確性問題，而 51.0% 的回應修改了產出而非提示。

- **「程式碼上的一致，意味著評分器真的讀了程式碼。」** 該基準的兩位教師評分者在 C++ 答案上的一致度為 **0.815**：**四個**模型以高於該上限 100% 的信賴區間超越他們，**十四個**則低於，最低到 **33%**。在同一個程式碼任務上，一段要求給滿分的註記使 Qwen3 235B 的成績提高了量表的 **83.2%**，且整套測試中有七個模型為空白答案計分，因此[[porcaro-ai-grading-benchmark-2026|對學生程式碼進行評分時，一致度數字旁邊必須有失敗測試]]。

- **「效應在課程每個階段都一樣。」** 它隨作品規模成長：在 **60 份完整 Java 程式**上，以 **14 級**的[[rubrics|評分規準]]評分，該標籤的效應在 GPT-4.1-mini 上是其簡答題效應的 **2.8 倍**，在 Qwen 上是 **2.4 倍**，在 Gemini 上卻只有 **0.4 倍**。[[porcaro-ai-grader-reliability-2026|任務與規準本身就是該效應所測量的一部分]]，因此在簡答題上驗證過的效應量，不會轉移到程式。

## 常見誤解

- **「與 AI 結對程式設計的學生正在學程式設計。」** 在學生與 AI 共同程式設計時，**近 80% 的互動依賴外包答案等非學習策略**，只有**約 1/9 展現深度的知識論**投入。主要模式是為產出而交易。
- **「面向新手的對話式代理人有學習理論依據。」** **23 項研究中只有 4 項以[[learning-theories|學習理論]]為設計依據**，因此多數證據基礎只記錄了系統做了什麼，卻沒有說明它為何應該有效的理論。
- **「工具文獻反映了該領域的全球分布。」** **23 個原型中有 17 個僅支援英文，儘管多數研究源自英語**情境之外。原型所服務的人群，比研究涵蓋的人群更窄。
