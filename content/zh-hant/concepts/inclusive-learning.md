---
connected_resources: [mglearn]
title: 融合學習
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/inclusive-learning"
source_updated: "2026-12-17T20:22:47-05:00"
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
foundations: [ai-education, learning-design]
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity, universal-design-for-learning]
connected_faqs: [ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching]
level: [special education, higher ed]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, equity-in-ai-education, accessibility, assistive-technology, special-education, learning-design, universal-design-for-learning, neurodiversity, student-experience, ai-literacy, higher-ed, k-12, cs-education, assessment, academic-integrity, privacy, generative-ai, ai-education, educational-robotics, educational-nlp, sociocultural-learning, adaptive-learning, speech-and-voice-technologies]
connected_articles: [prompt-privilege-equitable-ai-access-2026, adhd-video-segmentation-computing-education, llm-question-generation-deaf-hard-of-hearing-2026, text-simplification-its, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, pepper-robot-sign-language-lis-2025, behaviorally-adaptive-visual-diversion-assessment-2026, dyslexlens-dyslexic-learners-ai, neurodivergent-computing-students, genai-minoritized-knowledges-disability, embodied-string-learning-blindness-low-vision-musicians, suacode-african-students-motivations, ludia-udl-ai-thought-partner-2026, special-r1-rl-special-education, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026, alenezi-ai-learning-analytics-inclusive-support-kuwait-2026, adigun-enabled-sign-language-interpretation-learning-2026, chen-inclusive-creation-adults-down-syndrome-2026, maberah-inclulearn-user-centered-adaptive-tutoring-2026, rehman-integrating-chatgpt-inclusive-sustainable-learning-2026, gomez-nino-teachers-conceptions-inclusive-mathematics-learning-2026, saleh-use-self-learning-higher-education-2026, kalodanis-haptic-interfaces-inclusive-education-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **融合學習** —— 設計與提供能容納多元[[learners|學習者]]需求的教育經驗，涵蓋身體、認知、感官與情境差異。在教育中的 AI [[research-methods-aied|研究]]中，融合學習同時檢視 AI 工具如何為身心障礙與神經多樣學習者移除障礙，以及 [[ai-technologies|AI 系統]]本身必須如何設計，才不會製造新的無障礙落差。

## 值得思考的問題

- 無障礙的工具不保證融合的教學，輔助科技也不保證有意義的[[agency|能動性]]。移除某種格式的障礙，與把教育設計成每個人都能有意義地參與，兩者差別在哪裡？
- 融合學習是傘形概念，它涵蓋的四個概念各自回答不同的問題。在你自己的情境裡，AI 落在哪一個位置——而你真正想回答的是哪一個問題？
- 一項研究發現，配有固定暫停的 AI 分段影片消除了 ADHD 與非 ADHD 學習者之間的表現落差。為某一群體的需求而設計，如何可能改善每個人的學習？
- AI 系統被描述為在移除舊有無障礙落差的同時，也冒著產生新落差的風險。一個以文字為基礎、視覺化、時時連線的 AI 工具，可能默默排除了哪一種學習者？
- 融合評量研究揭露了防弊措施與容納視覺處理需求學習者之間的張力。當安全與無障礙衝突時，這種取捨該如何決定——由誰決定？
- 好幾項工具反轉了[[edtech-platform|教育科技]]必須是視覺化的假設——例如為視覺障礙學習者設計的[[speech-and-voice-technologies|語音優先]]夥伴。你自己的工具或教材，可能對「預設」學習者做了什麼假設？

## 引言

融合學習是一項設計上的承諾：教育應被建構成所有學習者都能有意義地參與，而不是事後為跟不上的學習者調整。它在這裡作為鄰近但不同概念的傘形框架——[[accessibility|無障礙]]（每個人都能感知並操作格式嗎？）、[[assistive-technology|輔助科技]]（哪些工具能橋接個人的[[digital-divide|取用落差]]？）、[[universal-design-for-learning|通用學習設計]]（設計應如何預先設想變異性？）——並把[[neurodiversity|神經多樣性]]與[[special-education|特殊教育]]當作設計情境，而非例外來處理。AI 的進入既是承諾（個人化、調整、翻譯），也是新的排除來源（成本、資料、語言覆蓋率，以及模型內建的假設）。

## 相關概念如何彼此契合

融合學習是**傘形**概念；下列頁面位於其中，各自回答不同的問題。它們彼此重疊但不能互換——知道一項主張屬於哪一個概念，能讓分析保持精確：

| 概念 | 它回答的核心問題 | 典型焦點 |
|---|---|---|
| **融合學習**（*傘形概念*） | 我們如何[[design-education|設計教育]]，讓所有學習者都能有意義地參與？ | 跨越學習者變異性的教學整體設計 |
| **[[accessibility|無障礙]]** | 每個人都能感知並操作*格式／媒介*嗎？ | 字幕、替代文字、逐字稿、對比、鍵盤／螢幕閱讀器相容性、WCAG |
| **[[assistive-technology|輔助科技]]** | 哪些工具／設備能橋接個人的取用落差？ | 螢幕閱讀器、TTS／STT、點字／觸覺、字幕、AI 調整措施 |
| **[[special-education|特殊教育]]** | 我們如何對有診斷障礙的學習者提供教學？ | IEP、個別化調整、障礙別輔導——**主要是 [[k-12]] 的用語（IDEA／法定權益）** |
| **[[universal-design-for-learning|通用學習設計]]** | 我們如何從一開始就預先內建彈性？ | [[student-engagement|投入]]、表徵、行動／表達的多元方式 |

實務上：**UDL** 是*預防*障礙的設計哲學；**無障礙**是移除*格式*障礙的屬性；**輔助科技**是個人使用的*工具*層。**特殊教育**是針對已診斷障礙的*教學*領域——而且它主要是 **K-12** 的用語，至於在**[[higher-ed|高等教育]]**（以及日益增加的 K-12），更常見的框架是[[universal-design-for-learning|通用學習設計]]。**融合學習**是把它們聚在一起、圍繞公平參與這個共同目標的傘形概念。無障礙本身不保證融合的教學，輔助科技也不保證有意義的能動性——這就是為什麼這個傘必須涵蓋所有這些概念。

融合學習位於[[equity-in-ai-education|公平]]、[[learning-design|課程設計]]與[[special-education|特殊教育]]的交會處，並由[[assistive-technology|輔助科技]]的具體工具層與[[accessibility|無障礙]]的設計屬性所支撐。有別於事後把取用功能改裝上既有系統的狹窄調整措施，融合學習的視角——以[[universal-design-for-learning|通用學習設計]]為基礎——主張環境應從一開始就為人類多樣性的完整範圍而設計。研究探討 AI 如何透過自動化內容轉換、適性評量介面，以及以[[neurodiversity|神經多樣使用者]]的生活經驗為起點所設計的工具來促成這件事。

### 主要研究主題

**AI 驅動的內容無障礙**展示了自動化流程如何減少障礙。**[[adhd-video-segmentation-computing-education|Pimenova 等人]]** 顯示，配有固定暫停的 AI 分段[[video-education|教學影片]]消除了 ADHD 與非 ADHD 學習者之間的表現落差——這是透過自動化內容轉換實現通用學習設計的強力證據。該研究連結到[[neurodivergent-computing-students|Zastudil 等人（2026）]]關於[[collaborative-learning|協作學習]]結構如何影響神經多樣者舒適度的研究。**[[llm-question-generation-deaf-hard-of-hearing-2026|Chen 等人]]** 為聾與聽障學習者設計了一套由 [[llm|LLM]] 驅動的提問生成系統，導入視覺與情緒提問策略，鎖定影片中視覺或情緒困難的時刻——同時揭露以文字為基礎的 AI 提示與 DHH 學習者以手語為第一語言之間的持續落差，凸顯語言與文化敏感之 AI 設計的必要。**[[text-simplification-its|MuTSE]]** 處理另一項互補的障礙——閱讀程度——評估用於[[intelligent-tutoring|AI 家教]]的 LLM 文字簡化，透過[[human-in-the-loop-ai|人在迴路]]的評估架構，讓內容複雜度符合每位學習者目前的程度，而不是依賴會漏掉[[pedagogy|教學]]品質的語言學指標。

充滿方程式的影片可以被製作成無障礙的，而不必靠人工轉錄：一套 Gemini 加 LuaLaTeX 的流程把 16 部教學[[physics-education|物理]]影片轉成 PDF，通過 PDF/UA-2 與 ISO 32005 驗證，只有一部影片需要第二次嘗試（[[gemini-lualatex-physics-video-transcription-2026|Looney & Duston（2026）]]）。

**感官無障礙：盲、低視力與聾學習者。** 好幾篇文章反轉了教育科技必須是視覺化的假設。**[[kutti-ai-voice-first-learning-companion|Kutti AI]]** 讓口語對話成為視覺障礙兒童主要且充分的模態——即時困難偵測、[[multilingual-learning|多語]]答案比對，以及離線優先的裝置端 ASR，同時移除了視覺依賴與連線需求。**[[tactile-statistical-graphs-accessibility|Obiuwevwi 等人]]** 建構了一套可重複使用的流程，能在不到 250ms 內為盲／低視力學生生成觸覺的 3D 列印統計圖表，並可選擇性地從影像進行 LLM 圖表擷取。**[[pepper-robot-sign-language-lis-2025|Bolla 等人]]** 探討 Pepper 社交機器人能否產出可理解的義大利手語，與一位聾學生及專業口譯員共同設計 52 個手勢——把[[educational-robotics|教育機器人]]延伸到聾學習者的溝通無障礙，同時凸顯再現非手動成分（面部表情、姿態）這項對意義至關重要的挑戰。**[[khlaif-assistive-genai-visually-impaired-2026|Khlaif 等人（2026）]]** 把這條研究線延伸到高等教育，在一項涵蓋巴勒斯坦 21 位視覺障礙[[undergraduate-education|大學部學生]]的[[qualitative-research|質性]]個案研究中發現，GenAI 會依個人概況調整步調、內容與呈現方式，並跨模態轉換複雜的學術文本。學習者把 GenAI 視為補充而非取代教師，在促成參與的同時保住人的連結。

**融合評量設計**要處理安全與無障礙之間的張力。**[[behaviorally-adaptive-visual-diversion-assessment-2026|BAVD]]** 提出一套適性視覺轉移的理論架構，既能抵抗螢幕截圖作弊，又能容納有視覺處理需求的學習者——明確地建模防弊措施與融合學習原則之間的取捨。這連結到更廣泛的[[academic-integrity|學術誠信]]與[[assessment|評量]]顧慮。

**神經多樣學習者的經驗**以身心障礙與神經多樣學生的聲音為中心。**[[neurodivergent-computing-students|Zastudil 等人]]** 發現，神經多樣的運算領域學生需要結構化的作業、小而穩定一致的團隊，以及明確的角色界定——這些偏好是[[intelligent-tutoring|AI 家教]]與協作工具必須容納的。**[[dyslexlens-dyslexic-learners-ai|DysLexLens]]** 分析閱讀障礙學習者的論壇討論，揭露他們雖然重視 AI 對讀寫的支持，卻因輸出品質不穩定與缺乏公平的調整措施而面臨顯著的無障礙障礙。兩者都連結到[[special-education|特殊教育]]與[[student-experience|學生經驗]]。

**[[cognitive-offloading|認知卸載]]與取用—發展的取捨。** [[seung-basham-cognitive-offloading-swld-2026|Seung & Basham（2026）]] 顯示，對有學習障礙的學生而言，同一套降低閱讀與[[writing-education|寫作]]取用障礙的 GenAI（文本分級、摘要、草稿支援），若不加節制，可能取代這些學習者最需要的理解、規劃與監控練習——這是融合學習核心的公平張力。因此融合設計必須考慮的不只是工具是否*無障礙*，還包括它是否保住學習者發展出那項取用原本要促成之能力的機會。

**閱讀障礙支持：偵測、協助與[[personalized-learning|個人化]]。** 一項 2026 年的跨學科[[meta-analysis-systematic-review|系統性回顧]]（Dabaghi、D'Urso 與 Sciarrone，PRISMA 引導，2018–2024，n=72）發現 AI 在偵測、輔助支持與個人化學習各環節支持閱讀障礙學生——但這些支線是平行演進而非整合，更多由技術機會驅動，而非由整合的教育理論驅動。以機器學習為基礎的教育協助工具涵蓋五個領域（特定應用、[[student-engagement|投入]]、個人化、推薦、通用支持），卻偏重技術效能與分類準確率，而忽略生態效度與實際課堂部署。偵測研究（[[sensor-and-gaze-analytics|EEG]]、眼動追蹤、ML 模型）顯示對早期介入具有診斷前景，但往往需要專門設備與受控環境，限制了在典型學校情境中的可擴展性與無障礙性。未解的挑戰包括實驗驗證有限、可擴展性、涉及敏感學生資料的[[ethics|倫理]]／[[privacy|隱私]]顧慮、[[teacher-role|教師]]支持與培訓有限，以及語言／文化障礙（多數研究以英語族群為對象）——凸顯融合學習必須把技術能力與經過驗證、可擴展且具倫理基礎的部署配在一起。

**以障礙為中心的 AI 批判**檢視 AI 系統如何可能邊緣化而非納入。**[[genai-minoritized-knowledges-disability|Tali-Otmani]]** 主張，高等教育中的[[generative-ai|生成式 AI]] 系統因英語、西方中心的訓練資料，而主動邊緣化以障礙為中心的認知方式——連結到關於知識論正義的[[equity-in-ai-education|公平]]顧慮。

**正式診斷的把關，排除了工具宣稱要服務的學習者。** 在[[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel 等人（2026）]]針對神經多樣學生數位輔助科技 40 項研究的範疇回顧中，有 28 項把正式診斷設為參與條件，只有三項處理的是環境而非學生。

**實務中的無障礙工具**顯示 AI 如何擴大參與。**[[suacode-african-students-motivations|SuaCode]]** 證明以智慧型手機為基礎的程式設計課程能觸及低資源非洲情境的學生，那裡具備程式設計技能者不到 1%。**[[embodied-string-learning-blindness-low-vision-musicians|Pimenova 等人]]** 與盲及低視力音樂家合作發展非視覺的學習策略，以障礙者主導的[[embodied-learning|具身]]設計為中心。**[[ludia-udl-ai-thought-partner-2026|LUDIA]]** 提供一套免費、私密、多語的 AI 思考夥伴，把教育者與 UDL 原則連結起來。**[[special-r1-rl-special-education|Special-R1]]** 把[[reinforcement-learning|強化學習]]延伸到跨障礙概況的認知與溝通多樣性建模。

**政策落後於部署。** 100 所頂尖大學中，沒有任何一所訂有 AI 無障礙政策，儘管 93% 部署了 AI 驅動的校園服務（[[chan-ai-institutionalization-index-global-universities-2026|Chan（2026）]]）。

### 與相關概念的連結

融合學習與[[equity-in-ai-education|公平]]深度相連——無障礙不只是技術顧慮，而是誰能參與學習的問題。它與[[accessibility|無障礙]]相連，作為具體的取用層；與[[assistive-technology|輔助科技]]相連，作為工具層；與[[universal-design-for-learning|通用學習設計]]相連，作為其理論基礎；與[[special-education|特殊教育]]相連，處理障礙別取徑；與[[learning-design|課程設計]]相連，處理課程與工具如何被建構；並與[[neurodiversity|神經多樣性]]相連，作為把差異重新框定為多樣性而非缺陷的視角。手語機器人與觸覺工具的研究把無障礙連結到[[educational-robotics|教育機器人]]與[[educational-nlp|教育自然語言處理]]，而文字簡化則把它連結到[[sociocultural-learning|社會文化學習]]與[[adaptive-learning|適性學習]]。[[ai-education|教育中的 AI]]與[[generative-ai|生成式 AI]]的連結則同時凸顯承諾（自動化內容調適）與風險（複製排除的 AI 系統）。

## 對實務的意涵

- **先為被排除的模態設計，而不是最後才做。** 從一開始就為盲／低視力使用者建構（[[kutti-ai-voice-first-learning-companion|Kutti AI]]、[[tactile-statistical-graphs-accessibility|觸覺圖表]]），會產出也能離線、在低資源情境運作的工具——無障礙是催化劑，不是事後改裝。
- **與目標社群共同設計。** [[pepper-robot-sign-language-lis-2025|手語機器人]]與[[llm-question-generation-deaf-hard-of-hearing-2026|DHH 提問生成]]顯示，社群參與會浮現設計者無法預想的障礙（例如以手語為第一語言）——把學習者與社群納入設計。
- **評估教學品質，而不只是語言學指標。** [[text-simplification-its|MuTSE]] 顯示 LLM 產出的變異需要人在迴路的評估，好讓簡化有幫助，而不是過度簡化。
- **用 AI 縮小表現落差。** [[adhd-video-segmentation-computing-education|AI 分段影片]]消除了 ADHD 表現落差——在證據顯示能均等化結果之處部署適性 AI。
- **明確處理安全／無障礙的取捨。** [[behaviorally-adaptive-visual-diversion-assessment-2026|BAVD]] 建模防弊措施如何可能無意間排除有視覺處理需求的學習者——在誠信與取用之間權衡。
- **取用可能取決於措辭，而不只是格式。** 在底層任務固定的情況下，模型準確率從低識讀程度措辭的 82.4% 上升到專家措辭的 83.4%，因此要求學生更會下提示，等於新增一項排除；一套在系統端把請求正規化的改寫器，在不改變內容的情況下移除了這項顯著落差（[[prompt-privilege-equitable-ai-access-2026|Jin 等人（2026）]]）。
- **防止 AI 複製排除。** [[genai-minoritized-knowledges-disability|以障礙為中心的批判]]警告，英語、西方中心的訓練資料會邊緣化障礙者的認知方式——在[[equity-in-ai-education|公平]]之外，也稽核 AI 工具的知識論正義。

## 常見誤解

**「無障礙的工具就是融合的課程。」** 無障礙回答一個問題——每個人都能感知並操作格式嗎——這是必要條件，但遠遠不夠。融合學習還要問哪些工具能橋接個人的[[digital-divide|取用落差]]，以及設計應如何預先設想變異，而不是事後改裝。一門課程若評量結構假設安靜的房間、可靠的寬頻與不中斷的時間，那麼即使介面相容於螢幕閱讀器，也只是解決了顯示問題，而把參與問題原封不動留著。

**「提供輔助科技就等於提供能動性。」** 兩者不同：輔助科技不保證有意義的能動性。一個讓學習者完成指定任務的工具，也可能把他們導向該任務最狹隘的版本，而鷹架與天花板的差別，在採用指標裡是看不出來的。

**「跟不上的學生只要學會更會下提示就好了。」** 那等於把系統缺陷轉成學習者的不足。在底層任務固定的情況下，模型準確率只從**低識讀程度措辭的 82.4% 上升到專家措辭的 83.4%**——一點之差——而要求更好的[[prompt-engineering|提示]]，是在既有排除之上再加一層。槓桿在系統端如何處理語言變異，而不在補救性的提示訓練。

**「為資源充足教室打造的工具，只要翻譯過就能服務低資源情境。」** 情境會改變設計限制。[[suacode-african-students-motivations|SuaCode]] 觸及低資源非洲情境的學生——那裡**具備程式設計技能者不到 1%**——靠的是為智慧型手機而非桌上型實驗室機器打造，那是不同的設計，不是同一設計的縮小版。
