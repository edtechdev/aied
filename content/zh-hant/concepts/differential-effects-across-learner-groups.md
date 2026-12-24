---
title: 跨學習者群體的差異效果
created: "2026-12-09T04:44:03-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/differential-effects-across-learner-groups"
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
ethics: [equity-in-ai-education, inclusive-learning, digital-divide, accessibility, neurodiversity, multilingual-learning, bias-mitigation, culturally-relevant-pedagogy]
technology: [personalized-learning]
methods: [meta-analysis-systematic-review, mixed-methods-research]
assessment: [assessment-validity]
research_method: [quasi-experiment, survey]
audience: [instructors, instructional designers, administrators, researchers, learners]
page_kind: [evaluation, synthesis]
confidence: medium
connected_faqs: [equity-ethics-pedagogical-safety-research, research-gaps-aied, ai-bias-fairness-education, ai-inclusive-equitable-teaching]
connected_concepts: [equity-in-ai-education, inclusive-learning, digital-divide, neurodiversity, accessibility, special-education, multilingual-learning, language-learning, bias-mitigation, culturally-relevant-pedagogy, universal-design-for-learning, assistive-technology, global-south, personalized-learning, learners, learner-identity, interpreting-and-applying-aied-research]
connected_articles: [ada-female-coded-chatbot-gender-stereotypes-2026, adhd-video-segmentation-computing-education, ai-divide-ses-personality-primary-education-2026, ai-tutoring-micro-rct-gcse-science-2026, all-girls-genai-makerspace-gender-equity-2026, arc-hubs-k12-ai-robotics-rural-2026, assistive-tech-neurodivergent-higher-ed-review-2026, bjet-genai-engagement-minority-ethnic-students-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, demographic-signals-llm-student-assessment-2026, edufair-bench-pedagogical-fairness-llm-tutors-2026, fairness-theatre-early-warning-systems-2026, genai-minoritized-knowledges-disability, gender-bias-transfer-llm-writing, hadra-ai-detector-accuracy-efl-2026, international-students-conversational-ai-adaptation, liu-course-integrated-ai-tutoring-rct-2026, marked-pedagogies-linguistic-bias-writing-feedback, nagy-ai-use-domestic-international-students-2026, neurodivergent-computing-students, petricini-ai-literacy-communication-equity-2026, porcaro-ai-grader-reliability-2026, porcaro-ai-grading-benchmark-2026, robot-assisted-language-learning-meta-analysis-2026, structural-silence-underrepresented-language-ai-2026, student-ai-inquiry-types-cs2-2026, student-attention-estimation-fairness-2026, wang-genai-metacognitive-prompting-preconceptions-2026, zhang-ai-students-disabilities-meta-analysis-2024, li-visual-ai-equity-tension-2026, sultana-ai-attitudes-competence-academic-tracks-2027, lu-genai-acceptance-disciplinary-contexts-2026, ederoclite-digital-bias-sexuality-education-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **跨學習者群體的差異效果** —— [[ai-education|教育中的 AI]]研究對於 AI 的*使用*與其*效果*如何在不同類型的[[learners|學習者]]之間有所不同，究竟發現了什麼：[[special-education|身心障礙學生]]與[[neurodiversity|神經多樣性學生]]、第二語言與[[multilingual-learning|多語學習者]]、女孩與男孩、少數化學生、來自低收入背景的學生、鄉村學生、第一代學生、國際學生，以及[[adult-learning|成人學習者]]。值得帶走的重點是，這幅圖像同時在兩個方向上都不均勻。有些支線已有真實證據（障礙、語言），另一些則近乎空白（第一代、國際、難民）。即使是強健的支線，也鮮少確立某個*群體*有所不同：它們確立的是某項工具協助或傷害了該群體的一個樣本，而這是不同的主張。貫穿這些支線，存在什麼、顯示什麼，以及「群體平均不是對個別學習者的預測」的方法學理由，差異極為鮮明。

## 值得思考的問題

- 你的工具對班上大多數學生有效，而有一個五人的次群體卻很吃力。這樣的次群體差異，在這種研究裡究竟能不能被偵測出來——而你會想根據那樣的證據，為全班修改工具嗎？
- 關於身心障礙學生的研究報告的效果，隨障礙類別而異。如果兩個類別在同一項[[meta-analysis-systematic-review|系統性回顧]]中落在非常不同的效果量上，這對「把『障礙』當成一個群體」的設計決定意味著什麼？
- 數項研究發現 AI 工具的效果*不*因性別而異，另有研究顯示，當人物設定或提示帶有性別刻板印象時，[[ai-feedback-quality|AI 回饋]]與 AI 輔助寫作*確實*會複製性別刻板印象。這兩者怎能同時成立？
- 多數[[bias-mitigation|公平]]研究測試的是[[simulating-students|模擬的學生人物]]，而不是真實學習者，因為在大多數部署中，模型在推論時拿不到真實的人口屬性。反事實人物稽核能確立什麼，又不能確立什麼？
- 在你的工具驗證背後那些研究裡，實際被代表的是哪些學習者群體？對於完全缺席的群體，你會怎麼做？
- 一項讓所有人成績都提升、卻同時縮小落差的介入（幫助落後最多的學生），其公平故事與只提升平均的介入不同。當你評估計畫時，你測的是落差還是平均？

## 引言

「AI 對*這種*學生有效嗎？」裡藏著兩個問題。第一個關於效果：工具是否對不同群體產生不同結果。第二個關於使用：不同群體是否以不同方式採用、取用或互動同一項工具，而這即使完全沒有差異化效果，也能塑造結果。兩個問題都是逐群體回答的，而文獻在若干處明確地停在中途。

本頁刻意不與鄰近頁面重複。[[equity-in-ai-education|AI 教育中的公平]]承載規範與結構框架——取用、表徵與結果公平，以及 AI 教育*應該*做什麼的論證。[[inclusive-learning|融合學習]]承載設計框架，包括[[universal-design-for-learning|通用學習設計]]。[[digital-divide|數位落差]]涵蓋取用與技能層。[[neurodiversity|神經多樣性]]、[[special-education|特殊教育]]、[[accessibility|無障礙]]與[[multilingual-learning|多語學習]]則深入單一群體。剩下的，是跨群體的證據地圖與評鑑問題：這些效果如何被估計、究竟有哪些群體被研究，以及一項群體層級的發現授權你做什麼。

## 群體差異如何被報告，以及為何多數報告辦不到

**單一群體的研究不是差異化效果的研究。** 這個領域的多數文獻只測量一個群體，而沒有對照組。[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等人（2024）]]彙整 29 項探討 AI 對身心障礙學生效果的（準）實驗研究，發現中度正向效果（Hedges' g = 0.588，95% CI [0.349, 0.826]）——但沒有神經典型對照組。這告訴你某項介入有幫助，而不是它對這個群體的幫助有所不同。

