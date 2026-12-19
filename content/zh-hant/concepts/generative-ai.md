---
title: 生成式 AI
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/generative-ai"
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
foundations: [ai-literacy, cognitive-offloading]
technology: [intelligent-tutoring, llm, prompt-engineering, rag]
ethics: [hallucination-risk]
confidence: high
connected_resources: [skillnet]
connected_concepts: [llm, prompt-engineering, rag, ai-literacy, ai-education, intelligent-tutoring, cognitive-offloading, hallucination-risk, academic-integrity, automated-assessment, ai-technologies, higher-ed, k-12, reflection]
connected_articles: [genai-learning-motivation-meta-analysis-2026, typology-generative-ai-tools-education-2026, generative-ui-education-learning-interactives-2026, ai-standardized-patient-scaffolding-medical-2026, ssail-safe-sound-ai-learning-2026, genai-educational-outcomes-meta-analysis, genai-meta-analysis-programming-learning, genai-performance-vs-learning, hazra-safetutors-pedagogical-safety-2026, eduguard-safe-rag-llm-tutor, cogevol-learning-environment-generation-2026, khlaif-assistive-genai-visually-impaired-2026, li-language-educators-genai-review-2026, luo-tahir-chatgpt-steam-lesson-planning-2026, zhuang-zhang-chatgpt-math-teacher-education-2026, pecuchova-automated-grading-open-ended-genai-2026, karaismailoglu-ai-lesson-plans-science-experts-2026, falahat-chatgpt-grading-pharmacy-exams-2026, olvet-genai-scoring-open-ended-medical-2026, bloom-classifier-ai-assisted-questions-2026, bicer-genai-pd-math-creativity-2026, chen-pbl-pjbl-genai-meta-analysis-2026, idea-model-doctoral-education-genai-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **生成式 AI** —— 能產出文字、程式碼、影像與其他內容的 AI 系統，最知名者為 GPT-4、Claude 等大型語言模型。生成式 AI 是推動當前這一波 [[ai-education|教育中的 AI]] [[research-methods-aied|研究]] 的技術。

## 值得思考的問題

- 生成式 AI 能隨需產出流暢、聽來自信的內容。流暢等於正確嗎？你在哪裡見過聽來自信卻錯誤的輸出——又是什麼讓它難以被察覺？
- 與早期以規則或檢索為基礎的系統不同，生成式模型創造新內容，而不是取出已儲存的答案。相較於搜尋引擎，這個轉變如何改變風險——幻覺、過度依賴、學術誠信？
- 生成式 AI 有 80 篇以上研究，是這批文獻中最大的一條線，涵蓋家教、[[assessment|評量]]、內容生成與安全。你認為哪一種應用對學習最有前景，哪一種最危險——為什麼？
- 能生成蘇格拉底式教學的同一項技術，也能產出鼓勵抄襲的「正確答案陷阱」。哪些設計選擇，能把為學習搭鷹架的生成式 AI，與讓學習短路的生成式 AI 區分開來？

## 引言

## 生成式 AI 對教育有何不同

與早期以規則或檢索為基礎的系統不同，生成式 AI 能隨需產出流暢且切合情境的內容。這既帶來前所未有的機會，也帶來全新的風險：

- **內容生成：** [[llm|LLM]] 能製作教學材料、示例與解說。[[book-level-synthetic-textbook-organization|合成教科書]]、[[courseblueprint-adaptive-video-generation|調適性影片]] 與 [[ai-generated-instructional-videos-computing-ed|教學影片]] 展示了教育內容生成的範圍。
- **教案草稿取決於平台與語言。** 專家對 AI 生成科學教案的 [[ai-ed-evaluation|評鑑]] 顯示，內容品質既不齊一，也不中立。[[karaismailoglu-ai-lesson-plans-science-experts-2026|Karaismailoglu、Surmeli 與 Yildirim（2026）]] 請 11 位 [[science-education|科學教育]] 專家，依六年級的「工程設計本位學習」階段，為 ChatGPT-4 與一個教育導向工具（Teacher's Buddy）評分。教育導向平台在全部八項品質規準上都勝過通用型平台，但 11 位專家中有 7 位仍只把這些教案評為「修正後可用」。兩個平台在以英文提示時，產出的教學內涵都比以土耳其文提示時更豐富，即使被要求為土耳其梅爾辛在地化亦然——這是一種 [[digital-divide|數位公平]] 顧慮：提示的語言形塑了教學品質。
- **家教與對話：** [[intelligent-tutoring|AI 家教系統]] 運用生成式 AI 進行對話式教學。[[socratic-method|蘇格拉底式對話]] 與 [[golrang-propact-pair-programming-2026|協作式家教]] 利用生成能力進行 [[pedagogy|教學]] 互動。
- **模擬病人與案例一致性。** 一組由多位專家標註、來自 MeduAI-SP 平台的 4,815 則學生—AI 訊息（[[ai-standardized-patient-scaffolding-medical-2026|Yang 等人，2026]]）發現，LLM 生成的標準化病人回應中只有約 0.68% 含有明顯的擬真度問題，而漸進式揭露在約 99.3% 的病人訊息中被評為臨床上恰當。這支持了一項主張：在結構化的 YAML 腳本（qwen-max）下，生成式 AI 模擬病人能維持案例一致性，以及依提問逐步展開、不提前揭露的揭露節奏，使其成為足以支持成效研究的穩定環境，而不只是可信度的展示——同時系統在學習過程中刻意不提供診斷與 [[summative-assessment|總結性]] 分數。
- **評量：** [[automated-essay-scoring|作文評分]]、[[automated-assessment|自動評分]] 與 [[formative-assessment|形成性評量]] 日益依賴生成式模型。[[benchmark|基準測試]] 為這項轉變在開放式作業上的適用性提供了佐證：[[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova、Benko 與 Drlik（2025）]] 發現，情境敏感的 GenAI 模型（GPTo1 與人類評分者達到幾近完全一致）在評閱開放式學生作答時，明顯優於早期的句子嵌入方法——後者依賴僵化的參考答案比對，會把正確但措辭不同的答案誤判。[[olvet-genai-scoring-open-ended-medical-2026|Olvet 等人（2026）]] 把這項發現延伸到見習前的 [[medical-education|醫學]] 教育：GPT-4 對開放式問題的評分，與教師達成中等到幾近完全的評分者間一致性（加權 kappa 最高達 0.94）。人類在三輪過程中反覆修訂 [[rubrics|評分規準]]，並持續留在流程中仲裁歧異，而最為合成導向、採整體式評分規準的那一題，則停在中度一致（κw = 0.54）。這是證據顯示生成式評量的可靠性，受人類的評分規準工程與錯誤模式分析形塑的程度，不亞於受模型本身影響。然而同樣的流暢度並不跨題型通用：[[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat 等人（2026）]] 在藥學教育中報告了相同模式——客觀題與教師判斷幾近完全一致，簡答題與申論題則遠低於此。
- **風險：** [[hallucination-risk|幻覺]]、[[cognitive-offloading|過度依賴]]、[[cognitive-offloading|認知卸載]] 與 [[academic-integrity|學術誠信]] 等顧慮，正是源於生成式 AI 的流暢度與 [[accessibility|可及性]]。

- **一個超出產出品質的學習安全問題。** [[ssail-safe-sound-ai-learning-2026|Rahimi（2026）]] 主張，生成式 AI 可能提升學習者作品的品質，卻同時代為執行他們必須自己完成的認知工作，因此安全應以人的發展軌跡來判斷——「學習安全」保護職能，「學習健全」支持其發展——而不是以準確性、偏誤或隱私來判斷。
- **成效主張測量的是表現，不是學習。** 這個領域最大的估計值——一項涵蓋 69 篇研究、報告 ChatGPT 與類似工具 *g* = 0.7 的 [[meta-analysis-systematic-review|後設分析]]——合併的是立即的任務成功，而非延後、無輔助的保留，因此它並不是生成式 AI 產生 [[learning-gains|學習]] 的證據（[[genai-performance-vs-learning|Yan 等人，2025]]）。
- **學習環境生成：** 專用生成模型如今能把課程簡介直接變成完成的學習成品。[[cogevol-learning-environment-generation-2026|CogEvol（Tu 等人，2026）]] 是一組專為單次生成結構化簡報與自足式互動 HTML 頁面而訓練的模型，完成一份簡報的中位數時間為 17 秒、互動頁面為 59 秒——取代了長達數分鐘的多輪 [[agentic-ai|代理]] [[scaffolding|鷹架]]。可靠性透過一套產線流程來確保：把真實的失敗轉化為 53,687 筆經驗證的 SFT 樣本，並以規則加上 VLM 的混合獎勵進行 GRPO 強化學習。這把生成式 AI 定位為內容創作引擎，對 [[teacher-role|教師]] 與 [[curriculum-design|課程]] 的生產流程有影響，也對「如何評估 AI 生成的學習環境在功能與教學上是否健全、而不只是視覺上精緻」有影響。

一項教育者工具使用的普查顯示，關注集中在製作，而非教學：在 211 位、來自九個國家的教育者所提名的 50 項工具中，影像、音訊、影片與簡報工具約占一半，而家教與聊天機器人工具則是面向教學的最小一群（[[typology-generative-ai-tools-education-2026|Bower、Torrington 與 Lai（2026）]]）。

## 生成式 AI 的研究涵蓋範圍

涵蓋範圍達 80 篇以上研究，超過任何其他技術線。在其 394 篇研究中，未指明版本的 ChatGPT 出現在 94 篇，ChatGPT-3/3.5 系列 66 篇，ChatGPT-4 系列 52 篇——因此許多被報告的能力，所描述的其實是後續已被取代的模型世代（[[mapping-genai-higher-ed-scoping-review|Lin 等人（2026）]]）。研究涵蓋成效研究（[[genai-meta-analysis-programming-learning|後設分析]]）、安全顧慮（[[hazra-safetutors-pedagogical-safety-2026|家教傷害]]、[[eduguard-safe-rag-llm-tutor|護欄設計]]），以及設計原則（[[instructional-guidance-genai-learning|教學指引]]）。

合併 53 篇研究後，GenAI 輔助的教育在學業成就（g = 0.40）、高階思考（g = 0.72）、動機（g = 0.81）與寫作（g = 0.76）上優於非 GenAI 的做法，不過遊戲輔助的 GenAI 並未帶來顯著效益（g = 0.24）（[[genai-educational-outcomes-meta-analysis|Dong（2026）]]）。

一項涵蓋 22 篇研究的三層次後設分析發現，GenAI 支持的問題導向與 [[project-based-learning|專題導向學習]] 對學習者內在成果產生大型的合併效果（g = 0.819），不過經 PET-PEESE 校正後降至 g = 0.378；嵌入方式也有影響：一般聊天機器人的合併效果為 g = 0.970，而自訂或 API 系統則為 g = 0.455（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen（2026）]]）。

