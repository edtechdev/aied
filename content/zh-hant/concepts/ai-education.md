---
title: 教育中的 AI
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/ai-education"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-education, ai-literacy, teacher-role]
technology: [generative-ai, intelligent-tutoring, llm]
assessment: [assessment, feedback, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment]
ethics: [equity-in-ai-education]
audience: [instructors, learners, faculty developers, administrators]
level: [higher ed, k 12]
connected_faqs: [top-10-findings-ai-education-instructors]

confidence: high
institutions: [educational-policy-ai]
connected_concepts: [primary-education, secondary-education, undergraduate-education, graduate-education, pedagogical-patterns, ai-literacy, automation-bias, human-ai-collaboration, pedagogy, case-based-learning, metaphors-and-analogies, learning-theories, ai-technologies, discipline-specific-aied, assessment, feedback, stakeholders, learners, ai-ed-evaluation, research-methods-aied, ai-assisted-educational-research, governance, educational-policy-ai, equity-in-ai-education, learning-sciences, ethics, misconceptions, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, history-of-aied, philosophy-of-ai-in-education, theories-and-frameworks, theory-development-aied, sensor-and-gaze-analytics, ai-avatars-and-synthetic-instructors, civic-and-political-education, expectancy-value-theory, achievement-goal-theory, prerequisite-skills, cognitive-apprenticeship, ai-feedback-quality, feedback-literacy, dialogic-feedback, feedback-uptake, formative-assessment, peer-assessment, automated-assessment, discourse-analysis, audio-and-podcasts]
connected_articles: [rismanchian-ai-education-four-decades-aixed-2026, mishra-control-vs-agency-history-2025, genai-higher-education-systematic-review-2026, stanford-evidence-base-ai-k12-2026, genai-educational-outcomes-meta-analysis, perez-montesdeoca-genai-secondary-systematic-review-2026, luo-ai-readiness-graduate-research-self-efficacy-2026, guanilo-pareja-genai-doctoral-supervision-2026, chen-genai-self-directed-learning-graduate-seminar-2026, zaripova-genai-self-regulation-neuroai-competence-2026, ohaka-non-llm-ai-classroom-workflows-scoping-2026]
connected_notebooks:
  - title: "教育中的 AI"
    url: https://notebooklm.link.google/YWqTAVViBwzo

contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **教育中的 AI（AIED）** —— 將人工智慧應用於教學與學習，並研究其設計、使用、評估與後果的廣泛跨學科領域。作為這個領域的傘狀概念，教育中的 AI 涵蓋**為教育而 AI**（用 AI 改善教學與評量）與**關於 AI 的教育**（[[ai-literacy-development|培養 AI 素養]]與批判性理解）。它位於教學科技、[[learning-sciences|學習科學]]——那個追問學習者是否改變、而不只是工具是否表現的實證研究領域——電腦科學、[[educational-policy-ai|教育政策]]、[[ethics|倫理]]與[[equity-in-ai-education|公平]]的交會處。它既是這個領域的導論，也是通往其中每一個概念的地圖。

## 值得思考的問題

- 「教育中的 AI」橫跨兩個方向：為教育而 AI（用 AI 改善教學）與關於 AI 的教育（建立素養與批判性理解）。哪一個對你更熟悉，而哪一個你傾向於忽略？
- 這個領域的歷史被描述為掌控與學習者能動性之間反覆出現的張力。當你看著 AI 工具被採用時，你在哪裡注意到同樣的張力正在今天上演？
- 教育中的 AI 位於科技、學習科學、政策、倫理與公平的交會處。評估一項 AI 工具時，你會自然套用哪些視角——又有哪些你很可能忘記？
- 這個領域分為若干支線：教學法、學習理論、技術、學科、評量、回饋、利害關係人與治理。如果你要描繪自己使用 AI 的方式，你會發現自己落在哪一條支線？
- AIED 把教學生批判性地使用 AI 本身當作一個目標。在你的情境中，AI 比較被當成一門要教的科目，還是一項要用的工具——而那樣的平衡是否反映了[[learners|學習者]]真正需要的東西？
- 學生可能透過批判性地使用 AI 來學習 AI 素養，而不只是透過認識 AI。動手做的批判性使用，如何建立被動教學無法建立的理解？

## 引言

教育中的 AI 是所有其他概念頁面共同界定的傘狀概念。這個領域分為下列主要支線，每一條都連結到相關的概念頁面。

在一項具里程碑意義的[[history-of-aied|歷史]]視角中，**[[mishra-control-vs-agency-history-2025|Mishra 等人]]**追溯 AIED 從控制論與 1956 年達特茅斯會議，經過[[intelligent-tutoring|認知家教]]與 Papert 的[[constructivist|建構主義]]，主張今日的[[generative-ai|生成式 AI]]爭論重演了這個領域根本的「掌控 vs [[agency|能動性]]」張力。