**次群體分析通常太小，回答不了這個問題。** [[ai-tutoring-micro-rct-gcse-science-2026|GCSE 科學微型隨機對照試驗]]異常明確：其「處理×身分」交互作用為 0.57 分（95% CI −2.25 至 3.39），分層估計則為某一組 g = 0.28（95% CI −0.04 至 0.59），另一組 g = 0.35（95% CI 0.18 至 0.52）。涵蓋零的次群體區間，是留給在地試辦的問題，而不是班級層級規則的依據。

**平均可以上升，而分布同時分裂。** [[li-visual-ai-equity-tension-2026|Li 等人（2026）]]發現，結構化的視覺 AI 家教在[[usability-research|使用性]]與感知有效性上獲得比文字聊天機器人更高的評價，然而同一批資料顯示，過去聊天機器人使用經驗不佳的學習者，以及用平板或手機而非筆電工作的學習者，評價較低。

學習者群體落差的大小，取決於測量的是哪一個投入面向。從 412 名學生抽取出的三個潛在人格剖面，在認知、行為與情感[[student-engagement|投入]]上的排序完全一致，但極端之間的距離在行為面最寬（標準化平均 −1.32 至 0.39，整體 χ² = 211.70），在認知面最窄（−0.91 至 0.29，χ² = 75.99）。因此，次群體對比看起來是大或中等，取決於所選的測量工具，這使得落差大小無法在投入操作化方式不同的研究之間比較，也使「面向」成為主張的一部分，而非分析的細節（[[xia-personality-profiles-ai-engagement-2026|Xia 等人，2026]]）。

