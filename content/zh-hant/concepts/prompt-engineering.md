---
title: 提示工程
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/prompt-engineering"
source_updated: "2026-12-18T06:13:28-05:00"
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
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer]
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai, llm, prompt-engineering]
audience: [learners]
level: [higher ed]
confidence: high
connected_resources: [eduprompts, matt-pocock-skills, pedagogical-promptbook, writing-rhetoric-studies-in-the-loop, elearning-prompt-library]
connected_concepts: [pedagogical-patterns, vibe-coding, guardrails, scaffolding, ai-literacy, agentic-ai, metacognition, curriculum-design, cognitive-offloading, writing-education, k-12, generative-ai, learning-design, cs-education, higher-ed, ai-technologies]
connected_articles: [ali-grip-goal-responsive-prompting-2026, li-who-benefits-llms-prompt-engineering-equity-2026, lei-fan-genai-prompting-strategies-2026, wang-teacher-student-centered-agents-physics-2026, gpt-item-generation-l2-listening-2026, llm-interaction-depth-task-quality-recall-2026, ye-arpg-real-time-coaching-llm-prompting-2026, dierickx-taxonomy-llm-tasks-critical-ai-literacy-journalism-2026, prompt-privilege-equitable-ai-access-2026, principal-trait-analysis-human-ai-skills-2026, llms-text-linguistics-teaching-2026, idea-framework-metacognitive-genai-2026, lin-llm-interactive-lesson-generation, aaai2026-prompting-literacy-k12, ase-26-agentic-software-engineering-curriculum, choi-anchor-aes-prompting-2025, guided-llm-scaffolding-independent-learning, learning-to-prompt-adaptive-tutoring, misiejuk-cognitive-offloading-prompting-2026, tracing-genai-literacy-interaction-patterns, unesco-ai-guidelines-chemical-education-2026, isaza-chatgpt-engineering-prompting-2026, student-ai-conversations-cognitive-engagement-2026, yasar-llms-iterative-pedagogical-design-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, miles-prompt-literacy-human-centered-genai-framework-2026, teacher-ai-literacy-prompt-feedback-quality-2026, llm-feedback-focus-adaptivity-student-writing-2026, middle-school-genai-steam-interactions-2026, ecd-prompts-automated-essay-scoring-2026, fang-human-ai-collaboration-patterns-instructional-design-2026, han-prompt-literacy-ai-dependence-design-2026, gold-genai-curriculum-design-preservice-2026, kumar-picprompt-game-prompt-engineering-k12-2026, rakhmetov-prompt-literacy-cs-teachers-2026, aribe-vibe-coding-computing-education-2026, korakakis-ai-prompt-architect-pro-2026, shehzad-prompt-mediated-curriculum-development-2026, gibreel-prompt-engineering-competence-knowledge-management-2026, cui-automated-coding-communication-data-large-2026, connell-pensky-genai-learning-modules-experiment-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **提示工程** —— 設計並精修大型語言模型的輸入，以取得期望產出的實作。在教育中，提示工程擔負雙重角色：既是學習者技能（學生必須學會有效地下提示），也是系統設計的槓桿（開發者設計提示，以形塑[[intelligent-tutoring|AI 家教]]的行為）。

## 值得思考的問題

- 你最近很可能曾在某個 AI 工具裡輸入過提示。現在想想：你措辭的方式並不中立——它可能透露了你如何規劃、如何思考，以及如何分配自己的心力。你自己的提示習慣，可能說明了你如何面對問題？
- 一項研究發現，擅於措辭請求的使用者，系統性地比以較不純熟方式表達相同意圖的人得到更好的產出。如果你接受「提示特權」真實存在，那麼公平的 AI 取用，最好是靠[[teacher-role|教]]每個人更會下提示來解決，還是靠重新設計系統、讓它不再要求這項技能——而兩者各自的取捨是什麼？
- 下提示是一種該背下來的「技巧」，還是真正的智識技能？有一支[[research-methods-aied|研究]]把它視為學科內的專業判斷（新聞、法律、[[medical-education|醫學]]）；另一支則把它視為 AI 素養的核心。哪一種觀點符合你自己「好提示與壞提示究竟差在哪裡」的經驗？
- 設計良好的提示能為學生的思考提供鷹架，用得不好則會助長認知卸載。你能想起某個時刻，AI 的答案替你完成了思考嗎？是提示的什麼——或你的意圖的什麼——造成了那件事，而它原本是否能被設計成相反的效果？
- 下提示既是學習者技能，也是系統設計的槓桿：現在有些家教系統會自動為使用者路由並挑選提示。當下提示的工作從使用者移到系統，學生失去了什麼——又得到了什麼？
- 閱讀前先設定一個小目標：在了解提示工程之後，決定一個具體做法來改變你在自己工作中撰寫提示的方式，並想好你會檢查什麼結果，以確認它奏效。

## 引言

提示工程是教育中有效使用[[generative-ai|生成式 AI]]的核心。與傳統的程式介面不同，大型語言模型回應的是自然語言——但這些回應的品質、準確度與[[pedagogy|教學]]價值，在很大程度上取決於提示的設計。研究顯示，下提示不是中立的行為：它反映了學生如何思考、規劃與分配認知心力。[[miles-prompt-literacy-human-centered-genai-framework-2026|Miles、Haber-Curran 與 Arar（2026）]]把這個詞涵蓋的範圍講得更精確，區分出「提示工程」——為表現而對輸入進行技術性最佳化——與「提示素養」，也就是釐清目的、批判性地閱讀產出，並以言明的理由加以修訂的修辭、倫理與反思工作。他們的提示素養循環（釐清目的、構思提示、投入產出、精修提示、反思）與一份示例流程[[rubrics|評分規準]]，使這項區分成為可教的內容；他們並主張，只把產出最佳化的教學，會讓 LLM 使用中的倫理與知識論面向原封不動。

## 研究中的提示工程

- **提示作為認知痕跡：** [[misiejuk-cognitive-offloading-prompting-2026|Misiejuk 等人]]顯示，提示模式會顯露[[cognitive-offloading|認知卸載]]——高品質的作品使用富含脈絡、語氣禮貌且帶有指示的提示；低品質的作品則出現缺乏領域根據的反射性反駁

- **深度改善成品，卻無助於記憶保留。** 在 22 名研究生中，尋求解釋（「為什麼／如何／解釋」）的提示所占比例，在基線知識與提示量之外，獨立預測了另行評分的工作品質（β = 6.27），卻與立即回憶呈無關聯（[[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris（2026）]]）。

- **能力是分層變項，而且可以訓練。** 在一項涵蓋 380 名中國[[undergraduate-education|大學生]]的調查中，提示工程能力與自覺學業收穫高度相關（r = .793），與自覺教育不平等則僅弱相關（r = −.131），而家庭數位資本大致是透過能力發揮作用，而非與之並行。隨後的一項受試者內實驗顯示，一套五成分鷹架——角色、目標、輸入、流程、產出——使評定產出品質從 3.318 提升到 4.603，橫跨四個模型家族。公平性的解讀比效果量更重要：如果效益是經由一項技能傳遞，那麼誰能接受提示教學，就是一個分配決策（[[li-who-benefits-llms-prompt-engineering-equity-2026|Li 等人，2026]]）。

- **提示認知追蹤的是學科，而不是學生。** [[student-ai-conversations-cognitive-engagement-2026|Chang 與 Li（2026）]]分類了來自 116 門課程的 60,087 則提示，發現布魯姆層級的分布隨學科而異——STEM 以應用為主（20.8%）、社會科學以創造為主（33.8%）——而課程層級的變異超過學生層級的變異。
- **提示作為素養：** [[tracing-genai-literacy-interaction-patterns|追蹤生成式 AI 素養]]與[[aaai2026-prompting-literacy-k12|K-12 提示素養]]研究，把下提示框定為[[ai-literacy|AI 素養]]的核心成分

- **提示素養是一種自覺能力，而它仍能預測投入程度。** 在橫跨 40 個完整班級的 829 名設計系學生中，自我報告的提示素養——六個改編的自陳題項，而非觀察到的下提示行為——預測學習[[student-engagement|投入]]，β = 0.539，95% CI [0.473, 0.595]（[[han-prompt-literacy-ai-dependence-design-2026|Han 與 Cao，2026]]）。這項關聯在功能依賴（p = 0.396）或情感依賴（p = 0.941）之下都成立。只有認知依賴——以自己的判斷被 AI 判斷取代——明顯削弱了它。
- **新手預設用嘗試錯誤，並怪罪模型。** 在一場文本語言學研討課中，十位生成式 AI 新手以嘗試錯誤的方式精修提示，很少動用情境內範例，並一面倒地將不佳的產出歸因於 LLM，而非自己的提示構思（[[llms-text-linguistics-teaching-2026|Brocca 與 Garassino（2026）]]）。
- **在 K–12，第一個目標是「至少試著下一則提示」。** 在遊玩之前，22 名 2 至 9 年級學生中有 36.4% 從未為 AI 寫過提示；三回合之後，仍有一名學生停留在量表最低端（[[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar 等人（2026）]]）。
- **含糊的提示會在對話中留下痕跡。** 低品質組的特徵是自我重複的澄清迴圈（IC→IC，Z = 3.25），可追溯至含糊的提示與 AI 的誤讀，並帶有該研究最大的挫折落差（2.12 對 3.82）；在真實紀錄上進行提示除錯，能在它發生的當下對準它（[[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang 等人（2026）]]）。

- **當教師示範提示時，學生會逐字沿用。** 在來自十二個[[k-12|中學]] STEAM 小組的 310 則記錄提示中，完全複製教師的指示是學生最常見的立場，占 47.1%，高於自發探究的 28.7%（[[middle-school-genai-steam-interactions-2026|Zhao 與 Li（2026）]]）。

- **調節循環勝過提示公式。** 在一項 42 名大學生的準實驗先導研究中，學習 IDEA 循環（意圖、拆解、表達、調適）的學生，在全部五個任務類別中，產出的提示與成品品質都高於學習「角色–任務–脈絡–格式」提示的同儕（調整後提示增益為 +11.77 至 +29.19 分）（[[idea-framework-metacognitive-genai-2026|Wang 等人，2026]]）。
- **提示作為系統設計：** [[cotal-formative-assessment-scoring-2026|CoTAL]]以[[human-in-the-loop-ai|人在迴路]]的提示工程進行[[formative-assessment|形成性評量]]評分；[[choi-anchor-aes-prompting-2025|錨定式提示]]改善了[[automated-essay-scoring|自動作文評分]]

- **提示是入門技能，而不是這門學科本身。** Gorsky（2026）把軟體專業人士的[[ai-literacy|AI 素養]]框定為管理[[agentic-ai|代理]]的能力，而非對它們下提示，並把框架設定、規格化、脈絡工程、驗證、多代理編排與可稽核性列為課程必須評量的技能（[[ase-26-agentic-software-engineering-curriculum|Gorsky（2026）]]）。
- **適性提示路由：** [[learning-to-prompt-adaptive-tutoring|Learning to Prompt]]把提示選擇當成家教系統本身的一部分——就 14 項教學特徵進行學科感知的提示路由，由隨機路由器為每段對話挑選最佳提示。這使下提示從學習者技能轉變為適性的系統設計槓桿，提升了[[student-engagement|投入]]與效率（在真實世界的 A/B 測試中，練習轉換率 28.1% 對 19.6%）。
- **提示模態：** [[voice-text-prompt-problems-computing-education|語音與文字輸入研究]]檢視提示模態是否影響[[learning-gains|學習成果]]
- 在圖像生成中，句子只是輸入的一半。一張基礎圖像，加上一項控制它對產出約束強度的設定，承載了提示無法承載的意圖：在一場為期三天、20 名學生參與的[[design-education|建築競賽]]中，Midjourney 參數與基礎圖像在第二天教授，學生接著把自己的草圖餵入作為種子。單靠文字會讓空間與機能關係淪為可選項；而圖面讓它們成為必要條件。因此，對文字生圖模型下提示是一種雙通道的規格指定——文字表達意圖，參照圖像表達約束——所以控制參照圖像的影響力，是一項該教導的技能，而不是一個該放任不管的預設值（[[medel-vera-generative-ai-architectural-pedagogy-competition-2026|Medel-Vera 與 Britton，2026]]）。

- **跨越文字的提示——科學插圖。** 下提示可以快速生成分子與物理[[chemistry-education|化學]]圖像，但一張在局部看來有說服力的呈現仍可能是錯的，或帶有表徵偏誤，因此學生必須以化學原理詰問 AI 生成的[[visualization|視覺化]]，而不是信任它們（[[unesco-ai-guidelines-chemical-education-2026|Li 等人（2026）]]）。
- **鷹架式提示：** [[guided-llm-scaffolding-independent-learning|引導式 LLM 鷹架]]與[[scaffolding-critical-engagement-genai-minority-students|批判性投入鷹架]]把結構化提示教成一種學習介入

- **以逐步淡出的支持來教練提示：** 在 ARPG+ 中，一位即時教練就六個向度診斷提示品質，並隨能力增長逐步淡出支持，使最終提示品質提升到 7.82，對比固定範本的 5.95 與無協助的 4.52（[[ye-arpg-real-time-coaching-llm-prompting-2026|Ye 等人（2026）]]）。
- **任務拆解有一個最佳點：** 以三個區段生成家教訓練課程，產出評分最高的課程（平均 14.67），單一回合最低（10.67），五個區段則回落至低於三段——適度的拆解勝過兩個極端（[[lin-llm-interactive-lesson-generation|Lin 等人（2025）]]）。
- **提示特權與公平：** [[prompt-privilege-equitable-ai-access-2026|Jin 等人]]顯示提示專業能力分布不均——擅於措辭請求的使用者，系統性地比以較不純熟方式表達相同意圖的人得到更好的產出。他們的 Prompt Equity Transformer 把提示最佳化從使用者移到 AI 系統，主張[[equity-in-ai-education|公平]]的產出應該被工程化進模型，而不是向新手要求。
- **提示精修會進入高原期；此後由微調接手。** 迭代式提示設計在 L2 聽力[[assessment|評量]]中帶來的題目品質增益逐漸遞減，但在最佳化提示上微調 GPT-4.1——提示維持不變——產生了更具脈絡根據、更均衡的題目，把[[llm-training-and-fine-tuning|模型調適]]而非提示工藝，隔離為下一個槓桿（[[gpt-item-generation-l2-listening-2026|Aryadoust 與 Wong，2026]]）。
- **當提示歷史就是紀錄時，精修幾乎是普遍現象。** 在 70 位被蒐集提示歷史的[[teacher-education|職前教師]]中，有 67 位每節課使用二到四回合，把 5E 模式、小組角色與差異化加入一個寬泛的開場請求（[[gold-genai-curriculum-design-preservice-2026|Gold、Winn 與 Marshall Arnold（2026）]]）。

- **提示作為[[situated-learning|情境化]]的專業判斷。** 在素養與系統設計之外，下提示可以被框定為一種*學科實作*。[[dierickx-taxonomy-llm-tasks-critical-ai-literacy-journalism-2026|Dierickx 等人的分類法]]針對新聞業，把任務界定與下提示視為在某一領域的知識論與倫理規範內行使的專業判斷——把新聞工作轉譯為明確的任務（採訪蒐集 → 意義建構 → 編輯 → 出版／發布），使假設、優先順序與[[ethics|倫理考量]]變得可見，並把下提示變成[[critical-ai-literacy|批判性 AI 素養]]的教學工具。其邏輯可移轉到其他知識密集的專業（法律、醫學、公共政策）。
- **提示設計作為教學規格的指定。** Neto 與同事（2026）在他們關於醫療教育中生成式 AI 的[[meta-analysis-systematic-review|系統性回顧]]中發現，提示設計發揮的是一種教學規格指定的功能，編碼了專家撰寫時隱含的認知目標與品質判準——然而只有 34.8% 的研究把生成內容對齊教學框架，也只有 34.8% 以足以重現的細節報告其提示。Looi、Liu 與 Sun（2026）進一步顯示，提示架構如何能嵌入教學規則（正確性閘門、防劇透界線、道別閘門），以在程序性領域中約束 [[llm|LLM]] 的家教行為。
- **圍繞工具的失敗來建構提示。** [[korakakis-ai-prompt-architect-pro-2026|Korakakis 等人（2026）]]把面向教師的提示產生器中的自由文字請求替換為結構化選擇核取方塊與完整、自足的提示範本，因為他們發現在用 LLM 生成教育 HTML 應用時，對話式迭代會遺失需求並引入功能退化。他們的範本帶有 JSON 模式、明確的「必須包含」功能清單、UTF-8 宣告、滑鼠與觸控雙處理器，以及針對他們在生成過程中觀察到的失敗所設定的階段中止點。該案例把提示工程當作規格說明與文件，而不只是措辭。

- **評分規準引導與角色感知的提示。** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar 等人（2026）]]顯示，評分規準引導的提示——把評分規準當成人的教學意圖與機器推論之間的語意介面——使 LLM 與人類對學生設計作品評分的一致度從 54.75% 提升到 81.25%（Cronbach's Alpha 0.393 → 0.798）。為 LLM 工程化的評分規準必須在精確與彈性之間取得平衡：太含糊會招來自由詮釋，太僵固則把模型化約為模式比對。角色感知的提示——以教師、同儕評閱者與補助審查者的提示來評估同一件作品——產生了質性上截然不同、知識論上不同的[[feedback|回饋]]，顯示提示設計不只形塑準確度，也形塑產出的評價立場。
- 角色提示有其界線：要求模型扮演較弱的學生，會洩漏它自身的能力；而要求它預測那位學習者的下一步，則遠更能重現真實的錯誤（[[hachimi-ii-learner-behavior-modeling-student-simulation-2026|Jiang 等人，2026]]）。
- **提示鷹架可能把模型推得離教師更遠。** [[llm-feedback-focus-adaptivity-student-writing-2026|Almousa 等人（2026）]]讓七個模型在三種提示策略下產出段落層級的[[writing-education|寫作]]回饋，發現加入類別名稱或[[worked-examples|範例]]，對其中多數模型而言增加了與教師分布的歧異，只有 Mistral-7B 獲得改善（0.2695 降到 0.2398）。零樣本基線維持最接近，因此焦點類型指示是需要測試、而非預設的東西。
- **為評量而做的脈絡感知提示。** 對預訓練語言模型進行脈絡感知提示，能從歷程資料自動編碼[[collaborative-learning|協作問題解決]]技能，為行為碼之間的依賴關係建模，並融合認知與社會能力。這使結構化的 CPS 分析得以大規模且即時進行，克服人工編碼方案的勞力密集問題。
- **為教師備課而設的角色式範本與品質評分規準。** [[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo 與 Tahir（2025）]]以實證方式發展出一套兒童 STEAM 藝術[[curriculum-design|教案規劃]]的提示框架，把「角色（R）– 指示（I）– 最終目標（E）」範本（改編自 RISEN）與一套「四點一線」最佳化評分規準搭配——標準化、實用、有吸引力、完整，再加上一個延伸向度。套用該評分規準來批判並精修提示，使生成的教案維持在實務美術教師可接受的水準（平均評分高於 4/5），同時暴露出反覆出現的缺口（[[personalized-learning|個人化]]、[[pedagogical-safety|兒童安全]]限制、文化偏誤），而這些是單純的一次性提示所未能處理的——顯示提示範本加上明確的評量判準，能作為課堂生成的品質管制鷹架。
- **一套五部分鷹架，在四個模型家族上測試。** 「角色–目標–輸入–流程–產出」提示在 400 組配對樣本上，使評定產出品質從 3.318 提升到 4.603（Δ = +1.285），每個家族都改善，而最弱的基線增益最大（[[li-who-benefits-llms-prompt-engineering-equity-2026|Li 等人（2026）]]）。

