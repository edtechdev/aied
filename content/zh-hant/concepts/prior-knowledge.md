---
title: 先備知識
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/prior-knowledge"
source_updated: "2026-12-19T10:04:58-05:00"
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
foundations: [learning-design]
pedagogy: [constructivist, learning-theories, metacognition, prior-knowledge, scaffolding]
technology: [personalized-learning, student-modeling]
confidence: high
connected_concepts: [learners, constructivist, personalized-learning, student-modeling, misconceptions, icap-framework, knowledge-tracing, scaffolding, self-regulated-learning, transfer-of-learning, metacognition, cognitive-offloading, desirable-difficulties, learning-theories, productive-failure, retrieval-spacing-interleaving, prerequisite-skills, evaluative-judgment]
connected_faqs: [ai-diagnosing-student-misconceptions, introduce-and-fade-ai-assistance]
connected_articles: [agentic-ai-pedagogical-best-practice-2026, genai-mindtool-generative-learning, nie-personavlm-long-term-personalization-2026, lodge-loble-cognitive-offloading-2026, cognitive-offloading-llm-synthesis-writing, bridging-instructional-design-framework-math, knowledge-building-tutor-learning-2026, rachatasumrit-example-problem-ratio-2026, adaptive-intelligent-tutoring-primary-mathematics-2026, soobedar-de-villeneuve-knowledge-first-sequencing-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, zhang-learner-prior-language-knowledge-play-2026, stadler-prior-knowledge-llm-medical-scientific-inquiry-2027]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **先備知識** —— 學習者帶進一項新學習任務的既有知識、技能、信念與心智模型。它是後續學習最強力的單一預測因子：新資訊是透過學習者已知的事物來詮釋，並與之整合，因此能活化並建立在先備知識之上的教學，會產生更強、更持久的學習，而把每位學習者都當成白紙的教學則不然。在[[ai-education|教育中的 AI]] 裡，先備知識是[[student-modeling|學生建模]]（把[[personalized-learning|教學]] 調適到學習者當前狀態）的核心，是[[constructivist|建構主義]]「知識在既有心智模型之上主動建構」這項原則的核心，也是「預先抓取並呈現內容的 AI 工具，會繞過活化先備知識的[[retrieval-spacing-interleaving|提取練習]]」這項風險的核心。

## 值得思考的問題

- 有哪件事你學得很深、哪件事你學得很辛苦？兩者的差異有多少可歸因於你起步時已經知道什麼？
- 擁有先備知識還不夠——它必須被主動提取並連結。什麼時候「回想起已知的事」（或想不起來）改變了你學新事物的成效？
- 先備知識可能是錯的（迷思概念），這時它會*干擾*學習。你能想到一個自己抱持的信念，讓新的正確資訊變得更難學嗎？
- 會預先抓取答案的生成式 AI 能繞過活化先備知識的提取練習。一個理應幫助你學習的工具，怎麼反而可能讓你無法回想起自己知道的事？
- 如果 AI 必須估計你的先備知識狀態才能個人化，那麼估計錯誤時會發生什麼？你有多確信一個系統能準確知道你已經知道什麼？
- 「活化先備知識」與單純在[[teacher-role|教學]] 前問學生一個問題，差別在哪裡？什麼能讓那樣的活化真正深化後續的學習？

## 引言

先備知識的活化是[[learning-sciences|學習科學]] 中最穩健的發現之一：[[learners|學習者]]不是在真空中吸收新材料，而是把它對映到既有的基模上，而這個對映的品質決定了保留與[[transfer-of-learning|遷移]]。這個概念支撐了 Ausubel 的前導組織、在新教學前活化先備知識、作為活化並強化已知之事的提取練習，以及對學習者已知內容的診斷式[[assessment|評量]]。在 AI 時代，先備知識有了新的急迫性，因為[[generative-ai|生成式 AI]] 既能*支持*活化（[[prompt-engineering|提示]] 學習者回想並連結他們所知），也能完全*繞過*它（立即提供答案或預先抓取的內容，使學習者從未必須提取或整合）。

## 先備知識的角色