## 這個領域如何組織：傘狀頁面

這個領域的概念覆蓋由幾個**傘狀頁面**錨定，它們把相關概念編組為可導覽的支線。這些是探索這個領域的良好起點：

- **教育中的 AI** —— 這個領域的總覽，以及通往所有內容的地圖。
- **[[ai-literacy|AI 素養]]** —— 理解、使用與批判性評估 AI 的傘狀概念，涵蓋[[prompt-engineering|提示工程]]、[[critical-thinking|批判性思考]]、[[ethics|AI 倫理]]與[[reducing-ai-misuse|負責任使用]]。與它並列的是，[[human-ai-collaboration|人機協作]]與[[agentic-ai|代理式 AI]]界定了人與 AI 如何一起工作。它的權力與抵抗支線是[[critical-ai-literacy|批判性 AI 素養]]。
- **[[pedagogy|教學法與教學策略]]** —— 教學如何發生的傘狀概念：AI 所運作於其中的教學方法與策略（[[active-learning|主動學習]]、[[collaborative-learning|協作學習]]、[[project-based-learning|專案式學習]]、[[problem-based-learning|問題導向學習]]、[[experiential-learning|體驗式學習]]、[[game-based-learning|遊戲式學習]]、[[socratic-method|蘇格拉底法]]、[[scaffolding|鷹架]]等），包括[[online-teaching-and-learning|線上教學與學習]]這個獨特情境。
- **[[learning-theories|學習理論]]** —— 學習如何發生的傘狀概念：形塑 AI 設計與評估的理論架構（[[behaviorism|行為主義]]、[[cognitive-psychology|認知主義]]、[[constructivist|建構主義]]、[[sociocultural-learning|社會文化]]、認知、[[motivation|動機]]）。
- **[[ai-technologies|技術]]** —— 技術層的傘狀概念：驅動 AIED 的 AI 系統（[[llm|LLM]]、[[generative-ai|生成式 AI]]、[[multimodal|多模態]]、[[educational-robotics|機器人]]）與技術（[[rag|RAG]]、[[prompt-engineering|提示工程]]、[[reinforcement-learning|強化學習]]、[[llm-training-and-fine-tuning|模型訓練]]、[[agentic-ai|代理式編排]]）。學習者建模這個家族——[[knowledge-tracing|知識追蹤]]、[[cognitive-diagnosis|認知診斷]]、[[simulating-students|模擬學生]]，以及消費它們的系統（[[intelligent-tutoring|智慧家教]]、[[adaptive-learning|適性學習]]、[[personalized-learning|個人化學習]]）——歸在技術支線下[[student-modeling|學習者建模與適性教學]]的傘狀頁面。
- **[[discipline-specific-aied|各學科中的 AI]]** —— AI 如何應用於各學科領域的傘狀概念，分為四個群組。[[humanities-education|人文與藝術]]涵蓋歷史、哲學、文學與語言，[[arts-and-media-education|藝術與媒體]]與[[music-education|音樂]]並列其旁。[[social-sciences-education|社會科學]]涵蓋公民、商業與經濟，以及環境研究。[[stem-education|STEM]]涵蓋數學、物理、化學、生物、運算與工程。[[professions-education|專業]]涵蓋經認證的學程——[[medical-education|醫學與健康專業]]、[[nursing-education|護理]]、[[legal-education|法律教育]]、[[teacher-education|教師教育]]、[[design-education|設計教育]]與[[libraries|圖書資訊學]]——在這些領域，評量必須顯示被認證的判斷是考生自己的。這些群組既跨學科，也跨學校層級。它們旁邊另有一個[[writing-education|寫作與溝通]]群組——[[composition|作文]]、[[creative-writing|創意寫作]]、[[technical-and-professional-writing|技術與專業寫作]]與[[speaking-and-presentation|口說與簡報]]——因為這些文類在每個學程中都會被評量，而不是只屬於某一個群組。
- **[[assessment|評量]]**（含[[formative-assessment|形成性]]、[[summative-assessment|總結性]]、[[authentic-assessment|真實性]]、[[oral-assessment|口試]]與[[automated-assessment|自動化]]支線）—— AI 如何既評量學習者，又重塑評量的效度與誠信的傘狀概念。
- **[[feedback|回饋]]** —— 回饋如何產生、傳遞與使用的傘狀概念：回饋循環、[[ai-feedback-quality|回饋品質]]、[[feedback-literacy|回饋素養]]，及其評量情境（[[formative-assessment|形成性]]、[[peer-assessment|同儕]]、[[automated-assessment|自動化]]）。
- **[[stakeholders|AI 教育中的利害關係人]]** —— 行動者有哪些的傘狀概念：學習者、[[teacher-role|教師]]、[[learning-design|學習設計者]]、[[administrator|行政人員]]與[[educational-policy-ai|政策制定者]]。
- **[[ai-ed-evaluation|AI 教育評估]]**與**[[research-methods-aied|研究方法]]** —— 我們如何知道 AI 是否有效的傘狀概念：效能研究、[[benchmark|基準]]、[[rct|隨機對照試驗]]、[[meta-analysis-systematic-review|統合分析]]，以及作為核心成果測量的[[learning-gains|學習增益]]。讀者也應權衡[[limitations-in-aied-research|這份證據的跨領域限制]]。
- **[[governance|AI 治理]]**、**[[educational-policy-ai|教育 AI 政策]]**與**[[equity-in-ai-education|公平]]** —— 機構、法規與公平層的傘狀概念（另見[[regulation|法規]]與[[privacy|隱私]]）。

