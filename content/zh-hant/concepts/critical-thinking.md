---
connected_resources: [pressing-prompts, student-guide-to-ai]
title: 批判性思考
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/critical-thinking"
source_updated: "2026-12-15T17:05:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [ai-education, ai-literacy, cognitive-offloading]
pedagogy: [scaffolding, socratic-method]
technology: [generative-ai]
connected_faqs: [verify-ai-output]
level: [higher ed]
confidence: medium
connected_concepts: [metacognition, cognitive-offloading, ai-literacy, generative-ai, higher-ed, problem-based-learning, intelligent-tutoring, educational-development, teacher-role, student-experience, chemistry-education, biology-education, cognitive-surrender, reflection, critical-ai-literacy]
connected_articles: [abao-genai-critical-thinking-stem-review-2026, ai-overreliance-complex-adaptive-system-2026, akgun-toker-genai-critical-thinking-transactive-memory-2026, avraamidou-ai-colonization-science-education, ayres-critical-ai-literacies-media-literacy-2026, caeai-ai-companions-learning-over-performance-2026, cena-studying-genai-student-views-opportunities-2026, cetin-ai-comparative-reflection-modelling-2026, chen-chatgpt-assisted-teacher-feedback-critical-thinking-2026, cognitive-commons-ai-expertise-regeneration, critical-thinking-paradox-genai-learning-2026, daoism-ai-education-philosophy-2026, davor-ai-supported-learning-higher-order-outcomes-2026, dillig-bohmer-isse-critical-thinking-genai-classroom-2026, dobre-popescu-edupartnerai-critical-thinking-2026, genai-dependence-research-creativity-2026, genai-support-threaten-learning-k20-expert-consensus-2026, gluck-education-tools-navigate-reality-2026, illmann-gen-cor-log-data-indicators-2026, jabali-palestinian-chatgpt-critical-thinking-2026, joung-math-error-genai-literacy-2026, kenzhebayeva-ai-role-rotation-pedagogical-model-2026, lara-nieto-critical-thinking-ai-scale-2026, lau-critical-thinking-ai-use-scale-2026, layer-sensitive-cognitive-offloading-writing-2026, lftutor-logical-fallacy-education-2026, li-academic-stress-ai-dependence-2026, li-mroziak-reorienting-critical-ai-literacy, lu-ai-multimodal-writing-critical-thinking-2026, luo-ibl-patterns-llm-bloom-2026, ma-ai-literacy-critical-thinking-design-education-2026, melanou-genai-learning-dynamics-longitudinal-2026, motivational-gain-trumping-cognitive-offloading-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, pearls-epistemic-verification-2026, pedagogy-ai-mistakes, probing-ai-generated-physics-solutions-2026, ren-metacognitive-awareness-genai-reliance-2026, shaw-nave-cognitive-surrender-2026, shittu-genai-critical-thinking-problem-solving-2026, shojaei-genai-dependence-critical-thinking-employability-2026, student-reception-genai-analogies-computing-2026, suliman-society-rise-genai-impact-thinking-2026, vega-baudrit-genai-university-chemistry-education-review-2026, wang-arguespark-peer-argumentation-critical-thinking-2026, yan-genai-use-critical-thinking-feedback-literacy-2026, zapata-hernandez-genai-cognitive-infrastructure-review-2026, zhao-genai-higher-order-thinking-meta-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, calvo-figueras-critical-questions-argument-evaluation-2026, wang-generative-assistant-critical-interlocutor-2026]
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

> **批判性思考** —— 分析、評價與綜合資訊的能力 —— 既是 AI 工具能協助培養的技能，也是學生在使用 AI 時必須施展的能力。在[[ai-education|教育中的 AI]][[research-methods-aied|研究]]中，批判性思考以兩種相互關聯的形式出現：作為學習目標（[[teacher-role|教]]學生批判性地思考），以及作為防止不加批判地依賴 AI 的防護。

## 值得思考的問題

- 你對自己辨識虛假或誤導性 AI 生成答案的能力有多自信？研究顯示，[[self-report-measures|自陳]]的 AI 能力遠超實際的評價能力——你會如何測試自己？
- 批判性思考在這裡以兩種形式出現：一種要教的技能，以及一種防止不加批判地依賴 AI 的防護。你能想到某個情境，其中一項「教」批判性思考的工具，實際上在訓練它的反面嗎？
- 一項研究發現，讓學生詰問 AI 生成的錯誤，在高階思考上產生大幅增益。刻意暴露錯誤——而不是隱藏它們——如何可能是一步比你想像更有力的教學動作？
- 輕鬆取得 AI 答案，可能在學生察覺之前就置換了批判性[[student-engagement|投入]]。什麼樣的設計特徵——而不是政策或禁令——能讓認知努力繼續活著？
- AI 建議已被顯示會壓抑說「我不知道」的意願——即使建議是錯的。這如何改變「創造一個提問是安全的教室文化」的意義？

