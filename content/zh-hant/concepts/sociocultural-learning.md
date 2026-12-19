---
title: 社會文化學習
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/sociocultural-learning"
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
foundations: [agency, human-ai-collaboration]
pedagogy: [constructivist, learning-theories, scaffolding, sociocultural-learning]
technology: [generative-ai]
confidence: high
connected_concepts: [scaffolding, constructivist, learning-theories, activity-theory-aied, situated-learning, distributed-cognition, metacognition, agency, generative-ai, human-ai-collaboration, desirable-difficulties, adaptive-learning, human-in-the-loop-ai, k-12, intelligent-tutoring]
connected_articles: [youth-enter-chat-llm-student-talk-2026, generative-ai-mediational-agent-sociocultural-2026, golrang-propact-pair-programming-2026, finkelstein-principled-ai-education-2025, stanford-evidence-base-ai-k12-2026, young-people-learning-generative-ai-rapid-review-2026, ai-cognitive-partner-co-regulation-learning, chatgpt-hints-human-tutor-learning-gains-2024, adaptive-scaffolding-contingency-comet-tutor-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **社會文化學習** —— 根源於 Vygotsky 的[[learning-theories|理論群]]，主張學習與發展透過社會參與而產生，並由文化工具、語言以及與更有知識他者的互動所中介。認知分布於人、人工製品與環境之間，而非僅存在於個體之中。在[[ai-education|教育中的 AI]] 中，社會文化理論框定[[generative-ai|生成式 AI]] 如何作為一種新型的*中介代理*——既是中介活動的工具，也會產生對互動有情境敏感性的貢獻——並框定[[scaffolding|鷹架]]、最近發展區（ZPD）、學徒制與實踐社群的設計。見 [[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等人，2026]]。

## 值得思考的問題

- Vygotsky 的最近發展區，是一個人獨力所能完成之事，與在協助下所能完成之事之間的落差。回想一次恰到好處的提示讓你完成了獨力做不到的事——是什麼讓那份協助有效，而它又可能在什麼時候透露太多？
- 人類思考被語言、書寫這類文化工具所「中介」，而這些工具重新組織了我們推理的方式。如果這是真的，我們該如何看待 AI [[conversational-ai|聊天機器人]] 這種新型思考工具——而它可能如何改變「知道」的意義？
- 社會文化理論主張，認知分布於人、人工製品與環境之間，而非存在於個別頭腦之中。這與你實際完成事情的經驗相符嗎？如果它成立，對設計學習意味著什麼？
- 如果學習先發生在人與人之間、之後才發生在個體內部，那麼一個讓學生主要與機器互動、而非與同儕或更有知識的人類互動的 AI 導師，風險何在？
- 你會如何決定 AI 導師該給多少支持，才能讓學習者往前推進，而不只是把答案交出去？

## 引言

## 概念

社會文化理論（Vygotsky, 1978; Luria; Leontiev）主張，高階心智功能透過參與文化組織的活動而發展。不同於把學習單獨定位於個體資訊處理的論述，社會文化觀點強調：

- **中介是根本的。** 人類以文化工具並透過文化工具思考——語言、書寫、圖表、[[ai-technologies|技術]]——這些工具重新組織他們推理、記憶與解決問題的方式（Wertsch, 1991）。這些工具不只是傳遞資訊；它們重塑認知與參與。
- **學習是社會性的。** 高階心智功能首先出現在人與人之間（主體間地、在互動中），之後才在個體內部出現。學習透過與[[teacher-role|教師]]、同儕及社群的參與而產生——在[[scaffolding|鷹架]]、學徒制與穿越 ZPD 的移動等過程中。
- **[[distributed-cognition|認知是分布的]]。** 認知工作散布於人、人工製品與環境之間（Hutchins; Clark & Chalmers; Pea），而非侷限於個體心智。[[distributed-cognition|分散式認知]]、[[situated-learning|情境學習]]與實踐社群延伸了社會文化這條支線。

## 最近發展區（ZPD）

ZPD（Vygotsky）是[[intelligent-tutoring|AI 個別指導]]中最廣泛應用的社會文化概念：它是學習者獨力所能完成之事，與在協助下所能完成之事之間的空間。當教學瞄準這個區時，學習最有效——難到足以推動發展，又有足夠支持以取得進展。它是[[scaffolding|鷹架]]的理論基礎：一種臨時、可調整、並隨能力成長而撤除的支持。在教育中的 AI 情境裡，ZPD 框定了核心設計問題：一個[[intelligent-tutoring|AI 導師]]該提供多少支持，才能讓學習往前推進而不被直接送出答案——見 [[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]]。

機器製造的協助也能落在這個區之內。在一項涵蓋四門[[math-education|數學]]科目、274 位[[adult-learning|成人學習者]]的隨機研究中，ChatGPT 生成的詳解提示帶來 17.00% 的前後測進步，對照無提示組的 1.85%，而由人類導師撰寫的提示則為 11.62%；兩種協助條件在統計上無法區分（[[chatgpt-hints-human-tutor-learning-gains-2024|Pardos 與 Bhandari，2024]]）。錯誤率為這項等效性設下限定：32% 的生成提示未通過品質檢查，直到自我一致性[[prompt-engineering|提示]]把該比例在三門代數科目降到接近零、在統計學降到 13%。一個三次裡錯一次的更有知識他者，仍然是一個中介代理，這正是為什麼機器的貢獻必須先被檢查，學習者才能據以建構。

## AI 教育中的社會文化學習

社會文化理論以幾種不同的方式形塑 AIED [[research-methods-aied|研究]]：

- **AI 作為中介代理。** 生成式 AI 讓社會文化理論中「中介手段」與「社會互動」的區分變得複雜：它既中介活動，*也*產生具情境敏感性、有條件的貢獻來形塑互動，卻不具備意向性、社會成員身分或問責性。Warschauer、Tate 與 Ritchie（2026）提出*中介代理*作為混合範疇，並推導出以人為先的參與習慣（人類認知的優先性、有目的的[[student-engagement|投入]]、監督的能動性、知識警覺、反思性的[[self-regulated-learning|自我調節]]），以保住[[agency|學習者能動性]]。（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等人，2026]]）