這些傘狀頁面貫穿於下文的各節；下文每一條支線都會同時指出它的傘狀頁面與其組成的概念。

## 教育中 AI 的兩個面向

教育中的 AI 研究橫跨兩個相互連結的方向：

- **為教育而 AI** —— 使用 AI 系統來增進教學、學習、評量與行政。這包括[[intelligent-tutoring|AI 家教]]、[[adaptive-learning|適性學習]]、[[personalized-learning|個人化學習]]、[[automated-essay-scoring|自動作文評分]]、[[automated-question-generation|自動出題]]、[[automated-assessment|自動化評量]]、[[formative-assessment|形成性評量]]、[[learning-analytics|學習分析]]與[[feedback|回饋循環]]。
- **關於 AI 的教育** —— 教學習者與教育者理解、使用並批判性評估 AI。核心是[[ai-literacy|AI 素養]]，並由[[prompt-engineering|提示工程]]、[[critical-thinking|批判性思考]]、[[ethics|AI 倫理]]、[[governance|治理教育]]、數位素養與[[reducing-ai-misuse|負責任使用]]支持。

這兩個面向並非彼此分離：[[ai-literacy|善用 AI]]需要理解它，而關於 AI 的教學也會因為使用它而更豐富。這種[[human-ai-collaboration|人機協作]]是核心主題。

## 教育中 AI 的基礎

這個領域的跨領域與基礎概念錨定了它的覆蓋範圍，並最先出現在側邊欄。它們以一個**基本**群組開場——每位讀者都該從這裡開始的概念：傘狀概念本身、[[misconceptions|關於 AI 的誤解]]、[[ai-literacy|AI 素養]]、[[agentic-ai|代理式 AI]]、[[cognitive-offloading|認知卸載]]、[[framing-ai-use-for-students|AI 使用如何向學生呈現]]、[[reducing-ai-misuse|減少 AI 誤用]]、[[academic-integrity|學術誠信]]、[[teacher-role|教學]]、[[learning-design|學習設計]]與[[educational-development|教育發展]]。**領域**支線接著涵蓋[[history-of-aied|這個領域的歷史]]、[[limitations-in-aied-research|證據基礎的跨領域限制]]、[[philosophy-of-ai-in-education|它的哲學]]、[[theories-and-frameworks|理論與架構]]地圖、[[theory-development-aied|理論發展]]，以及[[learning-environments-as-systems|把學習環境視為系統]]——後者把學習環境視為一個多層次系統，其各部分彼此互動。在某一層引入的工具或政策，會在其他層產生效果。跨領域主題——[[human-ai-collaboration|人機協作]]、[[agency|學習者能動性]]、[[learner-identity|學習者身分]]、[[design-thinking|設計思考]]、[[curriculum-design|課程設計]]、[[critical-thinking|批判性思考]]與[[computational-thinking|運算思維]]——貫穿每一條支線，因為人們對 AI 所抱持的不準確心智模型，位於[[ai-misuse-learning-harm|誤用]]與校準不足的[[trust-calibration|信任]]的上游。

## 學習與教學

AI 如何支持教學與學習，是這個領域的核心。關鍵概念包括：

