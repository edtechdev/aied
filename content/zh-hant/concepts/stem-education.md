---
title: STEM 教育
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/stem-education"
source_updated: "2026-12-17T06:06:33-05:00"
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
foundations: [computational-thinking]
technology: [intelligent-tutoring]
assessment: [automated-assessment]
discipline: [cs education, math education, physics education]
level: [k 12, higher ed]
confidence: high
connected_resources: [teacher-dev]
connected_concepts: [learner-identity, business-education, cs-education, math-education, physics-education, computational-thinking, k-12, higher-ed, intelligent-tutoring, automated-assessment, formative-assessment, personalized-learning, llm, discipline-specific-aied, teacher-education, chemistry-education, biology-education]
connected_articles: [ai-pedagogical-accompaniment-amico, lnenicka-secondary-students-genai-stem-2026, dai-chatbots-problem-posing-primary-2026, jiang-chatgpt-inquiry-steam-review-2026, niri-steam-ai-literacy-review-2026, bin-bakheet-adaptive-ai-stem-deep-learning-2026, chen-preservice-teachers-chatgpt-lpa-2026, zhang-ct-ai-training-test-2026, liu-tool-tutor-crutch-programming-2026, becker-chatgpt-typology-physics-2026, ai-powered-personalized-learning-elementary-fractions-2026, concept-catalyst-engineering-scaffolds, generative-ai-reduced-study-time-math, avraamidou-ai-colonization-science-education, ai-science-chemistry-education-systematic-review-2025, ai-information-extraction-undergraduate-thesis-2026, simulation-assisted-drone-learning-stem-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, ai-supported-instruction-stem-meta-analysis-2026, caee-digital-twins-stem-education-systematic-review-2026, structured-genai-training-physics-problem-solving-rct-2026, intelligent-tutoring-mathematics-education-review-2026, bewersdorff-ai-interest-cs-stem-2026, ai-secondary-stem-education-systematic-review-2026, chasanidou-ai-literacy-steam-review-2026, weckel-learners-contributors-infused-stem-program-2026, pacheco-olea-stem-education-applications-learning-outcomes-2026]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **STEM 教育** —— 科學、科技、工程與數學教育，是[[ai-education|教育中的 AI]][[research-methods-aied|研究]]最常見的領域。STEM 結構化的知識、明確的對錯答案，以及可運算的本質，使它成為[[intelligent-tutoring|AI 家教]]與評量的理想試驗場。

## 值得思考的問題

- STEM 之所以是 AI 教育研究最常見的領域，是因為它的知識結構化，且有明確的對錯答案。你認為這使 STEM 成為用 AI 教學最容易的地方——還是反而成為 AI 的極限最容易被遮掩的地方？
- 學校中的 AI 採用是「依學科分層」的：在電腦科學中已常態化，在數學中則被嚴格禁止。你認為為什麼學科文化如此強烈地形塑 AI 的接受度，而這對學生又有什麼後果？
- 如果一個數學學生主要用 AI 來核對解答與取得解說，那是鷹架還是拐杖？差別由什麼決定，而你又會把界線畫在哪裡？
- 既然 STEM 問題往往有可驗證的答案，你認為哪些 STEM 中的 AI 用法真正建立起理解，而不只是產出看起來正確的結果？
- 那些使 STEM 成為 AI 家教理想對象的特質——明確的答案、可運算的正確性——如何可能低估了科學與工程中混亂、開放且仰賴判斷的部分？

## 引言

### STEM 作為 AIED 的主要領域

學科分類區把各學科頁面分成四個群集——[[humanities-education|人文與藝術]]、[[social-sciences-education|社會科學]]、STEM，以及[[professions-education|專業領域]]——而 STEM 是其中最大的一個，且幅度懸殊，這本身就是一項關於 AI 教育證據在何處累積的發現。