- **它是學習最強的預測因子。** 數十年的[[research-methods-aied|研究]] 顯示，學習者已知的事物與[[learning-gains|學習成果]] 的相關，比幾乎任何其他因素都強，因為新資訊是相對於既有的心智模型編碼的。因此，能調適到每位學習者先備知識狀態的 AI 系統，在效率與[[transfer-of-learning|遷移]] 上特別有前景。
- **強多少：一項隨機比較。** 兩個其他條件完全相同的二年級[[math-education|數學]][[intelligent-tutoring|家教]]，唯一的差別在於任務選擇是否依循貝氏知識追蹤的精熟估計，結果在後測分數上沒有任何差異。先備知識對這些分數的預測力為 η²p = .63（F(1, 124) = 206.99, p < .001），而調適性順序解釋了 η²p = .00（[[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley、Berner 與 Schmalfeldt（2026）]]）。調適重排了練習的順序；學習者帶進來的東西仍然承擔了結果。
- **重要的是活化，不只是擁有。** 擁有先備知識並不夠——它必須被主動提取並與新材料連結。這就是為什麼「活化先備知識」是標準的[[pedagogy|教學]] 動作，也是為什麼提取練習（在添加新內容之前回想已知）能比單純重新接觸更增進學習。
- **它並不總是預測誰去做驅動學習的工作。** 在一項為期五天、23 位[[k-12|國中]]家教參與的[[learning-by-teaching|教學中學習]] 研究中，先前測驗分數並未預測一位家教產出知識建構回應的比例，而建立知識的低先備家教，最終表現與高先備同儕在統計上相當（[[knowledge-building-tutor-learning-2026|Ameen 等人，2026]]）。
- **它形塑詮釋。** 學習者透過自己既有的信念來詮釋新資訊。當這些信念是錯的（[[misconceptions|迷思概念]]），先備知識就會*干擾*學習，這就是為什麼教學必須浮現並處理迷思概念，而不是假設一個中性的起點。
- **它驅動學生建模。** 為了個人化，AI 系統必須估計學習者的先備知識狀態——這是[[knowledge-tracing|知識追蹤]]、學生建模與調適性[[scaffolding|鷹架]] 的基礎。這些估計的品質，決定了調適究竟真正有幫助，還是造成誤導。
- **知識內容決定練習招募哪一種歷程。** 學習取決於記憶還是歸納，是由目標的先備知識結構所設定。[[rachatasumrit-example-problem-ratio-2026|Rachatasumrit、Koedinger 與 Carvalho（2025）]] 依循 KLI 框架，區分條件與反應恆定的知識元件（事實，透過記憶與提取練習習得）與條件與反應可變的知識元件（技能，透過歸納與對新輸入的類化習得）。這項區別正是[[worked-examples|範例]] 與練習的最佳配比，在事實內容與技能內容上有所不同之原因。

## 先備知識在 AI 時代

生成式 AI 已讓先備知識成為核心的設計考量，而不只是背景變數：

