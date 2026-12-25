---
title: 視覺化
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/visualization"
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
connected_resources: [splatworks]
type: concept
technology: [ai-technologies, learning-analytics, multimodal, visualization]
confidence: medium
connected_concepts: [learning-analytics, multimodal, generative-ai, ai-technologies, ai-literacy, storytelling-in-education, learning-design, assessment-validity, virtual-and-augmented-reality]
connected_articles: [interactive-learning-dashboards-engagement, mllm-scientific-visualization-literacy, nuclear-diffusion-text-to-image-learning-2026, data-comics-for-education-evaluating-effectiveness-benefits-ethics, cfes-p24-multimodal-slide-auditing-2026, mejia-domenzain-ml-findings-teachers-blended-2026, genai-visualization-education-framework-2026, maitra-next-gen-literature-reviews-ai-guide-2026, beerwinkle-prism-tutor-science-reading-2026, mohseni-scenario-developing-multiple-learning-analytics-2026, milesi-comic-panels-clinical-practice-data-2026, borgards-visualization-literacy-teacher-dashboards-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **視覺化** —— 運用資料視覺化、資訊圖表、儀表板、圖表、示意圖與其他圖形表徵，讓資訊在學習與分析中變得可理解。在教育各領域，視覺化日益既由 AI 生成（文字轉圖像、[[multimodal|多模態]]投影片與圖表分析），也作為[[learners|學習者]]、教師與分析系統對共享資料進行推理的介面。

## 值得思考的問題

- 一份圖表或儀表板能讓資料變得清楚——但單純*看見*視覺化，就等於理解了嗎？[[research-methods-aied|研究]]顯示，你如何與視覺化互動，比圖表本身更重要。回想一個你看過、卻沒有真正從中學到東西的儀表板或圖形。單單「顯示」少了什麼？
- 傳統的學習儀表板遵循「顯示資料，期待洞察」的模式。此處的發現是：在*看到*指標之前先回答關於自身資料之問題的學習者，比被動觀看圖表者更能反思、校準得更準確。為什麼被迫先預測，會改變你從看到實際資料中得到的東西？
- AI 如今能為專門內容生成準確的視覺化：在對核子概念進行[[llm-training-and-fine-tuning|微調]]之後，一個文字轉圖像模型在該領域的表現從 12% 提升到 78%。但沒有哪個模型是全面稱職的。你會在什麼地方信任 AI 生成的視覺內容，又會在什麼地方堅持拿它與人類專家核對？
- 一項研究的參與者認為 AI 生成的資料漫畫更具吸引力、也更好理解，但許多人同時指出錯假訊息風險與資訊超載。你如何權衡一份引人入勝的 AI 視覺內容的吸引力，與它可能誤導人的風險——而在信任或使用它之前，你會驗證什麼？
- 模型的*信心*不是它的*可靠性*：系統可以在基本構念上正確，卻在嚴重度判斷上分歧極大。如果你依賴一項 AI 工具來評量投影片、文章或資料，你要如何發現它的信心在哪裡藏了一個嚴重錯誤？
- 一項研究發現，儘管有精心設計的視覺鷹架，學生的目光大部分仍停留在程式碼上——視覺輔助就是無法吸引每個人的注意。這對「假設一張漂亮的示意圖或儀表板會自動幫助所有學習者投入」有什麼啟示？除了視覺元素之外，還有什麼形塑了人們實際使用工具的方式？

## 引言

視覺化是運用圖形表徵——儀表板、圖表、示意圖、資訊圖表與多模態顯示——讓學習與學習資料變得可理解。它在教育中最成熟的角色是[[learning-analytics|學習分析]]儀表板，而其中主導的*顯示資料、期待洞察*模式已被互動式設計取代：證據顯示，學習者如何與一份表徵互動，比他們是否看見它更重要，而自我引導的提示與[[pedagogical-agent|教學代理]]比被動的指標更能改善校準。同一個問題——顯示究竟激發思考，還是替代思考？——把視覺化連結到[[desirable-difficulties|有生產力的困難]]與[[metacognition|後設認知]]。

## 視覺化作為學習介面

視覺化在教育中最成熟的角色是學習分析儀表板。在標準形式中，學習分析儀表板（LADs）把行為指標放進圖表讓學習者被動觀看，運作於「顯示資料 → 期待洞察」的模式。關於[[interactive-learning-dashboards-engagement|Graf 等人，2026]]的研究挑戰這個範式。當儀表板加上一個[[llm|LLM]]驅動的[[pedagogical-agent|教學代理]]與互動式的學習判斷[[self-assessment|自評]]，「引出」條件——學習者在看到指標前先回答關於自身資料的問題——所產生的[[reflection|反思]]更多，精熟度校準也比被動儀表板或「告知式」代理更準確。教訓是：學習者如何與視覺化互動，比單純看見它們更重要。這連結到[[learning-analytics|學習分析]]與[[self-regulated-learning|自我調節學習]]，其中視覺回饋支持[[metacognition|後設認知]]判斷的校準，而不只是資訊顯示。

面向[[teacher-role|教師]]的儀表板，另有一組設計教訓。[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain 等人（2026）]]發現，教師系統性地偏好更簡單、更傳統的視覺化（長條圖、圓餅圖、圖例），即使更複雜的設計（例如熱圖）能帶來更細緻的洞察——視覺偏好並不總是與資訊量一致，這也呼應了關於圓餅圖比較可讀性的爭論。視覺化素養（VL）並未驅動設計偏好，但 VL 較高的教師產出更深、更細緻的詮釋（例如較多人辨識出時間序列資料中的趨勢），確認 VL 是衡量教師如何閱讀分析設計時的一項[[research-methods-aied|混淆因素]]。在群組比較上，教師強烈偏好疊加而非並置，並偏好顯示完整資訊的圖（例如納入「未觀看的學生」組）而非明確的差異編碼，儘管年輕教師對差異圖的評價較高。這些發現主張，儀表板設計必須在教師陳述的偏好，與更複雜編碼所能提供的詮釋深度之間取得平衡。

