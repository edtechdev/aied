---
title: 專題式學習
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/project-based-learning"
source_updated: "2026-12-15T17:05:00-05:00"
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
pedagogy: [active-learning, collaborative-learning, project-based-learning]
technology: [educational-robotics]
level: [higher ed, k 12]
confidence: high
connected_concepts: [problem-based-learning, active-learning, experiential-learning, collaborative-learning, educational-robotics, game-based-learning, computational-thinking, higher-ed, pedagogy, arts-and-media-education]
connected_articles: [chen-pbl-pjbl-genai-meta-analysis-2026, pbl-structural-conditions-ai-2026, genai-counter-learner-groupthink-2025, bots-blocks-project-based-robotics-education-2026, game-based-gamified-robotics-education-review-2026, genai-literacy-training-teacher-education-dbr-2026, roboblockly-conversational-block-robotics-ct-2026, white-wu-robotics-ai-education-2026, educational-robotics-pathways-2026, tsingidou-ct-robotics-kindergarten-2026, creative-project-approach-ai-early-childhood-2025, spec-driven-development-ai-agents-sdpbl-2026, ai-ive-pbl-vocational-design-creativity-2026, alvarado-mendoza-project-learning-pathway-writing-autonomy-2026, li-genai-project-based-learning-ai-literacy-scoping-review-2027]
connected_faqs: [ai-help-hurt-collaborative-learning]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **專題式學習（PBL）** —— 一種主動、以學習者為中心的[[pedagogy|教學法]]，學生透過投入延伸性、真實世界的專題來學習；這些專題要求探究、問題解決，以及將知識應用於產出可觸及的成果。專題式學習強調學生的[[agency|自主性]]、協作與[[authentic-assessment|真實性任務]]，並廣泛搭配科技使用——包括[[educational-robotics|教育機器人]]與 AI——讓[[learners|學習者]]進行動手做、有意義的專題。它與純理論或講授式教學形成對比。

## 值得思考的問題

- 想想你上一次真正「從做中學」——建造、設計或創造出真實事物的時候。與你同一週聽過的一場講授相比，是什麼讓那段經驗留下來？這種差異可能如何轉移到學生學習 AI 或機器人的方式上？
- 專題式學習與問題導向學習經常被混為一談，但兩者不同：一個以產出可觸及的專題為核心，另一個以解決結構不良的問題為核心。在閱讀之前，你會如何區分兩者——而你的答案對課程該如何設計有影響嗎？
- 一項機器人研究以一個敏捷、橫跨整個學期的專題來處理「理論與實務的落差」。想想你自己的領域，學生所學與他們實際能做的之間的落差，通常在哪裡出現——而專題式取徑需要什麼才能彌補它？
- 專題式學習強調學生自主、協作與真實性任務。但學習者自我導向的準備度各不相同。如果你在沒有自我導向支持的情況下，把延伸性專題丟進教室，可能出什麼錯，而誰會受害最深？
- 研究中，專題式學習經常與遊戲化及教育機器人結合。依你的經驗，趣味／[[student-engagement|投入]]一定是深度學習的可靠代理指標嗎，還是一個得分漂亮的「遊戲」可能掩蓋淺薄的理解？
- 在繼續閱讀之前，問問自己：什麼具體證據會讓你相信，就某個特定學習成果而言，專題式學習確實勝過講授式教學——而在真實課程中蒐集這樣的證據有多難？

## 引言

專題式學習與[[active-learning|主動學習]]、[[experiential-learning|經驗學習]]、[[collaborative-learning|協作學習]]，以及[[constructivist|建構主義]]教學法密切相關。它對 AI 與機器人教育特別有價值，因為這些領域本質上是應用性的：學習者要透過在專題情境中建造與測試，才能最好地理解機器人、演算法與系統。專題式學習也培養[[computational-thinking|運算思維]]、問題解決與[[self-regulated-learning|自我導向]]。

專題式學習與[[problem-based-learning|問題導向學習]]密切相關但有所不同：兩者都以學習者為中心、由情境驅動，但問題導向學習以一個結構不良的*問題*為核心，其解答需要探究與知識建構；而專題式學習則以產出一個可觸及的*專題*或成品為核心。兩者經常被混為一談，而許多 AI 教育框架同時借用兩者（AI 時代的處理見[[problem-based-learning|問題導向學習]]頁面）。

### 專題式學習在研究中的樣貌