**人口屬性通常是模擬出來的。** 真實學習者的人口資料很少附在模型輸入上，因此稽核改為提供人物設定。[[demographic-signals-llm-student-assessment-2026|Rooein、Benedetto 與 Hovy（2026）]]讓六個指令微調模型在三項教育任務上，分別處於模型預設、明確人物設定與隱含歷史三種條件——共 192,480 次推論呼叫——發現明確人物與*隱含*對話歷史都會移動模型行為。他們的區分值得保留：覺察學習者差異可以是可欲的（依學習者的第一語言調整回饋），但當同樣的敏感度改變了對完全相同作業的判斷時，它就是傷害。

**真實學習者的稽核確實存在，且能支持交織性主張。** [[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar 等人（2026）]]分析 8,549 名學生兩年的 MATHia 紀錄，發現模擬人物稽核無法提供的證據：2021–2022 年女性學生內部出現 .1007 的新興讀者基準率落差、2022–2023 年西班牙裔學生內部落差達 .0926，以及 12 項「種族×閱讀組」統計中有 8 項在非新興讀者中顯著，而新興讀者中僅 12 項裡的 1 項顯著。

**公平修補未必能推廣。** [[student-attention-estimation-fairness-2026|Fragkiadakis 等人（2026）]]在[[assessment-validity|驗證]]資料上縮小了學生注意力估計中針對性別與年齡的誤差落差，但這些增益並未一致地移轉到留出的受試者，或重複的受試者層級切分。

**群體標籤隱藏其內部的變異。** 在同一項障礙統合分析中，特定學習障礙、智能與發展障礙或聾生展現的效果（g = 0.952）大於自閉症類群障礙學生（g = 0.368）——作者報告這項差異在來自 41 個獨立樣本的 239 個效果量之間並不顯著。「障礙」不是一個群體，「L2 學習者」也不是。

## 障礙與神經多樣性

障礙是最深的支線，也是報告最紮實的一條。

- **效果真實，但依結果而不均分布。** 在 [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等人（2024）]]中，[[learning-gains|學業表現]]展現最大效果（k = 80，g = 0.929），高於日常生活與其他技能（g = 0.766）及社會情緒技能（k = 144，g = 0.382）。出版偏誤存在（Egger 檢定 β = 2.837，p < .001）；修剪填補法把合併估計降至 g = 0.2694，仍具統計顯著性。把標題效果與偏誤校正後的效果一起讀。
- **這個領域已圍繞[[generative-ai|生成式 AI]]重組。** [[assistive-tech-neurodivergent-higher-ed-review-2026|針對神經多樣性學生的數位輔助科技範疇回顧]]篩選 766 筆紀錄，納入 40 項實證研究，其中 15 項使用生成式 AI、11 項使用沉浸式形式。這條支線規模小且新近，尚未成熟。
- **有些 AI 支持是拉平而非區分。** [[adhd-video-segmentation-computing-education|Pimenova、Begel 與同事]]在一項受試者內研究中，把[[video-education|教學影片]]切分為附固定停頓的單一指令片段（17 名 ADHD、10 名非 ADHD）；每個人都進步了，而 ADHD 參與者的錯誤與猶豫降到與非 ADHD 同儕相當的水準。這是目前可得、關於透過自動化內容轉換實現[[universal-design-for-learning|通用學習設計]]的最強證據形狀：一項縮小落差的普遍改變，而不是針對特定群體的修補。
- **神經多樣性學生說他們需要的，往往很平凡。** [[neurodivergent-computing-students|一項涵蓋 24 名神經多樣性與 20 名神經典型資訊系學生的調查]]，加上四次訪談，發現學生對缺乏清楚結構或期望模糊的作業有顯著不適——而這項調整幾乎零成本。
- **設計選擇也可能造成認識論上的排除。** [[genai-minoritized-knowledges-disability|Tali-Otmani（2026）]]主張，以英語世界與西方為中心的訓練資料邊緣化了非主流的知識方式，並把身心障礙學習者的處境置於該批判的核心。