- **角色與約束設計作為自變項。** [[wang-teacher-student-centered-agents-physics-2026|Wang 等人（2026）]]比較兩個建構於同一模型與平台、溫度 0.3 的代理，其唯一差異在於提示如何指定角色、技能與約束：一個專家教師代理從有界的教科書知識來源作答，對比一個同理的學生中心代理，被腳本化為診斷[[misconceptions|迷思概念]]並檢查理解。單是角色差異就改變了學習表現、[[cognitive-load-theory|認知負荷]]、心流經驗與感知到的[[empathy|同理心]]，顯示角色指定是一項具有可測效果的教學設計決策，而不是文體上的修飾（[[pedagogical-agent|教學代理]]）。
- **提示作為評量設計。** [[ecd-prompts-automated-essay-scoring-2026|Xiong 等人（2026）]]把證據中心設計的學生、證據與任務模型對應到評分提示的各個部分，導出五項原則——意向性、可追溯性、可答責性、迭代與公平；他們以 ECD 建構的提示，比零樣本、少樣本與思維鏈基線更準確地評閱敘事作文。

- **驅動 LLM 與人類編碼一致度的是模型身分，而不是提示措辭。** 在 [[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith 等人（2026）]]的受控拆解中，提示類型不顯著（F = 1.77, p = 0.136, partial η² = .03），而模型因素帶有 partial η² = .19。加入定義或詳細指示損害了清單偵測，即使它降低了正確定義判斷上的錯誤，而價格並未反映品質：Gemini 2.5 Pro 花費 \$178.13，表現卻不如花費 \$56.77 的 GPT-4.1 Full。
- **注入理論的名稱，而不是全文。** [[zambrano-llm-human-ai-codebook-development-2026|Zambrano 等人（2026）]]顯示，具名理論提示在有用性（4.40 對 3.20）與具體性（3.80 對 2.40）上勝過提供論文全文，而全文只在理論對齊上勝出（4.60 對 3.60）。
- 四個經驗證的範例把生成的 Parsons 干擾項可編譯率從 0.5787 提升到 0.6417，相對增益 10.91%，而歧異度在邏輯型干擾項上升（30.4% 到 34.2%），在方法型干擾項則沒有（22.1% 到 21.3%）（[[zou-semantic-distractors-parsons-problems-2026|Zou，2026]]）。