- **數學：** [[math-education|數學教育]]研究涵蓋[[generative-ai-reduced-study-time-math|GenAI 對數學學習的影響]]、[[ai-powered-personalized-learning-elementary-fractions-2026|小學分數家教]]與[[student-math-competence-clustering|能力分群]]。
- **數學 ITS 的證據是有界且有條件的。** 一份涵蓋 20 篇出版品（2020 年至 2026 年 4 月）的結構化敘事回顧發現，最清楚的測量優勢來自疊加於同一套適性系統之上的即時診斷式[[feedback|回饋]]，但結論是：智慧家教唯有在有效的[[student-modeling|學習者建模]]、經校準的鷹架與教師中介三者結合時，才支持數學學習，且可規模化是技術問題，而非教育問題（[[intelligent-tutoring-mathematics-education-review-2026|Ogunsakin 等人（2026）]]）。
- **物理：** [[physics-education|物理教育]]包括[[becker-chatgpt-typology-physics-2026|ChatGPT 類型學研究]]、[[hashmi-socratic-physics-chatbot-2025|蘇格拉底式物理聊天機器人]]與[[ai-scoring-language-bias-physics|評分偏誤分析]]。
- **電腦科學：** [[cs-education|電腦科學教育]]是研究量最大的 STEM 子領域——[[code-review-genai-cs1|程式碼審查]]、[[debugtracker-classroom-debugging|除錯工具]]與[[prompt-problems-nl-programming-mistakes|提示研究]]。
- **工程：** [[concept-catalyst-engineering-scaffolds|工程鷹架]]、[[structured-ai-demonstrations-engineering-mechanics|力學示範]]與[[ai-engineering-education-balancing-act|課程平衡]]把 AI 帶進[[engineering-education|工程教育]]。
- **為[[undergraduate-education|大學部]]研究搭鷹架：** [[ai-information-extraction-undergraduate-thesis-2026|An 與同事（2026）]]試行一套 AI 系統，把研究出版品轉換為結構化、可比較的資料集，以協助四個 STEM 學院的大學部論文完成。結果（20 名學生、80 份文件）顯示實驗參數的擷取率超過 90%、文獻回顧時間約減少 65%，而學生辨識關鍵實驗變項的能力提升 50%——這是[[generative-ai|AI]] 搭鷹架的[[higher-ed|大學部研究]]如何能在 STEM 教育中強化研究素養與知識論認知的證據。
- **模擬支援的教學：** 在以無人機為基礎的 STEM 教育中，[[teacher-role|教師]]與 AI 共同設計的[[simulation|模擬]]鷹架，與一份完全相同的手作[[curriculum-design|課程]]進行對照，受試者為 30 名中學生，用以檢驗模擬支援的教學是否帶來更優的[[learning-gains|學習成果]]。GenAI 的角色是加速內容產出，而教師的參與則保住了教學效度與情境相關性。
- **結果有利於搭鷹架的組別。** 模擬組在對齊課程的 STEM 知識上勝過手作組（M = 3.00 對 2.06；t(28) = 2.23，p = .034，d = 0.82），在 21 世紀能力上亦然（d = 1.52）（[[simulation-assisted-drone-learning-stem-2026|Yeung 等人（2026）]]）。
- **STEM 中的[[virtual-labs|數位孿生]]：原型跑在實測學習之前。** 一份涵蓋 11 項高等教育研究的 PRISMA 回顧發現，每一項都展示了可運作、與硬體同步的原型，然而只有三項（27.3%）報告了統計上顯著的學習增益，而開發複雜度與社交互動減少是反覆出現的障礙（[[caee-digital-twins-stem-education-systematic-review-2026|Pelayo-González 等人，2026]]）。
- **STEAM [[arts-and-media-education|藝術教育]]中的 AI 輔助規劃：** 一項針對兒童 STEAM 藝術教師的實驗研究（[[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo 與 Tahir 2025]]）發現，ChatGPT 協助的教案在專家評定的品質上優於教師自行產出的教案（中位數 20.5 對 17.6，p = .002，效果量大，由六位教授評分），教師則回報在效率與跨學科整合上有所提升（61% 給予 4 分以上）。這項結果是透過教師的委派方式達成的——最有用的做法是讓 ChatGPT 補足教師自行擬定教案中的內容缺口——這強化了反覆出現的論點：當教師把任務結構化並批判性地評估產出，而不是把整份教案交給模型時，AI 才能提升 STEM／STEAM 的工作。