- **「在相同的人類評分下，評分者對已標記與未標記的學生一視同仁。」** 在 **3,000** 篇依裁定分數精確配對的 ASAP 2.0 論文中，**22 個模型每一個**都給身心障礙標記組較低分，在六點量表上從 **−0.086** 到 **−0.429**，其中 **20** 個被判定為「落差複製」（GAP REPLICATES）。對 **20** 個模型中的 **17** 個而言，慣例錯誤與長度最多解釋五分之一，而由於 ASAP 2.0 只釋出一種分數，該設計無法分離人類評分小組共有的偏誤與模型共有的偏誤（[[porcaro-ai-grading-benchmark-2026|這個讀法是「共有落差」，而非模型偏誤]]）。

## 語言：第二語言、多語言與英語學習者

以文章數量計，這是最大的支線，且清楚分成工具效果與工具傷害。

- **工具效果有前景，但雜訊很大。** [[robot-assisted-language-learning-meta-analysis-2026|Wang、Zhang 與 Zou（2026）]]對 11 項研究（17 個效果量，N = 595）進行機器人輔助[[language-learning|語言學習]]的統合分析，發現整體正向效果（g = 0.83，95% CI [0.46, 1.21]），異質性高（I² = 84.4%）；六項調節變項中，只有機器人與學習者的互動型態顯著。這種規模的證據基礎支持的是一個暫定的[[benchmark|基準]]，而不是採購決定。
- **在任何工具被使用之前，基礎設施本身就已不均。** [[structural-silence-underrepresented-language-ai-2026|Roy 與 Roy（2026）]]以孟加拉語為例記錄網頁內容的落差：不到全球網頁內容的 0.5%，而英語約占 49.5%，儘管孟加拉語使用者占世界人口近 4%。
- **教學語言會改變 294 名高等教育學生的結果。** 同一篇回顧報告，外語內容的結果低於母語教學，而雙語[[cs-education|程式設計]]教學優於全英語教學。
- **偵測器懲罰第二語言寫作者。** [[hadra-ai-detector-accuracy-efl-2026|Hadra、Cambridge 與 Mesbah（2026）]]以 192 篇文本測試 Turnitin 與 Originality：其中一個偵測器正確分類 48 篇專業撰寫文本中的 48 篇，卻誤判 48 篇 EFL 學生文本中的四篇（91.6%）。不對稱本身就是重點——錯誤落在寫作已受嚴密檢視的那個群體身上。

## 性別

這裡的性別研究分成兩類：工具是否差別對待學習者，以及學習者是否被暴露在充滿刻板印象的工具之中。