當任務是除錯時，下提示看起來不一樣。在與 ChatGPT 一起解程式設計問題的未來電腦科學教師之間，[[rakhmetov-prompt-literacy-cs-teachers-2026|Rakhmetov 與同事]]發現提示實作從直接貼上錯誤訊息，到指明失敗案例、預期行為與已經試過什麼，範圍很廣；而描述出除錯策略的學生，也回報了更強的表現型態。他們對「好的提示意味著什麼」的說明，比他們的實作更成熟，而這正是方法課程該瞄準的落差：有用的提示是關於這個 bug 的假設，而不是索求答案。

氛圍編碼——以自然語言描述軟體，並在有限檢視下接受生成的程式碼——把開發者的工作從寫程式移到陳述意圖與判斷輸出（[[aribe-vibe-coding-computing-education-2026|Aribe]]）。一篇關於這種實作的敘事回顧主張，它所節省的技能，正是新手最欠缺的那一項：知道該指明什麼，以及如何驗證它。其評量提案是整個論證中證據最薄弱的部分。
## 與相關概念的連結

提示工程與[[scaffolding|鷹架]]相連——設計良好的提示能為學生的思考提供鷹架，而不是繞過它。它與[[metacognition|後設認知]]及[[ai-literacy|AI 素養]]交會，因為有效的下提示既需要理解 AI 的能力，也需要理解自己的學習目標。[[cognitive-offloading|認知卸載]]研究直接把提示品質連結到 AI 使用是支持還是侵蝕學習。