另一項只針對動機、涵蓋 42 篇研究的後設分析，合併效果較低（g = 0.764），並報告 95% 預測區間橫跨 [−0.689, 2.217]，因此對新的情境而言，[[motivation|動機]] 上的優勢並非可靠地為正（[[genai-learning-motivation-meta-analysis-2026|Fang 等人（2026）]]）。

生成式 UI 是這條線最新的能力：模型產出可直接運作的互動成品——滑桿、可操作的模擬——而不是散文。[[generative-ui-education-learning-interactives-2026|Kovshov 等人（2026）]]（Google Research 團隊）報告，現成的生成式 UI 對複雜構念仍不夠教學精準，但若把學習目標拆解為逐步分級的目標，並把生成包覆在批判與自我改進的迴圈之中，就能產出專家教師認為可接受的互動教材。他們的設計是一種編排設計：教師陳述目標、核可目標，並在候選模擬中挑選，因此訂製 [[simulation|互動學習材料]] 的關鍵限制從「生產」轉移到「規格化」，而 [[guardrails|教學護欄]] 被嵌入生成流程之中，而不是事後留給教師的警覺。

在這些核心線索之外，近期研究把證據基礎擴展到 [[governance|機構]]、互動與學科情境。Qin（2026）記錄嶺南大學如何把 [[ai-literacy|GenAI 素養]]制度化為全體[[undergraduate-education|大學部學生]]的要求，作為數位博雅教育轉型的一部分。Chang 與 Li（2026）顯示，學生—AI 的對話體現了與學科相關的認知 [[student-engagement|投入]]，約 62% 的提示反映高階認知需求。Neto 與同事（2026）[[meta-analysis-systematic-review|系統性回顧]] GenAI 在情境導向醫療教育中的應用，發現 [[prompt-engineering|提示設計]] 發揮教學規格的功能，卻很少與教學架構對齊（34.8%），也很少以可重製的細節報告（34.8%）。GenAI 也為實務導向 [[teacher-education|師資培育]] 提供[[learners|學習者]]角色扮演模擬。[[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang 與 Zhang（2025）]] 建置了 *Student GPT*，一個自訂的 ChatGPT 聊天機器人，模擬一位抱持常見比例推理 [[misconceptions|迷思概念]] 的 [[secondary-education|國中]] 學生，讓職前數學教師能以可負擔、貼近內容的方式練習診斷學生的思考——這是提示設計（一個有文獻依據的提示能可靠地引出目標概念錯誤，0.98 對 0.40）能把現成的生成模型導向有用教學人格的證據。

