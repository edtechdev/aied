---
title: 駁斥文本
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/refutation-text"
source_updated: "2026-12-15T20:30:00-05:00"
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
pedagogy: [cognitive-psychology, learning-theories, metacognition, scaffolding]
technology: [generative-ai]
discipline: [science education]
confidence: high
connected_faqs: [addressing-common-misconceptions-ai-education]
foundations: [misconceptions]
connected_concepts: [pedagogical-patterns, misconceptions, scaffolding, metacognition, generative-ai, stem-education, physics-education, medical-education, collaborative-learning, intelligent-tutoring]
connected_articles: [ai-tutors-vs-tenacious-myths-personalized-dialogue-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, llms-misconception-collaborative-learning-healthcare-2026, chatgpt-inoculation-training-verification-2026, critical-genai-use-predictors, caeai-ai-companions-learning-over-performance-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **駁斥文本** —— 一種迷思概念矯正技術：文本明確陳述一個常見的迷思概念，直接加以駁斥，然後提出科學上正確的概念。駁斥文本源自[[science-education|科學教育]]的[[misconceptions|概念改變]]文獻，是一種已被證實、低技術門檻的介入方式，用來鬆動那些穩定、與直覺一致、抗拒一般教學的迷思概念。在[[ai-education|教育中的 AI]]中，駁斥文本日益以兩種方式被使用：作為 AI 介入（個人化對話、[[llm|LLM]] 生成內容）的**對照條件**，以及作為**AI 生成的內容**——由[[generative-ai|生成式 AI]]產出、用來矯正信念或為[[collaborative-learning|協作討論]]鋪陳的概念改變文本與迷思概念文本。

## 值得思考的問題

- 你是否曾用「直接給出正確答案」的方式「糾正」學生的錯誤想法，結果迷思概念後來又浮現？這個信念之所以存續，是因為它被主動持有，而不是因為資訊缺失。這如何重新框定「你的糾正為何失敗」這件事？
- 駁斥文本明確陳述迷思概念、加以駁斥，並提出正確概念——不同於只是呈現真理的標準說明文。為什麼把錯誤的想法說出口有助於改變它，而只教正確的想法顯然做不到？
- 關於個人化 AI 對話是否勝過靜態駁斥文本，研究結果並不一致：在一項研究中，互動式對話產生更大、更快的信念改變；在另一項研究中，精心撰寫的文本勝過經過提示的 AI 聊天。什麼可以解釋這些相互矛盾的結果，而這對「互動總是更好」告訴了你什麼？
- AI 現在能生成有效的駁斥文本，品質可與專家撰寫者匹敵，甚至能生成迷思概念來為結構化的同儕討論鋪路。刻意用 AI 生成的錯誤想法來教學，對你而言感覺有風險還是有生產力——而在什麼條件下你會嘗試？
- 駁斥效果似乎集中在高成就學生身上，並受知識論與[[metacognition|後設認知]]調節。如果這項技術對強者幫助最大，那麼對在混合能力課堂中使用它的[[teacher-role|教師]]，會產生什麼義務？
- 在你繼續閱讀之前，說出一個你目前對自己所教科目仍持有的迷思概念，並想像由你自己寫出那句明確的「錯誤」主張及其駁斥。這個練習對「寫好一段駁斥有多難」揭示了什麼？

## 引言

## 概念

駁斥文本建立在一項主張之上：迷思概念不只是知識的缺口，而是被主動持有、看似合理、自我強化的信念，會抗拒矯正——這是概念改變研究的核心論點。駁斥文本的運作方式是：把迷思概念明確化、指出它是錯的並解釋原因，然後以學習者能夠整合的方式提出正確概念。這不同於標準說明文，後者只是呈現正確資訊，並假定迷思概念會被置換。

在教育中的 AI 裡，核心發現是矯正的*形式*與*互動性*要緊。匯聚的證據（[[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett & Tangen 2026]]）顯示，靜態的教科書式駁斥能可靠地矯正信念，但**個人化、互動式的 AI 對話**能針對學習者的特定迷思概念，並在動機上吸引他們投入，從而產生更大且更快的信念減弱。然而這項優勢可能取決於情境與設計：在[[akdogan-heat-temperature-conceptual-change-thesis-2025|科學教育（Akdoğan 2025）]]中，結構良好的概念改變文本（專家撰寫*或*AI 生成）勝過經過提示的互動式 ChatGPT 對話——這意味著對話的設計（個人化 vs. 通用）與領域，決定了哪一種形式會勝出。

## 駁斥文本為何對教育中的 AI 重要

- **AI 作為矯正者。** [[conversational-ai|對話式 AI]][[intelligent-tutoring|家教]]能提供*個人化*的駁斥——即時把駁斥調整到學習者的特定迷思概念，這是預先寫好的文本做不到的。相較於靜態駁斥，這產生更強的立即信念改變與更高的投入／信心（[[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett & Tangen 2026]]），不過效果可能需要間隔強化才能維持。
- **AI 作為駁斥內容的生成者。** [[generative-ai|生成式 AI]]能產出品質可與專家撰寫匹敵的有效概念改變文本（[[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdoğan 2025]]），並能便宜地生成大量情境特定的迷思概念文本——讓原本取決於教育者經驗的迷思概念本位學習得以規模化（[[llms-misconception-collaborative-learning-healthcare-2026|Cheah et al. 2026]]）。
- **AI 生成的迷思概念作為學習資源。** 與其把 AI 生成的迷思概念視為有害，對它們進行結構化的同儕討論——一種協作式駁斥——可以促進概念改變與[[critical-thinking|批判性思考]]（[[llms-misconception-collaborative-learning-healthcare-2026|Cheah et al. 2026]]）。
- **補足迷思概念教育。** 駁斥文本是矯正概念性迷思概念的建議策略，而這些迷思概念正是學生對 AI 本身錯誤信念的基礎（見[[misconceptions|迷思概念]]與[[critical-genai-use-predictors|Hefter et al. (2026)]]）。

## 駁斥文本與相關技術的比較

駁斥文本是概念改變工具箱的一員，與[[metaphors-and-analogies|類比]]、矛盾事件及互動式對話並列。它的優勢是**可規模化、低成本、且已被證明有效**；限制是靜態文本無法適應學習者。AI 對話處理了適應性缺口，卻引入設計依賴（[[personalized-learning|個人化]]、提示品質），且在某些研究中並未優於精心撰寫的文本。因此駁斥文本與 AI 對話的關係是互補的：文本提供可規模化的可靠基準矯正；設計良好的個人化 AI 對話則提供更強、更快、更有動機性的矯正。

支撐這種設計依賴的兩項研究，差異不只在領域。Corbett 與 Tangen 隨機分派 375 位 19 至 78 歲的成人，並在單次三輪對話中針對每位參與者自己評分最高的迷思概念；對話相對於教科書式駁斥的優勢在第 10 天仍存在，但到兩個月時已經收斂（[[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett and Tangen, 2026]]）。Akdoğan 在安卡拉的 413 位十年級學生接受的是單次腳本化提示的會談，而非個人化會談，互動條件並未優於對照組，而專家撰寫與 AI 生成的文本則都優於對照組（[[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdoğan, 2025]]）。區隔這些結果的是個人化與保留期，而不是互動性本身；而衰退曲線才是實務上的發現：一次對話換來數週的矯正，而不是持久的信念改變。

## 主要研究主題

- 個人化 AI 對話是否勝過靜態駁斥文本，以及在什麼條件下。
- AI 生成的駁斥／概念改變文本是否達到專家撰寫的品質。
- 使用 AI 生成迷思概念，以進行協作的、迷思概念本位的學習。
- 學習者特徵（成就、知識論、後設認知）在調節駁斥效果上的角色。
- 以間隔強化維持互動式駁斥的初期優勢。

## 對實務的意涵

對教育者而言，駁斥文本仍是矯正頑固迷思概念的可靠、低門檻方式。對整合 AI 的人，證據建議：(1) 用 AI 來*生成*可規模化的有效駁斥／概念改變內容；(2) 在可行時，透過個人化 AI 對話傳遞駁斥，以獲得立即更強的投入與信念改變。接著 (3) 預期 AI 生成的迷思概念在運用結構化討論加以面對時，具有教學上的用處，並 (4) 為學習者而設計——增益偏向較強的學生，且取決於知識論與後設認知，因此[[scaffolding|鷹架]]與後續跟進很重要。

## 常見誤解

**「矯正迷思概念就是呈現正確答案。」** 若是如此，迷思概念就不會在教學後存續，但它們經常如此。迷思概念不是缺口，而是被主動持有、抗拒一般教學的信念：已經有一套可用解釋的學習者，不會把新的解釋當成替代品接收，而是當成一個競爭的主張，並且往往丟棄較不熟悉的那一個。

**「駁斥文本只是在正確資訊前面寫『這是錯的』。」** 結構要緊——迷思概念必須以學習者持有它的方式陳述、被直接面對，然後才被置換。赤裸的糾正所指名的信念，可能被學習者當成自己主張的稻草人版本而拒絕；這就是為什麼駁斥必須重現他們的直覺，而不是那個整理乾淨的版本。

**「關於正確概念的更多資訊就能解決抗拒。」** 正確資訊的量，正是已經失效的那一種介入。概念改變要求把學習者既有的模型明確化並使其顯得不足，這是與補充證據不同的教學動作。

**「迷思概念與單純的無知需要同樣的補救。」** 它們需要不同的補救：無知透過提供知識來處理，而迷思概念必須先被鬆動。把後者當成前者，正是一堂講得很清楚的課仍可能讓學生原本的模型原封不動的原因。