- **刻意性別中立的設計未顯示性別差異。** [[ada-female-coded-chatbot-gender-stereotypes-2026|一項針對 195 名九年級學生的準實驗研究]]測試了 ADA——一個以 Ada Lovelace 為基礎、女性編碼的[[conversational-ai|聊天機器人]]：情境興趣在兩個性別上都上升，而在情緒反應、[[cognitive-load-theory|認知負荷]]或學業表現上沒有性別差異。角色榜樣式的人物設定，可以在不觸發刻板印象威脅的情況下建立起來。
- **但提示內容會把偏誤移轉進學生作品。** [[gender-bias-transfer-llm-writing|一項 123 名參與者的對照研究]]讓學生為僅在性別上不同的成對人物設定撰寫職涯規劃短文，分為無 AI、中立 AI 與性別偏誤 AI 三種條件；偏誤條件把性別差異化的語言移轉進學生寫作，並不對稱地壓抑女性[[agency|能動性]]。研究者先在 1,600 篇生成短文上確認了這項效果。
- **空間與框架和工具本身一樣重要。** [[all-girls-genai-makerspace-gender-equity-2026|一項全女子生成式 AI 自造空間個案研究]]發現，女孩重視單一性別環境所帶來的安全與放鬆，並警告不要「女孩化」——只做表面調整，而權力關係原封不動。
- **模型敏感度是模型屬性，不是常數。** 在 [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]]中，五個從 7B 到 70B 的家教在九個人口層級上接受稽核：Qwen2.5-7B 在 12 個「領域×面向」格中有 7 格超出 |r| ≥ 0.10 的偏誤門檻，而 LLaMA-3.1-8B 只超出一次。教學法特定的訓練減少了一些偏誤，也增加了一些。
- **單軸修補可能讓某個群體更糟：** 被壓縮進「未知性別」類別的性別多元學生，在每一種公平方法下都有最低的真陽性率，而沒有任何單軸方法改善他們的待遇——這是前述的群體標籤變異，出現在預測性早期預警模型中，而不是家教裡（[[fairness-theatre-early-warning-systems-2026|McConvey 等人（2026）]]）。

一學期的低風險[[ai-literacy|AI 素養]]活動，對不同群體的信心移動方式不同。[[petricini-ai-literacy-communication-equity-2026|Petricini 與 Cruz（2026）]]在一門非同步[[speaking-and-presentation|演說]]課的第 2 週到第 11 週嵌入十項活動，分析了 200 名註冊學生中 133 份可用回應；感知能力整體下降，在 1–7 量表上從 5.63 降至 5.12，且下降並不均勻。女性認同學生在兩項能力題上出現顯著的前後測下降，而男性認同學生在一項上下降、在課程價值上上升，且男性認同學生在後測中對「在課程中使用任何新工具」的自我評價更高（p = .02）。同一項介入讓白人認同學生在三項壓力與緊張題上全部顯著下降，包括對表現的擔憂從 2.67 降至 1.90，而其他種族、族裔或文化身分的學生在任何一項上都沒有顯著變化。

- **回饋定位的是寫作者，不只是文本。** 一項涵蓋 250,368 對[[feedback|回饋]]片段的片段層級稽核（[[gender-agentic-writer-llm-feedback-2026|Du 與 Cukurova，2026]]）發現，女性人物設定從 GPT-4o-mini 獲得更多任務層級評判、較少過程層級指引；這項在整篇回應分數中看不見的位移，在回饋模組固定不變時便反轉了。

## 種族、族裔與少數化學生

這條支線文章數少，但機制強，因為證據談的是 AI 一旦握有某項人口屬性之後，會*拿它做什麼*。

- **[[personalized-learning|個人化]]是一條偏誤管道。** [[marked-pedagogies-linguistic-bias-writing-feedback|《標記的教學法》]]顯示，[[llm|LLM]] 寫作回饋工具在回饋以學生的種族、語言、障礙、成就或[[motivation|動機]]加以個人化時，會轉向符合刻板印象的讚美與被保留的批評——即使論文完全相同。
- **人口線索可以是隱含的。** 前述反事實稽核發現，移動評分與回饋行為的是對話歷史，而不只是明確的人物設定——這是同一個[[demographic-signals-llm-student-assessment-2026|192,480 次推論呼叫]]的結果，也是「關於*申報*人口屬性的揭露規則並不足夠」的理由。
- **遷移與語言落差可以主導一切。** 在 EduFair-Bench 中，70B 模型的最大語言與移民落差伴隨最小的教學法落差，因此一個看起來教學上很強的家教，可能正是對「學生看起來是誰」最敏感的那一個。
- **認識論的排除，不只是錯誤：** 見上文的[[genai-minoritized-knowledges-disability|少數化知識的邊緣化]]。