## 引言

批判性思考是[[ai-literacy|AI 素養]]的核心——無法批判性評估 AI 產出的學生，容易受到[[cognitive-offloading|過度依賴]]、[[hallucination-risk|幻覺資訊]]與有偏誤建議的傷害。[[cognitive-offloading|認知卸載]]研究顯示，輕鬆取得 AI 答案會置換批判性投入，而保留直接答案的[[socratic-method|蘇格拉底式取徑]]則保存了更深思考所需的認知努力。

把謬誤家教與辯論聊天機器人區分開來的，是結構化的對話控制，而不是更好的提示：把每一個輪次都送進以 Toulmin 為基礎的意圖偵測、固定的策略順序與一個驗證代理，讓一套蘇格拉底式系統通過 84.5% 的對話品質指標，而啟發式基準為 61.5%（[[lftutor-logical-fallacy-education-2026|Shi 等人（2026）]]）。

## AI 教育研究中的批判性思考

批判性思考透過[[design-based-research|設計本位]]與實證的視角被研究。[[ai-agents-constructive-conflict-design-education-2026|對抗式 AI 代理]]實施建設性衝突，促使新手設計者重新考慮——這是迫使批判性重新評價的蘇格拉底式變體。[[genai-can-harm-teaching-rct-2026|關於生成式 AI 在教學中的隨機對照試驗]]提出一個問題：為表面成果最佳化的 AI 工具，是否可能無意間壓抑了導向更深學習的批判性思考。測量證據讓這一點更明確：批判性思考是否移動，取決於 AI 中介的[[feedback|回饋]]與任務如何設計，以及[[learners|學習者]]的[[metacognition|後設認知]]調節，而不是取決於能否使用某個模型。

傾向也位於 AI 使用的上游，而不只是下游。在一項 333 位設計系[[undergraduate-education|大學生]]的調查中，自陳批判性思考——為複雜問題做規劃、渴求有挑戰性的概念——預測了與 AI 一起的[[self-regulated-learning|自我調節學習]]，beta = .324，是模型中最高的係數，而其中只有 .131 透過學生對工具的感受運行。因此，把自己描述為批判性思考者的學生，並未持有任何特定的 AI 觀點，卻調節了 AI 支持的學習；這與這份文獻大多數檢驗的方向相反——那裡問的是 AI 使用對他們的思考做了什麼（[[xia-autonomy-critical-thinking-srl-ai-2026|Xia 等人，2026]]）。

生成式 AI 使用與自陳批判性思考的關聯，幾乎完全透過生成式 AI 的[[feedback-literacy|回饋素養]]：在 421 位中國大學生中，回饋素養中介了總關聯的 71.98%（β=0.185），而殘餘的直接路徑只對反思較少的學生為正（β=0.177），對反思較多的學生則不顯著（[[yan-genai-use-critical-thinking-feedback-literacy-2026|Yan 等人（2026）]]）。

[[abao-genai-critical-thinking-stem-review-2026|Abao 等人 2026 年的回顧]]涵蓋 17 項 STEM 研究，把問題重新框定為認知責任的問題：重要的是學習者保留了哪些有後果的推理、分享了哪些、委派了哪些，而不是他們提示了多少或提示得多精巧。技術上強大的提示仍可能把推理交出去，而一個普通的提示卻可能啟動一場評價性的交流。

在一門職前教師課程中，決定思考層次的是任務類型，而不是能否使用模型：來自 33 位學生的 82 份[[reflection|反思]]顯示，教練式與提示工程任務產生判斷與彈性，而學習的所有權只在任務問及專業與知識論意涵時才出現（[[dillig-bohmer-isse-critical-thinking-genai-classroom-2026|Dillig、Böhmer 與 Isso，2026]]）。因此，一項只顯示技能組合的結果，描述的可能是作業，而不是學生。

