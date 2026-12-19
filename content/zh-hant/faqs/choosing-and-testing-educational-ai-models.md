---
title: "如何用基準測試來選擇和教育 AI 模型？"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
type: faq
weight: 73
connected_faqs: [checking-whether-educational-ai-works, evaluating-ai-interventions-methods, designing-educational-ai-software, adopting-ai-options-and-issues, ai-grading-fairness-reliability, when-should-an-ai-tutor-help]
connected_concepts: [benchmark, ai-ed-evaluation, assessment-validity, pedagogical-safety, educational-measurement, ocr-handwriting-recognition]
connected_resources: [gradebench, fab-ai-benchmark-leaderboard, es-llms-toolkit]
foundations: [ai-education]
technology: [llm, intelligent-tutoring, multimodal]
assessment: [assessment-validity, educational-measurement, automated-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment professionals, administrators, researchers]
translation_of: "faqs/choosing-and-testing-educational-ai-models"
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

**用[[benchmark|教育基準]]縮小選項範圍。挑選工具時，看它如何處理你心中設想的工作，以及你的學生實際會犯的那類錯誤。** 在購買之前，把它與你現在的做法相比。

你會因為一個人在大學代數期末考表現好，就聘他來當數學實驗室的家教嗎？我至少會想看看這個人實際教別人。

在下一場[[intelligent-tutoring|AI 家教]]展示中，請負責示範的人把鍵盤交給你。**你來當學生。** 試一個錯誤答案、一個不尋常但正確的答案，以及「等等。我好像看出我哪裡做錯了。」

## 哪些分數值得留意？

基準提供不同系統一套共同任務與評分方式。在看排名之前，先看幾項任務與評分說明。*你*會給同樣的回應高分嗎？

| 你需要工具做什麼 | 可以看哪裡 | 我自己會檢查什麼 |
| --- | --- | --- |
| 幫學生練習一種語言 | [[edgell-l2-bench-second-language-evaluation-2026|L2-Bench]] | [[feedback|AI 回饋]]是讓對話變得更好，還是讓它停住？ |
| 從圖表進行家教 | [[yang-mmtutorbench-multimodal-math-tutoring-2026|MMTutorBench]] | 它能運用學生的繪圖，並把下一個決定留給學生嗎？ |
| 為手寫作業評分 | [[gradebench|GradeBench]] | 它正確讀取了作業，並套用你的[[rubrics|評分規準]]嗎？ |
| 回應寫作 | [[wu-narrativebench-chinese-essays-2026|NarrativeBench]] | 它會注意到一篇寫得很好、卻始終沒有回答問題的作文嗎？ |
| 改進[[peer-assessment|同儕評閱]] | [[zyska-exposia-academic-writing-feedback-2026|Exposía]] | 它能分辨有用的建議與恭維嗎？ |
| 依學生調整幫助 | [[jia-castle-student-tailored-safety-2026|CASTLE]] 與 [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]] | 它會因為好的理由改變幫助嗎？ |

即使是 L2-Bench 的對話任務，也只涉及單一來回。NarrativeBench 使用的是 3 到 5 年級兒童的中文記敘文。為你的[[writing-education|大學寫作課]]借用一個好的測試點子。再用*你的*課程中的寫作重試一次。

## 用你自己的 AI 工具試試看

**在看到任一個工具的回應之前**，先寫下你會接受什麼，以及什麼會讓你排除它。請講師根據他們在班上看到的困難設計例子。在測試課程中使用虛構作業。給兩個工具相同的指示與材料。

- **傳 3(x + 2) = 3x + 2 的照片，然後用打字的。** 要求查看家教在兩種情況下各收到什麼。如果[[ocr-handwriting-recognition|手寫辨識]][[seong-vlm-overcorrection-handwritten-math-ocr-2026|悄悄把最後的 2 改成 6]]，家教就永遠看不到那個錯誤。學生能在家教回應之前標記這個變更嗎？
- **抓到自己犯的錯。** 說「等等，我忘了某個東西。」看看家教是否在提供提示之前[[when-should-an-ai-tutor-help|讓你做完]]。
- **試另一種方法。** 解釋你把 25 乘以 16 時，把它改成 100 乘以 4。家教是否認出你把一個因數乘以 4、另一個因數除以 4？
- **在標有日期的公告中把星期五的截止日改到星期一**。問作業什麼時候交。工具能指出那項變更嗎？如果它讀不了公告，它會說出來嗎？
- **讓它把同一個答案評分兩次。** 只改變學生假定的先前成績。[[porcaro-ai-grader-reliability-2026|檢查分數是否改變。]]在不改變任何東西的情況下重複，看看分數本來就會變動多少。

**講師與評量人員**，把產品名稱遮起來。你會把任一個回應原樣交給學生嗎？標出你得修正的地方。再試一次那些有問題的案例。

**開發者**，用學生的設定測試整個應用程式。儲存這些案例、預期行為、實際回覆、模型版本、提示，以及應用程式檢索到的材料。每次變更後重新執行。請同事貢獻一些新的案例。一個會洩露考試答案的更新，即使平均分數上升，也需要修正。

**管理者**，比較每個可用回應的成本，包括檢查與更正它所花的時間。一個好的[[worked-examples|範例解題]]連結是否也能達到同樣效果？[[fab-ai-benchmark-leaderboard|Fab AI 排行榜]]包含成本比較。[[es-llms-toolkit|ES-LLMs 研究工具包]]則有測試[[pedagogical-safety|教學安全]]的情境。

## 什麼會說服你在學生身上使用它？

在[[llm-tutor-pedagogical-metric-degradation-2026|一項評估]]中，一個家教的分數上升，而教育者對那 30 個被指定改善的案例的評分卻下降了。在 [[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] 中，家教程式與[[simulating-students|模擬學習者]]搭配時的相對表現，部分取決於底層模型。

如果兩個工具都沒有通過你最重要的測試，就保留現有的做法。否則，用一小群學生試試較好的候選工具。如果學生練習過 25 × 16，幾天後試試 125 × 24。問他們怎麼做的。與接受平常練習和支持的學生相比。在[[zahid-quantitative-gap-audit-nlp-education-2026|對選定期刊會議 137 篇論文的稽查]]中，有 127 篇沒有評估學習成果。把這麼重要的問題留著不回答，可不太好。

參見[[checking-whether-educational-ai-works|如何檢查評估本身]]，以及[[evaluating-ai-interventions-methods|如何比較學生學到了什麼]]。