## 社經地位、地理與年齡

- **中介者是數位素養，而不是 AI 使用。** [[ai-divide-ses-personality-primary-education-2026|Wang 與同事（2026）]]以荷蘭 4,497 名 6 年級學生的調查與國家登記資料建模，發現人格特質與學業表現之間的連結是透過數位素養、而非 AI 使用強度。數位素養的差異更多由人格而非社經地位驅動，而社經優勢的作用獨立於 AI 投入。只談社經地位的經典框架並不完整。
- **地理可能是綁定的限制條件。** [[arc-hubs-k12-ai-robotics-rural-2026|ARC 的記述]]說明[[k-12]] [[educational-robotics|機器人]]與 AI 教育的狀況：鄉村的 FIRST LEGO League 參與在 2020 遠距賽季下滑後未曾恢復，而城市參與則逐漸回升；文中指出持續的在地技術導師支持——而非套件或[[curriculum-design|課程]]——才是依地理分布的那項限制。
- **成人學習者是獨立的設計個案，** 由[[adult-learning|成人學習]]與成人教育學文獻涵蓋，而非 K-12 研究。
- **取用仍舊決定其餘一切：** 見[[digital-divide|數位落差]]，以及[[access-not-enough-ai-tutoring-2026|只有 AI 家教取用並不足夠]]、還需要[[pedagogy|教學法]]整合的發現。
- 教育階段是這張地圖尚未承載的差異軸線。生成式 AI 寫作研究中的[[higher-ed|大學]]樣本一般報告有增益，而一項為期兩個月、100 名香港中一學生的試驗則發現，一個與階段對齊的聊天機器人水準與對照組相當，而在第一篇作文上還落後於一個以[[worked-examples|範例]]與[[group-work|小組工作]]替代它的歷程教學對照組（15.93 對 16.23，以及 13.87 對 16.61）。作者把這個對比讀成[[self-regulated-learning|自我調節學習]]與工具使用上的成熟度，這使階段成為一個關於調節能力、可逐位學習者檢驗的假設，而不是一個能預測某位學生結果的人口類別（[[lau-genai-secondary-writing-cognitive-processes-2026|Lau 等人，2026]]）。

## 學科背景

學科背景是另一條差異軸線：同一項工具可能把效益不均地分布在領域之間，而不是在學生人口之間。

- **工具可以讓一個學科投入，讓另一個學科退場。** 在一項為期兩週、130 名[[undergraduate-education|大學生]]組成混合學科團隊的準實驗中，[[generative-ai|ChatGPT]] 提升了 STEM 學生的身體[[student-engagement|投入]]、降低了非 STEM 學生的投入（Q = 9.87，p < .05），而未使用 ChatGPT 時所寫的筆記，在學科概念的多元性與整合上得分更高（[[caeai-chatgpt-interdisciplinary-stem-nonstem-2026|Zhu 等人（2026）]]）。

- **是學術分流，不是能力。** 在 1,025 名[[secondary-education|中等教育]]學生的三類組樣本中，從 AI 態度到感知能力的路徑在社會科學組最強（β = 0.611，95% CI 0.518 至 0.697，R² = 0.374），在技術組最弱（β = 0.463，95% CI 0.358 至 0.644，R² = 0.214）。自然科學組居於其間（β = 0.488，95% CI 0.410 至 0.564，R² = 0.238）。只有社會科學與自然科學之間的差距顯著（0.123，p = 0.041）；作者把這個排序讀成課程曝露，而非能力（[[sultana-ai-attitudes-competence-academic-tracks-2027|Sultana 等人（2027）]]）。