- **核心教學法：** [[pedagogy|教學法與教學策略]]——教學方法的傘狀概念——以及[[pedagogical-patterns|教學模式]]（那些方法所凝結成的、經過檢驗的序列）、[[active-learning|主動學習]]、[[collaborative-learning|協作學習]]、[[group-work|小組工作]]、[[project-based-learning|專案式學習]]、[[problem-based-learning|問題導向學習]]、[[productive-failure|有生產力的失敗]]、[[inquiry-based-learning|探究式學習]]、[[experiential-learning|體驗式學習]]、[[game-based-learning|遊戲式學習]]、[[learning-by-teaching|透過教學來學習]]、[[scaffolding|鷹架]]、[[worked-examples|範例解題]]、[[socratic-method|蘇格拉底法]]、[[critical-pedagogy|批判教育學]]、[[pedagogical-partnerships|教學夥伴關係]]、[[storytelling-in-education|說故事]]、[[learning-design|學習設計]]、[[online-teaching-and-learning|線上教學與學習]]與[[video-education|教育中的影片]]。
- **學習理論與過程：** [[learning-theories|學習理論]]傘狀概念（[[behaviorism|行為主義]]、[[cognitive-psychology|認知主義]]、[[constructivist|建構主義]]、[[sociocultural-learning|社會文化]]、[[distributed-cognition|分散式認知]]、[[situated-learning|情境學習]]、[[embodied-learning|具身學習]]、[[community-of-inquiry|探究社群]]）與面向學習者的過程並列，如[[self-regulated-learning|自我調節學習]]、[[self-determination-theory|自我決定理論]]、[[motivation|動機]]、[[self-efficacy|自我效能]]、[[self-directed-learning|自主導向學習]]、[[metacognition|後設認知]]、[[desirable-difficulties|有助益的困難]]、[[transfer-of-learning|學習遷移]]、[[prior-knowledge|先備知識]]、[[icap-framework|ICAP 認知投入]]、[[reflection|反思]]、[[refutation-text|反駁文本]]、[[retrieval-spacing-interleaving|提取、間隔與交錯]]與[[activity-theory-aied|活動理論]]。發展的框架貫穿這些：[[developmental-psychology|發展心理學]]說明為何同一個過程在五歲、十五歲與二十五歲看起來不同。
- **學習者投入與經驗：** [[student-engagement|學生投入]]、[[help-seeking|求助]]、[[social-emotional-learning|社會情緒學習]]、[[well-being|身心福祉]]、[[creativity|創造力]]、[[problem-solving|問題解決]]、[[mastery-learning|精熟學習]]與[[student-ai-interaction|學生與 AI 互動]]形塑學習者實際如何遇見 AI 並受其影響，其中[[empathy|同理心]]是常被宣稱、卻很少被測量的情意成果，而[[social-norms-ai-use|圍繞 AI 使用而形成的社會規範]]則決定這一切能多公開地被討論。在課程之外，[[student-support-and-success|學生支持與成功]]涵蓋機構端的工作——輔導、外展、轉介與稀缺支持資源的分配——在這些工作中，AI 可靠地推動任務完成，卻不推動持續就學或畢業。

## 技術與方法

[[ai-technologies|技術]]頁面是技術層的傘狀概念：

- **模型與技術：** [[generative-ai|生成式 AI]]、[[llm|大型語言模型]]、[[rag|檢索增強生成]]、[[multimodal|多模態模型]]、[[educational-nlp|教育自然語言處理]]、[[reinforcement-learning|強化學習]]、[[knowledge-graph|知識圖譜]]、[[educational-robotics|教育中的機器人]]、[[conversational-ai|對話式 AI]]、[[simulation|模擬]]與[[llm-training-and-fine-tuning|LLM 訓練與微調]]。底層方法也很重要：[[machine-learning|機器學習]]是這些系統被建造的地方，[[speech-and-voice-technologies|語音與聲音技術]]承載口語家教與語言練習，[[visualization|視覺化]]涵蓋給學習者與講師的儀表板與視覺分析，而[[virtual-and-augmented-reality|虛擬與擴增實境]]承載沉浸式練習，其視覺層如今可由模型生成。較新的互動風格也屬於這裡——最顯著的是[[vibe-coding|氛圍編碼]]，這種由自然語言驅動的工作流程，使用者透過提示 LLM 來指定程式，並評判其產生的行為，而不是閱讀或編輯原始碼。這把[[cs-education|程式設計]]重新框定為一種表達與驗證的行為，並降低了[[teacher-role|終端使用者]]自行打造工具的門檻。整合深度框架如[[samr-model|SAMR]]與採用理論如[[technology-acceptance-model|TAM]]，則分類 AI 被採納的程度有多深，以及它在多大程度上轉化了任務。
- **學習者建模與適性系統：** 用來表徵學習者並適應學習者的技術系統，歸在[[student-modeling|學習者建模與適性教學]]傘狀概念之下——[[knowledge-tracing|知識追蹤]]、[[cognitive-diagnosis|認知診斷]]、[[simulating-students|模擬學生]]、[[intelligent-tutoring|智慧家教]]、[[adaptive-learning|適性學習]]、[[personalized-learning|個人化學習]]、[[recommender-systems-and-learning-paths|推薦系統與學習路徑]]、[[pedagogical-agent|教學代理]]、[[affective-tutoring|情意家教]]、[[affective-computing|情意運算]]、[[sensor-and-gaze-analytics|感測與凝視分析]]、[[ai-avatars-and-synthetic-instructors|AI 分身與合成講師]]、[[human-in-the-loop-ai|人在迴路中的 AI]]與[[learning-analytics|學習分析]]。它們位於技術層，因為它們本身就是 AI 系統，而有別於它們所實施的教學法。