- **機器人專題：** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]] 提出一個敏捷、橫跨整個學期的專題式取徑，在應用性的[[cs-education|資訊工程]]學程中教授機器人，處理理論與實務的落差。
- **幼兒教育中結合 AI 代理的專題取徑：** [[creative-project-approach-ai-early-childhood-2025|Yang, Li and Lee (2025)]] 把專題式學習的基礎形式——專題取徑（Project Approach，Katz & Chard），一種對真實世界主題的延伸性協作探究——延伸進[[early-childhood-elementary-ai-education|幼兒教育]]。他們提出一套五步驟的**創意專題取徑**（Creative Project Approach），把[[agentic-ai|AI 代理]]與[[educational-robotics|機器人]]（編程機器人與生成式社交機器人）整合進專題，以培養幼兒的[[creativity|創造性學習]]。這五個步驟——辨識學習需求、促成[[teacher-role|教師]]引導的兒童–機器人互動、把 AI 置於情境中、校準自動化與創造性的平衡，以及評估成果——讓教師維持引導探究的促進者角色，把專題式學習定位為與最年幼學習者進行適齡 AI 使用的自然載體。
- **遊戲化耦合：** [[game-based-gamified-robotics-education-review-2026|一項系統性回顧]]發現機器人教育中的[[game-based-learning|遊戲化]]強烈偏好專題式學習（p = .009）。

針對此配對唯一的[[meta-analysis-systematic-review|三層次統合分析]]彙整 22 項對照研究（66 個效果量，2023 年 1 月至 2026 年 4 月），估計生成式 AI 支持的專題式學習／PjBL 具有大效果，g = 0.819，95% CI [0.655, 0.983]。然而作者的 PET-PEESE 敏感度分析把估計值降至 g = 0.378，因此標題數字應被理解為可能被高估（[[chen-pbl-pjbl-genai-meta-analysis-2026|Chen et al. 2026]]）。工具類型顯著調節了效果（QM = 14.301, p < .001）：直接使用通用聊天機器人得分 g = 0.970，而內建於課程平台、虛擬病人或代理的系統則為 g = 0.455——這顯示工具如何被嵌入比選擇哪個模型更重要。

- **AI 素養與共創設計：** 專題式學習是許多[[ai-literacy|AI 素養]]與[[teacher-education|師資培育]]介入的基礎，學習者在其中共創 AI 工具或資源。
- **學生作為大規模的代理設計者：** [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] 讓一門 700 人軟體設計課程中的 345 位[[undergraduate-education|大學生]]各自建構一個[[conversational-ai|對話式代理]]，向同儕解釋三種設計模式——A 部分是鷹架化的 Dialogflow CX 教學，B 部分是開放式設計任務。開放性是最大的正面主題（22.3%），而指示不清則居負面之首（23.7%），且知覺學習與測驗分數僅呈中度相關（r = 0.161–0.315）。對專題式學習的設計啟示是：學生自創的成品能把自我翻轉教室的所有權效益帶進 AI 工具情境，但這批探索性、無對照組的證據支持的是投入主張，而非因果上的優越性。
- **AI 代理支援的軟體專題式學習：** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka et al. (2026)]] 把搭配[[agentic-ai|AI 代理]]的規格驅動開發嵌入一門團隊式的大學軟體專題式學習課程，把專題結構化為調查、規劃、實作與審查階段，並搭配教師進行的理解檢核。
- **內嵌教學代理的沉浸式 VR 工作室：** [[ai-ive-pbl-vocational-design-creativity-2026|Jin et al. (2026)]] 為[[vocational-education|職業]][[design-education|設計教育]]提出 **AI-IVE-PBL** 模型，把專題式學習與一個 AI 賦能的沉浸式虛擬環境（[[virtual-and-augmented-reality|VR]] 頭戴裝置加上一個[[llm|LLM]] 支援的教學助理）配對。專題式學習對職業學習者慣有的限制——設備有限、情境難以複製、教師[[scaffolding|鷹架]]延遲——由沉浸感加上課堂當下的代理吸納，而該模型被陳述為一個五階段迴圈（探索、構想、建模、溝通、精修），每階段各有具名的行動者與成品，並由持續發展想法的對話驅動。在一項 12 週的準實驗（n = 63）中，該條件提升了設計能力與創造能力，也提升了認知與行為[[student-engagement|投入]]，但構想新穎性（創新思考）與情意投入沒有改變——這提醒我們，專題價值中設計特定的部分與構想性的部分並不會同步移動。
- **擾動計畫以測試理解。** 在一門 96 小時的軟體開發管理課程中，教師在每次短衝展示時提出一項未預告的需求，理由是一個無法在剩餘短衝中吸收轉向的團隊，尚未理解其[[agentic-ai|代理]]所建構的架構。作者稱這項變更請求是他們最有效的工具之一：生成一個可運作的系統很容易，圍繞突如其來的範圍變更進行重構則不然。這項檢核由短衝節奏本身承載，而非在成品完成後才追加，因此一個團隊在最終答辯前會遇到它七次（[[fontela-schenone-ai-tools-software-development-management-2026|Fontela and Schenone, 2026]]）。

