---
title: AI 輔助的教育研究
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/ai-assisted-educational-research"
source_updated: "2026-12-16T03:20:22-05:00"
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
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AI 輔助的教育研究** —— 使用 AI 工具支持教育學術工作的任何階段，包括尋找來源、檢閱紀錄、詮釋資料與撰寫論文。它也檢視這些工具對所產生知識的可信度與作者身分有什麼影響。

> **綜述：** AI 輔助的教育研究，指的是把 AI 當成這個領域自身學術工作的工具——搜尋與檢索文獻、為回顧篩選紀錄、編碼質性資料、分析資料、撰寫與編輯稿件，以及追問這些工具對所生產的知識做了什麼的反思。它不同於*關於*[[ai-education|教育中的 AI]] 的研究：用來研究 AI 是否有助於學習者的設計，屬於[[research-methods-aied|研究方法]]；對 AI 系統的評價，屬於[[ai-ed-evaluation|AI 教育評鑑]]；對單一 AIED 研究的閱讀，屬於[[interpreting-and-applying-aied-research|解讀與應用 AIED 研究]]。這裡的主題是研究者自己的工作流程，以及實務者—研究者的探究：教學與學習的學術研究與課堂研究，以及自動化進入其中任何一方時的知識論代價。它的證據稀薄而晚近：一份架構提案、一個回顧團隊的反思紀錄、一項小型焦點團體研究、兩項書目計量研究、一份工作坊報告，以及單一研究者的個案研究。它描述的是一個移動的方向，而不是已確立的實務，而實務者研究這條線索是所有線索中最薄的一條。

## 值得思考的問題

- 在這裡，誰算得上是研究者：有經費的學者、研究生，還是研究自己課堂的講師？證據實際描述的又是其中哪一種人？
- 某個 AI 篩選把一項研究排除在你的回顧之外。誰該為那個決定負責——廠商、工具、研究方案，還是你？
- 當模型為你沒讀過的文獻做摘要時，你停止了學術工作中的哪一部分？
- 模擬學習者可以在許多設定檔上測試一位家教。在你相信它對真實學生的判決之前，你會先檢查什麼？
- 實務者探究通常是局部的、小規模的。它的證據應該達到有經費補助的試驗所要求的門檻，還是因為情境本身就是重點，而該以不同的方式衡量？
- 如果 AI 協助起草了一篇論文，讀者應該被告知什麼，而[[ai-use-disclosure|揭露]]又應該放在哪裡？

## 引言

AI 輔助的教育研究，是這個領域把 AI 工具轉向自身的工作。研究對象不是使用[[intelligent-tutoring|AI 家教]]的學習者，而是用模型來搜尋、篩選、擷取、編碼、分析或寫作的研究者。改變的是研究者的工作流程，而更安靜的改變，是它的產出被算作證據的那些判準。

焦點刻意不是*關於*教育中 AI 的研究。關於 AI 家教是否改善學習的問題，由[[research-methods-aied|研究方法]]處理；對 AI 系統的評價，由[[ai-ed-evaluation|AI 教育評鑑]]處理；對單一研究的謹慎閱讀，則由[[interpreting-and-applying-aied-research|解讀與應用 AIED 研究]]與[[limitations-in-aied-research|AIED 研究的限制]]處理。這兩類文獻經常被混為一談，而第二類的工具主張也常被拿來支撐第一類。

範圍從文獻搜尋一路延伸到篩選、編碼、分析與寫作，並包括追問自動化對一個領域所生產的知識做了什麼的知識論反思。它也包括實務者研究：教學與學習的學術研究與課堂探究，在其中[[teacher-role|教師]]研究自己的實務。這條線索是證據中最弱的部分，而這個缺口被明白說出，而不是被抹平。

## AI 如何進入研究工作流程

關於使用方式的描述，比關於效果的證據更為一致。[[dai-chan-responsible-genai-research-ai-literacy-2026|Dai 與 Chan（2026）]]在同一所機構訪談了 28 位[[graduate-education|研究所]]學生，組成七個焦點團體，發現 28 人中有 27 人在研究的某個環節使用了[[generative-ai|生成式 AI]]：構想、[[meta-analysis-systematic-review|文獻回顧]]、解釋、資料處理、程式設計、[[writing-education|學術寫作]]、編輯與翻譯。

