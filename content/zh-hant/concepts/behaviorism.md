---
title: 行為主義
created: "2026-12-09T03:55:14-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/behaviorism"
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
foundations: [learning-design]
pedagogy: [behaviorism, learning-theories]
technology: [adaptive-learning, generative-ai, intelligent-tutoring]
level: [higher ed]
confidence: medium
connected_concepts: [constructivist, cognitive-psychology, learning-design, adaptive-learning, intelligent-tutoring, feedback, formative-assessment, self-regulated-learning, agency, cognitive-offloading, learning-theories]
connected_articles: [ai-vocational-education-training-review, generativism-learning-theory, ccct-cooperative-learning-technique, wang-multi-agent-systems-learning-designers-2025, sequenced-ai-feedback-learning]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **行為主義** —— 一種學習理論，把學習視為由刺激—反應連結與增強所產生的可觀察行為改變，而不是內在心理狀態的改變。在[[ai-education|教育中的 AI]] 中，行為主義原則是反覆練習、立即回饋與適性步調等設計的基礎，這些設計主導了許多[[intelligent-tutoring|AI 家教]]與[[adaptive-learning|適性學習]]系統。([[ai-vocational-education-training-review|Deutscher 等人（2026）]])

## 值得思考的問題

- 行為主義把學習視為由刺激—反應與增強驅動的可觀察行為改變，而非內在心理狀態的改變。在閱讀之前，想想你自身過去的哪些教育經驗是建立在獎勵、重複與立即回饋之上？它們在什麼地方成功，又可能漏掉了什麼？
- 一項令人意外的發現是：即使教育論述擁抱豐富的建構主義理論，實際的 AI 實作卻以行為主義為主——反覆練習、立即回饋、適性步調。你認為為什麼行為主義機制在理論上退流行，實務上卻仍占主導？
- 這個領域提出警告：教育中存在一種「圖靈陷阱」——用 AI 複製人類教學，而不是擴增它。如果一套 AI 系統以正確答案與效率為最佳化目標，它可能在[[learners|學習者]]主動建構知識的過程中，悄悄地把什麼最佳化掉了？
- 行為主義設計被描述為對基礎流暢度——詞彙、算術、程式語法——很有效，但單獨用於高階、概念性或能動性學習時並不足夠。在你自己的學習中，哪裡用反覆練習型 AI 會有幫助，哪裡反而會有害？
- 這裡提出的設計問題不是行為主義「對不對」，而是一套系統的機制是否服務於學習目標。你要如何判斷一套 AI 家教的立即回饋、適性步調設計，是在建立真正可遷移的理解，還是只讓可觀察的表現看起來不錯？

## 引言

行為主義主張，學習是透過增強作用使刺激—反應連結強化或減弱的過程，而不可觀察的心智構念是對學習的糟糕解釋。它在教育上的應用遺產是**編序教學與反覆練習**：把內容切成小步驟呈現、引出反應，並立即增強正確答案。這些原則乾淨地對應到[[adaptive-learning|適性學習]]與[[intelligent-tutoring|AI 家教]]系統的機制——這些系統依學生的反應調整步調與難度，並提供立即回饋。

## 核心概念

- **學習是行為的改變。** 目標是表現上可測量的改變，而不是內化的理解。這使行為主義設計對流暢度、速度與正確率這類可觀察結果特別自然。
- **增強驅動學習。** 正確反應被增強、錯誤被更正，通常伴隨立即回饋——這是 AI 家教與反覆練習系統中無所不在的設計模式。([[ai-vocational-education-training-review|Deutscher 等人（2026）]])
- **小步驟，並以步調作為鷹架。** 教學被拆成漸進的單元，每一步都有回饋，類似適性系統安排練習順序的方式。
- **小步驟是一項設計假設，而一項針對步調的隨機試驗結果與這項假設相左。** 以 199 位美國[[higher-ed|大學生]]為對象，把回饋安排成先鼓勵、再提示、最後給答案的序列式回饋，學習效果比立即提供完整解答的回饋更差，儘管學生覺得序列式版本更有鼓勵性。情感上的收益被一條行為路徑抵銷——每項任務更多的重新提交——淨效果是學習更差（[[sequenced-ai-feedback-learning|Cao 等人（2026）]]）。
- **學習者在知識建構中大致是被動的。** 環境（或系統）結構化並獎勵反應；學習者的角色是回應，而不是建構意義——這與[[constructivist|建構主義]]的假設完全相反。

## 行為主義與教育中的 AI

### 行為主義設計主導實務

實證研究一再發現，實際的 AI 實作以**行為主義或認知取向**為主——強調反覆練習、立即[[feedback|回饋]]與適性步調——即使論述擁抱更豐富的理論。一份[[meta-analysis-systematic-review|系統性回顧]]檢視 AI 在[[vocational-education|技職教育與訓練]]（VET）中的應用，結論指出：VET 論述擁抱建構主義理論，實務上卻由**行為主義的 AI 實作主導**，並警告存在一種教育的「圖靈陷阱」，讓 AI 複製而非擴增人類教學。([[ai-vocational-education-training-review|Deutscher 等人（2026）]])

### 產出等價：當行為不再能證明學習

行為主義把學習定義為可觀察行為的改變，這使它成為最直接受生成式 AI 衝擊的理論：學習者現在可以產出一篇論文、一份分析或可執行的程式碼，與真正具備該能力者的作品難以區分，而作品原本正是用來證明該能力。可觀察的行為完全相同，學習卻可能沒有發生——這是[[generativism-learning-theory|生成主義]]稱為行為等價問題的失效模式。

