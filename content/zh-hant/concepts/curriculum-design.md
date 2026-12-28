---
title: 課程設計
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/curriculum-design"
source_updated: "2026-12-17T06:06:33-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
connected_faqs: [incorporating-ai-literacy, skills-before-delegating-to-ai]
foundations: [ai-literacy, curriculum-design, learning-design, teacher-role]
pedagogy: [scaffolding, prior-knowledge, deskilling]
technology: [generative-ai]
discipline: [stem education]
audience: [instructors, faculty developers]
level: [higher ed]
confidence: high
connected_resources: [intelligent-textbooks, learning-commons]
connected_concepts: [pedagogical-partnerships, business-education, learning-design, ai-literacy, scaffolding, educational-development, teacher-role, higher-ed, k-12, stem-education, cs-education, generative-ai, agentic-ai, metacognition, prompt-engineering, collaborative-learning, pedagogy, recommender-systems-and-learning-paths, prerequisite-skills, cognitive-offloading, prior-knowledge, deskilling]
connected_articles: [ai-assisted-se-curriculum-syllabus-analysis-2026, ai-modeling-problem-generation-platform-2026, ai-particle-physics-education-redesign-2026, ai-video-dual-gatekeeping-2026, ase-26-agentic-software-engineering-curriculum, bursic-ai-residency-education-curriculum-2026, caruana-pre-university-ai-education-slr-2026, computing-assessment-genai-workshop-report-2026, critical-media-literacy-education-2026, curriculum-as-code-instructional-design-2026, finkelstein-principled-ai-education-2025, genai-curriculum-analytics-mapping-higher-ed-2026, hingle-collaborative-ai-literacy-2025, icet-ml-education-trust-2026, ithaka-sr-ai-skills-college-graduates-2026, karaismailoglu-ai-lesson-plans-science-experts-2026, kharbach-k12-ai-literacy-frameworks-scoping-review-2026, learnai-just-in-time-ai-cocreation-university-2026, lee-ai-convergence-curriculum-korean-university-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, mcinnes-salvaging-constructive-alignment-genai-2026, mechanical-engineering-ai-curriculum-2026, niri-steam-ai-literacy-review-2026, refrain-amplify-genai-curriculum-2026, reshaping-cs-education-genai, rewriting-curriculum-genai-pedagogy-2026, rodafinos-llm-curriculum-audit-2026, rook-plumb-genai-curricula-student-insights-2026, the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl, tracing-genai-literacy-interaction-patterns, workforce-readiness-smart-manufacturing-wrl-2026, ying-genai-journalism-assessment-2026, zhou-constructive-alignment-genai-business-2026, polanco-dewitte-curriculum-tailoring-premium-2025, dombrovskis-ed-ai-how-course-development-2026, fudge-teaching-machine-learning-electrical-engineering-2025, valenzuela-ibarra-bottleneck-skills-curricular-design-2026, schweid-governed-generation-grade6-math-2026, pei-auditing-mathematics-curriculum-era-scientific-2026, chen-core-literacies-ai-age-2026, badiuzzaman-human-ai-subject-mapping-higher-education-2026]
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

> **課程設計** —— 在課程、學程與機構層次規劃並組織「教什麼」的過程，涵蓋學習目標、內容排序、評量策略與技能進階。在 AI 時代，課程設計必須在基礎知識與新興的 AI 能力之間取得平衡，決定的不只是學生學什麼，還包括他們如何學會與 AI 工具協作，並批判性地評估它們。

## 值得思考的問題

- 課程設計在學程層次追問學生應該學什麼，而學習設計在課程層次追問如何學。當 AI 重塑一個學科時，你認為這兩層之中哪一層應該先改變？
- 當 [[generative-ai|生成式 AI]] 自動化執行層次的工作，有人主張課程必須轉向系統設計、抽象化與 [[critical-thinking|批判性評估]]。你認為若低階技能被淡化，學生會失去什麼？
- AI 時代的課程重新設計常被定框為工具流暢度與基礎知識之間的平衡。你在哪裡看過這個平衡倒向某一邊太多？
- SAIL 架構把 AI 素養視為跨年齡、層層架起的，並設計來處理取用之外更深層的「數位落差」。把 AI 素養嵌入整個課程，與加開一門 AI 課程有何不同？
- 如果每個學科現在都需要把 AI 能力嵌入其中，誰該為課程變革負責——講師、學程，還是機構——而教育者需要什麼才能在當中成功？
- 課程是橫跨數年的技能序列，而不只是一份主題清單。這種較長的視角，如何改變一個「AI 素養單元」是否真能留下來的判斷？