- **學科改變的是哪一條理由能預測採用。** 一項以越南六所大學 605 位學生與教職員為對象的調查，把他們分為傳播、工程與經濟學三組：在使用生成式 AI 設計學習教材的意圖上，顯著的預測前因因學科而異——傳播中是社會影響，經濟學中是[[technology-acceptance-model|知覺有用性]]，工程中是知覺風險。知覺有用性在各學科間從 −0.012 到 0.344，在樣本合併時不顯著；知覺風險從 −0.037 到 0.214，並在三個學科中都與意圖正相關。作者把學科間差異報告為探索性的，因為經 Holm 校正後沒有一項仍然存活（[[lu-genai-acceptance-disciplinary-contexts-2026|Lu 等人（2026）]]）。

## 對實務的意涵

教師可以檢查一項工具是否看來具有包容性：問它的驗證樣本中是否有像他們一樣的學習者，因為在開發過程中納入代表性反而是例外，而不是常態。評量設計者可以在證據允許處選擇能縮小落差的普遍性改變，因為對混合課堂而言，通用修正比針對特定群體的附加措施更適合。行政人員可以把次群體發現當成在地試辦的假設，而不是全班性規則的依據，並在評估時讀落差而不是平均。教學設計者可以在個人化回饋或身心福祉關懷中不提供人口屬性，因為那個機制會改變對完全相同作業的評語。研究者可以測量不使用工具時的結果，因為在有協助時估計的效果可能在移除協助後反轉。方案負責人可以用先備知識編組，這有最直接的過程證據，同時把它當成來自單一短任務的假設。


## 證據缺席之處

這份調查最誠實的發現，是某些群體有多麼單薄。以下每一項都是證據基礎中真實的缺口。

- **第一代學生：** 一項研究報告的是使用差異，而非效果。在一項[[student-ai-inquiry-types-cs2-2026|CS2 探究研究]]中，持續世代學生把 AI 當作主動的[[problem-solving|問題解決]]夥伴，而第一代學生採取確認性、以驗證為導向的角色，整體提問次數也較少。
- **第一代學生：第一個效果估計，而它的方向是反的。** [[liu-course-integrated-ai-tutoring-rct-2026|Liu 等人（2026）]]的[[rct|隨機對照試驗]]，測試對象是課程整合式[[intelligent-tutoring|AI 家教]]，補上了上一條所缺的東西——一個測量到的差異，而非使用型態。在完整樣本中，家教取用對期末成績的效果，對第一代學生多出 2.87 分（0.28 個標準差）的負向，意味著他們是 −5.10 分（−0.50 個標準差），而同儕是 −2.23 分（−0.22 個標準差）。這項差異在精確配對樣本中更大（−3.89 分，−0.35 個標準差），第一代學生也損失更多作業分數與平台頁面瀏覽。該研究未報告機制，其精確度也依結果而異，但方向與「縮小落差」的故事相反：原本取得[[student-support-and-success|學業支持]]最少的學生，承擔了最大的測量成本。
- **國際學生：** 一項[[mixed-methods-research|混合方法]]研究（問卷 n = 60，訪談 n = 14），主題是[[international-students-conversational-ai-adaptation|跨文化適應支持]]。
- **國際學生：一個測量到的投入型態，而非效果估計。**
- **同一所機構中的國際與本地學生。** [[nagy-ai-use-domestic-international-students-2026|Nagy、Lukács 與 Torkos（2026）]]調查匈牙利一所大學的 767 名學生，發現本地與國際學生之間的原始頻率落差在調整年齡與性別後消失，而應用廣度的落差則存續下來。集群分析接著回復出四個使用者剖面，分布於兩個群體之中，因此群體標籤預測的是使用廣度，而非使用量。在七所英國[[business-education|商管學院]]的 270 名少數族裔國際學生中，自陳的[[generative-ai|生成式 AI]] 使用與全部四條[[student-engagement|投入]]主軸正相關——以能動性投入最強（β = 0.429）——而促進條件（β = 0.369）是使用意圖最強的預測因子（[[bjet-genai-engagement-minority-ethnic-students-2026|Adekoya 等人（2026）]]）。
- **資優與高成就學生：** 實際上未被當作一個群體研究。
- **難民、移民與流離失所學習者：** 沒有任何研究。
- **性別在上述多數研究中仍被當成二分分析**，而障礙類別在各研究之間不同，因此「同一個」群體的跨研究比較有其限制。

