---
connected_resources: [splatworks]
title: 多模態 AI
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/multimodal"
source_updated: "2026-12-18T11:04:00-05:00"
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
foundations: [ai-education, ai-literacy]
technology: [generative-ai, intelligent-tutoring, llm, multimodal]
assessment: [assessment, educational-measurement]
discipline: [stem education]
level: [higher ed]
confidence: high
connected_concepts: [generative-ai, llm, knowledge-graph, intelligent-tutoring, ai-literacy, prompt-engineering, feedback, assessment, educational-measurement, item-response-theory, student-modeling, socratic-method, scaffolding, ai-ed-evaluation, benchmark, higher-ed, equity-in-ai-education, privacy, stem-education, inclusive-learning, ai-technologies, virtual-and-augmented-reality, speech-and-voice-technologies, arts-and-media-education, sensor-and-gaze-analytics, ocr-handwriting-recognition]
connected_articles: [elkington-human-centred-assessment-value-2026, burriss-multimodal-composition-critical-ai-literacy-2026, student-attention-estimation-fairness-2026, omniphys-multimodal-physics-benchmark-2026, drawedumath-vlm-struggling-students-2026, multimodal-learning-genai, syal-multimodal-dialogue-stem-2026, multimodal-ai-feedback-learning, multimodal-prompting-ai-literacy, multimodal-item-parameter-estimation-2026, ai-guided-learning-audiovideo-2026, multimodal-knowledge-graph-educational-reasoning, mllm-scientific-visualization-literacy, multimodal-affective-its-presentation, kar-mathbuddy-affective-math-tutoring-2025, llm-cognitive-diagnosis-handwritten-math, nuclear-diffusion-text-to-image-learning-2026, privacy-aware-classroom-incident-recognition-2026, genai-cybersecurity-ocr-multimodal-instruction-2025, cfes-p24-multimodal-slide-auditing-2026, ai-grading-handwritten-physics-2026, lu-ai-multimodal-writing-critical-thinking-2026, cvengros-grading-handwritten-chemistry-ai-2026, geovad-bench-visual-chain-of-thought-geometry-2026, muse-vlm-artistic-image-benchmark-2026, ai-assisted-physics-lab-report-assessment-2026, kim-ai-embodied-learning-review-2026, gao-homework-in-the-wild-mllm-perception-2026, istrate-multimodal-pedagogy-teaching-learning-assessment-2026, shen-computer-vision-education-multimodal-foundation-models-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **多模態 AI** —— 跨越多種模態（文字、圖像、音訊、影片與結構化資料）處理、理解或生成內容的 [[ai-technologies|AI 系統]]，以及這些系統所引發的教育問題。在[[ai-education|教育中的 AI]] 中，多模態 AI 以三種不同角色出現：作為[[learners|學習者]]創作與互動的*學習內容*（[[multimodal-learning-genai|多模態學習]]）、作為家教系統必須解讀圖表與圖形的*能力邊界*（[[syal-multimodal-dialogue-stem-2026|多模態家教]]），以及作為用來評估理解的*評量訊號*（[[multimodal-item-parameter-estimation-2026|多模態測量]]）。

## 值得思考的問題

- 想一個你曾經很難用文字說明的圖表、力圖或示意圖。那段經驗，對於只能處理文字的[[intelligent-tutoring|AI 家教]]在協助圖像密集問題時的極限，說明了什麼？
- 一個[[physics-education|物理]]家教在文字題上約有 96% 的時候能正確作答，但遇到把意義嵌在圖中的題目時會掉到約 74%。在閱讀之前，你認為這種「多模態干擾」成因為何？你能想到一種不涉及重新訓練模型的修正方式嗎？
- 你大概用 AI 工具生成過文字，也生成過圖像。你是否發現「[[prompt-engineering|為圖片下提示]]」與為文字下提示不同？學生要把一個抽象想法轉譯成精確的視覺提示，可能需要哪些技能？
- 多模態 AI 能評閱文章、生成附有音訊旁白的回饋，甚至能從圖文試題重建考試題目的統計量。從純文字評量轉向多模態評量，對[[bias-mitigation|公平性]]與效度而言，意味著什麼（或冒著什麼風險）？
- AI 支援在那些最能建立深厚[[stem-education|STEM]]理解的圖表密集題目上反而較不可靠，這件事如何在學習者之間造成[[equity-in-ai-education|公平]]落差？誰受到的影響最大？
- 多模態系統能把文字轉成音訊、或把內容轉成視覺，以支持融合學習，但它們也使得精細的課堂感測成為可能。有助益的多模態取用與監控之間的界線在哪裡？

## 引言

AI 中的多模態，指的是跨越不同表徵形式、而非僅限文字來工作的能力。當代的[[generative-ai|生成式 AI]]與[[llm|LLM]]系統除了文字之外，也日益接受並產出圖像、音訊與影片，為教育開啟新的可能性與新的風險。多模態 AI 奠基於社會符號學理論——該理論主張意義是在多種模態之間、而不只是在文字中被製造出來的——因而改變了[[teacher-role|教學]]、學習與評量被設計與評估的方式。（[[multimodal-learning-genai|Varga-Atkins et al., 2026]]）

## 教育中多模態 AI 的三個面貌

### 1. 多模態學習與內容創作

多模態 AI 讓學習者能跨越文字、圖像、音訊與影片來產出內容並與之互動。一份關於以生成式 AI 進行多模態學習的教育者指南，把這些工具定位為「網路社會性」夥伴：它們補充——但不能取代——人類的意義製造。（[[multimodal-learning-genai|Varga-Atkins et al., 2026]]）

- **多模態脈絡中的[[ai-literacy|AI 素養]]是分層的**：對多模態平台的基本覺察、中階的共創與對產出的[[critical-thinking|批判性評估]]，以及高階的多模態活動與評量設計。（[[multimodal-learning-genai|Varga-Atkins et al., 2026]]）
- **多模態提示**本身就是一項要求很高的知識實踐。同時為圖像與文字下提示的學生會發現，「提示素養在文字提示與圖片提示之間是不同的」——把抽象意義轉譯成機器可讀的多模態提示，需要精確的視覺詞彙，也會暴露系統的限制與偏誤。（[[multimodal-prompting-ai-literacy|Sofkova Hashemi, 2026]]）
- **多模態評量**從文章轉向結合文字、圖像、音訊與影片的作品，教育者用 AI 來[[scaffolding|鷹架]]創作與[[feedback|回饋]]，而不是取代學習者自己的產出。（[[multimodal-learning-genai|Varga-Atkins et al., 2026]]）
- **模態選擇是一項教育判斷，而不是一個容器。** [[elkington-human-centred-assessment-value-2026|Elkington（2026）]]主張，在書面、口語、數位與多模態格式之間做選擇，決定了對學習者而言什麼變得可能、對評量者而言什麼變得可見，並把在模態之間做受控的選擇算作一種具生成性的限制，而不是行政細節。
- **學習者的多模態創作作為批判性思考的鷹架，帶有取捨。** [[lu-ai-multimodal-writing-critical-thinking-2026|Lu 等人（2027）]]顯示，讓高年級小學生把書面敘事轉成 AI 生成的圖像與短片，在詮釋、分析、評價與解釋上帶來持續的增益——但推論上沒有增益。由於視覺讓故事意義變得明確，學生表示較不需要從文字推斷隱含意義；恢復推論機會的是同儕[[collaborative-learning|協作]]，而不是多模態工具。因此，多模態 AI 作為意義製造夥伴的價值是向度特定的，取決於[[learning-design|教學設計]]是否刻意重新引入外化可能短路掉的推論工作與[[self-regulated-learning|自我調節]]工作。
- **學習者的多模態[[composition|寫作]]作為批判性 AI 素養。** [[burriss-multimodal-composition-critical-ai-literacy-2026|Burriss 等人（2026）]]分析 22 位十一年級學生就自選 AI [[ethics|倫理]]議題製作的 90 秒至 3 分鐘影片公益廣告——透過學校管控的筆記型電腦與電子「通行證」進行的監控、[[privacy|知情同意]]，以及懲罰性的演算法指控——並把這些作品視為透過跨越動態影像、聲音、文字與學生自身身體的創作所實踐的[[critical-ai-literacy|批判性 AI 素養]]。在全部七部影片中，傷害都被描繪為源自人機交纏，而不是工具本身（在七部中有三部，一個被擬人化的「AI 跟蹤者」由真人演員飾演），而 18 份單元結束後的回覆中有 15 份表示，創作改變了他們對 AI 倫理的理解。作者主張，多模態產出既*展示*也*傳達*批判能力——有生產力的作品、[[reflection|反思]]與公民論述，可以作為[[assessment|評量]]證據，而純文字的素養量表在結構上會漏掉這些證據。

### 2. 多模態家教與能力邊界

當以 LLM 為基礎的家教必須解決把意義嵌在圖表、力圖、示意圖或表格中的題目時，其準確率會急遽下降——這就是**多模態干擾效應**。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）

- 在 OpenStax 物理題上，純文字準確率約 96%，在圖像密集題目上掉到**約 74%**，且在各模型家族之間一致。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）
- **視覺處理錯誤**——未能從圖表或圖形中擷取資訊——主導了錯誤分類，也是最可修正的失敗模式。
- 一項簡單的結構化對話介入（讓模型描述它所看到的內容，只修正*可觀察到的*誤讀而不洩漏物理，然後重新提示）在零重新訓練的情況下，把準確率回復到**約 95%**。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）
- 這是**公平性顧慮**：處理圖像密集題目的學生——正是那些在 STEM 中建立深厚概念理解的題目——目前得到的 AI 支援，比處理純文字練習的學生更不可靠。
- **建構視覺輔助比閱讀視覺輔助更難。** 在 GeoVAD-Bench 上，提供專家輔助圖使準確率上升（+3.3 至 +7.0 點），但讓模型自行建構輔助線，則把差距擴大到 10.0 至 13.5 點——兩個模型的分數甚至比完全不做視覺推理時更差（[[geovad-bench-visual-chain-of-thought-geometry-2026|Dong et al., 2026]]）。
- **邊界是一個剖面，而不是一個等級——而藝術圖像落在模型處理得好的範圍之外。** [[muse-vlm-artistic-image-benchmark-2026|MUSE（Zhu et al., 2026）]]以 1,174 件委託創作的作品，在 12 項任務上評估 30 個開源與專有 VLM，而能力在各向度之間的分布，比任何總分所顯示的都更寬：場景分類幾近成熟（30 個模型中有 23 個高於 75.0，中位數 81.0）。同時，[[affective-computing|情緒偵測]]最高只到 39.5，而要求模型*闡述*其證據的開放式任務，在語意相似度上分別為 50.90（視覺線索辨識）與 49.18（情緒成因推論）。組合式與依視角而定的推理失敗得最嚴重——在標準答案未指明明確的水平或垂直關係時，仍有 90.0% 與 73.3% 的模型逕自斷定一種關係，只有 43.3% 正確地在深度上放置女孩的位置，而沒有任何模型能解出單一題目的全部三個向度。失敗也會連鎖：一個定位錯誤的角色，接著會被一套以鄰近視覺語意（蝴蝶、鳥）建構的流暢理由給合理化——這在教學輔導中是最危險的結果，因為那樣的解釋讀起來儼然專業。對於以圖像為基礎的[[language-learning|語言學習]]，這主張應針對課程實際使用的圖像做向度層級的驗證，而不是進口一個通用的多模態分數，並把下述的基礎檢核點——先描述看到什麼、在哪裡，再據以推理——延伸到[[situated-learning|情境化]]的藝術內容（[[muse-vlm-artistic-image-benchmark-2026|Zhu et al., 2026]]）。
- **在符合課綱、依賴圖形的數學題上，天花板很低——而拒答是校準後的退路。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau 與 Heffernan（2025）]]以 376 道圖形承載任務關鍵限制、非看圖不可的[[math-education|國中]]試題，評估六個多模態模型。有圖像時，推理模型 o4-mini 解出 57.7% 的題目、o3 解出 52.4%，而非推理家族為 34.0%–42.6%；當圖被抽掉時，模型在 95.4%–98.9% 的執行中選擇拒答而不是猜測——這種棄答模式，家教可以當成脈絡缺漏的訊號，而不是學習者的錯誤。