他們的參與者是經過校準的，而不是輕信的。他們依感知到的利害輕重與智識要求把工具搭配任務，在低風險的程序性工作上使用 AI 較多，而在學術貢獻居於核心之處保持謹慎。他們也全程保留[[human-in-the-loop-ai|人類監督]]，把模型當成可能「誤導」或「完全錯誤」的助手。

[[educational-policy-ai|政策]]面的發現是最實用的那一項。既有的機構指引處理的是教學、學習與評量，而參與者覺得它抽象、與研究實務錯位。作者提出以研究人員為對象的指引，建立在四維的[[ai-literacy|AI 素養]]架構之上，作為發展性的鷹架，而不是規則手冊。

這項研究涵蓋單一機構、28 人的自選群體，以及[[self-report-measures|自我報告]]式的陳述；學生可能出於[[academic-integrity|誠信]]考量而低報使用情形。它描述的是一群能力不錯的人如何使用這些工具，而不是使用帶來了什麼產出。

## 文獻搜尋與檢索

一份工作坊報告勾勒的是議程，而不是測量它。CHIIR 2026「生成式 AI 與學術搜尋」工作坊聚集了人類資訊互動與檢索領域的研究者，其報告描述原本為文件檢索而建的系統，如今在做摘要、推薦、綜合與對話——動搖了「系統負責定位來源、詮釋仍留給使用者」這個假設。

其中一場閃電講測試模型如何重建學者。以 OpenAlex 與 Google Scholar 為真值，針對橫跨 10 個學科與 8 個全球區域的 1,596 位種子作者，高被引研究者的重建率約為被引較少同儕的兩倍；測試的模型是 DeepSeek R1、Llama 4 Scout 與 Mixtral 8×7B。

一位[[librarians|圖書館員]]報告了「[[trust|信任]]落差」：學生往往過度信任生成式搜尋，而教師則不信任它，單場次的工作坊也被判定不足以形成持久的素養。與會者最常回返的設計線索是「摩擦」——讓使用者持續投入那種批判的、有時令人不舒服、而學習正由此而來的工作。

報告涵蓋的是一場單一、自選的活動，而且大致記錄的是意見、設計原則與研究問題。其中的數字屬於個別演講而非工作坊整體，而其中沒有任何內容顯示 AI 學術搜尋改善或傷害了學習。

## 篩選與系統性回顧自動化

系統性回顧是自動化進展最遠的地方，也是其限制最明顯的地方。[[scaffolding-systematic-reviews-2026|Wang 等人（2026）]]反思一個跨領域團隊的回顧，報告自動化主要在摘要篩選階段減輕了程序負擔——工具如 ASReview、SWIFT-Review、Covidence、AIScreenR 與 MetaMate——而資料擷取、核對與綜合仍留在人類回顧者手上。導師指導與同儕討論發揮的是方法論基礎設施的功能，而不是禮貌性的寒暄。

他們的結論是分工，而不是交接：把自動化指派給程序負荷、驗證每一項產出、把詮釋性決定留給人。這份紀錄是一個團隊的反思，沒有對照條件，因此其中的策略是被描述，而不是被檢驗。

[[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta 與 Lin（2026）]]量化了 888 篇回顧自動化論文中的報告問題，這些論文帶有 14,726 個標註項目。自 2023 年起，38.0% 的軟體與產品研究完全沒有評估，相對之下 [[llm|LLM]] 論文為 9.3%。在篩選與納入階段，模式同樣成立：軟體論文平均有 3.2 個實質評估項目，其中 39.3% 完全未報告，而 LLM 論文平均有 7.3 個項目、未評估率 3.8%。

評價良好並不意味著適合委派。在 118 篇僅有正面評估的 LLM 論文中，52% 仍報告至少一項疑慮，認為該工作流程未達其角色所需的水準。模型的取用絕大多數是專有的：84.1% 的 LLM 使用依賴專有或代管系統，11.0% 為混合，僅 4.9% 為開放權重。

從這些模式，作者推導出 PRISMA-LLM，一個三層架構，其五個實作層級是揭露層級而非風險層級。它是一項提出來供檢驗的提案，而不是 PRISMA 執行委員會背書的官方延伸。他們提醒，論文層級的沉默並非驗證不存在的證明——驗證可能存在於產品報告、研究方案或資料儲存庫中。