專題式學習連結到[[active-learning|主動學習]]、[[experiential-learning|經驗學習]]、[[collaborative-learning|協作學習]]、[[educational-robotics|教育機器人]]、[[game-based-learning|遊戲式學習]]、[[computational-thinking|運算思維]]，以及[[higher-ed|高等教育]]／[[k-12]] 教學法。

- **專題式學習支持 AI 驅動的機器人學習。** [[educational-robotics-pathways-2026|Pathways 研究]]顯示，專題式的機器人＋AI 課程讓[[secondary-education|高中]]生透過投入真實世界實務、設計與遊戲性的創造表達來學習。

## AI 素養課程中的專題式學習

- **在 AI 素養課程中測量專題式學習。** Zhu 與 Kong（2026）以香港中學生與大學生的經驗為基礎，發展並驗證了一份 AI 專題式學習量表（AI-PBLS），並用它顯示知覺到的專題式學習透過 AI [[problem-solving|問題解決]]賦能與 AI [[ethics|倫理]]意識的中介機制，促進 AI 素養課程滿意度。該量表為[[research-methods-aied|研究者]]提供了一項經驗證的工具，而中介效果的研究發現強化了專題式學習作為一種載體的理由——它在[[ai-education|AI 教育]]中建立的不只是內容，還有信心與倫理推理。

### AI 時代結合數位敘事的專題式學習

- 專題式學習結合[[storytelling-in-education|數位敘事]]，為藝術與設計教育中的[[generative-ai|生成式 AI]]提供了一種教學回應。一項為期 15 週、426 位大學生參與的嵌入式個案研究，實施了一套 PBL-DS 框架，其中數位敘事作為主要方法，讓學生把地方文化遺產轉譯為情感共鳴的[[multimodal|多模態]]敘事，培養 AI 所欠缺的創造能力。

## 對實務的意涵
**給教師**

- 先寫好任務框構，再選工具。開放性是最大的正面主題（22.3%），指示不清則是最大的負面（23.7%），因此模糊之處正是結合 AI 的專題式學習實際失敗的地方。
- 把學習與滿意度分開計分。知覺學習與測驗分數的相關僅為 r = 0.161-0.315，因此一個開心的班級並不是被測量到的成果。
- 先考慮通用聊天機器人，再考慮客製平台。直接使用的通用聊天機器人彙整效果較高（g = 0.970），高於客製進課程平台、虛擬病人或代理的系統（g = 0.455）。
- 把 g = 0.819 當成上限。PET-PEESE 校正會將其下修，而 22 項研究、66 個效果量，對一項設計主張而言是很窄的基礎。

**給開發者**

- 調節效果的研究發現是一則產品警訊：把聊天機器人工程化進一個專屬環境，伴隨的是*較小*的彙整效果。請驗證客製化帶來的是學習價值，而非想當然耳的便利。
- 如果你要推出一個專題式學習模組，決定成果的功能是指示層，而不是模型。

## 常見誤解

- **「專題式學習的效果很大，所以結合 AI 的專題式學習也穩定地很大。」** 針對此配對唯一的三層次統合分析彙整了 **22 項對照研究（66 個效果量）**，估計出大效果，**g = 0.819，95% CI [0.655, 0.983]**——但 PET-PEESE 校正會將其下修，而且該估計描述的是所彙整的研究，而非一般的設計。
- **「客製化工具會改善成果。」** 工具類型顯著調節了效果（**QM = 14.301, p < .001**），而方向違反直覺：**直接使用的通用聊天機器人彙整效果較高（g = 0.970）**，高於**客製進課程平台、虛擬病人或代理的系統（g = 0.455）**。未加工的裸工具勝過工程化的工具，這反對「專門打造的產品是更好的採購」這種假設。
- **「學生覺得難的是開放性。」** 在學生知覺資料中，**開放性是最大的正面主題（22.3%）**，而**指示不清居負面之首（23.7%）**。學生歡迎自由，反對的是模糊——這個區分很重要，因為解方不同：更清楚的任務框構，而不是更不開放的工作。
- **「喜歡它的學生學得更多。」** 知覺學習與測驗分數僅呈**中度相關（r = 0.161-0.315）**。在此，滿意度與實測學習的關聯薄弱，因此一份正面的專題式學習評鑑本身，並不是學習目標已達成的證據。