- **寫作能力驅動下提示，而兩者都預測[[vibe-coding|氛圍編碼]]的成功。** 在一項預先註冊的 CHI 2026 研究（N=100）中，[[vibe-coding-writing-cs-achievement-2026|Thorgeirsson、Weidmann 與 Su]]發現書面溝通能力預測 GUI 導向的氛圍編碼表現（r = .29），而由人類評分的提示品質*中介*了這個連結——這是回應歷程的證據，說明清楚、結構化的散文會轉譯成更好的自然語言程式設計提示。寫作能力與[[cs-education|CS 成就]]都是獨立的預測因子，而 CS 成就（r = .39）帶有約略兩倍的獨特變異，因此單靠改善下提示，不太可能完全取代 LLM 原生開發中的程式設計基礎。
- **提示策略預測表現。** 一項[[isaza-chatgpt-engineering-prompting-2026|針對 128 名工程學生的實證研究]]發現，AI 查詢效率（清楚、結構良好的提示）與 AI 驅動的[[problem-solving|問題解決]]（把 AI 產出策略性地整合進推理）是學業成功最強的預測因子——即使在控制 GPA 之後亦然——顯示下提示是一項可教的技能，形塑學生用 AI 學習的效率。
- **追蹤結果的不只是提示品質，還有提示風格。** 從 1,540 場家教會談導出的特質，把概念性提問與考試表現連結起來，而任務委派行為則呈負相關——但同一批特質在下一學期未能重現，所以它們是行為模式，而不是穩定的技能（[[principal-trait-analysis-human-ai-skills-2026|McNichols、Du 與 Lan（2026）]]）。
- **一套可用的分類法，以及哪些提示類別真正有回報。** [[teacher-ai-literacy-prompt-feedback-quality-2026|Jacobsen 等人（2026）]]把技術策略轉譯為 3K 模型（*Kontext、Kernauftrag、Klarheit*——脈絡、核心任務、清晰）：十一個實務導向的類別，每個都附有良好／中等／欠佳的評分規準，並各自作為實驗變項，測試其對職前教師學習目標所生成回饋的影響。領域特定的技術語言是決定性的類別——以日常改述取代學科術語，顯著降低了三個模型的[[ai-feedback-quality|回饋品質]]（β = −0.412）。在第一項研究中，加入具體範例與移除思維鏈指示，與基線相比沒有顯著差異；在以表現最佳的模型–提示組合重跑分析之後，範例確實有幫助（β = 0.52）。提示品質與模型選擇合計解釋了評定回饋品質變異的 42.8%，這正是該論文的主張：提示工程是一項可測量、可教的能力，而不是文體偏好——而且它的各類別在效果量上並不互相取代。
- **更好的提示減少了迭代，卻沒有提升產出品質。** 在一項備課實驗前接受 AI 訓練的教師，寫出更長、更詳細的提示，需要較少精修；未受訓的教師使用較短的提示，需要更多後續迭代，然而對成品材料的盲評專家評分卻相同（[[appel-genai-teacher-lesson-preparation-experiment-2026|Appel 等人，2026]]）。這裡的提示工藝換來的是更少的修正回合，而不是更強的第一版。