- **一項涵蓋 122 項中等教育 STEM 研究的回顧，顯示這個領域的目光落在何處。** 聊天機器人與對話代理占研究中的 39.3%，單一學科研究集中在數學與物理，各 28 項研究，而[[biology-education|生物]]與地質合計僅 7 項（[[ai-secondary-stem-education-systematic-review-2026|Osorio-Alfaro 等人（2026）]]）。

### AI 支援的教學在 STEM 中有多有效：合併估計

迄今這個領域最大規模的[[quantitative-research|量化]]綜合分析——涵蓋 2005 至 2025 年間發表的 35 項實驗與準實驗研究（[[ai-supported-instruction-stem-meta-analysis-2026|Doğan、Kılıç、Kalınkara 與 Talan，2026]]）——把 STEM 中 AI 支援的教學定位在 Hedges' g = 0.670（95% CI [0.491, 0.848]），研究間的變異以隨機效果模型處理。真正有訊息量的是各級別的拆解：效果在[[secondary-education|高中]]最大（g = 1.099），並在大學（0.578）、[[primary-education|小學]]（0.465）與[[secondary-education|國中]]（0.392）逐步變小。相對地，STEM 的自我形象會預測的學科差異——科學（0.676）與數學（0.650）領先科技與工程（0.501）——並不具統計顯著性（Q = 4.85，df = 2，p = 0.088）。持續時間並未呈現劑量效應：最強的是為期一至兩個月（g = 0.833），最短的五小時以下介入仍達到 0.621，而最弱的區間（g = 0.256）並不顯著。對照[[learning-gains|學習增益]]頁面所記錄的懷疑態度，合理的解讀是：AI 支援的 STEM 教學產生的是中等、真實但依級別而異的效果，而不是一致的效果。

一份涵蓋 18 項研究（2014–2024）的學科領域回顧，釐清了那些效果究竟測在什麼之上：AI 在科學與[[chemistry-education|化學教育]]中的成果集中在學習歷程的測量（n = 9），而非成就，且證據基礎偏向師資生（44.4%），僅有一項國中研究與兩項高中研究（[[ai-science-chemistry-education-systematic-review-2025|Erümit 與 Özdemir Sarıalioğlu（2025）]]）。

### 為什麼 STEM 居於主導

STEM 結構化的知識表徵、可驗證的答案，以及與運算思維的契合，使它成為 AI 家教最自然的對象。[[computational-thinking|運算思維研究]]明確探討了這種契合。

### 2025–26 年《International Journal of STEM Education》研究的新證據

一批集中於 2026 年《International Journal of STEM Education》的研究，釐清了 AI 在 STEM 各子領域與各級別中如何運作：

- **[[discipline-specific-aied|學科特定的]][[governance|治理]]形塑[[student-ai-interaction|學生的 AI 使用]]。** 一項針對 416 名捷克中學生的橫斷性研究（[[lnenicka-secondary-students-genai-stem-2026|Lnenicka 等人，2026]]）發現，AI 採用是*依學科分層*的，而非一致：電腦科學與經濟學把[[generative-ai|GenAI]] 常態化為一種協作資源，而數學（65.9% 禁止）與自然科學（55.3%）則呈現出高度的知覺禁令，並與薄弱的規則清晰度和持續的私下使用同時並存。學生大多把 AI 當作工具性的鷹架（解說、核對解答），而非替代品，但一個[[critical-thinking|批判性評估]]的缺口隨之浮現——大量的提示修改壓過了外部事實查核，使行為偏向[[cognitive-offloading|認知卸載]]。這支持*對學科敏感*的指引，而非一律禁止。