一個課堂設計案例把同樣的互動問題帶到靜態科學圖解上。在 PRISM 這個中學智慧個別指導系統中，[[beerwinkle-prism-tutor-science-reading-2026|Beerwinkle 等人（2026）]]圍繞五項原則建構圖解選擇與審閱：展示主要觀點、移除誘人細節、適配 6–8 年級的理解水準、使圖解與文字結構對齊，並保留支持解碼提示的慣例。經過四輪審閱，教師要求在元素圖解上顯示化學符號，並對術語提出疑問；內部審閱把一台桌上型電腦改成筆記型電腦，並替換了一種誤導性的骨骼顏色。該案例把視覺化理解當作透過明確解碼提示與教師審閱的設計來教導的東西，而不只是供觀看的展示。

儀表板也作為銜接人類與 AI 推理的共享表徵。CLARA 系統使用 LLM 生成的產物——概念圖與七向度的協作[[assessment|評量]]——作為儀表板使用者與[[agentic-ai|AI 代理]]之間的共同基礎，並把它們索引到各自的向量集合，使雙方對同一份可見、可查詢的素材進行推理。同樣地，專家認知儀表板把分析重新界定為「認知智慧」，將原始的學習者行為轉化為可詮釋的認知結構，涵蓋個人、班級與 AI 分身專家三個層次。這些系統把視覺化定位為[[ai-technologies|AI 技術]]原生教育中的嵌入式推理基礎設施，而不是一項輸出。

## AI 生成與多模態視覺內容

第二條主要軸線，關乎 AI 直接產製視覺化。[[nuclear-diffusion-text-to-image-learning-2026|Radaideh 等人，2026]]顯示，經領域調適的文字轉圖像模型能為專門的 STEM 概念生成準確的插圖：以核子領域影像微調 Stable Diffusion，把領域準確率從 12% 提升到 78%，使教師能隨需產出正確的反應爐元件與安全系統視覺化。這項生成能力很強大，但並不均勻。[[mllm-scientific-visualization-literacy|Phuoc 等人，2026]]以 485 位人類參與者為基準，[[benchmark|基準測試]]六個多模態大型語言模型的科學視覺化素養，發現並無一致的能力：閉源的 Gemini 在數個子集上超越人類平均值，而所有[[open-source|開源]]模型都低於它，弱點特別在細緻的[[quantitative-research|量化]]估計，以及以紋理或整合為基礎的視覺化。因此 AI 應支持——而非替代——人類的視覺化素養，這項發現對[[ai-literacy|AI 素養]]與[[formative-assessment|形成性評量]]有直接意涵。

提示轉圖表的生成，所提出的問題不同於「AI 能否產出稱職的視覺化」：學習者是否仍進行那項使成品具教育性的分析與編碼工作。一套 2026 年的框架稱此為「過程—產出落差」，並提出透明、邀請與淡出，作為[[scaffolding|鷹架]]與替代之間的能動性界線（[[genai-visualization-education-framework-2026|Purohit 等人，2026]]）。