## 導論

課程設計在學程層次處理教育的 *教什麼*，補足在課程層次處理 *如何教* 的 [[learning-design|學習設計]]。相關研究探討 AI 如何重塑各學科的課程——從軟體工程、建築到綠色教育——以及教育者如何設計既能嵌入 AI 素養、又不犧牲學科根本的課程。

一套 AI 輔助課程開發的架構，記錄了哪些決定來自講師、哪些來自模型，以及各自依據什麼證據（[[dombrovskis-ed-ai-how-course-development-2026|Dombrovskis]]）。它的前提是：當一個模型依序觸及成果、教材與評量時，被侵蝕的是決定的出處，而不是產出品質。該論文報告的是設計，並明確表示未檢驗它是否能改善一門課程。

## 關鍵研究主題

**為 AI 時代重新設計課程** 是核心挑戰。**[[reshaping-cs-education-genai|Lee 等人]]** 彙整了關於重塑大學部 [[cs-education|資訊科學教育]] 的國際工作坊發現，主張當 GenAI 自動化執行層次的程式設計，課程必須轉向系統設計、抽象化與批判性評估，同時淡化低階的實作細節。**[[ase-26-agentic-software-engineering-curriculum|Gorsky]]** 把代理式軟體工程正式化為一門獨立學科，提出 21 個模組的課程，聚焦於「意圖的演化」與管理 [[agentic-ai|AI 代理]] 所需的實務紀律。兩者都連結到 [[ai-literacy|AI 素養]] 與 [[scaffolding|鷹架]]。

把這項變革視為系統性而非附加式的回顧，[[rewriting-curriculum-genai-pedagogy-2026|Sabani 等人（2026）]] 三角檢證了一項 [[meta-analysis-systematic-review|範疇回顧]]、209 筆紀錄的書目計量圖譜、36 篇文獻，以及十位學術主管的訪談，歸納出五項轉變——包括知識傳遞讓位給能力發展，地方實驗讓位給機構治理。

**課程圖譜與分析** 運用 AI 來理解既有課程。**[[ai-assisted-se-curriculum-syllabus-analysis-2026|Geng 等人]]** 分析 23 份 AI 輔助軟體工程課程的大綱，找出共同主題——[[prompt-engineering|提示工程]]、以 AI 進行程式碼審查、[[ethics|倫理考量]]——並推導出強調工具流暢度與基礎知識平衡的設計指引。**[[coursegraph-cs-course-comparison-2026|CourseGraph]]** 以計算方法比較不同機構的資訊科學課程結構。

**範疇可以是工具產出的性質，而不只是大綱本身的性質。** [[wu-curriculum-grounded-rag-programming-rct-2026|Wu 與 Lee（2026）]] 測量回應離散度，也就是 AI 回應中課程尚未教過的構念所占比例，並透過把檢索與提示約束在課程材料上，把它從 38% 降到 7%。因此課程設計也包括設定助理必須遵守的邊界，而不只是學生遵循的順序。

加權會改變課程分析所報告的內容：[[genai-curriculum-analytics-mapping-higher-ed-2026|Jayalath 等人（2026）]] 讓 GPT-o3-mini 為 48 份評量各自在七項企業技能間分配 100%，對照專家權重達到 Krippendorff's alpha 0.81，但對於描述中從未明說的技能，一致性轉為負值（-0.19）。

稽核本身可以是一個階段，而不是重新設計的前半段。[[rodafinos-llm-curriculum-audit-2026|Rodafinos（2026）]] 把學程檢視排成四組能在一次會議內完成的稽核提示——課程健康檢查、任務契合度測試、課程對能力的對照圖，以及成果標記——接著才從職缺公告與學科標準進行能力對照，並把修訂保留為可選的第三階段。任何能力若沒有至少兩項支持訊號，就不會成為核心優先事項，這使勞動市場掃描不至於決定課程。治理層是讓這種分離得以成立的關鍵：一份在各次執行間保持不變的課程證據包、一份記錄版本、操作者與模型的提示日誌、重複執行檢查，以及一份連結到核准單位的決策日誌，讓 [[llm|LLM]] 的產出以帶時間戳的產物、而非研究發現的身分進入委員會審議。