- **學生指認的難點是意圖對齊，而不是語法。** 在一項調查 234 名中國[[higher-ed|大學生]]的研究中，[[lei-fan-genai-prompting-strategies-2026|Fan 與 Liu（2026）]]發現，在產出不佳之後進行精修是最受認同的能力（72.2%），而設定產出約束則最少（66.2%，其中 22.2% 中立）。策略偏好在研究作業與創意簡報之間幾乎沒有變動：四組配對中，只有產出格式的指定在校正後仍有差異（0.26 分，dz = 0.233，BH 校正後 p = .002）。固定的角色–任務–格式範本在所有一般策略中獲得最低支持，為 59.4%。在回答開放題的 12.8% 之中，提示意圖對齊出現在 40.0% 的評論裡，而加入更多細節並不能可靠地修好一來一往卡住的對話。這些全都是來自單一份問卷的[[self-report-measures|自陳資料]]。
- **邏輯取決於目標有多確定。** Ali、Muneeb 與 Wong（2026）回顧 108 項研究，把 30 種提示邏輯分成三個功能家族——零樣本作為積木、少樣本作為可選的鷹架、思維鏈作為藍圖——並主張彈性的目標需要夥伴式的迭代，而明確的目標需要工具式的提示（[[ali-grip-goal-responsive-prompting-2026|GRIP]]）。只教方法而不教這種搭配，會讓學習者無法在它們之間做選擇。