在一項以 GenAI 引導、針對八位偏鄉資源不足學區在職教師的數學專業發展個案研究中，[[bicer-genai-pd-math-creativity-2026|Bicer 等人（2026）]] 在十個模組裡把數學 [[creativity|創造力]]、內容知識與教學內容知識當作相互連結的推理來處理，並歸功於漸進式鷹架撤除與[[simulating-students|模擬的學生]]推理；他們報告的是投入模式，而非可測量的成效。一個博士班的變體則把 GenAI 嵌入單一整合的研究與教學序列，而非獨立工作坊：在 34 位同時是[[higher-ed|大學]]教師的古巴博士生中，四分之三維持了一項有記錄的課程重新設計至少三週，不過[[self-report-measures|自我陳述]]的設計無法把職能提升歸因於此（[[idea-model-doctoral-education-genai-2026|Padrón Alvarez 與 Estrada Molina，2026]]）。

一項 [[li-language-educators-genai-review-2026|語言教育者的系統性回顧]]（Li 等人，2026）發現，教育者最看重 GenAI 在備課內容工作上的價值——教案規劃、教材製作與寫作支援——但對即時課堂使用仍有遲疑，顧慮集中在 [[academic-integrity|學術誠信]]（抄襲與 [[assessment-validity|評量效度]]）、專業被取代與科技壓力。採用與否受專業身分、教學、技術、機構與誠信等因素形塑，而職能缺口則對應到理論知識、技藝與實踐智慧。