- **對 AI 調節角色的階段敏感說明。** [[ai-cognitive-partner-co-regulation-learning|人—AI 共同調節的發展框架]] 賦予 AI 四種角色——鷹架、後設認知支持、外部記憶與決策夥伴——並依階段安置：[[early-childhood-elementary-ai-education|幼兒期]]的結構化外部調節、兒童中期與青春期的[[metacognition|後設認知]]夥伴，以及成年期複雜認知上的協作者。
- **依 ZPD 校準的鷹架。** [[intelligent-tutoring|AI 導師]]應動態校準協助，使其落在每位學習者的區內。[[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]] 顯示，依學習者程度調整的導師優於通用協助；[[adaptive-learning|適性學習]]與 [[golrang-propact-pair-programming-2026|Golrang 等人（2026）]] 透過調整難度與提示來操作化 ZPD；而像 [[finkelstein-principled-ai-education-2025|Finkelstein（2025）]] 這類有原則的框架則主張，支持應隨能力成長而撤除。
- **離開該區的訊號是「針對的目標」，不是「深度」。** 一個會依各決策點升階與褪除支持的導師，在關於*另一個*決策的回合之後，有 65.0% 的時間作出讓步，這是針對受支持決策之回合的兩倍，而回覆的深度並未決定結果的排序（[[adaptive-scaffolding-contingency-comet-tutor-2026|Hou 等人（2026）]]）。褪除假設的是一個會回應的學習者：採用率從第一次提問後的 37.0% 降到第三次後的 21.8%，所以沉默不是準備好的證據。
- **第四個區：模型知道什麼。** [[scan-framework-task-assignment-generative-ai-2025|Tsim 與 Gutoreva（2025）]] 延伸的是 Vygotsky 的圖示，而不是個別指導迴路，在 ZPD 中加入一個「[[generative-ai|GenAI]] 已知」區。他們讀出四個子區，用來分類一項任務該交給什麼：替代（沒有任務特定知識，因此由模型的一般能力承擔）、輔助（部分知識，予以增強）、互補（知識足以監督模型的輸出）、不可協商（知識足以獨力完成，因此委派增益有限）。[[scaffolding|鷹架]] 被表達為任務分派而非提示遞送，而一個由即時評估、[[reflection|反思]]與學習構成的[[metacognition|後設認知]]迴圈，才是讓任務隨時間在子區之間移動的機制。
- **學徒制與社群。** 社會文化思想支撐認知學徒制、示範、教練與褪除；實踐社群把學習框定為朝向更充分參與社群實踐的移動。
- **文化與[[governance|制度]]脈絡。** 與[[constructivist|建構主義]]相鄰的社會文化支線強調，文化向度形塑什麼算作知識、誰是權威，以及努力意味著什麼——見[[young-people-learning-generative-ai-rapid-review-2026|雪梨 PreK-12 快速回顧]]的學習者—脈絡—文化框架。