- **繞過的風險。** [[agentic-ai-pedagogical-best-practice-2026|主動式代理 AI]] 若預先抓取並呈現內容，就可能繞過活化先備知識的提取練習——學習者在收到答案之前，從未必須回想或整合自己知道的事。這是[[agentic-ai|代理式]] 教育最佳實務框架所辨識的六項教學風險之一，並直接連到[[cognitive-offloading|過度依賴]] 與「費力處理支持持久學習」的[[desirable-difficulties|合意困難]] 原則。
- **先備知識形塑卸載的模式，而不只是成果。** 在一項綜合寫作研究中，高知識、低卸載的叢集寫了 80% 的文章，而卸載最重的叢集僅 2%（平均 25.1 次提示），因此提示的數量追蹤的是先備知識，而不是努力（[[cognitive-offloading-llm-synthesis-writing|Poquet 等人（2026）]]）。
- **受益落差會複合。** 由於有生產力的 AI 使用取決於學習者已知的事物，先備知識較強的學生能更好地利用它，而新手最可能把它當成替代品——這是一種分布性風險，即使取用機會相等，也可能擴大成就落差（[[lodge-loble-cognitive-offloading-2026|Lodge 與 Loble（2026）]]）。
- **促發與活化作為設計。** [[genai-mindtool-generative-learning|GenAI 心智工具取徑]] 刻意「促發學習任務」，透過提示性問題、AI 生成的視覺素材與[[metaphors-and-analogies|類比]]（例如「你已經知道哪些關於生態系的事？」）來活化先備知識與好奇心，然後才引入新內容——示範的是提取與整合的路徑，而不是供應答案的路徑。
- **學生建模與記憶。** AI 系統日益對學習者的先備知識狀態與[[longitudinal-research|縱貫]] 記憶建模（例如把先備知識狀態與遺忘曲線納入家教記憶），促成建立在每位學習者已知之上的間隔複習與調適性複習。（[[nie-personavlm-long-term-personalization-2026|Nie 等人，2026]]）
- **一個個人化調適的槓桿。** 由於學習者的先備知識差異極大，調適必須針對個人調整——這是[[personalized-learning|個人化學習]] 與調適性[[scaffolding|鷹架]] 的核心論據：要與學習者實際的當前狀態相遇，而不是班級平均的假設。
- **先備知識是唯一調節調適性支持效果的學習者特徵。** 已掌握內容的學習者獲益更多（g = .74，95% CI [.42, 1.05]），未掌握的則為（g = .63 [.46, .80]），而兩者都受益，這符合[[adaptive-learning|調適性]] 撤除多餘協助的解釋，而不是專長反轉（[[gao-adaptive-support-collaborative-learning-meta-2026|Gao 等人，2026]]）。
- **一個從落差出發的框架。** 一套數學的[[bridging-instructional-design-framework-math|橋接教學設計框架]] 把缺失的教學準則、而非缺失的工具，當成問題所在，並依每項數位資源預期建立的先備知識來排序。

- **在委派之前先驗證基礎。** Soobedar de Villeneuve（2026）主張，AI 增強任務預設了課程很少驗證的先備知識，並把學生提交的作品與其理解之間的落差稱為能力落差。知識優先的排序要求在 AI 任務開始之前，先對任務所依賴的概念進行低風險檢核，形式例如簡短的口頭解釋、混合的閉卷與開卷任務，或附有註解的範例解題。這項提案是一個論證加上一個擬議的試驗，而不是已檢驗的介入（[[soobedar-de-villeneuve-knowledge-first-sequencing-2026|Soobedar de Villeneuve，2026]]）。

## 對實務的意涵

1. **先活化，再供應。** 設計 AI 互動時，先提示學習者提取並陳述已知，再提供新內容或答案——保住提取練習，而不是繞過它。
2. **為學習者的先備知識狀態建模。** 把學生建模與調適建立在估計的先備知識（及其迷思概念）上，而不是假設的一致性上，使個人化真正有回應性。
3. **浮現並處理迷思概念。** 當先備知識是錯的，它就會干擾；教學應引出並更正迷思概念，而不是在有瑕疵的地基上再加新內容。
4. **權衡摩擦的取捨。** 活化先備知識會加入合意困難（提取、整合），而 AI 消除摩擦的預設往往會抹掉它——這是一項必須刻意管理的張力，而不是讓自動化預設解決。

## 常見誤解

**「先備知識能預測誰做認知工作。」** 它預測成果比預測行為更可靠。在一項為期五天、**23 位國中家教**參與的教學中學習研究中，先前測驗分數並**未**預測家教產出知識建構回應的比例，而低先備家教仍投入於建立知識，而不是默認採取較省力的做法。誰投入有生產力的掙扎，並不單純是誰一開始知道得最多。

**「卸載是穩定的學習者特質，所以同一個學生到處都卸載一樣多。」** 它在任務內追蹤先備知識。在一項綜合寫作研究中，**高知識、低卸載的叢集寫了 80% 的文章，而卸載最重的叢集僅 2%**。因此卸載在很大程度上是對學習者已有什麼、任務要求什麼的回應，這使它成為設計變數，而不是性格變數。

**「先備知識較少的學生需要更多 AI 支持。」** 這正是最可能擴大落差的方向，因為測量到的卸載模式，把作者身分的流失集中在先備知識最薄之處。把工作供應給最沒有能力察覺替代的學習者，等於移除那個本可建立缺失知識的活動。

**「先備知識是課程無法改變的固定輸入。」** 它是新學習中權重最重的因素，這使建立它成為槓桿最高的任務，而不是背景條件——這也是為什麼領域知識本身就是介入，而不只是共變量。