- **AI 作為探究式 STEM 中的共同探究者。** 一項以 97 名三年級學生進行的準實驗（[[dai-chatbots-problem-posing-primary-2026|Dai 等人，2026]]）顯示，GenAI [[conversational-ai|聊天機器人]]在[[inquiry-based-learning|探究式學習]]中的科學[[problem-based-learning|問題提出]]上顯著優於搜尋引擎，提升了問題品質、產生更整合的知識論[[network-analysis|網路結構]]（ENA），並降低[[cognitive-load-theory|認知負荷]]。一份關於 ChatGPT 用於 STEAM 探究式學習的[[meta-analysis-systematic-review|系統性回顧]]（[[jiang-chatgpt-inquiry-steam-review-2026|Jiang 等人（2026）]]，24 項研究）確認 ChatGPT 支持問題形成、探究設計、[[problem-solving|問題解決]]與[[reflection|反思]]——但當產出被當作權威時，也有過度依賴、[[hallucination-risk|幻覺]]與結論流於表面的風險。

- **AI 興趣是進入 STEM 的另一道門。** [[bewersdorff-ai-interest-cs-stem-2026|Bewersdorff 等人（2026）]]對 397 名德國與美國大學生施測 AI、電腦科學與 STEM 的平行興趣量表，發現三因子結構（CFI = .964），AI 與 CS 的相關 r = .55、AI 與 STEM 的相關 r = .44，且在兩個子樣本中皆具恆等性。其人口學輪廓比 CS 平坦：AI 興趣的性別差距為 B = 0.44，CS 則為 0.69；工程相對於人文的優勢為 0.41，CS 則為 0.89。作者將此解讀為 AI 是進入技術學習門檻較低的入口，同時提醒可及性與新穎性也可能在沒有真正擴大的情況下產生同樣的模式。

- **STEAM 是一條不均衡的 AI 素養途徑。** 一份涵蓋 39 項研究的 PRISMA 系統性回顧（[[niri-steam-ai-literacy-review-2026|Niri 等人，2026]]）發現，STEAM 的實施主要發展技術素養（AI 基本概念、運算思維、[[statistics-and-data-science-education|資料素養]]），卻較少發展[[ethics|倫理]]意識、創造性想像，以及用 AI 創作／管理／設計的能力。科技學科領先；藝術、工程與整合式 STEAM 落後——這顯示 STEM 中的 AI 素養目前偏重技術技能，而輕於負責地形塑 AI。
- **藝術存在，但很少作為成果被評量。** 在 32 項 STEAM AI 素養研究中，[[chasanidou-ai-literacy-steam-review-2026|Chasanidou 等人（2026）]]把以藝術為本的活動編碼為普遍存在（一般藝術 16、視覺藝術 9、表演 4、3D／多媒體 3），但服務於 STEM 或 AI 目標，扮演脈絡性、創造性、教學性與批判性的角色。藝術很少單獨被評量，因此其存在不應被讀成藝術整合成功。

- **適性 AI STEM 課程能支持深度學習。** 一項在六年級科學進行的群集隨機先導試驗（[[bin-bakheet-adaptive-ai-stem-deep-learning-2026|Bin Bakheet 等人（2026）]]，N = 30）發現，一套適性 AI STEM 課程（個人化內容、規則式精熟、即時回饋）在解說、詮釋、應用與想法生成上產生有利於實驗組的大效果量——不過兩個班級的研究設計值得謹慎解讀。