[[chen-genai-competence-framework-engineering-curriculum-2025|Chen 等人（2025）]] 提出以「修訂層級」作為課程變革的單位：學程檢視之後，每個既有模組被歸為高度、中度或低度修訂，這決定了教職員是要重寫內容、在技術內容中加入生成式 AI 應用，還是內容不動、只重新設計 [[assessment|評量]]。這個分類把一句能力陳述轉化為工作計畫與成本估算，並使低度修訂的模組成為常態案例而非例外。這是一項提案；沒有學程實際執行過，論文也未報告任何成果。

**模組化結構比當前內容更耐久。** 當領域的變化快過檢視週期時，一個模式會反覆出現：穩定的核心是 [[ai-literacy|AI 素養]]、批判性評讀、偏誤偵測與 [[ethics|倫理]]，而特定領域與在地可得的工具內容則以模組形式附加，每六到十二個月重新檢視（[[bursic-ai-residency-education-curriculum-2026|Bursic 等人（2026）]]）。所述的案例是[[graduate-education|研究所層級]]的 [[medical-education|醫學教育]]，但這個原則可以推廣：學程承諾的是能挺過工具更迭的能力，並把工具特定的那一層排定替換。

**倫理內容需要一套因應架構，而不只是意識。** 在 584 位未受 AI 課程洗禮的[[undergraduate-education|大學生]]中，能力提升了倫理意識（β = 0.644），而倫理意識又提升了[[anxiety-and-stress|焦慮]]（β = 0.439）；只指出問題、卻不教它們如何被治理，會讓意識本身成為壓力源（[[mu-ai-competence-ethical-awareness-anxiety-2026|Mu 等人（2026）]]）。

**AI 素養的整合** 把 AI 能力嵌入各學科。**[[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|SAIL]]** 提供一套可跨所有年齡與教育階段套用的鷹架式 AI 素養架構，處理第二與第三層的 [[digital-divide|數位落差]]。**[[tracing-genai-literacy-interaction-patterns|Chen 等人（2026）]]** 檢視 AI 素養如何透過互動模式發展。**[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]** 探討協作式的[[ai-literacy-development|AI 素養課程發展]]取向，連結到 [[collaborative-learning|協作學習]]。

LearnAI 展示了嵌入式的樣貌：在五個學科 18 門既有課程中（293 位學生）安排一層廣泛接觸的短講，搭配由受訓過的大學部同儕輔導員帶領、自由參加的一對一共創時段，讓能力混合的[[learners|學習者]]能在自己的程度上接觸 AI 任務（[[learnai-just-in-time-ai-cocreation-university-2026|Qu 等人（2026）]]）。

實務中的整合落後於架構。[[critical-media-literacy-education-2026|Santos-Albardía 等人（2025）]] 發現，受調查的教育與新聞系學生中只有 13.8% 表示課程涵蓋批判性媒體分析，對比 97.8% 認為這很重要；他們的專家訪談把這個落差追溯到 [[teacher-education|師資培育]] 偏重技術與教學技能、而輕視[[information-and-media-literacy|媒體教育]]。

一項涵蓋 39 項 STEAM 研究（2016–2025）的 PRISMA 回顧，發現 AI 素養要素有類似的失衡：各項實施發展了技術素養——基本 AI 概念、[[computational-thinking|運算思維]]、[[statistics-and-data-science-education|資料素養]]——卻未充分發展倫理意識、創造性想像，以及與 AI 一同創造、管理與設計，因此依這些面向逐一稽核每個單元是實務上的回應（[[niri-steam-ai-literacy-review-2026|Niri 等人，2026]]）。

[[student-experience|學生的聲音]] 是另一項設計輸入：166 位商學系應屆畢業生中有 84% 希望自己的課程教授 GenAI，85% 認為這對就業力至關重要，而只有 7% 曾從大學學到相關內容（[[rook-plumb-genai-curricula-student-insights-2026|Rook 與 Plumb（2026）]]）。