**同一套自動化的規範視角。** [[zhang-executor-partner-genai-systematic-review-2026|Zhang、Wang 與 Maeda（2026）]]問的不是 GenAI 在回顧中做了什麼，而是誰在調節這項工作。他們把系統性回顧視為一個受調節的學習系統，將回顧活動對應到預思、表現與反思，然後區分三種角色：GenAI 作為人類界定結構內的受委派執行者、作為對回顧者決定的共同調節影響，以及作為社會共享調節中的夥伴。把這個架構應用於 60 項 GenAI 輔助的證據合成，他們發現所報告的使用絕大多數落在執行者角色，共同調節只是偶發，而共享調節幾乎沒有證據。這與上述工具層級的模式一致——自動化集中在篩選與擷取——並加上一項診斷：一個步驟可以在程序上有用，卻完全未觸及回顧者的監控、判斷與調適。

## 質性編碼與分析

質性分析是詮釋即產品的階段，這使得委派更難辯護。[[qualitative-research|質性研究]]彙集了 AI 輔助編碼的證據，包括顯示人—模型一致性不等於編碼品質、以及誤差可能在時間分析中層層放大的研究。那份文獻把模型當成一種擴充規模的輔助，其產出需要對照人類判斷來驗證。

[[ai-methodologies-science-education-research-2026|Martin 等人（2026）]]直接描述了角色轉移。隨著自動編碼模型被應用，研究者從編碼學生資料，轉為驗證模型的產出；當無監督模型對推理進行分群時，演算法執行了初步的探索性分析。他們主張，研究者越來越需要在質性、[[quantitative-research|量化]]與理論專長之外，具備資料科學技能。

他們的架構也提供了此處要緊的那項檢查：[[explainable-ai|可解釋 AI]] 能揭示自動編碼追蹤的是語意理解，還是只追蹤關鍵詞。一條與人類標籤一致的編碼流程，可能仍然讀錯了東西。

自動化能匹敵、而不只是輔助人類編碼的量化證據，來自對話分析。[[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi 等人（2026）]]對小組逐字稿的 LLM 串接進行基準測試，然後檢驗明確的串接標籤是否能以 ABCDE 關係編碼方案鷹架下游編碼：把 LLM 產生的串接標籤加入一次性提示之後，編碼引出動作的 Cohen's kappa 從 0.0502 提升到 0.6325，而 LLM 串接每份逐字稿的成本低於 \$1，人工串接則約需 \$25。帶來增益的是論述結構，而不是模型的原始能力。

[[hur-computational-analysis-teacher-group-interactions-2026|Hur 等人（2026）]]提出一套階段領導類型學，把三個分析階段——探索、詮釋與確認——各自歸類為主要由人或主要由電腦領導。在一項以 15 段[[secondary-education|高中]][[math-education|數學]]課堂影片進行的實作個案研究中，一個以姿態為基礎的偵測器執行由電腦領導的探索，浮現了 317 個教師—小組互動事件，而顯著的發現集中在偵測啟發式本身所偏重的那些關鍵點上。
LLM 逐字稿指標與人類最一致的是客觀構念（明確提問 κ = .778、討論數學 .722），最不一致的是主觀構念（需要幫助 .562、可能困惑 .531）。作者引用 Barany 等人（2024），其比較四種編碼簿工作流程的研究發現，交替使用人類與 AI 的能動性所產生的編碼簿品質最高，從而把階段領導定位為一個可命名的分析選擇，而不是未經檢視的預設。

[[ober-prompt-engineering-interview-transcripts-2026|Ober 等人（2026）]]把扎根式人工編碼、SentenceBERT 嵌入與 Affinity Propagation 分群結合成一條可複製、由人主導的流程，用來分析訪談逐字稿。在六個焦點團體、13 位美國[[secondary-education|中小學]]教師的資料上，該流程為溝通產出 78 個第一層與 32 個 H 叢集，為數位素養產出 79 個與 32 個，其中人工審查保留了 14 個與 16 個有意義的叢集。
以 ChatGPT-4o 與 Copilot 提示產生的標籤，在溝通叢集中有 33.3%（21 個中的 7 個）完全相同，在數位素養叢集中有 43.8%（16 個中的 7 個）完全相同，平均餘弦相似度介於 0.835 與 0.880 之間。資料衍生的編碼隨後被對映進一份精煉後的 Version 2 編碼簿，新增了「教學」類別，並讓社會與情境面向顯性化；對每一個標籤的人工審查未發現明顯的[[hallucination-risk|幻覺]]。