表現與學習之間的落差並不新，但 AI 把它拉大了。在一項納入近一千名[[secondary-education|高中]][[math-education|數學]]學生的田野實驗中，無限制使用標準助理使練習表現提高 48%，而同一批學生後來在無輔助的考試上，分數比沒有用 AI 練習的同學低 17%；有[[guardrails|護欄]]的家教版本大致消除了這個落差（[[genai-performance-vs-learning|Yan 等人（2025）]]）。從行為主義的角度讀，這個教訓關乎[[educational-measurement|測量]]而非[[pedagogy|教學法]]：一套以產出為最佳化目標的系統，可以滿足該理論自身的學習判準，卻違背其目的。

### 與建構主義及能動性的張力

行為主義對反應與增強的重視，與[[constructivist|建構主義]]、[[self-regulated-learning|自我調節學習]]與[[agency|能動性]]的目標直接衝突。當 AI 系統以正確答案與效率為最佳化目標，它們可能無法充分支持學習者主動建構知識、批判性[[reflection|反思]]與自主決策。這正是[[constructivist|建構主義]]「名為建構主義、實為行為主義」模式所指出的同一個落差——也把行為主義連結到關於[[cognitive-offloading|認知卸載]]的爭論，以及當 AI 替學生做認知工作時的[[cognitive-offloading|過度依賴]]問題。

### 行為主義設計仍然適用的地方

行為主義原則仍很適合：
- **基礎技能與流暢度的建立** —— 重複與立即回饋能以可測量的方式提升自動化程度（例如詞彙、算術、程式語法）。
- **[[adaptive-learning|適性學習]]與[[intelligent-tutoring|AI 家教]]** —— 依賴逐步練習、由反應驅動的步調與立即回饋。([[ai-vocational-education-training-review|Deutscher 等人（2026）]])
- **低風險的[[formative-assessment|形成性評量]]** 與界定良好的領域中的反覆練習——目標結果可觀察，通往結果的路徑大致是程序性的。

設計問題不是行為主義「對不對」，而是一套 AI 系統的行為主義機制是否服務於*學習目標*——對程序性流暢度而言它們可以很有力；對高階、概念性或能動性學習而言，單靠它們並不足夠。

## 行為主義與「關於 AI 的教育」

行為主義也出現在學習者以 AI 為主題的接觸方式中。該理論是四種主導的[[learning-theories|學習理論]]之一——行為主義、認知主義、建構主義與連結主義——[[generative-ai|生成式 AI]] 正以[[prompt-engineering|提示]]促使[[teacher-role|教育者]]重新檢視這些理論。（[[generativism-learning-theory|Li 等人（2026）]]）它也在合作學習與設計情境中被引用，作為學習者被教導的理論背景的一部分。（[[ccct-cooperative-learning-technique|Tutal（2026）]]）理解行為主義，有助於學習者看清為什麼許多 AI 工具（以及建立在其上的產品）是為反應與增強而設計，而不是為了更深入的建構。

## 對實務的意涵

1. **讓機制對上目標。** 行為主義的反覆練習與回饋設計適合程序性流暢度與可觀察結果；單獨用於概念性、可遷移或能動性的學習目標則不合適。
2. **注意理論與實務的落差。** 研究者應檢視一套 AI 實作的行為主義機制，是在服務所宣稱的學習目標，還是悄悄複製「AI 作為答案機」的「圖靈陷阱」。([[ai-vocational-education-training-review|Deutscher 等人（2026）]])
3. **把行為主義與更豐富的鷹架配對。** 立即回饋設計在被嵌入更廣泛的[[scaffolding|鷹架]]與[[self-regulated-learning|自我調節學習]]情境時最有效，而不是單獨作為純粹的反覆練習。
4. **評估可觀察*與*可遷移的結果。** 行為主義的成功判準（速度、正確率）應以學習是否遷移與類化的測量來補充，依[[transfer-of-learning|學習遷移]]與[[research-methods-aied|研究方法]]的建議。

## 常見誤解

**「行為主義已過時，所以它對教育中 AI 的影響只是歷史註腳。」** 行為主義機制在理論上退流行，實務上卻主導——增強迴圈、連續答對計數、立即對錯回饋與精熟門檻，是大多數已部署系統的預設架構。一邊否定這個理論、一邊推出它的機制，是這個領域最普遍的矛盾，也意味著這項批判不是學術空談。

**「可觀察的行為改變就能證明學習。」** 這正是 AI 打破的地方。產出等價就是那個失效模式：當模型能產生系統所獎勵的行為，觀察到的反應就不再能證明行為主義據以推論的內在改變。行為主義設計的有效性，取決於「行為必須由學習者產生」這個假設；生成式 AI 移除了這個假設，卻沒有改變設計。

**「行為主義設計就是不如建構主義設計。」** 它們很適合特定目標——流暢度、事實回憶、程序自動化——在這些地方，立即回饋與重複確實是任務所需。錯的不是機制本身，而是使用一個其有效性條件（學習者必須產生反應）已悄悄不再成立的機制。

**「既然這個理論已被否定，建立在它之上的系統就可以只用結果來評判。」** 結果正是產出等價所敗壞的東西。一套系統可以回報極佳的行為結果，而學習早已轉移到別處；因此受行為主義影響的系統，比任何其他系統都更需要無輔助的測量。