一項涵蓋 42 篇研究的職前 [[ai-education|AI 教育]] 回顧發現，課程正從技術內容轉向以 AI4K12 與「AI 的五大概念」等架構為基礎的能力本位模式，[[ai-literacy|AI 素養]] 被視為跨課程的能力，而用以評量它的標準化工具仍然缺席（[[caruana-pre-university-ai-education-slr-2026|Caruana 等人（2026）]]）。

講師與雇主只在 26 項 AI 技能中的一項上看法一致——為 AI 輔助的工作設定務實的期待——而 26 項中只有三項由半數以上的講師教授，這是該報告關於高等教育與雇主之間 AI 技能落差的證據（[[ithaka-sr-ai-skills-college-graduates-2026|Fried（2026）]]）。

K-12 機器學習活動設計仍停留在表面：一項支撐 ICE-T 架構的回顧發現，不可見的使用、按鈕互動與模型部署占了編碼後監督式學習活動的近 60%，開放式創造只出現兩次，技術與社會視角同時出現的活動僅約 3%（[[icet-ml-education-trust-2026|Haritz 等人，2026]]）。

**[[discipline-specific-aied|領域特定]] 的課程創新** 把課程設計應用於特定領域。**[[genai-architecture-education|Kapsalis（2026）]]** 探討生成式 AI 如何重塑建築設計 [[pedagogy|教學法]]。**[[talebzadeh-ai-green-education-2026|Talebzadeh（2026）]]** 檢視綠色教育課程中的 AI 整合。**[[connected-ai-lesson-planning-vietnam|Doan Viet 等人（2026）]]** 與 **[[llm-cultural-relevance-k12|Wang 等人（2025）]]** 處理 [[culturally-relevant-pedagogy|文化回應式課程設計]]。

**把 AI 嵌進學科之內，而不是放在旁邊。** 一套三層（入門、應用、進階）的 AI 課程，把 [[machine-learning|機器學習]] 折進既有的熱流工程主題，貫穿一門 39.1 小時的課程，而不是加開資訊科學選修，避免增加機械工程學生的負擔，並公開其大綱、資料與程式碼（[[mechanical-engineering-ai-curriculum-2026|Li 等人（2026）]]）。

一個新聞案例展示了價值優先的變體：一套價值—流程—能力的三角鷹架，把學生從純人力的報導推進到 AI 整合的工作，然而 9 人中有 8 人（89%）表示對倫理決定有信心，而關於著作權與偏誤的調查題項卻顯示理解僅止於表面（[[ying-genai-journalism-assessment-2026|Ngu 與 Weller（2026）]]）。

**[[governance|機構]] 架構** 處理大規模的課程變革。**[[finkelstein-principled-ai-education-2025|Finkelstein（2025）]]** 與 **[[finkelstein-principled-ai-education-2025|Finkelstein（2025）]]** 提出跨教育學程整合 AI 的原則。**[[ai-adoption-training-public-sector|Santana（2026）]]** 檢視公共部門教育中 AI 課程採納的障礙。

**在學程層次安排 AI 的順序。** [[refrain-amplify-genai-curriculum-2026|Torres-Sahli 等人]] 提出「先克制、再放大」的架構，在學程層次安排生成式 AI 的出場順序：在某項能力正在形成時先不提供生成式工具，等學生能夠指揮它、判斷它的回報時再還原，用它放大該能力。這個架構以「形成 vs. 卸載」的判準治理（某段工作是建構一項能力，還是只是讓它穿過工具），把課程設計連結到 [[cognitive-offloading|認知卸載]]、[[self-regulated-learning|自我調節學習]] 與 [[academic-integrity|學術誠信]]，並在每個「克制到放大」的轉折點設置難以作假的中途檢查。

最高階段的槓桿不是更多課程：在 89 個獲贊助的畢業專題中，從 [[career-development-and-readiness|勞動力準備度]] 第 6 級進到第 7 級，是由嵌入產業的經驗把關——建教合作與製造業推廣夥伴關係（Manufacturing Extension Partnership）的專案——因此學位需要的是工作整合學習，而不是又一門技術選修（[[workforce-readiness-smart-manufacturing-wrl-2026|Smith 等人（2026）]]）。