## 對實務的意涵

教師可以把提示當作一個澄清目的、構思、閱讀輸出、精修與反思的循環來教，而不是一個要背誦的範本，因為調節性過程在各類任務中勝過固定公式。

教師可以先展示一個強提示的形狀，然後要求學生用不同內容建構一個，因為看過示範提示的學生會原樣重複使用它。

教學設計者可以把評價標準放進提示中，並把它保留為帶版本的成品，因為評分規準引導的提示提高了模型與教師判斷之間的一致性。

教學設計者可以讓[[learners|學習者]]在重寫請求之前先診斷一個薄弱的回答，因為初學者很少主動使用範例，且傾向歸咎於工具。

課程設計者可以要求學生在完成作品之外記錄提示與修訂，以便推理可以被檢視、提示可以被重現。

教師發展人員可以為從未寫過提示的學生提供結構化的提示教學，因為能力承載了大部分效益，而誰接受這種教學是一個分配決策。

## 常見誤解

- **「提示品質是學生的屬性。」** **提示認知追蹤的是學科，而不是學生**：[[student-ai-conversations-cognitive-engagement-2026|Chang 與 Li（2026）]]分類了**來自 116 門課程的 60,087 則提示**，發現學科預測了提示的精緻度。教學生更會下提示，處理的是一個位於學科內容之中的變異。
- **「學生會自行發展出下提示的實作。」** 當教師示範提示時，**學生會逐字沿用**——在**來自十二個中學 STEAM 小組的 310 則錄得提示**中，完全複製教師的指示相當常見。示範產生的是複製，這就是為什麼它是系統設計的槓桿，而不是可轉移的技能。
- **「下提示首先是學習者技能，其次才是系統屬性。」** 這把下提示**移入適性系統設計的槓桿**，對**投入與效率（練習轉換率 28.1% 對 19.6%）**有可測的效果。介面在提示上的可供性，比提示教學本身更能改變行為。
