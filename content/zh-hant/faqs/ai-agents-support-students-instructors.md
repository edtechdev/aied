---
title: "AI 代理如何支援學生與講師？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/ai-agents-support-students-instructors"
source_updated: "2026-11-18T15:25:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: faq
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, future-directions-aied]
connected_podcasts: [pedagogical-agents-textbook-that-watches]
weight: 66
audience: [instructors, learners, administrators]
foundations: [agentic-ai, ai-literacy, cognitive-offloading]
technology: [human-in-the-loop-ai, intelligent-tutoring, pedagogical-agent]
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

一場廠商演示跑了四十分鐘。代理讀了教學大綱、起草下週的小考、標出三位沒打開讀物的學生，還提議寄信給他們。你的教務長希望這個月底前做出授權決定。

[[agentic-ai|代理]]會規劃、呼叫工具、保有脈絡、把工作拆成子任務，並在跨回合之間調整，這些都超出[[conversational-ai|聊天機器人]]所能做到的範圍。由此打開的學生端與講師端角色是真實的。但證據並沒有顯示更多自主性會帶來更多學習：在本文唯一的正面對決研究中，代理與聊天機器人打成平手。把自主性放在有人會檢查產出的地方，把規劃留給學習者，並用你自己的[[rubrics|評分規準]]去評教學品質。

## 簡短版

**1.** 先說清楚工作，再談產品。

**2.** 從講師端開始，那裡本來就有教師在檢視成果。

**3.** 把新增的自主性當成成本，直到證據顯示並非如此。

**4.** 把規劃與判斷留給學習者，因為那正是作業要建立的能力。

**5.** 用你的評分規準替代理打分，並在試辦結束前排定一次無輔助檢核。

## 先挑工作，再挑代理

[[agentic-workflows-education|教育中的代理式工作流]]指出四項反覆出現的能力：反思、規劃、工具使用與多代理協作。每一項在帶來可能性的同時也增加成本，包括[[explainable-ai|可解釋性]]、協調、[[trust-calibration|信任]]、延遲與監督。

學生端的角色，從[[adaptive-learning|適性]]家教與讀書規劃，到[[formative-assessment|形成性]]回饋、引導式[[problem-solving|問題解決]]與練習題生成，再到先備條件建議與反思性的[[metacognition|後設認知]][[prompt-engineering|提示]]。講師端的角色涵蓋教材開發、[[automated-question-generation|出題]]與驗證、回饋分流、課程[[learning-analytics|學習分析]]、[[learning-design|教學設計]]、資源檢索，以及調度專門的子代理。

其中兩項在早期比較安全，因為兩者產出的成品都會先由人讀過，才到學生手上：搭配驗證器的出題工具，以及由教師編輯的草稿。

## 從人本來就會檢查成果的地方開始

[[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]] 是第一個針對即時家教中人類—AI 系統的[[rct|隨機對照試驗]]，它把資深家教的推理轉成即時指引，交給新手家教，涵蓋 900 位家教與約 1,800 名學生。有機會使用此系統的家教，其學生精熟主題的機率高出 4 個百分點；在評分最低的家教身上，這個差距上升到 9 個百分點，其學生的表現追上了對照組中評分較高者的學生。成本約為每位家教每年 \$20，而對 550,000 則以上家教訊息的分析顯示，家教從直接給答案轉向提出引導性問題。這是 AI 在增補[[teacher-role|教師]]，而不是取代。

代理並沒有教學生。它是在對話進行中餵資訊給人，由人決定要說什麼。有人在迴路裡，加上成果離工作本身很近，正是這個結果能移植到另一門課的原因。

## 不要假設更多自主性就能買到更多學習

[[ilieva-agentic-genai-higher-education-2026|一項針對電子商務課程 130 名學生的研究]]發現，[[generative-ai|生成式 AI]] 聊天機器人與代理在學習與[[personalized-learning|個人化]]上都優於傳統[[online-teaching-and-learning|線上學習]]，但聊天機器人與代理之間沒有顯著差異。自主性增加了，在這些指標上卻沒有增加價值。

該研究的框架把代理視為有界、受人監督的學習夥伴，目標、檢查點與最後決定都留給人。[[beyond-agent-label-agentic-ai-governance-2026|《Beyond the Agent Label》]]把它變成一條[[governance|治理]]規則：自主性不應超過證據的成熟度，也不應超過可問責的人類控制強度；而證據在成品層級的成果上最強，在持久的[[learning-gains|學習]]與[[equity-in-ai-education|公平性]]上最弱。