- **平台、開放性與採用：** 模型周邊的那一層，教學資源在此是被授權、託管與付費，而不是被建造。[[open-education|開放教育]]涵蓋以開放授權內容進行教學，以及把學生當作內容生產者的教學法，這正是生成素材如今所引發的授權與改編問題被爭論之處。它與軟體意義上的開放性並列，[[edtech-platform|教育科技平台]]提供平台層次的分析，而[[technology-acceptance-model|TAM]]承載採用研究。

## 各學科中的 AI

學科領域的覆蓋是這個領域最大的部分。[[discipline-specific-aied|各學科中的 AIEd]] 承載它，旁邊是[[learning-sciences|學習科學]]——後者不是一門被教的科目，而是研究學習本身的跨領域研究領域，並把學科內容當作眾多變項之一。四個群組組織這些學科頁面：

- **人文與藝術：** [[humanities-education|人文教育]]、[[arts-and-media-education|藝術與媒體教育]]、[[music-education|音樂教育]]、[[writing-education|寫作教育]]、[[reading-education|閱讀教育]]、[[language-learning|語言學習]]與[[english-education|英語教育（EAP/EFL/ESL）]]。
- **社會科學：** [[social-sciences-education|社會科學教育]]、[[civic-and-political-education|公民與政治教育]]、[[business-education|商業、經濟與管理]]與[[environmental-education|環境教育]]。
- **STEM：** [[stem-education|STEM 教育]]、[[science-education|科學教育]]、[[math-education|數學]]、[[statistics-and-data-science-education|統計與資料科學]]、[[physics-education|物理]]、[[chemistry-education|化學]]、[[biology-education|生物]]、[[cs-education|電腦科學]]、[[engineering-education|工程]]與[[information-technology|資訊科技]]。
- **專業：** [[professions-education|專業教育]]、[[medical-education|醫學與健康專業]]、[[nursing-education|護理]]、[[legal-education|法律教育]]、[[teacher-education|教師教育]]、[[design-education|設計教育]]與[[libraries|圖書資訊學]]。

一個學科落入哪個群組，也決定由哪個頁面擁有它的證據。[[vocational-education|職業教育與訓練]]歸在層級之下而非此處，因為它命名的與其說是一門學科，不如說是一條資格路徑。

## 層級與情境

同一個 AI 工具會遇到非常不同的情境。教育層級被與教學法分開保存，以免研究發現無聲地跨層轉移：[[k-12|K-12 學校]]，如今分為[[early-childhood-elementary-ai-education|幼兒園]]、[[primary-education|小學教育]]與[[secondary-education|中等教育]]；[[higher-ed|高等教育]]，分為[[undergraduate-education|大學部]]與[[graduate-education|研究所]]；以及這些階梯之外的情境，[[adult-learning|成人學習]]、[[vocational-education|職業教育與訓練]]、[[special-education|特殊教育]]與[[teacher-education|教師教育]]。[[education-levels|教育層級]]比較它們。

[[rural-education|偏鄉教育]]是橫跨這些層級的一種情境，有其自身的近用、人力配置與社群限制。跨層級的領域鄰近概念包括[[universal-design-for-learning|通用學習設計]]、[[neurodiversity|神經多樣性]]、[[multilingual-learning|多語學習]]與[[social-emotional-learning|社會情緒學習]]。

## 同一個工具，相反的設計選擇

層級是最能乾淨地逆轉設計建議的變項。中等教育的證據把教師放在學生與工具之間：在 33 項研究中，增益出現在學生比較產出的地方，而在工具代勞的地方消退（[[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca 等人（2026）]]）。

研究所的證據指向另一邊，朝向與一個負責任的人建立夥伴關係。準備度的促進因素透過指導者支持達到研究[[self-efficacy|自我效能]]（β = 0.201 間接效果），而非透過工具使用（[[luo-ai-readiness-graduate-research-self-efficacy-2026|Luo 等人（2026）]]）。一份博士班回顧從倫理得出同樣的設計結論：正當性取決於任務而非工具，揭露與智識重要性成比例，而治理在里程碑上被審視（[[guanilo-pareja-genai-doctoral-supervision-2026|Guanilo Pareja 等人（2026）]]）。