- **驗證話語測量，需要話語被測量的那些年輕人。** 以四位焦點學生重新脈絡化話語動作的定義，使 [[llm|LLM]] 分類的 F1 在 Claim 上提高 +0.104、在 Question 上提高 +0.23，而學生自己的詮釋偏離了成人與模型的框架——這是文本分類的結構性限制，不是資料量的問題（[[youth-enter-chat-llm-student-talk-2026|Santos-Deonizio 等人（2026）]]）。

## 與認知負荷及後設認知的連結

社會文化這條支線與[[cognitive-load-theory|認知負荷]]理論緊密耦合（支持應管理負荷，卻不該消除有生產性的努力），也與[[metacognition|後設認知]]緊密耦合（身處該區的[[learners|學習者]]會主動監控並調節自己的理解）。[[stanford-evidence-base-ai-k12-2026|Walker 等人（2026）]] 綜合 [[k-12|K-12]] 證據指出，AI 工具在讓學習者留在 ZPD、而非替他們回答時效果最好，而[[human-in-the-loop-ai|人在迴路中]]研究則處理[[human-ai-collaboration|人類與 AI 的支持]]如何共同界定學習者的區。

- **生成式 AI 作為中介代理（2026）：** 援引 Vygotskian 的中介概念，一篇理論論文主張把生成式 AI 重新框定為*中介代理*，而不只是工具／中介手段——它主動參與學習活動，模糊了社會文化理論核心的「工具 vs. 社會互動」界線（[[generative-ai-mediational-agent-sociocultural-2026|Warschauer 等人，2026]]）。這把生成式模型定位為共同參與者而非被動工具，對中介、[[agency|能動性]]以及學習者—AI 關係在[[learning-sciences|學習科學]]中如何被理論化，都有意涵。

## 實務意涵

- 講師可以在學生據以建構之前，檢查 AI 生成的提示是否有誤，因為在加入自我一致性提示前，有相當比例未通過品質檢查。
- 教學設計者可以依學習者的回合所瞄準的目標、而非依回覆長度，決定何時淡出支持，並避免把安靜的學習者讀成準備好繼續。
- 教師發展者可以依家教是否隨能力增長而撤除支持來評判它，與它所產生的增益並列。
- 課程設計者可以在決定哪些工作可由 AI 承擔前，把任務分入替代、輔助、互補與不可協商四個區，並隨學習者技能增長而重新檢視這個分類。
- 教師教育者可以教導人類優先的習慣，例如監督性能動性、認識論警覺與反思性自我調節，使學習者指導工具而不是順從它。
- 研究者可以在定義談話動作時，讓其談話被編碼的年輕人參與，並報告學生的詮釋在何處與成人及模型的框架分歧。

## 常見誤解

**「社會文化理論談的是學習中的社會因素，作為個體認知的補充。」** 更強的主張是：認知**分布於人、人工製品與環境之間**，而非存在於個別頭腦之中。依此觀點，AI 不是加在學習者認知之上的外部助手；它是認知所運行的那個系統的組成部分，而這改變了該測量什麼。

**「如果認知是分布的，個別評量就測錯了東西。」** 它改變的是詮釋，而不是取消測量。[[assessment|評量]]捕捉到什麼，取決於當時系統中存在什麼，這正是有協助與無協助的表現會分歧的原因——它們是對不同配置的測量。

**「在一個群體裡加一個工具，只會改變群體的效率。」** 它改變的是分工，而分工正是這個理論所分析的單位。一個把多數問題都轉給代理的群體，即使輸出沒變，也已經重新分配了認知工作。

**「分散式認知意味著個人不重要。」** 它意味著個人的貢獻無法只從個別表現讀出；分析的單位是活動系統，而不是孤立的人。