文獻也以論證、而非測量的方式承載悲觀的解讀。[[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz 與 Castro Samayoa（2026）]]主張，侵蝕批判性思考的是主導的使用型態，而不是能否使用某個模型。他們把這一點立基於 Dewey 的論點——思考只透過練習而改善——以及三個機制：被移除的摩擦、[[automation-bias|自動化偏誤]]，以及一種效率框架。與 Zhao 等人的張力是真實的，且在文獻中未獲解決。他們統合分析的增益 g = 0.609 描述的是經過設計的介入，而 Muñiz 與 Castro Samayoa 描述的是典型使用。合起來讀，兩者都同意真正重要的是設計變項，而對未經管理的預設狀態長什麼樣子則意見不同。

**支持調節主張的[[meta-analysis-systematic-review|統合分析]]錨點。** 在 29 項實驗中，生成式 AI 中度提升了高階思考（g = 0.609），其中批判性思考為 ES = 0.691——低於[[problem-solving|問題解決]]（0.745）、高於[[creativity|創造力]]（0.444）——對 8–16 週的介入最強（0.759），對高自我調節的學習者最強（0.863 對 0.284）（[[zhao-genai-higher-order-thinking-meta-2026|Zhao 等人（2025）]]）。

- **同一個工具會依任務而強化或取代思考。** [[shittu-genai-critical-thinking-problem-solving-2026|Shittu 等（2026）]]回顧 29 項研究，發現要求學生質疑、驗證並證成 AI 產出的任務支持推理，而提供答案的使用則取代了它；多數證據是短期的且屬於高等教育階段。

[[chatgpt-critical-creative-thinking-review|關於 ChatGPT 對思考影響的回顧]]記錄了混合的發現：刻意使用時，AI 能[[scaffolding|鷹架]]批判性分析（例如要求學生批判 AI 生成的論證），但當它被當作答案引擎使用時，也可能短路思考。這種張力連結到[[ai-literacy-assessment-misalignment|Zhang 等人，2026]]的研究，該研究顯示自陳的 AI 能力遠超實際的批判評價能力。一份對 80 項批判性思考與 AI 的人機互動研究的批判性回顧發現，這個領域在測量它很少定義的東西：80 項研究中只有 23 項陳述了他們究竟如何理解批判性思考，49 項（61%）以自陳而非表現來評量它，42 項（52%）沒有使用對照組（[[critical-review-critical-thinking-hci-research-ai-2026|Inie 等人，2026]]）。

這種分歧有一部分是結構性的。在結構良好的[[stem-education|STEM]]與程式設計任務中，被回顧的研究把批判性思考當作辨識邏輯錯誤、依既定規則檢查解法並證成中間步驟，而範本式生成則與原創性降低並存。在結構不良的任務中，他們把它當作比較替代解法、為某個立場論證並為所選路徑辯護，並報告了構想流暢度、多樣性與新穎性的增益。依既定標準偵測錯誤與探索一個解法空間是不同的成就，其中一項的增益不是另一項的證據（[[liu-instructional-problem-solving-llm-review-2027|Liu 等人，2027]]）。

[[critical-thinking-paradox-genai-learning-2026|Lin 與 Al-Hada（2026）]]把這幅混合的圖像讀成產品與過程的分離：生成式 AI 能提升作業的品質，卻降低其背後無協助、延遲的遷移，因此學習應以無協助的延遲表現來判斷，而不是以 AI 輔助的成品。

- **學生與 AI 對話中的高階認知投入。** Chang 與 Li（2026）發現，約 62% 的學生提示編碼了高階認知需求，而 Bloom 層次輪廓因學科而異（[[stem-education|STEM]] 以應用為主 20.8%、語言以理解為主 31.7%、社會科學以創造為主 33.8%）。他們的個體內設計顯示，同一批學生在社會科學課程中產出的高階提示顯著多於 STEM 課程（p < .001），指出學科脈絡形塑了與 AI 的批判性與高階投入。

- **互動型態依 Bloom 層次與先備知識分群。** 在一項探究式資料科學寫作任務中，19 位學生產出 14 種 [[llm|LLM]] 互動型態，且隨先備知識層級而異，設計意涵是把鷹架瞄準特定的高階思考階段，而不是一般的 LLM 使用（[[luo-ibl-patterns-llm-bloom-2026|Luo 等人（2026）]]）。