實務上的設計意涵，是在多模態家教中設置**視覺基礎檢核點**：一個刻意的步驟，讓系統在嘗試解題之前先描述它所看到的內容，給學生或人類監督者一個修正知覺錯誤的機會。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）

- **照片是比渲染圖更嚴苛的檢驗。** 在 100 道由學生拍攝、並附上乾淨數位副本的作業題中，15 個前沿模型的準確率下降了 21.0 至 60.0 個百分點（平均 33.9），而經稽核的配對失敗中有 87.8% 是知覺性的——誤讀字形、顛倒的空間關係，或把鉛筆痕跡當成印刷內容（[[gao-homework-in-the-wild-mllm-perception-2026|Gao 等人（2026）]]）。

[[ai-assisted-physics-lab-report-assessment-2026|Abreu 等人（2026）]]補上一項更前端的限制：一個方程式、圖形或單位可能出現在報告裡，卻從未從處理過的文件中被取回，因此與教師判讀不一致，可能是一項擷取失敗，而非推理失敗——這使得繳交格式成為評量設計的一部分。

### 3. 多模態評量與測量

多模態 AI 同時擴展了評量的*內容*與用來評分的*訊號*。

- **多模態回饋系統**整合結構化文字、投影片參照與串流音訊旁白。在一項研究中，[[ai-feedback-quality|AI 多模態回饋]]在學習成效上與教育者回饋相當，卻在學生知覺上*顯著優於*教育者回饋。（[[multimodal-ai-feedback-learning|Zhao et al., 2026]]）
- **多模態試題反應估計**使用微調過的多模態 LLM，直接從圖文試題上預測的選項機率重建試題特徵曲線（IRT／3PL），把多模態 AI 連接到[[educational-measurement|教育測量]]與[[item-response-theory|項目反應理論]]。（[[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]）
- **教育視覺—語言模型評估**與[[mllm-scientific-visualization-literacy|多模態 LLM 素養]]，把該領域的評估工具組延伸到多模態推理與[[visualization|視覺化]]。（[[drawedumath-vlm-struggling-students-2026|Lucy et al., 2026]]）（[[mllm-scientific-visualization-literacy|Phuoc et al., 2026]]）
- **手寫[[chemistry-education|化學]]作答的多模態評分，暴露了依格式而定的能力邊界：** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros 與 Kortemeyer]]以多模態推理 LLM，把 296 位學生的手寫普通化學期末考逐頁對照[[rubrics|評分規準]]圖像評分，在文字作答與化學反應式上評得可靠（正規化 F1 最高），但繪圖與作圖的表現*比隨機更差*——背景格線在視覺上干擾 AI 的視覺，而科學圖示與化學結構仍難以解讀——這強化了多模態 AI 的視覺對於表徵密集的作業並不穩健，最好以[[human-in-the-loop-ai|真人延後處理]]圖形題來部署（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros et al., 2026]]）。
- **構念辨識與比較判斷是可分離的技能。** [[cfes-p24-multimodal-slide-auditing-2026|Ma 等人（2026）]]把六項多媒體學習原則表達為可逆的投影片編輯，再加上視覺等價的假操作對照，發現兩個模型都還原了每一項操作、原則與修正（8/8），而嚴重度校準則完全失敗（0/8）——複合分數會掩蓋是哪一層失敗。
- **公平性的增益可能被「驗證到存在」。** 一個多模態注意力估計器只以小幅差距勝過純視覺基線，而其針對性別的 MAE 差距正則化器把驗證差距從 0.02 降到 0.005，卻在保留受試者上增加了差距與最差群體誤差——因此在部署之前，需要具群體意識、重複進行的受試者層級驗證（[[student-attention-estimation-fairness-2026|Fragkiadakis 等人（2026）]]）。
- **多模態評分可以在逐題計分落後的情況下，仍重現一項篩選結果。** 在評閱 10,364 頁手寫的奧林匹亞與[[higher-ed|大學]]試卷時，一個 LLM 與評審總分的相關達 r = 0.93–0.96，並把同樣五位學生放進奧林匹亞代表隊，然而逐題一致率只達到 70%：它是第二讀者的證據，而不是計分權威（[[ai-grading-handwritten-physics-2026|Pathak 等人（2026）]]）。
- **圖形生成是能力前沿，而不是已解決的問題。** 在一個會為多模態輸出評分的 15,246 題物理基準上，合成或編輯結構化物理圖形被證明比作答更難，而領先模型仍低於 70% 的嚴格精熟——這是視覺*產製*落後於視覺*理解*的證據（[[omniphys-multimodal-physics-benchmark-2026|Chen et al., 2026]]）。

