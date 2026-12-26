---
title: ICAP 框架
created: "2026-12-09T04:13:18-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/icap-framework"
source_updated: "2026-12-16T09:08:00-05:00"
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
connected_faqs: [designing-ai-into-learning]
foundations: [learning-design]
pedagogy: [active-learning, cognitive-psychology, collaborative-learning, learning-theories]
technology: [educational-nlp, learning-analytics]
confidence: high
connected_concepts: [active-learning, collaborative-learning, student-engagement, learning-analytics, constructivist, learning-design, metacognition, ai-literacy, human-in-the-loop-ai, limitations-in-aied-research]
connected_articles: [icap-cognitive-engagement-llm-agents, hingle-collaborative-ai-literacy-2025, interactive-learning-dashboards-engagement, multimodal-learning-genai, llm-facilitation-timing-online-discussions, adaptive-scaffolding-cognitive-engagement-its, cogevolution-student-cognitive-evolution-agent-2026, assessing-student-drive-framework-2025, tian-coders-disagree-icap-feedback-2026, krukowski-llm-cognitive-engagement-online-communities-2026, ding-learning-large-language-beyond-prompt-2026, gokcearslan-plagiarism-genai-icap-profiles-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **ICAP 框架**（互動—建構—主動—被動）—— 由 Michelene Chi 發展的認知投入分類法，把學習者行為分為四種知識改變模式，依認知投入由低到高排序：*被動*、*主動*、*建構*與*互動*。在 [[ai-education|教育中的 AI]] 中，ICAP 同時提供設計目標（打造能引發建構與互動投入、而非被動消費的工具）與評估視角（測量學習者與 AI 系統是否真的投入在較高的模式）（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）。

## 值得思考的問題

- 想想你上一次透過看影片或閱讀「學會」某件事。ICAP 框架會稱之為被動。相較於把內容解釋給別人聽，你從被動接觸中真正留下的是什麼？
- ICAP 把投入由被動、主動、建構排到互動。你用過的 AI 工具傾向讓學習者停在哪裡——而點過一輪適性練習，算真正的投入，還是只是活動？
- 最具後果的轉變是從主動到建構：生成解釋或新成品，而不只是應用知識。為什麼產出新的東西，可能是真正改變理解的那一步？
- 一項研究發現，人類專家在標記投入層級上遠優於 AI 模型。若自動系統系統性地低估投入，我們該如何看待由 AI 產生的「投入」指標？
- ICAP 顯示，一個替你回答的工具讓你保持被動，而一個提示與追問的工具則把你推向建構與互動投入。你會為你的學習者做哪一種設計選擇？
- 這個框架同時被用作設計目標與評估視角。你如何在自己的教學或設計中使用 ICAP，以判斷[[learners|學習者]]是真的投入，而不只是處於活動狀態？

## 引言

ICAP 立足於一個假設：*學習者做了什麼*，決定他們學到多少、以及學到什麼。Chi 的框架主張，當投入由被動推進到主動、建構、互動，知識改變的性質也隨之加深——從儲存、注意到把新知識與 [[prior-knowledge|先備知識]] 整合，再到透過對話共創知識。這使 ICAP 成為教育中 AI 的強大分析工具，因為那裡的核心設計問題，正是 AI 協助究竟支持還是取代了學習者的認知投入。

## 四種模式

| 模式 | 學習者行為 | 知識改變的性質 |
|------|------------------|---------------------------|
| **互動** | 與另一位學習者或代理對話，共同建構意義；例如為立場辯護、[[collaborative-learning|協作解題]] | 透過共同、互惠的活動共創新知識 |
| **建構** | 生成超出給定內容的新產出；例如自我解釋、比較、反思、繪圖 | 把新資訊與先備知識整合，產生新的理解 |
| **主動** | 操作或作用於材料；例如做筆記、畫重點、暫停思考 | 注意並儲存資訊，有時未經深度整合 |
| **被動** | 未見外顯行動地接收資訊；例如聽講、閱讀 | 儲存資訊，後續處理有限 |

## ICAP 在教育中的 AI

### 作為 AI 工具的設計目標

ICAP 重新框定了教育中 AI 的核心設計問題：一個*替*學習者回答的 AI 工具，會把他們留在被動／主動模式；而一個*提示、追問並[[scaffolding|提供鷹架]]*的工具，則能把學習者推向建構與互動投入。這使 ICAP 與 [[constructivist|建構主義]] [[pedagogy|教學法]] 以及 [[active-learning|主動學習]] 研究相一致。（[[multimodal-learning-genai|Varga-Atkins 等人，2026]]）（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）

### 作為 AI 代理的評估視角

ICAP 也可作為[[educational-measurement|測量]]框架。在一項研究中，研究者把 ICAP 延伸為 7 點量表，以刻畫協作對話中的認知投入，再比較受訓的人類標註者與 [[llm|LLM]] 標記（脈絡內學習、零樣本 [[prompt-engineering|提示]]，以及反思型代理）。人類的評分者間信度（kappa = 0.906–0.998）遠高於 LLM 標註（kappa = 0.541–0.609），凸顯了 ICAP 在 [[learning-analytics|學習分析]] 流程中自動化投入測量的角色——以及目前的限制。（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）

ICAP 也能描述一則回饋訊息對學生要求的認知需求（[[tian-coders-disagree-icap-feedback-2026|Tian 等（2026）]]）。然而應用到 AI 寫作回饋時，兩位編碼者僅在 κ = 0.48 上一致，而 27 個爭議中有 25 個落在主動—建構的界線上，涉及要求添加或解釋例子。該評分規準依措辭決定這些案例，而 ICAP 的判準問的是所要求的內容是已給定、還是必須由學生生成。

### 指引協作對話的促進

由於互動投入是 ICAP 最高的模式，這個框架有助於定位 AI 促進在 [[collaborative-learning|線上協作討論]] 中的價值。[[llm-facilitation-timing-online-discussions|關於 LLM 促進時機的研究]] 顯示，AI *何時* 介入討論，會形塑它究竟是支持還是打斷互動的知識共構——這是一項源自 ICAP 的提醒：自主的審核[[agentic-ai|代理]]需要被校準為類人的克制，而非過度熱切的促進。

### ICAP 與學習分析設計

ICAP 支撐了對淺薄「投入」指標的批判：點擊儀表板上的篩選器，是*主動*投入，而非*互動*投入。有效的學習分析設計會引出 [[self-assessment|自我評量]] 與雙向對話，而不只是展示資料——這項意涵直接來自 Chi 的框架。（[[interactive-learning-dashboards-engagement|Graf 等人，2026]]）

### 主動→建構的轉換是關鍵一步

雖然 ICAP 描述的是一個階層，對學習最具後果的轉變是從*主動*跳到*建構*模式（Chi & Boucher, 2023）。主動投入（把知識應用到相似但不相同的場景）為學習者做好準備，但真正讓他們有能力創造新知識的，是建構投入——生成解釋、摘要或新成品。這正是教育中 AI 的關鍵：一個把學習者留在主動模式的工具（例如點過一輪適性練習），可能看起來有生產力，卻從未把他們推進能產生持久理解的建構生成。刻意為主動→建構的躍遷提供鷹架的協作與素養導向介入，往往顯示最強的增益。（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）

「最強增益」那部分，是從框架推論而來，而不是該回顧所做的比較。其背後的九項研究回顧（2015–2023）計數有多少介入*納入*各模式（被動 9、主動 5、建構 7、互動 8），未報告依模式劃分的效果量，並指出沒有任何納入的研究只依賴單一模式，因此其中沒有任何部分能分離出主動→建構的躍遷（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）。排序是 Chi 的；該回顧所增添的是：實務者會組合模式，而不是從中挑一個。

一項為期 24 週、涵蓋 347 位 IELTS 考生在生成式 AI [[writing-education|寫作]]平台上的研究，編碼了 2,077 個[[feedback|回饋—修訂事件]]，發現了一個階層預測梯度的門檻。被動是最常見的模式，占 48.68%，互動最罕見，占 4.62%，然而包含學習者自行生成建構的剖面，每週增加 0.107 個分帶分數，而對照的被動主導組為 0.02；高互動（0.152）與主動—建構（0.131）在統計上無法區分（Δ = 0.021，Holm 校正後 p = .85）。在建構之上，模式不再預測成長：區分各剖面的，是誰產出了新的論證（[[zhang-genai-feedback-l2-writing-icap-2027|Zhang 等人，2027]]）。

### ICAP 作為 ITS 中的適性鷹架訊號

ICAP 的模式可操作化為*目標狀態*，讓 [[intelligent-tutoring|適性教學系統]] 依持續演變的 [[student-modeling|學生建模]] 從中選擇，以提供認知投入的鷹架。在一個教授邏輯的 ITS 中，[[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi 等人]] 在*主動*的「引導式」解題範例模式與*建構*的「錯誤式」範例模式之間動態選擇。在以 113 位學生比較貝氏知識追蹤（BKT）、深度 [[reinforcement-learning|強化學習]]（DRL）與非適性基線後，兩種適性策略都改善了後測表現——但方式不同：BKT 對低先備知識學生給出最大增益（幫助他們趕上），而 DRL 在高先備知識學生中產生最高的後測分數。這具體展示了：要有效*個人化*智慧個別指導的 ICAP 模式，取決於對學習者當前知識的建模——也沒有任何單一模式或適性方法適合每一位學習者。它把 ICAP 階層直接連結到 [[adaptive-learning|適性學習]] 與 [[knowledge-tracing|知識追蹤]] 設計。

### ICAP 作為生成類人代理的認知狀態模型

除了選擇任務模式，ICAP 也已被直接嵌入一個生成式教育代理的*認知模型*。[[cogevolution-student-cognitive-evolution-agent-2026|CogEvolution]] 建構一個以 ICAP 為基礎的「認知深度感知器」，把輸入映射為四個 ICAP 層級上的機率分布，並將此與演化啟發的狀態更新及 [[item-response-theory|項目反應理論]] 的[[cognitive-psychology|記憶提取]]融合，以模擬學生的認知演進（包括困惑→頓悟這類轉換）。消融實驗顯示，移除 ICAP 感知模組會使代理區辨淺層與深度學習的能力崩解——這是 ICAP 分類法能作為 [[simulating-students|模擬學生]] 之細緻內部認知投入測量的證據，而不只是外部的評估視角。

### ICAP 為反思性生成式 AI 互動的評量提供錨點

ICAP 對生成性、歷程層次投入的重視，已被那些評估學生*如何*以生成式 AI 學習的[[assessment|評量]]框架所採用。[[assessing-student-drive-framework-2025|DRIVE 框架]] 明確地把它核心的構念——與生成式 AI 輸出進行深度反思性互動——對齊到 ICAP 所指認為導向更深學習的那種生成性投入，並用它區分表面消費與對 AI 生成內容進行費力、反思性的再工作。這把 ICAP 定位為設計與測量有意義 [[generative-ai|生成式 AI]] 學習互動的理論錨點，而不只是追蹤使用量。

### ICAP 作為教學選項的有序選單

ICAP 也能排序*教學*，而不是學習活動。在一門大一[[cs-education|程式設計]]課程為期一學期的[[rct|隨機試驗]]中，四種教導學習導向生成式 AI 提示的方法被建構在遞升的 ICAP 層級上：被動的兩句提醒、被動的情境讀物搭配 [[worked-examples|解題範例]]、主動地從三個選項中選取每個提示成分，以及建構性的先選再寫並附[[ai-feedback-quality|自動回饋]]。分配到四種條件的 1,024 位學生，在提示品質上立即顯示增益，且隨設計層級單調上升，從提醒後的 8 個百分點到 39、45 與 51。六週後的期末後測仍維持同樣的排序（6、15、17 與 24 分）（[[xiao-brief-instruction-prompting-skills-2026|Xiao 等人，2026]]）。條件 3 與 4 沒有差異，因此建構的那一步買到的是持久性，而不是更大的立即增益。

作者們對推論很謹慎，而這份謹慎正是有用之處。各條件在時長（中位數 0.89 至 36.92 分鐘）與學生看到六成分框架的程度上也不同；控制作業時間後，差異基本上沒有改變，而時間並未預測延遲增益，但並未蒐集直接的操作檢核。因此，這四種條件最好被讀為具有真實成本的完整教學選項——一位[[teacher-role|講師]]實際面對的選擇——而不是同一個心理變項的四個孤立層級。這是比 ICAP 的排序假設更窄、卻更可用的主張。

## 對實務的意涵

1. **為較高的模式設計。** AI 工具應提示學習者生成、解釋與對話——建構與互動活動——而不是傳遞被動內容或扮演答案機器。（[[multimodal-learning-genai|Varga-Atkins 等人，2026]]）
2. **讓學習者跨越模式。** 有效的 [[ai-literacy|AI 素養]] 教學會讓學習者在多個 ICAP 層級投入——被動接觸、主動操作、建構生成與互動對話——並選擇符合學習目標的模式。（[[hingle-collaborative-ai-literacy-2025|Hingle 等人，2025]]）
3. **誠實地測量投入。** ICAP 為研究者與設計者提供共同詞彙，以區分真正的認知投入與單純的活動——這是對淺薄 [[student-engagement|學生投入]] 的矯正。（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）
4. **留意人與 LLM 之間的標註落差。** 若以自動系統編碼投入，其相對於受訓人類的系統性落差必須被納入考量。（[[icap-cognitive-engagement-llm-agents|Do 等人，2026]]）

任務設計，而不只是工具設計，決定了天花板。在 40 門[[higher-ed|大學]]課程、829 個編碼討論串中，對話屬建構或互動時所產出的成品，同儕對最終品質的評分略高（[[zhuang-dialogue-to-task-cognitive-engagement-2026|Zhuang 等人（2026）]]）。

## 常見誤解

**「ICAP 是替活動貼標籤的分類法。」** 它是帶有排序主張的設計與評估視角：被動、主動、建構與互動投入所產生的學習不同，因此「打造能引發建構與互動投入、而非被動消費的工具」是設計目標，而不是分類練習。只替一堂課貼上模式標籤、卻不改變學生做的事，並沒有應用這個框架。

**「作業時間或互動量可作為投入層級的指標。」** 量計的是活動，不是模式。捲動同時在不同意義上既是主動也是被動，而一位產生大量點擊的學生，可能仍然在接收而非建構。這個框架的價值恰恰在於：它區分了活動指標混為一談的各種投入。

**「AI 家教因為會對話，就自動產生互動投入。」** 對話是媒介，而不是模式。在一場系統提供每一項實質貢獻的對話中，學習者雖有互動介面，實質卻是被動的——這正是 [[student-engagement|投入文獻]] 所記錄的行為活動與認知投入之間的同一種混淆。

**「較高的 ICAP 模式總是更好。」** 它們成本更高，而這個排序講的是每單位相關處理的學習，而不是一堂課永遠該追求的目標。基礎流暢度可能需要主動的重複，建構工作才可能展開；錯誤在於停在那裡，而不是經過那裡。