- **AI 作為兒童批判媒體素養的催化劑。** Demir 與 Akar（2026）評估一套 18 小時、5E 模式的[[information-and-media-literacy|批判媒體素養]]課程，對象是四年級土耳其學生，其中[[generative-ai|生成式 AI]]（ChatGPT、Grammarly）作為[[pedagogical-agent|教學代理]]逐階段嵌入，而非外加。配對樣本比較顯示媒體閱讀（+3.50）、寫作（+1.67）與媒體素養總分（+5.17，全部 p < .01）大幅提升，組間後測效果量為 Cohen's *d* = 1.12（閱讀）、1.18（寫作）、1.31（總素養），皆有利於 AI 支持組。[[qualitative-research|質性]]分析（訪談、學生海報／繪畫／標語、教室觀察）浮現批判媒體素養成長的六個領域——數位自我保護與[[privacy|資料隱私]]、有目的且負責任的媒體使用、安全溝通與界線意識、批判評價與錯假資訊意識、線上風險意識，以及媒體[[ethics|倫理]]／數位公民——指出刻意詰問 AI 中介的內容，能在年幼學習者身上培養批判分析與反思。

- **小學多模態寫作中依面向而異的批判性思考增益。** [[lu-ai-multimodal-writing-critical-thinking-2026|Lu 等人（2027）]]追蹤 60 位[[k-12|五年級]]學生，經歷八週的[[conversational-ai|對話式 AI]]支持的多模態寫作練習，把敘事轉化為 AI 生成的圖像與短片。跨六個批判性思考面向的重複測量分析發現，在詮釋、分析、評價與說明上有持續增益（T1→T2 與 T1→T3），自我[[regulation|調節]]有短暫增益，而**推論則沒有變化**——一種不平均、面向層次的型態，而整體批判性思考分數會把它隱藏起來。作者主張，AI 生成的視覺素材把意義*外化*，因而降低了寫作通常施加的推論要求，而[[collaborative-learning|同儕協作]]（迫使推斷他人詮釋的同儕提問）提供了單獨[[student-ai-interaction|AI 互動]]所沒有的推論場合。設計課題是：[[multimodal|多模態 AI]]寫作支持若干批判性思考面向，但應搭配持續的[[scaffolding|鷹架]]與結構化的同儕交流，以保住推論與[[self-regulated-learning|自我調節]]。

- **AI 鷹架與卸載把批判性思考拉向相反方向。** Davor、Larbi 與 Boateng（2026）調查迦納 533 位大學生，發現 AI 任務鷹架預測較高的批判性思考（β = .185），而[[cognitive-offloading|認知卸載]]傾向預測較低的批判性思考（-.240）。AI 驗證素養對批判性思考沒有直接效果，只透過[[metacognition|後設認知自我調節]]發揮作用，作者把這個完全中介的型態讀成「教學生查核 AI 本身並不足夠」的證據。（[[davor-ai-supported-learning-higher-order-outcomes-2026|Davor 等人 2026]]）
- **界定高階思考的是卸載的深度，而非使用。** 委派寫作的推理層——論證依據、反駁、證據詮釋——與獨立高階思考的負向關聯最強（ab = −0.34），而自我調節寫作削弱了它，卻從未逆轉它（[[layer-sensitive-cognitive-offloading-writing-2026|Chen（2026）]]）。

- **與批判性思考的關聯在依賴、而不在使用之處轉向。** Shojaei 與同事們（2026）調查阿曼 412 位商管學生，發現[[generative-ai|生成式 AI]]使用與自陳批判性思考傾向之間的雙變項相關近乎為零（r = 0.050）。依賴預測較低的傾向（β = -0.389），並削弱了從使用到傾向的連結（β = -0.239），使簡單斜率由低依賴時的 0.424 降到高依賴時的 -0.054。（[[shojaei-genai-dependence-critical-thinking-employability-2026|Shojaei 等人 2026]]）

一項更大的橫斷面調查指向另一邊：在 1,157 位中國研究生中，[[generative-ai|生成式 AI]]依賴與批判性思考呈正相關（β = 0.492），而批判性思考承載了從功能性依賴到研究創造力這條路徑的約 85.0%（[[genai-dependence-research-creativity-2026|Yin 等人（2026）]]）。

- **先備知識與任務時機決定效果的正負號。** 在 108 份受回顧的文件中，生成式 AI 提升了有經驗研究者的批判性思考表現（+0.20），卻降低了新手的表現（−0.13）；在時間壓力下，早期近用有幫助，但當有深思時間時，它反而損害批判性思考（[[zapata-hernandez-genai-cognitive-infrastructure-review-2026|Zapata-Hernandez 等人 2026]]）。