[[potter-participatory-design-writing-analytics-2026|Potter 等人（2026）]]展示一套端到端的混合歸納式主題分析，其中 GPT-4o 在安全的[[rag|檢索增強]]平台上產生初始編碼與初步主題，而研究者保留最終的詮釋權威。在與九位大學寫作教師的焦點團體中，三位核心研究者獨立重新編碼逐字稿，兩位外部驗證者審閱全部資料，團隊整合出四個主題——改善指標與[[feedback|回饋]]的清晰度、教師的自訂與彈性、與既有工具的整合，以及介面改良——每個主題都對應到一項具體的 WAT-C 設計修訂。模型偶爾會排除或改寫引文，但沒有捏造任何引文；這條流程是重新分配而非移除了研究者的勞動：驗證、脈絡化與三角檢證增加了審查層次，而不是節省時間。

[[zambrano-llm-human-ai-codebook-development-2026|Zambrano 等人（2026）]]比較四種為 LLM 建構編碼簿的理論注入策略——無理論、具名理論、提供完整參考文獻、提供論文——涵蓋 12 份編碼簿，由 5 位評分者在 7 個面向上評分。只點名理論而不提供其論文，在有用性（4.40 對「提供完整參考文獻」的 3.20）與具體性（3.80 對「提供論文」的 2.40）上都勝過提供全文，而提供完整論文只在理論對齊上勝出（4.60 對 3.60），並且儘管被指示避免，仍重現了模型的那四個階段。人工精煉在兩項研究中都仍然必要：兩位編碼者合併了重疊的 GPT 提案，最終編碼簿分別落在 11 與 15 個構念，因此這條流程是協作，而不是委派。

[[zhou-gaiva-human-ai-video-analysis-2026|Zhou 等人（2026）]]提供了第一批影片模態的編碼證據，以 GPT-4o 編碼課堂逐字稿，在「協調合作」上達到 kappa 0.91，而人對人的 kappa 為 0.83。人類評分者可靠地套用轉錄[[rubrics|評分規準]]，在雙重編碼的子集上，準確性、完整性與具體性的 ICC 為 0.89–0.99。分階段的設計——先 MLLM 轉錄、再基於逐字稿的 LLM 編碼——承載了這個結果，因為直接的影片編碼與人類的一致性最好也只有 kappa 0.20。

[[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone 等人（2026）]]報告了迄今最大規模的多利害關係人編碼案例，以 14,100 份學生反思微調 GPT-4o-mini，在一所學校、一所大學與一個州教育廳之間產出 18,883 個標註樣本。準確率隨構念而異：目標設定達 91.28%、對學習的反思 67.44%、努力調節 60.74%，最終切分上的整體準確率為 81.94%。這套九階段的共設計流程耗費約 744 小時，其中近 500 小時是專家的演算法開發勞動。

[[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith 等人（2026）]]提供了第一個 LLM 對人類演繹編碼的直接分解，以四種模型在 240 個設計格、8,040 列資料與 60,060 個提示上，針對理論概念短文進行提示。模型身分主導了變異：相關係數變異的偏 eta 平方為 0.19，偏差模型中的 F = 578.36，而提示類型不顯著。品質與價格分道揚鑣——Claude Sonnet 4 的模型誤差 logit 最低（-1.90），對比 GPT-4.1 Mini 的 -1.05；Gemini 2.5 Pro 花費 \$178.13，表現卻不如花費 \$56.77 的 GPT-4.1 Full。

[[ober-persistence-pedagogical-agent-dialogues-2026|Ober 等人（2026）]]系統性地描繪構念層級的編碼一致性，以八種 ChatGPT-4o 設定對上兩位受訓的人類編碼者，涵蓋學生與[[pedagogical-agent|教學代理]]對話中的五個構念。各設定間的自我一致性 kappa 為 0.865–0.890，而人—LLM 的 kappa 僅介於 0.000–0.419，因此「一致但未與人對齊」是一個診斷訊號，指向該構念的操作化——是工具，而不是模型。