頻率不等於重要性，而這個落差本身就是教學對象。從作者自己的鈣鈦礦手稿生成的詞雲，浮現了「PSC」、「穩定性」與「PCE」，卻低估了「太空應用」、「製造」與「元件建模」，還納入了「can」、「one」這類非技術詞（[[maitra-next-gen-literature-reviews-ai-guide-2026|Maitra 與 Gong，2026]]）。同一份草稿生成的心智圖則把該領域組織得足以有用，因此作者要求學生說明每一張圖漏掉了什麼，而不是把它讀成一份摘要。

倫理與可靠性，為對 AI 生成視覺內容的熱情降溫。[[data-comics-for-education-evaluating-effectiveness-benefits-ethics|Shan 等人（2026）]]發現，[[generative-ai|生成式 AI]]輔助的資料漫畫在[[student-engagement|學生投入]]與理解上都優於傳統視覺化，且不受先前視覺化素養影響；然而參與者也提出對錯假訊息風險與[[academic-integrity|作者身分]]歸屬的顧慮，三分之二的人指出缺點，例如過於擁擠的版面造成資訊超載。反事實的 CFES-P24 基準把這份檢視延伸到[[cfes-p24-multimodal-slide-auditing-2026|投影片稽核]]，顯示多模態 LLM 能可靠辨識[[learning-design|學習設計]]構念（操作、原則、證據定位），卻在比較判斷與嚴重度校準上分歧極大——這是「複合分數會掩蓋哪一項能力失敗，而信心不等於可靠性」的證據。這些研究合起來主張，對 AI 生成的視覺內容應採分層的[[ai-ed-evaluation|AI 評鑑]]，而非整體評分。

## 實務中的投影片、漫畫與多視圖工具

實務系統把這些原則規模化地應用。AISSA 結合 LLM 的[[rubrics|評分規準]]評分與學習分析儀表板，對學生的簡報投影片提供自動化、迭代的[[feedback|回饋]]，每份以 1–3 分鐘處理 90 份簡報，每次評估計費僅數美分，且感知[[usability-research|可用性]]很高——不過學生會選擇性地採用回饋，有時忽略與其視覺設計相衝突的建議。在[[cs-education|程式設計教育]]中，Flowcode 把程式結構流程圖與導向學習的聊天功能配對，幫助新手創意程式設計者理解並延伸既有的範例，其中視覺化與[[desirable-difficulties|有生產力的摩擦]]把 AI 使用導向學習，而非繞過學習。然而視覺[[scaffolding|鷹架]]並非普遍有效：[[code-anchor-multi-view-visualization|Sibia 等人（2026）]]發現，儘管有視覺鷹架，學生的凝視時間仍有約 47% 落在程式碼上，其驅動因素包括[[agency|能動性]]、表徵契合度，以及隱喻式視圖被感知的正當性。這些[[student-experience|學習者經驗]]的發現提醒，視覺化設計必須關注[[affective-computing|情感]]與社會因素，而不只是認知可供性。

## 對實務的意涵

在本文討論的各項研究中，視覺化呈現為一種雙用途媒介：AI 日益生成並詮釋視覺化，而儀表板與互動式視覺內容則作為人機意義建構的共享表面。生成式的文字轉圖像與多模態分析，把視覺化的觸角延伸到專門的 [[stem-education|STEM]] 內容與[[ai-feedback-quality|自動化回饋]]，但不均勻的模型能力、嚴重度校準的失敗，以及對錯假訊息與作者身分的[[ethics|倫理]]顧慮，都要求謹慎、分層的驗證。對設計者與教育者而言，最強的結論是：互動性與投入——引出學習者對視覺資料的推理、讓使用者控制認知努力，並把 AI 產製的視覺內容當作共享基礎設施而非終點——比圖表本身的傳真度更重要。

## 常見誤解

- **「AI 無法準確呈現專門內容。」** 它可以，只要方法對：以核子概念微調文字轉圖像模型，**把領域準確率從 12% 提升到 78%**。落差在於領域扎根，不在於生成能力，而它是可以處理的。
- **「更好的視覺化會帶來更好的結果。」** 教師**系統性地偏好更簡單、更傳統的視覺化**（長條圖、圓餅圖、圖例），**即使熱圖這類複雜設計能帶來更細緻的洞察**。資訊量更高的成品並不是被採用的那一個，因此採用與設計品質是兩個不同的問題。
- **「學生會看向鷹架所在之處。」** 一項研究發現，學生**儘管有精心設計的視覺鷹架，目光大部分仍停留在程式碼上**——輔助就是沒有吸引到注意。存在卻無人理會的視覺支持，什麼都不會改變。
- **「投入與理解會同步變動。」** 參與者認為 AI 生成的資料漫畫**更具吸引力、也更好理解，但許多人同時指出錯假訊息風險與資訊超載**。這兩種反應出自同一份成品，因此正面的回應並不等於經過驗證的閱讀。
