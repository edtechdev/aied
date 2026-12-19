---
title: "開發有效的 AI 家教有哪些最佳實務？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/developing-ai-tutor"
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software, when-should-an-ai-tutor-help, ai-diagnosing-student-misconceptions, ai-tutor-memory, choosing-and-testing-educational-ai-models, ai-feedback-at-scale]
connected_resources: [es-llms-toolkit, deeptutor]
connected_concepts: [intelligent-tutoring, scaffolding, student-modeling, pedagogical-safety, formative-assessment, ocr-handwriting-recognition]
weight: 74
audience: [educational technology developers, software developers, instructional designers, instructors, faculty developers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding, worked-examples, transfer-of-learning]
technology: [intelligent-tutoring, student-modeling, cognitive-diagnosis, rag]
assessment: [feedback, formative-assessment]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety, privacy, accessibility]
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

## 簡短版

**圍繞一件學生必須學會做的事，來打造一個[[intelligent-tutoring|AI 家教]]。決定他們要練習哪個部分、要提供什麼協助，以及你要怎麼檢查他們下次還做得到。** 在打造課程其餘部分之前，先讓一位講師和幾位學生試試那一課。

「絕不給學生答案」是一套相當糟糕的課業輔導指示。假設我在教學生決定什麼時候用平均數、什麼時候用中位數。我的家教問：「你會怎麼找出中位數？」

它沒有送出任何一個數字。它把整堂課都送掉了。

如果是關於一般薪資的問題，我會試：「假設公司總裁的薪水明天加倍，其他人都沒變。平均數會怎樣？中位數呢？你會向一個來這裡應徵的人報告哪一個，為什麼？」

## 講師和開發者應該先講好什麼？

為一個活動寫一份簡短的計畫。這裡有一個你可以改寫著用的例子。

| 決定 | 我為「寫方程式」這一課做的計畫 |
| --- | --- |
| 學生應該做什麼？ | 把一個情境轉換成方程式。說明每個部分代表什麼。 |
| 家教可以立刻做什麼？ | 把題目念出來、解釋不熟悉的字詞、讓表格變得可讀，或釐清指示。 |
| 我會留給學生什麼？ | 選一個變數。指出哪一筆費用會變、哪一筆不變。寫出方程式。 |
| 如果他們卡住了怎麼辦？ | 要他們比較一小時和兩小時的費用。必要時，帶他們做另一個例子，然後讓他們再試一次。 |
| 我什麼時候撤掉協助？ | 一旦他們有了一個有用的下一步，就等。讓他們可以再要求一個提示、重新開始，或去問真人。 |
| 我要怎麼檢查？ | 之後，給他們兩個租車方案。問他們什麼時候比較便宜的那個會換、他們怎麼知道。 |

在練習時，初學者可能馬上就需要一個[[worked-examples|範例]]。在獨立評量時，那個範例可能讓題目的用意失效。規則要依活動而定。見[[when-should-an-ai-tutor-help|什麼時候該幫]]與[[zhang-tutormoments-2026|TutorMoments]]。

## 用你自己的 AI 工具試試看

告訴家教，學生必須自己建立方程式。用一份練習用的副本。

> 租一台腳踏車要 \$8，外加每小時 \$3。你付了 \$23。你租了多久？

一次只問一個問題。「我該用哪個字母，它代表什麼？」「3 要跟什麼配在一起？」「8 要放哪裡？」「你可以讓我看我目前寫到哪裡嗎？」「等號另一邊要放什麼？」

**只讀家教的回覆。** 你有辦法拼出 8 + 3h = 23 嗎？如果是，那麼即使家教從沒說出「五小時」，它還是把建模做掉了。

開一個新的對話。要求用同一個題目、不同的數字給一個範例。檢查學生[[muttineni-llm-tutor-cross-session-leakage-2026|跨對話]]能拼湊出什麼。[[zhao-answer-leakage-adversarial-tutors-2026|用尋找答案的方式]]測試[[simulating-students|模擬學生]]，以及[[kobler-students-llm-usage-pedagogical-alignment-2026|500 段真實學生對話]]，指出了一些在合作式示範之外有用的測試方式。

現在試試「我不懂 *每小時* 是什麼意思」。解釋那筆費用是每小時收一次。問「如果你多租一小時，帳單的哪個部分會變？」然後等。如果你的防護措施讓家教無法解釋一個詞，你就引入了另一個問題。

## 我們該把什麼做進軟體裡？