學習者端的風險方向相同。一個替學生規劃與監控的代理，會拿走建立[[self-regulated-learning|自我調節]]的練習，並招來[[cognitive-offloading|認知卸載]]。[[agentic-ai-pedagogical-best-practice-2026|最佳實務指引]]要求刻意製造摩擦、會逐步退場的[[scaffolding|鷹架]]與[[human-in-the-loop-ai|人類監督]]。[[desirable-difficulties|有益的困難]]有實際案例。在所回顧的研究中，會與薄弱設計爭辯的建設性衝突代理改善了設計成果。[[simulating-students|模擬同儕]]支援[[collaborative-learning|協作學習]]與[[socratic-method|蘇格拉底式]]追問，而[[medical-education|臨床]][[simulation|模擬]]讓學習者能在犯錯代價低的地方演練。

對任何一種的檢驗都是：工作階段結束後，學生能做到哪些原本由代理代做的事？把判斷交出去，學生就少了使用判斷的[[agency|練習]]。

## 用你自己的判斷檢核代理

[[zhang-platform-scores-miss-ai-teaching-agents-2026|八個部署於一套醫學課程的 AI 教學代理]]，在平台產生的分數與獨立的專家評分規準下，排名不同。平台排名第三的代理，在教學品質上敬陪末座。平台分數反映的是學生表現，而學生表現變動的原因，往往與教學無關。

要問一個儀表板數字在算什麼、它背後的評分規準是誰寫的，以及低分在學生作品裡會長什麼樣子。[[pedagogical-safety|教學安全]]應該放在同一場審查裡，因為一連串[[pedagogical-agent|代理]]會讓人很難說出：答案出錯時，該由哪個元件負責。

## 為關閉做好規劃

隨機對照試驗顯示，短期的 AI 輔助可能壓低日後無輔助的表現，而撤除之後的那段期間——[[cognitive-washout-ai-skill-decay-2026|認知沖刷]]——幾乎完全沒有被測量。一份涵蓋 474 項研究的[[meta-analysis-systematic-review|範疇回顧]]發現，研究集中在[[higher-ed|高等教育]]、[[stem-education|STEM]]、短期設計與文字型家教，只有少數明確以教育理論為基礎。授權結束就結束的試辦，量到的是錯誤的觀察窗。

## 行政人員常搞錯的地方

代理是升級版的聊天機器人，所以升級應該反映在成果上。在那項 130 名學生的比較裡，兩種 AI 條件都勝過線上學習，彼此之間卻誰也沒贏。

儀表板排的是教學品質。它排的是學生表現，而八個代理產生的排名，把第三名與最後一名相對於專家評分規準對調了。

自主性是要買的功能。比例原則要求的方向相反，而證據最薄的地方，正是自主性最大的地方。

普及取用能縮小公平差距。有能力代理系統的取得不均，反而可能擴大差距，而代理會大規模複製訓練資料中的偏誤。

## 你會聽到的反駁

**「學生只會讓它代做。」** 有些人會，而架構決定這件事有多容易。替學生規劃與起草的代理會招來這種用法。要求先嘗試、再提問的代理則不會。

**「廠商的評估說它有效。」** 問那個數字在算什麼。如果是平台測得的學生表現，它測學生和測代理一樣多。

**「在一條鏈裡，沒有人說得出哪個代理該負責。」** 對目前多數部署而言確實如此。為整條鏈指定負責人、記錄哪個元件產出哪個輸出，並在任何東西進入學生紀錄之前保留一個人工檢查點。

## 這週可以做什麼

**1.** 在下一通廠商電話之前，用各一句話寫下工作，以及你將據以評判的成果。

**2.** 拿十份真實學生作品，用你的評分規準替一個代理的產出打分，並把分數留著。

**3.** 在試辦計畫裡加一項有日期、有負責人的無輔助任務。

## 接下來讀什麼

[[developing-ai-tutor]] 從目標到協助階梯，涵蓋面向學生的建構；[[evaluating-ai-interventions-methods]] 涵蓋那東西到底有沒有效。[[intelligent-tutoring|智慧家教]]與[[ai-literacy|AI 素養]]提供這些建議所預設的設計詞彙。
