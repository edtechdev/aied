---
title: 認知心理學
created: "2026-12-09T04:20:46-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/cognitive-psychology"
source_updated: "2026-12-15T07:57:47-05:00"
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
pedagogy: [cognitive-psychology, learning-theories, metacognition]
technology: [generative-ai, intelligent-tutoring, knowledge-tracing]
confidence: high
connected_concepts: [sensor-and-gaze-analytics, student-engagement, behaviorism, constructivist, learning-theories, metacognition, cognitive-offloading, knowledge-tracing, cognitive-diagnosis, student-modeling, intelligent-tutoring, adaptive-learning, personalized-learning, item-response-theory, developmental-psychology, longitudinal-research, distributed-cognition, icap-framework, transfer-of-learning, self-regulated-learning, ai-education, learning-sciences, retrieval-spacing-interleaving]
connected_articles: [bodonhelyi-automatic-mind-wandering-detection-benchmark-2027, decreasing-digital-distraction-college-online-learning-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, savvy-student-attention-video-learning, sim-ai-summary-memory-distortion-2026, cognitive-shift-ai-education, cogtax-cognitive-taxonomy, educlaw-bench-pedagogical-llm-agents-2026, nie-personavlm-long-term-personalization-2026, ai-cognitive-partner-co-regulation-learning, ensemble-cognition-philosophy-ai-education, fang-human-ai-collaboration-patterns-instructional-design-2026, crediting-assisted-work-inflates-mastery-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **認知心理學／認知主義** —— 以內在心理歷程——注意、知覺、記憶、推理與後設認知——而非僅以可觀察行為來解釋學習的理論家族。在[[ai-education|教育中的 AI]] 中，認知主義的假定支撐了這個領域最具特色的貢獻：會建模學習者知識的[[intelligent-tutoring|AI 家教]]系統、追蹤學習者所知內容的[[knowledge-tracing|知識追蹤]]與[[cognitive-diagnosis|認知診斷]]、以錯誤診斷為基礎的[[feedback|回饋]]設計，以及整個[[student-modeling|學習者建模與適性教學]]家族。認知主義是[[behaviorism|行為主義]]（學習即行為改變）與[[constructivist|建構主義]]（學習即主動的意義建構）之間的中間立場，也是最貼近「心智即電腦」這個比喻的理論透鏡——正是這個比喻帶動了早期的 AIED。

## 值得思考的問題

- 當你想到「學習」時，腦中浮現的是某人行為的改變，還是他們所知與所能提取內容的改變？這個區分會如何改變你判斷一項 AI 家教工具是否真的有效的標準？
- AI 家教建立在「電腦比喻」之上——把心智視為一個有記憶限制的資訊處理系統。這個比喻在哪些地方顯得有力，又可能在哪些地方漏掉人類如何學習的重要面向？
- 一項 AI 家教工具讓某個任務感覺毫不費力：它解釋下一步、減少摩擦，而學習者在使用它時表現得極為出色。這算得上是成功的[[teacher-role|教學]]嗎？你如何得知學習者現在是否能在沒有這項工具的情況下完成它？
- [[cognitive-load-theory|認知負荷理論]]區分內在負荷、外在負荷與增生負荷。如果你要設計一個 AI 助理，你會刻意設法降低哪一種負荷，又會小心不要移除哪一種？
- 如果學習者知道自己可以把記憶與推理卸載給 AI，那麼什麼時候這是聰明的策略，什麼時候卻是一條悄悄阻礙學習的捷徑？差別由什麼決定？
- 認知主義假定知識可以拆解為元件並隨時間追蹤。當我們把學習者的理解化約為一組可追蹤的知識元件時，可能失去什麼？

## 引言

認知心理學是這樣一個[[learning-theories|學習理論]]傳統：它把學習視為內在心理表徵——記憶中持有的概念、基模與程序——的改變，而不是可觀察行為的改變。它的資訊處理詞彙（注意、編碼、提取、有限的工作記憶）既提供了描述學習困難的診斷語言，也提供了[[intelligent-tutoring|AI 家教]]與[[knowledge-tracing|知識追蹤]]背後的架構：推論學習者內在狀態並據以調適的系統。它至今仍是[[metacognition|後設認知]]、[[desirable-difficulties|合意困難]]與[[self-regulated-learning|自我調節學習]]的參照框架。

[[seeing-cognitive-representations-eeg-reconstruction|Su 等人（2026）]] 從學習者觀看科學影片時的 EEG 重建影像，發現表徵保真度與測驗表現同步變化（迴歸係數 0.8481, R² = 0.79）——這是「內在表徵的測量可以指涉編碼」的直接證據。

## 核心概念

- **學習是內在心理表徵的改變。** 認知主義主張，學習涉及知識在記憶中的獲取、儲存與重組——概念、基模與程序——而不只是可觀察反應的改變。重要的是學習者*知道什麼、能提取什麼*，而不只是他們做了什麼。
- **資訊處理（電腦）比喻。** 心智被視為一個具有容量與瓶頸的資訊處理系統——潛在能力的[[item-response-theory|測量]]、工作記憶限制、編碼與提取——而這正是讓 AI 家教（一個會建模學習者認知並據以調適的電腦程式）成為自然契合的模型。
- **注意與記憶是有限的。** 工作記憶容量有限；持久的學習需要透過複誦、精緻化與[[retrieval-spacing-interleaving|提取練習]]把知識編碼進長期記憶。這把認知主義連結到關於[[cognitive-offloading|認知卸載]]（把記憶／處理委派給外部工具）的[[research-methods-aied|研究]]，也連結到 AI 繞過提取與練習時的「表現—學習落差」。
- **後設認知調節認知。** [[metacognition]]——監控並控制自己的思考——是一個典型的認知主義構念，它說明了為什麼學習者對「何時依賴 AI」的校準對學習如此重要（見[[cognitive-offloading|認知卸載]]與[[self-regulated-learning|自我調節學習]]）。
- **知識是可分解、可追蹤的。** 認知主義取向的 AIED 假定學習者知識可以被表徵為元件並隨時間追蹤——這是[[knowledge-tracing|知識追蹤]]、[[cognitive-diagnosis|認知診斷]]與[[item-response-theory|項目反應理論]]的基礎。可追蹤性同時也是一條計分規則。四種[[knowledge-tracing|知識追蹤]]更新規則跑在同一批 ASSISTments 事件序列上：把任何有輔助的完成都計為正確，會宣告 93.9% 的學生—技能配對已精熟，而把有輔助的紀錄讀成失敗的首次嘗試時則為 72.8%。寬鬆規則提早宣告精熟的配對，後續在無輔助情況下的正確率為 0.709，而規則彼此一致的配對則為 0.857（[[crediting-assisted-work-inflates-mastery-2026|Srivastava，2026]]）。模型只追蹤證據規則允許它計算的東西。

## 認知主義與教育中的 AI

### AIED 的認知主義系譜

認知主義可以說是讓教育中的 AI 得以存在的最關鍵理論。早期的認知家教（例如 Anderson 以 ACT-R 為基礎的家教系統）[[embodied-learning|具身]]了兩項假定：學習可以被建模為產生式規則，而系統可以追蹤學習者已掌握哪些規則。這產生了至今仍定義這個領域的經典架構：領域模型、追蹤學習者知識狀態的[[student-modeling|學生模型]]，以及調適教學的[[pedagogy|教學]]模型——全部源自認知主義。現代[[knowledge-tracing|知識追蹤]]（貝氏、深度學習與 IRT 取向）與[[cognitive-diagnosis|認知診斷]]延續了這個傳統。同樣的假定支撐著[[intelligent-tutoring|AI 家教]]、[[adaptive-learning|適性學習]]與[[personalized-learning|個人化學習]]，它們被歸在[[student-modeling|學習者建模與適性教學]]的傘形概念之下。

### 認知負荷與教學設計

認知負荷理論（CLT）是[[learning-design|教學設計]]中應用最廣的認知主義框架：它區分內在負荷（任務複雜度）、外在負荷（呈現上的摩擦）與增生負荷（建構基模的努力）。設計良好的 AI 應降低外在負荷，同時保留增生性處理；整合不良的 AI 則三種負荷一併降低，留下已完成卻空空如也的學習。CLT 的工作記憶框架，也是關於[[cognitive-offloading|認知卸載]]爭論的核心——AI 究竟是降低了有害的外在負荷，還是短路了產生學習的增生性處理。

負荷追蹤的是努力如何被組織，而不是花了多少：在 67 位使用 GenAI 設計教案的師培生中，品質較高的一組在自陳努力上沒有差異（2.85 對 3.26），卻回報較低的心智需求（3.09 對 4.03）與挫折感（2.12 對 3.82）（[[fang-human-ai-collaboration-patterns-instructional-design-2026|Fang 等人（2026）]]）。

Mayer 的多媒體學習認知理論（CTML）把同樣的工作記憶假定套用到教材本身。其處方異常具體：學習者從文字加圖片所得的學習效果好於只有文字；排除無關材料時更好；課程分段並由使用者自行控制節奏，而非作為一個連續單元呈現時更好，而相應的文字與圖片出現在鄰近位置且同時呈現時也更好。旁白採對話式、以友善的人聲而非正式或機器生成的聲音呈現時也更好。

### 注意：被不斷測量，卻很少被定義

認知主義把注意放進核心歷程，卻讓這個詞保持鬆散，而 AI 教育文獻把這種鬆散延續了下來。在本文所引的研究中，它指稱三件不同的事：凝視指向何處、心智是否留在任務上，以及任務需要多少控制努力。三者各有自己的測量方式，而把它們混為一談，正是準確率數字在論文之間難以通用的原因。

心智漫遊偵測顯示了這種鬆散的代價。Bodonhelyi 與同事回顧 60 項研究，接著以同一套「與人無關」的協定重跑 14 個資料集：一旦模型在未見過的學習者上受測，平均 AUC 便從文獻報告的 87.6% 降到 59.1%（[[bodonhelyi-automatic-mind-wandering-detection-benchmark-2027|Bodonhelyi 等人，2027]]）。每一種模態都高於機率水準，卻也都沒有高出多少，而這正是目前課堂[[sensor-and-gaze-analytics|感測注意]]技術的誠實現況。

注意也是 AI 使用被指控侵蝕的一項結果，而證據依機制而分歧。在 530 位[[higher-ed|大學生]]中，與較低數位分心共同出現的策略是自我調節策略——設定目標、結構化環境、時間管理——而不是意志力（[[decreasing-digital-distraction-college-online-learning-2026|Shi 等人，2026]]）。十三位六至七歲兒童與十六位成人在掃描儀中與 ChatGPT 進行同樣的五分鐘對話；成人在額頂網路（F(1,27) = 8.77, P = 0.006）與顯著性網路（F(1,27) = 5.65, P = 0.025）展現較強的網路內連結，兒童則沒有（[[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus 等人，2026]]）。這是一項任務中的微小發展差異，不是對注意力持續時間的裁決。

就實務而言，這個區分很重要：一個回報「注意」的工具，通常回報的是凝視或離題分類器，而兩者都不足以支持「學習者正在投入或正在學習」的主張。關於結果面，見[[student-engagement|學生投入]]。

### 認知主義對比行為主義與建構主義

- **對比[[behaviorism]]：** 行為主義以增強與反覆演練來說明可觀察行為的改變；認知主義則堅持內在表徵並追蹤心理狀態。AI 實務常出現「名為建構主義、實為行為主義」的落差，但認知主義設計（學生建模、知識追蹤）與純粹行為主義的演練—回饋不同，因為它們*表徵並調適學習者被推論出的知識*，而不只是增強其反應。
- **對比[[constructivist|建構主義]]：** 建構主義主張[[learners|學習者]]透過經驗主動建構意義；認知主義則強調對（往往是預先結構化的）知識與技能進行準確編碼。AIED 的認知主義系譜（結構化領域、明確的知識元件）有時被建構主義者批評為過於行為主義或過於傳輸導向，而認知主義則反駁：正是表徵與追蹤知識，才使真正適性的教學成為可能。
- **對比[[learning-sciences|學習科學]]：** 認知主義提供該領域設計時所運用的機制——工作記憶、編碼、提取、可分解的知識元件——但它本身並不以設計為導向。它說明學習如何發生；學習科學則追問如何打造讓學習發生的環境，並讓這些設計接受實證檢驗。

### AI 時代的張力：認知主義的邊界正承受壓力

[[generative-ai|生成式 AI]] 既延伸也挑戰認知主義。它透過讓知識表徵更有力來延伸認知主義（LLM 作為知識引擎，可經由[[knowledge-tracing|知識追蹤]]被追蹤，並經由[[student-modeling|學生建模]]被調適）。它也透過讓「認知位於何處」變得複雜來挑戰認知主義：當 AI 執行推理、記憶，甚至類後設認知的功能時，認知主義「學習是個別心智內的內部處理」這項假定就鬆動了——正如[[distributed-cognition|分散式認知]]、[[ai-cognitive-partner-co-regulation-learning|共同調節]]與後人類取徑所主張的，認知可以分布於人類與人工系統之間。然而認知主義的問題仍是這個領域的核心問題：*學習者是否將知識內化，還是工具持有它？* 這正是認知卸載與表現—學習落差問題最純粹的形式。

一項 2026 年的實驗為這條邊界的記憶面提供了具體的失效模式。閱讀誤導性 AI 摘要的 328 位成人中，只有 44.8% 後來正確辨識出影片中的某個細節，而閱讀一致摘要者則為 83.6%。標示為 AI 或人類沒有造成差異，自陳對 AI 的[[trust|信任]]也沒有（[[sim-ai-summary-memory-distortion-2026|Sim、Eiger 與 Kohno，2026]]）。這是來源記憶而非課堂學習，但一段流暢的摘要可以覆寫學習者對來源的紀錄，這對研讀與評量都有影響。

## 對實務的啟示

1. **為內化而設計，而不只是為表現而設計。** 認知主義取向的 AIED 應以學習者能否在*沒有*工具的情況下提取並應用知識來評估——而不是以有輔助的表現來評估。這就是[[ai-misuse-learning-harm|表現—學習落差]]，也是測量無輔助[[transfer-of-learning|遷移]]的理由。
2. **表徵學習者，而不只是回應。** 在 AI 對話上附加結構化的[[student-modeling|學生建模]]與[[knowledge-tracing|知識追蹤]]，使系統能調適於被推論出的知識，而不是流暢卻盲目地回應。（[[educlaw-bench-pedagogical-llm-agents-2026|Lee 等人，2026]]）
3. **尊重工作記憶的限制。** 把認知負荷理論套用到 AI 的使用者經驗：降低外在負荷（摩擦、過載的介面），同時保留增生性處理（[[desirable-difficulties|有生產力的掙扎]]、提取練習），而不是把一切認知需求都降到最低。
4. **校準後設認知。** 由於[[metacognition|後設認知]]掌管學習者何時選擇卸載，教導校準（知道自己實際能在無輔助下做到什麼）就是認知主義對過度依賴的回答（見[[cognitive-offloading|認知卸載]]）。

發展是另一個問題：這些機制在此被當作穩定的，而[[developmental-psychology|發展心理學]]追問它們如何隨年齡改變，以及這對分齡的 AI 使用意味著什麼。

## 常見誤解

- **「心理表徵無法觀察，所以關於學習的認知主張只是假定。」** 從學習者觀看科學影片時的 **EEG** 重建影像，發現**表徵保真度與測驗表現同步變化**（迴歸係數 **0.8481, R² = 0.79**）。內在表徵這個認知主義前提是可測量的，而該測量預測了結果。
- **「R² 很高就代表表徵解釋了學習。」** R² = 0.79 是保真度與同一份材料上的表現之間的強關聯。它並不確立提高保真度會提高表現，而那才是介入性的主張。
- **「知識元件只是方便的建模虛構。」** 可分解性正是讓[[knowledge-tracing|知識追蹤]]與[[cognitive-diagnosis|認知診斷]]得以可能的原因，而這些方法只在該假定成立的程度內有效。把它當成虛構，就丟掉了這些方法能產出可用估計的理由——而把它當成事實，則誇大了配適模型對一個心智所能告訴你的事。