內容生成同樣超越 [[math-education|數學]]，延伸到與教師共同設計學習資源——例如教師與 AI 共同設計的 [[simulation|模擬]] 鷹架，用於 [[stem-education|無人機 STEM]] 學習，並維持教學效度與情境相關性。在兒童 STEAM [[arts-and-media-education|藝術教育]] 中，[[luo-tahir-chatgpt-steam-lesson-planning-2026|Luo 與 Tahir（2025）]] 以實驗量化 ChatGPT 協助的教案相對於教師自製教案的增益（專家評分中位數 20.5 對 17.6，p = .002，效果量大）——然而同一研究也記錄了流暢產出在課堂生成上的真實失效模式：過於理想化或對日常教學不切實用的教案、遺漏兒童安全限制（例如為 [[early-childhood-elementary-ai-education|幼童]] 建議使用雕刻刀）、西方中心的文化偏誤，以及邏輯有缺陷或不相關的影像／資源生成。其貢獻是一套提示架構（角色—指示—最終目標，加上「四點一線」品質規準），把可靠性問題從「模型能不能生成」轉為「提示與評量準則必須如何約束它才能用於教學」。以 [[equity-in-ai-education|公平]] 為導向的應用仍未被充分探索；歐洲一項全女子 GenAI 自造者空間計畫，把兩項 GenAI 工具與女性主義教學法結合，以處理運算參與中長期存在的性別不平等，並分析女孩 GenAI 生成的影像與利害關係人的反思。輔助與[[inclusive-learning|共融]]應用是逐漸成長的一支：[[khlaif-assistive-genai-visually-impaired-2026|Khlaif 等人（2026）]]——一項針對巴勒斯坦 21 位視障大學生的 [[qualitative-research|質性]] 個案研究——發現 GenAI 能依個別學習輪廓調整步調、內容與呈現方式，簡化複雜的學術文本，並跨模態轉換內容，而學習者把它視為補充教師，而非取代教師。

- **生成式 AI 作為國小批判媒體素養的 [[pedagogical-agent|教學代理]]。** Demir 與 Akar（2026）以生成式 AI 工具操作 5E 教學模式（ChatGPT 用於反思提問與問答，Grammarly 與 Canva AI 用於內容潤飾，Padlet 用於 [[peer-assessment|同儕回饋]]），把它們依階段嵌入，而不是當作孤立的附加物。對象是四年級土耳其學生，為期 18 小時的批判媒體素養方案，並對齊土耳其語與社會科課程。AI 支持組在媒體閱讀（+3.50）、寫作（+1.67）與媒體素養總分（+5.17，全部 p < .01）上都呈現大幅增益，組間效果量為 Cohen's *d* = 1.12（閱讀）、1.18（寫作）、1.31（總素養），而對照組僅小幅進步。質性分析浮現[[information-and-media-literacy|批判媒體素養]]成長的六個領域——數位自我保護與 [[privacy|資料隱私]]、有目的且負責的媒體使用、安全溝通與界線意識、[[critical-thinking|批判性評估]] 與錯假訊息意識、線上風險意識，以及媒體 [[ethics|倫理]]／數位公民。這說明生成式 AI 如何能被設計進課程，成為培養而非短路批判性評估的鷹架式教學代理。