## 資料分析與知識論代價

[[ai-methodologies-science-education-research-2026|Martin、Rost、Koenen 與 Graulich（2026）]]直逼這個領域的知識生產本身，而他們的文章是整個論證的脊柱。立基於 Hasok Chang（2004）關於知識論迭代的論述——知識的相繼階段彼此疊加、朝知識論目標推進——他們與溫度計約 150 年的發展史類比，主張這個領域如今可能正處於一次可相比擬的迭代之中。

他們的核心憂慮是知識論的，而不是技術的。Chang 的法則測量問題主張，測量一個量需要一條把它連繫到某個可觀察物的法則，然而那條法則若不能先知道那個量，就無法被經驗檢驗。由訓練資料與最佳化、而非由研究者產生的 AI 衍生[[educational-measurement|測量]]函數，可能加劇而非解決這一點，因為它們看起來精確且有預測力，卻仍是不透明的。

這個架構有七個階段：問題界定；工具化與測量；實驗與基於證據的推論；比較與複製；建立規範與共識；實作及其後果；以及持續精煉。作者把這些呈現為可能重複、重疊或缺席的分析面向，而不是一個已驗證的序列。

可比較性是最具[[equity-in-ai-education|公平]]意涵的階段。Regnault 的原則要求同一件工具在相同條件下給出相同的讀數，且同類工具之間彼此一致——但可比較性必須延伸到不同的學生群體，而[[machine-learning|機器學習]]往往更善於編碼正典式的想法，較不善於學生表達較弱想法時的多元方式。

他們也指出一個課責問題。研究者使用預先訓練的模型，而其訓練資料、[[llm-training-and-fine-tuning|微調]]與目標可能並不為他們所知，這加上了一層知識論依賴；由於這些系統出自社會技術網絡，責任變得難以分配——一個「多手問題」。

必要的誠實是：這篇文章沒有報告資料，也沒有確立任何學習效果。它沒有顯示 AI 方法論改善了研究或產生更有效的結論；那項比較被列為未來工作，而作者也容許他們的假設「很可能被證明是錯的」。

## 研究寫作、引用與誠信

寫作是 AI 輔助最顯眼、其失敗也最要緊的地方，因為一筆參考文獻就是一項課責主張。[[citation-errors-hallucinations-computing-education-2026|Denny 等人（2026）]]稽核了整個 ACM Digital Library——723,930 篇出版品與 15,872,533 筆參考文獻——並追蹤了 5,225 篇 2021 年以後發表的資訊教育論文中 113,588 筆參考文獻。

他們人工驗證了 828 筆可疑紀錄，發現在 14 篇論文中有 30 筆參考文獻含有可證實為捏造的書目資訊，全部出自 2025 與 2026 年。在 SIGCSE Technical Symposium，數量從 2025 年論文集中的 3 筆上升到 2026 年的 17 筆，出現在 2.3% 的 2026 年論文集論文中。30 筆中有 17 筆是混合體：真實的標題搭配捏造或不正確的作者。

他們的計數是刻意的下界，而他們把這個問題呈現為共同的問題，而不是靠軟體解決的問題。作者應驗證每一項被引用的作品，尤其在寫作中使用生成式 AI 時；審稿者無法稽核每一筆參考文獻，因此期刊採用針對性的檢查；出版商應改善中介資料。自動偵測會繼承它當作真值的那份中介資料的缺陷。

AI 寫作的規模效應出現在第二項書目計量研究中。[[ai-assisted-writing-research-teams|Wang 等人（2026）]]分析了 PLoS 與 Nature 系列期刊自 2020 年以來的 147,074 篇出版品，並把 AI 輔助寫作與規模較小、較年輕的團隊連結起來。在從完全無 AI 到完全 AI 輔助的極端變動下，團隊規模在 PLoS 小了 22.1%，在 Nature 小了 45.5%（Poisson β = −0.250 與 −0.607，兩者 p < 0.01）。

影響力沒有明顯受損。約 7.34% 的 AI 輔助 PLoS 論文與 7.40% 的 Nature 論文進入 FWCI 前 5%，高於兩個由人撰寫的對照組；配對比較顯示進入前 5% FWCI 的機率分別高出 3.0% 與 2.7%（兩者 p < 0.01）。資料是觀察性的，因此作者不做出強烈的因果主張。

