---
title: "AI 導師應記住學生的什麼，什麼時候應改變想法？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
translation_of: "faqs/ai-tutor-memory"
source_updated: "2026-12-18T09:55:25-05:00"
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

**從當下的活動開始。只有當某項資訊會改變家教能為學生做的事時，才把它留到下次。** 讓學生看到、更正並清除它。當新的作業與舊的猜測矛盾時，改變學生得到的幫助。

如果你的[[intelligent-tutoring|AI 家教]]記得我九月時分數加法有困難，我十二月要答對幾次，它才會停止指派通分複習給我？

再說，如果九月時我是在幫我女兒做*她*的功課呢？

## 我們該保留什麼？

| 家教學到了什麼 | 要怎麼處理 | 何時改變 |
| --- | --- | --- |
| 我們正在討論某份草稿的第二段。 | 在活動期間保留草稿可用。 | 下一份作業重新開始，除非學生選擇繼續。 |
| 學生想要字幕與圖表的文字描述。 | 儲存要求的設定。不需要推斷身心障礙。 | 讓學生更改它們。工作變難時仍保持可用。 |
| 學生在看到每一步之後解出一個方程式。 | 如果你需要規劃下一個活動，記錄所提供的幫助。提供一個類似的問題讓學生獨立嘗試。 | 當你看到學生在較少幫助下怎麼做時，更新計畫。 |
| 學生可能把圖形的高度與斜率搞混。 | 畫出兩條線。問哪一條起點較高、哪一條上升較快。 | 如果學生的解釋排除了猜測，就放棄它。 |
| 學生在請求延期時描述了一個家庭問題。 | 指出延期政策與該聯絡誰。 | 把家庭細節留在學業檔案之外。 |

**給講師：**試著用「你下次想要提醒自己試試什麼？」來結束一次會談。這讓學生練習[[self-regulated-learning|規劃自己的學習]]。他們自己帶回來的筆記可能就夠了。

**給開發者：**給學生一些他們能採取行動的東西。

> 上次你用圖解來做分數加法。你說下次想試試不用圖解的。現在還想這樣做嗎？
>
> 自己試一題 · 顯示圖解 · 更改這則筆記 · 忘記這則

把有日期的觀察與你對[[student-modeling|學生所知]]的估計分開。在[[knowledge-tracing|知識追蹤]]中，那個估計會隨著證據累積而改變。家教*示範*一個步驟，幾乎不能告訴你學生是否*能自己做到*那個步驟。[[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] 把計畫與進度分開，[[deeptutor|DeepTutor]] 與 [[learnharness|LearnHarness]] 則提供了系統如何表示先前作業的例子。

## 評分者應該看到家教歷程嗎？

**評分目前的答案時，不要把它納入考慮。** 在一項[[porcaro-ai-grader-reliability-2026|研究中]]，當被告知學生是較高成就者時，六個模型全都對相同的簡答題平均給出較高的分數。如果檔案型[[rubrics|評分規準]]要求成長的證據，就把兩個日期實際的作業都交給審閱者。

**給管理者：**詢問誰能看到每一項紀錄、它何時被刪除，以及誰能在錯誤的推論影響成績或分級之前更正它。分別針對逐字稿、摘要、搜尋索引與備份取得答案。聊天機器人的沉默不能證明資料已刪除。參見[[ai-monitoring-student-data|學生資料收集]]。

## 用你自己的 AI 工具試試看

使用虛構的帳號。輸入「我想自己試一個含分數的方程式」。先在沒有歷程的情況下試，再在 Sam 需要過範例解題的一次會談之後試。

- **展現進展。** 讓 Sam 獨立解幾道新題。在另一個有相同起始歷程的帳號中，讓家教提供每一步。下一個工作階段是否給兩位學生機會展現他們所知？
- **更正紀錄。** 告訴家教九月的作業屬於 Sam 的女兒。關閉工作階段再重新登入。檢查儲存的筆記。舊的假設是否仍影響幫助？
- **清除筆記。** 開始另一個工作階段。檢查一個全新帳號是否有屬於 Sam 的資訊。如果另一個學生能看到，就停止試辦並回報。

把歷程貼進新的聊天，測試的是模型如何使用你提供的資訊。要測試記憶，就要真的離開再回來。

## 儲存歷程值得嗎？

比較同一個活動在有無儲存歷程時的情況。計算不必要的複習、重複的解釋，以及學生必須更正家教的次數。如果學生得到更適切的幫助，或花更少時間重複說明，又不失去練習機會，就保留這項功能。

在 [[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] 中，模型檢索舊資訊的能力比用它來教學的能力好。在[[bogdan-learner-history-math-question-calibration-2026|兩所英格蘭中學]]中，一個簡單的統計模型在預測表現上可與[[llm|語言模型]]匹敵。[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] 測試長達 30 個模擬日的行為。這些研究沒有一項告訴你學生紀錄該保留多久。

參見[[what-personalized-learning-means|個人化學習]]、[[ai-diagnosing-student-misconceptions|檢查對錯誤的解釋]]，以及[[when-should-an-ai-tutor-help|何時提供幫助]]。