## 生成式 AI 在特定領域的應用：閱讀障礙支持

一項 2026 年的跨學科系統性回顧（Dabaghi、D'Urso 與 Sciarrone，依 PRISMA 指引，2018–2024，n=72）發現，**生成式 AI 在閱讀障礙支持領域的運用仍不充分**。GAI 研究（全部來自 2024 年）集中於智慧 [[conversational-ai|聊天機器人]]、[[teacher-education|師資培育]] 支援與探索性研究，並正迅速超越古典 [[machine-learning|機器學習]] 而成為首選工具——然而嚴謹的實驗與真實世界的驗證仍大多缺席。該回顧的未來趨勢分析指向：GAI 驅動的個人化教材與即時調適性[[feedback|回饋]]、整合 [[sensor-and-gaze-analytics|眼動追蹤]]、EEG 與行為 [[learning-analytics|學習分析]] 的 [[multimodal|多模態]] 診斷模型、由自然語言處理驅動的 [[intelligent-tutoring|智慧家教系統]] 與對話代理，以及面向教育者的支援工具。這既說明了生成式 AI 在一個專業、高需求領域中，於內容生成與互動支持上的前景，也說明了其採用可能跑在證據基礎之前的風險。

## 對實務的意涵

**給教師**

- 把評量與工具一起設計。當 AI 在客觀題上表現強、在申論題上不可靠時，一份加重申論題的評量計畫就必須帶有明確的驗證，而不是只放一份生成的草稿。
- 在自己的課堂證據以及任何你報告的內容中，標明模型與版本。沒有日期的聲稱無法被查核，而版本往往比教學法更能解釋結果。
- 把新奇效應的期限當成真實而短暫的。合併效果是在介入當時附近測得的；請為[[longitudinal-research|縱貫研究]]記錄到的衰退預作規劃，而不是被它嚇到。

**給開發者**

- 不要以合併效果量來規劃產品路線。一項針對 14 項後設分析的稽核發現，沒有任何一項能證成其主張，因此一個建立在頭條 *g* 值上的產品主張，其實依靠的是經不起檢視的方法學。
- 先量測基準率，再談最佳化。0.68% 的發生率意味著多數品質工作發生在尾部，而尾部表現才決定一個部署是否可被接受。
- 公布每一個基準數字時，都要附上版本、日期與任務類型，因為省略這些資訊的能力主張無法重現。

## 常見誤解

- **「效果量大就表示工具能改善學習。」** 這個領域最大的估計值——一項涵蓋 69 篇研究、報告 ChatGPT 與類似工具 *g* = 0.7 的 [[meta-analysis-systematic-review|後設分析]]——合併的是 **立即的任務成功**，而不是保留、[[transfer-of-learning|遷移]]或理解。同樣的問題也適用於 53 篇研究的合併估計（*g* = 0.40 成就、0.72 高階思考、0.81 動機、0.76 寫作）：這些都是在介入附近、在類似介入的任務上測量的結果。一項針對 14 項宣稱 AI 能改善教育的後設分析所做的稽核發現，**沒有任何一項能證成其主張**。把任何頭條數字都當成「特定條件下的表現」證據，並追問測量了什麼、什麼時候測的。
- **「更新的模型會解決這個問題。」** 模型世代並不是關鍵限制。ChatGPT-5 在客觀的藥學考試題目上與人類教師相當（CCC 0.935–1.000），但在簡答題（≈0）或申論題（0.341–0.854）上則不然，而 **結構化的評分規準並未可靠地縮小落差**。封閉型任務上的能力提升，並未按比例遷移到開放式作業，而開放式作業正是多數評量實際所在之處。
- **「使用資料顯示它有效。」** 在那項 394 篇研究的圖譜中，未指明版本的 ChatGPT 出現在 94 篇研究，3/3.5 系列 66 篇——因此已發表的能力主張有很大一部分描述的是 **後續已被取代的模型世代**，而許多研究根本沒有報告版本。被報告的行為綁定於特定模型與特定日期，這使沒有日期的「生成式 AI」主張無法被否證，而不是具有普遍性。
- **「因為專家標註了每一個範例，所以它是安全的。」** 一組由多位專家標註的 4,815 則學生—AI 訊息發現，只有約 0.68% 的訊息含有編碼架構原本要偵測的有害或離題內容。那是關於基準率的發現，而不是關於安全性的發現：罕見事件本來就罕見，而系統的失效尾部，正是這種規模的語料難以刻畫的情況。