## 研究環境中的持續性代理

除了單次提示之外，持續性[[agentic-ai|代理]]正被嵌入研究工作空間本身。[[persistent-ai-agents-academic-research|Alzahrani（2026）]]報告一項為期 115 天、單一研究者的個案研究，對象是一個具備持久記憶、本機檔案、外部工具、排程例行工作與委派角色的代理，運行於一位醫師—科學家的工作空間中。

描述性結果的規模很大。可回收的主代理遙測在 96 個活躍日中含有 75,671 筆去重紀錄，活躍日比例為 0.835；工作空間含有 502 個與記憶相關的檔案、17 個已設定的代理目錄與 57 個技能檔案。一個嚴格的 25 天 5 月子集含有 627 個模型完成事件與 73,950,305 個記錄的 token，其中 82.9% 是快取讀取，觀測到的系統支出約為 US\$1,961。

這項研究的主要貢獻是一個測量框架——PARE-M——它的建立是因為持續性代理理應支持的結果，例如[[governance|治理]]與每件產出的成本，對片段式的[[benchmark|基準測試]]而言是不可見的。其核心的負面發現是：總互動量並未證明人類投入減少；隨著記憶與程序累積，委派工作的範圍隨之擴張，因此最強的模式是能力擴張，而不是已被證實的勞動替代。

其限制正是一個自我觀察的單一個案所招致的限制。同一位研究者既是使用者、設計者、資料來源、分析者與受益者，沒有對照組、沒有基線期，治理事件也沒有獨立編碼者。

## 模擬學習者作為研究與評鑑工具

[[simulating-students|模擬學生]]涵蓋這項技術與這個現象：如何建構一個合成學習者，使其知識狀態與錯誤足夠忠實，得以代替真人。同一套裝置也可作為研究與評鑑的工具：當一項介入、一個工具、一項基準測試或一位家教必須在真實學習者無法提供的規模或條件下受測時，合成學習者*是為了*什麼而存在。

最清楚的用法是長時間評鑑一位家教。[[educlaw-bench-pedagogical-llm-agents-2026|Lee 等人（2026）]]讓一個代理家教與一位模擬學習者建立為期 30 天的關係，該學習者的精熟度來自一個以真實學生資料訓練的[[knowledge-tracing|知識追蹤]]模型，並驅動它的回答。評鑑 10 個代理轉接器之後，每個轉接器都在 5–10 天內停滯，遠低於理想學習的參照，這是單次評鑑無法觸及的結果。對照觀測到的探測準確率所做的校準檢查緊貼對角線（在 1.19 百萬次嘗試上，ECE 0.049、Brier 0.033）。

忠實度是前提，而且可以測量。[[beagle-grounded-learner-emulation-2026|Wang 等人（2026）]]報告與真實學生軌跡的行為分歧為 DKL = 0.31，最佳基線為 0.53；在一場 71 位評分者的圖靈測試中，其軌跡與真實學生資料在統計上無法區分（52.8% 準確率，d′ = 0.15）。要避免的失敗是能力偏誤：被提示的模型把任務做得太好，無法代替新手。

信念狀態是最容易造假的部分。[[llm-student-simulation-misconception-faithfulness|Do、Sonkar 與 Sachan（2026）]]顯示，在從 4B 到 120B 參數的七個模型中，模擬器在針對性、錯配與泛泛的回饋下，以近乎一致的比例放棄被指派的[[misconceptions|迷思概念]]，並依內部知識重新解題。他們以「選擇性翻轉分數」量化這一點，並透過訓練把忠實度提升最多 +0.56，而重點正在此：用[[prompt-engineering|提示]]建立一個角色，並不會造出一個學習者。

模擬學習者也作為評鑑工具本身的受控測試床。[[llm-judged-helpfulness-pedagogy-signal|Fan 等人（2026）]]在預先註冊的方案下，把三個家教基底各與一位固定、能力較弱的模擬學習者配對，發現通用型的助益性評分規準幾乎不帶[[pedagogy|教學]]訊號：七種策略在評判助益性的 0.25 分區間內，橫跨 2.3 分的評判教學性。在每一個基底上，揭露答案的回合之後，學生的獨立作業都較少。