多模態還有第二種意義：融合來自學習者身體、而非來自內容的訊號，其中眼動追蹤、EEG、皮膚電活動、心率變異與攝影機姿態，餵養對注意力、投入與[[cognitive-load-theory|認知負荷]]的估計。這條感測支線位於[[sensor-and-gaze-analytics|感測與凝視分析]]，而它的效度與同意問題，並不是多模態內容所帶來的那一些。

## 語言學習與無障礙學習中的多模態 AI

多模態系統也擴展取用機會與[[personalized-learning|個人化]]。AI 引導的音訊—[[video-education|影片學習]]工具會調整播放速度、產出多模態影片摘要，並支持發音練習。（[[ai-guided-learning-audiovideo-2026|Kawamura, 2026]]）多模態知識圖譜為教育任務跨越圖像與文字進行推理，（[[multimodal-knowledge-graph-educational-reasoning|Al Farib et al., 2026]]）而多模態表徵透過把資訊在不同模態之間轉譯（例如文字轉音訊或視覺），改善了[[inclusive-learning|融合學習]]。領域應用包括手寫數學的評分與診斷、（[[llm-cognitive-diagnosis-handwritten-math|Kim et al., 2025]]）使用多模態訊號的[[affective-tutoring|情意家教]]、（[[multimodal-affective-its-presentation|Suen 等人（2026）]]）（[[kar-mathbuddy-affective-math-tutoring-2025|Kar 等人（2025）]]）專門領域的文字轉圖像學習、（[[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]）以及顧及隱私的多模態課堂感測（[[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]]）。Bird（2026）展示了一種文字內部的多模態形式：把微調過的 ELECTRA transformer 與計算語言學的特徵分析融合，以英國 Key Stage 分類英語文學作品，融合後的模型（F1 0.996）遠超過每一個單模態基線——這是結合表徵形式、即使在文字內部，也能勝過單一模型取徑的證據。

## 挑戰與設計意涵

1. **縮小多模態落差。** 多模態家教系統應納入視覺基礎與結構化對話鷹架，而不是假設視覺能力穩健。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）
2. **把多模態提示當成一項可教的技能。** AI 素養課程必須處理依模態而異的提示、跨模態的連貫性，以及對多模態產出的批判性評估。（[[multimodal-prompting-ai-literacy|Sofkova Hashemi, 2026]]）
3. **保住人類的意義製造。** 多模態 AI 應擴增、而非取代學習者自己跨模態的意義建構與評價。（[[multimodal-learning-genai|Varga-Atkins et al., 2026]]）
4. **把評估延伸到多模態效度。** [[assessment-validity|評量效度]]、偏誤與信度，都必須在 AI 評分或生成多模態作品時受到檢視。（[[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]）（[[ai-ed-evaluation|AI 教育評估]]）
5. **留意公平與隱私。** 圖像密集題目上不可靠的支援，以及多模態感測的資料需求，都帶有公平與隱私意涵。（[[syal-multimodal-dialogue-stem-2026|Syal et al., 2026]]）（[[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]]）
6. **讓管線配合內容。** 一個網路安全實驗室助理的多模態 LLM 在密集視覺投影片上處理得較好，而 [[ocr-handwriting-recognition|OCR]] 加語言模型的組合在文字為主的投影片上，以顯著更低的運算成本提供相當的教學價值。（[[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel 等人（2025）]]）
7. **蒐集多條串流不等於整合它們。** 一篇涵蓋 23 項 AI 用於[[embodied-learning|具身學習]]研究的回顧，把多模態工作分成三個層級——平行蒐集的串流、對齊到共同時間軸的串流、在單一模型內融合以估計學習者狀態的串流——並把多數研究歸在第一個層級：把影像與文字配對、或把動作與文字配對，卻從未將它們結合。一項研究事後對齊了臉部情意、凝視與臉部偵測；最接近融合的做法，以馬可夫過程從腕帶與骨骼訊號建模聯合狀態，而且是在課程結束之後執行，而不是用來影響學習者所收到的回饋。沒有任何受回顧的系統在使用過程中融合其輸入（[[kim-ai-embodied-learning-review-2026|Kim and Han (2026)]]）。

## 實務意涵

講師可以在圖形密集的家教中要求視覺基礎的檢查點：系統先描述它看到什麼、在哪裡，再解題，並由學生更正任何誤讀。評量設計者可以把圖形題目送交人工審閱，因為對圖形與圖表的多模態評分低於隨機，而文字答案評分可靠，並把最終成績留給講師。課程設計者可以標出 AI 支持最弱的地方，因為在建構學科深度概念理解的圖像密集問題上準確率會下降。教師教育者可以教導模式特定的提示，包括跨模式的一致性，以及對生成的視覺與音訊產出進行批判性評估。研究者可以在課程實際使用的圖像上，按向度驗證多模態工具，而不是為整個模型匯入彙總的基準分數。行政人員可以在採用課堂感測前要求同意與隱私審查，因為其效度與同意問題不同於多模態內容所帶來的問題。

## 常見誤解

**「模型答對了，所以它一定正確讀了題目。」** 把同一個問題以乾淨的數位副本和學生手機照片呈現。要求模型在解任一版本前，先展示哪些符號屬於一組。[[gao-homework-in-the-wild-mllm-perception-2026|Gao 與同事]]發現模型常誤讀照片中的空間關係。

**「多模態模型就能處理多模態問題。」** 當意義由圖形而非文字承載時，準確率會急遽下降。一個[[physics-education|物理]]家教在文字題上約有 **96%** 的時候能正確作答，但遇到把意義嵌在圖中的題目時會掉到約 **74%**——這就是**多模態干擾效應**。二十二個百分點的能力，正好在學科內容所在之處消失。

**「在提示裡加一張圖就能解決圖形問題。」** 輸入模態不是瓶頸，干擾才是。一個收到了圖、卻仍從周邊文字推理的模型，是被交給了資訊卻沒有使用它——這就是為什麼除非有人比較兩種題型，否則這項失敗是看不見的。

**「多模態能力是一把單一的梯子，所以整體最強的模型在圖像密集任務上也最強。」** 能力是任務特定的，一個在一般[[benchmark|基準測試]]上領先的模型，可能在力圖上落後。對圖像密集的學科而言，相關的測試是那個把意義嵌在圖形裡的測試。

**「純文字家教的限制只是小麻煩，而不是[[curriculum-design|課程]]問題。」** 在圖形*就是*問題本身的學科——物理、化學、幾何、工程、醫學——純文字家教的能力邊界，落在被評量的內容之中，而不是它的邊緣。