模型能力的一項課程層次後果，是抗 AI 的設計會過期。資訊科學教育者描述他們如何依模型當時還做不到的事來校準作業，然後看著校準失效——一位資安講師的題目在七八個月前需要真正的 [[problem-solving|問題解決]]，後來卻直接被解出——一位主持人估計保存期限約為一個學期。這場工作坊的結構性發現是：幾乎每一項調適都由個別講師在單一課程內完成，缺乏持久的課程回應所需的機構協調（[[computing-assessment-genai-workshop-report-2026|Akbar 等人，2026]]）。

**允許生成式 AI 時的整門課程對齊。** 一門 2026 年重新設計的核子與粒子 [[physics-education|物理]] 入門課（[[ai-particle-physics-education-redesign-2026|Mikhasenko 等人]]）整合了三種角色分明的活動類型——講課負責概念與符號、演習課負責標準解析練習、作業則是探索性、「研究形狀」的元件，由格外困難、需多種方法的題目組成。所報告的摩擦（未宣告的程式設計先修要求、時間不足以理解而不只是取得答案，以及講課、演習、作業與 [[summative-assessment|考試]] 之間的不對齊）說明，允許生成式 AI 會迫使整門課程進行對齊工作，而不是只改一種作業類型。他們建議的結構把允許 AI 的探索性工作保留為可加分的進階任務，而由無輔助的筆試決定成績。

**當先修課程來得太晚，課程就必須自己補上。** 德州東 A&M 的「電機工程師計算」重新設計（[[fudge-teaching-machine-learning-electrical-engineering-2025|Fudge 等人（2025）]]）把課程安排在線性代數與工程機率之前，因此課程自行教授矩陣數學，而不是假設已涵蓋。運算技能被對應到「工程與科技導論」、「計算」、「數位電路」與「應用 ML」中，標明何處初次引入、何處重複使用，而不是由一門課獨自擁有。這是一個設計案例，而非受控試驗，但它展示了當課表與先修要求無法對齊時，學程層級的排序會是什麼樣子。

**課程整合是介入本身，而不是包裝。** 一項在教室內隨機分派的預註冊弗拉芒 [[rct|試驗]]，把 2,440 位[[secondary-education|中學生]]分到傳統教學、通用 [[conversational-ai|聊天機器人]]，或是以同一模型骨幹、為財務素養模組打造的聊天機器人。通用工具與傳統教學打平（−0.004 SD），而量身打造的工具使立即學習提升 0.126 SD。它做到這點，是靠把模組完成率提高 13.2 個百分點，而通用工具毫無影響（[[polanco-dewitte-curriculum-tailoring-premium-2025|Polanco-Jiménez 與 De Witte，2025]]）。對課程設計者而言，這個結果重新界定了自建或購買的問題：報酬來自把練習、[[feedback|回饋]]與範疇對齊到所教的序列，而不是來自基礎模型。同一項研究也讓完成率成為值得留意的課程設計成果，因為樣本中大多數人從未完成模組，而學習估計取決於如何處理這些缺失的分數。

**區分整合模式的，是對齊的深度，而不是使用的頻率。** 在 17 個商學模組案例中，六個把 GenAI 系統性地嵌入教學、學習與評量（建構式），九個作法不一致（混合式），兩個零星為之（臨時式）；建構式的案例在投入、能力與課程相關性上報告了最強的成果（[[zhou-constructive-alignment-genai-business-2026|Zhou 等人（2026）]]）。

Schofield 與 Zhou（2025）提出一套五步對齊序列，對象是模組而非學程：把 AI 使用寫進預期學習成果，成為帶有受詞與標準的動詞；設計能證明它的 [[assessment|評量]]；選擇工具；建構活動；然後監測。第一步承擔了論證，因為建構式對齊只提供結構，別無其他：它對 [[ai-literacy|AI 素養]] 由什麼構成保持沉默，因此一個只列出允許工具的模組，記錄的是一項許可，而不是一項成果。監測被提為一個步驟，而不是事後補救；而一個模組無法對齊到尚不存在的學程成果（[[schofield-rethinking-ai-integration-higher-education-2025|Schofield 與 Zhou，2025]]）。