不變的是，由人持有判斷。研究所討論課的學生只有在一位有知識的守門人查核之後，才接受 AI 產出，Chen 把這讀成委派而非讓渡的能動性（[[chen-genai-self-directed-learning-graduate-seminar-2026|Chen（2026）]]）。頻率是錯誤的跨層級指標：當倫理與自我調節進入模型後，它對研究所能力的預測為 β = 0.030（[[zaripova-genai-self-regulation-neuroai-competence-2026|Zaripova 等人（2026）]]）。

## 評量與測量

AI 同時轉化我們如何評量學習者，以及我們如何評估 AI 系統本身：

- **評量與回饋：** [[assessment|評量]]、[[formative-assessment|形成性評量]]、[[summative-assessment|總結性評量]]、[[authentic-assessment|真實性評量]]、[[eportfolio|電子學習檔案]]、[[feedback|回饋]]與[[feedback-literacy|回饋素養]]、[[ai-feedback-quality|AI 回饋品質]]、[[peer-assessment|同儕評量]]、[[oral-assessment|口試]]、[[automated-assessment|自動化評量]]、[[automated-essay-scoring|自動作文評分]]與[[automated-question-generation|自動出題]]，以及[[rubrics|評分規準]]。評分規準是承載標準的工具：那些被陳述的面向與等級描述，使對一份作品的判讀可被複製，也是模型批改時所讀取的規格。因為模型如今能按需產出貌似合理的完成品，這個領域的注意力轉向仍屬於學習者自己的那份能力：[[evaluative-judgment|評價判斷]]，即依據有理由的標準，評估自己作品、同儕作品與 AI 產出之品質的能力。它是數項回饋與真實性評量研究共同指向的構念：在多站點實驗中勝過直接 AI 回饋的混合回饋條件、AI 形成性回饋中的永續性落差，以及評量學生所做的決定、而不只評量成品的實務做法。它也是 AI 時代重新設計從[[ai-detection|偵測]]轉向那些誠信經得起檢視的任務的核心原因之一。[[group-work|小組工作]]同樣沿著過程與成品兩方面被評量，團隊必須協商誰的、以及哪一種 AI 投入才算可接受。
- **測量與效度：** [[assessment-validity|評量效度]]、[[psychometrically-aware-ai|具心理計量意識的 AI]]、[[educational-measurement|教育測量]]、[[item-response-theory|項目反應理論]]、[[self-report-measures|自陳測量]]（這份證據很大一部分背後的工具，也是反覆出現的限制）、[[ai-detection|AI 偵測]]、[[remote-proctoring|遠端監考]]與[[academic-integrity|學術誠信]]。

## 研究方法與評估

我們如何知道 AI 是否有效，本身是一條支線，而這個領域也如此對待它：

- **研究方法：** 以[[research-methods-aied|AIED 中的研究方法]]為傘狀概念，包含[[qualitative-research|質性]]、[[quantitative-research|量化]]、[[mixed-methods-research|混合方法]]、[[design-based-research|設計本位]]、[[usability-research|可用性]]與[[longitudinal-research|縱貫]]取徑，加上[[rct|隨機對照試驗]]、[[meta-analysis-systematic-review|統合分析與系統性回顧]]與[[network-analysis|網絡分析]]。

這個領域自身的研究工作如今本身即是一個主題。[[ai-assisted-educational-research|AI 輔助的教育研究]]涵蓋 AI 被用作文獻檢索、篩選、質性編碼、分析與寫作的工具，包括教學與學習學術研究這類實務者研究。它與用來研究 AI 對學習者做了什麼的研究設計保持區別。

- **AI 系統的評估：** [[ai-ed-evaluation|AI 教育評估]]與用於判斷系統能力的[[benchmark|基準]]，以[[learning-gains|學習增益]]作為真正重要的成果，並以[[limitations-in-aied-research|跨領域限制]]與[[interpreting-and-applying-aied-research|如何閱讀單一研究]]作為警示性的制衡。

## 人

教育中的 AI 改變了每一位利害關係人的角色。[[stakeholders|AI 教育中的利害關係人]]頁面是涵蓋他們全部的傘狀概念：

- **學習者：** [[student-experience|學生經驗]]、[[career-development-and-readiness|職涯發展與準備度]]與[[anxiety-and-stress|AI 焦慮與壓力]]形塑學生如何遇見 AI。
- **家庭與社群：** [[parents-and-families|家長與家庭]]是學校最常針對 AI 對話的對象，也是相關指引背後研究最少的一群，因此他們的關切應屬於利害關係人的圖像之中，而非之外。
- **講師與教學框架：** [[teacher-ai-competency|教師 AI 能力]]、[[tpack|科技教學內容知識（TPACK）]]、[[samr-model|SAMR]]與[[educational-development|教育發展]]處理教育者的準備與支持。
- **建造者：** [[educational-technology-developers|教育科技開發者]]——把模型能力變成機構可採購之物的產品設計師、軟體開發者、學習工程師與分析設計師。他們是不同於上述實務者與行政人員的一群受眾，且位於採用其工具的機構之外，這正是為什麼預設值、共創與經費結束後的維護是教學問題，而非商業問題。