- **教師的接受度是異質的，且由學科形塑。** 一項對 128 名師資生的[[latent-profile-analysis|潛在剖面分析]]（[[chen-preservice-teachers-chatgpt-lpa-2026|Chen 等人，2026]]）發現四種 ChatGPT 接受度剖面——務實評估者（Pragmatic Evaluators）、科技先鋒（Technology Pioneers）、抗拒懷疑者（Resistant Skeptics）與環境觀察者（Environmental Observers）；STEM 教師集中在科技先鋒，非 STEM 教師則集中於抗拒型剖面，而抗拒懷疑者顯示出高易用性但低意圖，需要差異化的[[ai-literacy|AI 素養]]培訓。
- **教學生質疑模型，而不只是使用它。** 一堂 45 分鐘的[[prompt-engineering|提示]]與錯誤查核課程，提升了大學部物理的後測分數（*d* = 0.814），並抹平了先前的 AI 經驗優勢（[[structured-genai-training-physics-problem-solving-rct-2026|Huang 等人，2026]]）。

- **AI 整合 STEM 中的評量與認知歷程。** [[zhang-ct-ai-training-test-2026|CTAT]]（34 題、經 IRT 驗證）提供了一套有效的工具，用以評量 AI 培訓情境中的[[computational-thinking|運算思維]]，並顯示學生在資料表徵、邏輯運算子排序與迴圈結構上最感困難。一項關於 AI 輔助程式設計的扎根理論研究（[[liu-tool-tutor-crutch-programming-2026|Liu 等人，2026]]）顯示，[[learners|學習者]]透過[[scaffolding|鷹架]]與卸載迴圈在「領域精通」與「工具精通」之間擺盪，且在例行性卸載之下[[metacognition|後設認知]]校準減弱——這是對表現–學習張力的歷程層次說明。

## 對實務的意涵

- **選擇合乎學科的 AI。** STEM 橫跨數學（家教）、物理（[[socratic-method|蘇格拉底式對話]]、[[simulation|模擬]]）、CS（程式碼生成、審查）與工程（設計、人才培育）——應選擇與各子領域標誌性[[pedagogy|教學法]]相配的工具，而不是假設一個通用聊天機器人放諸四海皆準。
- **善用 AI 的結構契合優勢，但守住推理。** STEM 可驗證的答案使它成為 AI 最容易處理的領域；要把 AI 嵌入結構化、以精熟為導向的工作流程，以防範過度依賴與答案替代。
- **把 AI 素養嵌入各 STEM 課程。** 研究（[[zha-ai-literacy-biology-case-study|生物]]、[[ai-tpack-preservice-math-teachers|數學師培]]）顯示 STEM 情境支持 AI 學習——應在 AI 概念自然出現之處加以整合，而不是把它們孤立出來。
- **留意 AI 採用中的[[equity-in-ai-education|公平]]與取用機會。** STEM 的 AI 工具並非中立；部署時要監控評分偏誤、[[digital-divide|數位落差]]的取用機會，以及[[culturally-relevant-pedagogy|文化回應]]的設計。

## 常見誤解

- **「智慧家教在整個 STEM 中效果一致。」** 一份涵蓋 **20 篇出版品（2020 年至 2026 年 4 月）**的結構化敘事回顧發現，最清楚的測量優勢具體來自**即時診斷式**家教。證據是**有界且有條件的**，把它推論到所有數學 ITS 會誇大回顧所涵蓋的範圍。
- **「模擬只是手作工作的蒼白替代品。」** 模擬組**在對齊課程的 STEM 知識上勝過手作組（M = 3.00 對 2.06；t(28) = 2.23，p = .034，d = 0.82）**。模擬並不是表現不如真實現況的備案。
- **「AI 輔助的文獻工作流程主要只是節省時間。」** 來自 **20 名學生、80 份文件**的結果顯示**實驗參數擷取率超過 90%、文獻回顧時間約減少 65%，而學生辨識具影響力**作品的能力提升 50%。能力增益是較大的結果，節省時間則是較小的一項。