- **一句簡短的反思提示，讓對 AI 建議的依賴更具辨別力。** 在一項 342 位大學生的三條件實驗中，Ren（2026）發現開放的 ChatGPT 支持在 62.4% 的試驗中導致接受錯誤的 AI 建議，加入一句簡短的後設認知反思提示後降至 39.7%（OR = 0.40，95% CI [0.28, 0.56]）；反思也改善了覺察校準（0.59 對 0.41），並把 AI 特定的歸因偏誤指標由 0.42 降至 0.21，同時沒有降低建議判讀的正確率，也沒有引發對有用建議的一概拒絕。（[[ren-metacognitive-awareness-genai-reliance-2026|Ren 2026]]）

- **信心可以上升，而正確率同時下降。** [[shaw-nave-cognitive-surrender-2026|Shaw 與 Nave（2026）]]發現，諮詢 AI 助理在它正確時把正確率提高 25 個百分點，在它出錯時則降低 15 個百分點，然而與它互動即使在錯誤之後仍提高了信心，且有 73.2% 的 AI 出錯試驗最終以[[cognitive-surrender|讓渡]]收場，而非策略性卸載。
- **由教師策劃的 ChatGPT 回饋，透過高階修改提升批判性思考。** Chen 與同事們（2026）對 64 位大學生（全部是職前化學、物理或數學教師）進行一項 18 週的準實驗，在兩項論證寫作任務上比較傳統教師回饋（n = 32）與 ChatGPT 輔助的教師回饋（n = 32）。兩組起初相當，只有輔助組顯著進步（p < 0.001），Cohen's *d* 由前測的 0.25 升至後測的 3.74。機制是回饋的種類，而不是模型的存在：輔助組收到更多示範型（33.1% 對 10.9%）與緊密詰問型（21.5% 對 6.0%）回饋，修改了 91.00%（478 個中的 435 個）的回饋單元，對照組為 85.21%（284 個中的 242 個），而[[network-analysis|知識網絡分析]]把那些修改連結到分析、評價與創造，而非辨識與理解，而僅有教師的教學與評價回饋主要產生辨識與理解的修改。教師把模型的產出當作草稿材料，加以擴充、修改或捨棄（14% 捨棄，9% 需要修正），而八位受訪者中仍有六位指出其不精確或不專業。設計課題是：批判性思考的增益來自示範替代方案並詰問學生推理的回饋，並由[[teacher-role|教師]]策劃模型所產出的內容；樣本小且僅一學期，意味著極大的效果量應謹慎解讀。（[[chen-chatgpt-assisted-teacher-feedback-critical-thinking-2026|Chen 等人 2026]]）

- **一學期的 AI 近用讓批判性思考持平，而反思性使用與它同步。** Melanou、Beege 與 Kimmig（2026）追蹤 87 位商業資訊學生，經歷一門九週課程的三種平行條件（家教框架的 AI、無引導的 AI、無 AI），測量三次。各組知識都上升，兩種 AI 條件都沒有優勢，也沒有馬太效應（BF01 = 8.70），而自陳批判性思考與[[motivation|動機]]保持穩定。區分學生的是反思性使用，即在採用 AI 產出之前查核來源並驗證它的實務：它在 AI 條件中高於對照組（平均 3.72 對 2.82），並預測了最終測量時的批判性思考（R² = 0.183，β = 0.43，p < 0.001）。這個結果限定了「一門 AI 使用課程本身就會移動批判性思考」的期待：關聯所在之處是[[metacognition|後設認知]]調節，而不是工具近用，作者也指出一學期很可能太短，看不到持久的改變。（[[melanou-genai-learning-dynamics-longitudinal-2026|Melanou 等人 2026]]）
- **評價移動了，形式演繹沒有。** 四階段 AI 回饋把「論證評價」提高了 1.74 個調整後分數，而「演繹」只移動 0.30（p = 0.383），把增益定位在判斷主張，而非形式邏輯（[[structured-genai-feedback-critical-thinking-data-science-2026|Yin 等人（2026）]]）。

- **線上推理可以從搜尋行為測量，而且它分裂為兩部分。** 在 459 位有可分析日誌、於開放網路上搜尋的大一學生中，[[illmann-gen-cor-log-data-indicators-2026|Illmann 等人（2026）]]發現查詢構思與結果頁檢視形成兩個彼此分離、不相關的因素，因此單一的取得分數會誤現這個構念。

[[lara-nieto-critical-thinking-ai-scale-2026|Lara Nieto-Márquez 等人（2026）]]提供了第一個專門打造、測量與 AI 一起之批判性思考的工具，並發現它提出的三個領域重疊得太嚴重而無法分開：潛在相關非常高，平均變異抽取量低於相關係數的平方，而區別效度標準沒有任何一個因素通過。總分是可靠的，但各面向仍屬暫定。