**批判性檢視建構式對齊的建議。** 上述文獻報告的是實務中的對齊，[[mcinnes-salvaging-constructive-alignment-genai-2026|McInnes 等人（2026）]] 則把指引本身當成論述來閱讀。他們對 2022 年 11 月至 2025 年 4 月間出版的 14 份灰色文獻——多為機構網頁與位居中樞的 [[educational-development|教學發展單位]] 所寫的篇章——所做的 [[qualitative-research|批判論述分析]] 發現，建構式對齊被呈現為一個效率問題。生成式 AI 是「草擬 [[rubrics|評分規準]] 的有效且高效率方式」，能「簡化流程」，並被擬人化為「教育專家和助理」、「對練夥伴」或「教學設計的智慧助理」。學術人員只提供「學科內容專業」，工具則承擔「發展學習目標、組織課程內容……以及對齊課程組成部分的粗活」。複製貼上的提示食譜與編號範本把建構式對齊定框為可標準化的產品，產生三種失敗模式：表演性（只是看起來對齊的對齊）、抹除情境性與批判性的脈絡，以及把對齊與建構面向混為一談的淺薄對齊。他們的補救重新安排了課程設計的工作流程。教育者必須足夠理解建構式對齊，才能在把任何部分委派出去之前指揮、評估並拒絕 AI 的產出——並把任何工具限定為受機構範疇約束、以本地政策、評分規準與畢業生素養為基礎的 [[rag|檢索增強]] 代理，其「閾限導師」角色延伸而非取代與 [[educational-development|發展者]] 的關係。

**生成與課程對齊的建模任務。** AI 平台可以透過產生與課程對齊的題目與教學建議——以設計原則與 [[rag|檢索增強]] 生成為基礎——來解決教師缺乏時間與資源設計高品質 [[math-education|數學建模]] 任務的問題，這個取向以國中數學的正變為例說明（[[ai-modeling-problem-generation-platform-2026|Lo 等人，2026]]）。課程讀物本身現在也成為生成目標。Sidorkin（2026）在一門研究所教育領導課程中，以每週 AI 生成的讀物取代商業教科書。雖然學生評價這些讀物有用、75% 同意自己學到的比在類似課程中多，但 4,487 頁的紀錄中只有約 0.80% 的頁面帶有 APA 式文內引用，約 1.03% 的頁面把具名的校園或大學系統與斷言式的政策主張並置，卻沒有可查證的來源。課程材料的教訓是：把生成的讀物當成講師審閱下的草稿生產，為提示設計與查證的講師人力編列預算，並把經過審核的來源策展進助理，而不是讓學生從脈絡推斷來源品質。

**課程進入教室那一層的 AI 輔助備課。** 在課程變成實際教學的那一點上，[[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo 與 Tahir（2025）]] 以實驗比較教師自行設計與 ChatGPT 輔助的教案，場域是兒童 [[stem-education|STEAM]] [[arts-and-media-education|藝術教育]]，發現六位專家教授對 AI 輔助教案的評分顯著較高（中位數 20.5 對 17.6，p = .002，效果量大）。他們顯示效益取決於教師如何委派：建議的方法是在教師自行勾勒的教案中補足內容缺口（保留教師的設計 [[agency|自主]]），而不是委派整份教案。他們也貢獻了一套角色—指示—最終目標的提示範本，用於可重現、品質可控的生成——這是 AI 備課在嵌入而非取代教師課程決定時最有力的證據。在科學教育中，專家驗證對平台設計得出類似的結論：[[karaismailoglu-ai-lesson-plans-science-experts-2026|Karaismailoglu、Surmeli 與 Yildirim（2026）]] 請十一位 [[science-education|科學教育]] 專家，就對齊土耳其修訂課綱與工程 [[design-based-research|設計本位]] 學習模式的六年級教案，評比 ChatGPT-4 與一個教育導向工具（Teacher's Buddy）。教育導向平台在全部八項品質判準上都得分較高——包括回饋密集的階段與課程對齊——這是把教學結構嵌入 AI 會產生更對齊的產出的證據。然而仍有部分專家偏好通用型教案，因為它的社會情緒著重更強，而 11 人中有 7 人認為這些教案「修正後可用」，而非可直接使用。平台選擇與提示定框——不只是 AI 本身——形塑了生成教案對齊課程標準與流程模式的程度。

讓 AI 草擬在生產環境中可靠的是結構，而不是提示的措辭：[[curriculum-as-code-instructional-design-2026|Paiva（2026）]] 的「課程即程式碼」流程積極裁減脈絡，並在 28 個專案脈絡中逐節生成材料，把講師的備課時間從每次教學約八小時降到兩小時，且沒有留下任何概念或數學上的 [[hallucination-risk|幻覺]] 需要 [[human-in-the-loop-ai|人工審閱]] 抓出來。