## 機構與政策

機構層是 AI 決策實際被做出與被辯護的地方。它涵蓋[[administrator|行政人員]]與機構領導者、[[educational-policy-ai|教育 AI 政策]]、[[governance|AI 治理]]、作為讓採用得以持續之工作的[[change-management|變革管理]]、[[regulation|AI 法規]]，以及由[[technology-acceptance-model|科技採用]]、[[open-source|開源]]與[[edtech-platform|教育科技平台]]而來的採購與平台問題，並與[[lifelong-learning|專業與終身學習]]及[[professional-training|專業訓練]]並列。

## 公平、倫理與負責任的使用

公平、近用與責任是教育中 AI 的核心：

- **公平與近用：** [[equity-in-ai-education|公平]]、[[differential-effects-across-learner-groups|跨學習者群體的差異效果]]（一項發現究竟對誰成立的問題）、[[digital-divide|數位落差]]、[[bias-mitigation|偏誤緩解]]、[[culturally-relevant-pedagogy|文化相關教學法]]、[[multilingual-learning|多語學習]]、[[inclusive-learning|融合學習]]、[[accessibility|無障礙]]、[[assistive-technology|輔助科技]]、[[neurodiversity|神經多樣性]]、[[universal-design-for-learning|通用學習設計]]與[[global-south|全球南方]]研究。[[rural-education|偏鄉教育]]是相關的情境。
- **倫理與責任：** [[ethics|AI 倫理]]、[[ai-misuse-learning-harm|AI 誤用與學習傷害]]、[[legal-issues-and-risks|法律問題與風險]]、[[ai-use-disclosure|AI 使用揭露]]、[[guardrails|護欄]]、[[privacy|隱私]]、[[hallucination-risk|幻覺風險]]、[[ai-sycophancy|AI 諂媚]]、[[trust|信任]]、[[trust-calibration|信任校準]]、[[automation-bias|自動化偏誤]]、[[reducing-ai-misuse|減少 AI 誤用]]、[[framing-ai-use-for-students|AI 使用如何向學生呈現]]、[[pedagogical-safety|教學安全]]、[[sustainability|永續性]]與[[cognitive-offloading|認知卸載]]。

一份對這個領域倫理文獻的[[meta-analysis-systematic-review|系統性回顧]]（[[agarwal-ethical-values-norms-aied-2026|Agarwal 等人 2026]]，25 篇文章）把 AIED 倫理整合為六項主要倫理價值——不歧視、資料治理、人類監督、善意、可解釋性與教育適切性——並把倫理規範映射到一張「利害關係人 × 價值」矩陣上。它發現終端使用者在倫理文獻中大致是被動的（學生的聲音基本上缺席），並呼籲把倫理整合進 AIED 設計，以及更關注 AIED 倫理的教育（教學）面向。

## 新興與跨領域主題

有幾個主題貫穿這個領域：

- **信任與批判性使用：** [[trust|信任]]、[[trust-calibration|信任校準]]、[[ai-sycophancy|AI 諂媚]]、[[critical-thinking|批判性思考]]、[[cognitive-offloading|認知卸載]]、[[critical-pedagogy|批判教育學]]與[[reducing-ai-misuse|減少 AI 誤用]]（另見[[framing-ai-use-for-students|AI 使用如何向學生呈現]]）。學習者與教師如何決定採用與依賴 AI，由[[technology-acceptance-model|科技接受]]研究建模，而[[global-south|全球南方]]研究則在採用中凸顯公平與文化脈絡。在實證上，AI 如何解釋自己形塑了這份信任：[[xai-teachers-trust-edtech-recommendations-2026|Feldman-Maggor 等人（2025）]]顯示，[[explainable-ai|可解釋 AI]]透過可理解性建立教師對 AI 建議的信任，其中領域驅動（課程語言）的解釋比資料驅動的特徵重要性輸出更被信任與接受。