在一門[[math-education|數學]]課中，[[joung-math-error-genai-literacy-2026|Joung（2026）]]讓學生評判由教師刻意嵌入 GPT-4o 錯誤的範例解法；錯誤偵測的改善大於計算，但課程之外的[[transfer-of-learning|遷移]]並未被測量。

測量問題正被直接處理，而不是透過通用測驗。[[lau-critical-thinking-ai-use-scale-2026|Lau 等人（2026）]]在六項研究、1,341 位成人中建構了一份 13 題的 AI 使用中批判性思考測量，三個面向——驗證、理解 AI 的動機，以及對負責任 AI 的反思——歸於一個高階因素之下。它的效標證據在這份文獻中並不常見：分數預測了聊天機器人事實查核任務的正確率，而當工具沒有提供可用證據時，優勢更大。行為效果由驗證承載，而這份測量與批判性思考傾向的關聯，遠強於與對 AI 正面態度的關聯。

## 與其他概念的連結

批判性思考與[[scaffolding|鷹架]]（設計維持認知需求的 AI 支持）、[[prompt-engineering|提示工程]]（構思能引出批判分析的問題）與[[cognitive-offloading|過度依賴]]（知道何時該信任、何時該質疑 AI）交會。它是[[academic-integrity|學術誠信]]的基礎，並作為[[ai-literacy|AI 素養]]框架的關鍵面向，橫跨[[k-12]]與[[higher-ed|高等教育]]情境。這項批判的權力與知識論版本，在[[critical-ai-literacy|批判性 AI 素養]]中進一步發展。

- **AI 錯誤作為高階思考的挑釁：** [[pedagogy-ai-mistakes|Hosseini（2026）]]在一門資料庫課程中讓學生詰問 AI 生成的錯誤，藉此落實 Bloom 的高階層次（分析、評價、創造），學科能力有顯著的前後測增益（Cohen's *d*=1.49）。
- **對 AI 產出的批判是可被鷹架的技能，而不是問題解決的副產品。** 只解了一道相關物理問題的組別，接受了打磨過的 AI 解法，或依自己的[[misconceptions|誤解]]批判它；而 MAPS-[[rubrics|評分規準]]引導的反思，則產出與專家一致的批判，指出缺失的整合與未定義的符號（[[probing-ai-generated-physics-solutions-2026|Borse 等人（2026）]]）。

- **批判可以向 AI 自己的自我評估借來。** 十二位職前教師把自己的用水模型與一個 ChatGPT-4o 模型相比，產出的批判與 AI 曾對自己列出的弱點相符，卻沒有人注意到它產出中保留的一處計算不一致——一個打磨過的結果可以被欣賞而不被驗證（[[cetin-ai-comparative-reflection-modelling-2026|Çetin 與 Bilgili，2026]]）。

- **為保住認知能動性而約束 AI。** E3-HOT 藍圖把三條[[embodied-learning|具身]]路徑——情境嵌入、具身參與、認知創造——對應到分析、評價與創造，並把 AI 約束在提示、批判與策略建議上，使學生在接受某項主張之前必須闡明理據並引用證據（[[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu 等人（2026）]]）。

- **對 AI 解釋的雙向稽核。** Bernstein 與 Sibia（2026）以 Paul–Elder 標準（正確性、清晰性、預設、觀點）作為訪談探針，訪談十位已完成 CS2 的學生，發現了對[[generative-ai|生成式 AI]]解釋的機制層次審視：學生指出類比映射斷裂之處（用島嶼路線類比鏈結串列，卻暗示了一個環；用羽毛球來回類比遞迴，卻沒有保證縮小的輸入），要求精確措辭而非模糊保留，並把解釋當作帶著觀點的論證來對待。關鍵在於，那種審視追蹤的是來源領域或目標領域的專業知識，而不是個人興趣——把批判性地[[ai-ed-evaluation|評價 AI]]產出重新框定為知識問題（「雙向類比稽核」），而非性情問題。這顯示把有瑕疵的 AI [[metaphors-and-analogies|類比]]指派為待檢視與修補的對象，是對概念理解更嚴格的檢驗，勝於閱讀一份完成的解釋。([[student-reception-genai-analogies-computing-2026|Bernstein 等人，2026]])