[[lee-ai-convergence-curriculum-korean-university-2026|Lee、Ha 與 Lee（2026）]] 普查了一整份課程，而不是抽樣幾門課，並把明確表述 AI 的課程（1.5%）與已經預設 AI 的潛在候選（11.7%）分開，這是對學程層次重新設計論證通常只斷言、而不測量的表述落差所做的量化。

一個瞄準學位中段的共同設計替代方案，產出四類能力，由 16 位大學部與研究所課程學生、11 位教學學者與七位教育科技產業代表，在三次工作坊中共同建構。研究者選擇「能力」（capabilities）一詞而非技能或職能，不把任何一項設為必要，並把這份清單當成進一步對話的基礎，而不是要嵌入的成果（[[bearman-capabilities-studying-with-ai-2026|Bearman，2026]]）。

## 與相關概念的連結

課程設計直接連結到 [[learning-design|學習設計]]——課程界定教什麼，教學界定如何教。它連結到 [[ai-literacy|AI 素養]]，因為嵌入 AI 能力是主要的課程挑戰；連結到 [[teacher-role|教師角色]] 與 [[educational-development|教育發展]]，因為課程變革需要教育者的準備；也連結到 [[scaffolding|鷹架]]，因為設計良好的課程會跨課程與跨年級地鷹架技能發展。[[higher-ed|高等教育]] 與 [[k-12]] 的連結，反映了課程設計跨教育階段的相關性。在學程層次上，它是 [[learning-environments-as-systems|學習環境作為系統]] 所處理、與課程、機構及政策相互作用的層次之一。

**選擇一套 AI 素養架構，就等於選擇一套沒有人做過對照的詞彙。** 在一項涵蓋 50 套 K-12 架構的範疇回顧中，[[kharbach-k12-ai-literacy-frameworks-scoping-review-2026|Kharbach 等人（2026）]] 發現能力定義在認知、情意、行為、倫理與社會面向上趨於一致，但標籤與構念並未對齊。只有 ABCE 架構接近一套共享的[[educational-measurement|測量傳統]]，並在香港、上海與台灣通過驗證；而跨年級的能力進程被反覆提出，卻未在任何地方被檢驗。

## 對實務的意涵

- 課程主管可以把課程稽核當作修訂前的一個獨立階段，維持常設的證據包、提示日誌與決策日誌，讓模型產出以有日期的成品抵達委員會。

- 課程設計者可以把既有模組區分為不同的修訂層級，分開那些需要重寫內容的、需要新增 AI 應用程式的，以及只需要重新設計評量的。

- 教師可以把課程根基式助理的邊界視為一項課程決定，並把它的來源限制在已教授的教材，使其不引入不熟悉的構念。

- 行政主管可以保護 AI 素養、批判性評讀、偏誤偵測與倫理等穩定核心，同時安排工具特定模組定期汰換。

- 評量設計者可以在選擇工具或建構活動之前，把預期的 AI 使用寫進學習成果，形式是帶有對象與標準的動詞。

- 師資培育者可以要求教育者理解建構性對齊，到了能指揮、評估並拒絕模型產出的程度，再委派設計序列的任何部分。

## 常見誤解

- **「一個 [[llm|LLM]] 只要在高信度下驗證過一次，就能繪製課程圖譜。」** GPT-o3-mini 為 48 份評量各自在七項企業技能間分配 **100%**，對照專家權重達到 **Krippendorff's alpha 0.81**——而 **一致性** 在特定技能上崩解。整體信度高、一致性卻不均，是信任這份對照之前該檢查的模式。
- **「嵌入 AI 素養就是在課程表上加一門課。」** LearnAI 展示了嵌入的形式：**五個學科 18 門既有課程中（293 位學生）的一層廣泛接觸短講**。接觸是分散在整份課程之中，而不是集中成一個單元。
- **「學生進來時就已經能批判性地評估媒體。」** 只有 **13.8% 受調查的教育與新聞系學生** 表示課程涵蓋批判性媒體分析，對照 **97.8% 認為這很重要**。重視一項技能與被教導它之間的落差，就是課程的切入點。
