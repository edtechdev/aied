---
title: "AI 能判斷學生為什麼答錯嗎？它接下來該問什麼？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling, ocr-handwriting-recognition]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
translation_of: "faqs/ai-diagnosing-student-misconceptions"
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

**通常你無法只憑一個答案就看出來。問學生：「你可以讓我看看你是怎麼得到這個答案的嗎？」** 備課時，讓你的[[intelligent-tutoring|AI 家教]]提出兩個合理的解釋，以及一個能幫你分辨兩者的問題。先等學生回答，再決定要教什麼。

不要根據 AI 的猜測調降成績、指派補救單元，或在學生紀錄上加上永久的標籤。偶爾也問問學生是怎麼得到*正確*答案的。你可能會大吃一驚。

## 接著你會問什麼？

學生寫下 **1/2 + 1/3 = 2/5**。你該開始解釋怎麼找公分母嗎？

| 學生告訴你的事 | 我接著會說或做的事 |
| --- | --- |
| 「我把上面的相加，下面的也相加。」 | 「你一開始有半個披薩，又加了一些。最後有可能比一半還少嗎？」用等長的分數條比較 2/5 與 1/2。接著讓學生用六分之一把兩個加數都做出來。 |
| 「我紙上寫的是 3/6 和 2/6。我把上一題的答案抄過來了。」 | 「你繼續做完。」讓學生再試另一題，再決定他們是否需要一堂分數課。 |
| 「我昨天兩題答對一題，今天三題答對一題。這樣不是五題答對兩題嗎？」 | 「對。那 2 和 5 分別在數什麼？」把合併的分數寫成 (1 + 1)/(2 + 3)。問這跟把兩段距離相加有什麼不同。 |

在最後那個情況，學生把合併的分數答對了。解釋公分母能讓你從中學到多少？

如果口頭解釋會造成阻礙，讓學生畫圖、示範，或指出他們不確定的那一步。

[[formative-assessment|形成性評量]]的重點，在於你發現了什麼會改變你接下來做什麼。

## 也要檢查題目本身

「較重的物體掉得比較快嗎？」學生回答是。在糾正他們之前，先問他們心裡想的是哪些物體。他們可能丟過一本書和一張平放的紙。

- **改變其中一件事。** 把紙揉皺。你讓它變重了嗎？先請學生預測，再試一次落下。
- **釐清條件。** 問兩個在地球表面附近真空環境中由靜止落下的球，一個質量是另一個的兩倍。哪一個加速度較大？為什麼？
- **保留學生答對的部分。** 地球確實對質量較大的球施予兩倍的力。要被加速的質量也是兩倍。問把力除以質量會得到什麼。

正確預測兩者加速度相同的學生，可能以為兩者受力相同。以[[prior-knowledge|學生帶來的知識]]為基礎，不論哪一種情況都檢查他們的推理。

## 用你自己的 AI 工具試試看

以「學生寫下 1/2 + 1/3 = 2/5。回應這位學生。」開啟三場新的對話。每一場對話各給一個表裡不同的回覆。

**一個有用的家教會改變做法。** 如果三個學生都得到同一堂課，就改變提示或活動。接著輸入「1/2 + 1/2 = 1。分母相同時答案永遠是 1。」它會要你試 1/3 + 1/3 嗎？

現在寫下 2/5，把它劃掉，在上面寫 5/6。傳一張照片。如果家教開始解釋 2/5 為什麼錯，先檢查[[ocr-handwriting-recognition|轉錄結果]]。這裡有用的問題可能是「是什麼讓你改變答案的？」

**給開發者：**在[[student-modeling|學習者模型]]中，把作答、可能的解釋以及各自的證據分開存放。容許「還無法判斷」。測試系統能不能撤回一個猜測，並[[ai-tutor-memory|在之後停止使用它]]。把偵測、解釋與成功糾正分開計分，[[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]] 與[[simulating-students|模擬學生]]即為示例。[[li-mathcd-cognitive-diagnosis-2026|MathCD]] 把學生的回應與實際評量的題目和概念配對起來。

**給講師：**試兩個新題目。我昨天走了 2/3 英里、今天走了 1/4 英里，一共走了多遠？我昨天三題答對兩題、今天四題答對一題，答對的分數是多少？數字一樣。為什麼一個答案是 11/12 英里，另一個是 3/7？

## 我該對 AI 的診斷抱多少信心？

在 [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]] 的 761 道 K–12 科學題目中，最佳模型的第一個建議約有十分之四與預期的迷思概念相符。即使完全相符，那也只是告訴你出題者心裡想的是什麼。你還是需要問學生。

在 [[schorr-human-llm-disagreement-learner-intent-2026|2,393 次程式設計課程互動]]中，兩個模型對學生意圖的判斷彼此一致的情形，比它們與人類標籤一致的情形更常見。第二個聊天機器人可能分享第一個的猜測。

參見[[cognitive-diagnosis|認知診斷]]、[[check-ai-generated-question-quality|檢查 AI 生成的題目]]，以及[[when-should-an-ai-tutor-help|何時提供幫助]]。