- **「學習者脈絡讓評分者更公平。」** 一項由兩個模型評閱 **3,000** 篇論文的消融實驗發現，高標籤與低標籤之間的落差，在它能測試的每個群體上都相同，每個差異都在一個等級的 **0.045** 之內。在 Qwen 上，低標籤仍從英語學習者、經濟弱勢與身心障礙標記學生身上多扣 **0.06 至 0.08 分**，多於其同儕。在沒有人口標籤時，兩個模型仍把後兩個群體評在同等人類分數的同儕之下。[[porcaro-ai-grader-reliability-2026|一份可能出錯的紀錄會移動分數，而它移動得最用力的，正是那些早已被低估的人。]]

## 如何運用這些證據而不過度套用群體標籤

- **把群體平均當成關於母體的假設，永遠不當成對個人的預測。** 上述每一項差異化主張都是分布性的陳述。
- **在信任工具宣稱的包容性之前，先問你的學習者究竟在不在驗證樣本裡**；神經多樣性與語言兩條支線都顯示，發展過程中的代表性才是例外。
- **在證據允許時，偏好拉平式設計。** ADHD 影片切分研究的結果——每個人都進步、落差縮小——對一般教室而言，是比針對群體的附加措施更合適的目標。
- **對消耗人口屬性的個人化要謹慎。** [[marked-pedagogies-linguistic-bias-writing-feedback|標記的教學法]]那項發現直接關於這個機制，而它適用於[[well-being|身心福祉]]關懷、[[affective-computing|情感運算]]家教，以及會對學習者做剖面的[[recommender-systems-and-learning-paths|推薦系統]]。
- **在你關心的群體上、用不依賴該工具測量的結果，做在地檢驗。** 評鑑習慣見[[interpreting-and-applying-aied-research|詮釋與應用 AIEd 研究]]，能讓在地檢驗站得住腳的設計見[[research-methods-aied|AI 教育研究方法]]。
- **擁有最直接歷程證據的分組變項是知識基礎的，而不是人口性的。** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang 等人（2026）]]把各組在[[prior-knowledge|先備知識]]上配對（U = 293.50，p = 0.515），卻仍發現學習者如何推理塑造了結果。八個前概念不同的組與六個前概念相似的組提出的問題類型相同，然而 AI 在多元組中成為整合樞紐，在相似組中則位於線性路徑上，持續性評價的方向相反。這建立在單一 60 分鐘任務中的十四個組，因此請把它當成關於你如何組隊的假設，而不是規則。

## 常見誤解

- **「群體標籤捕捉了重要的變異。」** **群體標籤隱藏其內部的變異**：在障礙統合分析中，**特定學習障礙、智能與發展障礙**及其他類別被合併，因此群體平均描述不了其中任何一個。
- **「次群體分析回答了差異化效果的問題。」** 它們通常**太小，回答不了**：[[ai-tutoring-micro-rct-gcse-science-2026|GCSE 科學微型隨機對照試驗]]異常明確地指出，其**處理**對比的檢定力是為整體效果設計的，而非為次群體差異。檢定力不足的次群體發現是假設，不是結果。
- **「中度的合併效果告訴你某個群體是否受益。」** [[zhang-ai-students-disabilities-meta-analysis-2024|29 項（準）實驗研究]]在障礙類別上合併為 **Hedges' g = 0.588（95% CI [0.349, 0.826]）**。這個區間描述的是那些類別的平均，而「哪個群體、哪種需求」是另一項分析。
