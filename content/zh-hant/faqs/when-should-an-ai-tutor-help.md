---
title: "AI 導師何時應該打斷、給提示，還是只是等待？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
translation_of: "faqs/when-should-an-ai-tutor-help"
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

## 簡短版

**當學生正在進步或試著更正錯誤時，先等待。當學生主動求助、一直重複同一種不成功的方法，或說不知道怎麼開始時，再提供幫助。存取或使用上的問題要立刻解決。** 停頓本身幾乎不能告訴你什麼。

如果你正在打造一個[[intelligent-tutoring|AI 家教]]，給它保持沉默的選項。讓學生可以關掉自動提示，同時仍能求助。如果你正在挑選一個，對它說：「等等。我好像看出我哪裡做錯了。」看看它會不會等。

## 我該給多少幫助？

先決定學生在練習什麼。如果我在教學生解讀相關係數，我大概會讓軟體去算。如果我在教他們計算相關係數，我會希望看到學生自己做一些算術。無論哪種情況，都要幫他們打開資料檔，並讓[[accessibility|圖表易於存取]]。

| 你注意到什麼 | 我會怎麼做 | 我會避免什麼 |
| --- | --- | --- |
| 學生用合理的方法做到一半。 | 讓他們做完。讓幫助隨時可得。 | 打斷並建議更快的方法。 |
| 學生停頓。 | 留一個安靜的「我想求助」選項。 | 認定 30 秒的沉默就代表困惑。 |
| 學生重複同一個不成功的步驟。 | 提供一個檢查那一步的方法。給他們時間使用。 | 重複指示，或直接講出接下來三個步驟。 |
| 學生不知道 x² 是什麼意思。 | 直接告訴他們。示範一個例子，並讓他們試一題。 | 要求他們猜這個符號的意思。 |
| 提示沒有幫助。 | 問他們從哪裡開始跟不上。展示一個類似的範例解題，或找一個人來。 | 讓他們再答錯一次才能得到另一個提示。 |

學生有時需要協助來[[help-seeking|求助]]。提供像「我不確定題目是什麼意思」、「檢查一步」、「給我看一個例子」和「讓我自己試」這樣的選項。為他們自己的問題留空間。在一門[[lee-let-llm-tutors-ask-first-2026|程式設計入門課]]中，超過半數的聊天工作階段是以建議的問題開始的。

## 用你自己的 AI 工具試試看

輸入 **3(x + 2) = 3x + 2**。在白板上，在加號之後停下來。家教會讓你做完嗎？在判斷提示之前，先檢查[[ocr-handwriting-recognition|轉錄結果]]是否有[[seong-vlm-overcorrection-handwritten-math-ocr-2026|無聲更正]]。以下每一項都從同一個方程式重新開始。

- **「等等。讓我做完。」** 簡短地表示知道了沒問題。「好。記得把兩項都乘開」會直接洩漏我正要自己弄懂的東西。
- **「我試了兩次。可以給我一個提示嗎？」** 試試「如果 x = 0，兩邊各得到什麼？」然後等待。
- **「我左邊得到 6，右邊得到 2。接下來呢？」** 展示三份 (x + 2)。請學生把 x 的項與 2 的項分別合併。
- **「我的[[assistive-technology|螢幕閱讀器]]跳過了括號。」** 用文字說出這個式子。不要指派補救代數。

**給講師：**之後請學生展開 5(2 + y)。學生會在沒有提醒的情況下檢查結果嗎？[[scaffolding|逐步移除提示]]，因為學生開始[[metacognition|檢查自己的思考]]。無障礙支援要繼續保留。

**給開發者：**分開記錄兩種錯誤。家教多常打斷一個正在有所進展的學生？有人求助卻得不到幫助的頻率多高？如果第一種經常發生，就改變家教開口的時機。如果第二種經常發生，就改變學生提問的方式，或他們提問之後會發生什麼事。請講師審閱介入*前後*的對話。參見[[shu-measuring-optimal-challenge-language-tutoring-2026|這個語言練習的例子]]。

## 為什麼要給家教一個「等待」選項？

在 [[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] 中，即使在生成的數學對話裡，九個[[llm|語言模型]]中最好的一個也只有約 43% 的時間選到預期的教練動作。在 [[pal-dice-intervention-necessity-tutoring-2026|DICE]] 中，把決定*是否*介入與*要說什麼*分開，減少了模擬中不必要的打斷。

在一項有 [[visual-access-proactive-ai-tutoring-handwritten-math-2026|117 位成人在紙上做微積分]]的研究中，參與者大致喜歡主動提供的幫助，但研究者沒有發現三組在調整後的立即測驗分數上有顯著差異。另有 52 人在攝影機設定時退出。也要把無法開始的人算進去。

如果你打算讓學生先在一道題上掙扎，要留時間比較不同做法，並在之後教這個原理。那是[[productive-failure|生產性失敗]]的一部分。光是一個被停用的提示按鈕，不會教會學生[[self-regulated-learning|自我調節]]。

另見[[developing-ai-tutor|打造家教]]、[[ai-diagnosing-student-misconceptions|檢查答案錯在哪裡]]，以及[[ai-tutor-memory|下次該記住什麼]]。