- **意圖、信念與歸屬：** 學生是否會依他們所說的重視之事行動，由[[theory-of-planned-behavior|計畫行為理論]]建模，它區分態度、社會期待與感受得到的控制；他們是否在困難中堅持，取決於[[mindset|心態]]；而他們是否留在這個學科，則取決於[[belonging|歸屬感]]。這三者被用來事後解釋行為的頻率，都高於被用來設計行為。
- **AI 如何被想像：** [[metaphors-and-analogies|隱喻與類比]]形塑教育者與學生對 AI 的期待，並可作為[[ai-literacy|AI 素養]]的教學方法，如[[roe-perkins-furze-metaphors-critical-ai-literacy-2025|Roe、Perkins 與 Furze（2025）]]所示。
- **這個領域的演進：** 軌跡從早期的[[intelligent-tutoring|智慧家教系統]]與[[knowledge-tracing|知識追蹤]]，走到 LLM 驅動的[[intelligent-tutoring|家教]]、[[pedagogical-agent|代理]]與[[agentic-ai|代理式 AI]]。那個轉變從工具中心的研究走向社會技術框架（[[design-thinking|設計思考]]、[[curriculum-design|課程設計]]、[[institutional-change-framework-ai|機構變革]]），也從手工撰寫的系統走向使用者驅動的工作流程，在其中學習者或[[teacher-role|非程式設計者]]以自然語言指定行為（[[vibe-coding|氛圍編碼]]）。[[rismanchian-ai-education-four-decades-aixed-2026|Rismanchian 與 Doroudi]]以他們的 AI×Ed 框架形式化這條軌跡，追蹤四十年議程中的論文，顯示這個領域從多樣的混合——包括大量把 AI 當作人類智慧與學習之類比的研究——走向幾乎完全聚焦於應用性、資料驅動、面向研究者的用途。[[llm|LLM]]的興起如今似乎部分逆轉了那個轉向：AIED 2024 的四篇「AI 作為類比」論文中，有三篇以 LLM 為基礎。
- **情緒、焦慮與職涯未來：** AI 引發並形塑情緒反應——[[anxiety-and-stress|AI 焦慮與壓力]]涵蓋監考監控、誠信恐懼與職涯取代——而[[career-development-and-readiness|職涯發展與準備度]]處理教育如何為 AI 顛覆的勞動市場準備學習者（另見[[well-being|身心福祉]]）。

## 領域成熟度

這個領域正在快速演進——從早期智慧家教系統到 LLM 驅動的家教與代理式 AI；從以偵測為主的學術誠信工具到評量重新設計；從工具中心的研究到社會技術與公平導向的框架。證據基礎日益強調嚴謹的[[research-methods-aied|研究方法]]、[[ai-ed-evaluation|評估]]、[[rct|實驗設計]]與長期成果。

## 連結

教育中的 AI 連結到這個領域中的每一個其他概念，因為它們每一個都描述了它的一部分。它是導覽整套概念的有用起點。

## 對實務的意涵

- 課程設計者可以依層級安排 AI 使用的順序，在中學學生與工具之間保留教師，同時給予研究生學習者一個可問責的人類夥伴與督導支持。
- 教師可以設計讓學生比較 AI 產出與自己推理的任務，因為當工具代替學生產出作品時，增益就會消退。
- 管理者可以用一項工具是否改善了堅持度與完成率、而非僅是任務完成，來評判它，並追問一項發現描述的是哪個學程與哪個層級。
- 政策制定者可以在擴大實施一項工具之前，要求來自相關學科與層級的證據，因為某個取徑的發現不會跨層級或學科移轉。
- 教師發展人員可以建立教師以課程語言解釋 AI 建議的能力，因為領域驅動的解釋比特徵重要性輸出贏得更多信任。
- 教師教育者可以把動手做的批判性使用與關於 AI 的教學配對，因為這個領域的這兩個面向會相互豐富。

## 常見誤解

**「教育中的 AI 是一個領域、一套證據基礎。」** 它是一個涵蓋不同支線的傘狀概念——學科、層級、評量、研究方法、機構、公平——這些支線在方法、成果測量與成熟度上各不相同。來自某一條支線的發現不會轉移到另一條，這正是為什麼這些支線被分開保存，而不是合併成單一文獻。

**「能改善課程成果的工具就能改善學生成功。」** 機構支線顯示相反的型態：在[[student-support-and-success|學生支持與成功]]中，AI**可靠地推動任務完成，卻不推動持續就學或畢業**。一項介入可以贏得每一項課程內測量，卻讓完成結果持平。

**「科技表現就是關於學習的證據。」** 這個領域位於教學科技與[[learning-sciences|學習科學]]的交會處，而兩者的區別正是這一點：學習者是否改變，而不只是工具是否表現。一項演示是關於工具的宣稱。

**「因為 AI 是通用的，任何地方的發現都適用於所有地方。」** 技術的通用性不會創造證據的通用性。學科、層級與情境支線之所以存在，是因為同一個工具在這些地方行為不同，而一項未經改變就跨越邊界的發現，是一種外推。

**「這個領域的成熟度可以從出版量讀出來。」** 數量與成熟度會分歧；研究方法支線記錄了數量無法修正的反覆設計弱點，而框架增殖的速度快於它們被檢驗的速度。
