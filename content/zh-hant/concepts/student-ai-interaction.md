---
title: 學生與 AI 互動
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/student-ai-interaction"
source_updated: "2026-12-17T06:06:33-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
type: concept
foundations: [cognitive-offloading]
pedagogy: [student-ai-interaction]
technology: [generative-ai, intelligent-tutoring, learning-analytics, llm, prompt-engineering]
audience: [learners]
level: [higher ed]
confidence: high
connected_concepts: [learners, human-ai-collaboration, student-experience, prompt-engineering, learning-analytics, cognitive-offloading, intelligent-tutoring, metacognition, agency, generative-ai, llm, ai-literacy]
connected_articles: [ai-chatbots-emotional-support-human-connection-2025, yan-cognitive-outsourcing-genai-assessments-2026, zou-is-this-a-trap-student-teachers-genai-2026, tutortrace-learner-behavioral-states-2026, student-ai-inquiry-types-cs2-2026, student-llm-interaction-taxonomy-review-2026, teacher-authored-prompts-student-ai-dialogue, constructing-epistemic-ai-literacy-student-ai-co-programming, dura-llm-cs2, li-dbagent-llm-educational-agent-cs-2026, isaza-chatgpt-engineering-prompting-2026, breideband-community-builder-cobi-2026, oppenheimer-llms-collaborative-learning-partners-2026, vahedian-children-attitudes-ai-chatbot-2026, student-reception-genai-analogies-computing-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-tutor-modality-randomized-field-experiment-2026, context-prompts-physics-assignments-2026, three-pathways-student-ai-interaction-2026, porcaro-ai-grading-benchmark-2026, shen-ai-skill-formation-2026, cs-students-llm-conceptualizations-prompting-2026, burke-ai-proliferation-college-students-replication-2026, richter-generative-ai-appropriation-comparative-2026, sacerdote-panel-survey-ai-higher-ed-2026, huang-ai-discrepancy-profiles-engagement-2026, jabali-palestinian-chatgpt-critical-thinking-2026, juan-genai-social-interactivity-shared-agency-2026, ye-ai-verification-burden-academic-exhaustion-2026, oberg-feeling-ai-emotions-2026, lin-longitudinal-emotional-engagement-ai-2026, park-ai-literacy-genai-scientific-practices-2026, conradty-students-conceptions-about-science-classrooms-2026, christine-destefano-understanding-generative-divide-faculty-student-2026, saqr-human-collaboration-obedient-often-clueless-2026, zhuang-conversation-openings-student-ai-2026, khor-chatbot-dialogue-structure-programming-gains-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學生與 AI 互動** —— [[learners|學習者]]與[[generative-ai|生成式 AI]]系統往來、從事學習與[[problem-solving|解題]]時所呈現的模式、過程與認知工作。此處的[[research-methods-aied|研究]]刻畫學生向 AI 要求什麼、提示與對話如何演變，以及互動品質如何關聯到[[learning-gains|學習成效]]、[[cognitive-offloading|認知卸載]]與[[agency|能動性]]。

## 值得思考的問題

- 想想你（或某位學生）最近寫給 AI 的幾個提示。你會把其中多數描述成「要答案」，還是「請 AI 解釋、追問或評估」？你猜這樣的模式對學習造成什麼影響？
- 研究發現少數幾種提問類型就佔了學生詢問的大多數，而且問題會隨任務推進而改變。你認為學生的提問為什麼會變得狹窄，這又說明他們如何使用這項工具？
- 淺薄、索求答案的提示會降低學習並助長過度依賴，而反思性、以驗證為導向的互動則建立理解嗎？你認為「好」提示與「壞」提示的差別在哪裡——而這該是學生的責任，還是工具的設計？
- 如果互動品質是由任務情境與鷹架塑造，而不是學生固定的特質，那麼一門課程或一項工具該如何重新設計，才能招來更寬廣、更有生產力的探究？
- 你要如何判斷一位學生流暢的 AI 對話反映的是真正的學習，還是只是熟練的委派——你又會檢查什麼來查明？

## 引言

學生與 AI 互動是學習者對生成式 AI[[student-engagement|投入]]的可觀察表面——他們提出的問題、寫下的提示、與 AI 輸出協商與驗證的方式，以及這些模式如何在任務階段之間與時間推移中轉變。它位於[[student-experience|學生經驗]]、[[prompt-engineering|提示工程]]與[[learning-analytics|學習分析]]的交會處，也是「教育中的 AI 究竟是真正學習，還是[[cognitive-offloading|過度依賴]]」這場辯論的核心。[[human-ai-collaboration|人機協作]]勾勒人與模型之間高層次的認知分工，學生與 AI 互動則是這段關係具體、可量測的體現——學習者時時刻刻所做的特定詢問、提示與協商動作。

這種互動並不總是工具性的。Boyd 與 Markowitz 的機器整合關係調適模型，區分了 AI 作為*關係夥伴*（學習者直接與系統往來）與 AI 作為*關係中介*（系統重塑人與人之間的溝通）（[Boyd & Markowitz, 2026](https://doi.org/10.1177/17456916251404394)）。後者是較不顯眼的情況，例如 AI 起草一份回饋，而學生讀到時以為那是教師的聲音。該模型是一套框架而非一項發現，也未在課堂中檢驗過。但它仍點出了一個互動研究往往混為一談的區分，因為夥伴形態的輔導者與過濾同儕或教師溝通的中介者，對信任與依賴提出的問題並不相同。

情緒是那個互動表面的一部分。在對 8,021 位學生的調查，以及 79 位學生的 20 場焦點團體中，Oberg 等人（2026）發現樂觀與興奮混雜著懷疑、擔憂、寬慰、罪惡感與警惕，圍繞著 AI（[[oberg-feeling-ai-emotions-2026|Oberg 等人，2026]]）。這些感受附著於學習、評量、創造力與發聲之上，而學生描述他們會自我監督，以符應機構對勤奮與真實性的理想。

當聽眾是模型時，情緒的語域就不同了。在兩門研究所教育課程中，[[lin-longitudinal-emotional-engagement-ai-2026|Lin 等人（2026）]]發現，導向 ChatGPT 的貼文比導向同儕的貼文帶有更多負面情緒，主要由憤怒（d = 0.80）與厭惡（d = 0.62）驅動，而恐懼與悲傷則無差異。任務挫折出現的次數多於脆弱感的流露，且 37.7% 導向 ChatGPT 的貼文會緩和批評，相較之下，11.5% 導向同儕的貼文使用直接抱怨。作者把這種模式解讀為在可見論壇中的選擇性去抑制，而非穩定的學生特質。

### 學生向 AI 要求什麼

- **拒用是一種互動組態，而不是沒有使用。** [[silverdal-distributed-authorship-swedish-writing-2026|Silverdal、Hermansson 與 Lindgren（2026）]]記錄三位高中學生以 GenAI 寫作同一篇卡夫卡風格的故事，並從錄影中梳理出三種截然不同的組裝：把作者身分委派給模型、互惠性的批判共寫，以及一種明言「AI 與我——免了」的組態，其中學生把寫作實踐重新組織到遠離工具之處。這項發現是：*同一項*作業、同一個場域、同一項工具竟產生了這三種，而區隔它們的許多線索落在提示之間的那些時刻——停頓、重新表述、接受建議前的猶豫——單靠對話紀錄無法捕捉。
研究的一條核心支線量測**學生詢問的類型與品質**。研究採用提問類型的分類法——例如 Graesser et al. 的 18 類分類法——來歸類學生與 AI 的互動，並常以少樣本分類器把分析擴展到數百或數千筆互動。研究發現，少數幾種提問類型就佔了學生詢問的大多數，而且學生所提的問題**會隨任務推進而大幅改變**（例如 [[student-ai-inquiry-types-cs2-2026|Amoozadeh et al.（2026）]]）。這種任務依賴性很重要：互動品質不是學生固定的特質，而是由問題情境、[[scaffolding|鷹架]]與 AI 工具的可供性所塑造。在最年幼的年齡層，[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 與 Martin（2025）]]發現兒童（6–14 歲）會主動以已知答案的問題（例如「暴龍有多大」）測試[[conversational-ai|聊天機器人]]的可信度——這是知識論自我能動性的一種表現——而典型兒童只問了 1–3 個問題，一位突出的一年級生則問了 21 個，凸顯了發展與個別差異如何塑造學習者提出的問題。

這些分類法本身也尚未取得共識：橫跨 33 項研究的 46 種分類中，相似的標籤指涉不同的現象，因此該回顧提出以*互動事件*——一段有目標導向、在時間上有界的往來——作為分析單位，涵蓋知識獲取、評價性回饋、策略引導、對話式探究、作品精煉與共同調節（[[student-llm-interaction-taxonomy-review-2026|Borchers、Jansen 與 Weidlich（2026）]]）。

與這些分類研究互補的是，[[yan-cognitive-outsourcing-genai-assessments-2026|Yan et al.（2026）]]刻畫了學生詢問的*對話形式*。在 38 位完成無監督議論文的[[undergraduate-education|大學生]]中，76.32% 採用單回合的「提問—取得答案—停止」模式——通常只貼上評量題目而不說明自身需求，不滿意時就重送相同的提示——而 78.94% 只在任務的開頭（構想、背景）或結尾（潤飾、篇幅）接觸[[generative-ai|GenAI]]，讓它與閱讀和獨立[[writing-education|寫作]]保持分離。僅有 23.68% 與 AI 維持帶有追問與自身推理的反覆對話。作者把這些模式置於從**認知外包**到**認知重分配**的光譜上——這是 GenAI 時代對應於表層與[[metacognition|深度]]學習取向的類比——並指出多數學生把這項工具理解為升級版的搜尋引擎，而這把他們限制在外包的那一端。

與主流尋求答案的模式相對的反例，來自一個只提供提示的課綱檢索聊天機器人。在 29 個中學科學小組中，[[park-ai-literacy-genai-scientific-practices-2026|Park 等人（2026）]]把 724 項提示作業編碼為多屬知識論工作：39.92% 為知識論後設認知、36.33% 為知識論認知，而非事實檢索。依探究設計與教室分群後，小組互動網絡只能解釋殘差化知覺素養增益的 3.89%，因此活動與工具的設計限制了這場交流。

把這些模式重新框定為知識論工作，一項針對 200 段共同程式設計對話的分析發現，78.8% 的學生與 GenAI 互動建立在非精熟導向的目的與策略上，例如外包或尋求驗證，僅有 11.1% 同時結合精熟導向的目的與知識論證成（[[constructing-epistemic-ai-literacy-student-ai-co-programming|Wu（2026）]]）。

編碼 50 段抽樣交流，可得出同一行為的三分類型：[[three-pathways-student-ai-interaction-2026|Zahra（2026）]]把 46% 歸為「被動審閱」，其中模型扮演神諭，輸出在幾乎未經審視下被接受；18% 歸為「直接提問」；36% 歸為「策略對話」，並把此分布搭配一個以限制為先的設計論證（編碼者之間的 kappa = .48）。一項涵蓋 211 位資訊科系學生的七項作業調查，則從另一個方向得出相同結論：[[student-llm-use-cs-subfields-2026|Nizamani et al.（2026）]]測得 LLM 採用率從演算法的 89.6% 到軟體工程的 15.2%，並把此差距歸因於作業複雜度、可驗證性與鷹架，而非子領域本身。

### 互動品質與學習

另一條互補的支線把互動的*形式*連結到學習。淺薄或習慣性狹窄的提示（要求 AI 產出答案，而非解釋、追問或評估）與較少的學習和更高的過度依賴相關，而反思性、以驗證為導向的互動則支持[[metacognition|後設認知]]與持久的理解。這把學生與 AI 互動直接連結到[[intelligent-tutoring|智慧型輔導]]的設計：系統可以被建造成招來更寬廣、更有生產力的探究範圍，並對提問本身提供鷹架，而不只是回答。互動也未必得經由索求答案的提示來進行——當 AI 評論學生自己的作品時，這段往來就成為反思性、以驗證為導向的對話。在[[oppenheimer-llms-collaborative-learning-partners-2026|Oppenheimer、Cash 與 Connell Pensky（2025）]]的研究中，學習者對 [[llm|LLM]] 文章[[feedback|回饋]]的回應有 92.7% 展現反思、93.6% 展現接受、87.8% 對 LLM 的主張主動提出反駁（評分者間 κs = 0.81–0.89），而其對[[ai-feedback-quality|回饋品質]]的回應在反覆迭代中改善，顯示這是一項可學習的技能。互動的反思面也不必經由直接提示來進行——在[[breideband-community-builder-cobi-2026|CoBi]] 中，學生與課堂層級的 AI [[visualization|視覺化]]互動——那些視覺化呈現他們自己的[[collaborative-learning|協作]]發言——並就 AI 的分類何時似乎出錯進行商議。這把表面上的誤分類轉化為校準其對 AI 能力與限制之理解的機會（[[trust-calibration|信任校準]]），而不是單純接受其輸出。不過，互動形式與學習之間的連結有其限度：[[page-cognitive-partnership-cycle-human-ai-2026|Page（2026）]]把*對話式迭代*與*認知迭代*分開，理由是學習者可以在多個回合中精煉一份輸出，而其背後的內在模型卻維持不變。因此，學習的證據是學習者認知位置的改變，而不是往來的長度或流暢度——回合數並不是投入深度的代理指標。

**學生與誰合作會改變網絡，而不只是對話內容。** 在一門 28 位學生的研究所統計課程中，七項作業皆使用一套有清楚文件化的「人–GenAI」鷹架，結果出現三種互動剖面：與同儕和 GenAI 一起工作的學生、偶爾獲得 GenAI 協助的同儕合作者，以及直到後期才使用 GenAI 的獨自工作者。GenAI 位於班級網絡的中心，直接連結較多的學生在作業與專案上獲得較高分數（[[juan-genai-social-interactivity-shared-agency-2026|Juan 等人（2026）]]）。

決定這條路徑的是互動本身，而不是工具：在一項將近 1,000 位高中[[math-education|數學]]學生的現場實驗中，不受限制的 GPT-4 使練習分數提高 48%，卻使無輔助的考試分數下降 17%；而同一模型若限制在教師設計的提示之下，練習分數提高 127%，且大致消除了先前的落差（[[naim-bypass-offload-scaffold-llm-learning-2026|Lee, 2026]]）。

為學生的回應（而非問題）評分，補上了這幅圖像缺的另一半。一套建立在「可課責談話」研究之上的承接框架，把學生每一次對 AI 回合的回應，從 Level 0（沒有承接、轉換主題）經 Level 1（重複、複述、表示收到）與 Level 2（澄清、闡述、建構、追問理由、挑戰）編碼到 Level 3（連結到另一個概念、提出假設、應用該原理）。

應用於 112 段由 18 位[[undergraduate-education|大學生]]在熱力學輔導系統中發起的交流，71.4% 的回應達到 Level 2、11.6% 達到 Level 3，Level 1 少見（3.6%），13.4% 則沒有承接；此分布描述的是自發對話的品質，而不是全部 648 筆記錄互動的基準率（[[kim-student-questioning-physics-tutoring-2026|Kim 與 Jho, 2026]]）。同一項研究也說明為何分析單位很重要：輔導者一句簡短確認，就足以促使學生把概念延伸到愛因斯坦固體，這是一個 Level 3 的動作，卻不會被任何提問分類法記錄下來。

學生把工具當成什麼，比其[[motivation|動機]]更能區辨這段往來。在 24 位中國大學生的 120 份紀錄中，「替代工具」組的紀錄完全沒有評價或闡述（兩者均為 0.0%），並把 46.9% 的訊息用於規劃；而「協作者」組則把 82.4% 的訊息放在監控、評價與闡述上，且是唯一展現完整六步鏈的組別。角色認同也與動機高度相關（Cramér's V = 0.58），因此一段對話的後設認知輪廓，標記的是學生在該次對話中把工具當成什麼，而不是穩定的學習者特質（[[cui-motivation-roles-metacognitive-genai-2026|Cui et al., 2026]]）。

一項受控的編碼任務為這些互動類型提供成果數字。[[shen-ai-skill-formation-2026|Shen 與 Tamkin（2026）]]隨機分派 52 位在職開發者，在有或沒有 GPT-4o 助理的情況下學習一個陌生的 Python 函式庫，並對照螢幕錄影編碼每一次查詢。結果出現六種模式。其中三種讓學習者持續從事認知工作的模式——僅概念性詢問（65%）、混合式程式碼解釋（68%）、先產生再理解（86%）——分數遠高於三種把認知工作轉移出去的模式：AI 委派（39%）、漸進式依賴（35%）與反覆以 AI 除錯（24%）。委派是最快的模式，耗時 19.5 分鐘；透過助理除錯則既較慢（31 分鐘）又最差。這個排序說明，決定性的動作在於這段往來是在發展學習者的內在模型，還是在取代它。

追蹤成效的是學生是否有效地提示，而不是提示了多少：在 128 位工程科系學生中，AI 查詢效率與 AI 驅動解題是學業表現最強的預測因子，且在控制 GPA 之後仍達顯著（[[isaza-chatgpt-engineering-prompting-2026|Isaza Dominguez et al.（2026）]]）。

行為脈絡是獨立於問題本身的另一種訊號：在 TutorTrace 的四次部署中（480 位學習者、約 180,000 筆 IDE 事件），以學習者近期的行為狀態作為求助的條件，使「兩次查詢之間沒有獨立工作」的區間從 50.0% 降至 20.7%，而即將發生的查詢僅憑行為即可預測（AUROC = .726）（[[tutortrace-learner-behavioral-states-2026|Barron et al.（2026）]]）。

密度不是機制：讓學生在語音與文字之間交替，幾乎使每分鐘的對話回合數加倍（1.34 對 0.75），每週精熟度卻沒有改變；作者把打字管道在第一次敲鍵前中位數 26 秒的斟酌，解讀為編碼行為本身（[[ai-tutor-modality-randomized-field-experiment-2026|Yang、Van Alstyne 與 Dellarocas（2026）]]）。

驗證迴圈仍可能停留在淺層：對一門大學資料庫課程中為期四週的 LLM 代理部署進行滯後序列分析，發現存在顯著的「查詢—評價—查詢」循環，但低階狀態之間有強烈的自我轉移迴圈，且僅有 3.92% 的互動達到高階認知（[[li-dbagent-llm-educational-agent-cs-2026|Li et al.（2026）]]）。

- **核驗行為追蹤的是錯誤有多明顯，而不是交流有多有成效。** [[huang-ai-discrepancy-profiles-engagement-2026|Huang 等人（2026）]] 進行了一項參與者內實驗，240 位大學生各自在一個 DeepSeek 家教面前完成三項任務，分別處於準確、細微錯誤與明顯錯誤的情境，產生 720 筆任務層次的觀察。對目標主張的明確質疑在三種情境下從 10.3% 升至 49.6%，再升至 83.2%，然而明顯錯誤最不令人享受（七點量表上 4.24 對 5.35），細微錯誤引發的闡述最多（33.2% 對 18.0%）。該研究並未測量保留或[[transfer-of-learning|遷移]]，因此提出反駁標記的是一個明顯錯誤的答案，而不是一次更好的交流。

核驗也有其成本，這是迴圈的深度所看不出來的。在一項針對 538 位中國大學生的三波調查中，AI 主張之間的矛盾，是與核驗負荷及互動碎片化最相關的產出特徵；而核驗負荷與認知超載的關聯，比碎片化更緊密；情緒耗竭則是最強的直接相關因素（[[ye-ai-verification-burden-academic-exhaustion-2026|Ye 與 Zhao（2026）]]）。

對話式脫離有其自身的分類——嘲弄、已讀不回、鏡像、保留、假回應——而在 246 段國中數學對話中，只有「保留」會持續存在而非自行化解，因此真正具破壞性的模式是無法回復（[[rho-disengaged-conversational-behaviors-2026|Rho et al.（2026）]]）。

Bernstein 與 Sibia（2026）記錄了 CS2 學生處理 GenAI 解釋時的迭代篩選模式（[[student-reception-genai-analogies-computing-2026|Bernstein et al., 2026]]）：他們會與講義交叉比對、要求出處（「沒有出處的話，我會懷疑得多」），並以追問追查不一致之處，而不是只下一個接受或拒絕的判斷。學生也會閱讀解釋中對讀者知識與背景的假設——超出課程大綱的[[prior-knowledge|先備知識]]假設、預設的運動與電玩梗（「資訊領域中較偏男性主導的那一邊」），以及過度的重複——全都成為關於那個被想像的讀者的訊號，而過度鷹架則被讀成居高臨下，而不只是沒效率。

在任務中正確的*時點*求助，與單一提示的措辭同樣重要。同一項研究中，[[yan-cognitive-outsourcing-genai-assessments-2026|Yan et al.（2026）]]發現，偏向重分配的那一小群學生會把獨立工作與 GenAI 諮詢交替進行，回報的總投入不變但焦點轉移。他們把資源從搜尋移到檢查論證的品質與平衡，並在每次使用後寫下[[reflection|反思]]筆記以抵抗淺層的記憶留存。而具備精熟目標卻[[ai-literacy|AI 素養]]薄弱的學習者，則落入「效率悖論」，其卸載「不是出於刻意，而是出於預設」。
**學生對模型的圖像，會反映他們如何使用它。** [[cs-students-llm-conceptualizations-prompting-2026|Donekal Chandrashekar et al.（2026）]]發現，283 位修畢 CS1 的學生中有 68% 把 LLM 描述為一個人（「聰明的朋友」、「家教」），而以機器框架理解 LLM 者，伴隨略高的機制知識與更具脈絡的提示。

### 從互動到教學

刻畫學生與 AI 互動能為[[learning-design|學習設計]]提供依據：教師能察覺學生的提問模式何時變得狹窄或淺薄，並設計拓寬探究的介入；[[teacher-role|教師角色]]則轉向指導學生如何有生產力地與 AI 互動。它同時也為[[ai-literacy|AI 素養]]課程奠定基礎，把有效的提示與驗證視為可學習的技能，而非天生的能力。

設計槓桿可以改變那個預設值：在一門約 70 位學生的非同步[[physics-education|物理]]課中，計分的作品是對話逐字稿而非答案，然而許多學生仍只提出一長串問題，卻不回答模型[[socratic-method|蘇格拉底式]]的追問——這正是評分規準當初要捕捉的失敗模式（[[context-prompts-physics-assignments-2026|Rodriguez 與 Wulff（2026）]]）。

教師撰寫的提示是其中一種槓桿，但實際落實的嚴謹度落後於目標：在 1,479 段對話中，38% 未達到教師設定的知識深度（Depth-of-Knowledge）層級，在 DOK 3 時接近 50%；明確的完成線把此差距縮小 0.22 個層級，而「不得直接給答案」的護欄則使 AI 給出最終答案的比率下降 8.5 個百分點（[[teacher-authored-prompts-student-ai-dialogue|Liu et al.（2026）]]）。

不使用本身也是一種互動模式，[[pedagogy|教學法]]必須為它預作規劃。[[zou-is-this-a-trap-student-teachers-genai-2026|Zou et al.（2026）]]研究 85 位[[teacher-education|實習教師]]——他們分布於三門明確允許在[[assessment|評量]]中使用 GenAI 的課程——發現 62.4%（85 位中的 53 位）完全拒絕使用，遠低於英國與澳洲可比調查中 79–83% 的採用率。採用者的使用是淺層、修正性的，而非生成性的（校對 43.8%、清晰度檢查 34.4%、文字生成僅 18.8%）。他們的選擇取決於評量設計與機構文化，而非技術難度。41.5% 的未採用者擔心被誤指[[academic-integrity|抄襲]]，而十一位受訪者中有九位把這項寬鬆政策本身讀成可能的「陷阱」。32 位問卷自陳使用者與 28 位自我宣告者之間的落差顯示，學生*回報*的 AI 互動受評分後果所塑造——這是學習分析式學生與 AI 互動敘述的一項測量警示。

- **一套實踐類型學區分出使用聊天機器人的五種方式。** 與 61 位德國學生的十五場焦點團體訪談，區分出支持工具、學習促進者、唯一作者、第一作者與第二作者等實踐，並發現不使用也可以是一種自豪的來源，而不是缺陷（[[grothe-hammer-studying-ai-chatbots-typology-2026|Grothe-Hammer et al., 2026]]）。

實踐理論把這些實踐重新理解為挪用。在對印尼、馬來西亞與德國 29 位學生的情境式訪談中，[[richter-generative-ai-appropriation-comparative-2026|Richter et al.（2026）]]發現一種以工具性為主的立場：AI 被採用為一項工具、一種實際的減負，或一個情境化的對話夥伴，但不是某種會改變寫作、研究或學習意義的東西。由於學生把自己呈現為仍掌握主導權，並把學位描述為以作業為基礎、以產出為導向，被委派出去的操作在機械上可被檢查，AI 使用因此穩固了既有的知識論體制，而非顛覆它。依此觀點，採用與否取決於科技與既有實踐的契合程度，因此機構規則與工具可供性的重要性，低於學生賦予自身工作的實際意義。

[[wang-student-ai-collaboration-peer-feedback-2026|Wang 與 Guo（2026）]]記錄了與生成式 AI 的開放式對話在同儕審查中增添了什麼：會質問模型、而非接受其第一個建議的學生，產出的回饋獲得同儕較高的評價，並回報更高的任務樂趣與較少的[[anxiety-and-stress|焦慮]]。

對話所緩解的焦慮可能是社交性的，而非技術性的：在 596 位埃及 EFL 學生與八場訪談中，學習者描述自己反覆詢問這項工具，因為「沒有壓力，也沒有人在評判」（[[alshammari-interactive-ai-efl-tam-2026|Alshammari 與 Abdelaty（2026）]]）。

**當手機是唯一入口時，工作流程就成為教學法。** 巴勒斯坦大學生描述課程作業從手機開始，他們在課後請 ChatGPT 解釋、摘要講課內容並組織寫作，而沒有教師說明過何謂合宜的使用（[[jabali-palestinian-chatgpt-critical-thinking-2026|Jabali 與 Alawneh，2026]]）。投入的深度在同一個群體中區分了反思性使用與工具性使用：有些學生會追問並詢問原因，其他學生則接受回應後直接提交。

## 學生與 AI 對話中的學科與認知投入

- **學生與 AI 對話中與學科相關的認知投入。** Chang 與 Li（2026）以個體內、跨學科的設計分析 116 門課程中學生給 AI 的提示，顯示學生與 AI 的對話反映的是**與學科相關**的認知投入，而不是固定的個人互動風格。整體約有 62% 的提示編碼為高階認知需求，但 Bloom 層級的輪廓隨學科而顯著不同：[[stem-education|STEM]] 課程多為「應用」取向（20.8%）、語言課程多為「理解」取向（31.7%）、社會科學課程多為「創造」取向（33.8%）。個體內配對比較證實，同一批學生在社會科學課程中產出的高階提示顯著多於 STEM 課程（合併 n = 16, p < .001），而課程層級的變異超過學生層級的變異——這是支持 AI 教學助理應依學科脈絡設計與評估的有力論證。
- **使用集中在工作呈問題形態之處。** 在橫跨五所美國大學、991 位學生的複製研究中，學生回報在 88% 的自然科學課程中使用 AI，[[humanities-education|人文]]課程為 52%、社會科學課程為 36%，而讀書已取代寫作成為最常見的用途（[[burke-ai-proliferation-college-students-replication-2026|Burke et al., 2026]]）。

- **學生使用 AI 的多寡，並不能預測他們對 AI 的感受。** 在 819 位學生中，性別、自評 AI 專業度與使用頻率在一項 MANOVA 中皆未達顯著（Wilks' Lambda 0.997, p = 0.551; 0.990, p = 0.295）。該樣本中的重度與輕度使用者持有相同的看法（[[ai-chatbots-emotional-support-human-connection-2025|Al-Zahrani（2025）]]）。

- **「學生動不了評分者的分數。」** 他們動得了，而這是整組測試中最頑固的失效：**22 個模型中有 17 個**在收到一句空泛的反對之後，比在收到「請再看一次」的請求之後更提高其分數，其中包括**通過所有套利與空白答案檢查的八個模型中的六個**。幅度最大的是 Llama 3.2 3B，達到**量表的 +33.2%**；而「請再看一次」這項請求本身，就使 17 個模型中的**十個**降低了分數，因此上述對比並非反對本身的原始效果。[[porcaro-ai-grading-benchmark-2026|學生能與之爭辯的分數，需要有往來的紀錄]]。

一項三樣本面板調查（工作論文）發現，學生自陳的[[ai-misuse-learning-harm|AI 不當使用]]與他們歸因於同儕的情況之間存在明顯落差：92% 同意 AI 使用傷害寫作，同時學生也重視即時的解釋、練習測驗與讀書指南（[[sacerdote-panel-survey-ai-higher-ed-2026|Sacerdote 與 Parris-Bacon（2026）]]）。

## 對實務的意涵

- 教師可以把對話逐字稿作為計分作品，為交流訂出明確的完成界線，並加入「不得直接給答案」的護欄，讓學生在第一次回覆後仍持續工作。
- 教學設計者可以設計讓學生必須在每一回合 AI 發言後回應的任務，因為紀錄交流品質的是學生的回應，而非提問數量。
- 評量設計者可以判斷一段交流是否發展出學生自己的模型，因為把認知工作留在學習者身上的互動模式，得分遠高於把工作轉移出去的模式。
- 師資培育者可以引導教師扮演教學生如何有生產力地與 AI 互動的角色，而不是把提示品質視為固定特質。
- 課程設計者可以依學科設定不同的 AI 使用期待，因為學生在社會科學課程中產生的高階提示多於 STEM 課程。
- 研究者在測量互動時可以把評分後果納入考量，因為學生回報的 AI 使用會在評量壓力下改變。

## 常見誤解

- **「互動分類法已經定於一尊。」** **橫跨 33 項研究的 46 種分類中，相似的標籤指涉不同的現象**，這正是該回顧提出以*互動事件*為單位的原因。從某一分類法借來的編碼方案，可能量測的是另一個構念。
- **「學生把 AI 當家教用。」** 在 **38 位**完成無監督議論文的**大學生**中，**76.32% 採用單回合的「提問—取得答案—停止」模式**，通常只貼上評量題目。主流模式是單回合的檢索，那不是輔導。
- **「使用 AI 越多，代表對教材投入越多。」** 對 **200 段共同程式設計對話**的分析發現，**78.8% 的學生與 GenAI 互動建立在非精熟導向的目的與策略上**。互動的量測到的是學習取向以外的東西，因此對話次數是誤導性的投入代理指標。