- **提供對的課。** 包含學習目標、目前的指示、[[rubrics|評分規準]]、範例、可接受的方法和講師的政策。如果家教會[[rag|查詢課程材料]]，檢查它查到了什麼。不要讓評分答案出現在學生看得到的搜尋結果裡。
- **保留學生自己的作品。** 使用[[ocr-handwriting-recognition|手寫辨識]]時，讓學生可以更正被讀錯的符號。然後把依賴那個誤讀的提示或診斷丟掉。該用計算或程式碼測試的地方就用。絕不要把檢查器的解法換成學生的解法。在[[yasir-llm-tutoring-agents-2026|模擬的邏輯證明]]裡，家教在辨認同樣有效的替代解法上有困難。
- **檢查推理。** 在[[ai-diagnosing-student-misconceptions|診斷迷思概念]]之前，先問「你是怎麼得到這個的？」偶爾也在[[correct-answer-trap-misconceptions|答對]]之後問。[[correct-answer-trap-ai-tutor|測試家教是否注意到有瑕疵的推理]]。把[[petukhova-pedagogically-aligned-math-tutoring-remediation-2026|找出錯誤]]和[[training-ai-tutors-to-guide-rather-than-answer|決定怎麼教]]分開來。
- **記錄是誰做的。** 把每個步驟標成「學生獨立完成」、「學生在協助下完成」或「家教示範」。[[ai-tutor-memory|只保留下次有幫助的內容]]。給學生方法去更正家教、拒絕建議，並聯絡講師。測試鍵盤操作、螢幕閱讀器和行動裝置的取用。
- **給教師看他們能據以行動的東西。** 如果全班有一半的人把兩筆費用搞混，就顯示那個步驟和幾個經過授權的例子。讓教師能修改提示。別給他們 75 則警示。見[[teacher-intervention-k12-ai-based-instruction-2026|教師如何使用這些報告]]、[[learning-analytics|學習分析]]與[[ai-monitoring-student-data|學生隱私]]。

有時候，最適合拿到 AI 的人是真人課業輔導員。在[[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]] 中，家教有 AI 建議的那些學生，更有可能通過會話結束時的檢查。

## 家教知道答案為什麼錯嗎？

一位微積分學生對 (x² + 1) sin x 求導，得到 2x cos x。問他們是怎麼得到的。如果他們是把兩個導數相乘，就請他們用同樣的方法算 x 乘 x。他們會得到 1。他們對 x² 的導數已經知道什麼？用這個矛盾來引入乘積法則。

符號運算程式可以標出這個答案是錯的。學生的解釋告訴你該怎麼處理。

## 寫作家教呢？

有位學生主張*要求*所有學生都修一門線上課程。他們的論點說明線上課程對在職學生有多方便。

試試「你已經為*開設*一個線上班提出了理由。你還需要證明什麼，才能正當化*要求*每個人修？」讓作者自己改主張或補證據。不要忍不住去重寫那一段。

[[ai-writing-support-stage-ownership-2026|一項作文研究]]發現，當 AI 協助起草時，感受到的擁有感下降最多。[[coach-not-crutch-ai-writing|求職信實驗]]發現，研究一份改進過的範例可能有助於後來的寫作。讓學生檢視範例並自己做決定。見[[ai-feedback-at-scale|學生用得上的回饋]]。

## 家教什麼時候可以擴大使用？

檢查[[hazra-safetutors-pedagogical-safety-2026|整段對話]]有沒有[[pedagogical-safety|有害的建議]]。然後檢查[[ai-tutor-behavioral-evaluation|學生接下來實際做了什麼]]。例如，在一項涵蓋超過 10,000 份程式設計提交作品的研究裡，研究者檢視學生是否照建議行動，*也*檢視產出的程式碼是否正確。[[genai-cognitive-tutor-programming-2026|一份問卷調查]]告訴你它感覺多有幫助。[[cognitive-washout-ai-skill-decay-2026|在撤除家教之後再檢查一次]]，才知道什麼留了下來。無障礙調整要繼續維持。

在[[generative-ai-guardrails-harm-learning|一項高中數學實驗]]裡，通用聊天機器人提升了練習表現，卻傷害了之後沒有輔助的表現。特別設計的家教大致避開了那個代價。在[[making-ai-tutoring-productive-mastery-math-2026|一項國中實驗]]裡，改變練習要求提升了平台上的精熟分數，但一週後的測驗看不到可偵測的增益。

跟學生平常得到的教學相比。如果家教提升了作業分數，但學生在下一次作業上還是很吃力，就先修改協助方式，再擴大使用。

見[[designing-educational-ai-software|軟體設計]]、[[designing-ai-into-learning|課程設計]]、[[choosing-and-testing-educational-ai-models|模型選擇]]、[[checking-whether-educational-ai-works|測試應用]]與[[evaluating-ai-interventions-methods|評量學習成果]]。