- **批判性思考作為不可外包的投入。** Xie（2026）從道家修養補上一個[[philosophy-of-ai-in-education|哲學]]對應物：因為 AI 是不透明的「黑箱」，一套以調和不確定性、而非以絕對方式裁決真理為取向的框架，更適合當前的知識論景觀，而批判性思考於是成為對現實持續、第一人稱、不可外包的投入，而不是一套可演示的理性程序。在內丹實踐中「沒有認知的捷徑」，因此 AI 被定位為人類茁壯的「工具性輔助，而非認知替代品」。([[daoism-ai-education-philosophy-2026|Xie，2026]])

- **角色輪替作為批判性[[human-ai-collaboration|人機互動]]的結構。** Kenzhebayeva 與同事們（2026）報告一項設計本位研究，62 位職前教育心理學家輪替四個專業角色（案例建構者、研究分析者、實務介入者、反思研究者），使生成的建議成為討論的對象。參與者把 AI 產出與心理學理論相比，修改或拒絕不合案例的建議，後續循環顯示出更多要求理論證成的情形，而對看似權威之回應的過度依賴仍然存在。（[[kenzhebayeva-ai-role-rotation-pedagogical-model-2026|Kenzhebayeva 等人 2026]]）

- **學科中以驗證為中心的整合。** 一份關於大學[[chemistry-education|化學教育]]中[[generative-ai|生成式 AI]]的批判性回顧（Vega-Baudrit 與 Rivera Álvarez，2026）主張，由於化學推理必須在宏觀、次微觀與符號表徵之間協調，學生無法驗證自己不懂的東西，因此[[prior-knowledge|先備知識]]與[[scaffolding|鷹架]]必須優先，而驗證應作為一項被評量的活動設計進[[assessment|評量]]。這意味著找出一個錯誤的預設、修正一個單位或機制錯誤，或論證拒絕一個生成的答案的理由，並保留提示日誌與修改歷程作為推理的痕跡。（[[vega-baudrit-genai-university-chemistry-education-review-2026|Vega-Baudrit 與 Rivera Álvarez 2026]]）
- **驗證作為一種學習活動，而不只是防護。** [[pearls-epistemic-verification-2026|Wang（2026）]]圍繞六個相互依存的面向——過程、證據、近用、可複現性、正當性與來源——組織 AI 成品的評價，並把組裝那份理據、而非產出的流暢，當作建立學科專業的東西。

- **流暢不是理解。** [[ayres-critical-ai-literacies-media-literacy-2026|Ayres（2026）]]把流暢的產出當作一種表面屬性，它招來接受而非檢視，並把教學目標框定為詮釋性的距離，而非犬儒。

**專家評定最大的脆弱性是批判性思考。** 在 30 位專家評定的 65 項學習過程中，批判性思考與批判分析性思考得到報告中最高的顛覆評分（平均 4.00／5；96% 的評分者給 3 分以上），而增益低於門檻（2.40，43%）（[[genai-support-threaten-learning-k20-expert-consensus-2026|Kendeou、Greene 與 Nixon 等人，2026]]）。十八項高階過程中有十項只在脆弱性上達成共識，報告把這讀成單向的風險，而非取捨。

- **承載關聯的是夥伴關係的結構，而非暴露程度。** [[akgun-toker-genai-critical-thinking-transactive-memory-2026|Akgun 與 Toker（2026）]]以交易記憶系統理論對 891 位美國與土耳其大學生建模，發現自我評價的思考能力與對 AI 夥伴關係的信心，都不直接預測批判性思考的施展。兩者都餵養生成式 AI 熟悉度，而後者只預測兩種行為：專業分工與勞動協調（b = 0.636），以及對產出的反思性轉化（b = 0.367）。那些行為預測批判性思考（b = 0.230 與 b = 0.175），且沒有殘餘的直接路徑（CFI = 0.974，RMSEA = 0.048）。這是這個領域反覆出現的虛無結果的機制層次版本：使用時數與自評能力不是批判性思考的代理，而研究在問及暴露程度時所測量的，是這條鏈的輸入，而不是它的結果。

## 兩條路徑，一個淨效果

AI 使用是有助於還是有害於批判性思考，取決於所測量的是哪一個機制。一項 2026 年的統合分析結構方程模型合併 31 項研究與 16,357 位學習者，發現**兩條大小幾乎相等、方向相反的間接路徑**：AI 使用提高了依賴，而依賴降低了批判性思考（β = −0.212）；AI 使用也提高了[[motivation|學習動機]]，而動機提高了它（β = +0.217）。兩條路徑幾乎恰好抵銷——總間接效果 β = 0.004——留下一個小的正向直接效果（β = 0.149），並解釋了 40% 的變異。([[motivational-gain-trumping-cognitive-offloading-2026|Wang 等人，2026]])