這項提醒值得明白說出：一個[[simulation|模擬器]]的判決，絕不會比那個模擬器本身更好，而它的涵蓋範圍傾向於最容易被模擬的學習者。

## 實務者研究：SoTL 與課堂探究

實務者研究是證據記錄得最少的一條線索。教學與學習的學術研究與課堂研究都是實務者探究——一位教師研究自己的課程，往往規模很小，往往是自我研究——而文獻並未提供在這種模式下使用 AI 的、經過研究化的紀錄。

最接近的證據是相鄰的，而不是切題的。[[dai-chan-responsible-genai-research-ai-literacy-2026|Dai 與 Chan（2026）]]中的研究生是在學習成為研究者，而不是在研究自己的教學。[[scaffolding-systematic-reviews-2026|Wang 等人（2026）]]的團隊進行的是一項正式的跨領域回顧，而不是一個在地專案。書目計量研究描述的是學科與出版商，而不是課堂。

因此，誠實的陳述是一個缺口，而不是一項發現。AI 輔助的實務者探究很可能相當普遍，卻幾乎沒有紀錄；把回顧自動化與書目計量的證據呈現得像已經解決了「講師該如何用 AI 研究自己的教學」這個問題，會是過度的推論。

可以帶過去的是一種傾向，而不是一個結果：在方法中指明 AI 的角色、把詮釋性決定留給人、並報告什麼被驗證了、什麼沒有。

## 對實務的意涵

- 研究者可以把自動化指派給程序性步驟，例如摘要篩選，同時把擷取、核對與綜合保留為人類的詮釋工作。
- 作者在生成式 AI 協助寫作時，可以逐筆手動驗證每一篇被引用的作品，因為捏造的參考文獻可能藏在看似合理的詮釋資料中，而審閱者無法稽核每一條。
- 方法學者可以報告 AI 的角色與所執行的驗證，包括哪些篩選決定與編碼是由人檢查的，而不是把工具當成黑箱引用。
- 使用模擬學習者的研究者，可以在相信某項判決之前，先用已知的迷思概念測試其忠實度，因為流暢的角色並不一定是忠實的學習者。
- 質性研究者可以稽核自動化編碼是追蹤意義還是關鍵詞：把樣本與可解釋的模型產出及獨立的人工編碼相比較。
- 研究領導者可以用已驗證的產出與每件產出的成本、而不是互動量來評判持續性代理，因為更多活動可能代表能力擴張，而不是節省勞動。
## 證據尚未確立的事

- **沒有正面對決的比較。** Martin 等人把 AI 輔助方法與傳統方法之間的比較列為未來工作。沒有任何錨定文章顯示 AI 方法論產生更有效的結論。
- **整體設計單薄。** 錨定文獻是一份架構提案、一個團隊的反思紀錄、一份工作坊報告、一項焦點團體研究，以及觀察性的書目計量。沒有哪一項是 AI 輔助方法的[[rct|對照試驗]]。
- **是報告缺口，不是實務稽核。** PRISMA-LLM 讀的是論文層級的沉默；一條在論文中沒有評估的流程，可能在他處已被驗證。
- **實務者研究代表性不足。** 只有少數研究提到 SoTL 或課堂研究，因此證據無法支撐關於教師研究自身實務的主張。
- **移動的靶。** 工具改善的速度快於出版，因此關於 2025 年工作流程的發現，所描述的是可能已不復存在的那一代系統。

## 常見誤解

- **「LLM 論文與軟體論文受到一樣好的評估。」** 自 2023 年以來，**38.0% 的軟體與產品論文完全沒有報告評估，相對之下 LLM 論文為 9.3%**。這個落差很大，而且與「較新的工具受到較不嚴謹的檢驗」這個假設相反。
- **「按任務分層就能補上落差。」** **落差在分層之後依然存在**：在篩選與納入階段，軟體論文平均有 **3.2 個實質評估項目，其中 39.3% 完全未報告**，而 LLM 論文平均更多。這個差異是論文類別的系統性特性，而不是任務的特性。
- **「正面評估意味著工作流程達到了它應有的水準。」** 在 **118 篇僅有正面評估的 LLM 論文中，52% 仍報告至少一項疑慮，認為該工作流程未達其角色所需的水準**。半數的正面評估含有自身的反證。

## 參考文獻

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.