那份文獻中的零階相關並不顯著（r = 0.156，95% CI [−0.040, 0.353]），而這正是抵銷在一項只測量結果的研究中看起來的樣子。設計意涵是：[[cognitive-offloading|卸載]]不是工具的屬性，而是任務如何設定的屬性——保留端到端答案的工具，以及強迫評價的後設認知檢查點，會把平衡推向動機那條路徑。

**第三條路徑穿過投入，且只對某些形式的素養成立。** 上述的雙路徑說法假定 AI 使用透過依賴與動機作用於批判性思考。Ma（2026）補上一條穿過[[student-engagement|投入]]的路徑，並顯示它是選擇性的。在一門八週課程後對 72 位設計系學生的調查中，[[ai-literacy|AI 素養]]總分部分透過投入到達批判性思考，間接路徑為 0.113，直接路徑為 0.285。在面向層次上，只有*覺察*完全透過投入運行；*評價*保有直接路徑而無顯著的間接路徑，而*使用*對兩個結果都沒有推動。資料來自一門小型課程的自陳，這排除了把該路徑當作已確立的可能，但這個型態確實顯示出路徑取決於一門課教的是哪一種素養（[[ma-ai-literacy-critical-thinking-design-education-2026|Ma，2026]]）。

批判性思考也可能作用得更早，作用於通往依賴的路上，而不是作用於它的後果。在一項 1,178 位中國大學生的調查中，自陳的 AI 情境批判性思考削弱了[[anxiety-and-stress|學業壓力]]與把認知工作卸載出去之動機之間的關聯（[[li-academic-stress-ai-dependence-2026|Li 與 Xu，2026]]）。與 AI 依賴的條件間接關聯，從低批判性思考分數時的 0.138 降到高分時的 0.046。這項測量捕捉的是詰問 AI 資訊與反思推理的自陳傾向，而不是被觀察到的查證，而橫斷面設計也讓先後順序未經檢驗。

**平穩的知覺剖面不是思考剖面。** 在 320 位巴勒斯坦大學生中，對批判性思考的知覺支持平均為 5 分中的 3.93，各向度間變異為 0.04：邏輯 3.95、分析 3.93、推論 3.92、評價 3.91（[[jabali-palestinian-chatgpt-critical-thinking-2026|Jabali 與 Alawneh，2026]]）。一個回傳這種剖面的 32 題工具測量的是對工具的信念，而訪談顯示驗證的意義在於與問題連貫，而不是對照來源查核。

## 實務意涵

- 講師可以要求學生在諮詢 AI 前先寫下第一個答案，並記錄交流後改變了什麼，使工具詰問推理而不是取代它。

- 評量設計者可以把 AI 協助的產物與延遲、無工具的任務分開，並單獨評分後者，因為作業上的增益可能掩蓋較弱的遷移表現。

- 教師發展者可以指導教師把模型的回饋當成草稿材料，由他們擴充、修改或捨棄，讓學生遇見的是自身推理的替代方案，而不是裁決。

- 課程設計者可以建構經驗，讓學生發現並討論刻意有瑕疵的機器產出，使錯誤偵測與批判成為練習過的技能，而不是偶發事件。

- 研究者可以在自我報告與立即表現之外，報告延遲與無輔助的結果，因為兩者都會高估工具消失後仍剩餘的能力。

- 教師教育者可以教導結構化對話與明確的驗證動作，包括在依賴當下短暫反思，作為批判性使用的可教核心。

## 常見誤解

- **「更好的提示會產生更好的批判性思考。」** 把謬誤家教與辯論聊天機器人區分開來的是**結構化的對話控制，而不是更好的提示**：把每一個輪次送進**以 Toulmin 為基礎的意圖偵測**，才是起作用的部分。機制是互動結構，而不是措辭。
- **「生成式 AI 使用會直接提升批判性思考。」** 以中介變項檢驗時，直接路徑並未存活：學生帶進來的[[feedback-literacy|回饋素養]]能力才是通道，而工具位於它的上游。
- **「統合分析的效果是均勻的。」** 在**29 項實驗**中，生成式 AI 中度提升高階思考（**g = 0.609**），批判性思考為 **ES = 0.691**。跨越異質介入的中度合併效果，支持的是這個類別，而不是某一個特定設計。
